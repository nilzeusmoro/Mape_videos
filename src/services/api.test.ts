import { describe, expect, it } from "vitest";
import { listarVideos, obtenerVideo } from "./api";

describe("api simulada", () => {
  it("filtra por género ignorando tildes y mayúsculas", async () => {
    const r = await listarVideos({ genero: "ciencia ficcion" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((v) => v.genres.includes("Ciencia ficción"))).toBe(true);
  });

  it("filtra por texto en título o género", async () => {
    const r = await listarVideos({ texto: "SINTEL" });
    expect(r.map((v) => v.title)).toContain("Sintel");
  });

  it("combina clasificación y calidad", async () => {
    const r = await listarVideos({ edad: "all", calidad: "HD" });
    expect(r.every((v) => v.rating === "all" && v.quality === "HD")).toBe(true);
  });

  it("devuelve todo sin filtros y undefined para un id inexistente", async () => {
    expect((await listarVideos()).length).toBeGreaterThan(5);
    expect(await obtenerVideo("no-existe")).toBeUndefined();
    expect((await obtenerVideo("1"))?.title).toBe("Sintel");
  });

  it("los videos 1 a 12 apuntan a YouTube", async () => {
    for (let id = 1; id <= 12; id++) {
      const video = await obtenerVideo(String(id));
      expect(video?.youtubeId).toMatch(/^[\w-]{11}$/);
    }
  });
});
