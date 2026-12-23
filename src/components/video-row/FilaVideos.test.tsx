import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { crearVideo } from "../../test/fixtures";
import { FilaVideos } from "./FilaVideos";

const top = [
  crearVideo("1", { status: { variant: "top", rank: 1 } }),
  crearVideo("2", { status: { variant: "top", rank: 2 } }),
];
const montar = (ranking: boolean) =>
  render(
    <MemoryRouter>
      <FilaVideos titulo="Lo más visto" videos={top} ranking={ranking} />
    </MemoryRouter>,
  );

describe("FilaVideos", () => {
  it("con ranking pinta el número grande de cada puesto, oculto para lectores de pantalla", () => {
    const { container } = montar(true);
    const numeros = [...container.querySelectorAll(".ranking-item__numero")];
    expect(numeros.map((n) => n.textContent)).toEqual(["1", "2"]);
    numeros.forEach((n) => expect(n).toHaveAttribute("aria-hidden", "true"));
    expect(container.querySelector(".carrusel--ranking")).not.toBeNull();
  });

  it("sin ranking no añade números", () => {
    const { container } = montar(false);
    expect(container.querySelector(".ranking-item__numero")).toBeNull();
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });
});
