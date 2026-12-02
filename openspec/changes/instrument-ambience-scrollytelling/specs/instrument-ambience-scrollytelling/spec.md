# instrument-ambience-scrollytelling Specification

## ADDED Requirements

### Requirement: Preservar la portada y los comportamientos existentes de la tienda

La aplicación **SHALL** preservar la portada inicial `100vh` con `/images/fondo-tienda.jpg`, `/images/sonora-emblem-ref.png`, el emblema 3D de partículas, el título «Sonora Studio» y un indicador sutil de desplazamiento. **SHALL** preservar el riel de navegación vertical tipo píldora, Web Audio API, el carrito, Stripe Checkout y sus rutas `/success` y `/cancel`. **SHALL NOT** reintroducir los botones «Explorar Instrumentos» y «Equipos de Sonido», la barra horizontal de categorías ni la lista numerada del lado derecho de las etapas.

#### Scenario: La portada inicial y la tienda permanecen intactas

- **GIVEN** un usuario abre la tienda en `/`.
- **WHEN** se muestran el viewport inicial y el recorrido scrollytelling.
- **THEN** la portada inicial conserva su altura `100vh`, `/images/fondo-tienda.jpg`, `/images/sonora-emblem-ref.png`, el emblema de partículas, el título «Sonora Studio» y un indicador sutil de desplazamiento; el riel vertical tipo píldora permanece disponible, al igual que el audio, el carrito y Stripe.
- **AND** no aparecen los botones retirados de la portada, la barra horizontal de categorías ni la lista numerada del lado derecho de las etapas.

### Requirement: Preservar las rutas exactas de los activos públicos de imagen y modelo

La aplicación **SHALL** mantener todas las rutas existentes de activos bajo `public/images/` y `public/models/` exactamente como están referenciadas, incluidos su escritura, uso de mayúsculas y extensión. **SHALL NOT** mover ni renombrar esos archivos o sustituir sus referencias por alias. Las asignaciones existentes de fotos frontales/traseras y los respaldos de fotos faltantes **SHALL** seguir siendo válidos.

#### Scenario: Las referencias existentes de activos resuelven sin cambios

- **GIVEN** la tienda carga la portada, los instrumentos 2.5D, las placas de sistemas de sonido y las vistas de modelos 3D.
- **WHEN** esas vistas solicitan sus activos de imagen o modelo existentes.
- **THEN** cada solicitud usa su ruta pública exacta existente, incluidas `/images/fondo-tienda.jpg` y `/images/sonora-emblem-ref.png`, sin normalizar rutas ni usar alias sustitutos.
- **AND** los productos sin una fotografía cargada siguen usando su respaldo visual sin solicitar archivos inexistentes.

### Requirement: Mostrar las fotografías frontales y traseras exactas de los instrumentos especificados

El catálogo de instrumentos y el scrollytelling 2.5D **SHALL** conservar estas asignaciones exactas de imágenes frontales/traseras:

| Instrumento | Imagen frontal | Imagen trasera |
| --- | --- | --- |
| Bajo StingRay | `/images/guitarra_StingRay_frente.jpg` | `/images/guitarra_StingRay_atras.jpg` |
| Telecaster | `/images/guitarra_Telecaster_frente.jpg` | `/images/guitarra_Telecaster_atras.jpg` |
| Kit de percusión | `/images/percusion_Kit_frente.jpg` | `/images/percusion_Kit_atras.jpg` |
| Trompeta | `/images/Trompeta_frente.jpg` | `/images/Trompeta_atras.jpg` |
| Violín | `/images/Violín_frente.png` | `/images/Violín_atras.jpg` |

Estas fotografías **SHALL** renderizarse en caras separadas de la placa 2.5D existente, con un marco sutil y una transición de caras suave. Los productos que sigan sin fotografías cargadas, incluidos los accesorios sin imágenes, **SHALL** usar un respaldo sin solicitar una ruta inexistente.

#### Scenario: Las caras frontal y trasera del instrumento usan las fotografías asignadas

- **GIVEN** un usuario llega a la etapa de StingRay, Telecaster, kit de percusión, trompeta o violín.
- **WHEN** selecciona la cara frontal o trasera.
- **THEN** se muestra en la placa actual la fotografía exacta correspondiente a la asignación, sin solicitudes de activos inexistentes.

#### Scenario: Un instrumento sin fotografía cargada usa su respaldo

- **GIVEN** un usuario ve un producto que no tiene archivo de imagen en `public/images/`.
- **WHEN** se carga su etapa o vista de producto.
- **THEN** se muestra el respaldo visual y el navegador no solicita una ruta de fotografía inexistente.

### Requirement: Preservar las fotografías frontales y traseras exactas de los canales de sistemas de sonido

Los seis canales de `SOUND_SYSTEMS` del Acoustic Booth **SHALL** conservar estas asignaciones exactas de imágenes frontales/traseras:

| Sistema de sonido | Imagen frontal | Imagen trasera |
| --- | --- | --- |
| Bafles (PA Activo) | `/images/Bafles_frente.png` | `/images/Bafles_atras.jpg` |
| Columna (Line Array) | `/images/Columna_frente.png` | `/images/Columna_atras.jpg` |
| Gabinete (Vintage) | `/images/Gabinete_frente.jpg` | `/images/Gabinete_atras.jpg` |
| Monitor de Escenario (Wedge) | `/images/Monitor_de_Escenario_frente.jpg` | `/images/Monitor_de_Escenario_atras.jpg` |
| Monitores K8 (Estudio) | `/images/Monitoresk8_frente.jpg` | `/images/Monitoresk8_atras.jpg` |
| Subwoofer | `/images/Subwoofer_frente.jpg` | `/images/Subwoofer_atras.jpg` |

Cada canal **SHALL** renderizar sus imágenes asignadas en la placa 2.5D de doble cara existente y conservar su comportamiento reactivo al audio.

#### Scenario: Un canal de sistemas de sonido muestra sus caras asignadas

- **GIVEN** un usuario selecciona uno de los seis canales del Acoustic Booth.
- **WHEN** se muestra la cara frontal o trasera del canal seleccionado.
- **THEN** se renderiza la fotografía exacta asignada a ese canal y cara, sin solicitar un activo inexistente.
- **AND** permanece disponible el comportamiento reactivo al audio específico del canal.

### Requirement: Mantener el instrumento separado de la tarjeta de información y del riel de navegación

La etapa scrollytelling **SHALL** ubicar y encuadrar cada instrumento 2.5D en el área centro-derecha disponible, aprovechando el margen derecho para darle presencia visual clara. En los tamaños de viewport admitidos, el instrumento visible **SHALL NOT** tocar ni superponerse con la tarjeta de información translúcida de la izquierda, invadir el riel de navegación vertical existente ni quedar recortado por la escena. La posición, escala y encuadre **SHALL** ajustarse conjuntamente para las distintas familias de instrumentos.

#### Scenario: La etapa de escritorio deja espacio entre el instrumento y la tarjeta

- **GIVEN** un usuario ve una etapa de instrumento en un viewport de escritorio.
- **WHEN** la etapa se muestra por completo.
- **THEN** el instrumento tiene mayor presencia visual y mejor encuadre en el área centro-derecha que en una ubicación pegada a la tarjeta, con espacio visible entre sus límites, la tarjeta de información y el riel de navegación existente.

#### Scenario: Un viewport estrecho mantiene la separación y visibilidad

- **GIVEN** un usuario ve una etapa de instrumento en un viewport estrecho admitido.
- **WHEN** se organizan la tarjeta, el instrumento y el riel de navegación.
- **THEN** la posición y escala adaptables mantienen visible el instrumento sin superponerlo con la tarjeta, invadir el riel ni recortarlo fuera de la escena.

### Requirement: Preservar el color y el contraste de origen de las fotografías en la placa 2.5D

Las texturas de fotografías de producto **SHALL** usar `THREE.SRGBColorSpace`. El material de la placa y la ruta de renderizado **SHALL** conservar los colores, la nitidez y el contraste originales de la fotografía, en vez de teñirla o lavarla con la iluminación de la escena, niebla, tone mapping o capas superpuestas. La superficie fotográfica **SHALL** usar un material sin iluminación, como `meshBasicMaterial`, o una respuesta controlada equivalente; **SHALL** usar `toneMapped={false}` cuando sea necesario para preservar los colores de origen. Todo marco o borde 2.5D **SHALL** ser sutil y quedar fuera del área legible de la fotografía.

#### Scenario: La fotografía de producto conserva su apariencia de origen

- **GIVEN** una fotografía frontal o trasera se carga como textura 2.5D.
- **WHEN** se renderiza en la etapa del instrumento bajo la iluminación y el postprocesamiento de la escena.
- **THEN** la textura se trata como sRGB y sus colores, nitidez y contraste visibles se mantienen fieles a la fuente, sin volverse opacos, teñidos ni lavados.
- **AND** un marco 2.5D sutil no oculta ni recolorea la fotografía.

### Requirement: Separar el volteo de caras de la navegación entre instrumentos y secciones

Al hacer clic en el instrumento 2.5D, la aplicación **SHALL** voltear únicamente el instrumento actualmente activo entre sus caras frontal y trasera. El manejador de clic del instrumento **SHALL** detener la propagación del evento mediante `e.stopPropagation()` para impedir que el clic active la navegación de un elemento superior, salte a otra sección o cambie el instrumento activo. Los controles explícitos frente/trasero **SHALL** tener el mismo comportamiento limitado al volteo. El instrumento o sección activos **SHALL** cambiar únicamente mediante el avance por desplazamiento o controles explícitos de navegación/riel.

#### Scenario: Al hacer clic en la placa solo cambia su cara actual

- **GIVEN** hay un instrumento activo en la etapa scrollytelling.
- **WHEN** el usuario hace clic directamente en su imagen 2.5D.
- **THEN** solo cambia la cara visible de ese instrumento.
- **AND** el instrumento y la sección activos permanecen sin cambios, sin salto de navegación ni avance de desplazamiento causado por el clic.

#### Scenario: El control frontal/trasero solo voltea la cara actual

- **GIVEN** hay un instrumento activo y está disponible un control frontal/trasero.
- **WHEN** el usuario selecciona la otra cara.
- **THEN** solo se voltea la placa actual; el instrumento y la sección activos permanecen sin cambios.

#### Scenario: El desplazamiento o la navegación explícita cambia el instrumento activo

- **GIVEN** hay una etapa de instrumento activa.
- **WHEN** el usuario se desplaza a otra etapa o selecciona explícitamente otro destino mediante el riel de navegación o un control de navegación de etapas.
- **THEN** el instrumento o la sección activa cambia al destino seleccionado.

### Requirement: Ejecutar animaciones por fotograma y limitar los canvas activos

Todas las animaciones continuas o interactivas, interpolaciones (`lerp`), transformaciones ligadas al desplazamiento y volteos 2.5D automáticos/manuales **SHALL** ejecutarse dentro de `useFrame((state, delta) => ...)` y actualizar refs en vez de llamar setters de estado de React dentro de `useFrame`. Los componentes que contengan un `<Canvas>` **SHALL** ser componentes de cliente y cargarse en Next.js mediante `next/dynamic(..., { ssr: false })`. Los canvas fuera de pantalla **SHALL** pausarse; solo el canvas visible puede permanecer activo y la aplicación **SHALL NOT** mantener múltiples canvas pesados activos a la vez.

#### Scenario: La animación por fotogramas no programa actualizaciones de estado de React

- **GIVEN** está en curso el movimiento ligado al desplazamiento o el volteo manual/automático de una placa.
- **WHEN** se renderiza un fotograma.
- **THEN** los valores de animación se actualizan mediante refs en `useFrame((state, delta) => ...)` y el callback del fotograma no llama a setters de estado de React.

#### Scenario: Un canvas fuera de pantalla no consume el presupuesto de renderizado activo

- **GIVEN** el usuario se desplaza entre etapas que contienen canvas WebGL.
- **WHEN** un canvas queda fuera del viewport.
- **THEN** se pausa su renderizado y no permanece activo más de un canvas pesado visible.
