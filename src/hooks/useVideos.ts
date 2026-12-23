import { useCallback, useEffect, useState } from "react";
import { listarVideos } from "../services/api";
import type { FiltrosVideo, Video } from "../types/video";

export function useVideos(filtros: FiltrosVideo = {}) {
  const [videos, setVideos] = useState<Video[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [intento, setIntento] = useState(0);
  const { genero, edad, calidad, texto } = filtros;

  useEffect(() => {
    let cancelado = false;
    setCargando(true);
    setError(null);
    listarVideos({ genero, edad, calidad, texto })
      .then((r) => {
        if (!cancelado) setVideos(r);
      })
      .catch(() => {
        if (!cancelado) setError("No pudimos cargar los videos. Revisa tu conexión e inténtalo de nuevo.");
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });
    return () => {
      cancelado = true;
    };
  }, [genero, edad, calidad, texto, intento]);

  const reintentar = useCallback(() => setIntento((n) => n + 1), []);

  return { videos, cargando, error, reintentar };
}
