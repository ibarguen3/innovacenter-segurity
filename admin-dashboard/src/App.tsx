import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Clientes from "./paginas/clientes";
import Cotizaciones from "./paginas/cotizaciones";
import Inicio from "./paginas/inicio";
import Tareas from "./paginas/tareas";
import Cuenta from "./paginas/cuenta";
import Reportes from "./paginas/reportes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Inicio />} />
          <Route path="clientes" element={<Clientes />} />
          <Route path="cotizaciones" element={<Cotizaciones />} />
          <Route path="tareas" element={<Tareas />} />
          <Route path="cuenta" element={<Cuenta />} />
          <Route path="reportes" element={<Reportes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
