import { useState } from 'react';
import { useFrame } from '@react-three/fiber';
import type { TrackPoint } from '../types';
import { downsample } from '../utils/downsample';

export function useLOD(points: TrackPoint[]): TrackPoint[] {
  const [factor, setFactor] = useState(1);

  useFrame(({ camera }) => {
    const distance = camera.position.length();
    const newFactor = distance > 100 ? 10 :
                      distance > 50 ? 5 : 1;
    if (newFactor !== factor) {
      setFactor(newFactor);
    }
  });

  return downsample(points, factor);
}
