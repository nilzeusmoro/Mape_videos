import { useState } from "react";
import { diagnosticarVideo, mensajeProblemaVideo } from "../../utils/diagnosticoVideo";
import type { ProblemaVideo } from "../../utils/diagnosticoVideo";
import { Link, useParams } from "react-router-dom";
import { Cargando, ErrorCarga } from "../../components/estado";
import { ProgressTag, formatDuration } from "../../components/video-tags";
import { VideoLocal } from "../../components/local-player";
import { YoutubePlayer } from "../../components/youtube-player";
import { useProgreso } from "../../hooks/useProgreso";
import { useTitulo } from "../../hooks/useTitulo";
import { useVideo } from "../../hooks/useVideo";
import { enlaceYoutube } from "../../utils/youtube";

/**
 * Reproductor de demostración: con video de YouTube usa la IFrame API, con archivo local usa <video>; sin ninguno,
 * un control deslizante simula el avance y guarda el progreso (alimenta "Seguir viendo").
 */
export default function Reproductor() {
  const { id = "" } = useParams();
  const { video, cargando, error, reintentar } = useVideo(id);
  const { minutosVistos, segundosVistos, guardar, guardarSegundos } = useProgreso();
  const [falloReproductor, setFalloReproductor] = useState(false);
  const [problemaLocal, setProblemaLocal] = useState<ProblemaVideo | null>(null);
  useTitulo(video ? `Viendo ${video.title}` : "Reproductor");

  if (cargando) return <Cargando />;
  if (error) return <ErrorCarga mensaje={error} onReintentar={reintentar} />;
  if (!video)
    return (
      <div className="pagina">
        <p className="vacio">Video no encontrado.</p>
      </div>
    );

  const minutos = minutosVistos(video.id);

  const alProgreso = (actual: number, duracion: number) => {
    guardarSegundos(video.id, Math.floor(actual));
    // Se escala a la duración configurada para que la barra de las tarjetas sea coherente.
    guardar(video.id, Math.round((actual / duracion) * video.durationMinutes));
  };

  if (video.videoUrl) {
    const reanudar = segundosVistos(video.id);
    return (
      <div className="pagina">
        <Link to={`/video/${video.id}`} className="texto-suave">
          ← Volver al detalle
        </Link>
        <div className="pantalla pantalla--yt">
          <VideoLocal
            src={video.videoUrl}
            poster={video.poster}
            title={video.title}
            startSeconds={reanudar > 5 ? reanudar : 0}
            onProgress={alProgreso}
            onError={() => void diagnosticarVideo(video.videoUrl!).then(setProblemaLocal)}
          />
        </div>
        <h1 className="pagina__titulo">{video.title}</h1>
        <p className="texto-suave" role={problemaLocal ? "alert" : undefined}>
          {problemaLocal ? mensajeProblemaVideo(problemaLocal, video.videoUrl) : video.description}
        </p>
      </div>
    );
  }

  if (video.youtubeId) {
    const reanudar = segundosVistos(video.id);
    return (
      <div className="pagina">
        <Link to={`/video/${video.id}`} className="texto-suave">
          ← Volver al detalle
        </Link>
        <div className="pantalla pantalla--yt">
          <YoutubePlayer
            videoId={video.youtubeId}
            startSeconds={reanudar > 5 ? reanudar : 0}
            onProgress={alProgreso}
            onError={() => setFalloReproductor(true)}
          />
        </div>
        <h1 className="pagina__titulo">{video.title}</h1>
        <p className="texto-suave" role={falloReproductor ? "alert" : undefined}>
          {falloReproductor
            ? "No se pudo reproducir aquí: el autor puede haber desactivado la reproducción externa. "
            : "Si el video no carga, el autor puede haber desactivado la reproducción externa. "}
          <a
            href={enlaceYoutube(video.youtubeId)}
            target="_blank"
            rel="noreferrer"
            style={{ color: "var(--vt-mint)" }}
          >
            Abrir en YouTube
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="pagina">
      <Link to={`/video/${video.id}`} className="texto-suave">
        ← Volver al detalle
      </Link>
      <div className="pantalla">
        <img src={video.poster} alt="" />
        <p className="pantalla__texto">
          {video.title}
          <br />
          <span className="texto-suave">{formatDuration(minutos)} vistos</span>
        </p>
      </div>

      <div className="control">
        <label htmlFor="avance" className="texto-suave">
          Avance simulado
        </label>
        <input
          id="avance"
          type="range"
          min={0}
          max={video.durationMinutes}
          value={minutos}
          onChange={(e) => guardar(video.id, Number(e.target.value))}
        />
        <ProgressTag totalMinutes={video.durationMinutes} watchedMinutes={minutos} />
      </div>
    </div>
  );
}
