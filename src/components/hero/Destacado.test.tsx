import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { crearVideo } from "../../test/fixtures";
import { Destacado } from "./Destacado";

const videos = [crearVideo("1"), crearVideo("2"), crearVideo("3")];
const montar = (lista = videos) =>
  render(
    <MemoryRouter>
      <Destacado videos={lista} />
    </MemoryRouter>,
  );

describe("Destacado", () => {
  it("no pinta nada sin videos", () => {
    const { container } = montar([]);
    expect(container).toBeEmptyDOMElement();
  });

  it("muestra el primer video y su posición", () => {
    montar();
    expect(screen.getByRole("heading", { name: "Video 1" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "1 de 3" })).toBeInTheDocument();
  });

  it("cambia de video con los indicadores", () => {
    montar();
    fireEvent.click(screen.getByRole("button", { name: /Ir al destacado 3/ }));
    expect(screen.getByRole("heading", { name: "Video 3" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Ir al destacado 3/ })).toHaveAttribute("aria-current", "true");
  });

  it("avanza al terminar la barra de progreso y da la vuelta al final", () => {
    const { container } = montar([videos[0], videos[1]]);
    fireEvent.animationEnd(container.querySelector(".destacado__relleno")!);
    expect(screen.getByRole("heading", { name: "Video 2" })).toBeInTheDocument();
    fireEvent.animationEnd(container.querySelector(".destacado__relleno")!);
    expect(screen.getByRole("heading", { name: "Video 1" })).toBeInTheDocument();
  });

  it("permite pausar y reanudar la rotación", () => {
    const { container } = montar();
    fireEvent.click(screen.getByRole("button", { name: "Pausar rotación automática" }));
    const reanudar = screen.getByRole("button", { name: "Reanudar rotación automática" });
    expect(reanudar).toHaveAttribute("aria-pressed", "true");
    expect(container.querySelector(".destacado__relleno")).toHaveClass("es-pausado");
  });

  it("se detiene mientras el ratón está encima", () => {
    const { container } = montar();
    fireEvent.mouseEnter(screen.getByRole("region", { name: "Destacados" }));
    expect(container.querySelector(".destacado__relleno")).toHaveClass("es-pausado");
    fireEvent.mouseLeave(screen.getByRole("region", { name: "Destacados" }));
    expect(container.querySelector(".destacado__relleno")).not.toHaveClass("es-pausado");
  });

  it("guarda y quita de Mi lista", () => {
    montar();
    fireEvent.click(screen.getByRole("button", { name: "Añadir a mi lista" }));
    expect(JSON.parse(localStorage.getItem("mape:lista")!)).toEqual(["1"]);
    fireEvent.click(screen.getByRole("button", { name: "En mi lista" }));
    expect(JSON.parse(localStorage.getItem("mape:lista")!)).toEqual([]);
  });

  it("muestra «Seguir viendo» si ya hay progreso", () => {
    localStorage.setItem("mape:progreso", JSON.stringify({ "1": 10 }));
    montar();
    expect(screen.getByRole("button", { name: "Seguir viendo" })).toBeInTheDocument();
  });

  describe("video de fondo", () => {
    const conVideo = [crearVideo("1", { videoUrl: "/videos/clase.mp4" }), crearVideo("2")];

    beforeEach(() => {
      // jsdom no implementa la reproducción de medios.
      vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
      vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    });

    it("no ofrece sonido si el video no tiene archivo propio", () => {
      montar();
      expect(screen.queryByRole("button", { name: "Activar sonido" })).not.toBeInTheDocument();
    });

    it("empieza mudo y ofrece activar el sonido cuando el video está listo", () => {
      const { container } = montar(conVideo);
      const video = container.querySelector("video")!;
      expect(video.muted).toBe(true);
      expect(screen.queryByRole("button", { name: "Activar sonido" })).not.toBeInTheDocument();

      fireEvent.canPlay(video);
      fireEvent.click(screen.getByRole("button", { name: "Activar sonido" }));
      expect(video.muted).toBe(false);
      expect(screen.getByRole("button", { name: "Silenciar" })).toHaveAttribute("aria-pressed", "true");
    });

    it("si el archivo falla, se queda con la imagen y sin botón de sonido", () => {
      const { container } = montar(conVideo);
      fireEvent.error(container.querySelector("video")!);
      expect(container.querySelector("video")).toBeNull();
      expect(screen.queryByRole("button", { name: "Activar sonido" })).not.toBeInTheDocument();
    });

    it("el botón de pausa también detiene el video de fondo", () => {
      montar(conVideo);
      fireEvent.click(screen.getByRole("button", { name: "Pausar rotación automática" }));
      expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
    });
  });
});
