# Diseño Técnico: `hero-emblem-assembly`

## 1. Arquitectura de Componentes
- `src/app/page.tsx` (Server Component): mantiene la grilla del Hero (`lg:grid-cols-12`) con el contenido editorial en `lg:col-span-7` y `<HeroMusicClient />` en `lg:col-span-5` (esquina superior derecha).
- `src/components/HeroMusicClient.tsx` (`"use client"`): realiza la importación dinámica `next/dynamic(() => import("@/components/HeroMusicScene").then((m) => m.HeroMusicScene), { ssr: false })` con un contenedor de carga *Glassmorphism* de altura fija (`h-[280px] sm:h-[320px]`).
- `src/components/HeroMusicScene.tsx` (`"use client"`): renderiza `<Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>`, iluminación, `OrbitControls` y el componente interno `EmblemAssembly`.

## 2. Composición del Emblema Minimalista de Estudio y Audio
En lugar de intentar esculpir un instrumento complejo con primitivas básicas, el emblema representa una **insignia acústica arquitectónica** en metal oscuro y ámbar:
1. **Fragmentos metálicos oscuros (`InstancedMesh`, ~44 instancias)**:
   - Geometría única compartida (`boxGeometry`) en material metálico oscuro cepillado (`#0f172a` / `#1e293b`, `metalness: 0.9`, `roughness: 0.22`).
   - En su estado ensamblado (`target`), las instancias forman:
     - Un **anillo exterior segmentado** (24 bloques radiales de precisión).
     - Un **espectro simétrico central** de 11 barras acústicas escalonadas formando una onda sonora estilizada.
     - Un **marco interior / pivotes** (9 piezas de anclaje) que enmarcan el núcleo.
2. **Núcleo y aro cálido ámbar (`coreRef`, `ringRef`)**:
   - Aro metálico dorado/ámbar (`torusGeometry` con `#f59e0b`, `emissive: #d97706`, `metalness: 0.85`, `roughness: 0.2`) y núcleo central cilíndrico/octaédrico que emerge suavemente durante la fase final del ensamble (`scale` de `0.01` a `1`).

## 3. Máquina de Estados de Animación en `useFrame` (sin `setState`)
- **Referencias (`useRef`)**:
  - `rootRef`: grupo raíz del emblema para rotación/respiración e inclinación con el puntero.
  - `instancedRef`: referencia a `THREE.InstancedMesh` para actualizar las matrices de las 44 piezas en un único *draw call*.
  - `coreRef`: grupo del núcleo/aro ámbar.
  - `assemblyClockRef`: acumulador de tiempo (`0` → `~2.1s`), incrementado con `dt = Math.min(delta, 0.1)`.
  - `idleClockRef`: acumulador continuo para respiración y rotación suave.
  - `dummy`: instancia reutilizable de `THREE.Object3D` (creada con `useMemo` fuera de `useFrame` para cero asignaciones por fotograma).
- **Fase 1 — Ensamble / Revelación (`t < duration`)**:
  - Cada instancia posee un `stagger` determinista (`0.0` a `0.45`) calculado en `useMemo` (sin `Math.random()` durante el render).
  - Se calcula el progreso local `localT = clamp((progress - stagger) / (1 - stagger), 0, 1)` y se suaviza con `easeOutCubic(t) = 1 - Math.pow(1 - t, 3)`.
  - Se interpolan `position` (desde una nube dispersa en 3D hacia la posición final del emblema), `rotation` (de giro inicial desplazado a `0` / ángulo objetivo) y `scale` (de `0.15` a `1`) mediante `THREE.MathUtils.lerp`.
  - Se actualiza `instancedRef.current.setMatrixAt(i, dummy.matrix)` y `instancedRef.current.instanceMatrix.needsUpdate = true`.
- **Fase 2 — Reposo Interactivo (`t >= duration`)**:
  - Una vez completado el ensamble (`needsFinalMatrix = false` tras fijar las matrices finales exactas para ahorrar CPU), solo se anima `rootRef` y `coreRef`:
    - Respiración vertical suave: `Math.sin(idle * 1.4) * 0.04`.
    - Oscilación/rotación sutil: `Math.sin(idle * 0.55) * 0.22 - 0.12`.
    - Seguimiento suave del cursor: `THREE.MathUtils.lerp` hacia `state.pointer.x * 0.24` y `state.pointer.y * 0.16` usando `Math.min(1, dt * 4.5)`.

## 4. Iluminación, Controles y Limpieza
- `ambientLight` (`intensity={0.6}`) + `directionalLight` cálido principal (`[4, 6, 5]`, `#fffbeb`, `1.6`) + `directionalLight` de recorte frío (`[-4, -2, 3]`, `#38bdf8`, `0.5`).
- `<Environment preset="studio" />` envuelto en `Suspense` y `EnvironmentErrorBoundary` para reflejos metálicos nítidos sin fallos si no hay red.
- `<OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08} />`.
- Limpieza de geometrías/materiales administrada por `@react-three/fiber` al desmontar y sin listeners globales innecesarios.
