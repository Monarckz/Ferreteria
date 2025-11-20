import { useState } from "react";
import { apiLogin } from "../services";
import { Link, useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ usuario: "", password: "" });
  const [esEmpleado, setEsEmpleado] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const datosParaBackend = {
        usuario: form.usuario,
        contraseña: form.password
      };
      
      const res = await apiLogin(datosParaBackend);
      const usuarioRecibido = res.data; 

      if (esEmpleado) {
        if (usuarioRecibido.rol === 'empleado' || usuarioRecibido.rol === 'admin') {
            onLogin(usuarioRecibido);
            navigate("/dashboard"); 
        } else {
            alert("ACCESO DENEGADO: No tienes permisos de empleado.");
        }
      } else {
        onLogin(usuarioRecibido);
        navigate("/");
      }

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="center">
      <h2>Iniciar sesión</h2>
      <form onSubmit={submit} className="card">
        <input 
          placeholder="Usuario" 
          value={form.usuario} 
          onChange={e => setForm({...form, usuario: e.target.value})} 
        />
        <input 
          placeholder="Contraseña" 
          type="password" 
          value={form.password} 
          onChange={e => setForm({...form, password: e.target.value})} 
        />

        {/* CHECKBOX DE EMPLEADO */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', margin: '10px 0' }}>
            <input 
                type="checkbox" 
                id="checkEmpleado"
                checked={esEmpleado}
                onChange={(e) => setEsEmpleado(e.target.checked)}
            />
            <label htmlFor="checkEmpleado">Soy Empleado (Acceso al Sistema)</label>
        </div>

        <button type="submit">Entrar</button>
        <p>¿No tenés cuenta? <Link to="/register">Registrate</Link></p>
      </form>
    </div>
  );
}