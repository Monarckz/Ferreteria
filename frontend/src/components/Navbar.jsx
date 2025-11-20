import { useState, useContext } from "react"; 
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext"; 
import "./Navbar.css";

export default function Navbar() {
  // Usamos el hook para sacar los datos del carrito
  const { carrito } = useContext(CartContext); 

  const [busqueda, setBusqueda] = useState("");
  const navigate = useNavigate();

  // Leemos usuario del localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  const handleSearch = (e) => {
    e.preventDefault();
    if (busqueda.trim()) {
      navigate(`/catalogo?buscar=${busqueda}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">Ferretería</Link>
      </div>

      <form className="navbar-search" onSubmit={handleSearch}>
        <input 
          type="text" 
          placeholder="Buscar productos..." 
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      <div className="navbar-links">
        <Link to="/catalogo">Productos</Link>
        
        {/* CARRITO: Solo mostramos el número si existe el carrito */}
        <Link to="/carrito" className="cart-icon" style={{ textDecoration: 'none', marginRight: '15px', position: 'relative' }}>
            🛒 <span style={{ 
                backgroundColor: '#dc3545', 
                color: 'white', 
                borderRadius: '50%', 
                padding: '2px 6px', 
                fontSize: '12px',
                position: 'absolute',
                top: '-8px',
                right: '-10px',
                fontWeight: 'bold'
            }}>
              {carrito ? carrito.length : 0}
            </span>
        </Link>

        {user ? (
          <>
            <span className="user-name" style={{ marginRight: '10px' }}>Hola, {user.usuario || user.nombre}</span>
            {(user.rol === 'admin' || user.rol === 'empleado') && (
                <Link to="/dashboard" className="btn-panel">Panel</Link>
            )}
            <button onClick={handleLogout} className="btn-logout">Salir</button>
          </>
        ) : (
          <>
            <Link to="/login">Ingresar</Link>
            <Link to="/register" className="btn-register">Registrarse</Link>
          </>
        )}
      </div>
    </nav>
  );
}