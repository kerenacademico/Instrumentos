# Propuesta: Control de Navegación tipo Dial / Perilla Giratoria de Estudio (`dynamic-studio-navbar`)

## Contexto y Motivación
Para llevar la navegación de Sonora Studio a un lenguaje auténtico de consola de audio sin competir con la portada `100vh`, el emblema 3D central cian/esmeralda/azul ni la imagen de fondo `public/images/fondo-tienda.jpg`, se actualiza el diseño de navegación hacia un **Dial / Perilla Giratoria de Estudio**.

En lugar de una barra horizontal o una cápsula genérica, la esquina superior derecha alojará una perilla circular compacta de consola/sintetizador con marcas finas alrededor, muesca indicadora giratoria y acabado *Glassmorphism* oscuro sutil, acompañada de un acceso directo discreto al carrito con su contador `totalItems` siempre visible.

## Alcance
- **Incluye**:
  - Rediseño de `src/components/Header.tsx` (`"use client"`) como un **Dial Giratorio de Estudio** compacto (`fixed top-4 right-4 sm:top-6 sm:right-6 z-40`) con marcas radiales finas, muesca indicadora que rota suavemente con *hover*, clic y *scroll*, y acceso directo al contador del carrito.
  - Panel desplegable *Glassmorphism* oscuro sutil (`bg-slate-950/80 backdrop-blur-2xl border-white/15`) con transición escalonada (*stagger*) para **Inicio**, **Catálogo** y **Carrito**, destacando la opción activa con un indicador sutil tipo **micro-ecualizador** (sin neones saturados).
- **No incluye (sin regresiones)**:
  - Emblema 3D central (`HeroMusicScene.tsx`), fondo `public/images/fondo-tienda.jpg` (`layout.tsx`).
  - Catálogo (`CatalogClient`, `InstrumentCard`), audio Web Audio API (`SoundPreviewButton`), visor 3D de detalle (`/instruments/[slug]`), carrito lateral (`CartDrawer`) y pasarela Stripe (`/api/checkout`, `/success`, `/cancel`).

## Criterios de Éxito
1. El control circular tipo perilla ocupa un área mínima en la esquina superior derecha y su muesca gira suavemente al interactuar (*hover*, clic o *scroll*).
2. Las opciones (**Inicio**, **Catálogo**, **Carrito**) se despliegan en *Glassmorphism* oscuro sutil con un indicador tipo micro-ecualizador en la opción activa, sin neones saturados.
3. El contador de ítems del carrito permanece visible y accesible en todo momento, sin tapar tarjetas al hacer *scroll*.
4. `npm run lint` y `npm run build` completan con código de salida `0`.
