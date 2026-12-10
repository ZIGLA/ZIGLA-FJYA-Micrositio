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
  manualAdministrador: '',
  guiaCoordinacion: '',
  guiaSoporte: '',
  diccionario: '',

  // Grabaciones: el ID del video de Drive es la parte larga del enlace  drive.google.com/file/d/ESTE_ID/view
  // (solo se publican con permiso de FJYA y después de cortar los tramos con nombres de personas).
  grabacion: { s1: '', s2: '', s3: '', s4: '' },

  // Presentaciones de cada sesión (opcional: si queda vacío, no se muestra).
  presentacion: { s1: '', s2: '', s3: '', s4: '' },

  // Correo para pedir el tablero, un cambio o avisar un dato que no coincide.
  // (Confirmar con FJYA que es el correo de la administración del tablero.)
  correoContacto: 'evaluacionymonitoreo@justiciayamor.mx'
};

var FECHAS = {
  // Fecha de corte de la copia vigente de la versión privada (la última vez que se actualizó la copia).
  copiaVigenteCorte: '',

  // Fecha de cada documento (la del archivo que está en Drive).
  documentacionTecnica: '2026-12-09',
  manualAdministrador: '',
  guiaCoordinacion: '',
  guiaSoporte: '',
  diccionario: ''
};


window.SITIO = {

  // Fecha de la última vez que se editó el contenido (se muestra al pie).
  actualizado: '2026-12-10',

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
      titulo: 'Guía para encargados de proyectos',
      descripcion: 'Cómo abrir el tablero, leer los números de su programa y las evaluaciones, y saber qué corregir en la plataforma.',
      archivo: ENLACES.guiaCoordinacion,
      formato: 'PDF',
      fecha: FECHAS.guiaCoordinacion
    },
    guiaSoporte: {
      titulo: 'Guía para soporte administrativo',
      descripcion: 'Cómo sacar de la versión privada lo que hace falta para un reporte: encontrar el dato, descargarlo, controlarlo y mandar solo lo que corresponde.',
      archivo: ENLACES.guiaSoporte,
      formato: 'PDF',
      fecha: FECHAS.guiaSoporte
    },
    diccionario: {
      titulo: 'Diccionario de indicadores',
      descripcion: 'Qué cuenta cada indicador del tablero, página por página.',
      archivo: ENLACES.diccionario,
      formato: 'PDF',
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
      acceso: 'Enlace público: se abre en el navegador, sin usuario ni contraseña y sin instalar nada. Sirve para consultar y filtrar, no permite descargar datos y se actualiza sola.',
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
      acceso: 'Uso restringido: contiene datos personales. No se publica en línea: se descarga la copia vigente desde Drive y se abre en Power BI Desktop. Se comparte solo con quien arma reportes y no se reenvía ni se guarda fuera de FJYA.',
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
     - visible: false oculta la sesión del sitio (la 4 es optativa: cambiar a true si se hace).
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
      titulo: 'Coordinación de programas',
      visible: true,
      fecha: '2026-12-10',
      duracion: '2 horas',
      publico: 'Coordinadores de VIVA y de Ambulatorio',
      version: 'Versión pública',
      video: { tipo: 'drive', id: ENLACES.grabacion.s2 },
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
    },
    s4: {
      numero: 4,
      titulo: 'Cierre técnico (optativa)',
      visible: false,           // cambiar a true cuando se confirme la sesión
      fecha: '',                // fecha a acordar con el administrador del tablero
      duracion: '1 hora y 30 minutos',
      publico: 'Quienes administran el tablero en FJYA',
      version: 'Versiones pública y privada',
      video: { tipo: 'drive', id: ENLACES.grabacion.s4 },
      presentacion: ENLACES.presentacion.s4,
      indice: []
    }
  },


  /* ==========================================================================
     5. PÁGINAS (en el orden del menú)
     id: lo que va en la dirección (…/#/id).  menu: nombre corto para el menú.  titulo: nombre completo.
     bloques: lo que se muestra, de arriba hacia abajo. Tipos disponibles:
       quees · tableros · documentos (docs: claves de DOCUMENTOS) · sesiones (ids) · tarjetas (columnas: 2 o 3) ·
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
        texto: 'El tablero reúne en un solo lugar el seguimiento de los programas de la fundación. Aquí están las guías por perfil, las grabaciones de las jornadas y las respuestas a las dudas más comunes.',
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
              texto: 'Use la versión privada, en Power BI Desktop. Sigue con los primeros pasos de esta página.'
            }
          ]
        },
        {
          tipo: 'pasos',
          titulo: 'Primeros pasos con la versión privada',
          intro: 'Se hacen una sola vez; después solo hace falta descargar la copia más reciente.',
          icono: 'bandera', color: 'ico-verde', fondo: 'verde',
          pasos: [
            {
              titulo: 'Instale Power BI Desktop',
              texto: 'Se necesita en la computadora (Windows). Es gratuito y se descarga desde Microsoft Store.'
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
              titulo: 'Anote la fecha de corte',
              texto: 'Está en el nombre del archivo y es la fecha hasta la que llegan los datos. Es la que hay que poner en cualquier reporte.'
            }
          ]
        },
        {
          tipo: 'tarjetas', columnas: 2,
          titulo: 'Para moverse bien por el tablero',
          icono: 'grafico', color: 'ico-azul',
          items: [
            { icono: 'tablero', color: 'ico-azul', titulo: 'Botones con Ctrl + clic', texto: 'En Power BI Desktop los botones se usan con Ctrl + clic. También puede cambiar de página con las pestañas de abajo.' },
            { icono: 'alerta', color: 'ico-lima', titulo: 'No apriete Actualizar', texto: 'La copia no tiene acceso a la base de datos y da un error de credenciales. Los datos nuevos llegan con la próxima copia.' },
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
            { p: 'Aparece un error de credenciales', r: 'Es lo que pasa al apretar Actualizar: la copia no tiene acceso a la base de datos. No hace falta actualizar; descargue la copia más reciente de Drive.' }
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
        { tipo: 'sesiones', titulo: 'Sesión grabada', icono: 'play', color: 'ico-lima', ids: ['s1', 's4'], fondo: 'verde' },
        {
          tipo: 'tarjetas',
          titulo: 'Mantenimiento',
          intro: 'Cómo se mantienen al día los datos del tablero y qué hacer si algo cambia o falla.',
          icono: 'refresh', color: 'ico-navy',
          items: [
            { icono: 'refresh', color: 'ico-verde', titulo: 'Actualización de los datos', texto: 'Los datos se actualizan de forma programada en Power BI Service. La fecha y hora de la última actualización se ve en la página de inicio del tablero.' },
            { icono: 'alerta', color: 'ico-lima', titulo: 'Si una actualización falla', texto: 'Power BI conserva los datos de la última actualización exitosa y registra el error en el historial de actualización del conjunto de datos. La causa más habitual es una credencial vencida.' },
            { icono: 'base', color: 'ico-azul', titulo: 'Cuando cambia la base de datos', texto: 'Si la aplicación renombra o elimina una tabla o columna que usa el tablero, la actualización falla o el cálculo queda vacío. Conviene avisar antes al equipo que mantiene el tablero; la documentación indica dónde se usa cada columna.' }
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
      intro: 'Guía para encargados de proyectos y la grabación de la sesión 2.',
      bloques: [
        { tipo: 'documentos', titulo: 'Guía', icono: 'doc', color: 'ico-verde', docs: ['guiaCoordinacion'] },
        { tipo: 'sesiones', titulo: 'Sesión grabada', icono: 'play', color: 'ico-lima', ids: ['s2'], fondo: 'verde' }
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
          tipo: 'proximamente',
          titulo: 'Qué mira cada página del tablero',
          texto: 'Aquí va un resumen, página por página, de los indicadores que muestra el tablero.',
          fondo: 'azul'
        }
      ]
    },

    // ------------------------------------------------------------------ PREGUNTAS FRECUENTES
    {
      id: 'preguntas',
      menu: 'Preguntas',
      titulo: 'Preguntas frecuentes',
      icono: 'ayuda',
      intro: 'Respuestas a las dudas más comunes. Se suman las que surjan en las jornadas.',
      bloques: [
        {
          tipo: 'preguntas',
          preguntas: [
            {
              p: '¿Cuál es la diferencia entre la versión pública y la versión privada?',
              r: 'Comparten el mismo modelo de datos. El Tablero Fundación Justicia y Amor (versión pública) tiene 12 páginas y no incluye las vistas con datos personales. El Tablero Fundación Justicia y Amor - Privado (versión privada) tiene 17 páginas: suma el menú de reportes, el seguimiento individual y la calidad y completitud de los datos.'
            },
            {
              p: '¿Cómo accedo a la versión privada?',
              r: 'No se publica en línea. Se descarga la copia vigente desde Drive y se abre en Power BI Desktop. Para pedirla, escriba al correo de la página “Pedidos y contacto”.'
            },
            {
              p: '¿Cada cuánto se actualizan los datos?',
              r: 'La versión pública se actualiza de forma programada en Power BI Service y la fecha y hora de la última actualización aparece en su página de inicio. La versión privada es una copia: sus datos llegan hasta la fecha de corte de la copia vigente.'
            },
            {
              p: '¿Dónde veo cómo se calcula una medida o qué significa un indicador?',
              r: 'En la documentación técnica (página “Administración”), que explica cada medida, en qué páginas se usa y las reglas de negocio que aplica el tablero, y en el Diccionario de indicadores.'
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
          tipo: 'proximamente',
          titulo: 'Reglas para cuidar los datos personales',
          texto: 'Esta página resume qué se puede descargar de la versión privada, dónde guardar las descargas y qué enviar a un donante y qué no.'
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
        { tipo: 'contacto' }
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
