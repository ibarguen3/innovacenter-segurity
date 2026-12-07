import { useState } from "react";
import { NavLink } from "react-router-dom";

function notificaciones(){

     const [Notificaciones, setNotificaciones]= useState([
        {id: 1, mensaje: "Nueva alerta de seguridad", leido: false},
        {id: 2, mensaje: "Actualización del sistema disponible", leido: true},
        {id: 3, mensaje: "Nuevo mensaje de soporte", leido: false},
     ]);

     const tareas = Notificaciones.filter((notificacion) => !notificacion.leido);
     


    return(
       

        if (Nottificaciones)

    )
}