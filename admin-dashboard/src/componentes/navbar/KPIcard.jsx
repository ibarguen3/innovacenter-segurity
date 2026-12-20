import { CheckCircle, ClipboardList, FileText, User } from "lucide-react";
import "./navbar.css";

const statusItems = [
  {
    title: "Usuarios activos",
    value: "3455",
    change: "12.4%",
    trend: "up",
    icon: User,
  },
  {
    title: "Cotizaciones pendientes",
    value: "3455",
    change: "12.4%",
    trend: "up",
    icon: FileText,
  },
  {
    title: "Tareas completadas",
    value: "34",
    change: "5%",
    trend: "down",
    icon: CheckCircle,
  },
  {
    title: "Reportes generados",
    value: "10",
    change: "9%",
    trend: "up",
    icon: ClipboardList,
  },
];

function KPIcard() {
  return (
    <div className="kpi-cards">
      {statusItems.map((status) => {
        const Icon = status.icon;

        return (
          <div className="kpi-card" key={status.title}>
            <Icon className="kpi-card__icon" size={24} aria-hidden="true" />
            <h3 className="kpi-card__title">{status.title}</h3>
            <h2 className="kpi-card__value">{status.value}</h2>
            <p className={`kpi-card__change kpi-card__change--${status.trend}`}>
              {status.trend === "up" ? "↑" : "↓"}
              {status.change}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default KPIcard;
