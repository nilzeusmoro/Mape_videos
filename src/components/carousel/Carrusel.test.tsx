import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Carrusel } from "./Carrusel";

const items = ["a", "b", "c", "d"];
const montar = () =>
  render(
    <Carrusel
      titulo="Novedades"
      items={items}
      obtenerClave={(i) => i}
      renderizar={(i) => <span>{i}</span>}
    />,
  );

/** jsdom no calcula medidas: las simulamos para que el carril desborde. */
function simularMedidas(scrollWidth: number, clientWidth: number) {
  vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(scrollWidth);
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(clientWidth);
}

describe("Carrusel", () => {
  beforeEach(() => vi.clearAllMocks());
  afterEach(() => vi.restoreAllMocks());

  it("no pinta nada si no hay elementos", () => {
    const { container } = render(
      <Carrusel titulo="Vacío" items={[]} obtenerClave={String} renderizar={() => null} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("expone una región con nombre y una lista de elementos", () => {
    montar();
    expect(screen.getByRole("region", { name: "Novedades" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });

  it("oculta las flechas si todo cabe", () => {
    simularMedidas(300, 300);
    montar();
    expect(screen.queryByRole("button", { name: /Siguientes/ })).not.toBeInTheDocument();
  });

  it("con desbordamiento, solo la flecha siguiente está activa al inicio", () => {
    simularMedidas(1000, 300);
    montar();
    expect(screen.getByRole("button", { name: /Siguientes/ })).toHaveAttribute("aria-disabled", "false");
    expect(screen.getByRole("button", { name: /Anteriores/ })).toHaveAttribute("aria-disabled", "true");
  });

  it("avanza casi un ancho de pantalla al pulsar la flecha", () => {
    simularMedidas(1000, 300);
    montar();
    fireEvent.click(screen.getByRole("button", { name: /Siguientes/ }));
    expect(Element.prototype.scrollBy).toHaveBeenCalledWith(expect.objectContaining({ left: 270 }));
  });

  it("responde a las flechas del teclado", () => {
    simularMedidas(1000, 300);
    montar();
    const lista = screen.getByRole("list");
    fireEvent.keyDown(lista, { key: "ArrowRight" });
    fireEvent.keyDown(lista, { key: "ArrowLeft" });
    expect(Element.prototype.scrollBy).toHaveBeenNthCalledWith(1, expect.objectContaining({ left: 270 }));
    expect(Element.prototype.scrollBy).toHaveBeenNthCalledWith(2, expect.objectContaining({ left: -270 }));
  });
});
