import sidebar from "../components/sidebar";
import { Outlet } from "react-router-dom";

function dashboardlayouts() {
    return(
        <div className="dashboard-layout">
            <sidebar/>
            <main className="dashboard-content">
                <Outlet/>
            </main>
        </div>
    );
}