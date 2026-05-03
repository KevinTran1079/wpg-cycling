# Source Research Notes

Generated: 2026-05-03  
Stage: `research`

## Summary

The official City sources support a three-scenario framing for the app:

- Baseline / existing condition.
- Proposed interim pilot concept from the 2025-2026 public materials.
- Current Council direction context, where permanent 2027 design work is pending and temporary alternate-route exploration is described, with no sourced permanent geometry yet.

The temporary pilot should remain a visualization scenario. It should not be described as the current approved construction plan unless a newer official source confirms that status.

## Source Findings

The current Engage Winnipeg project page is the source of truth for the current project caveat. It says March 26, 2026 Council direction asked the City to lower speed limits on specified Wellington/River/Stradbrook segments, create a permanent bike lane design for Wellington Crescent from Academy Road to Stradbrook Avenue, and explore a temporary alternate bike route off Wellington Crescent.

The FAQ and July 3, 2025 Public Works materials remain the best sources for the proposed temporary pilot concept. They describe the Academy Road / Maryland Bridge to Stradbrook Avenue scope, the approximate 1.2 km network gap, a mix of painted/buffered/protected temporary treatments, lane reallocation east of Grosvenor, about 29 parking spaces removed between Cockburn Street N and Wardlaw Avenue, turn restrictions at Dorchester and Gertrude, bus stop mixing-zone behavior, and winter removal of plastic bollards.

The documents page exposes stable Engage document endpoints and `/download` endpoints. The final S3 URLs are signed and expire quickly, so the manifest records the stable Engage endpoints and final filenames instead of storing expiring S3 links.

## Asset Resolution

Resolved stable document/download endpoints for:

- Preliminary design map: `MAP-Wellington Crescent temp lanes land drawing-FINAL.jpg`
- Gertrude looking east sample frame: `Wellington_Crescent_BikeLane_Anim_2025-10-31_Frame02.jpg`
- Academy intersection sample frame: `Wellington_Crescent_BikeLane_Anim_2025-10-31_Frame01.jpg`
- Public engagement report: `PER-PW-Wellington Crescent Walk Bike-FINAL.pdf`
- Public appendices: `APP-PUBLIC-Wellington.pdf`
- Stakeholder appendices: `APP-STAKEHOLDER-Wellington.pdf`
- Postcard: `PC-PW-Wellington temp lanes-20251009-FINAL.pdf`
- Poster: `POS-PW-Wellington_Temp_Lanes-12x18-FINAL.pdf`

Rights and attribution status are unresolved for all downloaded assets. Use them as references until asset reuse terms are confirmed.

## Geometry Notes

Source statements support route scope, named nodes, broad lane allocation, and temporary material categories. They do not yet support exact 3D dimensions for lane widths, curb placements, bollard spacing, driveway geometry, building footprints, or tree placement.

The next scene-spec stage should mark:

- route extent: sourced;
- lane-count changes: sourced;
- segment treatments west/east of Grosvenor: sourced at a conceptual level;
- exact dimensions and device spacing: unresolved unless extracted from the preliminary design map;
- street furniture, trees, buildings, and driveways: approximate or placeholder unless GIS/source data is added.

## Recommended Next Stage Inputs

- `generated/research/source-manifest.json`
- `generated/assets/source-index.md`
- `docs/problem-statement.md`

The scene-spec agent should produce `generated/spec/route-model.json`, `generated/spec/scene-spec.md`, `generated/spec/materials.md`, and `generated/spec/uncertainties.md`.
