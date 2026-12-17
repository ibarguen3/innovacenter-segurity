import Sidebar from "../componentes/sidebar/sidebar";
import { Outlet } from "react-router-dom";
import "./dashboardlayouts.css";
import StatsGrid from "../layouts/StatsGrid";


function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-content">
        <Outlet />
      </main>

    </div>
  );
}

export default DashboardLayout;
