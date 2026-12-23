import { useCallback, useState } from "react";

/** Estado persistente en localStorage (a prueba de fallos). */
export function useAlmacen<T>(clave: string, inicial: T) {
  const [valor, setValor] = useState<T>(() => {
    try {
      const guardado = localStorage.getItem(clave);
      return guardado ? (JSON.parse(guardado) as T) : inicial;
    } catch {
      return inicial;
    }
  });

  const actualizar = useCallback(
    (siguiente: T | ((previo: T) => T)) => {
      setValor((previo) => {
        const nuevo = typeof siguiente === "function" ? (siguiente as (p: T) => T)(previo) : siguiente;
        try {
          localStorage.setItem(clave, JSON.stringify(nuevo));
        } catch {
          /* sin espacio o modo privado: seguimos en memoria */
        }
        return nuevo;
      });
    },
    [clave],
  );

  return [valor, actualizar] as const;
}
