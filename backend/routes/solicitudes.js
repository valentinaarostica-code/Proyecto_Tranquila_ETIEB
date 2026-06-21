const express = require('express');
const router  = express.Router();
const db      = require('../database');
const auth    = require('../middleware/auth');

// POST /api/solicitudes
router.post('/', auth, (req, res) => {
  const { cuidador_id, mensaje } = req.body;
  if (!cuidador_id || !mensaje)
    return res.status(400).json({ error: 'Cuidador y mensaje son requeridos' });

  const cuidador = db.one('cuidadores', { id: Number(cuidador_id) });
  if (!cuidador) return res.status(404).json({ error: 'Cuidador no encontrado' });

  const result = db.insert('solicitudes', {
    usuario_id: req.user.id,
    cuidador_id: Number(cuidador_id),
    mensaje,
    estado: 'pendiente',
  });
  res.status(201).json({
    id:     result.lastInsertRowid,
    estado: 'pendiente',
    mensaje: `¡Solicitud enviada a ${cuidador.nombre}! Te contactará pronto.`,
  });
});

// GET /api/solicitudes
router.get('/', auth, (req, res) => {
  const lista = db.all('solicitudes', { usuario_id: req.user.id })
    .map(s => ({
      ...s,
      cuidador_nombre: (db.one('cuidadores', { id: s.cuidador_id }) || {}).nombre,
    }))
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  res.json(lista);
});

module.exports = router;
