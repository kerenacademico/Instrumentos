# Tareas de Implementación: `hero-emblem-assembly`

- [ ] **1. Preparar geometría instanciada y datos deterministas del emblema**
  - Definir en `src/components/HeroMusicScene.tsx` las posiciones iniciales dispersas, ángulos y posiciones objetivo del emblema minimalista (anillo segmentado + espectro acústico central + núcleo ámbar) dentro de `useMemo` sin `Math.random()` en render.

- [ ] **2. Implementar animación fotograma a fotograma en `useFrame`**
  - Configurar `InstancedMesh` con `useRef` y `THREE.Object3D` reutilizable.
  - Implementar la curva de ensamble `easeOutCubic` escalada por `delta` acotado (`Math.min(delta, 0.1)`), sin llamadas a `setState` dentro de `useFrame`.
  - Implementar la transición al estado de reposo (respiración sutil, rotación controlada e inclinación suave con `state.pointer`).

- [ ] **3. Configurar materiales metálicos oscuros, acentos ámbar e iluminación**
  - Aplicar material metálico oscuro cepillado al `InstancedMesh` y acentos cálidos ámbar/dorado al aro y núcleo central.
  - Mantener `ambientLight`, `directionalLight`, `<Environment preset="studio" />` (con `Suspense` y `ErrorBoundary`) y `OrbitControls` (`enableZoom={false}`, `enablePan={false}`).

- [ ] **4. Verificar integración en el Hero y validar compilación**
  - Confirmar que `src/components/HeroMusicClient.tsx` carga `HeroMusicScene` con `next/dynamic(..., { ssr: false })` en `src/app/page.tsx` sin tapar el texto ni afectar el fondo `public/images/fondo-tienda.jpg`, el catálogo, el carrito o Stripe.
  - Ejecutar `npm run lint` y `npm run build` en `tienda-instrumentos` y verificar salida `0`.
