# Diseño Técnico: `fullscreen-emblem-hero`

## 1. Estructura de Portada (`100vh`) y Transición de Scroll
- `src/app/page.tsx` (Server Component):
  - Sección Hero de altura completa `relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-4 py-8` que centra el emblema 3D y coloca debajo de forma minimalista:
    - Título **"Sonora Studio"** (`text-3xl sm:text-5xl font-bold tracking-tight text-white`) con sutil acento cian/esmeralda.
    - Indicador animado para hacer *scroll* (**"Desliza para explorar la colección"** con flecha animada `animate-bounce` enlazada a `#catalogo`).
  - Debajo del Hero se mantiene `<div id="catalogo" className="scroll-mt-24"><CatalogClient instruments={INSTRUMENTS} /></div>` sin modificar el catálogo, las tarjetas *Glassmorphism*, el botón Web Audio API (`SoundPreviewButton`), el carrito ni Stripe.
- `src/components/HeroMusicClient.tsx` (`"use client"`):
  - Carga `HeroMusicScene` mediante `next/dynamic(..., { ssr: false })` con un contenedor de altura definida (`h-[340px] sm:h-[430px] w-full max-w-4xl`) para el `<Canvas>`.
  - Maneja la atenuación/desplazamiento suave del bloque Hero al hacer *scroll* mediante un listener pasivo de `window.scrollY` que actualiza directamente estilos de una `ref` DOM (`heroWrapperRef.current.style.opacity` y `transform`) sin provocar re-renders innecesarios.

## 2. Composición 3D del Emblema Musical (`HeroMusicScene.tsx`)
Toda la escena usa paleta neón limpia en degradado `#22d3ee` (cian), `#34d399` (esmeralda) y `#3b82f6` (azul):
1. **Clave de sol central (`BufferGeometry` / `TubeGeometry` con `drawRange`)**:
   - Se construye una curva 3D estilizada de clave de sol (`THREE.CatmullRomCurve3`) en el plano XY con ligera profundidad Z.
   - Se genera una `TubeGeometry` con atributo de color por vértice (`BufferAttribute` interpolando `#22d3ee` → `#34d399` → `#3b82f6` a lo largo de la curva).
   - Durante la fase de ensamble (`0 → 2.4s`), `geometry.setDrawRange(0, Math.floor(totalIndices * easedProgress))` dibuja la clave de sol fotograma a fotograma desde la base hasta la voluta superior.
2. **Anillos circulares concéntricos (`ring1Ref`, `ring2Ref`, `ring3Ref`)**:
   - Tres `TorusGeometry` concéntricos en tonos cian, esmeralda y azul que se revelan mediante `scale` y rotación suave en `useFrame`, enmarcando la clave de sol.
3. **Ondas de frecuencia sonoras simétricas (`InstancedMesh`, 24 barras: 12 a la izquierda y 12 a la derecha)**:
   - Posicionadas simétricamente a ambos lados de los anillos (`x < 0` y `x > 0`), con colores por instancia (`setColorAt`) en degradado `#22d3ee` → `#34d399` → `#3b82f6`.
   - En el ensamble emergen desde escala `0` hasta su perfil sinusoidal; una vez ensambladas, pulsan suavemente al ritmo de una onda sinusoidal continua en `useFrame`.
4. **Partículas luminosas convergentes (`InstancedMesh`, 90 partículas)**:
   - Calculadas determinísticamente en `useMemo` (sin `Math.random()` durante el render).
   - Al inicio están dispersas en una nube 3D amplia; durante el ensamble convergen mediante `THREE.MathUtils.lerp` hacia puntos sobre la clave de sol y los anillos, y luego orbitan suavemente como polvo estelar neón alrededor del emblema.

## 3. Reglas de `useFrame`, Iluminación y Limpieza
- **Prohibido `setState` en `useFrame`**: toda la lógica temporal vive en `useRef` (`assemblyClockRef`, `idleClockRef`, `scrollProgressRef`, `rootRef`, `particlesRef`, `wavesRef`, `clefGeoRef`, `ringRefs`).
- **Velocidad constante con `delta`**: `const dt = Math.min(delta, 0.1)`.
- **Reacción al cursor y al scroll**:
  - `rootRef.current.rotation.x` y `rotation.y` siguen suavemente a `state.pointer` con `THREE.MathUtils.lerp(..., Math.min(1, dt * 4.5))`.
  - Un listener `scroll` pasivo actualiza `scrollProgressRef.current` (0 a 1), desplazando sutilmente `rootRef.current.position.y` hacia arriba al bajar por la página.
- **Iluminación y controles**:
  - `ambientLight` + `directionalLight` balanceadas + `OrbitControls` con `enableZoom={false}`, `enablePan={false}`, `enableDamping`.
  - Limpieza explícita de geometrías y listeners al desmontar en `useEffect`.
