import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Cabecera } from "./Cabecera";
import { Pie } from "./Pie";
import { AlCambiarRuta } from "./AlCambiarRuta";
import { ErrorBoundary } from "../ErrorBoundary";
import { Cargando } from "../estado";

export function Layout() {
  const { pathname } = useLocation();

  return (
    <>
      <a href="#contenido" className="saltar">
        Saltar al contenido
      </a>
      <Cabecera />
      <main id="contenido" className="contenedor" tabIndex={-1}>
        <ErrorBoundary resetKey={pathname}>
          <Suspense fallback={<Cargando />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Pie />
      <AlCambiarRuta />
    </>
  );
}
