# Design: Scrollytelling de instrumentos y ambiente

## Context

La tienda existente combina una portada de altura completa, navegación vertical tipo píldora, etapas de instrumentos controladas por desplazamiento, una tarjeta de información translúcida y fotografías de producto 2.5D frontales/traseras. La especificación actual ya define las rutas exactas de las imágenes y preserva el carrito, Stripe, Web Audio API y los demás comportamientos de la tienda. Este cambio añade garantías de composición, fidelidad de color e interacción para las etapas de instrumentos; todavía no autoriza la implementación.

## Goals

- Dar presencia visual clara al instrumento 2.5D en el área centro-derecha disponible, sin tocar la tarjeta de información ni invadir el riel de navegación existente.
- Renderizar las fotografías de producto con sus colores y contraste originales, independientemente de la iluminación de la escena o del tone mapping.
- Aislar el volteo del instrumento; el desplazamiento y los controles explícitos de navegación serán las únicas formas de cambiar la etapa o el instrumento activo.
- Preservar las URL de activos existentes, la composición de portada, las funciones de la tienda y las restricciones de rendimiento de R3F.

## Non-Goals

- Rediseñar la portada inicial, su altura `100vh` o el emblema de partículas.
- Cambiar la navegación, el comportamiento del catálogo, los datos de productos, los archivos/rutas de imágenes o modelos, Web Audio API, el carrito o Stripe.
- Reemplazar las fotografías 2.5D existentes por modelos nuevos ni introducir otro canvas WebGL activo.
- Editar `src/` antes de que el usuario apruebe las especificaciones actualizadas.

## Decisions

### Composición de la escena

- Mantener la tarjeta de información a la izquierda y el riel vertical de navegación en su ubicación actual.
- Posicionar y encuadrar el instrumento en el área centro-derecha disponible, aprovechando el margen derecho para darle más presencia sin invadir la tarjeta ni el riel.
- Ajustar conjuntamente posición, escala y encuadre de cámara. Los límites visibles finales no deben superponerse con la tarjeta o el riel ni recortar el instrumento en los tamaños de ventana admitidos; conservar el espacio adaptable en lugar de depender de una única coordenada de escritorio.
- Aplicar la composición de forma consistente a las distintas familias y etapas: guitarras, bajos, percusión/baterías, teclados y metales.

### Color de las imágenes de producto

- Asignar `THREE.SRGBColorSpace` a las texturas de fotografías de producto cargadas.
- Usar un material sin iluminación, como `meshBasicMaterial`, o una respuesta controlada equivalente para evitar que la iluminación ambiental/direccional recoloree o lave la fotografía.
- Desactivar el tone mapping del material fotográfico (`toneMapped={false}`) cuando lo requiera el material o la ruta de renderizado elegidos.
- No aplicar niebla, capas teñidas ni iluminación sobre la superficie de la fotografía que reduzcan su contraste original o alteren sus colores. Mantener el marco/borde 2.5D sutil y fuera del área legible de la imagen.

### Límites de interacción

- La imagen del instrumento y los controles explícitos frente/reverso solo actualizan la cara deseada de la placa actual; no actualizan la etapa activa, navegan a otra sección ni avanzan el instrumento.
- Detener la propagación del clic en el manejador del objeto 2.5D mediante `e.stopPropagation()` para que los manejadores superiores de etapa/navegación no interpreten el volteo como un gesto de navegación.
- Cambiar el instrumento activo únicamente mediante el avance por desplazamiento o los controles explícitos de etapa/riel. El control `Auto / Frente / Reverso`, si existe, selecciona una cara y no navega entre etapas.

### Presupuesto de animación y renderizado

- Ejecutar transformaciones ligadas al desplazamiento, interpolación y volteo automático/manual de placas en `useFrame((state, delta) => ...)` usando refs; nunca llamar setters de estado de React desde `useFrame`.
- Mantener los componentes que contienen Canvas solo en el cliente y cargarlos mediante `next/dynamic(..., { ssr: false })`.
- Pausar los canvas fuera de pantalla y evitar que varios canvas pesados permanezcan activos simultáneamente; como máximo, el canvas de la etapa visible debe renderizar continuamente.

### Tienda y activos preservados

- Mantener sin cambios la portada inicial `100vh`, `/images/fondo-tienda.jpg`, `/images/sonora-emblem-ref.png`, el emblema de partículas, el riel vertical tipo píldora, Web Audio API, el carrito y los flujos de Stripe.
- Mantener todas las rutas existentes de imágenes y modelos exactamente como están referenciadas. No renombrar, mover, normalizar mayúsculas/extensiones ni agregar alias sustitutos en `public/images/` o `public/models/`.
- Conservar en la especificación de capacidad las rutas exactas de imágenes frente/atrás y los requisitos de respaldo.

## Risks and Mitigations

- **Superposición según el tamaño de ventana:** validar conjuntamente la tarjeta, los límites del instrumento y el riel existente en tamaños de escritorio y estrechos; ajustar el encuadre adaptable en vez de permitir superposiciones.
- **Cambios de color en la ruta de renderizado:** verificar conjuntamente el espacio de color de la textura y la ruta final de material/tone mapping; comparar el color renderizado con la imagen fuente.
- **La propagación del clic altera el estado de desplazamiento:** probar los clics directos sobre la placa y los controles de cara observando la etapa activa, y verificar que sigan funcionando el desplazamiento y la navegación explícita del riel.
- **Contención de recursos WebGL:** mantener pausados los canvas fuera de pantalla y comprobar que solo esté activo el canvas de la etapa visible.

## Open Questions

- Ninguna. La implementación sigue bloqueada hasta que el usuario revise y apruebe este cambio.
