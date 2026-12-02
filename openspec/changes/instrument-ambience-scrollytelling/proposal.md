# Propuesta: Scrollytelling Inmersivo por Instrumento (`instrument-ambience-scrollytelling`)

## Contexto y Motivación
**Sonora Studio** conserva intacta su portada cinematográfica `100vh` con `/images/fondo-tienda.jpg`, `/images/sonora-emblem-ref.png` y el emblema 3D de partículas ensamblado por fotogramas (`HeroMusicScene`), además de la navegación tipo dial (`Header`), la vista previa sonora con Web Audio API (`SoundPreviewButton`), el carrito lateral (`CartDrawer`) y la pasarela Stripe (`/api/checkout`, `/success`, `/cancel`).

Esta actualización de especificaciones alinea el proyecto con las nuevas fotografías frontales y traseras exactas ubicadas en `public/images/` y refina el recorrido de **scrollytelling inmersivo** para que cada instrumento:
1. Cuente con su propio escenario visual, paleta, iluminación, partículas/reflejos y palabra editorial gigante de fondo.
2. **Cambie realmente de posición, encuadre de cámara y dirección de desplazamiento** al hacer *scroll* (evitando que todos los instrumentos aparezcan centrados en el mismo sitio o con la misma animación).
3. Incorpore una **vista 2.5D ampliada e interactiva de doble cara separada** para la guitarra con dos imágenes (`/images/guitarra_Les_frente.png` y `/images/guitarra_Les_atras.jpg`), que se voltee sola suavemente y también **al instante al hacer clic**, interpolando cuadro a cuadro en `useFrame` + `useRef` sin `setState` dentro de `useFrame`.

## Alcance
- **Incluye**:
  - **Actualización exacta de rutas de imágenes y modelos** (respetando mayúsculas/minúsculas y extensiones en `public/`):
    - **Guitarra Les Paul** (`gibson-les-paul-ebony-studio`): `/images/guitarra_Les_frente.png`, `/images/guitarra_Les_atras.jpg` y `/models/guitarra-gibson.glb`.
    - **Guitarra Stratocaster** (`fender-stratocaster-vintage-sunburst`): `/images/guitarra_Stratocaster_frente.jpg`, `/images/guitarra_Stratocaster_atras.jpg` y `/models/guitarra.glb`.
    - **Bajo** (`jazz-bass-4-cuerdas-midnight`): `/images/bajo_frente.png`, `/images/bajo_atras.jpg` y `/models/bajo.glb`.
    - **Piano de escenario** (`piano-digital-nord-grand-88`): `/images/piano_escenario_frente.png`, `/images/piano_escenario_atras.jpg` y `/models/piano_escenario.glb`.
    - **Teclado** (`sintetizador-analogico-prophet-stage`): `/images/teclado_frente.png`, `/images/teclado_atras.jpg` y `/models/teclado.glb`.
    - **Percusión** (`bateria-acustica-maple-fusion`): `/images/percusion_frente.jpg`, `/images/percusion_atras.jpg` y respaldo procedural limpio `Percussion3D` (sin `.glb` local).
  - **6 escenarios inmersivos por instrumento con traslado espacial y direcciones distintas en `useFrame` + `useRef`**:
    1. `01 · RIFF` (**Stratocaster** — `/models/guitarra.glb`): concierto/backstage ámbar-carmín, encuadre derecha-arriba, tarjeta HUD izquierda y **barrido horizontal**.
    2. `02 · STAGE` (**Gibson Les Paul** — `/models/guitarra-gibson.glb` + **exhibidor 2.5D ampliado de caras separadas** con `/images/guitarra_Les_frente.png` y `/images/guitarra_Les_atras.jpg`): backstage rock carmín/oro, encuadre izquierda-centro, tarjeta HUD derecha, **oscilación diagonal** y volteo 2.5D automático + inmediato al clic.
    3. `03 · GROOVE` (**Jazz Bass** — `/models/bajo.glb`): *sub-bass lounge* índigo/burdeos/cian, encuadre derecha-bajo, tarjeta HUD izquierda y **deriva lateral inversa con cabeceo grave**.
    4. `04 · OPERA` (**Piano de Escenario** — `/models/piano_escenario.glb`): ópera/teatro nocturno dorado, encuadre izquierda-elevado, tarjeta HUD derecha y **elevación vertical solemne**.
    5. `05 · SYNTH` (**Sintetizador Stage 61** — `/models/teclado.glb`): noche tech cian/esmeralda, encuadre derecha-profundo, tarjeta HUD izquierda y **desplazamiento en profundidad Z y diagonal**.
    6. `06 · PULSE` (**Batería Maple Fusion** — `Percussion3D`): club/escenario contrastado esmeralda/ámbar, encuadre centro-elevado, tarjeta HUD inferior/izquierda y **pulso rítmico**.
  - **Exhibición limpia de caras frontal y trasera (`DualFacePlate3D` y alternancia en catálogo/fichas)**:
    - Caras físicamente separadas (`THREE.FrontSide` + núcleo sólido intermedio, nunca pegadas en una sola textura) con inclinación controlada para evitar ver ambos lados encimados o el canto fino en ángulos extremos.
    - Escala ampliada equilibrada para la vista 2.5D de la guitarra (sin tapar textos ni controles), volteo suave automático y giro inmediato al hacer clic sobre la pieza o el selector, todo interpolado en `useFrame` + `useRef`.
    - Alternancia limpia frente/reverso en todas las tarjetas de `THE COLLECTION` (`InstrumentCard`) y en las fichas detalladas (`/instruments/[slug]`).
  - **Presupuesto WebGL y Next.js + R3F**: componentes 3D con `"use client"`, cargados con `next/dynamic(..., { ssr: false })`, un único `<Canvas>` *sticky* para todo el scrollytelling y pausa `frameloop="never"` cuando un `<Canvas>` sale del viewport.
- **No incluye (sin regresiones)**:
  - Alteración de la portada `100vh` (`/images/fondo-tienda.jpg`, `/images/sonora-emblem-ref.png`, emblema de partículas `HeroMusicScene`), menú dial (`Header`), Web Audio API (`SoundPreviewButton`), `CartContext`/`CartDrawer` o pasarela Stripe.

## Criterios de Éxito
1. Todas las rutas de imágenes (`*_frente.*`, `*_atras.jpg`) y modelos `.glb` coinciden exactamente con los archivos existentes en `public/`.
2. Al hacer *scroll* por el scrollytelling, cada instrumento cambia de ambiente, iluminación, palabra gigante de fondo, **posición/encuadre real en escena** y **dirección de movimiento** usando únicamente `useFrame((state, delta) => ...)` + `useRef` (cero `setState` en `useFrame`).
3. La vista 2.5D de la guitarra (`guitarra_Les_frente.png` y `guitarra_Les_atras.jpg`) tiene mayor tamaño legible sin tapar la interfaz, separa ambas caras sin solapamiento ni borde fino extremo, alterna suavemente por sí sola y se voltea al instante al hacer clic.
4. `THE COLLECTION` y las fichas `/instruments/[slug]` muestran todas las vistas frente/reverso de los 6 instrumentos y mantienen intactos Web Audio API, carrito y Stripe; `npm run lint` y `npm run build` terminan con código `0`.
