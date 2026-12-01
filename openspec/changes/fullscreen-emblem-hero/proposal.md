# Propuesta: Portada Cinematográfica 100vh con Emblema 3D (`fullscreen-emblem-hero`)

## Contexto y Motivación
Se busca transformar la portada inicial (`Hero`) de Sonora Studio en una experiencia cinematográfica de pantalla completa (`100vh`) antes de que el usuario haga *scroll* hacia el catálogo. Al entrar, el usuario verá en el centro de la pantalla cómo partículas y trazos luminosos en degradado cian, esmeralda y azul (`#22d3ee`, `#34d399`, `#3b82f6`) convergen y se dibujan fotograma a fotograma para formar un emblema musical compuesto por una **clave de sol central**, **anillos circulares concéntricos** y **ondas de frecuencia simétricas** a izquierda y derecha.

Debajo del emblema ya formado aparecerá de forma minimalista el título **"Sonora Studio"** y un indicador animado para invitar al *scroll* (**"Desliza para explorar la colección"**). Al desplazarse hacia abajo, el emblema se atenúa y desplaza suavemente, dando paso a la sección del catálogo con tarjetas *Glassmorphism*, filtros, audio interactivo Web Audio API, carrito lateral y pagos con Stripe.

## Alcance
- **Incluye**:
  - Rediseño del Hero en `src/app/page.tsx` a `100vh` (`min-h-[calc(100vh-4rem)]` / `h-screen` adaptable) con título minimalista `"Sonora Studio"`, indicador de *scroll* animado y transición suave al desplazarse hacia `#catalogo`.
  - Nuevo `src/components/HeroMusicScene.tsx` (`"use client"`) con escena 3D centrada: partículas (`InstancedMesh` / `BufferGeometry`), trazos de clave de sol (`CatmullRomCurve3` + `TubeGeometry`/`BufferGeometry`), anillos concéntricos y ondas de frecuencia laterales en `#22d3ee`, `#34d399` y `#3b82f6`.
  - Carga dinámica mediante `next/dynamic(..., { ssr: false })` en `src/components/HeroMusicClient.tsx`.
- **No incluye (sin regresiones)**:
  - Fondo fijo `public/images/fondo-tienda.jpg` en `src/app/layout.tsx`.
  - Catálogo (`CatalogClient`, `InstrumentCard`), audio Web Audio API (`SoundPreviewButton`), visor 3D de detalle (`/instruments/[slug]`), carrito lateral (`CartDrawer`) y pasarela Stripe (`/api/checkout`, `/success`, `/cancel`).

## Criterios de Éxito
1. El Hero ocupa el 100 % de la altura inicial visible (`100vh`) con el emblema 3D centrado y el título + indicador de *scroll* debajo.
2. Las partículas y trazos luminosos convergen y se dibujan fotograma a fotograma exclusivamente dentro de `useFrame((state, delta) => ...)` usando `useRef`, `InstancedMesh` y `BufferGeometry` sin `setState` dentro de `useFrame`.
3. Al hacer *scroll* hacia abajo, el Hero se atenúa/desplaza suavemente y el catálogo completo funciona sin pérdida de rendimiento ni errores de hidratación.
4. `npm run lint` y `npm run build` completan con código de salida `0`.
