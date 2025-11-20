import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import authRouter from "./routes/auth.js";
import productosRouter from "./routes/productos.js";
import categoriasRouter from "./routes/categorias.js";
import path from "path";
import { fileURLToPath } from "url";
import { db } from "./db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(bodyParser.json());

db.connect(err => {
  if (err) console.warn("No se pudo conectar a MySQL (verificá credenciales):", err.message);
  else console.log("Conectado a MySQL");
});

app.use("/auth", authRouter);
app.use("/productos", productosRouter);
app.use("/categorias", categoriasRouter);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.listen(3000, () => console.log("Backend corriendo en http://localhost:3000"));
