# Tablero de control · Fundación Justicia y Amor

Micrositio con la documentación, los tableros y las clases grabadas del tablero de control que ZIGLA desarrolló para Fundación Justicia y Amor (FJYA).

Es un sitio estático (HTML, CSS y JavaScript, sin instalación ni compilación) que se publica con GitHub Pages.

## Qué hay en este repositorio

| Archivo o carpeta | Qué es |
|---|---|
| `index.html` | La estructura del sitio. No hace falta editarlo. |
| `datos.js` | **El contenido** (documentos, tableros, clases, mantenimiento y contacto). Es el único archivo que se edita para actualizar el sitio. |
| `estilos.css` | El diseño (colores y tipografía de ZIGLA y FJYA). |
| `app.js` | Arma las secciones a partir de `datos.js`. |
| `img/` | Logos y favicon. |

## Cómo actualizar el sitio

Todo se hace desde GitHub, sin instalar nada. Cada cambio se publica solo en uno o dos minutos.

**Editar un texto o agregar contenido**
1. Abrir `datos.js` en el repositorio y tocar el ícono del lápiz.
2. Cambiar lo que haga falta, respetando las comillas y las comas.
3. Tocar **Commit changes**.

**Agregar la grabación de una clase**
1. Subir el video a Google Drive o YouTube.
2. En `datos.js`, dentro de esa clase, completar `video`:
   - Drive: `{ tipo: 'drive', id: 'ID_DEL_VIDEO' }`. El id es la parte larga del enlace `drive.google.com/file/d/ID_DEL_VIDEO/view`.
   - YouTube: `{ tipo: 'youtube', id: 'ID_DEL_VIDEO' }`. El id es lo que sigue a `watch?v=`.
3. Agregar los materiales en `materiales`: `{ nombre: 'Presentación', enlace: 'https://...' }`.

**Agregar la clase siguiente:** copiar un bloque de clase completo (con su coma), pegarlo debajo y cambiar fecha, título y datos.

**Poner el enlace de un tablero:** completar `enlace` con la dirección del informe en Power BI Service.

**Tablero que no está en línea (el Privado):** en lugar de `enlace`, el bloque lleva `contacto` con el correo al que se solicita; el botón de la tarjeta abre un correo con el asunto ya escrito.

**Preguntas frecuentes:** en `datos.js`, dentro de `preguntas`, copiar un bloque `{ p: 'Pregunta', r: 'Respuesta' }` (con su coma) para agregar otra. Se muestran como lista desplegable en la sección "Ayuda y contacto".

**Contacto:** si `contacto.correo` y `contacto.telefono` quedan vacíos, la caja de contacto muestra el correo de solicitud del tablero Privado. Al completar uno de los dos, pasa a mostrar esos datos.

**Mantenimiento:** cada bloque lleva un `icono` (`refresh`, `alerta` o `base`).

**Agregar o cambiar un documento**
Los documentos (PDF) no están en este repositorio: viven en Google Drive, con acceso solo para cuentas de FJYA.
1. Subir el archivo a la carpeta de Drive. Para corregir uno que ya está, subir una versión nueva del mismo archivo (clic derecho → Administrar versiones): el enlace no cambia y el sitio lo muestra sin tocar nada.
2. Para un documento nuevo, copiar su enlace de Drive y pegarlo en `archivo`, dentro de un bloque de `documentos` en `datos.js`.

## Qué NO se puede publicar en este sitio

Este repositorio y el sitio son **públicos**: cualquiera con la dirección puede ver todos los archivos y todo el historial de cambios, incluso lo que se borre después.

- PDF, grabaciones y cualquier otro archivo de trabajo: se guardan en Drive con acceso restringido y el sitio solo los enlaza.
- Archivos `.pbix`: el modelo de datos incluye nombres, fechas de nacimiento y municipio de personas, muchas menores.
- Datos de personas, capturas de pantalla con datos reales y exportaciones a Excel.
- Credenciales, claves, nombre del servidor o de la base de datos.
- Grabaciones de clases que muestren nombres u otros datos personales. Revisar cada video antes de compartirlo; si los muestra, compartirlo solo con los correos de FJYA y enlazarlo desde el sitio.

El sitio pide a los buscadores que no lo indexen (`noindex` en `index.html`), pero eso no impide que lo abra quien tenga la dirección.

## Publicación

En **Settings → Pages**: Source = *Deploy from a branch*, Branch = `main`, carpeta `/ (root)`.

Dirección: `https://zigla.github.io/NOMBRE-DEL-REPOSITORIO/`

## Notas técnicas

- La tipografía Montserrat se carga desde Google Fonts. Si se prefiere no depender de un servicio externo, se pueden alojar los archivos de la fuente en el repositorio y ajustar `estilos.css`.
- Las clases se ordenan por fecha. Una clase sin grabación pasa de "Próxima" a "Grabación próximamente" cuando llega su fecha.
- Los videos se muestran incrustados desde Google Drive o YouTube (este último en modo sin cookies). El sitio en sí no guarda datos de quienes lo visitan, pero Google Fonts y los videos incrustados se cargan desde servicios de Google.
