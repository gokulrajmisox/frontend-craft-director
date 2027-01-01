# Scroll-Driven 3D & 3D World Websites

**Canonical skill:** [`skill.md`](../skill.md) (Section 40)
**Companion implementations:** [`Gokulraj-templates`](https://github.com/gokulrajmisox/Gokulraj-templates) (`components/scroll-3d/`, `templates/3d-experiences/worlds/`)

> **Deduplication Contract:** Extends — never duplicates — [`3d-web-experience-director.md`](./3d-web-experience-director.md) (§30), [`cinematic-3d-art-direction.md`](./cinematic-3d-art-direction.md) (§22), [`s-tier-library-stack.md`](./s-tier-library-stack.md) (§33), [`premium-detail-layer-addendum.md`](./premium-detail-layer-addendum.md) (§39), [`realistic-3d-pipeline.md`](./realistic-3d-pipeline.md) (§41: Realism Floor, PBR materials, 3-point lighting, grounding tiers, Blender-to-Web glTF pipeline, and symptom diagnosis), and Rule #0D (zero technical leakage). **2D HDR-by-default (§37) applies to 2D imagery only — in-world 3D skyboxes/IBLs are strictly size-budgeted.**

---

## 0. Shared 3D Rules (Mandatory Gate on Every 3D Build)

### 0.1 Cheap-Device FPS Gate (No Flagship-Only Claims)
- Flagship desktop/Pro-phone FPS claims are **rejected**.
- Every 3D build MUST state its **test device class** (e.g., throttled mid/low-end mobile CPU `4×`, `375×812` viewport) and **measured FPS**.
- If the Full tier cannot sustain a usable frame rate (`>= 30 FPS` floor on mid/low-end mobile), **Tier 2 (Reduced)** becomes the automatic default for that device class.

### 0.2 Four Mandatory Fallback Tiers (Deliverables, Not Afterthoughts)

| Tier | Name | What Renders | Activation Trigger |
|---|---|---|---|
| **Tier 1** | **Full Scene / World** | Full shaders, post-processing, lighting, instancing, `DPR <= 2` | Capable desktop / high-tier GPU + motion allowed |
| **Tier 2** | **Reduced Scene** | Cut post stack **first** (see §41.2.5 cut order & §40.2 10-layer stack) → lower instancing density → lower DPR (`<= 1.25`) → fixed mood | Mid/low-end phone, low `hardwareConcurrency <= 4`, or measured FPS drop |
| **Tier 3** | **Guided / Static** | Poster frame or pre-authored jump-cut camera stops (no free orbit/walk, no velocity distortion) | `prefers-reduced-motion: reduce`, battery saver, or touch-constrained viewport |
| **Tier 4** | **Plain HTML** | Complete semantic HTML/CSS page with all copy, POIs, links, and poster imagery visible | WebGL unavailable / context lost / JS disabled |

**Non-Negotiable Paint & Lifecycle Rules:**
- **DOM parity at every tier:** All essential headlines, descriptions, POIs, prices, and CTAs live in real HTML DOM.
- **Canvas NEVER blocks LCP:** HTML headline + CTA + poster paint first; 3D lazy-loads behind them.
- **Automatic pause:** Pause `requestAnimationFrame` whenever the canvas is off-screen (`IntersectionObserver`) or the browser tab is hidden (`document.visibilityState === "hidden"`).

### 0.3 Reduced Motion in 3D
Under `@media (prefers-reduced-motion: reduce)`: **zero** camera travel, **zero** velocity shader distortion, **zero** autonomous camera sway, and Lenis/scroll smoothing **off** — use instant jump-cuts between stations/POIs or calm static frames.

### 0.4 Mandatory Asset Budget Table (Author Before Building)
Before writing scene code, declare a line-item KB budget for every model, texture, skybox, and audio clip:

| Asset Role | Example Cap | Rules |
|---|---|---|
| Hero model (GLB/procedural) | `<= 600 KB` | Only asset allowed above `25%` of total 3D budget |
| Supporting prop / world asset | `<= 25%` of total budget each | **Clone / `InstancedMesh`** with per-instance jitter (§41.3) instead of loading unique duplicates |
| Surface detail | Normal/roughness/ORM maps (`<= 150 KB` KTX2/WebP) | Resolution tiered by screen size/POI distance (`2048/1024/512`); KTX2 preferred (§41.1.5) |
| In-world skybox / IBL | `0 KB` (`RoomEnvironment`) or `<= 250 KB` HDRI (Hero tier only) | Default to zero-KB `RoomEnvironment` PMREM; Hero HDRIs strictly **size-budgeted** (§41.2.1 — never drop raw multi-MB 2D HDR photos into 3D) |
| Ambient audio (optional) | `<= 200 KB` OGG/MP3 | **Off by default**, explicit user toggle |

### 0.5 Asset Sourcing & Licensing
- Poly Haven, ambientCG, Sketchfab, and free model/texture libraries are **starting points only** — verify and log the **individual asset license** before shipping; never trust a reel's casual "free/CC0" claim.
- Photo-to-avatar generation pipelines (e.g., Tripo) are permitted **under the exact same KB budget, visual QC, and licensing checks**.

### 0.6 When NOT to Use 3D (Strict Scope)
**Do NOT build 3D for:** checkout flows, forms, documentation, SEO-critical editorial/reference pages, low-end/data-capped audiences, or pages lacking a single hero asset or spatial story the scene serves.
**3D earns its cost on:** product/brand storytelling, portfolio-as-proof, product-as-place, and events/exhibitions.

---

## 1. Scroll-Driven 3D (`components/scroll-3d/`)

- **Static-Object Anti-Pattern Test:** If the 3D model does not move meaningfully relative to the camera or narrative copy during scroll, it is decoration — **either choreograph the camera through the scene or cut the 3D entirely**.
- **Authoring Stack Decision Rule (aligned with §33):**
  - **Theatre.js:** when camera paths need visual keyframe timeline authoring through a spatial scene (scroll drives sequence progress).
  - **GSAP + ScrollTrigger:** when keyframing camera/object properties in code synchronized tightly with HTML sections.
  - **Spline:** for rapid concept/hero scenes paired with a crisp static poster fallback.
  - **React Three Fiber / Three.js:** when quality tiering, strict KB budgets, custom shaders, or deep HTML synchronization are required (**R3F inside React/Next apps**, **vanilla Three.js / WebGL for standalone lightweight scenes**).
- **Camera-Through-Scene (`ScrollCameraScene`):** One continuous camera path where copy sections are narrative stops; scrub with `ease: "none"` (scroll position IS the timeline), 100% reversible on scroll-back, honoring Section 39's max-one-pinned-sequence and pin-budget discipline.
- **Stations-as-Pages IA (`StationsScene`):** For **campaign and portfolio microsites ONLY** (never primary product or docs surfaces). Sections act as numbered stations in one persistent scene with:
  - Visible station index & progress indicator
  - Skip-to-content link
  - Deep-linkable HTML fallback sections (`#station-1`, `#station-2`, …)
  - Full keyboard & screen-reader jump path to every station without scrolling the camera.
- **Velocity Shader Grid (`VelocityGrid`):** Scroll velocity passed as a real WebGL shader uniform (`u_velocity`) driving smooth bulge/distortion over an infinite `fract()`-looped gallery grid; automatically renders a crisp flat grid under `prefers-reduced-motion: reduce` and Tier 4 no-WebGL.
- **One-Material Refractive Hero (`RefractiveHero`):** Single sculptural hero object with a precomputed cubemap/IBL environment + crisp rim light.
  - **Verified Three.js `MeshPhysicalMaterial` API parameters** (verified against `threejs.org/docs/pages/MeshPhysicalMaterial.html`): `transmission: 0.96` (`0–1`), `ior: 1.5` (`1.0–2.333`), `thickness: 0.6`, `iridescence: 0.85` (`0–1`), `iridescenceIOR: 1.3` (`1.0–2.333`), `iridescenceThicknessRange: [120, 460]` (nm), `dispersion: 0.4` (`>= 0`, angular chromatic separation when `transmission > 0`).
  - **Tier 2 (Reduced) cut order:** **`transmission` (and `dispersion`) is the FIRST feature cut in Reduced tier**, falling back to iridescent/specular PBR without expensive transmission render passes. Always call `.dispose()` on unmount.
- **Pinned Canvas + Selectable HTML Overlay:** Copy and CTAs sit in DOM above the canvas (`pointer-events: none` on overlay container, `pointer-events: auto` on interactive text/buttons so copy stays selectable and CTAs clickable); canvas is `aria-hidden="true"` with complete DOM equivalent content.

---

## 2. 3D World Websites (`templates/3d-experiences/worlds/`)

- **Archetype First, Library Second:** Pick ONE bounded archetype — never build an unbounded open world or streaming engine unless the brief truly demands it:
  1. **Island-Planet Portfolio** (`IslandPortfolio`)
  2. **City-as-Sitemap** (`CitySitemap`)
  3. **Museum Interior** (`MuseumHall`)
  4. **Room / Gallery Drop**
  5. **Procedural Landscape Diorama** (`LandscapeDiorama`)
  6. **Voxel House**
  7. **World-as-Shell (HTML-Inside)** (`WorldShell`)
- **POI Navigation Is Primary:** Landmarks, paintings, buildings, and cards act as links; clicking or activating a POI flies the camera smoothly and opens an accessible HTML interior/panel. **Persistent 2D navigation chrome stays visible at all times** — the world never replaces site navigation. Guided tour path is default; free orbit/walk is strictly opt-in (motion-sickness guardrail: **zero forced camera roll or abrupt FOV kicks**).
- **HTML-Inside-Shell Architecture:** Real HTML content lives inside/over the world; every POI has a DOM equivalent with a real URL (`#poi-...`) and a keyboard-focusable POI list mirroring the world. The WebGL canvas holds **zero unique content** (100% SEO and screen-reader parity).
- **`ENTER WORLD` Gate:** Landing headline, description, and poster paint immediately for fast LCP; the 3D world loads behind an explicit **Enter World** button or scroll trigger with a designed loading state from `components/loaders/`, never blocking first paint.
- **Avatar-as-Host Pattern:** A greeter/look-at/wave host beats an avatar-as-player controller for most web worlds; a lightweight dotted/stylized host is a great budget option; every hover reaction has a tap equivalent on mobile.
- **Discrete Mood States:** Use explicit one-key mood cycles (**Noon / Dusk / Midnight**, enabling emissive windows/lanterns + restrained bloom at night) rather than continuous real-time sun/day-night simulation. **Environment IBL choice IS the mood state** (`§41.2.1`, paired with the 3-point fill-to-key ratio dial).
- **Named Droppable 10-Layer Rendering Stack (Drop From Top Down for Reduced Tier — reconciled with `§41.2.5`'s detailed post/atmosphere cut order, keeping the §41.0 Realism Floor longest):**
  1. God rays *(drop 1st, after DOF/motion-blur/CA/grain/vignette)*
  2. Emissive + bloom *(half-res before full cut)*
  3. Height fog *(stand-in after volumetric fog cut)*
  4. Soft particles
  5. Flow-map water / planar & SSR reflections *(env IBL reflection fallback)*
  6. GTAO / SSAO *(baked AO / contact-shadow fallback)*
  7. PCSS soft shadows *(step down shadow samples/map size)*
  8. Instanced foliage with wind *(per-instance jitter & mobile instance caps per `§41.3`)*
  9. Displacement + triplanar terrain *(drop displacement to normal map)*
  10. IBL + ACESFilmic tone mapping *(keep longest — Realism Floor `§41.0`)*
- **Ambient Audio:** Explicit KB budget line, **off by default**, single accessible toggle button.
- **Mobile World Rules:** Touch orbit + tap POI only; **zero** hover-dependent discovery; avatar walking requires tap-to-move or an on-device proven joystick — otherwise default automatically to the **Guided Tour** tier.
