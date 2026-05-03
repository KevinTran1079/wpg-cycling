export type ScenarioId =
  | 'baseline'
  | 'proposed_interim_pilot'
  | 'current_council_direction';

export type Certainty =
  | 'source_statement'
  | 'source_inferred'
  | 'schematic_placeholder'
  | 'unresolved';

export interface Scenario {
  id: ScenarioId;
  label: string;
  description: string;
  status: string;
  factIds: string[];
  renderMode: string;
}

export interface RouteNode {
  id: string;
  label: string;
  station: number;
  stationCertainty: Certainty;
  sourceIds: string[];
  factIds?: string[];
  renderHint: string;
}

export interface Treatment {
  vehicleLaneCount: number | null;
  bikeTreatment: string;
  certainty: Certainty;
  separation?: string[];
  parkingContext?: string;
}

export interface RouteSegment {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  baseline: Treatment;
  proposedInterimPilot: Treatment;
}

export interface InfrastructureElement {
  id: string;
  scenarioId: ScenarioId;
  elementType: string;
  appliesToSegmentIds?: string[];
  appliesToNodeIds?: string[];
  sourceIds: string[];
  factIds: string[];
  certainty: Certainty;
  seasonalBehavior?: string;
  placementCertainty?: Certainty;
  restrictions?: string[];
  renderHint?: string;
}

export interface CameraPreset {
  id: string;
  label: string;
  targetStation?: number;
  targetNodeId?: string;
  targetSegmentId?: string;
  view: string;
  scenarioDefault?: ScenarioId;
}

export interface RouteModel {
  schemaVersion: string;
  generatedAt: string;
  stage: string;
  modelStatus: string;
  scenarios: Scenario[];
  nodes: RouteNode[];
  segments: RouteSegment[];
  infrastructureElements: InfrastructureElement[];
  cameraPresets: CameraPreset[];
  interactionControls: string[];
}
