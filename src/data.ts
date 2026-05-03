import routeModelRaw from '../generated/spec/route-model.json';
import type {RouteModel, RouteNode, RouteSegment} from './types';

export const routeModel = routeModelRaw as RouteModel;

export function findNode(nodeId: string): RouteNode {
  const node = routeModel.nodes.find((candidate) => candidate.id === nodeId);
  if (!node) {
    throw new Error(`Missing route node: ${nodeId}`);
  }
  return node;
}

export function findSegment(segmentId: string): RouteSegment {
  const segment = routeModel.segments.find((candidate) => candidate.id === segmentId);
  if (!segment) {
    throw new Error(`Missing route segment: ${segmentId}`);
  }
  return segment;
}
