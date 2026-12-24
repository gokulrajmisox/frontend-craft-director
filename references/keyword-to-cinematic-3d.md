# Reference Module: `keyword-to-cinematic-3d`

**Canonical skill:** [`skill.md`](../skill.md) (Sections 6, 10, 16.2, 22, 23, 27)
**Companion:** [`references/cinematic-3d-art-direction.md`](./cinematic-3d-art-direction.md)

## Core Concept: Keywords Are Scene Directives, Not Texture Swaps

When a user supplies a short keyword, primitive object, or minimal prompt—like **`toy set`** or **`orange race car`**—do **not** slap a flat color onto a box and add neon bloom. Treat the keyword as an instruction to architect a **complete, physically coherent cinematic Three.js / React Three Fiber rendering pipeline**:

```text
"toy set"         → Detailed photorealistic miniature cove environment (15 coordinated techniques)
"orange race car" → Photorealistic trackside racing scene (12 coordinated techniques)
```

Every effect must serve a **physical, narrative, or lighting reason to exist** inside one shared scene specification (scale, palette, light direction, exposure, camera optics, and GPU tier budget).

---

## 1. Example A: `toy set` → Detailed Three.js Cove Environment (15 Coordinated Techniques)

**Unified scene thesis:** A weathered coastal miniature harbor/cove built from painted timber toy cottages, stone seawall tiles, recessed warm cottage windows, tidewater basin, wet mossy rocks, rope/net cutouts, harbor stencils, glowing lanterns, and gentle bioluminescent shoreline algae—all unified by a single golden-blue dusk key light, physically calibrated PBR response, and crisp water reflections.

| # | Technique | Role Inside the Unified Cove Scene | Implementation Strategy |
| --- | --- | --- | --- |
| 01 | **Procedural Texture** | Continuous stone cobbles, wood planks, wet sand ripples, and roof shingle micro-relief with zero bloated 4K PNGs | Seeded FBM / Voronoi GLSL shaders or offscreen `CanvasTexture` generators (with `SRGBColorSpace` for albedo, `NoColorSpace` for data maps) |
| 02 | **Tile Color Variation** | Breaks mechanical repetition across harbor seawall blocks, roof tiles, and wooden dock planks | Per-instance `instanceColor` or hashed UV cell tint/roughness jitter (`±6–12%` hue/value) inside `InstancedMesh` shader |
| 03 | **Peeling Paint** | Aged painted toy-cottage siding revealing bare weathered cedar underneath along lower splashes and corners | Layered noise mask blending painted coat (`roughness: 0.42`, subtle bump) over exposed wood (`roughness: 0.86`, recessed `normalScale`) with crisp mask edges |
| 04 | **Interior Mapping** | Warm furnished room depth visible behind tiny painted cottage window panes without modeling 30 interior meshes | Cubemap-style parallax box-intersection fragment shader keyed to window UVs + subtle per-window warm lamp variance |
| 05 | **Displacement Mapping** | Real silhouette relief on shoreline rock ledges, cove cliffs, and cobble seawall curbs | Vertex-displaced FBM rock meshes (`computeVertexNormals()`) and bounded `displacementMap` (`displacementScale`) on **High** tier only |
| 06 | **Texture Splatting** | Seamless organic transition across wet dark sand, dry shell sand, tidal moss, and coastal cliff stone | RGB/height-slope splat mask blending 3–4 PBR material layers with height-aware transitions (never blurry linear crossfade) |
| 07 | **Alpha Mask** | Crisp miniature rigging nets, wooden fence pickets, kelp fronds, and coastal foliage tufts | `alphaMap` + `alphaTest: 0.45` (`transparent: false` for proper depth-buffer sorting and crisp perforated shadows!) |
| 08 | **Decal Projection** | Harbor pier numbering (`"04"`), weathered compass rose, barnacle clusters, salt stains, and scuff markings | `DecalGeometry` (or projected depth-checked quad offset `0.004m` with `polygonOffset`) inheriting underlying roughness/lighting |
| 09 | **Physically Based Rendering** | Differentiates damp painted wood, tarnished brass cleats, matte plaster, glossy water edge, and dry rope | Calibrated `MeshStandardMaterial` / `MeshPhysicalMaterial` albedo, `roughnessMap`, binary `metalness`, `normalMap`, `aoMap`, + aimed studio `<Lightformer>` IBL |
| 10 | **Soft Shadows** | Grounds cottages, toy boats, crates, and bollards firmly onto dock planks and sand | Tightly bounded directional shadow frustum (`PCFSoftShadowMap`, tuned `bias`/`normalBias`) + baked `<ContactShadows frames={1}>` inside `<Suspense>` |
| 11 | **Caustics** | Focused dancing underwater sunlight/moonlight ribbons dancing across the shallow cove seabed and submerged pier pilings | Projected dual-layer animated Voronoi/sine caustic shader attenuated strictly by water depth (`y < waterLevel`) and surface normal `dot(N, L)` |
| 12 | **Planar Reflection** | Calm harbor water mirrors cottages, glowing lanterns, and dusk sky cleanly without heavy raytracing | Half-resolution `Reflector` (or Drei `<MeshReflectorMaterial>`) perturbed gently by low-frequency scrolling wave normal map + Fresnel mix |
| 13 | **Atmospheric Scattering** | Separates foreground pier, mid-ground cove houses, and distant headland with cool marine haze and warm dusk horizon glow | Height-attenuated exponential fog (`density` falling off above sea level) + custom Rayleigh/Mie horizon gradient sky dome |
| 14 | **Emissive Material** | Warm brass harbor lanterns, miniature lighthouse beacon, and glowing cottage window trims | `emissiveIntensity: 1.8–2.8`, `toneMapped={false}`, paired with short-range `decay={2}` fill lights and selective HDR `<Bloom luminanceThreshold={1.0}>` |
| 15 | **Bioluminescence** | Subtle living cyan-teal shoreline glow pulsing softly along wet tide lines and lapping foam edges | Procedural noise-masked HDR cyan emission (`#4fe8d8`) restricted to shallow wave contact band (`0.0–0.08m`), animated calmly via slow phase sine |

### Coordinated Cove Pipeline Shader Snippet (Complete `ShaderMaterial` — Underwater Caustics + Bioluminescence Rim)

Use this as a **dedicated transparent overlay mesh** with `blending={THREE.AdditiveBlending}`, `depthWrite={false}`, and `transparent={true}` aligned just above the cove seabed and submerged pier pilings (using standard GLSL ES 1.00 compatible with both WebGL1 and WebGL2 without `glslVersion: THREE.GLSL3`):

```glsl
// Vertex shader (passes world-space position & normal)
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPosition.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
```

```glsl
// Fragment shader (AdditiveBlending overlay — outputs alpha 1.0 to avoid double-attenuation)
uniform float uTime;
uniform float uWaterLevel;
uniform vec3 uSunDir;
uniform vec3 uCausticColor;
uniform vec3 uBioColor;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

float causticLayer(vec2 p, float t) {
  float a = sin(p.x * 3.1 + t * 0.9) * cos(p.y * 2.7 - t * 0.7);
  float b = sin((p.x - p.y) * 4.3 - t * 1.1) * 0.5;
  float c = sin((p.x + p.y) * 2.4 + t * 0.6) * 0.5;
  float v = clamp(0.5 + 0.5 * (a + b + c) * 0.5, 0.0, 1.0);
  // Quartic multiply avoids pow(0.0, 4.0) edge quirks on mobile/ANGLE and runs faster
  float v2 = v * v;
  return v2 * v2;
}

void main() {
  float depth = max(uWaterLevel - vWorldPos.y, 0.0);
  // Spec-compliant smoothstep (edge0 < edge1)
  float submerged = smoothstep(0.0, 0.06, depth);
  float deepFade = 1.0 - smoothstep(0.6, 2.2, depth);

  vec3 nDir = length(vWorldNormal) > 1e-5 ? normalize(vWorldNormal) : vec3(0.0, 1.0, 0.0);
  vec3 sDir = length(uSunDir) > 1e-5 ? normalize(uSunDir) : vec3(0.0, 1.0, 0.0);
  float upFacing = max(dot(nDir, sDir), 0.0);

  // Dual overlapping layers create shimmering optical refraction ribbons
  float c1 = causticLayer(vWorldPos.xz * 2.6, uTime);
  float c2 = causticLayer(vWorldPos.xz * 3.4 + vec2(1.7, -0.9), -uTime * 0.85);
  vec3 caustics = uCausticColor * (c1 * 0.65 + c2 * 0.55) * submerged * deepFade * upFacing;

  // Bioluminescence hugs ONLY the shallow lapping tide line (never blankets the whole cove)
  float tideBand = submerged * (1.0 - smoothstep(0.02, 0.16, depth));
  float pulse = 0.55 + 0.45 * sin(uTime * 1.25 + vWorldPos.x * 2.8);
  vec3 bio = uBioColor * tideBand * pulse * 0.6;

  gl_FragColor = vec4(caustics + bio, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
```

> **Unity rule:** All 15 effects share **one** `uWaterLevel`, **one** `uSunDir`, **one** `uTime`, and **one** sky-to-shadow color temperature. Never let the caustics glow bright green while the sky is pink dusk, or let bioluminescence outshine the lighthouse lantern.

---

## 2. Example B: 12-Word Flat Orange Object → Photorealistic Race Scene (12 Coordinated Techniques)

**Input prompt:** *"A sleek low-slung flat orange race car sitting on rain-dampened track asphalt at dusk."* (12 words — transformed from an unshaded flat orange concept into a complete photorealistic automotive scene, **never** by slapping orange bloom on a box!)

| # | Technique | Concrete Visual Contribution | Implementation Strategy |
| --- | --- | --- | --- |
| 01 | **Procedural Noise** | Breaks sterile CG perfection with subtle micro-flake metallic paint shimmer, faint tire sidewall dust, and asphalt aggregate variation | Multi-octave FBM noise driving micro-roughness and clearcoat normal variation |
| 02 | **Normal Mapping** | Crisp asphalt gravel texture, woven carbon-fiber splitter weave, tire tread blocks, brake-rotor cross-drilling, and mesh vent grilles | Tangent-space `normalMap` (`NoColorSpace`, calibrated `normalScale` `0.35–0.85`) replacing millions of triangles |
| 03 | **Roughness Map** | Physical distinction between wet glossy asphalt puddles (`0.08`), damp curb concrete (`0.65`), matte sidewall rubber (`0.88`), satin carbon (`0.38`), glass (`0.04`), and clearcoat orange paint (`0.28` base / `0.055` clearcoat) | Dedicated per-material `roughnessMap` (`NoColorSpace`); biggest single realism lever |
| 04 | **Ambient Occlusion** | Deep dark crevice shading inside wheel arches, under front splitter, inside intake ducts, and under chassis | Pre-baked `aoMap` (`uv1` channel in Three.js r151+) + subtle desktop-only `N8AO` / contact darkening |
| 05 | **Soft Directional Shadows** | Grounds the four tire contact patches, aero wing, and pit barriers firmly onto the damp track | Low-angle golden-dusk `directionalLight` with tightly bounded frustum (`[-7, 7]`), `PCFSoftShadowMap`, `bias`/`normalBias`, plus `<ContactShadows>` |
| 06 | **Subsurface Scattering** | Subtle translucent glow through red/amber polycarbonate taillight lenses, turn indicators, and warm translucent brake-heat dust wisps | `MeshPhysicalMaterial` `transmission` + `thickness` + tinted `attenuationColor` (or custom wrap-lighting shader on translucent dust) |
| 07 | **Planar Reflection** | Damp post-rain asphalt track mirrors the orange chassis, glowing brake strips, and dusk sky cleanly in shallow puddle regions | Masked `<MeshReflectorMaterial>` using a puddle `roughnessMap` mask (mirrors strongly in puddles `r ≈ 0.08`, stays rough on dry tarmac `r ≈ 0.78`) |
| 08 | **Water Caustics** | Subtle moving overhead stadium/pit-light caustic glints rippling across shallow wind-rippled puddles beside the curbs | Low-opacity animated dual-sine caustic overlay masked strictly to the puddle alpha channel |
| 09 | **Fresnel Rim Light** | Sculptural grazing-angle specular outline carving the orange roofline, fender haunches, and side mirrors cleanly out of dark twilight | Physically computed Schlick Fresnel via `MeshPhysicalMaterial` clearcoat reflectivity + aimed cool-sky `<Lightformer>` rim strips |
| 10 | **Volumetric Fog** | Separates the foreground race car from mid-ground grandstands, tire walls, and distant backlit pit gantry | Distance + height exponential haze with subtle backlit Mie cone behind headlights/pit towers (single lightweight depth-softened cone mesh on Mobile/Balanced) |
| 11 | **Emissive Bloom** | Crisp HDR headlights, thin crimson LED lightbar, pit lane beacons, and glowing ceramic brake glow (`toneMapped={false}`, `emissiveIntensity: 2.2–4.0`) | `<Bloom mipmapBlur luminanceThreshold={1.0} luminanceSmoothing={0.22} intensity={0.48} />` — **zero glow bleed onto orange bodywork!** |
| 12 | **ACES Filmic Tone Mapping** | Preserves rich burnt-orange highlight roll-off (preventing clipping into ugly flat yellow) and keeps shadow asphalt rich and readable | `<ToneMapping mode={ToneMappingMode.ACES_FILMIC} />` (single final pass inside composer; renderer `ACESFilmicToneMapping` on Mobile bypass) |

### Automotive Clearcoat Paint Calibration (`MeshPhysicalMaterial`)

Note: bare conductors use `metalness: 0.9–1.0` and pure dielectrics use `0.0`; **metallic pearl automotive paint** intentionally uses an intermediate base `metalness` (`0.25–0.40`) representing metallic flake suspended under a dielectric `clearcoat={1.0}` lacquer layer (never add cloth `sheen` to glossy car paint!).

```tsx
<meshPhysicalMaterial
  color="#d84315"             // Calibrated racing papaya/orange — never oversaturated #ff5500 clipping
  metalness={0.32}            // Suspended metallic flake base coat under clearcoat dielectric
  roughness={0.28}            // Base metallic flake spread (modulated with subtle roughnessMap)
  clearcoat={1.0}             // Thick automotive lacquer topcoat
  clearcoatRoughness={0.055}  // Razor-crisp sky & pit-light reflection ribbons
  envMapIntensity={1.35}
/>
```

---

## 3. Optional 15-Specialist-Agent Orchestration Architecture

For large or highly detailed environments, an orchestrator can delegate **relevant** techniques across up to 15 specialized roles—**one primary rendering keyword per agent**.

> **Important:** Launching all 15 agents is an **optional architecture** for rich environments like the Cove, **not** a mandate for every 3D task. Activate *only* the agents whose technique genuinely earns its place in the scene specification, and use the **single-agent fallback** whenever subagent orchestration is unavailable or unnecessary.

### The 15 Specialist Agents

| # | Agent Role | Primary Keyword | Core Deliverable |
| --- | --- | --- | --- |
| 01 | **Procedural Texture Agent** | Procedural Texture | Deterministic noise/FBM/Voronoi generators for stone, wood, sand, asphalt |
| 02 | **Tile Color Variation Agent** | Tile Color Variation | Instance color/roughness jitter & UV cell hashing across repeated geometry |
| 03 | **Peeling Paint Agent** | Peeling Paint | Layered wear mask separating glossy painted coat from rough underlying substrate |
| 04 | **Interior Mapping Agent** | Interior Mapping | Parallax shader simulating lit furnished room depth behind flat window quads |
| 05 | **Displacement Mapping Agent** | Displacement Mapping | Silhouette vertex displacement & heightfield tessellation budget |
| 06 | **Texture Splatting Agent** | Texture Splatting | Multi-layer slope/height/wetness terrain blend shader & splat masks |
| 07 | **Alpha Mask Agent** | Alpha Mask | Perforated cutout geometry (`alphaTest`) for foliage, nets, grates, fences |
| 08 | **Decal Projection Agent** | Decal Projection | Projected surface stencils, numbers, wear marks, salt/oil stains (`polygonOffset`) |
| 09 | **PBR Agent** | Physically Based Rendering | Calibrated base color, roughness, metalness, normal, AO & `<Lightformer>` IBL rig |
| 10 | **Soft Shadows Agent** | Soft Shadows | Tight directional shadow frustum, `normalBias`, & baked `<ContactShadows>` |
| 11 | **Caustics Agent** | Caustics | Depth- and normal-gated animated underwater/puddle light ribbons |
| 12 | **Planar Reflection Agent** | Planar Reflection | Half-res water/wet-track reflector with wave/puddle roughness modulation |
| 13 | **Atmospheric Scattering Agent** | Atmospheric Scattering | Sky dome horizon scattering, height fog, and volumetric depth cues |
| 14 | **Emissive Material Agent** | Emissive Material | HDR `toneMapped={false}` practical fixtures, local `decay={2}` spill & selective bloom |
| 15 | **Bioluminescence Agent** | Bioluminescence | Subtle animated tide-line/organic HDR emission gated strictly to shoreline/mask |

### Mandatory Return Contract (Per Specialist Agent)

Every invoked agent **must** return a structured brief with these 7 exact fields:
1. **Visual contribution:** What changes visibly in the frame and why it fits the scene thesis.
2. **Required textures & geometry:** Map channels, resolution, compression (`KTX2`/WebP), UV requirements (`uv`/`uv1`), and triangle delta.
3. **Shader or material requirements:** Exact material class (`MeshStandardMaterial`, `MeshPhysicalMaterial`, `ShaderMaterial`, `onBeforeCompile`), uniforms, and color space (`SRGBColorSpace` vs. `NoColorSpace`).
4. **Three.js implementation strategy:** Concrete drop-in component/hook/shader code compatible with React Three Fiber + Drei.
5. **Performance cost:** Estimated GPU pass cost (draw calls, extra render target pass, fragment ALU cost) across High / Balanced / Mobile.
6. **Dependencies & compatibility constraints:** Shared uniforms (`uTime`, `uWaterLevel`, `uSunDir`), GLSL ES rules (`edge0 < edge1`, `#include <colorspace_fragment>`), WebGL2 requirements.
7. **Integration instructions:** Exact mount point, `<Suspense>` ordering, tier gating, and `.dispose()` cleanup rules.

### Orchestration Rules & Conflict Prevention
1. **Analyze first:** Orchestrator creates a **single Shared Scene Spec JSON/Markdown** locking world units (`1 unit = 1m`), `waterLevel`, `sunDir`, sky/ambient Kelvin temperatures, hero bounding box, tone mapping (`ACES_FILMIC`), bloom threshold (`1.0`), and GPU tier budget.
2. **Select selectively:** Spawn **only** relevant specialist agents (e.g., 4 agents for a matte ceramic product studio; 8–12 for a race scene; up to 15 for a full coastal cove).
3. **Prevent conflicts:** No agent may unilaterally overwrite `gl.toneMapping`, add duplicate `<Environment>` rigs, spawn extra shadow-casting lights beyond budget, or lower `<Bloom luminanceThreshold>` below `1.0`.
4. **Merge & validate:** Integrate all outputs into one unified R3F scene graph, verify visual harmony across materials/lighting/shadows, and run the Final Quality Check below.
5. **Single-agent fallback:** When multi-agent tools are unavailable or the task is compact, **one agent executes the exact same shared spec sequentially**, stepping through only the applicable specialist contracts without spawning subagents.

---

## 4. Rendering Architecture & 3 Adaptive Quality Tiers

**Preferred stack:** Three.js + React Three Fiber · Drei (`Environment`, `Lightformer`, `ContactShadows`, `MeshReflectorMaterial`, `PerformanceMonitor`) · Custom GLSL shaders · `@react-three/postprocessing` · KTX2/WebP compressed textures & Draco/Meshopt `.glb` · `InstancedMesh` for repeated tiles/ribs/props.

| Feature / Budget | **High** (Desktop dGPU / M-series) | **Balanced** (Laptop / Tablet) | **Mobile** (Phones / Low-end GPU) |
| --- | --- | --- | --- |
| DPR Cap | `<= 2.0` | `<= 1.5` | `<= 1.25` |
| Visible Triangles | `<= 120k` | `<= 65k` | `<= 30k` |
| Draw Calls | `<= 65` | `<= 40` | `<= 24` |
| Shadows | `2048×2048` `PCFSoftShadowMap` + baked `ContactShadows` | `1024×1024` + baked `ContactShadows` | Baked `ContactShadows` / lightmap only |
| Planar Reflections | Half-res `Reflector` (`res: 512–1024`) with normal perturbation | Quarter-res `Reflector` (`res: 256`) on main plane only | Single-pass IBL + Fresnel sky reflection (zero extra pass) |
| Displacement & Splatting | Vertex displacement + 4-layer height splat + normal/roughness maps | Normal-map parallax + 3-layer splat | Baked albedo/roughness WebP (`512px`) |
| Caustics & Bioluminescence | Dual-layer shader + soft animated shoreline emission | Single-layer caustic + subtle mask | Static/baked tint or disabled |
| Atmospheric / Fog / Particles | Height fog + volumetric light cones + `<= 1,000` GPU particles | Exponential fog + `<= 450` GPU particles | Simple fog + `<= 140` GPU particles (or static render) |
| Postprocessing | Keyed `EffectComposer`: Selective `Bloom` + subtle `DoF` + `ACES` | Keyed `EffectComposer`: Selective `Bloom` + `ACES` (no DoF) | Renderer `ACESFilmicToneMapping` + AA only (no composer) |
| No-WebGL / Reduced Motion | Static art-directed hero render (`z-10` fallback) + frozen `frameloop="demand"` (`invalidate()` on control updates) | Same | Same |

---

## 5. Final Realism Quality Gate

Do **not** confuse shader count or particle density with photorealism. Every rendered scene passes only when all 7 pillars hold simultaneously:

1. **Correct geometry & proportions:** Real-world metric scale, beveled edges, smooth curved silhouettes, zero floating parts.
2. **Material-specific surface response:** Painted clearcoat, bare metal, matte stone, rubber, and water each react differently under the *same* light rig.
3. **Consistent lighting:** One believable key-light direction, subordinate ambient/fill, motivated local practical bounce.
4. **Environmental integration:** Shared wetness/dust/fog/reflection tying hero objects directly into the ground and horizon.
5. **Realistic shadows & contact:** Grounded tire/plinth contact occlusion and shadow softness matching light angle.
6. **Intentional camera composition:** Deliberate focal length (`32–55mm` eq. / `fov: 32–44°`), rule-of-thirds or architectural symmetry, clean breathing room for semantic HTML copy.
7. **Coherent color grading:** Single ACESFilmic pipeline, selective HDR bloom (`threshold >= 1.0`), zero clipped neon highlights.
