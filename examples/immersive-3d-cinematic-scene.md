# Example & Validation Scenario 3: 3D Immersive Website with PBR Materials, Lighting, Particles & Cinematic Postprocessing

Use this brief with [`skill.md`](../skill.md) (**Sections 6, 10, 16.2, 21, 22, 23**), [`references/cinematic-3d-art-direction.md`](../references/cinematic-3d-art-direction.md), and [`references/section-transition-direction.md`](../references/section-transition-direction.md) when building an immersive 3D showcase where real-time PBR materials, optical glass, practical emissive lighting, atmospheric particles, and filmic postprocessing genuinely carry the brand experience.

---

## Copy-Paste Prompt

```text
Follow frontend-craft-director/skill.md as a binding quality standard,
including Section 16.2 (Material-derived 3D), Section 21
(section-transition-direction), Section 22 (cinematic-3d-art-direction), and
Section 23 (7-step decision protocol). Consult
references/cinematic-3d-art-direction.md and
references/section-transition-direction.md for full implementation patterns.

Task: Build an immersive architectural / spatial-lighting product website
showcasing a sculptural glass-and-brushed-brass architectural luminaire inside a
minimalist concrete pavilion gallery.

Pre-implementation decisions (Section 23):
- Visual thesis: A nocturnal architectural gallery where warm practical light
  refracts through thick fluted glass onto matte concrete ribs, surrounded by
  drifting sunlit/moonlit dust motes and restrained filmic grading.
- 3D Value Gate: Real-time 3D genuinely improves this experience because visitors
  explore live light transmission, metallic reflectance across viewing angles,
  and warm/cool Kelvin dimming interactively—impossible to capture in static
  flat cards.
- Selective 3D craft (Section 22 — choose ONLY what serves the scene):
  - 01 High-quality Geometry: Smooth 56-segment lathe/cylindrical luminaire
    glass profiles (zero faceted silhouettes).
  - 02 Bevel + Subdivision: RoundedBoxGeometry / beveled architectural concrete
    plinth and precision-chamfered brass mounting ring (zero razor-sharp 90°
    placeholder cubes).
  - 03 Procedural Modeling: Modular architectural colonnade ribs rendered via a
    single THREE.InstancedMesh (1 draw call) framing the pavilion backdrop.
  - 04 PBR Materials: Calibrated brushed brass (metalness 0.92, roughnessMap
    0.26–0.36), matte poured concrete (metalness 0.0, roughnessMap 0.80–0.92,
    subtle normalMap), lit by a lightweight procedural <Environment> +
    aimed <Lightformer target={[0, 1, 0]}> studio rig (no multi-MB HDR download).
  - 05 Glass Transmission: Thick beveled LatheGeometry luminaire diffuser
    (castShadow={false} so glass does not block light as an opaque slab) using
    MeshTransmissionMaterial (ior 1.5, thickness 0.85, roughness 0.07, subtle
    chromaticAberration 0.02, bounded samples/resolution), stepping down to a
    single-pass physical specular glaze on low-tier mobile GPUs.
  - 06 Emissive Lighting: Isolated PracticalFilament component with warm HDR
    filament core (emissiveIntensity > 1, toneMapped={false}) paired with a
    short-range decay={2} warm pointLight and subordinate cool hemisphereLight.
    Expose accessible Kelvin/Dimmer HTML controls that apply values directly
    and call invalidate() so live lighting still responds cleanly under
    prefers-reduced-motion (frameloop="demand").
  - 07 Soft Shadows: Keyed directional shadow light with tight frustum
    (PCFSoftShadowMap + tuned normalBias) + <ContactShadows frames={1}>
    mounted inside <Suspense> after scene geometry resolves.
  - 08 Particle Systems: Single-draw-call GPU GLSL atmospheric dust motes using
    GLSL ES spec-compliant smoothstep (edge0 < edge1), #include <colorspace_fragment>,
    gentle vertex-shader drift, frame-rate-independent pointer parallax, and
    strict GPU-tier counts (900 high / 420 mid / 140 mobile).
  - 09 Depth of Field + Bloom + Color Grading: Separate keyed <EffectComposer>
    branches (zero empty fragments) running Selective HDR Bloom (mipmapBlur,
    luminanceThreshold={1.0}, intensity 0.5), subtle background bokeh DoF on
    high desktop ONLY, subtle Vignette, and ACESFilmic tone mapping—bypassed
    cleanly on low-tier GPUs where renderer AA + ACESFilmic runs directly.
- Selective section transitions (Section 21):
  - 3D Pavilion Hero -> Material Craft Chapter: 03 Seamless Blend (media-to-
    surface eased alpha feather mounted at the bottom of the 3D stage container
    from transparent to #111317 so there is zero boxed canvas edge).
  - Material Craft Chapter -> Specifications & Inquiry: Clean architectural
    layout (no forced transitions on spec tables or contact forms).
  - Explicitly OMIT: Animated Edges, Typography Zoom, Fullscreen Takeover,
    Expanding Panel, Push-back, Shared Elements (keep focus on the 3D space).

Performance, fallback & accessibility requirements:
- Lazy-load the 3D scene via React.lazy + IntersectionObserver while keeping
  the static fallback image visible underneath until onReady fires (zero blank
  canvas flash); keep HTML hero headline, Kelvin/dimmer controls, and CTA
  immediately interactive before WebGL mounts and 100% usable without WebGL.
- Implement PerformanceMonitor with tier-derived non-oscillating DPR caps
  (<= 2 desktop / <= 1.25 mobile), KTX2/WebP texture discipline,
  frameloop="demand" when offscreen/hidden/reduced-motion, WebGLErrorBoundary,
  webglcontextlost + webglcontextrestored fallback/recovery, and StrictMode-safe
  .dispose() cleanup on unmount.
- Provide an art-directed static photography/render fallback for no-WebGL and
  low-end mobile devices, plus a frozen high-craft static frame (still reacting
  to Kelvin/Dimmer clicks via invalidate()) under prefers-reduced-motion.

Verification:
- Verify visual quality against Section 22 anti-patterns (no unbeveled boxes,
  no flat plastic shading, no floating shadows, no square particles, no washed-
  out bloom, no GLSL reversed-edge smoothstep bugs).
- Test interactive Kelvin/Dimmer HTML controls in normal AND reduced-motion
  mode (keyboard + touch), offscreen pause, mobile tier degradation,
  WebGL-disabled & context-lost fallback, StrictMode mount/unmount with zero
  console/WebGL warnings, and production build.
```

---

## Validated Agent Execution Blueprint (Section 23 Walkthrough)

This worked blueprint verifies how `cinematic-3d-art-direction` and `section-transition-direction` combine cleanly without turning into an unusable GPU meltdown:

### 1. Product, Audience & Visual Identity
- **Product & audience:** Sculptural architectural lighting brand (`Atelier Solis — Luminaire 04`) targeting interior architects, hospitality specifiers, and residential lighting designers.
- **Visual thesis:** Quiet brutalist-warm architectural sanctuary—shadowed limestone charcoal (`#111317`), warm travertine ink (`#ebe6dd`), muted bronze metadata (`#9e9384`), and live practical tungsten amber (`#f2b56b`) originating from the 3D fixture itself.

### 2. Section Relationship Map & Selective Transition Contract

| Boundary | Relationship | Technique Selected | Rationale |
| --- | --- | --- | --- |
| 3D Pavilion Hero → Material & Optics Story | Live lit 3D gallery stage → tactile macro material narrative | `03. Seamless Blend` | Cubic-eased 7-stop **media-to-surface alpha feather** (`transparent → #111317`) mounted at the bottom of the 3D stage eliminates any boxed canvas seam |
| Material Story → Photometric Specs & Inquiry | Editorial storytelling → technical spec sheet & specifier quote form | **None** (structured grid + whitespace) | Specifiers need fast, distraction-free photometric tables, downloadable IES specs, and truthful form validation |

*Explicitly omitted transitions:* `01 Animated Edges`, `02 Fullscreen Takeover`, `04 Typography Zoom`, `05 Expanding Panel`, `06 Push-back Effect`, `07 Shared Elements`—preventing scroll-choreography overload alongside a real-time WebGL stage.

### 3. 3D Value Gate & Selected Concept Matrix (`01`–`09`)
- **3D Value Gate passed:** Visitors interactively adjust dimmer intensity (`20%–100%`) and color temperature (`2200K Candle → 3000K Warm Architectural → 4000K Gallery Neutral`) via accessible HTML controls and immediately observe glass refraction, brushed-brass specular warmth, shadow softness, and selective emissive bloom respond in real time.
- **Why all 9 concepts earn their place *in this specific architectural-lighting scenario*:** Every concept maps directly to a real physical element of the scene (smooth 56-segment beveled glass vessel `01`, beveled concrete plinth & chamfered brass collar `02`, instanced procedural concrete ribs `03`, calibrated brushed-brass & concrete PBR + aimed Lightformer IBL `04`, refractive optical diffuser with mobile glaze fallback `05`, isolated live HDR tungsten filament `06`, grounded plinth soft/contact shadows `07`, subtle sunlit pavilion dust motes `08`, focal hierarchy + selective filament bloom + ACESFilmic grading `09`). On simpler product sites, only a subset would be selected.

### 4. Technology Stack (Disciplined & Purposeful)
- **Three.js + React Three Fiber** for scene graph and isolated reactive lighting state (`PracticalFilament`).
- **Drei** (`Environment`, `Lightformer`, `ContactShadows`, `MeshTransmissionMaterial`, `PerformanceMonitor`).
- **`@react-three/postprocessing` + `postprocessing`** (keyed `EffectComposer` tiers: conditional `DepthOfField`, selective `Bloom`, subtle `Vignette`, `ToneMapping` ACESFilmic).
- **Custom GLSL `ShaderMaterial`** strictly for GPU atmospheric dust particles (zero JS per-frame vertex loop, spec-compliant `smoothstep`, `#include <colorspace_fragment>`).
- **Native CSS** for alpha-feather Seamless Blend and HTML HUD controls.
- **Rejected:** GSAP / Framer Motion / Theatre.js (camera subtly tracks pointer inside `useFrame` when motion is enabled, and snaps directly + calls `invalidate()` on preset/dimmer selection under `prefers-reduced-motion`, eliminating redundant animation runtimes!).

### 5. GPU Tier Performance Budget & Lifecycle Contract

| Metric / Feature | Desktop High | Mid-Range Laptop | Mobile (`< 768px`) | Low-End / No-WebGL / Reduced Motion |
| --- | --- | --- | --- | --- |
| DPR Cap | `<= 2.0` | `<= 1.5` | `<= 1.25` | Native static image |
| Triangles / Draw Calls | `<= 65k` / `<= 22` (instanced ribs = 1 call) | `<= 45k` / `<= 20` | `<= 24k` / `<= 16` | `0` |
| Texture Budget | KTX2 UASTC/ETC1S or `1024px` WebP (`< 1.2MB` total) | `512–1024px` WebP | `512px` WebP | Responsive AVIF/WebP fallback render |
| Glass Diffuser | `MeshTransmissionMaterial` (`samples: 6`, `res: 512`) | `samples: 4`, `res: 256` | Single-pass specular physical glaze | Static art-directed render |
| Atmospheric Dust | `900` GPU GLSL points | `420` GPU GLSL points | `140` GPU GLSL points | Frozen static frame / omitted |
| Postprocessing | Keyed `EffectComposer`: `DepthOfField` + Selective `Bloom` (`threshold: 1.0`) + `ACES` | Keyed `EffectComposer`: Selective `Bloom` + `ACES` (no DoF) | Renderer AA + `ACESFilmic` only (no composer) | Static color-graded image |
| Render Loop | `always` while in view & tab visible; `demand` when offscreen/hidden | Same | Same | `demand` (single static frame + `invalidate()` on control change) |

### 6. Validation Pass Criteria (QA Gate)
- [ ] Zero raw unbeveled `BoxGeometry` or sharp-capped cylinder primitives; every visible edge on the plinth, brass collar, and fluted glass vessel catches specular rim highlights.
- [ ] Instanced concrete ribs render in **1 draw call** (`renderer.info.render.calls` verified cleanly within budget) and survive React `<StrictMode>` remount with zero disposed-buffer errors.
- [ ] Selective bloom affects ONLY the tungsten filament (`luminanceThreshold={1.0}`, `toneMapped={false}`); matte concrete and UI typography stay crisp with zero glow bleed.
- [ ] Luminaire plinth sits visually grounded with zero floating shadow gap (`<ContactShadows frames={1}>` mounted inside `<Suspense>` + keyed tight shadow frustum).
- [ ] Dust particles render as soft atmospheric circles with zero hard square artifacts, spec-safe `smoothstep`, and matching sRGB output across all tiers.
- [ ] Accessible HTML Kelvin segmented control + Dimmer range slider work via keyboard and touch—live-updating the 3D light rig even under `prefers-reduced-motion` (`invalidate()`), without re-rendering static architecture or resetting particle `uTime`.
- [ ] Static fallback remains visible until `onReady` (zero blank canvas flash), reappears cleanly on `webglcontextlost`, pauses WebGL offscreen/hidden (`frameloop="demand"`), and unmounts with zero console/WebGL warnings.
