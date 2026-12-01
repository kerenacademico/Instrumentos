# Especificación: `fullscreen-emblem-hero`

## Requisitos Funcionales y Técnicos

### REQ-1: Portada cinematográfica de altura completa (100vh) y UI minimalista
El Hero en `src/app/page.tsx` **SHALL** ocupar el 100 % de la pantalla inicial (`100vh` descontando o integrando la cabecera) con la escena 3D centrada, mostrando debajo de forma minimalista el título **"Sonora Studio"** y un indicador animado **"Desliza para explorar la colección"** que enlace a `#catalogo`.

#### Escenario 1.1: Primera impresión al cargar `/`
- **GIVEN** un usuario accede a la página principal `/` en escritorio o móvil.
- **WHEN** la página termina de hidratar.
- **THEN** el Hero ocupa la altura completa inicial de la ventana (`100vh`), el emblema 3D se ubica en el centro y debajo se muestran `"Sonora Studio"` y el indicador animado hacia `#catalogo`.

---

### REQ-2: Carga sin SSR y animación de ensamble fotograma a fotograma en `useFrame`
El componente `HeroMusicScene` **SHALL** estar marcado con `"use client"`, **SHALL** cargarse en `src/app/page.tsx` mediante `next/dynamic(..., { ssr: false })` y **SHALL** ejecutar toda la animación exclusivamente dentro de `useFrame((state, delta) => ...)` usando `useRef`, `InstancedMesh` y `BufferGeometry` (sin llamadas a `setState` dentro de `useFrame` y multiplicando avances por `delta` acotado).

#### Escenario 2.1: Convergencia de partículas y trazado progresivo del emblema
- **GIVEN** la escena 3D se monta en el cliente con partículas dispersas y la geometría de la clave de sol, anillos concéntricos y ondas laterales en progreso `0`.
- **WHEN** avanzan los fotogramas iniciales (~2.4 segundos) dentro de `useFrame`.
- **THEN** las partículas convergen hacia la silueta del emblema, la clave de sol se dibuja progresivamente en degradado cian/esmeralda/azul (`#22d3ee`, `#34d399`, `#3b82f6`), los anillos circulares concéntricos se revelan y las ondas simétricas laterales se despliegan con velocidad constante independiente de los FPS.

#### Escenario 2.2: Estado de reposo neón e interacción con el cursor
- **GIVEN** el emblema ha completado su ensamble inicial.
- **WHEN** el usuario permanece en la portada o mueve el puntero del mouse.
- **THEN** el emblema conserva un brillo neón limpio, las ondas laterales pulsan suavemente al ritmo sinusoidal y el conjunto reacciona con inclinación sutil hacia `state.pointer`.

---

### REQ-3: Transición suave al hacer scroll y preservación de funcionalidades
Al desplazarse hacia abajo, el emblema 3D **SHALL** atenuarse/desplazarse suavemente sin `setState` en `useFrame`, dando paso a `#catalogo` con tarjetas *Glassmorphism*, filtros, botón Web Audio API (`Probar sonido`), carrito lateral y pagos con Stripe intactos.

#### Escenario 3.1: Scroll desde el Hero hacia el catálogo
- **GIVEN** el usuario está viendo el Hero `100vh`.
- **WHEN** hace *scroll* hacia abajo en la página.
- **THEN** el emblema 3D se desplaza y atenúa de forma fluida y el usuario accede al catálogo completo con todas sus funciones operativas.
