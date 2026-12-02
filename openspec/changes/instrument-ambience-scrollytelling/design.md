# Diseño Técnico: `instrument-ambience-scrollytelling`

## 1. Mapa Exacto de Assets (`public/images/` y `public/models/`)
Se respetan exactamente los nombres y extensiones verificados en disco:

| Instrumento (`slug`) | Imagen Frontal (`imageUrl`) | Imagen Trasera (`backImageUrl`) | Modelo 3D (`modelUrl`) |
| :--- | :--- | :--- | :--- |
| `fender-stratocaster-vintage-sunburst` | `/images/guitarra_Stratocaster_frente.jpg` | `/images/guitarra_Stratocaster_atras.jpg` | `/models/guitarra.glb` (`useGLTF.preload`) |
| `gibson-les-paul-ebony-studio` | `/images/guitarra_Les_frente.png` | `/images/guitarra_Les_atras.jpg` | `/models/guitarra-gibson.glb` (`useGLTF.preload`) |
| `jazz-bass-4-cuerdas-midnight` | `/images/bajo_frente.png` | `/images/bajo_atras.jpg` | `/models/bajo.glb` (`useGLTF.preload`) |
| `piano-digital-nord-grand-88` | `/images/piano_escenario_frente.png` | `/images/piano_escenario_atras.jpg` | `/models/piano_escenario.glb` (`useGLTF.preload`) |
| `sintetizador-analogico-prophet-stage` | `/images/teclado_frente.png` | `/images/teclado_atras.jpg` | `/models/teclado.glb` (`useGLTF.preload`) |
| `bateria-acustica-maple-fusion` | `/images/percusion_frente.jpg` | `/images/percusion_atras.jpg` | Respaldo limpio `Percussion3D` |

Portada intacta: `/images/fondo-tienda.jpg`, `/images/sonora-emblem-ref.png` y `HeroMusicScene`.

---

## 2. Escenarios Diferenciados, Encuadre Espacial y Direcciones en `useFrame`
El único `<Canvas>` *sticky* (`ScrollytellingStageCanvas.tsx`) aloja 6 etapas en `SHOWCASE_STAGES`. Al avanzar el *scroll*, `scrollStateRef.current.continuousIndex` (`0.0 -> 5.0`) interpola no solo iluminación/niebla/piso/partículas, sino también **la posición de cámara (`cameraOffset`)**, **el anclaje espacial del instrumento (`stageAnchor`)** y **la alineación opuesta de la tarjeta HUD (`hudSide`)**:

| Etapa | Instrumento | Palabra | Ambiente / Colores | Encuadre 3D (Escritorio) / HUD | Dirección y Dinámica en `useFrame` (`useRef`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `01` | Stratocaster (`/models/guitarra.glb`) | `RIFF` | Concierto / Backstage · ámbar `#f59e0b` + carmín `#e11d48` | Instrumento derecha-arriba `[+0.82, +0.12, 0]` · HUD izquierda | **Barrido horizontal**: traslación sinusoidal en `X` + balanceo `roll Z` + entrada/salida horizontal al hacer *scroll*. |
| `02` | Gibson Les Paul (`/models/guitarra-gibson.glb` + **`DualFacePlate3D` ampliada**) | `STAGE` | Rock / Estudio ébano-oro · carmín `#e11d48` + oro `#fbbf24` | Exhibidor 2.5D + guitarra izquierda-centro `[-0.78, +0.08, +0.2]` · HUD derecha | **Oscilación diagonal controlada** + **exhibidor 2.5D ampliado** (`guitarra_Les_frente.png` / `guitarra_Les_atras.jpg`) con volteo automático suave e inmediato al clic. |
| `03` | Jazz Bass (`/models/bajo.glb`) | `GROOVE` | Sub-Bass Lounge · índigo `#6366f1` + cian `#22d3ee` | Instrumento derecha-bajo `[+0.84, -0.14, -0.15]` · HUD izquierda | **Deriva lateral inversa y cabeceo grave**: desplazamiento opuesto en `-X` + inclinación rítmica grave en `X/Y`. |
| `04` | Piano de Escenario (`/models/piano_escenario.glb`) | `OPERA` | Ópera / Teatro nocturno · dorado `#fbbf24` + ámbar oscuro `#92400e` | Instrumento izquierda-elevado `[-0.76, +0.22, -0.1]` · HUD derecha | **Elevación vertical solemne**: desplazamiento amplio en `+Y` + suave cabeceo `pitch X` y partículas ascendentes. |
| `05` | Teclado Stage 61 (`/models/teclado.glb`) | `SYNTH` | Noche Tech Synthwave · cian `#22d3ee` + esmeralda `#34d399` | Instrumento derecha-profundo `[+0.80, +0.04, -0.28]` · HUD izquierda | **Profundidad Z y diagonal**: empuje en eje `Z` sincronizado con deriva diagonal `X/Y` y órbita acelerada. |
| `06` | Batería Maple Fusion (`Percussion3D`) | `PULSE` | Club / Escenario contrastado · esmeralda `#34d399` + ámbar `#f59e0b` | Instrumento centro-elevado `[+0.25, +0.24, +0.15]` · HUD inferior/izquierda | **Pulso rítmico**: envolvente beat (`pow(max(0, sin(t * 3.4)), 6)`) en micro-escala, rebote rápido `Y` e impulso luminoso. |

> **Traslado vinculado al *scroll***: además del `stageAnchor` de cada etapa, los grupos salientes y entrantes reciben desplazamientos direccionales diferenciados (`deltaIdx` multiplicado por vectores propios de cada etapa en `X`, `Y` y `Z`), y la cámara interpola suavemente su posición `camera.position.lerp(...)` dentro de `useFrame` (sin `OrbitControls` bloqueando la traslación de cámara, o ajustando `target` de `OrbitControls` mediante `controlsRef.current.target.lerp(...)` en `useFrame`).

---

## 3. Vista 2.5D Ampliada, Caras Separadas y Volteo al Clic (`DualFacePlate3D`)
Se generaliza `GuitarDualFacePlate3D` en `src/components/three/DualFacePlate3D.tsx` (`"use client"`):

1. **Caras físicamente separadas (nunca una sola textura pegada)**:
   - Carga independiente de `frontUrl` (`/images/guitarra_Les_frente.png`) y `backUrl` (`/images/guitarra_Les_atras.jpg`) mediante `useTexture`, configurando `THREE.SRGBColorSpace` por separado en `useEffect`.
   - **Cara frontal**: `<planeGeometry args={[1.18, 1.58]} />` en `z = +0.056`, `side={THREE.FrontSide}`.
   - **Cara trasera**: `<planeGeometry args={[1.18, 1.58]} />` en `z = -0.056`, `rotation={[0, Math.PI, 0]}`, `side={THREE.FrontSide}`.
   - **Núcleo sólido opaco + bisel**: caja oscura de profundidad `0.104` entre ambas caras para separación física total (cero *z-fighting*, cero transparencia cruzada).
   - **Tamaño equilibrado**: dimensiones más grandes (`1.18 × 1.58` en escena, ~38 % mayor que la placa previa) junto al modelo `/models/guitarra-gibson.glb` reducido/acompañante o desplazado suavemente en el mismo encuadre izquierdo mientras la tarjeta HUD queda en el lado derecho, asegurando visibilidad nítida de los detalles sin tapar texto ni botones.

2. **Volteo automático suave + volteo instantáneo al clic en `useFrame` + `useRef`**:
   - Se mantiene un `plateControlRef` compartido (`{ mode: "auto" | "front" | "back"; activeSide: "front" | "back"; cycleElapsed: number }`).
   - **Auto-volteo**: en `useFrame((state, delta) => ...)`, cuando `mode === "auto"`, `cycleElapsed += dt`; al alcanzar `4.2s` alterna `activeSide` (`"front" <-> "back"`) y reinicia `cycleElapsed = 0` — todo dentro de `useRef` sin `setState`.
   - **Volteo inmediato al clic en 3D**: el `<group>` de `DualFacePlate3D` expone `onClick={(e) => { e.stopPropagation(); ... }}` y `onPointerOver / onPointerOut` (`document.body.style.cursor = "pointer"` en escritorio) que invierte de inmediato `activeSide` (`"front" <-> "back"`), reinicia `cycleElapsed = 0` y, si se desea mostrar la etiqueta actualizada en la tarjeta HUD de forma opcional, notifica un callback *fuera* de `useFrame` (en el handler de evento del usuario, nunca dentro de `useFrame`!).
   - **Control angular y *gating***:
     - Ángulo objetivo acotado a `0 ± 0.30 rad` (`±17.2°`) para frente y `π ± 0.30 rad` (`180° ± 17.2°`) para reverso.
     - Interpolación rápida en volteo (`1 - Math.exp(-10 * dt)`).
     - `frontMeshRef.current.visible = Math.cos(yaw) >= -0.02` y `backMeshRef.current.visible = Math.cos(yaw) <= 0.02`, impidiendo que ambas caras se vean encimadas o que se quede detenido en el canto fino de `±90°`.

---

## 4. Actualización de `THE COLLECTION`, Tarjetas y Fichas (`/instruments/[slug]`)
- `src/data/instruments.ts` actualiza los 6 instrumentos con sus rutas exactas `*_frente.*` (`imageUrl`) y `*_atras.jpg` (`backImageUrl`).
- `InstrumentCard.tsx` y `DualPhotoSwitcher.tsx` permiten alternar limpiamente entre frente y reverso en **los 6 instrumentos**, siempre en contenedores separados y sin deformar proporciones (`object-contain` / `object-cover` controlado).
- Se preservan intactos:
  - Portada `100vh` (`HeroMusicClient` / `HeroMusicScene`, `/images/fondo-tienda.jpg`, `/images/sonora-emblem-ref.png`).
  - Menú dial (`Header.tsx`).
  - Web Audio API (`SoundPreviewButton.tsx`).
  - Carrito (`CartContext.tsx`, `CartDrawer.tsx`) y Stripe (`/api/checkout`, `/success`, `/cancel`).
