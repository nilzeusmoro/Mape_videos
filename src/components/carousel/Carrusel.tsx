import { useId } from "react";
import type { ReactNode } from "react";
import { useCarrusel } from "./useCarrusel";
import "./Carrusel.css";

interface CarruselProps<T> {
  titulo: string;
  items: T[];
  obtenerClave: (item: T) => string;
  renderizar: (item: T) => ReactNode;
  /** "ranking": tarjetas más anchas con espacio para el número grande. */
  variante?: "ranking";
}

function Flecha({ lado }: { lado: "atras" | "adelante" }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      <path
        d={lado === "atras" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Fila horizontal con flechas, ajuste por tarjeta, arrastre y teclado. */
export function Carrusel<T>({ titulo, items, obtenerClave, renderizar, variante }: CarruselProps<T>) {
  const idTitulo = useId();
  const { carril, puedeAtras, puedeAdelante, arrastrando, desplazar, alTeclado, alPunteroAbajo } =
    useCarrusel(items);

  if (items.length === 0) return null;

  const hayDesbordamiento = puedeAtras || puedeAdelante;

  return (
    <section
      className={`carrusel${variante ? ` carrusel--${variante}` : ""}`}
      aria-labelledby={idTitulo}
      aria-roledescription="carrusel"
    >
      <h2 id={idTitulo} className="carrusel__titulo">
        {titulo}
      </h2>

      <div
        className="carrusel__vista"
        data-atras={puedeAtras}
        data-adelante={puedeAdelante}
        data-arrastrando={arrastrando}
      >
        <button
          type="button"
          className="carrusel__flecha carrusel__flecha--atras"
          aria-label={`Anteriores en ${titulo}`}
          aria-disabled={!puedeAtras}
          hidden={!hayDesbordamiento}
          onClick={() => puedeAtras && desplazar(-1)}
        >
          <Flecha lado="atras" />
        </button>

        {/* role="list" explícito: Safari/VoiceOver quita la semántica de lista cuando list-style es none.
            Los atajos de teclado y el arrastre son una mejora: las tarjetas ya son enfocables con Tab. */}
        {/* eslint-disable-next-line jsx-a11y/no-redundant-roles, jsx-a11y/no-noninteractive-element-interactions */}
        <ul
          ref={carril}
          role="list"
          className="carrusel__carril"
          onKeyDown={alTeclado}
          onPointerDown={alPunteroAbajo}
        >
          {items.map((item) => (
            <li key={obtenerClave(item)} className="carrusel__item">
              {renderizar(item)}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="carrusel__flecha carrusel__flecha--adelante"
          aria-label={`Siguientes en ${titulo}`}
          aria-disabled={!puedeAdelante}
          hidden={!hayDesbordamiento}
          onClick={() => puedeAdelante && desplazar(1)}
        >
          <Flecha lado="adelante" />
        </button>
      </div>
    </section>
  );
}
