import Sidebar from "../componentes/sidebar/sidebar";
import { Outlet } from "react-router-dom";
import "./dashboardlayouts.css";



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
