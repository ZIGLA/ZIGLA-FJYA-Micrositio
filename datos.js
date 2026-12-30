/* ============================================================================
   CONTENIDO DEL SITIO
   Este es el único archivo que hace falta editar para actualizar el sitio.

   Cómo está ordenado:
     1. ENLACES Y FECHAS   Todo lo que apunta a Drive o a Power BI. Si un enlace cambia, se cambia SOLO acá.
     2. DOCUMENTOS         Los PDF (título, descripción y qué contiene).
     3. TABLEROS           Las dos versiones del tablero (pública y privada).
     4. SESIONES           Las jornadas de capacitación y sus grabaciones.
     5. PÁGINAS            Qué muestra cada página del sitio, en el orden del menú.

   Reglas:
   - Las fechas van en formato AAAA-MM-DD (por ejemplo, 2026-12-10).
   - Los textos van entre comillas simples; si el texto lleva una comilla simple, escribirla como \'.
   - Un enlace vacío ('') no es un error: la página muestra "Próximamente" en lugar de un botón roto.
   - Los documentos y las grabaciones viven en Drive (acceso solo para cuentas de FJYA).
     Para corregir un PDF, subir una versión nueva del MISMO archivo en Drive: el enlace no cambia.
   - NO publicar acá datos de personas, credenciales ni el nombre del servidor o de la base de datos.
   ============================================================================ */


/* ============================================================================
   1. ENLACES Y FECHAS
   ============================================================================ */
var ENLACES = {

  // Versión pública del tablero (Power BI). Se mantiene por ahora; FJYA decide si sigue.
  tableroPublico: 'https://app.powerbi.com/view?r=eyJrIjoiYzdkM2JjODItMWQwNS00NDY0LWI0YzMtMWE0NzY3YmVmMDRmIiwidCI6ImM0NDM0YjdmLThlMDEtNDY3Yi05ODhlLWIyYjJmNjI0ZTIyMiJ9&pageName=b7c8d9e0f1a2b3c4d5e6',

  // Versión privada: carpeta de Drive donde se deja la copia vigente (la indica el administrador del tablero).
  // Mientras esté vacío, la tarjeta ofrece pedir la copia por correo.
  copiaVigente: '',

  // Documentos en PDF guardados en Drive (carpeta "6. Micrositio" y "5. Materiales para usuarios").
  // Pegar el enlace del archivo (el que termina en /view).
  documentacionTecnica: 'https://drive.google.com/file/d/1gXNyNdmDHJBiBhn13CDJKWlujrsJDBKf/view?usp=drivesdk',
  manualAdministrador: 'https://drive.google.com/file/d/1qQ_tnWWxYPoGNN_slmfspPkjyN8PP-Gv/view?usp=drivesdk',
  guiaCoordinacion: 'https://drive.google.com/file/d/1VwyXQnYjteJTkDSrAQgGQyrQxE1-w6Am/view?usp=drivesdk',
  guiaSoporte: 'https://drive.google.com/file/d/1v78VJZc0sBB71S3T4z_j4PGL_F-Bc959/view?usp=drivesdk',
  diccionario: 'https://drive.google.com/file/d/1J0qPCsZ0lcqyors4kJaRYjUu_Mw66cUh/view?usp=drivesdk',

  // Grabaciones: el ID del video de Drive es la parte larga del enlace  drive.google.com/file/d/ESTE_ID/view
  // (solo se publican con permiso de FJYA y después de cortar los tramos con nombres de personas).
  grabacion: { s1: '1XgefvbG0NvpJ16TfYNtRd-QA6UD8EoFn', s2: '1IIx21U4RSHSBVU84RJKP0ZaErWP0J5d-', s2b: '1wKevKdnAlt3Y4hPnAcgPAPlxESml-Bqu', s3: '1bU8V_rt9uuO923ZQI_8i2jdXvm3LEla_', recorrido: '1i3Id5b9-eKtNt-qpFxHRSoHzSkjGKeyV' },
  // s2b es la segunda parte de la sesión 2 (se dio en dos encuentros de una hora): grabación recortada sin los primeros 7 minutos y sin la demostración de cómo cargar el usuario y actualizar los datos (4 min 34 s), que ahora es un video aparte (ENLACES.videoCredenciales) en la página Empezar.
  // recorrido es el video de la portada: los primeros 16 minutos de la grabación "Capacitación tableros FJYA" (16/12/2026), que muestra qué hay en el sitio y dónde se encuentra cada cosa.

  // Video aparte con la demostración de cómo cargar el usuario de solo lectura y actualizar los datos (4 min 34 s).
  // Está en la carpeta "6. Micrositio" de Drive. La contraseña no se ve en pantalla. Se enlaza desde el paso 4 de Empezar.
  videoCredenciales: 'https://drive.google.com/file/d/1E2Z9lVGo91yruKuo5XEmsXpX2g7Iq50q/view?usp=drivesdk',

  // Presentaciones de cada sesión (pegar el enlace del PDF en Drive; si queda vacío, la sesión muestra "Próximamente").
  presentacion: {
    s1: 'https://drive.google.com/file/d/1nWrK7QLzK_OEvWCrrHLjxMjBIH9wYTci/view?usp=drivesdk',
    s2: 'https://drive.google.com/file/d/1W4UOva2bAXKs-JhOgz0FmgN5B06W_Sli/view?usp=drivesdk',
    s3: 'https://drive.google.com/file/d/1m6G3ZBHB_8zaA04gWZx7hRTZPpFPOfw-/view?usp=drivesdk'
    // La segunda parte de la sesión 2 usa la misma presentación que la primera.
  },

  // Correo para pedir el tablero, un cambio o avisar un dato que no coincide.
  // Es el correo de la administración del tablero (confirmado el 14/12/2026).
  correoContacto: 'evaluacionymonitoreo@justiciayamor.mx'
};

var FECHAS = {
  // Fecha de corte de la copia vigente de la versión privada (la última vez que se actualizó la copia).
  copiaVigenteCorte: '',

  // Fecha de cada documento (la del archivo que está en Drive).
  documentacionTecnica: '2026-12-09',
  manualAdministrador: '2026-12-11',
  guiaCoordinacion: '2026-12-11',
  guiaSoporte: '2026-12-11',
  diccionario: '2026-12-11'
};


// Enlace de correo con el asunto ya escrito (para los botones de las páginas).
function correoCon(asunto) {
  return 'mailto:' + ENLACES.correoContacto + '?subject=' + encodeURIComponent(asunto);
}


window.SITIO = {

  // Fecha de la última vez que se editó el contenido (se muestra al pie).
  actualizado: '2026-12-17',

  enlaces: ENLACES,
  fechas: FECHAS,

  // Aviso que acompaña a todo documento o grabación guardado en Drive.
  notaDrive: 'Se abre en Google Drive. Hace falta una cuenta de FJYA con acceso.',


  /* ==========================================================================
     2. DOCUMENTOS
     archivo: el enlace viene de ENLACES (arriba). Vacío = "Próximamente".
     ========================================================================== */
  documentos: {
    manual: {
      titulo: 'Manual del administrador',
      descripcion: 'Cómo mantener el tablero: publicar la versión pública, dejar andando la actualización programada y preparar y compartir la copia de la versión privada.',
      archivo: ENLACES.manualAdministrador,
      formato: 'PDF',
      paginas: 5,
      tamano: '326 KB',
      fecha: FECHAS.manualAdministrador
    },
    tecnica: {
      titulo: 'Documentación técnica y funcional del tablero',
      descripcion: 'Describe qué tablas y columnas de la base de datos usa el tablero, qué se creó en el modelo de Power BI, las medidas y dónde se usa cada una, las relaciones entre tablas, las reglas de negocio y cómo operar y mantener el tablero.',
      archivo: ENLACES.documentacionTecnica,
      formato: 'PDF',
      paginas: 57,
      tamano: '3,5 MB',
      fecha: FECHAS.documentacionTecnica,
      // Se muestra como lista desplegable debajo del documento.
      contiene: [
        ['Resumen', 'Qué es el tablero, cuántas tablas, medidas y páginas tiene.'],
        ['Contexto y alcance', 'Los programas de FJYA, qué se pidió y qué se entregó.'],
        ['Arquitectura de la solución', 'De dónde vienen los datos, cómo se actualizan y cómo está configurado el modelo.'],
        ['Estructura del informe', 'Mapa de navegación, filtros y detalle de cada una de las páginas.'],
        ['Tablas de la base de datos utilizadas', 'Cada tabla y columna que se importa y dónde se usa.'],
        ['Columnas calculadas y tablas creadas', 'Lo que se agregó en el modelo y para qué sirve.'],
        ['Modelo de datos y relaciones', 'Diagrama del modelo y detalle de cada relación.'],
        ['Medidas y fórmulas clave', 'Qué calcula cada medida, en qué páginas se usa y las fórmulas principales.'],
        ['Reglas de negocio y parámetros editables', 'Las definiciones que aplica el tablero y los valores que se pueden cambiar.'],
        ['Seguridad y privacidad', 'Columnas con datos personales y dónde se muestran.'],
        ['Operación y mantenimiento', 'Quién hace qué, rutina de actualización y cómo agregar una evaluación nueva.'],
        ['Anexos', 'Columnas sin uso y glosario.']
      ]
    },
    guiaCoordinacion: {
      titulo: 'Guía para coordinación de proyectos',
      descripcion: 'Cómo abrir el tablero (en el navegador o en Power BI Desktop), leer los números de su programa y las evaluaciones, descargar un reporte desde Desktop y saber qué corregir en la plataforma.',
      archivo: ENLACES.guiaCoordinacion,
      formato: 'PDF',
      paginas: 3,
      tamano: '284 KB',
      fecha: FECHAS.guiaCoordinacion
    },
    guiaSoporte: {
      titulo: 'Guía para soporte administrativo',
      descripcion: 'Cómo sacar de la versión privada lo que hace falta para un reporte: encontrar el dato, descargarlo, controlarlo y mandar solo lo que corresponde.',
      archivo: ENLACES.guiaSoporte,
      formato: 'PDF',
      paginas: 2,
      tamano: '259 KB',
      fecha: FECHAS.guiaSoporte
    },
    diccionario: {
      titulo: 'Diccionario de indicadores',
      descripcion: 'Qué cuenta cada indicador del tablero, página por página.',
      archivo: ENLACES.diccionario,
      formato: 'PDF',
      paginas: 5,
      tamano: '328 KB',
      fecha: FECHAS.diccionario
    }
  },


  /* ==========================================================================
     3. TABLEROS (las dos versiones)
     ========================================================================== */
  tableros: [
    {
      version: 'Versión pública',
      nombre: 'Tablero Fundación Justicia y Amor',
      paginas: 12,
      descripcion: 'Tablero de uso general. Reúne la cobertura y el perfil de la población, las actividades y sesiones, la asistencia y el avance, la atención terapéutica y las evaluaciones, sin las vistas que muestran datos de personas.',
      incluye: [
        'Cobertura y perfil de población',
        'Actividades, sesiones y atención',
        'Asistencia, permanencia y avance',
        'Atención terapéutica',
        'Evaluaciones: proceso y cambio personal, competencias de padres y madres, VIVA por etapa y tamizaje POSIT'
      ],
      etiqueta: 'abierto',   // 'abierto' o 'restringido': define la etiqueta de la tarjeta
      acceso: 'Enlace público: se abre en el navegador, sin usuario ni contraseña y sin instalar nada. Sirve para consultar y filtrar, no permite descargar datos y se actualiza sola, 8 veces al día.',
      enlace: ENLACES.tableroPublico
    },
    {
      version: 'Versión privada',
      nombre: 'Tablero Fundación Justicia y Amor - Privado',
      paginas: 17,
      descripcion: 'Incluye todo lo del tablero general y suma el menú de reportes, el seguimiento individual de cada persona (VIVA y Ambulatorio) y la calidad y completitud de los datos. Estas vistas muestran nombres y otros datos personales.',
      incluye: [
        'Todo el contenido del tablero general',
        'Seguimiento individual: VIVA, Ambulatorio grupal y Ambulatorio individual',
        'Calidad y completitud de datos',
        'Reportes descargables a Excel',
        'Se abre en Power BI Desktop y tiene una fecha de corte'
      ],
      etiqueta: 'restringido',
      acceso: 'Uso restringido: contiene datos personales. No se publica en línea: se descarga la copia vigente desde Drive y se abre en Power BI Desktop. Se comparte solo con quien arma reportes y no se reenvía ni se guarda fuera de FJYA. La copia no tiene un horario fijo de actualización: la administración del tablero la actualiza cuando se le pide.',
      // Con enlace a la copia vigente (ENLACES.copiaVigente) el botón principal pasa a "Ir a la copia vigente"
      // y el correo queda para pedir acceso. Sin enlace, el botón abre un correo.
      copiaVigente: ENLACES.copiaVigente,
      copiaVigenteCorte: FECHAS.copiaVigenteCorte,
      enlace: '',
      contacto: {
        boton: 'Solicitar el tablero',
        botonAcceso: 'Pedir acceso por correo',
        correo: ENLACES.correoContacto,
        asunto: 'Solicitud del Tablero Fundación Justicia y Amor - Privado'
      }
    }
  ],


  /* ==========================================================================
     4. SESIONES (jornadas de capacitación)
     - visible: false oculta la sesión del sitio.
     - parte: si la sesión se dio en varios encuentros, el número de cada parte (la 2 tuvo dos, de una hora cada una).
     - fecha vacía = "Fecha por acordar".
     - video: queda vacío hasta que se publica la grabación editada (ver ENLACES.grabacion).
     - indice: minutos de cada bloque del video ya editado, por ejemplo  ['0:00', 'Apertura'].
     - Los horarios no se publican: dependen de la zona horaria de cada persona.
     ========================================================================== */
  sesiones: {
    s1: {
      numero: 1,
      titulo: 'Traspaso y puesta en marcha',
      visible: true,
      fecha: '2026-12-09',
      duracion: '45 minutos',
      publico: 'Quienes administran el tablero en FJYA',
      version: 'Versiones pública y privada',
      video: { tipo: 'drive', id: ENLACES.grabacion.s1 },
      presentacion: ENLACES.presentacion.s1,
      indice: []
    },
    s2: {
      numero: 2,
      parte: 1,
      titulo: 'Coordinación de proyectos',
      visible: true,
      fecha: '2026-12-10',
      duracion: '1 hora',
      publico: 'Coordinadores de VIVA y de Ambulatorio',
      version: 'Versión pública',
      video: { tipo: 'drive', id: ENLACES.grabacion.s2 },
      presentacion: ENLACES.presentacion.s2,
      indice: []
    },
    // Segunda parte de la sesión 2: no se pudo hacer un encuentro de 2 horas y se dieron dos de 1 hora.
    s2b: {
      numero: 2,
      parte: 2,
      titulo: 'Coordinación de proyectos',
      visible: true,
      fecha: '2026-12-14',
      duracion: '1 hora',
      publico: 'Coordinadores de VIVA y de Ambulatorio',
      video: { tipo: 'drive', id: ENLACES.grabacion.s2b },
      presentacion: ENLACES.presentacion.s2,
      indice: []
    },
    s3: {
      numero: 3,
      titulo: 'Reportes',
      visible: true,
      fecha: '2026-12-11',
      duracion: '1 hora y 30 minutos',
      publico: 'Quienes arman reportes para donantes',
      version: 'Versión privada, en Power BI Desktop',
      video: { tipo: 'drive', id: ENLACES.grabacion.s3 },
      presentacion: ENLACES.presentacion.s3,
      indice: []
    }
  },


  /* ==========================================================================
     5. PÁGINAS (en el orden del menú)
     id: lo que va en la dirección (…/#/id).  menu: nombre corto para el menú.  titulo: nombre completo.
     bloques: lo que se muestra, de arriba hacia abajo. Tipos disponibles:
       quees · tableros · documentos (docs: claves de DOCUMENTOS) · sesiones (ids) · video (video: { tipo, id }) · tarjetas (columnas: 2 o 3) ·
       pasos · preguntas · enlaces · contacto · proximamente
     Una tarjeta o un paso puede llevar  enlace: 'https://…', boton: 'Texto del botón'  (si el enlace está vacío, no se muestra).
     ========================================================================== */
  paginas: [

    // ------------------------------------------------------------------ INICIO
    {
      id: 'inicio',
      menu: 'Inicio',
      titulo: 'Tablero de control Fundación Justicia y Amor',
      hero: {
        kicker: 'ZIGLA · Fundación Justicia y Amor',
        titulo: ['Tablero de control', 'Fundación Justicia y Amor'],
        texto: 'El tablero reúne en un solo lugar el seguimiento de los programas de la fundación: VIVA, Ambulatorio, Residencial y Magis. Aquí están las guías por perfil, las grabaciones de las jornadas y las respuestas a las dudas más comunes.',
        perfilesTitulo: '¿Cuál es su perfil?',
        perfiles: [
          { pagina: 'administracion', titulo: 'Administración', texto: 'Publicar, mantener la actualización y compartir la copia privada.', icono: 'admin', color: 'ico-navy' },
          { pagina: 'coordinacion', titulo: 'Coordinación de proyectos', texto: 'Leer los números de su programa y las evaluaciones.', icono: 'grafico', color: 'ico-azul' },
          { pagina: 'soporte', titulo: 'Soporte administrativo', texto: 'Descargar datos, controlarlos y armar reportes.', icono: 'reporte', color: 'ico-verde' }
        ],
        // Acciones de la portada. 'tableroPublico' abre la versión pública; 'empezar' lleva a la página Empezar.
        acciones: ['tableroPublico', 'empezar']
      },
      bloques: [
        {
          tipo: 'video',
          titulo: 'Recorrido por el sitio',
          intro: 'Un video de 16 minutos que muestra qué hay en el sitio y dónde se encuentra cada cosa.',
          icono: 'play', color: 'ico-lima', fondo: 'verde',
          video: { tipo: 'drive', id: ENLACES.grabacion.recorrido }
        },
        {
          tipo: 'quees',
          titulo: 'Qué es el tablero y para qué sirve',
          icono: 'tablero', color: 'ico-verde',
          parrafos: [
            'Es un solo tablero de Power BI que reúne el seguimiento de los programas de la fundación: personas, sesiones, asistencia, avance hacia las metas y evaluaciones.',
            'Los datos salen de la plataforma de FJYA, donde los equipos cargan personas, sesiones y evaluaciones.'
          ],
          puntosTitulo: 'Sirve para',
          puntos: [
            { icono: 'grafico', color: 'ico-azul', titulo: 'Usar', texto: 'Encontrar y leer los números de cada programa, con los filtros correctos.' },
            { icono: 'refresh', color: 'ico-navy', titulo: 'Mantener', texto: 'Actualizar la copia del tablero, controlarla y compartirla con el equipo.' },
            { icono: 'reporte', color: 'ico-verde', titulo: 'Reportar', texto: 'Preparar reportes para donantes con datos controlados y cuidados.' }
          ]
        },
        {
          tipo: 'tableros',
          titulo: 'Las dos versiones del tablero',
          intro: 'Son datos de una población sensible: el detalle de cada persona queda solo para quien lo necesita para trabajar. Por eso hay dos versiones, con el mismo modelo de datos.',
          icono: 'tablero', color: 'ico-azul', fondo: 'verde'
        }
      ]
    },

    // ------------------------------------------------------------------ EMPEZAR
    {
      id: 'empezar',
      menu: 'Empezar',
      titulo: 'Empezar',
      icono: 'bandera',
      intro: 'Los pasos para abrir el tablero por primera vez y usarlo bien.',
      bloques: [
        {
          tipo: 'tarjetas', columnas: 2,
          titulo: '¿Qué versión necesita?',
          intro: 'Depende de lo que vaya a hacer con el tablero.',
          icono: 'tablero', color: 'ico-azul',
          items: [
            {
              icono: 'globo', color: 'ico-verde',
              titulo: 'Consultar y filtrar',
              texto: 'Use la versión pública. Se abre en el navegador con un enlace, sin instalar nada. No permite descargar datos.',
              enlace: ENLACES.tableroPublico, boton: 'Abrir la versión pública'
            },
            {
              icono: 'candado', color: 'ico-navy',
              titulo: 'Descargar datos o armar reportes',
              texto: 'Use la versión privada, en Power BI Desktop. Siga con los primeros pasos de esta página.'
            }
          ]
        },
        {
          tipo: 'pasos',
          titulo: 'Primeros pasos con la versión privada',
          intro: 'Se hacen una sola vez; después alcanza con actualizar los datos o con descargar la copia más reciente.',
          icono: 'bandera', color: 'ico-verde', fondo: 'verde',
          pasos: [
            {
              titulo: 'Instale Power BI Desktop',
              texto: 'Se necesita en la computadora (Windows). Es gratuito y se descarga desde Microsoft Store o desde https://www.microsoft.com/es-es/download/details.aspx?id=58494'
            },
            {
              titulo: 'Descargue la copia vigente de Drive',
              texto: 'La administración del tablero deja una copia en una carpeta compartida de Drive; el enlace está en la tarjeta de la versión privada, en Inicio. Descargue siempre la más reciente.',
              enlace: ENLACES.copiaVigente, boton: 'Ir a la copia vigente'
            },
            {
              titulo: 'Ábrala desde su computadora',
              texto: 'La copia que descarga es suya: puede filtrar y explorar sin afectar a nadie.'
            },
            {
              titulo: 'Actualice los datos con su usuario de solo lectura',
              texto: 'Para actualizar hace falta un usuario de solo lectura de la base de datos: quien lo quiera debe pedirlo a la administración del tablero. Con el usuario, en Power BI Desktop, abra Archivo › Opciones y configuración › Configuración de origen de datos › Editar permisos, cárguelo y use Actualizar.',
              enlace: ENLACES.videoCredenciales, boton: 'Ver cómo se hace en video (4 min)'
            },
            {
              titulo: 'Anote la fecha de corte',
              texto: 'Es la fecha hasta la que llegan los datos: la del nombre del archivo o, si usted actualizó, la de su actualización. Es la que hay que poner en cualquier reporte.'
            }
          ]
        },
        {
          tipo: 'tarjetas', columnas: 2,
          titulo: 'Para moverse bien por el tablero',
          icono: 'grafico', color: 'ico-azul',
          items: [
            { icono: 'tablero', color: 'ico-azul', titulo: 'Botones con Ctrl + clic', texto: 'En Power BI Desktop los botones se usan con Ctrl + clic. También puede cambiar de página con las pestañas de abajo.' },
            { icono: 'alerta', color: 'ico-lima', titulo: 'Actualizar pide su usuario', texto: 'El botón Actualizar trae los datos más nuevos y necesita su usuario de solo lectura. Si no lo cargó, da un error de credenciales.' },
            { icono: 'check', color: 'ico-verde', titulo: 'Revise los filtros antes de leer un número', texto: 'Los filtros se combinan entre sí. “Borrar todos los filtros”, en cada página, la deja como al abrirla.' },
            { icono: 'refresh', color: 'ico-navy', titulo: 'Si algo se rompe, descargue otra copia', texto: 'Si la copia deja de funcionar o algo se borró por error, vuelva a descargarla.' }
          ]
        },
        {
          tipo: 'preguntas',
          titulo: 'Si algo no funciona',
          icono: 'ayuda', color: 'ico-lima', fondo: 'azul',
          preguntas: [
            { p: 'Un botón no hace nada', r: 'En Power BI Desktop los botones se usan con Ctrl + clic.' },
            { p: 'No se ve el mapa', r: 'En Power BI Desktop, abra Archivo › Opciones y configuración › Opciones › Seguridad, permita los objetos visuales de mapa y reinicie Power BI Desktop.' },
            { p: 'Aparece un error de credenciales al actualizar', r: 'Falta cargar su usuario de solo lectura o la credencial venció. En Power BI Desktop, abra Archivo › Opciones y configuración › Configuración de origen de datos › Editar permisos y cárguelo de nuevo. Si no tiene usuario, pídalo a la administración del tablero.' }
          ]
        },
        {
          tipo: 'enlaces',
          titulo: 'Siguiente paso',
          intro: 'Con la copia abierta, siga con la guía de su perfil.',
          icono: 'flecha', color: 'ico-verde',
          enlaces: [
            { pagina: 'administracion', texto: 'Administración' },
            { pagina: 'coordinacion', texto: 'Coordinación de proyectos' },
            { pagina: 'soporte', texto: 'Soporte administrativo' }
          ]
        }
      ]
    },

    // ------------------------------------------------------------------ ADMINISTRACIÓN
    {
      id: 'administracion',
      menu: 'Administración',
      titulo: 'Administración',
      icono: 'admin',
      intro: 'Manual del administrador, documentación técnica y la grabación de la sesión 1.',
      bloques: [
        { tipo: 'documentos', titulo: 'Documentos', icono: 'doc', color: 'ico-verde', docs: ['manual', 'tecnica'] },
        { tipo: 'sesiones', titulo: 'Sesión grabada', icono: 'play', color: 'ico-lima', ids: ['s1'], fondo: 'verde' },
        {
          tipo: 'tarjetas', columnas: 2,
          titulo: 'Mantenimiento',
          intro: 'Cómo se mantienen al día los datos del tablero y qué hacer si algo cambia o falla.',
          icono: 'refresh', color: 'ico-navy',
          items: [
            { icono: 'refresh', color: 'ico-verde', titulo: 'Actualización de los datos', texto: 'La versión pública se actualiza de forma programada en Power BI Service, 8 veces al día. La fecha y hora de la última actualización se ve en la página de inicio del tablero. La copia de la versión privada no tiene horario fijo: se actualiza cuando alguien la pide.' },
            { icono: 'alerta', color: 'ico-lima', titulo: 'Si una actualización falla', texto: 'Power BI conserva los datos de la última actualización exitosa y registra el error en el historial de actualización del conjunto de datos. La causa más habitual es una credencial vencida.' },
            { icono: 'base', color: 'ico-azul', titulo: 'Cuando cambia la base de datos', texto: 'Si la aplicación renombra o elimina una tabla o columna que usa el tablero, la actualización falla o el cálculo queda vacío. Conviene avisar antes al equipo que mantiene el tablero; la documentación indica dónde se usa cada columna.' },
            { icono: 'personas', color: 'ico-navy', titulo: 'Usuarios de solo lectura', texto: 'Quien use la versión privada en su computadora puede pedir a la administración un usuario de solo lectura de la base de datos. Con él puede actualizar los datos de su copia.' }
          ],
          nota: 'El detalle de la rutina de actualización y de los cambios en la base de datos está en la sección “Operación y mantenimiento” de la documentación técnica.',
          fondo: 'azul'
        }
      ]
    },

    // ------------------------------------------------------------------ COORDINACIÓN DE PROYECTOS
    {
      id: 'coordinacion',
      menu: 'Coordinación',
      titulo: 'Coordinación de proyectos',
      icono: 'grafico',
      intro: 'Guía para coordinación de proyectos y las grabaciones de la sesión 2, que se dio en dos encuentros de una hora.',
      bloques: [
        { tipo: 'documentos', titulo: 'Guía', icono: 'doc', color: 'ico-verde', docs: ['guiaCoordinacion'] },
        { tipo: 'sesiones', titulo: 'Sesión grabada', icono: 'play', color: 'ico-lima', ids: ['s2', 's2b'], fondo: 'verde' }
      ]
    },

    // ------------------------------------------------------------------ SOPORTE ADMINISTRATIVO
    {
      id: 'soporte',
      menu: 'Soporte',
      titulo: 'Soporte administrativo',
      icono: 'reporte',
      intro: 'Guía para soporte administrativo y la grabación de la sesión 3.',
      bloques: [
        { tipo: 'documentos', titulo: 'Guía', icono: 'doc', color: 'ico-verde', docs: ['guiaSoporte'] },
        { tipo: 'sesiones', titulo: 'Sesión grabada', icono: 'play', color: 'ico-lima', ids: ['s3'], fondo: 'verde' }
      ]
    },

    // ------------------------------------------------------------------ DICCIONARIO DE INDICADORES
    {
      id: 'diccionario',
      menu: 'Diccionario',
      titulo: 'Diccionario de indicadores',
      icono: 'libro',
      intro: 'Qué cuenta cada indicador, por página del tablero.',
      bloques: [
        { tipo: 'documentos', titulo: 'Documento', icono: 'doc', color: 'ico-verde', docs: ['diccionario'] },
        {
          tipo: 'tabla',
          titulo: 'Qué responde cada página del tablero',
          intro: 'Un resumen por página, con el nombre que lleva cada botón del tablero. El diccionario explica cada indicador, de dónde sale y qué tener en cuenta al leerlo.',
          icono: 'tablero', color: 'ico-azul', fondo: 'azul',
          columnas: ['Página', 'Preguntas que responde', 'Versión'],
          filas: [
            ['Cobertura y perfil de la población', '¿A cuántas personas llegamos? ¿Qué edad y sexo tienen? ¿En qué municipios y estados están?', 'Pública y privada'],
            ['Actividades, sesiones y atención por programa', '¿Cuántas sesiones y talleres dimos, en qué meses y en qué estados? ¿Cuántos grupos están activos? ¿Cuántas terapias hubo?', 'Pública y privada'],
            ['Asistencia, permanencia y avance', '¿Cuántas personas siguen activas, cuántas dejaron de venir y cuántas terminaron? ¿Cómo va cada grupo frente a la meta de 24 sesiones?', 'Pública y privada'],
            ['Atención terapéutica', '¿Cuántas personas están en terapia, cuántas ingresaron en los últimos 3 meses y cuántas sesiones tiene cada una? Se puede ver por terapeuta.', 'Pública y privada'],
            ['Proceso y cambio personal - VIVA y Ambulatorio', '¿Cómo cambió el resultado de las personas entre la primera, la segunda y la tercera medición?', 'Pública y privada'],
            ['Competencias de padres y madres', '¿Cómo avanzaron las competencias de madres y padres entre una medición y otra?', 'Pública y privada'],
            ['Evaluaciones VIVA por etapa', '¿En qué nivel (1 a 4) está cada capacidad?', 'Pública y privada'],
            ['Evaluaciones VIVA por etapa - Detalle por pregunta', '¿Qué preguntas tienen el nivel más bajo?', 'Pública y privada'],
            ['Tamizaje POSIT', '¿Qué proporción de las aplicaciones está en riesgo, y en qué áreas?', 'Pública y privada'],
            ['Vista VIVA, Vista Ambulatorio Grupal y Vista Ambulatorio Individual - Seguimiento individual', 'Una fila por persona y una columna por sesión, para el seguimiento caso a caso y para descargar.', 'Solo privada'],
            ['Calidad y completitud de datos', '¿Qué personas tienen datos incompletos? ¿Quiénes pueden estar duplicadas? ¿Qué grupos y sesiones tienen información pendiente?', 'Solo privada']
          ],
          nota: 'Inicio tiene un botón por cada menú: Coordinación de proyectos, Evaluaciones y, en la versión privada, Reportes.'
        },
        {
          tipo: 'tarjetas',
          titulo: 'Conceptos que usan todas las páginas',
          intro: 'Conviene tenerlos presentes al leer cualquier número.',
          icono: 'libro', color: 'ico-verde',
          items: [
            { icono: 'base', color: 'ico-azul', titulo: 'Fuente de los datos', texto: 'Todo sale de la plataforma de registro de FJYA. El tablero no corrige ni completa datos: si algo falta o está mal cargado en la plataforma, se ve igual en el tablero.' },
            { icono: 'personas', color: 'ico-verde', titulo: 'Persona', texto: 'Cada persona registrada en la plataforma. Las personas dadas de baja (registro descartado) no se cuentan.' },
            { icono: 'doc', color: 'ico-navy', titulo: 'Inscripción', texto: 'El alta de una persona en un programa y, en los programas grupales, en un grupo. Una persona puede tener varias inscripciones.' },
            { icono: 'check', color: 'ico-lima', titulo: 'Asistencia válida', texto: 'Una asistencia marcada como “presente”. Si la misma asistencia quedó registrada dos veces para la misma sesión, se cuenta una sola vez.' },
            { icono: 'calendario', color: 'ico-azul', titulo: 'Fechas', texto: 'Los filtros de Año y Mes usan la fecha de la sesión o la fecha de inicio de la inscripción, según el indicador. Los datos confiables son los cargados desde julio de 2026, cuando empezó a usarse la plataforma.' },
            { icono: 'reloj', color: 'ico-verde', titulo: 'Los últimos 3 meses se cuentan desde hoy', texto: '“Sin asistencia reciente” y “Nuevos ingresos” miran los últimos 3 meses desde el día en que se abre el tablero, no desde la fecha de los datos. En una copia vieja pueden diferir de los de la copia más nueva.' }
          ]
        }
      ]
    },

    // ------------------------------------------------------------------ PREGUNTAS FRECUENTES
    {
      id: 'preguntas',
      menu: 'Preguntas',
      titulo: 'Preguntas frecuentes',
      icono: 'ayuda',
      intro: 'Respuestas a las dudas más comunes, tomadas de las guías y de las jornadas. Se suman las que surjan.',
      bloques: [
        {
          tipo: 'preguntas',
          titulo: 'Versiones y acceso',
          icono: 'tablero', color: 'ico-azul',
          preguntas: [
            {
              p: '¿Cuál es la diferencia entre la versión pública y la versión privada?',
              r: 'Comparten el mismo modelo de datos. El Tablero Fundación Justicia y Amor (versión pública) tiene 12 páginas y no incluye las vistas con datos personales. El Tablero Fundación Justicia y Amor - Privado (versión privada) tiene 17 páginas: suma el menú de reportes, el seguimiento individual y la calidad y completitud de los datos.'
            },
            {
              p: '¿Cómo accedo a la versión privada?',
              r: 'No se publica en línea. Se descarga la copia vigente desde Drive y se abre en Power BI Desktop. Para pedirla, y para que le den su usuario de solo lectura, escriba al correo de la página “Pedidos y contacto”.'
            },
            {
              p: '¿Cada cuánto se actualizan los datos?',
              r: 'La versión pública se actualiza sola, 8 veces al día, y la fecha y hora de la última actualización aparece en su página de inicio. La versión privada es una copia: sus datos llegan hasta la fecha de corte de la copia. La administración del tablero deja una copia nueva cuando se le pide (no hay un horario fijo), y cada persona puede actualizar los datos de su copia cuando quiera con su usuario de solo lectura.'
            },
            {
              p: '¿Cómo actualizo los datos de mi copia?',
              r: 'Con un usuario de solo lectura, que se pide a la administración del tablero. Con el usuario, en Power BI Desktop, abra Archivo › Opciones y configuración › Configuración de origen de datos › Editar permisos, cárguelo y use Actualizar.'
            },
            {
              p: '¿Puedo cambiar un gráfico o agregar uno?',
              r: 'En su copia personal, sí, pero esos cambios no llegan a nadie más y se pierden con la próxima copia. Los cambios que valen para todos se piden a la administración del tablero, desde la página “Pedidos y contacto”.'
            },
            {
              p: 'Un botón no hace nada',
              r: 'En Power BI Desktop los botones se usan con Ctrl + clic.'
            }
          ]
        },
        {
          tipo: 'preguntas',
          titulo: 'Leer los números',
          icono: 'grafico', color: 'ico-verde', fondo: 'verde',
          preguntas: [
            {
              p: 'Antes de leer o copiar un número, ¿qué reviso?',
              r: 'Qué filtros están puestos. Los filtros se combinan entre sí y un clic en un gráfico también filtra el resto de la página. “Borrar todos los filtros” deja la página como al abrirla.'
            },
            {
              p: '¿Por qué un número no coincide con mi registro?',
              r: 'Revise primero los filtros y la fecha de corte de la copia. Si sigue sin coincidir, puede ser un dato mal cargado en la plataforma: la página de calidad de datos de la versión privada ayuda a encontrarlo. Avise con el caso concreto desde la página “Pedidos y contacto”.'
            },
            {
              p: 'Los números de un mes anterior cambiaron. ¿Por qué?',
              r: 'Los datos de meses anteriores pueden cambiar si alguien completó o corrigió registros en la plataforma. Compare siempre con la misma fecha de corte.'
            },
            {
              p: '¿Por qué “Nuevos ingresos” o “Sin asistencia reciente” cambian de una copia a otra?',
              r: 'Esos indicadores miran los últimos 3 meses contados desde el día en que se abre el tablero, no desde la fecha de los datos. En una copia vieja pueden no coincidir con los de la copia más nueva.'
            },
            {
              p: 'Una persona aparece dos veces',
              r: 'Puede estar duplicada en la plataforma. Búsquela en la tabla de posibles duplicados de la página de calidad (versión privada) y avise para que se corrija en la plataforma: el tablero no corrige ni completa datos.'
            },
            {
              p: '¿Cómo sé si las personas mejoraron en una evaluación?',
              r: 'Use una modalidad de comparación (por ejemplo M1-M2): así se comparan solo las personas que respondieron las dos mediciones.'
            },
            {
              p: '¿Puedo confiar en un promedio de evaluación con pocas personas?',
              r: 'Con pocas personas evaluadas (menos de 10, por ejemplo), el promedio cambia mucho con un solo caso. Mire siempre la tarjeta “Personas evaluadas”.'
            }
          ]
        },
        {
          tipo: 'preguntas',
          titulo: 'Descargar y reportar',
          icono: 'descargar', color: 'ico-navy',
          preguntas: [
            {
              p: '¿Cómo descargo los datos de una tabla?',
              r: 'Solo se puede en la versión privada. Pase el mouse sobre la tabla, abra el menú de los tres puntos y elija Exportar datos: se descarga un archivo CSV que se abre en Excel, con lo que muestra el visual y los filtros que estén puestos.'
            },
            {
              p: 'La descarga trae menos filas de las que esperaba',
              r: 'Revise los filtros de la página y los que quedaron puestos al hacer clic en un gráfico. “Borrar todos los filtros” los quita todos.'
            },
            {
              p: 'Los acentos se ven mal en Excel',
              r: 'Abra el archivo desde Datos › Desde texto/CSV y elija la codificación UTF-8.'
            },
            {
              p: '¿Hay un límite de filas por descarga?',
              r: 'Desde Power BI Desktop, 30.000 filas. Si una tabla tiene más, divida la descarga por año, programa o estado.'
            },
            {
              p: '¿Qué le mando a un donante?',
              r: 'Solo lo que pidió. Si le alcanzan los totales, no mande listados con nombres. Vea la página “Cuidado de los datos”.'
            }
          ]
        },
        {
          tipo: 'preguntas',
          titulo: 'Dónde está cada cosa',
          icono: 'libro', color: 'ico-lima', fondo: 'azul',
          preguntas: [
            {
              p: '¿Dónde veo cómo se calcula una medida o qué significa un indicador?',
              r: 'En el Diccionario de indicadores, y en la documentación técnica (página “Administración”), que explica cada medida, en qué páginas se usa y las reglas de negocio que aplica el tablero.'
            },
            {
              p: '¿Dónde están las grabaciones de las jornadas?',
              r: 'En la página de cada perfil (“Administración”, “Coordinación de proyectos” y “Soporte administrativo”), debajo de la guía. Se publican cuando la grabación está editada.'
            }
          ]
        }
      ]
    },

    // ------------------------------------------------------------------ CUIDADO DE LOS DATOS
    {
      id: 'datos',
      menu: 'Cuidado de los datos',
      titulo: 'Cuidado de los datos',
      icono: 'escudo',
      intro: 'Qué se puede descargar, dónde guardarlo y qué mandar a donantes.',
      bloques: [
        {
          tipo: 'tarjetas',
          titulo: 'Qué hay que cuidar',
          intro: 'El tablero tiene información sensible de las personas que acompaña FJYA.',
          icono: 'candado', color: 'ico-navy',
          items: [
            { icono: 'personas', color: 'ico-navy', titulo: 'Los datos de las personas', texto: 'Las vistas de seguimiento individual de la versión privada tienen nombre, edad, sexo, grupo étnico, lugar de residencia y asistencia a terapia. Son datos sensibles.' },
            { icono: 'candado', color: 'ico-azul', titulo: 'La copia del tablero', texto: 'Tiene los datos de todas las personas. Se comparte solo con permiso de Lector y no se reenvía ni se guarda fuera de FJYA.' },
            { icono: 'descargar', color: 'ico-verde', titulo: 'Las descargas', texto: 'Guárdelas solo en las carpetas de trabajo de la fundación, no las envíe por correo o chat a personas externas y borre las que ya no use.' }
          ]
        },
        {
          tipo: 'tarjetas', columnas: 2,
          titulo: 'Qué se puede descargar',
          icono: 'descargar', color: 'ico-verde', fondo: 'verde',
          items: [
            { icono: 'globo', color: 'ico-verde', titulo: 'Versión pública: nada', texto: 'Sirve para consultar y filtrar. No permite descargar datos y no muestra datos de personas.' },
            { icono: 'candado', color: 'ico-navy', titulo: 'Versión privada: lo que muestra cada tabla', texto: 'Se descarga lo que muestra el visual, con los filtros puestos. Desde Power BI Desktop el límite es de 30.000 filas por descarga: si una tabla tiene más, divida por año, programa o estado.' }
          ]
        },
        {
          tipo: 'pasos',
          titulo: 'Cómo descargar y guardar bien',
          icono: 'descargar', color: 'ico-azul',
          pasos: [
            { titulo: 'Ponga los filtros que pide el reporte', texto: 'Programa, año, mes, estado, municipio, comunidad o grupo.' },
            { titulo: 'Exporte los datos', texto: 'Pase el mouse sobre la tabla, abra el menú de los tres puntos y elija Exportar datos. Se descarga un archivo CSV.' },
            { titulo: 'Guárdelo con un nombre que diga qué es y la fecha de corte', texto: 'Por ejemplo: qué datos son, el territorio, el período y la fecha de corte de la copia.' },
            { titulo: 'Ábralo en Excel', texto: 'Si los acentos se ven mal, use Datos › Desde texto/CSV y elija la codificación UTF-8.' }
          ]
        },
        {
          tipo: 'pasos',
          titulo: 'Antes de mandar algo a un donante',
          icono: 'reporte', color: 'ico-lima', fondo: 'azul',
          pasos: [
            { titulo: 'Mande solo lo que pidió', texto: 'Si al donante le alcanzan los totales, no mande listados con nombres.' },
            { titulo: 'Quite las columnas que no necesita', texto: 'En especial los nombres y otros datos personales, si el reporte puede ir con totales.' },
            { titulo: 'Controle la descarga', texto: 'El total de filas o la suma de la descarga tiene que coincidir con la tarjeta de la página con los mismos filtros.' },
            { titulo: 'Anote la fecha de corte en el reporte', texto: 'Es la fecha que lleva el nombre de la copia del tablero.' }
          ],
          nota: 'Estas son las pautas de las guías y de las jornadas. Si FJYA tiene una política de datos personales, esa política manda.'
        }
      ]
    },

    // ------------------------------------------------------------------ PEDIDOS Y CONTACTO
    {
      id: 'contacto',
      menu: 'Contacto',
      titulo: 'Pedidos y contacto',
      icono: 'correo',
      intro: 'Cómo pedir un cambio en el tablero o avisar un dato que no coincide.',
      bloques: [
        {
          tipo: 'tarjetas',
          titulo: 'Qué le conviene escribir',
          icono: 'correo', color: 'ico-azul',
          items: [
            {
              icono: 'grafico', color: 'ico-azul', titulo: 'Pedir un cambio en el tablero',
              texto: 'Los cambios que valen para todos se piden a la administración del tablero. Cuente en qué página, qué quiere ver distinto y para qué lo necesita. Los cambios que hace en su copia personal no llegan a nadie más.',
              enlace: correoCon('Pedido de cambio en el tablero'), boton: 'Escribir un pedido'
            },
            {
              icono: 'alerta', color: 'ico-lima', titulo: 'Avisar un dato que no coincide',
              texto: 'Primero revise los filtros y la fecha de corte de su copia. Si sigue sin coincidir, escriba con el caso concreto: la página, los filtros que tenía puestos, el número que ve, el que esperaba y la fecha de corte. No incluya nombres ni documentos de personas.',
              enlace: correoCon('Dato que no coincide en el tablero'), boton: 'Avisar un dato'
            },
            {
              icono: 'base', color: 'ico-verde', titulo: 'Datos mal cargados',
              texto: 'Los duplicados, las localidades mal escritas y los datos incompletos se corrigen en la plataforma, no en el tablero. Cada coordinación corrige los de su programa.'
            }
          ]
        },
        { tipo: 'contacto', fondo: 'verde' }
      ]
    }
  ],

  // Caja de contacto de la página "Pedidos y contacto". Si el correo queda vacío se usa ENLACES.correoContacto.
  contacto: {
    titulo: '¿Necesita ayuda?',
    texto: 'Escriba a este correo para pedir la versión privada, un cambio en el tablero o avisar un dato que no coincide.',
    correo: '',
    telefono: ''
  }
};
