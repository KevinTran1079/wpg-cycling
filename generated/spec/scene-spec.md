# Scene Spec

Generated: 2026-05-03  
Stage: `scene-spec`

## Objective

Render Wellington Crescent from Academy Road / Maryland Bridge to Stradbrook Avenue as a continuous, source-aware 3D inspection scene. The first generated app should be useful even without engineering-grade geometry by making the corridor legible, marking approximations, and separating baseline, proposed interim pilot, and current Council direction context.

## Scenario Contract

### Baseline

Show the existing comparison state:

- two vehicle lanes west of Grosvenor;
- four vehicle lanes east of Grosvenor to Stradbrook;
- no dedicated continuous bike lane through the Academy-to-Stradbrook gap;
- network gap context between the seasonal bike route west of Academy and protected bike lanes on River/Stradbrook.

Source facts: `FACT-LANE-BASELINE`, `FACT-NETWORK-GAP`.

### Proposed Interim Pilot Concept

Show the temporary pilot concept as a scenario, not as current approved construction:

- one-way bike lanes along the corridor;
- painted/buffered treatments west of Grosvenor, with protection context at Academy;
- mixed buffered/protected treatments east of Grosvenor;
- east-of-Grosvenor vehicle lane reduction from four lanes to two;
- flexible bollards/polyposts, adjustable pre-cast curbs, yellow traffic calming curbs, and artistic Jersey barricades;
- bus mixing zones near Hugo and Dorchester, with dashed bike lane markings and stopped-bus behavior;
- turn restriction annotations at Dorchester and Gertrude;
- south-side parking-removal context between Cockburn Street N and Wardlaw Avenue;
- short west-of-Academy extension to connect to the seasonal route.

Source facts: `FACT-PILOT-SCENARIO-CAVEAT`, `FACT-LANE-REALLOCATION`, `FACT-PILOT-MATERIALS`, `FACT-PROTECTED-VS-PAINTED`, `FACT-PARKING-REMOVAL`, `FACT-TURN-RESTRICTIONS`, `FACT-TRANSIT-MIXING`, `FACT-WINTER-TREATMENT`, `FACT-WEST-OF-ACADEMY`.

### Current Council Direction Context

Do not invent permanent 2027 lane geometry. Present this scenario as a context overlay:

- current direction from March 26, 2026;
- permanent Wellington bike lane design pending;
- lower speed-limit context;
- temporary alternate-route exploration.

Source fact: `FACT-CURRENT-DIRECTION`.

## Route Structure

Use `generated/spec/route-model.json` as the data contract. The route uses a schematic west-to-east station axis with an approximate 1.2 km corridor length. The scene may render a lightly curved route for visual legibility, but the curve must be labelled schematic until GIS or design-map extraction replaces it.

Named sections for the selector:

- Academy / Maryland Bridge
- West of Grosvenor
- Grosvenor transition
- Hugo bus zone
- Cockburn to Wardlaw parking change
- Dorchester turn restrictions
- Gertrude proposed treatment
- Stradbrook connection

## Geometry Rules

- Use lane counts and treatment categories from sources.
- Do not claim exact lane widths, curb placement, bollard spacing, driveway spacing, or intersection geometry.
- Use stable visual widths to make before/after changes clear, and label them as schematic.
- Show exact source-supported facts in the inspector and approximate geometry labels in the scene.
- Keep generated buildings, trees, sidewalks, curb cuts, and boulevards generic unless a later source adds real data.

## Infrastructure Closeups

The app should support closeup focus states for:

- adjustable pre-cast curb with optional polypost;
- yellow traffic calming curb;
- seasonal polyposts removed in winter;
- artistic Jersey barricade used for channelization/lane closure;
- dashed bus mixing zone;
- turn-restriction marking and sign;
- parking-removal context zone.

## UI Contract

The first viewport is the 3D viewer. Use a restrained operational overlay:

- scenario segmented control: Baseline, Interim pilot, Current direction;
- section selector;
- source/certainty toggle;
- material visibility toggles;
- compact inspector for selected section/element;
- camera controls and saved viewpoints.

Do not use a marketing landing page or a card-heavy dashboard.

## Source And Certainty Display

Every selectable element should expose:

- label;
- scenario;
- source IDs;
- certainty: source statement, source inferred, schematic placeholder, or unresolved;
- short caveat if needed.

Unsupported details should be visible as approximations, not hidden in implementation notes.
