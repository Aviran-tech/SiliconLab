# SiliconLab

SiliconLab is a browser based, conceptual 3D walkthrough of nine semiconductor process stages, from a bare silicon wafer to a fictional packaged AI accelerator. Geometry, scale, and process timing are simplified for learning.

## Run locally

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build, run `npm run build`; preview it with `npm run preview`.

## Architecture

- `src/data/stages.ts` contains the nine stage names, descriptions, and labels.
- `src/App.tsx` contains the stage navigation, timeline, playback, controls, educational notes, and the React Three Fiber scene.
- `src/App.css` and `src/index.css` define the responsive dark interface.
- Procedural wafer and package geometry changes with the selected stage. The final package has a ceramic substrate, contact field, copper fan-out, interposer vias, compute tiles, stacked memory, and an animated metal heat spreader. OrbitControls provides orbit, zoom, and pan.
- Vite emits a static site in `dist`, suitable for static hosting such as Vercel.

## Interaction

Select a process step in the left rail or timeline. Drag the scene to orbit, scroll to zoom, and right drag to pan. Toggle wafer scale or microscope scale, hotspots, and layer explosion (Interconnects). Play the sequence to advance through the stages. The final stage exposes selectable package components.

## Deployment

Build with `npm run build`, then deploy `dist` as the static output directory. On Vercel, choose the Vite preset and use `npm run build` as the build command.
