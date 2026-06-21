const express = require('express');
const router  = express.Router();
const db      = require('../database');
const auth    = require('../middleware/auth');

// GET /api/panel  (requiere JWT)
router.get('/', auth, (req, res) => {
  // Seed de bitácora la primera vez del usuario
  if (db.count('bitacora', { usuario_id: req.user.id }) === 0) {
    const entries = [
      { hora: '08:30', texto: 'Carmen llegó. Sr. Carlos estaba de buen ánimo, desayunó bien.' },
      { hora: '09:15', texto: 'Medicamentos del desayuno administrados correctamente.' },
      { hora: '10:30', texto: 'Paseo en el jardín por 30 min. Carlos comentó sentirse con más energía.' },
      { hora: '12:00', texto: 'Almuerzo completo. Postre de fruta. Descansando en el sillón.' },
    ];
    entries.forEach(e => db.insert('bitacora', { usuario_id: req.user.id, ...e }));
  }

  const bitacora = db.all('bitacora', { usuario_id: req.user.id })
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 10);

  res.json({
    usuario:  { nombre: req.user.nombre, email: req.user.email },
    familiar: { nombre: 'Sr. Carlos Rodríguez', estado: 'Bien',
                cuidador_activo: 'Carmen Riquelme', horas_servicio: '6h 30m' },
    medicamentos: [
      { nombre: 'Losartán 50mg',      hora: '08:00', estado: 'tomado'    },
      { nombre: 'Atorvastatina 20mg', hora: '08:00', estado: 'tomado'    },
      { nombre: 'Vitamina D 1000UI',  hora: '13:00', estado: 'tomado'    },
      { nombre: 'Omeprazol 20mg',     hora: '20:00', estado: 'pendiente' },
    ],
    bitacora,
  });
});

// POST /api/panel/bitacora
router.post('/bitacora', auth, (req, res) => {
  const { texto } = req.body;
  if (!texto) return res.status(400).json({ error: 'Texto requerido' });
  const now  = new Date();
  const hora = String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0');
  const result = db.insert('bitacora', { usuario_id: req.user.id, hora, texto });
  res.status(201).json({ id: result.lastInsertRowid, hora, texto });
});

module.exports = router;
