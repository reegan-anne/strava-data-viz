import { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { TrackPoint } from '../types';
import { createScales } from '../utils/createScales';
import { ColoredElevationLine } from './ColoredElevationLine';
import { Markers } from './Markers';
import { InteractivePoint } from './InteractivePoint';
import { SceneContent } from './SceneContent';

interface Props {
  points: TrackPoint[];
}

export function ElevationMap({ points }: Props) {
  const scales = useMemo(() => createScales(points), [points]);

  // Pick evenly spaced key points for markers (every 10% of route)
  const keyPoints = useMemo(() => {
    const step = Math.max(1, Math.floor(points.length / 10));
    return points.filter((_, i) => i % step === 0);
  }, [points]);

  const handlePointClick = (point: TrackPoint) => {
    console.log(
      `Elevation: ${point.elevation.toFixed(0)}m | ` +
      `Lat: ${point.lat.toFixed(5)} | Lon: ${point.lon.toFixed(5)} | ` +
      `Time: ${point.time.toLocaleString()}`
    );
  };

  return (
    <Canvas camera={{ position: [0, 30, 60], fov: 60 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 40, 10]} />

      <SceneContent points={points} />

      <ColoredElevationLine points={points} scales={scales} />

      <Markers keyPoints={keyPoints} scales={scales} />

      {keyPoints.map((point, i) => (
        <InteractivePoint
          key={i}
          point={point}
          scales={scales}
          onClick={handlePointClick}
        />
      ))}

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
      />

      <gridHelper args={[100, 100]} />
    </Canvas>
  );
}
