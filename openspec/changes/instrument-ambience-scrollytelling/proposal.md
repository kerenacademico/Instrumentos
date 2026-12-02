# Change: Scrollytelling de instrumentos y ambiente

## Why

El recorrido scrollytelling de instrumentos necesita una composición más equilibrada y fotografías de producto más fieles. Los instrumentos deben separarse claramente de la tarjeta de información y del riel de navegación derecho, conservar los colores originales y no navegar accidentalmente a otra etapa al voltearlos.

Este cambio también conserva los comportamientos de la tienda, las rutas de imágenes frontales/traseras y los requisitos de interacción 2.5D ya especificados. La portada inicial `100vh`, sus rutas exactas de imagen y el emblema de partículas, el riel vertical tipo píldora, Web Audio API, el carrito, Stripe Checkout y las rutas existentes de imágenes/modelos quedan fuera del alcance de cambios visuales o de comportamiento.

## What Changes

- Especificar posición, escala y encuadre equilibrados para los instrumentos 2.5D en el área centro-derecha de la escena, separados visiblemente de la tarjeta izquierda y del riel de navegación existente.
- Especificar texturas 2.5D con gestión de color mediante `THREE.SRGBColorSpace` y renderizado que conserve el contraste y los colores de las fotografías originales.
- Separar estrictamente el volteo del instrumento activo del cambio de instrumento o sección: los clics sobre el instrumento solo lo voltean; las etapas cambian mediante desplazamiento o controles explícitos de navegación.
- Conectar las fotografías frontal y trasera del violín que ya existen en `public/images/`.
- Mantener las rutas de fotos frente/reverso existentes, los respaldos visuales, la portada, la navegación, el audio, el carrito, Stripe y las restricciones de animación/rendimiento por fotogramas.
- No modificar archivos dentro de `src/` hasta que el usuario revise y apruebe esta especificación.

## Capabilities

### Modified Capabilities

- `instrument-ambience-scrollytelling`: Define la composición 2.5D, la fidelidad del color, los límites entre clic y desplazamiento, y los requisitos de no regresión de la tienda.

## Impact

- Archivos de especificación de este cambio: `proposal.md`, `specs/instrument-ambience-scrollytelling/spec.md`, `design.md` y `tasks.md`.
- Implementación futura, solo después de la aprobación: componentes existentes de scrollytelling y R3F, sin cambiar las rutas actuales de activos públicos.
- No se proponen cambios de dependencias ni de activos públicos.
