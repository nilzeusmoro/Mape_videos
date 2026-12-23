import { Destacado } from "../../components/hero";
import { Cargando, ErrorCarga } from "../../components/estado";
import { FilaVideos } from "../../components/video-row/FilaVideos";
import { useTitulo } from "../../hooks/useTitulo";
import { useVideos } from "../../hooks/useVideos";
import { useProgreso } from "../../hooks/useProgreso";
import type { Video } from "../../types/video";

const MAX_DESTACADOS = 5;

/** Primero el ranking, luego novedades; sin repetidos. Si no hay nada marcado, los primeros del catálogo. */
function elegirDestacados(videos: Video[]): Video[] {
  const top = videos
    .filter((v) => v.status?.variant === "top")
    .sort((a, b) => (a.status?.rank ?? 99) - (b.status?.rank ?? 99));
  const nuevos = videos.filter((v) => v.status?.variant === "new");
  const unicos = [...new Map([...top, ...nuevos].map((v) => [v.id, v])).values()];
  return (unicos.length > 0 ? unicos : videos).slice(0, MAX_DESTACADOS);
}

export default function Inicio() {
  useTitulo("Inicio");
  const { videos, cargando, error, reintentar } = useVideos();
  const { minutosVistos } = useProgreso();

  if (cargando) return <Cargando />;
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} />;

  const siguiendo = videos.filter((v) => {
    const m = minutosVistos(v.id);
    return m > 0 && m < v.durationMinutes;
  });
  const novedades = videos.filter((v) => v.status?.variant === "new" || v.status?.variant === "soon");
  const top = videos
    .filter((v) => v.status?.variant === "top")
    .sort((a, b) => (a.status?.rank ?? 99) - (b.status?.rank ?? 99));

  return (
    <div className="pagina pagina--inicio">
      <h1 className="pagina__titulo sr-only">Inicio</h1>
      <Destacado videos={elegirDestacados(videos)} />
      <div className="inicio__filas">
        <FilaVideos titulo="Seguir viendo" videos={siguiendo} />
        <FilaVideos titulo="Lo más visto" videos={top} ranking />
        <FilaVideos titulo="Novedades y próximos estrenos" videos={novedades} />
        <FilaVideos titulo="Todo el catálogo" videos={videos} />
      </div>
    </div>
  );
}
