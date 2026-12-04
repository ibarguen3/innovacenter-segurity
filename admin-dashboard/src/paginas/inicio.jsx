import React from "react";
import Navbar from "../componentes/navbar/navbar";
import { NavLink } from "react-router-dom";

export default function Inicio() {
  return (
    <div>
      <Navbar />
      <h1>Inicio</h1>
    </div>
  );
}