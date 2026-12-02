# Propuesta: Conexión de Fotos Reales 2.5D (Instrumentos y Bafles) y Limpieza Visual de Controles (`instrument-ambience-scrollytelling`)

## Contexto y Motivación
**Sonora Studio** conserva intacta su portada `100vh` (`/images/fondo-tienda.jpg`, `/images/sonora-emblem-ref.png` y el emblema de partículas `HeroMusicScene`), la navegación lateral vertical tipo píldora (`VerticalRailNav`), el menú dial (`Header`), Web Audio API, el carrito lateral (`CartDrawer`) y Stripe (`/api/checkout`, `/success`, `/cancel`), manteniendo la estética oscura limpia sin fotos de escenario de fondo y el marco/placa 2.5D translúcido con suavizado de bordes.

Tras incorporar las nuevas fotografías frontales y traseras reales en `public/images/` y detectar elementos redundantes en pantalla, esta actualización especifica:
1. **Limpieza visual de UI en portada y scrollytelling**:
   - Retirar de la portada (`100vh`) los dos botones debajo de `"Sonora Studio"` (`Explorar Instrumentos` y `Equipos de Sonido`), dejando la portada limpia con el emblema 3D, el título y un indicador sutil de desplazamiento.
   - Retirar la barra horizontal de filtros de categorías (`Todos | Guitarras | Bajos | ...`) que flotaba sobre la parte superior de `#instrumentos` (manteniendo el filtrado por familia desde el riel vertical lateral tipo píldora y el buscador final).
   - Retirar la lista vertical numerada de la derecha (`01 RIFF`, `02`, ..., `11`) en `#instrumentos`.
2. **Conexión exacta de los 4 nuevos pares de instrumentos y los 6 pares de bafles/monitores**:
   - **Instrumentos**: StingRay (`/images/guitarra_StingRay_frente.jpg` y `/images/guitarra_StingRay_atras.jpg`), Telecaster (`/images/guitarra_Telecaster_frente.jpg` y `/images/guitarra_Telecaster_atras.jpg`), Percusión Kit (`/images/percusion_Kit_frente.jpg` y `/images/percusion_Kit_atras.jpg`) y Trompeta (`/images/Trompeta_frente.jpg` y `/images/Trompeta_atras.jpg`).
   - **Bafles / Equipos de Sonido (6 canales)**: Bafles (`/images/Bafles_frente.png` y `/images/Bafles_atras.jpg`), Columna (`/images/Columna_frente.png` y `/images/Columna_atras.jpg`), Gabinete (`/images/Gabinete_frente.jpg` y `/images/Gabinete_atras.jpg`), Monitor de Escenario (`/images/Monitor_de_Escenario_frente.jpg` y `/images/Monitor_de_Escenario_atras.jpg`), Monitores K8 (`/images/Monitoresk8_frente.jpg` y `/images/Monitoresk8_atras.jpg`) y Subwoofer (`/images/Subwoofer_frente.jpg` y `/images/Subwoofer_atras.jpg`).
3. **Respaldo limpio sin 404**:
   - Mantener fallback visual elegante sin peticiones 404 para productos adicionales sin fotografía en disco (Violín y accesorios de Micrófonos, Cables y Repuestos), dejando lista su vinculación futura.

## Alcance
- **Incluye**:
  - Limpieza de `src/app/page.tsx` (eliminación de `HeroEntryControls` bajo `"Sonora Studio"`, dejando únicamente un indicador sutil de *scroll*) y de `src/components/ScrollytellingShowcaseClient.tsx` (eliminación de la barra horizontal de categorías y de la lista numerada derecha `01 RIFF ... 11`).
  - Actualización de rutas exactas en `src/data/instruments.ts` (activando `hasPhotoAsset: true` en StingRay, Telecaster, Percusión Kit y Trompeta) y en `src/data/soundSystems.ts` (activando `hasPhotoAsset: true` y añadiendo `backImageUrl` en los 6 canales).
  - Unificación de los 6 canales del **Acoustic Booth** (`AcousticBoothCanvas.tsx` y `AcousticBoothClient.tsx`) bajo **`DualFacePlate3D`** con caras separadas frente/atrás, bisel translúcido, luz perimetral, suavizado de bordes, volteo automático suave, giro inmediato al clic y pulso luminoso/energía reactivo al audio en `useFrame` + `useRef`.
  - Actualización de `CollectionQuickIndex.tsx` para mostrar las miniaturas reales de los nuevos instrumentos y bafles.
- **No incluye (sin regresiones)**:
  - Alteración del riel vertical tipo píldora (`VerticalRailNav`), `HeroMusicScene`, `/images/fondo-tienda.jpg`, `/images/sonora-emblem-ref.png`, Web Audio API, `AccessoriesSectionClient`, carrito o Stripe.

## Criterios de Éxito
1. La portada `100vh` queda libre de los botones `Explorar Instrumentos` y `Equipos de Sonido`, y `#instrumentos` queda libre tanto de la barra horizontal de categorías como de la lista numerada derecha (`01 RIFF ... 11`).
2. Los 4 nuevos instrumentos y los 6 sistemas de bafles muestran sus fotos reales `*_frente.*` y `*_atras.jpg` en placas 2.5D con bisel translúcido, bordes suavizados, volteo automático suave y giro inmediato al clic en `useFrame` + `useRef`.
3. El violín y los accesorios mantienen fallback limpio sin errores 404.
4. Cero `setState` dentro de `useFrame`; componentes 3D/2.5D con `"use client"`, `next/dynamic(..., { ssr: false })` y control de `frameloop` por visibilidad; `npm run lint` y `npm run build` con salida `0`.
