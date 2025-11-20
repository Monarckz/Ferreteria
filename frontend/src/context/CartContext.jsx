import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState(() => {
    const saved = localStorage.getItem("carrito");
    return saved ? JSON.parse(saved) : [];
  });

  // Cada vez que cambie el carrito, lo guardamos en el navegador
  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  // Función para agregar producto
  const addToCart = (producto) => {
    // Verificamos si ya está en el carrito para sumar cantidad
    const existe = carrito.find(item => item.id_producto === producto.id_producto);
    
    if (existe) {
      // Si ya existe, actualizamos solo la cantidad
      setCarrito(carrito.map(item => 
        item.id_producto === producto.id_producto 
          ? { ...item, cantidad: item.cantidad + 1 } 
          : item
      ));
    } else {
      // Si es nuevo, lo agregamos con cantidad 1
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
    alert("Producto agregado al carrito");
  };

  // Función para eliminar producto
  const removeFromCart = (id) => {
    setCarrito(carrito.filter(item => item.id_producto !== id));
  };

  // Función para vaciar carrito (al comprar)
  const clearCart = () => setCarrito([]);

  // Calculamos el total a pagar
  const total = carrito.reduce((acc, item) => acc + (item.precio_unitario * item.cantidad), 0);

  return (
    <CartContext.Provider value={{ carrito, addToCart, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}