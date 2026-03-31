import type { TrackPoint } from '../types';
import { useLOD } from '../hooks/useLOD';

interface Props {
  points: TrackPoint[];
}

export function SceneContent({ points }: Props) {
  const lodPoints = useLOD(points);

  console.debug(`LOD: rendering with ${lodPoints.length}/${points.length} points`);

  return null;
}
