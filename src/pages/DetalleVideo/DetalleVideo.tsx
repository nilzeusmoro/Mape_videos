import { Link, useNavigate, useParams } from "react-router-dom";
import { Cargando, ErrorCarga } from "../../components/estado";
import { DurationTag, GenreList, QualityBadge, RatingBadge, StatusTag } from "../../components/video-tags";
import { useMiLista } from "../../hooks/useMiLista";
import { useProgreso } from "../../hooks/useProgreso";
import { useTitulo } from "../../hooks/useTitulo";
import { useVideo } from "../../hooks/useVideo";

export default function DetalleVideo() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { video, cargando, error, reintentar } = useVideo(id);
  const { estaEnLista, alternar } = useMiLista();
  const { minutosVistos } = useProgreso();
  useTitulo(video?.title ?? "Detalle");

  if (cargando) return <Cargando />;
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} />;
  if (!video)
    return (
      <div className="pagina">
        <p className="vacio">
          Este video no existe. <Link to="/explorar">Volver a explorar</Link>
        </p>
      </div>
    );

  const vistos = minutosVistos(video.id);
  const enLista = estaEnLista(video.id);

  return (
    <div className="pagina">
      <div className="heroe">
        <img className="heroe__imagen" src={video.poster} alt="" />
        <div className="heroe__datos">
          <h1 className="pagina__titulo">{video.title}</h1>
          <div className="heroe__meta">
            {video.status && <StatusTag variant={video.status.variant} rank={video.status.rank} />}
            <RatingBadge rating={video.rating} reason={video.ratingReason} />
            {video.quality && <QualityBadge quality={video.quality} />}
            <DurationTag minutes={video.durationMinutes} />
          </div>
          <p>{video.description}</p>
          <GenreList
            genres={video.genres}
            max={5}
            onSelect={(g) => navigate(`/explorar/${encodeURIComponent(g)}`)}
          />
          <div className="heroe__acciones">
            <button type="button" className="boton" onClick={() => navigate(`/ver/${video.id}`)}>
              {vistos > 0 ? "Seguir viendo" : "Reproducir"}
            </button>
            <button
              type="button"
              className="boton boton--suave"
              onClick={() => alternar(video.id)}
              aria-pressed={enLista}
            >
              {enLista ? "Quitar de mi lista" : "Añadir a mi lista"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
