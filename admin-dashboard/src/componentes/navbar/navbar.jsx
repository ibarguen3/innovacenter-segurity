import "./navbar.css";
import Notificaciones from "./notificaciones";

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
        <Notificaciones />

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