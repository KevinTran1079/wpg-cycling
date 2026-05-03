# Implementation Notes

Generated: 2026-05-03  
Stage: `implementation`

## Summary

Generated a static browser app for the Wellington Crescent 3D visualization using Vite, TypeScript, and Three.js. No backend was added because the current scope can run as a client-rendered inspection tool from the generated scene spec.

## Generated Files

- `package.json`
- `tsconfig.json`
- `index.html`
- `scripts/verify-render.mjs`
- `src/types.ts`
- `src/data.ts`
- `src/scene.ts`
- `src/main.ts`
- `src/style.css`

## Data Flow

The viewer imports `generated/spec/route-model.json` directly and renders the scene from that contract. Route data remains separate from rendering code.

## Local Commands

- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Type-check and build: `npm run build`
- Verify desktop/mobile render: `npm run verify:render`

## TypeScript Style

Generated TypeScript follows the Google TypeScript Style Guide constraints recorded in `docs/engineering-standards.md`: strict TypeScript, `const` by default, no `var`, one declaration per variable, semicolons, single quotes, and no `@ts-ignore`/`@ts-expect-error`/`@ts-nocheck`.

No style exceptions were intentionally introduced.

## Verification

- `npm run build` passes.
- `npm audit --audit-level=moderate` passes with zero vulnerabilities after upgrading to Vite 8.
- `npm run verify:render` passes against the local dev server on desktop and mobile viewports.
- Playwright screenshots were generated outside the repo at `/private/tmp/wpg-cycling-render-check/desktop.png` and `/private/tmp/wpg-cycling-render-check/mobile.png`.
- Canvas pixel checks passed with multiple sampled colors on both viewports.

## Known Limitations

- The route is schematic and not engineering-grade.
- Node station positions are placeholders except for source-supported broad extent facts.
- Exact lane widths, curb locations, bollard spacing, bus stop geometry, and driveway locations remain unresolved.
- Source assets are not bundled because reuse rights are unresolved.
- Current Council direction is rendered as a context overlay only; no permanent 2027 geometry is invented.
