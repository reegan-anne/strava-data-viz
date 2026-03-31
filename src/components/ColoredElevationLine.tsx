import { useMemo } from 'react';
import * as THREE from 'three';
import type { TrackPoint, ScaleSet } from '../types';

interface Props {
  points: TrackPoint[];
  scales: ScaleSet;
}

export function ColoredElevationLine({ points, scales }: Props) {
  const lineObj = useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];

    points.forEach(point => {
      positions.push(
        scales.x(point.lon),
        scales.y(point.elevation),
        scales.z(point.lat)
      );

      const color = new THREE.Color(
        scales.color(point.elevation)
      );
      colors.push(color.r, color.g, color.b);
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(positions, 3)
    );
    geo.setAttribute(
      'color',
      new THREE.Float32BufferAttribute(colors, 3)
    );

    const material = new THREE.LineBasicMaterial({ vertexColors: true });
    return new THREE.Line(geo, material);
  }, [points, scales]);

  return <primitive object={lineObj} />;
}
