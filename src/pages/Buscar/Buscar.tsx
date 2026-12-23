import { useNavigate, useSearchParams } from "react-router-dom";
import { ErrorCarga } from "../../components/estado";
import { VideoCard } from "../../components/video-card";
import { useVideos } from "../../hooks/useVideos";
import { useProgreso } from "../../hooks/useProgreso";
import { useTitulo } from "../../hooks/useTitulo";

export default function Buscar() {
  useTitulo("Buscar");
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { minutosVistos } = useProgreso();
  const q = params.get("q") ?? "";
  const { videos, cargando, error, reintentar } = useVideos({ texto: q });

  return (
    <div className="pagina">
      <h1 className="pagina__titulo">Buscar</h1>
      <input
        className="campo"
        type="search"
        value={q}
        placeholder="Título o género…"
        aria-label="Buscar videos"
        onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
      />

      <p className="sr-only" role="status">
        {cargando ? "Buscando…" : `${videos.length} resultados`}
      </p>
      {cargando && (
        <p className="texto-suave" aria-hidden="true">
          Buscando…
        </p>
      )}
      {error && <ErrorCarga mensaje={error} onReintentar={reintentar} />}
      {!cargando && !error && videos.length === 0 && <p className="vacio">Sin resultados para “{q}”.</p>}

      <section className="cuadricula" aria-label="Resultados">
        {videos.map((v) => (
          <VideoCard
            key={v.id}
            video={v}
            watchedMinutes={minutosVistos(v.id)}
            onPlay={() => navigate(`/video/${v.id}`)}
            onGenreSelect={(g) => setParams({ q: g })}
          />
        ))}
      </section>
    </div>
  );
}
