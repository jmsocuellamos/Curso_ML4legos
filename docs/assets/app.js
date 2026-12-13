/* Web del curso "Machine Learning con ML4legos".
 *
 * El catálogo (bloques, cuadernos, laboratorios y proyecto) viene de
 * data/curso.js, que genera scripts/generar_catalogo.py.
 * El progreso de cada estudiante se guarda en su navegador (localStorage):
 * no hay cuentas ni servidor, y se puede exportar e importar como archivo.
 */
(function () {
  'use strict';

  var CURSO = window.CURSO;
  var CLAVE = 'ml4legos-curso-progreso-v1';
  var secciones = CURSO.secciones;

  // ---------- Estado ----------
  var hechos = new Set(cargar());

  function cargar() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || []; } catch (e) { return []; }
  }
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(Array.from(hechos))); } catch (e) { /* modo privado */ }
  }
  function clave(sec, it) { return sec.id + '/' + it.id; }

  // ---------- Utilidades ----------
  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstChild;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function ico(nombre, clase) {
    return '<svg class="ico' + (clase ? ' ' + clase : '') + '" aria-hidden="true"><use href="#i-' + nombre + '"/></svg>';
  }
  function plural(n, uno, varios) { return n + ' ' + (n === 1 ? uno : varios); }

  // ---------- Cálculo del progreso ----------
  function calcular() {
    var total = 0, completados = 0, hitos = 0, hitosTotal = 0;
    var pendientesPrevios = 0; // cuadernos sin hacer en bloques anteriores
    var controlPendiente = null; // último punto de control sin superar
    var info = {};

    secciones.forEach(function (s) {
      var n = s.items.length;
      var h = s.items.filter(function (it) { return hechos.has(clave(s, it)); }).length;
      var d = { hechos: h, total: n };

      if (s.tipo === 'bloque') {
        total += n; completados += h;
        d.estado = h === n ? 'completo' : h > 0 ? 'en-curso' : 'pendiente';
        d.bloqueadoPor = controlPendiente;
        if (controlPendiente && d.estado !== 'completo') d.estado = 'espera';
        pendientesPrevios += n - h;
      } else {
        hitosTotal += 1;
        d.requiere = s.requiere || 1;
        d.faltanPrevios = pendientesPrevios;
        if (h >= d.requiere) { d.estado = 'superado'; hitos += 1; }
        else if (pendientesPrevios === 0) d.estado = 'disponible';
        else d.estado = 'bloqueado';
        if (d.estado !== 'superado') controlPendiente = controlPendiente || s;
      }
      info[s.id] = d;
    });
    return { total: total, completados: completados, hitos: hitos, hitosTotal: hitosTotal, info: info };
  }

  // Primer paso pendiente siguiendo el orden de la ruta
  function siguientePaso(p) {
    for (var i = 0; i < secciones.length; i++) {
      var s = secciones[i], d = p.info[s.id];
      if (s.tipo === 'bloque') {
        var it = s.items.find(function (x) { return !hechos.has(clave(s, x)); });
        if (it) return { seccion: s, item: it };
      } else if (d.estado !== 'superado') {
        return { seccion: s, item: null };
      }
    }
    return null;
  }

  var TEXTO_ESTADO = {
    completo: [ico('circle-check-big') + ' Completado'],
    'en-curso': [ico('play') + ' En curso'],
    pendiente: [ico('circle') + ' Sin empezar'],
    espera: [ico('lock') + ' Supera el punto de control anterior'],
    superado: [ico('circle-check-big') + ' Superado'],
    disponible: [ico('lock-open') + ' Disponible'],
    bloqueado: [ico('lock') + ' Bloqueado']
  };

  // ---------- Pintado ----------
  // Vocabulario de construcción: cambiar aquí para renombrar en toda la web
  var VOCAB = window.VOCAB_CURSO || {
    bloque: 'Bloque', pieza: 'brick', piezas: 'bricks',
    laboratorio: 'Laboratorio', proyecto: 'Proyecto final', femenino: false
  };

  function nombreSeccion(s) {
    return s.tipo === 'bloque' ? VOCAB.bloque + ' ' + s.numero
      : s.tipo === 'proyecto' ? VOCAB.proyecto : VOCAB.laboratorio;
  }

  function pintarMapa(p) {
    var ol = document.getElementById('mapa');
    var sig = siguientePaso(p);
    ol.innerHTML = '';
    secciones.forEach(function (s) {
      var d = p.info[s.id];
      var esBloque = s.tipo === 'bloque';
      var hecho = d.estado === 'completo' || d.estado === 'superado';
      var aqui = sig && sig.seccion.id === s.id;
      var piezas = s.items.map(function (it) {
        var puesto = hechos.has(clave(s, it));
        return '<span class="mini-brick' + (puesto ? ' puesto' : '') + '" title="' + esc(it.codigo + ' · ' + it.titulo) + '"></span>';
      }).join('');
      var resumen = esBloque || d.estado === 'superado'
        ? d.hechos + ' de ' + d.total + ' completados'
        : (d.estado === 'disponible' ? 'Disponible · ' : 'Bloqueado · ') + 'completa ' + (d.requiere === 1 ? '1 caso' : d.requiere + ' casos');
      ol.appendChild(el(
        '<li class="parada c-' + s.color + (esBloque ? '' : ' control') + (hecho ? ' hecha' : '') + (aqui ? ' aqui' : '') + '">' +
          '<a href="#sec-' + s.id + '" data-ir="' + s.id + '" aria-label="' + esc(nombreSeccion(s) + ': ' + s.titulo + '. ' + resumen) + '">' +
            '<span class="parada-icono">' + ico(hecho ? 'check' : (!esBloque && d.estado === 'bloqueado' ? 'lock' : s.icono)) + '</span>' +
            '<span class="parada-texto"><span class="parada-num">' + (esBloque ? nombreSeccion(s) : 'Punto de control') + (aqui ? ' · <em>Estás aquí</em>' : '') + '</span>' +
            '<span class="parada-titulo">' + esc(s.titulo) + '</span></span>' +
            '<span class="parada-bricks" aria-hidden="true"><span class="fila-bricks">' + piezas + '</span>' +
            '<span class="parada-dato">' + resumen + '</span></span>' +
          '</a>' +
        '</li>'));
    });
  }

  function estrellas(n) {
    var html = '';
    for (var i = 1; i <= 5; i++) html += ico('star', n && i <= n ? 'llena' : 'vacia');
    return n
      ? '<span class="dificultad" role="img" aria-label="Dificultad ' + n + ' de 5" title="Dificultad ' + n + ' de 5">' + html + '</span>'
      : '<span class="dificultad por-definir" title="Dificultad por definir">' + html + '<span class="dificultad-texto">Dificultad por definir</span></span>';
  }

  function filaItem(s, it, esControl) {
    var k = clave(s, it), hecho = hechos.has(k);
    var etiquetaMarcar = (hecho ? 'Desmarcar ' : 'Marcar como completado: ') + it.codigo + ' ' + it.titulo;
    return '<li class="cuaderno' + (hecho ? ' hecho' : '') + '" id="it-' + esc(k.replace('/', '-')) + '">' +
      '<button class="marcar" type="button" data-clave="' + esc(k) + '" aria-pressed="' + hecho + '" aria-label="' + esc(etiquetaMarcar) + '" title="' + (hecho ? 'Completado. Pulsa para desmarcar' : 'Marcar como completado') + '"><span class="brick-boton" aria-hidden="true"></span></button>' +
      '<span class="codigo">' + esc(it.codigo) + '</span>' +
      '<div><div class="cuaderno-titulo">' + esc(it.titulo) + '</div>' +
        '<div class="cuaderno-meta">' + (esControl ? '' : estrellas(it.dificultad)) +
          (it.ml4legos ? '<span class="chip chip-ml4legos">' + ico('sparkles') + ' ML4legos</span>' : '') + '</div>' +
      '</div>' +
      '<div class="acciones">' +
        (it.colab
          ? '<a class="badge-colab" href="' + esc(it.colab) + '" target="_blank" rel="noopener" title="Abrir en Google Colab">' + '<img src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open In Colab" width="117" height="20" loading="lazy">' + '</a>' +
            '<a class="boton github" href="' + esc(it.github) + '" target="_blank" rel="noopener" title="Ver en GitHub" aria-label="Ver ' + esc(it.codigo) + ' en GitHub">' + ico('code-xml') + '</a>'
          : '<a class="boton colab" href="' + esc(it.github) + '" target="_blank" rel="noopener">' + ico('download') + ' Ver datos</a>') +
      '</div>' +
    '</li>';
  }

  function pintarRuta(p, abiertas) {
    var cont = document.getElementById('lista-ruta');
    var sig = siguientePaso(p);
    cont.innerHTML = '';

    secciones.forEach(function (s) {
      var d = p.info[s.id];
      var esBloque = s.tipo === 'bloque';
      var etiqueta = esBloque ? nombreSeccion(s) + ' · ' + plural(d.total, VOCAB.pieza, VOCAB.piezas)
        : 'Punto de control · ' + nombreSeccion(s);
      var abierta = abiertas ? abiertas.has(s.id) : (sig && sig.seccion.id === s.id);

      var lado = esBloque
        ? '<span class="contador">' + d.hechos + ' <small>de ' + d.total + '</small></span>' +
          '<span class="barra-progreso" role="progressbar" aria-label="Progreso de ' + nombreSeccion(s) + '" aria-valuemin="0" aria-valuemax="' + d.total + '" aria-valuenow="' + d.hechos + '"><i style="width:' + (100 * d.hechos / d.total) + '%"></i></span>'
        : '<span class="estado ' + d.estado + '">' + TEXTO_ESTADO[d.estado][0] + '</span>';

      var aviso = '';
      if (esBloque && d.estado === 'espera') {
        aviso = '<div class="aviso">' + ico('flag') + '<span>Antes de empezar ' + (VOCAB.femenino ? 'esta ' : 'este ') + VOCAB.bloque.toLowerCase() + ', supera el <a href="#sec-' + d.bloqueadoPor.id + '">' + esc(d.bloqueadoPor.titulo.toLowerCase()) + '</a>. Puedes consultar los cuadernos, pero te recomendamos seguir el orden.</span></div>';
      } else if (!esBloque) {
        if (d.estado === 'bloqueado') {
          aviso = '<div class="aviso">' + ico('lock') + '<span>Se desbloquea cuando completes los bloques anteriores. Te ' + (d.faltanPrevios === 1 ? 'falta 1 cuaderno' : 'faltan ' + d.faltanPrevios + ' cuadernos') + '.</span></div>';
        } else if (d.estado === 'disponible') {
          aviso = '<div class="aviso ok">' + ico('lock-open') + '<span>¡Ya puedes hacerlo! Elige ' + (d.requiere === 1 ? 'un caso' : d.requiere + ' casos') + ' y márcalo cuando lo termines para seguir avanzando.</span></div>';
        } else {
          aviso = '<div class="aviso ok">' + ico('circle-check-big') + '<span>Punto de control superado: puedes continuar con ' + (VOCAB.femenino ? 'la siguiente ' : 'el siguiente ') + VOCAB.bloque.toLowerCase() + '.</span></div>';
        }
      }

      var apoyo = (s.recursos && s.recursos.length)
        ? '<div class="apoyo"><h4>' + ico('package') + ' Material de apoyo</h4><ul>' +
          s.recursos.map(function (r) {
            return '<li><span>' + esc(r.titulo) + '</span><span class="acciones">' +
              (r.colab ? '<a class="badge-colab" href="' + esc(r.colab) + '" target="_blank" rel="noopener" title="Abrir en Google Colab">' + '<img src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open In Colab" width="117" height="20" loading="lazy">' + '</a>' : '') +
              '<a class="boton github" href="' + esc(r.github) + '" target="_blank" rel="noopener" title="Ver en GitHub" aria-label="Ver en GitHub">' + ico('code-xml') + '</a></span></li>';
          }).join('') + '</ul></div>'
        : '';

      var pie = s.carpeta_url
        ? '<div class="pie-seccion">' + ico('folder-open') + '<a href="' + esc(s.carpeta_url) + '" target="_blank" rel="noopener">Ver la carpeta con los datos y materiales</a></div>'
        : '';

      var nodo = el(
        '<details class="seccion c-' + s.color + (esBloque ? '' : ' control') + (s.tipo === 'proyecto' ? ' proyecto' : '') + '" id="sec-' + s.id + '"' + (abierta ? ' open' : '') + ' data-id="' + s.id + '">' +
          '<summary class="cabecera">' +
            '<span class="insignia">' + ico(s.icono) + '</span>' +
            '<span class="cabecera-texto"><span class="etiqueta">' + etiqueta + '</span><h3>' + esc(s.titulo) + '</h3><p>' + esc(s.resumen) + '</p></span>' +
            '<span class="cabecera-lado"><span class="fila">' + lado + '</span>' + '</span>' +
          '</summary>' +
          aviso +
          '<ul class="cuadernos">' + s.items.map(function (it) { return filaItem(s, it, !esBloque); }).join('') + '</ul>' +
          apoyo + pie +
          '<div class="volver"><a href="#mapa-curso">' + ico('map') + ' Volver a la estructura del curso</a></div>' +
        '</details>');
      cont.appendChild(nodo);
    });
  }

  function pintarResumen(p) {
    var pct = p.total ? Math.round(100 * p.completados / p.total) : 0;
    document.getElementById('pct').textContent = pct + '%';
    document.getElementById('n-hechos').textContent = p.completados;
    document.getElementById('n-quedan').textContent = p.total - p.completados;
    document.getElementById('n-hitos').textContent = p.hitos + ' de ' + p.hitosTotal;
    var circ = 2 * Math.PI * 52;
    var arco = document.getElementById('anillo-valor');
    arco.style.strokeDashoffset = circ * (1 - pct / 100);
    arco.style.opacity = pct ? 1 : 0;
    document.getElementById('anillo').setAttribute('aria-label',
      'Has trabajado ' + p.completados + ' de ' + p.total + ' cuadernos (' + pct + '%).');

    var caja = document.getElementById('siguiente');
    var sig = siguientePaso(p);
    if (!sig) {
      caja.innerHTML = '<div class="felicidades">' + ico('party-popper') + '<div><span class="siguiente-etiqueta">¡Enhorabuena!</span><span class="siguiente-titulo">Has completado todo el curso</span></div></div>';
      return;
    }
    var s = sig.seccion, it = sig.item;
    var empezado = p.completados > 0 || p.hitos > 0;
    if (it) {
      caja.innerHTML =
        '<div class="siguiente-texto"><span class="siguiente-etiqueta">' + (empezado ? 'Siguiente cuaderno' : 'Empieza por') + '</span>' +
        '<a class="siguiente-titulo" href="#it-' + esc(clave(s, it).replace('/', '-')) + '" data-ir="' + s.id + '">' + esc(it.codigo) + '. ' + esc(it.titulo) + '</a></div>' +
        '<a class="badge-colab grande" href="' + esc(it.colab) + '" target="_blank" rel="noopener" title="Abrir en Google Colab">' + '<img src="https://colab.research.google.com/assets/colab-badge.svg" alt="Open In Colab" width="117" height="20" loading="lazy">' + '</a>';
    } else {
      caja.innerHTML =
        '<div class="siguiente-texto"><span class="siguiente-etiqueta">Siguiente paso · Punto de control</span>' +
        '<a class="siguiente-titulo" href="#sec-' + s.id + '" data-ir="' + s.id + '">' + esc(s.titulo) + '</a></div>';
    }
  }

  function abiertasActuales() {
    var set = new Set();
    document.querySelectorAll('#lista-ruta details[open]').forEach(function (d) { set.add(d.dataset.id); });
    return set;
  }

  function pintar(mantenerAbiertas) {
    var p = calcular();
    pintarResumen(p);
    pintarMapa(p);
    pintarRuta(p, mantenerAbiertas ? abiertasActuales() : null);
  }

  // ---------- Interacción ----------
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.marcar');
    if (b) {
      var k = b.dataset.clave;
      if (hechos.has(k)) hechos.delete(k); else hechos.add(k);
      guardar();
      var foco = k;
      pintar(true);
      var nuevo = document.querySelector('.marcar[data-clave="' + CSS.escape(foco) + '"]');
      if (nuevo) nuevo.focus({ preventScroll: true });
      return;
    }
    var ir = e.target.closest('[data-ir], .mapa a');
    if (ir) {
      var id = ir.dataset.ir || ir.getAttribute('href').slice(5);
      var det = document.getElementById('sec-' + id);
      if (det) det.open = true;
      var destino = document.querySelector(ir.getAttribute('href'));
      if (destino && destino.classList.contains('cuaderno')) {
        destino.classList.remove('resaltado'); void destino.offsetWidth; destino.classList.add('resaltado');
      }
    }
  });

  // Tema claro / oscuro
  var raiz = document.documentElement;
  if (!raiz.dataset.tema && window.matchMedia('(prefers-color-scheme: dark)').matches) raiz.dataset.tema = 'oscuro';
  document.getElementById('tema').addEventListener('click', function () {
    raiz.dataset.tema = raiz.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    localStorage.setItem('ml4legos-tema', raiz.dataset.tema);
  });

  // Copia del progreso
  var msg = document.getElementById('mensaje-copia');
  document.getElementById('exportar').addEventListener('click', function () {
    var datos = { curso: CURSO.titulo, edicion: CURSO.curso, fecha: new Date().toISOString(), completados: Array.from(hechos) };
    var url = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 1)], { type: 'application/json' }));
    var a = document.createElement('a');
    a.href = url; a.download = 'progreso-curso-ml4legos.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    msg.textContent = 'Copia descargada.';
  });
  document.getElementById('importar').addEventListener('change', function (e) {
    var f = e.target.files[0];
    if (!f) return;
    f.text().then(function (txt) {
      var datos = JSON.parse(txt);
      if (!Array.isArray(datos.completados)) throw new Error();
      hechos = new Set(datos.completados.filter(function (x) { return typeof x === 'string'; }));
      guardar(); pintar();
      msg.textContent = 'Progreso cargado: ' + plural(hechos.size, 'elemento completado', 'elementos completados') + '.';
    }).catch(function () {
      msg.textContent = 'No se ha podido leer el archivo. ¿Es una copia descargada desde esta web?';
    });
    e.target.value = '';
  });
  var reiniciar = document.getElementById('reiniciar');
  var temporizador;
  reiniciar.addEventListener('click', function () {
    if (!reiniciar.classList.contains('confirmar')) {
      reiniciar.classList.add('confirmar');
      reiniciar.lastChild.textContent = ' ¿Seguro? Pulsa otra vez';
      temporizador = setTimeout(function () {
        reiniciar.classList.remove('confirmar');
        reiniciar.lastChild.textContent = ' Reiniciar progreso';
      }, 4000);
      return;
    }
    clearTimeout(temporizador);
    hechos.clear(); guardar(); pintar();
    reiniciar.classList.remove('confirmar');
    reiniciar.lastChild.textContent = ' Reiniciar progreso';
    msg.textContent = 'Progreso reiniciado.';
  });

  // Copiar la orden de instalación de ML4legos
  var copiar = document.getElementById('copiar-instalar');
  copiar.addEventListener('click', function () {
    var orden = document.getElementById('orden-instalar').textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(orden) : Promise.reject()).then(function () {
      copiar.lastChild.textContent = 'Copiado';
      setTimeout(function () { copiar.lastChild.textContent = 'Copiar'; }, 2000);
    }).catch(function () {
      var r = document.createRange(); r.selectNodeContents(document.getElementById('orden-instalar'));
      var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    });
  });

  // Sincroniza si el estudiante tiene la web abierta en dos pestañas
  window.addEventListener('storage', function (e) {
    if (e.key === CLAVE) { hechos = new Set(cargar()); pintar(true); }
  });

  pintar();
})();
