// Pinta el apartado de Novedades a partir de data/noticias.js
(function () {
  var lista = window.NOTICIAS || [];
  var caja = document.getElementById('lista-noticias');
  if (!caja || !lista.length) { var s = document.getElementById('novedades'); if (s) s.hidden = true; return; }
  var TIPOS = {
    paquete:  { nombre: 'ML4legos', icono: 'package',      color: 'indigo' },
    cuaderno: { nombre: 'Cuadernos', icono: 'notebook-pen', color: 'teal' },
    material: { nombre: 'Material',  icono: 'folder-open',  color: 'amber' },
    web:      { nombre: 'Web',       icono: 'sparkles',     color: 'pink' }
  };
  var VISIBLES = 4;
  var MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  function fechaLarga(f) { var p = f.split('-'); return +p[2] + ' de ' + MESES[+p[1] - 1] + ' de ' + p[0]; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function tarjeta(n) {
    var t = TIPOS[n.tipo] || TIPOS.material;
    var nueva = n.fecha === ultima; // «Nuevo» solo en las de la fecha más reciente
    var enlace = '';
    if (n.enlace) {
      var interno = n.enlace.charAt(0) === '#';
      var ir = interno && n.enlace.indexOf('#sec-') === 0 ? n.enlace.slice(5) : (interno && n.enlace.indexOf('#it-') === 0 ? n.enlace.slice(4).split('-')[0] : '');
      enlace = '<a class="noticia-enlace" href="' + esc(n.enlace) + '"' + (ir ? ' data-ir="' + esc(ir) + '"' : '') + (interno ? '' : ' target="_blank" rel="noopener"') + '>' +
        esc(n.enlaceTexto || 'Más información') + ' <svg class="ico"><use href="#i-' + (interno ? 'arrow-right' : 'external-link') + '"/></svg></a>';
    }
    return '<li class="noticia c-' + t.color + '">' +
      '<div class="noticia-cabeza"><span class="noticia-tipo"><svg class="ico"><use href="#i-' + t.icono + '"/></svg>' + t.nombre + '</span>' +
      (nueva ? '<span class="noticia-nueva">Nuevo</span>' : '') +
      '</div><time datetime="' + esc(n.fecha) + '">' + fechaLarga(n.fecha) + '</time>' +
      '<h3>' + esc(n.titulo) + '</h3><p>' + n.texto + '</p>' + enlace + '</li>';
  }
  lista = lista.slice().sort(function (a, b) { return a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0; });
  var ultima = lista[0].fecha;
  caja.innerHTML = lista.slice(0, VISIBLES).map(tarjeta).join('');
  var resto = lista.slice(VISIBLES);
  var mas = document.getElementById('mas-noticias');
  if (resto.length && mas) {
    mas.hidden = false;
    mas.querySelector('summary span').textContent = 'Ver ' + resto.length + (resto.length === 1 ? ' novedad anterior' : ' novedades anteriores');
    mas.querySelector('ul').innerHTML = resto.map(tarjeta).join('');
  }
})();
