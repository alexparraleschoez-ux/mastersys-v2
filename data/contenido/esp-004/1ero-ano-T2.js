/**
 * ESP-004: Soporte Técnico Informático
 * Nivel: 1ro BTI | Trimestre 2
 * 10 temas de Aplicación de Soporte Técnico, Herramientas y Procedimientos
 */

export const temasEsp004_1ro_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: 'esp-004-1ro-t2-1', modulo: 'esp-004', nivel: '1ro', trimestre: 2, unidad: 2,
    titulo: 'Gestión avanzada de incidencias y sistemas de tickets (ITSM)',
    introduccion: 'Un sistema de tickets bien gestionado es el corazón del soporte técnico. En este tema profundizarás en las mejores prácticas de ITSM (IT Service Management), flujos de trabajo, SLA, métricas clave y herramientas profesionales para gestionar incidencias de forma eficiente y trazable.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Las empresas que implementan ITSM correctamente reducen sus tiempos de resolución en un 40% y aumentan la satisfacción del usuario en un 35%. Un ticket bien gestionado no solo resuelve el problema actual, sino que genera conocimiento para el futuro.' },
    paraQueSirve: '• Comprender los principios de ITSM y su aplicación en soporte técnico\n• Gestionar el ciclo de vida completo de un ticket\n• Calcular y cumplir SLA de respuesta y resolución\n• Utilizar métricas clave (KPIs) para medir la eficiencia del soporte',
    desarrollo: {
      subtemas: [
        { titulo: '1.1 Fundamentos de ITSM (IT Service Management)', contenido: '<p>ITSM es el conjunto de prácticas para diseñar, entregar, gestionar y mejorar los servicios de TI:</p><ul style="padding-left:1.5rem;"><li><strong>ITIL (Information Technology Infrastructure Library):</strong> El marco de mejores prácticas más utilizado a nivel mundial.</li><li><strong>Procesos clave:</strong> Gestión de incidentes, gestión de problemas, gestión de cambios, gestión de configuración (CMDB).</li><li><strong>Objetivo:</strong> Alinear los servicios de TI con las necesidades del negocio.</li></ul>' },
        { titulo: '1.2 Ciclo de vida completo de un ticket', contenido: '<p>Las fases que debe atravesar toda incidencia:</p><ol style="padding-left:1.5rem;"><li><strong>Registro:</strong> Captura de información completa (usuario, descripción, prioridad, categoría).</li><li><strong>Clasificación:</strong> Tipo (hardware/software/red) y prioridad (P1-P4).</li><li><strong>Asignación:</strong> Al técnico o grupo adecuado según especialidad.</li><li><strong>Investigación y diagnóstico:</strong> Análisis de causa raíz.</li><li><strong>Resolución:</strong> Aplicación de la solución.</li><li><strong>Validación:</strong> Confirmación del usuario de que funciona.</li><li><strong>Cierre:</strong> Documentación final y archivo.</li></ol>' },
        { titulo: '1.3 SLA (Service Level Agreement) avanzado', contenido: '<p>Acuerdos de nivel de servicio que definen compromisos medibles:</p><ul style="padding-left:1.5rem;"><li><strong>SLA de respuesta:</strong> Tiempo máximo para tomar el ticket (ej. P1: 15 min, P2: 1 hora, P3: 4 horas, P4: 8 horas).</li><li><strong>SLA de resolución:</strong> Tiempo máximo para resolver (ej. P1: 4 horas, P2: 8 horas, P3: 24 horas, P4: 72 horas).</li><li><strong>SLA de disponibilidad:</strong> Porcentaje de tiempo que el servicio debe estar operativo (ej. 99.9%).</li><li><strong>Penalizaciones:</strong> Consecuencias por incumplimiento (descuentos, revisiones de contrato).</li></ul>' },
        { titulo: '1.4 Métricas clave (KPIs) del soporte', contenido: '<p>Indicadores para medir el desempeño:</p><ul style="padding-left:1.5rem;"><li><strong>MTTR (Mean Time To Resolve):</strong> Tiempo promedio de resolución.</li><li><strong>MTBF (Mean Time Between Failures):</strong> Tiempo promedio entre fallos.</li><li><strong>FCR (First Contact Resolution):</strong> Porcentaje de tickets resueltos en el primer contacto.</li><li><strong>CSAT (Customer Satisfaction):</strong> Satisfacción del usuario (encuestas post-ticket).</li><li><strong>NPS (Net Promoter Score):</strong> Probabilidad de recomendación del servicio.</li><li><strong>Backlog:</strong> Tickets pendientes de resolver.</li></ul>' },
        { titulo: '1.5 Herramientas ITSM profesionales', contenido: '<p>Plataformas líderes en el mercado:</p><ul style="padding-left:1.5rem;"><li><strong>ServiceNow:</strong> La más robusta del mercado enterprise.</li><li><strong>Jira Service Management:</strong> Popular en empresas tecnológicas, integrada con desarrollo.</li><li><strong>Freshservice / Zendesk:</strong> Interfaces amigables, fuertes en automatización.</li><li><strong>GLPI / osTicket:</strong> Open source, ideales para instituciones educativas y PYMES.</li><li><strong>Funciones clave:</strong> Automatización, base de conocimiento, CMDB, portal de autoservicio, reportes.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Estructurado', explicacion: 'Sigue procesos definidos y estandarizados.' },
      { titulo: 'Medible', explicacion: 'Cada aspecto se puede cuantificar y mejorar.' },
      { titulo: 'Trazable', explicacion: 'Todo queda registrado para auditoría y aprendizaje.' },
      { titulo: 'Mejorable', explicacion: 'Se basa en ciclos de mejora continua.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Eficiencia', explicacion: 'Reduce tiempos de resolución y costos operativos.' },
        { titulo: 'Calidad', explicacion: 'Servicio consistente y predecible para los usuarios.' },
        { titulo: 'Mejora continua', explicacion: 'Los datos permiten identificar áreas de oportunidad.' }
      ],
      desventajas: [
        { titulo: 'Curva de aprendizaje', explicacion: 'Implementar ITSM requiere capacitación y cambio cultural.' },
        { titulo: 'Burocracia', explicacion: 'Si se abusa de los procesos, puede ralentizar la atención.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'KPIs clave del soporte técnico',
      columnas: ['KPI', 'Fórmula', 'Objetivo típico', 'Qué mide'],
      filas: [
        ['FCR', '(Tickets resueltos al 1er contacto / Total tickets) x 100', '70-80%', 'Eficiencia del Nivel 1'],
        ['MTTR', 'Suma de tiempos de resolución / Total tickets', 'Según SLA', 'Velocidad de resolución'],
        ['CSAT', 'Promedio de encuestas de satisfacción', '> 4.0/5.0', 'Satisfacción del usuario'],
        ['Backlog', 'Tickets abiertos - Tickets cerrados', 'Tendencia decreciente', 'Carga de trabajo acumulada']
      ]
    },
    videos: [
      { titulo: 'Introducción a ITSM e ITIL 4', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v1_1', duracion: '18:30' },
      { titulo: 'Configuración de SLA en sistemas de tickets', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v1_2', duracion: '16:45' },
      { titulo: 'KPIs esenciales para medir el soporte técnico', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v1_3', duracion: '14:20' },
      { titulo: 'Implementación de GLPI desde cero', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v1_4', duracion: '22:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-2-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: 'esp-004-1ro-t2-2', modulo: 'esp-004', nivel: '1ro', trimestre: 2, unidad: 2,
    titulo: 'Herramientas de soporte remoto profesional',
    introduccion: 'El soporte remoto es la columna vertebral del soporte técnico moderno. Dominar herramientas como TeamViewer, AnyDesk, RDP, SSH y plataformas de gestión remota (RMM) es esencial para resolver incidencias de forma rápida y segura, especialmente en entornos de teletrabajo.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El 75% de las incidencias de software se pueden resolver mediante soporte remoto. Durante la pandemia de 2020, el volumen de soporte remoto creció un 400%, consolidándose como el canal principal de atención técnica.' },
    paraQueSirve: '• Utilizar herramientas de acceso remoto de forma segura y profesional\n• Configurar sesiones remotas con protocolos de seguridad\n• Gestionar múltiples equipos remotamente con plataformas RMM\n• Brindar soporte a usuarios en teletrabajo o sucursales lejanas',
    desarrollo: {
      subtemas: [
        { titulo: '2.1 TeamViewer y AnyDesk: soporte puntual', contenido: '<p>Las herramientas más populares para acceso remoto rápido:</p><ul style="padding-left:1.5rem;"><li><strong>TeamViewer:</strong> Líder del mercado, multiplataforma, con funciones de transferencia de archivos, chat y grabación de sesiones. Versión gratuita para uso personal.</li><li><strong>AnyDesk:</strong> Más ligero y rápido que TeamViewer, con excelente rendimiento en conexiones lentas. Muy popular en empresas.</li><li><strong>Seguridad:</strong> Ambas usan cifrado AES-256 y autenticación de dos factores (2FA).</li><li><strong>Configuración empresarial:</strong> Listas blancas (allowlist), políticas de acceso, integración con Active Directory.</li></ul>' },
        { titulo: '2.2 Escritorio Remoto de Windows (RDP)', contenido: '<p>La solución nativa de Microsoft para acceso remoto:</p><ul style="padding-left:1.5rem;"><li><strong>Protocolo:</strong> RDP (Remote Desktop Protocol), puerto 3389 por defecto.</li><li><strong>Requisitos:</strong> Windows Pro/Enterprise (no disponible en Home), red local o VPN.</li><li><strong>Configuración:</strong> Habilitar en "Configuración > Sistema > Escritorio remoto".</li><li><strong>Seguridad:</strong> Usar NLA (Network Level Authentication), cambiar el puerto por defecto, restringir por firewall.</li><li><strong>Uso empresarial:</strong> Remote Desktop Services (RDS) para múltiples usuarios simultáneos.</li></ul>' },
        { titulo: '2.3 SSH (Secure Shell) para Linux', contenido: '<p>El estándar para administración remota de servidores Linux:</p><ul style="padding-left:1.5rem;"><li><strong>Protocolo:</strong> Cifrado de extremo a extremo, puerto 22 por defecto.</li><li><strong>Cliente:</strong> OpenSSH (nativo en Linux/Mac), PuTTY o Windows Terminal en Windows.</li><li><strong>Comando básico:</strong> <code>ssh usuario@servidor</code></li><li><strong>Autenticación:</strong> Por contraseña o, preferiblemente, por claves SSH (más seguro).</li><li><strong>Seguridad:</strong> Deshabilitar login root, usar claves SSH, cambiar puerto, fail2ban para bloquear intentos fallidos.</li></ul>' },
        { titulo: '2.4 Plataformas RMM (Remote Monitoring and Management)', contenido: '<p>Gestión remota masiva de flotas de equipos:</p><ul style="padding-left:1.5rem;"><li><strong>Qué son:</strong> Plataformas que permiten monitorear, mantener y controlar cientos o miles de equipos desde una consola central.</li><li><strong>Funciones:</strong> Inventario automático, parcheo, alertas, acceso remoto, scripting, gestión de antivirus.</li><li><strong>Ejemplos:</strong> NinjaOne, Datto RMM, ConnectWise Automate, Atera, Syncro.</li><li><strong>Uso:</strong> Ideal para MSPs (Managed Service Providers) y departamentos de TI grandes.</li></ul>' },
        { titulo: '2.5 Seguridad en el acceso remoto', contenido: '<p>Protocolos obligatorios para proteger la organización:</p><ul style="padding-left:1.5rem;"><li><strong>Autenticación multifactor (MFA):</strong> Obligatoria para todas las herramientas remotas expuestas a Internet.</li><li><strong>VPN:</strong> Túnel cifrado para acceder a recursos internos de forma segura.</li><li><strong>Principio de mínimo privilegio:</strong> Cada técnico solo tiene acceso a los equipos que necesita.</li><li><strong>Registro de sesiones:</strong> Todas las sesiones remotas deben quedar grabadas para auditoría.</li><li><strong>Cierre de sesión:</strong> Nunca dejar una herramienta de acceso remoto abierta y sin supervisión.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Inmediato', explicacion: 'Resolución en minutos sin desplazamiento.' },
      { titulo: 'Seguro', explicacion: 'Cifrado de extremo a extremo en todas las sesiones.' },
      { titulo: 'Escalable', explicacion: 'Un técnico puede atender múltiples usuarios simultáneamente.' },
      { titulo: 'Flexible', explicacion: 'Soporte desde cualquier lugar con conexión a Internet.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Eficiencia', explicacion: 'Reduce tiempos de resolución y costos de desplazamiento.' },
        { titulo: 'Disponibilidad', explicacion: 'Soporte 24/7 sin limitaciones geográficas.' },
        { titulo: 'Documentación', explicacion: 'Las sesiones pueden grabarse para capacitación y auditoría.' }
      ],
      desventajas: [
        { titulo: 'Dependencia de red', explicacion: 'Sin Internet no hay soporte remoto.' },
        { titulo: 'Riesgo de seguridad', explicacion: 'Mal configurado, es una puerta de entrada para atacantes.' },
        { titulo: 'Limitación física', explicacion: 'No sirve para fallos de hardware o problemas de energía.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Herramientas de soporte remoto',
      columnas: ['Herramienta', 'Tipo', 'Ideal para', 'Seguridad'],
      filas: [
        ['TeamViewer', 'Comercial', 'Soporte puntual a usuarios externos', 'Alta (con 2FA)'],
        ['AnyDesk', 'Comercial', 'Soporte rápido y ligero', 'Alta (con 2FA)'],
        ['RDP', 'Nativo Windows', 'Acceso a PCs corporativas en LAN/VPN', 'Muy alta (con NLA)'],
        ['SSH', 'Open source', 'Administración de servidores Linux', 'Muy alta (con claves)'],
        ['NinjaOne/RMM', 'Comercial', 'Gestión masiva de flotas de equipos', 'Enterprise']
      ]
    },
    videos: [
      { titulo: 'Configuración segura de TeamViewer para empresas', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v2_1', duracion: '16:30' },
      { titulo: 'Habilitar y asegurar RDP en Windows 10/11', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v2_2', duracion: '14:45' },
      { titulo: 'SSH: acceso remoto seguro a servidores Linux', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v2_3', duracion: '18:20' },
      { titulo: 'Introducción a plataformas RMM', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v2_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-2-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: 'esp-004-1ro-t2-3', modulo: 'esp-004', nivel: '1ro', trimestre: 2, unidad: 2,
    titulo: 'Soporte técnico a sistemas operativos Windows',
    introduccion: 'Windows es el sistema operativo más utilizado en entornos corporativos. El técnico de soporte debe dominar su instalación, configuración, mantenimiento y troubleshooting para resolver el 80% de las incidencias de software en una organización.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Windows 10/11 tiene más de 1,400 millones de dispositivos activos en el mundo. En empresas, el 90% de las PCs corren Windows, lo que lo convierte en la plataforma más crítica para el soporte técnico.' },
    paraQueSirve: '• Instalar y configurar Windows 10/11 de forma profesional\n• Gestionar actualizaciones, drivers y componentes del sistema\n• Diagnosticar y resolver problemas comunes de Windows\n• Optimizar el rendimiento y la seguridad del sistema',
    desarrollo: {
      subtemas: [
        { titulo: '3.1 Instalación limpia de Windows 10/11', contenido: '<p>Procedimiento profesional de instalación:</p><ol style="padding-left:1.5rem;"><li><strong>Requisitos:</strong> Verificar hardware compatible (TPM 2.0 para Windows 11, 4GB RAM, 64GB disco).</li><li><strong>Medio de instalación:</strong> USB booteable creado con Media Creation Tool de Microsoft.</li><li><strong>BIOS/UEFI:</strong> Configurar arranque desde USB, habilitar TPM y Secure Boot.</li><li><strong>Particionado:</strong> Eliminar particiones antiguas, crear nueva partición primaria.</li><li><strong>Instalación:</strong> Seguir el asistente, seleccionar edición (Pro/Enterprise), ingresar clave de producto.</li><li><strong>Configuración inicial:</strong> Cuenta de usuario, red, privacidad, actualizaciones.</li></ol>' },
        { titulo: '3.2 Gestión de drivers y dispositivos', contenido: '<p>Los controladores son el puente entre el hardware y el SO:</p><ul style="padding-left:1.5rem;"><li><strong>Administrador de dispositivos:</strong> <code>devmgmt.msc</code> para ver, actualizar, deshabilitar o desinstalar drivers.</li><li><strong>Windows Update:</strong> Fuente principal de drivers certificados. Siempre preferir drivers de Windows Update sobre terceros.</li><li><strong>Drivers del fabricante:</strong> Para GPUs (NVIDIA/AMD), chipsets y componentes específicos, descargar del sitio oficial.</li><li><strong>Rollback:</strong> Si un driver nuevo causa problemas, revertir a la versión anterior desde "Propiedades > Controlador > Revertir".</li></ul>' },
        { titulo: '3.3 Actualizaciones de Windows', contenido: '<p>Mantener el sistema al día es crítico para seguridad y estabilidad:</p><ul style="padding-left:1.5rem;"><li><strong>Windows Update:</strong> Actualizaciones de seguridad (Patch Tuesday, segundo martes de cada mes), acumulativas, de características.</li><li><strong>WSUS (Windows Server Update Services):</strong> Para empresas, permite controlar qué actualizaciones se instalan y cuándo.</li><li><strong>Problemas comunes:</strong> Actualizaciones fallidas (usar el Solucionador de problemas de Windows Update), conflictos de drivers, espacio en disco insuficiente.</li><li><strong>Mejores prácticas:</strong> Programar reinicios fuera de horario laboral, probar actualizaciones en un grupo piloto antes de desplegar masivamente.</li></ul>' },
        { titulo: '3.4 Herramientas de diagnóstico y reparación', contenido: '<p>Utilidades integradas para troubleshooting:</p><ul style="padding-left:1.5rem;"><li><strong>sfc /scannow:</strong> Escanea y repara archivos de sistema corruptos.</li><li><strong>DISM:</strong> <code>DISM /Online /Cleanup-Image /RestoreHealth</code> repara la imagen de Windows.</li><li><strong>chkdsk:</strong> <code>chkdsk C: /f /r</code> verifica y repara errores del disco.</li><li><strong>Visor de Eventos:</strong> <code>eventvwr.msc</code> para revisar logs de errores del sistema.</li><li><strong>Monitor de confiabilidad:</strong> Vista gráfica de eventos críticos y advertencias.</li></ul>' },
        { titulo: '3.5 Optimización y mantenimiento', contenido: '<p>Mantener Windows rápido y estable:</p><ul style="padding-left:1.5rem;"><li><strong>Liberador de espacio en disco:</strong> Eliminar archivos temporales, caché de Windows Update, papelera.</li><li><strong>Desfragmentación (HDD) / TRIM (SSD):</strong> Optimizar el rendimiento del almacenamiento.</li><li><strong>Programas de inicio:</strong> Deshabilitar apps innecesarias en el Administrador de Tareas > Inicio.</li><li><strong>Antivirus:</strong> Windows Defender es suficiente para la mayoría de usuarios; mantenerlo actualizado.</li><li><strong>Restauración del sistema:</strong> Crear puntos de restauración antes de cambios importantes.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Dominante', explicacion: 'El SO más usado en empresas a nivel mundial.' },
      { titulo: 'Integrado', explicacion: 'Múltiples herramientas nativas de diagnóstico.' },
      { titulo: 'Actualizable', explicacion: 'Recibe parches de seguridad mensuales.' },
      { titulo: 'Compatible', explicacion: 'Soporta la mayoría de hardware y software del mercado.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Soporte masivo', explicacion: 'Amplia documentación y comunidad de soporte.' },
        { titulo: 'Facilidad de uso', explicacion: 'Interfaz gráfica intuitiva para usuarios finales.' },
        { titulo: 'Integración', explicacion: 'Nativo con Active Directory y Microsoft 365.' }
      ],
      desventajas: [
        { titulo: 'Recursos', explicacion: 'Requiere hardware relativamente potente.' },
        { titulo: 'Actualizaciones forzadas', explicacion: 'A veces causan inestabilidad o reinicios inesperados.' },
        { titulo: 'Vulnerabilidad', explicacion: 'Al ser el más usado, es el principal objetivo de malware.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Windows 10 vs. Windows 11',
      columnas: ['Característica', 'Windows 10', 'Windows 11'],
      filas: [
        ['Requisitos de hardware', 'Menos exigentes', 'TPM 2.0, CPU 8ª gen+'],
        ['Interfaz', 'Menú Inicio clásico', 'Menú Inicio centrado, diseño moderno'],
        ['Soporte', 'Hasta octubre 2025', 'Soporte extendido'],
        ['Rendimiento', 'Estable y probado', 'Mejor gestión de recursos en hardware nuevo'],
        ['Gaming', 'Bueno', 'Optimizado (Auto HDR, DirectStorage)']
      ]
    },
    videos: [
      { titulo: 'Instalación limpia de Windows 11 paso a paso', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v3_1', duracion: '20:30' },
      { titulo: 'Gestión de drivers en Windows 10/11', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v3_2', duracion: '16:45' },
      { titulo: 'Herramientas de diagnóstico y reparación de Windows', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v3_3', duracion: '18:20' },
      { titulo: 'Optimización de Windows para máximo rendimiento', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v3_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: 'esp-004-1ro-t2-4', modulo: 'esp-004', nivel: '1ro', trimestre: 2, unidad: 2,
    titulo: 'Soporte técnico a sistemas operativos Linux básico',
    introduccion: 'Linux es el sistema operativo que impulsa servidores, la nube y dispositivos embebidos. Aunque menos común en escritorios corporativos, todo técnico de soporte debe conocer sus fundamentos para administrar servidores, resolver problemas de infraestructura y comprender el mundo del código abierto.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Más del 90% de la nube pública (AWS, Azure, Google Cloud) corre sobre Linux. Android, el sistema operativo móvil más usado del mundo, está basado en Linux. El 100% de las 500 supercomputadoras más potentes del mundo usan Linux.' },
    paraQueSirve: '• Comprender la arquitectura y filosofía de Linux\n• Navegar y gestionar archivos desde la terminal\n• Instalar y desinstalar software con gestores de paquetes\n• Realizar tareas básicas de administración y troubleshooting',
    desarrollo: {
      subtemas: [
        { titulo: '4.1 Filosofía y distribuciones de Linux', contenido: '<p>Linux no es un solo sistema operativo, sino una familia:</p><ul style="padding-left:1.5rem;"><li><strong>Kernel:</strong> El núcleo del sistema, creado por Linus Torvalds en 1991.</li><li><strong>Distribuciones (distros):</strong> Combinaciones del kernel con herramientas y software específico.</li><li><strong>Para servidores:</strong> Ubuntu Server, Debian, CentOS/RHEL, Rocky Linux.</li><li><strong>Para escritorio:</strong> Ubuntu, Linux Mint, Fedora, Pop!_OS.</li><li><strong>Para empresas:</strong> Red Hat Enterprise Linux (RHEL), SUSE Linux Enterprise.</li></ul>' },
        { titulo: '4.2 La terminal: tu mejor amiga', contenido: '<p>En Linux, la línea de comandos es más poderosa que la interfaz gráfica:</p><ul style="padding-left:1.5rem;"><li><strong>Shell:</strong> El intérprete de comandos (Bash es el más común).</li><li><strong>Prompt:</strong> <code>usuario@servidor:~$</code> (usuario, host, directorio actual, tipo de usuario).</li><li><strong>Ventajas:</strong> Automatización, scripting, acceso remoto (SSH), menos recursos.</li><li><strong>Comandos básicos:</strong> <code>ls</code>, <code>cd</code>, <code>pwd</code>, <code>mkdir</code>, <code>rm</code>, <code>cp</code>, <code>mv</code>, <code>cat</code>, <code>less</code>.</li></ul>' },
        { titulo: '4.3 Sistema de archivos y permisos', contenido: '<p>En Linux, todo es un archivo:</p><ul style="padding-left:1.5rem;"><li><strong>Estructura:</strong> <code>/</code> (raíz), <code>/home</code> (usuarios), <code>/etc</code> (configuración), <code>/var/log</code> (logs), <code>/usr</code> (programas), <code>/tmp</code> (temporales).</li><li><strong>Permisos:</strong> Lectura (r), escritura (w), ejecución (x) para propietario, grupo y otros.</li><li><strong>Comandos:</strong> <code>chmod</code> (cambiar permisos), <code>chown</code> (cambiar propietario).</li><li><strong>Ejemplo:</strong> <code>chmod 755 archivo.sh</code> (propietario: rwx, grupo: r-x, otros: r-x).</li></ul>' },
        { titulo: '4.4 Gestión de software con paquetes', contenido: '<p>Linux usa repositorios y gestores de paquetes:</p><ul style="padding-left:1.5rem;"><li><strong>Debian/Ubuntu (APT):</strong> <code>sudo apt update</code>, <code>sudo apt install paquete</code>, <code>sudo apt remove paquete</code>.</li><li><strong>RHEL/CentOS (DNF/YUM):</strong> <code>sudo dnf install paquete</code>, <code>sudo dnf remove paquete</code>.</li><li><strong>Ventajas:</strong> Actualizaciones centralizadas, dependencias automáticas, seguridad verificada.</li><li><strong>Flatpak/Snap:</strong> Paquetes universales que funcionan en cualquier distro.</li></ul>' },
        { titulo: '4.5 Troubleshooting básico en Linux', contenido: '<p>Comandos esenciales para diagnosticar problemas:</p><ul style="padding-left:1.5rem;"><li><strong>Uso de recursos:</strong> <code>top</code>, <code>htop</code>, <code>df -h</code> (disco), <code>free -h</code> (RAM).</li><li><strong>Red:</strong> <code>ip a</code>, <code>ping</code>, <code>traceroute</code>, <code>ss -tuln</code> (puertos).</li><li><strong>Logs:</strong> <code>journalctl -xe</code>, <code>tail -f /var/log/syslog</code>.</li><li><strong>Procesos:</strong> <code>ps aux</code>, <code>kill PID</code>, <code>systemctl status servicio</code>.</li><li><strong>Usuarios:</strong> <code>who</code>, <code>last</code>, <code>sudo</code>.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Open source', explicacion: 'Código abierto, libre de licencias costosas.' },
      { titulo: 'Estable', explicacion: 'Servidores Linux pueden operar años sin reiniciar.' },
      { titulo: 'Seguro', explicacion: 'Menos vulnerable a malware que Windows.' },
      { titulo: 'Flexible', explicacion: 'Se adapta a cualquier necesidad o hardware.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Costo', explicacion: 'Gratuito en la mayoría de distribuciones.' },
        { titulo: 'Rendimiento', explicacion: 'Muy eficiente en recursos de hardware.' },
        { titulo: 'Comunidad', explicacion: 'Soporte masivo de desarrolladores y usuarios.' }
      ],
      desventajas: [
        { titulo: 'Curva de aprendizaje', explicacion: 'Requiere familiaridad con la terminal.' },
        { titulo: 'Compatibilidad', explicacion: 'Algunos software comerciales solo existen para Windows.' },
        { titulo: 'Fragmentación', explicacion: 'Muchas distribuciones pueden confundir a principiantes.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Comandos Windows vs. Linux',
      columnas: ['Acción', 'Windows (CMD/PowerShell)', 'Linux (Bash)'],
      filas: [
        ['Listar archivos', 'dir', 'ls'],
        ['Cambiar directorio', 'cd', 'cd'],
        ['Crear carpeta', 'mkdir', 'mkdir'],
        ['Borrar archivo', 'del', 'rm'],
        ['Copiar archivo', 'copy', 'cp'],
        ['Ver contenido', 'type', 'cat'],
        ['Buscar texto', 'findstr', 'grep'],
        ['Información de red', 'ipconfig', 'ip a'],
        ['Procesos activos', 'tasklist', 'ps aux']
      ]
    },
    videos: [
      { titulo: 'Introducción a Linux para principiantes', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v4_1', duracion: '22:30' },
      { titulo: 'Comandos esenciales de la terminal Linux', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v4_2', duracion: '20:45' },
      { titulo: 'Gestión de paquetes en Ubuntu y CentOS', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v4_3', duracion: '16:20' },
      { titulo: 'Troubleshooting básico en Linux', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v4_4', duracion: '18:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: 'esp-004-1ro-t2-5', modulo: 'esp-004', nivel: '1ro', trimestre: 2, unidad: 2,
    titulo: 'Gestión de usuarios y permisos en Windows',
    introduccion: 'La gestión de identidades es fundamental en cualquier organización. Saber crear, configurar y administrar cuentas de usuario, grupos y permisos es una competencia esencial del técnico de soporte, especialmente en entornos corporativos con Active Directory.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El 80% de las brechas de seguridad en empresas se originan por credenciales débiles, compartidas o cuentas de ex-empleados que nunca fueron desactivadas. Una gestión rigurosa de usuarios es la primera línea de defensa contra ciberataques.' },
    paraQueSirve: '• Crear y gestionar cuentas de usuario locales y de dominio\n• Configurar grupos y permisos de acceso a recursos\n• Implementar políticas de contraseñas seguras\n• Aplicar el principio de mínimo privilegio',
    desarrollo: {
      subtemas: [
        { titulo: '5.1 Cuentas de usuario: locales vs. de dominio', contenido: '<p>Dos tipos principales de cuentas en entornos corporativos:</p><ul style="padding-left:1.5rem;"><li><strong>Cuenta local:</strong> Existe solo en un equipo específico. Útil para PCs independientes o emergencias.</li><li><strong>Cuenta de dominio (Active Directory):</strong> Centralizada en un servidor. El usuario puede iniciar sesión en cualquier equipo de la red con las mismas credenciales.</li><li><strong>Cuentas de servicio:</strong> Cuentas especiales para ejecutar aplicaciones o servicios, no para personas.</li><li><strong>Cuenta de invitado:</strong> Acceso limitado y temporal, generalmente deshabilitada por seguridad.</li></ul>' },
        { titulo: '5.2 Grupos y permisos', contenido: '<p>En lugar de asignar permisos usuario por usuario, se usan grupos:</p><ul style="padding-left:1.5rem;"><li><strong>Grupos de seguridad:</strong> Definen qué recursos puede acceder un conjunto de usuarios (ej. "Grupo Contabilidad" tiene acceso a la carpeta de Finanzas).</li><li><strong>Grupos de distribución:</strong> Solo para envío de correos, no otorgan permisos.</li><li><strong>Grupos integrados:</strong> Administradores, Usuarios, Invitados, Operadores de backup.</li><li><strong>Herencia de permisos:</strong> Los permisos de una carpeta se transmiten a sus subcarpetas, salvo que se rompa la herencia.</li></ul>' },
        { titulo: '5.3 Políticas de contraseñas', contenido: '<p>Reglas para fortalecer la seguridad de las cuentas:</p><ul style="padding-left:1.5rem;"><li><strong>Longitud mínima:</strong> Al menos 12 caracteres (recomendación actual de NIST).</li><li><strong>Complejidad:</strong> Combinar mayúsculas, minúsculas, números y símbolos.</li><li><strong>Historial:</strong> No permitir reutilizar las últimas 5 contraseñas.</li><li><strong>Caducidad:</strong> Forzar el cambio cada 90 días (aunque NIST recomienda no caducar si no hay sospecha de compromiso).</li><li><strong>Bloqueo:</strong> Bloquear la cuenta tras 5 intentos fallidos consecutivos.</li><li><strong>Autenticación multifactor (MFA):</strong> Obligatoria para cuentas privilegiadas y acceso remoto.</li></ul>' },
        { titulo: '5.4 El principio de mínimo privilegio', contenido: '<p>Cada usuario debe tener solo los permisos necesarios para su trabajo:</p><ul style="padding-left:1.5rem;"><li><strong>Ejemplo 1:</strong> Un contador no necesita permisos de administrador en su PC.</li><li><strong>Ejemplo 2:</strong> Un pasante no debe tener acceso a la carpeta de nóminas.</li><li><strong>Beneficio:</strong> Reduce el daño en caso de que la cuenta sea comprometida.</li><li><strong>Implementación:</strong> Usar grupos de seguridad, revisar permisos periódicamente, aplicar "need to know".</li></ul>' },
        { titulo: '5.5 Ciclo de vida de una cuenta de usuario', contenido: '<p>Las cuentas pasan por estados que el soporte debe gestionar:</p><ol style="padding-left:1.5rem;"><li><strong>Alta (Onboarding):</strong> Creación de la cuenta con permisos según el rol, asignación de equipos y accesos.</li><li><strong>Modificación:</strong> Cambios de permisos por cambio de puesto, departamento o responsabilidades.</li><li><strong>Bloqueo temporal:</strong> Por vacaciones, licencia médica o investigación de seguridad.</li><li><strong>Baja (Offboarding):</strong> Desactivación inmediata al salir de la empresa (¡crítico!). No borrar, solo desactivar para mantener historial.</li><li><strong>Auditoría:</strong> Revisión periódica (trimestral) de cuentas activas y sus permisos.</li></ol>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Centralizada', explicacion: 'Gestión unificada desde Active Directory o similar.' },
      { titulo: 'Segura', explicacion: 'Basada en autenticación y autorización robustas.' },
      { titulo: 'Auditable', explicacion: 'Cada cambio queda registrado en logs.' },
      { titulo: 'Escalable', explicacion: 'Funciona igual para 10 o 10,000 usuarios.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Seguridad', explicacion: 'Control granular sobre quién accede a qué.' },
        { titulo: 'Eficiencia', explicacion: 'Los grupos simplifican la administración masiva.' },
        { titulo: 'Cumplimiento', explicacion: 'Satisface requisitos de auditorías y normativas.' }
      ],
      desventajas: [
        { titulo: 'Complejidad', explicacion: 'Requiere planificación y documentación.' },
        { titulo: 'Riesgo de error', explicacion: 'Un permiso mal asignado puede exponer datos sensibles.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Cuenta Local vs. Cuenta de Dominio',
      columnas: ['Característica', 'Cuenta Local', 'Cuenta de Dominio (AD)'],
      filas: [
        ['Alcance', 'Un solo equipo', 'Toda la red corporativa'],
        ['Administración', 'Manual en cada equipo', 'Centralizada en el servidor'],
        ['Perfil móvil', 'No', 'Sí (el perfil sigue al usuario)'],
        ['Políticas de grupo', 'No aplica', 'Se pueden aplicar GPOs'],
        ['Ideal para', 'Hogar, PCs aisladas', 'Empresas, instituciones']
      ]
    },
    videos: [
      { titulo: 'Gestión de usuarios en Active Directory', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v5_1', duracion: '18:30' },
      { titulo: 'Políticas de contraseñas y seguridad', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v5_2', duracion: '14:45' },
      { titulo: 'Grupos y permisos en Windows Server', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v5_3', duracion: '16:20' },
      { titulo: 'Ciclo de vida de una cuenta de usuario', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v5_4', duracion: '12:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-2-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: 'esp-004-1ro-t2-6', modulo: 'esp-004', nivel: '1ro', trimestre: 2, unidad: 2,
    titulo: 'Soporte a aplicaciones de oficina y productividad',
    introduccion: 'Las aplicaciones de oficina son las herramientas más utilizadas por los usuarios en su día a día. Dominar el soporte a Microsoft 365, Google Workspace y otras suites de productividad es esencial para resolver el 70% de los tickets de software en cualquier organización.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Microsoft 365 tiene más de 345 millones de suscriptores pagos en el mundo. En muchas empresas, el 70% de los tickets de soporte están relacionados con Office 365 (Outlook, Teams, OneDrive, SharePoint).' },
    paraQueSirve: '• Instalar y configurar suites ofimáticas (Microsoft 365, Google Workspace)\n• Dar soporte a Outlook, Teams, OneDrive y aplicaciones similares\n• Resolver problemas comunes de compatibilidad y rendimiento\n• Gestionar licencias y actualizaciones de software',
    desarrollo: {
      subtemas: [
        { titulo: '6.1 Microsoft 365 (Office 365)', contenido: '<p>La suite más usada en empresas:</p><ul style="padding-left:1.5rem;"><li><strong>Aplicaciones de escritorio:</strong> Word, Excel, PowerPoint, Outlook, OneNote, Access (solo Windows).</li><li><strong>Servicios en la nube:</strong> Exchange Online (correo), Teams (colaboración), SharePoint (documentos), OneDrive (almacenamiento personal).</li><li><strong>Licenciamiento:</strong> Por usuario/mes. Planes: Business Basic, Business Standard, E3, E5.</li><li><strong>Instalación:</strong> Desde office.com con la cuenta corporativa. Máximo 5 dispositivos por usuario.</li></ul>' },
        { titulo: '6.2 Problemas comunes con Outlook', contenido: '<p>Los tickets más frecuentes de soporte:</p><ul style="padding-left:1.5rem;"><li><strong>Perfil dañado:</strong> Se recrea desde "Panel de Control > Mail > Mostrar perfiles".</li><li><strong>Archivo PST/OST muy grande:</strong> Se compacta o se archiva correo antiguo.</li><li><strong>No envía/recibe:</strong> Verificar conexión, modo caché, y reglas de Outlook.</li><li><strong>Calendario no se sincroniza:</strong> Reparar la cuenta o recrear el perfil.</li><li><strong>Adjuntos no se abren:</strong> Verificar permisos y espacio en disco.</li></ul>' },
        { titulo: '6.3 Microsoft Teams y colaboración', contenido: '<p>La herramienta central de comunicación moderna:</p><ul style="padding-left:1.5rem;"><li><strong>Problemas de audio/video:</strong> Verificar permisos del navegador o app, seleccionar dispositivo correcto.</li><li><strong>No se puede unir a una reunión:</strong> Verificar licencia, zona horaria, y que el organizador no haya restringido el acceso.</li><li><strong>Archivos no se sincronizan:</strong> Revisar OneDrive/SharePoint, espacio disponible y permisos.</li><li><strong>Estado "Siempre en reunión":</strong> Limpiar caché de Teams.</li></ul>' },
        { titulo: '6.4 Google Workspace', contenido: '<p>La alternativa de Google a Microsoft 365:</p><ul style="padding-left:1.5rem;"><li><strong>Aplicaciones:</strong> Gmail, Google Docs, Sheets, Slides, Drive, Meet, Chat.</li><li><strong>Ventajas:</strong> Colaboración en tiempo real, acceso desde cualquier dispositivo, menor costo.</li><li><strong>Desventajas:</strong> Menos funciones avanzadas que Office, dependencia total de Internet.</li><li><strong>Soporte común:</strong> Problemas de sincronización de Drive, permisos de compartición, configuración de Gmail.</li></ul>' },
        { titulo: '6.5 Gestión de licencias y software', contenido: '<p>Cumplimiento legal y optimización de costos:</p><ul style="padding-left:1.5rem;"><li><strong>Inventario:</strong> Mantener un registro de qué software está instalado en cada equipo.</li><li><strong>Cumplimiento:</strong> Asegurar que cada instalación tenga su licencia válida (auditorías de Microsoft, Adobe, etc. pueden ser costosas).</li><li><strong>Optimización:</strong> Desinstalar software no usado para liberar licencias.</li><li><strong>Software libre:</strong> Promover alternativas como LibreOffice, GIMP, 7-Zip para reducir costos.</li><li><strong>Actualizaciones:</strong> Mantener todo el software actualizado para seguridad y compatibilidad.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Crítico', explicacion: 'Sin estas apps, la empresa no opera.' },
      { titulo: 'En la nube', explicacion: 'La mayoría son servicios SaaS modernos.' },
      { titulo: 'Multidispositivo', explicacion: 'Se usan en PC, móvil y web.' },
      { titulo: 'Colaborativo', explicacion: 'Diseñadas para trabajo en equipo.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Productividad', explicacion: 'Herramientas potentes para el trabajo diario.' },
        { titulo: 'Colaboración', explicacion: 'Permiten trabajo remoto y en equipo.' },
        { titulo: 'Actualización constante', explicacion: 'Mejoras y seguridad automáticas en la nube.' }
      ],
      desventajas: [
        { titulo: 'Costo', explicacion: 'Licencias recurrentes por usuario.' },
        { titulo: 'Dependencia de Internet', explicacion: 'Sin conexión, muchas funciones no operan.' },
        { titulo: 'Curva de aprendizaje', explicacion: 'Los usuarios necesitan capacitación constante.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Microsoft 365 vs. Google Workspace',
      columnas: ['Característica', 'Microsoft 365', 'Google Workspace'],
      filas: [
        ['Correo', 'Outlook / Exchange', 'Gmail'],
        ['Documentos', 'Word, Excel, PowerPoint', 'Docs, Sheets, Slides'],
        ['Almacenamiento', 'OneDrive / SharePoint', 'Google Drive'],
        ['Colaboración', 'Teams', 'Meet / Chat'],
        ['Enfoque', 'Empresas tradicionales', 'Startups y empresas modernas']
      ]
    },
    videos: [
      { titulo: 'Instalación y activación de Microsoft 365', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v6_1', duracion: '16:30' },
      { titulo: 'Reparación de perfiles de Outlook', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v6_2', duracion: '14:45' },
      { titulo: 'Soporte básico a Microsoft Teams', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v6_3', duracion: '12:20' },
      { titulo: 'Gestión de licencias de software empresarial', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v6_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-2-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: 'esp-004-1ro-t2-7', modulo: 'esp-004', nivel: '1ro', trimestre: 2, unidad: 2,
    titulo: 'Mantenimiento preventivo de software y optimización',
    introduccion: 'El mantenimiento preventivo de software es tan importante como el de hardware. Mantener los sistemas operativos y aplicaciones actualizados, limpios y optimizados previene el 80% de las incidencias de soporte y extiende la vida útil de los equipos.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El 60% de los problemas de rendimiento en PCs se deben a software: demasiados programas en inicio, disco lleno, malware o falta de actualizaciones. Un mantenimiento preventivo regular puede duplicar la vida útil de un equipo.' },
    paraQueSirve: '• Implementar rutinas de mantenimiento preventivo de software\n• Optimizar el rendimiento de equipos de usuarios\n• Gestionar actualizaciones y parches de seguridad\n• Prevenir problemas antes de que ocurran',
    desarrollo: {
      subtemas: [
        { titulo: '7.1 Actualizaciones de software y seguridad', contenido: '<p>Mantener todo al día es la medida de seguridad más efectiva:</p><ul style="padding-left:1.5rem;"><li><strong>Windows Update:</strong> Actualizaciones automáticas de Windows y Microsoft Office.</li><li><strong>Aplicaciones de terceros:</strong> Adobe, Java, navegadores. Usar herramientas como Ninite o Patch My PC.</li><li><strong>Drivers:</strong> Actualizar solo cuando sea necesario (ej. GPUs para gaming o diseño).</li><li><strong>Firmware:</strong> Actualizaciones de BIOS/UEFI, solo si hay un problema específico que resuelva.</li><li><strong>Automatización:</strong> Configurar actualizaciones automáticas para reducir la carga de soporte.</li></ul>' },
        { titulo: '7.2 Limpieza y optimización del sistema', contenido: '<p>Tareas regulares para mantener el equipo rápido:</p><ul style="padding-left:1.5rem;"><li><strong>Archivos temporales:</strong> Limpiar carpetas Temp, caché de navegadores, papelera de reciclaje.</li><li><strong>Programas de inicio:</strong> Deshabilitar apps innecesarias en el Administrador de Tareas > Inicio.</li><li><strong>Desinstalación:</strong> Eliminar software no usado para liberar espacio y recursos.</li><li><strong>Desfragmentación (HDD):</strong> Solo para discos duros mecánicos. No desfragmentar SSDs.</li><li><strong>TRIM (SSD):</strong> Habilitado por defecto en Windows, mantiene el rendimiento del SSD.</li></ul>' },
        { titulo: '7.3 Gestión de antivirus y seguridad', contenido: '<p>Protección contra malware y amenazas:</p><ul style="padding-left:1.5rem;"><li><strong>Windows Defender:</strong> Suficiente para la mayoría de usuarios. Mantener actualizado.</li><li><strong>Antivirus de terceros:</strong> Solo si hay requisitos específicos de la empresa. Evitar múltiples antivirus simultáneos.</li><li><strong>Escaneos programados:</strong> Configurar escaneos completos semanales fuera de horario laboral.</li><li><strong>Exclusiones:</strong> Excluir carpetas de desarrollo o bases de datos de escaneos en tiempo real para mejorar rendimiento.</li><li><strong>Firewall:</strong> Mantener activo el firewall de Windows o corporativo.</li></ul>' },
        { titulo: '7.4 Respaldos y recuperación', contenido: '<p>Proteger los datos del usuario:</p><ul style="padding-left:1.5rem;"><li><strong>OneDrive/Google Drive:</strong> Sincronización automática de carpetas importantes.</li><li><strong>Historial de archivos (Windows):</strong> Respaldos automáticos de versiones anteriores.</li><li><strong>Regla 3-2-1:</strong> 3 copias, 2 medios diferentes, 1 copia fuera del sitio.</li><li><strong>Pruebas de restauración:</strong> Verificar periódicamente que los respaldos se pueden restaurar.</li><li><strong>Educación al usuario:</strong> Enseñar a guardar archivos en la nube, no en el escritorio local.</li></ul>' },
        { titulo: '7.5 Plan de mantenimiento preventivo', contenido: '<p>Rutina recomendada para cada equipo:</p><ul style="padding-left:1.5rem;"><li><strong>Diario:</strong> Actualizaciones automáticas, escaneo de antivirus en tiempo real.</li><li><strong>Semanal:</strong> Limpieza de archivos temporales, escaneo completo de antivirus.</li><li><strong>Mensual:</strong> Revisión de programas de inicio, desinstalación de software no usado, verificación de respaldos.</li><li><strong>Trimestral:</strong> Actualización de drivers críticos, revisión de políticas de seguridad, auditoría de licencias.</li><li><strong>Anual:</strong> Reinstalación limpia del SO si el equipo tiene más de 3 años, revisión de hardware.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Preventivo', explicacion: 'Evita problemas antes de que ocurran.' },
      { titulo: 'Programado', explicacion: 'Se ejecuta en intervalos regulares.' },
      { titulo: 'Automatizable', explicacion: 'La mayoría de tareas se pueden automatizar.' },
      { titulo: 'Documentado', explicacion: 'Cada mantenimiento debe quedar registrado.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Rendimiento', explicacion: 'Equipos más rápidos y estables.' },
        { titulo: 'Seguridad', explicacion: 'Menos vulnerable a malware y exploits.' },
        { titulo: 'Vida útil', explicacion: 'Prolonga la vida del equipo y retrasa la renovación.' }
      ],
      desventajas: [
        { titulo: 'Tiempo', explicacion: 'Requiere dedicación regular del técnico o usuario.' },
        { titulo: 'Interrupciones', explicacion: 'Algunas actualizaciones requieren reinicios.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Mantenimiento preventivo vs. correctivo',
      columnas: ['Aspecto', 'Preventivo', 'Correctivo'],
      filas: [
        ['Cuándo se hace', 'Antes de que falle', 'Después de que falla'],
        ['Costo', 'Bajo (planificado)', 'Alto (urgente)'],
        ['Impacto', 'Mínimo (programado)', 'Alto (interrumpe trabajo)'],
        ['Ejemplo', 'Actualizar antivirus', 'Eliminar ransomware'],
        ['Frecuencia', 'Regular (semanal/mensual)', 'Irregular (cuando falla)']
      ]
    },
    videos: [
      { titulo: 'Mantenimiento preventivo de Windows 10/11', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v7_1', duracion: '18:30' },
      { titulo: 'Optimización de rendimiento en PCs', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v7_2', duracion: '16:45' },
      { titulo: 'Gestión de actualizaciones en empresas', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v7_3', duracion: '14:20' },
      { titulo: 'Estrategias de respaldo para usuarios', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v7_4', duracion: '12:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-2-tema7', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: 'esp-004-1ro-t2-8', modulo: 'esp-004', nivel: '1ro', trimestre: 2, unidad: 2,
    titulo: 'Diagnóstico y resolución de problemas de red básica',
    introduccion: 'La conectividad es esencial para el trabajo moderno. El técnico de soporte debe ser capaz de diagnosticar y resolver problemas básicos de red, desde la configuración IP hasta el acceso a Internet, utilizando herramientas de diagnóstico integradas en el sistema operativo.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El 70% de los tickets de soporte de red se resuelven verificando la configuración IP del cliente: dirección correcta, máscara adecuada, gateway reachable y DNS funcional. Dominar estos conceptos básicos resuelve la mayoría de problemas.' },
    paraQueSirve: '• Diagnosticar problemas de conectividad de red\n• Configurar direcciones IP, DNS y gateway\n• Utilizar herramientas de diagnóstico (ping, tracert, ipconfig)\n• Resolver problemas comunes de WiFi y red cableada',
    desarrollo: {
      subtemas: [
        { titulo: '8.1 Conceptos básicos de red para soporte', contenido: '<p>Lo que todo técnico de soporte debe saber:</p><ul style="padding-left:1.5rem;"><li><strong>Dirección IP:</strong> Identificador único del equipo en la red (ej. 192.168.1.10).</li><li><strong>Máscara de subred:</strong> Define qué parte de la IP es red y qué parte es host (ej. 255.255.255.0).</li><li><strong>Gateway (Puerta de enlace):</strong> El router que conecta la red local con Internet (ej. 192.168.1.1).</li><li><strong>DNS:</strong> Traduce nombres de dominio (google.com) a direcciones IP (142.250.190.46).</li><li><strong>DHCP:</strong> Asigna IPs automáticamente a los dispositivos de la red.</li></ul>' },
        { titulo: '8.2 Herramientas de diagnóstico de red', contenido: '<p>Comandos esenciales para troubleshooting:</p><ul style="padding-left:1.5rem;"><li><strong>ipconfig (Windows) / ip a (Linux):</strong> Muestra la configuración IP actual.</li><li><strong>ping:</strong> Verifica conectividad con otro equipo o servidor (ej. <code>ping 8.8.8.8</code>).</li><li><strong>tracert (Windows) / traceroute (Linux):</strong> Muestra la ruta que siguen los paquetes hasta el destino.</li><li><strong>nslookup:</strong> Verifica si el DNS está resolviendo correctamente (ej. <code>nslookup google.com</code>).</li><li><strong>netstat:</strong> Muestra las conexiones de red activas y puertos abiertos.</li></ul>' },
        { titulo: '8.3 Metodología de diagnóstico de red', contenido: '<p>Enfoque sistemático para aislar problemas:</p><ol style="padding-left:1.5rem;"><li><strong>Verificar configuración local:</strong> <code>ipconfig /all</code> para ver IP, máscara, gateway y DNS.</li><li><strong>Probar loopback:</strong> <code>ping 127.0.0.1</code> para verificar que la pila TCP/IP funciona.</li><li><strong>Probar IP local:</strong> <code>ping [tu_IP]</code> para verificar la tarjeta de red.</li><li><strong>Probar gateway:</strong> <code>ping [IP_del_gateway]</code> para verificar conectividad con el router.</li><li><strong>Probar Internet:</strong> <code>ping 8.8.8.8</code> para verificar salida a Internet.</li><li><strong>Probar DNS:</strong> <code>ping google.com</code> para verificar resolución de nombres.</li></ol>' },
        { titulo: '8.4 Problemas comunes de red y soluciones', contenido: '<p>Escenarios frecuentes y cómo resolverlos:</p><ul style="padding-left:1.5rem;"><li><strong>Sin IP (APIPA 169.254.x.x):</strong> El equipo no pudo obtener IP del DHCP. Solución: <code>ipconfig /release</code> y <code>ipconfig /renew</code>, o verificar conectividad con el servidor DHCP.</li><li><strong>Puede hacer ping a IPs pero no a nombres:</strong> Problema de DNS. Solución: Verificar configuración de DNS, usar <code>ipconfig /flushdns</code>.</li><li><strong>WiFi conectado pero sin Internet:</strong> Problema del router o proveedor. Solución: Reiniciar router, contactar ISP.</li><li><strong>Velocidad lenta:</strong> Interferencias WiFi, cable dañado, o saturación de red. Solución: Cambiar canal WiFi, revisar cableado, verificar uso de ancho de banda.</li></ul>' },
        { titulo: '8.5 Configuración de WiFi y red inalámbrica', contenido: '<p>Soporte básico a redes inalámbricas:</p><ul style="padding-left:1.5rem;"><li><strong>Olvidar red y reconectar:</strong> Soluciona problemas de autenticación.</li><li><strong>Actualizar driver de la tarjeta WiFi:</strong> Desde el Administrador de Dispositivos.</li><li><strong>Restablecer configuración de red:</strong> <code>netsh winsock reset</code> y <code>netsh int ip reset</code> en Windows.</li><li><strong>Verificar banda y canal:</strong> 2.4 GHz (mayor alcance, más interferencia) vs 5 GHz (mayor velocidad, menor alcance).</li><li><strong>Reiniciar router/AP:</strong> Solución clásica pero efectiva para muchos problemas.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Sistemático', explicacion: 'Sigue un orden lógico de diagnóstico.' },
      { titulo: 'Herramientas nativas', explicacion: 'Usa comandos integrados en el SO.' },
      { titulo: 'Escalable', explicacion: 'De problemas simples a complejos.' },
      { titulo: 'Documentable', explicacion: 'Cada paso puede registrarse en el ticket.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Rapidez', explicacion: 'Resuelve el 70% de problemas de red en minutos.' },
        { titulo: 'Sin costos', explicacion: 'Usa herramientas gratuitas integradas.' },
        { titulo: 'Transferible', explicacion: 'Funciona en Windows, Linux y Mac.' }
      ],
      desventajas: [
        { titulo: 'Limitado', explicacion: 'No resuelve problemas de hardware de red.' },
        { titulo: 'Requiere conocimiento', explicacion: 'El técnico debe entender conceptos de red.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Comandos de red: Windows vs. Linux',
      columnas: ['Función', 'Windows', 'Linux'],
      filas: [
        ['Ver configuración IP', 'ipconfig', 'ip a / ifconfig'],
        ['Probar conectividad', 'ping', 'ping'],
        ['Rastrear ruta', 'tracert', 'traceroute'],
        ['Consultar DNS', 'nslookup', 'nslookup / dig'],
        ['Ver puertos abiertos', 'netstat', 'netstat / ss'],
        ['Limpiar caché DNS', 'ipconfig /flushdns', 'sudo systemd-resolve --flush-caches']
      ]
    },
    videos: [
      { titulo: 'Diagnóstico de red con ping y tracert', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v8_1', duracion: '16:30' },
      { titulo: 'Resolución de problemas de IP y DNS', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v8_2', duracion: '14:45' },
      { titulo: 'Configuración de red en Windows 10/11', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v8_3', duracion: '12:20' },
      { titulo: 'Troubleshooting de WiFi para técnicos', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v8_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-2-tema8', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: 'esp-004-1ro-t2-9', modulo: 'esp-004', nivel: '1ro', trimestre: 2, unidad: 2,
    titulo: 'Soporte a periféricos y dispositivos de entrada/salida',
    introduccion: 'Los periféricos (impresoras, escáneres, monitores, teclados, mouse) son los dispositivos con los que los usuarios interactúan directamente. Su correcto funcionamiento es crucial para la productividad, y el técnico de soporte debe dominar su instalación, configuración y troubleshooting.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Las impresoras son los dispositivos que más tickets de soporte generan en una oficina (aproximadamente 30% del total). Dominar el soporte a impresoras reduce drásticamente la carga de trabajo del Help Desk.' },
    paraQueSirve: '• Instalar y configurar periféricos locales y de red\n• Diagnosticar y resolver problemas comunes de impresoras, escáneres y monitores\n• Gestionar drivers y firmware de dispositivos\n• Brindar soporte a dispositivos móviles y tablets',
    desarrollo: {
      subtemas: [
        { titulo: '9.1 Impresoras: instalación y configuración', contenido: '<p>Tipos de conexión y configuración:</p><ul style="padding-left:1.5rem;"><li><strong>USB local:</strong> Conectada directamente a un PC. Solo ese PC puede imprimir (a menos que se comparta).</li><li><strong>Red (Ethernet/WiFi):</strong> Conectada directamente a la red. Tiene su propia IP. Todos los PCs pueden imprimir.</li><li><strong>Instalación en Windows:</strong> "Configuración > Dispositivos > Impresoras y escáneres > Agregar impresora".</li><li><strong>Controladores:</strong> Descargar del sitio oficial del fabricante. Evitar controladores genéricos.</li></ul>' },
        { titulo: '9.2 Problemas comunes de impresoras', contenido: '<p>Los tickets más frecuentes y sus soluciones:</p><ul style="padding-left:1.5rem;"><li><strong>No imprime:</strong> Verificar conexión, papel, tinta/tóner, cola de impresión (Spooler).</li><li><strong>Atasco de papel:</strong> Seguir la ruta del papel, tirar suavemente en dirección del recorrido.</li><li><strong>Impresión borrosa:</strong> Limpiar cabezales (inyección) o reemplazar tambor/fusor (láser).</li><li><strong>Lenta:</strong> Revisar resolución (DPI), desactivar impresión a doble cara si no se usa.</li><li><strong>"Sin conexión":</strong> Verificar IP, ping a la impresora, reiniciar Spooler.</li></ul>' },
        { titulo: '9.3 El servicio Spooler de impresión', contenido: '<p>El "cuello de botella" de la impresión en Windows:</p><ul style="padding-left:1.5rem;"><li><strong>Qué hace:</strong> Gestiona la cola de trabajos de impresión.</li><li><strong>Cómo reiniciarlo:</strong> <code>net stop spooler</code> y luego <code>net start spooler</code> en CMD como administrador.</li><li><strong>Limpiar la cola manualmente:</strong> Borrar archivos en <code>C:\Windows\System32\spool\PRINTERS</code> (con el servicio detenido).</li><li><strong>Cuando falla:</strong> No se puede imprimir ni ver las impresoras.</li></ul>' },
        { titulo: '9.4 Escáneres y multifuncionales', contenido: '<p>Soporte a dispositivos de digitalización:</p><ul style="padding-left:1.5rem;"><li><strong>Drivers:</strong> Instalar desde el sitio del fabricante o Windows Update.</li><li><strong>Software de escaneo:</strong> Windows Fax and Scan, o software del fabricante.</li><li><strong>Problemas comunes:</strong> No detecta el escáner (reinstalar driver), calidad baja (limpiar cristal), lento (reducir DPI).</li><li><strong>Escaneo a red:</strong> Configurar carpeta compartida o correo destino en el panel del equipo.</li></ul>' },
        { titulo: '9.5 Monitores, teclados y mouse', contenido: '<p>Periféricos de entrada/salida básicos:</p><ul style="padding-left:1.5rem;"><li><strong>Monitor "Sin Señal":</strong> Verificar cable de video (HDMI/DP/VGA), entrada correcta del monitor, probar con otro cable.</li><li><strong>Resolución incorrecta:</strong> Actualizar driver de la tarjeta de video.</li><li><strong>Teclado no responde:</strong> Probar en otro puerto USB, revisar driver en Administrador de Dispositivos.</li><li><strong>Mouse con saltos:</strong> Limpiar sensor óptico, probar en otra superficie, revisar batería (si es inalámbrico).</li><li><strong>USB no reconocido:</strong> Probar en otro puerto, reinstalar driver genérico de USB.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Físico', explicacion: 'Requiere intervención directa en el dispositivo.' },
      { titulo: 'Variado', explicacion: 'Cada tipo de periférico tiene sus propios problemas.' },
      { titulo: 'Frecuente', explicacion: 'Genera el 40% de los tickets de soporte.' },
      { titulo: 'Resoluble', explicacion: 'El 90% se resuelve con troubleshooting básico.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Productividad', explicacion: 'Periféricos funcionales = usuarios productivos.' },
        { titulo: 'Satisfacción', explicacion: 'Resolver rápido estos problemas mejora la percepción del soporte.' },
        { titulo: 'Bajo costo', explicacion: 'La mayoría de soluciones no requieren repuestos.' }
      ],
      desventajas: [
        { titulo: 'Repetitivo', explicacion: 'Los mismos problemas se reportan constantemente.' },
        { titulo: 'Dependencia de hardware', explicacion: 'Algunos fallos requieren reemplazo físico.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Tipos de impresoras y sus características',
      columnas: ['Tipo', 'Ventajas', 'Desventajas', 'Uso ideal'],
      filas: [
        ['Láser', 'Rápida, bajo costo por página, tóner no se seca', 'Cara, no imprime fotos bien', 'Documentos de texto, alto volumen'],
        ['Inyección de tinta', 'Barata, buena calidad de fotos', 'Tinta se seca, alto costo por página', 'Fotos, bajo volumen, color'],
        ['Multifuncional', 'Imprime, escanea, copia, fax', 'Más compleja de mantener', 'Oficinas pequeñas, hogar'],
        ['Térmica', 'Rápida, sin tinta', 'Solo recibos, papel especial', 'Puntos de venta, etiquetas']
      ]
    },
    videos: [
      { titulo: 'Instalación de impresoras de red en Windows', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v9_1', duracion: '14:30' },
      { titulo: 'Resolución de problemas comunes de impresoras', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v9_2', duracion: '16:45' },
      { titulo: 'Reiniciar el Spooler de impresión', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v9_3', duracion: '10:20' },
      { titulo: 'Soporte a escáneres y multifuncionales', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v9_4', duracion: '12:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-2-tema9', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: 'esp-004-1ro-t2-10', modulo: 'esp-004', nivel: '1ro', trimestre: 2, unidad: 2,
    titulo: 'Proyecto integrador: Centro de soporte técnico simulado',
    introduccion: 'Es hora de poner en práctica todo lo aprendido. Este proyecto simula un centro de soporte técnico real donde el estudiante debe gestionar incidencias, aplicar soluciones, documentar procesos y demostrar competencias técnicas y de atención al usuario.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los centros de soporte técnico modernos usan métricas como el NPS (Net Promoter Score) para medir la lealtad del usuario. Un NPS superior a 50 se considera excelente, y superior a 70 es clase mundial (Apple, Amazon).' },
    paraQueSirve: '• Integrar todos los conocimientos del trimestre en un escenario real\n• Gestionar incidencias de principio a fin\n• Demostrar competencias técnicas y de atención al usuario\n• Elaborar documentación profesional de soporte',
    desarrollo: {
      subtemas: [
        { titulo: '10.1 Escenario del proyecto', contenido: '<p>Simulación de una empresa ficticia "TecnoCorp" con 50 empleados:</p><ul style="padding-left:1.5rem;"><li><strong>Infraestructura:</strong> 50 PCs Windows 10/11, 2 servidores (AD + archivos), 10 impresoras de red, WiFi corporativo.</li><li><strong>Aplicaciones:</strong> Microsoft 365, ERP básico, antivirus corporativo.</li><li><strong>Usuarios:</strong> 5 departamentos (Gerencia, Contabilidad, Ventas, TI, RRHH).</li><li><strong>Tu rol:</strong> Técnico de soporte L1/L2 con responsabilidades de atención y resolución.</li></ul>' },
        { titulo: '10.2 Incidencias a resolver', contenido: '<p>El estudiante recibirá 10 tickets simulados que debe gestionar:</p><ol style="padding-left:1.5rem;"><li>Usuario no puede iniciar sesión (cuenta bloqueada).</li><li>Impresora de red no responde.</li><li>PC lenta con alto uso de disco.</li><li>Solicitud de instalación de software nuevo.</li><li>Correo de phishing reportado por usuario.</li><li>Respaldo fallido en servidor de archivos.</li><li>Usuario no tiene acceso a carpeta compartida.</li><li>Actualización de Windows causó inestabilidad.</li><li>Solicitud de alta de nuevo empleado.</li><li>Equipo con posible infección de malware.</li></ol>' },
        { titulo: '10.3 Entregables del proyecto', contenido: '<p>Lo que el estudiante debe entregar:</p><ul style="padding-left:1.5rem;"><li><strong>Registro de tickets:</strong> Cada incidencia documentada en formato estándar (causa, solución, tiempo).</li><li><strong>Scripts de automatización:</strong> Al menos 2 scripts (PowerShell o Bash) que automaticen tareas del proyecto.</li><li><strong>Documentación técnica:</strong> Manual de procedimientos para las tareas más frecuentes.</li><li><strong>Informe ejecutivo:</strong> Resumen de métricas (tiempos de resolución, satisfacción, incidentes críticos).</li><li><strong>Presentación oral:</strong> Defensa del proyecto ante el evaluador.</li></ul>' },
        { titulo: '10.4 Criterios de evaluación', contenido: '<p>Cómo se calificará el proyecto:</p><ul style="padding-left:1.5rem;"><li><strong>Resolución técnica (40%):</strong> Efectividad y corrección de las soluciones aplicadas.</li><li><strong>Documentación (25%):</strong> Calidad, claridad y completitud de la documentación.</li><li><strong>Atención al usuario (20%):</strong> Comunicación, empatía y profesionalismo simulado.</li><li><strong>Automatización (15%):</strong> Creatividad y funcionalidad de los scripts desarrollados.</li></ul>' },
        { titulo: '10.5 Lecciones aprendidas y mejora continua', contenido: '<p>Al finalizar el proyecto, el estudiante debe reflexionar:</p><ul style="padding-left:1.5rem;"><li>¿Qué incidencias fueron más difíciles y por qué?</li><li>¿Qué procesos se podrían mejorar o automatizar?</li><li>¿Qué habilidades necesito fortalecer?</li><li>¿Cómo aplicaría lo aprendido en un entorno laboral real?</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Integrador', explicacion: 'Combina todos los conocimientos del trimestre.' },
      { titulo: 'Práctico', explicacion: 'Simula un entorno laboral real.' },
      { titulo: 'Profesional', explicacion: 'Requiere documentación de nivel enterprise.' },
      { titulo: 'Evaluable', explicacion: 'Criterios claros de éxito.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Aplicación real', explicacion: 'Prepara para el mundo laboral.' },
        { titulo: 'Portafolio', explicacion: 'Proyecto demostrable para empleadores.' },
        { titulo: 'Confianza', explicacion: 'Valida las habilidades adquiridas.' }
      ],
      desventajas: [
        { titulo: 'Complejidad', explicacion: 'Requiere integrar muchos conceptos.' },
        { titulo: 'Tiempo', explicacion: 'Un diseño completo lleva horas.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Criterios de evaluación del proyecto',
      columnas: ['Criterio', 'Peso', 'Excelente', 'Aceptable', 'Deficiente'],
      filas: [
        ['Resolución técnica', '40%', 'Resuelve el 90-100% correctamente', 'Resuelve el 70-89%', 'Resuelve menos del 70%'],
        ['Documentación', '25%', 'Profesional, clara y con mejoras propuestas', 'Completa pero básica', 'Incompleta o confusa'],
        ['Atención al usuario', '20%', 'Empático, proactivo y educativo', 'Profesional y claro', 'Frío o técnico'],
        ['Automatización', '15%', 'Scripts innovadores con logs y manejo de errores', 'Scripts básicos funcionales', 'Sin scripts o no funcionales']
      ]
    },
    videos: [
      { titulo: 'Cómo abordar un proyecto de soporte técnico', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v10_1', duracion: '18:30' },
      { titulo: 'Documentación profesional de incidencias', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v10_2', duracion: '14:45' },
      { titulo: 'Métricas de soporte: NPS, CSAT, FCR', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v10_3', duracion: '12:20' },
      { titulo: 'Presentación efectiva de proyectos técnicos', url: 'https://www.youtube.com/watch?v=esp004_1ro_t2_v10_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-2-tema10', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];