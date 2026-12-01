# Tareas de Implementación: `real-3d-instruments`

- [x] **1. Crear los 4 componentes 3D volumétricos modulares en `src/components/three/models/`**
  - Implementar `Guitar3D.tsx` (`ExtrudeGeometry` con biseles, trastes, 6 cuerdas, pastillas, puente y clavijas).
  - Implementar `Bass3D.tsx` (cuerpo *offset* `ExtrudeGeometry`, 2 pastillas, placa de control con perillas, 4 cuerdas y 4 clavijas).
  - Implementar `Keyboard3D.tsx` (chasis biselado, laterales en madera/acento, perillas, ruedas de modulación y teclas blancas/negras 3D).
  - Implementar `Percussion3D.tsx` (bombo con aros y tensores, caja, 2 toms aéreos, tom de piso, atriles y platillos dorados PBR).
  - Asegurar `geometry.dispose()` en `useEffect` para geometrías creadas con `useMemo`.

- [x] **2. Actualizar `InstrumentViewer3D.tsx`, `InstrumentViewerClient.tsx` y detalle `[slug]/page.tsx`**
  - Reemplazar la tarjeta plana `useTexture` por la selección de modelos volumétricos reales (`Guitar3D`, `Bass3D`, `Keyboard3D`, `Percussion3D`).
  - Mantener la arquitectura extensible con `useGLTF(modelUrl)` (activable vía `hasGlbModel` cuando se agreguen `.glb` en `public/models/`), `ModelErrorBoundary` y `Suspense`.
  - Mantener `"use client"`, `next/dynamic(..., { ssr: false })`, `useFrame((state, delta) => ...)` con `useRef` (sin `setState`), `<Environment preset="studio" />`, `ambientLight`, `directionalLight`, `OrbitControls` y botón pausar/reanudar.

- [x] **3. Validar rendimiento en catálogo, no regresiones y compilación**
  - Confirmar que `InstrumentCard.tsx` en `/` no monta `<Canvas>` por tarjeta.
  - Verificar que el fondo `public/images/fondo-tienda.jpg`, el Hero `100vh`, el Dial Giratorio (`Header.tsx`), Web Audio API, `CartDrawer` y Stripe Checkout permanecen intactos.
  - Ejecutar `npm run lint` y `npm run build` con salida `0`.
