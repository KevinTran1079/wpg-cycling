import {chromium} from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const targetUrl = process.env.VERIFY_URL ?? 'http://127.0.0.1:5173';
const outputDir = process.env.VERIFY_OUTPUT_DIR ?? 'generated/verification/screenshots';
const viewports = [
  {name: 'desktop', width: 1440, height: 900},
  {name: 'mobile', width: 390, height: 844}
];

fs.mkdirSync(outputDir, {recursive: true});

const browser = await chromium.launch();
const results = [];

try {
  for (const viewport of viewports) {
    const page = await browser.newPage({viewport});
    await page.goto(targetUrl, {waitUntil: 'networkidle'});
    await page.waitForSelector('#scene-canvas');
    await page.waitForTimeout(500);

    const screenshotPath = path.join(outputDir, `${viewport.name}.png`);
    await page.screenshot({path: screenshotPath, fullPage: true});

    const pixelStats = await page.evaluate(async () => {
      await new Promise((resolve) => {
        requestAnimationFrame(resolve);
      });

      const canvas = document.querySelector('#scene-canvas');
      if (!(canvas instanceof HTMLCanvasElement)) {
        throw new Error('Scene canvas was not found.');
      }

      const copy = document.createElement('canvas');
      copy.width = Math.max(canvas.width, 1);
      copy.height = Math.max(canvas.height, 1);
      const context = copy.getContext('2d', {willReadFrequently: true});
      if (!context) {
        throw new Error('Could not create a 2D canvas context for pixel sampling.');
      }

      context.drawImage(canvas, 0, 0);
      const colors = new Set();
      const width = copy.width;
      const height = copy.height;
      const samples = [
        [0.2, 0.2],
        [0.5, 0.2],
        [0.8, 0.2],
        [0.2, 0.5],
        [0.5, 0.5],
        [0.8, 0.5],
        [0.2, 0.8],
        [0.5, 0.8],
        [0.8, 0.8]
      ];

      for (const [xRatio, yRatio] of samples) {
        const x = Math.min(width - 1, Math.max(0, Math.floor(width * xRatio)));
        const y = Math.min(height - 1, Math.max(0, Math.floor(height * yRatio)));
        const data = context.getImageData(x, y, 1, 1).data;
        colors.add(`${data[0]},${data[1]},${data[2]},${data[3]}`);
      }

      return {
        width,
        height,
        uniqueSampledColors: colors.size
      };
    });

    results.push({
      viewport: viewport.name,
      screenshotPath,
      pixelStats,
      passed: pixelStats.uniqueSampledColors > 1
    });

    await page.close();
  }
} finally {
  await browser.close();
}

const report = {
  targetUrl,
  generatedAt: new Date().toISOString(),
  results,
  passed: results.every((result) => result.passed)
};

const reportPath = path.join(outputDir, 'render-check.json');
fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);

if (!report.passed) {
  console.error(JSON.stringify(report, null, 2));
  process.exit(1);
}

console.log(JSON.stringify(report, null, 2));
