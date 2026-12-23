import { VIDEOS } from "../data/videos";
import type { FiltrosVideo, Video } from "../types/video";

const espera = (ms = 150) => new Promise((r) => setTimeout(r, ms));

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Simula el servidor. Cuando tengas backend, cambia solo este archivo. */
export async function listarVideos(f: FiltrosVideo = {}): Promise<Video[]> {
  await espera();
  return VIDEOS.filter((v) => {
    if (f.genero && !v.genres.some((g) => norm(g) === norm(f.genero!))) return false;
    if (f.edad && v.rating !== f.edad) return false;
    if (f.calidad && v.quality !== f.calidad) return false;
    if (f.texto) {
      const t = norm(f.texto);
      if (!norm(v.title).includes(t) && !v.genres.some((g) => norm(g).includes(t))) return false;
    }
    return true;
  });
}

export async function obtenerVideo(id: string): Promise<Video | undefined> {
  await espera(80);
  return VIDEOS.find((v) => v.id === id);
}
