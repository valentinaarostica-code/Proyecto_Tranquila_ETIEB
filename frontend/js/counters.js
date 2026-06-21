(function () {
  function easeOutQuad(t) { return 1 - (1 - t) * (1 - t); }

  function animateCounter(el) {
    const target   = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0');
    const duration = 1500;
    const start    = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value    = easeOutQuad(progress) * target;
      el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.floor(value);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = decimals > 0 ? target.toFixed(decimals) : Math.round(target);
    }
    requestAnimationFrame(step);
  }

  window.startCounters = function () {
    document.querySelectorAll('[data-count]').forEach(animateCounter);
  };

  // Arrancar al cargar la página (home es la sección inicial)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.startCounters);
  } else {
    // Pequeño delay para que la animación de entrada del hero termine primero
    setTimeout(window.startCounters, 400);
  }
})();
