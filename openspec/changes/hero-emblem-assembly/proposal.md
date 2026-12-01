# Propuesta: Ensamble Metálico 3D del Emblema Hero (`hero-emblem-assembly`)

## Contexto y Motivación
El módulo 3D ubicado en la esquina superior derecha del Hero de Sonora Studio (`src/components/HeroMusicScene.tsx`) actualmente muestra una consola estática con rotación oscilante simple. Para elevar la identidad visual *Backstage & Vinyl Lounge* con estética *Glassmorphism*, se propone reemplazar esa geometría por una animación de **ensamble/revelación fotograma a fotograma**: al cargar la página, fragmentos metálicos oscuros con acentos cálidos/ámbar convergen desde el espacio 3D hasta formar un emblema minimalista de estudio y audio.

## Alcance
- **Incluye**:
  - Actualización de `src/components/HeroMusicScene.tsx` para implementar la escena de ensamble con `InstancedMesh`, `useRef` y `useFrame((state, delta) => ...)`.
  - Conservación del wrapper `src/components/HeroMusicClient.tsx` con `next/dynamic(..., { ssr: false })` en `src/app/page.tsx`.
  - Transición automática de la fase de ensamble inicial a una fase de reposo interactivo (respiración sutil, rotación controlada e inclinación suave al cursor) más `OrbitControls` sin zoom.
  - Iluminación equilibrada (`ambientLight`, `directionalLight` y `Environment preset="studio"` con respaldo limpio) en un contenedor *Glassmorphism* compacto en la esquina superior derecha del Hero.
- **No incluye (sin cambios)**:
  - Fondo fijo `public/images/fondo-tienda.jpg` en `src/app/layout.tsx`.
  - Catálogo, filtros, tarjetas, botones Web Audio (`Probar sonido`) y vista de detalle (`/instruments/[slug]`).
  - Carrito lateral (`CartDrawer`) e integración de pagos Stripe (`/api/checkout`, `/success`, `/cancel`).

## Criterios de Éxito
1. Al montar el Hero en el navegador, los fragmentos metálicos oscuros se ensamblan de forma fluida y determinista sin saltos ni bloqueos del hilo principal.
2. No existe ninguna llamada a `setState` dentro de `useFrame`, y todas las interpolaciones dependen de `delta`.
3. El módulo permanece compacto en la esquina superior derecha sin tapar el texto del Hero ni competir visualmente con el fondo de estudio.
4. `npm run lint` y `npm run build` completan con código de salida `0`.
