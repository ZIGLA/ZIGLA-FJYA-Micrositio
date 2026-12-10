/* ============================================================================
   CONTENIDO DEL SITIO
   Este es el único archivo que hace falta editar para actualizar el sitio.
   - Las fechas van en formato AAAA-MM-DD (por ejemplo, 2026-12-10).
   - Los textos van entre comillas simples; si el texto lleva una comilla simple, escribirla como \'.
   - Un campo vacío ('') no se muestra o aparece como "próximamente".
   - NO publicar aquí datos de personas, credenciales ni el nombre del servidor de la base de datos.
   ============================================================================ */

window.SITIO = {

  // Fecha de la última vez que se editó el contenido (se muestra al pie).
  actualizado: '2026-12-10',

  // ------------------------------------------------------------------ DOCUMENTACIÓN
  documentos: [
    {
      titulo: 'Documentación técnica y funcional del tablero',
      descripcion: 'Describe qué tablas y columnas de la base de datos usa el tablero, qué se creó en el modelo de Power BI, las medidas y dónde se usa cada una, las relaciones entre tablas, las reglas de negocio y cómo operar y mantener el tablero.',
      archivo: 'https://drive.google.com/file/d/1gXNyNdmDHJBiBhn13CDJKWlujrsJDBKf/view?usp=drivesdk',   // enlace al archivo en Drive
      nota: 'Se abre en Google Drive. Hace falta una cuenta de FJYA con acceso.',
      formato: 'PDF',
      paginas: 57,
      tamano: '3,5 MB',
      fecha: '2026-12-09'
    }
    // Para agregar otro documento, copiar el bloque anterior (con su coma) y subir el archivo a la carpeta "documentos".
  ],

  // Qué contiene la documentación (se muestra como lista desplegable).
  contenidoDocumentacion: [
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
  ],

  // ------------------------------------------------------------------ TABLEROS
  // enlace: dirección del informe publicado en Power BI Service. Vacío = "Enlace próximamente".
  tableros: [
    {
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
      acceso: 'Enlace público: se abre en el navegador, sin usuario ni contraseña.',
      enlace: 'https://app.powerbi.com/view?r=eyJrIjoiYzdkM2JjODItMWQwNS00NDY0LWI0YzMtMWE0NzY3YmVmMDRmIiwidCI6ImM0NDM0YjdmLThlMDEtNDY3Yi05ODhlLWIyYjJmNjI0ZTIyMiJ9&pageName=b7c8d9e0f1a2b3c4d5e6'
    },
    {
      nombre: 'Tablero Fundación Justicia y Amor - Privado',
      paginas: 17,
      descripcion: 'Incluye todo lo del tablero general y suma el menú de reportes, el seguimiento individual de cada persona (VIVA y Ambulatorio) y la calidad y completitud de los datos. Estas vistas muestran nombres y otros datos personales.',
      incluye: [
        'Todo el contenido del tablero general',
        'Seguimiento individual: VIVA, Ambulatorio grupal y Ambulatorio individual',
        'Calidad y completitud de datos',
        'Reportes descargables a Excel'
      ],
      etiqueta: 'restringido',
      acceso: 'Uso restringido: contiene datos personales. No está publicado en línea: cada persona autorizada lo usa de forma local, en su equipo.',
      enlace: '',
      // Si hay "contacto", el botón de la tarjeta abre un correo en lugar de un enlace al tablero.
      contacto: {
        boton: 'Solicitar el tablero',
        correo: 'evaluacionymonitoreo@justiciayamor.mx',
        asunto: 'Solicitud del Tablero Fundación Justicia y Amor - Privado'
      }
    }
  ],

  // ------------------------------------------------------------------ CLASES GRABADAS
  // video: { tipo: 'drive' o 'youtube', id: 'identificador del video' }  (vacío = aún sin grabación)
  //   - Google Drive: el id es la parte larga del enlace  drive.google.com/file/d/ESTE_ID/view
  //   - YouTube:      el id es lo que sigue a  watch?v=
  // materiales: lista de { nombre: 'Presentación', enlace: 'https://...' }
  // IMPORTANTE: antes de publicar una grabación, verificar que no muestre nombres u otros datos de personas.
  clases: [
    {
      fecha: '2026-12-10',
      titulo: 'Capacitación para coordinadores de proyectos',
      publico: 'Coordinadores de proyectos de FJYA',
      horario: '13:00 a 15:00 (hora de Argentina) · 10:00 a 12:00 (hora de Ciudad de México)',
      video: { tipo: '', id: '' },
      materiales: []
    },
    {
      fecha: '2026-12-11',
      titulo: 'Capacitación para el equipo de soporte',
      publico: 'Equipo de soporte de FJYA',
      horario: '13:00 a 15:00 (hora de Argentina) · 10:00 a 12:00 (hora de Ciudad de México)',
      video: { tipo: '', id: '' },
      materiales: []
    }
  ],

  // ------------------------------------------------------------------ MANTENIMIENTO
  mantenimiento: [
    {
      icono: 'refresh',   // íconos disponibles: refresh, alerta, base
      titulo: 'Actualización de los datos',
      texto: 'Los datos se actualizan de forma programada en Power BI Service. La fecha y hora de la última actualización se ve en la página de inicio del tablero.'
    },
    {
      icono: 'alerta',
      titulo: 'Si una actualización falla',
      texto: 'Power BI conserva los datos de la última actualización exitosa y registra el error en el historial de actualización del conjunto de datos. La causa más habitual es una credencial vencida.'
    },
    {
      icono: 'base',
      titulo: 'Cuando cambia la base de datos',
      texto: 'Si la aplicación renombra o elimina una tabla o columna que usa el tablero, la actualización falla o el cálculo queda vacío. Conviene avisar antes al equipo que mantiene el tablero; la documentación indica dónde se usa cada columna.'
    }
  ],

  // ------------------------------------------------------------------ PREGUNTAS FRECUENTES
  // Para agregar una pregunta, copiar un bloque { p: '...', r: '...' } (con su coma).
  preguntas: [
    {
      p: '¿Cuál es la diferencia entre los dos tableros?',
      r: 'Comparten el mismo modelo de datos. El Tablero Fundación Justicia y Amor tiene 12 páginas y no incluye las vistas con datos personales. El Tablero Fundación Justicia y Amor - Privado tiene 17 páginas: suma el menú de reportes, el seguimiento individual y la calidad y completitud de los datos.'
    },
    {
      p: '¿Cómo accedo al tablero Privado?',
      r: 'No está publicado en línea. Se entrega como archivo para usarlo de forma local en el equipo de cada persona autorizada. Para solicitarlo, use el botón “Solicitar el tablero” de su tarjeta.'
    },
    {
      p: '¿Cada cuánto se actualizan los datos?',
      r: 'La actualización es programada en Power BI Service. La fecha y hora de la última actualización aparece en la página de inicio del tablero.'
    },
    {
      p: '¿Dónde veo cómo se calcula una medida o qué significa un indicador?',
      r: 'En la documentación técnica, que explica cada medida, en qué páginas se usa y las reglas de negocio que aplica el tablero (secciones “Medidas”, “Fórmulas de las medidas clave” y “Reglas de negocio y definiciones”).'
    },
    {
      p: '¿Dónde están las grabaciones de las clases?',
      r: 'En la sección “Clases grabadas”. La grabación y los materiales de cada clase se agregan después de que se realiza.'
    },
    {
      p: '¿Qué hago si los datos no se actualizan o el tablero muestra algo inesperado?',
      r: 'Revise la fecha de última actualización en la página de inicio. Si no es la esperada, avise al equipo técnico de FJYA, que administra la actualización de los datos.'
    }
  ],

  // ------------------------------------------------------------------ CONTACTO
  // Si correo y teléfono quedan vacíos, la caja de contacto usa el correo de solicitud del tablero Privado.
  contacto: {
    titulo: '¿Necesita ayuda?',
    texto: 'Para consultas sobre el tablero o la documentación, escribir al equipo de ZIGLA.',
    correo: '',
    telefono: ''
  }
};
