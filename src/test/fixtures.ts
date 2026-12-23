import type { Video } from "../types/video";

export const crearVideo = (id: string, extra: Partial<Video> = {}): Video => ({
  id,
  title: `Video ${id}`,
  poster: "data:image/gif;base64,R0lGODlhAQABAAAAACw=",
  description: `Descripción ${id}`,
  durationMinutes: 60,
  genres: ["Drama"],
  rating: "12",
  ...extra,
});
