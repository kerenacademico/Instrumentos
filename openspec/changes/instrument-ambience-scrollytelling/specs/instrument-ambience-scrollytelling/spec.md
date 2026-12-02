# Especificación: `instrument-ambience-scrollytelling`

## Requisitos Funcionales y Técnicos

### REQ-1: Portada `100vh` intacta y recursos exactos de marca e instrumentos
La aplicación **SHALL** conservar intacta la portada `100vh` con `/images/fondo-tienda.jpg`, la referencia `/images/sonora-emblem-ref.png` y el emblema de partículas `HeroMusicScene` (pausando su `frameloop` al salir del viewport), y **SHALL** utilizar exclusivamente las rutas exactas (respetando mayúsculas/minúsculas y extensiones) de los archivos reales en `public/`:
- Guitarra Les: `/images/guitarra_Les_frente.png`, `/images/guitarra_Les_atras.jpg` y `/models/guitarra-gibson.glb`.
- Guitarra Stratocaster: `/images/guitarra_Stratocaster_frente.jpg`, `/images/guitarra_Stratocaster_atras.jpg` y `/models/guitarra.glb`.
- Bajo: `/images/bajo_frente.png`, `/images/bajo_atras.jpg` y `/models/bajo.glb`.
- Piano de escenario: `/images/piano_escenario_frente.png`, `/images/piano_escenario_atras.jpg` y `/models/piano_escenario.glb`.
- Teclado: `/images/teclado_frente.png`, `/images/teclado_atras.jpg` y `/models/teclado.glb`.
- Percusión: `/images/percusion_frente.jpg`, `/images/percusion_atras.jpg` y respaldo procedural `Percussion3D`.

#### Escenario 1.1: Integridad de rutas en datos, colección y fichas
- **GIVEN** los archivos de imagen y modelos existen en `public/images/` y `public/models/` con los nombres y extensiones indicados.
- **WHEN** se cargan el scrollytelling, `THE COLLECTION` o cualquier ficha `/instruments/[slug]`.
- **THEN** todas las imágenes frontales (`imageUrl`), traseras (`backImageUrl`) y modelos `.glb` resuelven sin errores 404 ni diferencias de mayúsculas/extensiones.

---

### REQ-2: Escenarios diferenciados con traslado real de lugar y direcciones distintas al hacer *scroll*
Durante el recorrido de scrollytelling (`#escenarios`), cada instrumento **SHALL** contar con su propio ambiente visual (iluminación, colores, niebla, partículas/reflejos y palabra editorial gigante de fondo) y **SHALL** cambiar de **posición/encuadre espacial** y **dirección de desplazamiento** respecto al instrumento anterior, en lugar de permanecer centrado en el mismo punto ni repetir la misma animación:
1. **Guitarra Stratocaster (`RIFF`)**: concierto/backstage ámbar-carmín; encuadre derecha-arriba (tarjeta HUD a la izquierda); **barrido horizontal** (`X` + `roll Z`).
2. **Guitarra Les Paul (`STAGE`)**: rock/backstage carmín-oro; encuadre izquierda-centro (tarjeta HUD a la derecha); **oscilación diagonal** acompañada del exhibidor 2.5D frontal/trasero.
3. **Bajo (`GROOVE`)**: *sub-bass lounge* índigo/burdeos-cian; encuadre derecha-bajo (tarjeta HUD a la izquierda); **deriva lateral inversa y cabeceo grave**.
4. **Piano de escenario (`OPERA`)**: ópera/teatro nocturno dorado; encuadre izquierda-elevado (tarjeta HUD a la derecha); **elevación vertical solemne** (`Y` + `pitch X`).
5. **Teclado (`SYNTH`)**: noche tech cian-esmeralda; encuadre derecha-profundo (tarjeta HUD a la izquierda); **empuje en profundidad `Z` y diagonal**.
6. **Percusión (`PULSE`)**: club/escenario contrastado esmeralda-ámbar; encuadre centro-elevado; **pulso rítmico** (micro-escala, rebote vertical rápido y acento luminoso).

#### Escenario 2.1: Traslado espacial y cambio de encuadre entre bloques
- **GIVEN** el usuario hace *scroll* continuo a través de `#escenarios`.
- **WHEN** transita de un instrumento al siguiente (por ejemplo, de `RIFF` en derecha-arriba hacia `STAGE` en izquierda-centro, `GROOVE` en derecha-bajo u `OPERA` en izquierda-elevado).
- **THEN** la cámara y los grupos 3D interpolan suavemente hacia las nuevas coordenadas de anclaje y encuadre, alternando lateralmente la ubicación de las tarjetas HUD para que el escenario respire y el instrumento no permanezca estático en el mismo punto central.

---

### REQ-3: Vistas 2.5D frente/atrás en caras separadas, mayor tamaño y volteo automático + al clic
Las vistas 2.5D de frente y atrás **SHALL** renderizarse en **caras físicamente separadas o con alternancia limpia** (nunca pegadas en una sola imagen o textura), con un núcleo sólido opaco intermedio, `THREE.FrontSide`, *gating* por coseno del ángulo y rotación/inclinación acotada para evitar que ambas caras se vean encimadas o que se exponga el canto fino en ángulos extremos (`±90°`).

En particular, la vista 2.5D de la guitarra con dos imágenes (`/images/guitarra_Les_frente.png` y `/images/guitarra_Les_atras.jpg`) **SHALL** presentarse a un **tamaño mayor equilibrado** que permita apreciar los detalles del instrumento sin tapar textos ni controles, **SHALL** voltearse sola de forma suave y **SHALL** voltearse de inmediato cuando el usuario haga clic sobre ella (o sobre su selector), ejecutando toda interpolación dentro de `useFrame((state, delta) => ...)` usando `useRef` (sin `setState` dentro de `useFrame`).

#### Escenario 3.1: Volteo automático suave sin bordes extremos ni solapamientos
- **GIVEN** el usuario observa la vista 2.5D de `/images/guitarra_Les_frente.png` y `/images/guitarra_Les_atras.jpg` dentro del escenario de guitarra.
- **WHEN** transcurre el ciclo automático fotograma a fotograma en `useFrame`.
- **THEN** la placa oscila suavemente dentro de un rango seguro (`±18°` alrededor de `0°` o `180°`), cruza rápidamente la zona de `90°` al alternar de cara y oculta la cara posterior con `FrontSide` y *gating* angular, sin mostrar nunca las dos fotos pegadas, encimadas o reducidas a un borde fino.

#### Escenario 3.2: Volteo inmediato al clic sin esperar al ciclo automático
- **GIVEN** la vista 2.5D de la guitarra está mostrando una de sus caras (frente o reverso) y su temporizador automático aún no ha terminado.
- **WHEN** el usuario hace clic directamente sobre la placa 2.5D en el `<Canvas>` (o pulsa el control de volteo en la tarjeta).
- **THEN** la referencia de lado objetivo (`targetSideRef`) cambia de inmediato y reinicia el temporizador sin invocar `setState` dentro de `useFrame`, interpolando al instante un giro suave hacia la cara opuesta.

#### Escenario 3.3: Tamaño ampliado legible sin obstruir controles
- **GIVEN** el usuario visualiza el escenario con la vista 2.5D en escritorio o móvil.
- **WHEN** se renderiza la guitarra frontal/trasera junto a la tarjeta *Glassmorphism* de su bloque.
- **THEN** el exhibidor 2.5D ocupa una proporción amplia y detallada en la zona opuesta a la tarjeta HUD, sin superponerse a textos, botones de Web Audio API, añadir al carrito ni enlaces de navegación.

---

### REQ-4: Reglas estrictas de `useFrame`, `useRef` y presupuesto WebGL en Next.js
Toda animación, traslado espacial vinculado al *scroll*, inclinación/rotación, volteo automático y al clic, movimiento de partículas e interpolaciones (`lerp`) de luces/niebla/reflejos **SHALL** ejecutarse dentro de `useFrame((state, delta) => ...)` usando `useRef` y `delta` acotado (`Math.min(delta, 0.1)`), prohibiendo `setState` dentro de `useFrame`. Todos los componentes `<Canvas>` **SHALL** declararse con `"use client"`, cargarse mediante `next/dynamic(..., { ssr: false })`, unificar el scrollytelling en un único `<Canvas>` *sticky* y pausar `frameloop="never"` cuando salgan del viewport.

#### Escenario 4.1: Ejecución sin `setState` en `useFrame` y un solo `<Canvas>` activo
- **GIVEN** el usuario navega desde la portada por todo el scrollytelling hasta `THE COLLECTION`.
- **WHEN** se renderizan fotogramas de transición entre escenarios.
- **THEN** todas las mutaciones 3D ocurren sobre `useRef` en `useFrame`, nunca hay más de un `<Canvas>` pesado renderizando fotogramas fuera de pantalla y la hidratación SSR transcurre sin errores.

---

### REQ-5: Colección (`THE COLLECTION`), fichas detalladas, Web Audio API, dial y Stripe
Tras los escenarios inmersivos, `/` **SHALL** mostrar la sección **`THE COLLECTION`** (`#catalogo`) con filtros, búsqueda y alternancia limpia frente/reverso en cada tarjeta (`InstrumentCard`), enlazando a fichas detalladas (`/instruments/[slug]`) con visor 3D, galería frente/reverso, Web Audio API (`SoundPreviewButton`), carrito (`CartDrawer`), menú dial (`Header`) y pagos con Stripe (`/api/checkout`, `/success`, `/cancel`) completamente operativos.

#### Escenario 5.1: Alternancia limpia frente/reverso en `THE COLLECTION` y detalle
- **GIVEN** los 6 instrumentos disponen de sus respectivas imágenes `*_frente.*` y `*_atras.jpg`.
- **WHEN** el usuario explora `THE COLLECTION` o abre `/instruments/[slug]`, alterna frente/reverso, prueba el sonido con Web Audio API, agrega al carrito y procede al pago.
- **THEN** cada imagen se muestra por separado en alternancia limpia y todo el flujo de audio, carrito y Stripe Checkout funciona sin regresiones.
