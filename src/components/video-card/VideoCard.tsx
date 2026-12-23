import { DurationTag, GenreList, ProgressTag, QualityBadge, RatingBadge, StatusTag } from "../video-tags";
import type { Video } from "../../types/video";

interface VideoCardProps {
  video: Video;
  /** Minutos ya vistos; si es > 0 se muestra la barra de progreso. */
  watchedMinutes?: number;
  onPlay?: (video: Video) => void;
  onGenreSelect?: (genre: string) => void;
}

export function VideoCard({ video, watchedMinutes = 0, onPlay, onGenreSelect }: VideoCardProps) {
  const { title, poster, durationMinutes, genres, rating, ratingReason, quality, status } = video;

  return (
    <article>
      <button
        type="button"
        className="vt-card"
        onClick={() => onPlay?.(video)}
        aria-label={`Ver detalle de ${title}`}
      >
        <div className="vt-card__media">
          <img src={poster} alt="" loading="lazy" />
          <span className="vt-card__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" focusable="false">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          {status && (
            <div className="vt-card__corner-tl">
              <StatusTag variant={status.variant} rank={status.rank} />
            </div>
          )}
          <div className="vt-card__corner-br">
            <DurationTag minutes={durationMinutes} />
          </div>
        </div>

        <div className="vt-card__body">
          <h3 className="vt-card__title">{title}</h3>
          <div className="vt-card__meta">
            <RatingBadge rating={rating} reason={ratingReason} />
            {quality && <QualityBadge quality={quality} />}
          </div>
          {watchedMinutes > 0 && (
            <ProgressTag totalMinutes={durationMinutes} watchedMinutes={watchedMinutes} />
          )}
        </div>
      </button>

      {/* Fuera del botón: HTML no permite botones anidados */}
      <div style={{ marginTop: ".6rem" }}>
        <GenreList genres={genres} onSelect={onGenreSelect} max={2} />
      </div>
    </article>
  );
}
