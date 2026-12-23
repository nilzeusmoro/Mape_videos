import { useEffect, useRef } from "react";

let promesaApi: Promise<void> | null = null;

/** Carga la API de YouTube una sola vez para toda la app. */
function cargarApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  if (!promesaApi) {
    promesaApi = new Promise((resolver) => {
      const previo = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previo?.();
        resolver();
      };
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(script);
    });
  }
  return promesaApi;
}

interface YoutubePlayerProps {
  videoId: string;
  /** Segundo desde el que reanudar. */
  startSeconds?: number;
  /** Se llama cada 5 s con el segundo actual y la duración real. */
  onProgress?: (currentSeconds: number, durationSeconds: number) => void;
  /** Se llama si YouTube no puede reproducir el video (no existe, es privado, no permite incrustarlo). */
  onError?: () => void;
}

export function YoutubePlayer({ videoId, startSeconds = 0, onProgress, onError }: YoutubePlayerProps) {
  const contenedor = useRef<HTMLDivElement>(null);
  const alProgreso = useRef(onProgress);
  const alError = useRef(onError);
  const inicio = useRef(startSeconds);
  alProgreso.current = onProgress;
  alError.current = onError;

  useEffect(() => {
    let cancelado = false;
    let player: YTPlayer | null = null;
    let temporizador: number | undefined;

    cargarApi().then(() => {
      if (cancelado || !contenedor.current || !window.YT) return;

      const destino = document.createElement("div");
      contenedor.current.appendChild(destino);

      player = new window.YT.Player(destino, {
        host: "https://www.youtube-nocookie.com",
        videoId,
        playerVars: { start: Math.floor(inicio.current), rel: 0, modestbranding: 1, playsinline: 1 },
        events: { onError: () => alError.current?.() },
      });

      temporizador = window.setInterval(() => {
        try {
          const duracion = player!.getDuration();
          const actual = player!.getCurrentTime();
          if (duracion > 0) alProgreso.current?.(actual, duracion);
        } catch {
          /* el reproductor aún no está listo */
        }
      }, 5000);
    });

    return () => {
      cancelado = true;
      window.clearInterval(temporizador);
      try {
        player?.destroy();
      } catch {
        /* ya destruido */
      }
    };
  }, [videoId]);

  return <div ref={contenedor} className="pantalla__yt" />;
}
