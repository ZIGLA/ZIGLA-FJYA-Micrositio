/* Arma el contenido del sitio a partir de datos.js. No hace falta editar este archivo. */
(function () {
  'use strict';
  var D = window.SITIO || {};

  // ---------- utilidades ----------
  function h(tag, attrs) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else e.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var kids = [].concat(arguments[i]);
      for (var j = 0; j < kids.length; j++) {
        var c = kids[j];
        if (c === null || c === undefined || c === false) continue;
        e.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
      }
    }
    return e;
  }
  function $(sel) { return document.querySelector(sel); }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function fecha(iso, conDia) {
    if (!iso) return '';
    var p = iso.split('-').map(Number);
    var opt = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' };
    if (conDia) opt.weekday = 'long';
    return cap(new Intl.DateTimeFormat('es-MX', opt).format(new Date(Date.UTC(p[0], p[1] - 1, p[2]))));
  }
  function hoyISO() {
    try { return new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Mexico_City' }); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }
  function esUrlSegura(u) {
    return typeof u === 'string' && /^(https:\/\/|documentos\/|materiales\/|\.\/|mailto:)/i.test(u);
  }

  // ---------- documentación ----------
  var cd = $('#lista-documentos');
  (D.documentos || []).forEach(function (d) {
    var meta = [h('span', { class: 'chip chip-verde', text: d.formato || 'Archivo' })];
    if (d.paginas) meta.push(h('span', { class: 'chip', text: d.paginas + ' páginas' }));
    if (d.tamano) meta.push(h('span', { class: 'chip chip-gris', text: d.tamano }));
    if (d.fecha) meta.push(h('span', { class: 'chip chip-gris', text: 'Versión del ' + fecha(d.fecha) }));
    var acc = h('div', { class: 'doc-acc' },
      h('a', { class: 'boton', href: d.archivo, download: '' }, 'Descargar ' + (d.formato || '')),
      h('a', { class: 'boton boton-sec', href: d.archivo, target: '_blank', rel: 'noopener' }, 'Abrir en una pestaña')
    );
    cd.appendChild(h('article', { class: 'doc' },
      h('div', { class: 'doc-ico', 'aria-hidden': 'true', text: d.formato || '' }),
      h('div', {}, h('h3', { text: d.titulo }), h('p', { text: d.descripcion }), h('div', { class: 'doc-meta' }, meta)),
      acc
    ));
  });
  var lc = $('#lista-contenido');
  (D.contenidoDocumentacion || []).forEach(function (it) {
    lc.appendChild(h('li', {}, h('b', { text: it[0] + '. ' }), it[1]));
  });
  if (!(D.contenidoDocumentacion || []).length) $('#contenido-doc').hidden = true;

  // ---------- tableros ----------
  var lt = $('#lista-tableros');
  (D.tableros || []).forEach(function (t, i) {
    var privado = /privado/i.test(t.nombre);
    var cab = h('div', { class: 'tab-cab' },
      h('h3', { text: t.nombre }),
      h('span', { class: 'chip ' + (privado ? 'chip-azul' : 'chip-verde'), text: t.paginas + ' páginas' })
    );
    var lista = h('ul', {}, (t.incluye || []).map(function (x) { return h('li', { text: x }); }));
    var ct = t.contacto || {};
    var correoValido = typeof ct.correo === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ct.correo);
    var boton;
    if (correoValido) {
      var asunto = ct.asunto ? '?subject=' + encodeURIComponent(ct.asunto) : '';
      boton = h('a', { class: 'boton', href: 'mailto:' + ct.correo + asunto }, ct.boton || 'Solicitar el tablero');
    } else if (esUrlSegura(t.enlace) && t.enlace) {
      boton = h('a', { class: 'boton', href: t.enlace, target: '_blank', rel: 'noopener' }, 'Abrir tablero');
    } else {
      boton = h('span', { class: 'boton boton-off', 'aria-disabled': 'true' }, 'Enlace próximamente');
    }
    lt.appendChild(h('article', { class: 'tab' + (privado ? ' priv' : '') }, cab,
      h('p', { text: t.descripcion }), lista,
      h('div', { class: 'tab-pie' }, boton,
        correoValido ? h('p', { class: 'acceso-txt' }, 'Correo: ', h('a', { href: 'mailto:' + ct.correo, text: ct.correo })) : null,
        t.acceso ? h('p', { class: 'acceso-txt', text: t.acceso }) : null)
    ));
  });

  // ---------- clases ----------
  var lcl = $('#lista-clases');
  var hoy = hoyISO();
  function estado(c) {
    var tiene = c.video && c.video.id;
    if (c.fecha > hoy) return ['Próxima', 'chip-ambar'];
    if (c.fecha === hoy && !tiene) return ['Hoy', 'chip-ambar'];
    if (tiene) return ['Grabación disponible', 'chip-verde'];
    return ['Grabación próximamente', 'chip-gris'];
  }
  function reproductor(c) {
    var v = c.video || {};
    var src = '', abrir = '';
    if (v.id && /^[A-Za-z0-9_-]+$/.test(v.id)) {
      if (v.tipo === 'drive') { src = 'https://drive.google.com/file/d/' + v.id + '/preview'; abrir = 'https://drive.google.com/file/d/' + v.id + '/view'; }
      else if (v.tipo === 'youtube') { src = 'https://www.youtube-nocookie.com/embed/' + v.id; abrir = 'https://www.youtube.com/watch?v=' + v.id; }
    }
    if (src) {
      return h('div', {}, h('div', { class: 'video' }, h('iframe', { src: src, title: 'Grabación: ' + c.titulo, loading: 'lazy', allow: 'fullscreen', allowfullscreen: '' })),
        h('a', { class: 'video-enlace', href: abrir, target: '_blank', rel: 'noopener', text: 'Abrir la grabación en una pestaña nueva' }));
    }
    var play = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    play.setAttribute('viewBox', '0 0 24 24'); play.setAttribute('fill', 'none'); play.setAttribute('aria-hidden', 'true');
    var circ = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circ.setAttribute('cx', '12'); circ.setAttribute('cy', '12'); circ.setAttribute('r', '10.5'); circ.setAttribute('stroke', '#fff'); circ.setAttribute('stroke-width', '1.5');
    var tri = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    tri.setAttribute('d', 'M10 8.5v7l5.5-3.5z'); tri.setAttribute('fill', '#fff');
    play.appendChild(circ); play.appendChild(tri);
    return h('div', { class: 'video video-vacio' }, play, h('span', { text: c.fecha > hoy ? 'La grabación estará disponible después de la clase.' : 'La grabación se publicará próximamente.' }));
  }
  (D.clases || []).slice().sort(function (a, b) { return a.fecha < b.fecha ? -1 : 1; }).forEach(function (c) {
    var e = estado(c);
    var dl = h('dl', {});
    if (c.publico) { dl.appendChild(h('dt', { text: 'Dirigida a' })); dl.appendChild(h('dd', { text: c.publico })); }
    if (c.horario) { dl.appendChild(h('dt', { text: 'Horario' })); dl.appendChild(h('dd', { text: c.horario })); }
    var mats = (c.materiales || []).filter(function (m) { return m && m.nombre && esUrlSegura(m.enlace); });
    if (mats.length) {
      dl.appendChild(h('dt', { text: 'Materiales' }));
      dl.appendChild(h('dd', {}, h('ul', { class: 'clase-mats' }, mats.map(function (m) {
        return h('li', {}, h('a', { href: m.enlace, target: '_blank', rel: 'noopener', text: m.nombre }));
      }))));
    }
    lcl.appendChild(h('article', { class: 'clase' },
      h('div', {},
        h('p', { class: 'clase-fecha', text: fecha(c.fecha, true) }),
        h('h3', { text: c.titulo }),
        h('span', { class: 'chip ' + e[1], text: e[0] }),
        dl),
      reproductor(c)));
  });

  // ---------- mantenimiento ----------
  var lm = $('#lista-mantenimiento');
  (D.mantenimiento || []).forEach(function (m) {
    lm.appendChild(h('article', { class: 'mant-it' }, h('h3', { text: m.titulo }), h('p', { text: m.texto })));
  });

  // ---------- contacto ----------
  var cc = $('#caja-contacto');
  var ct = D.contacto || {};
  if (ct.texto) cc.appendChild(h('p', { text: ct.texto }));
  if (ct.correo) cc.appendChild(h('p', {}, 'Correo: ', h('a', { class: 'dato', href: 'mailto:' + ct.correo, text: ct.correo })));
  if (ct.telefono) cc.appendChild(h('p', {}, 'Teléfono: ', h('span', { class: 'dato', text: ct.telefono })));
  if (!ct.correo && !ct.telefono) cc.appendChild(h('p', { class: 'nota', text: 'Los datos de contacto se publicarán próximamente.' }));

  // ---------- pie ----------
  var fa = $('#fecha-actualizado');
  if (fa) fa.textContent = fecha(D.actualizado);

  // ---------- menú en pantallas chicas ----------
  var btn = $('.menu-btn'), menu = $('#menu');
  btn.addEventListener('click', function () {
    var abierto = menu.classList.toggle('abierto');
    btn.setAttribute('aria-expanded', abierto ? 'true' : 'false');
  });
  menu.addEventListener('click', function (ev) {
    if (ev.target.tagName === 'A') { menu.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && menu.classList.contains('abierto')) { menu.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
  });

  // ---------- resaltar la sección visible en el menú ----------
  if ('IntersectionObserver' in window) {
    var enlaces = {};
    [].forEach.call(document.querySelectorAll('.menu a'), function (a) { enlaces[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          Object.keys(enlaces).forEach(function (k) { enlaces[k].classList.toggle('activo', k === en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(enlaces).forEach(function (k) { var s = document.getElementById(k); if (s) io.observe(s); });
  }
})();
