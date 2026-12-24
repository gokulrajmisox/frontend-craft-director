# Reference Module: `cinematic-3d-art-direction`

**Canonical skill:** [`skill.md`](../skill.md) (Sections 6, 10, 16.2, 20, 22, 23)

This reference module defines the technical and art-direction standards for **production-quality 3D web experiences**. Its goal is to eliminate cheap-looking, generic AI-generated 3D scenes—floating primitive spheres, sharp unbeveled boxes, plastic Phong shading, ungrounded shadows, square billboard particles, and blown-out neon bloom—and replace them with physically coherent, performance-budgeted 3D craft.

Every rule here obeys [`skill.md` Section 16.2](../skill.md#162-3d-must-come-from-the-visual-material) (3D must grow from real visual material) and [`skill.md` Section 20](../skill.md#20-priority-order-when-requirements-conflict) (functionality, accessibility, clarity, responsive reliability, and performance always outrank 3D spectacle).

---

## Core Thesis: Distinguish Basic Geometry from Production Craft

Before writing a single Three.js line, apply the **3D Value Gate**:

1. **Does 3D actually improve this product experience?** If high-resolution photography, layered CSS parallax, SVG masking, or clean editorial layout delivers a sharper, faster experience, **do not add WebGL**.
2. **Can we build it to production quality within the performance budget?** A crisp static photograph beats a jagged, plastic-looking 3D scene every time.
3. **Select only the concepts the scene needs.** Do not force glass transmission, particles, DoF, and procedural cities into one hero if the design calls for a single brushed-aluminum hardware object on a softly lit matte studio cyclorama.

---

## The 9 Cinematic 3D Technical Concepts

---

### 01. Low-Poly vs. High-Quality Geometry

**Concept:** Understand polygon density, faceted shading, and silhouette smoothness so geometry reads as intentional craft rather than an unfinished primitive.

#### Visual Diagnosis & Engineering Rules
- **Silhouettes sell quality:** The human eye notices jagged polygon edges along curved silhouettes far more than interior triangle count.
  - Hero curved cylinders, lenses, arches, and capsules: use `32–64` radial segments (`smooth` shading via vertex normals).
  - Background/distant props: reduce to `12–20` radial segments or LOD tiers to save vertices.
- **Intentional vs. accidental low-poly:**
  - *Accidental low-poly (reject):* Default `SphereGeometry(1, 16, 12)` or `TorusKnotGeometry` with visibly faceted silhouettes and harsh specular stair-stepping on a supposedly sleek product.
  - *Intentional stylized low-poly (valid only when art-directed):* Deliberate architectural/sculptural facets using `flatShading: true`, cohesive lighting, and chamfered proportions—never accidental default segment counts.
- **Keep vertex budgets disciplined:** Spend triangles on **curved silhouettes and bevels**, not flat planes (`1×1` segments for flat walls unless vertex-displaced). Target `<= 100k` visible triangles for hero scenes on desktop and `<= 30k` on mobile.

#### Bad vs. Good Direction
| Bad (Generic / Cheap) | Good (Production Craft) |
| --- | --- |
| Default `new THREE.SphereGeometry(1, 12, 8)` floating behind hero text | Smooth high-silhouette hero profile (`48–64` radial segments) derived from the product |
| Flat 100×100 subdivided plane wasting 20,000 triangles with zero displacement | `1×1` flat surfaces; vertex budget concentrated on silhouette curvature and edge bevels |

---

### 02. Bevel + Subdivision

**Concept:** Round sharp 90° edges and refine silhouette curvature so objects catch realistic edge specular highlights instead of looking like razor-sharp CG blocks.

#### Visual Diagnosis & Engineering Rules
- **No mathematical razor edges:** In the physical world, machined metal, molded polymer, timber, and concrete all have microscopic or visible edge radii (`1–4%` of object width). A subtle bevel catches rim light and immediately separates physical objects from plastic CG boxes.
- **Practical techniques in Three.js / R3F:**
  - Use Drei's `<RoundedBox args={[w, h, d]} radius={0.04} smoothness={4}>` or Three's `RoundedBoxGeometry` instead of raw `BoxGeometry` for hero enclosures, plinths, and UI hardware.
  - Use `THREE.ExtrudeGeometry` with `bevelEnabled: true`, `bevelThickness`, `bevelSize`, `bevelSegments: 3–5`, and `curveSegments: 24–36` for logos, architectural frames, fins, and sculptural plates.
  - Use `THREE.LatheGeometry` with dense spline control points (`CatmullRomCurve3` / `SplineCurve`) for smooth bottles, lenses, acoustic cones, and beveled glass vessels.
- **Preserve intentional detail:** Keep bevel radii tight (`0.015–0.05` relative to part width) on precision industrial hardware so it reads as crisp CNC machining—over-beveling turns everything into soft soap bars.

#### Bad vs. Good Direction
| Bad (Generic / Cheap) | Good (Production Craft) |
| --- | --- |
| Raw `BoxGeometry(2, 1, 0.2)` with razor-sharp 90° corners and dead flat sides | `RoundedBoxGeometry` / `ExtrudeGeometry` with `bevelSegments: 4` catching subtle studio rim light |
| Over-subdivided blobby cushions where crisp architectural chamfers belong | Calibrated chamfer/bevel radii preserving intentional industrial crease lines |

---

### 03. Procedural Modeling

**Concept:** Assemble believable architecture, environments, props, landscapes, and hardware programmatically from modular sub-components rather than dropping placeholder cubes or bloated unoptimized meshes.

#### Visual Diagnosis & Engineering Rules
- **Component composition:** Break complex objects into real physical parts—a building facade has plinth, pilasters, recessed window reveals, mullions, sill ledges, and cornice; a device has chassis, recessed bezel, chamfered lens ring, tactile dial, and micro-fasteners.
- **Procedural landscapes & terrain:** Displace heightfields with multi-octave Fractional Brownian Motion (FBM) or simplex noise, recompute smooth normals (`geometry.computeVertexNormals()`), and blend height/slope material bands (e.g., rock on steep slopes, snow/sand on ridges).
- **Instancing for repeated structure:** Whenever a procedural scene repeats elements (slats, facade windows, tiles, ribs, trees, columns, screws), **always** use `THREE.InstancedMesh` so hundreds or thousands of parts render in **one single draw call**.
- **React 18/19 StrictMode-safe resource disposal (CRITICAL):** Never pair `useMemo(() => new THREE.BufferGeometry())` with an unconditional `useEffect(() => () => geo.dispose(), [geo])`—React `<StrictMode>` invokes the effect cleanup on simulated unmount and then **reuses the same disposed `useMemo` object** on remount! Instead, either (a) create & dispose procedural `BufferGeometry` inside `useEffect` (storing it in state) so every mount gets a live buffer and every cleanup disposes it cleanly, or (b) attach declarative JSX `<meshStandardMaterial>` / `<bufferGeometry>` children so R3F manages mount/unmount disposal automatically.

#### Recommended Implementation Pattern (StrictMode-Safe Procedural Beveled Rib Array + `InstancedMesh`)

```tsx
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

interface ProceduralColonnadeProps {
  count?: number;
  spacing?: number;
  height?: number;
}

export function ProceduralColonnade({
  count = 16,
  spacing = 0.85,
  height = 3.2,
}: ProceduralColonnadeProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const [geometry, setGeometry] = useState<RoundedBoxGeometry | null>(null);

  // StrictMode-safe: create and dispose procedural BufferGeometry inside the same effect
  useEffect(() => {
    const geo = new RoundedBoxGeometry(0.18, height, 0.34, 4, 0.025);
    setGeometry(geo);
    return () => {
      geo.dispose();
    };
  }, [height]);

  useEffect(() => {
    const instanced = meshRef.current;
    if (!instanced || !geometry) return;

    const dummy = new THREE.Object3D();
    const halfSpan = ((count - 1) * spacing) / 2;

    for (let i = 0; i < count; i++) {
      const x = i * spacing - halfSpan;
      // Subtle architectural curvature along the gallery wall
      const z = Math.cos((x / Math.max(halfSpan, 1)) * 0.9) * -0.45;
      dummy.position.set(x, height / 2, z);
      dummy.rotation.set(0, -x * 0.04, 0);
      dummy.updateMatrix();
      instanced.setMatrixAt(i, dummy.matrix);
    }

    instanced.instanceMatrix.needsUpdate = true;
    instanced.computeBoundingSphere();
  }, [geometry, count, spacing, height]);

  if (!geometry) return null;

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, undefined, count]}
      castShadow
      receiveShadow
    >
      {/* Declarative material is lifecycle-managed safely by R3F across prop changes & StrictMode */}
      <meshStandardMaterial color="#d9d5cc" roughness={0.76} metalness={0.04} />
    </instancedMesh>
  );
}
```

#### Bad vs. Good Direction
| Bad (Generic / Cheap) | Good (Production Craft) |
| --- | --- |
| Representing an architectural gallery or product enclosure with 3 stacked `BoxGeometry` cubes | Modular procedural assembly (plinth + beveled ribs + recessed mullions + trim) |
| Rendering 80 columns as 80 separate React `<mesh>` nodes (80 draw calls) | Single `InstancedMesh` rendering all 80 beveled ribs in 1 draw call |
| Disposing a `useMemo` geometry/material in a shared `useEffect` (breaks in StrictMode & prop updates) | Effect-owned geometry disposal + R3F-managed declarative `<meshStandardMaterial>` |

---

### 04. PBR Materials (Physically Based Rendering)

**Concept:** Give every surface physically believable reflectance, micro-roughness, metallic behavior, and subtle surface imperfections—eliminating flat, plasticky CG shading.

#### Visual Diagnosis & Engineering Rules
- **PBR Calibration Rules:**
  - **Albedo (`color` / `map`):** Real-world albedos almost never hit pure black (`#000000`) or pure white (`#ffffff`). Keep dark charcoal in `#14161a – #262930` (so shadows remain legible) and bright plaster/snow/ceramic in `#d8d6d0 – #eceae4` (so highlights don't clip). Set `colorTexture.colorSpace = THREE.SRGBColorSpace`.
  - **Metalness (`metalness` / `metalnessMap`):** Physically binary—non-metals (wood, stone, matte plastic, fabric, painted walls) are `0.0–0.05`; bare metals (aluminum, brass, steel, gold) are `0.85–1.0`. Intermediate values (`0.45`) look weirdly muddy unless representing dust/oxidation over metal.
  - **Roughness (`roughness` / `roughnessMap`):** The single most important lever for realism! Flat constant `roughness: 0.5` looks synthetic. Use a `roughnessMap` (or procedural noise canvas texture) to add micro-variation (wood grain, stone pitting, brushed metal anisotropy, subtle surface wear). Linear textures (`roughnessMap`, `metalnessMap`, `normalMap`, `aoMap`) must stay `THREE.NoColorSpace` (linear).
  - **Normal & AO maps:** Use subtle `normalScale` (`[0.35, 0.35]` to `[0.8, 0.8]`) to avoid over-bumped noisy plastic; pair `aoMap` on crevice-rich assets.
- **IBL Environment is mandatory for PBR:** Metals and glossy dielectrics reflect their environment. Without an HDRI `<Environment>` or procedural Drei `<Lightformer>` studio rig, high-metalness materials turn flat dead black. Prefer lightweight procedural `<Environment resolution={256}>` with aimed `<Lightformer target={[0, 1, 0]}>` softboxes over multi-megabyte uncompressed HDR files!

#### Material Reference Calibration Table

| Physical Material | Albedo Range | `metalness` | `roughness` Range | Key Micro-Detail |
| --- | --- | --- | --- | --- |
| Brushed anodized aluminum / brass | `#b8bec6` – `#c6a468` / `#363b42` | `0.88–0.96` | `0.24–0.38` | Fine directional brushed `roughnessMap` + `normalMap` |
| Matte architectural plaster / stone | `#d6d2c8` – `#8c877d` | `0.0` | `0.78–0.94` | Subtle mineral grain `normalMap` + low-contrast `roughnessMap` |
| Satin timber / oiled walnut | `#5a3d2b` – `#8a6448` | `0.0` | `0.48–0.68` | Directional wood grain `map` + pore `roughnessMap` |
| Woven textile / acoustic fabric | `#2c3038` – `#c4bfb5` | `0.0` | `0.88–0.98` | Fine weave `normalMap` + `sheen` (`MeshPhysicalMaterial`) |
| Satin painted ceramic / chassis | Brand hue (desaturated 10–15%) | `0.0` | `0.25–0.42` | `clearcoat: 0.3–0.6`, `clearcoatRoughness: 0.15–0.25` |

---

### 05. Glass Transmission

**Concept:** Render believable transparent glass, lenses, or frosted acrylic with physically grounded refraction (IOR), optical thickness, surface roughness, and specular reflections.

#### Visual Diagnosis & Engineering Rules
- **Real optical transmission vs. cheap alpha transparency:** Setting `transparent: true, opacity: 0.3` looks like thin ghost plastic—it never bends light or catches Fresnel edge reflections.
- **Beveled optical silhouettes:** Always round glass rims (e.g., `LatheGeometry` with chamfered lip or `<RoundedBox>`) so edges catch bright refracted highlights—never use raw sharp-capped `cylinderGeometry` for hero glass.
- **Shadow realism for glass:** Standard Three.js shadow maps treat transmissive meshes as solid opaque blockers if `castShadow` is enabled on the glass shell. Keep `castShadow={false}` on clear glass diffusers and cast shadows from the opaque metal collars, plinths, and mounting frames instead.
- **Desktop production pattern:** Use `MeshPhysicalMaterial` (`transmission: 0.92–1.0`, `ior: 1.48–1.52` for optical glass or `1.49` acrylic, `thickness: 0.4–1.5`, `roughness: 0.03–0.14`, subtle `attenuationColor`, `attenuationDistance`, `envMapIntensity: 1.2–1.6`) or Drei's `<MeshTransmissionMaterial>` with bounded `samples={6}` / `resolution={512}` and ultra-subtle `chromaticAberration` (`0.015–0.03`).
- **Mobile & low-tier GPU fallback:** Transmission requires an extra scene render pass per frame. On mobile or low-tier GPUs, automatically downgrade transmission glass to a single-pass physical specular glaze (`transparent: true`, `opacity: 0.28`, `roughness: 0.08`, `clearcoat: 1`) to preserve 60 FPS and battery.

#### Recommended Implementation Pattern (Beveled Glass Vessel + Aimed Studio Lightformers)

```tsx
import { useEffect, useState } from "react";
import { Environment, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

interface StudioLightingAndGlassProps {
  qualityTier: "high" | "medium" | "low";
}

export function StudioGlassVessel({ qualityTier }: StudioLightingAndGlassProps) {
  const [vesselGeo, setVesselGeo] = useState<THREE.LatheGeometry | null>(null);

  // Smooth chamfered profile via LatheGeometry (no razor-sharp cylinder rims)
  useEffect(() => {
    const profile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.56, 0.0),
      new THREE.Vector2(0.62, 0.06),
      new THREE.Vector2(0.62, 1.34),
      new THREE.Vector2(0.57, 1.4),
      new THREE.Vector2(0.49, 1.4),
      new THREE.Vector2(0.47, 1.34),
      new THREE.Vector2(0.47, 0.12),
      new THREE.Vector2(0.0, 0.12),
    ];
    const segments = qualityTier === "low" ? 32 : 56;
    const geo = new THREE.LatheGeometry(profile, segments);
    geo.computeVertexNormals();
    setVesselGeo(geo);
    return () => {
      geo.dispose();
    };
  }, [qualityTier]);

  return (
    <>
      {/* Procedural studio IBL: aimed softboxes with zero multi-MB HDRI download */}
      <Environment resolution={qualityTier === "high" ? 256 : 128}>
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[4, 5, 3]}
          target={[0, 1, 0]}
          scale={[6, 3, 1]}
          color="#fff7eb"
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          position={[-5, 2, -2]}
          target={[0, 1, 0]}
          scale={[5, 4, 1]}
          color="#cfe0f5"
        />
        <Lightformer
          form="ring"
          intensity={0.8}
          position={[0, 6, 0]}
          target={[0, 1, 0]}
          scale={5}
          color="#ffffff"
        />
      </Environment>

      {/* Omit castShadow on transmissive glass so it doesn't cast a solid opaque block */}
      {vesselGeo && (
        <mesh position={[0, 0.4, 0]} geometry={vesselGeo}>
          {qualityTier === "low" ? (
            // Single-pass specular glaze fallback for low-end mobile GPUs
            <meshPhysicalMaterial
              color="#e7f1ee"
              transparent
              opacity={0.3}
              roughness={0.08}
              metalness={0.05}
              clearcoat={1}
              clearcoatRoughness={0.06}
              envMapIntensity={1.4}
            />
          ) : (
            <MeshTransmissionMaterial
              transmission={0.96}
              ior={1.5}
              thickness={0.85}
              roughness={0.07}
              chromaticAberration={0.02}
              anisotropy={0.15}
              attenuationColor="#dceae6"
              attenuationDistance={1.8}
              samples={qualityTier === "high" ? 6 : 4}
              resolution={qualityTier === "high" ? 512 : 256}
            />
          )}
        </mesh>
      )}
    </>
  );
}
```

#### Bad vs. Good Direction
| Bad (Generic / Cheap) | Good (Production Craft) |
| --- | --- |
| `opacity: 0.25` transparent sharp cylinder with no environment map and opaque castShadow | Beveled `LatheGeometry`, calibrated `transmission`/`ior: 1.5`/`thickness`, aimed `<Lightformer>` studio IBL |
| `chromaticAberration={0.5}` rainbow blur at `resolution={2048}` tanking mobile FPS | Restrained `chromaticAberration={0.02}`, `resolution={256–512}`, and single-pass glaze fallback on low GPUs |

---

### 06. Emissive Lighting

**Concept:** Render believable glowing windows, signage, status strips, and practical light fixtures using physically calibrated emissive materials, subordinate ambient lighting, and controlled filmic exposure.

#### Visual Diagnosis & Engineering Rules
- **Selective HDR emission:** To make ONLY practical light sources bloom while bright white walls stay crisp, drive emissive meshes above `1.0` in linear HDR space:
  - Set `emissive="#ffcf87"`, `emissiveIntensity={2.2}` (or `1.6–3.5`), and **`toneMapped={false}`** on the emissive material.
  - Pair with `<Bloom luminanceThreshold={1.0} mipmapBlur />` so non-emissive PBR surfaces (`<= 1.0`) never glow.
- **Pair practicals with motivated bounce light:** Place a single low-intensity, short-distance `pointLight` (`decay={2}`, `distance={5}`) inside or beside glowing fixtures so nearby surfaces receive physically plausible spill light.
- **Control ambient lighting and exposure:** Keep `ambientLight` low (`0.15–0.35`) or use a directional `hemisphereLight` (cool sky tint + warm ground bounce) so shadows retain rich depth; calibrate `ACESFilmicToneMapping` exposure (`0.9–1.15`).
- **Isolate reactive state & support `frameloop="demand"`:** Keep live interactive lighting props (e.g., Kelvin/dimmer controls) in an isolated child component so slider drags never re-render static architecture or `<Environment>`. When `frameloop="demand"` is active (such as `prefers-reduced-motion`), apply target lighting values directly (no stalled `useFrame` lerp) and call `invalidate()` so the single rendered frame reflects the user's change immediately!

#### Recommended Implementation Pattern (Isolated Selective HDR Practical + `demand`-Safe Interactive Dimmer)

```tsx
import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

interface PracticalFilamentProps {
  /** Normalized dimmer value (0.2 -> 1.0) driven by accessible HTML slider */
  dimmer: number;
  /** Color temperature hex (e.g., "#ffb969" 2200K, "#ffd7a6" 3000K, "#fff2e2" 4000K) */
  kelvinColor: string;
}

export function PracticalFilament({ dimmer, kelvinColor }: PracticalFilamentProps) {
  const invalidate = useThree((s) => s.invalidate);
  const clamped = Math.min(1, Math.max(0.2, dimmer));
  const color = useMemo(() => new THREE.Color(kelvinColor), [kelvinColor]);

  // Trigger an immediate render when Canvas runs in frameloop="demand" (e.g., reduced motion)
  useEffect(() => {
    invalidate();
  }, [clamped, kelvinColor, invalidate]);

  return (
    <group position={[0, 1.05, 0]}>
      {/* toneMapped={false} + emissiveIntensity > 1 crosses Bloom threshold={1.0} selectively */}
      <mesh>
        <capsuleGeometry args={[0.045, 0.58, 12, 24]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.15 + clamped * 1.9}
          toneMapped={false}
          roughness={0.25}
        />
      </mesh>
      {/* Short-range physically decaying spill light motivates surrounding concrete/brass glow */}
      <pointLight
        color={color}
        intensity={clamped * 3.8}
        distance={5.5}
        decay={2}
      />
    </group>
  );
}
```

#### Bad vs. Good Direction
| Bad (Generic / Cheap) | Good (Production Craft) |
| --- | --- |
| `ambientLight intensity={1.8}` washing out all depth + neon cyan edges everywhere | Subordinate `hemisphereLight` + motivated key light + warm HDR emissive practicals (`toneMapped={false}`) |
| Lerping slider changes only inside `useFrame` (freezes at 5% under `frameloop="demand"`) | Direct state application + `invalidate()` so interactive lighting responds cleanly even under `prefers-reduced-motion` |

---

### 07. Soft Shadows

**Concept:** Ground every 3D object convincingly onto its floor, plinth, or contact surface using soft directional shadows, contact shadows, and ambient occlusion so nothing appears to float.

#### Visual Diagnosis & Engineering Rules
- **Tight shadow frustum:** The #1 reason Three.js shadows look blocky and pixelated is leaving the default wide shadow camera frustum (`-50..50`) around a `4×4` hero scene. Clamp `shadow-camera-left/right/top/bottom` tightly around the actual subject (`[-4.5, 4.5]`) with `shadow-mapSize={[1024, 1024]}` (mobile/mid) or `[2048, 2048]` (desktop high). Key the light on `isHighTier` so changing tiers actually reallocates the shadow map render target.
- **Eliminate shadow artifacts:** Tune `shadow-bias={-0.0004}` and `shadow-normalBias={0.025}` to prevent striped shadow acne on curved surfaces and detached "peter-panning" shadows under bases.
- **Contact shadows for grounded realism:** Pair directional `PCFSoftShadowMap` shadows with Drei's `<ContactShadows position={[0, 0.002, 0]} opacity={0.45} scale={9} blur={2.4} far={3.5} frames={1} />`. Setting **`frames={1}`** for static hero compositions bakes crisp soft contact occlusion once at mount with **zero per-frame render cost**!
  - **Suspense mount caveat:** Mount `<ContactShadows frames={1}>` inside the same `<Suspense>` boundary **after** async `.glb` or procedural floor-contacting meshes have resolved (or omit `frames={1}` until ready) so it never bakes an empty floor permanently!
- **Ambient occlusion:** For architectural or multi-part assemblies, add `aoMap` on static assets or subtle screen-space AO (`N8AO` on high-tier desktop only, disabled on mobile).

#### Recommended Lighting & Grounding Rig Pattern

```tsx
import { ContactShadows } from "@react-three/drei";

export function GroundedLightingRig({ isHighTier }: { isHighTier: boolean }) {
  return (
    <>
      <hemisphereLight args={["#dfe8f2", "#3b3733", 0.42]} />
      {/* Keying on isHighTier ensures Three.js cleanly reallocates the shadow map render target */}
      <directionalLight
        key={isHighTier ? "key-hi" : "key-lo"}
        position={[5, 8, 4]}
        intensity={2.0}
        color="#fff4e4"
        castShadow
        shadow-mapSize={isHighTier ? [2048, 2048] : [1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />
      {/* Subtle cool rim light separates dark silhouettes from the backdrop */}
      <directionalLight position={[-5, 3, -4]} intensity={0.62} color="#b8d0eb" />

      {/* Mount inside Suspense after static scene geometry resolves so frames={1} captures real contact */}
      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={0.45}
        scale={9}
        blur={2.4}
        far={3.5}
        resolution={isHighTier ? 512 : 256}
        frames={1}
        color="#181c24"
      />
    </>
  );
}
```

#### Bad vs. Good Direction
| Bad (Generic / Cheap) | Good (Production Craft) |
| --- | --- |
| No shadows or razor-sharp pixelated shadows hovering 10cm below an object | Tightly framed `PCFSoftShadowMap` + `normalBias` + baked `<ContactShadows frames={1}>` tinted to the surface hue |
| Mounting `<ContactShadows frames={1}>` outside `<Suspense>` before meshes load | Mounted inside `<Suspense>` after geometry resolves, or updating once via key on load |

---

### 08. Particle Systems

**Concept:** Add atmospheric depth—drifting snow, sunlit dust motes, angled rain streaks, or fine sparks—via GPU-accelerated particle buffers with restrained count budgets and optional subtle interactivity.

#### Visual Diagnosis & Engineering Rules
- **Single-draw-call GPU buffers only:** Never render particles as individual React `<mesh>` components. Use a single `THREE.Points` + custom `ShaderMaterial` (or `InstancedMesh` for directional elongated rain streaks/petals).
- **GLSL spec discipline (critical on mobile GPUs):**
  - Always call `smoothstep(edge0, edge1, x)` with **`edge0 < edge1`** (reversed bounds are **undefined behavior** in GLSL ES 1.00/3.00 and break on Apple Metal / Adreno / Mali mobile GPUs!). Use `1.0 - smoothstep(inner, outer, dist)` for inverted radial falloff.
  - Always include `#include <colorspace_fragment>` at the end of custom `ShaderMaterial` fragment shaders so colors match accurately across both composer and non-composer (low-tier) pipelines.
- **GPU-aware particle count budgets:**
  - Desktop High: `<= 1,000` (up to `1,500` only if particles ARE the primary hero feature)
  - Mid-range Laptop: `<= 450`
  - Mobile: `<= 150`
  - Reduced motion: `0` animated velocity (either statically frozen sparse dust or omitted cleanly)
- **Zero-CPU-loop & SSR-safe uniforms:** Move particle drift into the vertex shader (`uTime`, sinusoidal curl, frame-rate-independent damped pointer vector), read `state.gl.getPixelRatio()` inside `useFrame` instead of `window.devicePixelRatio` in `useMemo`, and mutate `uColor.value.set(color)` in `useEffect` so tint updates never reset `uTime`!

#### Recommended Implementation Pattern (Spec-Safe, StrictMode-Safe GLSL Atmospheric Particles)

```tsx
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface AtmosphericParticlesProps {
  qualityTier: "high" | "medium" | "low";
  reducedMotion: boolean;
  color?: string;
}

const PARTICLE_BUDGET = { high: 900, medium: 420, low: 140 } as const;

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    // Gentle continuous atmospheric drift wrapped seamlessly inside a 10-unit vertical volume
    pos.y = mod(pos.y - uTime * (0.14 + aScale * 0.08) + 5.0, 10.0) - 5.0;
    pos.x += sin(uTime * 0.45 + aPhase) * 0.22 + uPointer.x * 0.15;
    pos.z += cos(uTime * 0.35 + aPhase * 1.3) * 0.18;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (18.0 * aScale * uPixelRatio) / max(-mvPosition.z, 1.0);

    // GLSL ES spec requires edge0 < edge1 (use 1.0 - smoothstep for falling curves)
    float edgeFade = 1.0 - smoothstep(3.6, 5.0, abs(pos.y));
    vAlpha = edgeFade * (0.35 + 0.45 * aScale);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float softDisc = 1.0 - smoothstep(0.08, 0.5, dist);
    gl_FragColor = vec4(uColor, softDisc * vAlpha);
    #include <colorspace_fragment>
  }
`;

export function AtmosphericParticles({
  qualityTier,
  reducedMotion,
  color = "#e8eef5",
}: AtmosphericParticlesProps) {
  const count = PARTICLE_BUDGET[qualityTier];
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const [geometry, setGeometry] = useState<THREE.BufferGeometry | null>(null);
  const initialDpr = useThree((s) => s.gl.getPixelRatio());
  const invalidate = useThree((s) => s.invalidate);

  // StrictMode-safe & tier-safe: BufferGeometry created and disposed cleanly without touching material
  useEffect(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      scales[i] = 0.4 + Math.random() * 0.9;
      phases[i] = Math.random() * Math.PI * 2;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    setGeometry(geo);

    return () => {
      geo.dispose();
    };
  }, [count]);

  // Stable uniforms object: never recreate on color prop changes so uTime does not reset
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: initialDpr },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color(color) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uColor.value.set(color);
      invalidate();
    }
  }, [color, invalidate]);

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;
    mat.uniforms.uPixelRatio.value = state.gl.getPixelRatio();
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    mat.uniforms.uTime.value += dt;
    // Frame-rate-independent exponential pointer smoothing
    const alpha = 1 - Math.exp(-3.5 * dt);
    mat.uniforms.uPointer.value.lerp(state.pointer, alpha);
  });

  if (!geometry) return null;

  return (
    <points geometry={geometry} frustumCulled={false}>
      {/* R3F manages declarative shaderMaterial disposal cleanly on unmount */}
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  );
}
```

#### Bad vs. Good Direction
| Bad (Generic / Cheap) | Good (Production Craft) |
| --- | --- |
| 10,000 square white points updated via JS `for` loop on every frame | GPU vertex-shader drift, radial soft-disc fragment falloff, tiered `140 / 420 / 900` counts |
| `smoothstep(0.5, 0.08, dist)` (reversed edges = GLSL undefined behavior on mobile) | `1.0 - smoothstep(0.08, 0.5, dist)` + `#include <colorspace_fragment>` |
| Disposing JSX `<shaderMaterial>` inside a `geometry` effect when `qualityTier` downgrades | Effect-owned `BufferGeometry` disposal + R3F-managed declarative `<shaderMaterial>` |

---

### 09. Depth of Field + Bloom + Color Grading

**Concept:** Finish production 3D scenes with cinematic lens hierarchy—calibrated focal depth and background bokeh, strictly selective bloom around HDR emissives, and cohesive filmic color grading.

#### Visual Diagnosis & Engineering Rules
- **Selective Bloom only:**
  - Set `luminanceThreshold={1.0}` (never `0.0` or `0.2`!), `mipmapBlur`, and restrained `intensity={0.35–0.7}`.
  - Only HDR emissive materials (`toneMapped={false}`, `emissiveIntensity > 1`) cross `1.0`, leaving typography, plaster, and matte highlights tack-sharp.
- **Depth of Field (DoF) with visual hierarchy:**
  - Lock focal distance precisely onto the hero subject (`target={[0, 1.0, 0]}` or calibrated `focusDistance`), keep `focalLength` natural (`0.02–0.04`), and cap `bokehScale` at `1.8–3.2` so background geometry softens gracefully without turning the whole viewport into Vaseline blur.
  - **Disable DoF on mobile and medium/low GPUs**—bokeh gather passes are among the heaviest postprocessing shaders in WebGL.
- **Filmic Color Grading & Single-Pass Discipline:**
  - Use explicit keyed `<EffectComposer>` branches (`key="high"` vs. `key="medium"`)—**never** pass `<></>` empty fragments inside `<EffectComposer>` (which breaks child inspection in `@react-three/postprocessing`), and disable `<EffectComposer>` entirely on `"low"` tier so the base WebGLRenderer's `ACESFilmicToneMapping` + hardware AA handles rendering with zero offscreen FBO overhead.
  - On `"high"` / `"medium"`, `<EffectComposer>` renders in half-float HDR and disables the base renderer's tone mapping during its pass, letting `<ToneMapping mode={ToneMappingMode.ACES_FILMIC} />` perform the single final tone-mapping pass cleanly with no double-tone-mapping. Keep `<Canvas gl={{ antialias: tier === "low" }}>` so desktop high/medium does not waste VRAM on an unused default-backbuffer MSAA surface while `<EffectComposer multisampling={4}>` renders offscreen.
  - Keep `<Vignette>` whisper-subtle (`offset={0.32}`, `darkness={0.36}`) and avoid heavy chromatic aberration or noisy film-grain overlays that degrade legibility.

#### Recommended Implementation Pattern (Crash-Safe Keyed Tier Postprocessing)

```tsx
import {
  Bloom,
  DepthOfField,
  EffectComposer,
  ToneMapping,
  Vignette,
} from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";

interface CinematicPostFXProps {
  qualityTier: "high" | "medium" | "low";
  focusTarget?: [number, number, number];
}

export function CinematicPostFX({
  qualityTier,
  focusTarget = [0, 1.0, 0],
}: CinematicPostFXProps) {
  // Low-tier devices skip composer entirely and rely on Canvas ACESFilmicToneMapping
  if (qualityTier === "low") return null;

  // Separate keyed EffectComposer branches avoid empty fragments and multisampling rebuild hazards
  if (qualityTier === "high") {
    return (
      <EffectComposer key="fx-high" multisampling={4}>
        <DepthOfField
          target={focusTarget}
          focalLength={0.025}
          bokehScale={2.4}
          height={480}
        />
        <Bloom
          mipmapBlur
          luminanceThreshold={1.0}
          luminanceSmoothing={0.25}
          intensity={0.5}
        />
        <Vignette eskil={false} offset={0.32} darkness={0.36} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer key="fx-medium" multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={1.0}
        luminanceSmoothing={0.25}
        intensity={0.45}
      />
      <Vignette eskil={false} offset={0.32} darkness={0.34} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}
```

#### Bad vs. Good Direction
| Bad (Generic / Cheap) | Good (Production Craft) |
| --- | --- |
| `<Bloom luminanceThreshold={0.1} intensity={2.5} />` turning the entire scene into blinding radioactive fog | Selective HDR `<Bloom mipmapBlur luminanceThreshold={1.0} intensity={0.45–0.65} />` glowing ONLY on practical emissives |
| Conditional `<></>` empty fragments inside `<EffectComposer>` or allocating double MSAA buffers | Explicit keyed `<EffectComposer>` branches + `gl={{ antialias: tier === "low" }}` |
| Heavy DoF blurring the hero object itself and dropping mobile frame rate to 9 FPS | Sharp hero focal lock, gentle background bokeh (`2.4`) on high desktop only, clean bypass on mobile |

---

## Performance Engineering & Lifecycle Architecture

Cinematic 3D is unusable if it freezes scrolling, flashes blank canvases while loading, drains batteries, or crashes mobile tabs. Every production 3D scene **must** implement this complete lifecycle wrapper:

### 1. Lazy Loading, Zero-Flash Fallback Overlay, Non-Oscillating Tiering & Context-Loss Recovery

```tsx
import {
  Component,
  type ReactNode,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";

type QualityTier = "high" | "medium" | "low";

const LazyHeroScene = lazy(() => import("./HeroSceneContent"));

const TIER_DPR: Record<QualityTier, number> = {
  high: 2,
  medium: 1.5,
  low: 1,
};

function supportsWebGL2(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) return false;
    // Release probe context immediately so we never exhaust browser WebGL context limits
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export function Resilient3DStage({
  fallbackImageSrc,
  fallbackAlt,
}: {
  fallbackImageSrc: string;
  fallbackAlt: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const cleanupContextRef = useRef<(() => void) | null>(null);

  const [inView, setInView] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document === "undefined" ? true : !document.hidden
  );
  const [webglReady, setWebglReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tier, setTier] = useState<QualityTier>("medium");
  const [maxDeviceDpr, setMaxDeviceDpr] = useState(1.5);

  useEffect(() => {
    setWebglReady(supportsWebGL2());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMq);

    const deviceDpr = window.devicePixelRatio || 1;
    setMaxDeviceDpr(deviceDpr);

    // Heuristic initial GPU tier (stepped cleanly by PerformanceMonitor—never oscillating)
    const isNarrow = window.innerWidth < 768;
    const cores = navigator.hardwareConcurrency || 4;
    if (isNarrow || cores <= 4) {
      setTier("low");
    } else if (cores >= 8) {
      setTier("high");
    } else {
      setTier("medium");
    }

    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      mq.removeEventListener("change", onMq);
      document.removeEventListener("visibilitychange", onVisibility);
      cleanupContextRef.current?.();
      cleanupContextRef.current = null;
    };
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = Boolean(entry?.isIntersecting);
        setInView(visible);
        if (visible) setHasLoadedOnce(true);
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleSceneReady = useCallback(() => setSceneReady(true), []);

  // Derive DPR strictly from the current quality tier (prevents tier/DPR oscillation spirals)
  const effectiveDpr = Math.min(maxDeviceDpr, TIER_DPR[tier]);
  const shouldRenderLoop = inView && tabVisible && !reducedMotion && !contextLost;
  const showStaticFallback = !webglReady || !hasLoadedOnce || !sceneReady || contextLost;

  return (
    <div ref={hostRef} className="relative min-h-[100svh] w-full overflow-x-clip">
      {/* Layer static fallback above Canvas (z-10) until onReady and during webglcontextlost */}
      <img
        src={fallbackImageSrc}
        alt={fallbackAlt}
        className={`absolute inset-0 z-10 h-full w-full object-cover transition-opacity duration-500 ${
          showStaticFallback ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {webglReady && hasLoadedOnce && (
        <WebGLErrorBoundary
          fallback={
            <img
              src={fallbackImageSrc}
              alt={fallbackAlt}
              className="absolute inset-0 z-10 h-full w-full object-cover"
            />
          }
        >
          <Canvas
            className="absolute inset-0"
            shadows
            dpr={effectiveDpr}
            frameloop={shouldRenderLoop ? "always" : "demand"}
            camera={{ fov: 38, near: 0.1, far: 60, position: [0, 1.6, 5.2] }}
            gl={{
              // Low tier skips EffectComposer and uses renderer AA; High/Medium use EffectComposer MSAA
              antialias: tier === "low",
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.0,
            }}
            onCreated={({ gl }) => {
              cleanupContextRef.current?.();
              const canvasEl = gl.domElement;
              const onLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => {
                setContextLost(false);
              };
              canvasEl.addEventListener("webglcontextlost", onLost);
              canvasEl.addEventListener("webglcontextrestored", onRestored);
              cleanupContextRef.current = () => {
                canvasEl.removeEventListener("webglcontextlost", onLost);
                canvasEl.removeEventListener("webglcontextrestored", onRestored);
              };
            }}
          >
            {/* PerformanceMonitor steps tier cleanly down/up; DPR stays bound to tier */}
            <PerformanceMonitor
              onDecline={() =>
                setTier((prev) => (prev === "high" ? "medium" : "low"))
              }
              onIncline={() => {
                if (typeof window !== "undefined" && window.innerWidth >= 1024) {
                  setTier((prev) => (prev === "low" ? "medium" : prev));
                }
              }}
            />
            <Suspense fallback={null}>
              <LazyHeroScene
                qualityTier={tier}
                reducedMotion={reducedMotion}
                onReady={handleSceneReady}
              />
            </Suspense>
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
```

### 2. Asset & Texture Compression Rules
- **Textures:** Compress PBR textures with **KTX2 / Basis Universal** (UASTC for normal/roughness maps, ETC1S for diffuse/albedo maps) via `KTX2Loader` so textures stay compressed in GPU VRAM instead of inflating to 16MB+ RGBA buffers. Fall back to appropriately sized WebP (`1024×1024` hero, `512×512` props—never unresized `4K` textures for small objects!).
- **Meshes:** When loading external `.glb` assets, compress geometry with **Draco** or **Meshopt** (`gltf-transform optimize`) and strip unused channels/animations.
- **Resource Disposal Checklist:** On unmount of any manually created Three.js asset:
  - Create & dispose procedural `BufferGeometry` inside `useEffect` (StrictMode-safe) or let R3F manage declarative JSX primitives.
  - Call `texture.dispose()` on all manually loaded `Texture`, `DataTexture`, `CanvasTexture`, and `WebGLRenderTarget` instances.
  - Call `material.dispose()` on imperatively instantiated `Material` / `ShaderMaterial` objects (never manually dispose declarative JSX materials inside an unrelated effect!).
  - Remove all DOM and WebGL event listeners (`resize`, `pointermove`, `webglcontextlost`, `webglcontextrestored`, `visibilitychange`).

### 3. GPU Tier Performance Budget Table

| Dimension | Desktop High | Mid-Range Laptop | Mobile | Low-End / Fallback |
| --- | --- | --- | --- | --- |
| Pixel Ratio (`dpr`) | Capped `<= 2.0` | Capped `<= 1.5` | Capped `<= 1.25` | Static image / CSS depth |
| Visible Triangles | `<= 100k` | `<= 60k` | `<= 30k` | `0` |
| Draw Calls | `<= 60` | `<= 40` | `<= 25` | `0` |
| Shadow Map Size | `2048×2048` + baked `ContactShadows` | `1024×1024` + baked `ContactShadows` | `1024×1024` or baked `ContactShadows` only | CSS tinted shadow |
| Glass Transmission | `samples: 6`, `resolution: 512` | `samples: 4`, `resolution: 256` | Single-pass physical glaze | Static art-directed render |
| Atmospheric Particles | `<= 1,000` (up to `1,500` if hero) | `<= 450` (GPU shader) | `<= 150` (GPU shader) | Disabled / static texture |
| Postprocessing | Selective Bloom + subtle DoF + ACES | Selective Bloom + ACES (no DoF) | Renderer ACESFilmic only (no composer) | CSS color grading |
| Target Frame Rate | 60 FPS | 45–60 FPS | 30–60 FPS (24 FPS hard floor) | Native browser scroll |

---

## Implementation Technology Selection Guide

Do not install every 3D package on every project. Match tooling to the exact creative need:

| Tool | Use When | Do NOT Use When |
| --- | --- | --- |
| **Three.js / React Three Fiber** | True 3D lighting, PBR materials, spatial camera journeys, procedural environments, or real-time shaders | Flat UI cards or simple 2D parallax (use CSS/SVG instead) |
| **Drei utilities** (`Environment`, `Lightformer`, `ContactShadows`, `RoundedBox`, `MeshTransmissionMaterial`, `PerformanceMonitor`) | Accelerating calibrated studio rigs, grounded shadows, adaptive quality, and optical glass in R3F | Pulling heavy Drei helpers you don't use without tree-shaking verification |
| **`@react-three/postprocessing` + `postprocessing`** | Selective HDR bloom, subtle bokeh DoF, and merged single-pass filmic grading | Simple daylight scenes where renderer `ACESFilmicToneMapping` alone looks cleaner and faster |
| **Custom GLSL Shaders** | GPU-driven particles, displacement/depth-map photo reliefs, procedural noise, or bespoke optical surfaces | Standard wood/stone/metal objects that `MeshStandardMaterial` already renders physically |
| **GSAP + ScrollTrigger** | Linking scroll progress to camera waypoints, lighting shifts, or synchronized DOM + WebGL scene choreography | Purely autonomous ambient scenes with no scroll coupling |
| **Theatre.js** | Complex multi-track cinematic camera flythroughs, choreographed lighting cues, and designer-tuned keyframe curves | Simple single-axis camera orbits or scroll lerp offsets |
| **Procedural Geometry & Canvas/Data Textures** | Bespoke architecture, repeating instanced structures, or clean micro-roughness maps without heavy `.glb` downloads | Organic characters or bespoke industrial CAD models better exported as Draco/Meshopt `.glb` |

---

## Anti-Patterns & Bad-vs-Good Visual Direction

| Anti-Pattern (Generic AI 3D Slop) | Production Art-Directed Replacement |
| --- | --- |
| Floating neon wireframe torus/icosahedron next to SaaS hero copy | Material-derived 3D prop, architectural space, or depth-displaced photography connected directly to the product |
| Sharp `BoxGeometry` + constant `roughness: 0.5` + bright `ambientLight` | Beveled/procedural components + PBR roughness/normal maps + aimed `<Lightformer>` studio IBL |
| Unbounded `useFrame` rendering continuously even when scrolled offscreen or tab hidden | `IntersectionObserver` + `visibilitychange` switching `frameloop="demand"` (with `invalidate()` for interactive controls) |
| 12 separate `pointLight`s and 4K uncompressed PNG textures crashing mobile Safari | 1 key shadow light + 1 rim light + `<Environment>` IBL + compressed KTX2/WebP textures |
| Essential headline, CTA, or product explanation trapped inside WebGL canvas | Semantic, accessible HTML/CSS UI layered cleanly above WebGL, 100% functional if WebGL fails |
| `Bloom` washing out white text and grey surfaces with `luminanceThreshold={0}` | HDR emissive materials (`toneMapped={false}`) + `luminanceThreshold={1.0}` selective bloom |

---

## 3D Scene Art Direction Contract & QA Gate

Before implementing any 3D scene, document this 8-point contract in Phase B:

1. **Value justification:** Why real 3D is superior to photography/CSS for this specific product experience.
2. **Selected concepts (from 01–09):** Exact subset used—and why the others were omitted.
3. **Geometry & material plan:** Silhouette density, bevel strategy, procedural/instanced parts, PBR map channels, and aimed IBL studio rig.
4. **Lighting & shadow grounding:** Key/fill/rim ratios, emissive practicals, shadow frustum bounds, and Suspense-ordered contact grounding.
5. **Postprocessing & color pipeline:** Tone mapping mode, selective bloom threshold, DoF focus lock (and mobile bypass).
6. **GPU tier budget:** Target triangles, draw calls, DPR cap, texture compression format, and particle counts across High/Medium/Low tiers.
7. **Fallbacks & accessibility:** Zero-flash static fallback when loading or when WebGL is unavailable/lost, `prefers-reduced-motion` static frame + `invalidate()` responsiveness, and semantic HTML independence for all copy and controls.
8. **Cleanup & verification:** StrictMode-safe `.dispose()` audit, offscreen/hidden pause test, WebGL context-loss check, and narrow mobile frame pacing check.
