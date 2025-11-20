import express from "express";
import { db } from "../db.js";
import multer from "multer";
import path from "path";

const router = express.Router();

// --- CONFIGURACIÓN DE MULTER (SUBIDA DE IMÁGENES) ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname)); 
  }
});

const upload = multer({ storage: storage });

router.get("/", (req, res) => {
  const busqueda = req.query.q;

  if (busqueda) {
    const sql = "SELECT * FROM productos WHERE nombre LIKE ?";
    db.query(sql, [`%${busqueda}%`], (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    });
  } else {
    db.query("SELECT * FROM productos", (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    });
  }
});

router.post("/", upload.single("imagen"), (req, res) => {
  const { nombre, precio, stock, descripcion } = req.body;
  const imagen = req.file ? req.file.filename : null; // Nombre del archivo guardado

  const id_categoria = 1; 
  const id_proveedor = 1;

  const sql = `INSERT INTO productos (nombre, precio_unitario, stock, descripcion, id_categoria, id_proveedor, imagen) VALUES (?, ?, ?, ?, ?, ?, ?)`;
  
  // Convertimos precio y stock a números por seguridad
  db.query(sql, [nombre, parseFloat(precio), parseInt(stock), descripcion, id_categoria, id_proveedor, imagen], (err, result) => {
    if (err) {
        console.error(err);
        return res.status(500).json({ message: "Error en DB" });
    }
    res.json({ message: "Producto creado" });
  });
});

// 3. ELIMINAR
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM productos WHERE id_producto = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Eliminado" });
  });
});

export default router;