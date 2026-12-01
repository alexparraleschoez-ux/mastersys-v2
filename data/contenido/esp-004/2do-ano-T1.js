/**
 * ESP-004: Soporte Técnico Informático
 * Nivel: 2do BTI | Trimestre 1
 * 10 temas de Atención al Usuario, Gestión de Incidencias y Soporte Remoto
 */

export const temasEsp004_2do_T1 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-004-2do-t1-1", modulo: "esp-004", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Fundamentos del Soporte Técnico y la Mesa de Ayuda (Help Desk)",
    introduccion: "El soporte técnico es la columna vertebral de la operatividad tecnológica en cualquier organización. La Mesa de Ayuda (Help Desk) actúa como el punto único de contacto (SPOC) entre los usuarios y el departamento de TI, garantizando que las incidencias se registren, clasifiquen y resuelvan de manera eficiente.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Según el ITIL (Information Technology Infrastructure Library), un buen Help Desk puede resolver hasta el 70% de las incidencias en el primer contacto (FCR), reduciendo drásticamente los costos operativos y mejorando la satisfacción del usuario." },
    paraQueSirve: "• Comprender el rol y las funciones de un Help Desk en una organización\n• Diferenciar entre soporte de Nivel 1, Nivel 2 y Nivel 3\n• Conocer los modelos de servicio (presencial, remoto, híbrido)\n• Establecer las bases de una atención técnica profesional y estructurada",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 ¿Qué es el Soporte Técnico?", contenido: "<p>Es el conjunto de servicios y procedimientos destinados a resolver problemas relacionados con hardware, software, redes y servicios de TI. Su objetivo no es solo 'arreglar' equipos, sino garantizar la continuidad del negocio y la productividad del usuario.</p>" },
        { titulo: "1.2 La Mesa de Ayuda (Help Desk) vs. Service Desk", contenido: "<p>Aunque se usan como sinónimos, tienen matices diferentes:</p><ul style='padding-left:1.5rem;'><li><strong>Help Desk:</strong> Enfocado en la resolución reactiva de incidentes técnicos (ej. 'mi impresora no funciona').</li><li><strong>Service Desk:</strong> Un enfoque más amplio que incluye la gestión de incidentes, solicitudes de servicio, cambios y la relación con el negocio, siguiendo las mejores prácticas de ITIL.</li></ul>" },
        { titulo: "1.3 Niveles de Soporte (Tier 1, Tier 2, Tier 3)", contenido: "<p>La escalonación permite resolver problemas con la mayor eficiencia:</p><ul style='padding-left:1.5rem;'><li><strong>Nivel 1 (L1):</strong> Primera línea de contacto. Resuelve problemas básicos, conocidos y de alto volumen (ej. reseteo de contraseñas, configuración básica). Si no puede resolverlo, lo escala.</li><li><strong>Nivel 2 (L2):</strong> Soporte técnico especializado. Analiza problemas más complejos que requieren acceso profundo al sistema o conocimientos específicos de hardware/software.</li><li><strong>Nivel 3 (L3):</strong> Expertos, ingenieros de sistemas o fabricantes. Abordan problemas de infraestructura crítica, bugs de software o fallos de hardware complejos.</li></ul>" },
        { titulo: "1.4 Canales de Atención", contenido: "<p>Los usuarios pueden reportar incidencias a través de múltiples vías:</p><ul style='padding-left:1.5rem;'><li><strong>Portal de Autoservicio:</strong> El usuario crea el ticket y busca soluciones en la Base de Conocimiento.</li><li><strong>Correo electrónico:</strong> Envío de descripciones del problema.</li><li><strong>Teléfono:</strong> Atención inmediata para incidencias críticas.</li><li><strong>Chat en vivo:</strong> Soporte en tiempo real mediante mensajería instantánea.</li><li><strong>Presencial:</strong> El técnico se desplaza al puesto de trabajo del usuario.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Centralizado", explicacion: "Un solo punto de entrada para todas las solicitudes de TI." },
      { titulo: "Estructurado", explicacion: "Sigue flujos de trabajo y procedimientos definidos." },
      { titulo: "Medible", explicacion: "Su desempeño se evalúa mediante métricas y KPIs." },
      { titulo: "Orientado al usuario", explicacion: "El objetivo final es restaurar el servicio y la productividad." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Clasifica y dirige los problemas a quien puede resolverlos más rápido." },
        { titulo: "Trazabilidad", explicacion: "Cada interacción queda registrada para auditoría y mejora continua." },
        { titulo: "Satisfacción", explicacion: "El usuario siente que su problema es atendido de forma profesional." }
      ],
      desventajas: [
        { titulo: "Cuello de botella", explicacion: "Si hay demasiados tickets, el L1 puede saturarse." },
        { titulo: "Impersonalidad", explicacion: "Si no se gestiona bien, el usuario puede sentir que habla con un 'robot'." }
      ]
    },
    cuadroComparativo: {
      titulo: "Niveles de Soporte Técnico",
      columnas: ["Nivel", "Perfil del Técnico", "Tipo de Incidencias", "Tiempo de Resolución"],
      filas: [
        ["Nivel 1 (L1)", "Generalista, excelentes habilidades de comunicación", "Contraseñas, configuración básica, consultas", "Minutos a pocas horas"],
        ["Nivel 2 (L2)", "Técnico especializado en sistemas o redes", "Fallos de software, hardware, configuración avanzada", "Horas a un día"],
        ["Nivel 3 (L3)", "Ingeniero, arquitecto de TI o fabricante", "Infraestructura crítica, bugs, fallos complejos", "Días a semanas"]
      ]
    },
    videos: [
      { titulo: "¿Qué es un Help Desk y cómo funciona?", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v1_1", duracion: "14:30" },
      { titulo: "Diferencias entre Help Desk y Service Desk", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v1_2", duracion: "12:45" },
      { titulo: "Niveles de soporte técnico (L1, L2, L3) explicados", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v1_3", duracion: "10:20" },
      { titulo: "Canales de atención al usuario en TI", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v1_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-004-2do-t1-2", modulo: "esp-004", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Comunicación Efectiva y Atención al Usuario",
    introduccion: "La tecnología es solo la mitad de la ecuación en el soporte técnico; la otra mitad es la comunicación. Un técnico brillante que no sabe comunicarse generará frustración. La empatía, la escucha activa y el lenguaje claro son herramientas tan importantes como un destornillador o un comando de consola.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Estudios de satisfacción en TI revelan que los usuarios perdonan más fácilmente un tiempo de resolución largo si el técnico se comunicó con empatía, mantuvo al usuario informado y mostró profesionalismo, que un arreglo rápido pero con un trato grosero o indiferente." },
    paraQueSirve: "• Desarrollar habilidades de escucha activa y empatía con el usuario\n• Traducir lenguaje técnico a un lenguaje que el usuario final pueda entender\n• Manejar situaciones de estrés o usuarios frustrados\n• Establecer expectativas claras sobre tiempos y soluciones",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 La Escucha Activa en el Soporte", contenido: "<p>No es solo 'oír', es comprender:</p><ul style='padding-left:1.5rem;'><li><strong>Prestar atención total:</strong> Evitar interrupciones mientras el usuario describe el problema.</li><li><strong>Parafrasear:</strong> Repetir con tus propias palabras lo que entendiste ('Entonces, ¿me dice que el error aparece solo al abrir Excel?').</li><li><strong>Hacer preguntas abiertas:</strong> '¿Qué estaba haciendo justo antes de que fallara?' en lugar de '¿Presionó algo?'.</li></ul>" },
        { titulo: "2.2 Empatía y Manejo de la Frustración", contenido: "<p>Cuando un usuario llama, a menudo ya está frustrado. La empatía es clave:</p><ul style='padding-left:1.5rem;'><li><strong>Validar el sentimiento:</strong> 'Entiendo que esto es frustrante, especialmente con la fecha límite que tiene'.</li><li><strong>No tomarlo personal:</strong> La frustración es con la situación o la tecnología, no contigo.</li><li><strong>Mantener la calma:</strong> Un tono de voz bajo, pausado y seguro ayuda a desescalar la tensión.</li></ul>" },
        { titulo: "2.3 Evitar la Jerga Técnica (Tecnicismos)", contenido: "<p>El usuario no necesita saber cómo funciona el motor, solo que el coche arranque:</p><ul style='padding-left:1.5rem;'><li><strong>En lugar de:</strong> 'El servidor DHCP no está asignando una dirección IPv4 y su interfaz tiene una APIPA'.</li><li><strong>Di:</strong> 'El sistema no está pudiendo conectar su equipo a la red automáticamente. Voy a revisar la configuración para solucionarlo'.</li></ul>" },
        { titulo: "2.4 Gestión de Expectativas", contenido: "<p>Ser honesto sobre lo que se puede hacer y cuánto tiempo tomará:</p><ul style='padding-left:1.5rem;'><li><strong>Si no sabes la solución:</strong> 'No tengo la respuesta en este momento, pero voy a investigarlo y le devuelvo la llamada en 30 minutos'.</li><li><strong>Si va a tomar tiempo:</strong> 'Este proceso de respaldo puede tomar hasta 2 horas. Le avisaré en cuanto termine'.</li></ul>" },
        { titulo: "2.5 Cierre de la Interacción", contenido: "<p>El final de la llamada o interacción es tan importante como el inicio:</p><ul style='padding-left:1.5rem;'><li><strong>Verificar:</strong> '¿Hay algo más en lo que pueda ayudarle hoy?'</li><li><strong>Resumir:</strong> 'Como acordamos, el problema era X y se solucionó con Y'.</li><li><strong>Despedida profesional:</strong> 'Gracias por su paciencia. Que tenga un excelente día'.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Humana", explicacion: "Pone a la persona en el centro, no a la máquina." },
      { titulo: "Clara", explicacion: "Elimina ambigüedades y malentendidos." },
      { titulo: "Profesional", explicacion: "Mantiene el respeto y la ética en todo momento." },
      { titulo: "Resolutiva", explicacion: "Siempre orientada a avanzar hacia la solución." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confianza", explicacion: "El usuario siente que está en buenas manos." },
        { titulo: "Eficiencia", explicacion: "Una buena comunicación evita idas y vueltas innecesarias." },
        { titulo: "Satisfacción", explicacion: "Mejora drásticamente las encuestas de satisfacción (CSAT)." }
      ],
      desventajas: [
        { titulo: "Requiere práctica", explicacion: "No es innato; requiere entrenamiento y autoconciencia." },
        { titulo: "Consumo emocional", explicacion: "Manejar usuarios enojados puede ser agotador si no se gestiona bien." }
      ]
    },
    cuadroComparativo: {
      titulo: "Comunicación Efectiva vs. Inefectiva",
      columnas: ["Situación", "Comunicación Inefectiva", "Comunicación Efectiva"],
      filas: [
        ["Usuario no sabe explicar", "'Tiene que saber decirme qué error sale'", "'No se preocupe, ¿podría leerme exactamente lo que dice el mensaje en la pantalla?'"],
        ["La solución tomará tiempo", "'Esto es complicado, espere'", "'Voy a necesitar unos 20 minutos para revisar esto a fondo. ¿Le parece bien si le aviso en cuanto termine?'"],
        ["El usuario cometió un error", "'Usted borró el archivo, no puedo hacer nada'", "'Parece que el archivo fue eliminado. Vamos a revisar si podemos recuperarlo de la copia de seguridad'"]
      ]
    },
    videos: [
      { titulo: "Habilidades blandas para técnicos de TI", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v2_1", duracion: "16:30" },
      { titulo: "Cómo manejar usuarios enojados o frustrados", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v2_2", duracion: "14:45" },
      { titulo: "Cómo explicar tecnología a no técnicos (sin jerga)", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v2_3", duracion: "12:20" },
      { titulo: "La importancia de la escucha activa en soporte", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v2_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-004-2do-t1-3", modulo: "esp-004", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Gestión de Incidencias y Herramientas de Ticketing",
    introduccion: "Un problema no documentado es un problema que no existe para la organización. Los sistemas de ticketing son el corazón del Help Desk, permitiendo registrar, priorizar, asignar y dar seguimiento a cada solicitud de manera ordenada y medible.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las organizaciones que implementan un sistema de ticketing formal reducen el tiempo de resolución de incidencias en un 30% y eliminan la pérdida de solicitudes que ocurre cuando se gestionan solo por correo o verbalmente." },
    paraQueSirve: "• Comprender el ciclo de vida de un ticket de soporte\n• Utilizar herramientas de ticketing (GLPI, Jira, osTicket)\n• Clasificar y priorizar incidencias correctamente\n• Mantener la trazabilidad y el historial de las intervenciones",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 El Ciclo de Vida de un Ticket", contenido: "<p>Un ticket debe fluir por estados claros:</p><ol style='padding-left:1.5rem;'><li><strong>Nuevo/Abierto:</strong> El usuario reporta el problema. El sistema le asigna un número de seguimiento.</li><li><strong>En Progreso:</strong> Un técnico ha tomado el caso y está trabajando en él.</li><li><strong>En Espera (Pendiente):</strong> El técnico necesita más información del usuario o esperar a un tercero (ej. proveedor de Internet). El reloj del SLA suele pausarse.</li><li><strong>Resuelto:</strong> El técnico aplicó una solución y espera la confirmación del usuario.</li><li><strong>Cerrado:</strong> El usuario confirmó que funciona, o pasaron X días sin respuesta. El ticket se archiva.</li></ol>" },
        { titulo: "3.2 Clasificación y Priorización", contenido: "<p>No todos los problemas son iguales. Se deben evaluar dos factores:</p><ul style='padding-left:1.5rem;'><li><strong>Impacto:</strong> ¿A cuántos usuarios o procesos de negocio afecta? (Bajo: 1 usuario, Medio: un departamento, Alto: toda la empresa).</li><li><strong>Urgencia:</strong> ¿Qué tan rápido debe resolverse para evitar daños graves? (Baja: puede esperar días, Media: debe resolverse hoy, Alta: debe resolverse en minutos/horas).</li><li><strong>Prioridad = Impacto x Urgencia.</strong> Una impresora personal atascada es Bajo Impacto/Baja Urgencia (P4). El servidor de correo caído es Alto Impacto/Alta Urgencia (P1).</li></ul>" },
        { titulo: "3.3 Elementos de un Buen Ticket", contenido: "<p>Un ticket bien registrado ahorra horas de trabajo:</p><ul style='padding-left:1.5rem;'><li><strong>Asunto claro:</strong> 'Error 404 al intentar imprimir desde Contabilidad', no 'No funciona'.</li><li><strong>Descripción detallada:</strong> Pasos para reproducir el error, mensajes de error exactos, hora de inicio.</li><li><strong>Categoría correcta:</strong> Hardware > Impresoras > Atasco.</li><li><strong>Adjuntos:</strong> Capturas de pantalla o fotos del problema.</li></ul>" },
        { titulo: "3.4 Herramientas de Ticketing Comunes", contenido: "<p>Software diseñado para gestionar el flujo de trabajo:</p><ul style='padding-left:1.5rem;'><li><strong>GLPI:</strong> Open source, muy popular en instituciones educativas y PYMES. Incluye inventario de activos.</li><li><strong>osTicket:</strong> Open source, ligero y fácil de configurar para soporte por correo.</li><li><strong>Jira Service Management:</strong> Potente, integrado con desarrollo, ideal para empresas tecnológicas.</li><li><strong>Freshservice / Zendesk:</strong> Soluciones en la nube con interfaces muy amigables y automatización.</li></ul>" },
        { titulo: "3.5 La Importancia de la Trazabilidad", contenido: "<p>El sistema de tickets no es solo para 'despachar' trabajo:</p><ul style='padding-left:1.5rem;'><li><strong>Historial:</strong> Si un equipo falla por tercera vez en un mes, el historial del ticket revela que necesita reemplazo, no solo una reparación.</li><li><strong>Métricas:</strong> Permite calcular el MTTR (Tiempo Medio de Resolución) y el FCR (Resolución en el Primer Contacto).</li><li><strong>Auditoría:</strong> Demuestra qué se hizo, cuándo y quién lo hizo.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estructurado", explicacion: "Obliga a seguir un flujo de trabajo lógico." },
      { titulo: "Medible", explicacion: "Genera datos para evaluar el desempeño del equipo." },
      { titulo: "Colaborativo", explicacion: "Permite que varios técnicos comenten y trabajen en un mismo caso." },
      { titulo: "Centralizado", explicacion: "Toda la información está en un solo lugar, no en correos dispersos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Orden", explicacion: "Ninguna solicitud se pierde o se olvida." },
        { titulo: "Transparencia", explicacion: "El usuario puede ver el estado de su solicitud en tiempo real." },
        { titulo: "Mejora continua", explicacion: "Los reportes identifican problemas recurrentes." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Los usuarios y técnicos deben ser entrenados para usarlo bien." },
        { titulo: "Rigidez", explicacion: "Si el flujo es demasiado complejo, puede ralentizar la atención." }
      ]
    },
    cuadroComparativo: {
      titulo: "Niveles de Prioridad Típicos",
      columnas: ["Prioridad", "Impacto", "Urgencia", "Ejemplo"],
      filas: [
        ["P1 (Crítica)", "Alto (toda la empresa)", "Alta (inmediata)", "Caída del servidor de correo o Internet"],
        ["P2 (Alta)", "Medio (departamento)", "Alta (mismo día)", "Impresora compartida de un área crítica"],
        ["P3 (Media)", "Bajo (1 usuario)", "Media (1-2 días)", "Un usuario no puede instalar un software autorizado"],
        ["P4 (Baja)", "Bajo (1 usuario)", "Baja (cuando se pueda)", "Solicitud de información o configuración de mouse"]
      ]
    },
    videos: [
      { titulo: "Ciclo de vida de un ticket de soporte", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v3_1", duracion: "14:30" },
      { titulo: "Cómo priorizar incidencias (Impacto vs Urgencia)", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v3_2", duracion: "12:45" },
      { titulo: "Introducción a GLPI para gestión de tickets", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v3_3", duracion: "18:20" },
      { titulo: "Buenas prácticas al registrar un ticket", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v3_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-004-2do-t1-4", modulo: "esp-004", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Metodologías de Diagnóstico y Resolución de Problemas",
    introduccion: "El troubleshooting (resolución de problemas) no es adivinar; es una ciencia. Aplicar una metodología estructurada, como la de CompTIA o el enfoque de los '5 Porqués', permite al técnico llegar a la causa raíz del problema de forma lógica, rápida y sin causar daños colaterales.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 80% de las reincidencias de fallos ocurren porque el técnico trató el síntoma (ej. 'reiniciar el equipo') y no la causa raíz (ej. 'el disco duro tiene sectores defectuosos'). Una buena metodología previene esto." },
    paraQueSirve: "• Aplicar el modelo de 6 pasos de CompTIA para troubleshooting\n• Utilizar la técnica de los '5 Porqués' para encontrar la causa raíz\n• Aislar variables para identificar el componente o configuración fallida\n• Documentar el proceso de diagnóstico para futuras referencias",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 El Modelo de 6 Pasos de CompTIA", contenido: "<p>El estándar de la industria para resolver problemas técnicos:</p><ol style='padding-left:1.5rem;'><li><strong>Identificar el problema:</strong> Hacer preguntas al usuario, identificar cambios recientes, hacer copias de seguridad.</li><li><strong>Establecer una teoría de causa probable:</strong> Cuestionar lo obvio, considerar múltiples enfoques.</li><li><strong>Probar la teoría:</strong> Determinar la causa. Si se confirma, pasar al paso 4. Si no, volver al paso 2.</li><li><strong>Establecer un plan de acción y resolver:</strong> Implementar la solución. Si se requiere, escalar a un nivel superior.</li><li><strong>Verificar la funcionalidad completa:</strong> Probar que el sistema funciona y tomar medidas preventivas.</li><li><strong>Documentar hallazgos, acciones y resultados:</strong> Crear un registro para el futuro.</li></ol>" },
        { titulo: "4.2 La Técnica de los '5 Porqués'", contenido: "<p>Un método simple pero poderoso para llegar a la causa raíz:</p><ul style='padding-left:1.5rem;'><li><strong>Problema:</strong> La PC del usuario no enciende.</li><li>¿Por qué? -> No llega energía a la placa.</li><li>¿Por qué? -> El cable de poder está suelto.</li><li>¿Por qué? -> El usuario lo movió al limpiar el escritorio.</li><li>¿Por qué? -> El cable no tiene seguro de retención y estaba suelto.</li><li><strong>Causa Raíz:</strong> Uso de cables de poder sin seguro en zonas de tránsito. <strong>Solución:</strong> Reemplazar por cables con seguro o fijarlos con bridas.</li></ul>" },
        { titulo: "4.3 Aislamiento de Variables", contenido: "<p>Cuando hay múltiples factores, hay que probar uno a la vez:</p><ul style='padding-left:1.5rem;'><li><strong>Prueba A/B:</strong> Sustituir un componente sospechoso por uno conocido como funcional (ej. probar con otra fuente de poder o otro módulo de RAM).</li><li><strong>Configuración mínima:</strong> Arrancar la PC solo con CPU, un módulo de RAM y fuente de poder para descartar otros periféricos.</li><li><strong>Divide y vencerás:</strong> Dividir el sistema en subsistemas (red, hardware, software) para probar cada uno por separado.</li></ul>" },
        { titulo: "4.4 Cuándo Escalar un Problema", contenido: "<p>Un buen técnico sabe sus límites:</p><ul style='padding-left:1.5rem;'><li><strong>Falta de conocimiento:</strong> El problema requiere conocimientos de Capa 3 (red) o L3 (ingeniería).</li><li><strong>Falta de permisos:</strong> Se requiere acceso de administrador de dominio que el L1 no tiene.</li><li><strong>Impacto crítico:</strong> El problema afecta a toda la empresa y requiere una respuesta coordinada.</li><li><strong>Regla de oro:</strong> Escalar con toda la documentación, los pasos ya intentados y los resultados de las pruebas.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Sistemático", explicacion: "Sigue un orden lógico, no prueba al azar." },
      { titulo: "Analítico", explicacion: "Busca la causa raíz, no solo el síntoma." },
      { titulo: "Documentable", explicacion: "Cada paso y hallazgo se registra para referencia futura." },
      { titulo: "Preventivo", explicacion: "La solución final busca evitar la recurrencia." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Resuelve el problema de fondo, ahorrando tiempo a largo plazo." },
        { titulo: "Menos reincidencia", explicacion: "Al atacar la causa raíz, el fallo no vuelve a aparecer." },
        { titulo: "Profesionalismo", explicacion: "Demuestra un enfoque maduro y estructurado del soporte." }
      ],
      desventajas: [
        { titulo: "Tiempo inicial", explicacion: "Requiere más tiempo de análisis que una solución parche." },
        { titulo: "Curva de aprendizaje", explicacion: "Requiere práctica para formular las preguntas correctas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Enfoque de Resolución de Problemas",
      columnas: ["Aspecto", "Enfoque Tradicional (Parche)", "Enfoque de Causa Raíz (RCA)"],
      filas: [
        ["Objetivo", "Restaurar el servicio rápido", "Eliminar la causa del problema"],
        ["Duración de la solución", "Temporal, el problema suele volver", "Permanente"],
        ["Costo a largo plazo", "Alto (reparaciones repetidas)", "Bajo (se resuelve una vez)"],
        ["Ejemplo", "Reiniciar el router cada día", "Reemplazar el router por uno defectuoso"]
      ]
    },
    videos: [
      { titulo: "El modelo de 6 pasos de CompTIA para troubleshooting", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v4_1", duracion: "16:30" },
      { titulo: "Técnica de los 5 Porqués aplicada a TI", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v4_2", duracion: "12:45" },
      { titulo: "Aislamiento de variables en diagnóstico de hardware", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v4_3", duracion: "14:20" },
      { titulo: "Cuándo y cómo escalar un ticket de soporte", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v4_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-004-2do-t1-5", modulo: "esp-004", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Soporte Técnico Remoto: Herramientas, Protocolos y Seguridad",
    introduccion: "El soporte remoto es la columna vertebral de la eficiencia moderna. Permite resolver hasta el 80% de las incidencias de software sin desplazarse físicamente, ahorrando tiempo y costos. Sin embargo, acceder a los equipos de los usuarios requiere protocolos de seguridad estrictos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Durante la pandemia de 2020, el volumen de soporte remoto creció un 400%. Las organizaciones que ya tenían herramientas y políticas de acceso remoto implementadas pudieron mantener la operatividad sin interrupciones." },
    paraQueSirve: "• Utilizar herramientas de acceso remoto (TeamViewer, AnyDesk, RDP, SSH)\n• Establecer protocolos de seguridad y consentimiento para sesiones remotas\n• Gestionar la privacidad del usuario durante la sesión\n• Resolver incidencias de software y configuración de forma eficiente",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Herramientas de Soporte Remoto", contenido: "<p>Existen diversas soluciones según el entorno:</p><ul style='padding-left:1.5rem;'><li><strong>TeamViewer / AnyDesk:</strong> Ideales para soporte puntual a usuarios externos o en teletrabajo. Fáciles de usar, no requieren configuración de red compleja.</li><li><strong>Escritorio Remoto de Windows (RDP):</strong> Solución nativa, ideal para entornos corporativos dentro de la misma red o a través de VPN. Requiere Windows Pro/Enterprise.</li><li><strong>SSH (Secure Shell):</strong> El estándar para la administración remota de servidores Linux y dispositivos de red. Cifrado de extremo a extremo.</li><li><strong>Plataformas RMM (Remote Monitoring and Management):</strong> Como NinjaOne o Datto, permiten monitorear y gestionar cientos de equipos de forma proactiva.</li></ul>" },
        { titulo: "5.2 Protocolos de Seguridad en Sesiones Remotas", contenido: "<p>Acceder al equipo de otro es un privilegio que requiere responsabilidad:</p><ul style='padding-left:1.5rem;'><li><strong>Consentimiento explícito:</strong> Siempre pedir permiso al usuario antes de tomar el control. Nunca conectarse a escondidas.</li><li><strong>Autenticación Multifactor (MFA):</strong> Obligatoria para herramientas expuestas a Internet, evitando accesos no autorizados.</li><li><strong>Registro de sesiones:</strong> Las sesiones deben quedar grabadas o registradas en logs para auditoría.</li><li><strong>Cierre seguro:</strong> Al terminar, confirmar que el usuario retoma el control y cerrar la aplicación por completo.</li></ul>" },
        { titulo: "5.3 Gestión de la Privacidad del Usuario", contenido: "<p>El técnico debe respetar el espacio digital del usuario:</p><ul style='padding-left:1.5rem;'><li><strong>Minimizar la intrusión:</strong> Navegar solo por las carpetas o configuraciones relevantes para el problema.</li><li><strong>Ocultar escritorio (opcional):</strong> Algunas herramientas permiten poner la pantalla del usuario en negro mientras el técnico trabaja, para proteger información sensible visible en pantalla.</li><li><strong>Comunicación:</strong> Explicar qué se va a hacer antes de hacerlo ('Voy a abrir el Administrador de Tareas para revisar el uso de CPU').</li></ul>" },
        { titulo: "5.4 Limitaciones del Soporte Remoto", contenido: "<p>No todo se puede resolver a distancia:</p><ul style='padding-left:1.5rem;'><li><strong>Fallos de hardware físico:</strong> Un disco duro dañado, una fuente de poder quemada o un cable de red roto requieren presencia física.</li><li><strong>Problemas de conectividad total:</strong> Si el equipo no tiene Internet o no enciende, el soporte remoto es imposible.</li><li><strong>Problemas de percepción:</strong> A veces, ver físicamente cómo el usuario interactúa con el equipo revela el problema (ej. un cable mal conectado).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Eficiente", explicacion: "Resuelve problemas en minutos sin desplazamiento." },
      { titulo: "Seguro", explicacion: "Utiliza cifrado y autenticación para proteger el acceso." },
      { titulo: "Flexible", explicacion: "Permite dar soporte a usuarios en cualquier ubicación." },
      { titulo: "Auditable", explicacion: "Las sesiones pueden registrarse para control de calidad." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rapidez", explicacion: "El tiempo de respuesta es casi inmediato." },
        { titulo: "Costo", explicacion: "Elimina gastos de viáticos y tiempo de traslado." },
        { titulo: "Escalabilidad", explicacion: "Un técnico puede atender múltiples casos en paralelo." }
      ],
      desventajas: [
        { titulo: "Dependencia de red", explicacion: "Si la conexión a Internet es mala, la sesión será inútil." },
        { titulo: "Privacidad", explicacion: "Requiere un alto nivel de confianza y ética por parte del técnico." }
      ]
    },
    cuadroComparativo: {
      titulo: "Herramientas de Soporte Remoto",
      columnas: ["Herramienta", "Mejor para", "Requisito de Red", "Nivel de Seguridad"],
      filas: [
        ["TeamViewer / AnyDesk", "Soporte puntual a usuarios externos", "Conexión a Internet", "Alta (con MFA)"],
        ["RDP (Windows)", "Entornos corporativos internos o con VPN", "Red local o VPN", "Muy Alta (con NLA)"],
        ["SSH", "Administración de servidores Linux/Redes", "Red local o Internet", "Muy Alta (con claves)"],
        ["RMM (NinjaOne, etc.)", "Gestión proactiva de flotas de equipos", "Conexión a Internet", "Empresarial"]
      ]
    },
    videos: [
      { titulo: "Uso seguro de TeamViewer y AnyDesk", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v5_1", duracion: "16:30" },
      { titulo: "Configuración y seguridad de Escritorio Remoto (RDP)", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v5_2", duracion: "14:45" },
      { titulo: "Introducción a SSH para soporte técnico", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v5_3", duracion: "18:20" },
      { titulo: "Ética y privacidad en el soporte remoto", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v5_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-004-2do-t1-6", modulo: "esp-004", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Mantenimiento Lógico y Optimización de Sistemas Operativos",
    introduccion: "No todos los problemas de rendimiento requieren hardware nuevo. Muchas veces, un sistema operativo lento o inestable es el resultado de la acumulación de archivos temporales, software innecesario, drivers desactualizados o configuraciones incorrectas. El mantenimiento lógico es una habilidad esencial.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Hasta el 60% de las quejas de 'mi computadora está lenta' se resuelven con mantenimiento lógico: deshabilitar programas de inicio innecesarios, limpiar el disco y actualizar drivers, sin necesidad de abrir el equipo." },
    paraQueSirve: "• Realizar limpieza de archivos temporales y optimización del disco\n• Gestionar programas de inicio y servicios del sistema\n• Actualizar controladores (drivers) y el sistema operativo de forma segura\n• Diagnosticar y resolver problemas de rendimiento lógico",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Limpieza y Optimización del Almacenamiento", contenido: "<p>Un disco lleno o fragmentado degrada el rendimiento:</p><ul style='padding-left:1.5rem;'><li><strong>Liberador de espacio en disco:</strong> Eliminar archivos temporales, caché de actualizaciones de Windows y papelera de reciclaje.</li><li><strong>Desfragmentación (solo HDD):</strong> Reorganizar los fragmentos de archivos en discos duros mecánicos para mejorar la velocidad de lectura. <strong>Nota:</strong> Nunca desfragmentar un SSD; en su lugar, usar la herramienta 'Optimizar unidades' que ejecuta el comando TRIM.</li><li><strong>Almacenamiento en la nube:</strong> Mover archivos antiguos a OneDrive o Google Drive para liberar espacio local.</li></ul>" },
        { titulo: "6.2 Gestión de Programas de Inicio y Servicios", contenido: "<p>Demasiados programas corriendo en segundo plano consumen RAM y CPU:</p><ul style='padding-left:1.5rem;'><li><strong>Administrador de Tareas (Pestaña Inicio):</strong> Deshabilitar aplicaciones que no son necesarias al arrancar (ej. clientes de mensajería, actualizadores de software).</li><li><strong>msconfig / Servicios:</strong> Deshabilitar servicios de terceros que no son esenciales, marcando 'Ocultar todos los servicios de Microsoft' para evitar desactivar algo crítico.</li></ul>" },
        { titulo: "6.3 Actualización de Controladores (Drivers)", contenido: "<p>Los drivers son el puente entre el SO y el hardware:</p><ul style='padding-left:1.5rem;'><li><strong>Cuándo actualizar:</strong> Solo cuando hay un problema de rendimiento, un nuevo dispositivo o una vulnerabilidad de seguridad. No actualizar por actualizar.</li><li><strong>Fuentes seguras:</strong> Siempre descargar desde el sitio web oficial del fabricante (Dell, HP, Lenovo) o a través de Windows Update. Evitar sitios de 'drivers automáticos'.</li><li><strong>Punto de restauración:</strong> Crear uno antes de actualizar un driver crítico (como el de video) para poder revertir si falla.</li></ul>" },
        { titulo: "6.4 Diagnóstico de Rendimiento", contenido: "<p>Herramientas para identificar el cuello de botella:</p><ul style='padding-left:1.5rem;'><li><strong>Administrador de Tareas (Rendimiento):</strong> Verificar si la CPU, la RAM o el Disco están al 100% de uso.</li><li><strong>Monitor de Recursos (resmon):</strong> Proporciona un desglose más detallado de qué procesos específicos están usando el disco o la red.</li><li><strong>Visor de Eventos (eventvwr.msc):</strong> Revisar los registros del sistema en busca de errores o advertencias recurrentes que expliquen reinicios o lentitud.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "No invasivo", explicacion: "No requiere abrir el equipo ni manipular hardware." },
      { titulo: "Preventivo", explicacion: "Evita que pequeños problemas se conviertan en fallos críticos." },
      { titulo: "Metódico", explicacion: "Sigue un orden para no desestabilizar el sistema." },
      { titulo: "Económico", explicacion: "Mejora el rendimiento sin costo de repuestos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rapidez", explicacion: "Se puede realizar en minutos u horas, no días." },
        { titulo: "Seguridad", explicacion: "No hay riesgo de daño físico por manipulación incorrecta." },
        { titulo: "Eficiencia", explicacion: "Devuelve la fluidez al equipo del usuario." }
      ],
      desventajas: [
        { titulo: "Limitado", explicacion: "No resuelve problemas de hardware defectuoso." },
        { titulo: "Riesgo de configuración", explicacion: "Desactivar un servicio crítico puede causar inestabilidad." }
      ]
    },
    cuadroComparativo: {
      titulo: "Mantenimiento Lógico vs. Físico",
      columnas: ["Aspecto", "Mantenimiento Lógico", "Mantenimiento Físico"],
      filas: [
        ["Objetivo", "Optimizar el software y el SO", "Limpiar, reparar o reemplazar hardware"],
        ["Herramientas", "Software del SO, herramientas de diagnóstico", "Destornilladores, aire comprimido, multímetro"],
        ["Riesgo", "Bajo (si se hacen copias de seguridad)", "Medio (manipulación de componentes)"],
        ["Frecuencia", "Mensual o trimestral", "Semestral o anual"]
      ]
    },
    videos: [
      { titulo: "Optimización de Windows 10/11 para máximo rendimiento", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v6_1", duracion: "18:30" },
      { titulo: "Cómo actualizar drivers de forma segura", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v6_2", duracion: "14:45" },
      { titulo: "Uso del Administrador de Tareas y Monitor de Recursos", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v6_3", duracion: "16:20" },
      { titulo: "Limpieza de disco y gestión de inicio en Windows", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v6_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-004-2do-t1-7", modulo: "esp-004", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Seguridad Básica en el Puesto de Trabajo y Protección de Datos",
    introduccion: "El usuario final es la primera línea de defensa contra las amenazas cibernéticas. El técnico de soporte debe garantizar que cada puesto de trabajo cumpla con las políticas básicas de seguridad: contraseñas robustas, antivirus actualizado y copias de seguridad, protegiendo tanto al usuario como a la organización.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 95% de los ciberataques exitosos comienzan con un error humano, como hacer clic en un enlace de phishing o usar la contraseña '123456'. La educación y las configuraciones básicas son más efectivas que el software más caro." },
    paraQueSirve: "• Implementar políticas de contraseñas seguras y autenticación\n• Configurar y verificar el funcionamiento de antivirus y firewalls\n• Establecer rutinas de copias de seguridad (backups)\n• Educar al usuario sobre las amenazas más comunes (phishing, ingeniería social)",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Autenticación y Contraseñas", contenido: "<p>La llave de acceso al sistema:</p><ul style='padding-left:1.5rem;'><li><strong>Políticas de contraseñas:</strong> Mínimo 12 caracteres, combinación de mayúsculas, minúsculas, números y símbolos. Evitar palabras del diccionario o datos personales.</li><li><strong>Autenticación Multifactor (MFA):</strong> Requerir un segundo factor (ej. código al celular o aplicación autenticadora) además de la contraseña. Es la medida de seguridad más efectiva.</li><li><strong>Bloqueo de pantalla:</strong> Configurar el sistema para que se bloquee automáticamente tras 5 minutos de inactividad (Win + L).</li></ul>" },
        { titulo: "7.2 Protección contra Malware", contenido: "<p>Defensas esenciales en cada equipo:</p><ul style='padding-left:1.5rem;'><li><strong>Antivirus/Antimalware:</strong> Mantenerlo actualizado y programar escaneos periódicos. Windows Defender es suficiente para la mayoría de los usuarios si se configura bien.</li><li><strong>Firewall:</strong> Asegurar que el firewall de Windows (o el corporativo) esté activado para bloquear conexiones de entrada no autorizadas.</li><li><strong>Actualizaciones:</strong> Mantener el SO y las aplicaciones (especialmente navegadores y lectores de PDF) al día para parchar vulnerabilidades.</li></ul>" },
        { titulo: "7.3 Copias de Seguridad (Backups)", contenido: "<p>La última línea de defensa contra el desastre:</p><ul style='padding-left:1.5rem;'><li><strong>Regla 3-2-1:</strong> 3 copias de los datos, en 2 medios diferentes, y 1 copia fuera del sitio (ej. en la nube).</li><li><strong>Tipos de backup:</strong> Completo (copia todo), Incremental (solo lo que cambió desde el último backup), Diferencial (lo que cambió desde el último backup completo).</li><li><strong>Verificación:</strong> Un backup no sirve si no se ha probado que se puede restaurar. Realizar pruebas de restauración periódicas.</li></ul>" },
        { titulo: "7.4 Concienciación del Usuario", contenido: "<p>El técnico debe educar al usuario sobre:</p><ul style='padding-left:1.5rem;'><li><strong>Phishing:</strong> No hacer clic en enlaces sospechosos ni descargar archivos adjuntos de remitentes desconocidos.</li><li><strong>Ingeniería Social:</strong> Nunca compartir contraseñas por teléfono o correo, incluso si la persona dice ser de 'Soporte Técnico'.</li><li><strong>Dispositivos USB:</strong> No conectar memorias USB encontradas o de origen desconocido, ya que pueden contener malware.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Preventiva", explicacion: "Busca evitar incidentes antes de que ocurran." },
      { titulo: "Obligatoria", explicacion: "Es un requisito de cumplimiento normativo y de buenas prácticas." },
      { titulo: "Educativa", explicacion: "Requiere la participación activa y consciente del usuario." },
      { titulo: "En capas", explicacion: "Combina múltiples defensas (contraseña + MFA + antivirus)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección", explicacion: "Reduce drásticamente el riesgo de pérdida de datos o infecciones." },
        { titulo: "Cumplimiento", explicacion: "Satisface los requisitos básicos de auditorías de seguridad." },
        { titulo: "Recuperación", explicacion: "Permite volver a la normalidad rápidamente tras un incidente." }
      ],
      desventajas: [
        { titulo: "Fricción", explicacion: "Medidas como el MFA pueden ser percibidas como molestas por los usuarios." },
        { titulo: "Falsa sensación de seguridad", explicacion: "Tener antivirus no significa que se pueda hacer clic en cualquier enlace." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de Copias de Seguridad",
      columnas: ["Tipo", "Velocidad de Copia", "Velocidad de Restauración", "Espacio Requerido"],
      filas: [
        ["Completo", "Lento", "Rápido", "Alto"],
        ["Incremental", "Muy rápido", "Lento (necesita el completo + todos los incrementales)", "Bajo"],
        ["Diferencial", "Rápido", "Medio (necesita el completo + el último diferencial)", "Medio"]
      ]
    },
    videos: [
      { titulo: "Políticas de contraseñas y MFA explicadas", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v7_1", duracion: "14:30" },
      { titulo: "Cómo identificar correos de phishing", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v7_2", duracion: "12:45" },
      { titulo: "La regla 3-2-1 de las copias de seguridad", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v7_3", duracion: "10:20" },
      { titulo: "Configuración básica de seguridad en Windows 10/11", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v7_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-004-2do-t1-8", modulo: "esp-004", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Documentación Técnica y Elaboración de Informes de Soporte",
    introduccion: "Un trabajo bien hecho pero mal documentado es un trabajo incompleto. La documentación técnica y los informes de soporte son vitales para la trazabilidad, la transferencia de conocimiento y la mejora continua de los procesos de TI.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los técnicos que documentan sus soluciones de manera clara y estructurada resuelven problemas recurrentes hasta un 50% más rápido, ya que pueden consultar sus propios registros o la Base de Conocimiento en lugar de empezar desde cero." },
    paraQueSirve: "• Registrar incidencias y soluciones de manera clara y estandarizada\n• Crear artículos para la Base de Conocimiento (KB)\n• Elaborar informes técnicos para la gerencia o el usuario\n• Garantizar la trazabilidad y el cumplimiento de auditorías",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 La Importancia de la Documentación", contenido: "<p>Documentar no es burocracia, es una herramienta de trabajo:</p><ul style='padding-left:1.5rem;'><li><strong>Trazabilidad:</strong> Permite saber qué se hizo, cuándo y quién lo hizo.</li><li><strong>Base de Conocimiento (KB):</strong> Las soluciones documentadas se convierten en artículos que ayudan a otros técnicos o a los usuarios (autoservicio).</li><li><strong>Continuidad:</strong> Si un técnico se va de la empresa, su conocimiento no se va con él si está documentado.</li></ul>" },
        { titulo: "8.2 Estructura de un Registro de Ticket", contenido: "<p>Un buen registro en el sistema de tickets debe incluir:</p><ol style='padding-left:1.5rem;'><li><strong>Resumen:</strong> Descripción breve y clara del problema.</li><li><strong>Síntomas:</strong> Lo que el usuario reporta y lo que el técnico observa.</li><li><strong>Diagnóstico:</strong> Las pruebas realizadas y los hallazgos.</li><li><strong>Solución:</strong> Los pasos exactos que resolvieron el problema.</li><li><strong>Acciones preventivas:</strong> Recomendaciones para evitar que vuelva a ocurrir.</li></ol>" },
        { titulo: "8.3 Creación de Artículos para la Base de Conocimiento (KB)", contenido: "<p>Cómo escribir para que sea útil:</p><ul style='padding-left:1.5rem;'><li><strong>Título descriptivo:</strong> 'Cómo resolver el error 0x80070005 al imprimir', no 'Error de impresión'.</li><li><strong>Público objetivo:</strong> Definir si es para el usuario final (lenguaje sencillo) o para técnicos (lenguaje técnico).</li><li><strong>Pasos numerados:</strong> Instrucciones secuenciales, claras y con capturas de pantalla si es necesario.</li><li><strong>Revisión y actualización:</strong> Un artículo obsoleto es peor que no tener artículo. Revisar periódicamente.</li></ul>" },
        { titulo: "8.4 El Informe Técnico de Soporte", contenido: "<p>Para incidencias complejas o proyectos, se requiere un informe formal:</p><ul style='padding-left:1.5rem;'><li><strong>Encabezado:</strong> Fecha, técnico, usuario, número de ticket.</li><li><strong>Antecedentes:</strong> Contexto del problema.</li><li><strong>Desarrollo:</strong> Análisis detallado, pruebas realizadas y justificación de la solución.</li><li><strong>Conclusiones y Recomendaciones:</strong> Resumen del resultado y sugerencias para mejorar la infraestructura o los procesos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Clara", explicacion: "Utiliza un lenguaje preciso y sin ambigüedades." },
      { titulo: "Estructurada", explicacion: "Sigue formatos estandarizados para facilitar la lectura." },
      { titulo: "Viva", explicacion: "Se actualiza constantemente con nueva información." },
      { titulo: "Accesible", explicacion: "Está disponible para quien la necesite, en el momento adecuado." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Acelera la resolución de problemas recurrentes." },
        { titulo: "Calidad", explicacion: "Estandariza la forma en que se realiza el soporte." },
        { titulo: "Profesionalismo", explicacion: "Demuestra seriedad y organización al cliente o a la gerencia." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Documentar bien requiere tiempo adicional al final de cada tarea." },
        { titulo: "Disciplina", explicacion: "Requiere constancia; si no se actualiza, pierde su valor." }
      ]
    },
    cuadroComparativo: {
      titulo: "Registro de Ticket vs. Artículo de Base de Conocimiento",
      columnas: ["Aspecto", "Registro de Ticket", "Artículo de Base de Conocimiento (KB)"],
      filas: [
        ["Propósito", "Registrar un caso específico de un usuario", "Documentar una solución general para un problema común"],
        ["Audiencia", "El técnico asignado y el usuario", "Todos los técnicos y/o usuarios finales"],
        ["Contenido", "Detalles específicos del caso (nombres, fechas)", "Pasos genéricos y reutilizables"],
        ["Vida útil", "Se archiva al cerrar el ticket", "Se mantiene y actualiza mientras sea relevante"]
      ]
    },
    videos: [
      { titulo: "Cómo documentar un ticket de soporte de forma profesional", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v8_1", duracion: "14:30" },
      { titulo: "Creación de artículos para la Base de Conocimiento (KB)", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v8_2", duracion: "16:45" },
      { titulo: "Estructura de un informe técnico de soporte", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v8_3", duracion: "12:20" },
      { titulo: "Herramientas para documentar procesos técnicos", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v8_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-004-2do-t1-9", modulo: "esp-004", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Ética Profesional, Confidencialidad y Normativa de Protección de Datos",
    introduccion: "El acceso a los equipos de los usuarios implica un nivel de confianza enorme. El técnico de soporte maneja información sensible, contraseñas y datos personales. La ética profesional y el cumplimiento de normativas como la Ley de Protección de Datos Personales no son opcionales, son la base de la profesión.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Violar la confidencialidad de los datos de un usuario no solo es una falta ética grave, sino que puede acarrear sanciones legales y multas millonarias para la organización bajo leyes como la Ley Orgánica de Protección de Datos Personales." },
    paraQueSirve: "• Comprender los principios éticos del soporte técnico\n• Aplicar medidas de confidencialidad y protección de datos\n• Conocer las responsabilidades legales en el manejo de información\n• Actuar con integridad y profesionalismo en cada interacción",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Principios Éticos del Soporte Técnico", contenido: "<p>La ética guía el comportamiento cuando nadie está mirando:</p><ul style='padding-left:1.5rem;'><li><strong>Integridad:</strong> Ser honesto sobre las causas de un problema y las soluciones. No culpar al usuario injustamente.</li><li><strong>Confidencialidad:</strong> Lo que se ve en la pantalla del usuario, se queda en la pantalla del usuario. Nunca divulgar información personal o laboral.</li><li><strong>Responsabilidad:</strong> Asumir los errores propios y trabajar para corregirlos, en lugar de ocultarlos.</li><li><strong>Respeto:</strong> Tratar a todos los usuarios con paciencia y profesionalismo, independientemente de su nivel de conocimiento técnico.</li></ul>" },
        { titulo: "9.2 Protección de Datos Personales", contenido: "<p>El manejo de información sensible está regulado por ley:</p><ul style='padding-left:1.5rem;'><li><strong>Dato Personal:</strong> Cualquier información que permita identificar a una persona (nombre, cédula, correo, dirección).</li><li><strong>Dato Sensible:</strong> Información que, si se filtra, puede causar discriminación o daño (salud, orientación sexual, creencias religiosas, datos biométricos).</li><li><strong>Principio de Minimización:</strong> Solo se debe acceder o procesar la información estrictamente necesaria para resolver la incidencia.</li></ul>" },
        { titulo: "9.3 Buenas Prácticas de Confidencialidad", contenido: "<p>Acciones concretas para proteger la información:</p><ul style='padding-left:1.5rem;'><li><strong>Bloqueo de pantalla:</strong> Siempre bloquear el equipo (Win + L) al levantarse del puesto.</li><li><strong>No anotar contraseñas:</strong> Nunca escribir contraseñas de usuarios en post-its o archivos de texto sin cifrar.</li><li><strong>Eliminación segura:</strong> Al desechar un disco duro, no basta con formatear; se debe usar software de borrado seguro (wiping) o destruirlo físicamente.</li><li><strong>Escritorio limpio:</strong> No dejar documentos con información sensible a la vista en el escritorio o la impresora.</li></ul>" },
        { titulo: "9.4 Consecuencias del Incumplimiento", contenido: "<p>Las violaciones a la ética y la seguridad tienen consecuencias:</p><ul style='padding-left:1.5rem;'><li><strong>Para el técnico:</strong> Sanciones disciplinarias, despido justificado y, en casos graves, responsabilidad penal.</li><li><strong>Para la organización:</strong> Multas de los organismos de control, pérdida de reputación y demandas de los afectados.</li><li><strong>Para el usuario:</strong> Robo de identidad, fraude financiero o daño a su reputación personal.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Obligatoria", explicacion: "No es una sugerencia, es un requisito legal y contractual." },
      { titulo: "Transversal", explicacion: "Aplica a todas las acciones del técnico, no solo a las técnicas." },
      { titulo: "Confiable", explicacion: "Construye la confianza entre el usuario y el departamento de TI." },
      { titulo: "Regulada", explicacion: "Sujeta a leyes y normativas institucionales." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección", explicacion: "Salvaguarda la privacidad y los activos de la organización." },
        { titulo: "Reputación", explicacion: "Un equipo ético es un activo valioso para la imagen de la empresa." },
        { titulo: "Cumplimiento", explicacion: "Evita sanciones legales y multas." }
      ],
      desventajas: [
        { titulo: "Rigidez", explicacion: "A veces los protocolos de seguridad pueden ralentizar un proceso." },
        { titulo: "Vigilancia", explicacion: "Requiere auditorías y supervisión constante para asegurar el cumplimiento." }
      ]
    },
    cuadroComparativo: {
      titulo: "Acciones Éticas vs. No Éticas en Soporte",
      columnas: ["Situación", "Acción No Ética", "Acción Ética"],
      filas: [
        ["Encontrar un archivo personal del usuario", "Abrirlo, leerlo o comentarlo con compañeros", "Cerrarlo inmediatamente y no mencionar su existencia"],
        ["Cometer un error que causa una pérdida de datos", "Culpar al usuario o al sistema para salvarse", "Informar de inmediato, asumir la responsabilidad y buscar la solución"],
        ["Recibir una solicitud de contraseña por teléfono", "Dársela si la persona suena convincente", "Negarse y dirigir a la persona a los canales oficiales de recuperación"]
      ]
    },
    videos: [
      { titulo: "Ética profesional en el soporte técnico", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v9_1", duracion: "14:30" },
      { titulo: "Ley de Protección de Datos Personales: Lo que todo técnico debe saber", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v9_2", duracion: "16:45" },
      { titulo: "Buenas prácticas de confidencialidad en TI", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v9_3", duracion: "12:20" },
      { titulo: "Consecuencias legales de la violación de datos", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v9_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-004-2do-t1-10", modulo: "esp-004", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Proyecto Integrador: Simulación de Mesa de Ayuda y Atención a Usuarios",
    introduccion: "Es hora de poner en práctica todo lo aprendido. Este proyecto simula un entorno real de Mesa de Ayuda (Help Desk) donde el estudiante debe gestionar incidencias, comunicarse con 'usuarios', aplicar metodologías de diagnóstico y documentar el proceso, demostrando sus competencias técnicas y blandas.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En un entorno laboral real, un técnico de Nivel 1 puede llegar a manejar entre 15 y 30 tickets diarios. La capacidad de priorizar, documentar y comunicarse eficientemente es tan importante como el conocimiento técnico para tener éxito en este rol." },
    paraQueSirve: "• Integrar conocimientos técnicos y habilidades blandas en un escenario simulado\n• Gestionar el ciclo de vida completo de un ticket de soporte\n• Demostrar capacidad de diagnóstico, resolución y documentación\n• Prepararse para las exigencias del mundo laboral en soporte técnico",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Escenario del Proyecto", contenido: "<p>El estudiante actuará como técnico de Nivel 1 en una Mesa de Ayuda simulada:</p><ul style='padding-left:1.5rem;'><li><strong>Entorno:</strong> Un laboratorio con estaciones de trabajo con incidencias preconfiguradas (ej. impresora sin driver, usuario bloqueado, PC lenta, error de red).</li><li><strong>Roles:</strong> El estudiante es el 'Técnico'. El instructor o un compañero hace de 'Usuario' que reporta el problema (a veces de forma imprecisa o frustrada).</li><li><strong>Herramientas:</strong> Un sistema de ticketing (ej. GLPI o una plantilla de Excel), herramientas de diagnóstico y un formato de informe.</li></ul>" },
        { titulo: "10.2 Fases de Ejecución", contenido: "<p>El flujo de trabajo que debe seguir el estudiante:</p><ol style='padding-left:1.5rem;'><li><strong>Recepción y Registro:</strong> Escuchar al usuario, hacer preguntas de diagnóstico y crear el ticket con la prioridad correcta.</li><li><strong>Diagnóstico:</strong> Aplicar la metodología de 6 pasos, aislar variables y probar teorías.</li><li><strong>Resolución:</strong> Aplicar la solución (lógica o física) y verificar con el usuario que el problema está resuelto.</li><li><strong>Documentación:</strong> Cerrar el ticket con un resumen claro de la causa raíz, la solución aplicada y las recomendaciones preventivas.</li></ol>" },
        { titulo: "10.3 Entregables del Proyecto", contenido: "<p>El estudiante debe presentar:</p><ul style='padding-left:1.5rem;'><li><strong>Registro de Tickets:</strong> Evidencia de al menos 3 tickets gestionados de principio a fin.</li><li><strong>Artículo de Base de Conocimiento:</strong> Un documento bien estructurado que explique cómo resolver una de las incidencias más comunes del laboratorio.</li><li><strong>Reflexión Personal:</strong> Un breve informe sobre qué habilidades (técnicas o blandas) necesita fortalecer y qué aprendió de la simulación.</li></ul>" },
        { titulo: "10.4 Criterios de Evaluación", contenido: "<p>Se evaluará el desempeño en las siguientes áreas:</p><ul style='padding-left:1.5rem;'><li><strong>Competencia Técnica (40%):</strong> Precisión en el diagnóstico y efectividad de la solución.</li><li><strong>Habilidades Blandas (30%):</strong> Comunicación clara, empatía, paciencia y profesionalismo con el 'usuario'.</li><li><strong>Documentación (20%):</strong> Calidad, claridad y completitud de los tickets y el artículo de la KB.</li><li><strong>Metodología (10%):</strong> Adherencia al flujo de trabajo y buenas prácticas de seguridad.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Combina todos los conocimientos y habilidades del trimestre." },
      { titulo: "Práctico", explicacion: "Simula situaciones reales del mundo laboral." },
      { titulo: "Evaluable", explicacion: "Tiene criterios claros y objetivos de calificación." },
      { titulo: "Reflexivo", explicacion: "Fomenta la autoevaluación y la mejora continua." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Preparación laboral", explicacion: "Reduce la brecha entre la teoría académica y la práctica profesional." },
        { titulo: "Confianza", explicacion: "Permite al estudiante practicar la interacción con usuarios en un entorno seguro." },
        { titulo: "Portafolio", explicacion: "Los entregables pueden servir como evidencia de competencia para futuros empleadores." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere coordinar aspectos técnicos y de comunicación simultáneamente." },
        { titulo: "Subjetividad", explicacion: "Evaluar habilidades blandas puede ser más subjetivo que evaluar un comando técnico." }
      ]
    },
    cuadroComparativo: {
      titulo: "Criterios de Evaluación del Proyecto",
      columnas: ["Criterio", "Peso", "Indicador de Excelencia"],
      filas: [
        ["Competencia Técnica", "40%", "Diagnóstico preciso y solución efectiva sin causar nuevos problemas"],
        ["Habilidades Blandas", "30%", "Comunicación empática, clara y profesional en todo momento"],
        ["Documentación", "20%", "Tickets y KB claros, sin errores y fáciles de seguir"],
        ["Metodología", "10%", "Uso correcto del flujo de trabajo y normas de seguridad"]
      ]
    },
    videos: [
      { titulo: "Cómo abordar una simulación de Help Desk", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v10_1", duracion: "16:30" },
      { titulo: "Role-playing: Manejo de usuario frustrado", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v10_2", duracion: "14:45" },
      { titulo: "Estructura de un artículo de Base de Conocimiento", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v10_3", duracion: "12:20" },
      { titulo: "Reflexión y mejora continua en el soporte técnico", url: "https://www.youtube.com/watch?v=esp004_2do_t1_v10_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];