import { Link, useNavigate } from "react-router-dom";
import { Cargando, ErrorCarga } from "../../components/estado";
import { VideoCard } from "../../components/video-card";
import { useVideos } from "../../hooks/useVideos";
import { useMiLista } from "../../hooks/useMiLista";
import { useProgreso } from "../../hooks/useProgreso";
import { useTitulo } from "../../hooks/useTitulo";

export default function MiLista() {
  useTitulo("Mi lista");
  const { videos, cargando, error, reintentar } = useVideos();
  const { ids } = useMiLista();
  const { minutosVistos } = useProgreso();
  const navigate = useNavigate();

  if (cargando) return <Cargando />;
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} />;

  const guardados = videos.filter((v) => ids.includes(v.id));

  return (
    <div className="pagina">
      <h1 className="pagina__titulo">Mi lista</h1>
      {guardados.length === 0 && (
        <p className="vacio">
          Aún no guardaste nada.{" "}
          <Link to="/explorar" style={{ color: "var(--vt-mint)" }}>
            Explora el catálogo
          </Link>{" "}
          y pulsa “Añadir a mi lista” en cualquier video.
        </p>
      )}
      <section className="cuadricula" aria-label="Videos guardados">
        {guardados.map((v) => (
          <VideoCard
            key={v.id}
            video={v}
            watchedMinutes={minutosVistos(v.id)}
            onPlay={() => navigate(`/video/${v.id}`)}
          />
        ))}
      </section>
    </div>
  );
}
