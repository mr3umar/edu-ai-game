# Studio lighting

Studio combines a Cycles indirect diffuse bake with the live sun, sky fill, reflection pass, contact shading and depth-dependent shadow filtering. Original and Cinematic retain their existing lighting. Use the URL flags `?studio`, `?cinematic` or `?original` to choose a starting look.

## Rebuild after changing the island

Run from the discovery-island directory with its npm dependencies installed. The offline tools use Python with Playwright, Pillow, NumPy and SciPy, Chromium at /usr/bin/chromium, and Blender 4.3 with Cycles.

```sh
python terrain/studio/export.py
blender -b -t 2 --python-exit-code 1 -P terrain/studio/bake.py
python terrain/studio/pack.py
./node_modules/.bin/vite build --config terrain/vite.config.mjs
```

Intermediate files go in ../studio-data. Only bounce.png ships with the viewer. It stores linear RGB encoded with a square root and a scale of 1.5. Leave color management off when sampling. The first 640 rows cover the terrain in X and negative Z. The remaining rows hold 32 downward-facing irradiance slices at 20 cm spacing. Objects sample adjacent slices in world space to approximate reflected light without unique UVs for each instance. The shader weights this diffuse color spill by surface orientation, giving downward-facing surfaces warmer light from the ground.

The terrain also stores ambient visibility in alpha. Cycles traces 62 cm around each receiver and the packer encodes visibility as 0.35 + 0.65 × visibility. The runtime uses it to shade indirect light near the ground. Preserve alpha and leave premultiplication off. To refresh only visibility, append `-- --ao-only` to the Blender command, then pack and rebuild.

The bake excludes the moving explorer, animated water, grass blades and individual moss fibers. It simplifies meshes and uses representative albedos for instanced surfaces. Keep the lamp in bake.py aligned with studioSun in daylight.ts. For a Three.js direction (x, y, z), use (-x, z, -y) for the Cycles light ray. The original cove probe volume still supplies occlusion.
