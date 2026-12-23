/* eslint-disable jsx-a11y/media-has-caption -- los videos locales no traen archivo de subtítulos */
import { useRef } from "react";

interface VideoLocalProps {
  /** Ruta del archivo, por ejemplo "/videos/clase.mp4" (carpeta public/). */
  src: string;
  poster?: string;
  /** Nombre accesible del reproductor. */
  title: string;
  /** Segundo desde el que reanudar. */
  startSeconds?: number;
  /** Se llama cada 5 s, al pausar y al terminar, con el segundo actual y la duración real. */
  onProgress?: (currentSeconds: number, durationSeconds: number) => void;
  /** Se llama si el navegador no puede cargar el archivo (no existe, formato no válido). */
  onError?: () => void;
}

const CADA_SEGUNDOS = 5;
/** Si queda menos que esto por ver, se empieza desde el principio en vez de reanudar. */
const MARGEN_FINAL = 5;

export function VideoLocal({ src, poster, title, startSeconds = 0, onProgress, onError }: VideoLocalProps) {
  const ultimoGuardado = useRef(0);

  const guardar = (video: HTMLVideoElement) => {
    ultimoGuardado.current = video.currentTime;
    if (Number.isFinite(video.duration) && video.duration > 0) {
      onProgress?.(video.currentTime, video.duration);
    }
  };

  return (
    <video
      className="pantalla__video"
      src={src}
      poster={poster}
      aria-label={title}
      controls
      playsInline
      preload="metadata"
      onLoadedMetadata={(e) => {
        const video = e.currentTarget;
        if (startSeconds > 0 && startSeconds < video.duration - MARGEN_FINAL) {
          video.currentTime = startSeconds;
        }
      }}
      onTimeUpdate={(e) => {
        const video = e.currentTarget;
        if (Math.abs(video.currentTime - ultimoGuardado.current) >= CADA_SEGUNDOS) guardar(video);
      }}
      onPause={(e) => guardar(e.currentTarget)}
      onEnded={(e) => guardar(e.currentTarget)}
      onError={() => onError?.()}
    />
  );
}
