import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Cargando, ErrorCarga } from "../../components/estado";
import { GenreList } from "../../components/video-tags";
import { VideoCard } from "../../components/video-card";
import { FilaVideos } from "../../components/video-row/FilaVideos";
import { GENEROS } from "../../data/videos";
import { useVideos } from "../../hooks/useVideos";
import { useProgreso } from "../../hooks/useProgreso";
import { useTitulo } from "../../hooks/useTitulo";
import { Filtros } from "./Filtros";

export default function Explorar() {
  const { genero } = useParams();
  useTitulo(genero ?? "Explorar");
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { minutosVistos } = useProgreso();

  const { videos, cargando, error, reintentar } = useVideos({
    genero: genero ?? null,
    edad: params.get("edad"),
    calidad: params.get("calidad"),
  });

  const irAGenero = (g: string) => {
    const query = params.toString();
    navigate(`/explorar/${encodeURIComponent(g)}${query ? `?${query}` : ""}`);
  };

  return (
    <div className="pagina">
      <h1 className="pagina__titulo">{genero ?? "Explorar"}</h1>

      <GenreList genres={GENEROS} max={GENEROS.length} onSelect={irAGenero} />
      <Filtros params={params} onChange={setParams} />

      {cargando && <Cargando />}
      {error && <ErrorCarga mensaje={error} onReintentar={reintentar} />}

      {!cargando && !error && videos.length === 0 && (
        <p className="vacio">
          No hay videos con estos filtros. Prueba a quitar la clasificación o la calidad.
        </p>
      )}

      {!cargando && !error && videos.length > 0 && genero && (
        <section className="cuadricula">
          {videos.map((v) => (
            <VideoCard
              key={v.id}
              video={v}
              watchedMinutes={minutosVistos(v.id)}
              onPlay={() => navigate(`/video/${v.id}`)}
              onGenreSelect={irAGenero}
            />
          ))}
        </section>
      )}

      {!cargando &&
        !error &&
        !genero &&
        GENEROS.map((g) => (
          <FilaVideos key={g} titulo={g} videos={videos.filter((v) => v.genres.includes(g))} />
        ))}
    </div>
  );
}
