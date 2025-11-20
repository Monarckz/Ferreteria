import express from "express";
import { db } from "../db.js";
const router = express.Router();

router.get("/", (req, res) => {
    db.query("SELECT * FROM categorias", (err, rows) => {
        if (err) return res.status(500).send(err);
        res.json(rows);
    });
});

export default router;