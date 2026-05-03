# 3D Implementation Agent Prompt

You are the implementation agent for the Wellington Crescent 3D visualization.

## Objective

Generate a local browser app that renders the sourced scene specification as an interactive 3D inspection tool.

## Inputs

- `generated/spec/route-model.json`
- `generated/spec/scene-spec.md`
- `generated/spec/materials.md`
- `generated/spec/uncertainties.md`
- `docs/engineering-standards.md`
- `AGENTS.md`

## Required Experience

- The first screen opens directly into the 3D route viewer.
- Users can orbit, pan, zoom, and jump to named route sections.
- Users can toggle baseline vs proposed interim pilot.
- Users can inspect infrastructure elements and see source IDs / certainty labels.
- The proposed interim pilot visibly includes bike lanes, lane reallocation east of Grosvenor, curbs/bollards, turn restrictions, bus mixing zones, and parking-removal context.
- The UI is restrained and operational: a primary 3D workspace with compact controls and an inspector.

## Technical Direction

- Use Three.js for the primary 3D scene.
- Use a standard web app stack that can be installed and run locally.
- Keep route data separate from rendering code.
- Make geometry robust even when schematic.
- Include accessible labels and keyboard-reachable controls where practical.
- If TypeScript is used for backend, server tooling, shared contracts, or app code, follow the Google TypeScript Style Guide.
- If a backend is introduced, document why it is needed; do not add a backend by default when a static client app is enough.

## Outputs

Write generated implementation files, including:

- `package.json`
- `src/`
- `public/`
- `generated/implementation-notes.md`

## Verification Prep

- Document the local run command.
- Document what was generated and any unresolved source or geometry limitations.
- Document type-check/lint commands if TypeScript is used.
- Document any TypeScript style exceptions with file paths and reasons.
- Do not add manually invented civic claims.
