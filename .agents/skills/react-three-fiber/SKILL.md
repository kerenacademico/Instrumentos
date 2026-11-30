---
name: react-three-fiber
description: Construye visores 3D interactivos de instrumentos musicales en Next.js usando Three.js, @react-three/fiber y @react-three/drei con animación por fotogramas.
---

# Reglas de Three.js y Animación por Fotogramas

1. Marca todo componente con `<Canvas>` como `"use client"` y cárgalo en páginas de Next.js mediante `next/dynamic(..., { ssr: false })` para evitar fallos de hidratación.
2. Carga modelos 3D en formato `.glb` o `.gltf` con `useGLTF` y provee siempre un respaldo o manejo limpio si aún no existe archivo local.
3. Ejecuta toda animación continua o interactiva dentro de `useFrame((state, delta) => ...)`, multiplicando desplazamientos o rotaciones por `delta` para mantener velocidad constante en cualquier tasa de refresco.
4. **Prohibido** llamar a `setState` dentro de `useFrame`; manipula referencias (`useRef`) directamente y limpia recursos al desmontar.
5. Incluye `OrbitControls`, iluminación balanceada (`ambientLight` + `directionalLight`) y un contenedor de altura definida para el `<Canvas>`.