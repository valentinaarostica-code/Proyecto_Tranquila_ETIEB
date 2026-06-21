/* Chat interno — compartido por panel-familia.html y portal-cuidador.html */
(function () {
  var MENSAJES_DEMO = [
    { tipo: 'sistema',  texto: 'Rosario inició turno · hoy 09:02' },
    { tipo: 'cuidador', texto: 'Buenos días! Tu mamá ya tomó los medicamentos ✅', hora: '09:05' },
    { tipo: 'familia',  texto: '¡Gracias Rosario! ¿Cómo la ve hoy?', hora: '09:12' },
    { tipo: 'cuidador', texto: 'Bien, con un poco de sueño. Ya desayunó y está viendo televisión.', hora: '09:14' },
    { tipo: 'sistema',  texto: 'Reporte del día disponible · 13:30' },
    { tipo: 'familia',  texto: 'Vi el reporte, todo se ve bien. ¿Tiene la consulta mañana a las 10?', hora: '13:45' },
    { tipo: 'cuidador', texto: 'Sí, lo tengo anotado. Llegaré a las 9:30 para prepararla con tiempo.', hora: '13:47' },
  ];

  var ROL_ACTUAL = 'familia';
  var initialized = false;

  window.initChat = function (rol) {
    ROL_ACTUAL  = rol || (window.Auth ? window.Auth.getRol() : 'familia');
    var container = document.getElementById('chatMessages');
    if (!container) return;
    if (initialized) { scrollAlFinal(); return; }
    initialized = true;
    container.innerHTML = '';
    MENSAJES_DEMO.forEach(function (m) { agregarBurbuja(m, container); });
    scrollAlFinal();
  };

  function agregarBurbuja(m, container) {
    var div = document.createElement('div');
    if (m.tipo === 'sistema') {
      div.className   = 'chat-msg-sistema';
      div.textContent = m.texto;
    } else {
      var esMio = (m.tipo === ROL_ACTUAL);
      div.className = 'chat-msg-wrap ' + (esMio ? 'chat-msg-right' : 'chat-msg-left');
      div.innerHTML  =
        '<div class="chat-bubble ' + (esMio ? 'chat-bubble-yo' : 'chat-bubble-otro') + '">'
        + escHtml(m.texto) + '</div>'
        + (m.hora ? '<div class="chat-time">' + m.hora + '</div>' : '');
    }
    container.appendChild(div);
  }

  window.enviarMensaje = function () {
    var input = document.getElementById('chat-input');
    if (!input) return;
    var texto = input.value.trim();
    if (!texto) return;
    var hora  = new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' });
    var container = document.getElementById('chatMessages');
    agregarBurbuja({ tipo: ROL_ACTUAL, texto: texto, hora: hora }, container);
    input.value = '';
    scrollAlFinal();
  };

  function scrollAlFinal() {
    var c = document.getElementById('chatMessages');
    if (c) setTimeout(function () { c.scrollTop = c.scrollHeight; }, 30);
  }

  window.triggerFileInput = function () {
    var fi = document.getElementById('fileInput');
    if (fi) fi.click();
  };

  window.handleFile = function (input) {
    if (!input.files || !input.files[0]) return;
    var name = input.files[0].name;
    var chatInput = document.getElementById('chat-input');
    if (chatInput) chatInput.value = '[Foto: ' + name + ']';
    input.value = '';
  };

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'chat-input') {
      window.enviarMensaje();
    }
  });

  // ── Panel de notificaciones WhatsApp ───────────────────────────────────────
  var NOTIF_WA = [
    { icono: '✅', tipo: '',          texto: 'Rosario llegó a cuidar a Elsa (09:03). Todo en orden.',              tiempo: 'hace 2 horas' },
    { icono: '💊', tipo: 'type-med',  texto: 'Recordatorio: medicamento de las 14:00 de Elsa — Metformina 500mg.', tiempo: 'hace 1 hora'  },
    { icono: '📋', tipo: 'type-report', texto: 'El reporte del día de Elsa está listo. Estuvo bien.',             tiempo: 'hace 30 min'  },
    { icono: '📅', tipo: 'type-sched', texto: 'Mañana Rosario tiene turno a las 09:00. Control médico a las 10:00.', tiempo: 'hace 5 min' },
  ];

  function renderNotifWA(containerId) {
    var c = document.getElementById(containerId);
    if (!c) return;
    c.innerHTML = '';
    NOTIF_WA.forEach(function (n) {
      var div = document.createElement('div');
      div.className = 'wa-notif' + (n.tipo ? ' ' + n.tipo : '');
      div.innerHTML =
        '<div class="wa-icon">' + n.icono + '</div>'
        + '<div class="wa-body">'
          + '<div class="wa-notif-hdr">'
            + '<span class="wa-sender">Tranquila</span>'
            + '<span class="wa-time-pill">' + n.tiempo + '</span>'
          + '</div>'
          + '<div class="wa-text">' + escHtml(n.texto) + '</div>'
          + '<a href="#" class="wa-link" onclick="return false">Ver detalle →</a>'
        + '</div>';
      c.appendChild(div);
    });
  }

  window.initNotifWA = function () { renderNotifWA('waList'); renderNotifWA('waHistList'); };

  window.abrirHistorialWA = function () {
    var m = document.getElementById('waHistorialModal');
    if (m) { m.style.display = 'flex'; }
  };

  window.cerrarHistorialWA = function () {
    var m = document.getElementById('waHistorialModal');
    if (m) { m.style.display = 'none'; }
  };

  function escHtml(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
})();
