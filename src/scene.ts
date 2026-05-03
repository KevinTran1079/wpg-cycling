import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {findNode, routeModel} from './data';
import type {InfrastructureElement, RouteSegment, ScenarioId} from './types';

const stationScale = 0.06;
const laneWidth = 3.1;
const bikeLaneWidth = 1.55;
const shoulderWidth = 0.45;

const colors = {
  asphalt: 0x2d3134,
  bikeLane: 0x3d4a4d,
  boulevard: 0x76866d,
  concrete: 0xc7c4bb,
  laneWhite: 0xf2f1e9,
  laneYellow: 0xd7b84f,
  bollard: 0xf3f5f0,
  curb: 0xb8b2a7,
  yellowCurb: 0xd8bd3d,
  barricade: 0x817a73,
  sourceBlue: 0x58a6c9,
  approximateAmber: 0xd39a3a,
  contextBlue: 0x6c84a0
};

export interface SceneState {
  scenarioId: ScenarioId;
  selectedId: string;
  showSources: boolean;
  showMaterials: boolean;
  winterMode: boolean;
}

export interface Viewer {
  render(state: SceneState): void;
  focusOn(targetId: string): void;
  dispose(): void;
}

interface SceneObjects {
  root: THREE.Group;
  sourceLabels: THREE.Group;
  materialDetails: THREE.Group;
}

export function createViewer(canvas: HTMLCanvasElement): Viewer {
  const renderer = new THREE.WebGLRenderer({canvas, antialias: true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0xe9ece8);
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xe9ece8, 75, 160);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
  camera.position.set(12, -34, 30);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.target.set(35, 0, 0);

  addLights(scene);

  const objects: SceneObjects = {
    root: new THREE.Group(),
    sourceLabels: new THREE.Group(),
    materialDetails: new THREE.Group()
  };
  scene.add(objects.root, objects.sourceLabels, objects.materialDetails);

  let animationFrame = 0;

  function resize(): void {
    const {clientWidth, clientHeight} = canvas;
    if (canvas.width !== clientWidth || canvas.height !== clientHeight) {
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / Math.max(clientHeight, 1);
      camera.updateProjectionMatrix();
    }
  }

  function animate(): void {
    resize();
    controls.update();
    renderer.render(scene, camera);
    animationFrame = window.requestAnimationFrame(animate);
  }

  animate();

  return {
    render(state: SceneState): void {
      clearGroup(objects.root);
      clearGroup(objects.sourceLabels);
      clearGroup(objects.materialDetails);
      buildScene(objects, state);
    },
    focusOn(targetId: string): void {
      const targetStation = stationForTarget(targetId);
      const x = stationToX(targetStation);
      controls.target.set(x, 0, 0);
      camera.position.set(x + 10, -32, 24);
    },
    dispose(): void {
      window.cancelAnimationFrame(animationFrame);
      renderer.dispose();
      controls.dispose();
      clearGroup(objects.root);
      clearGroup(objects.sourceLabels);
      clearGroup(objects.materialDetails);
    }
  };
}

function addLights(scene: THREE.Scene): void {
  const ambient = new THREE.HemisphereLight(0xffffff, 0x66706a, 2.4);
  scene.add(ambient);

  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(-30, -40, 80);
  sun.castShadow = true;
  scene.add(sun);
}

function buildScene(objects: SceneObjects, state: SceneState): void {
  addGround(objects.root);
  addRouteSegments(objects, state);
  addNodes(objects, state);
  addContextRibbon(objects.root, state.scenarioId);

  if (state.scenarioId === 'current_council_direction') {
    addCurrentDirectionOverlay(objects, state);
  } else {
    addInfrastructure(objects, state);
  }
}

function addGround(group: THREE.Group): void {
  const geometry = new THREE.PlaneGeometry(92, 32);
  const material = new THREE.MeshStandardMaterial({color: colors.boulevard, roughness: 0.9});
  const ground = new THREE.Mesh(geometry, material);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(35, 0, -0.04);
  group.add(ground);
}

function addRouteSegments(objects: SceneObjects, state: SceneState): void {
  for (const segment of routeModel.segments) {
    const from = findNode(segment.fromNodeId);
    const to = findNode(segment.toNodeId);
    const length = stationToX(to.station) - stationToX(from.station);
    const centerX = stationToX(from.station) + length / 2;
    const laneCount = laneCountFor(segment, state.scenarioId);
    const roadWidth = roadWidthFor(segment, state.scenarioId);

    addBox(objects.root, centerX, 0, 0, length, roadWidth, 0.08, colors.asphalt);
    addLaneLines(objects.root, centerX, length, laneCount, roadWidth);
    addSidewalks(objects.root, centerX, length, roadWidth);

    if (state.scenarioId === 'proposed_interim_pilot') {
      addBikeLanes(objects.root, centerX, length, roadWidth);
      addSegmentSourceLabel(objects.sourceLabels, state, segment, centerX, roadWidth);
    }
  }
}

function addNodes(objects: SceneObjects, state: SceneState): void {
  for (const node of routeModel.nodes) {
    const x = stationToX(node.station);
    addBox(objects.root, x, 0, 0.02, 0.12, 16, 0.04, colors.laneWhite);
    addTextLabel(objects.root, node.label, new THREE.Vector3(x, -8.9, 0.18), 0.32, colors.asphalt);

    if (node.stationCertainty !== 'source_statement' && state.showSources) {
      addTextLabel(
        objects.sourceLabels,
        'approx.',
        new THREE.Vector3(x, 8.8, 0.24),
        0.26,
        colors.approximateAmber
      );
    }
  }
}

function addContextRibbon(group: THREE.Group, scenarioId: ScenarioId): void {
  const color = scenarioId === 'current_council_direction' ? colors.contextBlue : colors.sourceBlue;
  const width = scenarioId === 'baseline' ? 0.2 : 0.32;
  addBox(group, 35, 8.2, 0.08, 78, width, 0.08, color);
}

function addInfrastructure(objects: SceneObjects, state: SceneState): void {
  if (state.scenarioId !== 'proposed_interim_pilot') {
    return;
  }

  for (const element of routeModel.infrastructureElements) {
    if (element.elementType === 'flexible_bollard' && state.winterMode) {
      continue;
    }

  if (element.appliesToSegmentIds) {
      for (const segmentId of element.appliesToSegmentIds) {
        const segment = routeModel.segments.find((candidate) => candidate.id === segmentId);
        if (segment) {
          addInfrastructureForSegment(objects, state, segment, element);
        }
      }
    }

    if (element.appliesToNodeIds) {
      for (const nodeId of element.appliesToNodeIds) {
        addInfrastructureForNode(objects, state, nodeId, element);
      }
    }
  }
}

function addInfrastructureForSegment(
  objects: SceneObjects,
  state: SceneState,
  segment: RouteSegment,
  element: InfrastructureElement
): void {
  const isMaterialDevice = [
    'flexible_bollard',
    'temporary_curb',
    'yellow_temporary_curb',
    'jersey_barricade'
  ].includes(element.elementType);

  if (isMaterialDevice && !state.showMaterials) {
    return;
  }

  const from = findNode(segment.fromNodeId);
  const to = findNode(segment.toNodeId);
  const length = stationToX(to.station) - stationToX(from.station);
  const centerX = stationToX(from.station) + length / 2;
  const roadWidth = roadWidthFor(segment, 'proposed_interim_pilot');

  if (element.elementType === 'flexible_bollard') {
    addRepeatedBollards(objects.materialDetails, centerX, length, roadWidth / 2 - bikeLaneWidth - 0.18);
    addRepeatedBollards(objects.materialDetails, centerX, length, -roadWidth / 2 + bikeLaneWidth + 0.18);
  }

  if (element.elementType === 'temporary_curb') {
    addRepeatedCurbs(objects.materialDetails, centerX, length, roadWidth / 2 - bikeLaneWidth - 0.2, colors.curb);
    addRepeatedCurbs(objects.materialDetails, centerX, length, -roadWidth / 2 + bikeLaneWidth + 0.2, colors.curb);
  }

  if (element.elementType === 'yellow_temporary_curb') {
    addRepeatedCurbs(objects.materialDetails, centerX, length * 0.55, roadWidth / 2 - 0.8, colors.yellowCurb);
  }

  if (element.elementType === 'jersey_barricade') {
    addRepeatedBarriers(objects.materialDetails, centerX, length * 0.55, roadWidth / 2 - 0.7);
  }

  if (element.elementType === 'parking_context') {
    addBox(objects.root, centerX, roadWidth / 2 + 1.3, 0.06, length * 0.82, 0.48, 0.07, colors.approximateAmber);
    addTextLabel(
      objects.root,
      'parking change',
      new THREE.Vector3(centerX, roadWidth / 2 + 2.0, 0.28),
      0.32,
      colors.approximateAmber
    );
  }

  if (state.showSources && element.placementCertainty === 'schematic_placeholder') {
    addTextLabel(
      objects.sourceLabels,
      'schematic placement',
      new THREE.Vector3(centerX, -roadWidth / 2 - 1.4, 0.25),
      0.25,
      colors.approximateAmber
    );
  }
}

function addInfrastructureForNode(
  objects: SceneObjects,
  state: SceneState,
  nodeId: string,
  element: InfrastructureElement
): void {
  const node = findNode(nodeId);
  const x = stationToX(node.station);

  if (element.elementType === 'intersection_restriction') {
    addBox(objects.root, x, 0, 0.18, 1.6, 1.6, 0.06, colors.laneYellow);
    addTextLabel(objects.root, 'No left', new THREE.Vector3(x, -6.8, 0.5), 0.34, colors.laneYellow);
  }

  if (element.elementType === 'transit_mixing_zone') {
    addBox(objects.root, x, -4.4, 0.15, 3.6, 1.6, 0.22, 0x4f6378);
    addTextLabel(objects.root, 'bus mix', new THREE.Vector3(x, -6.1, 0.5), 0.32, colors.sourceBlue);
  }

  if (state.showSources) {
    addTextLabel(objects.sourceLabels, element.certainty, new THREE.Vector3(x, 6.7, 0.46), 0.24, colors.sourceBlue);
  }
}

function addCurrentDirectionOverlay(objects: SceneObjects, state: SceneState): void {
  addBox(objects.root, 35, 0, 0.22, 73, 7, 0.08, colors.contextBlue);
  addTextLabel(
    objects.root,
    'Current direction: permanent design pending; no sourced 2027 geometry',
    new THREE.Vector3(35, -1, 0.7),
    0.48,
    colors.asphalt
  );

  if (state.showSources) {
    addTextLabel(objects.sourceLabels, 'FACT-CURRENT-DIRECTION', new THREE.Vector3(35, 3.2, 0.7), 0.32, colors.sourceBlue);
  }
}

function addLaneLines(group: THREE.Group, centerX: number, length: number, laneCount: number, roadWidth: number): void {
  if (laneCount < 2) {
    return;
  }

  const spacing = roadWidth / laneCount;
  for (let index = 1; index < laneCount; index += 1) {
    const y = -roadWidth / 2 + spacing * index;
    addBox(group, centerX, y, 0.08, length * 0.96, 0.05, 0.025, colors.laneWhite);
  }
  addBox(group, centerX, 0, 0.09, length * 0.96, 0.07, 0.03, colors.laneYellow);
}

function addSidewalks(group: THREE.Group, centerX: number, length: number, roadWidth: number): void {
  addBox(group, centerX, roadWidth / 2 + 1.1, 0.04, length, 1.25, 0.08, colors.concrete);
  addBox(group, centerX, -roadWidth / 2 - 1.1, 0.04, length, 1.25, 0.08, colors.concrete);
}

function addBikeLanes(group: THREE.Group, centerX: number, length: number, roadWidth: number): void {
  const yNorth = roadWidth / 2 - bikeLaneWidth / 2 - shoulderWidth;
  const ySouth = -roadWidth / 2 + bikeLaneWidth / 2 + shoulderWidth;
  addBox(group, centerX, yNorth, 0.11, length * 0.96, bikeLaneWidth, 0.035, colors.bikeLane);
  addBox(group, centerX, ySouth, 0.11, length * 0.96, bikeLaneWidth, 0.035, colors.bikeLane);
  addBox(group, centerX, yNorth - bikeLaneWidth / 2, 0.14, length * 0.96, 0.07, 0.04, colors.laneWhite);
  addBox(group, centerX, ySouth + bikeLaneWidth / 2, 0.14, length * 0.96, 0.07, 0.04, colors.laneWhite);
}

function addSegmentSourceLabel(
  group: THREE.Group,
  state: SceneState,
  segment: RouteSegment,
  centerX: number,
  roadWidth: number
): void {
  if (!state.showSources) {
    return;
  }
  const certainty = segment.proposedInterimPilot.certainty;
  addTextLabel(group, certainty, new THREE.Vector3(centerX, roadWidth / 2 + 2.2, 0.3), 0.25, colors.sourceBlue);
}

function addRepeatedCurbs(group: THREE.Group, centerX: number, length: number, y: number, color: number): void {
  const count = Math.max(3, Math.floor(length / 3.4));
  for (let index = 0; index < count; index += 1) {
    const offset = -length / 2 + (index + 0.5) * (length / count);
    addBox(group, centerX + offset, y, 0.25, 1.5, 0.32, 0.28, color);
  }
}

function addRepeatedBollards(group: THREE.Group, centerX: number, length: number, y: number): void {
  const count = Math.max(4, Math.floor(length / 2.8));
  for (let index = 0; index < count; index += 1) {
    const offset = -length / 2 + (index + 0.5) * (length / count);
    addCylinder(group, centerX + offset, y, 0.48, 0.06, 0.72, colors.bollard);
    addBox(group, centerX + offset, y, 0.68, 0.14, 0.14, 0.05, colors.sourceBlue);
  }
}

function addRepeatedBarriers(group: THREE.Group, centerX: number, length: number, y: number): void {
  const count = Math.max(2, Math.floor(length / 5.5));
  for (let index = 0; index < count; index += 1) {
    const offset = -length / 2 + (index + 0.5) * (length / count);
    addBox(group, centerX + offset, y, 0.42, 2.8, 0.42, 0.7, colors.barricade);
    addBox(group, centerX + offset, y - 0.23, 0.8, 2.2, 0.05, 0.05, colors.sourceBlue);
  }
}

function addCylinder(
  group: THREE.Group,
  x: number,
  y: number,
  z: number,
  radius: number,
  height: number,
  color: number
): THREE.Mesh {
  const geometry = new THREE.CylinderGeometry(radius, radius, height, 12);
  const material = new THREE.MeshStandardMaterial({color, roughness: 0.55});
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.rotation.x = Math.PI / 2;
  group.add(mesh);
  return mesh;
}

function addBox(
  group: THREE.Group,
  x: number,
  y: number,
  z: number,
  length: number,
  width: number,
  height: number,
  color: number
): THREE.Mesh {
  const geometry = new THREE.BoxGeometry(Math.max(length, 0.05), Math.max(width, 0.05), Math.max(height, 0.02));
  const material = new THREE.MeshStandardMaterial({color, roughness: 0.78, metalness: 0.02});
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  group.add(mesh);
  return mesh;
}

function addTextLabel(group: THREE.Group, text: string, position: THREE.Vector3, size: number, color: number): void {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) {
    return;
  }

  canvas.width = 768;
  canvas.height = 160;
  context.fillStyle = 'rgba(250, 250, 246, 0.86)';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = `#${color.toString(16).padStart(6, '0')}`;
  context.font = '600 42px Arial, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, canvas.width / 2, canvas.height / 2, canvas.width - 28);

  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.SpriteMaterial({map: texture, transparent: true});
  const sprite = new THREE.Sprite(material);
  sprite.position.copy(position);
  sprite.scale.set(size * 8, size * 1.7, 1);
  group.add(sprite);
}

function clearGroup(group: THREE.Group): void {
  while (group.children.length > 0) {
    const child = group.children.pop();
    if (child) {
      disposeObject(child);
    }
  }
}

function disposeObject(object: THREE.Object3D): void {
  if (object instanceof THREE.Mesh) {
    object.geometry.dispose();
    if (Array.isArray(object.material)) {
      for (const material of object.material) {
        material.dispose();
      }
    } else {
      object.material.dispose();
    }
  }

  if (object instanceof THREE.Sprite && object.material.map) {
    object.material.map.dispose();
    object.material.dispose();
  }

  for (const child of object.children) {
    disposeObject(child);
  }
}

function stationForTarget(targetId: string): number {
  const node = routeModel.nodes.find((candidate) => candidate.id === targetId);
  if (node) {
    return node.station;
  }

  const segment = routeModel.segments.find((candidate) => candidate.id === targetId);
  if (segment) {
    const from = findNode(segment.fromNodeId);
    const to = findNode(segment.toNodeId);
    return (from.station + to.station) / 2;
  }

  return 600;
}

function laneCountFor(segment: RouteSegment, scenarioId: ScenarioId): number {
  if (scenarioId === 'proposed_interim_pilot') {
    return segment.proposedInterimPilot.vehicleLaneCount ?? 2;
  }
  if (scenarioId === 'current_council_direction') {
    return segment.baseline.vehicleLaneCount ?? 2;
  }
  return segment.baseline.vehicleLaneCount ?? 2;
}

function roadWidthFor(segment: RouteSegment, scenarioId: ScenarioId): number {
  const laneCount = laneCountFor(segment, scenarioId);
  const baseWidth = laneCount * laneWidth;
  if (scenarioId === 'proposed_interim_pilot') {
    return baseWidth + bikeLaneWidth * 2 + shoulderWidth * 2;
  }
  return baseWidth;
}

function stationToX(station: number): number {
  return station * stationScale;
}
