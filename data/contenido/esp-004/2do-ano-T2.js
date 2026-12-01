/**
 * ESP-004: Soporte Técnico Informático
 * Nivel: 2do BTI | Trimestre 2
 * 10 temas de Soporte Técnico Especializado y Administración de Sistemas
 */

export const temasEsp004_2do_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-004-2do-t2-1", modulo: "esp-004", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Administración de usuarios y permisos en entornos corporativos",
    introduccion: "En una organización, cada usuario debe tener acceso solo a los recursos necesarios para su trabajo. La gestión de identidades, cuentas y permisos es una tarea crítica del soporte técnico de nivel 2, que garantiza la seguridad y el funcionamiento ordenado de la infraestructura TI.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 80% de las brechas de seguridad en empresas se originan por credenciales débiles, compartidas o cuentas de ex-empleados que nunca fueron desactivadas. Una gestión rigurosa de usuarios es la primera línea de defensa." },
    paraQueSirve: "• Crear, modificar y eliminar cuentas de usuario en Windows y Linux\n• Gestionar grupos y permisos de acceso a recursos\n• Implementar políticas de contraseñas seguras\n• Aplicar el principio de mínimo privilegio",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Cuentas de usuario: locales vs. de dominio", contenido: "<p>Existen dos tipos principales de cuentas:</p><ul style='padding-left:1.5rem;'><li><strong>Cuenta local:</strong> Existe solo en un equipo específico. Útil para PCs independientes.</li><li><strong>Cuenta de dominio (Active Directory):</strong> Centralizada en un servidor. El usuario puede iniciar sesión en cualquier equipo de la red con las mismas credenciales.</li><li><strong>Cuentas de servicio:</strong> Cuentas especiales para ejecutar aplicaciones o servicios, no para personas.</li></ul>" },
        { titulo: "1.2 Grupos y permisos", contenido: "<p>En lugar de asignar permisos usuario por usuario, se usan grupos:</p><ul style='padding-left:1.5rem;'><li><strong>Grupos de seguridad:</strong> Definen qué recursos puede acceder un conjunto de usuarios (ej. 'Grupo Contabilidad' tiene acceso a la carpeta de Finanzas).</li><li><strong>Grupos de distribución:</strong> Solo para envío de correos, no otorgan permisos.</li><li><strong>Herencia de permisos:</strong> Los permisos de una carpeta se transmiten a sus subcarpetas, salvo que se rompa la herencia.</li></ul>" },
        { titulo: "1.3 Políticas de contraseñas", contenido: "<p>Reglas para fortalecer la seguridad de las cuentas:</p><ul style='padding-left:1.5rem;'><li><strong>Longitud mínima:</strong> Al menos 12 caracteres.</li><li><strong>Complejidad:</strong> Combinar mayúsculas, minúsculas, números y símbolos.</li><li><strong>Historial:</strong> No permitir reutilizar las últimas 5 contraseñas.</li><li><strong>Caducidad:</strong> Forzar el cambio cada 90 días (aunque las guías modernas como NIST recomiendan no caducar si no hay sospecha de compromiso).</li><li><strong>Bloqueo:</strong> Bloquear la cuenta tras 5 intentos fallidos.</li></ul>" },
        { titulo: "1.4 El principio de mínimo privilegio", contenido: "<p>Cada usuario debe tener <strong>solo los permisos necesarios</strong> para realizar su trabajo, ni más ni menos:</p><ul style='padding-left:1.5rem;'><li>Un contador no necesita permisos de administrador en su PC.</li><li>Un pasante no debe tener acceso a la carpeta de nóminas.</li><li>Esto reduce el daño en caso de que la cuenta sea comprometida.</li></ul>" },
        { titulo: "1.5 Ciclo de vida de una cuenta de usuario", contenido: "<p>Las cuentas pasan por estados que el soporte debe gestionar:</p><ol style='padding-left:1.5rem;'><li><strong>Alta:</strong> Creación de la cuenta con permisos según el rol.</li><li><strong>Modificación:</strong> Cambios de permisos por cambio de puesto.</li><li><strong>Bloqueo temporal:</strong> Por vacaciones o licencia médica.</li><li><strong>Baja:</strong> Desactivación inmediata al salir de la empresa (¡crítico!).</li><li><strong>Auditoría:</strong> Revisión periódica de cuentas activas y sus permisos.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Centralizada", explicacion: "Gestión unificada desde un directorio (AD, LDAP)." },
      { titulo: "Segura", explicacion: "Basada en autenticación y autorización." },
      { titulo: "Auditable", explicacion: "Cada cambio queda registrado en logs." },
      { titulo: "Escalable", explicacion: "Funciona igual para 10 o 10,000 usuarios." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Control granular sobre quién accede a qué." },
        { titulo: "Eficiencia", explicacion: "Los grupos simplifican la administración masiva." },
        { titulo: "Cumplimiento", explicacion: "Satisface requisitos de auditorías y normativas." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere planificación y documentación." },
        { titulo: "Riesgo de error", explicacion: "Un permiso mal asignado puede exponer datos sensibles." }
      ]
    },
    cuadroComparativo: {
      titulo: "Cuenta Local vs. Cuenta de Dominio",
      columnas: ["Característica", "Cuenta Local", "Cuenta de Dominio (AD)"],
      filas: [
        ["Alcance", "Un solo equipo", "Toda la red corporativa"],
        ["Administración", "Manual en cada equipo", "Centralizada en el servidor"],
        ["Perfil móvil", "No", "Sí (el perfil sigue al usuario)"],
        ["Políticas de grupo", "No aplica", "Se pueden aplicar GPOs"],
        ["Ideal para", "Hogar, PCs aisladas", "Empresas, instituciones"]
      ]
    },
    videos: [
      { titulo: "Gestión de usuarios en Active Directory", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v1_1", duracion: "16:30" },
      { titulo: "Políticas de contraseñas y seguridad", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v1_2", duracion: "12:45" },
      { titulo: "Grupos y permisos en Windows Server", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v1_3", duracion: "14:20" },
      { titulo: "Ciclo de vida de una cuenta de usuario", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v1_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-004-2do-t2-2", modulo: "esp-004", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Soporte a sistemas operativos empresariales (Windows Server y Linux)",
    introduccion: "Más allá de Windows 10/11 de escritorio, las organizaciones usan Windows Server y Linux para sus servicios críticos. El técnico de soporte debe conocer los fundamentos de estos sistemas para dar soporte a servidores, realizar tareas básicas de administración y escalar incidencias correctamente.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más del 90% de la nube pública (AWS, Azure, Google Cloud) corre sobre Linux. Aunque el usuario final vea Windows, el 'motor' de Internet es mayoritariamente Linux." },
    paraQueSirve: "• Diferenciar entre sistemas operativos de escritorio y de servidor\n• Realizar tareas básicas de administración en Windows Server\n• Ejecutar comandos esenciales en Linux\n• Identificar cuándo escalar un problema de servidor a un administrador senior",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Windows Server: conceptos básicos", contenido: "<p>El sistema operativo de Microsoft para servidores:</p><ul style='padding-left:1.5rem;'><li><strong>Roles principales:</strong> Controlador de dominio (Active Directory), servidor de archivos, servidor de impresión, servidor DHCP/DNS, servidor web (IIS).</li><li><strong>Versiones:</strong> Windows Server 2019, 2022 (la más reciente).</li><li><strong>Interfaces:</strong> Con escritorio gráfico (GUI) o Server Core (solo línea de comandos, más seguro y eficiente).</li></ul>" },
        { titulo: "2.2 Tareas básicas en Windows Server", contenido: "<p>Lo que un técnico de soporte L2 debe saber hacer:</p><ul style='padding-left:1.5rem;'><li><strong>Gestión de usuarios y grupos:</strong> Desde 'Active Directory Users and Computers'.</li><li><strong>Gestión de discos:</strong> Desde 'Disk Management' (crear volúmenes, formatear, ampliar).</li><li><strong>Revisión de servicios:</strong> Desde 'Services.msc' (iniciar, detener, reiniciar servicios como Spooler, DNS, DHCP).</li><li><strong>Visor de eventos:</strong> Para revisar logs de errores del sistema.</li><li><strong>Administrador de tareas del servidor:</strong> Para monitorear recursos.</li></ul>" },
        { titulo: "2.3 Linux: el sistema operativo de los servidores", contenido: "<p>Distribuciones comunes en empresas: Ubuntu Server, CentOS/RHEL, Debian:</p><ul style='padding-left:1.5rem;'><li><strong>Estructura de archivos:</strong> Todo es un archivo. La raíz es <code>/</code>. Carpetas clave: <code>/etc</code> (configuración), <code>/var/log</code> (logs), <code>/home</code> (usuarios).</li><li><strong>Case-sensitive:</strong> 'Archivo.txt' y 'archivo.txt' son archivos diferentes.</li><li><strong>Consola:</strong> La mayoría de servidores Linux no tienen interfaz gráfica; se administran por terminal (SSH).</li></ul>" },
        { titulo: "2.4 Comandos esenciales de Linux para soporte", contenido: "<p>Los 10 comandos que todo técnico debe conocer:</p><ul style='padding-left:1.5rem;'><li><code>ls</code>: Listar archivos y carpetas.</li><li><code>cd</code>: Cambiar de directorio.</li><li><code>cp</code>: Copiar archivos.</li><li><code>mv</code>: Mover o renombrar archivos.</li><li><code>rm</code>: Eliminar archivos (¡cuidado, no hay papelera!).</li><li><code>cat</code>: Ver el contenido de un archivo.</li><li><code>grep</code>: Buscar texto dentro de archivos.</li><li><code>chmod</code>: Cambiar permisos de archivos.</li><li><code>chown</code>: Cambiar el propietario de un archivo.</li><li><code>sudo</code>: Ejecutar un comando con privilegios de administrador.</li></ul>" },
        { titulo: "2.5 Cuándo escalar a un administrador de sistemas", contenido: "<p>El técnico de soporte NO debe tocar:</p><ul style='padding-left:1.5rem;'><li>Configuraciones de Active Directory complejas (GPOs, trusts entre dominios).</li><li>Particiones de discos de servidores productivos.</li><li>Reglas de firewall corporativo.</li><li>Actualizaciones de kernel en Linux.</li><li>Cualquier cambio en servidores de producción sin aprobación del Change Management.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Robusto", explicacion: "Diseñado para operar 24/7/365." },
      { titulo: "Multiusuario", explicacion: "Soporta cientos de usuarios simultáneos." },
      { titulo: "Seguro", explicacion: "Permisos granulares y auditoría." },
      { titulo: "Escalable", explicacion: "Desde una PYME hasta multinacionales." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Centralización", explicacion: "Gestión unificada de recursos." },
        { titulo: "Confiabilidad", explicacion: "Menos reinicios y caídas que un PC de escritorio." },
        { titulo: "Automatización", explicacion: "Scripts y políticas para tareas repetitivas." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Requiere formación específica." },
        { titulo: "Costo (Windows Server)", explicacion: "Licencias costosas vs. Linux gratuito." },
        { titulo: "Riesgo", explicacion: "Un error en un servidor afecta a muchos usuarios." }
      ]
    },
    cuadroComparativo: {
      titulo: "Windows Server vs. Linux Server",
      columnas: ["Característica", "Windows Server", "Linux Server"],
      filas: [
        ["Licencia", "De pago (por núcleo/usuario)", "Gratuita (la mayoría de distros)"],
        ["Interfaz", "GUI potente + PowerShell", "Principalmente línea de comandos"],
        ["Directorio", "Active Directory", "LDAP / Samba AD"],
        ["Automatización", "PowerShell, GPOs", "Bash, Ansible, Puppet"],
        ["Uso típico", "Empresas con ecosistema Microsoft", "Startups, nube, servidores web"]
      ]
    },
    videos: [
      { titulo: "Introducción a Windows Server para técnicos de soporte", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v2_1", duracion: "18:30" },
      { titulo: "Comandos básicos de Linux para soporte técnico", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v2_2", duracion: "20:45" },
      { titulo: "Diferencias entre Windows Server y Linux Server", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v2_3", duracion: "14:20" },
      { titulo: "Cuándo escalar un problema de servidor", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v2_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-004-2do-t2-3", modulo: "esp-004", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Gestión de respaldos (Backups) y recuperación de datos",
    introduccion: "Los datos son el activo más valioso de cualquier organización. Un fallo de hardware, un ransomware o un error humano pueden borrar años de trabajo en segundos. El técnico de soporte debe conocer las estrategias de respaldo, ejecutarlas y saber recuperar la información cuando sea necesario.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 60% de las PYMES que pierden sus datos cierran en los 6 meses siguientes. Y el 91% de los ataques de ransomware buscan específicamente destruir o cifrar los respaldos para forzar el pago del rescate." },
    paraQueSirve: "• Comprender los tipos de respaldo (completo, incremental, diferencial)\n• Aplicar la regla 3-2-1 de respaldos\n• Ejecutar respaldos manuales y automáticos\n• Recuperar archivos y sistemas ante una pérdida de datos",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Tipos de respaldo", contenido: "<p>Cada tipo tiene un equilibrio entre velocidad de respaldo y velocidad de recuperación:</p><ul style='padding-left:1.5rem;'><li><strong>Respaldo completo (Full):</strong> Copia todos los datos seleccionados. Lento de hacer, rápido de restaurar. Base para los otros tipos.</li><li><strong>Respaldo incremental:</strong> Solo copia los datos cambiados desde el último respaldo (cualquiera). Rápido de hacer, lento de restaurar (necesita el full + todos los incrementales).</li><li><strong>Respaldo diferencial:</strong> Copia los datos cambiados desde el último respaldo COMPLETO. Punto medio entre los dos anteriores.</li></ul>" },
        { titulo: "3.2 La regla 3-2-1 de respaldos", contenido: "<p>El estándar de oro en protección de datos:</p><ul style='padding-left:1.5rem;'><li><strong>3</strong> copias de los datos (1 original + 2 respaldos).</li><li><strong>2</strong> medios de almacenamiento diferentes (ej. disco duro + cinta, o NAS + nube).</li><li><strong>1</strong> copia fuera del sitio (off-site), preferiblemente en la nube o en otra ciudad.</li></ul><p>Esto protege contra fallos de hardware, robos, incendios y ransomware.</p>" },
        { titulo: "3.3 Medios y destinos de respaldo", contenido: "<p>¿Dónde guardar los respaldos?</p><ul style='padding-left:1.5rem;'><li><strong>Discos externos USB:</strong> Económicos, pero riesgosos si se pierden o dañan.</li><li><strong>NAS (Network Attached Storage):</strong> Dispositivo de almacenamiento en red, ideal para PYMES.</li><li><strong>Cintas magnéticas (LTO):</strong> Aún usadas en empresas grandes por su bajo costo por TB y larga vida.</li><li><strong>Nube (Cloud):</strong> AWS S3, Azure Backup, Backblaze. Escalable y off-site por defecto.</li></ul>" },
        { titulo: "3.4 Herramientas de respaldo", contenido: "<p>Software común en el mundo empresarial:</p><ul style='padding-left:1.5rem;'><li><strong>Windows:</strong> Historial de archivos, Copia de seguridad de Windows Server, Veeam Backup, Acronis.</li><li><strong>Linux:</strong> rsync, BorgBackup, Restic, Duplicati.</li><li><strong>Empresariales:</strong> Veeam, Commvault, Veritas NetBackup.</li></ul>" },
        { titulo: "3.5 Recuperación de datos y pruebas de respaldo", content: "<p>Un respaldo no sirve si no se puede restaurar:</p><ul style='padding-left:1.5rem;'><li><strong>Pruebas periódicas:</strong> Al menos una vez al trimestre, intentar restaurar archivos aleatorios del respaldo para verificar su integridad.</li><li><strong>RTO (Recovery Time Objective):</strong> Tiempo máximo aceptable para restaurar el servicio.</li><li><strong>RPO (Recovery Point Objective):</strong> Cantidad máxima de datos que la empresa acepta perder (ej. 'máximo 1 hora de datos').</li><li><strong>Recuperación ante desastres (DRP):</strong> Plan completo para restaurar la operación tras un evento catastrófico.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Crítico", explicacion: "Sin respaldos, la empresa puede desaparecer." },
      { titulo: "Automatizable", explicacion: "Los respaldos deben correr solos, sin intervención humana." },
      { titulo: "Verificable", explicacion: "Debe probarse periódicamente que funcionan." },
      { titulo: "Seguro", explicacion: "Los respaldos también deben estar cifrados y protegidos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Continuidad", explicacion: "Permite recuperar la operación tras un desastre." },
        { titulo: "Tranquilidad", explicacion: "Los usuarios saben que su información está protegida." },
        { titulo: "Cumplimiento", explicacion: "Muchas normativas (ISO 27001, GDPR) exigen respaldos." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Almacenamiento adicional y software de respaldo." },
        { titulo: "Tiempo", explicacion: "Los respaldos completos pueden tardar horas." },
        { titulo: "Falsa seguridad", explicacion: "Un respaldo no probado puede fallar cuando más se necesita." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de Respaldo",
      columnas: ["Tipo", "Velocidad de respaldo", "Velocidad de restauración", "Espacio requerido"],
      filas: [
        ["Completo (Full)", "Lento", "Rápido", "Alto"],
        ["Incremental", "Muy rápido", "Lento", "Bajo"],
        ["Diferencial", "Rápido", "Medio", "Medio"]
      ]
    },
    videos: [
      { titulo: "La regla 3-2-1 de respaldos explicada", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v3_1", duracion: "12:30" },
      { titulo: "Configurar respaldos automáticos en Windows", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v3_2", duracion: "16:45" },
      { titulo: "Respaldos con rsync en Linux", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v3_3", duracion: "18:20" },
      { titulo: "Cómo probar y restaurar un respaldo", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v3_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-004-2do-t2-4", modulo: "esp-004", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Seguridad del endpoint: antivirus, firewall y actualizaciones",
    introduccion: "Cada equipo (endpoint) es una puerta de entrada potencial para amenazas. El técnico de soporte debe garantizar que todos los equipos de la organización tengan antivirus actualizado, firewall activo y parches de seguridad al día, formando la primera línea de defensa contra ciberataques.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El ransomware WannaCry de 2017 afectó a más de 200,000 equipos en 150 países. La vulnerabilidad que explotaba tenía un parche disponible desde 2 meses antes. Las organizaciones que aplicaban actualizaciones a tiempo no fueron afectadas." },
    paraQueSirve: "• Instalar y configurar soluciones antivirus/antimalware\n• Gestionar el firewall de Windows y Linux\n• Aplicar actualizaciones de seguridad de forma controlada\n• Educar al usuario sobre buenas prácticas de seguridad",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Antivirus y antimalware moderno", contenido: "<p>Las soluciones actuales van más allá de la 'firma de virus':</p><ul style='padding-left:1.5rem;'><li><strong>Detección por firma:</strong> Compara archivos con una base de datos de malware conocido.</li><li><strong>Detección heurística:</strong> Analiza el comportamiento del programa para detectar actividades sospechosas.</li><li><strong>EDR (Endpoint Detection and Response):</strong> Soluciones empresariales que monitorean, detectan y responden a amenazas avanzadas en tiempo real.</li><li><strong>Ejemplos:</strong> Windows Defender (gratuito y muy bueno), ESET, Kaspersky, Sophos, CrowdStrike (empresarial).</li></ul>" },
        { titulo: "4.2 Firewall: el guardián del equipo", contenido: "<p>Controla qué tráfico puede entrar y salir del equipo:</p><ul style='padding-left:1.5rem;'><li><strong>Firewall de Windows:</strong> Activado por defecto. Se gestiona desde 'Firewall de Windows Defender con seguridad avanzada'.</li><li><strong>Reglas de entrada/salida:</strong> Permiten o bloquean tráfico por puerto, programa o servicio.</li><li><strong>Firewall de Linux (iptables/ufw):</strong> <code>sudo ufw enable</code> activa el firewall; <code>sudo ufw allow 22</code> permite SSH.</li><li><strong>Regla de oro:</strong> Denegar todo por defecto, permitir solo lo necesario.</li></ul>" },
        { titulo: "4.3 Gestión de actualizaciones (Patch Management)", contenido: "<p>Mantener el software al día es la medida de seguridad más efectiva:</p><ul style='padding-left:1.5rem;'><li><strong>Windows Update:</strong> Actualizaciones automáticas de Windows y Microsoft Office.</li><li><strong>WSUS (Windows Server Update Services):</strong> Permite a las empresas controlar qué actualizaciones se instalan y cuándo.</li><li><strong>Linux:</strong> <code>sudo apt update && sudo apt upgrade</code> (Debian/Ubuntu) o <code>sudo yum update</code> (CentOS/RHEL).</li><li><strong>Aplicaciones de terceros:</strong> Adobe, Java, navegadores. Usar herramientas como Ninite o Patch My PC.</li></ul>" },
        { titulo: "4.4 Buenas prácticas de seguridad para el usuario final", contenido: "<p>El eslabón más débil es el humano. El técnico debe educar:</p><ul style='padding-left:1.5rem;'><li><strong>No abrir archivos adjuntos</strong> de correos sospechosos (phishing).</li><li><strong>No hacer clic en enlaces</strong> de remitentes desconocidos.</li><li><strong>Usar contraseñas únicas</strong> y un gestor de contraseñas.</li><li><strong>Activar la autenticación en dos factores (2FA)</strong> en todos los servicios que lo permitan.</li><li><strong>No conectar USBs</strong> encontrados en la calle o de origen desconocido.</li><li><strong>Bloquear el equipo</strong> (Win + L) al ausentarse del puesto.</li></ul>" },
        { titulo: "4.5 Respuesta ante incidentes de seguridad básicos", contenido: "<p>Qué hacer si se detecta un equipo comprometido:</p><ol style='padding-left:1.5rem;'><li><strong>Aislar:</strong> Desconectar el equipo de la red (cable y WiFi) para evitar propagación.</li><li><strong>Reportar:</strong> Notificar inmediatamente al equipo de ciberseguridad o al administrador.</li><li><strong>No apagar:</strong> En casos de investigación forense, apagar puede destruir evidencia en RAM.</li><li><strong>Documentar:</strong> Registrar síntomas, hora de detección y acciones tomadas.</li><li><strong>Reimagenar:</strong> En casos graves, la única solución segura es formatear y reinstalar desde cero.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Preventiva", explicacion: "Busca detener las amenazas antes de que causen daño." },
      { titulo: "Continua", explicacion: "Requiere actualización y monitoreo constante." },
      { titulo: "En capas", explicacion: "Antivirus + firewall + actualizaciones + educación." },
      { titulo: "Colaborativa", explicacion: "Requiere la participación activa del usuario." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección", explicacion: "Reduce drásticamente el riesgo de infecciones." },
        { titulo: "Cumplimiento", explicacion: "Satisface requisitos de normativas de seguridad." },
        { titulo: "Detección temprana", explicacion: "Identifica amenazas antes de que se propaguen." }
      ],
      desventajas: [
        { titulo: "Falsos positivos", explicacion: "A veces bloquea software legítimo." },
        { titulo: "Rendimiento", explicacion: "El antivirus puede ralentizar equipos antiguos." },
        { titulo: "Fatiga de alertas", explicacion: "Demasiadas alertas pueden hacer que se ignoren las importantes." }
      ]
    },
    cuadroComparativo: {
      titulo: "Amenazas comunes y defensas",
      columnas: ["Amenaza", "Descripción", "Defensa principal"],
      filas: [
        ["Virus", "Se adjunta a programas legítimos y se replica", "Antivirus actualizado"],
        ["Ransomware", "Cifra los archivos y exige rescate", "Respaldos + Antivirus + No abrir adjuntos"],
        ["Phishing", "Correos falsos que roban credenciales", "Educación + Filtros antispam + 2FA"],
        ["Troyano", "Se disfraza de software legítimo", "Antivirus + Solo instalar de fuentes oficiales"],
        ["Spyware", "Espía la actividad del usuario", "Antimalware + Navegación segura"]
      ]
    },
    videos: [
      { titulo: "Configurar Windows Defender Firewall", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v4_1", duracion: "14:30" },
      { titulo: "Gestión de actualizaciones con WSUS", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v4_2", duracion: "18:45" },
      { titulo: "Cómo identificar un correo de phishing", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v4_3", duracion: "12:20" },
      { titulo: "Respuesta ante un incidente de ransomware", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v4_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-004-2do-t2-5", modulo: "esp-004", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Soporte a aplicaciones empresariales y ofimática",
    introduccion: "El día a día de los usuarios depende de aplicaciones como Microsoft 365, Google Workspace, ERP y CRM. El técnico de soporte debe dominar la instalación, configuración, actualización y resolución de incidencias de estas herramientas para mantener la productividad de la organización.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Microsoft 365 tiene más de 345 millones de suscriptores pagos en el mundo. En muchas empresas, el 70% de los tickets de soporte están relacionados con Office 365 (Outlook, Teams, OneDrive)." },
    paraQueSirve: "• Instalar y configurar suites ofimáticas (Microsoft 365, LibreOffice)\n• Dar soporte a Outlook/Teams/OneDrive\n• Gestionar licencias de software\n• Resolver problemas comunes de aplicaciones empresariales",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Microsoft 365 (Office 365)", contenido: "<p>La suite más usada en empresas:</p><ul style='padding-left:1.5rem;'><li><strong>Aplicaciones de escritorio:</strong> Word, Excel, PowerPoint, Outlook, OneNote, Access (solo Windows).</li><li><strong>Servicios en la nube:</strong> Exchange Online (correo), Teams (colaboración), SharePoint (documentos), OneDrive (almacenamiento personal).</li><li><strong>Licenciamiento:</strong> Por usuario/mes. Planes: Business Basic, Business Standard, E3, E5.</li><li><strong>Instalación:</strong> Desde <code>office.com</code> con la cuenta corporativa. Máximo 5 dispositivos por usuario.</li></ul>" },
        { titulo: "5.2 Problemas comunes con Outlook", contenido: "<p>Los tickets más frecuentes de soporte:</p><ul style='padding-left:1.5rem;'><li><strong>Perfil dañado:</strong> Se recrea desde 'Panel de Control > Mail > Mostrar perfiles'.</li><li><strong>Archivo PST/OST muy grande:</strong> Se compacta o se archiva correo antiguo.</li><li><strong>No envía/recibe:</strong> Verificar conexión, modo caché, y reglas de Outlook.</li><li><strong>Calendario no se sincroniza:</strong> Reparar la cuenta o recrear el perfil.</li></ul>" },
        { titulo: "5.3 Microsoft Teams y colaboración", contenido: "<p>La herramienta central de comunicación moderna:</p><ul style='padding-left:1.5rem;'><li><strong>Problemas de audio/video:</strong> Verificar permisos del navegador o app, seleccionar dispositivo correcto.</li><li><strong>No se puede unir a una reunión:</strong> Verificar licencia, zona horaria, y que el organizador no haya restringido el acceso.</li><li><strong>Archivos no se sincronizan:</strong> Revisar OneDrive/SharePoint, espacio disponible y permisos.</li></ul>" },
        { titulo: "5.4 Software ERP y CRM básico", contenido: "<p>Sistemas que gestionan el negocio:</p><ul style='padding-left:1.5rem;'><li><strong>ERP (Enterprise Resource Planning):</strong> SAP, Oracle, Microsoft Dynamics. Gestionan finanzas, inventario, RRHH.</li><li><strong>CRM (Customer Relationship Management):</strong> Salesforce, HubSpot, Dynamics 365. Gestionan ventas y clientes.</li><li><strong>Rol del soporte:</strong> Instalación del cliente, configuración de acceso, resolución de errores de conexión, escalación de bugs funcionales al proveedor.</li></ul>" },
        { titulo: "5.5 Gestión de licencias de software", contenido: "<p>Cumplimiento legal y optimización de costos:</p><ul style='padding-left:1.5rem;'><li><strong>Inventario:</strong> Mantener un registro de qué software está instalado en cada equipo.</li><li><strong>Cumplimiento:</strong> Asegurar que cada instalación tenga su licencia válida (auditorías de Microsoft, Adobe, etc. pueden ser costosas).</li><li><strong>Optimización:</strong> Desinstalar software no usado para liberar licencias.</li><li><strong>Software libre:</strong> Promover alternativas como LibreOffice, GIMP, 7-Zip para reducir costos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Crítico", explicacion: "Sin estas apps, la empresa no opera." },
      { titulo: "En la nube", explicacion: "La mayoría son servicios SaaS modernos." },
      { titulo: "Multidispositivo", explicacion: "Se usan en PC, móvil y web." },
      { titulo: "Colaborativo", explicacion: "Diseñadas para trabajo en equipo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Productividad", explicacion: "Herramientas potentes para el trabajo diario." },
        { titulo: "Colaboración", explicacion: "Permiten trabajo remoto y en equipo." },
        { titulo: "Actualización constante", explicacion: "Mejoras y seguridad automáticas en la nube." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Licencias recurrentes por usuario." },
        { titulo: "Dependencia de Internet", explicacion: "Sin conexión, muchas funciones no operan." },
        { titulo: "Curva de aprendizaje", explicacion: "Los usuarios necesitan capacitación constante." }
      ]
    },
    cuadroComparativo: {
      titulo: "Microsoft 365 vs. Google Workspace",
      columnas: ["Característica", "Microsoft 365", "Google Workspace"],
      filas: [
        ["Correo", "Outlook / Exchange", "Gmail"],
        ["Documentos", "Word, Excel, PowerPoint", "Docs, Sheets, Slides"],
        ["Almacenamiento", "OneDrive / SharePoint", "Google Drive"],
        ["Colaboración", "Teams", "Meet / Chat"],
        ["Enfoque", "Empresas tradicionales", "Startups y empresas modernas"]
      ]
    },
    videos: [
      { titulo: "Instalación y activación de Microsoft 365", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v5_1", duracion: "14:30" },
      { titulo: "Reparación de perfiles de Outlook", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v5_2", duracion: "16:45" },
      { titulo: "Soporte básico a Microsoft Teams", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v5_3", duracion: "12:20" },
      { titulo: "Gestión de licencias de software empresarial", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v5_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-004-2do-t2-6", modulo: "esp-004", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Soporte avanzado a impresoras y dispositivos de imagen",
    introduccion: "Las impresoras, escáneres y multifuncionales son los dispositivos que más dolores de cabeza dan en una oficina. El técnico de soporte de nivel 2 debe dominar la configuración de impresoras de red, la gestión de colas de impresión, los controladores y la resolución de problemas complejos de impresión.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El protocolo IPP (Internet Printing Protocol) está reemplazando al antiguo LPR/LPD. Las impresoras modernas se conectan por IPP sobre HTTPS (puerto 631), lo que permite impresión segura desde cualquier lugar, incluso a través de Internet." },
    paraQueSirve: "• Configurar impresoras locales y de red\n• Gestionar colas de impresión y el servicio Spooler\n• Instalar y actualizar controladores\n• Diagnosticar problemas complejos de impresión",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Tipos de conexión de impresoras", contenido: "<p>Las formas en que una impresora se conecta a la red:</p><ul style='padding-left:1.5rem;'><li><strong>USB local:</strong> Conectada directamente a un PC. Solo ese PC puede imprimir (a menos que se comparta).</li><li><strong>Red (Ethernet/WiFi):</strong> Conectada directamente a la red. Tiene su propia IP. Todos los PCs pueden imprimir.</li><li><strong>Servidor de impresión:</strong> Un servidor Windows o Linux gestiona todas las impresoras de la organización.</li><li><strong>Nube (Cloud Print):</strong> Servicios como Mopria o soluciones del fabricante para imprimir desde cualquier lugar.</li></ul>" },
        { titulo: "6.2 Configuración de impresoras de red", contenido: "<p>Pasos para agregar una impresora de red en Windows:</p><ol style='padding-left:1.5rem;'><li>Obtener la IP de la impresora (desde el panel de la impresora o el router).</li><li>En Windows: 'Configuración > Dispositivos > Impresoras y escáneres > Agregar impresora'.</li><li>Si no se detecta automáticamente: 'La impresora que deseo no está en la lista' > 'Agregar por dirección TCP/IP'.</li><li>Instalar el controlador (desde Windows Update o el sitio del fabricante).</li><li>Imprimir una página de prueba.</li></ol>" },
        { titulo: "6.3 El servicio Spooler de impresión", contenido: "<p>El 'cuello de botella' de la impresión en Windows:</p><ul style='padding-left:1.5rem;'><li><strong>Qué hace:</strong> Gestiona la cola de trabajos de impresión. Cuando falla, no se puede imprimir ni ver las impresoras.</li><li><strong>Cómo reiniciarlo:</strong> <code>net stop spooler</code> y luego <code>net start spooler</code> en CMD como administrador. O desde services.msc.</li><li><strong>Limpiar la cola manualmente:</strong> Borrar archivos en <code>C:\Windows\System32\spool\PRINTERS</code> (con el servicio detenido).</li></ul>" },
        { titulo: "6.4 Controladores (Drivers) de impresora", contenido: "<p>El puente entre el sistema operativo y la impresora:</p><ul style='padding-left:1.5rem;'><li><strong>Controlador universal:</strong> Funciona con múltiples modelos del mismo fabricante (ej. HP Universal Print Driver).</li><li><strong>Controlador específico:</strong> Optimizado para un modelo exacto. Ofrece todas las funciones.</li><li><strong>Controlador genérico:</strong> 'Generic / Text Only' o 'Microsoft IPP Class Driver'. Funcionalidad básica.</li><li><strong>Actualización:</strong> Siempre descargar del sitio oficial del fabricante, nunca de terceros.</li></ul>" },
        { titulo: "6.5 Troubleshooting avanzado de impresión", contenido: "<p>Problemas complejos y sus soluciones:</p><ul style='padding-left:1.5rem;'><li><strong>Impresora 'sin conexión' pero encendida:</strong> Verificar IP, ping a la impresora, reiniciar Spooler.</li><li><strong>Impresión lenta:</strong> Revisar resolución (DPI), desactivar 'Impresión a doble cara' si no se usa, actualizar firmware.</li><li><strong>Manchas o líneas en la impresión:</strong> Limpieza de cabezales (inyección) o reemplazo de tambor/fusor (láser).</li><li><strong>Atascos frecuentes:</strong> Rodillos de alimentación gastados, humedad en el papel, o tipo de papel incorrecto.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Compartido", explicacion: "Un solo dispositivo para muchos usuarios." },
      { titulo: "Crítico", explicacion: "Su fallo detiene la operación de oficinas enteras." },
      { titulo: "Mecánico", explicacion: "Tiene partes móviles que se desgastan." },
      { titulo: "Multiformato", explicacion: "Imprime, escanea, copia y a veces envía fax." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Centralización", explicacion: "Una impresora de red sirve a toda la oficina." },
        { titulo: "Funcionalidad", explicacion: "Multifuncionales todo-en-uno." },
        { titulo: "Costo por página", explicacion: "Menor que las impresoras domésticas." }
      ],
      desventajas: [
        { titulo: "Punto único de fallo", explicacion: "Si se cae, nadie imprime." },
        { titulo: "Mantenimiento", explicacion: "Requiere limpieza y repuestos periódicos." },
        { titulo: "Complejidad", explicacion: "Configuración de red y controladores puede ser tricky." }
      ]
    },
    cuadroComparativo: {
      titulo: "Láser vs. Inyección de tinta en empresa",
      columnas: ["Característica", "Láser", "Inyección de tinta"],
      filas: [
        ["Costo por página", "Bajo", "Alto"],
        ["Velocidad", "Alta", "Media-Baja"],
        ["Calidad de fotos", "Media", "Alta"],
        ["Mantenimiento", "Bajo (tóner no se seca)", "Alto (cabezales se obstruyen)"],
        ["Ideal para", "Documentos de texto, alto volumen", "Fotos, bajo volumen, color"]
      ]
    },
    videos: [
      { titulo: "Configurar impresora de red en Windows", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v6_1", duracion: "14:30" },
      { titulo: "Reiniciar el Spooler de impresión", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v6_2", duracion: "10:45" },
      { titulo: "Instalación de controladores de impresora", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v6_3", duracion: "12:20" },
      { titulo: "Troubleshooting avanzado de impresión", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v6_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-004-2do-t2-7", modulo: "esp-004", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Virtualización básica para entornos de soporte",
    introduccion: "La virtualización permite ejecutar múltiples sistemas operativos en un solo equipo físico. Para el técnico de soporte, dominar conceptos básicos de virtualización es esencial para crear entornos de prueba, aislar aplicaciones problemáticas y entender la infraestructura moderna de TI.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Antes de la virtualización, los servidores físicos utilizaban solo el 10-15% de su capacidad. Con la virtualización, ese uso sube al 70-80%, reduciendo drásticamente el consumo de energía, espacio y costos de hardware." },
    paraQueSirve: "• Comprender los conceptos de hipervisor y máquina virtual\n• Crear y gestionar VMs con VirtualBox o VMware Workstation\n• Usar máquinas virtuales como entorno de pruebas seguro\n• Entender la base de la computación en la nube",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Conceptos fundamentales de virtualización", contenido: "<p>Terminología esencial:</p><ul style='padding-left:1.5rem;'><li><strong>Host:</strong> El equipo físico (hardware real) donde corre la virtualización.</li><li><strong>Huésped (Guest):</strong> El sistema operativo virtual que se ejecuta dentro del host.</li><li><strong>Hipervisor:</strong> El software que crea y gestiona las máquinas virtuales.</li><li><strong>Snapshot:</strong> Una 'foto' del estado de la VM en un momento dado. Permite volver atrás si algo sale mal.</li></ul>" },
        { titulo: "7.2 Tipos de hipervisores", contenido: "<p>Dos categorías principales:</p><ul style='padding-left:1.5rem;'><li><strong>Tipo 1 (Bare-metal):</strong> Se instala directamente sobre el hardware. Ejemplos: VMware ESXi, Microsoft Hyper-V, Proxmox. Usados en servidores y centros de datos.</li><li><strong>Tipo 2 (Hosted):</strong> Se instala sobre un sistema operativo existente. Ejemplos: VirtualBox, VMware Workstation, Parallels. Usados en PCs de escritorio para pruebas y desarrollo.</li></ul>" },
        { titulo: "7.3 Creación de una VM con VirtualBox", contenido: "<p>Pasos básicos (VirtualBox es gratuito y multiplataforma):</p><ol style='padding-left:1.5rem;'><li>Descargar e instalar VirtualBox desde virtualbox.org.</li><li>Descargar la ISO del sistema operativo a instalar (ej. Ubuntu, Windows 10).</li><li>En VirtualBox: 'Nueva' > Asignar nombre, tipo y versión del SO.</li><li>Asignar RAM (mínimo 2 GB para Windows 10) y crear disco duro virtual (VDI, dinámico, 40 GB).</li><li>Configurar la VM: montar la ISO en 'Almacenamiento', ajustar red (NAT o Puente).</li><li>Iniciar la VM e instalar el SO como si fuera un equipo real.</li><li>Instalar 'Guest Additions' para mejorar integración (portapapeles compartido, carpetas compartidas, mejor resolución).</li></ol>" },
        { titulo: "7.4 Casos de uso de VMs en soporte técnico", contenido: "<p>¿Para qué usa un técnico de soporte las máquinas virtuales?</p><ul style='padding-left:1.5rem;'><li><strong>Entorno de pruebas:</strong> Probar software sospechoso o configuraciones riesgosas sin afectar el equipo real.</li><li><strong>Compatibilidad:</strong> Ejecutar aplicaciones antiguas que solo funcionan en Windows XP o Windows 7.</li><li><strong>Capacitación:</strong> Crear laboratorios para practicar sin riesgo.</li><li><strong>Recuperación:</strong> Arrancar una VM con un SO de rescate para recuperar datos de un disco dañado.</li><li><strong>Aislamiento:</strong> Ejecutar software de un solo uso sin 'ensuciar' el sistema principal.</li></ul>" },
        { titulo: "7.5 Introducción a la nube y contenedores", contenido: "<p>La evolución natural de la virtualización:</p><ul style='padding-left:1.5rem;'><li><strong>Cloud (IaaS):</strong> AWS EC2, Azure VMs, Google Compute. 'Alquilar' VMs en Internet en lugar de tenerlas físicamente.</li><li><strong>Contenedores (Docker):</strong> Más ligeros que las VMs. Comparten el kernel del host pero aíslan las aplicaciones. Ideales para desplegar software rápidamente.</li><li><strong>Diferencia clave:</strong> Una VM virtualiza el hardware; un contenedor virtualiza el sistema operativo.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Aislada", explicacion: "Cada VM es independiente del host y de otras VMs." },
      { titulo: "Portable", explicacion: "Una VM se puede mover entre hosts físicos." },
      { titulo: "Eficiente", explicacion: "Aprovecha mejor el hardware físico." },
      { titulo: "Flexible", explicacion: "Se puede crear, clonar o destruir en minutos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Las pruebas no afectan el equipo real." },
        { titulo: "Ahorro", explicacion: "Menos hardware físico que comprar y mantener." },
        { titulo: "Rapidez", explicacion: "Desplegar un nuevo servidor toma minutos, no días." }
      ],
      desventajas: [
        { titulo: "Rendimiento", explicacion: "Una VM siempre es más lenta que el hardware real." },
        { titulo: "Complejidad", explicacion: "Requiere conocimientos adicionales." },
        { titulo: "Licenciamiento", explicacion: "Cada VM con Windows necesita su propia licencia." }
      ]
    },
    cuadroComparativo: {
      titulo: "VM vs. Contenedor",
      columnas: ["Característica", "Máquina Virtual", "Contenedor (Docker)"],
      filas: [
        ["Tamaño", "GBs (SO completo)", "MBs (solo la app + librerías)"],
        ["Arranque", "Minutos", "Segundos"],
        ["Aislamiento", "Total (SO propio)", "Parcial (comparte kernel)"],
        ["Uso típico", "SOs diferentes, pruebas", "Microservicios, despliegue rápido"],
        ["Overhead", "Alto", "Muy bajo"]
      ]
    },
    videos: [
      { titulo: "Instalar y configurar VirtualBox desde cero", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v7_1", duracion: "20:30" },
      { titulo: "Crear tu primera máquina virtual", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v7_2", duracion: "16:45" },
      { titulo: "Snapshots: tu red de seguridad en VMs", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v7_3", duracion: "12:20" },
      { titulo: "Diferencias entre VMs y contenedores Docker", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v7_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-004-2do-t2-8", modulo: "esp-004", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Gestión de activos TI y control de inventario",
    introduccion: "Una organización no puede proteger ni mantener lo que no sabe que tiene. La gestión de activos TI (ITAM) es la disciplina que permite conocer, controlar y optimizar todos los recursos tecnológicos de la empresa, desde laptops hasta licencias de software.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las empresas pierden en promedio el 30% de su gasto en software por licencias compradas pero no usadas (shelfware). Un buen inventario puede ahorrar miles de dólares al año en licencias innecesarias." },
    paraQueSirve: "• Mantener un inventario actualizado de hardware y software\n• Utilizar herramientas de gestión de activos (GLPI, Snipe-IT)\n• Gestionar el ciclo de vida de los equipos\n• Optimizar el uso de licencias de software",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 ¿Qué es un activo TI?", contenido: "<p>Cualquier recurso tecnológico con valor para la organización:</p><ul style='padding-left:1.5rem;'><li><strong>Hardware:</strong> PCs, laptops, servidores, switches, routers, impresoras, móviles, monitores.</li><li><strong>Software:</strong> Sistemas operativos, aplicaciones, licencias, suscripciones.</li><li><strong>Información:</strong> Bases de datos, documentos críticos (también son activos).</li><li><strong>Cada activo debe tener:</strong> ID único, número de serie, modelo, ubicación, usuario asignado, fecha de compra, garantía.</li></ul>" },
        { titulo: "8.2 Herramientas de gestión de activos", contenido: "<p>Software especializado para mantener el inventario:</p><ul style='padding-left:1.5rem;'><li><strong>GLPI:</strong> Open source, muy completo. Gestiona activos, tickets de soporte y documentación.</li><li><strong>Snipe-IT:</strong> Open source, moderno, enfocado en gestión de activos y licencias.</li><li><strong>Spiceworks:</strong> Gratuito con inventario automático de red.</li><li><strong>Empresariales:</strong> ServiceNow, ManageEngine, Flexera (costosos pero potentes).</li></ul>" },
        { titulo: "8.3 Etiquetado y codificación", contenido: "<p>Cómo identificar físicamente los activos:</p><ul style='padding-left:1.5rem;'><li><strong>Código de barras / QR:</strong> Cada activo tiene una etiqueta escaneable con su ID.</li><li><strong>Convención de nombres:</strong> Ej. <code>LAP-2024-001</code> (Laptop, año, número secuencial).</li><li><strong>Ubicación física:</strong> Edificio, piso, oficina, número de rack.</li><li><strong>Usuario asignado:</strong> Quién es el responsable del activo.</li></ul>" },
        { titulo: "8.4 Ciclo de vida de un activo TI", contenido: "<p>Las etapas por las que pasa todo equipo:</p><ol style='padding-left:1.5rem;'><li><strong>Planificación:</strong> Identificar la necesidad y el presupuesto.</li><li><strong>Adquisición:</strong> Compra o arrendamiento.</li><li><strong>Despliegue:</strong> Instalación, configuración y entrega al usuario.</li><li><strong>Operación:</strong> Uso diario con mantenimiento preventivo.</li><li><strong>Mantenimiento:</strong> Actualizaciones, reparaciones, upgrades.</li><li><strong>Retiro:</strong> Cuando llega al fin de su vida útil (típicamente 3-5 años para PCs).</li><li><strong>Disposición:</strong> Borrado seguro de datos y reciclaje responsable (RAEE).</li></ol>" },
        { titulo: "8.5 Auditoría de activos", contenido: "<p>Verificar que el inventario registrado coincide con la realidad:</p><ul style='padding-left:1.5rem;'><li><strong>Auditoría física:</strong> Recorrer las oficinas y escanear etiquetas para confirmar ubicación y estado.</li><li><strong>Auditoría de software:</strong> Usar herramientas de descubrimiento de red para detectar software instalado no licenciado.</li><li><strong>Frecuencia:</strong> Al menos una vez al año, o cuando hay cambios organizacionales grandes.</li><li><strong>Discrepancias:</strong> Documentar y corregir cualquier diferencia entre el inventario y la realidad.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Centralizada", explicacion: "Un solo lugar de verdad para todos los activos." },
      { titulo: "Dinámica", explicacion: "Se actualiza constantemente con cada movimiento." },
      { titulo: "Trazable", explicacion: "Se sabe quién tuvo qué equipo y cuándo." },
      { titulo: "Económica", explicacion: "Optimiza el gasto en TI." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control", explicacion: "Se sabe exactamente qué hay y dónde está." },
        { titulo: "Ahorro", explicacion: "Evita compras innecesarias y multas por licencias." },
        { titulo: "Seguridad", explicacion: "Permite rastrear equipos con datos sensibles." }
      ],
      desventajas: [
        { titulo: "Esfuerzo inicial", explicacion: "Crear el inventario desde cero es trabajo intenso." },
        { titulo: "Mantenimiento", explicacion: "Requiere disciplina para mantenerlo actualizado." },
        { titulo: "Costo de herramientas", explicacion: "Las soluciones enterprise son caras." }
      ]
    },
    cuadroComparativo: {
      titulo: "GLPI vs. Snipe-IT",
      columnas: ["Característica", "GLPI", "Snipe-IT"],
      filas: [
        ["Enfoque", "ITSM completo (activos + tickets)", "Gestión de activos pura"],
        ["Licencia", "GPL (open source)", "AGPL (open source)"],
        ["Curva de aprendizaje", "Alta (muchas funciones)", "Media (más intuitivo)"],
        ["Comunidad", "Muy grande (Europa)", "Grande (EE.UU.)"],
        ["Ideal para", "Empresas que quieren todo en uno", "Empresas enfocadas en inventario"]
      ]
    },
    videos: [
      { titulo: "Introducción a la gestión de activos TI", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v8_1", duracion: "14:30" },
      { titulo: "Instalar y configurar GLPI desde cero", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v8_2", duracion: "22:45" },
      { titulo: "Gestión de licencias de software", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v8_3", duracion: "16:20" },
      { titulo: "Auditoría física de activos TI", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v8_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-004-2do-t2-9", modulo: "esp-004", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Automatización básica de tareas de soporte",
    introduccion: "Repetir manualmente las mismas tareas es perder tiempo y aumentar el riesgo de errores. La automatización permite al técnico de soporte ejecutar tareas repetitivas de forma consistente, rápida y sin intervención humana, liberando tiempo para actividades de mayor valor.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un técnico de soporte promedio repite las mismas 20 tareas (crear usuario, resetear contraseña, mapear impresora) más de 100 veces al mes. Automatizarlas puede ahorrar hasta 40 horas de trabajo al mes." },
    paraQueSirve: "• Crear scripts básicos en PowerShell y Bash\n• Automatizar tareas repetitivas de soporte\n• Usar herramientas de automatización sin código (Power Automate)\n• Documentar procesos para su automatización futura",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 ¿Qué automatizar en soporte técnico?", contenido: "<p>Tareas ideales para automatizar:</p><ul style='padding-left:1.5rem;'><li><strong>Creación de usuarios:</strong> Script que crea la cuenta en AD, asigna grupo, crea buzón de correo y carpeta de red.</li><li><strong>Reset de contraseñas:</strong> Portal de autoservicio donde el usuario se resetea solo con validación de identidad.</li><li><strong>Instalación de software:</strong> Despliegue masivo de aplicaciones en múltiples PCs.</li><li><strong>Reportes:</strong> Generación automática de reportes de tickets, inventario o estado de servidores.</li><li><strong>Limpieza:</strong> Scripts que limpian archivos temporales, caché, logs antiguos.</li></ul>" },
        { titulo: "9.2 PowerShell para soporte en Windows", contenido: "<p>El lenguaje de automatización de Microsoft:</p><ul style='padding-left:1.5rem;'><li><strong>Crear usuario en AD:</strong> <code>New-ADUser -Name 'Juan Pérez' -SamAccountName jperez -Path 'OU=Usuarios,DC=empresa,DC=com'</code></li><li><strong>Resetear contraseña:</strong> <code>Set-ADAccountPassword jperez -NewPassword (ConvertTo-SecureString 'Nueva123!' -AsPlainText -Force)</code></li><li><strong>Obtener información del sistema:</strong> <code>Get-ComputerInfo</code></li><li><strong>Reiniciar un servicio:</strong> <code>Restart-Service -Name Spooler</code></li></ul>" },
        { titulo: "9.3 Bash scripting para soporte en Linux", contenido: "<p>Automatización en el mundo Linux:</p><ul style='padding-left:1.5rem;'><li><strong>Script de respaldo:</strong> <code>tar -czf /backup/home_$(date +%Y%m%d).tar.gz /home</code></li><li><strong>Actualizar todos los paquetes:</strong> <code>sudo apt update && sudo apt upgrade -y</code></li><li><strong>Monitoreo de disco:</strong> <code>df -h | awk '$5+0 > 85 {print $0}'</code> (alerta si uso > 85%)</li><li><strong>Automatización con cron:</strong> <code>0 2 * * * /scripts/backup.sh</code> (ejecuta backup diario a las 2 AM)</li></ul>" },
        { titulo: "9.4 Herramientas de automatización sin código", contenido: "<p>Para técnicos que no quieren programar:</p><ul style='padding-left:1.5rem;'><li><strong>Power Automate (Microsoft):</strong> Automatiza flujos entre aplicaciones (ej. cuando llega un correo con adjunto, guardarlo en OneDrive).</li><li><strong>Zapier:</strong> Conecta más de 5,000 apps sin código.</li><li><strong>N8N:</strong> Alternativa open source a Zapier, auto-hospedable.</li><li><strong>PDQ Deploy:</strong> Despliegue masivo de software en Windows.</li></ul>" },
        { titulo: "9.5 Buenas prácticas en automatización", contenido: "<p>Para no causar desastres:</p><ul style='padding-left:1.5rem;'><li><strong>Probar en entorno controlado:</strong> Nunca ejecutar un script nuevo en producción sin probarlo antes.</li><li><strong>Documentar:</strong> Cada script debe tener comentarios explicando qué hace.</li><li><strong>Versionar:</strong> Usar Git para controlar cambios en los scripts.</li><li><strong>Logs:</strong> Registrar qué hizo el script y si hubo errores.</li><li><strong>Rollback:</strong> Tener un plan para deshacer los cambios si algo sale mal.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Repetible", explicacion: "Hace lo mismo cada vez, sin variaciones." },
      { titulo: "Rápida", explicacion: "Ejecuta en segundos lo que a un humano le toma minutos." },
      { titulo: "Confiable", explicacion: "Sin errores humanos por cansancio o distracción." },
      { titulo: "Escalable", explicacion: "Funciona igual para 1 o 1,000 equipos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de tiempo", explicacion: "Libera al técnico para tareas de mayor valor." },
        { titulo: "Consistencia", explicacion: "Mismo resultado cada vez." },
        { titulo: "Disponibilidad 24/7", explicacion: "Los scripts pueden correr de noche o fines de semana." }
      ],
      desventajas: [
        { titulo: "Rigidez", explicacion: "No maneja bien situaciones no previstas." },
        { titulo: "Mantenimiento", explicacion: "Los scripts deben actualizarse cuando cambia el entorno." },
        { titulo: "Riesgo", explicacion: "Un script mal hecho puede causar daños masivos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tarea manual vs. automatizada",
      columnas: ["Aspecto", "Manual", "Automatizada"],
      filas: [
        ["Tiempo por ejecución", "10 minutos", "10 segundos"],
        ["Errores humanos", "Frecuentes", "Casi nulos"],
        ["Escalabilidad", "Baja (1 a la vez)", "Alta (100 a la vez)"],
        ["Costo a largo plazo", "Alto (horas hombre)", "Bajo (inversión inicial)"],
        ["Disponibilidad", "Horario laboral", "24/7/365"]
      ]
    },
    videos: [
      { titulo: "Introducción a PowerShell para soporte técnico", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v9_1", duracion: "18:30" },
      { titulo: "Automatizar creación de usuarios en AD", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v9_2", duracion: "16:45" },
      { titulo: "Scripts Bash para administración de Linux", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v9_3", duracion: "14:20" },
      { titulo: "Power Automate para flujos de soporte", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v9_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-004-2do-t2-10", modulo: "esp-004", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Proyecto integrador: Simulación de centro de soporte técnico",
    introduccion: "Es hora de poner en práctica todo lo aprendido. Este proyecto simula un centro de soporte técnico real donde el estudiante debe gestionar incidencias, aplicar soluciones, documentar procesos y demostrar competencias técnicas y de atención al usuario.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los centros de soporte técnico modernos usan métricas como el NPS (Net Promoter Score) para medir la lealtad del usuario. Un NPS superior a 50 se considera excelente, y superior a 70 es clase mundial." },
    paraQueSirve: "• Integrar todos los conocimientos del trimestre en un escenario real\n• Gestionar incidencias de principio a fin\n• Demostrar competencias técnicas y de atención al usuario\n• Elaborar documentación profesional de soporte",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Escenario del proyecto", contenido: "<p>Simulación de una empresa ficticia 'TecnoCorp' con 50 empleados:</p><ul style='padding-left:1.5rem;'><li><strong>Infraestructura:</strong> 50 PCs Windows 10/11, 2 servidores (AD + archivos), 10 impresoras de red, WiFi corporativo.</li><li><strong>Aplicaciones:</strong> Microsoft 365, ERP básico, antivirus corporativo.</li><li><strong>Usuarios:</strong> 5 departamentos (Gerencia, Contabilidad, Ventas, TI, RRHH).</li><li><strong>Tu rol:</strong> Técnico de soporte L2 con responsabilidades de administración básica.</li></ul>" },
        { titulo: "10.2 Incidencias a resolver", contenido: "<p>El estudiante recibirá 10 tickets simulados que debe gestionar:</p><ol style='padding-left:1.5rem;'><li>Usuario no puede iniciar sesión (cuenta bloqueada).</li><li>Impresora de red no responde.</li><li>PC lenta con alto uso de disco.</li><li>Solicitud de instalación de software nuevo.</li><li>Correo de phishing reportado por usuario.</li><li>Respaldo fallido en servidor de archivos.</li><li>Usuario no tiene acceso a carpeta compartida.</li><li>Actualización de Windows causó inestabilidad.</li><li>Solicitud de alta de nuevo empleado.</li><li>Equipo con posible infección de malware.</li></ol>" },
        { titulo: "10.3 Entregables del proyecto", contenido: "<p>Lo que el estudiante debe entregar:</p><ul style='padding-left:1.5rem;'><li><strong>Registro de tickets:</strong> Cada incidencia documentada en formato estándar (causa, solución, tiempo).</li><li><strong>Scripts de automatización:</strong> Al menos 2 scripts (PowerShell o Bash) que automaticen tareas del proyecto.</li><li><strong>Documentación técnica:</strong> Manual de procedimientos para las tareas más frecuentes.</li><li><strong>Informe ejecutivo:</strong> Resumen de métricas (tiempos de resolución, satisfacción, incidentes críticos).</li><li><strong>Presentación oral:</strong> Defensa del proyecto ante el evaluador.</li></ul>" },
        { titulo: "10.4 Criterios de evaluación", contenido: "<p>Cómo se calificará el proyecto:</p><ul style='padding-left:1.5rem;'><li><strong>Resolución técnica (40%):</strong> Efectividad y corrección de las soluciones aplicadas.</li><li><strong>Documentación (25%):</strong> Calidad, claridad y completitud de la documentación.</li><li><strong>Atención al usuario (20%):</strong> Comunicación, empatía y profesionalismo simulado.</li><li><strong>Automatización (15%):</strong> Creatividad y funcionalidad de los scripts desarrollados.</li></ul>" },
        { titulo: "10.5 Lecciones aprendidas y mejora continua", contenido: "<p>Al finalizar el proyecto, el estudiante debe reflexionar:</p><ul style='padding-left:1.5rem;'><li>¿Qué incidencias fueron más difíciles y por qué?</li><li>¿Qué procesos se podrían mejorar o automatizar?</li><li>¿Qué habilidades necesito fortalecer?</li><li>¿Cómo aplicaría lo aprendido en un entorno laboral real?</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Combina todos los conocimientos del trimestre." },
      { titulo: "Práctico", explicacion: "Simula un entorno laboral real." },
      { titulo: "Evaluable", explicacion: "Criterios claros y objetivos de calificación." },
      { titulo: "Reflexivo", explicacion: "Fomenta el aprendizaje de la experiencia." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Experiencia real", explicacion: "Prepara para el mundo laboral." },
        { titulo: "Portafolio", explicacion: "El proyecto puede mostrarse a futuros empleadores." },
        { titulo: "Confianza", explicacion: "Valida las competencias adquiridas." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere integrar muchos conocimientos." },
        { titulo: "Tiempo", explicacion: "Un proyecto bien hecho lleva semanas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Niveles de desempeño en el proyecto",
      columnas: ["Criterio", "Insuficiente", "Aceptable", "Destacado"],
      filas: [
        ["Resolución técnica", "Resuelve menos del 50% correctamente", "Resuelve el 70-89% correctamente", "Resuelve el 90-100% con soluciones óptimas"],
        ["Documentación", "Incompleta o confusa", "Completa pero básica", "Profesional, clara y con mejoras propuestas"],
        ["Atención al usuario", "Frío o técnico", "Profesional y claro", "Empático, proactivo y educativo"],
        ["Automatización", "Sin scripts o no funcionales", "Scripts básicos funcionales", "Scripts innovadores con logs y manejo de errores"]
      ]
    },
    videos: [
      { titulo: "Cómo abordar un proyecto de soporte técnico", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v10_1", duracion: "16:30" },
      { titulo: "Documentación profesional de incidencias", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v10_2", duracion: "14:45" },
      { titulo: "Métricas de soporte: NPS, CSAT, FCR", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v10_3", duracion: "12:20" },
      { titulo: "Presentación efectiva de proyectos técnicos", url: "https://www.youtube.com/watch?v=esp004_2do_t2_v10_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];