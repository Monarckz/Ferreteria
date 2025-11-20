import { useEffect, useState } from "react";
import { apiGetProductos } from "../services";


export default function FeaturedProducts() {
  const [data, setData] = useState([]);

useEffect(() => {
  apiGetProductos().then(res => {
    setData(res.data.slice(0, 4)); 
  });
}, []);


  return (
    <section className="featured">
      <h2>Productos destacados</h2>
      <div className="grid">
        {data.map(item => (
          <div key={item.id} className="product-card">
            <img src={item.imagen} />
            <h3>{item.nombre}</h3>
            <p>${item.precio}</p>
            <button>Agregar</button>
          </div>
        ))}
      </div>
    </section>
  );
}
