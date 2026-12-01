# Diseño Técnico: `dynamic-studio-navbar` (Dial Giratorio de Estudio)

## 1. Anatomía del Control Flotante (`src/components/Header.tsx`)
- **Contenedor raíz**: `fixed top-4 right-4 sm:top-6 sm:right-6 z-40 flex flex-col items-end gap-2.5` con `ref` para cerrar con `Escape` o `pointerdown` externo.
- **Fila superior compacta (`flex items-center gap-2.5`)**:
  1. **Botón compacto de Carrito**: píldora discreta *Glassmorphism* oscuro (`rounded-full border border-white/15 bg-slate-950/70 px-3 py-1.5 backdrop-blur-xl shadow-xl shadow-black/40`) con icono de carrito y contador `totalItems` siempre visible (`bg-amber-400 text-slate-950`). Permite abrir `CartDrawer` (`z-50`) sin necesidad de desplegar el dial.
  2. **Dial / Perilla Giratoria de Estudio (`h-12 w-12 rounded-full`)**:
     - **Aro exterior con marcas finas**: SVG o 12 marcas radiales sutiles (`white/20` y `amber-300/60` en puntos cardinales) alrededor de la perilla.
     - **Cuerpo de perilla**: círculo interior metálico oscuro translúcido (`border border-white/20 bg-slate-900/80 backdrop-blur-xl shadow-inner`).
     - **Muesca indicadora giratoria**: línea fina (`h-3 w-0.5 rounded-full bg-amber-300`) posicionada en el radio superior y rotada dinámicamente mediante `style={{ transform: \`rotate(\${dialAngle}deg)\` }}` con `transition-transform duration-300 ease-out`.

## 2. Mecánica de Rotación del Dial (`dialAngle`)
- **Estado base por sección/ruta**:
  - `Inicio` (`/` en la parte superior): `-45deg`
  - `Catálogo` (`#catalogo` visible al hacer *scroll*, detectado con listener pasivo `scroll` según `window.scrollY > window.innerHeight * 0.45`): `+45deg`
  - `Carrito` (cuando `isOpen` está activo o al pasar el cursor por la opción): `+135deg`
- **Reacción al *hover* y clic**:
  - Al pasar el cursor sobre el dial (`isHovered`), suma un micro-desplazamiento suave (`+18deg`) que retorna al salir.
  - Al hacer clic para abrir el menú (`menuOpen`), rota al ángulo de la opción activa o `+90deg` como feedback táctil de consola.

## 3. Menú Desplegable y Micro-Ecualizador Activo
- **Panel (`id="studio-floating-menu"`)**:
  - `w-60 origin-top-right rounded-2xl border border-white/15 bg-slate-950/85 p-3 shadow-2xl shadow-black/65 backdrop-blur-2xl`.
  - Transición escalonada (*stagger* de `40ms`, `90ms`, `140ms`) para las 3 opciones principales:
    1. **Inicio** (`href="/"`)
    2. **Catálogo** (`href="/#catalogo"`)
    3. **Carrito** (llama `openCart()`)
- **Indicador tipo micro-ecualizador**:
  - Componente interno `MicroEqualizer` con 3 barras verticales finas (`w-0.5 rounded-full bg-amber-300/90`) de alturas alternas (`h-2`, `h-3.5`, `h-2.5` con pulso CSS discreto `animate-pulse`), mostrado únicamente en la opción activa (`activeSection`).
  - Paleta sobria: tonos `slate-200`, `white/10` y acento cálido `amber-300` discreto, sin neones cian/esmeralda/azul saturados para respetar el protagonismo del emblema 3D central.
