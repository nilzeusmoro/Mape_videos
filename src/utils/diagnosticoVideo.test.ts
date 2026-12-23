import { describe, expect, it } from "vitest";
import { diagnosticarVideo, mensajeProblemaVideo } from "./diagnosticoVideo";

const respuesta = (ok: boolean, tipo: string) =>
  ({ ok, headers: { get: () => tipo } }) as unknown as Response;
const pedirCon = (r: Response | Error) =>
  (async () => {
    if (r instanceof Error) throw r;
    return r;
  }) as unknown as typeof fetch;

describe("diagnosticarVideo", () => {
  it("detecta un 404", async () => {
    expect(await diagnosticarVideo("/v.mp4", pedirCon(respuesta(false, "text/plain")))).toBe("no-existe");
  });

  it("detecta la página de reserva de Vite (200 con text/html) como archivo inexistente", async () => {
    expect(await diagnosticarVideo("/v.mp4", pedirCon(respuesta(true, "text/html")))).toBe("no-existe");
  });

  it("si el archivo existe y es video, el problema es el formato", async () => {
    expect(await diagnosticarVideo("/v.mp4", pedirCon(respuesta(true, "video/mp4")))).toBe("formato");
  });

  it("si no hay conexión con el servidor, es un problema de red", async () => {
    expect(await diagnosticarVideo("/v.mp4", pedirCon(new Error("caído")))).toBe("red");
  });
});

describe("mensajeProblemaVideo", () => {
  it("nombra el archivo esperado", () => {
    expect(mensajeProblemaVideo("no-existe", "/videos/clase.mp4")).toContain("clase.mp4");
  });

  it("explica cómo convertir cuando es un tema de códec", () => {
    expect(mensajeProblemaVideo("formato", "/videos/clase.mp4")).toContain("libx264");
  });
});
