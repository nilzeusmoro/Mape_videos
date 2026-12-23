import type { Video } from "../types/video";
import { extraerIdYoutube, miniaturaYoutube } from "../utils/youtube";

/** Ruta base de la app (respeta despliegues en subcarpetas). */
const BASE = import.meta.env.BASE_URL;

export const GENEROS = [
  "Suspense",
  "Drama",
  "Aventura",
  "Documental",
  "Comedia",
  "Ciencia ficción",
  "Animación",
  "Misterio",
  "YouTube",
  "Educativo",
];

/**
 * Crea un video a partir de una URL de YouTube: la miniatura y el ID salen solos.
 * Pega cualquier enlace (watch, youtu.be, embed, shorts) y completa el resto.
 */
function videoYoutube(url: string, datos: Omit<Video, "poster" | "youtubeId">): Video {
  const youtubeId = extraerIdYoutube(url);
  if (!youtubeId) throw new Error(`URL de YouTube no válida: ${url}`);
  return { ...datos, youtubeId, poster: miniaturaYoutube(youtubeId) };
}

/**
 * Videos 1 a 12: cortometrajes "open movie" de la Blender Foundation / Blender Studio.
 * Son gratuitos y libres (licencia Creative Commons Atribución), publicados por sus
 * propios autores en YouTube. Autoría: © Blender Foundation | Blender Studio.
 *
 * Las duraciones son aproximadas: ajústalas si quieres que el progreso sea exacto.
 * Los estados (top, nuevo, pronto...) se conservan de los ids originales.
 */
const YOUTUBE_1_A_12: Video[] = [
  videoYoutube("https://www.youtube.com/watch?v=eRsGyueVLvQ", {
    id: "1",
    title: "Sintel",
    description:
      "Una joven guerrera busca a un pequeño dragón al que cuidó y perdió. Una de las películas libres más vistas del mundo.",
    durationMinutes: 15,
    genres: ["Animación", "Aventura", "Drama"],
    rating: "12",
    ratingReason: "Violencia fantástica",
    quality: "HD",
    status: { variant: "top", rank: 1 },
  }),
  videoYoutube("https://www.youtube.com/watch?v=mN0zPOpADL4", {
    id: "2",
    title: "Agent 327: Operation Barbershop",
    description:
      "Un agente secreto investiga una barbería sospechosa y se enfrenta a su eterno enemigo en esta comedia de espías.",
    durationMinutes: 4,
    genres: ["Animación", "Aventura", "Comedia"],
    rating: "7",
    quality: "HD",
    status: { variant: "new" },
  }),
  videoYoutube("https://www.youtube.com/watch?v=YE7VzlLtp-4", {
    id: "3",
    title: "Big Buck Bunny",
    description:
      "Un gran conejo de buen corazón prepara una venganza muy cómica contra tres roedores que lo molestan.",
    durationMinutes: 10,
    genres: ["Animación", "Comedia"],
    rating: "all",
    quality: "HD",
    status: { variant: "leaving" },
  }),
  videoYoutube("https://www.youtube.com/watch?v=WhWc3b3KhnY", {
    id: "4",
    title: "Spring",
    description:
      "Una pastora y su perro se enfrentan a antiguos espíritus para que el ciclo de la vida continúe.",
    durationMinutes: 8,
    genres: ["Animación", "Aventura", "Drama"],
    rating: "7",
    quality: "HD",
    status: { variant: "top", rank: 2 },
  }),
  videoYoutube("https://www.youtube.com/watch?v=OHOpb2fS-cM", {
    id: "5",
    title: "Tears of Steel",
    description:
      "Un grupo de guerreros y científicos intenta salvar el mundo de los robots en un Ámsterdam futurista. Imagen real con efectos 3D, en versión 4K.",
    durationMinutes: 12,
    genres: ["Ciencia ficción", "Suspense"],
    rating: "12",
    ratingReason: "Violencia de ciencia ficción",
    quality: "4K",
    status: { variant: "new" },
  }),
  videoYoutube("https://www.youtube.com/watch?v=SkVqJ1SGeL0", {
    id: "6",
    title: "Caminandes: Llamigos",
    description:
      "En el invierno de la Patagonia, la llama Koro y el pingüino Oti se disputan la última baya.",
    durationMinutes: 3,
    genres: ["Animación", "Comedia"],
    rating: "all",
    quality: "HD",
  }),
  videoYoutube("https://www.youtube.com/watch?v=PVGeM40dABA", {
    id: "7",
    title: "Coffee Run",
    description:
      "Impulsada por la cafeína, una joven recorre los recuerdos agridulces de una relación pasada.",
    durationMinutes: 3,
    genres: ["Animación", "Drama"],
    rating: "7",
    quality: "HD",
    status: { variant: "soon" },
  }),
  videoYoutube("https://www.youtube.com/watch?v=u9lj-c29dxI", {
    id: "8",
    title: "Wing It!",
    description:
      "Un gato inventor y un perro despistado lanzan sin querer una aventura espacial.",
    durationMinutes: 6,
    genres: ["Animación", "Comedia"],
    rating: "all",
    quality: "HD",
  }),
  videoYoutube("https://www.youtube.com/watch?v=UXqq0ZvbOnk", {
    id: "9",
    title: "Charge",
    description:
      "En un futuro hostil, un hombre solitario lucha por conseguir la energía que necesita para sobrevivir.",
    durationMinutes: 4,
    genres: ["Ciencia ficción", "Aventura", "Animación"],
    rating: "12",
    ratingReason: "Violencia",
    quality: "HD",
    status: { variant: "top", rank: 3 },
  }),
  videoYoutube("https://www.youtube.com/watch?v=_cMxraX_5RE", {
    id: "10",
    title: "Sprite Fright",
    description:
      "Comedia de terror al estilo de los años 80: un grupo de amigos despierta algo antiguo en un bosque británico.",
    durationMinutes: 11,
    genres: ["Animación", "Comedia", "Suspense"],
    rating: "12",
    ratingReason: "Terror cómico",
    quality: "HD",
  }),
  videoYoutube("https://www.youtube.com/watch?v=Y-rmzh0PI3c", {
    id: "11",
    title: "Cosmos Laundromat",
    description:
      "En una isla desierta, una oveja desesperada conoce a un extraño vendedor que le ofrece el regalo de su vida.",
    durationMinutes: 12,
    genres: ["Animación", "Comedia", "Ciencia ficción"],
    rating: "16",
    ratingReason: "Temas adultos",
    quality: "HD",
    status: { variant: "new" },
  }),
  videoYoutube("https://www.youtube.com/watch?v=TLkA0RELQ1g", {
    id: "12",
    title: "Elephants Dream",
    description:
      "Dos extraños personajes exploran una máquina caprichosa y aparentemente infinita. La primera película abierta de Blender (2006).",
    durationMinutes: 11,
    genres: ["Animación", "Ciencia ficción", "Misterio"],
    rating: "7",
    quality: "HD",
    status: { variant: "soon" },
  }),
];

export const VIDEOS: Video[] = [
  ...YOUTUBE_1_A_12,
  videoYoutube("https://www.youtube.com/watch?v=WeB9Edpl0vU", {
    id: "13",
    title: "Video de YouTube (cambia este título)",
    description:
      "Video de referencia traído desde YouTube. Edita título, descripción y duración en src/data/videos.ts.",
    durationMinutes: 10, // ajusta a la duración real; el progreso se calcula sobre este valor
    genres: ["YouTube"],
    rating: "all",
    quality: "HD",
    status: { variant: "new" },
  }),
  {
    id: "14",
    title: "Dinámica de Rozamiento",
    description:
      "Clase en video sobre el coeficiente de rozamiento: definición, fuerza de rozamiento y ejercicios de aplicación.",
    durationMinutes: 6,
    genres: ["Educativo"],
    rating: "all",
    quality: "HD",
    status: { variant: "new" },
    poster: `${BASE}videos/dinamica-de-rozamiento.jpg`,
    videoUrl: `${BASE}videos/dinamica-de-rozamiento.mp4`,
  },
];
