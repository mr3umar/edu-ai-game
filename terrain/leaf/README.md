# Lavender leaf

Use `?leaf&studio&quiet` for the close-up or `?treehouse&studio` to judge the silhouette. The model replaces one front leaf in `crown.ts`.

- `sculpt.py` builds and subdivides a closed mesh in Blender. From discovery-island run `blender -b --python-exit-code 1 -P terrain/leaf/sculpt.py` to regenerate `mesh.ts`.
- `lavender.ts` unpacks its positions, cross sections and indices and places it in the canopy.
- `surface.ts` generates color, normal and roughness textures in leaf coordinates. Transmission uses the section depth as an approximation.

After changing the mesh or placement, follow the Studio README to rebake indirect lighting and rebuild the viewer.
