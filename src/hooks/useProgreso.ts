import { useAlmacen } from "./useAlmacen";

/** Minutos vistos por id de video (alimenta "Seguir viendo") y segundo exacto para reanudar. */
export function useProgreso() {
  const [progreso, setProgreso] = useAlmacen<Record<string, number>>("mape:progreso", {});
  const [segundos, setSegundos] = useAlmacen<Record<string, number>>("mape:segundos", {});

  return {
    progreso,
    minutosVistos: (id: string) => progreso[id] ?? 0,
    segundosVistos: (id: string) => segundos[id] ?? 0,
    guardar: (id: string, minutos: number) => setProgreso((p) => ({ ...p, [id]: minutos })),
    guardarSegundos: (id: string, seg: number) => setSegundos((p) => ({ ...p, [id]: seg })),
    borrarTodo: () => {
      setProgreso({});
      setSegundos({});
    },
  };
}
