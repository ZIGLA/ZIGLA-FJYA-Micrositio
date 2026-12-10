/* Arma el contenido del sitio a partir de datos.js. No hace falta editar este archivo. */
(function () {
  'use strict';
  var D = window.SITIO || {};
  var NS = 'http://www.w3.org/2000/svg';
  var reducir = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  document.documentElement.classList.add('js');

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
  function ico(nombre) {
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('class', 'ico');
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('focusable', 'false');
    var u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#i-' + nombre);
    s.appendChild(u);
    return s;
  }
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
  function esCorreo(c) { return typeof c === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c); }
  function vaciar(el) { if (!el) return null; el.textContent = ''; el.removeAttribute('aria-busy'); return el; }
  function externo(texto, href, clase, conIcono) {
    return h('a', { class: clase, href: href, target: '_blank', rel: 'noopener' },
      texto, conIcono === false ? null : ico('externo'), h('span', { class: 'sr', text: ' (se abre en una pestaña nueva)' }));
  }
  var paraRevelar = [];
  function rev(nodo) { paraRevelar.push(nodo); return nodo; }

  // ---------- portada: acciones principales ----------
  var cta = $('#hero-cta');
  var abierto = (D.tableros || []).filter(function (t) { return t.enlace && esUrlSegura(t.enlace); })[0];
  var docPrincipal = (D.documentos || [])[0];
  if (abierto) cta.appendChild(externo('Abrir el tablero', abierto.enlace, 'boton boton-verde'));
  function enDrive(u) { return typeof u === 'string' && /^https:\/\/(drive|docs)\.google\.com\//i.test(u); }
  if (docPrincipal) {
    if (enDrive(docPrincipal.archivo)) cta.appendChild(externo('Ver la documentación', docPrincipal.archivo, 'boton boton-sec', true));
    else cta.appendChild(h('a', { class: 'boton boton-sec', href: docPrincipal.archivo, download: '' }, ico('descargar'), 'Descargar la documentación'));
  }

  // ---------- documentación ----------
  var cd = vaciar($('#lista-documentos'));
  (D.documentos || []).forEach(function (d) {
    var meta = [h('span', { class: 'chip chip-verde', text: d.formato || 'Archivo' })];
    if (d.paginas) meta.push(h('span', { class: 'chip', text: d.paginas + ' páginas' }));
    if (d.tamano) meta.push(h('span', { class: 'chip chip-gris', text: d.tamano }));
    if (d.fecha) meta.push(h('span', { class: 'chip chip-gris' }, ico('calendario'), 'Versión del ' + fecha(d.fecha)));
    // Los documentos viven en Drive (acceso solo para cuentas de FJYA); el sitio solo guarda el enlace.
    var acc = enDrive(d.archivo)
      ? h('div', { class: 'doc-acc' },
          externo('Abrir en Drive', d.archivo, 'boton', true),
          d.nota ? h('p', { class: 'acceso-txt', text: d.nota }) : null)
      : h('div', { class: 'doc-acc' },
          h('a', { class: 'boton', href: d.archivo, download: '' }, ico('descargar'), 'Descargar ' + (d.formato || '')),
          h('a', { class: 'boton boton-sec', href: d.archivo, target: '_blank', rel: 'noopener' }, 'Abrir en una pestaña', h('span', { class: 'sr', text: ' (se abre en una pestaña nueva)' })));
    cd.appendChild(rev(h('article', { class: 'doc' },
      h('div', { class: 'doc-ico', 'aria-hidden': 'true' }, ico('doc'), d.formato || ''),
      h('div', {}, h('h3', { text: d.titulo }), h('p', { text: d.descripcion }), h('div', { class: 'doc-meta' }, meta)),
      acc
    )));
  });
  var lc = $('#lista-contenido');
  (D.contenidoDocumentacion || []).forEach(function (it) {
    lc.appendChild(h('li', {}, h('b', { text: it[0] }), it[1]));
  });
  if (!(D.contenidoDocumentacion || []).length) $('#contenido-doc').hidden = true;

  // ---------- tableros ----------
  var lt = vaciar($('#lista-tableros'));
  (D.tableros || []).forEach(function (t) {
    var privado = t.etiqueta === 'restringido' || /privado/i.test(t.nombre);
    var estado = h('div', { class: 'tab-estado' },
      privado ? h('span', { class: 'chip chip-azul' }, ico('candado'), 'Uso restringido') : h('span', { class: 'chip chip-verde' }, ico('globo'), 'Acceso abierto'),
      h('span', { class: 'chip chip-gris' }, ico('tablero'), t.paginas + ' páginas'));
    var lista = h('ul', {}, (t.incluye || []).map(function (x) { return h('li', {}, ico('check'), h('span', { text: x })); }));
    var ct = t.contacto || {};
    var boton;
    if (esCorreo(ct.correo)) {
      var asunto = ct.asunto ? '?subject=' + encodeURIComponent(ct.asunto) : '';
      boton = h('a', { class: 'boton', href: 'mailto:' + ct.correo + asunto }, ico('correo'), ct.boton || 'Solicitar el tablero');
    } else if (t.enlace && esUrlSegura(t.enlace)) {
      boton = externo('Abrir tablero', t.enlace, 'boton boton-verde');
    } else {
      boton = h('span', { class: 'boton boton-off', 'aria-disabled': 'true' }, 'Enlace próximamente');
    }
    lt.appendChild(rev(h('article', { class: 'tab' + (privado ? ' priv' : '') },
      estado, h('h3', { text: t.nombre }), h('p', { text: t.descripcion }), lista,
      h('div', { class: 'tab-pie' }, boton,
        esCorreo(ct.correo) ? h('p', { class: 'acceso-txt' }, 'Correo: ', h('a', { href: 'mailto:' + ct.correo, text: ct.correo })) : null,
        t.acceso ? h('p', { class: 'acceso-txt', text: t.acceso }) : null)
    )));
  });

  // ---------- clases ----------
  var lcl = vaciar($('#lista-clases'));
  var hoy = hoyISO();
  function estadoClase(c) {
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
      return h('div', {},
        h('div', { class: 'video' }, h('iframe', { src: src, title: 'Grabación: ' + c.titulo, loading: 'lazy', allow: 'fullscreen', allowfullscreen: '' })),
        externo('Abrir la grabación en una pestaña nueva', abrir, 'video-enlace'));
    }
    return h('div', { class: 'video video-vacio' }, ico('play'),
      h('span', { text: c.fecha > hoy ? 'La grabación estará disponible después de la clase.' : 'La grabación se publicará próximamente.' }));
  }
  (D.clases || []).slice().sort(function (a, b) { return a.fecha < b.fecha ? -1 : 1; }).forEach(function (c) {
    var e = estadoClase(c);
    var meta = h('ul', { class: 'meta' });
    if (c.publico) meta.appendChild(h('li', {}, ico('personas'), h('span', {}, h('b', { text: 'Dirigida a: ' }), c.publico)));
    if (c.horario) meta.appendChild(h('li', {}, ico('reloj'), h('span', { text: c.horario })));
    var mats = (c.materiales || []).filter(function (m) { return m && m.nombre && esUrlSegura(m.enlace); });
    var bloqueMats = mats.length ? [
      h('p', { class: 'meta-tit', text: 'Materiales' }),
      h('ul', { class: 'clase-mats' }, mats.map(function (m) { return h('li', {}, externo(m.nombre, m.enlace, '', true)); }))
    ] : null;
    lcl.appendChild(rev(h('article', { class: 'clase' },
      h('div', {},
        h('p', { class: 'clase-fecha' }, ico('calendario'), h('time', { datetime: c.fecha, text: fecha(c.fecha, true) })),
        h('h3', { text: c.titulo }),
        h('span', { class: 'chip ' + e[1], text: e[0] }),
        meta, bloqueMats),
      reproductor(c))));
  });

  // ---------- mantenimiento ----------
  var lm = $('#lista-mantenimiento');
  var colores = { refresh: 'ico-verde', alerta: 'ico-lima', base: 'ico-azul' };
  (D.mantenimiento || []).forEach(function (m) {
    var nombre = m.icono || 'refresh';
    lm.appendChild(rev(h('article', { class: 'mant-it' },
      h('span', { class: 'mant-ico ' + (colores[nombre] || 'ico-azul'), 'aria-hidden': 'true' }, ico(nombre)),
      h('h3', { text: m.titulo }), h('p', { text: m.texto }))));
  });

  // ---------- preguntas frecuentes ----------
  var lp = $('#lista-preguntas');
  (D.preguntas || []).forEach(function (q) {
    lp.appendChild(h('details', {},
      h('summary', {}, h('span', { text: q.p }), ico('chevron')),
      h('div', { class: 'resp' }, h('p', { text: q.r, style: 'margin:0' }))));
  });
  if (!(D.preguntas || []).length) lp.hidden = true;

  // ---------- contacto ----------
  var cc = $('#caja-contacto');
  var ct = D.contacto || {};
  var priv = (D.tableros || []).filter(function (t) { return t.contacto && esCorreo(t.contacto.correo); })[0];
  cc.appendChild(h('span', { class: 'cont-ico', 'aria-hidden': 'true' }, ico('correo')));
  var hayContacto = esCorreo(ct.correo) || !!ct.telefono;
  cc.appendChild(h('h3', { text: hayContacto ? (ct.titulo || '¿Necesita ayuda?') : (priv ? 'Solicitar el tablero Privado' : '¿Necesita ayuda?') }));
  if (hayContacto) {
    if (ct.texto) cc.appendChild(h('p', { text: ct.texto }));
    if (esCorreo(ct.correo)) cc.appendChild(h('a', { class: 'boton boton-claro', href: 'mailto:' + ct.correo }, ico('correo'), 'Escribir un correo'));
    if (ct.telefono) cc.appendChild(h('p', { style: 'margin:16px 0 0' }, 'Teléfono: ', h('span', { class: 'dato', text: ct.telefono })));
  } else if (priv) {
    cc.appendChild(h('p', { text: 'El tablero Privado se entrega como archivo para uso local. Para solicitarlo, escriba a ' + priv.contacto.correo + '.' }));
    cc.appendChild(h('a', { class: 'boton boton-claro', href: 'mailto:' + priv.contacto.correo + (priv.contacto.asunto ? '?subject=' + encodeURIComponent(priv.contacto.asunto) : '') }, ico('correo'), 'Escribir un correo'));
  } else {
    cc.appendChild(h('p', { text: 'Los datos de contacto se publicarán próximamente.' }));
  }

  // ---------- pie ----------
  var fa = $('#fecha-actualizado');
  if (fa) fa.textContent = fecha(D.actualizado);

  // ---------- aparición suave al desplazarse ----------
  // Solo se animan las tarjetas que están debajo del primer pantallazo; lo que se ve al cargar nunca se oculta.
  // La revisión se hace en cada desplazamiento (sin depender de observadores) para que nada quede invisible.
  var pendientes = [];
  function revelarVisibles() {
    if (!pendientes.length) return;
    var limite = window.innerHeight * 0.94;
    pendientes = pendientes.filter(function (n) {
      if (n.getBoundingClientRect().top < limite) { n.classList.add('vis'); return false; }
      return true;
    });
  }
  if (!reducir) {
    paraRevelar.forEach(function (n, i) {
      if (n.getBoundingClientRect().top > window.innerHeight * 0.94) {
        n.classList.add('rev');
        n.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
        pendientes.push(n);
      }
    });
    window.addEventListener('scroll', revelarVisibles, { passive: true });
    window.addEventListener('resize', revelarVisibles);
    window.addEventListener('load', revelarVisibles);
    window.addEventListener('hashchange', revelarVisibles);
  }

  // ---------- menú en pantallas chicas ----------
  var btn = $('.menu-btn'), menu = $('#menu');
  function cerrarMenu() { menu.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); }
  btn.addEventListener('click', function () {
    var abierto = menu.classList.toggle('abierto');
    btn.setAttribute('aria-expanded', abierto ? 'true' : 'false');
  });
  menu.addEventListener('click', function (ev) { if (ev.target.closest('a')) cerrarMenu(); });
  document.addEventListener('click', function (ev) {
    if (menu.classList.contains('abierto') && !ev.target.closest('.cabecera')) cerrarMenu();
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && menu.classList.contains('abierto')) { cerrarMenu(); btn.focus(); }
  });

  // ---------- cabecera con sombra y botón para volver arriba ----------
  // El botón de volver arriba aparece solo al subir, para no tapar el contenido mientras se lee hacia abajo.
  var cab = $('#cabecera'), arriba = $('#arriba'), esperando = false, ultimoY = 0;
  function alDesplazar() {
    esperando = false;
    var y = window.pageYOffset || document.documentElement.scrollTop;
    cab.classList.toggle('scrolled', y > 8);
    if (y < 700) arriba.hidden = true;
    else if (y < ultimoY - 4) arriba.hidden = false;
    else if (y > ultimoY + 4) arriba.hidden = true;
    ultimoY = y;
  }
  window.addEventListener('scroll', function () {
    if (!esperando) { esperando = true; window.requestAnimationFrame(alDesplazar); }
  }, { passive: true });
  arriba.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reducir ? 'auto' : 'smooth' });
    var m = $('#contenido'); if (m) m.focus({ preventScroll: true });
  });
  alDesplazar();

  // ---------- resaltar la sección visible en el menú ----------
  if ('IntersectionObserver' in window) {
    var enlaces = {};
    [].forEach.call(document.querySelectorAll('.menu a'), function (a) { enlaces[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          Object.keys(enlaces).forEach(function (k) {
            var activo = k === en.target.id;
            enlaces[k].classList.toggle('activo', activo);
            if (activo) enlaces[k].setAttribute('aria-current', 'true'); else enlaces[k].removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(enlaces).forEach(function (k) { var s = document.getElementById(k); if (s) io.observe(s); });
  }
})();
