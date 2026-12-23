import type { AgeRating, Quality, StatusVariant } from "../components/video-tags";

export interface Video {
  id: string;
  title: string;
  poster: string;
  description: string;
  durationMinutes: number;
  genres: string[];
  rating: AgeRating;
  ratingReason?: string;
  quality?: Quality;
  status?: { variant: StatusVariant; rank?: number };
  /** Si existe, el reproductor usa este video de YouTube. */
  youtubeId?: string;
  /** Si existe, el reproductor usa este archivo local (carpeta public/). */
  videoUrl?: string;
}

export interface FiltrosVideo {
  genero?: string | null;
  edad?: string | null;
  calidad?: string | null;
  texto?: string | null;
}
