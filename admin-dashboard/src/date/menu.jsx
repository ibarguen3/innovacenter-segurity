import { LayoutGrid, Video, Bell, MapPin, Users, Flag, Lock, FileText, SlidersHorizontal } from "lucide-react";

export const MENU = [
  { grupo: "Monitoreo", items: [
    { id: "panel",   label: "Panel general",    icon: LayoutGrid },
    { id: "camaras", label: "Cámaras en vivo",  icon: Video },
    { id: "alarmas", label: "Alarmas",          icon: Bell, badge: 3 },
    { id: "mapa",    label: "Mapa de sitios",   icon: MapPin },
  ]},
  { grupo: "Operación", items: [
    { id: "clientes", label: "Clientes",           icon: Users },
    { id: "rondas",   label: "Rondas y guardias",  icon: Flag },
    { id: "accesos",  label: "Control de acceso",  icon: Lock },
    { id: "reportes", label: "Reportes",           icon: FileText },
  ]},
  { grupo: "Sistema", items: [
    { id: "config", label: "Configuración", icon: SlidersHorizontal },
  ]},
];