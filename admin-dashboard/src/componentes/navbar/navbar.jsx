import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {

  return (
    <div className="navbar">
        <input type="search" placeholder="Buscar..." className="search-input" />
    
    </div>
  );
}

export default Navbar;