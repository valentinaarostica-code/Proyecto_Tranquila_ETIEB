require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const path    = require('path');
const bcrypt  = require('bcryptjs');
const db      = require('./database');

const app = express();

// ── Seed demo users ───────────────────────────────────────────────────────────
(function seedDemo() {
  const demos = [
    { nombre: 'Ana Martínez',     email: 'familia@tranquila.cl',  password: 'demo1234', rol: 'familia',  esAdmin: true  },
    { nombre: 'Carlos Martínez',  email: 'hermano@tranquila.cl',  password: 'demo1234', rol: 'familia',  esAdmin: false },
    { nombre: 'Rosario Fuentes',  email: 'cuidadora@tranquila.cl',password: 'demo1234', rol: 'cuidador', esAdmin: false },
  ];
  demos.forEach(u => {
    if (!db.emailExists(u.email)) {
      db.insert('usuarios', { nombre: u.nombre, email: u.email, password: bcrypt.hashSync(u.password, 10), rol: u.rol, esAdmin: u.esAdmin });
      console.log('  ✓ Demo user seeded:', u.email);
    }
  });
})();

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Sirve el frontend como archivos estáticos
app.use(express.static(path.join(__dirname, '../frontend')));

// ── API Routes ────────────────────────────────────────────────────────────────
app.use('/api/auth',        require('./routes/auth'));
app.use('/api/cuidadores',  require('./routes/cuidadores'));
app.use('/api/panel',       require('./routes/panel'));
app.use('/api/solicitudes', require('./routes/solicitudes'));

// Cualquier otra ruta sirve el index.html (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('\n🌿  Tranquila corriendo en http://localhost:' + PORT);
  console.log('    Presiona Ctrl+C para detener\n');
});
