import { useState, useEffect, useCallback } from 'react';
import { parseGPX } from './utils/parseGPX';
import { downsample } from './utils/downsample';
import type { TrackPoint } from './types';
import { ElevationMap } from './components/ElevationMap';

function App() {
  const [points, setPoints] = useState<TrackPoint[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load sample GPX on mount
  useEffect(() => {
    fetch('/sample-route.gpx')
      .then(res => res.text())
      .then(text => {
        const parsed = parseGPX(text);
        setPoints(parsed.length > 500 ? downsample(parsed, 5) : parsed);
      })
      .catch(err => setError(err.message));
  }, []);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const parsed = parseGPX(text);
      setPoints(parsed.length > 500 ? downsample(parsed, 5) : parsed);
      setError(null);
    };
    reader.readAsText(file);
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#111', color: '#fff', fontFamily: 'system-ui' }}>
      <div style={{ position: 'absolute', top: 16, left: 16, zIndex: 10 }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Strava Elevation Visualizer</h1>
        <p style={{ margin: '8px 0', fontSize: '0.875rem', opacity: 0.7 }}>
          Upload a GPX file or explore the sample route
        </p>
        <input
          type="file"
          accept=".gpx"
          onChange={handleFileUpload}
          style={{ marginTop: 8 }}
        />
      </div>

      {error && (
        <div style={{ position: 'absolute', top: 100, left: 16, color: 'red', zIndex: 10 }}>
          Error: {error}
        </div>
      )}

      {points ? (
        <ElevationMap points={points} />
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          Loading sample route...
        </div>
      )}
    </div>
  );
}

export default App;
