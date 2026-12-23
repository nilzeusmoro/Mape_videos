interface ErrorCargaProps {
  mensaje: string;
  onReintentar?: () => void;
}

/** Estado de carga anunciado a lectores de pantalla. */
export function Cargando({ texto = "Cargando…" }: { texto?: string }) {
  return (
    <p className="pagina texto-suave" role="status">
      {texto}
    </p>
  );
}

/** Error recuperable: explica qué pasó y ofrece reintentar. */
export function ErrorCarga({ mensaje, onReintentar }: ErrorCargaProps) {
  return (
    <div className="pagina">
      <div className="vacio" role="alert">
        <p>{mensaje}</p>
        {onReintentar && (
          <button type="button" className="boton" onClick={onReintentar}>
            Reintentar
          </button>
        )}
      </div>
    </div>
  );
}
