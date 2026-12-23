import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useAlmacen } from "./useAlmacen";

describe("useAlmacen", () => {
  it("usa el valor inicial y lo guarda en localStorage", () => {
    const { result } = renderHook(() => useAlmacen("clave", [1]));
    expect(result.current[0]).toEqual([1]);

    act(() => result.current[1]([1, 2]));
    expect(result.current[0]).toEqual([1, 2]);
    expect(JSON.parse(localStorage.getItem("clave")!)).toEqual([1, 2]);
  });

  it("recupera lo guardado y acepta funciones de actualización", () => {
    localStorage.setItem("clave", JSON.stringify({ a: 1 }));
    const { result } = renderHook(() => useAlmacen<Record<string, number>>("clave", {}));
    expect(result.current[0]).toEqual({ a: 1 });

    act(() => result.current[1]((p) => ({ ...p, b: 2 })));
    expect(result.current[0]).toEqual({ a: 1, b: 2 });
  });

  it("no se rompe con JSON dañado", () => {
    localStorage.setItem("clave", "{no es json");
    const { result } = renderHook(() => useAlmacen("clave", "inicial"));
    expect(result.current[0]).toBe("inicial");
  });

  it("sigue funcionando en memoria si localStorage falla al escribir", () => {
    const espia = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("cuota");
    });
    const { result } = renderHook(() => useAlmacen("clave", 0));
    act(() => result.current[1](5));
    expect(result.current[0]).toBe(5);
    espia.mockRestore();
  });
});
