---
name: frontend-design
description: Diseña y construye la tienda web de instrumentos musicales en Next.js (App Router) con Tailwind CSS, catálogo, filtros, detalle de producto y carrito lateral.
---

# Reglas de Frontend para Tienda de Instrumentos

1. Usa **Next.js (App Router)** y **Tailwind CSS** con diseño limpio, contrastado y *responsive* para móvil y escritorio.
2. Mantén los componentes de página/catálogo limpios y marca con `"use client"` únicamente los componentes interactivos (filtros, carrito, visor 3D y botones de compra).
3. Organiza el catálogo con categorías claras (guitarras, bajos, teclados, baterías, percusión), precios, stock y vista de detalle de cada instrumento.
4. Implementa un carrito de compras persistente en estado de cliente con agregar, quitar, cambiar cantidades y subtotal visible.