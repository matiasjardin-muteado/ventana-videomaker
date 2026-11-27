# 000 · Prueba técnica

Video corto para comprobar que el proyecto funciona de punta a punta:
animación, narración sincronizada, vista previa y exportación.

- **Composición:** `Prueba` (1080 × 1920, 30 fps, 20 s)
- **Narración:** `public/000-prueba/narracion.wav` — voz sintética del sistema
  (macOS, voz "Paulina"), usada solo como relleno para probar la sincronización.
- **Tiempos por palabra:** `narracion.json` (se genera con `npm run transcribir -- 000-prueba`)

## Escenas

| # | Escena | Archivo | Empieza | Dura | Narración |
|---|--------|---------|---------|------|-----------|
| 1 | Portada | `escenas/Portada.tsx` | 0,0 s (frame 0) | 210 frames | "Esta es una prueba de Ventana Videomaker: videos explicativos animados, hechos con código." |
| 2 | Flujo | `escenas/Flujo.tsx` | 7,0 s (frame 210) | 260 frames | "Así trabajamos. Partimos del guion, sumamos la narración, animamos las escenas, y exportamos el video final." |
| 3 | Cierre | `escenas/Cierre.tsx` | 15,67 s (frame 470) | 130 frames | "El proyecto ya está listo para el primer video." |

## Sincronización

Cada escena empieza un instante antes de su primera palabra. Dentro de la
escena, los elementos entran cuando la voz los nombra:

| Escena | Elemento | Entra (tiempo de la escena) | Palabra en la narración |
|--------|----------|-----------------------------|-------------------------|
| Portada | Título | 1,3 s | "Ventana" (1,46 s) |
| Portada | Texto | 2,95 s | "videos" (3,06 s) |
| Flujo | Paso 1 · Guion | 1,8 s | "Partimos" (8,82 s) |
| Flujo | Paso 2 · Narración | 3,1 s | "sumamos" (10,14 s) |
| Flujo | Paso 3 · Escenas animadas | 4,75 s | "animamos" (11,78 s) |
| Flujo | Paso 4 · Video final | 6,65 s | "exportamos" (13,68 s) |
| Cierre | Título | 0,35 s | "El proyecto" (16,10 s) |
