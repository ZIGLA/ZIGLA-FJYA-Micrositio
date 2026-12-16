/* Arma el sitio a partir de datos.js. No hace falta editar este archivo. */
(function () {
  'use strict';
  var D = window.SITIO || {};
  var E = D.enlaces || {};
  var NS = 'http://www.w3.org/2000/svg';
  var TITULO_SITIO = 'Tablero de control · Fundación Justicia y Amor';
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
  function esUrlSegura(u) { return typeof u === 'string' && /^(https:\/\/|mailto:)/i.test(u); }
  function esCorreo(c) { return typeof c === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c); }
  function enDrive(u) { return typeof u === 'string' && /^https:\/\/(drive|docs)\.google\.com\//i.test(u); }
  function mailto(correo, asunto) { return 'mailto:' + correo + (asunto ? '?subject=' + encodeURIComponent(asunto) : ''); }
  function externo(texto, href, clase, conIcono) {
    return h('a', { class: clase, href: href, target: '_blank', rel: 'noopener' },
      texto, conIcono === false ? null : ico('externo'), h('span', { class: 'sr', text: ' (se abre en una pestaña nueva)' }));
  }
  function boton(texto, clase) {
    return h('span', { class: 'boton boton-off' + (clase ? ' ' + clase : ''), 'aria-disabled': 'true', text: texto });
  }

  // Aparición suave: solo se animan las tarjetas que están debajo del primer pantallazo.
  var paraRevelar = [], pendientes = [];
  function rev(nodo) { paraRevelar.push(nodo); return nodo; }
  function revelarVisibles() {
    if (!pendientes.length) return;
    var limite = window.innerHeight * 0.94;
    pendientes = pendientes.filter(function (n) {
      if (n.getBoundingClientRect().top < limite) { n.classList.add('vis'); return false; }
      return true;
    });
  }
  function prepararRevelado() {
    pendientes = [];
    if (!reducir) {
      paraRevelar.forEach(function (n, i) {
        if (n.getBoundingClientRect().top > window.innerHeight * 0.94) {
          n.classList.add('rev');
          n.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
          pendientes.push(n);
        }
      });
    }
    paraRevelar = [];
  }

  // ---------- piezas reutilizables ----------
  function tarjetaDocumento(d) {
    var meta = [h('span', { class: 'chip chip-verde', text: d.formato || 'Archivo' })];
    if (d.paginas) meta.push(h('span', { class: 'chip', text: d.paginas + ' páginas' }));
    if (d.tamano) meta.push(h('span', { class: 'chip chip-gris', text: d.tamano }));
    if (d.fecha) meta.push(h('span', { class: 'chip chip-gris' }, ico('calendario'), 'Versión del ' + fecha(d.fecha)));
    var acc;
    if (esUrlSegura(d.archivo)) {
      acc = h('div', { class: 'doc-acc' },
        externo(enDrive(d.archivo) ? 'Abrir en Drive' : 'Abrir', d.archivo, 'boton', true),
        enDrive(d.archivo) ? h('p', { class: 'acceso-txt', text: d.nota || D.notaDrive || '' }) : null);
    } else {
      acc = h('div', { class: 'doc-acc' }, boton('Próximamente'),
        h('p', { class: 'acceso-txt', text: 'Se publicará aquí cuando esté listo.' }));
    }
    return rev(h('article', { class: 'doc' },
      h('div', { class: 'doc-ico', 'aria-hidden': 'true' }, ico('doc'), d.formato || ''),
      h('div', {}, h('h3', { text: d.titulo }), h('p', { text: d.descripcion }), h('div', { class: 'doc-meta' }, meta)),
      acc));
  }

  function detalleContenido(d) {
    var ol = h('ol', {}, d.contiene.map(function (it) { return h('li', {}, h('b', { text: it[0] }), it[1]); }));
    return h('details', { class: 'contenido' },
      h('summary', {}, h('span', { text: 'Qué contiene este documento' }), ico('chevron')), ol);
  }

  function tarjetaTablero(t) {
    var privado = t.etiqueta === 'restringido' || /privado/i.test(t.nombre);
    var estado = h('div', { class: 'tab-estado' },
      h('span', { class: 'chip chip-azul' }, ico(privado ? 'candado' : 'globo'), t.version || (privado ? 'Uso restringido' : 'Acceso abierto')),
      h('span', { class: 'chip chip-gris' }, ico('tablero'), t.paginas + ' páginas'));
    var lista = h('ul', {}, (t.incluye || []).map(function (x) { return h('li', {}, ico('check'), h('span', { text: x })); }));
    var ct = t.contacto || {};
    var pie = [];
    var corte = (privado && t.copiaVigenteCorte)
      ? h('p', { class: 'corte' }, ico('calendario'), h('span', {}, h('b', { text: 'Fecha de corte de la copia vigente: ' }), fecha(t.copiaVigenteCorte)))
      : null;
    if (privado && esUrlSegura(t.copiaVigente)) {
      // Con la copia vigente en Drive: el botón principal la abre y el correo queda para pedir acceso.
      pie.push(externo('Ir a la copia vigente', t.copiaVigente, 'boton', true), corte);
      if (esCorreo(ct.correo)) pie.push(h('a', { class: 'boton boton-sec', href: mailto(ct.correo, ct.asunto) }, ico('correo'), ct.botonAcceso || 'Pedir acceso por correo'));
    } else if (esCorreo(ct.correo)) {
      // Sin enlace a la copia vigente: se avisa que se publicará y el botón abre un correo.
      if (privado) pie.push(corte || h('p', { class: 'acceso-txt', text: 'El enlace a la copia vigente y su fecha de corte se publican aquí cuando la administración los comparta.' }));
      pie.push(h('a', { class: 'boton', href: mailto(ct.correo, ct.asunto) }, ico('correo'), ct.boton || 'Solicitar el tablero'));
      pie.push(h('p', { class: 'acceso-txt' }, 'Correo: ', h('a', { href: 'mailto:' + ct.correo, text: ct.correo })));
    } else if (esUrlSegura(t.enlace)) {
      pie.push(externo('Abrir tablero', t.enlace, 'boton boton-verde'));
    } else {
      pie.push(boton('Enlace próximamente'));
    }
    if (t.acceso) pie.push(h('p', { class: 'acceso-txt', text: t.acceso }));
    return rev(h('article', { class: 'tab' + (privado ? ' priv' : '') },
      estado, h('h3', { text: t.nombre }), h('p', { text: t.descripcion }), lista, h('div', { class: 'tab-pie' }, pie)));
  }

  // Sesiones (jornadas): fecha, a quién va, grabación y su índice de minutos.
  var hoy = hoyISO();
  function estadoSesion(s) {
    var tiene = s.video && s.video.id;
    if (!s.fecha) return ['Fecha por acordar', 'chip-gris'];
    if (s.fecha > hoy) return ['Próxima', 'chip-ambar'];
    if (s.fecha === hoy && !tiene) return ['Hoy', 'chip-ambar'];
    if (tiene) return ['Grabación disponible', 'chip-verde'];
    return ['Grabación próximamente', 'chip-gris'];
  }
  function reproductor(s) {
    var v = s.video || {};
    var src = '', abrir = '';
    if (v.id && /^[A-Za-z0-9_-]+$/.test(v.id)) {
      if (v.tipo === 'drive') { src = 'https://drive.google.com/file/d/' + v.id + '/preview'; abrir = 'https://drive.google.com/file/d/' + v.id + '/view'; }
      else if (v.tipo === 'youtube') { src = 'https://www.youtube-nocookie.com/embed/' + v.id; abrir = 'https://www.youtube.com/watch?v=' + v.id; }
    }
    var titulo = 'Sesión ' + s.numero + (s.parte ? ', parte ' + s.parte : '') + ': ' + s.titulo;
    if (src) {
      return h('div', {},
        h('div', { class: 'video' }, h('iframe', { src: src, title: 'Grabación de la ' + titulo, loading: 'lazy', allow: 'fullscreen', allowfullscreen: '' })),
        externo('Abrir la grabación en una pestaña nueva', abrir, 'video-enlace'),
        h('p', { class: 'acceso-txt', text: D.notaDrive || '' }));
    }
    var msg = !s.fecha ? 'La grabación se publicará si la sesión se realiza.' :
      (s.fecha > hoy ? 'La grabación estará disponible después de la sesión.' : 'La grabación se publicará próximamente.');
    return h('div', { class: 'video video-vacio' }, ico('play'), h('span', { text: msg }));
  }
  function indiceMinutos(s) {
    var idx = (s.indice || []).filter(function (x) { return x && x[0] && x[1]; });
    if (!idx.length || !(s.video && s.video.id)) return null;
    return h('div', { class: 'indice' },
      h('p', { class: 'meta-tit', text: 'Índice de la grabación' }),
      h('ol', {}, idx.map(function (x) { return h('li', {}, h('span', { class: 'min', text: x[0] }), h('span', { text: x[1] })); })));
  }
  function tarjetaSesion(s) {
    var e = estadoSesion(s);
    var meta = h('ul', { class: 'meta' });
    if (s.fecha) meta.appendChild(h('li', {}, ico('calendario'), h('span', {}, h('time', { datetime: s.fecha, text: fecha(s.fecha, true) }))));
    if (s.publico) meta.appendChild(h('li', {}, ico('personas'), h('span', {}, h('b', { text: 'Dirigida a: ' }), s.publico)));
    if (s.duracion) meta.appendChild(h('li', {}, ico('reloj'), h('span', { text: 'Duración: ' + s.duracion })));
    if (s.version) meta.appendChild(h('li', {}, ico('tablero'), h('span', {}, h('b', { text: 'Se usa: ' }), s.version)));
    var mats = [];
    if (esUrlSegura(s.presentacion)) mats.push({ nombre: 'Presentación de la sesión', enlace: s.presentacion });
    (s.materiales || []).forEach(function (m) { if (m && m.nombre && esUrlSegura(m.enlace)) mats.push(m); });
    var itemsMats = mats.map(function (m) { return h('li', {}, externo(m.nombre, m.enlace, '', true)); });
    // Sin enlace a la presentación, la sesión lo avisa en lugar de omitirla.
    if (!esUrlSegura(s.presentacion)) itemsMats.unshift(h('li', { class: 'mat-prox' }, 'Presentación de la sesión', h('span', { class: 'chip chip-gris', text: 'Próximamente' })));
    var bloqueMats = [
      h('p', { class: 'meta-tit', text: 'Materiales' }),
      h('ul', { class: 'clase-mats' }, itemsMats)
    ];
    return rev(h('article', { class: 'clase' },
      h('div', {},
        h('p', { class: 'clase-fecha' }, 'Sesión ' + s.numero + (s.parte ? ' · parte ' + s.parte : '')),
        h('h3', { text: s.titulo }),
        h('span', { class: 'chip ' + e[1], text: e[0] }),
        meta, bloqueMats),
      h('div', {}, reproductor(s), indiceMinutos(s))));
  }

  function tarjetaPerfil(p, paginasPorId) {
    var pg = paginasPorId[p.pagina];
    if (!pg) return null;
    return h('a', { class: 'acceso', href: '#/' + p.pagina },
      h('span', { class: 'acc-ico ' + (p.color || 'ico-azul'), 'aria-hidden': 'true' }, ico(p.icono || pg.icono || 'doc')),
      h('span', { class: 'acc-txt' }, h('b', { text: p.titulo || pg.titulo }), h('span', { text: p.texto })),
      ico('flecha'));
  }

  // ---------- bloques (cada página es una lista de bloques) ----------
  // Botón opcional de una tarjeta o un paso: solo aparece si hay enlace seguro y texto.
  function botonDe(item, clase) {
    if (!item.boton || !esUrlSegura(item.enlace)) return null;
    // Un enlace de correo no se abre en una pestaña nueva.
    if (/^mailto:/i.test(item.enlace)) return h('div', { class: 'item-acc' }, h('a', { class: clase, href: item.enlace }, ico('correo'), item.boton));
    return h('div', { class: 'item-acc' }, externo(item.boton, item.enlace, clase, true));
  }
  var contadorSec = 0;
  function seccion(b, contenido) {
    var id = 'sec-' + (++contadorSec);
    var cab = b.titulo ? h('div', { class: 'sec-cab' },
      b.icono ? h('span', { class: 'sec-ico ' + (b.color || 'ico-verde'), 'aria-hidden': 'true' }, ico(b.icono)) : null,
      h('div', {}, h('h2', { id: id, text: b.titulo }), b.intro ? h('p', { class: 'intro', text: b.intro }) : null)) : null;
    return h('section', { class: 'sec' + (b.fondo ? ' sec-' + b.fondo : ''), 'aria-labelledby': b.titulo ? id : null },
      h('div', { class: 'ancho' }, cab, contenido, b.nota ? h('p', { class: 'nota', text: b.nota }) : null));
  }

  var bloques = {
    quees: function (b) {
      var texto = h('div', { class: 'quees-txt' }, (b.parrafos || []).map(function (p) { return h('p', { text: p }); }));
      var puntos = h('div', { class: 'puntos' },
        b.puntosTitulo ? h('p', { class: 'meta-tit', text: b.puntosTitulo }) : null,
        (b.puntos || []).map(function (x) {
          return h('div', { class: 'punto' },
            h('span', { class: 'acc-ico ' + (x.color || 'ico-azul'), 'aria-hidden': 'true' }, ico(x.icono || 'check')),
            h('div', {}, h('h3', { text: x.titulo }), h('p', { text: x.texto })));
        }));
      return seccion(b, rev(h('div', { class: 'quees' }, texto, puntos)));
    },
    tableros: function (b) {
      var c = h('div', { class: 'tabs' });
      (D.tableros || []).forEach(function (t) { c.appendChild(tarjetaTablero(t)); });
      return seccion(b, c);
    },
    documentos: function (b) {
      var c = h('div', { class: 'docs' });
      (b.docs || []).forEach(function (k) {
        var d = (D.documentos || {})[k];
        if (!d) return;
        c.appendChild(tarjetaDocumento(d));
        if (d.contiene && d.contiene.length) c.appendChild(detalleContenido(d));
      });
      return seccion(b, c);
    },
    sesiones: function (b) {
      var c = h('div', { class: 'clases' });
      (b.ids || []).forEach(function (id) {
        var s = (D.sesiones || {})[id];
        if (s && s.visible !== false) c.appendChild(tarjetaSesion(s));
      });
      return c.children.length ? seccion(b, c) : null;
    },
    // Un video suelto (sin ficha de sesión). b.video = { tipo: 'drive' | 'youtube', id: '...' }. Sin id muestra "Próximamente".
    video: function (b) {
      var v = b.video || {};
      var src = '', abrir = '';
      if (v.id && /^[A-Za-z0-9_-]+$/.test(v.id)) {
        if (v.tipo === 'drive') { src = 'https://drive.google.com/file/d/' + v.id + '/preview'; abrir = 'https://drive.google.com/file/d/' + v.id + '/view'; }
        else if (v.tipo === 'youtube') { src = 'https://www.youtube-nocookie.com/embed/' + v.id; abrir = 'https://www.youtube.com/watch?v=' + v.id; }
      }
      var visor;
      if (src) {
        visor = h('div', { class: 'video-solo' },
          h('div', { class: 'video' }, h('iframe', { src: src, title: b.titulo || 'Video', loading: 'lazy', allow: 'fullscreen', allowfullscreen: '' })),
          externo('Abrir el video en una pestaña nueva', abrir, 'video-enlace'),
          v.tipo === 'drive' ? h('p', { class: 'acceso-txt', text: D.notaDrive || '' }) : null);
      } else {
        visor = h('div', { class: 'video-solo' },
          h('div', { class: 'video video-vacio' }, ico('play'), h('span', { text: 'El video se publicará próximamente.' })));
      }
      return seccion(b, rev(visor));
    },
    tarjetas: function (b) {
      var c = h('div', { class: 'mant' + (b.columnas === 2 ? ' dos' : '') });
      (b.items || []).forEach(function (m) {
        c.appendChild(rev(h('article', { class: 'mant-it' },
          h('span', { class: 'mant-ico ' + (m.color || 'ico-azul'), 'aria-hidden': 'true' }, ico(m.icono || 'doc')),
          h('h3', { text: m.titulo }), h('p', { text: m.texto }), botonDe(m, 'boton boton-sec'))));
      });
      return seccion(b, c);
    },
    tabla: function (b) {
      var cols = b.columnas || [];
      var cab = h('thead', {}, h('tr', {}, cols.map(function (c) { return h('th', { scope: 'col', text: c }); })));
      var cuerpo = h('tbody', {}, (b.filas || []).map(function (f) {
        return h('tr', {}, f.map(function (celda, i) {
          var esVersion = /^versi/i.test(cols[i] || '');
          return h('td', { 'data-label': cols[i] || '' },
            esVersion ? h('span', { class: 'chip ' + (/solo/i.test(celda) ? 'chip-azul' : 'chip-verde'), text: celda }) : celda);
        }));
      }));
      return seccion(b, rev(h('div', { class: 'tabla-wrap' },
        h('table', { class: 'tabla' }, h('caption', { class: 'sr', text: b.titulo || '' }), cab, cuerpo))));
    },
    enlaces: function (b) {
      var c = h('div', { class: 'hero-cta' });
      (b.enlaces || []).forEach(function (e) {
        if (porId[e.pagina]) c.appendChild(h('a', { class: 'boton boton-sec', href: '#/' + e.pagina }, e.texto || porId[e.pagina].titulo, ico('flecha')));
      });
      return seccion(b, c);
    },
    preguntas: function (b) {
      var c = h('div', { class: 'faq' });
      (b.preguntas || []).forEach(function (q) {
        c.appendChild(h('details', {},
          h('summary', {}, h('span', { text: q.p }), ico('chevron')),
          h('div', { class: 'resp' }, h('p', { text: q.r, style: 'margin:0' }))));
      });
      return seccion(b, c);
    },
    pasos: function (b) {
      var ol = h('ol', { class: 'pasos' });
      (b.pasos || []).forEach(function (p) {
        ol.appendChild(rev(h('li', {}, h('b', { text: p.titulo }), p.texto ? h('span', { text: p.texto }) : null, botonDe(p, 'boton boton-sec'))));
      });
      return seccion(b, ol);
    },
    proximamente: function (b) {
      var caja = rev(h('div', { class: 'prox' },
        h('span', { class: 'prox-ico', 'aria-hidden': 'true' }, ico('reloj')),
        h('div', {}, h('p', { class: 'prox-tit', text: 'Próximamente' }), h('p', { class: 'prox-txt', text: b.texto }))));
      return seccion(b, caja);
    },
    contacto: function (b) {
      var cc = h('aside', { class: 'contacto solo', 'aria-label': 'Contacto' });
      var ct = D.contacto || {};
      var correo = esCorreo(ct.correo) ? ct.correo : (esCorreo(E.correoContacto) ? E.correoContacto : '');
      cc.appendChild(h('span', { class: 'cont-ico', 'aria-hidden': 'true' }, ico('correo')));
      cc.appendChild(h('h2', { text: ct.titulo || '¿Necesita ayuda?' }));
      if (correo || ct.telefono) {
        if (ct.texto) cc.appendChild(h('p', { text: ct.texto }));
        if (correo) {
          cc.appendChild(h('p', { class: 'dato-correo' }, h('a', { href: 'mailto:' + correo, text: correo })));
          cc.appendChild(h('a', { class: 'boton boton-claro', href: 'mailto:' + correo }, ico('correo'), 'Escribir un correo'));
        }
        if (ct.telefono) cc.appendChild(h('p', { style: 'margin:16px 0 0' }, 'Teléfono: ', h('span', { class: 'dato', text: ct.telefono })));
      } else {
        cc.appendChild(h('p', { text: 'Los datos de contacto se publicarán próximamente.' }));
      }
      return seccion(b, rev(cc));
    }
  };

  // ---------- páginas ----------
  var paginas = D.paginas || [];
  var porId = {};
  paginas.forEach(function (p) { porId[p.id] = p; });
  var main = $('#contenido');

  function portada(p) {
    var hero = p.hero || {};
    var cta = h('div', { class: 'hero-cta' });
    (hero.acciones || []).forEach(function (a) {
      if (a === 'tableroPublico' && esUrlSegura(E.tableroPublico)) cta.appendChild(externo('Abrir el tablero (versión pública)', E.tableroPublico, 'boton boton-verde'));
      else if (a === 'empezar' && porId.empezar) cta.appendChild(h('a', { class: 'boton boton-sec', href: '#/empezar' }, 'Primera vez: empezar aquí', ico('flecha')));
    });
    var titulo = hero.titulo || [p.titulo];
    var h1 = h('h1', { id: 'titulo-pagina', tabindex: '-1' });
    [].concat(titulo).forEach(function (linea, i) { if (i) h1.appendChild(document.createElement('br')); h1.appendChild(document.createTextNode(linea)); });
    var perfiles = (hero.perfiles || []).map(function (x) { return tarjetaPerfil(x, porId); });
    return h('section', { class: 'hero', 'aria-labelledby': 'titulo-pagina' },
      h('div', { class: 'deco deco-a', 'aria-hidden': 'true' }), h('div', { class: 'deco deco-b', 'aria-hidden': 'true' }),
      h('div', { class: 'ancho hero-in' },
        h('div', { class: 'hero-txt' },
          h('p', { class: 'kicker', text: hero.kicker || '' }), h1,
          h('div', { class: 'regla', 'aria-hidden': 'true' }),
          h('p', { class: 'lead', text: hero.texto || '' }), cta),
        h('div', { class: 'hero-vis' }, h('img', { src: 'img/fjya-imagotipo.png', alt: 'Fundación Justicia y Amor', width: '300', height: '326' })),
        h('div', { class: 'perfiles-wrap' },
          h('h2', { class: 'perfiles-tit', text: hero.perfilesTitulo || '¿Cuál es su perfil?' }),
          h('nav', { class: 'accesos', 'aria-label': 'Guías por perfil' }, perfiles))));
  }
  function cabeceraPagina(p) {
    return h('section', { class: 'pag-cab', 'aria-labelledby': 'titulo-pagina' },
      h('div', { class: 'deco deco-c', 'aria-hidden': 'true' }),
      h('div', { class: 'ancho' },
        h('nav', { class: 'migas', 'aria-label': 'Ruta' }, h('a', { href: '#/inicio', text: 'Inicio' }), h('span', { 'aria-hidden': 'true', text: '/' }), h('span', { 'aria-current': 'page', text: p.menu || p.titulo })),
        h('div', { class: 'pag-tit' },
          p.icono ? h('span', { class: 'sec-ico ico-verde', 'aria-hidden': 'true' }, ico(p.icono)) : null,
          h('div', {},
            h('h1', { id: 'titulo-pagina', tabindex: '-1', text: p.titulo }),
            p.intro ? h('p', { class: 'intro', text: p.intro }) : null))));
  }

  function mostrar(id, inicial) {
    var p = porId[id] || porId.inicio || paginas[0];
    if (!p) return;
    contadorSec = 0;
    paraRevelar = [];
    main.textContent = '';
    main.appendChild(p.hero ? portada(p) : cabeceraPagina(p));
    (p.bloques || []).forEach(function (b) {
      var f = bloques[b.tipo];
      var nodo = f ? f(b) : null;
      if (nodo) main.appendChild(nodo);
    });
    document.title = p.id === 'inicio' ? TITULO_SITIO : p.titulo + ' · Tablero FJYA';
    // menú: marcar la página actual
    [].forEach.call(document.querySelectorAll('[data-ruta]'), function (a) {
      var activo = a.getAttribute('data-ruta') === p.id;
      a.classList.toggle('activo', activo);
      if (activo) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    cerrarMenu();
    if (!inicial) {
      window.scrollTo(0, 0);
      var t = $('#titulo-pagina');
      if (t) t.focus({ preventScroll: true });
    }
    prepararRevelado();
    ultimoY = 0; alDesplazar();
  }
  function rutaDeHash() {
    var m = /^#\/([\w-]*)/.exec(location.hash);
    return m && porId[m[1]] ? m[1] : 'inicio';
  }

  // ---------- menú y pie (a partir de la lista de páginas) ----------
  var menu = $('#menu');
  var pieNav = $('#pie-nav');
  paginas.forEach(function (p) {
    menu.appendChild(h('a', { href: '#/' + p.id, 'data-ruta': p.id, text: p.menu || p.titulo }));
    if (pieNav) pieNav.appendChild(h('a', { href: '#/' + p.id, text: p.id === 'inicio' ? 'Inicio' : p.titulo }));
  });
  var fa = $('#fecha-actualizado');
  if (fa) fa.textContent = fecha(D.actualizado);

  // ---------- menú en pantallas chicas ----------
  var btn = $('.menu-btn');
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

  // ---------- "Saltar al contenido" (no puede cambiar la dirección: el sitio navega por ella) ----------
  $('#saltar').addEventListener('click', function (ev) { ev.preventDefault(); main.focus(); });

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
  window.addEventListener('scroll', revelarVisibles, { passive: true });
  window.addEventListener('resize', revelarVisibles);
  window.addEventListener('load', revelarVisibles);
  arriba.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reducir ? 'auto' : 'smooth' });
    main.focus({ preventScroll: true });
  });

  // ---------- navegación entre páginas ----------
  window.addEventListener('hashchange', function () {
    if (location.hash && !/^#\//.test(location.hash)) return;   // otros enlaces internos no cambian de página
    mostrar(rutaDeHash(), false);
  });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  mostrar(rutaDeHash(), true);
})();
