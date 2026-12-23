# Mape

App de video estilo streaming, con etiquetas propias (React + TypeScript + Vite).

## Arrancar
```bash
npm install
npm run dev        # http://localhost:5173
npm run verificar  # tipos + lint + pruebas + build (lo mismo que corre el CI)
```

| Script | Qué hace |
|---|---|
| `npm run build` | Comprueba tipos y genera `/dist` |
| `npm test` / `npm run test:watch` | Pruebas con Vitest y Testing Library |
| `npm run lint` | ESLint con reglas de hooks y accesibilidad (jsx-a11y) |
| `npm run format` | Prettier |

## Mapa rápido
| Ruta | Pantalla |
|---|---|
| `/` | Inicio (Seguir viendo, Lo más visto, Novedades) |
| `/explorar`, `/explorar/:genero` | Explorar por género con filtros |
| `/buscar?q=` | Buscar |
| `/mi-lista` | Videos guardados |
| `/video/:id` | Detalle |
| `/ver/:id` | Reproductor (simulado) |
| `/cuenta`, `/cuenta/ajustes` | Cuenta y ajustes |

## Carrusel y portada
- `src/components/carousel/`: `Carrusel` genérico (flechas, ajuste por tarjeta, arrastre con ratón,
  teclado: flechas, Inicio y Fin; táctil nativo). Úsalo con cualquier lista: `items`, `obtenerClave`, `renderizar`.
- `src/components/hero/Destacado.tsx`: portada rotativa. Se pausa con el ratón o el foco, tiene botón de
  pausa y no rota sola si el sistema pide menos movimiento. El avance lo marca la animación CSS de la barra.

## Fundamentos
- Rutas con carga por demanda (`React.lazy`) y `ErrorBoundary` que se recupera al navegar.
- Errores de red con estado y botón «Reintentar» (`useVideos`, `useVideo`).
- Accesibilidad: enlace «Saltar al contenido», foco al cambiar de página, título por pantalla,
  regiones con nombre, `prefers-reduced-motion`, zonas táctiles de 24 px o más.
- Pruebas en `src/**/*.test.ts(x)`; el entorno de prueba está en `src/test/`.

## Dónde tocar
- Colores y fuente: `src/styles/tokens.css`
- Etiquetas: `src/components/video-tags/`
- Datos de prueba: `src/data/videos.ts`
- Conectar un backend real: solo `src/services/api.ts`
- Reproductor real: sustituir `.pantalla` en `src/pages/Reproductor/Reproductor.tsx` por un `<video>`

## Videos de YouTube
En `src/data/videos.ts` usa `videoYoutube(url, datos)`: pega cualquier enlace de YouTube
(watch, youtu.be, embed, shorts) y se calculan solos el ID y la miniatura.
El reproductor usa la IFrame API (dominio youtube-nocookie), guarda el progreso cada 5 s
y reanuda donde lo dejaste. Ajusta `durationMinutes` a la duración real del video.

## Videos locales (.mp4)
Un video del catálogo puede reproducirse desde un archivo propio con la propiedad `videoUrl`
(ver `src/data/videos.ts`). El reproductor es `components/local-player/VideoLocal.tsx`:
guarda el progreso cada 5 s y reanuda donde lo dejaste.

Para "Dinámica de Rozamiento":
1. Copia el archivo a `public/videos/dinamica-de-rozamiento.mp4` (el nombre debe coincidir).
2. `npm run dev` y abre el video desde el catálogo.

El `.mp4` está en `.gitignore` porque pesa demasiado para git; la portada (`.jpg`) sí se versiona.

### Si el .mp4 no se reproduce
El reproductor ahora diagnostica el fallo y lo dice en pantalla:
- **«No se encontró el archivo»**: el nombre debe ser exactamente `public/videos/dinamica-de-rozamiento.mp4`
  (cuidado con `.mp4.mp4` o mayúsculas). Con `npm run dev` ya en marcha basta con recargar la página.
- **«El navegador no puede reproducirlo»**: el archivo existe pero usa un códec no compatible (típico: H.265/HEVC).
  Conviértelo a H.264 + AAC:
  ```bash
  ffmpeg -i original.mp4 -c:v libx264 -c:a aac -movflags +faststart dinamica-de-rozamiento.mp4
  ```
La portada de Inicio reproduce ese mismo archivo mudo de fondo y muestra «Activar sonido» cuando está listo.

