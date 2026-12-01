# Tareas de Implementación: `fullscreen-emblem-hero`

- [x] **1. Construir geometrías del emblema musical en `HeroMusicScene.tsx`**
  - Crear la curva `CatmullRomCurve3` + `TubeGeometry` con gradiente de vértices (`#22d3ee`, `#34d399`, `#3b82f6`) para la clave de sol central y `setDrawRange` progresivo.
  - Crear los 3 anillos concéntricos, las 24 barras de ondas sonoras simétricas (`InstancedMesh`) y las 90 partículas convergentes (`InstancedMesh`) con datos deterministas en `useMemo`.

- [x] **2. Implementar animación fotograma a fotograma en `useFrame`**
  - Animar la convergencia de partículas, el trazado de la clave de sol, el despliegue de anillos y ondas dentro de `useFrame((state, delta) => ...)` usando `useRef` y `delta` acotado (sin `setState`).
  - Mantener en reposo el pulso sinusoidal de las ondas laterales, el brillo neón, la reacción sutil al puntero del mouse y la atenuación/desplazamiento suave al hacer *scroll*.
  - Incluir `OrbitControls` (`enableZoom={false}`, `enablePan={false}`), `ambientLight` + `directionalLight` y limpieza de recursos al desmontar.

- [x] **3. Rediseñar la portada `100vh` en `src/app/page.tsx` y `HeroMusicClient.tsx`**
  - Mantener `next/dynamic(..., { ssr: false })` en `HeroMusicClient.tsx` con contenedor de altura definida.
  - Centrar el emblema 3D en una sección Hero de `100vh`, mostrando debajo el título minimalista `"Sonora Studio"` y el indicador animado `"Desliza para explorar la colección"` hacia `#catalogo`.

- [x] **4. Validar no regresiones, lint y build**
  - Confirmar que el fondo `public/images/fondo-tienda.jpg`, el catálogo, los filtros, el audio Web Audio API, el visor 3D de detalle, el carrito lateral y Stripe Checkout siguen intactos.
  - Ejecutar `npm run lint` y `npm run build` con salida `0`.
