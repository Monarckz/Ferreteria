import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { apiGetProductos } from "../services";
import { CartContext } from "../context/CartContext"; 
import "./Home.css";

export default function Home() {
  const [destacados, setDestacados] = useState([]);
  const { addToCart } = useContext(CartContext);

  const categorias = [
    { nombre: "Electricidad", imagen: "https://via.placeholder.com/100?text=Electricidad" },
    { nombre: "Construcción", imagen: "https://via.placeholder.com/100?text=Construccion" },
    { nombre: "Pintura", imagen: "https://via.placeholder.com/100?text=Pintura" },
    { nombre: "Herramientas", imagen: "https://via.placeholder.com/100?text=Herramientas" },
  ];

  useEffect(() => {
    apiGetProductos().then(res => {
      const ultimos = res.data.slice(-3).reverse();
      setDestacados(ultimos);
    });
  }, []);

  return (
    <div className="home-container">
      <Navbar />

      {/* BANNER */}
      <div className="banner">
        <img src="https://via.placeholder.com/1200x350?text=BIENVENIDO+A+LA+MEJOR+FERRETERIA" alt="Banner" />
      </div>

      {/* INTRO */}
      <section className="intro">
        <h1>Todo para tu obra al mejor precio</h1>
        <Link to="/catalogo" className="btn-primary">
          Ver catálogo completo
        </Link>
      </section>

      {/* CATEGORÍAS */}
      <section className="categorias">
        <h2>Categorías</h2>
        <div className="categories-grid">
          {categorias.map((c, i) => (
            <div className="category-card" key={i} onClick={() => alert("Próximamente filtro por categoría")}>
              <img src={c.imagen} alt={c.nombre} />
              <h3>{c.nombre}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTOS DESTACADOS*/}
      <section className="featured">
        <h2>Nuevos Ingresos</h2>
        <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          {destacados.map((prod) => (
            <div className="product-card" key={prod.id_producto} style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', textAlign: 'center' }}>
               
               <img 
                  src={prod.imagen ? `http://localhost:3000/uploads/${prod.imagen}` : "https://via.placeholder.com/200?text=Producto"} 
                  alt={prod.nombre}
                  onError={(e) => e.target.src = "https://via.placeholder.com/200?text=Error"} 
                  style={{ width: '100%', height: '180px', objectFit: 'contain', marginBottom: '15px' }}
               />
              
              <h3 style={{ margin: '10px 0', color: '#333' }}>{prod.nombre}</h3>
              <p style={{ color: '#0056b3', fontWeight: 'bold', fontSize: '1.2rem' }}>${prod.precio_unitario}</p>
              
              <button 
                onClick={() => addToCart(prod)}
                style={{ width: '100%', padding: '10px', background: '#0056b3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }}
              >
                Agregar al carrito
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}