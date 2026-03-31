import { useState } from 'react';
import type { TrackPoint, ScaleSet } from '../types';

interface Props {
  point: TrackPoint;
  scales: ScaleSet;
  onClick: (point: TrackPoint) => void;
}

export function InteractivePoint({ point, scales, onClick }: Props) {
  const [hovered, setHovered] = useState(false);

  const position: [number, number, number] = [
    scales.x(point.lon),
    scales.y(point.elevation),
    scales.z(point.lat)
  ];

  return (
    <mesh
      position={position}
      onClick={() => onClick(point)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.5 : 1}
    >
      <sphereGeometry args={[0.3]} />
      <meshStandardMaterial
        color={hovered ? 'yellow' : 'white'}
      />
    </mesh>
  );
}
