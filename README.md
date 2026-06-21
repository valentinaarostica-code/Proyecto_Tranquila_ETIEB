# 🌿 Tranquila — Plataforma de cuidado para adultos mayores

Proyecto e-business · PUC · 2026

---

## Arquitectura

```
tranquila/
├── frontend/
│   └── index.html          ← Sitio web (6 pantallas, SPA)
├── backend/
│   ├── server.js           ← Servidor Express
│   ├── database.js         ← SQLite + tablas + datos iniciales
│   ├── routes/
│   │   ├── auth.js         ← POST /api/auth/login y /register
│   │   ├── cuidadores.js   ← GET /api/cuidadores
│   │   ├── panel.js        ← GET /api/panel (requiere login)
│   │   └── solicitudes.js  ← POST /api/solicitudes
│   ├── middleware/
│   │   └── auth.js         ← Verificación JWT
│   ├── .env                ← Variables de entorno
│   └── package.json
└── README.md
```

---

## Cómo correrlo (2 de julio)

### 1. Instalar dependencias (solo la primera vez)

Abrir la terminal, ir a la carpeta `backend` y ejecutar:

```bash
cd tranquila/backend
npm install
```

Esto instala Express, SQLite, JWT y bcrypt automáticamente.

### 2. Iniciar el servidor

```bash
npm start
```

Verás en la terminal:

```
🌿  Tranquila corriendo en http://localhost:3000
```

### 3. Abrir en el navegador

Ir a: **http://localhost:3000**

El servidor sirve el frontend automáticamente.
La base de datos (`tranquila.db`) se crea sola con 4 cuidadoras de ejemplo.

### 4. En la presentación

- Usa las flechas **← →** del teclado para navegar entre pantallas
- O haz clic en el menú superior
- La etiqueta verde en la esquina dice qué parte del modelo estás mostrando

---

## API Endpoints

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| POST | `/api/auth/register` | No | Crear cuenta nueva |
| POST | `/api/auth/login` | No | Iniciar sesión → devuelve JWT |
| GET | `/api/auth/me` | Sí | Datos del usuario actual |
| GET | `/api/cuidadores` | No | Lista de cuidadores (con filtros) |
| GET | `/api/cuidadores/:id` | No | Perfil de un cuidador |
| GET | `/api/panel` | Sí | Datos del panel familiar |
| POST | `/api/panel/bitacora` | Sí | Agregar entrada a la bitácora |
| POST | `/api/solicitudes` | Sí | Solicitar entrevista con cuidador |
| GET | `/api/solicitudes` | Sí | Ver mis solicitudes |

---

## Tecnologías

- **Frontend**: HTML · CSS · JavaScript puro (sin frameworks)
- **Backend**: Node.js · Express.js
- **Base de datos**: SQLite (archivo local, sin instalar nada extra)
- **Autenticación**: JWT (JSON Web Tokens) + bcrypt
- **Sin internet necesario**: todo corre localmente en `localhost:3000`
