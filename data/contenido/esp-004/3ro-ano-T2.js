/**
 * ESP-004: Soporte Técnico Informático
 * Nivel: 3ro BTI | Trimestre 2
 * 10 temas de Gestión Avanzada de Servicios, Nube, Automatización y Respuesta a Incidentes
 */

export const temasEsp004_3ro_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-004-3ro-t2-1", modulo: "esp-004", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Gestión Avanzada de Servicios TI (ITIL v4)",
    introduccion: "ITIL v4 representa la evolución de las mejores prácticas para la gestión de servicios de TI, enfocándose en la co-creación de valor, la agilidad y la integración con metodologías como DevOps. El técnico de soporte debe comprender cómo su trabajo diario contribuye a la cadena de valor del servicio.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "ITIL v4 introduce el concepto de 'Sistema de Valor del Servicio' (SVS), donde el soporte técnico no es solo un centro de costos, sino un habilitador clave que garantiza la experiencia del usuario y la continuidad del negocio." },
    paraQueSirve: "• Comprender las 4 dimensiones del modelo ITIL v4\n• Aplicar las prácticas clave de gestión de incidentes, problemas y cambios\n• Alinear las actividades de soporte con los objetivos del negocio\n• Fomentar una cultura de mejora continua (CSI)",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 El Sistema de Valor del Servicio (SVS)", contenido: "<p>ITIL v4 se centra en cómo todos los componentes de la organización trabajan juntos para facilitar la creación de valor:</p><ul style='padding-left:1.5rem;'><li><strong>Principios rectores:</strong> Enfocarse en el valor, empezar donde se está, progresar iterativamente, colaborar y promover la visibilidad, pensar y trabajar de forma holística, mantener la simplicidad y optimizar la automatización.</li><li><strong>Cadena de valor del servicio:</strong> Planificar, mejorar, involucrar, diseñar y transicionar, obtener/construir, y entregar y soportar.</li></ul>" },
        { titulo: "1.2 Las 4 Dimensiones de la Gestión de Servicios", contenido: "<p>Para evitar enfoques aislados, ITIL v4 considera cuatro perspectivas:</p><ul style='padding-left:1.5rem;'><li><strong>Organizaciones y personas:</strong> Cultura, roles y competencias del equipo de soporte.</li><li><strong>Información y tecnología:</strong> Las herramientas de ticketing, bases de conocimiento y automatización.</li><li><strong>Socios y proveedores:</strong> Relaciones con proveedores de hardware, software y servicios externos.</li><li><strong>Flujos de valor y procesos:</strong> Cómo se estructuran las actividades para convertir la demanda en valor (ej. el flujo de resolución de un incidente).</li></ul>" },
        { titulo: "1.3 Prácticas Clave para el Soporte Técnico", contenido: "<p>Prácticas que el técnico de soporte utiliza diariamente:</p><ul style='padding-left:1.5rem;'><li><strong>Service Desk:</strong> El punto de contacto único para capturar la demanda de incidentes y solicitudes de servicio.</li><li><strong>Gestión de Incidentes:</strong> Restaurar la operación normal del servicio lo más rápido posible.</li><li><strong>Gestión de Problemas:</strong> Reducir la probabilidad e impacto de incidentes identificando las causas raíz reales.</li><li><strong>Control de Cambios:</strong> Asegurar que las modificaciones se realicen con riesgos evaluados y aprobados.</li></ul>" },
        { titulo: "1.4 Mejora Continua del Servicio (CSI)", contenido: "<p>El modelo de mejora continua de ITIL:</p><ol style='padding-left:1.5rem;'><li>¿Cuál es la visión? (Objetivos del negocio).</li><li>¿Dónde estamos ahora? (Evaluación de la línea base actual).</li><li>¿A dónde queremos llegar? (Metas medibles).</li><li>¿Cómo llegamos allí? (Plan de acción).</li><li>¡Tomar acción! (Ejecución).</li><li>¿Llegamos? (Evaluación de métricas y KPIs).</li><li>¿Cómo mantenemos el impulso? (Mejora continua).</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Holístico", explicacion: "Considera personas, procesos, tecnología y socios." },
      { titulo: "Flexible", explicacion: "Se adapta a metodologías ágiles y DevOps." },
      { titulo: "Orientado al valor", explicacion: "Cada acción debe aportar valor al usuario o al negocio." },
      { titulo: "Evolutivo", explicacion: "Fomenta la mejora constante, no la conformidad." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Estandarización", explicacion: "Proporciona un lenguaje común en la industria TI." },
        { titulo: "Eficiencia", explicacion: "Optimiza procesos y reduce la duplicación de esfuerzos." },
        { titulo: "Alineación", explicacion: "Conecta el soporte técnico con los objetivos estratégicos." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Requiere capacitación y cambio cultural en la organización." },
        { titulo: "Riesgo de burocracia", explicacion: "Si se aplica de forma rígida, puede ralentizar la operación." }
      ]
    },
    cuadroComparativo: {
      titulo: "Incidente vs. Problema en ITIL",
      columnas: ["Aspecto", "Gestión de Incidentes", "Gestión de Problemas"],
      filas: [
        ["Objetivo", "Restaurar el servicio lo antes posible", "Encontrar y eliminar la causa raíz"],
        ["Enfoque", "Reactivo y rápido (ej. reiniciar el servidor)", "Proactivo y analítico (ej. ¿por qué se cuelga el servidor?)"],
        ["Tiempo", "Inmediato (horas/minutos)", "Mediano/Largo plazo (días/semanas)"],
        ["Resultado", "Solución temporal o definitiva rápida", "Conocimiento, parche o cambio estructural"]
      ]
    },
    videos: [
      { titulo: "Introducción a ITIL v4 y el Sistema de Valor del Servicio", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v1_1", duracion: "16:30" },
      { titulo: "Diferencia entre Incidente y Problema en la práctica", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v1_2", duracion: "14:45" },
      { titulo: "El modelo de Mejora Continua de ITIL paso a paso", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v1_3", duracion: "12:20" },
      { titulo: "Cómo aplicar los principios rectores de ITIL en el Service Desk", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v1_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-004-3ro-t2-2", modulo: "esp-004", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Soporte a Infraestructura en la Nube (Cloud Support)",
    introduccion: "Las organizaciones migran constantemente a la nube. El técnico de soporte moderno debe saber diagnosticar y resolver incidencias no solo en equipos locales, sino en servicios SaaS (como Microsoft 365), entornos IaaS y plataformas de colaboración en la nube.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Se estima que más del 80% de las incidencias de 'mi correo no funciona' en empresas modernas se resuelven en el panel de administración de Microsoft 365 o Google Workspace, no en la computadora del usuario." },
    paraQueSirve: "• Diferenciar los modelos de servicio en la nube (IaaS, PaaS, SaaS)\n• Diagnosticar problemas de sincronización, licencias y acceso en Microsoft 365 / Google Workspace\n• Gestionar incidencias de almacenamiento en la nube y copias de seguridad cloud\n• Aplicar buenas prácticas de soporte en entornos híbridos",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Modelos de Servicio en la Nube", contenido: "<p>El soporte varía según el modelo:</p><ul style='padding-left:1.5rem;'><li><strong>SaaS (Software as a Service):</strong> El proveedor gestiona todo (ej. Office 365, Gmail). El soporte se centra en configuración de usuario, permisos y acceso.</li><li><strong>PaaS (Platform as a Service):</strong> El proveedor gestiona el sistema operativo y el runtime. El soporte gestiona la aplicación y los datos.</li><li><strong>IaaS (Infrastructure as a Service):</strong> El proveedor gestiona el hardware y la virtualización. El soporte gestiona el SO, redes y aplicaciones (ej. máquinas virtuales en Azure/AWS).</li></ul>" },
        { titulo: "2.2 Soporte en Microsoft 365 / Google Workspace", contenido: "<p>Incidencias más comunes y su resolución:</p><ul style='padding-left:1.5rem;'><li><strong>Problemas de acceso:</strong> Verificar estado del servicio (Service Health Dashboard), restablecer contraseñas, revisar bloqueos por inicio de sesión riesgoso.</li><li><strong>Problemas de licencias:</strong> Asegurar que el usuario tenga asignada una licencia activa (ej. Business Standard, E3).</li><li><strong>Configuración de correo:</strong> Verificar registros MX, SPF, DKIM si hay problemas de entrega, o configurar Outlook/Thunderbird correctamente.</li></ul>" },
        { titulo: "2.3 Sincronización y Almacenamiento Cloud", contenido: "<p>Resolución de problemas con OneDrive, Google Drive o Dropbox:</p><ul style='padding-left:1.5rem;'><li><strong>'Siempre en espera' o icono rojo:</strong> Verificar espacio de almacenamiento, nombres de archivo con caracteres prohibidos, o conflictos de sincronización.</li><li><strong>Archivos bajo demanda:</strong> Enseñar al usuario a liberar espacio local haciendo clic derecho y seleccionando 'Liberar espacio'.</li><li><strong>Restauración de archivos:</strong> Usar la papelera de reciclaje de la nube o el historial de versiones para recuperar datos eliminados o sobrescritos.</li></ul>" },
        { titulo: "2.4 Soporte en Entornos Híbridos", contenido: "<p>Cuando la empresa usa tanto recursos locales como en la nube:</p><ul style='padding-left:1.5rem;'><li><strong>Autenticación:</strong> Diferenciar si el usuario se autentica contra el Active Directory local (AD DS) o contra Azure AD (Entra ID).</li><li><strong>Conectividad:</strong> Verificar que el túnel VPN o la conexión a Internet permita el tráfico a los servicios cloud (puertos 443, 80).</li><li><strong>Sincronización de directorios:</strong> Entender que un cambio de contraseña en la nube puede tardar en replicarse localmente (o viceversa) según la configuración de Azure AD Connect.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Centralizado", explicacion: "La administración se realiza desde portales web unificados." },
      { titulo: "Escalable", explicacion: "Los recursos se ajustan según la demanda sin comprar hardware." },
      { titulo: "Dependiente de red", explicacion: "Requiere una conexión a Internet estable y de buena calidad." },
      { titulo: "Actualizado", explicacion: "El proveedor se encarga de las actualizaciones de infraestructura." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Accesibilidad", explicacion: "Los usuarios pueden trabajar desde cualquier lugar y dispositivo." },
        { titulo: "Mantenimiento reducido", explicacion: "No hay que parchear servidores físicos ni reemplazar discos duros locales." },
        { titulo: "Recuperación ante desastres", explicacion: "Los datos están replicados en centros de datos geográficamente distribuidos." }
      ],
      desventajas: [
        { titulo: "Dependencia del proveedor", explicacion: "Si el servicio cloud cae, el soporte local poco puede hacer." },
        { titulo: "Costos recurrentes", explicacion: "El modelo de suscripción puede ser costoso a largo plazo si no se gestiona bien." },
        { titulo: "Curva de aprendizaje", explicacion: "Los paneles de administración cloud son diferentes a las herramientas locales tradicionales." }
      ]
    },
    cuadroComparativo: {
      titulo: "Soporte Local vs. Soporte Cloud",
      columnas: ["Aspecto", "Entorno Local (On-Premise)", "Entorno en la Nube (Cloud)"],
      filas: [
        ["Responsabilidad de hardware", "100% del equipo de TI interno", "0% (responsabilidad del proveedor)"],
        ["Resolución de fallos de servidor", "Reemplazo físico, reinicio, logs locales", "Revisar el panel de estado del servicio (Service Health)"],
        ["Gestión de usuarios", "Active Directory local (AD DS)", "Azure AD (Entra ID) o Google Admin Console"],
        ["Actualizaciones de software", "Manuales, programadas por TI interno", "Automáticas y gestionadas por el proveedor"]
      ]
    },
    videos: [
      { titulo: "Introducción al soporte en Microsoft 365 para técnicos", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v2_1", duracion: "18:30" },
      { titulo: "Cómo diagnosticar problemas de sincronización de OneDrive", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v2_2", duracion: "14:45" },
      { titulo: "Gestión de licencias y accesos en la nube", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v2_3", duracion: "16:20" },
      { titulo: "Diferencias entre soporte On-Premise y Cloud", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v2_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-004-3ro-t2-3", modulo: "esp-004", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Automatización de Tareas de Soporte con Scripting",
    introduccion: "La automatización es la clave para escalar el soporte técnico. Mediante scripts en PowerShell o Bash, un técnico puede resolver incidencias masivas, generar reportes y configurar equipos en minutos, en lugar de hacerlo manualmente uno por uno.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un script bien diseñado puede realizar en 5 segundos una tarea que a un técnico le tomaría 10 minutos hacer manualmente. Si esa tarea se repite 20 veces al día, se ahorran más de 30 horas al mes." },
    paraQueSirve: "• Escribir scripts básicos en PowerShell (Windows) y Bash (Linux) para tareas repetitivas\n• Automatizar la recopilación de información del sistema para diagnóstico\n• Ejecutar acciones correctivas masivas (ej. reiniciar un servicio en 50 equipos)\n• Generar reportes automáticos de estado y rendimiento",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Fundamentos de PowerShell para Soporte", contenido: "<p>PowerShell se basa en 'cmdlets' (comandos) con una estructura Verbo-Sustantivo:</p><ul style='padding-left:1.5rem;'><li><strong>Get-Service:</strong> Obtiene el estado de los servicios del sistema.</li><li><strong>Restart-Service:</strong> Reinicia un servicio específico (ej. <code>Restart-Service -Name Spooler</code>).</li><li><strong>Get-EventLog:</strong> Consulta los registros de eventos de Windows para buscar errores.</li><li><strong>Piping (|):</strong> Permite pasar la salida de un comando como entrada a otro (ej. <code>Get-Process | Sort-Object CPU -Descending</code>).</li></ul>" },
        { titulo: "3.2 Automatización de Diagnóstico con Scripts", contenido: "<p>Crear un script que recopile información útil para el soporte:</p><ul style='padding-left:1.5rem;'><li>Un script puede ejecutar automáticamente: <code>ipconfig /all</code>, <code>ping</code> al gateway, verificar el espacio en disco (<code>Get-PSDrive</code>) y exportar todo a un archivo de texto (<code>Out-File</code>).</li><li>Esto estandariza la recolección de datos y ahorra tiempo en el primer contacto.</li></ul>" },
        { titulo: "3.3 Introducción a Bash Scripting (Linux)", contenido: "<p>Para entornos Linux o macOS, Bash es la herramienta de automatización:</p><ul style='padding-left:1.5rem;'><li><strong>Shebang:</strong> <code>#!/bin/bash</code> indica que el archivo es un script de Bash.</li><li><strong>Comandos útiles:</strong> <code>df -h</code> (espacio en disco), <code>top</code> o <code>htop</code> (procesos), <code>systemctl status [servicio]</code> (estado de servicios).</li><li><strong>Automatización con Cron:</strong> Programar la ejecución de scripts de mantenimiento (ej. limpieza de logs) a una hora específica.</li></ul>" },
        { titulo: "3.4 Ejecución Remota y Gestión Masiva", contenido: "<p>Cómo aplicar soluciones a múltiples equipos:</p><ul style='padding-left:1.5rem;'><li><strong>PowerShell Remoting (WinRM):</strong> Permite ejecutar comandos en equipos remotos (ej. <code>Invoke-Command -ComputerName PC01,PC02 -ScriptBlock { Restart-Service Spooler }</code>).</li><li><strong>SSH:</strong> El equivalente en Linux para ejecutar comandos remotos de forma segura.</li><li><strong>Precaución:</strong> Siempre probar los scripts en un equipo de prueba antes de ejecutarlos masivamente en producción.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Repetible", explicacion: "El script hace exactamente lo mismo cada vez, sin errores humanos." },
      { titulo: "Escalable", explicacion: "Funciona igual de bien para 1 equipo que para 1000." },
      { titulo: "Auditable", explicacion: "El código documenta exactamente qué acciones se realizaron." },
      { titulo: "Eficiente", explicacion: "Libera al técnico de tareas manuales tediosas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de tiempo", explicacion: "Reduce drásticamente el tiempo de resolución de incidencias comunes." },
        { titulo: "Consistencia", explicacion: "Elimina la variabilidad en los procedimientos de soporte." },
        { titulo: "Empoderamiento", explicacion: "Permite al técnico de Nivel 1 realizar acciones que antes requerían Nivel 2." }
      ],
      desventajas: [
        { titulo: "Riesgo de error masivo", explicacion: "Un script mal escrito puede afectar a muchos equipos simultáneamente." },
        { titulo: "Curva de aprendizaje", explicacion: "Requiere conocimientos básicos de programación y lógica." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tarea Manual vs. Automatizada",
      columnas: ["Tarea", "Enfoque Manual", "Enfoque Automatizado (Script)"],
      filas: [
        ["Reiniciar servicio de impresión", "Ir al equipo, abrir servicios, buscar Spooler, reiniciar (3 min)", "Ejecutar <code>Restart-Service Spooler</code> (2 seg)"],
        ["Verificar espacio en disco", "Abrir explorador, revisar cada unidad, anotar datos (2 min)", "Script que exporta un reporte CSV de todos los equipos (10 seg)"],
        ["Crear usuario nuevo", "Abrir AD, llenar formularios, asignar grupos (5 min)", "Script que toma un CSV y crea 50 usuarios con sus grupos (1 min)"]
      ]
    },
    videos: [
      { titulo: "Introducción a PowerShell para técnicos de soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v3_1", duracion: "20:30" },
      { titulo: "Cómo crear tu primer script de diagnóstico en Windows", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v3_2", duracion: "16:45" },
      { titulo: "Automatización básica con Bash en Linux", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v3_3", duracion: "18:20" },
      { titulo: "Ejecución remota de comandos con PowerShell", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v3_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-004-3ro-t2-4", modulo: "esp-004", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Respuesta a Incidentes de Ciberseguridad para Soporte",
    introduccion: "El técnico de soporte es a menudo la primera línea de defensa contra ciberataques. Saber identificar, contener y reportar un incidente de seguridad (como un ransomware o un compromiso de cuenta) es una habilidad crítica que puede salvar a la organización de daños mayores.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El tiempo medio para contener una brecha de seguridad es de 24 días. Sin embargo, si el personal de soporte identifica y aísla el equipo infectado en los primeros minutos, el tiempo de contención se reduce a horas, minimizando drásticamente el daño." },
    paraQueSirve: "• Identificar indicadores de compromiso (IoC) en equipos de usuarios\n• Aplicar los primeros pasos de contención ante un incidente de seguridad\n• Seguir la cadena de custodia para el análisis forense básico\n• Reportar incidentes de manera efectiva al equipo de Seguridad de la Información",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 El Rol del Soporte en la Ciberseguridad", contenido: "<p>El soporte no es el equipo de seguridad, pero es sus 'ojos y oídos':</p><ul style='padding-left:1.5rem;'><li><strong>Detección:</strong> El usuario reporta 'mi PC está lenta' o 'aparecen archivos extraños'. El técnico debe reconocer que esto podría ser malware, no solo un fallo de hardware.</li><li><strong>Escalamiento inmediato:</strong> Los incidentes de seguridad tienen prioridad sobre los incidentes operativos normales.</li></ul>" },
        { titulo: "4.2 Indicadores de Compromiso (IoC) Comunes", contenido: "<p>Señales de alerta que el técnico debe reconocer:</p><ul style='padding-left:1.5rem;'><li><strong>Rendimiento:</strong> Uso de CPU o red inusualmente alto en procesos desconocidos.</li><li><strong>Archivos:</strong> Extensiones de archivos cambiadas (ej. .locked, .crypt), archivos de 'rescate' (ransom note) en el escritorio.</li><li><strong>Comportamiento:</strong> El mouse se mueve solo, ventanas que se abren y cierran, o el antivirus que ha sido desactivado sin permiso.</li><li><strong>Red:</strong> Conexiones salientes a direcciones IP o dominios sospechosos.</li></ul>" },
        { titulo: "4.3 Pasos Inmediatos de Contención", contenido: "<p>Qué hacer ante la sospecha de un incidente (ej. Ransomware):</p><ol style='padding-left:1.5rem;'><li><strong>Aislar:</strong> Desconectar inmediatamente el cable de red o desactivar el WiFi. NO apagar el equipo (para preservar la memoria RAM para análisis forense).</li><li><strong>Identificar:</strong> Anotar el nombre del usuario, el equipo, la hora y los síntomas observados.</li><li><strong>Reportar:</strong> Notificar inmediatamente al equipo de Seguridad de la Información o al CISO.</li><li><strong>Preservar:</strong> No intentar 'limpiar' el equipo ni ejecutar herramientas de antivirus por cuenta propia, ya que podría alterar evidencias.</li></ol>" },
        { titulo: "4.4 Cadena de Custodia Básica", contenido: "<p>Si el equipo será analizado forensemente:</p><ul style='padding-left:1.5rem;'><li><strong>Documentación:</strong> Registrar quién tuvo acceso al equipo, cuándo y por qué.</li><li><strong>Integridad:</strong> Asegurar que el disco duro no sea modificado. Usar write-blockers si es necesario.</li><li><strong>Fotografía:</strong> Tomar fotos de la pantalla si muestra mensajes de ransomware o errores críticos antes de cualquier intervención.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Urgente", explicacion: "Requiere una respuesta inmediata para limitar el daño." },
      { titulo: "Metódico", explicacion: "Se deben seguir protocolos estrictos de contención y reporte." },
      { titulo: "Colaborativo", explicacion: "El soporte trabaja de la mano con el equipo de seguridad." },
      { titulo: "Crítico", explicacion: "Una mala reacción puede agravar la brecha de seguridad." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Mitigación temprana", explicacion: "Detener un ataque en minutos ahorra miles de dólares en daños." },
        { titulo: "Concienciación", explicacion: "El personal de soporte se convierte en un activo de seguridad proactivo." },
        { titulo: "Cumplimiento", explicacion: "Ayuda a la organización a cumplir con normativas de reporte de brechas." }
      ],
      desventajas: [
        { titulo: "Estrés", explicacion: "Manejar incidentes de seguridad es una situación de alta presión." },
        { titulo: "Falsos positivos", explicacion: "A veces un comportamiento extraño es solo un fallo de software legítimo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Respuesta a Incidente vs. Soporte Normal",
      columnas: ["Aspecto", "Soporte Operativo Normal", "Respuesta a Incidente de Seguridad"],
      filas: [
        ["Prioridad", "Basada en impacto/urgencia del negocio", "Máxima prioridad inmediata"],
        ["Acción principal", "Restaurar el servicio rápidamente", "Contener la amenaza y preservar evidencias"],
        ["Comunicación", "Con el usuario afectado", "Con el equipo de Seguridad y Gerencia"],
        ["Herramientas", "Herramientas de diagnóstico y reparación", "Herramientas de aislamiento y análisis forense"]
      ]
    },
    videos: [
      { titulo: "Primeros auxilios ante un ataque de Ransomware", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v4_1", duracion: "16:30" },
      { titulo: "Cómo identificar indicadores de compromiso (IoC) en Windows", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v4_2", duracion: "18:45" },
      { titulo: "Cadena de custodia básica para técnicos de soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v4_3", duracion: "14:20" },
      { titulo: "Protocolos de escalamiento de incidentes de seguridad", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v4_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-004-3ro-t2-5", modulo: "esp-004", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Soporte a Entornos Virtualizados",
    introduccion: "La virtualización es la base de los centros de datos modernos y de los entornos de desarrollo. El técnico de soporte debe saber diagnosticar problemas no solo en el sistema operativo invitado (la VM), sino también entender cómo los recursos del host afectan su rendimiento.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 60% de los problemas de rendimiento en una máquina virtual no se deben a la VM en sí, sino a la contención de recursos (CPU, RAM, disco) en el servidor host que la aloja." },
    paraQueSirve: "• Comprender la arquitectura básica de hipervisores (Type 1 y Type 2)\n• Diagnosticar problemas de rendimiento y arranque en máquinas virtuales\n• Gestionar snapshots y plantillas de forma segura\n• Diferenciar entre fallos del sistema invitado y limitaciones del host",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Conceptos Clave de Virtualización", contenido: "<p>El soporte en entornos virtualizados requiere entender la jerarquía:</p><ul style='padding-left:1.5rem;'><li><strong>Host:</strong> El servidor físico que proporciona los recursos (CPU, RAM, almacenamiento).</li><li><strong>Hipervisor:</strong> El software que crea y gestiona las VMs (ej. VMware ESXi, Microsoft Hyper-V, Proxmox).</li><li><strong>Guest (Invitado):</strong> El sistema operativo que se ejecuta dentro de la VM (ej. Windows 10, Ubuntu).</li><li><strong>Overcommit:</strong> Asignar más recursos virtuales de los que físicamente existen, confiando en que no todos se usarán al 100% simultáneamente.</li></ul>" },
        { titulo: "5.2 Diagnóstico de Problemas en VMs", contenido: "<p>Enfoque de troubleshooting en dos niveles:</p><ul style='padding-left:1.5rem;'><li><strong>Nivel Invitado:</strong> ¿El problema ocurre también en una máquina física? (Ej. un driver de aplicación defectuoso).</li><li><strong>Nivel Host/Hipervisor:</strong> ¿La VM tiene 'CPU Ready' alto? (Espera por recursos del host). ¿El datastore (almacenamiento) está lleno o tiene alta latencia? ¿La red virtual (vSwitch) está configurada correctamente?</li></ul>" },
        { titulo: "5.3 Gestión de Snapshots y Plantillas", contenido: "<p>Herramientas poderosas que, mal usadas, causan problemas:</p><ul style='padding-left:1.5rem;'><li><strong>Snapshots:</strong> Útiles antes de una actualización, pero NO son copias de seguridad. Mantener un snapshot por mucho tiempo degrada drásticamente el rendimiento del disco y puede llenar el datastore.</li><li><strong>Plantillas (Templates):</strong> Imágenes de VMs preconfiguradas. El soporte debe saber desplegarlas y personalizarlas (ej. cambiar nombre de equipo y unirse al dominio) tras el despliegue.</li></ul>" },
        { titulo: "5.4 Herramientas de Soporte en Virtualización", contenido: "<p>Lo que el técnico debe saber usar:</p><ul style='padding-left:1.5rem;'><li><strong>VMware Tools / Guest Additions:</strong> Controladores esenciales que mejoran el rendimiento del video, el mouse y permiten funciones como copiar/pegar entre host y guest. Su ausencia es causa común de 'lentitud' percibida.</li><li><strong>Consola del Hipervisor:</strong> Acceder a la VM cuando la red está caída, usando la consola web del hipervisor (ej. vSphere Client o Hyper-V Manager).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Jerárquico", explicacion: "El diagnóstico debe considerar tanto el guest como el host." },
      { titulo: "Dinámico", explicacion: "Los recursos (RAM, CPU) pueden ajustarse en caliente en muchos casos." },
      { titulo: "Centralizado", explicacion: "La gestión se realiza desde una consola unificada." },
      { titulo: "Eficiente", explicacion: "Permite aislar problemas de software sin afectar el hardware físico." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Aislamiento", explicacion: "Un fallo en una VM no necesariamente afecta a las demás." },
        { titulo: "Recuperación rápida", explicacion: "Revertir un snapshot o desplegar una plantilla es mucho más rápido que reinstalar un físico." },
        { titulo: "Flexibilidad", explicacion: "Se pueden simular diferentes entornos de red y SO para pruebas." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere entender dos capas (host y guest) para diagnosticar." },
        { titulo: "Riesgo de almacenamiento", explicacion: "Los snapshots olvidados pueden llenar el disco del servidor y detener todas las VMs." }
      ]
    },
    cuadroComparativo: {
      titulo: "Máquina Física vs. Máquina Virtual",
      columnas: ["Aspecto", "Máquina Física (Bare Metal)", "Máquina Virtual (VM)"],
      filas: [
        ["Provisionamiento", "Días (compra, envío, instalación)", "Minutos (clonar o desplegar plantilla)"],
        ["Diagnóstico de hardware", "Directo (BIOS, herramientas del fabricante)", "Indirecto (a través del hipervisor)"],
        ["Recuperación ante desastres", "Lenta (restaurar imagen en hardware nuevo)", "Rápida (mover archivo de disco a otro host)"],
        ["Costo de hardware", "Alto (un servidor por función)", "Bajo (consolidación en menos servidores físicos)"]
      ]
    },
    videos: [
      { titulo: "Diagnóstico de rendimiento en máquinas virtuales", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v5_1", duracion: "18:30" },
      { titulo: "Gestión correcta de Snapshots: cuándo usarlos y cuándo borrarlos", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v5_2", duracion: "14:45" },
      { titulo: "Cómo acceder a una VM cuando la red está caída (Consola)", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v5_3", duracion: "12:20" },
      { titulo: "Importancia de VMware Tools / Guest Additions", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v5_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-004-3ro-t2-6", modulo: "esp-004", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Gestión de Activos de TI y Ciclo de Vida (ITAM)",
    introduccion: "La Gestión de Activos de TI (ITAM) va más allá de un simple inventario. Implica gestionar el ciclo de vida completo de cada dispositivo, desde su solicitud y compra, hasta su mantenimiento, renovación y disposición final segura y ecológica.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las empresas pierden en promedio un 15% de su presupuesto de TI en 'software fantasma' (licencias pagadas pero no usadas) o multas por auditorías de licencias debido a un mal control de activos." },
    paraQueSirve: "• Rastrear el ciclo de vida completo de un activo de TI\n• Gestionar el cumplimiento de licencias de software\n• Planificar la renovación tecnológica basada en datos reales\n• Asegurar la disposición final segura (e-waste) de los equipos",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 El Ciclo de Vida del Activo de TI", contenido: "<p>Fases que todo equipo o software atraviesa:</p><ol style='padding-left:1.5rem;'><li><strong>Planificación y Solicitud:</strong> Identificación de la necesidad y aprobación presupuestaria.</li><li><strong>Adquisición:</strong> Compra o arrendamiento del activo.</li><li><strong>Despliegue:</strong> Configuración, etiquetado con código de barras/QR y entrega al usuario.</li><li><strong>Mantenimiento y Soporte:</strong> Gestión de incidencias, actualizaciones y reparaciones.</li><li><strong>Retiro y Disposición:</strong> Baja del activo, borrado seguro de datos y reciclaje o venta.</li></ol>" },
        { titulo: "6.2 Gestión de Licencias de Software (SAM)", content: "<p>Software Asset Management es crítico para el cumplimiento legal:</p><ul style='padding-left:1.5rem;'><li><strong>Inventario de software:</strong> Usar herramientas de descubrimiento para saber qué está instalado realmente, no solo lo que se compró.</li><li><strong>Reconciliación:</strong> Comparar las instalaciones detectadas con las licencias adquiridas para identificar déficits (riesgo de multa) o excedentes (desperdicio de dinero).</li><li><strong>Tipos de licencia:</strong> Entender diferencias entre suscripción (SaaS), perpetua, por usuario (User CAL) o por dispositivo (Device CAL).</li></ul>" },
        { titulo: "6.3 Herramientas de Inventario y Descubrimiento", contenido: "<p>Cómo mantener el inventario actualizado:</p><ul style='padding-left:1.5rem;'><li><strong>Escaneo de red:</strong> Herramientas que descubren automáticamente dispositivos conectados (ej. Lansweeper, OCS Inventory).</li><li><strong>Agentes de endpoint:</strong> Software instalado en cada equipo que reporta hardware, software y estado de parches al servidor central.</li><li><strong>Integración con el Service Desk:</strong> Al crear un ticket, el técnico debe ver automáticamente el historial y especificaciones del equipo del usuario.</li></ul>" },
        { titulo: "6.4 Disposición Final y E-Waste", contenido: "<p>El fin de vida del equipo debe ser responsable:</p><ul style='padding-left:1.5rem;'><li><strong>Borrado seguro:</strong> Certificación de destrucción de datos (ej. estándar DoD 5220.22-M) antes de que el equipo salga de la organización.</li><li><strong>Reciclaje certificado:</strong> Entregar los equipos a gestores de RAEE autorizados que proporcionen un certificado de reciclaje ambientalmente responsable.</li><li><strong>Reutilización interna:</strong> Antes de desechar, evaluar si el equipo puede ser reacondicionado para tareas menos exigentes o donado bajo políticas de responsabilidad social.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integral", explicacion: "Cubre desde la compra hasta el reciclaje." },
      { titulo: "Financiero", explicacion: "Impacta directamente en el presupuesto y la reducción de costos." },
      { titulo: "Regulatorio", explicacion: "Garantiza el cumplimiento legal de licencias y medio ambiente." },
      { titulo: "Dinámico", explicacion: "Requiere actualización constante a medida que los activos cambian de estado." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de costos", explicacion: "Elimina licencias no usadas y optimiza las renovaciones." },
        { titulo: "Seguridad", explicacion: "Asegura que los datos sean destruidos al final de la vida útil." },
        { titulo: "Planificación", explicacion: "Permite prever presupuestos de renovación con años de anticipación." }
      ],
      desventajas: [
        { titulo: "Complejidad inicial", explicacion: "Realizar el inventario base inicial puede ser una tarea titánica." },
        { titulo: "Mantenimiento", explicacion: "Requiere disciplina para actualizar el sistema con cada movimiento o baja." }
      ]
    },
    cuadroComparativo: {
      titulo: "Inventario Manual vs. Inventario Automatizado",
      columnas: ["Aspecto", "Inventario Manual (Excel)", "Inventario Automatizado (ITAM)"],
      filas: [
        ["Precisión", "Baja (propenso a errores humanos y desactualización)", "Alta (datos en tiempo real desde los endpoints)"],
        ["Esfuerzo", "Alto (auditorías físicas constantes)", "Bajo (el sistema descubre y actualiza solo)"],
        ["Detección de software", "Imposible de rastrear a nivel de máquina", "Automática, con alerta de software no autorizado"],
        ["Costo de implementación", "Bajo (solo tiempo humano)", "Medio/Alto (licencias de software de descubrimiento)"]
      ]
    },
    videos: [
      { titulo: "Introducción a la Gestión de Activos de TI (ITAM)", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v6_1", duracion: "16:30" },
      { titulo: "Cómo realizar una reconciliación de licencias de software", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v6_2", duracion: "14:45" },
      { titulo: "Herramientas de descubrimiento de red para inventario", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v6_3", duracion: "18:20" },
      { titulo: "Protocolos de disposición final y reciclaje de e-waste", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v6_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-004-3ro-t2-7", modulo: "esp-004", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Atención a Usuarios VIP y Gestión de Expectativas",
    introduccion: "El soporte a directivos, ejecutivos o usuarios con roles críticos (VIP) requiere un enfoque diferente: mayor discreción, velocidad de respuesta priorizada, soluciones temporales inmediatas y una comunicación ejecutiva impecable.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un fallo de 10 minutos en el equipo de un ejecutivo puede costar a la empresa una oportunidad de negocio de miles de dólares. Por eso, el soporte VIP no se mide solo por la solución técnica, sino por la continuidad del negocio que garantiza." },
    paraQueSirve: "• Aplicar protocolos de atención diferenciada para usuarios de alto impacto\n• Comunicar incidencias y tiempos de resolución con lenguaje ejecutivo\n• Implementar soluciones temporales (workarounds) que mantengan la operatividad\n• Manejar situaciones de alta presión con profesionalismo y discreción",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Definición y Protocolo VIP", contenido: "<p>¿Quiénes son usuarios VIP y cómo se les atiende?</p><ul style='padding-left:1.5rem;'><li><strong>Definición:</strong> Directores, gerentes, personal de ventas clave o cualquier usuario cuyo tiempo de inactividad tenga un impacto financiero o estratégico inmediato.</li><li><strong>Protocolo:</strong> Atención prioritaria (saltar la cola del Service Desk), contacto directo (teléfono móvil del técnico asignado), y desplazamiento inmediato al puesto de trabajo si es necesario.</li><li><strong>Discreción:</strong> Manejar la información con confidencialidad absoluta, ya que se tiene acceso a datos sensibles.</li></ul>" },
        { titulo: "7.2 Comunicación Ejecutiva", contenido: "<p>Cómo hablar con un usuario VIP:</p><ul style='padding-left:1.5rem;'><li><strong>Ser conciso:</strong> Ir al grano. Evitar explicaciones técnicas largas. Enfocarse en el impacto y el tiempo estimado de resolución.</li><li><strong>Ofrecer opciones:</strong> 'Podemos intentar reparar esto ahora, lo que tomará 30 minutos, o puedo entregarle un equipo de reemplazo configurado en 5 minutos para que no detenga su reunión'.</li><li><strong>Seguimiento proactivo:</strong> No esperar a que el ejecutivo pregunte. Informar cada 15-30 minutos sobre el progreso, incluso si no hay novedades.</li></ul>" },
        { titulo: "7.3 Soluciones Temporales (Workarounds) Efectivas", contenido: "<p>La prioridad es la continuidad del negocio:</p><ul style='padding-left:1.5rem;'><li>Si el portátil principal falla, tener un 'laptop de préstamo' (loaner) preconfigurado listo para entregar en minutos.</li><li>Si el correo no funciona en el móvil, configurar temporalmente el acceso web (OWA) mientras se diagnostica la aplicación.</li><li>El objetivo es que el usuario pueda trabajar mientras el técnico resuelve el problema de fondo sin presión.</li></ul>" },
        { titulo: "7.4 Manejo de Crisis y Alta Presión", contenido: "<p>Cuando el usuario está visiblemente molesto o estresado:</p><ul style='padding-left:1.5rem;'><li><strong>Mantener la calma:</strong> No tomar la frustración como algo personal. Validar la urgencia ('Entiendo que esta presentación es crítica y vamos a resolverlo ahora mismo').</li><li><strong>Enfocarse en la acción:</strong> Dejar de diagnosticar en voz alta y empezar a ejecutar soluciones o a entregar el equipo de reemplazo.</li><li><strong>Post-incidente:</strong> Una vez resuelto, realizar un análisis de causa raíz en silencio para evitar que vuelva a ocurrir, sin culpar al usuario.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Prioritario", explicacion: "Se atiende por encima de las incidencias de impacto normal." },
      { titulo: "Discreto", explicacion: "Manejo confidencial de información y accesos." },
      { titulo: "Proactivo", explicacion: "Anticipación a las necesidades y comunicación constante." },
      { titulo: "Orientado al negocio", explicacion: "El foco es la continuidad operativa, no solo la reparación técnica." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Continuidad", explicacion: "Minimiza el impacto financiero de las fallas tecnológicas." },
        { titulo: "Confianza", explicacion: "Construye una relación sólida entre la dirección y el departamento de TI." },
        { titulo: "Eficiencia", explicacion: "Los equipos de reemplazo preconfigurados resuelven el 80% de las crisis en minutos." }
      ],
      desventajas: [
        { titulo: "Estrés", explicacion: "Requiere una alta tolerancia a la presión y disponibilidad." },
        { titulo: "Percepción de injusticia", explicacion: "Otros usuarios pueden sentir que el soporte VIP recibe un trato de favor (se debe gestionar con diplomacia)." }
      ]
    },
    cuadroComparativo: {
      titulo: "Soporte Estándar vs. Soporte VIP",
      columnas: ["Aspecto", "Soporte Estándar", "Soporte VIP"],
      filas: [
        ["Canal de contacto", "Portal de tickets, correo, teléfono general", "Línea directa, contacto personal asignado"],
        ["Tiempo de respuesta", "Según SLA (ej. 2-4 horas)", "Inmediato (minutos)"],
        ["Comunicación", "Actualizaciones por el sistema de tickets", "Llamadas o mensajes proactivos cada 15-30 min"],
        ["Solución principal", "Reparar el equipo original", "Entregar equipo de reemplazo inmediato + reparar el original en segundo plano"]
      ]
    },
    videos: [
      { titulo: "Protocolos de atención a usuarios VIP en TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v7_1", duracion: "14:30" },
      { titulo: "Comunicación ejecutiva para técnicos de soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v7_2", duracion: "12:45" },
      { titulo: "Cómo manejar situaciones de alta presión y usuarios molestos", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v7_3", duracion: "16:20" },
      { titulo: "Implementación de un programa de equipos de préstamo (loaners)", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v7_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-004-3ro-t2-8", modulo: "esp-004", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Soporte a Dispositivos IoT y Periféricos Especializados",
    introduccion: "El parque tecnológico ya no son solo PC y teléfonos. Impresoras 3D, escáneres de red avanzados, dispositivos médicos, sensores industriales y equipos de videoconferencia requieren conocimientos de soporte específicos que combinan hardware, red y software.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Para 2025, se estima que habrá más de 30 mil millones de dispositivos IoT conectados. El técnico de soporte será cada vez más llamado a resolver incidencias en dispositivos que ni siquiera tienen un teclado o una pantalla tradicional." },
    paraQueSirve: "• Diagnosticar problemas de conectividad y configuración en dispositivos IoT\n• Dar soporte a equipos de videoconferencia y salas de juntas inteligentes\n• Resolver incidencias básicas en impresoras 3D y escáneres especializados\n• Aplicar medidas de seguridad básicas a dispositivos no tradicionales",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Desafíos del Soporte a IoT", contenido: "<p>Los dispositivos del Internet de las Cosas presentan retos únicos:</p><ul style='padding-left:1.5rem;'><li><strong>Interfaz limitada:</strong> Muchos no tienen pantalla ni teclado, por lo que la configuración se hace vía web o app móvil.</li><li><strong>Conectividad:</strong> Dependen de WiFi, Bluetooth o Zigbee, lo que los hace susceptibles a interferencias.</li><li><strong>Seguridad:</strong> Suelen venir con contraseñas por defecto y no reciben parches de seguridad regulares, requiriendo que TI los aísle en redes VLAN separadas.</li></ul>" },
        { titulo: "8.2 Soporte a Salas de Videoconferencia", contenido: "<p>Equipos como Logitech Rally, Cisco Webex o Polycom:</p><ul style='padding-left:1.5rem;'><li><strong>Problemas comunes:</strong> La cámara no se detecta, el micrófono tiene eco, o la pantalla no muestra la fuente correcta.</li><li><strong>Diagnóstico:</strong> Verificar conexiones HDMI/USB, asegurar que el dispositivo tenga una IP fija y que el firmware esté actualizado.</li><li><strong>Prueba previa:</strong> Establecer un protocolo de 'checklist' de 2 minutos antes de cada reunión importante.</li></ul>" },
        { titulo: "8.3 Impresoras 3D y Escáneres Especializados", contenido: "<p>Soporte básico en entornos de diseño o ingeniería:</p><ul style='padding-left:1.5rem;'><li><strong>Impresoras 3D:</strong> Atascos de extrusor, nivelación de la cama, problemas de adherencia del filamento o errores en el archivo G-code.</li><li><strong>Escáneres de red:</strong> Problemas de resolución de nombres (DNS), configuración de carpetas compartidas (SMB) o escaneo a correo (SMTP).</li><li><strong>Acción del soporte:</strong> El técnico de TI a menudo actúa como puente entre el usuario final y el proveedor especializado del equipo.</li></ul>" },
        { titulo: "8.4 Seguridad en Dispositivos Especializados", contenido: "<p>Protegiendo lo que no es una PC tradicional:</p><ul style='padding-left:1.5rem;'><li><strong>Cambio de credenciales:</strong> Cambiar siempre la contraseña y usuario por defecto de fábrica.</li><li><strong>Segmentación de red:</strong> Colocar estos dispositivos en una VLAN de 'IoT' que no tenga acceso a la red corporativa principal, solo a Internet o al servidor de gestión.</li><li><strong>Inventario:</strong> Registrar cada dispositivo IoT en el sistema de gestión de activos, incluyendo su dirección MAC y dirección IP asignada.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Híbrido", explicacion: "Requiere conocimientos de red, hardware y software simultáneamente." },
      { titulo: "Especializado", explicacion: "Cada tipo de dispositivo tiene sus propios protocolos de diagnóstico." },
      { titulo: "Vulnerable", explicacion: "Son puntos de entrada comunes para ataques si no se aseguran." },
      { titulo: "En crecimiento", explicacion: "Es el área de más rápido crecimiento en el soporte TI moderno." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Innovación", explicacion: "Permite a la empresa adoptar nuevas tecnologías productivas." },
        { titulo: "Automatización", explicacion: "Muchos dispositivos IoT pueden monitorearse y reiniciarse de forma remota." },
        { titulo: "Valor agregado", explicacion: "El soporte a estos equipos posiciona al técnico de TI como un socio estratégico." }
      ],
      desventajas: [
        { titulo: "Falta de estandarización", explicacion: "Cada fabricante tiene su propia forma de hacer las cosas." },
        { titulo: "Dependencia del proveedor", explicacion: "Muchos fallos requieren soporte del fabricante, no del TI interno." }
      ]
    },
    cuadroComparativo: {
      titulo: "Soporte PC Tradicional vs. Soporte IoT",
      columnas: ["Aspecto", "PC / Portátil Tradicional", "Dispositivo IoT / Especializado"],
      filas: [
        ["Interfaz de usuario", "Completa (Teclado, Mouse, Pantalla)", "Limitada o inexistente (App, Web, Botones físicos)"],
        ["Diagnóstico", "Herramientas de SO (Logs, Administrador de tareas)", "Ping, escaneo de puertos, interfaz web de gestión"],
        ["Actualizaciones", "Centralizadas (WSUS, Intune)", "Manuales o dependientes del fabricante"],
        ["Seguridad", "Antivirus, EDR, parches de SO", "Aislamiento en VLAN, cambio de contraseña por defecto"]
      ]
    },
    videos: [
      { titulo: "Diagnóstico de problemas en equipos de videoconferencia", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v8_1", duracion: "16:30" },
      { titulo: "Soporte básico y resolución de errores en impresoras 3D", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v8_2", duracion: "18:45" },
      { titulo: "Cómo asegurar y segmentar dispositivos IoT en la red", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v8_3", duracion: "14:20" },
      { titulo: "Troubleshooting de escáneres de red (SMB/SMTP)", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v8_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-004-3ro-t2-9", modulo: "esp-004", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Auditoría y Cumplimiento en Soporte Técnico",
    introduccion: "El soporte técnico no solo resuelve problemas, también genera la evidencia que la organización necesita para demostrar que cumple con normativas internas y externas (como ISO 27001, GDPR o leyes locales de protección de datos).",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En una auditoría de seguridad, el primer lugar que revisan los auditores no es el firewall, sino los registros del Service Desk: ¿Se gestionaron los accesos de los empleados despedidos? ¿Se aprobaron los cambios? El soporte es la primera línea de cumplimiento." },
    paraQueSirve: "• Preparar la documentación del Service Desk para auditorías internas y externas\n• Garantizar la trazabilidad de accesos, cambios y resoluciones\n• Comprender los requisitos básicos de normativas como ISO 27001 o GDPR\n• Implementar controles de calidad en los procesos de soporte",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 El Rol del Soporte en las Auditorías", contenido: "<p>Los auditores buscan evidencia de control:</p><ul style='padding-left:1.5rem;'><li><strong>Gestión de accesos:</strong> Evidencia de que las cuentas de usuarios despedidos se desactivaron en menos de 24 horas.</li><li><strong>Control de cambios:</strong> Registros que muestren que las modificaciones en la red o servidores tuvieron una aprobación previa.</li><li><strong>Resolución de incidentes:</strong> Tickets que demuestren que los problemas de seguridad reportados fueron atendidos y cerrados correctamente.</li></ul>" },
        { titulo: "9.2 Trazabilidad y Registros (Logs)", contenido: "<p>La importancia de documentar cada paso:</p><ul style='padding-left:1.5rem;'><li><strong>Logs del sistema de tickets:</strong> No se deben borrar ni modificar las notas de los tickets. Cualquier corrección debe ser una nueva nota, no una edición de la anterior.</li><li><strong>Identificación unívoca:</strong> Cada acción debe estar vinculada a un técnico específico (no usar cuentas genéricas como 'admin' o 'soporte' para acciones críticas).</li><li><strong>Retención:</strong> Conocer la política de la empresa sobre cuánto tiempo se deben conservar los registros de soporte (ej. 1 a 3 años).</li></ul>" },
        { titulo: "9.3 Normativas Clave para el Soporte", contenido: "<p>Conceptos básicos que el técnico debe conocer:</p><ul style='padding-left:1.5rem;'><li><strong>ISO 27001:</strong> Estándar de gestión de seguridad de la información. Exige control de activos, gestión de accesos y respuesta a incidentes.</li><li><strong>GDPR / Leyes locales de datos:</strong> Exigen que los datos personales se manejen con confidencialidad y se eliminen cuando ya no sean necesarios (derecho al olvido).</li><li><strong>SOX (Sarbanes-Oxley):</strong> En empresas que cotizan en bolsa, exige controles estrictos sobre quién puede acceder a sistemas financieros.</li></ul>" },
        { titulo: "9.4 Controles de Calidad en el Service Desk", contenido: "<p>Cómo asegurar que el soporte cumple con los estándares:</p><ul style='padding-left:1.5rem;'><li><strong>Revisión de tickets:</strong> Un supervisor revisa aleatoriamente una muestra de tickets cerrados para verificar que la documentación sea adecuada y la solución correcta.</li><li><strong>Encuestas de satisfacción (CSAT):</strong> Monitorear las calificaciones bajas y contactar al usuario para entender qué falló y corregirlo.</li><li><strong>Capacitación continua:</strong> Usar los hallazgos de las auditorías y revisiones de calidad para entrenar al equipo en sus áreas débiles.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Evidencial", explicacion: "Se basa en registros y documentos verificables." },
      { titulo: "Regulatorio", explicacion: "Cumple con leyes y estándares de la industria." },
      { titulo: "Transparente", explicacion: "Cada acción queda registrada y puede ser revisada." },
      { titulo: "Preventivo", explicacion: "Los controles de calidad evitan fallos antes de que se conviertan en hallazgos de auditoría." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confianza", explicacion: "Demuestra a clientes y socios que la organización es seria y segura." },
        { titulo: "Mejora de procesos", explicacion: "Las auditorías identifican ineficiencias que de otro modo pasarían desapercibidas." },
        { titulo: "Protección legal", explicacion: "La evidencia de cumplimiento puede mitigar multas en caso de una brecha." }
      ],
      desventajas: [
        { titulo: "Carga administrativa", explicacion: "Requiere tiempo adicional para documentar y revisar." },
        { titulo: "Rigidez", explicacion: "Los procesos estrictos pueden ralentizar la resolución en casos excepcionales." }
      ]
    },
    cuadroComparativo: {
      titulo: "Práctica Correcta vs. Hallazgo de Auditoría",
      columnas: ["Proceso", "Práctica Correcta (Cumplimiento)", "Hallazgo de Auditoría (No Cumplimiento)"],
      filas: [
        ["Baja de usuario", "Ticket de baja con fecha/hora y confirmación de desactivación de accesos", "El usuario seguía con acceso activo 2 semanas después de su salida"],
        ["Acceso a servidor", "El técnico usó su cuenta personal con MFA y el acceso fue aprobado por un gestor"],
        ["Resolución de incidente", "El ticket tiene notas detalladas de diagnóstico y validación del usuario", "El ticket solo dice 'resuelto' sin evidencia de qué se hizo"]
      ]
    },
    videos: [
      { titulo: "Cómo prepararse para una auditoría de TI desde el Service Desk", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v9_1", duracion: "16:30" },
      { titulo: "Importancia de la trazabilidad en los tickets de soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v9_2", duracion: "14:45" },
      { titulo: "Conceptos básicos de ISO 27001 para técnicos de soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v9_3", duracion: "18:20" },
      { titulo: "Implementación de controles de calidad en el Service Desk", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v9_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-004-3ro-t2-10", modulo: "esp-004", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Proyecto Integrador: Diseño y Operación de un Service Desk",
    introduccion: "Este proyecto final consolida todo el conocimiento del módulo. Los estudiantes diseñarán, configurarán y operarán un Service Desk simulado, aplicando metodologías ITIL, herramientas de ticketing, automatización y protocolos de atención profesional.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las organizaciones con un Service Desk maduro, que integra personas, procesos y tecnología, logran reducir sus costos operativos de TI en un 25% y aumentan la satisfacción del usuario final en más de un 40%." },
    paraQueSirve: "• Integrar conocimientos de ITIL, herramientas de ticketing y soporte técnico\n• Diseñar flujos de trabajo (workflows) para la gestión de incidentes y solicitudes\n• Demostrar habilidades de comunicación, diagnóstico y resolución en escenarios realistas\n• Generar métricas y reportes de desempeño del servicio",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Diseño del Servicio", contenido: "<p>El grupo debe definir la estructura del Service Desk:</p><ul style='padding-left:1.5rem;'><li><strong>Catálogo de servicios:</strong> ¿Qué se puede solicitar? (ej. Nuevo equipo, acceso a carpeta, reparación de impresora).</li><li><strong>SLAs definidos:</strong> Establecer tiempos de respuesta y resolución para diferentes prioridades.</li><li><strong>Roles y responsabilidades:</strong> Asignar quién es el agente de Nivel 1, quién es el supervisor y quién actúa como usuario.</li></ul>" },
        { titulo: "10.2 Configuración de Herramientas", contenido: "<p>Implementación técnica del entorno:</p><ul style='padding-left:1.5rem;'><li><strong>Plataforma de ticketing:</strong> Configurar un sistema como GLPI, osTicket o Jira Service Management con formularios, categorías y flujos de estado.</li><li><strong>Base de conocimientos:</strong> Crear al menos 5 artículos de solución para problemas comunes.</li><li><strong>Automatización básica:</strong> Configurar reglas (ej. si la categoría es 'Correo', asignar automáticamente al grupo de 'Sistemas').</li></ul>" },
        { titulo: "10.3 Ejecución de Escenarios (Role-playing)", contenido: "<p>Simulación de operación real:</p><ul style='padding-left:1.5rem;'><li>El instructor o un grupo presenta incidencias predefinidas (ej. 'Mi laptop no conecta a la red', 'Necesito acceso a un software', 'Ransomware simulado').</li><li>El equipo de soporte debe: registrar el ticket, diagnosticar, aplicar la solución (o workaround), comunicar al usuario y cerrar el ticket con la documentación adecuada.</li></ul>" },
        { titulo: "10.4 Medición y Presentación de Resultados", contenido: "<p>El entregable final incluye:</p><ul style='padding-left:1.5rem;'><li><strong>Dashboard de métricas:</strong> Reporte de tickets resueltos, tiempo promedio de resolución y cumplimiento de SLA.</li><li><strong>Análisis de mejora:</strong> Identificar qué falló en la simulación y proponer un plan de mejora continua (CSI).</li><li><strong>Defensa oral:</strong> Presentación profesional de la solución, justificando las decisiones tomadas frente a un panel evaluador.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Combina todos los temas del módulo en una sola actividad." },
      { titulo: "Práctico", explicacion: "Se basa en la operación real de herramientas y procesos." },
      { titulo: "Colaborativo", explicacion: "Requiere trabajo en equipo y asignación de roles." },
      { titulo: "Evaluado", explicacion: "Se mide tanto el resultado técnico como la calidad del proceso." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Experiencia real", explicacion: "Simula el entorno laboral al que se enfrentarán al graduarse." },
        { titulo: "Visión holística", explicacion: "Permite entender cómo cada pieza (ticket, SLA, KB) encaja en el todo." },
        { titulo: "Portafolio", explicacion: "El proyecto documentado sirve como evidencia de competencia para futuros empleadores." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Coordinar tecnología, procesos y personas es un desafío mayor." },
        { titulo: "Dependencia del grupo", explicacion: "El éxito depende del compromiso de todos los miembros del equipo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Criterios de Evaluación del Proyecto",
      columnas: ["Criterio", "Peso", "Indicador de Excelencia"],
      filas: [
        ["Configuración técnica", "30%", "La herramienta de ticketing está completamente funcional, con flujos y categorías bien definidas"],
        ["Aplicación de procesos ITIL", "30%", "Los tickets siguen el ciclo de vida correcto, con escalamiento y documentación adecuada"],
        ["Habilidades blandas", "20%", "Comunicación clara, profesionalismo y empatía durante la simulación con el usuario"],
        ["Métricas y mejora", "20%", "El reporte final analiza los datos y propone acciones de mejora continua viables"]
      ]
    },
    videos: [
      { titulo: "Cómo montar un Service Desk desde cero con herramientas gratuitas", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v10_1", duracion: "20:30" },
      { titulo: "Diseño de catálogos de servicio y SLAs efectivos", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v10_2", duracion: "16:45" },
      { titulo: "Role-playing: Simulación de incidentes en el Service Desk", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v10_3", duracion: "18:20" },
      { titulo: "Cómo presentar métricas de TI a la gerencia", url: "https://www.youtube.com/watch?v=esp004_3ro_t2_v10_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];