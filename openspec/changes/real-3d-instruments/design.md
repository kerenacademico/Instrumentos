# Diseño Técnico: `real-3d-instruments`

## 1. Arquitectura Modular y Extensibilidad `.glb`
- **Catálogo (`src/data/instruments.ts`)**: se conserva `modelUrl` apuntando a `/models/*.glb` y se añade opcionalmente `hasGlbModel?: boolean` (por defecto `false`; actualmente activado en `true` solo para `fender-stratocaster-vintage-sunburst` con `/models/guitarra.glb`) para evitar peticiones HTTP 404 innecesarias en consola, dejando el punto de carga con `useGLTF(modelUrl)` envuelto en `ModelErrorBoundary` + `Suspense` listo para activarse cuando existan los `.glb` en `public/models/`.
- **Wrapper sin SSR (`src/components/InstrumentViewerClient.tsx`)**: `"use client"`, carga `InstrumentViewer3D` mediante `next/dynamic(..., { ssr: false })` con contenedor `h-[420px] sm:h-[500px]`.
- **Visor (`src/components/InstrumentViewer3D.tsx`)**: `"use client"`, recibe `{ name, category, modelUrl, accentColor, hasGlbModel }`, configura `<Canvas dpr={[1, 2]} shadows camera={{ position: [0, 0.75, 4.3], fov: 42 }}>`, iluminación (`ambientLight`, 2 `directionalLight` y `<Environment preset="studio" />` con respaldo seguro), `OrbitControls` y botón **Pausar rotación / Reanudar rotación**.
- **Modelos 3D volumétricos en `src/components/three/models/`**:
  - `Guitar3D.tsx`: cuerpo contorneado mediante `THREE.Shape` + `THREE.ExtrudeGeometry` con bisel (`bevelEnabled: true, bevelThickness: 0.03, depth: 0.14`), golpeador biselado, 3 pastillas con polos metálicos, puente cromado, mástil de arce, diapasón oscuro con trastes metálicos, 6 cuerdas reales (`cylinderGeometry`), clavijero angulado y 6 clavijas cromadas.
  - `Bass3D.tsx`: cuerpo asimétrico *offset* mediante `THREE.ExtrudeGeometry` con bisel, golpeador oscuro, 2 pastillas Jazz Bass dobles, placa de control cromada con 3 perillas moleteadas, puente macizo, mástil largo con trastes, 4 cuerdas de mayor calibre y 4 clavijas grandes.
  - `Keyboard3D.tsx`: chasis de aluminio oscuro biselado con laterales de madera/acento, panel superior inclinado con perillas rotatorias metálicas, ruedas de *pitch/mod*, pantalla OLED sutil y teclado completo de 2+ octavas con teclas blancas individuales biseladas y teclas negras elevadas.
  - `Percussion3D.tsx`: batería acústica completa de 5 piezas: bombo con aros de madera, tensores cromados, parche frontal y patas; caja metálica sobre atril; 2 toms aéreos con herrajes; tom de piso con patas; y 2 platillos de bronce dorado (`metalness: 0.9, roughness: 0.18`) sobre atriles cromados.

## 2. Materiales PBR y Tema *Backstage & Vinyl Lounge*
- Maderas y lacados cálidos: `roughness: 0.25 - 0.45`, `metalness: 0.1 - 0.2`, usando `accentColor` del instrumento y acabados oscuros/nogal.
- Herrajes cromados y trastes: `color="#e2e8f0"`, `metalness: 0.9`, `roughness: 0.16`.
- Platillos y detalles dorados: `color="#fbbf24"`, `metalness: 0.88`, `roughness: 0.2`.
- Todos los `ExtrudeGeometry` creados con `useMemo` se liberan explícitamente con `geometry.dispose()` en `useEffect` al desmontar.
- **GLB sin texturas**: `/models/guitarra.glb` no incluye mapas UV ni imágenes; `GLTFInstrument` conserva solo las mallas HD (`KEEP_GLB_MESHES`) para eliminar el z-fighting/parpadeo de las copias superpuestas, colorea el cuerpo con un sunburst por vértice (ámbar `#e8a24a` → rojo `#a7440f` → borde oscuro `#2a0704`) y aplica presets PBR (clearcoat, cromo, plástico, cuerdas) más una veta procedural en el shader para el mástil y el diapasón. Los trastes/puntos usan `polygonOffset` para evitar flicker al rotar. El visor añade `ContactShadows` y luces cálidas/frías para un aspecto de estudio, y ya no dibuja el halo radial de fondo.

## 3. Animación en `useFrame` y Rendimiento
- Toda animación ocurre exclusivamente dentro de `useFrame((_state, delta) => ...)` usando `groupRef` y `floatClockRef` (prohibido `setState` en `useFrame`).
- Desplazamientos y rotación multiplicados por `const dt = Math.min(delta, 0.1)`.
- El catálogo principal (`/`) mantiene tarjetas con `next/image` (cero `<Canvas>` por tarjeta), evitando múltiples contextos WebGL simultáneos.
