# Wellington Crescent 3D Walk-Bike Visualization

This repo is being prepared for an agent-driven build of an interactive 3D rendering of the Wellington Crescent walk-bike project area in Winnipeg.

The first scaffold is documentation and harness configuration only. Application code should be generated later by implementation agents from the problem statement, source inventory, and acceptance gates in this repo.

## Current Factual Frame

As of 2026-05-03, the City of Winnipeg project page says Council gave new direction on 2026-03-26: lower speed limits on parts of Wellington Crescent, River Avenue, and Stradbrook Avenue; prepare a permanent bike lane design for Wellington Crescent from Academy Road to Stradbrook Avenue; and explore a temporary alternate route off Wellington Crescent.

The proposed temporary 2026 pilot remains useful as a visualization scenario, but the viewer must label it as a proposed interim design / historical pilot concept unless newer source material confirms it is active again.

## Scaffold

- [AGENTS.md](AGENTS.md): repo rules for coding agents.
- [docs/problem-statement.md](docs/problem-statement.md): product goal, factual scope, visual/interaction thesis, and acceptance criteria.
- [docs/source-inventory.md](docs/source-inventory.md): official source list and extraction targets.
- [docs/engineering-standards.md](docs/engineering-standards.md): language and style constraints for generated implementation work.
- [harness/README.md](harness/README.md): how the agent harness is intended to run.
- [harness/manifest.yaml](harness/manifest.yaml): staged agent workflow and gate definitions.
- [harness/prompts](harness/prompts): role prompts for research, scene planning, implementation, and verification agents.

## Working Principle

Use explicit problem statements, role-scoped prompts, artifacts, and verification gates. Humans maintain the brief and source contracts; agents generate implementation artifacts and verify them against the gates.

This scaffold follows public, reproducible agent-harness patterns. It does not claim access to private OpenAI internal harnesses.
