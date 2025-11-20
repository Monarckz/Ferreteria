import { useState, useEffect } from "react";
import Aside from "../components/Aside";

export default function Productos({ onLogout }) {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    precio: "",
    stock: "",
    descripcion: "",
    imagen: null
  });

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    try {
      const res = await fetch("http://localhost:3000/productos");
      const data = await res.json();
      setProductos(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleAgregar = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("nombre", form.nombre);
    formData.append("precio", form.precio);
    formData.append("stock", form.stock);
    formData.append("descripcion", form.descripcion);
    if (form.imagen) formData.append("imagen", form.imagen);

    try {
      const res = await fetch("http://localhost:3000/productos", {
        method: "POST",
        body: formData
      });
      if (res.ok) {
        fetchProductos();
        setForm({ nombre: "", precio: "", stock: "", descripcion: "", imagen: null });
        document.getElementById("inputFoto").value = ""; 
      } else {
        alert("Error al guardar");
      }
    } catch (error) { console.error(error); }
  };

  const handleEliminar = async (id) => {
    if (!confirm("¿Eliminar?")) return;
    try {
      await fetch(`http://localhost:3000/productos/${id}`, { method: "DELETE" });
      fetchProductos();
    } catch (error) { console.error(error); }
  };

  // Estilos rápidos
  const inputStyle = { padding: "10px", borderRadius: "5px", border: "1px solid #ddd", width: "100%", boxSizing: "border-box" };
  const groupStyle = { display: "flex", flexDirection: "column", flex: "1 1 200px", minWidth: "200px" };

  return (
    <div className="admin-layout">
      
      <Aside onLogout={onLogout} /> 

      <div className="admin-content">
        <h2>Gestión de Productos</h2>

        {/* FORMULARIO */}
        <div className="card-box">
          <h3 style={{ marginTop: 0, color: '#666' }}>Agregar Nuevo Producto</h3>
          
          <form onSubmit={handleAgregar} className="form-flex" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            
            <div style={groupStyle}>
                <label style={{marginBottom: '5px', fontWeight: 'bold', fontSize: '13px'}}>Nombre:</label>
                <input style={inputStyle} placeholder="Ej: Martillo" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
            </div>

            <div style={groupStyle}>
                <label style={{marginBottom: '5px', fontWeight: 'bold', fontSize: '13px'}}>Precio ($):</label>
                <input style={inputStyle} type="number" placeholder="0.00" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} />
            </div>

            <div style={groupStyle}>
                <label style={{marginBottom: '5px', fontWeight: 'bold', fontSize: '13px'}}>Stock:</label>
                <input style={inputStyle} type="number" placeholder="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </div>

            <div style={{...groupStyle, flexGrow: 2}}>
                <label style={{marginBottom: '5px', fontWeight: 'bold', fontSize: '13px'}}>Descripción:</label>
                <input style={inputStyle} placeholder="Detalles..." value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
            </div>

            <div style={groupStyle}>
                <label style={{marginBottom: '5px', fontWeight: 'bold', fontSize: '13px'}}>Imagen:</label>
                <input id="inputFoto" type="file" accept="image/*" style={{...inputStyle, padding: '7px'}} onChange={(e) => setForm({ ...form, imagen: e.target.files[0] })} />
            </div>

            <div style={{ flex: "0 1 auto", width: '100%' }}>
                <button type="submit" style={{ backgroundColor: "#007bff", color: "white", border: "none", padding: "10px 20px", borderRadius: "5px", cursor: "pointer", width: '100%', fontWeight: 'bold' }}>
                  + Agregar
                </button>
            </div>

          </form>
        </div>

        {/* TABLA */}
        <div className="card-box table-responsive-wrapper">
            <table className="table-global">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Imagen</th>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((prod) => (
                  <tr key={prod.id_producto}>
                    <td>{prod.id_producto}</td>
                    <td>
                        {prod.imagen ? (
                            <img 
                                src={`http://localhost:3000/uploads/${prod.imagen}`} 
                                alt="prod" 
                                style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "4px" }}
                            />
                        ) : <span style={{color:'#ccc', fontSize:'12px'}}>Sin foto</span>}
                    </td>
                    <td style={{ fontWeight: "500" }}>{prod.nombre}</td>
                    <td style={{ color: "#28a745", fontWeight: "bold" }}>${prod.precio_unitario}</td>
                    <td>{prod.stock} u.</td>
                    <td>
                      <button 
                        onClick={() => handleEliminar(prod.id_producto)}
                        style={{ backgroundColor: "#dc3545", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
                {productos.length === 0 && (
                    <tr>
                        <td colSpan="6" style={{ textAlign: "center", padding: "20px", color: "#888" }}>
                            No hay productos cargados aún.
                        </td>
                    </tr>
                )}
              </tbody>
            </table>
        </div>

      </div>
    </div>
  );
}