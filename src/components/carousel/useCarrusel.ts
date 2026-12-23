import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

const prefiereMenosMovimiento = () =>
  typeof window !== "undefined" && (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);

/** Distancia (px) a partir de la cual un gesto cuenta como arrastre y no como clic. */
const UMBRAL_ARRASTRE = 5;

/**
 * Lógica del carrusel horizontal: estado de los bordes, desplazamiento por páginas,
 * arrastre con ratón y atajos de teclado. El desplazamiento táctil es nativo.
 *
 * @param dependencia Valor que, al cambiar, vuelve a medir el carril (por ejemplo la lista).
 */
export function useCarrusel(dependencia: unknown) {
  const carril = useRef<HTMLUListElement>(null);
  const [bordes, setBordes] = useState({ atras: false, adelante: false });
  const [arrastrando, setArrastrando] = useState(false);

  const medir = useCallback(() => {
    const el = carril.current;
    if (!el) return;
    const atras = el.scrollLeft > 1;
    const adelante = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
    setBordes((previo) =>
      previo.atras === atras && previo.adelante === adelante ? previo : { atras, adelante },
    );
  }, []);

  useEffect(() => {
    const el = carril.current;
    if (!el) return;

    let cuadro = 0;
    const programar = () => {
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(medir);
    };

    medir();
    el.addEventListener("scroll", programar, { passive: true });
    const observador = typeof ResizeObserver !== "undefined" ? new ResizeObserver(programar) : null;
    observador?.observe(el);

    return () => {
      cancelAnimationFrame(cuadro);
      el.removeEventListener("scroll", programar);
      observador?.disconnect();
    };
  }, [medir, dependencia]);

  const desplazar = useCallback((direccion: 1 | -1) => {
    const el = carril.current;
    if (!el) return;
    el.scrollBy({
      left: direccion * el.clientWidth * 0.9,
      behavior: prefiereMenosMovimiento() ? "auto" : "smooth",
    });
  }, []);

  const alTeclado = useCallback(
    (e: KeyboardEvent<HTMLUListElement>) => {
      const el = carril.current;
      if (!el) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        desplazar(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        desplazar(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        el.scrollTo({ left: 0, behavior: prefiereMenosMovimiento() ? "auto" : "smooth" });
      } else if (e.key === "End") {
        e.preventDefault();
        el.scrollTo({ left: el.scrollWidth, behavior: prefiereMenosMovimiento() ? "auto" : "smooth" });
      }
    },
    [desplazar],
  );

  /** Arrastre con ratón; en pantallas táctiles el navegador ya desplaza solo. */
  const alPunteroAbajo = useCallback((e: PointerEvent<HTMLUListElement>) => {
    const el = carril.current;
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;

    const inicioX = e.clientX;
    const inicioScroll = el.scrollLeft;
    let movido = false;

    const mover = (ev: globalThis.PointerEvent) => {
      const dx = ev.clientX - inicioX;
      if (!movido && Math.abs(dx) > UMBRAL_ARRASTRE) {
        movido = true;
        setArrastrando(true);
      }
      if (movido) el.scrollLeft = inicioScroll - dx;
    };

    const soltar = () => {
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("pointerup", soltar);
      window.removeEventListener("pointercancel", soltar);
      if (!movido) return;

      setArrastrando(false);
      // Tras arrastrar, el clic que sigue al soltar no debe abrir la tarjeta.
      const bloquear = (ev: Event) => {
        ev.stopPropagation();
        ev.preventDefault();
      };
      el.addEventListener("click", bloquear, { capture: true, once: true });
      window.setTimeout(() => el.removeEventListener("click", bloquear, true), 0);
    };

    window.addEventListener("pointermove", mover);
    window.addEventListener("pointerup", soltar);
    window.addEventListener("pointercancel", soltar);
  }, []);

  return {
    carril,
    puedeAtras: bordes.atras,
    puedeAdelante: bordes.adelante,
    arrastrando,
    desplazar,
    alTeclado,
    alPunteroAbajo,
  };
}
