import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";

const NOTIFICACIONES_INICIALES = [
  { id: 1, mensaje: "Nueva alerta de seguridad", leido: false },
  { id: 2, mensaje: "Actualización del sistema disponible", leido: true },
  { id: 3, mensaje: "Nuevo mensaje de soporte", leido: false },
  { id: 4, mensaje: "Recordatorio de reunión", leido: true },
  { id: 5, mensaje: "Nueva tarea asignada", leido: false },
  { id: 6, mensaje: "Nuevo cliente agregado", leido: false },
  { id: 7, mensaje: "Inventario actualizado", leido: false },
];

function Notificaciones() {
  const [notificaciones, setNotificaciones] = useState(NOTIFICACIONES_INICIALES);
  const [abierto, setAbierto] = useState(false);
  const contenedorRef = useRef(null);
  const noLeidas = notificaciones.filter((notificacion) => !notificacion.leido).length;

  useEffect(() => {
    if (!abierto) return undefined;

    function cerrarAlHacerClickFuera(event) {
      if (!contenedorRef.current?.contains(event.target)) {
        setAbierto(false);
      }
    }

    function cerrarConEscape(event) {
      if (event.key === "Escape") setAbierto(false);
    }

    document.addEventListener("mousedown", cerrarAlHacerClickFuera);
    document.addEventListener("keydown", cerrarConEscape);

    return () => {
      document.removeEventListener("mousedown", cerrarAlHacerClickFuera);
      document.removeEventListener("keydown", cerrarConEscape);
    };
  }, [abierto]);

  function alternarLeida(id) {
    setNotificaciones((actuales) =>
      actuales.map((notificacion) =>
        notificacion.id === id
          ? { ...notificacion, leido: !notificacion.leido }
          : notificacion,
      ),
    );
  }

  function marcarTodasComoLeidas() {
    setNotificaciones((actuales) =>
      actuales.map((notificacion) => ({ ...notificacion, leido: true })),
    );
  }

  return (
    <div className="notification-container" ref={contenedorRef}>
      <button
        type="button"
        className="notification-btn"
        aria-label={`Notificaciones${noLeidas > 0 ? `, ${noLeidas} sin leer` : ""}`}
        aria-expanded={abierto}
        aria-controls={abierto ? "notification-panel" : undefined}
        onClick={() => setAbierto((actual) => !actual)}
      >
        <Bell size={23} aria-hidden="true" />
        {noLeidas > 0 && (
          <span className="notification-badge" aria-hidden="true">
            {noLeidas > 99 ? "99+" : noLeidas}
          </span>
        )}
      </button>

      {abierto && (
        <section
          className="notification-panel"
          id="notification-panel"
          aria-label="Notificaciones"
        >
          <div className="notification-panel-header">
            <h2>Notificaciones</h2>
            <button
              type="button"
              className="notification-mark-all"
              onClick={marcarTodasComoLeidas}
              disabled={noLeidas === 0}
            >
              Marcar todas como leídas
            </button>
          </div>

          {notificaciones.length > 0 ? (
            <ul className="notification-list">
              {notificaciones.map((notificacion) => (
                <li key={notificacion.id}>
                  <button
                    type="button"
                    className={`notification-item${notificacion.leido ? " is-read" : ""}`}
                    aria-label={`${notificacion.leido ? "Marcar como no leída" : "Marcar como leída"}: ${notificacion.mensaje}`}
                    onClick={() => alternarLeida(notificacion.id)}
                  >
                    <span className="notification-status" aria-hidden="true" />
                    <span>{notificacion.mensaje}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="notification-empty">No tienes notificaciones.</p>
          )}
        </section>
      )}
    </div>
  );
}

export default Notificaciones;
