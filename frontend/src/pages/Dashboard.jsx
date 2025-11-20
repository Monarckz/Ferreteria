import { useState } from "react";
import Aside from "../components/Aside";
import { apiRegister } from "../services";

export default function Dashboard({ user, onLogout }) {
  const [nuevoEmp, setNuevoEmp] = useState({ usuario: "", password: "" });

  const handleCrearEmpleado = async (e) => {
    e.preventDefault();
    if (!nuevoEmp.usuario || !nuevoEmp.password) return alert("Completa los datos");

    try {
      await apiRegister({
        usuario: nuevoEmp.usuario,
        contraseña: nuevoEmp.password,
        rol: "empleado" 
      });
      alert(`¡Empleado ${nuevoEmp.usuario} creado con éxito!`);
      setNuevoEmp({ usuario: "", password: "" }); 
    } catch (err) {
      alert("Error al crear empleado: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="admin-layout">
      
      <Aside onLogout={onLogout} />

      <div className="admin-content">
        <h2>Panel de Control</h2>
        <p>Bienvenido, <strong>{user?.usuario || user?.nombre}</strong> (Rol: {user?.rol})</p>
        <hr />

        {/* Bloque exclusivo para ADMIN */}
        {user?.rol === 'admin' ? (
            <div className="card-box" style={{ borderLeft: '5px solid #28a745' }}>
                <h3>🛠️ Contratar Nuevo Empleado</h3>
                <p style={{ marginBottom: '15px', color: '#666' }}>Usa este formulario para dar de alta a un nuevo vendedor.</p>
                
                <form onSubmit={handleCrearEmpleado} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <input 
                        placeholder="Usuario del empleado" 
                        value={nuevoEmp.usuario}
                        onChange={e => setNuevoEmp({...nuevoEmp, usuario: e.target.value})}
                        style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px', flex: '1 1 200px' }}
                    />
                    <input 
                        type="password"
                        placeholder="Contraseña" 
                        value={nuevoEmp.password}
                        onChange={e => setNuevoEmp({...nuevoEmp, password: e.target.value})}
                        style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px', flex: '1 1 200px' }}
                    />
                    <button type="submit" style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        + Crear
                    </button>
                </form>
            </div>
        ) : (
            <div className="card-box" style={{ background: '#e9ecef' }}>
                <h3>👋 Hola, compañero</h3>
                <p>Utiliza el menú lateral para gestionar Productos, Ventas o Proveedores.</p>
            </div>
        )}

      </div>
    </div>
  );
}