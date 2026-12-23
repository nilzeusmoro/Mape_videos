import type { AgeRating, Quality } from "../../components/video-tags";

const EDADES: { valor: AgeRating; texto: string }[] = [
  { valor: "all", texto: "Todos los públicos" },
  { valor: "7", texto: "7+" },
  { valor: "12", texto: "12+" },
  { valor: "16", texto: "16+" },
  { valor: "18", texto: "18+" },
];
const CALIDADES: Quality[] = ["HD", "4K", "HDR", "Dolby"];

interface FiltrosProps {
  params: URLSearchParams;
  onChange: (params: URLSearchParams) => void;
}

export function Filtros({ params, onChange }: FiltrosProps) {
  const cambiar = (clave: string, valor: string) => {
    const siguiente = new URLSearchParams(params);
    if (valor) siguiente.set(clave, valor);
    else siguiente.delete(clave);
    onChange(siguiente);
  };

  return (
    <div className="filtros">
      <label>
        <span className="texto-suave">Clasificación </span>
        <select
          className="campo"
          value={params.get("edad") ?? ""}
          onChange={(e) => cambiar("edad", e.target.value)}
        >
          <option value="">Todas</option>
          {EDADES.map((e) => (
            <option key={e.valor} value={e.valor}>
              {e.texto}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span className="texto-suave">Calidad </span>
        <select
          className="campo"
          value={params.get("calidad") ?? ""}
          onChange={(e) => cambiar("calidad", e.target.value)}
        >
          <option value="">Todas</option>
          {CALIDADES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
