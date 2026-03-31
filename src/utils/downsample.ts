import type { TrackPoint } from '../types';

export function downsample(points: TrackPoint[], factor: number): TrackPoint[] {
  return points.filter((_, i) => i % factor === 0);
}
