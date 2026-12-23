import { Link } from "react-router-dom";
import { useMiLista } from "../../hooks/useMiLista";
import { useProgreso } from "../../hooks/useProgreso";
import { useTitulo } from "../../hooks/useTitulo";

export default function Cuenta() {
  useTitulo("Cuenta");
  const { ids } = useMiLista();
  const { progreso } = useProgreso();

  return (
    <div className="pagina">
      <h1 className="pagina__titulo">Cuenta</h1>
      <p className="texto-suave">
        {ids.length} en mi lista · {Object.keys(progreso).length} videos empezados
      </p>
      <div>
        <Link to="/cuenta/ajustes" className="boton boton--suave">
          Ir a ajustes
        </Link>
      </div>
    </div>
  );
}
