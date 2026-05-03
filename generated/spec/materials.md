# Materials

Generated: 2026-05-03  
Stage: `scene-spec`

## Visual Thesis

Use a calm civic inspection palette: neutral asphalt and concrete, crisp white/yellow traffic markings, muted boulevard green, and high-visibility temporary materials. The goal is legibility, not photorealism.

## Material Palette

| Material ID | Use | Suggested Appearance | Source / Certainty |
| --- | --- | --- | --- |
| `asphalt_main` | Vehicle lanes and road surface | Dark neutral asphalt, low roughness, subtle noise texture | Schematic placeholder |
| `concrete_sidewalk` | Sidewalks, curb edges, generic hardscape | Light warm gray, matte | Schematic placeholder |
| `boulevard_green` | Generic boulevard/riverbank context | Desaturated green, matte | Schematic placeholder |
| `lane_marking_white` | Lane lines, bike symbols, dashed mixing-zone lines | Bright white, flat decal or thin mesh | `FACT-PILOT-MATERIALS` |
| `lane_marking_yellow` | Centerlines and restriction/channelization markings | Muted traffic yellow | `FACT-PILOT-MATERIALS` |
| `bike_lane_surface` | Bike lane area | Slightly cooler gray asphalt with white bike symbols; avoid unsupported green full-lane coloring unless source map confirms it | Source inferred |
| `buffer_paint` | Painted buffers | White diagonal hatching and dashed lines | `FACT-PILOT-MATERIALS` |
| `flexible_bollard` | Polyposts / seasonal polyposts | White post with reflective bands; spring/summer visible, winter toggle hidden | `FACT-PILOT-MATERIALS`, `FACT-WINTER-TREATMENT` |
| `adjustable_precast_curb` | Temporary adjustable curb | Low concrete curb module, light gray with worn edges | `FACT-PILOT-MATERIALS` |
| `traffic_calming_curb_yellow` | Yellow traffic calming curb | Saturated yellow curb module, heavier than adjustable curb | `FACT-PILOT-MATERIALS` |
| `jersey_barricade_art` | Artistic Jersey barricade | Concrete barrier with restrained painted color bands or mural-like panels | `FACT-PILOT-MATERIALS` |
| `traffic_sign` | Turn restrictions, yield-to-bikes, keep-left/right, hazard markers | Flat sign planes on posts; icons/text kept legible in closeups | `FACT-PILOT-MATERIALS`, `FACT-TURN-RESTRICTIONS` |
| `source_overlay_exact` | Sourced element highlight | Thin blue outline or label chip | Scene requirement |
| `source_overlay_approx` | Approximation highlight | Amber dotted outline or label chip | Scene requirement |
| `source_overlay_unresolved` | Unresolved geometry highlight | Red-brown dotted outline used sparingly | Scene requirement |

## Rendering Rules

- Use physically plausible scale for small devices, but label device spacing as schematic until extracted from drawings.
- Bike lane paint should be crisp and readable from overhead.
- Bollards must be visible in the proposed interim pilot and hidden when the winter toggle is active.
- Curbs should read as low vertical barriers, not full-height walls.
- Jersey barricades should be visually distinct from adjustable curbs and not look like orange construction barricades.
- Turn restrictions should use compact signs and lane arrows rather than long explanatory labels in the scene.

## UI Color Guidance

- Keep the UI neutral and utilitarian.
- Use one main accent for active scenario/selection.
- Use certainty colors consistently:
  - sourced: blue;
  - approximate: amber;
  - unresolved: muted red;
  - current-direction context: gray/blue.

Do not let certainty colors dominate the scene. They are overlays, not the primary material system.
