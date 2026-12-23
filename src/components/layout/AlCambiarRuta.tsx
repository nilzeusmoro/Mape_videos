import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * En cada navegación: vuelve arriba y mueve el foco al contenido, para que
 * teclado y lectores de pantalla noten el cambio de página (no actúa en la primera carga).
 */
export function AlCambiarRuta() {
  const { pathname } = useLocation();
  const primera = useRef(true);

  useEffect(() => {
    if (primera.current) {
      primera.current = false;
      return;
    }
    window.scrollTo(0, 0);
    document.getElementById("contenido")?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}
