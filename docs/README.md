# Web del curso

Web estática (HTML, CSS y JavaScript sin dependencias de compilación) que se publica con **GitHub Pages** desde la carpeta `docs/` de la rama `main`.

## Publicarla

1. En GitHub: **Settings → Pages**.
2. En *Build and deployment* elige **Deploy from a branch**, rama `main` y carpeta `/docs`.
3. A los pocos minutos estará en `https://jmsocuellamos.github.io/Curso_ML4legos/`.

## Actualizar el catálogo de cuadernos

El listado de bloques, cuadernos, laboratorios y proyecto está en `docs/data/curso.js` y se genera leyendo el repositorio:

```bash
python scripts/generar_catalogo.py
```

Ejecútalo cada vez que añadas, renombres o actualices cuadernos y sube el `curso.js` resultante.

- **Orden del curso y puntos de control**: lista `ESTRUCTURA` de `scripts/generar_catalogo.py`. Para intercalar un laboratorio o proyecto nuevo, añade una entrada de tipo `laboratorio` o `proyecto` en la posición que corresponda; `requiere` indica cuántos casos debe completar el estudiante para superarlo.
- **Dificultad (1 a 5 estrellas)**: diccionario `DIFICULTAD` de `scripts/generar_catalogo.py`, por código de cuaderno (por ejemplo `"C-05": 4`). Los que no aparecen se muestran como "Dificultad por definir".
- **Nombre corto en el mapa**: campo `corto` de cada entrada de `ESTRUCTURA`.
- **Profesorado**: sección `#profesorado` de `index.html`.
- **Títulos**: se toman del primer encabezado de cada cuaderno.
- **Distintivo ML4legos**: aparece solo cuando una celda de código instala o importa `ML4legos`.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura de la página |
| `assets/estilo.css` | Estilos (tema claro y oscuro, colores por bloque) |
| `assets/app.js` | Pintado de la ruta y progreso del estudiante |
| `assets/iconos.js` | Iconos [Lucide](https://lucide.dev) (licencia ISC) |
| `data/curso.js` | Catálogo generado: no editar a mano |

El progreso de cada estudiante se guarda en su navegador (`localStorage`); no hay cuentas ni servidor. Desde la propia web puede descargar una copia y cargarla en otro ordenador.

## Caché del navegador

GitHub Pages deja que los navegadores guarden CSS y JS unos 10 minutos. Para que un cambio se vea al momento, `index.html` enlaza los recursos con `?v=AAAAMMDDhhmm`: cambia ese número en las cuatro líneas cada vez que modifiques `estilo.css`, `app.js`, `iconos.js` o `curso.js`.

## Novedades

Las noticias del apartado «Novedades» están en `data/noticias.js`. Para publicar una, añádela arriba de la lista con su fecha, tipo (`paquete`, `cuaderno`, `material` o `web`), título, texto y, si quieres, un enlace; después sube el número `?v=` de `index.html`. Se muestran las cuatro más recientes y el resto queda en «Ver novedades anteriores». La etiqueta «Nuevo» aparece en las de la fecha más reciente.
