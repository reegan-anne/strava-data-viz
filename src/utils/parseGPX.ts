import type { TrackPoint } from '../types';

export function parseGPX(gpxString: string): TrackPoint[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(gpxString, 'text/xml');
  const trackpoints = doc.getElementsByTagName('trkpt');

  return Array.from(trackpoints).map(point => ({
    lat: parseFloat(point.getAttribute('lat') || '0'),
    lon: parseFloat(point.getAttribute('lon') || '0'),
    elevation: parseFloat(
      point.getElementsByTagName('ele')[0]?.textContent || '0'
    ),
    time: new Date(
      point.getElementsByTagName('time')[0]?.textContent || ''
    )
  }));
}
