import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// ➕ Crear jugador
app.post("/players", async (req, res) => {
  try {
    const { name, team, position, age, rating } = req.body;

    const result = await pool.query(
      `INSERT INTO players (name, team, position, age, rating)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [name, team, position, age, rating]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📋 Listar jugadores
app.get("/players", async (req, res) => {
  const result = await pool.query("SELECT * FROM players ORDER BY id ASC");
  res.json(result.rows);
});

// ✏️ Actualizar jugador
app.put("/players/:id", async (req, res) => {
  const { id } = req.params;
  const { name, team, position, age, rating } = req.body;

  const result = await pool.query(
    `UPDATE players
      SET name=$1, team=$2, position=$3, age=$4, rating=$5
      WHERE id=$6 RETURNING *`,
    [name, team, position, age, rating, id]
  );

  res.json(result.rows[0]);
});

// 🗑️ Eliminar jugador
app.delete("/players/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM players WHERE id=$1", [id]);
  res.json({ message: "Jugador eliminado" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});