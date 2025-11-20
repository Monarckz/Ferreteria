import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Carrito() {
  const { carrito, removeFromCart, clearCart, total } = useContext(CartContext);

  const handleFinalizar = () => {
    // Aquí podrías conectar con MercadoPago o simplemente guardar la venta en la BD
    alert("¡Gracias por tu compra! (Lógica de pago pendiente)");
    clearCart(); 
  };

  return (
    <div style={{ backgroundColor: "#f4f6f9", minHeight: "100vh" }}>
      <Navbar />

      <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "20px" }}>
        <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>Tu Carrito de Compras</h1>

        {carrito.length === 0 ? (
          <div style={{ textAlign: "center", padding: "50px", background: "white", borderRadius: "8px" }}>
            <h3>Tu carrito está vacío 🛒</h3>
            <p>¡Mira nuestro catálogo y encuentra lo que necesitas!</p>
            <Link to="/catalogo" style={{ display: "inline-block", marginTop: "20px", padding: "10px 20px", background: "#0056b3", color: "white", textDecoration: "none", borderRadius: "5px" }}>
              Ir al Catálogo
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "20px" }}>
            
            {/* LISTA DE PRODUCTOS */}
            <div style={{ background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 5px rgba(0,0,0,0.05)" }}>
              {carrito.map((item) => (
                <div key={item.id_producto} style={{ display: "flex", alignItems: "center", borderBottom: "1px solid #eee", padding: "15px 0" }}>
                  {/* Imagen */}
                  <img 
                    src={item.imagen ? `http://localhost:3000/uploads/${item.imagen}` : "https://via.placeholder.com/80"} 
                    alt={item.nombre}
                    style={{ width: "80px", height: "80px", objectFit: "contain", marginRight: "15px" }}
                  />
                  
                  {/* Info */}
                  <div style={{ flexGrow: 1 }}>
                    <h3 style={{ margin: "0 0 5px 0", fontSize: "1.1rem" }}>{item.nombre}</h3>
                    <p style={{ margin: 0, color: "#666" }}>Precio: ${item.precio_unitario}</p>
                    <p style={{ margin: 0, color: "#666" }}>Cantidad: <strong>{item.cantidad}</strong></p>
                  </div>

                  {/* Subtotal y Eliminar */}
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontWeight: "bold", fontSize: "1.1rem", color: "#333" }}>
                      ${item.precio_unitario * item.cantidad}
                    </p>
                    <button 
                      onClick={() => removeFromCart(item.id_producto)}
                      style={{ background: "none", border: "none", color: "#dc3545", cursor: "pointer", textDecoration: "underline", fontSize: "0.9rem" }}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* RESUMEN DE COMPRA */}
            <div style={{ height: "fit-content", background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 5px rgba(0,0,0,0.05)" }}>
              <h3 style={{ borderBottom: "2px solid #eee", paddingBottom: "10px", marginTop: 0 }}>Resumen</h3>
              
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", fontSize: "1.2rem", fontWeight: "bold" }}>
                <span>Total:</span>
                <span>${total}</span>
              </div>

              <button 
                onClick={handleFinalizar}
                style={{ width: "100%", padding: "15px", background: "#28a745", color: "white", border: "none", borderRadius: "5px", fontSize: "1.1rem", fontWeight: "bold", cursor: "pointer" }}
              >
                Finalizar Compra
              </button>
              
              <button 
                onClick={clearCart}
                style={{ width: "100%", marginTop: "10px", padding: "10px", background: "none", border: "1px solid #ccc", borderRadius: "5px", cursor: "pointer" }}
              >
                Vaciar Carrito
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}