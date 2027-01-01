# Realistic 3D Rendering, Materials, Lighting, Geometry & Blender-to-Web Pipeline

**Canonical skill:** [`skill.md`](../skill.md) (Section 41)

> **Deduplication Contract:** Extends — never duplicates — [`scroll-3d-and-worlds.md`](./scroll-3d-and-worlds.md) (§40: cheap-device FPS gate, 4 fallback tiers, Asset Budget Table, per-asset license verification, `RefractiveHero`, discrete moods, 10-layer droppable stack), [`cinematic-3d-art-direction.md`](./cinematic-3d-art-direction.md) (§22), [`3d-web-experience-director.md`](./3d-web-experience-director.md) (§30), [`s-tier-library-stack.md`](./s-tier-library-stack.md) (§33: concept-first library selection), [`premium-detail-layer-addendum.md`](./premium-detail-layer-addendum.md) (§39), [`content-preservation-and-assets.md`](./content-preservation-and-assets.md) (§37: 2D HDR-by-default applies to 2D imagery only — 3D in-world HDRIs are strictly Hero-tier size-budgeted), and `skill.md §1.0` (template-first direct reuse & hero diversity).

---

## 0. The Realism Floor & Layering Order (Never Cut — ~Zero Runtime Cost)

Every 3D web scene that ships MUST keep these **6 non-negotiable floor traits** intact even under tight budgets:
1. **Environment IBL** (`RoomEnvironment` PMREM or budgeted HDRI)
2. **ACES Filmic tone mapping** (`THREE.ACESFilmicToneMapping`)
3. **Correct color space** (`SRGBColorSpace` for color/emissive maps & output; linear `NoColorSpace` for data maps)
4. **Varied roughness** (spatial roughness map or noise — never flat uniform default roughness)
5. **Beveled edges** (1–2 segments + smooth shading — never razor-sharp CG 90° edges)
6. **Contact grounding** (baked AO, contact shadow decal, or shadow catcher — zero floating meshes)

### Mandatory Look-Dev Build Order (One Layer at a Time)
1. **Materials first** (PBR maps, varied roughness, correct metalness switch, color spaces)
2. **Sun / key & shadows second** (3-point lighting contract, low golden-hour key angle, grounding tier)
3. **Reflections & atmosphere third** (environment IBL mood, reflection fallback)
4. **Fog + tone grade last** (subtle height fog, calibrated ACES exposure, selective post only if FPS allows)

Enable **one layer at a time** and visually inspect before turning on the next.

### Fake-Scene Audit Order
Whenever a 3D scene reads as cheap, flat, plastic, or "CG", audit in this exact sequence:
`Environment → Roughness Variation → Edges → Grounding → Lights → Color Pipeline → Post`

---

## 1. Materials (PBR Discipline & Verified Values)

### 1.1 Core PBR Map Set
- **Albedo / Base Color (`map`):** Pure diffuse reflectance only — **NO baked shadows, NO baked highlights, NO baked AO** inside albedo.
- **Normal (`normalMap`):** Tangent-space **OpenGL convention (`+Y` up)** as required by glTF 2.0 and Three.js (DirectX `-Y` maps invert relief unless green is flipped).
- **Roughness (`roughnessMap`):** Drives microfacet highlight spread (green channel in packed glTF ORM).
- **Ambient Occlusion (`aoMap`):** Darkens crevices under indirect/IBL light only (red channel in packed glTF ORM; requires UV2/matching UV and `R = 1.0` white if unused so indirect light is never zeroed).
- **Height / Displacement (`displacementMap`):** Use **only where silhouette genuinely matters** — **first material feature cut on the web** (core glTF 2.0 does not carry displacement; bake fine relief into normal maps instead).
- **Secondary maps:** `emissiveMap` (selective HDR practicals) and `metalnessMap` (blue channel in ORM).

### 1.2 The Plastic-Look Rule (Roughness Variation)
- **Uniform default roughness is BANNED** on hero and visible foreground objects.
- Roughness MUST vary spatially via a `roughnessMap` or procedural noise texture: **scratches, smudges, fingerprints, wear, and dust modulate roughness first, not albedo color.**
- **Reference scale:** `~0.05` polished metal sharp mirror-like reflection → `~0.80` sanded matte diffuse blur.
- **Import naming trap:** Watch for DCC/marketplace maps authored as **Gloss** or **Smoothness** (`roughness = 1 - gloss`); importing a gloss map directly into `roughnessMap` turns matte surfaces wet and polished metals chalky.

### 1.3 Metalness Switch & Verified Metal Reflectance (`F0`)
- **Metalness is a binary switch:** `0` for dielectrics (wood, stone, plaster, paint, plastic, cloth), `1` for bare conductors (metals). Use intermediate values (`0 < m < 1`) **only** on transition pixels blending dust, rust, paint chips, or oxidation over metal.
- **Metal Base Color = Specular Tint (`F0`):** Bare metals have zero diffuse bounce and reflect `50–100%` tinted specular light (`F0 = baseColor`). Every clean bare metal MUST use a **bright base color (`>= 0.50` linear in dominant channels)** — dark metal albedos look like muddy plastic.
- **Verified PBR Reference Anchors** *(verified against Google Filament PBR Guide, Adobe Substance PBR Guide, Physically Based database, and Lagarde/DONTNOD measured F0 tables — exact values vary slightly by alloy purity, oxidation, and measurement dataset, so treat these as verified starting ranges rather than magic constants)*:

| Bare Metal (`metalness = 1`) | Verified Linear RGB `F0` Range | Verified 8-Bit sRGB Range | Notes |
|---|---|---|---|
| **Gold** | `(1.00, 0.77–0.78, 0.31–0.34)` | `(255, 226–229, 155–158)` | Warm saturated specular; never dark ochre |
| **Copper** | `(0.93–0.96, 0.62–0.64, 0.52–0.54)` | `(247–250, 206–209, 190–194)` | Salmon-rose specular tint |
| **Iron** | `(0.53–0.56, 0.51–0.57, 0.49–0.58)` | `(191–198, 188–198, 185–200)` | Lowest-reflectance common structural metal, still `> 0.5` linear |
| **Aluminium** | `(0.91, 0.92, 0.92)` | `(245, 246, 246)` | High neutral reflectance |

> **Doc-verification note:** Commonly quoted reel sRGB figures (`gold 255,225,155`, `copper 249,207,192`, `iron 195,197,199`, `aluminium 244,245,246`) fall within 1–3 sRGB steps of the Lagarde/DONTNOD charts above, confirming the bright-reflectance rule while reminding authors to check alloy finish and oxidation rather than copying unverified numbers blindly.

### 1.4 Subtle Imperfection System
- Layer subtle real-world cues: slight edge wear on exposed corners, subtle crevice dirt/AO, micro-roughness breakup, and subtle asymmetry between repeated props.
- **Anti-grunge rule:** Overdone rust, heavy scratches, or dirty noise on clean products reads as stylized game grunge and is **banned as a default**.

### 1.5 Texture Color Space, Anisotropy, Resolution & Compression (Verified in Three.js Docs)
- **Color space (`threejs.org/docs/pages/Texture.html`, r152+):**
  - `THREE.ColorManagement.enabled` is `true` by default (Linear-sRGB working space).
  - **Color textures** (`map`, `emissiveMap`, `sheenColorMap`, `specularColorMap`): MUST declare `texture.colorSpace = THREE.SRGBColorSpace` when loaded manually (`GLTFLoader` sets this automatically; manual `TextureLoader` defaults to `THREE.NoColorSpace`, which causes washed, double-brightened colors).
  - **Data textures** (`normalMap`, `roughnessMap`, `metalnessMap`, `aoMap`, `displacementMap`): MUST remain linear (`THREE.NoColorSpace`).
- **Anisotropy for grazing angles (`Texture.anisotropy` & `WebGLRenderer.capabilities.getMaxAnisotropy()`):**
  - Three.js defaults `texture.anisotropy` to `1` (`Texture.DEFAULT_ANISOTROPY`), which blurs floors, roads, and angled walls.
  - Raise grazing-angle surfaces via `texture.anisotropy = Math.min(4 /* or 8 hero */, renderer.capabilities.getMaxAnisotropy())` (capped by tier & measured FPS; mutating after initial GPU upload requires `texture.needsUpdate = true`).
- **Resolution tiers within §40.0.4's Asset KB Budget (by screen coverage & POI distance):**
  - Hero / close-up focal object: `2048px` max
  - Mid-distance object or tileable floor/wall: `1024px` (with `THREE.RepeatWrapping` + verified seam check)
  - Small/distant props: `512px` or shared texture atlas
  - Maintain **consistent texel density** across adjacent meshes so crisp props never sit next to blurry floors.
- **Compression:** Prefer **KTX2 / Basis Universal** (`ETC1S` for sRGB color/emissive maps; `UASTC` for linear normal and packed ORM maps to avoid compression artifacts); ship sized **WebP/JPG** as fallback.
- **Licensing (aligned with §40.0.5):** Poly Haven, ambientCG, and texture libraries are starting points — verify and record the **individual asset license** before shipping; never trust a reel's casual CC0 claim.

---

## 2. Lighting & Rendering Pipeline

### 2.1 Environment IBL & Mood State
- **No-environment diagnostic:** If bare metal renders black or muddy dark grey, the scene is **missing an environment map**, not missing more direct lights.
- **Tiered IBL rule (verified in `threejs.org/docs/pages/RoomEnvironment.html` & `PMREMGenerator.html`):**
  - **Standard / Reduced / Cheap tiers (zero KB):** Generate studio IBL procedurally using `RoomEnvironment` + `PMREMGenerator` and dispose temporary generators:
    ```ts
    import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
    const environment = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(environment, 0.04).texture;
    environment.dispose();
    pmrem.dispose();
    ```
  - **Hero tier only:** Load a size-budgeted equirectangular HDRI (`<= 250 KB` per §40.0.4) via `HDRLoader` (replaced `RGBELoader` in Three.js r180+) and assign to `scene.environment`.
- **Environment choice IS the mood state** — tie environment preset + lighting balance directly to §40.2's discrete moods (`noon | dusk | midnight`) rather than running continuous real-time sun simulation.

### 2.2 Kill Flat Ambient — The 3-Point Lighting Contract
- Never flood a scene with high flat `AmbientLight` — it erases form, crevices, and depth.
- **Key light:** Positioned above and to the side (`< 45°` elevation); owns primary form modeling and shadow direction. **Only shadow-casting light by default.** For exterior/architectural scenes, default to **low golden-hour sun** for long, soft, sculptural shadows — not harsh overhead noon.
- **Fill light:** Opposite side, weaker intensity; owns shadow contrast. **Fill-to-key ratio is the mood dial** (low fill = dramatic/moody; higher fill = bright catalog/product).
- **Rim / back light:** Behind subject; carves silhouette separation from the background.

### 2.3 Color Pipeline Checklist (Verified in `threejs.org/docs/pages/WebGLRenderer.html`)
1. `THREE.ColorManagement.enabled = true` (default).
2. Color/emissive textures explicitly tagged `THREE.SRGBColorSpace`; data textures `THREE.NoColorSpace`.
3. `renderer.toneMapping = THREE.ACESFilmicToneMapping` *(Three.js defaults to `THREE.NoToneMapping`, so this MUST be set explicitly; `AgXToneMapping` and `NeutralToneMapping` are built-in alternatives when hue preservation under bright highlights is preferred)*.
4. `renderer.toneMappingExposure = 1` *(default starting point; tune per scene)*.
5. `renderer.outputColorSpace = THREE.SRGBColorSpace` *(default since r152 for direct screen/XR targets; **CRITICAL:** when rendering through `EffectComposer`, append `OutputPass` as the final pass because `renderer.outputColorSpace` and `toneMapping` do not automatically apply to custom render targets)*.
- **Quick check:** Washed-out milky colors = `SRGBColorSpace` missing on color textures; clipped/burnt white highlights = tone mapping missing (`NoToneMapping`).

### 2.4 Grounding Tiers (In Cost Order) & Baked Lighting Tier
1. **Baked AO / occlusion map or vertex colors** *(cheapest — ~zero runtime cost)*
2. **Contact-shadow blob / decal** under resting base
3. **Ground shadow catcher** (`ShadowMaterial` or soft directional shadow map with explicit Low / Medium / High map-size & filter tiers)
4. **Dynamic PCSS / SSAO / GTAO** *(desktop Full tier only)*
- **Shadowless light rule:** Shadowless lights (e.g., `RectAreaLight`) MUST be paired with baked AO or contact-shadow grounding — otherwise objects visually float.
- **Baked Lighting Tier (Static Scenes):** For static architectural interiors, showrooms, or hero pedestals, **baked lightmaps** (Cycles GI + colored soft shadows) are a named first-class tier delivering film-grade lighting at `~zero` runtime cost.

### 2.5 Reduced-Tier Post & Atmosphere Cut Order (Reconciled with §40.2)
Drop effects in this exact cost-to-impact order when stepping down to Tier 2 (Reduced), keeping the Realism Floor (§0) intact longest:
1. **DOF / Motion Blur / Chromatic Aberration / Film Grain / Vignette** *(cut 1st)*
2. **Volumetric Fog / God Rays** *(replace with cheap height fog stand-in)*
3. **Planar / SSR Reflections** *(fall back to environment IBL reflection)*
4. **GTAO / SSAO** *(fall back to baked AO / contact grounding)*
5. **Bloom** *(halve resolution first, then disable)*
6. **Shadow samples & shadow-map resolution** *(also cuts `transmission` / `dispersion` on `RefractiveHero` per §40.1)*
7. **Height / Displacement maps** *(normal map only)*
8. **DPR cap** *(step down per tier)*

- **Antialiasing + DPR cap per tier:** Name explicit AA and DPR settings per tier and **verify them with measured FPS on the target mid/low-end device profile** under §40.0.1's Cheap-Device FPS Gate (never guess; disable MSAA on analytical-AA fullscreen-quad shaders to avoid unnecessary 4× fill-rate cost).

---

## 3. Geometry & Scene Craft

- **Mandatory Edge Bevels:** Bevel every visible edge (**1–2 segments + smooth shading** for web budgets). Perfectly sharp mathematical 90° edges are **banned** on hero and close-up objects.
- **Normals & Subdivision:** Use **smooth-by-angle / weighted normals** so flat faces stay crisp while beveled rims catch clean specular highlights. Subdivide **only where silhouette curvature demands**, capped by on-screen pixel size; prefer **bevel + normal map** over heavy raw subdivision.
- **Real-World Scale & UVs:** Author strictly in **real-world metres** and apply transforms (`Ctrl+A` Rotation & Scale) before export. Run a **relative scale audit** across door / avatar / tree / prop heights before integrating. Use clean **non-overlapping UVs** for every textured or baked mesh. Decimate / build LODs for distant props with a baked normal map preserving the silhouette read.
- **Contact Grounding Rule:** Every resting object sits firmly on its supporting surface with the **darkest value at the contact seam** — zero floating gap and zero accidental floor penetration. Add subtle AO dirt/darkening inside corners and crevices.
- **Instancing Variation & Foliage:** Repeated props, rocks, trees, and tiles MUST use `THREE.InstancedMesh` with **per-instance rotation, scale, and subtle color jitter** plus **clustered natural distribution** — **identical grid clones are banned**. Budget foliage alpha-card overdraw strictly by quality tier, drive gentle wind sway in a vertex shader (frozen under `prefers-reduced-motion: reduce`), and enforce mobile instance caps.

---

## 4. Blender-to-Web Pipeline (glTF 2.0 / GLB Shipping Truth)

- **Cycles vs. Eevee / glTF Truth:** Use **Cycles** for baking (AO, lightmaps, PBR textures) and hero look-dev previews, but treat **Eevee / a neutral glTF viewer as shipping truth** — if an asset only looks realistic in Cycles, it will ship broken on the web.
- **Bake Every Procedural Node:** glTF 2.0 does **not** carry Blender shader node graphs. Bake every procedural effect (**Noise, Voronoi, ColorRamps, Ambient Occlusion node, Bevel node, Geometry Pointiness, Hue/Saturation/Value tweaks, Mix chains**) into image textures, then rebuild the export material as **one single Principled BSDF** fed exclusively by `Image Texture` nodes and scalar factors.
- **Baked AO via `glTF Material Output` (Verified in Blender glTF 2.0 I/O Docs):**
  - Principled BSDF has no native AO input. Enable **Shader Editor Add-ons** in Blender's glTF 2.0 add-on preferences, add `Add → Output → glTF Material Output`, and route the baked **ORM** texture (`Color Space: Non-Color`) through `Separate Color` (RGB mode):
    - **Red → `glTF Material Output` → `Occlusion`** (`occlusionTexture`)
    - **Green → Principled BSDF → `Roughness`** (`metallicRoughnessTexture.g`)
    - **Blue → Principled BSDF → `Metallic`** (`metallicRoughnessTexture.b`)
  - If an asset has no baked AO, leave Red filled with white (`1.0`) or disconnect `Occlusion` (an all-black Red channel destroys indirect lighting).
- **Mandatory Export Checklist:**
  1. **Apply Modifiers:** Tick *Data → Mesh → Apply Modifiers* (**OFF by default** in Blender's glTF 2.0 exporter — leaving it off silently strips Bevel, Mirror, and Subdivision modifiers).
  2. **Apply Transforms:** `Ctrl+A → Rotation & Scale`, export with **Transform → `+Y Up`** enabled.
  3. **Convert Non-Mesh Objects:** Convert curves, text, and particle systems into real meshes or instanced cards; **Realize Instances** on Geometry Nodes modifiers where required.
  4. **Recreate Lighting in Three.js:** Do not expect Blender's World shader or area-light rig to carry verbatim — rebuild the environment (`RoomEnvironment` / budgeted HDRI) and 3-point lights cleanly in Three.js.
  5. **Compress:** Optimize geometry with **Draco** or **`gltfpack`** and textures with **KTX2** (`ETC1S` color/emissive, `UASTC` normal/ORM) inside §40.0.4's KB budget.
  6. **Round-Trip Verification (Mandatory):** Re-import the exported `.glb` into an empty Blender scene or a neutral web glTF viewer and compare **side-by-side** against the source render before integrating. Wrong colors, missing bevels, or flat grey shading = **dropped procedural nodes or unapplied modifiers until proven otherwise.**

---

## 5. Realistic 3D Diagnosis Checklist (Symptom → Cause → Fix)

| Symptom | Likely Root Cause | Concrete Fix |
|---|---|---|
| **Plastic / toy look** | Uniform roughness, surface too clean | Add spatial roughness map / micro-noise; add subtle edge wear & crevice variation |
| **Black / muddy dark metal** | Missing environment map (IBL) | Add `RoomEnvironment` PMREM (zero KB default) or budgeted HDRI to `scene.environment` |
| **Metal looks like dull plastic** | Mid-range metalness (`0.3–0.6`) or dark base color | Enforce `0 / 1` metalness switch and bright verified metal F0 base tint (`>= 0.5` linear) |
| **Flat / zero depth** | High flat `AmbientLight`, missing IBL and AO | Kill flat ambient; apply 3-point lighting contract (low golden-hour key) + IBL + baked AO |
| **Floating objects** | Shadowless light (`RectAreaLight`) or missing grounding | Pair with baked AO, contact-shadow decal, or ground shadow catcher; sit flush with zero gap |
| **Washed / pale colors** | `SRGBColorSpace` undeclared on color/emissive textures | Declare `texture.colorSpace = THREE.SRGBColorSpace` (keep data maps `NoColorSpace`) |
| **Burnt / clipped highlights** | Tone mapping left at `NoToneMapping` | Set `renderer.toneMapping = THREE.ACESFilmicToneMapping` (exposure `1`, tuned per scene; add `OutputPass` with `EffectComposer`) |
| **Harsh "CG" look** | Razor-sharp 90° edges | Bevel every visible edge (1–2 segments + smooth/weighted normals) |
| **Gamey repeated props** | Identical grid-cloned meshes | Use `InstancedMesh` with per-instance rotation/scale/color jitter + clustered placement |
| **Wrong colors / flat grey after GLB export** | Blender procedural nodes dropped on export | Bake procedural shader graph to PBR maps, rebuild 1 Principled BSDF, re-import GLB & compare side-by-side |
| **Missing bevels after GLB export** | `Apply Modifiers` left unchecked (off by default) | Enable *Data → Mesh → Apply Modifiers* or apply geometry bevels before export |
