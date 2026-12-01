# Especificación: `real-3d-instruments`

## Requisitos Funcionales y Técnicos

### REQ-1: Construcción 3D volumétrica real por categoría (sin foto 2D rotando)
El visor `InstrumentViewer3D` **SHALL** renderizar modelos 3D con volumen real en los ejes `X`, `Y` y `Z` construidos por código en React Three Fiber (`Guitar3D`, `Bass3D`, `Keyboard3D`, `Percussion3D`) según la categoría del instrumento, **SHALL NOT** rotar una fotografía 2D plana como sustituto 3D y **SHALL** emplear materiales PBR (`metalness`, `roughness`) acordes al instrumento y al tema *Backstage & Vinyl Lounge*.

#### Escenario 1.1: Inspección 360° en la ficha de detalle
- **GIVEN** un usuario abre `/instruments/[slug]` para cualquier instrumento del catálogo (guitarra, bajo, teclado o percusión).
- **WHEN** rota la cámara 360° con `OrbitControls`.
- **THEN** observa un modelo 3D tridimensional con profundidad real, biseles, herrajes y detalles propios de su categoría iluminados por `ambientLight`, `directionalLight` y `<Environment preset="studio" />`.

---

### REQ-2: Extensibilidad futura para `.glb` en `public/models/`
La arquitectura del visor **SHALL** conservar la propiedad `modelUrl` del catálogo y proveer un punto de integración limpio para `useGLTF` de `@react-three/drei`, de modo que si se añade un archivo `.glb` en `public/models/` en el futuro pueda cargarse sin romper el respaldo volumétrico por código.

#### Escenario 2.1: Ausencia actual de archivos `.glb`
- **GIVEN** el directorio `public/models/` aún no contiene el archivo `.glb` específico del instrumento.
- **WHEN** se monta `InstrumentViewer3D`.
- **THEN** renderiza de inmediato el modelo 3D volumétrico por código correspondiente a la categoría sin errores de red ni fallos de renderizado.

---

### REQ-3: Reglas de `useFrame`, SSR y rendimiento en el catálogo
El visor **SHALL** marcarse con `"use client"`, **SHALL** cargarse mediante `next/dynamic(..., { ssr: false })` y **SHALL** ejecutar toda rotación/flotación dentro de `useFrame((state, delta) => ...)` usando `useRef` (sin `setState` dentro de `useFrame`) multiplicando por `delta`. Asimismo, el catálogo principal (`/`) **SHALL NOT** montar escenas `<Canvas>` por cada tarjeta de producto.

#### Escenario 3.1: Navegación fluida en catálogo y detalle
- **GIVEN** el usuario navega por la grilla de 6 instrumentos en `/#catalogo` y luego entra a `/instruments/[slug]`.
- **WHEN** interactúa con el catálogo y posteriormente con el visor 3D (pausar/reanudar rotación y órbita con mouse).
- **THEN** el catálogo mantiene imágenes `next/image` ligeras sin múltiples contextos WebGL, y el visor en detalle anima suavemente con velocidad constante y libera recursos al desmontar.
