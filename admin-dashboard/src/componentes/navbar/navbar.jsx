import "./navbar.css";
import { Bell } from "lucide-react";

function Navbar() {
  return (
    <div className="navbar">

      <h1 className="navbar-title">
        Bienvenido
      </h1>

      <input
        type="search"
        placeholder="Buscar..."
        className="search-input"
      />

      <div className="navbar-actions">

        <button className="notification-btn">
          <Bell size={23} />

          <span className="notification-badge">
            3
          </span>
        </button>

        <img
          src="/avatar.png"
          alt="User Avatar"
          className="user-avatar"
        />

      </div>

    </div>
  );
}

export default Navbar;