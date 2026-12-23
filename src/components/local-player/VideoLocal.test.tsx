import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { VideoLocal } from "./VideoLocal";

/** jsdom no reproduce video: fijamos a mano duración y posición del elemento. */
function preparar(video: HTMLVideoElement, duration: number, currentTime = 0) {
  Object.defineProperty(video, "duration", { configurable: true, value: duration });
  Object.defineProperty(video, "currentTime", { configurable: true, writable: true, value: currentTime });
}

const montar = (props: Partial<React.ComponentProps<typeof VideoLocal>> = {}) => {
  render(<VideoLocal src="/videos/clase.mp4" title="Clase de prueba" {...props} />);
  return screen.getByLabelText("Clase de prueba") as HTMLVideoElement;
};

describe("VideoLocal", () => {
  it("carga el archivo y el póster con controles nativos", () => {
    const video = montar({ poster: "/videos/clase.jpg" });
    expect(video).toHaveAttribute("src", "/videos/clase.mp4");
    expect(video).toHaveAttribute("poster", "/videos/clase.jpg");
    expect(video).toHaveAttribute("controls");
  });

  it("informa el progreso al pausar", () => {
    const onProgress = vi.fn();
    const video = montar({ onProgress });
    preparar(video, 384, 30);
    fireEvent.pause(video);
    expect(onProgress).toHaveBeenCalledWith(30, 384);
  });

  it("no informa progreso mientras la duración es desconocida", () => {
    const onProgress = vi.fn();
    const video = montar({ onProgress });
    preparar(video, NaN, 10);
    fireEvent.pause(video);
    expect(onProgress).not.toHaveBeenCalled();
  });

  it("reanuda desde el segundo guardado", () => {
    const video = montar({ startSeconds: 120 });
    preparar(video, 384);
    fireEvent.loadedMetadata(video);
    expect(video.currentTime).toBe(120);
  });

  it("empieza desde el principio si ya casi lo terminó", () => {
    const video = montar({ startSeconds: 382 });
    preparar(video, 384);
    fireEvent.loadedMetadata(video);
    expect(video.currentTime).toBe(0);
  });

  it("avisa si el archivo no se puede cargar", () => {
    const onError = vi.fn();
    const video = montar({ onError });
    fireEvent.error(video);
    expect(onError).toHaveBeenCalledTimes(1);
  });
});
