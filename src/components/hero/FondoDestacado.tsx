/* eslint-disable jsx-a11y/media-has-caption -- es un fondo decorativo, sin voz ni subtítulos */
import { useEffect, useRef, useState } from "react";
import type { Video } from "../../types/video";

interface FondoDestacadoProps {
  video: Video;
  /** Pausa el video de fondo (botón de pausa o «menos movimiento»). */
  detenido: boolean;
  sonido: boolean;
  /** Avisa con el id del video cuando ya se puede reproducir. */
  onListo: (id: string) => void;
}

/**
 * Fondo de la portada: siempre muestra la imagen y, si el video tiene archivo propio (`videoUrl`),
 * lo reproduce encima, mudo y en bucle. Si el archivo no existe o falla, queda la imagen.
 */
export function FondoDestacado({ video, detenido, sonido, onListo }: FondoDestacadoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [fallo, setFallo] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = !sonido; // React no refleja siempre `muted` a tiempo para el autoplay
    if (detenido) el.pause();
    else Promise.resolve(el.play()).catch(() => {});
  }, [detenido, sonido, fallo]);

  return (
    <>
      <img className="destacado__fondo" src={video.poster} alt="" />
      {video.videoUrl && !fallo && (
        <video
          ref={ref}
          className="destacado__fondo destacado__video"
          src={video.videoUrl}
          poster={video.poster}
          muted={!sonido}
          autoPlay
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onCanPlay={() => onListo(video.id)}
          onError={() => setFallo(true)}
        />
      )}
    </>
  );
}
