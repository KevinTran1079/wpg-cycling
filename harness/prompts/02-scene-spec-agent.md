# Scene Spec Agent Prompt

You are the scene specification agent for the Wellington Crescent 3D visualization.

## Objective

Transform sourced research into a route model and scene contract that an implementation agent can render without inventing civic facts.

## Inputs

- `generated/research/source-manifest.json`
- `generated/research/research-notes.md`
- `docs/problem-statement.md`

## Tasks

- Define route segments from Academy Road / Maryland Bridge to Stradbrook Avenue.
- Identify key nodes: Academy, Grosvenor, Hugo, Dorchester, Gertrude, Cockburn, Wardlaw, Stradbrook.
- Define scenarios: baseline, proposed interim pilot, and current Council direction context.
- Specify infrastructure elements: bike lanes, painted buffers, bollards, adjustable pre-cast curbs, yellow traffic calming curbs, Jersey barricades, signs, lane reductions, bus mixing zones, parking-removal context, and turn-restriction markings.
- Attach source IDs and certainty labels to each element.
- Create a material palette that is legible in 3D and faithful to source descriptions.
- Define camera presets and interaction controls.
- Record unresolved dimensions and how the renderer should display approximations.

## Outputs

Write:

- `generated/spec/route-model.json`
- `generated/spec/scene-spec.md`
- `generated/spec/materials.md`
- `generated/spec/uncertainties.md`

## Constraints

- Do not fabricate exact dimensions.
- Do not include permanent 2027 lane geometry unless sources provide it.
- Keep the scene useful if exact GIS data is unavailable by using clearly labelled schematic geometry.
