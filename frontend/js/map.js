(function () {
  const CUIDADORES = [
    { lat: -33.4267, lng: -70.6103, nombre: 'Rosario F.',   rating: 4.8, tarifa: 6000, comuna: 'Providencia'     },
    { lat: -33.4200, lng: -70.5950, nombre: 'Carmen L.',    rating: 4.9, tarifa: 7000, comuna: 'Las Condes'      },
    { lat: -33.4560, lng: -70.5980, nombre: 'Patricia M.',  rating: 4.7, tarifa: 5500, comuna: 'Ñuñoa'           },
    { lat: -33.4372, lng: -70.6506, nombre: 'Ana G.',       rating: 4.6, tarifa: 5000, comuna: 'Santiago Centro'  },
    { lat: -33.5100, lng: -70.7600, nombre: 'Mónica R.',    rating: 4.8, tarifa: 5500, comuna: 'Maipú'           },
    { lat: -33.5200, lng: -70.5900, nombre: 'Luisa V.',     rating: 4.9, tarifa: 6500, comuna: 'La Florida'      },
    { lat: -33.3900, lng: -70.5700, nombre: 'Sandra P.',    rating: 5.0, tarifa: 8000, comuna: 'Vitacura'        },
    { lat: -33.4950, lng: -70.6450, nombre: 'Gloria T.',    rating: 4.7, tarifa: 5500, comuna: 'San Miguel'      },
    { lat: -33.4800, lng: -70.6000, nombre: 'Isabel C.',    rating: 4.8, tarifa: 6000, comuna: 'Macul'           },
    { lat: -33.4400, lng: -70.7800, nombre: 'Teresa N.',    rating: 4.6, tarifa: 5000, comuna: 'Pudahuel'        },
    { lat: -33.4300, lng: -70.6200, nombre: 'Verónica H.',  rating: 4.9, tarifa: 6500, comuna: 'Providencia'     },
    { lat: -33.4100, lng: -70.5800, nombre: 'Silvia A.',    rating: 4.7, tarifa: 7000, comuna: 'Las Condes'      },
    { lat: -33.4650, lng: -70.6100, nombre: 'María J.',     rating: 4.8, tarifa: 5800, comuna: 'Ñuñoa'           },
    { lat: -33.5350, lng: -70.5800, nombre: 'Elena B.',     rating: 4.6, tarifa: 5500, comuna: 'La Florida'      },
    { lat: -33.4500, lng: -70.6600, nombre: 'Rosa Q.',      rating: 4.9, tarifa: 6000, comuna: 'Santiago Centro'  }
  ];

  let map     = null;
  let markers = [];

  function fmt(n) {
    return '$' + n.toLocaleString('es-CL') + '/hr';
  }

  function popupHtml(c) {
    return `<div style="font-family:system-ui;min-width:160px;padding:.2rem 0">
      <div style="font-weight:700;font-size:.9rem;margin-bottom:.3rem">${c.nombre} ⭐ ${c.rating}</div>
      <div style="font-size:.78rem;color:#5a5a5a;margin-bottom:.25rem">📍 ${c.comuna}</div>
      <div style="font-size:.85rem;font-weight:600;color:#185FA5;margin-bottom:.65rem">${fmt(c.tarifa)}</div>
      <button onclick="window._trqIrCatalogo()"
        style="background:#185FA5;color:#fff;border:none;padding:.4rem .9rem;
               border-radius:999px;font-size:.75rem;font-weight:600;cursor:pointer;width:100%">
        Ver perfil →
      </button>
    </div>`;
  }

  function initMap() {
    if (map) { map.invalidateSize(); return; }

    map = L.map('map').setView([-33.4489, -70.6693], 11);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18
    }).addTo(map);

    CUIDADORES.forEach(function (c) {
      const m = L.marker([c.lat, c.lng]);
      m.bindPopup(popupHtml(c), { maxWidth: 200 });
      m._comunaData = c.comuna;
      m.addTo(map);
      markers.push(m);
    });

    // Corregir tamaño luego de que el contenedor sea visible
    setTimeout(function () { map.invalidateSize(); }, 150);
  }

  // Llamada desde el popup (onclick inline)
  window._trqIrCatalogo = function () {
    if (typeof go === 'function') go('catalogo');
  };

  // Filtro por comuna (el filtro de horario es visual — los marcadores no tienen horario hardcodeado)
  window.filtrarMapa = function () {
    var comunaFiltro = document.getElementById('mapComuna').value;
    markers.forEach(function (m) {
      var visible = !comunaFiltro || m._comunaData === comunaFiltro;
      m.setOpacity(visible ? 1 : 0);
    });
  };

  // Inicializar el mapa cuando #map entra en la vista del scroll de #home
  function observarMapa() {
    var mapDiv  = document.getElementById('map');
    var homeEl  = document.getElementById('home');
    if (!mapDiv || !homeEl) return;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          initMap();
          obs.unobserve(entry.target);
        }
      });
    }, { root: homeEl, threshold: 0.1 });

    obs.observe(mapDiv);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observarMapa);
  } else {
    observarMapa();
  }
})();
