import { useEffect, useState, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { apiGetProductos } from "../services";
import { CartContext } from "../context/CartContext";
import Navbar from "../components/Navbar";
import "./Catalogo.css";

export default function Catalogo() {
  const [data, setData] = useState([]);
  const [searchParams] = useSearchParams();
  
  // Usamos el contexto para poder agregar cosas al carrito
  const { addToCart } = useContext(CartContext);

  // Leemos lo que viene en la URL (ej: ?buscar=martillo)
  const busqueda = searchParams.get("buscar") || "";

  useEffect(() => {
    // Llamamos a la API. Si hay búsqueda, filtra. Si no, trae todo.
    apiGetProductos(busqueda).then(res => setData(res.data));
  }, [busqueda]);

  return (
    <div style={{ backgroundColor: "#f4f6f9", minHeight: "100vh" }}>
      <Navbar />

      <div className="catalogo">
        <h1 style={{ textAlign: 'center', margin: '40px 0', color: '#333' }}>
            {busqueda ? `Resultados para: "${busqueda}"` : "Nuestro Catálogo"}
        </h1>

        {data.length === 0 && (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <h3>No se encontraron productos 😢</h3>
                <p>Intenta con otra palabra clave.</p>
            </div>
        )}

        <div className="catalogo-grid">
          {data.map(item => (
            <div key={item.id_producto} className="catalogo-card">
              {/* Imagen con fallback */}
              <img 
                src={item.imagen ? `http://localhost:3000/uploads/${item.imagen}` : "https://via.placeholder.com/300x300?text=Sin+Imagen"} 
                alt={item.nombre}
                onError={(e) => e.target.src = "https://via.placeholder.com/300x300?text=Error+Imagen"} 
                style={{ width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px' }}
              />
              
              <h3>{item.nombre}</h3>
              
              {/* Precio destacado */}
              <p style={{ color: '#0056b3', fontSize: '1.4rem', fontWeight: 'bold', margin: '10px 0' }}>
                ${item.precio_unitario}
              </p>
              
              {/* Botón funcional */}
              <button 
                onClick={() => addToCart(item)}
                style={{ width: '100%', padding: '10px', background: '#0056b3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Agregar al carrito
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}