import { useAlmacen } from "./useAlmacen";

export function useMiLista() {
  const [ids, setIds] = useAlmacen<string[]>("mape:lista", []);

  return {
    ids,
    estaEnLista: (id: string) => ids.includes(id),
    alternar: (id: string) => setIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])),
  };
}
