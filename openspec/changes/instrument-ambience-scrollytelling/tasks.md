# Tareas de Implementación: `instrument-ambience-scrollytelling`

> **Nota de flujo OpenSpec (SDD):** No modificar ni crear archivos en `src/` hasta que el usuario apruebe esta actualización de `proposal.md`, `specs/`, `design.md` y `tasks.md`.

- [x] **1. Actualizar catálogo de instrumentos y etapas de scrollytelling con rutas exactas**
  - Actualizar `src/data/instruments.ts` con las rutas exactas existentes en `public/images/` y `public/models/` para los 6 instrumentos (`guitarra_Les_frente.png` / `guitarra_Les_atras.jpg`, `guitarra_Stratocaster_frente.jpg` / `guitarra_Stratocaster_atras.jpg`, `bajo_frente.png` / `bajo_atras.jpg`, `piano_escenario_frente.png` / `piano_escenario_atras.jpg`, `teclado_frente.png` / `teclado_atras.jpg`, `percusion_frente.jpg` / `percusion_atras.jpg`).
  - Actualizar `src/data/showcaseStages.ts` definiendo los 6 escenarios con `stageAnchor`, `cameraPosition`, `cameraTarget`, `hudSide` (`"left" | "right"`), `motionPreset`, palabra gigante (`RIFF`, `STAGE`, `GROOVE`, `OPERA`, `SYNTH`, `PULSE`) y paletas diferenciadas.

- [x] **2. Crear/evolucionar exhibidor 2.5D ampliado con volteo automático e inmediato al clic (`DualFacePlate3D`)**
  - Reemplazar o evolucionar `GuitarDualFacePlate3D.tsx` hacia `src/components/three/DualFacePlate3D.tsx` (`"use client"`) aceptando `frontUrl`, `backUrl`, `scale` ampliada equilibrada y `plateControlRef`.
  - Mantener caras separadas (`THREE.FrontSide`, núcleo sólido opaco intermedio, nunca pegadas en una sola textura), inclinación acotada (`±17.2°` alrededor de `0` o `Math.PI`) y *gating* por `Math.cos(yaw)` en `useFrame` + `useRef` (sin `setState` en `useFrame`).
  - Añadir manejo de `onClick` sobre la placa 3D (y cursor `pointer` en hover) para voltear al instante entre frente y reverso sin esperar al temporizador automático, manteniendo la sincronización con los controles de la tarjeta HUD.

- [x] **3. Implementar traslado real, encuadre de cámara y direcciones distintas en `ScrollytellingStageCanvas.tsx`**
  - Precargar con `useGLTF.preload` los `.glb` disponibles (`/models/guitarra.glb`, `/models/guitarra-gibson.glb`, `/models/bajo.glb`, `/models/piano_escenario.glb`, `/models/teclado.glb`) y usar `Percussion3D` como respaldo limpio para percusión.
  - Interpolar cuadro a cuadro en `useFrame((state, delta) => ...)` con `useRef` (cero `setState` en `useFrame`) la posición espacial (`stageAnchor`), el encuadre de cámara y `OrbitControls.target`, las luces/niebla/reflejos/partículas y las 6 dinámicas direccionales diferenciadas al hacer *scroll*.
  - Integrar `DualFacePlate3D` ampliada dentro del escenario de la Gibson Les Paul (`02 · STAGE`) en posición despejada sin tapar textos ni controles.

- [x] **4. Actualizar HUD alternado en `ScrollytellingShowcaseClient.tsx` y vistas frente/reverso en colección/fichas**
  - Alternar la alineación de las tarjetas *Glassmorphism* (`left` / `right`) en correspondencia opuesta al encuadre 3D de cada escenario, e incluir el control de vista `Auto / Frente / Reverso` (y pista interactiva `"Haz clic en la pieza para voltear"`) en el escenario de guitarra Les Paul.
  - Confirmar que `InstrumentCard.tsx` (`THE COLLECTION`) y `DualPhotoSwitcher.tsx` (`/instruments/[slug]`) muestran alternancia limpia frente/reverso para los 6 instrumentos con sus rutas exactas.

- [x] **5. Validación de no regresiones, lint y build**
  - Verificar portada `100vh` (`/images/fondo-tienda.jpg`, `/images/sonora-emblem-ref.png`, `HeroMusicScene`), menú dial (`Header`), Web Audio API (`SoundPreviewButton`), `THE COLLECTION`, `/instruments/[slug]` y Stripe (`/api/checkout`, `/success`, `/cancel`).
  - Ejecutar `npm run lint` y `npm run build` confirmando salida `0`.
