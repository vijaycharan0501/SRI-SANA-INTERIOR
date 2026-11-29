# Blender to GLB Workflow for Sri Sana Modular Interior

This directory is configured to load real 3D models exported from Blender, 3ds Max, or SketchUp.

## File Location
Place your exported Blender apartment model here:
`public/models/luxury-apartment.glb`

## Blender Export Guidelines
1. **Format:** GLTF 2.0 Binary (`.glb`)
2. **Units:** Metric (Meters), Scale 1.0 (apply all transformations with `Ctrl + A` -> `All Transforms`).
3. **Materials:** Use Blender Principled BSDF (Roughness, Metallic, Normal maps).
4. **Compression:** Enable **Draco Mesh Compression** in Blender export settings for fast web loading (compression level 7).
5. **Lighting:** Keep baked lightmaps or ambient occlusion in the Base Color / Emission channel if pre-baked in Blender Cycles.
6. **Object Naming Convention:**
   - `Room_Foyer`
   - `Room_Living`
   - `Room_Dining`
   - `Room_Kitchen`
   - `Room_MasterBed`
   - `Room_GuestBed`
   - `Room_Bathroom`
   - `Room_Balcony`

When `luxury-apartment.glb` is placed in this directory, the website's `GLBModelLoader` will automatically detect and render it in place of the procedural 8-room suite.
