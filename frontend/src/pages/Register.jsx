import { useState } from "react";
import { apiRegister } from "../services";
import { useNavigate } from "react-router-dom";

export default function Register() {
  // Forzamos el rol a 'cliente' en el estado inicial
  const [form, setForm] = useState({ nombre: "", email: "", password: "", rol: "cliente" });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      // Enviamos los datos incluyendo el rol fijo de cliente
      const datosParaBackend = {
        usuario: form.nombre,
        contraseña: form.password,
        rol: "cliente" 
      };

      await apiRegister(datosParaBackend);
      alert('Te has registrado exitosamente como cliente. Ahora inicia sesión.');
      navigate('/login'); 
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error al registrar');
    }
  };

  return (
    <div className="center">
      <h2>Registro de Clientes</h2>
      <form onSubmit={submit} className="card">
        <input 
          placeholder="Nombre Usuario" 
          value={form.nombre} 
          onChange={e => setForm({...form, nombre: e.target.value})} 
        />
        {/* Email visual (opcional) */}
        <input 
          placeholder="Email (opcional)" 
          value={form.email} 
          onChange={e => setForm({...form, email: e.target.value})} 
        />
        <input 
          placeholder="Contraseña" 
          type="password" 
          value={form.password} 
          onChange={e => setForm({...form, password: e.target.value})} 
        />

        {/* YA NO HAY SELECTOR DE ROL: Es automático */}
        
        <button type="submit">Registrarse</button>
      </form>
    </div>
  );
}
