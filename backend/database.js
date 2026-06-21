// Base de datos en JSON — sin compilación nativa, funciona en Windows/Mac/Linux
const fs   = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'tranquila_data.json');

// ── Datos iniciales ───────────────────────────────────────────────────
const SEED = {
  _ids: { usuarios: 1, cuidadores: 16, solicitudes: 1, bitacora: 1 },
  usuarios: [],
  cuidadores: [
    { id:1,  nombre:'Carmen Riquelme',    especialidad:'Cuidado de adultos mayores', experiencia:12,
      zona:'Las Condes · Ñuñoa',             rating:4.9, reviews:47, precio_hora:3800, disponible:true,
      initials:'CR', color:'#3A6650', tags:['Adultos mayores'],
      bio:'Llevo 12 años en el cuidado de adultos mayores. Me especialicé en acompañamiento emocional y estimulación cognitiva. Soy paciente, comprometida y trato a cada persona como si fuera de mi propia familia.' },
    { id:2,  nombre:'Rosa Méndez',        especialidad:'Alzheimer y Demencia',       experiencia:8,
      zona:'Ñuñoa · Providencia',            rating:4.8, reviews:31, precio_hora:3500, disponible:true,
      initials:'RM', color:'#7A6B8A', tags:['Alzheimer / Demencia'],
      bio:'Especialista en Alzheimer y otras formas de demencia. Formada en técnicas de estimulación cognitiva y manejo conductual.' },
    { id:3,  nombre:'Patricia Fuentes',   especialidad:'Post-operatorio',            experiencia:6,
      zona:'Providencia · Lo Barnechea',     rating:4.7, reviews:22, precio_hora:4200, disponible:true,
      initials:'PF', color:'#8B5E3C', tags:['Post-operatorio'],
      bio:'Técnico en Enfermería con especialización en cuidados post-operatorios y rehabilitación en domicilio.' },
    { id:4,  nombre:'Andrea Morales',     especialidad:'Cuidado general',            experiencia:4,
      zona:'Vitacura · Las Condes',          rating:4.9, reviews:18, precio_hora:3200, disponible:true,
      initials:'AM', color:'#4A7B8C', tags:['Adultos mayores','Movilidad reducida'],
      bio:'Cuidadora general con experiencia en personas con movilidad reducida. Disponible con poca anticipación.' },
    { id:5,  nombre:'Gloria Soto',        especialidad:'Movilidad reducida',         experiencia:9,
      zona:'Santiago Centro · Independencia',rating:4.7, reviews:29, precio_hora:3400, disponible:true,
      initials:'GS', color:'#C25B4E', tags:['Movilidad reducida','Adultos mayores'],
      bio:'Experta en cuidado de personas con movilidad reducida. Manejo de sillas de ruedas y andadores. Paciencia y empatía son mis principales fortalezas.' },
    { id:6,  nombre:'Marcela Jiménez',    especialidad:'Alzheimer y Demencia',       experiencia:11,
      zona:'La Florida · Puente Alto',       rating:4.6, reviews:38, precio_hora:3600, disponible:true,
      initials:'MJ', color:'#4A5B8C', tags:['Alzheimer / Demencia','Adultos mayores'],
      bio:'Con 11 años de experiencia en demencias, sé cómo brindar seguridad y calma en cada etapa de la enfermedad. Certificada en cuidados paliativos.' },
    { id:7,  nombre:'Elena Castro',       especialidad:'Turno noche',                experiencia:5,
      zona:'Maipú · Pudahuel',              rating:4.8, reviews:14, precio_hora:4000, disponible:true,
      initials:'EC', color:'#6B8C4A', tags:['Turno noche'],
      bio:'Especialista en turnos nocturnos. Discreta, responsable y de trato cálido. Cuido que su familiar descanse seguro toda la noche.' },
    { id:8,  nombre:'Valentina Torres',   especialidad:'Cuidado de adultos mayores', experiencia:7,
      zona:'Peñalolén · Macul',             rating:4.9, reviews:25, precio_hora:3700, disponible:true,
      initials:'VT', color:'#8C6B4A', tags:['Adultos mayores','Alzheimer / Demencia'],
      bio:'Técnica en gerontología con 7 años de experiencia. Me apasiona trabajar con adultos mayores y crear un ambiente de alegría y confianza.' },
    { id:9,  nombre:'Isabel Araya',       especialidad:'Cuidado general',            experiencia:3,
      zona:'San Miguel · Pedro Aguirre Cerda',rating:4.6,reviews:9, precio_hora:3100, disponible:true,
      initials:'IA', color:'#5B4A8C', tags:['Adultos mayores'],
      bio:'Cuidadora con formación en primeros auxilios y manejo de medicamentos. Disponible en zonas del sector sur de Santiago.' },
    { id:10, nombre:'Claudia Rojas',      especialidad:'Post-operatorio',            experiencia:8,
      zona:'Las Condes · Vitacura',          rating:4.8, reviews:33, precio_hora:4300, disponible:true,
      initials:'CR', color:'#4A8C5B', tags:['Post-operatorio','Movilidad reducida'],
      bio:'Técnico en enfermería con especialidad en post-operatorio ortopédico y cardiaco. Experiencia en curaciones y manejo de medicación.' },
    { id:11, nombre:'Beatriz Vásquez',    especialidad:'Cuidado de adultos mayores', experiencia:14,
      zona:'Providencia · Recoleta',         rating:4.9, reviews:52, precio_hora:3900, disponible:true,
      initials:'BV', color:'#8C4A5B', tags:['Adultos mayores','Alzheimer / Demencia'],
      bio:'14 años de dedicación al cuidado de personas mayores. Certificada en estimulación cognitiva y manejo del dolor crónico.' },
    { id:12, nombre:'María José Herrera', especialidad:'Movilidad reducida',         experiencia:6,
      zona:'Conchalí · Renca',              rating:4.5, reviews:16, precio_hora:3200, disponible:true,
      initials:'MH', color:'#6B4A8C', tags:['Movilidad reducida','Turno noche'],
      bio:'Especialista en personas con movilidad reducida tras ACV. Formada en fisioterapia básica y transferencias seguras.' },
    { id:13, nombre:'Sandra Muñoz',       especialidad:'Turno noche',                experiencia:4,
      zona:'Maipú · Cerrillos',             rating:4.7, reviews:11, precio_hora:4100, disponible:true,
      initials:'SM', color:'#8C8C4A', tags:['Turno noche'],
      bio:'Responsable y tranquila para los turnos nocturnos. Mi enfoque es garantizar descanso seguro y tranquilo para el familiar y la familia.' },
    { id:14, nombre:'Lorena Sepúlveda',   especialidad:'Alzheimer y Demencia',       experiencia:10,
      zona:'La Reina · Peñalolén',          rating:4.7, reviews:40, precio_hora:3800, disponible:true,
      initials:'LS', color:'#4A8C8C', tags:['Alzheimer / Demencia','Adultos mayores'],
      bio:'Una década cuidando a personas con Alzheimer. Trabajo con amor y metodología. Entrenada en manejo de crisis y desorientación.' },
    { id:15, nombre:'Ana Letelier',       especialidad:'Cuidado de adultos mayores', experiencia:16,
      zona:'Ñuñoa · La Reina',              rating:5.0, reviews:64, precio_hora:4500, disponible:true,
      initials:'AL', color:'#5B8C4A', tags:['Adultos mayores','Post-operatorio'],
      bio:'16 años de trayectoria, la más experimentada de nuestro equipo. Especializada en envejecimiento saludable, acompañamiento y bienestar emocional.' },
  ],
  solicitudes: [],
  bitacora:    [],
};

// ── Carga / guarda ────────────────────────────────────────────────────
function load() {
  try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); }
  catch { return JSON.parse(JSON.stringify(SEED)); }
}
function save(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

// ── API ───────────────────────────────────────────────────────────────
const db = {
  // Todos los registros de una tabla, con filtro opcional
  all(table, where = {}) {
    const data = load();
    let rows = data[table] || [];
    for (const [k, v] of Object.entries(where)) rows = rows.filter(r => r[k] == v);
    return rows;
  },

  // Primer resultado
  one(table, where = {}) {
    return this.all(table, where)[0] || null;
  },

  // Insertar y devolver id + fila
  insert(table, row) {
    const data = load();
    const id   = data._ids[table]++;
    const now  = new Date().toISOString();
    const newRow = { id, ...row, created_at: now };
    data[table].push(newRow);
    save(data);
    return { lastInsertRowid: id, row: newRow };
  },

  // Contar
  count(table, where = {}) {
    return this.all(table, where).length;
  },

  // Email único check
  emailExists(email) {
    return !!this.one('usuarios', { email });
  },
};

module.exports = db;
