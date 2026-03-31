export interface TrackPoint {
  lat: number;
  lon: number;
  elevation: number;
  time: Date;
}

export interface ScaleSet {
  x: d3.ScaleLinear<number, number>;
  y: d3.ScaleLinear<number, number>;
  z: d3.ScaleLinear<number, number>;
  color: d3.ScaleSequential<string>;
}
