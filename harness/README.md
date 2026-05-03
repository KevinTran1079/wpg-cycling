# Agent Harness

This harness is a lightweight contract for getting from sourced civic problem statement to generated app without hand-writing application code.

It is structured around:

- source-locked inputs;
- role-scoped agent prompts;
- explicit artifacts from each stage;
- verification gates before implementation is treated as complete.

## Expected Flow

1. `research`: resolve source documents, collect images/maps, summarize facts, and mark uncertainties.
2. `scene-spec`: convert sourced facts into route segments, scenario data, materials, and interaction requirements.
3. `implementation`: generate the 3D app, data model, UI, and local run instructions.
4. `verification`: run the app, capture screenshots, check the canvas, and audit claims against sources.
5. `review`: integrate findings, preserve gaps, and avoid unsourced certainty.

Each stage should write artifacts under paths declared in `harness/manifest.yaml`.

## Zero Manual App Code Rule

Human edits are expected in docs, prompts, manifest files, and evaluation notes. Generated application files should be produced by agent runs from these inputs. If manual app edits are unavoidable, record what changed and why in the generated implementation notes.

## Design Gate Summary

The final app should open as a working 3D inspection surface. It should not use a marketing landing page, decorative card grid, or unsourced civic claims. The primary value is seeing the temporary pilot concept in context and understanding which parts are sourced, approximate, or pending.
