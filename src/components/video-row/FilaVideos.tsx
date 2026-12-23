import { useNavigate } from "react-router-dom";
import { Carrusel } from "../carousel";
import { VideoCard } from "../video-card";
import { useProgreso } from "../../hooks/useProgreso";
import type { Video } from "../../types/video";

interface FilaVideosProps {
  titulo: string;
  videos: Video[];
  /** Muestra el puesto (1, 2, 3…) como número grande junto a cada tarjeta. */
  ranking?: boolean;
}

/** Fila de videos con forma de carrusel. */
export function FilaVideos({ titulo, videos, ranking = false }: FilaVideosProps) {
  const navigate = useNavigate();
  const { minutosVistos } = useProgreso();

  return (
    <Carrusel
      titulo={titulo}
      items={videos}
      obtenerClave={(v) => v.id}
      variante={ranking ? "ranking" : undefined}
      renderizar={(v) => {
        const tarjeta = (
          <VideoCard
            video={v}
            watchedMinutes={minutosVistos(v.id)}
            onPlay={() => navigate(`/video/${v.id}`)}
            onGenreSelect={(g) => navigate(`/explorar/${encodeURIComponent(g)}`)}
          />
        );
        if (!ranking) return tarjeta;
        return (
          <div className="ranking-item">
            {/* El puesto ya se anuncia en la etiqueta «Top N» de la tarjeta */}
            <span className="ranking-item__numero" aria-hidden="true">
              {v.status?.rank}
            </span>
            {tarjeta}
          </div>
        );
      }}
    />
  );
}
