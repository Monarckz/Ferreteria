import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Carrito from "./pages/Carrito";
import { CartProvider } from "./context/CartContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Productos from "./pages/Productos"; 
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const ProtectedRoute = ({ children, allowedRoles }) => {
    if (!user) return <Navigate to="/login" />;
    if (allowedRoles && !allowedRoles.includes(user.rol)) return <Navigate to="/" />;
    return children;
  };

  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          {/* RUTAS PÚBLICAS */}
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/carrito" element={<Carrito />} />
          
          <Route
            path="/login"
            element={
              <Login
                onLogin={(u) => {
                  setUser(u);
                  localStorage.setItem("user", JSON.stringify(u));
                }}
              />
            }
          />
          <Route path="/register" element={<Register />} />

          {/* RUTAS PRIVADAS */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin', 'empleado']}>
                <Dashboard user={user} onLogout={handleLogout} />
              </ProtectedRoute>
            }
          />

          <Route 
            path="/productos" 
            element={
              <ProtectedRoute allowedRoles={['admin', 'empleado']}>
                <Productos onLogout={handleLogout} />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;