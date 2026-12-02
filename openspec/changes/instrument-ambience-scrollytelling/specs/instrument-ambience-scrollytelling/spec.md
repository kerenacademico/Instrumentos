# Especificación: `instrument-ambience-scrollytelling`

## Requisitos Funcionales y Técnicos

### REQ-1: Portada `100vh` limpia y eliminación de barras/listas redundantes en el viewport
La aplicación **SHALL** mantener intactos la portada `100vh` (`/images/fondo-tienda.jpg`, `/images/sonora-emblem-ref.png` y `HeroMusicScene`), el riel vertical lateral tipo píldora (`VerticalRailNav`), Web Audio API, carrito y Stripe. Asimismo, **SHALL** eliminar:
1. Los dos botones (`Explorar Instrumentos` y `Equipos de Sonido`) situados debajo de `"Sonora Studio"` en la portada inicial.
2. El menú horizontal de categorías flotante en la zona superior de `#instrumentos`.
3. La lista vertical numerada lateral derecha (`01 RIFF`, `02`, ..., `11`) dentro de `#instrumentos`.

#### Escenario 1.1: Portada minimalista sin botones de ruta
- **GIVEN** el usuario accede a `/`.
- **WHEN** observa la portada `100vh`.
- **THEN** visualiza el emblema 3D de partículas sobre el fondo de estudio, el título `"Sonora Studio"` y un indicador sutil de desplazamiento, sin los botones `Explorar Instrumentos` y `Equipos de Sonido`, navegando mediante *scroll* o el riel lateral izquierdo tipo píldora.

#### Escenario 1.2: Escenario de instrumentos despejado sin menú horizontal ni lista numerada derecha
- **GIVEN** el usuario hace *scroll* por `#instrumentos`.
- **WHEN** recorre los distintos bloques de instrumentos.
- **THEN** no aparecen el menú horizontal superior de píldoras ni la columna derecha numerada (`01 RIFF`, `02`...), manteniendo únicamente la tarjeta *Glassmorphism*, la palabra gigante de fondo, la vista 2.5D y el riel vertical lateral izquierdo para filtrar o saltar.

---

### REQ-2: Conexión exacta de nuevos pares de imágenes frente/atrás para Instrumentos
El catálogo `INSTRUMENTS` y el scrollytelling 2.5D **SHALL** conectar con exactitud (respetando mayúsculas/minúsculas y extensiones) los nuevos archivos de `public/images/`:
- **StingRay** (asignado a `bajos`): `/images/guitarra_StingRay_frente.jpg` y `/images/guitarra_StingRay_atras.jpg`.
- **Telecaster** (`guitarras`): `/images/guitarra_Telecaster_frente.jpg` y `/images/guitarra_Telecaster_atras.jpg`.
- **Percusión Kit** (`percusion`): `/images/percusion_Kit_frente.jpg` y `/images/percusion_Kit_atras.jpg`.
- **Trompeta** (`vientos`): `/images/Trompeta_frente.jpg` y `/images/Trompeta_atras.jpg`.

Todas ellas **SHALL** renderizarse bajo la lógica 2.5D de `DualFacePlate3D` (bisel translúcido, luz perimetral, suavizado de bordes, caras separadas, giro automático suave y volteo inmediato al clic en `useFrame` + `useRef`).

#### Escenario 2.1: Visualización 2.5D frente/reverso de StingRay, Telecaster, Percusión Kit y Trompeta
- **GIVEN** el usuario llega al bloque de StingRay, Telecaster, Percusión Kit o Trompeta en `#instrumentos` o abre `/instruments/[slug]`.
- **WHEN** observa la placa 2.5D o hace clic sobre ella (o sobre `Auto / Frente / Reverso`).
- **THEN** se muestran sus fotografías reales frontal y trasera en caras separadas con bisel translúcido y bordes suavizados, volteándose suavemente en `useFrame` + `useRef` sin errores 404.

---

### REQ-3: Conexión exacta de los 6 pares de imágenes frente/atrás para Bafles y Sistemas de Sonido
Los 6 canales de `SOUND_SYSTEMS` en el **Acoustic Booth / Sound Lab** (`#bafles`) **SHALL** conectar con exactitud las fotografías reales de `public/images/` usando la misma lógica 2.5D (`DualFacePlate3D`) con bisel translúcido, bordes suavizados, giro automático suave, volteo inmediato al clic y pulso reactivo al audio en `useFrame`:
- **Bafles (PA Activo)**: `/images/Bafles_frente.png` y `/images/Bafles_atras.jpg`.
- **Columna (Line Array)**: `/images/Columna_frente.png` y `/images/Columna_atras.jpg`.
- **Gabinete (Vintage)**: `/images/Gabinete_frente.jpg` y `/images/Gabinete_atras.jpg`.
- **Monitor de Escenario (Wedge)**: `/images/Monitor_de_Escenario_frente.jpg` y `/images/Monitor_de_Escenario_atras.jpg`.
- **Monitores K8 (Estudio)**: `/images/Monitoresk8_frente.jpg` y `/images/Monitoresk8_atras.jpg`.
- **Subwoofer**: `/images/Subwoofer_frente.jpg` y `/images/Subwoofer_atras.jpg`.

#### Escenario 3.1: Alternancia de canales y volteo 2.5D en el Acoustic Booth
- **GIVEN** el usuario selecciona cualquiera de los 6 canales en `#bafles`.
- **WHEN** cambia de canal, hace clic sobre la placa 2.5D del bafle o pulsa **"Escuchar perfil acústico"**.
- **THEN** el bafle seleccionado muestra sus fotos reales frontal y trasera en `DualFacePlate3D` con transición fluida 2.5D, luz ambiental por canal y pulso luminoso reactivo en `useFrame` + `useRef`.

---

### REQ-4: Respaldo sin 404 para productos sin imagen subida y reglas obligatorias R3F/Next.js
Para productos adicionales sin imagen en disco (como el **Violín** y los artículos de **Micrófonos, Cables y Repuestos**), el sistema **SHALL** mostrar un respaldo visual elegante sin generar peticiones 404, dejando preparada su vinculación futura. Toda animación, interpolación (`lerp`), traslado de scroll, volteo automático/manual 2.5D y pulso visual **SHALL** ejecutarse en `useFrame((state, delta) => ...)` con `useRef` (nunca `setState` dentro de `useFrame`), dentro de componentes `"use client"` cargados con `next/dynamic(..., { ssr: false })` y pausando `frameloop="never"` cuando el `<Canvas>` quede fuera de pantalla.

#### Escenario 4.1: Cero errores 404 y presupuesto WebGL controlado
- **GIVEN** el violín y los accesorios aún no tienen fotografía en `public/images/`.
- **WHEN** el usuario recorre la página completa de `/` hasta `#coleccion` y navega a `/instruments/[slug]`.
- **THEN** no se producen errores HTTP 404, todas las vistas 3D/2.5D operan sin `setState` en `useFrame` y solo permanece activo el `<Canvas>` visible en el viewport.
