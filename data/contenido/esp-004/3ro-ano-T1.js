/**
 * ESP-004: Soporte Técnico Informático
 * Nivel: 3ro BTI | Trimestre 1
 * 10 temas de Soporte Técnico Avanzado, Atención al Usuario y Protocolos Profesionales
 */

export const temasEsp004_3ro_T1 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-004-3ro-t1-1", modulo: "esp-004", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Análisis y Clasificación de Incidencias Técnicas",
    introduccion: "El primer paso en el soporte técnico es entender el problema. Analizar, clasificar y priorizar incidencias permite al técnico asignar recursos de manera eficiente, resolviendo primero lo que más impacto tiene en la operación de la organización.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una clasificación incorrecta de una incidencia puede retrasar su resolución hasta un 300%. Un problema crítico mal etiquetado como 'baja prioridad' puede detener la operación de una empresa completa." },
    paraQueSirve: "• Identificar la naturaleza de una falla (hardware, software, red, usuario)\n• Evaluar el impacto y la urgencia de una incidencia\n• Asignar prioridades (P1, P2, P3, P4) de manera objetiva\n• Optimizar el flujo de trabajo del equipo de soporte",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Tipología de Incidencias", contenido: "<p>Las fallas se clasifican según su origen:</p><ul style='padding-left:1.5rem;'><li><strong>Hardware:</strong> Fallos físicos (disco duro dañado, fuente de poder quemada, RAM defectuosa).</li><li><strong>Software:</strong> Errores del sistema operativo, aplicaciones que no abren, conflictos de licencias.</li><li><strong>Red y Conectividad:</strong> Sin internet, lentitud en la red, problemas de DNS, cables desconectados.</li><li><strong>Acceso y Configuración:</strong> Olvido de contraseñas, permisos denegados, configuraciones erróneas del usuario.</li></ul>" },
        { titulo: "1.2 Evaluación de Impacto y Urgencia", contenido: "<p>Dos dimensiones clave para la priorización:</p><ul style='padding-left:1.5rem;'><li><strong>Impacto:</strong> ¿A cuántos usuarios o procesos de negocio afecta? (Ej: Un servidor de correo caído tiene impacto alto; un mouse roto tiene impacto bajo).</li><li><strong>Urgencia:</strong> ¿Qué tan rápido debe resolverse para evitar daños mayores o pérdidas financieras? (Ej: Una falla en el sistema de ventas un viernes por la tarde es de alta urgencia).</li></ul>" },
        { titulo: "1.3 Matriz de Priorización", contenido: "<p>La prioridad se calcula combinando Impacto y Urgencia:</p><ul style='padding-left:1.5rem;'><li><strong>P1 (Crítica):</strong> Alto impacto, alta urgencia. Requiere atención inmediata (ej. caída de red corporativa).</li><li><strong>P2 (Alta):</strong> Alto impacto, media urgencia, o medio impacto, alta urgencia (ej. falla en impresora de un departamento completo).</li><li><strong>P3 (Media):</strong> Impacto medio/bajo, urgencia media (ej. un usuario no puede instalar un software autorizado).</li><li><strong>P4 (Baja):</strong> Bajo impacto, baja urgencia (ej. solicitud de información o cambio de configuración cosmética).</li></ul>" },
        { titulo: "1.4 Técnicas de Entrevista para el Diagnóstico Inicial", contenido: "<p>Cómo obtener la información correcta del usuario:</p><ul style='padding-left:1.5rem;'><li><strong>Preguntas abiertas:</strong> '¿Qué estaba haciendo cuando ocurrió el error?'.</li><li><strong>Preguntas cerradas:</strong> '¿Aparece un mensaje de error en la pantalla?'.</li><li><strong>Repetición y parafraseo:</strong> 'Entonces, ¿me dice que la impresora no responde desde que cambió de oficina?'.</li><li><strong>Solicitar evidencia:</strong> Pedir una captura de pantalla del mensaje de error.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Objetiva", explicacion: "Se basa en hechos y criterios medibles, no en percepciones." },
      { titulo: "Estructurada", explicacion: "Sigue una matriz de decisión clara." },
      { titulo: "Dinámica", explicacion: "La prioridad puede cambiar si se descubre nueva información." },
      { titulo: "Eficiente", explicacion: "Permite atender primero lo que realmente importa." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Optimización", explicacion: "Mejor uso del tiempo del equipo de soporte." },
        { titulo: "Transparencia", explicacion: "El usuario entiende por qué su solicitud tiene un cierto tiempo de espera." },
        { titulo: "Control", explicacion: "Evita el caos y la atención por 'orden de llegada' ciego." }
      ],
      desventajas: [
        { titulo: "Subjetividad inicial", explicacion: "Depende de la calidad de la información que dé el usuario." },
        { titulo: "Rigidez", explicacion: "Si la matriz no es flexible, puede ignorar contextos especiales." }
      ]
    },
    cuadroComparativo: {
      titulo: "Ejemplos de Clasificación de Incidencias",
      columnas: ["Incidencia", "Impacto", "Urgencia", "Prioridad"],
      filas: [
        ["Caída del servidor de archivos principal", "Alto (toda la empresa)", "Alta (inmediata)", "P1 (Crítica)"],
        ["Un usuario olvidó su contraseña", "Bajo (1 persona)", "Alta (no puede trabajar)", "P3 (Media)"],
        ["Solicitud de nuevo monitor", "Bajo (1 persona)", "Baja (puede esperar)", "P4 (Baja)"],
        ["Lentitud general en la red WiFi", "Medio (varios usuarios)", "Media (afecta productividad)", "P2 (Alta)"]
      ]
    },
    videos: [
      { titulo: "Cómo clasificar y priorizar tickets de soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v1_1", duracion: "14:30" },
      { titulo: "Técnicas de entrevista para diagnóstico de fallas", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v1_2", duracion: "12:45" },
      { titulo: "Matriz de impacto y urgencia en ITIL", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v1_3", duracion: "10:20" },
      { titulo: "Manejo de incidencias críticas en soporte TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v1_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-004-3ro-t1-2", modulo: "esp-004", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Protocolos de Atención y Registro en Sistemas de Tickets",
    introduccion: "Un problema no documentado es un problema que no existe para la organización. El registro preciso en un sistema de tickets es la columna vertebral del soporte técnico, garantizando trazabilidad, medición y mejora continua.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los técnicos que documentan cada paso de su intervención resuelven los problemas recurrentes hasta un 40% más rápido en el futuro, ya que crean una base de conocimiento histórica." },
    paraQueSirve: "• Utilizar sistemas de gestión de servicios (ITSM) de forma profesional\n• Redactar descripciones de problemas y soluciones de manera clara y técnica\n• Mantener la trazabilidad completa de cada intervención\n• Alimentar la base de conocimiento de la organización",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 El Ciclo de Vida de un Ticket", contenido: "<p>Estados por los que pasa una incidencia:</p><ol style='padding-left:1.5rem;'><li><strong>Nuevo:</strong> Registrado, sin asignar.</li><li><strong>Asignado/En Progreso:</strong> Un técnico lo está trabajando.</li><li><strong>En Espera:</strong> Se necesita información del usuario o de un tercero (el SLA se pausa).</li><li><strong>Resuelto:</strong> El técnico aplicó una solución y espera validación.</li><li><strong>Cerrado:</strong> El usuario confirmó la solución o pasó el tiempo de espera sin respuesta.</li></ol>" },
        { titulo: "2.2 Anatomía de un Buen Registro de Ticket", contenido: "<p>Campos esenciales que deben completarse:</p><ul style='padding-left:1.5rem;'><li><strong>Asunto:</strong> Breve y descriptivo (ej. 'Error 0x80070005 al imprimir en HP LaserJet P1102').</li><li><strong>Descripción:</strong> Síntomas, pasos para reproducir el error, mensajes exactos, hora de inicio.</li><li><strong>Categoría y Subcategoría:</strong> Hardware > Impresoras > Atasco de papel.</li><li><strong>Usuario y Ubicación:</strong> Quién reporta y dónde está el equipo.</li><li><strong>Adjuntos:</strong> Capturas de pantalla, fotos del hardware, logs.</li></ul>" },
        { titulo: "2.3 Redacción Técnica y Profesional", contenido: "<p>Cómo escribir notas en el ticket:</p><ul style='padding-left:1.5rem;'><li><strong>Evitar jerga innecesaria:</strong> Si el usuario leerá el ticket, usar lenguaje claro.</li><li><strong>Objetividad:</strong> 'El equipo no enciende', no 'El usuario rompió la PC'.</li><li><strong>Registro de acciones:</strong> 'Se reinició el servicio Spooler a las 10:15 AM. Se solicitó al usuario probar la impresión'.</li></ul>" },
        { titulo: "2.4 Importancia de la Trazabilidad", contenido: "<p>¿Por qué documentar cada paso?</p><ul style='padding-left:1.5rem;'><li><strong>Auditoría:</strong> Demostrar qué se hizo, cuándo y quién lo hizo.</li><li><strong>Escalamiento:</strong> Si el ticket pasa a Nivel 2, este debe saber exactamente qué ya se probó para no repetir pasos.</li><li><strong>Métricas:</strong> Los datos del ticket alimentan los reportes de MTTR (Tiempo Medio de Resolución) y FCR (Resolución en el Primer Contacto).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Obligatorio", explicacion: "Ninguna intervención debe quedar sin registro." },
      { titulo: "Preciso", explicacion: "La información debe ser exacta y verificable." },
      { titulo: "Útil", explicacion: "Debe servir de referencia para futuras intervenciones." },
      { titulo: "Seguro", explicacion: "No debe contener contraseñas ni datos sensibles sin cifrar." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Memoria institucional", explicacion: "El conocimiento no se va si un técnico renuncia." },
        { titulo: "Mejora continua", explicacion: "Permite identificar patrones de fallas recurrentes." },
        { titulo: "Protección", explicacion: "Respalda al técnico ante reclamos infundados." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Documentar bien toma minutos adicionales por ticket." },
        { titulo: "Disciplina", explicacion: "Requiere constancia; un registro a medias no sirve." }
      ]
    },
    cuadroComparativo: {
      titulo: "Registro de Ticket: Bueno vs. Malo",
      columnas: ["Campo", "Registro Deficiente", "Registro Profesional"],
      filas: [
        ["Asunto", "No imprime", "Error de impresión en HP LaserJet de Contabilidad"],
        ["Descripción", "No sirve", "Al enviar a imprimir, aparece el error 'Atasco en bandeja 2'. Se verificó que no hay papel atascado físicamente."],
        ["Acción", "Lo arreglé", "Se reinició el servicio Spooler y se actualizó el driver. Se pidió al usuario validar."]
      ]
    },
    videos: [
      { titulo: "Cómo redactar un ticket de soporte profesional", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v2_1", duracion: "12:30" },
      { titulo: "Ciclo de vida de un incidente en ITIL", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v2_2", duracion: "14:45" },
      { titulo: "Mejores prácticas en sistemas de tickets (GLPI, Jira)", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v2_3", duracion: "16:20" },
      { titulo: "La importancia de la trazabilidad en el soporte TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v2_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-004-3ro-t1-3", modulo: "esp-004", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Metodologías de Diagnóstico Técnico Avanzado",
    introduccion: "El troubleshooting no es adivinar; es una ciencia. Aplicar metodologías estructuradas como el modelo de CompTIA o el enfoque de 'Divide y Vencerás' permite al técnico llegar a la causa raíz del problema de forma lógica, rápida y sin causar daños colaterales.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 80% de las reincidencias de fallos ocurren porque el técnico trató el síntoma (ej. 'reiniciar el equipo') y no la causa raíz (ej. 'el disco duro tiene sectores defectuosos'). Una buena metodología previene esto." },
    paraQueSirve: "• Aplicar el modelo de 6 pasos de CompTIA para troubleshooting\n• Utilizar la técnica de aislamiento de variables\n• Diferenciar entre causa raíz y síntoma\n• Documentar el proceso de diagnóstico para futuras referencias",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 El Modelo de 6 Pasos de CompTIA", contenido: "<p>El estándar de la industria para resolver problemas técnicos:</p><ol style='padding-left:1.5rem;'><li><strong>Identificar el problema:</strong> Hacer preguntas, identificar cambios recientes, hacer copias de seguridad.</li><li><strong>Establecer una teoría de causa probable:</strong> Cuestionar lo obvio, considerar múltiples enfoques.</li><li><strong>Probar la teoría:</strong> Determinar la causa. Si se confirma, pasar al paso 4. Si no, volver al paso 2.</li><li><strong>Establecer un plan de acción y resolver:</strong> Implementar la solución. Si se requiere, escalar a un nivel superior.</li><li><strong>Verificar la funcionalidad completa:</strong> Probar que el sistema funciona y tomar medidas preventivas.</li><li><strong>Documentar hallazgos, acciones y resultados:</strong> Crear un registro para el futuro.</li></ol>" },
        { titulo: "3.2 Enfoque 'Divide y Vencerás'", contenido: "<p>Cuando el problema es complejo, se divide el sistema en subsistemas:</p><ul style='padding-left:1.5rem;'><li><strong>Ejemplo de falla de red:</strong> ¿Es un problema del equipo del usuario? (Prueba con otro equipo). ¿Es un problema del switch? (Prueba otro puerto). ¿Es un problema del servidor? (Ping al servidor).</li><li><strong>Ventaja:</strong> Reduce drásticamente el número de variables a probar.</li></ul>" },
        { titulo: "3.3 Aislamiento de Variables", contenido: "<p>Cuando hay múltiples factores, hay que probar uno a la vez:</p><ul style='padding-left:1.5rem;'><li><strong>Prueba A/B:</strong> Sustituir un componente sospechoso por uno conocido como funcional (ej. probar con otra fuente de poder o otro módulo de RAM).</li><li><strong>Configuración mínima:</strong> Arrancar la PC solo con CPU, un módulo de RAM y fuente de poder para descartar otros periféricos.</li></ul>" },
        { titulo: "3.4 Cuándo Escalar un Problema", contenido: "<p>Un buen técnico sabe sus límites:</p><ul style='padding-left:1.5rem;'><li><strong>Falta de conocimiento o herramientas:</strong> El problema requiere conocimientos de Capa 3 (red) o L3 (ingeniería).</li><li><strong>Falta de permisos:</strong> Se requiere acceso de administrador de dominio que el L1 no tiene.</li><li><strong>Impacto crítico:</strong> El problema afecta a toda la empresa y requiere una respuesta coordinada.</li><li><strong>Regla de oro:</strong> Escalar con toda la documentación, los pasos ya intentados y los resultados de las pruebas.</li></ul>" }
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
      { titulo: "El modelo de 6 pasos de CompTIA para troubleshooting", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v3_1", duracion: "16:30" },
      { titulo: "Técnica de aislamiento de variables en diagnóstico", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v3_2", duracion: "14:45" },
      { titulo: "Divide y vencerás en soporte técnico", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v3_3", duracion: "12:20" },
      { titulo: "Cuándo y cómo escalar un ticket de soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v3_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-004-3ro-t1-4", modulo: "esp-004", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Soporte Técnico Remoto: Herramientas y Protocolos de Seguridad",
    introduccion: "El soporte remoto es la columna vertebral de la eficiencia moderna. Permite resolver hasta el 80% de las incidencias de software sin desplazarse físicamente. Sin embargo, acceder a los equipos de los usuarios requiere protocolos de seguridad y ética estrictos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Durante la pandemia, el volumen de soporte remoto creció un 400%. Las organizaciones que ya tenían herramientas y políticas de acceso remoto implementadas pudieron mantener la operatividad sin interrupciones." },
    paraQueSirve: "• Utilizar herramientas de acceso remoto (TeamViewer, AnyDesk, RDP, SSH)\n• Establecer protocolos de seguridad y consentimiento para sesiones remotas\n• Gestionar la privacidad del usuario durante la sesión\n• Resolver incidencias de software y configuración de forma eficiente",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Herramientas de Soporte Remoto", contenido: "<p>Existen diversas soluciones según el entorno:</p><ul style='padding-left:1.5rem;'><li><strong>TeamViewer / AnyDesk:</strong> Ideales para soporte puntual a usuarios externos o en teletrabajo. Fáciles de usar, no requieren configuración de red compleja.</li><li><strong>Escritorio Remoto de Windows (RDP):</strong> Solución nativa, ideal para entornos corporativos dentro de la misma red o a través de VPN. Requiere Windows Pro/Enterprise.</li><li><strong>SSH (Secure Shell):</strong> El estándar para la administración remota de servidores Linux y dispositivos de red. Cifrado de extremo a extremo.</li><li><strong>Plataformas RMM:</strong> Como NinjaOne o Datto, permiten monitorear y gestionar cientos de equipos de forma proactiva.</li></ul>" },
        { titulo: "4.2 Protocolos de Seguridad en Sesiones Remotas", contenido: "<p>Acceder al equipo de otro es un privilegio que requiere responsabilidad:</p><ul style='padding-left:1.5rem;'><li><strong>Consentimiento explícito:</strong> Siempre pedir permiso al usuario antes de tomar el control. Nunca conectarse a escondidas.</li><li><strong>Autenticación Multifactor (MFA):</strong> Obligatoria para herramientas expuestas a Internet, evitando accesos no autorizados.</li><li><strong>Registro de sesiones:</strong> Las sesiones deben quedar grabadas o registradas en logs para auditoría.</li><li><strong>Cierre seguro:</strong> Al terminar, confirmar que el usuario retoma el control y cerrar la aplicación por completo.</li></ul>" },
        { titulo: "4.3 Gestión de la Privacidad del Usuario", contenido: "<p>El técnico debe respetar el espacio digital del usuario:</p><ul style='padding-left:1.5rem;'><li><strong>Minimizar la intrusión:</strong> Navegar solo por las carpetas o configuraciones relevantes para el problema.</li><li><strong>Ocultar escritorio (opcional):</strong> Algunas herramientas permiten poner la pantalla del usuario en negro mientras el técnico trabaja, para proteger información sensible visible en pantalla.</li><li><strong>Comunicación:</strong> Explicar qué se va a hacer antes de hacerlo ('Voy a abrir el Administrador de Tareas para revisar el uso de CPU').</li></ul>" },
        { titulo: "4.4 Limitaciones del Soporte Remoto", contenido: "<p>No todo se puede resolver a distancia:</p><ul style='padding-left:1.5rem;'><li><strong>Fallos de hardware físico:</strong> Un disco duro dañado, una fuente de poder quemada o un cable de red roto requieren presencia física.</li><li><strong>Problemas de conectividad total:</strong> Si el equipo no tiene Internet o no enciende, el soporte remoto es imposible.</li><li><strong>Problemas de percepción:</strong> A veces, ver físicamente cómo el usuario interactúa con el equipo revela el problema (ej. un cable mal conectado).</li></ul>" }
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
      { titulo: "Uso seguro de TeamViewer y AnyDesk", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v4_1", duracion: "16:30" },
      { titulo: "Configuración y seguridad de Escritorio Remoto (RDP)", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v4_2", duracion: "14:45" },
      { titulo: "Introducción a SSH para soporte técnico", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v4_3", duracion: "18:20" },
      { titulo: "Ética y privacidad en el soporte remoto", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v4_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-004-3ro-t1-5", modulo: "esp-004", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Soporte Técnico Presencial: Protocolos y Buenas Prácticas",
    introduccion: "Cuando el soporte remoto no es suficiente, el técnico debe desplazarse al puesto de trabajo del usuario. El soporte presencial requiere no solo habilidades técnicas, sino también protocolos de comportamiento, uso de EPP y respeto por el espacio de trabajo del usuario.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 60% de las quejas sobre el soporte técnico no se deben a la falta de resolución del problema, sino a la mala actitud, impuntualidad o falta de limpieza del técnico durante la visita presencial." },
    paraQueSirve: "• Aplicar protocolos de comportamiento y presentación personal en visitas técnicas\n• Utilizar Equipos de Protección Personal (EPP) adecuados\n• Respetar el espacio de trabajo y la privacidad del usuario\n• Garantizar la seguridad física del equipo durante la intervención",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Preparación para la Visita Técnica", contenido: "<p>Antes de salir del área de soporte:</p><ul style='padding-left:1.5rem;'><li><strong>Revisar el ticket:</strong> Entender el problema, la ubicación y el usuario.</li><li><strong>Preparar herramientas:</strong> Destornilladores, multímetro, USB booteable, cables de repuesto, pasta térmica.</li><li><strong>Comunicación:</strong> Notificar al usuario la hora estimada de llegada.</li><li><strong>Presentación personal:</strong> Uniforme o vestimenta profesional, identificación visible.</li></ul>" },
        { titulo: "5.2 Protocolos en el Puesto de Trabajo del Usuario", contenido: "<p>Reglas de oro al llegar al escritorio:</p><ul style='padding-left:1.5rem;'><li><strong>Saludo y presentación:</strong> Identificarse y explicar brevemente el motivo de la visita.</li><li><strong>Solicitar permiso:</strong> '¿Puedo revisar el equipo ahora?' o '¿Necesita guardar algo antes de que reinicie?'.</li><li><strong>No curiosear:</strong> Mirar solo la pantalla o los componentes relevantes para la falla. No leer correos ni documentos personales.</li><li><strong>Limpieza:</strong> Si se abre el equipo, limpiar el área de trabajo y dejarla mejor de lo que se encontró.</li></ul>" },
        { titulo: "5.3 Uso de Equipos de Protección Personal (EPP)", contenido: "<p>Seguridad para el técnico y el equipo:</p><ul style='padding-left:1.5rem;'><li><strong>Pulsera antiestática:</strong> Obligatoria al manipular componentes internos (RAM, discos, placa madre).</li><li><strong>Guantes:</strong> Opcionales, pero útiles al manejar fuentes de poder o componentes con bordes afilados.</li><li><strong>Mascarilla:</strong> Recomendada al limpiar polvo acumulado en ventiladores o fuentes de poder.</li><li><strong>Calzado de seguridad:</strong> En centros de datos o salas de servidores con pisos elevados.</li></ul>" },
        { titulo: "5.4 Seguridad Física del Equipo", contenido: "<p>Proteger el activo durante la intervención:</p><ul style='padding-left:1.5rem;'><li><strong>Desconexión segura:</strong> Apagar el equipo y desconectar el cable de poder antes de abrir el chasis.</li><li><strong>Descarga de energía residual:</strong> Presionar el botón de encendido por 10 segundos con el equipo desconectado.</li><li><strong>Organización de tornillos:</strong> Usar una bandeja magnética para no perder tornillos de diferentes tamaños.</li><li><strong>Etiquetado:</strong> Si se desconectan múltiples cables, etiquetarlos para facilitar el reensamblaje.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Profesional", explicacion: "Refleja la imagen de la organización de TI." },
      { titulo: "Respetuoso", explicacion: "Valora la privacidad y el espacio del usuario." },
      { titulo: "Seguro", explicacion: "Aplica normas de EPP y manipulación segura." },
      { titulo: "Metódico", explicacion: "Sigue un protocolo de principio a fin." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Diagnóstico preciso", explicacion: "Permite ver y tocar el problema directamente." },
        { titulo: "Confianza", explicacion: "El contacto humano genera mayor satisfacción que el remoto." },
        { titulo: "Resolución completa", explicacion: "Se pueden abordar problemas físicos imposibles de resolver a distancia." }
      ],
      desventajas: [
        { titulo: "Tiempo de traslado", explicacion: "Reduce la cantidad de tickets que un técnico puede atender por día." },
        { titulo: "Riesgo físico", explicacion: "Manipulación de componentes eléctricos y herramientas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Soporte Remoto vs. Presencial",
      columnas: ["Aspecto", "Soporte Remoto", "Soporte Presencial"],
      filas: [
        ["Tiempo de respuesta", "Inmediato (minutos)", "Demorado (horas, por traslado)"],
        ["Tipo de fallas", "Software, configuración, conectividad lógica", "Hardware, cableado físico, fallas eléctricas"],
        ["Costo operativo", "Bajo", "Alto (traslado, tiempo)"],
        ["Interacción con el usuario", "Limitada a la pantalla", "Completa y directa"]
      ]
    },
    videos: [
      { titulo: "Protocolos de atención presencial en soporte TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v5_1", duracion: "14:30" },
      { titulo: "Uso correcto de EPP en mantenimiento de computadoras", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v5_2", duracion: "12:45" },
      { titulo: "Buenas prácticas de seguridad física en el puesto de trabajo", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v5_3", duracion: "16:20" },
      { titulo: "Comunicación efectiva con el usuario durante una visita técnica", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v5_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-004-3ro-t1-6", modulo: "esp-004", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Resolución de Incidencias de Conectividad y Red",
    introduccion: "La conectividad es el oxígeno de la oficina moderna. El técnico de soporte debe ser capaz de diagnosticar y resolver problemas de red a nivel de usuario final, desde un cable de red suelto hasta problemas de configuración de DNS o VPN.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El comando 'ping' sigue siendo la herramienta más utilizada por los técnicos de soporte en todo el mundo para diagnosticar problemas de conectividad, a pesar de tener más de 40 años de antigüedad." },
    paraQueSirve: "• Diagnosticar fallos de conectividad cableada e inalámbrica en el puesto de trabajo\n• Configurar y solucionar problemas de VPN y acceso remoto\n• Resolver problemas de resolución de nombres (DNS) en el equipo del usuario\n• Utilizar herramientas de diagnóstico de red de forma efectiva",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Diagnóstico de Conectividad Cableada", contenido: "<p>Pasos lógicos para resolver 'No tengo internet':</p><ol style='padding-left:1.5rem;'><li><strong>Capa Física:</strong> Verificar que el cable de red esté conectado y que las luces del puerto (link/act) estén encendidas.</li><li><strong>Configuración IP:</strong> Ejecutar <code>ipconfig</code>. Si la IP es 169.254.x.x, el equipo no está recibiendo DHCP.</li><li><strong>Pruebas de conectividad:</strong> <code>ping</code> a la puerta de enlace (gateway), luego <code>ping</code> a 8.8.8.8 (Internet), luego <code>ping</code> a google.com (DNS).</li><li><strong>Acción correctiva:</strong> <code>ipconfig /release</code> y <code>ipconfig /renew</code>, o reponer el cable/patch cord.</li></ol>" },
        { titulo: "6.2 Soporte a Redes Inalámbricas (WiFi)", contenido: "<p>Problemas comunes y soluciones:</p><ul style='padding-left:1.5rem;'><li><strong>'No se puede conectar a esta red':</strong> 'Olvidar' la red, reiniciar el adaptador WiFi, verificar si la contraseña es correcta.</li><li><strong>Señal débil:</strong> Acercar el equipo al punto de acceso, verificar si hay interferencias físicas (paredes gruesas) o electromagnéticas.</li><li><strong>Problemas de certificado:</strong> En redes empresariales (WPA2-Enterprise), a veces es necesario eliminar el certificado antiguo y volver a autenticar con las credenciales de dominio.</li></ul>" },
        { titulo: "6.3 Resolución de Problemas de DNS", contenido: "<p>Cuando hay internet (ping a 8.8.8.8 funciona) pero no cargan las webs:</p><ul style='padding-left:1.5rem;'><li><strong>Limpieza de caché:</strong> <code>ipconfig /flushdns</code>.</li><li><strong>Verificación de servidores DNS:</strong> Asegurar que el equipo esté usando los servidores DNS corporativos o públicos correctos.</li><li><strong>Prueba con nslookup:</strong> Ejecutar <code>nslookup google.com</code> para ver si el servidor DNS responde correctamente.</li></ul>" },
        { titulo: "6.4 Soporte a VPN (Red Privada Virtual)", contenido: "<p>Asistencia a usuarios en teletrabajo:</p><ul style='padding-left:1.5rem;'><li><strong>'No conecta':</strong> Verificar que el usuario tenga internet local, que las credenciales de VPN sean correctas y que no haya otro firewall o antivirus bloqueando el túnel.</li><li><strong>'Conecta pero no hay acceso a recursos':</strong> Problema de enrutamiento o split tunneling. Verificar que el equipo esté recibiendo la IP correcta del pool de la VPN.</li><li><strong>Reinicio del adaptador TAP/VPN:</strong> A veces, desactivar y reactivar el adaptador de red virtual soluciona el bloqueo.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Lógico", explicacion: "Requiere seguir un orden de capas (de física a aplicación) para ser efectivo." },
      { titulo: "Herramientas", explicacion: "Se basa en comandos y utilidades de diagnóstico." },
      { titulo: "Crítico", explicacion: "Sin red, la mayoría de las herramientas de trabajo modernas son inútiles." },
      { titulo: "Metódico", explicacion: "El aislamiento de variables es clave para encontrar la causa." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Resolución remota", explicacion: "La mayoría de estos problemas se pueden guiar por teléfono o escritorio remoto." },
        { titulo: "Estandarizado", explicacion: "Los pasos de diagnóstico son universales y predecibles." },
        { titulo: "Alto impacto", explicacion: "Restaurar la red restaura la productividad de inmediato." }
      ],
      desventajas: [
        { titulo: "Dependencia externa", explicacion: "A veces el problema es del proveedor de Internet (ISP) y el técnico solo puede esperar." },
        { titulo: "Complejidad", explicacion: "Los problemas de enrutamiento o DNS pueden ser difíciles de explicar al usuario." }
      ]
    },
    cuadroComparativo: {
      titulo: "Comandos de Diagnóstico de Red",
      columnas: ["Comando", "Función Principal", "Ejemplo de Uso"],
      filas: [
        ["ping", "Verificar conectividad básica", "ping 8.8.8.8"],
        ["tracert", "Identificar dónde se rompe la ruta", "tracert google.com"],
        ["ipconfig /flushdns", "Limpiar caché de resolución de nombres", "ipconfig /flushdns"],
        ["nslookup", "Probar un servidor DNS específico", "nslookup google.com 8.8.8.8"]
      ]
    },
    videos: [
      { titulo: "Metodología de diagnóstico de red paso a paso", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v6_1", duracion: "16:30" },
      { titulo: "Solución de problemas de WiFi en Windows 10/11", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v6_2", duracion: "12:45" },
      { titulo: "Cómo diagnosticar y resolver fallos de VPN", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v6_3", duracion: "14:20" },
      { titulo: "Uso de comandos de red para soporte técnico", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v6_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-004-3ro-t1-7", modulo: "esp-004", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Verificación y Validación de Soluciones Aplicadas",
    introduccion: "El trabajo del técnico no termina cuando 'aplica una solución'. Debe verificar que el sistema funcione correctamente, que no se hayan generado nuevos problemas y que el usuario confirme que su requerimiento fue satisfecho.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Hasta el 25% de los tickets se reabren porque el técnico no validó la solución con el usuario o no verificó que la corrección no afectara otras funcionalidades del sistema." },
    paraQueSirve: "• Ejecutar pruebas funcionales post-intervención\n• Verificar que la solución no haya generado efectos secundarios\n• Obtener la confirmación formal del usuario\n• Documentar los resultados de la validación en el ticket",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Pruebas Funcionales Básicas", contenido: "<p>Verificar que lo que se arregló, funciona:</p><ul style='padding-left:1.5rem;'><li><strong>Si era una impresora:</strong> Enviar una página de prueba y una impresión desde la aplicación que usaba el usuario.</li><li><strong>Si era un problema de red:</strong> Navegar a las páginas web críticas para el usuario y verificar la velocidad.</li><li><strong>Si era un software:</strong> Abrir la aplicación, realizar la acción que fallaba y cerrar el programa correctamente.</li></ul>" },
        { titulo: "7.2 Verificación de Efectos Secundarios", contenido: "<p>Asegurar que la solución no rompió otra cosa:</p><ul style='padding-left:1.5rem;'><li><strong>Ejemplo 1:</strong> Se cambió la configuración de red para arreglar el internet, pero ahora no se puede acceder a la carpeta compartida.</li><li><strong>Ejemplo 2:</strong> Se actualizó un driver de video para arreglar la resolución, pero ahora el segundo monitor no es detectado.</li><li><strong>Acción:</strong> Realizar una revisión rápida de las funciones adyacentes al componente intervenido.</li></ul>" },
        { titulo: "7.3 Validación con el Usuario", contenido: "<p>El usuario es el juez final de la solución:</p><ul style='padding-left:1.5rem;'><li><strong>Demostración:</strong> 'Por favor, intente realizar la misma acción que le estaba fallando'.</li><li><strong>Pregunta de cierre:</strong> '¿Hay algo más en lo que pueda ayudarle relacionado con este tema?'.</li><li><strong>Confirmación:</strong> Si el usuario confirma que todo está bien, se procede al cierre del ticket.</li></ul>" },
        { titulo: "7.4 Documentación de la Validación", contenido: "<p>El cierre del ciclo en el sistema de tickets:</p><ul style='padding-left:1.5rem;'><li><strong>Nota de resolución:</strong> 'Se reemplazó el cable de red defectuoso. Se verificó conectividad a internet y a la carpeta compartida. El usuario confirma que el problema está resuelto'.</li><li><strong>Clasificación final:</strong> Asegurar que la categoría y subcategoría del ticket sean correctas para las métricas.</li><li><strong>Recomendaciones:</strong> Si aplica, agregar una nota preventiva (ej. Se recomendó al usuario no forzar la desconexión del cable).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Obligatoria", explicacion: "Ningún ticket debe cerrarse sin este paso." },
      { titulo: "Objetiva", explicacion: "Se basa en pruebas reales, no en suposiciones." },
      { titulo: "Colaborativa", explicacion: "Requiere la participación activa del usuario." },
      { titulo: "Documentada", explicacion: "Queda registro de la validación en el sistema." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Satisfacción", explicacion: "El usuario se siente escuchado y atendido hasta el final." },
        { titulo: "Calidad", explicacion: "Reduce drásticamente la tasa de reapertura de tickets." },
        { titulo: "Trazabilidad", explicacion: "Queda evidencia de que el trabajo se completó con éxito." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Agrega unos minutos adicionales al tiempo total de atención." },
        { titulo: "Dependencia del usuario", explicacion: "Si el usuario no está disponible para validar, el ticket queda en espera." }
      ]
    },
    cuadroComparativo: {
      titulo: "Cierre de Ticket: Correcto vs. Incorrecto",
      columnas: ["Aspecto", "Cierre Incorrecto", "Cierre Correcto"],
      filas: [
        ["Validación", "El técnico asume que funciona y cierra", "El técnico pide al usuario que pruebe y confirme"],
        ["Documentación", "Nota: 'Listo' o 'Arreglado'", "Nota detallada con acciones y confirmación del usuario"],
        ["Efectos secundarios", "No se verifican", "Se verifica que no se rompieron otras funcionalidades"],
        ["Reapertura", "Alta probabilidad", "Mínima probabilidad"]
      ]
    },
    videos: [
      { titulo: "Cómo validar una solución técnica con el usuario", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v7_1", duracion: "12:30" },
      { titulo: "Pruebas funcionales post-mantenimiento", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v7_2", duracion: "14:45" },
      { titulo: "Cómo documentar el cierre de un ticket de soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v7_3", duracion: "10:20" },
      { titulo: "Evitando la reapertura de tickets por mala validación", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v7_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-004-3ro-t1-8", modulo: "esp-004", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Comunicación Efectiva y Manejo de Usuarios en Situaciones Críticas",
    introduccion: "La tecnología es solo la mitad de la ecuación en el soporte técnico; la otra mitad es la comunicación. Un técnico brillante que no sabe comunicarse generará frustración. La empatía, la escucha activa y el manejo de la frustración son herramientas tan importantes como un destornillador.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Estudios de satisfacción en TI revelan que los usuarios perdonan más fácilmente un tiempo de resolución largo si el técnico se comunicó con empatía, mantuvo al usuario informado y mostró profesionalismo, que un arreglo rápido pero con un trato grosero o indiferente." },
    paraQueSirve: "• Desarrollar habilidades de escucha activa y empatía con el usuario\n• Manejar situaciones de estrés o usuarios frustrados\n• Establecer expectativas claras sobre tiempos y soluciones\n• Traducir lenguaje técnico a un lenguaje que el usuario final pueda entender",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 La Escucha Activa en el Soporte", contenido: "<p>No es solo 'oír', es comprender:</p><ul style='padding-left:1.5rem;'><li><strong>Prestar atención total:</strong> Evitar interrupciones mientras el usuario describe el problema.</li><li><strong>Parafrasear:</strong> Repetir con tus propias palabras lo que entendiste ('Entonces, ¿me dice que el error aparece solo al abrir Excel?').</li><li><strong>Hacer preguntas abiertas:</strong> '¿Qué estaba haciendo justo antes de que fallara?' en lugar de '¿Presionó algo?'.</li></ul>" },
        { titulo: "8.2 Empatía y Manejo de la Frustración", contenido: "<p>Cuando un usuario llama, a menudo ya está frustrado. La empatía es clave:</p><ul style='padding-left:1.5rem;'><li><strong>Validar el sentimiento:</strong> 'Entiendo que esto es frustrante, especialmente con la fecha límite que tiene'.</li><li><strong>No tomarlo personal:</strong> La frustración es con la situación o la tecnología, no contigo.</li><li><strong>Mantener la calma:</strong> Un tono de voz bajo, pausado y seguro ayuda a desescalar la tensión.</li></ul>" },
        { titulo: "8.3 Evitar la Jerga Técnica (Tecnicismos)", contenido: "<p>El usuario no necesita saber cómo funciona el motor, solo que el coche arranque:</p><ul style='padding-left:1.5rem;'><li><strong>En lugar de:</strong> 'El servidor DHCP no está asignando una dirección IPv4 y su interfaz tiene una APIPA'.</li><li><strong>Di:</strong> 'El sistema no está pudiendo conectar su equipo a la red automáticamente. Voy a revisar la configuración para solucionarlo'.</li></ul>" },
        { titulo: "8.4 Gestión de Expectativas", contenido: "<p>Ser honesto sobre lo que se puede hacer y cuánto tiempo tomará:</p><ul style='padding-left:1.5rem;'><li><strong>Si no sabes la solución:</strong> 'No tengo la respuesta en este momento, pero voy a investigarlo y le devuelvo la llamada en 30 minutos'.</li><li><strong>Si va a tomar tiempo:</strong> 'Este proceso de respaldo puede tomar hasta 2 horas. Le avisaré en cuanto termine'.</li></ul>" },
        { titulo: "8.5 Cierre de la Interacción", contenido: "<p>El final de la llamada o interacción es tan importante como el inicio:</p><ul style='padding-left:1.5rem;'><li><strong>Verificar:</strong> '¿Hay algo más en lo que pueda ayudarle hoy?'.</li><li><strong>Resumir:</strong> 'Como acordamos, el problema era X y se solucionó con Y'.</li><li><strong>Despedida profesional:</strong> 'Gracias por su paciencia. Que tenga un excelente día'.</li></ul>" }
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
      { titulo: "Habilidades blandas para técnicos de TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v8_1", duracion: "16:30" },
      { titulo: "Cómo manejar usuarios enojados o frustrados", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v8_2", duracion: "14:45" },
      { titulo: "Cómo explicar tecnología a no técnicos (sin jerga)", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v8_3", duracion: "12:20" },
      { titulo: "La importancia de la escucha activa en soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v8_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-004-3ro-t1-9", modulo: "esp-004", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Ética Profesional, Confidencialidad y Protección de Datos en el Soporte",
    introduccion: "El acceso a los equipos de los usuarios implica un nivel de confianza enorme. El técnico de soporte maneja información sensible, contraseñas y datos personales. La ética profesional y el cumplimiento de normativas como la Ley de Protección de Datos Personales no son opcionales, son la base de la profesión.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una de las causas más comunes de brechas de datos en las empresas no es un hackeo externo, sino la negligencia interna: técnicos que dejan contraseñas en post-its, no bloquean su pantalla o acceden a archivos de usuarios sin autorización." },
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
      { titulo: "Ética profesional en el soporte técnico", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v9_1", duracion: "14:30" },
      { titulo: "Ley de Protección de Datos Personales: Lo que todo técnico debe saber", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v9_2", duracion: "16:45" },
      { titulo: "Buenas prácticas de confidencialidad en TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v9_3", duracion: "12:20" },
      { titulo: "Consecuencias legales de la violación de datos", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v9_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-004-3ro-t1-10", modulo: "esp-004", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Escalamiento de Incidencias y Documentación Final del Soporte",
    introduccion: "No todos los problemas pueden ser resueltos en el Nivel 1. El escalamiento es una habilidad crítica que implica transferir la incidencia al Nivel 2, Nivel 3 o a un proveedor externo de manera ordenada, con toda la información necesaria para agilizar la resolución.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un ticket mal escalado, sin la información adecuada, puede rebotar entre niveles varias veces, multiplicando el tiempo de resolución y frustrando tanto al usuario como a los técnicos de niveles superiores." },
    paraQueSirve: "• Identificar cuándo un incidente supera las capacidades del Nivel 1\n• Documentar y preparar el ticket para un escalamiento efectivo\n• Gestionar y dar seguimiento a casos abiertos con proveedores externos\n• Comunicar el estado del escalamiento al usuario final de forma profesional",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Criterios de Escalamiento", contenido: "<p>¿Cuándo escalar un ticket?</p><ul style='padding-left:1.5rem;'><li><strong>Falta de conocimientos/herramientas:</strong> El problema requiere acceso a servidores, configuración de red avanzada o diagnóstico de hardware complejo.</li><li><strong>Incidente masivo:</strong> Múltiples usuarios reportan el mismo problema (posible fallo de servidor o red).</li><li><strong>SLA en riesgo:</strong> El tiempo de resolución está por vencer y se necesita ayuda urgente.</li><li><strong>Solicitud del usuario:</strong> El usuario solicita hablar con un supervisor o especialista (debe manejarse con tacto).</li></ul>" },
        { titulo: "10.2 Preparación del Ticket para Escalamiento", contenido: "<p>Un buen escalamiento incluye:</p><ul style='padding-left:1.5rem;'><li><strong>Resumen claro:</strong> Descripción concisa del problema.</li><li><strong>Pasos ya realizados:</strong> 'Ya reinicié el equipo, verifiqué el cable de red y renové la IP. El problema persiste'.</li><li><strong>Evidencia:</strong> Capturas de pantalla de mensajes de error, resultados de comandos (ping, tracert) o fotos del hardware.</li><li><strong>Datos del usuario:</strong> Nombre, extensión, ubicación y horario de disponibilidad para contacto.</li></ul>" },
        { titulo: "10.3 Tipos de Escalamiento", contenido: "<p>Dos direcciones principales:</p><ul style='padding-left:1.5rem;'><li><strong>Escalamiento Jerárquico (Funcional):</strong> Transferir a un técnico con más conocimientos técnicos (Nivel 2 o 3) o a un supervisor.</li><li><strong>Escalamiento a Proveedor Externo:</strong> Abrir un caso con el fabricante del hardware (ej. Dell, HP) o proveedor de software (ej. Microsoft, proveedor de Internet) cuando el problema es un defecto de fábrica o un fallo del servicio.</li></ul>" },
        { titulo: "10.4 Gestión de Casos con Proveedores", contenido: "<p>Cómo interactuar eficazmente con soporte externo:</p><ul style='padding-left:1.5rem;'><li><strong>Tener a mano:</strong> Número de serie del equipo, versión del firmware/Software, y descripción detallada del fallo.</li><li><strong>Seguimiento:</strong> Anotar el número de caso (Case ID), el nombre del agente y la fecha del próximo contacto.</li><li><strong>Escalamiento dentro del proveedor:</strong> Si el primer nivel de soporte externo no resuelve, solicitar educadamente que el caso sea escalado a un ingeniero de nivel 2 o 3 del proveedor.</li></ul>" },
        { titulo: "10.5 Comunicación con el Usuario Durante el Escalamiento", contenido: "<p>Mantener al usuario informado es clave para la satisfacción:</p><ul style='padding-left:1.5rem;'><li><strong>Transparencia:</strong> 'Su caso requiere atención especializada. Lo he escalado al equipo de redes y le actualizaré en un máximo de 4 horas'.</li><li><strong>No abandonar:</strong> El técnico de Nivel 1 sigue siendo el 'dueño' del ticket ante el usuario, aunque otro lo esté resolviendo técnicamente.</li><li><strong>Cierre:</strong> Confirmar con el usuario que la solución aplicada por el Nivel 2 fue efectiva antes de cerrar el ticket.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estructurado", explicacion: "Sigue un flujo definido para no perder información." },
      { titulo: "Colaborativo", explicacion: "Requiere trabajo en equipo entre diferentes niveles de soporte." },
      { titulo: "Transparente", explicacion: "Mantiene al usuario informado sobre el progreso de su incidencia." },
      { titulo: "Eficiente", explicacion: "Evita la duplicación de esfuerzos y diagnósticos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Resolución experta", explicacion: "El problema llega a quien tiene las herramientas para solucionarlo." },
        { titulo: "Aprendizaje", explicacion: "El Nivel 1 aprende observando cómo resuelven los niveles superiores." },
        { titulo: "Trazabilidad", explicacion: "Queda registro de todo el proceso de resolución." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "El escalamiento puede alargar el tiempo total de resolución." },
        { titulo: "Fricción", explicacion: "Si la documentación es mala, puede generar fricción entre niveles de soporte." }
      ]
    },
    cuadroComparativo: {
      titulo: "Escalamiento Interno vs. Externo",
      columnas: ["Aspecto", "Escalamiento Interno (Nivel 2/3)", "Escalamiento a Proveedor Externo"],
      filas: [
        ["Velocidad", "Generalmente más rápido (horas)", "Más lento (días, dependiendo del SLA del proveedor)"],
        ["Costo", "Costo interno de nómina", "Puede tener costo si no hay garantía o contrato de soporte"],
        ["Información requerida", "Contexto interno, acceso a la red", "Números de serie, logs específicos, versión de firmware"],
        ["Control", "Totalmente controlado por la empresa", "Dependiente de la respuesta del proveedor"]
      ]
    },
    videos: [
      { titulo: "Cuándo y cómo escalar un ticket de soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v10_1", duracion: "14:30" },
      { titulo: "Cómo documentar un escalamiento de manera efectiva", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v10_2", duracion: "12:45" },
      { titulo: "Cómo abrir y gestionar un caso con un proveedor de TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v10_3", duracion: "16:20" },
      { titulo: "Comunicación con el usuario durante un escalamiento", url: "https://www.youtube.com/watch?v=esp004_3ro_t1_v10_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];