import { useState } from "react";
import type { CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { DurationTag, GenreList, QualityBadge, RatingBadge, StatusTag } from "../video-tags";
import { FondoDestacado } from "./FondoDestacado";
import { useMiLista } from "../../hooks/useMiLista";
import { useProgreso } from "../../hooks/useProgreso";
import type { Video } from "../../types/video";
import "./Destacado.css";

interface DestacadoProps {
  videos: Video[];
  /** Tiempo que permanece cada video antes de pasar al siguiente. */
  intervaloMs?: number;
}

const prefiereMenosMovimiento = () =>
  typeof window !== "undefined" && (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);

/**
 * Portada rotativa. Cumple el patrón de carrusel accesible:
 * se pausa con el ratón o el foco, tiene botón de pausa propio y
 * no rota sola si el usuario pidió menos movimiento.
 *
 * El avance lo marca la animación CSS de la barra activa (evento animationend),
 * así la barra y el cambio de video no se desincronizan nunca.
 */
export function Destacado({ videos, intervaloMs = 7000 }: DestacadoProps) {
  const navigate = useNavigate();
  const { estaEnLista, alternar } = useMiLista();
  const { minutosVistos } = useProgreso();

  const [indice, setIndice] = useState(0);
  const [pausaManual, setPausaManual] = useState(prefiereMenosMovimiento);
  const [interactuando, setInteractuando] = useState(false);
  const [sonido, setSonido] = useState(false);
  /** Id del video de fondo que ya está listo (decide si se ofrece el botón de sonido). */
  const [listoId, setListoId] = useState<string | null>(null);

  if (videos.length === 0) return null;

  const pos = Math.min(indice, videos.length - 1);
  const actual = videos[pos];
  const detenido = pausaManual || interactuando;
  const siguiente = () => setIndice((i) => (i + 1) % videos.length);
  const vistos = minutosVistos(actual.id);
  const enLista = estaEnLista(actual.id);

  return (
    <section
      className="destacado"
      aria-roledescription="carrusel"
      aria-label="Destacados"
      onMouseEnter={() => setInteractuando(true)}
      onMouseLeave={() => setInteractuando(false)}
      onFocus={() => setInteractuando(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setInteractuando(false);
      }}
    >
      <div
        key={actual.id}
        className="destacado__diapositiva"
        role="group"
        aria-roledescription="diapositiva"
        aria-label={`${pos + 1} de ${videos.length}`}
        aria-live={detenido ? "polite" : "off"}
      >
        <FondoDestacado video={actual} detenido={pausaManual} sonido={sonido} onListo={setListoId} />
        <div className="destacado__velo" />

        <div className="destacado__contenido">
          <div className="destacado__meta">
            {actual.status && <StatusTag variant={actual.status.variant} rank={actual.status.rank} />}
            <RatingBadge rating={actual.rating} reason={actual.ratingReason} />
            {actual.quality && <QualityBadge quality={actual.quality} />}
            <DurationTag minutes={actual.durationMinutes} />
          </div>

          <h2 className="destacado__titulo">{actual.title}</h2>
          <p className="destacado__descripcion">{actual.description}</p>
          <GenreList
            genres={actual.genres}
            max={3}
            onSelect={(g) => navigate(`/explorar/${encodeURIComponent(g)}`)}
          />

          <div className="destacado__acciones">
            <button type="button" className="boton" onClick={() => navigate(`/ver/${actual.id}`)}>
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                aria-hidden="true"
                focusable="false"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              {vistos > 0 ? "Seguir viendo" : "Reproducir"}
            </button>
            <button
              type="button"
              className="boton boton--suave"
              onClick={() => navigate(`/video/${actual.id}`)}
            >
              Más información
            </button>
            <button
              type="button"
              className="boton boton--suave"
              aria-pressed={enLista}
              onClick={() => alternar(actual.id)}
            >
              {enLista ? "En mi lista" : "Añadir a mi lista"}
            </button>
          </div>
        </div>
      </div>

      {listoId === actual.id && (
        <button
          type="button"
          className="destacado__sonido"
          aria-pressed={sonido}
          onClick={() => setSonido((s) => !s)}
        >
          {sonido ? "Silenciar" : "Activar sonido"}
        </button>
      )}

      {videos.length > 1 && (
        <div className="destacado__control">
          <ol
            className="destacado__indicadores"
            style={{ "--intervalo": `${intervaloMs}ms` } as CSSProperties}
          >
            {videos.map((v, i) => (
              <li key={v.id}>
                <button
                  type="button"
                  className="destacado__indicador"
                  aria-label={`Ir al destacado ${i + 1}: ${v.title}`}
                  aria-current={i === pos ? "true" : undefined}
                  onClick={() => setIndice(i)}
                >
                  {i === pos && (
                    <span
                      className={`destacado__relleno${detenido ? " es-pausado" : ""}`}
                      onAnimationEnd={siguiente}
                    />
                  )}
                </button>
              </li>
            ))}
          </ol>

          <button
            type="button"
            className="destacado__pausa"
            aria-pressed={pausaManual}
            aria-label={pausaManual ? "Reanudar rotación automática" : "Pausar rotación automática"}
            onClick={() => setPausaManual((p) => !p)}
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              aria-hidden="true"
              focusable="false"
              fill="currentColor"
            >
              {pausaManual ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
