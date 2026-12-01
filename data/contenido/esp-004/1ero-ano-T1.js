/**
 * ESP-004: Soporte Técnico Informático
 * Nivel: 1ro BTI | Trimestre 1
 * 10 temas de Fundamentos de Soporte, Mesa de Ayuda y Atención al Usuario
 */

export const temasEsp004_1ro_T1 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: 'esp-004-1ro-t1-1', modulo: 'esp-004', nivel: '1ro', trimestre: 1, unidad: 1,
    titulo: 'Fundamentos del Soporte Técnico y la Mesa de Ayuda (Help Desk)',
    introduccion: 'El soporte técnico no es solo "arreglar computadoras"; es una disciplina estructurada que garantiza la continuidad operativa de una organización. La Mesa de Ayuda (Help Desk) es el primer punto de contacto entre los usuarios y el departamento de TI, y su eficiencia define la percepción de calidad del servicio tecnológico.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Según estudios de la industria, el 80% de las incidencias de TI son problemas recurrentes y conocidos (contraseñas olvidadas, impresoras atascadas, lentitud por actualizaciones). Un buen Help Desk documenta estas soluciones en una "Base de Conocimiento" para resolverlas en minutos.' },
    paraQueSirve: '• Comprender el rol del técnico de soporte en una organización\n• Diferenciar entre Help Desk (primer nivel) y Service Desk (gestión integral)\n• Entender el ciclo de vida de una incidencia\n• Preparar la base para la atención profesional al usuario',
    desarrollo: {
      subtemas: [
        { titulo: '1.1 ¿Qué es el Soporte Técnico?', contenido: '<p>Es el conjunto de actividades, procedimientos y herramientas destinadas a resolver problemas relacionados con el hardware, software y redes de una organización. Su objetivo principal es <strong>restaurar el servicio lo antes posible</strong> y minimizar el impacto en la productividad del usuario.</p>' },
        { titulo: '1.2 La Mesa de Ayuda (Help Desk)', contenido: '<p>Es el punto único de contacto (SPOC - Single Point of Contact) para los usuarios:</p><ul style="padding-left:1.5rem;"><li><strong>Funciones:</strong> Recibir, registrar, clasificar y resolver (o escalar) incidencias y solicitudes de servicio.</li><li><strong>Canales de atención:</strong> Teléfono, correo electrónico, chat, portal de autoservicio y atención presencial.</li><li><strong>Objetivo:</strong> Ser la "cara amable" y eficiente de TI.</li></ul>' },
        { titulo: '1.3 Help Desk vs. Service Desk', contenido: '<p>Aunque se usan como sinónimos, hay una diferencia clave según ITIL:</p><ul style="padding-left:1.5rem;"><li><strong>Help Desk:</strong> Enfocado en resolver incidentes técnicos de forma reactiva (ej. "mi PC no enciende").</li><li><strong>Service Desk:</strong> Enfocado en la gestión integral de servicios de TI, incluyendo solicitudes de servicio (ej. "necesito una licencia de software nuevo"), gestión de activos y mejora continua.</li></ul>' },
        { titulo: '1.4 Niveles de Soporte (Tier 1, Tier 2, Tier 3)', contenido: '<p>La estructura de escalado para resolver problemas complejos:</p><ul style="padding-left:1.5rem;"><li><strong>Nivel 1 (L1):</strong> Resolución de incidencias básicas, guía al usuario, registro de tickets. (Ej. reseteo de contraseñas).</li><li><strong>Nivel 2 (L2):</strong> Técnicos especializados que resuelven problemas que L1 no pudo (ej. configuración de redes, fallos de software complejo).</li><li><strong>Nivel 3 (L3):</strong> Expertos, ingenieros de sistemas o fabricantes. Abordan fallos de infraestructura crítica, servidores o código.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Centralizado', explicacion: 'Un solo punto de entrada para todas las solicitudes.' },
      { titulo: 'Estructurado', explicacion: 'Sigue procesos definidos (registro, clasificación, resolución).' },
      { titulo: 'Medible', explicacion: 'Se evalúa mediante métricas (tiempo de respuesta, satisfacción).' },
      { titulo: 'Humano', explicacion: 'La comunicación y empatía son tan importantes como la solución técnica.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Eficiencia', explicacion: 'Organiza el flujo de trabajo de TI.' },
        { titulo: 'Trazabilidad', explicacion: 'Queda registro de todo lo que sucede.' },
        { titulo: 'Satisfacción', explicacion: 'El usuario se siente atendido y escuchado.' }
      ],
      desventajas: [
        { titulo: 'Cuello de botella', explicacion: 'Si no hay suficiente personal, los tickets se acumulan.' },
        { titulo: 'Dependencia', explicacion: 'Si el Help Desk cae, los usuarios no saben a quién acudir.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Niveles de Soporte Técnico',
      columnas: ['Nivel', 'Perfil del Técnico', 'Tipo de Incidencias', 'Tiempo de Resolución'],
      filas: [
        ['Nivel 1 (L1)', 'Técnico generalista, buenas habilidades de comunicación', 'Básicas, conocidas, guiadas por manuales', 'Minutos a pocas horas'],
        ['Nivel 2 (L2)', 'Técnico especializado (redes, sistemas, hardware)', 'Complejas, requieren acceso remoto o presencial', 'Horas a un día'],
        ['Nivel 3 (L3)', 'Ingeniero senior, arquitecto de TI o fabricante', 'Críticas, de infraestructura o bugs de software', 'Días o semanas']
      ]
    },
    videos: [
      { titulo: '¿Qué es un Help Desk y cómo funciona?', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v1_1', duracion: '12:30' },
      { titulo: 'Diferencia entre Help Desk y Service Desk', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v1_2', duracion: '10:45' },
      { titulo: 'Niveles de soporte técnico explicados', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v1_3', duracion: '14:20' },
      { titulo: 'El ciclo de vida de un ticket de soporte', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v1_4', duracion: '11:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: 'esp-004-1ro-t1-2', modulo: 'esp-004', nivel: '1ro', trimestre: 1, unidad: 1,
    titulo: 'Clasificación y Priorización de Incidencias',
    introduccion: 'No todas las fallas tienen la misma urgencia. Un servidor caído afecta a toda la empresa, mientras que un mouse defectuoso afecta a una sola persona. Saber clasificar y priorizar incidencias es la habilidad que permite al técnico de soporte manejar la presión y resolver lo más crítico primero.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'La matriz de priorización se calcula multiplicando el IMPACTO (cuántas personas o procesos se ven afectados) por la URGENCIA (qué tan rápido necesita resolverse para evitar daños mayores). Una incidencia de Alto Impacto y Alta Urgencia es CRÍTICA.' },
    paraQueSirve: '• Identificar la naturaleza de una falla (hardware, software, red, usuario)\n• Calcular el nivel de prioridad de un ticket\n• Gestionar el tiempo y los recursos de TI de forma eficiente\n• Comunicar expectativas realistas al usuario',
    desarrollo: {
      subtemas: [
        { titulo: '2.1 Tipos de Incidencias', contenido: '<p>Clasificación según la naturaleza del problema:</p><ul style="padding-left:1.5rem;"><li><strong>Hardware:</strong> Fallos físicos (PC no enciende, disco duro ruidoso, pantalla rota, periféricos dañados).</li><li><strong>Software:</strong> Errores de aplicación, sistema operativo corrupto, licencias vencidas, virus/malware.</li><li><strong>Red y Conectividad:</strong> Sin internet, lentitud en la red, no accede a recursos compartidos, WiFi caído.</li><li><strong>Accesos y Permisos:</strong> Contraseña olvidada, cuenta bloqueada, falta de permisos para una carpeta.</li><li><strong>Solicitudes de Servicio:</strong> No es una falla, sino un pedido (instalar un software nuevo, entregar un equipo a un nuevo empleado).</li></ul>' },
        { titulo: '2.2 Matriz de Impacto y Urgencia', contenido: '<p>Cómo determinar la prioridad:</p><ul style="padding-left:1.5rem;"><li><strong>Impacto:</strong> ¿A cuántos usuarios o procesos de negocio afecta? (Bajo: 1 usuario, Medio: un departamento, Alto: toda la empresa).</li><li><strong>Urgencia:</strong> ¿Qué tan rápido debe resolverse para evitar pérdidas graves? (Baja: puede esperar días, Media: debe resolverse hoy, Alta: debe resolverse en minutos/horas).</li></ul>' },
        { titulo: '2.3 Niveles de Prioridad', contenido: '<p>Resultado de la matriz:</p><ul style="padding-left:1.5rem;"><li><strong>P1 - Crítica:</strong> Caída de servicios core (ej. servidor de correo, ERP). Resolución inmediata (SLA < 1 hora).</li><li><strong>P2 - Alta:</strong> Un departamento completo no puede trabajar. Resolución en pocas horas (SLA < 4 horas).</li><li><strong>P3 - Media:</strong> Un usuario no puede trabajar pero tiene alternativas, o fallo en equipo individual. Resolución en el día (SLA < 8 horas).</li><li><strong>P4 - Baja:</strong> Solicitudes de servicio, fallos cosméticos o problemas que no impiden trabajar. Resolución en días (SLA < 72 horas).</li></ul>' },
        { titulo: '2.4 El SLA (Acuerdo de Nivel de Servicio)', contenido: '<p>Es el "contrato" entre TI y el usuario/empresa:</p><ul style="padding-left:1.5rem;"><li><strong>Definición:</strong> Tiempo máximo acordado para responder y resolver una incidencia según su prioridad.</li><li><strong>Importancia:</strong> Establece expectativas claras. Si el SLA de P1 es 1 hora, el técnico sabe que debe correr.</li><li><strong>Penalizaciones:</strong> En empresas externas, no cumplir el SLA puede generar multas o descuentos en la facturación.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Objetiva', explicacion: 'Se basa en criterios medibles (impacto/urgencia), no en quién grita más fuerte.' },
      { titulo: 'Dinámica', explicacion: 'La prioridad puede subir o bajar según evolucione la situación.' },
      { titulo: 'Estratégica', explicacion: 'Permite a TI enfocarse en lo que realmente importa para el negocio.' },
      { titulo: 'Comunicable', explicacion: 'Ayuda a explicar al usuario por qué su ticket no es el primero en la fila.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Orden', explicacion: 'Evita el caos y la atención por "orden de llegada" ciego.' },
        { titulo: 'Eficiencia', explicacion: 'Los recursos se asignan donde más se necesitan.' },
        { titulo: 'Transparencia', explicacion: 'El usuario entiende los tiempos de espera.' }
      ],
      desventajas: [
        { titulo: 'Subjetividad inicial', explicacion: 'A veces es difícil estimar el impacto real al principio del reporte.' },
        { titulo: 'Presión', explicacion: 'Los tickets P1 y P2 generan mucho estrés en el equipo de soporte.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Ejemplos de Priorización',
      columnas: ['Incidencia', 'Impacto', 'Urgencia', 'Prioridad Resultante'],
      filas: [
        ['Caída del servidor de correo de toda la empresa', 'Alto (todos)', 'Alta (negocio detenido)', 'P1 - Crítica'],
        ['La impresora del departamento de contabilidad no funciona', 'Medio (departamento)', 'Media (pueden imprimir en otro lado)', 'P3 - Media'],
        ['El CEO no puede abrir un archivo de Word', 'Bajo (1 usuario)', 'Alta (es el CEO)', 'P2 - Alta (por perfil de usuario)'],
        ['Solicitud de instalar Adobe Photoshop', 'Bajo (1 usuario)', 'Baja (no es urgente)', 'P4 - Baja']
      ]
    },
    videos: [
      { titulo: 'Cómo clasificar incidencias de TI', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v2_1', duracion: '14:30' },
      { titulo: 'Matriz de Impacto y Urgencia explicada', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v2_2', duracion: '12:45' },
      { titulo: '¿Qué es un SLA en soporte técnico?', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v2_3', duracion: '11:20' },
      { titulo: 'Gestión de prioridades en mesas de ayuda', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v2_4', duracion: '10:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: 'esp-004-1ro-t1-3', modulo: 'esp-004', nivel: '1ro', trimestre: 1, unidad: 1,
    titulo: 'Gestión de Tickets y Herramientas de Registro',
    introduccion: 'Si no está registrado, no existe. El ticket es la unidad básica de trabajo en el soporte técnico. Un buen sistema de tickets no solo organiza las tareas, sino que genera historial, métricas y conocimiento para toda la organización.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los sistemas de tickets modernos usan IA para sugerir soluciones automáticas basándose en tickets similares resueltos en el pasado, e incluso pueden asignar automáticamente el ticket al técnico con la habilidad específica para resolverlo.' },
    paraQueSirve: '• Registrar incidencias de forma estandarizada\n• Dar seguimiento al estado de cada solicitud\n• Generar reportes y métricas de desempeño\n• Construir una base de conocimiento histórica',
    desarrollo: {
      subtemas: [
        { titulo: '3.1 ¿Qué es un Ticket de Soporte?', contenido: '<p>Es un registro digital (o físico) que documenta una solicitud o incidencia desde que se reporta hasta que se cierra. Contiene:</p><ul style="padding-left:1.5rem;"><li><strong>Datos del usuario:</strong> Nombre, departamento, contacto.</li><li><strong>Descripción del problema:</strong> Síntomas, mensajes de error, pasos para reproducirlo.</li><li><strong>Clasificación:</strong> Tipo (hardware/software/red) y Prioridad (P1-P4).</li><li><strong>Estado:</strong> Abierto, En Progreso, Esperando Usuario, Resuelto, Cerrado.</li><li><strong>Historial:</strong> Notas de las acciones tomadas por los técnicos.</li></ul>' },
        { titulo: '3.2 Ciclo de Vida de un Ticket', contenido: '<p>El flujo estándar que sigue una incidencia:</p><ol style="padding-left:1.5rem;"><li><strong>Creación/Registro:</strong> El usuario reporta el problema (vía email, teléfono, portal).</li><li><strong>Clasificación y Priorización:</strong> El L1 categoriza y asigna la prioridad.</li><li><strong>Asignación:</strong> Se asigna a un técnico o grupo específico (ej. Grupo de Redes).</li><li><strong>Investigación y Diagnóstico:</strong> El técnico analiza y trabaja en la solución.</li><li><strong>Resolución:</strong> Se aplica la solución y se informa al usuario.</li><li><strong>Validación y Cierre:</strong> El usuario confirma que funciona y el ticket se cierra.</li></ol>' },
        { titulo: '3.3 Herramientas de Gestión de Tickets (ITSM)', contenido: '<p>Software especializado para gestionar el soporte:</p><ul style="padding-left:1.5rem;"><li><strong>Jira Service Management:</strong> Muy popular, altamente personalizable, integrado con desarrollo.</li><li><strong>Freshservice / Zendesk:</strong> Interfaces amigables, fuertes en atención al cliente y automatización.</li><li><strong>GLPI / osTicket:</strong> Soluciones Open Source, muy usadas en instituciones educativas y PYMES.</li><li><strong>ServiceNow:</strong> La plataforma enterprise más robusta del mercado.</li></ul>' },
        { titulo: '3.4 La Base de Conocimiento (Knowledge Base)', contenido: '<p>El activo más valioso de un Help Desk:</p><ul style="padding-left:1.5rem;"><li><strong>¿Qué es?</strong> Un repositorio de artículos con soluciones a problemas comunes (ej. "Cómo configurar el correo en el celular", "Pasos para resetear la contraseña").</li><li><strong>Beneficio:</strong> Permite el <strong>autoservicio</strong> (el usuario resuelve solo sin crear ticket) y ayuda a los técnicos L1 a resolver más rápido.</li><li><strong>Mantenimiento:</strong> Debe actualizarse constantemente con cada incidencia nueva o cambio en los sistemas.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Trazable', explicacion: 'Permite seguir el historial completo de una incidencia.' },
      { titulo: 'Colaborativo', explicacion: 'Múltiples técnicos pueden comentar y trabajar en el mismo ticket.' },
      { titulo: 'Medible', explicacion: 'Genera datos para calcular SLAs, tiempos de resolución y satisfacción.' },
      { titulo: 'Estandarizado', explicacion: 'Obliga a seguir un proceso ordenado.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Organización', explicacion: 'Ninguna solicitud se pierde o se olvida.' },
        { titulo: 'Eficiencia', explicacion: 'La base de conocimiento acelera las resoluciones.' },
        { titulo: 'Mejora continua', explicacion: 'Los reportes muestran qué falla más para prevenirlo.' }
      ],
      desventajas: [
        { titulo: 'Curva de aprendizaje', explicacion: 'Las herramientas ITSM pueden ser complejas de configurar.' },
        { titulo: 'Burocracia', explicacion: 'Si se abusa de los campos obligatorios, puede ralentizar el registro.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Estados típicos de un Ticket',
      columnas: ['Estado', 'Significado', 'Responsable'],
      filas: [
        ['Nuevo / Abierto', 'Acaba de ser creado, aún no se asigna', 'Sistema / Help Desk L1'],
        ['En Progreso', 'Un técnico ya está trabajando en él', 'Técnico asignado'],
        ['En Espera (Pendiente)', 'Se necesita información o acción del usuario', 'Usuario'],
        ['Resuelto', 'El técnico aplicó la solución, falta confirmación', 'Usuario'],
        ['Cerrado', 'El usuario confirmó o pasaron X días sin respuesta', 'Sistema / Help Desk']
      ]
    },
    videos: [
      { titulo: 'Cómo gestionar tickets de soporte eficientemente', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v3_1', duracion: '15:30' },
      { titulo: 'Introducción a GLPI y osTicket (Open Source)', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v3_2', duracion: '18:45' },
      { titulo: 'El ciclo de vida de un incidente en ITIL', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v3_3', duracion: '12:20' },
      { titulo: 'Cómo crear una Base de Conocimiento efectiva', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v3_4', duracion: '14:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-1-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: 'esp-004-1ro-t1-4', modulo: 'esp-004', nivel: '1ro', trimestre: 1, unidad: 1,
    titulo: 'Habilidades Blandas y Comunicación con el Usuario',
    introduccion: 'Un técnico brillante que no sabe comunicarse es un técnico ineficaz. El 50% del soporte técnico es resolver el problema técnico; el otro 50% es hacer que el usuario se sienta escuchado, respetado y seguro. Las habilidades blandas son el diferenciador entre un buen técnico y un excelente profesional de TI.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Según encuestas de satisfacción de TI, los usuarios perdonan más fácilmente un tiempo de resolución largo si el técnico se comunicó bien, fue empático y mantuvo al usuario informado, que un tiempo corto con un técnico grosero o indiferente.' },
    paraQueSirve: '• Establecer rapport y confianza con el usuario desde el primer contacto\n• Manejar usuarios frustrados o enojados sin tomarlo personal\n• Explicar soluciones técnicas en lenguaje no técnico\n• Garantizar una experiencia de servicio positiva',
    desarrollo: {
      subtemas: [
        { titulo: '4.1 La Empatía en el Soporte Técnico', contenido: '<p>Es la capacidad de ponerse en el lugar del usuario:</p><ul style="padding-left:1.5rem;"><li><strong>Validar la frustración:</strong> "Entiendo que es frustrante no poder imprimir el reporte para la reunión, vamos a solucionarlo juntos."</li><li><strong>No minimizar el problema:</strong> Para el usuario, su problema es el más importante en ese momento, aunque para TI sea "solo reiniciar el router".</li><li><strong>Escucha activa:</strong> Dejar que el usuario termine de explicar sin interrumpir, y hacer preguntas para confirmar entendimiento.</li></ul>' },
        { titulo: '4.2 Manejo de Usuarios Difíciles o Enojados', contenido: '<p>Técnicas para desescalar conflictos:</p><ul style="padding-left:1.5rem;"><li><strong>Mantener la calma:</strong> No responder a la agresión con agresión. Respirar y mantener un tono de voz bajo y pausado.</li><li><strong>No tomarlo personal:</strong> El usuario está enojado con la situación o la tecnología, no contigo.</li><li><strong>Cambiar el foco a la solución:</strong> "Entiendo su molestia, Sr. Pérez. Para poder ayudarle lo más rápido posible, ¿podría decirme qué mensaje exacto le aparece en la pantalla?"</li><li><strong>Establecer límites con respeto:</strong> Si hay insultos, se puede decir: "Quiero ayudarle, pero necesito que nos comuniquemos con respeto para poder avanzar."</li></ul>' },
        { titulo: '4.3 Comunicación Técnica a No Técnicos', contenido: '<p>Evitar la jerga (tecnicismos) que confunde al usuario:</p><ul style="padding-left:1.5rem;"><li><strong>Malo:</strong> "El servidor DNS no está resolviendo las peticiones, hay que flushar la caché."</li><li><strong>Bueno:</strong> "El sistema que traduce los nombres de las páginas web está fallando. Voy a limpiar la memoria temporal de su computadora para que vuelva a funcionar."</li><li><strong>Usar analogías:</strong> "El ancho de banda es como una autopista; si hay muchos autos (descargas), el tráfico se vuelve lento."</li></ul>' },
        { titulo: '4.4 La Comunicación Proactiva', contenido: '<p>No esperar a que el usuario pregunte "¿cómo va mi ticket?":</p><ul style="padding-left:1.5rem;"><li><strong>Al recibir:</strong> "Hola Juan, he recibido tu ticket #1234 y ya lo estoy revisando."</li><li><strong>Si hay demora:</strong> "Juan, el problema es más complejo de lo que pensaba, necesito un poco más de tiempo. Te actualizo en 30 minutos."</li><li><strong>Al resolver:</strong> "Juan, ya está resuelto. Por favor prueba y me confirmas. Quedo atento."</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Humana', explicacion: 'Pone a la persona en el centro, no a la máquina.' },
      { titulo: 'Clara', explicacion: 'Evita malentendidos y reduce la ansiedad del usuario.' },
      { titulo: 'Profesional', explicacion: 'Mantiene el respeto y la ética en todo momento.' },
      { titulo: 'Resolutiva', explicacion: 'Siempre orientada a avanzar hacia la solución.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Satisfacción', explicacion: 'Usuarios felices, incluso cuando hay fallos técnicos.' },
        { titulo: 'Reputación', explicacion: 'El departamento de TI es visto como un aliado, no como un enemigo.' },
        { titulo: 'Menos estrés', explicacion: 'Las interacciones fluyen mejor y hay menos conflictos.' }
      ],
      desventajas: [
        { titulo: 'Requiere práctica', explicacion: 'No es innato, hay que entrenar la inteligencia emocional.' },
        { titulo: 'Toma tiempo', explicacion: 'Explicar con empatía y claridad toma más tiempo que dar una orden seca.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Comunicación Efectiva vs. Inefectiva',
      columnas: ['Situación', 'Comunicación Inefectiva', 'Comunicación Efectiva'],
      filas: [
        ['Usuario no sabe explicar el error', '"Tiene que saber decirme qué sale en la pantalla"', '"No se preocupe, ¿podría leerme exactamente lo que dice el mensaje de error?"'],
        ['La solución tomará tiempo', '"Esto es complicado, espere"', '"Voy a necesitar unos 20 minutos para revisar esto a fondo. ¿Le parece si le aviso en cuanto termine?"'],
        ['El usuario cometió un error', '"Usted borró el archivo, no puedo hacer nada"', '"Parece que el archivo fue eliminado accidentalmente. Vamos a revisar si podemos recuperarlo de la copia de seguridad."']
      ]
    },
    videos: [
      { titulo: 'Habilidades blandas para técnicos de TI', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v4_1', duracion: '16:30' },
      { titulo: 'Cómo manejar clientes enojados en soporte técnico', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v4_2', duracion: '14:45' },
      { titulo: 'Explicar tecnología a no técnicos (sin jerga)', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v4_3', duracion: '12:20' },
      { titulo: 'La importancia de la comunicación proactiva', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v4_4', duracion: '10:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-1-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: 'esp-004-1ro-t1-5', modulo: 'esp-004', nivel: '1ro', trimestre: 1, unidad: 1,
    titulo: 'Herramientas Básicas de Diagnóstico en Sistemas Operativos',
    introduccion: 'Antes de abrir el gabinete o formatear la PC, el técnico debe agotar las herramientas de diagnóstico integradas en el sistema operativo. Conocer estos comandos y utilidades permite identificar rápidamente si el problema es de red, de recursos, de software o de hardware.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El comando "ping" fue creado en 1983 por Mike Muuss, inspirado en el sonido del sonar de los submarinos. Más de 40 años después, sigue siendo la herramienta #1 para diagnosticar conectividad de red en todo el mundo.' },
    paraQueSirve: '• Diagnosticar problemas de conectividad de red de forma rápida\n• Identificar cuellos de botella de recursos (CPU, RAM, Disco)\n• Revisar logs de errores del sistema operativo\n• Realizar un primer filtro antes de escalar la incidencia',
    desarrollo: {
      subtemas: [
        { titulo: '5.1 Diagnóstico de Red en Windows y Linux', contenido: '<p>Los comandos esenciales que todo técnico debe dominar:</p><ul style="padding-left:1.5rem;"><li><strong>ping [IP/Dominio]:</strong> Verifica conectividad básica y latencia. (Ej: <code>ping 8.8.8.8</code>).</li><li><strong>ipconfig (Win) / ip a (Linux):</strong> Muestra la configuración IP actual. <code>ipconfig /all</code> muestra la MAC y el DNS.</li><li><strong>tracert (Win) / traceroute (Linux):</strong> Muestra la ruta y los saltos hasta el destino. Útil para ver dónde se cae la conexión.</li><li><strong>nslookup [dominio]:</strong> Verifica si el DNS está resolviendo correctamente los nombres.</li><li><strong>netstat -an:</strong> Muestra las conexiones activas y los puertos a la escucha.</li></ul>' },
        { titulo: '5.2 Monitoreo de Recursos del Sistema', contenido: '<p>Cuando el usuario dice "mi PC está lenta":</p><ul style="padding-left:1.5rem;"><li><strong>Administrador de Tareas (Ctrl+Shift+Esc):</strong> Pestaña "Rendimiento" para ver uso de CPU, Memoria, Disco y Red en tiempo real. Pestaña "Procesos" para ver qué aplicación consume más.</li><li><strong>Monitor de Recursos (resmon):</strong> Vista más detallada de qué archivos o puertos está usando cada proceso.</li><li><strong>Linux (top / htop):</strong> Equivalentes en terminal para ver procesos y consumo de recursos.</li></ul>' },
        { titulo: '5.3 Visor de Eventos (Windows) y Logs (Linux)', contenido: '<p>El historial clínico del sistema operativo:</p><ul style="padding-left:1.5rem;"><li><strong>Visor de Eventos (eventvwr.msc):</strong> Registra errores de Aplicación, Seguridad y Sistema. Clave para encontrar por qué un servicio falló o por qué hubo un apagado inesperado.</li><li><strong>Linux (/var/log/syslog o journalctl):</strong> Archivos de texto que registran todo lo que sucede en el sistema. Se filtran con <code>grep</code> para buscar errores.</li></ul>' },
        { titulo: '5.4 Herramientas de Sistema y Mantenimiento', contenido: '<p>Utilidades para reparar problemas comunes:</p><ul style="padding-left:1.5rem;"><li><strong>sfc /scannow:</strong> Escanea y repara archivos de sistema de Windows corruptos.</li><li><strong>chkdsk:</strong> Verifica la integridad del disco duro y repara errores lógicos del sistema de archivos.</li><li><strong>msconfig / systemctl:</strong> Para gestionar los programas y servicios que inician con el sistema (útil para detectar malware o software que ralentiza el arranque).</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Nativas', explicacion: 'Vienen integradas en el SO, no requieren instalación.' },
      { titulo: 'Rápidas', explicacion: 'Dan resultados en segundos.' },
      { titulo: 'No invasivas', explicacion: 'No modifican el sistema (excepto las de reparación).' },
      { titulo: 'Fundamentales', explicacion: 'Son el primer paso en cualquier troubleshooting.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Inmediatez', explicacion: 'Permiten un diagnóstico preliminar al instante.' },
        { titulo: 'Gratuidad', explicacion: 'No cuestan dinero ni licencias.' },
        { titulo: 'Versatilidad', explicacion: 'Sirven para el 80% de los problemas comunes.' }
      ],
      desventajas: [
        { titulo: 'Interfaz básica', explicacion: 'Algunas (como netstat o logs crudos) son difíciles de leer para principiantes.' },
        { titulo: 'Limitadas', explicacion: 'No detectan fallos físicos de hardware (para eso se usan herramientas específicas).' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Comandos de Red: Windows vs. Linux',
      columnas: ['Función', 'Windows', 'Linux'],
      filas: [
        ['Ver configuración IP', 'ipconfig', 'ip a / ifconfig'],
        ['Probar conectividad', 'ping', 'ping'],
        ['Rastrear ruta', 'tracert', 'traceroute'],
        ['Consultar DNS', 'nslookup', 'nslookup / dig'],
        ['Ver puertos abiertos', 'netstat', 'netstat / ss']
      ]
    },
    videos: [
      { titulo: 'Comandos de red esenciales para soporte técnico', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v5_1', duracion: '18:30' },
      { titulo: 'Cómo usar el Administrador de Tareas para diagnosticar lentitud', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v5_2', duracion: '14:45' },
      { titulo: 'Interpretación del Visor de Eventos de Windows', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v5_3', duracion: '16:20' },
      { titulo: 'Uso de sfc /scannow y chkdsk para reparar Windows', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v5_4', duracion: '12:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-1-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: 'esp-004-1ro-t1-6', modulo: 'esp-004', nivel: '1ro', trimestre: 1, unidad: 1,
    titulo: 'Protocolos de Atención Presencial y Seguridad de la Información',
    introduccion: 'El soporte presencial implica entrar en el espacio físico del usuario (su oficina, su casa). Esto requiere no solo habilidades técnicas, sino un alto nivel de profesionalismo, respeto por la privacidad y cumplimiento estricto de las normas de seguridad de la información.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Muchas fugas de información en empresas no ocurren por hackers, sino por técnicos de soporte que, al reparar una PC, dejan contraseñas anotadas en post-its, envían correos con datos sensibles a cuentas personales o no bloquean la pantalla al ausentarse.' },
    paraQueSirve: '• Ejecutar visitas técnicas con profesionalismo y eficiencia\n• Proteger la confidencialidad de los datos del usuario\n• Cumplir con normativas de protección de datos (LOPD)\n• Generar confianza y seguridad en el cliente',
    desarrollo: {
      subtemas: [
        { titulo: '6.1 Protocolo de Visita Técnica Presencial', contenido: '<p>Pasos para una atención impecable:</p><ol style="padding-left:1.5rem;"><li><strong>Preparación:</strong> Revisar el ticket, llevar las herramientas necesarias (USB booteable, destornilladores, cable de red, EPP).</li><li><strong>Presentación:</strong> Identificarse, mostrar credencial si es requerido, saludar cordialmente.</li><li><strong>Diagnóstico con el usuario:</strong> Pedirle que muestre el problema. Escuchar activamente.</li><li><strong>Ejecución:</strong> Realizar la reparación/mantenimiento explicando brevemente qué se hace.</li><li><strong>Pruebas:</strong> Validar que todo funcione en presencia del usuario.</li><li><strong>Cierre:</strong> Limpiar el área de trabajo, explicar brevemente la causa, pedir firma de conformidad (si aplica) y cerrar el ticket.</li></ol>' },
        { titulo: '6.2 Seguridad de la Información en el Puesto de Trabajo', contenido: '<p>Reglas de oro al manipular equipos de usuarios:</p><ul style="padding-left:1.5rem;"><li><strong>Bloqueo de pantalla:</strong> Si debes alejarte del equipo, presiona <code>Win + L</code> (Windows) para bloquearlo. Nunca dejes una sesión abierta y desatendida.</li><li><strong>No curiosear:</strong> Solo accede a las carpetas y archivos estrictamente necesarios para resolver el problema. Respeto absoluto a la privacidad.</li><li><strong>Contraseñas:</strong> Si el usuario te da su contraseña para una prueba, oblígalo a cambiarla al terminar, o cámbiala tú y entrégasela en un papel sellado. Nunca la guardes en tus notas personales.</li></ul>' },
        { titulo: '6.3 Protección de Datos Personales (LOPD)', contenido: '<p>El técnico es un "encargado del tratamiento" de datos:</p><ul style="padding-left:1.5rem;"><li><strong>Confidencialidad:</strong> La información que ves (documentos, correos, fotos) está protegida por ley. Revelarla es un delito.</li><li><strong>Minimización:</strong> Solo recopila o accede a los datos mínimos necesarios para el soporte.</li><li><strong>Dispositivos USB:</strong> Ten mucho cuidado al conectar tus USBs de herramientas en PCs de usuarios. Pueden introducir virus o, por error, copiar datos sensibles a tu USB.</li></ul>' },
        { titulo: '6.4 Ética Profesional en el Soporte', contenido: '<ul style="padding-left:1.5rem;"><li><strong>Honestidad:</strong> Si no sabes resolver algo, dilo y escálalo. Nunca inventes o improvises soluciones riesgosas.</li><li><strong>Transparencia:</strong> Si rompiste algo accidentalmente, repórtalo de inmediato. Ocultarlo empeora la situación.</li><li><strong>Imparcialidad:</strong> Brinda el mismo nivel de servicio al gerente que al pasante. Todos los usuarios son iguales ante el soporte.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Respetuoso', explicacion: 'Valora el espacio y la privacidad del usuario.' },
      { titulo: 'Metódico', explicacion: 'Sigue un protocolo paso a paso.' },
      { titulo: 'Legal', explicacion: 'Cumple con las normativas de protección de datos.' },
      { titulo: 'Ético', explicacion: 'Actúa con integridad y honestidad.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Confianza', explicacion: 'El usuario se siente seguro dejando su equipo en tus manos.' },
        { titulo: 'Seguridad legal', explicacion: 'Protege al técnico y a la empresa de demandas por fuga de datos.' },
        { titulo: 'Profesionalismo', explicacion: 'Diferencia a un técnico amateur de uno corporativo.' }
      ],
      desventajas: [
        { titulo: 'Rigidez', explicacion: 'Los protocolos pueden hacer que la atención sea un poco más lenta.' },
        { titulo: 'Responsabilidad', explicacion: 'El técnico asume una carga legal y ética importante.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Buenas vs. Malas Prácticas en Atención Presencial',
      columnas: ['Situación', 'Mala Práctica', 'Buena Práctica'],
      filas: [
        ['El usuario se ausenta', 'Revisar sus archivos personales por curiosidad', 'Trabajar solo en lo necesario y bloquear la pantalla si te alejas'],
        ['Encontrar una vulnerabilidad', 'Aprovecharla o comentarla con otros compañeros', 'Reportarla de forma confidencial al área de Seguridad TI'],
        ['No poder resolver el problema', 'Decir "no sé" y retirarse', 'Explicar que se escalará a un especialista y dar un tiempo estimado'],
        ['Terminar la reparación', 'Irse sin avisar al usuario', 'Validar con el usuario que todo funciona y limpiar el área']
      ]
    },
    videos: [
      { titulo: 'Protocolos de atención presencial en TI', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v6_1', duracion: '14:30' },
      { titulo: 'Seguridad de la información para técnicos de soporte', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v6_2', duracion: '16:45' },
      { titulo: 'Ley de Protección de Datos aplicada a TI', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v6_3', duracion: '12:20' },
      { titulo: 'Ética profesional en el soporte técnico', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v6_4', duracion: '11:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-1-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: 'esp-004-1ro-t1-7', modulo: 'esp-004', nivel: '1ro', trimestre: 1, unidad: 1,
    titulo: 'Introducción al Soporte Remoto y Escritorio Remoto',
    introduccion: 'El soporte remoto permite resolver hasta el 70% de las incidencias de software sin moverse del puesto de trabajo. Es más rápido, más barato y, en la era del teletrabajo, absolutamente esencial. Sin embargo, requiere herramientas seguras y protocolos estrictos para no comprometer la red.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Durante la pandemia de 2020, el volumen de soporte remoto en las empresas creció un 400%. Las organizaciones que ya tenían herramientas y políticas de acceso remoto implementadas pudieron mantener la operatividad sin interrupciones.' },
    paraQueSirve: '• Resolver incidencias de software y configuración sin desplazamiento\n• Utilizar herramientas de acceso remoto de forma segura\n• Brindar soporte a usuarios en teletrabajo o sucursales lejanas\n• Optimizar el tiempo y los recursos del departamento de TI',
    desarrollo: {
      subtemas: [
        { titulo: '7.1 ¿Qué es el Soporte Remoto?', contenido: '<p>Es la capacidad de acceder y controlar el equipo de un usuario a través de una red (LAN o Internet) para diagnosticar y resolver problemas.</p><ul style="padding-left:1.5rem;"><li><strong>Ventajas:</strong> Inmediatez, reducción de costos de desplazamiento, posibilidad de atender a usuarios en cualquier ubicación.</li><li><strong>Limitaciones:</strong> No sirve para fallos físicos (hardware), problemas de energía o si el equipo no enciende/no tiene red.</li></ul>' },
        { titulo: '7.2 Herramientas de Acceso Remoto', contenido: '<p>Las más utilizadas en la industria:</p><ul style="padding-left:1.5rem;"><li><strong>TeamViewer / AnyDesk:</strong> Las más populares para soporte puntual. Fáciles de usar, no requieren instalación compleja. (Ojo: muy atacadas por scammers, requieren buena configuración).</li><li><strong>Escritorio Remoto de Windows (RDP):</strong> Nativo de Windows. Ideal para redes corporativas (LAN/VPN). Requiere que el usuario tenga permisos y el puerto 3389 abierto.</li><li><strong>ConnectWise ScreenConnect / Splashtop:</strong> Soluciones empresariales con mejor gestión de permisos, logs y seguridad.</li><li><strong>SSH (Secure Shell):</strong> Para acceso remoto a la terminal de servidores Linux. El estándar de oro en administración de sistemas.</li></ul>' },
        { titulo: '7.3 Seguridad en el Soporte Remoto', contenido: '<p>El acceso remoto es una puerta abierta a la red. Debe protegerse:</p><ul style="padding-left:1.5rem;"><li><strong>Autenticación de dos factores (2FA):</strong> Obligatoria para herramientas como TeamViewer o RDP expuesto a Internet.</li><li><strong>Lista blanca (Allowlist):</strong> Configurar las herramientas para que solo acepten conexiones de IPs o técnicos autorizados.</li><li><strong>Registro (Logs):</strong> Toda sesión remota debe quedar registrada (quién se conectó, a qué hora, qué equipo, duración).</li><li><strong>Cifrado:</strong> Asegurar que la herramienta use cifrado de extremo a extremo (AES-256).</li></ul>' },
        { titulo: '7.4 Protocolo de Sesión Remota', contenido: '<p>Pasos para una sesión profesional:</p><ol style="padding-left:1.5rem;"><li><strong>Solicitar permiso:</strong> Nunca conectarse sin la autorización explícita del usuario.</li><li><strong>Informar:</strong> "Voy a tomar control de su mouse y teclado, es normal que vea el cursor moverse solo."</li><li><strong>Privacidad:</strong> Pedir al usuario que cierre documentos sensibles o personales antes de iniciar.</li><li><strong>Cierre:</strong> Al terminar, confirmar que el usuario retoma el control y cerrar la aplicación de soporte.</li></ol>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Inmediato', explicacion: 'La ayuda llega en segundos.' },
      { titulo: 'Eficiente', explicacion: 'Resuelve problemas de software rápidamente.' },
      { titulo: 'Riesgoso', explicacion: 'Si no se asegura bien, es una vulnerabilidad crítica.' },
      { titulo: 'Colaborativo', explicacion: 'Técnico y usuario ven la misma pantalla.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Velocidad', explicacion: 'Tiempo de respuesta casi instantáneo.' },
        { titulo: 'Costo', explicacion: 'Elimina gastos de viáticos y tiempo de traslado.' },
        { titulo: 'Alcance', explicacion: 'Permite dar soporte global.' }
      ],
      desventajas: [
        { titulo: 'Dependencia de la red', explicacion: 'Si el usuario no tiene internet, no hay soporte remoto.' },
        { titulo: 'Seguridad', explicacion: 'Expone la red a amenazas externas si se configura mal.' },
        { titulo: 'Limitación física', explicacion: 'No sirve para reemplazar un disco duro o reiniciar un router físicamente.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Escritorio Remoto (RDP) vs. TeamViewer/AnyDesk',
      columnas: ['Característica', 'RDP (Nativo Windows)', 'TeamViewer / AnyDesk'],
      filas: [
        ['Instalación', 'Nativa (solo habilitar)', 'Requiere descargar e instalar software'],
        ['Red requerida', 'Misma LAN o VPN corporativa', 'Funciona a través de Internet (NAT traversal)'],
        ['Seguridad', 'Alta (si está en dominio/VPN)', 'Media (requiere 2FA y configuración estricta)'],
        ['Uso ideal', 'Administración de servidores y PCs corporativas', 'Soporte puntual a usuarios externos o teletrabajo']
      ]
    },
    videos: [
      { titulo: 'Cómo usar TeamViewer y AnyDesk de forma segura', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v7_1', duracion: '15:30' },
      { titulo: 'Configuración de Escritorio Remoto en Windows', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v7_2', duracion: '12:45' },
      { titulo: 'Introducción a SSH para soporte remoto en Linux', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v7_3', duracion: '18:20' },
      { titulo: 'Buenas prácticas de seguridad en acceso remoto', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v7_4', duracion: '14:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-1-tema7', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: 'esp-004-1ro-t1-8', modulo: 'esp-004', nivel: '1ro', trimestre: 1, unidad: 1,
    titulo: 'Resolución de Incidencias Básicas de Hardware',
    introduccion: 'Aunque el soporte remoto es ideal para software, el hardware falla físicamente. El técnico de soporte debe ser capaz de diagnosticar y resolver (o al menos identificar y escalar) las fallas más comunes de hardware que reportan los usuarios en su día a día.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Más del 60% de los reportes de "mi computadora no enciende" se resuelven verificando lo más básico: el cable de poder está bien conectado, el interruptor de la fuente está en "I" y el tomacorriente tiene energía. Siempre empieza por lo simple.' },
    paraQueSirve: '• Diagnosticar fallas comunes de hardware mediante observación y pruebas básicas\n• Resolver problemas de periféricos y conectividad física\n• Identificar cuándo un equipo requiere reparación especializada\n• Aplicar mantenimiento preventivo básico para evitar fallas',
    desarrollo: {
      subtemas: [
        { titulo: '8.1 El Equipo No Enciende', contenido: '<p>Guía de descarte paso a paso:</p><ol style="padding-left:1.5rem;"><li><strong>Verificar energía:</strong> ¿Está conectado el cable? ¿El tomacorriente tiene luz? ¿El interruptor trasero de la fuente está encendido?</li><li><strong>Verificar el botón:</strong> ¿El botón del gabinete funciona? (Probar puentear los pines PWR en la placa madre).</li><li><strong>Señales de vida:</strong> ¿Giran los ventiladores? ¿Encienden las luces LED? Si no hay nada, probablemente sea la fuente de poder (PSU).</li><li><strong>Pitidos o luces de diagnóstico:</strong> Si la placa madre emite pitidos o tiene LEDs de error (DRAM, VGA, CPU), consultar el manual para identificar el componente fallido.</li></ol>' },
        { titulo: '8.2 Periféricos que No Funcionan', contenido: '<p>Problemas comunes con mouse, teclado, monitores e impresoras:</p><ul style="padding-left:1.5rem;"><li><strong>USB:</strong> Probar en otro puerto. Revisar el Administrador de Dispositivos en busca de drivers con triángulo amarillo.</li><li><strong>Monitor "Sin Señal":</strong> Verificar el cable de video (HDMI/DP/VGA). Asegurar que el monitor esté en la entrada correcta. Probar con otro cable o monitor.</li><li><strong>Impresora:</strong> Verificar que esté encendida, tenga papel y tinta/tóner. Revisar la cola de impresión (spooler) en Windows. Reinstalar el driver si es necesario.</li></ul>' },
        { titulo: '8.3 Ruidos Extraños y Sobrecalentamiento', contenido: '<p>El hardware "habla" a través de sonidos y temperatura:</p><ul style="padding-left:1.5rem;"><li><strong>Ruido de "clic" o "raspado":</strong> Típico de un disco duro mecánico (HDD) fallando. <strong>Acción:</strong> Respaldar datos inmediatamente y reemplazar el disco.</li><li><strong>Zumbido fuerte o traqueteo:</strong> Ventilador del CPU, GPU o fuente de poder con rodamiento dañado o sucio.</li><li><strong>Apagados repentinos:</strong> Generalmente por sobrecalentamiento. Limpiar polvo, verificar que los ventiladores giren y reaplicar pasta térmica si el equipo es antiguo.</li></ul>' },
        { titulo: '8.4 Cuándo Escalar la Incidencia', contenido: '<p>El técnico L1 debe saber sus límites:</p><ul style="padding-left:1.5rem;"><li><strong>Reparaciones de placa madre:</strong> Cambio de capacitores, chips o soldaduras. (Escalar a L3 o proveedor).</li><li><strong>Equipos en garantía:</strong> Si el equipo tiene garantía activa, no abrirlo. Gestionar el caso con el fabricante.</li><li><strong>Fallas intermitentes complejas:</strong> Si el problema no es reproducible y las pruebas básicas no muestran nada, escalar a L2 para diagnóstico profundo con herramientas especializadas.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Físico', explicacion: 'Requiere intervención directa en el equipo.' },
      { titulo: 'Metódico', explicacion: 'Se basa en descarte lógico (de lo simple a lo complejo).' },
      { titulo: 'Seguro', explicacion: 'Requiere desconectar la energía y usar EPP (pulsera antiestática).' },
      { titulo: 'Limitado', explicacion: 'El L1 resuelve lo básico; lo complejo se escala.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Resolución rápida', explicacion: 'Muchos problemas de hardware son simples (cables sueltos).' },
        { titulo: 'Prevención', explicacion: 'Detectar ruidos o calor a tiempo evita daños mayores.' },
        { titulo: 'Satisfacción', explicacion: 'El usuario recupera su herramienta de trabajo de inmediato.' }
      ],
      desventajas: [
        { titulo: 'Riesgo eléctrico', explicacion: 'Manipular hardware requiere precaución.' },
        { titulo: 'Necesidad de repuestos', explicacion: 'Si un componente está dañado, se requiere tiempo para conseguir el reemplazo.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Síntomas y Causas Probables de Hardware',
      columnas: ['Síntoma', 'Causa Probable', 'Acción Inmediata'],
      filas: [
        ['No enciende, sin luces ni sonidos', 'Fuente de poder quemada o cable suelto', 'Verificar conexiones y probar con otra fuente'],
        ['Enciende pero no da video', 'RAM mal insertada o GPU fallando', 'Limpiar contactos de RAM y reinsertar'],
        ['Se apaga solo después de unos minutos', 'Sobrecalentamiento del CPU', 'Limpiar polvo y revisar pasta térmica'],
        ['Ruido de "clic" repetitivo en el disco', 'Fallo mecánico del cabezal del HDD', 'Respaldar datos urgentemente y cambiar disco']
      ]
    },
    videos: [
      { titulo: 'Diagnóstico básico de hardware para soporte L1', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v8_1', duracion: '16:30' },
      { titulo: 'Cómo identificar códigos de pitidos (Beep Codes) en BIOS', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v8_2', duracion: '12:45' },
      { titulo: 'Resolución de problemas comunes de periféricos', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v8_3', duracion: '14:20' },
      { titulo: 'Cuándo escalar una incidencia de hardware', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v8_4', duracion: '10:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-1-tema8', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: 'esp-004-1ro-t1-9', modulo: 'esp-004', nivel: '1ro', trimestre: 1, unidad: 1,
    titulo: 'Resolución de Incidencias Básicas de Software',
    introduccion: 'El 90% de los tickets que llegan a un Help Desk son de software: aplicaciones que no abren, sistemas lentos, actualizaciones fallidas o problemas de configuración. Dominar el troubleshooting de software en Windows (y nociones de Linux/Mac) es el pan de cada día del técnico de soporte.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'La solución más efectiva y subestimada en el soporte de software es "reiniciar el equipo". Un reinicio limpia la memoria RAM, detiene procesos colgados y aplica actualizaciones pendientes. Siempre pregúntale al usuario: "¿Ya intentó reiniciar?" antes de profundizar.' },
    paraQueSirve: '• Resolver problemas comunes de sistemas operativos y aplicaciones\n• Gestionar actualizaciones y drivers\n• Eliminar malware básico y software no deseado\n• Optimizar el rendimiento de equipos de usuarios',
    desarrollo: {
      subtemas: [
        { titulo: '9.1 La Aplicación No Abre o Se Cierra Sol', contenido: '<p>Pasos de troubleshooting:</p><ol style="padding-left:1.5rem;"><li><strong>Reiniciar:</strong> La solución clásica.</li><li><strong>Verificar actualizaciones:</strong> Tanto de la app como del sistema operativo.</li><li><strong>Ejecutar como administrador:</strong> A veces es un problema de permisos.</li><li><strong>Reinstalar:</strong> Desinstalar, limpiar carpetas residuales (en AppData) y volver a instalar.</li><li><strong>Revisar compatibilidad:</strong> ¿La app es de 32 bits y el SO de 64 bits? ¿Requiere una versión específica de .NET Framework o Java?</li></ol>' },
        { titulo: '9.2 El Equipo Está Extremadamente Lento', contenido: '<p>Causas comunes y soluciones:</p><ul style="padding-left:1.5rem;"><li><strong>Alto uso de recursos:</strong> Revisar el Administrador de Tareas. ¿Qué proceso consume CPU o RAM? (A veces es Windows Update o un antivirus escaneando).</li><li><strong>Disco duro al 100%:</strong> Muy común en HDDs antiguos. Solución a largo plazo: migrar a SSD.</li><li><strong>Programas de inicio excesivos:</strong> Deshabilitar apps innecesarias en la pestaña "Inicio" del Administrador de Tareas.</li><li><strong>Malware:</strong> Ejecutar un escaneo completo con el antivirus corporativo o Malwarebytes.</li></ul>' },
        { titulo: '9.3 Gestión de Drivers y Actualizaciones', contenido: '<p>Los controladores (drivers) son el puente entre el SO y el hardware:</p><ul style="padding-left:1.5rem;"><li><strong>Actualización automática:</strong> Windows Update suele manejar la mayoría. Es la opción recomendada para estabilidad.</li><li><strong>Actualización manual:</strong> Necesaria para GPUs (NVIDIA/AMD) o software especializado. Descargar solo del sitio oficial del fabricante.</li><li><strong>Rollback de driver:</strong> Si una actualización causa problemas (ej. pantalla azul), usar el "Administrador de Dispositivos" para revertir a la versión anterior.</li></ul>' },
        { titulo: '9.4 Eliminación de Malware y Software No Deseado', contenido: '<p>Protocolo básico de limpieza:</p><ul style="padding-left:1.5rem;"><li><strong>Aislamiento:</strong> Si se sospecha de un virus grave, desconectar el equipo de la red (cable y WiFi) para evitar propagación.</li><li><strong>Escaneo:</strong> Usar herramientas aprobadas por la empresa. No instalar antivirus piratas o dudosos.</li><li><strong>Adware/PUPs:</strong> Software "basura" que se instala con otros programas. Desinstalar desde el Panel de Control y limpiar extensiones del navegador.</li><li><strong>Reporte:</strong> Si es un malware corporativo (ransomware, troyano bancario), escalar inmediatamente al equipo de Ciberseguridad (L3).</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Lógico', explicacion: 'Se resuelve mediante software y configuración.' },
      { titulo: 'Recurrente', explicacion: 'Los mismos problemas se repiten en diferentes usuarios.' },
      { titulo: 'Documentable', explicacion: 'Las soluciones se pueden guardar en la Base de Conocimiento.' },
      { titulo: 'Seguro', explicacion: 'No requiere manipulación física de riesgo.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Rapidez', explicacion: 'Se puede resolver a menudo de forma remota.' },
        { titulo: 'Bajo costo', explicacion: 'No requiere repuestos físicos.' },
        { titulo: 'Estandarizable', explicacion: 'Se pueden crear scripts o políticas para resolverlo masivamente.' }
      ],
      desventajas: [
        { titulo: 'Complejidad variable', explicacion: 'Algunos problemas de software son muy difíciles de diagnosticar.' },
        { titulo: 'Dependencia del usuario', explicacion: 'A veces el usuario reinstala el problema sin querer.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Problemas de Software más Comunes',
      columnas: ['Problema', 'Causa Típica', 'Solución Rápida'],
      filas: [
        ['Aplicación no abre', 'Archivos corruptos o falta de dependencias', 'Reinstalar la aplicación'],
        ['PC muy lenta', 'Disco HDD saturado o muchos programas en inicio', 'Deshabilitar inicio automático / Migrar a SSD'],
        ['Pantallazo Azul (BSOD)', 'Driver incompatible o fallo de RAM', 'Actualizar/Rollback de driver o test de memoria'],
        ['Navegador lleno de publicidad', 'Extensión maliciosa o Adware', 'Limpiar extensiones y desinstalar programas sospechosos']
      ]
    },
    videos: [
      { titulo: 'Troubleshooting de software en Windows 10/11', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v9_1', duracion: '18:30' },
      { titulo: 'Cómo optimizar una PC lenta paso a paso', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v9_2', duracion: '16:45' },
      { titulo: 'Gestión correcta de drivers en Windows', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v9_3', duracion: '14:20' },
      { titulo: 'Limpieza de malware y adware para técnicos', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v9_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-1-tema9', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: 'esp-004-1ro-t1-10', modulo: 'esp-004', nivel: '1ro', trimestre: 1, unidad: 1,
    titulo: 'Validación, Cierre de Tickets y Satisfacción del Usuario',
    introduccion: 'El trabajo del técnico no termina cuando "arregla" el problema. Termina cuando el usuario confirma que todo funciona correctamente y el ticket se cierra con la documentación adecuada. Esta fase final es crucial para la calidad del servicio y la mejora continua.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Un ticket cerrado sin la validación del usuario tiene un 30% de probabilidad de ser reabierto a los pocos días. La validación presencial o remota con el usuario reduce esta tasa a menos del 5%.' },
    paraQueSirve: '• Asegurar que la solución aplicada sea efectiva y completa\n• Documentar el caso para el historial y la base de conocimiento\n• Medir la satisfacción del usuario\n• Identificar oportunidades de mejora en los procesos de TI',
    desarrollo: {
      subtemas: [
        { titulo: '10.1 Pruebas de Validación Técnica', contenido: '<p>Antes de llamar al usuario, el técnico debe probar:</p><ul style="padding-left:1.5rem;"><li><strong>Funcionalidad:</strong> ¿El problema reportado se resolvió? (Ej. si no imprimía, mandar una página de prueba).</li><li><strong>Estabilidad:</strong> ¿El equipo funciona de forma estable o el problema vuelve a aparecer tras unos minutos?</li><li><strong>Efectos secundarios:</strong> ¿La solución rompió algo más? (Ej. al actualizar un driver de video, se perdió la configuración de múltiples monitores).</li><li><strong>Rendimiento:</strong> ¿El equipo quedó tan rápido o más rápido que antes?</li></ul>' },
        { titulo: '10.2 Validación con el Usuario', contenido: '<p>El usuario es el juez final:</p><ul style="padding-left:1.5rem;"><li><strong>Demostración:</strong> "Sr. Usuario, por favor intente hacer lo que no podía hacer antes."</li><li><strong>Pregunta clave:</strong> "¿Hay algo más en lo que pueda ayudarle relacionado con este problema?"</li><li><strong>Confirmación:</strong> Obtener un "Sí, está todo bien" verbal o por escrito (correo/chat).</li></ul>' },
        { titulo: '10.3 Documentación y Cierre del Ticket', contenido: '<p>El registro técnico debe ser claro y útil para el futuro:</p><ul style="padding-left:1.5rem;"><li><strong>Causa raíz:</strong> ¿Qué provocó el fallo? (Ej. "Actualización de Windows 11 incompatible con el driver de la impresora X").</li><li><strong>Solución aplicada:</strong> ¿Qué se hizo exactamente? (Ej. "Se realizó rollback del driver a la versión 2.1 y se pausaron las actualizaciones 7 días").</li><li><strong>Categorización final:</strong> Asegurar que el ticket esté en la categoría correcta para las estadísticas.</li><li><strong>Enlace a Base de Conocimiento:</strong> Si es un problema recurrente, crear o actualizar un artículo en la KB.</li></ul>' },
        { titulo: '10.4 Encuestas de Satisfacción (CSAT)', contenido: '<p>Medir la percepción del servicio:</p><ul style="padding-left:1.5rem;"><li><strong>¿Cómo se mide?</strong> Al cerrar el ticket, el sistema envía un correo automático: "Del 1 al 5, ¿qué tan satisfecho está con la atención?".</li><li><strong>¿Por qué importa?</strong> Un técnico puede resolver el problema técnicamente, pero si fue grosero o tardó 3 días sin avisar, la satisfacción será baja.</li><li><strong>Uso de los datos:</strong> Las empresas usan el CSAT para evaluar el desempeño del equipo de soporte y detectar necesidades de capacitación en habilidades blandas.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Integral', explicacion: 'Cierra el ciclo completo del soporte.' },
      { titulo: 'Centrada en el usuario', explicacion: 'La validación final la tiene el usuario, no el técnico.' },
      { titulo: 'Documental', explicacion: 'Genera conocimiento institucional.' },
      { titulo: 'Medible', explicacion: 'Permite evaluar la calidad del servicio.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Calidad', explicacion: 'Evita que los problemas queden "a medias".' },
        { titulo: 'Conocimiento', explicacion: 'La documentación ayuda a resolver futuros casos más rápido.' },
        { titulo: 'Mejora continua', explicacion: 'Las encuestas muestran dónde se debe mejorar.' }
      ],
      desventajas: [
        { titulo: 'Tiempo', explicacion: 'Documentar bien toma tiempo adicional.' },
        { titulo: 'Subjetividad', explicacion: 'La satisfacción del usuario puede estar influenciada por su estado de ánimo, no solo por el trabajo técnico.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Ticket Bien Cerrado vs. Ticket Mal Cerrado',
      columnas: ['Aspecto', 'Ticket Mal Cerrado', 'Ticket Bien Cerrado'],
      filas: [
        ['Descripción de la solución', '"Se arregló"', '"Se actualizó el driver de video a la v.5.2 y se reinició el equipo. El usuario valida que ya no hay pantallazos azules."'],
        ['Validación', 'El técnico asume que funcionó', 'El usuario confirma por escrito o verbalmente que el problema se resolvió'],
        ['Categorización', 'Categoría genérica "Otros"', 'Categoría específica "Hardware > Video > Driver"'],
        ['Seguimiento', 'Ninguno', 'Se programa una revisión en 48 horas si el problema persiste']
      ]
    },
    videos: [
      { titulo: 'Cómo cerrar tickets de soporte de forma profesional', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v10_1', duracion: '12:30' },
      { titulo: 'La importancia de documentar la causa raíz', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v10_2', duracion: '14:45' },
      { titulo: 'Cómo medir la satisfacción del usuario (CSAT)', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v10_3', duracion: '11:20' },
      { titulo: 'Creación de artículos para la Base de Conocimiento', url: 'https://www.youtube.com/watch?v=esp004_1ro_t1_v10_4', duracion: '13:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-1-tema10', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];