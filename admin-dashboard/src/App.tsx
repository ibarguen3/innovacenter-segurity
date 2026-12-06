import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

const Pagina = ({ titulo }) => <h1>{titulo}</h1>;

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <main style={{ flex: 1, padding: 28 }}>
          <Routes>
            <Route path="/" element={<Pagina titulo="Inicio" />} />
            <Route path="/clientes" element={<Pagina titulo="Clientes" />} />
            <Route path="/cotizaciones" element={<Pagina titulo="Cotizaciones" />} />
            <Route path="/tareas" element={<Pagina titulo="Tareas" />} />
            <Route path="/reportes" element={<Pagina titulo="Reportes" />} />
            <Route path="/cuenta" element={<Pagina titulo="Cuenta" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}