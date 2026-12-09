import { useState } from "react";
import { NavLink } from "react-router-dom";

function notificaciones(){

     const [Notificaciones, setNotificaciones]= useState([
        {id: 1, mensaje: "Nueva alerta de seguridad", leido: false},
        {id: 2, mensaje: "Actualización del sistema disponible", leido: true},
        {id: 3, mensaje: "Nuevo mensaje de soporte", leido: false},
        {id: 4, mensaje: "Recordatorio de reunión", leido: true},
        {id: 5, mensaje: "Nueva tarea asignada", leido: false},
        {id: 6, mensaje: "nuevo cliente agregado",leido: false},
        {id: 7, mensaje: "inventario actualizado",leido: false}

     ]);
       const toggleleido = (id)=> {
        setNotificaciones(prevNotificaciones =>
            prevNotificaciones.map(notificacion =>
                notificacion.id === id ? { ...notificacion, leido: !notificacion.leido } : notificacion
            )
        );

        
 }