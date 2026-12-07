import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Inicio from "./paginas/inicio";
import Clientes from "./paginas/clientes";
import Cotizaciones from "./paginas/cotizaciones";
import Tareas from "./paginas/tareas";
import Reportes from "./paginas/reportes";
import Cuenta from "./paginas/cuenta";
import Configuracion from "./paginas/Configuracion.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/cotizaciones" element={<Cotizaciones />} />
          <Route path="/tareas" element={<Tareas />} />
          <Route path="/reportes" element={<Reportes />} />
          <Route path="/cuenta" element={<Cuenta />} />
          <Route path="/configuracion" element={<Configuracion />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}