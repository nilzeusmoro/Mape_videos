import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./VideoTags.css";

/** Une clases ignorando valores vacíos. */
const cx = (...parts: Array<string | false | null | undefined>): string => parts.filter(Boolean).join(" ");

/* ----------------------------------------------------------
   Tipos
   ---------------------------------------------------------- */
export type StatusVariant = "new" | "soon" | "top" | "leaving";
export type AgeRating = "all" | "7" | "12" | "16" | "18";
export type Quality = "HD" | "4K" | "HDR" | "Dolby";

/* ----------------------------------------------------------
   Base
   ---------------------------------------------------------- */
interface TagProps {
  className?: string;
  children: ReactNode;
  title?: string;
}

export function Tag({ className, children, title }: TagProps) {
  return (
    <span className={cx("vt-tag", className)} title={title}>
      {children}
    </span>
  );
}

/* ----------------------------------------------------------
   Estado: Nuevo, Próximamente, Top N, Sale pronto
   ---------------------------------------------------------- */
const STATUS_LABEL: Record<StatusVariant, string> = {
  new: "Nuevo",
  soon: "Próximamente",
  top: "Top",
  leaving: "Sale pronto",
};

interface StatusTagProps {
  variant: StatusVariant;
  /** Solo para variant="top": posición en el ranking. */
  rank?: number;
  /** Sustituye el texto por defecto. */
  label?: string;
}

export function StatusTag({ variant, rank, label }: StatusTagProps) {
  const text = label ?? STATUS_LABEL[variant];
  return (
    <Tag className={`vt-status--${variant}`}>
      {text}
      {variant === "top" && rank !== undefined && (
        <span className="vt-status__rank" aria-label={`puesto ${rank}`}>
          {rank}
        </span>
      )}
    </Tag>
  );
}

/* ----------------------------------------------------------
   Clasificación por edad
   ---------------------------------------------------------- */
interface RatingBadgeProps {
  rating: AgeRating;
  /** Motivo opcional: "Violencia", "Lenguaje soez"… */
  reason?: string;
}

export function RatingBadge({ rating, reason }: RatingBadgeProps) {
  const text = rating === "all" ? "TP" : `${rating}+`;
  const aria = rating === "all" ? "Apta para todos los públicos" : `Mayores de ${rating} años`;
  return (
    <Tag className={cx("vt-rating", `vt-rating--${rating}`)} title={aria}>
      <span aria-label={aria}>{text}</span>
      {reason && <span className="vt-rating__reason">{reason}</span>}
    </Tag>
  );
}

/* ----------------------------------------------------------
   Calidad de imagen y sonido
   ---------------------------------------------------------- */
export function QualityBadge({ quality }: { quality: Quality }) {
  return <Tag className={cx("vt-quality", `vt-quality--${quality.toLowerCase()}`)}>{quality}</Tag>;
}

/* ----------------------------------------------------------
   Géneros (lista; clicables si se pasa onSelect)
   ---------------------------------------------------------- */
interface GenreListProps {
  genres: string[];
  onSelect?: (genre: string) => void;
  max?: number;
}

export function GenreList({ genres, onSelect, max = 3 }: GenreListProps) {
  const visible = genres.slice(0, max);
  const hidden = genres.length - visible.length;

  return (
    <ul className="vt-genres" aria-label="Géneros">
      {visible.map((genre) => (
        <li key={genre}>
          {onSelect ? (
            <GenreButton onClick={() => onSelect(genre)}>{genre}</GenreButton>
          ) : (
            <Tag className="vt-genre">{genre}</Tag>
          )}
        </li>
      ))}
      {hidden > 0 && (
        <li>
          <Tag className="vt-genre" title={genres.slice(max).join(", ")}>
            +{hidden}
          </Tag>
        </li>
      )}
    </ul>
  );
}

function GenreButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className="vt-tag vt-genre" {...props} />;
}

/* ----------------------------------------------------------
   Duración
   ---------------------------------------------------------- */
export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

export function DurationTag({ minutes }: { minutes: number }) {
  return <Tag className="vt-duration">{formatDuration(minutes)}</Tag>;
}

/* ----------------------------------------------------------
   Progreso de reproducción
   ---------------------------------------------------------- */
interface ProgressTagProps {
  /** Minutos totales del video. */
  totalMinutes: number;
  /** Minutos ya vistos. */
  watchedMinutes: number;
}

export function ProgressTag({ totalMinutes, watchedMinutes }: ProgressTagProps) {
  const percent = Math.min(100, Math.max(0, (watchedMinutes / totalMinutes) * 100));
  const remaining = Math.max(0, totalMinutes - watchedMinutes);

  return (
    <div className="vt-progress">
      <div
        className="vt-progress__track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        aria-label="Progreso de reproducción"
      >
        <div className="vt-progress__fill" style={{ width: `${percent}%` }} />
      </div>
      <span>Quedan {formatDuration(remaining)}</span>
    </div>
  );
}
