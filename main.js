/* Restaurant Ci · tiny enhancements (no deps) */
(function () {
  'use strict';
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Current year */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Today's hours */
  var todayEl = document.querySelector('[data-today]');
  if (todayEl) {
    var d = new Date().getDay(); // 0 Sun ... 2 Tue
    todayEl.textContent = d === 2 ? 'Hoy cerrado' : '08:00 — 24:00';
  }

  /* Mark reveal targets */
  var revealSelector = '.lede, .product__head, .product figure, .product__note, .menu__head, .menu__col, .room__head, .place__text, .place__map, .reserve';
  document.querySelectorAll(revealSelector).forEach(function (el) {
    el.setAttribute('data-reveal', '');
  });

  /* IntersectionObserver fade-in */
  if (!reduced && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('in'); });
  }

  /* Subtle parallax on tagged figures + fire background */
  if (!reduced) {
    var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    var fireBg = document.querySelector('.fire__bg');
    var ticking = false;
    function update() {
      var vh = window.innerHeight;
      parallaxEls.forEach(function (el) {
        var r = el.getBoundingClientRect();
        var center = r.top + r.height / 2 - vh / 2;
        var k = parseFloat(el.getAttribute('data-parallax')) || 0.08;
        el.style.transform = 'translateY(' + (-center * k).toFixed(1) + 'px)';
      });
      if (fireBg) {
        var fr = fireBg.parentElement.getBoundingClientRect();
        var p = Math.max(-1, Math.min(1, (fr.top + fr.height / 2 - vh / 2) / vh));
        fireBg.style.transform = 'translateY(' + (p * 40).toFixed(1) + 'px) scale(1.08)';
      }
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  /* Reserve form → opens mail client with the booking pre-written */
  var form = document.getElementById('reserve-form');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var data = new FormData(form);
      var nombre = (data.get('nombre') || '').toString().trim();
      var fecha = (data.get('fecha') || '').toString();
      var hora = (data.get('hora') || '').toString();
      var pax = (data.get('comensales') || '').toString();
      var tel = (data.get('telefono') || '').toString().trim();
      var nota = (data.get('nota') || '').toString().trim();

      if (!nombre || !fecha || !hora || !pax || !tel) {
        form.reportValidity();
        return;
      }
      var subject = 'Reserva · ' + nombre + ' · ' + fecha + ' ' + hora + ' · ' + pax + ' pax';
      var body = [
        'Hola,',
        '',
        'Quisiera reservar mesa en Restaurant Ci:',
        '',
        'Nombre: ' + nombre,
        'Fecha: ' + fecha,
        'Hora:  ' + hora,
        'Comensales: ' + pax,
        'Teléfono: ' + tel,
        nota ? 'Nota: ' + nota : '',
        '',
        'Gracias.'
      ].filter(Boolean).join('\n');

      window.location.href =
        'mailto:sanesgallego@telefonica.net' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      form.setAttribute('data-sent', '1');
      var btn = form.querySelector('button');
      if (btn) btn.firstChild.textContent = 'Abriendo correo… ';
    });
  }
})();
