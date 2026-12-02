import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  BarChart3,
  CheckSquare,
  ChevronLeft,
  FileText,
  Home,
  Menu,
  User,
  CircleUserRound,
} from "lucide-react";
import "./sidebar.css";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <h2>Innovacenter</h2>
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="toggle-button"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <Menu /> : <ChevronLeft />}
        </button>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/">
          <Home />
          <span>Inicio</span>
        </NavLink>
        <NavLink to="/clientes">
          <User />
          <span>Clientes</span>
        </NavLink>
        <NavLink to="/cotizaciones">
          <FileText />
          <span>Cotizaciones</span>
        </NavLink>
        <NavLink to="/tareas">
          <CheckSquare />
          <span>Tareas</span>
        </NavLink>
        <NavLink to="/reportes">
          <BarChart3 />
          <span>Reportes</span>
        </NavLink>
        <NavLink to="/cuenta">
          <CircleUserRound />
          <span>Cuenta</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;