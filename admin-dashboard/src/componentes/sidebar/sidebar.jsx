import { useState } from "react";
import { NavLink } from "react-router-dom";
import { BarChart3, CheckSquare, ChevronLeft, FileText, Home, Menu, User, CircleUserRound, SlidersHorizontal } from "lucide-react";
import "./sidebar.css";

const LINKS = [
  { to: "/",              label: "Inicio",       icon: Home, end: true },
  { to: "/clientes",      label: "Clientes",     icon: User },
  { to: "/cotizaciones",  label: "Cotizaciones", icon: FileText },
  { to: "/tareas",        label: "Tareas",       icon: CheckSquare },
  { to: "/reportes",      label: "Reportes",     icon: BarChart3 },
  { to: "/cuenta",        label: "Cuenta",       icon: CircleUserRound },
  { to: "/configuracion", label: "Configuración", icon: SlidersHorizontal },
  {to : "/notificaciones", label: "Notificaciones", icon: CircleUserRound}
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <h2>Innovacenter</h2>
        <button
          type="button"
          className="toggle-button"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expandir menú" : "Colapsar menú"}
        >
          {collapsed ? <Menu size={21} /> : <ChevronLeft size={21} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {LINKS.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} title={collapsed ? label : undefined}>
            <Icon size={21} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}