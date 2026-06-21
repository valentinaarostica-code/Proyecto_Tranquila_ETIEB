const express = require('express');
const router  = express.Router();
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const db      = require('../database');

const SECRET = process.env.JWT_SECRET || 'tranquila_secret_2026';

// POST /api/auth/register
router.post('/register', (req, res) => {
  const { nombre, email, password, rol: rolReq } = req.body;
  if (!nombre || !email || !password)
    return res.status(400).json({ error: 'Todos los campos son requeridos' });
  if (password.length < 6)
    return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' });
  if (db.emailExists(email))
    return res.status(400).json({ error: 'Este email ya tiene una cuenta' });

  const rol    = (rolReq === 'cuidador') ? 'cuidador' : 'familia';
  const esAdmin = true;
  const hash   = bcrypt.hashSync(password, 10);
  const result = db.insert('usuarios', { nombre, email, password: hash, rol, esAdmin });
  const token  = jwt.sign({ id: result.lastInsertRowid, nombre, email, rol, esAdmin }, SECRET, { expiresIn: '7d' });
  res.status(201).json({ token, user: { id: result.lastInsertRowid, nombre, email, rol, esAdmin } });
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: 'Email y contraseña requeridos' });

  const user = db.one('usuarios', { email });
  if (!user || !bcrypt.compareSync(password, user.password))
    return res.status(401).json({ error: 'Email o contraseña incorrectos' });

  const rol     = user.rol     || 'familia';
  const esAdmin = user.esAdmin !== undefined ? user.esAdmin : true;
  const token = jwt.sign({ id: user.id, nombre: user.nombre, email: user.email, rol, esAdmin }, SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, nombre: user.nombre, email: user.email, rol, esAdmin } });
});

// GET /api/auth/me
const authMw = require('../middleware/auth');
router.get('/me', authMw, (req, res) => res.json({ user: req.user }));

module.exports = router;
