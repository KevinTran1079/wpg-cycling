import './style.css';
import {routeModel} from './data';
import {createViewer, type SceneState} from './scene';
import type {CameraPreset, Scenario, ScenarioId} from './types';

const canvas = getRequiredElement<HTMLCanvasElement>('#scene-canvas');
const sectionSelect = getRequiredElement<HTMLSelectElement>('#section-select');
const selectedTitle = getRequiredElement<HTMLElement>('#selected-title');
const selectedDescription = getRequiredElement<HTMLElement>('#selected-description');
const sourceList = getRequiredElement<HTMLUListElement>('#source-list');
const certaintyCopy = getRequiredElement<HTMLElement>('#certainty-copy');
const sourceToggle = getRequiredElement<HTMLInputElement>('#source-toggle');
const materialsToggle = getRequiredElement<HTMLInputElement>('#materials-toggle');
const winterToggle = getRequiredElement<HTMLInputElement>('#winter-toggle');
const scenarioButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.scenario-button'));

const viewer = createViewer(canvas);

const state: SceneState = {
  scenarioId: 'proposed_interim_pilot',
  selectedId: 'overview',
  showSources: true,
  showMaterials: true,
  winterMode: false
};

initializeSectionSelect();
bindControls();
render();

function initializeSectionSelect(): void {
  const presets = routeModel.cameraPresets;
  for (const preset of presets) {
    const option = document.createElement('option');
    option.value = preset.targetNodeId ?? preset.targetSegmentId ?? preset.id;
    option.textContent = preset.label;
    sectionSelect.append(option);
  }
  sectionSelect.value = 'overview';
}

function getRequiredElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) {
    throw new Error(`Missing required element: ${selector}`);
  }
  return element;
}

function bindControls(): void {
  sectionSelect.addEventListener('change', () => {
    state.selectedId = sectionSelect.value;
    viewer.focusOn(state.selectedId);
    render();
  });

  sourceToggle.addEventListener('change', () => {
    state.showSources = sourceToggle.checked;
    render();
  });

  materialsToggle.addEventListener('change', () => {
    state.showMaterials = materialsToggle.checked;
    render();
  });

  winterToggle.addEventListener('change', () => {
    state.winterMode = winterToggle.checked;
    render();
  });

  for (const button of scenarioButtons) {
    button.addEventListener('click', () => {
      state.scenarioId = button.dataset.scenario as ScenarioId;
      render();
    });
  }
}

function render(): void {
  viewer.render(state);
  updateScenarioButtons();
  updateInspector();
}

function updateScenarioButtons(): void {
  for (const button of scenarioButtons) {
    const isActive = button.dataset.scenario === state.scenarioId;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  }
}

function updateInspector(): void {
  const selectedPreset = findPreset(state.selectedId);
  const scenario = findScenario(state.scenarioId);
  const selectedLabel = selectedPreset?.label ?? 'Corridor overview';
  selectedTitle.textContent = selectedLabel;
  selectedDescription.textContent = scenario.description;
  certaintyCopy.textContent = certaintyText(state.scenarioId, selectedPreset);
  renderSources(scenario, selectedPreset);
}

function renderSources(scenario: Scenario, preset: CameraPreset | undefined): void {
  sourceList.replaceChildren();
  const sourceIds = new Set<string>();

  for (const factId of scenario.factIds) {
    sourceIds.add(factId);
  }

  if (preset?.targetNodeId) {
    const node = routeModel.nodes.find((candidate) => candidate.id === preset.targetNodeId);
    for (const sourceId of node?.sourceIds ?? []) {
      sourceIds.add(sourceId);
    }
  }

  if (preset?.targetSegmentId) {
    const segment = routeModel.segments.find((candidate) => candidate.id === preset.targetSegmentId);
    const treatment = state.scenarioId === 'baseline' ? segment?.baseline : segment?.proposedInterimPilot;
    if (treatment?.parkingContext) {
      sourceIds.add('FACT-PARKING-REMOVAL');
    }
  }

  for (const sourceId of sourceIds) {
    const item = document.createElement('li');
    item.textContent = sourceId;
    sourceList.append(item);
  }
}

function certaintyText(scenarioId: ScenarioId, preset: CameraPreset | undefined): string {
  if (scenarioId === 'current_council_direction') {
    return 'Context only: permanent 2027 geometry is not sourced and is intentionally not rendered.';
  }

  if (preset?.targetNodeId) {
    const node = routeModel.nodes.find((candidate) => candidate.id === preset.targetNodeId);
    if (node?.stationCertainty === 'schematic_placeholder') {
      return 'Node location is schematic; civic facts are sourced, but exact stationing needs GIS or design-map extraction.';
    }
  }

  if (scenarioId === 'proposed_interim_pilot') {
    return 'Treatments and materials are sourced; widths, spacing, and exact placement are schematic.';
  }

  return 'Lane-count context is sourced; the baseline scene is a schematic rendering.';
}

function findScenario(scenarioId: ScenarioId): Scenario {
  const scenario = routeModel.scenarios.find((candidate) => candidate.id === scenarioId);
  if (!scenario) {
    throw new Error(`Missing scenario: ${scenarioId}`);
  }
  return scenario;
}

function findPreset(selectedId: string): CameraPreset | undefined {
  return routeModel.cameraPresets.find((preset) => {
    return preset.id === selectedId || preset.targetNodeId === selectedId || preset.targetSegmentId === selectedId;
  });
}
