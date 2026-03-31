import * as d3 from 'd3';
import type { TrackPoint, ScaleSet } from '../types';

export function createScales(points: TrackPoint[]): ScaleSet {
  const latExtent = d3.extent(points, d => d.lat) as [number, number];
  const lonExtent = d3.extent(points, d => d.lon) as [number, number];
  const eleExtent = d3.extent(points, d => d.elevation) as [number, number];

  return {
    x: d3.scaleLinear().domain(lonExtent).range([-50, 50]),
    y: d3.scaleLinear().domain(eleExtent).range([0, 20]),
    z: d3.scaleLinear().domain(latExtent).range([-50, 50]),
    color: d3.scaleSequential(d3.interpolateViridis).domain(eleExtent)
  };
}
