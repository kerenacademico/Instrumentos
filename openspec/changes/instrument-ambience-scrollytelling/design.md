# Diseño Técnico: `instrument-ambience-scrollytelling`

## 1. Limpieza Visual en Portada y Scrollytelling
1. **Portada `100vh` (`src/app/page.tsx`)**:
   - Se elimina `<HeroEntryControls />` debajo de `"Sonora Studio"`, sustituyéndolo por un indicador minimalista de *scroll* (`<a href="#instrumentos">` con flecha sutil) para conservar la estética pura de la portada `100vh` junto con `/images/fondo-tienda.jpg`, `/images/sonora-emblem-ref.png`, `HeroMusicClient` y `VerticalRailNav`.
2. **Scrollytelling (`src/components/ScrollytellingShowcaseClient.tsx`)**:
   - Se elimina la barra horizontal superior de filtros (`CATEGORY_FILTERS`) que tapaba o recargaba la parte superior de `#instrumentos`.
   - Se elimina el `<aside aria-label="Indicador de escenarios">` numérico de la derecha (`01 RIFF`, `02` ... `11`).
   - El filtrado por familia de instrumentos y los saltos directos entre secciones siguen totalmente operativos mediante **`VerticalRailNav`** (riel vertical izquierdo tipo píldora con submenú contextual en *Instrumentos*) y **`CollectionQuickIndex`** (`#coleccion`).

---

## 2. Mapa Exacto de Nuevos Activos en `public/images/`

### 2.1 Nuevos Instrumentos (`src/data/instruments.ts`, `hasPhotoAsset: true`)
| Producto (`slug`) | Categoría | Imagen Frontal (`imageUrl`) | Imagen Trasera (`backImageUrl`) |
| :--- | :--- | :--- | :--- |
| `music-man-stingray-5-active` | `bajos` | `/images/guitarra_StingRay_frente.jpg` | `/images/guitarra_StingRay_atras.jpg` |
| `fender-telecaster-blonde-ash` | `guitarras` | `/images/guitarra_Telecaster_frente.jpg` | `/images/guitarra_Telecaster_atras.jpg` |
| `roland-vdrums-mesh-studio` | `percusion` | `/images/percusion_Kit_frente.jpg` | `/images/percusion_Kit_atras.jpg` |
| `bach-stradivarius-trompeta-bb` | `vientos` | `/images/Trompeta_frente.jpg` | `/images/Trompeta_atras.jpg` |

*(Los 6 instrumentos previos mantienen intactas sus rutas `*_frente.*` / `*_atras.jpg`, y `cremona-violin-44-arce` mantiene `hasPhotoAsset: false` con fallback procedural elegante sin 404 hasta contar con foto real).*

### 2.2 Los 6 Bafles / Sistemas de Sonido (`src/data/soundSystems.ts`, `hasPhotoAsset: true`)
| Canal | Producto (`id`) | Imagen Frontal (`imageUrl`) | Imagen Trasera (`backImageUrl`) |
| :--- | :--- | :--- | :--- |
| `CANAL 01` | `sys-studio-01` (Monitores K8) | `/images/Monitoresk8_frente.jpg` | `/images/Monitoresk8_atras.jpg` |
| `CANAL 02` | `sys-pa-02` (Bafles Activos PA) | `/images/Bafles_frente.png` | `/images/Bafles_atras.jpg` |
| `CANAL 03` | `sys-sub-03` (Subwoofer) | `/images/Subwoofer_frente.jpg` | `/images/Subwoofer_atras.jpg` |
| `CANAL 04` | `sys-vintage-04` (Gabinete) | `/images/Gabinete_frente.jpg` | `/images/Gabinete_atras.jpg` |
| `CANAL 05` | `sys-linearray-05` (Columna) | `/images/Columna_frente.png` | `/images/Columna_atras.jpg` |
| `CANAL 06` | `sys-wedge-06` (Monitor de Escenario) | `/images/Monitor_de_Escenario_frente.jpg` | `/images/Monitor_de_Escenario_atras.jpg` |

---

## 3. Unificación 2.5D en `AcousticBoothCanvas.tsx` y `AcousticBoothClient.tsx`
- Con los 6 pares de fotos reales disponibles, `AcousticBoothCanvas.tsx` reemplaza los modelos geométricos temporales por **`DualFacePlate3D`** para cada canal (`frontUrl={sys.imageUrl}`, `backUrl={sys.backImageUrl}`, `hasPhotoAsset={sys.hasPhotoAsset}`, `accentHex={sys.accentColor}`), aplicando exactamente el mismo bisel translúcido, luz perimetral, suavizado de bordes (`.jpg` con `alphaMap`, `.png` transparente limpio), giro automático suave y volteo inmediato al hacer clic en `useFrame` + `useRef`.
- Mientras el usuario escucha el perfil acústico (`audioPulseRef.current === true`), se conservan en `useFrame` las ondas concéntricas detrás de la placa 2.5D, el pulso de intensidad de las luces (`keyLightRef`, `rimLightRef`), la vibración sutil de escala (`1 + pulse * 0.025`) y el movimiento de las 56 partículas reactivas.
- La tarjeta izquierda de `AcousticBoothClient.tsx` incorpora el selector discreto `Auto / Frente / Reverso` sincronizado con el `plateControlRefs` del canal activo (sin `setState` en `useFrame`), manteniendo sus 3 badges técnicos (*Potencia RMS*, *Frecuencia*, *Uso ideal*), **"Escuchar perfil acústico"** y **"Agregar al carrito"**.
