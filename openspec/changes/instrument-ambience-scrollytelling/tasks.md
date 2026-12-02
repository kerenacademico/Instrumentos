# Tareas de Implementación: `instrument-ambience-scrollytelling`

> **Nota de flujo OpenSpec (SDD):** No modificar ni crear archivos en `src/` hasta que el usuario revise y apruebe esta actualización de `proposal.md`, `specs/`, `design.md` y `tasks.md`.

- [x] **1. Limpiar UI de portada y scrollytelling (`page.tsx`, `ScrollytellingShowcaseClient.tsx`)**
  - Quitar `<HeroEntryControls />` debajo de `"Sonora Studio"` en `src/app/page.tsx` (dejando únicamente un indicador sutil de desplazamiento y el riel lateral `VerticalRailNav`).
  - Eliminar en `src/components/ScrollytellingShowcaseClient.tsx` el menú horizontal superior de categorías (`Todos | Guitarras | Bajos | ...`) y la lista numerada lateral derecha (`01 RIFF ... 11`).

- [x] **2. Conectar las rutas exactas de los nuevos instrumentos y bafles (`instruments.ts`, `soundSystems.ts`, `soundSystem.ts`)**
  - Actualizar `src/data/instruments.ts` con `hasPhotoAsset: true` y sus pares exactos frente/atrás para StingRay (`/images/guitarra_StingRay_frente.jpg` / `atras.jpg`), Telecaster (`/images/guitarra_Telecaster_frente.jpg` / `atras.jpg`), Percusión Kit (`/images/percusion_Kit_frente.jpg` / `atras.jpg`) y Trompeta (`/images/Trompeta_frente.jpg` / `atras.jpg`), manteniendo el fallback sin 404 en el violín.
  - Añadir `backImageUrl?: string` en `src/types/soundSystem.ts` y actualizar `src/data/soundSystems.ts` con `hasPhotoAsset: true` y los 6 pares exactos (`Monitoresk8_*`, `Bafles_*`, `Subwoofer_*`, `Gabinete_*`, `Columna_*`, `Monitor_de_Escenario_*`).

- [x] **3. Usar `DualFacePlate3D` en los 6 canales del Acoustic Booth y actualizar miniaturas del Índice**
  - Actualizar `src/components/AcousticBoothCanvas.tsx` para renderizar `DualFacePlate3D` en los 6 canales de bafles manteniendo la transición 2.5D entre canales, las ondas de energía, partículas reactivas al audio y `useFrame` + `useRef` (sin `setState` en `useFrame`).
  - Añadir en `src/components/AcousticBoothClient.tsx` el selector discreto `Auto / Frente / Reverso` por canal sincronizado con el clic directo en la placa 2.5D.
  - Confirmar que `CollectionQuickIndex.tsx` muestra las miniaturas reales de los nuevos instrumentos y bafles.

- [x] **4. Validación final R3F, cero 404, lint y build**
  - Verificar cero `setState` dentro de `useFrame`, carga con `"use client"` + `next/dynamic(..., { ssr: false })`, pausa de `<Canvas>` fuera del viewport, y preservación intacta de Web Audio API, carrito, Stripe y portada `100vh`.
  - Ejecutar `npm run lint` y `npm run build` con salida `0`.
