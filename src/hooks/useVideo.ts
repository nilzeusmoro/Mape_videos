import { useCallback, useEffect, useState } from "react";
import { obtenerVideo } from "../services/api";
import type { Video } from "../types/video";

/** Un video por id. `video` es undefined cuando no existe (distinto de un fallo de red). */
export function useVideo(id: string) {
  const [video, setVideo] = useState<Video | undefined>(undefined);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let cancelado = false;
    setCargando(true);
    setError(null);
    obtenerVideo(id)
      .then((v) => {
        if (!cancelado) setVideo(v);
      })
      .catch(() => {
        if (!cancelado) setError("No pudimos cargar este video. Inténtalo de nuevo.");
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });
    return () => {
      cancelado = true;
    };
  }, [id, intento]);

  const reintentar = useCallback(() => setIntento((n) => n + 1), []);

  return { video, cargando, error, reintentar };
}
