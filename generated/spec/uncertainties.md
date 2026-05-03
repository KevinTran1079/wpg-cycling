# Uncertainties

Generated: 2026-05-03  
Stage: `scene-spec`

## Must Not Be Presented As Exact

- Lane widths.
- Bike lane widths.
- Buffer widths.
- Curb module dimensions.
- Bollard spacing.
- Jersey barricade count and exact placement.
- Driveway, curb-cut, and private approach locations.
- Bus stop platform geometry.
- Sidewalk and boulevard widths.
- Building footprints, tree locations, and property boundaries.
- Exact node stationing along the corridor.
- Permanent 2027 bike lane geometry.

## Current Project Status

The proposed temporary pilot is a visualization scenario based on 2025-2026 public materials. As of the current source lock, the current City page describes March 26, 2026 Council direction toward speed reductions, permanent 2027 design work, and temporary alternate-route exploration. The app must not call the pilot the current approved construction plan unless a newer official source is added.

Related facts:

- `FACT-CURRENT-DIRECTION`
- `FACT-PILOT-SCENARIO-CAVEAT`

## Geometry Gaps

The route model uses schematic stationing so implementation agents can render a coherent first version. The preliminary design map should be used in a later step to replace placeholder station positions and segment treatment locations.

Current station certainty:

- Academy west extension: source-supported approximate 35 m west of Academy.
- Overall Academy-to-Stradbrook length: source-supported approximate 1.2 km.
- Intermediate node positions: schematic placeholders.
- Intersection layouts: schematic placeholders.

## Asset Rights

All City images, maps, reports, postcard, and poster files are currently recorded as source references with unresolved reuse rights. Do not bundle them into a public app without confirming terms and attribution. Early prototypes may link to stable Engage document/download endpoints instead.

Related assets:

- `ASSET-PRELIMINARY-DESIGN-MAP`
- `ASSET-GERTRUDE-LOOKING-EAST`
- `ASSET-ACADEMY-INTERSECTION`
- `ASSET-PUBLIC-ENGAGEMENT-REPORT`
- `ASSET-PUBLIC-APPENDICES`
- `ASSET-STAKEHOLDER-APPENDICES`
- `ASSET-POSTCARD`
- `ASSET-POSTER`

## Recommended Follow-Up Research

- Extract geometry from the preliminary design map.
- Resolve official GIS data for street centerlines, curb lines, sidewalks, driveways, transit stops, and parcels.
- Confirm exact bus stop locations and current Winnipeg Transit routing after the June 2025 network change.
- Confirm source image reuse and attribution requirements.
- Locate the animated video referenced by the November 2025 City news release.

## Implementation Handling

When rendering unresolved details:

- Use schematic geometry.
- Add a visible approximation label in the inspector.
- Prefer a simple representative element over many fake exact elements.
- Keep source IDs attached to every visible civic claim.
- Avoid exact-looking measurements unless they come from a source.
