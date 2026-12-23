import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ErrorBoundary } from "./ErrorBoundary";

let debeFallar = true;
function Bomba() {
  if (debeFallar) throw new Error("boom");
  return <p>Todo bien</p>;
}

describe("ErrorBoundary", () => {
  beforeEach(() => {
    debeFallar = true;
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => vi.restoreAllMocks());

  it("muestra una alerta en vez de una pantalla en blanco", () => {
    render(
      <ErrorBoundary>
        <Bomba />
      </ErrorBoundary>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Algo salió mal");
  });

  it("se recupera al pulsar «Intentar de nuevo»", () => {
    render(
      <ErrorBoundary>
        <Bomba />
      </ErrorBoundary>,
    );
    debeFallar = false;
    fireEvent.click(screen.getByRole("button", { name: "Intentar de nuevo" }));
    expect(screen.getByText("Todo bien")).toBeInTheDocument();
  });

  it("se recupera solo cuando cambia resetKey (navegación)", () => {
    const { rerender } = render(
      <ErrorBoundary resetKey="/a">
        <Bomba />
      </ErrorBoundary>,
    );
    debeFallar = false;
    rerender(
      <ErrorBoundary resetKey="/b">
        <Bomba />
      </ErrorBoundary>,
    );
    expect(screen.getByText("Todo bien")).toBeInTheDocument();
  });
});
