const express = require('express');
const router = express.Router();
const pool = require('./db');

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, nome, genero, artista FROM musicas_ronny');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro no servidor' });
  }
});

router.post('/', async (req, res) => {
  const { nome, genero, artista } = req.body;
  if (!nome || !genero || !artista) return res.status(400).json({ error: 'Campos obrigatórios' });
  try {
    const [result] = await pool.query('INSERT INTO musicas_ronny (nome, genero, artista) VALUES (?, ?, ?)', [nome, genero, artista]);
    const insertedId = result.insertId;
    res.status(201).json({ id: insertedId, nome, genero, artista });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro no servidor' });
  }
});

module.exports = router;
