# Tareas de Implementación: `dynamic-studio-navbar` (Dial Giratorio de Estudio)

- [x] **1. Implementar el Dial / Perilla Giratoria en `src/components/Header.tsx`**
  - Crear el control circular compacto en la esquina superior derecha con acabado *Glassmorphism* oscuro sutil y marcas radiales finas alrededor.
  - Añadir la muesca indicadora giratoria con rotación suave ante *hover*, clic y *scroll* (`window.scrollY`).
  - Mantener junto al dial el acceso compacto al carrito con su contador `totalItems` siempre visible.

- [x] **2. Implementar el menú desplegable con micro-ecualizador**
  - Desplegar las opciones **Inicio**, **Catálogo** y **Carrito** con transición escalonada (*stagger*) sobre panel *Glassmorphism* oscuro sutil.
  - Mostrar el indicador tipo micro-ecualizador en la opción activa sin usar neones saturados.
  - Mantener cierre con tecla `Escape`, clic externo y al seleccionar una opción.

- [x] **3. Verificar integración y no regresiones**
  - Confirmar que en `/` (`100vh`), `/instruments/[slug]`, `/success` y `/cancel` el dial y el contador del carrito no compiten con el emblema 3D ni tapan las tarjetas del catálogo al hacer *scroll*.
  - Confirmar que los filtros, el audio Web Audio API, `CartDrawer` (`z-50`) y Stripe Checkout (`/api/checkout`) permanecen intactos.
  - Ejecutar `npm run lint` y `npm run build` con salida `0`.
