# Problem Statement

Build an interactive browser-based 3D rendering of the proposed temporary Wellington Crescent walk-bike pilot concept for the Academy Road / Maryland Bridge to Stradbrook Avenue corridor in Winnipeg.

The viewer should help residents, advocates, councillors, planners, and media understand what the proposed temporary measures would look like on the street: one-way bike lanes, painted and buffered segments, adjustable pre-cast curbs, yellow traffic calming curbs, flexible bollards, artistic Jersey barricades, lane reductions, turn restrictions, bus stop mixing zones, and parking changes.

## Current Project Caveat

As of 2026-05-03, the temporary 2026 pilot should be treated as a scenario to visualize, not as the current confirmed construction plan. The City project page says Council gave new direction on 2026-03-26 to prepare a permanent bike lane design for 2027, lower speed limits on parts of the corridor, and explore a temporary alternate route off Wellington Crescent.

The app must therefore support at least these scenario labels:

- Existing / baseline condition.
- Proposed interim pilot concept, based on the 2025-2026 public materials.
- Current Council direction context, with permanent design pending and no invented permanent geometry.

## Source-Derived Scope

- Corridor: Wellington Crescent from Academy Road / Maryland Bridge to Stradbrook Avenue.
- Network context: this section closes a gap between the seasonal bike route west of Academy Road and protected bike lanes on River Avenue and Stradbrook Avenue.
- Approximate length: 1.2 km for the gap between Academy Road and Stradbrook Avenue.
- Speed context: existing public materials discuss a reduction from 50 km/h to 40 km/h for the pilot area, while current project direction includes 40 km/h on specified Wellington/River/Stradbrook segments.
- Cross-section context: Wellington is two travel lanes west of Grosvenor Avenue and four travel lanes east of Grosvenor Avenue; the proposed pilot reduces the four-lane section east of Grosvenor to two lanes to make space for bike lanes.
- Parking context: proposed pilot materials identify removal of about 29 evening/weekend parking spaces on the south side between Cockburn Street N and Wardlaw Avenue.
- Turn restrictions: westbound left from Wellington Crescent to Dorchester Avenue, northbound left from Dorchester Avenue to Wellington Crescent, and westbound left from Gertrude Avenue to Wellington Crescent.
- Transit context: bus stops near Hugo Street and Dorchester Street create bike-lane mixing zones in the temporary concept.

## Visualization Goals

- Show the street as a continuous route, not a set of disconnected renderings.
- Let users inspect named sections: Academy, west of Grosvenor, east of Grosvenor, Hugo, Dorchester, Gertrude, Cockburn/Wardlaw, Stradbrook.
- Let users switch between baseline and proposed interim pilot.
- Label infrastructure types and confidence levels: sourced exact, sourced diagrammatic, inferred from map, or placeholder.
- Include source links in the app so civic claims can be checked.
- Prefer clarity over photorealism. The model should make the layout understandable at street level and from an overhead oblique view.

## Out Of Scope For The First Generated App

- Final permanent 2027 bike lane geometry, unless a source later provides it.
- Exact engineering-grade dimensions unless extracted from official drawings or GIS.
- Real-time traffic simulation.
- Formal engineering sign-off.
- Re-creating every property line, tree, driveway, building facade, or curb cut in full detail.

## Product Brief

Visual thesis: a restrained civic inspection tool with a full-bleed 3D street scene, crisp lane paint, visible quick-build materials, and source-aware overlays.

Content plan:

- Primary workspace: 3D route viewer with scenario toggle and section selector.
- Support panel: selected section facts, source citations, and uncertainty labels.
- Detail views: cross-section slices and closeups of bollards, curbs, barricades, bus mixing zones, and turn restrictions.
- Export/share: saved camera viewpoints and screenshots for public discussion.

Interaction thesis:

- Smooth route fly-through between named intersections.
- Before/after morph between baseline and proposed interim pilot.
- Hover or tap reveal for infrastructure elements, showing material, purpose, and source confidence.

## Acceptance Criteria

- The first viewport opens directly into an interactive 3D scene.
- Users can orbit/pan/zoom and switch between baseline and proposed interim pilot.
- Users can jump to at least five named corridor sections.
- The proposed interim pilot visibly includes bike lanes, lane reallocation east of Grosvenor, bollards/curbs, turn-restriction markings, bus mixing zones, and parking-removal context.
- All civic claims in the UI have source IDs.
- Unsupported details are labelled as approximate or placeholder.
- Desktop and mobile screenshots show a nonblank canvas, legible controls, and no overlapping UI.
- The app can run locally from a documented command after dependencies are installed.
