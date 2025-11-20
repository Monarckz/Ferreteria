import express from "express";
import { db } from "../db.js";
import bcrypt from "bcrypt";

const router = express.Router();

// REGISTRO
router.post("/register", async (req, res) => {
  // Usamos los nombres exactos de tu diagrama: usuario, contraseña, rol
  const { usuario, contraseña, rol } = req.body; 

  if (!usuario || !contraseña) return res.status(400).json({ message: "Faltan datos" });

  const hashed = await bcrypt.hash(contraseña, 10);

  // INSERT coincidiendo con tus columnas: usuario, contraseña, rol
  const sql = "INSERT INTO usuarios (usuario, contraseña, rol) VALUES (?, ?, ?)";
  
  db.query(sql, [usuario, hashed, rol || 'empleado'], (err) => {
    if (err) return res.status(500).json({ message: "Error al registrar", error: err });
    res.json({ message: "Usuario registrado con éxito" });
  });
});

// LOGIN
router.post("/login", (req, res) => {
  const { usuario, contraseña } = req.body; // Recibimos 'usuario' en lugar de email

  if (!usuario || !contraseña) return res.status(400).json({ message: "Faltan datos" });

  // Buscamos por la columna 'usuario'
  db.query("SELECT * FROM usuarios WHERE usuario = ?", [usuario], async (err, rows) => {
    if (err) return res.status(500).json({ message: "Error en DB", error: err });
    if (rows.length === 0) return res.status(404).json({ message: "Usuario no encontrado" });

    const user = rows[0];
    // Comparamos con la columna 'contraseña' de la DB
    const valid = await bcrypt.compare(contraseña, user.contraseña);
    
    if (!valid) return res.status(401).json({ message: "Credenciales inválidas" });

    // Devolvemos el usuario (sin la contraseña)
    res.json({ id_usuario: user.id_usuario, usuario: user.usuario, rol: user.rol });
  });
});

export default router;