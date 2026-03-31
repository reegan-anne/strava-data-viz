import { Instances, Instance } from '@react-three/drei';
import type { TrackPoint, ScaleSet } from '../types';

interface Props {
  keyPoints: TrackPoint[];
  scales: ScaleSet;
}

export function Markers({ keyPoints, scales }: Props) {
  return (
    <Instances limit={100}>
      <sphereGeometry args={[0.5]} />
      <meshStandardMaterial color="red" />
      {keyPoints.map((point, i) => (
        <Instance
          key={i}
          position={[
            scales.x(point.lon),
            scales.y(point.elevation),
            scales.z(point.lat)
          ]}
        />
      ))}
    </Instances>
  );
}
