import { Link } from "react-router-dom";
import { useTitulo } from "../hooks/useTitulo";

export default function NoEncontrada() {
  useTitulo("Página no encontrada");
  return (
    <div className="pagina">
      <h1 className="pagina__titulo">Página no encontrada</h1>
      <p className="texto-suave">
        La dirección no existe.{" "}
        <Link to="/" style={{ color: "var(--vt-mint)" }}>
          Volver al inicio
        </Link>
      </p>
    </div>
  );
}
