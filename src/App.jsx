import { Route, Routes } from "react-router";
import Layout from "./componentes/Layout";
import DetalleEntrenamiento from "./pages/DetalleEntrenamiento";
import Entrenamientos from "./pages/Entrenamientos";
import Inicio from "./pages/Inicio";
import MiPlan from "./pages/MiPlan";
import PaginaNoEncontrada from "./pages/PaginaNoEncontrada";

// (Layout Route) el encabezado y el pie se comparten y cada página
// se dibuja dentro del <Outlet /> del Layout.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="entrenamientos" element={<Entrenamientos />} />
        <Route path="entrenamientos/:id" element={<DetalleEntrenamiento />} />
        <Route path="mi-plan" element={<MiPlan />} />
        <Route path="*" element={<PaginaNoEncontrada />} />
      </Route>
    </Routes>
  );
}