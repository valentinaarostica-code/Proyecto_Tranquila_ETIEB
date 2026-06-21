const express = require('express');
const router  = express.Router();
const db      = require('../database');

// GET /api/cuidadores?zona=&especialidad=
router.get('/', (req, res) => {
  const { zona, especialidad } = req.query;
  let lista = db.all('cuidadores', { disponible: true });
  if (zona)         lista = lista.filter(c => c.zona.toLowerCase().includes(zona.toLowerCase()));
  if (especialidad) lista = lista.filter(c => c.especialidad.toLowerCase().includes(especialidad.toLowerCase()));
  lista.sort((a, b) => b.rating - a.rating);
  res.json(lista);
});

// GET /api/cuidadores/:id
router.get('/:id', (req, res) => {
  const c = db.one('cuidadores', { id: Number(req.params.id) });
  if (!c) return res.status(404).json({ error: 'Cuidador no encontrado' });
  res.json(c);
});

module.exports = router;
