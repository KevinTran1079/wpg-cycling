# Agent Navigation

## Initial Read

This repo is preparing an agent-generated, interactive 3D civic visualization of the Wellington Crescent walk-bike project area in Winnipeg. The goal is not to hand-write the application directly; it is to maintain a clear problem statement, source inventory, harness, prompts, engineering standards, and verification gates so implementation agents can generate the app from explicit instructions. Treat the proposed temporary 2026 pilot as a visualization scenario, not as the current approved construction plan, unless newer official sources say otherwise. As of 2026-05-03, the City project page describes March 26, 2026 Council direction toward speed reductions, permanent 2027 design work, and exploration of a temporary alternate route.

Use this file as a table of contents. Start with the row that matches your task, read the linked file, then apply the core rules below. When facts, geometry, assets, or implementation choices conflict, prefer sourced project documents and the harness manifest over assumptions. Record uncertainty instead of hiding it.

## Lookup Table

| Need | Read First | Use It For |
| --- | --- | --- |
| Understand the product goal | `docs/problem-statement.md` | Scope, scenarios, visual thesis, interaction thesis, acceptance criteria. |
| Check civic facts or source status | `docs/source-inventory.md` | Route facts, current caveat, source IDs, image/map targets, open research questions. |
| Understand agent workflow | `harness/manifest.yaml` | Stage ownership, required artifacts, gates, and expected read/write paths. |
| Run a specific agent role | `harness/prompts/` | Source research, scene spec, implementation, and verification instructions. |
| Decide TypeScript/backend standards | `docs/engineering-standards.md` | Backend language caveat, Google TypeScript Style Guide requirements, lint/type-check expectations. |
| Build the 3D frontend | `docs/problem-statement.md`, then `harness/prompts/03-implementation-agent.md` | First-screen 3D viewer, Three.js direction, UI controls, scenario behavior. |
| Verify generated work | `harness/prompts/04-verification-agent.md` | Local run, Playwright screenshots, canvas checks, responsive UI, source-claim audit. |
| Add or ingest assets | `docs/source-inventory.md`, then `harness/prompts/01-source-research-agent.md` | Direct URLs, attribution status, retrieval dates, allowed usage. |
| Resolve uncertainty | `generated/spec/uncertainties.md` if present, otherwise `docs/source-inventory.md` | Geometry gaps, unsupported dimensions, current-vs-historical project status. |

## Core Rules

- Treat civic facts as sourced claims. Every route, date, material, traffic change, turn restriction, cost, and parking impact must trace to `docs/source-inventory.md` or a newer source added there.
- Distinguish exact source-derived geometry from inferred, approximate, or placeholder geometry in both data and UI.
- Preserve source URLs and retrieval dates for downloaded assets.
- Do not fabricate engineering-grade dimensions when only diagrammatic information is available.
- Do not redistribute source images unless usage rights are clear or the app links/attributes them appropriately.
- Avoid graphic treatment of collisions or fatalities. Explain safety context without sensational content.

## Code Generation Contract

- Human-maintained files may include docs, prompts, configs, harness files, and evaluation criteria.
- Application implementation code should be produced by implementation agents from `harness/manifest.yaml` and `harness/prompts`.
- If generated application code is manually edited later, record the reason in the relevant implementation notes.

## Frontend And 3D Direction

- The first screen must be the usable 3D viewer, not a marketing landing page.
- Use Three.js for the primary 3D scene unless a later problem statement explicitly chooses another renderer.
- Keep the scene calm, civic, legible, and inspection-oriented: asphalt, lane paint, curbs, bollards, traffic calming devices, sidewalks, boulevard edges, intersections, and labelled scenario controls.
- Use a full-bleed or dominant 3D workspace with restrained overlay controls, not a route visualization made from stacked cards.
- Include controls for orbit/fly-through, scenario toggle, section selector, material visibility, source/certainty overlay, and before/after comparison.

## TypeScript Style

- No backend language is selected yet.
- If TypeScript is used for backend, server-side tooling, shared data contracts, or generated application code, follow the Google TypeScript Style Guide: https://google.github.io/styleguide/tsguide.html
- Prefer enforcing style through TypeScript, ESLint, and formatting configuration.
- Brand new TypeScript files must use Google style conventions unless a specific framework requires a documented exception.
- Record any style-guide exception in generated implementation notes with the reason and affected files.

## Verification

- Run the app locally before finalizing implementation work.
- Use Playwright screenshots for desktop and mobile viewports.
- Verify the canvas is nonblank with a pixel/content check.
- Check that route geometry is framed correctly, controls do not overlap, and labels remain legible on mobile and desktop.
- Report source gaps or geometry approximations instead of hiding them.
