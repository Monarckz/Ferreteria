import { useState } from "react";

export default function Modal({ producto, mode, onClose, onSave }) {
  const [data, setData] = useState({ ...producto });

  const handleSave = () => {
    onSave(data);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{mode === "ver" ? "Ver producto" : "Editar producto"}</h3>
        <div className="modal-content">
          <input
            disabled={mode === "ver"}
            value={data.nombre}
            onChange={e => setData({...data, nombre: e.target.value})}
            placeholder="Nombre"
          />
          <input
            disabled={mode === "ver"}
            value={data.precio}
            onChange={e => setData({...data, precio: e.target.value})}
            placeholder="Precio"
          />
          <input
            disabled={mode === "ver"}
            value={data.stock}
            onChange={e => setData({...data, stock: e.target.value})}
            placeholder="Stock"
          />
          <textarea
            disabled={mode === "ver"}
            value={data.descripcion}
            onChange={e => setData({...data, descripcion: e.target.value})}
            placeholder="Descripción"
          />
        </div>
        <div className="modal-actions">
          {mode === "editar" && <button onClick={handleSave}>Guardar</button>}
          <button onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </div>
  );
}
