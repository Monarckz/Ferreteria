import { Link } from "react-router-dom";

export default function Aside({ onLogout }) {
  return (
    <aside className="aside">
      <h3>Ferretería</h3>
      <ul>
        <li><Link to="/dashboard">Inicio</Link></li>
        <li><Link to="/productos">Productos</Link></li>
        <li><Link to="/ventas">Ventas</Link></li>
        <li><Link to="/Proveedores">Proveedores</Link></li>
      </ul>
      <div style={{marginTop: 'auto'}}>
        <button onClick={onLogout}>Cerrar sesión</button>
      </div>
    </aside>
  );
}
