# Tablero de control · Fundación Justicia y Amor

Micrositio con las guías, las grabaciones de las jornadas y las respuestas para usar y mantener el tablero de control que ZIGLA desarrolló para Fundación Justicia y Amor (FJYA).

Es un sitio estático (HTML, CSS y JavaScript, sin instalación ni compilación) que se publica con GitHub Pages.

## Las nueve páginas

Inicio · Empezar · Administración · Coordinación de proyectos · Soporte administrativo · Diccionario de indicadores · Preguntas frecuentes · Cuidado de los datos · Pedidos y contacto.

Es un solo `index.html`; cada página tiene su dirección (`…/#/administracion`, `…/#/empezar`, etc.) y todas comparten cabecera, menú y pie.

## Qué hay en este repositorio

| Archivo o carpeta | Qué es |
|---|---|
| `index.html` | La estructura del sitio. No hace falta editarlo. |
| `datos.js` | **El contenido.** Es el único archivo que se edita para actualizar el sitio. |
| `estilos.css` | El diseño (colores y tipografía de ZIGLA y FJYA). |
| `app.js` | Arma las páginas a partir de `datos.js`. |
| `img/` | Logos y favicon. |

## Cómo está ordenado `datos.js`

1. **Enlaces y fechas** (`ENLACES` y `FECHAS`, al inicio): todo lo que apunta a Drive o a Power BI y la fecha de cada documento. Si un enlace cambia, se cambia solo ahí.
2. **Documentos**: título, descripción y qué contiene cada PDF.
3. **Tableros**: las dos versiones (pública y privada).
4. **Sesiones**: las jornadas de capacitación, su fecha, a quién van y su grabación.
5. **Páginas**: qué muestra cada página, en el orden del menú.

Un enlace vacío (`''`) no rompe nada: la página muestra "Próximamente" en lugar del botón.

## Cómo actualizar el sitio

Todo se hace desde GitHub, sin instalar nada. Cada cambio se publica solo en uno o dos minutos.

**Editar un texto o un enlace**
1. Abrir `datos.js` en el repositorio y tocar el ícono del lápiz.
2. Cambiar lo que haga falta, respetando las comillas y las comas.
3. Tocar **Commit changes**.

**Agregar o corregir un documento (PDF)**
Los PDF no están en este repositorio: viven en Google Drive, con acceso solo para cuentas de FJYA.
1. Para corregir uno que ya está: subir una versión nueva del mismo archivo en Drive (clic derecho → Administrar versiones). El enlace no cambia y el sitio lo muestra sin tocar nada.
2. Para un documento que todavía dice "Próximamente": copiar su enlace de Drive y pegarlo en `ENLACES` (por ejemplo, `guiaSoporte`).

**Poner la copia vigente de la versión privada:** pegar el enlace de la carpeta de Drive en `ENLACES.copiaVigente` y la fecha de corte en `FECHAS.copiaVigenteCorte`. La tarjeta de la versión privada pasa a mostrar "Ir a la copia vigente" y la fecha de corte; el correo queda para pedir acceso.

**Publicar la grabación de una sesión**
1. Subir el video editado a la carpeta de Drive de la sesión, con acceso solo para cuentas de FJYA.
2. Pegar el ID del video en `ENLACES.grabacion` (el ID es la parte larga del enlace `drive.google.com/file/d/ESTE_ID/view`).
3. En la sesión correspondiente de `sesiones`, completar `indice` con los minutos de cada bloque, por ejemplo `['0:00', 'Apertura']`.

**Segunda parte de la sesión 2:** la sesión 2 se dio en dos encuentros de una hora. La grabación de la parte 2 va en `ENLACES.grabacion.s2b`; mientras esté vacía, la tarjeta dice que la grabación se publicará próximamente.

**Cambiar los pasos de "Empezar":** en la página `empezar` de `datos.js`, cada paso es un bloque `{ titulo: '…', texto: '…' }` dentro de `pasos`. Un paso o una tarjeta puede llevar un botón con `enlace` y `boton`; si el enlace está vacío, el botón no se muestra.

**Preguntas frecuentes:** en la página `preguntas`, copiar un bloque `{ p: 'Pregunta', r: 'Respuesta' }` (con su coma) para agregar otra.

**Contacto:** el correo se cambia en `ENLACES.correoContacto`.

## Qué NO se puede publicar en este sitio

Este repositorio y el sitio son **públicos**: cualquiera con la dirección puede ver todos los archivos y todo el historial de cambios, incluso lo que se borre después.

- PDF, grabaciones y cualquier otro archivo de trabajo: se guardan en Drive con acceso restringido y el sitio solo los enlaza.
- Archivos `.pbix`: el modelo de datos incluye nombres, fechas de nacimiento y municipio de personas, muchas menores.
- Datos de personas, capturas de pantalla con datos reales y exportaciones a Excel.
- Credenciales, claves, nombre del servidor o de la base de datos.
- Grabaciones que muestren nombres u otros datos personales. Revisar cada video antes de enlazarlo y cortar esos tramos.
- Los guiones de las sesiones y los documentos internos de ZIGLA.
- Se enlazan archivos de Drive, nunca carpetas: una carpeta puede contener documentos internos.

El sitio pide a los buscadores que no lo indexen (`noindex` en `index.html`), pero eso no impide que lo abra quien tenga la dirección.

## Publicación

En **Settings → Pages**: Source = *Deploy from a branch*, Branch = `main`, carpeta `/ (root)`.

Dirección: `https://zigla.github.io/NOMBRE-DEL-REPOSITORIO/`

## Notas técnicas

- La tipografía Montserrat se carga desde Google Fonts. Si se prefiere no depender de un servicio externo, se pueden alojar los archivos de la fuente en el repositorio y ajustar `estilos.css`.
- Una sesión sin grabación pasa de "Próxima" a "Grabación próximamente" cuando llega su fecha.
- Los videos se muestran incrustados desde Google Drive o YouTube (este último en modo sin cookies). El sitio en sí no guarda datos de quienes lo visitan, pero Google Fonts y los videos incrustados se cargan desde servicios de Google.
