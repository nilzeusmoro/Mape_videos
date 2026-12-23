import { useState } from "react";
import { Link } from "react-router-dom";
import { useProgreso } from "../../hooks/useProgreso";
import { useTitulo } from "../../hooks/useTitulo";

export default function Ajustes() {
  useTitulo("Ajustes");
  const { borrarTodo } = useProgreso();
  const [confirmando, setConfirmando] = useState(false);
  const [borrado, setBorrado] = useState(false);

  const confirmar = () => {
    borrarTodo();
    setConfirmando(false);
    setBorrado(true);
  };

  return (
    <div className="pagina">
      <Link to="/cuenta" className="texto-suave">
        ← Cuenta
      </Link>
      <h1 className="pagina__titulo">Ajustes</h1>

      <div className="heroe__acciones">
        {confirmando ? (
          <>
            <button type="button" className="boton" onClick={confirmar}>
              Sí, borrar todo
            </button>
            <button type="button" className="boton boton--suave" onClick={() => setConfirmando(false)}>
              Cancelar
            </button>
          </>
        ) : (
          <button
            type="button"
            className="boton boton--suave"
            onClick={() => {
              setBorrado(false);
              setConfirmando(true);
            }}
          >
            Borrar historial de reproducción
          </button>
        )}
      </div>

      <p className="texto-suave" role="status">
        {confirmando && "Esta acción no se puede deshacer."}
        {borrado && "Historial borrado."}
      </p>
    </div>
  );
}
