# Especificación: `hero-emblem-assembly`

## Requisitos Funcionales y Técnicos

### REQ-1: Carga en cliente sin SSR e integración en el Hero
El componente `HeroMusicScene` **SHALL** estar marcado con `"use client"` y **SHALL** cargarse en `src/app/page.tsx` mediante `next/dynamic(..., { ssr: false })` a través de `HeroMusicClient`, dentro de un contenedor *Glassmorphism* de altura definida (`h-[280px] sm:h-[320px]`) ubicado en la esquina superior derecha del Hero.

#### Escenario 1.1: Renderizado inicial en Next.js App Router
- **GIVEN** un usuario solicita la ruta principal `/` en Next.js (Server Component).
- **WHEN** el servidor genera el HTML inicial y el cliente hidrata la página.
- **THEN** el componente `<Canvas>` no se ejecuta durante SSR, evitando errores de hidratación, y muestra el indicador de carga *Glassmorphism* hasta montar la escena 3D en la columna derecha del Hero.

---

### REQ-2: Animación de ensamble metálico fotograma a fotograma sin `setState`
La escena **SHALL** ejecutar toda la animación de ensamble y reposo exclusivamente dentro de `useFrame((state, delta) => ...)` manipulando referencias (`useRef`, `InstancedMesh` y `THREE.MathUtils.lerp`), **SHALL NOT** invocar `setState` dentro de `useFrame`, y **SHALL** multiplicar o escalar los avances temporales por `delta` (acotado para evitar saltos tras cambios de pestaña).

#### Escenario 2.1: Ensamble progresivo al cargar
- **GIVEN** la escena 3D acaba de montarse con los fragmentos metálicos oscuros en sus posiciones iniciales dispersas.
- **WHEN** transcurren los fotogramas iniciales en `useFrame` (~1.8 a 2.2 segundos).
- **THEN** cada fragmento interpola suavemente su posición, rotación y escala hasta encajar en la silueta del emblema minimalista de estudio y audio (ondas/barras acústicas y núcleo con acento ámbar), manteniendo velocidad constante independientemente de la tasa de refresco (60 Hz, 120 Hz, etc.).

#### Escenario 2.2: Transición a estado de reposo e interacción con el cursor
- **GIVEN** el ensamble ha alcanzado el 100 % de su progreso (`progress >= 1`).
- **WHEN** el usuario mantiene la página abierta o mueve el puntero del mouse sobre el viewport.
- **THEN** el emblema ensamblado mantiene una respiración/rotación sutil continua y una inclinación suave hacia `state.pointer` sin reiniciar el ensamble ni ejecutar `setState`.

---

### REQ-3: Estética metálica oscura con acentos ámbar, iluminación y controles
El emblema 3D **SHALL** utilizar materiales metálicos oscuros (`metalness` alto, `roughness` controlado) con acentos luminosos cálidos/ámbar (`#f59e0b` / `#fbbf24`), iluminación equilibrada (`ambientLight`, `directionalLight` y `<Environment preset="studio" />` con manejo limpio de respaldo) y `OrbitControls` con `enableZoom={false}` y `enablePan={false}`.

#### Escenario 3.1: Preservación del diseño, fondo y flujos existentes
- **GIVEN** el usuario interactúa con la página principal `/`.
- **WHEN** observa o rota el emblema 3D en la esquina superior derecha.
- **THEN** el módulo no tapa el título ni los botones del Hero, armoniza con el fondo `public/images/fondo-tienda.jpg` y deja intactos el catálogo, el botón Web Audio, el visor 3D de detalle, el carrito lateral y Stripe Checkout.
