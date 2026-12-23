import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { Layout } from "../components/layout/Layout";

// Cada pantalla se descarga solo cuando se visita (code splitting).
const Inicio = lazy(() => import("../pages/Inicio/Inicio"));
const Explorar = lazy(() => import("../pages/Explorar/Explorar"));
const Buscar = lazy(() => import("../pages/Buscar/Buscar"));
const MiLista = lazy(() => import("../pages/MiLista/MiLista"));
const DetalleVideo = lazy(() => import("../pages/DetalleVideo/DetalleVideo"));
const Reproductor = lazy(() => import("../pages/Reproductor/Reproductor"));
const Cuenta = lazy(() => import("../pages/Cuenta/Cuenta"));
const Ajustes = lazy(() => import("../pages/Cuenta/Ajustes"));
const NoEncontrada = lazy(() => import("../pages/NoEncontrada"));

export function Rutas() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="explorar" element={<Explorar />} />
        <Route path="explorar/:genero" element={<Explorar />} />
        <Route path="buscar" element={<Buscar />} />
        <Route path="mi-lista" element={<MiLista />} />
        <Route path="video/:id" element={<DetalleVideo />} />
        <Route path="ver/:id" element={<Reproductor />} />
        <Route path="cuenta" element={<Cuenta />} />
        <Route path="cuenta/ajustes" element={<Ajustes />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}
