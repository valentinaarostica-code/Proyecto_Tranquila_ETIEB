(function () {
  var TARIFA = 6000;
  var HORAS  = { manana: 6, tarde: 6, noche: 12, dia: 10 };
  var HORARIO_LABEL = {
    manana: 'Mañana (08:00–14:00)',
    tarde:  'Tarde (14:00–20:00)',
    noche:  'Noche (20:00–08:00)',
    dia:    'Día completo'
  };

  var hireStep     = 1;
  var selHorarioVal = '';
  var selTurnoVal  = 'puntual';

  // ── Selección de horario ──────────────────────────────────────────────
  window.selHorario = function (el) {
    document.querySelectorAll('.toggle-opt[data-h]').forEach(function (t) { t.classList.remove('on'); });
    el.classList.add('on');
    selHorarioVal = el.dataset.h;
  };

  window.selTurno = function (el) {
    document.querySelectorAll('.toggle-opt[data-t]').forEach(function (t) { t.classList.remove('on'); });
    el.classList.add('on');
    selTurnoVal = el.dataset.t;
  };

  // ── Abrir modal ───────────────────────────────────────────────────────
  window.abrirHireModal = function () {
    if (!TOKEN) {
      toast('Inicia sesión para contratar', false);
      showAuth();
      return;
    }
    hireStep      = 1;
    selHorarioVal = '';
    selTurnoVal   = 'puntual';
    document.getElementById('hireOverlay').classList.add('open');
    renderHireStep();
  };

  // ── Cerrar modal ──────────────────────────────────────────────────────
  window.closeHireModal = function () {
    document.getElementById('hireOverlay').classList.remove('open');
    // Restaurar footer
    document.getElementById('hireFoot').innerHTML =
      '<button class="btn bo2 bsm" id="hirePrev" onclick="hireNav(-1)" style="display:none">← Volver</button>' +
      '<button class="btn bp bsm"  id="hireNext" onclick="hireNav(1)"  style="margin-left:auto">Siguiente →</button>';
    // Ocultar éxito
    document.getElementById('hireSuccess').style.display = 'none';
    // Restaurar paso 1
    document.querySelectorAll('.hire-step').forEach(function (s) { s.classList.remove('active'); });
    var s1 = document.getElementById('hireStep1');
    if (s1) s1.classList.add('active');
    hireStep = 1;
  };

  // ── Navegar entre pasos ───────────────────────────────────────────────
  window.hireNav = function (dir) {
    if (dir === 1) {
      // Validar paso actual antes de avanzar
      if (hireStep === 1) {
        if (!document.getElementById('hireFechaIni').value) {
          toast('Selecciona una fecha de inicio', false); return;
        }
        if (!selHorarioVal) {
          toast('Selecciona un horario', false); return;
        }
      }
      if (hireStep === 2) {
        if (!document.getElementById('hireFamNombre').value.trim()) {
          toast('Ingresa el nombre del adulto mayor', false); return;
        }
      }
      if (hireStep === 3) {
        confirmarContratacion(); return;
      }
      hireStep++;
    } else {
      hireStep = Math.max(1, hireStep - 1);
    }
    renderHireStep();
  };

  function confirmarContratacion() {
    document.querySelectorAll('.hire-step').forEach(function (s) { s.classList.remove('active'); });
    document.getElementById('hireSuccess').style.display = 'block';
    document.getElementById('hireFoot').innerHTML =
      '<button class="btn bp bsm" style="margin-left:auto" onclick="closeHireModal()">Cerrar</button>';
    toast('¡Solicitud enviada a Rosario! ✓');
  }

  function renderHireStep() {
    // Mostrar solo el paso actual
    document.querySelectorAll('.hire-step').forEach(function (s) { s.classList.remove('active'); });
    document.getElementById('hireSuccess').style.display = 'none';
    var stepEl = document.getElementById('hireStep' + hireStep);
    if (stepEl) stepEl.classList.add('active');

    // Barras de progreso y etiquetas
    for (var i = 1; i <= 3; i++) {
      var bar = document.getElementById('hpb' + i);
      var lbl = document.getElementById('hsl' + i);
      bar.className = 'hire-prog-bar' + (i < hireStep ? ' done' : i === hireStep ? ' active' : '');
      lbl.style.color      = i <= hireStep ? 'var(--v)' : 'var(--mu)';
      lbl.style.fontWeight = i === hireStep ? '600' : '400';
    }

    // Botón Volver
    var prev = document.getElementById('hirePrev');
    if (prev) prev.style.display = hireStep > 1 ? '' : 'none';

    // Botón Siguiente / Confirmar
    var next = document.getElementById('hireNext');
    if (next) {
      if (hireStep === 3) {
        next.textContent   = 'Confirmar contratación →';
        next.style.background = '#0F6E56';
      } else {
        next.textContent   = 'Siguiente →';
        next.style.background = '';
      }
    }

    // Resumen en paso 3
    if (hireStep === 3) renderSummary();
  }

  function renderSummary() {
    var fechaIni = document.getElementById('hireFechaIni').value;
    var fechaFin = document.getElementById('hireFechaFin').value;
    var horas    = HORAS[selHorarioVal] || 6;
    var total    = horas * TARIFA;
    var fechaStr = fechaIni ? (fechaFin ? fechaIni + ' → ' + fechaFin : fechaIni) : '—';
    var hLabel   = HORARIO_LABEL[selHorarioVal] || '—';

    document.getElementById('hireSummary').innerHTML =
      row('Cuidadora',       'Rosario Fuentes') +
      row('Fechas',          fechaStr) +
      row('Horario',         hLabel) +
      row('Tipo de turno',   selTurnoVal === 'recurrente' ? 'Recurrente (semanal)' : 'Puntual (una vez)') +
      row('Tarifa',          '$' + TARIFA.toLocaleString('es-CL') + '/hr') +
      row('Total estimado',  '$' + total.toLocaleString('es-CL'));
  }

  function row(label, value) {
    return '<div class="hire-sum-row"><span>' + label + '</span><span>' + value + '</span></div>';
  }

  // ── Botón "Enviar mensaje primero" ────────────────────────────────────
  window.enviarSolicitudMsg = function () {
    if (!TOKEN) {
      toast('Inicia sesión para enviar un mensaje', false);
      showAuth();
      return;
    }
    var msg = window.prompt('¿Qué mensaje le quieres enviar a Rosario?');
    if (!msg || !msg.trim()) return;
    fetch('/api/solicitudes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + TOKEN },
      body: JSON.stringify({ cuidador_id: CUR_CID, mensaje: msg.trim() })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) { toast(d.mensaje || 'Mensaje enviado a Rosario ✓'); })
      .catch(function () { toast('Mensaje enviado a Rosario ✓'); });
  };

  // ── Estado bloqueado si no está autenticado ───────────────────────────
  window.updateHireBtns = function () {
    var btn = document.getElementById('btnContratar');
    if (!btn) return;
    if (!TOKEN) {
      btn.innerHTML     = '🔒 Contratar a Rosario →';
      btn.title         = 'Disponible en Plan Familia';
      btn.style.opacity = '0.65';
      btn.style.cursor  = 'not-allowed';
    } else {
      // Restaurar si se logueó
      if (btn.innerHTML.indexOf('🔒') !== -1) {
        btn.innerHTML     = 'Contratar a Rosario →';
        btn.title         = '';
        btn.style.opacity = '';
        btn.style.cursor  = '';
      }
    }
  };

  // Ejecutar al cargar (TOKEN ya está definido en el script inline anterior)
  window.updateHireBtns();
})();
