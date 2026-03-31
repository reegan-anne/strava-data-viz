# Strava Elevation Visualizer

A 3D elevation visualization built with React Three Fiber and D3.js. Upload a GPX file from Strava (or any GPS device) and explore your route in an interactive 3D scene with elevation-driven color gradients.

Companion project to the blog post: [Visualizing Strava Data with D3.js](https://reeganalward.com/engineering/blog/visualizing-strava-data)

## Features

- **GPX parsing** — Extracts track points (lat, lon, elevation, time) from GPX files using the native DOMParser
- **D3.js data transformation** — Maps GPS coordinates into 3D space with linear and sequential color scales
- **3D rendering** — React Three Fiber scene with orbit controls, ambient/point lighting, and a grid helper
- **Elevation coloring** — Vertex colors driven by elevation via D3's Viridis color scale
- **Level of Detail** — Automatic downsampling based on camera distance using `useFrame`
- **Instanced markers** — Key points rendered with Three.js instancing for performance
- **Interactive points** — Hover and click feedback on route markers

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173 and the sample GPX route loads automatically. Upload your own `.gpx` file using the file picker.

## Tech Stack

- React 19 + TypeScript + Vite
- Three.js + React Three Fiber + Drei
- D3.js (scales and color interpolation)

## Project Structure

```
src/
  types.ts              # TrackPoint and ScaleSet type definitions
  utils/
    parseGPX.ts         # GPX XML parser (native DOMParser)
    createScales.ts     # D3 scales for coordinate mapping
    downsample.ts       # Point reduction utility
  hooks/
    useLOD.ts           # Level-of-detail hook (useFrame-based)
  components/
    ElevationMap.tsx     # Main scene orchestrator
    ColoredElevationLine.tsx  # Vertex-colored 3D line
    Markers.tsx          # Instanced sphere markers
    InteractivePoint.tsx # Hover/click point meshes
    SceneContent.tsx     # LOD demo (Canvas child)
  App.tsx               # File upload + scene wrapper
public/
  sample-route.gpx      # Sample trail run data
```
