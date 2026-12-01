# Especificación: `dynamic-studio-navbar` (Dial Giratorio de Estudio)

## Requisitos Funcionales y Técnicos

### REQ-1: Control circular tipo Dial / Perilla Giratoria de Estudio
El componente `Header` (`"use client"`) **SHALL** renderizar en la esquina superior derecha (`fixed top-4 right-4 sm:top-6 sm:right-6 z-40`) un control circular compacto tipo perilla de consola/sintetizador con acabado *Glassmorphism* oscuro sutil (`bg-slate-950/70 backdrop-blur-xl border-white/15`), marcas radiales finas alrededor del dial y una muesca indicadora que **SHALL** rotar suavemente al interactuar (*hover*, clic o *scroll* del mouse).

#### Escenario 1.1: Rotación de la muesca con scroll e interacción
- **GIVEN** el usuario se encuentra en la portada `100vh` con la muesca del dial en su ángulo inicial (`-45deg` apuntando a Inicio).
- **WHEN** hace *hover*, hace clic en el dial o realiza *scroll* hacia el catálogo `#catalogo`.
- **THEN** la muesca indicadora rota de forma suave (`transition-transform`) reflejando la interacción o la sección activa sin distraer del emblema 3D central.

---

### REQ-2: Contador de carrito siempre visible y acceso inmediato
Junto al dial giratorio, el componente **SHALL** mantener siempre visible y claro un indicador/botón compacto del **Carrito** con el contador numérico `totalItems`, permitiendo abrir `CartDrawer` en un solo clic tanto en la portada como durante el *scroll*.

#### Escenario 2.1: Apertura directa del carrito desde el catálogo
- **GIVEN** el usuario ha agregado instrumentos y se ha desplazado por `#catalogo`.
- **WHEN** hace clic en el botón del carrito junto al dial.
- **THEN** se abre `CartDrawer` (`z-50`) por encima de la navegación con el subtotal y el botón **Proceder al pago** conectado a `/api/checkout`.

---

### REQ-3: Menú desplegable con indicador tipo micro-ecualizador
Al activar el dial, el componente **SHALL** desplegar un panel *Glassmorphism* oscuro sutil con transición escalonada (*stagger*) mostrando las opciones **Inicio**, **Catálogo** y **Carrito**, destacando la opción activa mediante un indicador sutil tipo **micro-ecualizador** (3 barras finas en tono cálido/neutro) y evitando neones saturados que choquen con el emblema 3D cian/esmeralda/azul.

#### Escenario 3.1: Selección y cierre del menú del dial
- **GIVEN** el menú del dial está abierto mostrando **Inicio**, **Catálogo** y **Carrito** con el micro-ecualizador en la sección activa.
- **WHEN** el usuario selecciona una opción, pulsa `Escape` o hace clic fuera del control.
- **THEN** el menú se cierra limpiamente y la muesca del dial apunta a la opción correspondiente, sin interferir con filtros, tarjetas ni Stripe.
