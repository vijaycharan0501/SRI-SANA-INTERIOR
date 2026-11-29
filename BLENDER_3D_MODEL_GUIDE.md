# 3D Architectural Model Pipeline & Blender GLB Guide
## SRI SANA MODULAR INTERIOR DESIGNERS

This guide explains how the real-time 3D walkthrough engine on your website works, and provides step-by-step instructions for modeling or importing a custom 3D luxury apartment from Blender into the website.

---

### 1. How the Real-Time 3D Engine Works

The website's homepage hero is powered by:
- **Three.js** (WebGL 3D rendering engine)
- **React Three Fiber (R3F)** (Declarative Three.js component architecture)
- **Drei** (`OrbitControls`, `Environment`, `Html` overlays)
- **Dual Pipeline:**
  1. **Primary Pipeline:** Automatically checks for `/models/luxury-apartment.glb` in `sri-sana-interior/public/models/`. When placed, it automatically loads and renders your textured Blender model.
  2. **High-Fidelity Procedural Architecture:** While no external `.glb` file is placed, the engine runs our procedural 8-room luxury apartment suite featuring beige marble flooring, acoustic walnut battens, Statuario bookmatched feature walls, fluted brass hardware, and real-time directional sunlight.

---

### 2. The 8 Rooms in the 3BHK Apartment

The camera coordinates, targets, and lighting are calibrated for:

| # | Room Name | Area | Key Architectural Features |
|---|---|---|---|
| **1** | **Entrance Foyer** | 180 sq.ft | Statuario marble border inlay, fluted smoked oak console, brass legs, tinted bronze round mirror. |
| **2** | **Living Room** | 480 sq.ft | Bookmatched marble feature wall, curved bouclé modular sofa, American walnut acoustic battens, LED cove lighting. |
| **3** | **Dining Room** | 260 sq.ft | Calacatta gold marble 8-seater table, suspended brass linear chandelier, Venetian stucco accents. |
| **4** | **Modular Kitchen** | 240 sq.ft | Patagonia quartzite waterfall island, matte charcoal acrylic cabinetry, Blum tip-on hardware. |
| **5** | **Master Bedroom** | 380 sq.ft | King-size custom upholstered headboard with brass inlays, herringbone smoked oak flooring. |
| **6** | **Guest Bedroom** | 240 sq.ft | Tactile linen stucco feature wall, floating study desk, indirect reading pendants. |
| **7** | **Luxury Bathroom** | 140 sq.ft | Bookmatched grey marble, freestanding composite stone soaking tub, champagne gold fixtures. |
| **8** | **Panoramic Balcony** | 210 sq.ft | Weather-resistant teak deck, frameless architectural structural glass railing, vertical planter wall. |

---

### 3. Step-by-Step: How to Create & Export the Model from Blender

#### Step 1: Units and Scale
1. Open **Blender 3.x or 4.x**.
2. Go to **Scene Properties** > **Units**:
   - **Unit System:** Metric
   - **Unit Scale:** 1.0 (1 Blender Unit = 1 Meter)

#### Step 2: Modeling the 3BHK Apartment
1. Model or assemble the walls, floors, ceilings, and furniture using the spatial layout matching the camera coordinates:
   - Foyer: `[-10, 0, 2]`
   - Living Room: `[0, 0, 0]`
   - Dining Room: `[6.5, 0, 2]`
   - Kitchen: `[11.5, 0, -3]`
   - Master Bedroom: `[-6.5, 0, -9]`
   - Guest Bedroom: `[3.5, 0, -9]`
   - Bathroom: `[-11, 0, -9]`
   - Balcony: `[0, 0, 9]`
2. Keep the floor level at `Y = 0` (or `Y = -0.6`).

#### Step 3: PBR Materials & Textures
1. Use **Principled BSDF** shaders for all materials:
   - **Marble:** Base Color (diffuse map), Roughness `0.15 - 0.25`, Normal map.
   - **Wood / Walnut:** Base Color, Roughness `0.45 - 0.6`.
   - **Champagne Gold / Brass:** Base Color `#C5A46D`, Metallic `0.8 - 0.9`, Roughness `0.25 - 0.35`.
   - **Glass / Windows:** Transmission `1.0`, Roughness `0.05`, IOR `1.52`.
2. Pack all texture maps as **JPEG** or **WebP** with resolutions of **2048x2048** or **1024x1024** to ensure fast web streaming.

#### Step 4: Exporting to GLTF / GLB Format
1. Select the models in Blender: `File` > `Export` > **glTF 2.0 (.glb/.gltf)**.
2. In the export settings panel:
   - **Format:** `glTF Binary (.glb)` (packs all geometry, materials, and textures into one optimized file).
   - **Include:** `Selected Objects` (or uncheck lights/cameras if you want to use the website's Three.js lighting rig).
   - **Geometry:** Apply Modifiers: Checked.
   - **Materials:** Export Materials: Checked.
   - **Compression:** Enable **Draco Mesh Compression** (optional, reduces file size by ~60%).
3. Save the file as:
   ```
   sri-sana-interior/public/models/luxury-apartment.glb
   ```

#### Step 5: Automatic Website Loading
- Once `luxury-apartment.glb` is placed in `sri-sana-interior/public/models/`, the website's `GLBModelLoader.jsx` component will **automatically detect it**, hide the procedural scene, and render your Blender model in the 3D walkthrough with shadows, orbit controls, room navigation, and lighting modes.
