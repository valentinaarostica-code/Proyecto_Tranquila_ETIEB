const jwt    = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'tranquila_secret_2026_puc_ebusiness';

module.exports = function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'No autorizado — falta token' });

  const token = header.replace('Bearer ', '');
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Token inválido o expirado' });
  }
};
