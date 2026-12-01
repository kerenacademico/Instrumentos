# Propuesta: Instrumentos 3D Volumétricos Reales por Código (`real-3d-instruments`)

## Contexto y Motivación
Actualmente, el visor de detalle (`src/components/InstrumentViewer3D.tsx`) muestra una tarjeta plana 2D texturizada con la fotografía del instrumento (`useTexture`). Como aún no existen archivos `.glb` en `public/models/` y no se desea convertir imágenes planas en `.glb` ni rotar una foto 2D como falso 3D, se propone construir **modelos 3D volumétricos reales por código** en React Three Fiber.

Cada categoría (`guitarras`, `bajos`, `teclados`, `percusion`) contará con un componente 3D modular con volumen real en los ejes `X`, `Y` y `Z` (cuerpos extruidos con biseles mediante `THREE.ExtrudeGeometry`, mástiles, trastes, cuerdas, perillas, herrajes metálicos, teclas individuales y platillos), materiales PBR calibrados e iluminación de estudio acorde con la estética *Backstage & Vinyl Lounge*.

## Alcance
- **Incluye**:
  - Creación de componentes 3D volumétricos modulares en `src/components/three/models/`: `Guitar3D.tsx`, `Bass3D.tsx`, `Keyboard3D.tsx` y `Percussion3D.tsx`.
  - Actualización de `src/components/InstrumentViewer3D.tsx` y `src/components/InstrumentViewerClient.tsx` para renderizar los modelos volumétricos reales con iluminación de estudio (`ambientLight`, `directionalLight`, `<Environment preset="studio" />`), `OrbitControls`, botón de pausa/reanudación y arquitectura preparada para cargar `.glb` de `public/models/` en el futuro sin romper el componente.
  - Preservación del rendimiento en el catálogo principal (`/`) manteniendo las tarjetas con imágenes `next/image` ligeras (sin montar múltiples `<Canvas>` simultáneos).
- **No incluye (sin regresiones)**:
  - Conversión automática de fotos 2D a `.glb`.
  - Cambios en `HeroMusicScene.tsx`, `Header.tsx` (Dial Giratorio), `CartDrawer.tsx`, `SoundPreviewButton.tsx` o Stripe Checkout (`/api/checkout`, `/success`, `/cancel`).

## Criterios de Éxito
1. En `/instruments/[slug]`, el visor 3D muestra un instrumento con volumen real en 360° (nunca una foto plana rotando) con materiales PBR y detalles propios de su categoría.
2. El visor cumple con `"use client"`, `next/dynamic(..., { ssr: false })`, `useFrame((state, delta) => ...)` con `useRef` (sin `setState` en `useFrame`) y limpieza de geometrías al desmontar.
3. El catálogo principal (`/`) mantiene un único `<Canvas>` en el Hero y cero `<Canvas>` en las tarjetas para garantizar fluidez.
4. La arquitectura permite activar modelos `.glb` en `public/models/` en el futuro manteniendo el modelo procedural volumétrico como respaldo.
5. `npm run lint` y `npm run build` completan con código de salida `0`.
