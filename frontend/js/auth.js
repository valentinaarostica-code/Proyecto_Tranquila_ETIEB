/* Helpers de autenticación — compartido por login.html, panel-familia.html, portal-cuidador.html */
(function () {
  var K = {
    token:   'tranquila_token',
    rol:     'tranquila_rol',
    nombre:  'tranquila_nombre',
    esAdmin: 'tranquila_esAdmin',
  };

  window.Auth = {
    getToken:   function () { return localStorage.getItem(K.token);   },
    getRol:     function () { return localStorage.getItem(K.rol);     },
    getNombre:  function () { return localStorage.getItem(K.nombre);  },
    isAdmin:    function () { return localStorage.getItem(K.esAdmin) === 'true'; },
    isLoggedIn: function () { return !!this.getToken(); },

    save: function (token, rol, nombre, esAdmin) {
      localStorage.setItem(K.token,   token);
      localStorage.setItem(K.rol,     String(rol));
      localStorage.setItem(K.nombre,  nombre);
      localStorage.setItem(K.esAdmin, String(esAdmin));
    },

    clear: function () {
      Object.values(K).forEach(function (k) { localStorage.removeItem(k); });
    },

    // Redirige a login si el rol no coincide; devuelve false si falla
    requireRole: function (rolRequerido) {
      if (!this.isLoggedIn()) {
        window.location.href = '/login.html';
        return false;
      }
      if (this.getRol() !== rolRequerido) {
        window.location.href = '/login.html';
        return false;
      }
      return true;
    },

    logout: function () {
      this.clear();
      window.location.href = '/login.html';
    },

    // Oculta elementos [data-solo-admin] si el usuario no es administrador
    aplicarPermisos: function (esAdmin) {
      document.querySelectorAll('[data-solo-admin]').forEach(function (el) {
        el.style.display = esAdmin ? '' : 'none';
      });
    },
  };
})();
