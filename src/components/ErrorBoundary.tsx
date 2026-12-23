import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
  /** Cambia este valor (por ejemplo la ruta) para recuperarse automáticamente. */
  resetKey?: string;
}

interface Estado {
  fallo: Error | null;
}

/** Evita la pantalla en blanco: un error de render queda contenido y es recuperable. */
export class ErrorBoundary extends Component<Props, Estado> {
  state: Estado = { fallo: null };

  static getDerivedStateFromError(fallo: Error): Estado {
    return { fallo };
  }

  componentDidCatch(fallo: Error, info: ErrorInfo) {
    // Punto único para conectar un servicio de monitoreo (Sentry, etc.).
    console.error("Error de interfaz:", fallo, info.componentStack);
  }

  componentDidUpdate(previas: Props) {
    if (this.state.fallo && previas.resetKey !== this.props.resetKey) {
      this.setState({ fallo: null });
    }
  }

  render() {
    if (!this.state.fallo) return this.props.children;
    return (
      <div className="pagina">
        <div className="vacio" role="alert">
          <h1 className="pagina__titulo">Algo salió mal</h1>
          <p>Ocurrió un error inesperado al mostrar esta pantalla.</p>
          <button type="button" className="boton" onClick={() => this.setState({ fallo: null })}>
            Intentar de nuevo
          </button>
        </div>
      </div>
    );
  }
}
