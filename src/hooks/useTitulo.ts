import { useEffect } from "react";

const NOMBRE_APP = "Mape";

/** Título de la pestaña por pantalla: ayuda a la orientación y a la accesibilidad. */
export function useTitulo(titulo?: string) {
  useEffect(() => {
    document.title = titulo ? `${titulo} · ${NOMBRE_APP}` : NOMBRE_APP;
  }, [titulo]);
}
