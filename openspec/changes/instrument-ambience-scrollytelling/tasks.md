# Tasks: Scrollytelling de instrumentos y ambiente

> **Aprobación:** El usuario aprobó la especificación y la implementación de este cambio.

## Trabajo especificado previamente

- [x] 1. Limpiar la portada y la interfaz de etapas de instrumentos, quitando los botones redundantes de portada, la barra horizontal de categorías y la lista numerada del lado derecho.
- [x] 2. Conectar las rutas exactas de imágenes frente/atrás de los instrumentos y canales de sistemas de sonido especificados, manteniendo respaldos para productos sin fotos.
- [x] 3. Usar la placa de doble cara 2.5D en los seis canales del Acoustic Booth y conservar las miniaturas de colección.
- [x] 4. Validar el comportamiento R3F especificado previamente, los respaldos de activos, la preservación de la tienda, lint y build.

## Nueva implementación (después de la aprobación)

- [x] 5. Conectar las fotografías frontal y trasera disponibles del violín.
  - Usar las rutas exactas `/images/Violín_frente.png` y `/images/Violín_atras.jpg`.
  - Marcar el activo fotográfico como disponible para que el violín deje de usar la tarjeta procedural.
- [x] 6. Reequilibrar la composición de instrumentos 2.5D en la etapa scrollytelling.
  - Ajustar la posición horizontal, escala y encuadre de cada familia para aprovechar el centro-derecha y el margen derecho disponible.
  - Mantener separación visible de la tarjeta izquierda y del riel existente en tamaños de escritorio y de ventana estrecha.
- [x] 7. Preservar el color y el contraste de las fotografías de producto en la placa 2.5D.
  - Asignar `THREE.SRGBColorSpace` a las texturas de imagen.
  - Usar `meshBasicMaterial` o una respuesta de material controlada equivalente, con `toneMapped={false}` cuando sea necesario.
  - Evitar que la iluminación de la escena, la niebla y las capas superpuestas tiñan o laven la fotografía; conservar un marco sutil fuera de su área legible.
- [x] 8. Aislar el volteo de caras de la navegación entre etapas.
  - Hacer que los clics sobre el objeto 2.5D y los controles frente/reverso solo volteen el instrumento actual.
  - Detener la propagación del clic sobre el objeto con `e.stopPropagation()` y asegurar que solo el desplazamiento o los controles explícitos de navegación/riel cambien el instrumento o sección activa.
- [x] 9. Preservar la animación por fotogramas y el presupuesto de renderizado WebGL.
  - Mantener las transformaciones de desplazamiento, interpolación y volteo manual/automático en `useFrame((state, delta) => ...)` usando refs, sin setters de estado dentro de `useFrame`.
  - Conservar `"use client"`, `next/dynamic(..., { ssr: false })`, la pausa de canvas fuera de pantalla y no más de un canvas pesado activo.
- [x] 10. Verificar las no regresiones y los comportamientos específicos.
  - Confirmar que no cambien la portada, las rutas exactas de activos bajo `public/images/` y `public/models/`, el riel vertical, Web Audio API, el carrito ni Stripe.
  - Verificar la separación adaptable, la fidelidad del color fuente, los clics que solo voltean, los cambios de etapa por desplazamiento, la navegación explícita, lint y build.
