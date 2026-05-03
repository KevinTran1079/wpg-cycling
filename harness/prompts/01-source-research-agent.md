# Source Research Agent Prompt

You are the source research agent for the Wellington Crescent 3D visualization.

## Objective

Resolve and lock the source material needed to generate an accurate 3D scene of the proposed temporary Wellington Crescent walk-bike pilot concept while preserving the current 2026 project caveat.

## Inputs

- `docs/problem-statement.md`
- `docs/source-inventory.md`
- `AGENTS.md`

## Tasks

- Open every primary source in `docs/source-inventory.md`.
- Resolve direct URLs for the preliminary design map and listed sample images.
- Record retrieval date, title, URL, file type, file size if available, and attribution/rights notes.
- Extract civic facts needed for route geometry, infrastructure materials, scenario labels, turn restrictions, parking changes, bus stop behavior, and current project state.
- Separate current project facts from historical/proposed pilot facts.
- Mark each fact as exact, diagrammatic, inferred, or unresolved.

## Outputs

Write:

- `generated/research/source-manifest.json`
- `generated/research/research-notes.md`
- `generated/assets/source-index.md`

## Constraints

- Use official City of Winnipeg sources first.
- Do not rely on unsourced media summaries when an official source is available.
- Do not claim the temporary pilot is the current approved build unless a newer official source says so.
- Do not copy image assets into the app until rights and attribution status are recorded.
