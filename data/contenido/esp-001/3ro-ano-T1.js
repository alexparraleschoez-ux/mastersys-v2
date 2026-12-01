/**
 * ESP-001: Sistemas Operativos y Aplicaciones
 * Nivel: 3ro BTI | Trimestre 1
 * 10 temas de Entornos Empresariales y Avanzados
 */

export const temasEsp001_3ro_T1 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-001-3ro-t1-1", modulo: "esp-001", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Introducción a Sistemas Operativos de Servidor: Windows Server vs. Linux Server",
    introduccion: "En el mundo empresarial, los servidores son el corazón de la infraestructura TI. A diferencia de los sistemas de escritorio, los SO de servidor están optimizados para estabilidad, seguridad y gestión de recursos compartidos. Windows Server y Linux Server dominan el mercado, cada uno con sus fortalezas, filosofías y casos de uso ideales.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más del 90% de la nube pública mundial (AWS, Azure, Google Cloud) y el 100% de las supercomputadoras funcionan con Linux. Sin embargo, Windows Server sigue siendo el rey indiscutible en entornos corporativos que dependen de Active Directory y aplicaciones Microsoft." },
    paraQueSirve: "• Diferenciar las arquitecturas y propósitos de los SO de servidor\n• Elegir la plataforma adecuada según las necesidades de la empresa\n• Comprender los modelos de licenciamiento (CALs vs. Open Source)\n• Prepararte para la administración de centros de datos",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Características de un SO de Servidor", contenido: "<p>A diferencia de un SO de escritorio, un servidor prioriza:</p><ul style='padding-left:1.5rem;'><li><strong>Estabilidad (Uptime):</strong> Diseñados para funcionar años sin reiniciar.</li><li><strong>Seguridad:</strong> Menos servicios expuestos, auditoría granular.</li><li><strong>Gestión de recursos:</strong> Optimizados para manejar múltiples conexiones simultáneas, no para gráficos o multimedia.</li><li><strong>Sin interfaz gráfica (Headless):</strong> Muchos servidores Linux y Windows Server Core se administran solo por terminal para ahorrar recursos y reducir la superficie de ataque.</li></ul>" },
        { titulo: "1.2 Windows Server", contenido: "<p>El estándar en entornos corporativos tradicionales:</p><ul style='padding-left:1.5rem;'><li><strong>Fortalezas:</strong> Integración nativa con Active Directory, Exchange, SharePoint y herramientas de administración gráfica (GUI) como Server Manager.</li><li><strong>Modelo de licencias:</strong> Costoso. Requiere licencia del servidor + CALs (Client Access Licenses) por cada usuario o dispositivo que se conecte.</li><li><strong>Versiones:</strong> Standard (para entornos físicos o virtualización ligera) y Datacenter (para virtualización masiva con Hyper-V ilimitado).</li></ul>" },
        { titulo: "1.3 Linux Server", contenido: "<p>El motor de Internet y la nube:</p><ul style='padding-left:1.5rem;'><li><strong>Fortalezas:</strong> Estabilidad extrema, seguridad, rendimiento y costo cero de licencias. Dominio absoluto en servidores web (Apache/Nginx), bases de datos (MySQL/PostgreSQL) y contenedores (Docker/Kubernetes).</li><li><strong>Modelo de licencias:</strong> Gratuito (Debian, Ubuntu Server, Rocky Linux) o con soporte de pago empresarial (Red Hat Enterprise Linux, SUSE, Ubuntu Pro).</li><li><strong>Administración:</strong> Principalmente por línea de comandos (SSH), aunque existen paneles web como Cockpit o Webmin.</li></ul>" },
        { titulo: "1.4 ¿Cuándo elegir cada uno?", contenido: "<p><strong>Elige Windows Server si:</strong> Tu empresa depende de Active Directory, necesitas ejecutar aplicaciones .NET legacy, o tu equipo de TI solo sabe administrar entornos Microsoft.</p><p><strong>Elige Linux Server si:</strong> Necesitas un servidor web, base de datos, servidor de archivos de alto rendimiento, o quieres ahorrar en licencias y tienes personal con conocimientos de CLI.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Alta Disponibilidad", explicacion: "Diseñados para operar 24/7/365." },
      { titulo: "Escalabilidad", explicacion: "Soportan desde 1 hasta miles de usuarios." },
      { titulo: "Gestión Remota", explicacion: "Administrados predominantemente por red (RDP, SSH)." },
      { titulo: "Servicios de Red", explicacion: "Incluyen DNS, DHCP, Web, FTP, etc." },
      { titulo: "Auditoría", explicacion: "Logs detallados de cada acción del sistema." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Windows: Facilidad de uso", explicacion: "Interfaz gráfica familiar y documentación abundante." },
        { titulo: "Windows: Ecosistema", explicacion: "Integración perfecta con herramientas Microsoft." },
        { titulo: "Linux: Costo", explicacion: "Sin costos de licencias de software base." },
        { titulo: "Linux: Rendimiento", explicacion: "Menor consumo de recursos, mayor eficiencia." }
      ],
      desventajas: [
        { titulo: "Windows: Costo", explicacion: "Licencias de servidor y CALs muy elevadas." },
        { titulo: "Windows: Recursos", explicacion: "Requiere más RAM y CPU solo para el SO." },
        { titulo: "Linux: Curva de aprendizaje", explicacion: "Requiere dominar la terminal y conceptos de red." },
        { titulo: "Linux: Soporte", explicacion: "En versiones gratuitas, depende de la comunidad." }
      ]
    },
    cuadroComparativo: {
      titulo: "Windows Server vs. Linux Server",
      columnas: ["Característica", "Windows Server", "Linux Server"],
      filas: [
        ["Interfaz", "GUI completa o Server Core", "CLI (Terminal) o paneles web"],
        ["Licenciamiento", "Pago por núcleo + CALs", "Gratuito o soporte de pago"],
        ["Sistema de archivos", "NTFS, ReFS", "ext4, XFS, Btrfs, ZFS"],
        ["Administración remota", "RDP, PowerShell, WinRM", "SSH, Webmin, Cockpit"],
        ["Uso ideal", "Active Directory, Apps Microsoft", "Web, Cloud, Bases de datos, Contenedores"],
        ["Actualizaciones", "Windows Update (requiere reinicios)", "Gestor de paquetes (a menudo sin reinicio)"]
      ]
    },
    videos: [
      { titulo: "Windows Server vs Linux: ¿Cuál elegir?", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v1_1", duracion: "14:30" },
      { titulo: "Introducción a Windows Server 2022", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v1_2", duracion: "18:45" },
      { titulo: "Instalación de Ubuntu Server paso a paso", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v1_3", duracion: "12:20" },
      { titulo: "Administración de servidores sin interfaz gráfica", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v1_4", duracion: "15:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-001-3ro-t1-2", modulo: "esp-001", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Active Directory Avanzado: Unidades Organizativas (OU) y Políticas de Grupo (GPO)",
    introduccion: "Active Directory (AD) no es solo un directorio de usuarios; es el cerebro de la red corporativa. Las Unidades Organizativas (OU) permiten estructurar la empresa lógicamente, mientras que las Políticas de Grupo (GPO) permiten aplicar configuraciones de seguridad y entorno a cientos de equipos y usuarios de forma centralizada y automática.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una sola GPO mal configurada puede bloquear el acceso a Internet de toda la empresa o deshabilitar el Administrador de Tareas de todos los empleados. Por eso, las GPOs deben probarse siempre en una OU de 'Pruebas' antes de aplicarse a toda la organización." },
    paraQueSirve: "• Estructurar lógicamente los objetos de Active Directory\n• Automatizar la configuración de equipos y usuarios\n• Restringir acciones de los usuarios por seguridad\n• Desplegar software de forma masiva\n• Prepararte para el rol de Administrador de Sistemas",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Unidades Organizativas (OU)", contenido: "<p>Las OU son contenedores dentro de un dominio que permiten organizar usuarios, equipos, grupos y otras OU.</p><ul style='padding-left:1.5rem;'><li><strong>Propósito:</strong> Reflejar la estructura de la empresa (ej: OU 'Ventas', OU 'Recursos Humanos', OU 'Servidores').</li><li><strong>Delegación:</strong> Permiten dar permisos de administración a un usuario específico solo para esa OU (ej: el jefe de TI de la sucursal solo administra la OU 'Sucursal').</li><li><strong>Aplicación de GPO:</strong> Las GPOs se vinculan a las OU, no a los usuarios individuales.</li></ul>" },
        { titulo: "2.2 Políticas de Grupo (GPO)", contenido: "<p>Las GPOs son colecciones de configuraciones que se aplican a usuarios o equipos.</p><ul style='padding-left:1.5rem;'><li><strong>Configuración del equipo:</strong> Se aplica al iniciar el equipo, sin importar quién inicie sesión (ej: configurar firewall, instalar software).</li><li><strong>Configuración del usuario:</strong> Se aplica al iniciar sesión el usuario, sin importar en qué equipo lo haga (ej: mapear unidades de red, bloquear Panel de Control).</li></ul>" },
        { titulo: "2.3 Orden de procesamiento de GPO (LSDOU)", contenido: "<p>Cuando hay múltiples GPOs, se aplican en un orden específico. La última en aplicarse 'gana' (sobrescribe a las anteriores):</p><ol style='padding-left:1.5rem;'><li><strong>L</strong>ocal: Política del equipo local.</li><li><strong>S</strong>itio: Aplicada a todo el sitio de Active Directory.</li><li><strong>D</strong>ominio: Aplicada a todo el dominio.</li><li><strong>O</strong>rganizational <strong>U</strong>nit: Aplicada a la OU específica (tiene mayor precedencia).</li></ol><p>Excepción: Las opciones 'No anular' (Enforced) y 'Bloquear herencia' modifican este comportamiento.</p>" },
        { titulo: "2.4 Filtrado de Seguridad y WMI", contenido: "<p>No siempre quieres que una GPO se aplique a TODOS los objetos de una OU:</p><ul style='padding-left:1.5rem;'><li><strong>Filtrado de seguridad:</strong> En la pestaña 'Delegación' de la GPO, puedes agregar un grupo de seguridad específico y darle permiso de 'Lectura' y 'Aplicar directiva de grupo'. Así, la GPO solo afecta a los miembros de ese grupo.</li><li><strong>Filtro WMI:</strong> Permite aplicar la GPO solo si se cumple una condición del sistema (ej: 'Solo aplicar si el SO es Windows 11').</li></ul>" },
        { titulo: "2.5 Comandos esenciales de GPO", contenido: "<p>Para solucionar problemas de GPO en un equipo cliente:</p><ul style='padding-left:1.5rem;'><li><code>gpupdate /force</code>: Fuerza la actualización inmediata de las políticas.</li><li><code>gpresult /r</code>: Muestra un resumen de las GPOs aplicadas al usuario y equipo actual.</li><li><code>gpresult /h reporte.html</code>: Genera un informe HTML detallado y fácil de leer.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Centralizado", explicacion: "Una sola configuración para cientos de equipos." },
      { titulo: "Automático", explicacion: "Se aplica al iniciar sesión o el equipo." },
      { titulo: "Jerárquico", explicacion: "Herencia desde el dominio hasta la OU." },
      { titulo: "Flexible", explicacion: "Filtrado por grupos de seguridad o WMI." },
      { titulo: "Auditable", explicacion: "Se puede saber qué política cambió qué configuración." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de tiempo", explicacion: "No hay que configurar equipo por equipo." },
        { titulo: "Consistencia", explicacion: "Todos los equipos tienen la misma configuración." },
        { titulo: "Seguridad", explicacion: "Permite bloquear acciones peligrosas masivamente." },
        { titulo: "Despliegue", explicacion: "Instalación de software automática." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Malas configuraciones pueden afectar a toda la red." },
        { titulo: "Tiempo de propagación", explicacion: "Los cambios pueden tardar hasta 90 minutos en aplicarse." },
        { titulo: "Conflictos", explicacion: "Múltiples GPOs pueden sobrescribirse entre sí." },
        { titulo: "Curva de aprendizaje", explicacion: "Requiere entender bien el orden LSDOU." }
      ]
    },
    cuadroComparativo: {
      titulo: "Configuración Manual vs. GPO",
      columnas: ["Aspecto", "Configuración Manual", "Política de Grupo (GPO)"],
      filas: [
        ["Tiempo", "Alto (equipo por equipo)", "Bajo (centralizado)"],
        ["Consistencia", "Baja (error humano)", "Alta (automática)"],
        ["Reversión", "Lenta y propensa a errores", "Rápida (deshabilitar la GPO)"],
        ["Escalabilidad", "Imposible en grandes empresas", "Diseñada para miles de equipos"],
        ["Auditoría", "Difícil de rastrear", "Registro centralizado"]
      ]
    },
    videos: [
      { titulo: "Crear y vincular GPOs en Active Directory", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v2_1", duracion: "16:30" },
      { titulo: "Orden de procesamiento LSDOU explicado", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v2_2", duracion: "12:45" },
      { titulo: "Filtrado de seguridad en GPOs", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v2_3", duracion: "11:20" },
      { titulo: "Solucionar problemas con gpresult", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v2_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-001-3ro-t1-3", modulo: "esp-001", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Servicios de Red en Linux: DHCP, DNS y Servidor Web (Apache/Nginx)",
    introduccion: "Linux es la plataforma preferida para ofrecer servicios de red debido a su estabilidad y bajo consumo de recursos. Un técnico debe saber cómo instalar y configurar un servidor que asigne IPs (DHCP), resuelva nombres (DNS) y aloje páginas web (Apache/Nginx), ya que son los pilares de cualquier infraestructura TI.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más del 65% de todos los sitios web del mundo están alojados en servidores Linux ejecutando Apache o Nginx. Incluso si una empresa usa Windows en los escritorios, es muy probable que su sitio web o intranet corra en Linux." },
    paraQueSirve: "• Configurar servicios de red esenciales en Linux\n• Entender el flujo de una petición web\n• Gestionar asignación dinámica de IPs\n• Resolver problemas de conectividad y nombres\n• Prepararte para certificaciones como LPIC-1",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Servidor DHCP (isc-dhcp-server)", contenido: "<p>Asigna direcciones IP automáticamente a los clientes de la red.</p><ul style='padding-left:1.5rem;'><li><strong>Instalación (Ubuntu/Debian):</strong> <code>sudo apt install isc-dhcp-server</code></li><li><strong>Configuración:</strong> Se edita <code>/etc/dhcp/dhcpd.conf</code> definiendo el rango de IPs (subnet), la puerta de enlace (routers) y los servidores DNS.</li><li><strong>Reservas:</strong> Se puede asignar una IP fija a un dispositivo específico basándose en su dirección MAC.</li></ul>" },
        { titulo: "3.2 Servidor DNS (BIND9)", contenido: "<p>Traduce nombres de dominio (ej. www.empresa.com) a direcciones IP.</p><ul style='padding-left:1.5rem;'><li><strong>Instalación:</strong> <code>sudo apt install bind9</code></li><li><strong>Conceptos:</strong> Zona directa (Nombre a IP) y Zona inversa (IP a Nombre).</li><li><strong>Archivos clave:</strong> <code>named.conf.local</code> (define las zonas) y los archivos de zona en <code>/etc/bind/</code>.</li><li><strong>Prueba:</strong> Se usa el comando <code>dig</code> o <code>nslookup</code> desde un cliente para verificar la resolución.</li></ul>" },
        { titulo: "3.3 Servidor Web: Apache2", content: "<p>El servidor web más popular y tradicional.</p><ul style='padding-left:1.5rem;'><li><strong>Instalación:</strong> <code>sudo apt install apache2</code></li><li><strong>Directorio por defecto:</strong> <code>/var/www/html</code></li><li><strong>Virtual Hosts:</strong> Permite alojar múltiples sitios web en un solo servidor configurando archivos en <code>/etc/apache2/sites-available/</code>.</li><li><strong>Comandos:</strong> <code>sudo systemctl status apache2</code>, <code>sudo a2ensite</code> (habilitar sitio), <code>sudo systemctl reload apache2</code>.</li></ul>" },
        { titulo: "3.4 Servidor Web: Nginx", contenido: "<p>Alternativa moderna a Apache, conocida por su alto rendimiento y bajo consumo de memoria.</p><ul style='padding-left:1.5rem;'><li><strong>Instalación:</strong> <code>sudo apt install nginx</code></li><li><strong>Arquitectura:</strong> Basado en eventos (asíncrono), lo que lo hace más eficiente que Apache (basado en procesos/hilos) bajo alta carga.</li><li><strong>Configuración:</strong> Los 'Server Blocks' se configuran en <code>/etc/nginx/sites-available/</code>.</li><li><strong>Uso ideal:</strong> Servir contenido estático, proxy inverso para aplicaciones Node.js o Python.</li></ul>" },
        { titulo: "3.5 Permisos y Seguridad Básica", contenido: "<p>Al configurar estos servicios, la seguridad es primordial:</p><ul style='padding-left:1.5rem;'><li><strong>Firewall:</strong> Permitir tráfico solo en los puertos necesarios (ej. <code>sudo ufw allow 80/tcp</code> para HTTP, <code>53</code> para DNS).</li><li><strong>Permisos de archivos:</strong> Los archivos web deben pertenecer a <code>www-data</code> y tener permisos 644, mientras que los directorios deben ser 755.</li><li><strong>Logs:</strong> Revisar <code>/var/log/apache2/error.log</code> o <code>/var/log/nginx/error.log</code> para diagnosticar fallos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Ligeros", explicacion: "Consumen pocos recursos en comparación con Windows." },
      { titulo: "Estables", explicacion: "Pueden correr por años sin reiniciar." },
      { titulo: "Configurables", explicacion: "Archivos de texto planos fáciles de versionar." },
      { titulo: "Seguros", explicacion: "Menor superficie de ataque y actualizaciones rápidas." },
      { titulo: "Estándar", explicacion: "Protocolos universales (RFCs)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Costo", explicacion: "Software libre y gratuito." },
        { titulo: "Rendimiento", explicacion: "Nginx maneja miles de conexiones simultáneas." },
        { titulo: "Flexibilidad", explicacion: "Total control sobre la configuración." },
        { titulo: "Comunidad", explicacion: "Documentación abundante y foros activos." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Requiere editar archivos de texto y usar terminal." },
        { titulo: "Soporte", explicacion: "En versiones comunitarias, no hay soporte telefónico." },
        { titulo: "Configuración", explicacion: "Un error de sintaxis en un archivo puede detener el servicio." }
      ]
    },
    cuadroComparativo: {
      titulo: "Apache vs. Nginx",
      columnas: ["Característica", "Apache", "Nginx"],
      filas: [
        ["Arquitectura", "Basado en procesos/hilos", "Basado en eventos (asíncrono)"],
        ["Archivos .htaccess", "Sí (configuración distribuida)", "No (todo en config central)"],
        ["Rendimiento estático", "Bueno", "Excelente"],
        ["Rendimiento dinámico", "Excelente (con PHP-FPM)", "Bueno (como proxy)"],
        ["Uso de memoria", "Alto bajo carga", "Muy bajo bajo carga"],
        ["Popularidad", "Tradicional, muy extendido", "Crecimiento rápido, favorito en cloud"]
      ]
    },
    videos: [
      { titulo: "Configurar servidor DHCP en Linux", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v3_1", duracion: "15:30" },
      { titulo: "Servidor DNS con BIND9 paso a paso", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v3_2", duracion: "18:45" },
      { titulo: "Apache vs Nginx: ¿Cuál elegir?", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v3_3", duracion: "12:20" },
      { titulo: "Configurar Virtual Hosts en Apache", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v3_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-001-3ro-t1-4", modulo: "esp-001", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Servicios de Red en Windows: WSUS, Servidor de Archivos e Impresión",
    introduccion: "En un entorno Windows, la centralización de actualizaciones y recursos es clave para la seguridad y la productividad. WSUS permite controlar las actualizaciones de Windows, mientras que los roles de Servidor de Archivos e Impresión optimizan el trabajo colaborativo y reducen costos de hardware.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Sin un servidor WSUS, si una empresa tiene 500 computadoras, cada una descargará la misma actualización de 500 MB de Internet, consumiendo 250 GB de ancho de banda. Con WSUS, se descarga una sola vez al servidor y se distribuye por la red local a alta velocidad." },
    paraQueSirve: "• Centralizar y aprobar actualizaciones de Windows\n• Configurar carpetas compartidas con permisos NTFS y de compartir\n• Gestionar impresoras de red de forma centralizada\n• Prepararte para el examen de certificación Windows Server",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 WSUS (Windows Server Update Services)", contenido: "<p>Servicio que permite a los administradores aprobar o rechazar actualizaciones de Microsoft antes de que se instalen en los equipos cliente.</p><ul style='padding-left:1.5rem;'><li><strong>Beneficios:</strong> Ahorro de ancho de banda, control sobre qué parches se instalan (evitando actualizaciones problemáticas), y cumplimiento de normativas.</li><li><strong>Funcionamiento:</strong> El servidor WSUS se sincroniza con Microsoft Update. Los clientes se configuran vía GPO para buscar actualizaciones en el servidor WSUS interno, no en Internet.</li><li><strong>Grupos de equipos:</strong> Permiten aprobar actualizaciones primero en un grupo de 'Pruebas' y luego en 'Producción'.</li></ul>" },
        { titulo: "4.2 Servidor de Archivos y Almacenamiento", contenido: "<p>Centraliza el almacenamiento de datos de la empresa.</p><ul style='padding-left:1.5rem;'><li><strong>Carpetas compartidas:</strong> Se configuran permisos de 'Compartir' (para acceso por red) y permisos 'NTFS' (para seguridad local y remota). El permiso más restrictivo siempre gana.</li><li><strong>Cuotas de disco (FSRM):</strong> File Server Resource Manager permite limitar el espacio que puede usar un usuario o carpeta, y bloquear tipos de archivos específicos (ej. .mp3, .exe).</li><li><strong>Shadow Copies (VSS):</strong> Permite a los usuarios restaurar versiones anteriores de sus archivos accidentalmente modificados o borrados, sin intervención del administrador.</li></ul>" },
        { titulo: "4.3 Servicios de Impresión", contenido: "<p>Centraliza la gestión de impresoras en la red.</p><ul style='padding-left:1.5rem;'><li><strong>Cola de impresión:</strong> El servidor gestiona la cola, liberando a los equipos cliente de procesar trabajos de impresión pesados.</li><li><strong>Implementación por GPO:</strong> Las impresoras se pueden mapear automáticamente en los equipos de los usuarios según su departamento o ubicación.</li><li><strong>Controladores:</strong> El servidor almacena los controladores para diferentes arquitecturas (x86, x64), facilitando la conexión de los clientes.</li></ul>" },
        { titulo: "4.4 DFS (Distributed File System)", contenido: "<p>Abstrae la ubicación física de los archivos.</p><ul style='padding-left:1.5rem;'><li><strong>DFS Namespaces:</strong> Permite agrupar carpetas compartidas en diferentes servidores en una estructura lógica única (ej. \\\\empresa.com\\datos), sin que el usuario sepa en qué servidor físico están.</li><li><strong>DFS Replication:</strong> Sincroniza carpetas entre varios servidores para alta disponibilidad y acceso local rápido en sucursales.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Centralizado", explicacion: "Un solo punto de administración." },
      { titulo: "Controlado", explicacion: "Aprobación manual de actualizaciones." },
      { titulo: "Eficiente", explicacion: "Ahorro de ancho de banda y recursos." },
      { titulo: "Seguro", explicacion: "Permisos granulares y auditoría." },
      { titulo: "Transparente", explicacion: "DFS oculta la complejidad de la infraestructura." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "WSUS evita instalar parches que rompen el sistema." },
        { titulo: "Rendimiento de red", explicacion: "Las actualizaciones y archivos se sirven localmente." },
        { titulo: "Productividad", explicacion: "Los usuarios encuentran sus archivos e impresoras fácilmente." },
        { titulo: "Recuperación", explicacion: "Shadow Copies salvan a los usuarios de sus propios errores." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "WSUS requiere mantenimiento de base de datos." },
        { titulo: "Almacenamiento", explicacion: "El servidor de archivos necesita discos grandes y redundantes (RAID)." },
        { titulo: "Punto de fallo", explicacion: "Si el servidor de impresión cae, nadie puede imprimir." }
      ]
    },
    cuadroComparativo: {
      titulo: "Permisos de Compartir vs. Permisos NTFS",
      columnas: ["Característica", "Permisos de Compartir", "Permisos NTFS"],
      filas: [
        ["Aplicación", "Solo acceso por red", "Acceso local y por red"],
        ["Nivel", "Carpeta completa", "Archivos y carpetas individuales"],
        ["Opciones", "Lectura, Cambio, Control Total", "Lectura, Escritura, Modificar, Control Total, etc."],
        ["Regla de oro", "Se recomienda dejar en 'Control Total' y restringir con NTFS", "Es el que realmente protege los datos"]
      ]
    },
    videos: [
      { titulo: "Instalar y configurar WSUS paso a paso", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v4_1", duracion: "22:30" },
      { titulo: "Permisos de Compartir vs NTFS explicados", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v4_2", duracion: "14:45" },
      { titulo: "Configurar Cuotas de Disco con FSRM", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v4_3", duracion: "16:20" },
      { titulo: "Implementar impresoras por GPO", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v4_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-001-3ro-t1-5", modulo: "esp-001", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Automatización de Tareas: Scripting básico en Windows (PowerShell)",
    introduccion: "Un administrador de sistemas que hace una tarea manualmente más de dos veces, está perdiendo el tiempo. PowerShell es el lenguaje de scripting y automatización más potente en el ecosistema Microsoft, permitiendo gestionar todo el sistema operativo y servicios como Active Directory mediante comandos y scripts.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "PowerShell no solo es para Windows. Con PowerShell Core (versión 7+), puedes administrar servidores Linux, macOS y servicios en la nube como Azure o AWS desde la misma consola, utilizando una sintaxis consistente." },
    paraQueSirve: "• Automatizar tareas repetitivas de administración\n• Gestionar Active Directory y Office 365 mediante scripts\n• Recopilar información del sistema de forma masiva\n• Prepararte para la administración moderna de TI (DevOps)",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 ¿Qué es PowerShell?", contenido: "<p>Es una consola de comandos y lenguaje de scripting basado en objetos (.NET), a diferencia del CMD tradicional que maneja solo texto.</p><ul style='padding-left:1.5rem;'><li><strong>Cmdlets:</strong> Comandos con formato Verbo-Sustantivo (ej. <code>Get-Process</code>, <code>New-Item</code>, <code>Restart-Computer</code>).</li><li><strong>Objetos:</strong> La salida de un comando no es texto, sino un objeto con propiedades que se pueden manipular (ej. <code>Get-Service | Where-Object Status -eq 'Running'</code>).</li></ul>" },
        { titulo: "5.2 Comandos esenciales (Cmdlets)", contenido: "<p>Comandos que todo técnico debe conocer:</p><ul style='padding-left:1.5rem;'><li><code>Get-Help nombre-cmdlet</code>: Muestra la documentación y ejemplos de uso.</li><li><code>Get-Service</code>: Lista los servicios del sistema.</li><li><code>Get-Process</code>: Muestra los procesos en ejecución.</li><li><code>Test-Connection</code>: El equivalente moderno al 'ping'.</li><li><code>Get-ChildItem</code> (o <code>ls</code>, <code>dir</code>): Lista archivos y carpetas.</li></ul>" },
        { titulo: "5.3 Tuberías (Pipes) y Filtrado", contenido: "<p>El poder de PowerShell está en encadenar comandos:</p><ul style='padding-left:1.5rem;'><li><strong>Pipe (|):</strong> Envía la salida de un comando como entrada al siguiente. Ej: <code>Get-Service | Stop-Service</code>.</li><li><strong>Where-Object:</strong> Filtra resultados. Ej: <code>Get-Process | Where-Object WorkingSet -gt 100MB</code> (muestra procesos que usan más de 100 MB de RAM).</li><li><strong>Select-Object:</strong> Muestra solo propiedades específicas. Ej: <code>Get-Process | Select-Object Name, Id</code>.</li></ul>" },
        { titulo: "5.4 Creación de Scripts (.ps1)", contenido: "<p>Un script es un archivo de texto con extensión <code>.ps1</code> que contiene múltiples comandos.</p><ol style='padding-left:1.5rem;'><li>Crear un archivo <code>mi_script.ps1</code> en el Bloc de notas o VS Code.</li><li>Escribir los comandos (ej. <code>Get-Date</code>, <code>Restart-Service Spooler</code>).</li><li>Para ejecutarlo, la política de ejecución debe permitirlo: <code>Set-ExecutionPolicy RemoteSigned</code> (como Administrador).</li><li>Ejecutar con <code>.\mi_script.ps1</code>.</li></ol>" },
        { titulo: "5.5 Variables y Estructuras de Control", contenido: "<p>Como cualquier lenguaje de programación, PowerShell soporta:</p><ul style='padding-left:1.5rem;'><li><strong>Variables:</strong> Empiezan con <code>$</code>. Ej: <code>$nombre = 'Servidor01'</code>.</li><li><strong>Bucles:</strong> <code>foreach ($equipo in $lista) { Test-Connection $equipo }</code>.</li><li><strong>Condicionales:</strong> <code>if ($servicio.Status -eq 'Stopped') { Start-Service $servicio }</code>.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Basado en objetos", explicacion: "Manipula datos estructurados, no solo texto." },
      { titulo: "Consistente", explicacion: "Sintaxis Verbo-Sustantivo fácil de adivinar." },
      { titulo: "Potente", explicacion: "Acceso total a la API de Windows y .NET." },
      { titulo: "Remoto", explicacion: "PowerShell Remoting permite administrar equipos a distancia." },
      { titulo: "Extensible", explicacion: "Miles de módulos creados por la comunidad." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Automatización", explicacion: "Ahorra horas de trabajo manual." },
        { titulo: "Precisión", explicacion: "Elimina el error humano en tareas repetitivas." },
        { titulo: "Documentación", explicacion: "Get-Help proporciona ejemplos integrados." },
        { titulo: "Futuro", explicacion: "Es el estándar para administrar Azure y Microsoft 365." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Requiere pensar como programador." },
        { titulo: "Riesgo", explicacion: "Un script mal escrito puede hacer cambios masivos no deseados." },
        { titulo: "Velocidad", explicacion: "Los scripts complejos pueden ser más lentos que herramientas nativas." }
      ]
    },
    cuadroComparativo: {
      titulo: "CMD (Símbolo del sistema) vs. PowerShell",
      columnas: ["Característica", "CMD (cmd.exe)", "PowerShell"],
      filas: [
        ["Tipo de salida", "Texto plano", "Objetos .NET"],
        ["Sintaxis", "Inconsistente, heredada de DOS", "Estandarizada (Verbo-Sustantivo)"],
        ["Potencia", "Limitada a comandos básicos", "Turing-completa, acceso total al sistema"],
        ["Filtrado", "Difícil (requiere findstr, for)", "Fácil (Where-Object, Select-Object)"],
        ["Futuro", "Obsoleto, en modo mantenimiento", "Desarrollo activo y estándar de la industria"]
      ]
    },
    videos: [
      { titulo: "Introducción a PowerShell para principiantes", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v5_1", duracion: "20:30" },
      { titulo: "Tuberías (Pipes) y filtrado en PowerShell", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v5_2", duracion: "15:45" },
      { titulo: "Cómo crear y ejecutar tu primer script .ps1", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v5_3", duracion: "12:20" },
      { titulo: "Automatizar tareas con bucles y condicionales", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v5_4", duracion: "18:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-001-3ro-t1-6", modulo: "esp-001", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Automatización de Tareas: Scripting básico en Linux (Bash)",
    introduccion: "En el mundo Linux, Bash (Bourne Again Shell) es el lenguaje de scripting por excelencia. Permite combinar comandos de la terminal en archivos ejecutables para automatizar copias de seguridad, monitoreo de servicios, procesamiento de textos y administración del sistema.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El comando 'cron' en Linux, que ejecuta scripts programados, fue creado en 1975. A pesar de su antigüedad, sigue siendo la columna vertebral de la automatización en millones de servidores en todo el mundo, incluyendo los de las empresas más grandes." },
    paraQueSirve: "• Crear scripts para automatizar tareas de administración en Linux\n• Procesar archivos de texto y logs eficientemente\n• Programar tareas con cron\n• Prepararte para certificaciones como LPIC-1 y RHCSA",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 El Shebang y permisos de ejecución", contenido: "<p>Todo script de Bash debe comenzar con el 'shebang' para indicar qué intérprete usar:</p><p><code>#!/bin/bash</code></p><p>Para ejecutarlo, el archivo debe tener permisos de ejecución:</p><p><code>chmod +x mi_script.sh</code></p><p>Luego se ejecuta con: <code>./mi_script.sh</code></p>" },
        { titulo: "6.2 Variables y Entrada/Salida", contenido: "<p>Las variables no llevan el signo '$' al asignarlas, pero sí al usarlas:</p><p><code>NOMBRE='ServidorWeb'</code></p><p><code>echo 'El nombre es $NOMBRE'</code></p><p>Para pedir datos al usuario: <code>read -p 'Ingrese IP: ' IP</code></p>" },
        { titulo: "6.3 Estructuras de Control", contenido: "<p>Los scripts pueden tomar decisiones y repetir tareas:</p><ul style='padding-left:1.5rem;'><li><strong>If/Else:</strong><br><code>if [ -f /etc/passwd ]; then<br>  echo 'El archivo existe'<br>else<br>  echo 'No existe'<br>fi</code></li><li><strong>Bucle For:</strong><br><code>for i in 1 2 3; do<br>  echo 'Número $i'<br>done</code></li></ul>" },
        { titulo: "6.4 Redirección y Tuberías", contenido: "<p>Esencial para procesar datos:</p><ul style='padding-left:1.5rem;'><li><code>></code>: Sobrescribe la salida en un archivo (ej. <code>ls > lista.txt</code>).</li><li><code>>></code>: Agrega la salida al final de un archivo.</li><li><code>|</code> (Pipe): Envía la salida de un comando a otro (ej. <code>cat /var/log/syslog | grep 'error'</code>).</li></ul>" },
        { titulo: "6.5 Programación de tareas con Cron", contenido: "<p>Cron ejecuta scripts en horarios programados.</p><ul style='padding-left:1.5rem;'><li><code>crontab -e</code>: Edita la tabla de tareas del usuario actual.</li><li><strong>Formato:</strong> <code>minuto hora dia_mes mes dia_semana comando</code></li><li><strong>Ejemplos:</strong><br><code>0 2 * * * /ruta/script.sh</code> (Diario a las 2:00 AM)<br><code>*/5 * * * * /ruta/script.sh</code> (Cada 5 minutos)</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Ligero", explicacion: "No requiere compilación, se interpreta al vuelo." },
      { titulo: "Universal", explicacion: "Funciona en casi cualquier sistema tipo Unix." },
      { titulo: "Composable", explicacion: "Se basa en unir pequeños comandos simples." },
      { titulo: "Automatizable", explicacion: "Integración nativa con Cron." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rapidez", explicacion: "Desarrollo rápido de soluciones." },
        { titulo: "Control", explicacion: "Acceso total a las herramientas del sistema." },
        { titulo: "Portabilidad", explicacion: "Un script funciona en Ubuntu, CentOS, etc." }
      ],
      desventajas: [
        { titulo: "Manejo de errores", explicacion: "Depuración más difícil que en lenguajes modernos." },
        { titulo: "Complejidad", explicacion: "No es ideal para aplicaciones grandes o con interfaces gráficas." },
        { titulo: "Riesgo", explicacion: "Un error en un script con permisos de root puede ser catastrófico." }
      ]
    },
    cuadroComparativo: {
      titulo: "PowerShell vs. Bash",
      columnas: ["Característica", "PowerShell", "Bash"],
      filas: [
        ["Origen", "Microsoft (.NET)", "GNU/Unix"],
        ["Tipo de datos", "Objetos", "Texto (Strings)"],
        ["Sintaxis", "Verbo-Sustantivo", "Comandos y flags (ls -la)"],
        ["Uso principal", "Administración Windows/Azure", "Administración Linux/Unix"],
        ["Curva de aprendizaje", "Media", "Baja para lo básico, Alta para lo avanzado"]
      ]
    },
    videos: [
      { titulo: "Introducción a scripting en Bash", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v6_1", duracion: "18:30" },
      { titulo: "Variables, condicionales y bucles en Bash", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v6_2", duracion: "16:45" },
      { titulo: "Cómo programar tareas con Cron", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v6_3", duracion: "12:20" },
      { titulo: "Redirección y tuberías en Linux", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v6_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-001-3ro-t1-7", modulo: "esp-001", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Monitoreo de Sistemas y Redes: Introducción a Zabbix",
    introduccion: "No puedes gestionar lo que no puedes medir. El monitoreo proactivo permite detectar fallos (disco lleno, servicio caído, alto uso de CPU) antes de que los usuarios se quejen. Zabbix es una de las soluciones de monitoreo de código abierto más potentes y utilizadas en el mundo empresarial.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Zabbix puede monitorear desde un simple router hasta miles de servidores, y puede enviar alertas por correo, SMS, Telegram o Slack. Además, puede ejecutar scripts de recuperación automática (ej. reiniciar un servicio) cuando detecta un fallo." },
    paraQueSirve: "• Implementar monitoreo proactivo de infraestructura TI\n• Configurar alertas y notificaciones\n• Visualizar el rendimiento del sistema en gráficos\n• Prepararte para roles de NOC (Network Operations Center)",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 ¿Qué es Zabbix?", contenido: "<p>Plataforma de monitoreo de nivel empresarial, de código abierto, que monitorea redes, servidores, aplicaciones y servicios en la nube.</p><ul style='padding-left:1.5rem;'><li><strong>Arquitectura:</strong> Servidor Zabbix (centraliza datos), Base de datos (almacena métricas), Interfaz Web (PHP) y Agentes Zabbix (instalados en los equipos a monitorear).</li></ul>" },
        { titulo: "7.2 Conceptos clave de Zabbix", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Host:</strong> El dispositivo o servidor que se monitorea.</li><li><strong>Item (Elemento):</strong> La métrica específica que se recoge (ej. 'Uso de CPU', 'Espacio libre en disco C:').</li><li><strong>Trigger (Disparador):</strong> La condición lógica que define un problema (ej. 'Si el espacio libre es < 10%, entonces ALERTA').</li><li><strong>Action (Acción):</strong> Lo que sucede cuando se activa un trigger (ej. enviar correo al administrador).</li><li><strong>Template (Plantilla):</strong> Conjunto preconfigurado de Items, Triggers y Gráficos que se aplica a un Host (ej. 'Template OS Windows').</li></ul>" },
        { titulo: "7.3 Instalación y Agentes", contenido: "<p>El servidor Zabbix se instala típicamente en Linux (Ubuntu/Rocky) con base de datos MySQL/PostgreSQL.</p><p>En los equipos a monitorear se instala el <strong>Zabbix Agent</strong>:</p><ul style='padding-left:1.5rem;'><li><strong>Windows:</strong> Se descarga el instalador MSI, se configura la IP del servidor Zabbix y se inicia el servicio.</li><li><strong>Linux:</strong> <code>sudo apt install zabbix-agent</code>, se edita <code>/etc/zabbix/zabbix_agentd.conf</code> para poner la IP del servidor, y se reinicia el servicio.</li></ul>" },
        { titulo: "7.4 SNMP y Monitoreo sin Agente", contenido: "<p>No todo dispositivo puede instalar un agente (ej. routers, switches, impresoras). Para ellos se usa <strong>SNMP</strong> (Simple Network Management Protocol).</p><ul style='padding-left:1.5rem;'><li>Zabbix consulta al dispositivo mediante SNMP (v2c o v3) usando OIDs (Object Identifiers) para obtener métricas como tráfico de red o estado de puertos.</li></ul>" },
        { titulo: "7.5 Dashboards y Alertas", contenido: "<p>La interfaz web de Zabbix permite:</p><ul style='padding-left:1.5rem;'><li>Crear paneles personalizados con gráficos en tiempo real y mapas de red.</li><li>Configurar medios de alerta (Email, Telegram, Webhook a Slack).</li><li>Ver el 'Problema' más reciente y su historial.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Open Source", explicacion: "Sin costos de licencias." },
      { titulo: "Escalable", explicacion: "Desde 10 hasta 100,000+ dispositivos." },
      { titulo: "Flexible", explicacion: "Monitorea cualquier cosa con un script personalizado." },
      { titulo: "Visual", explicacion: "Dashboards y mapas personalizables." },
      { titulo: "Proactivo", explicacion: "Alertas antes de que el fallo sea crítico." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Costo", explicacion: "Alternativa gratuita a soluciones como SolarWinds o PRTG." },
        { titulo: "Comunidad", explicacion: "Miles de plantillas compartidas por usuarios." },
        { titulo: "Rendimiento", explicacion: "Muy eficiente en el uso de recursos del servidor." },
        { titulo: "Integración", explicacion: "Se conecta con Telegram, Slack, Jira, etc." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "La configuración inicial puede ser compleja." },
        { titulo: "Interfaz", explicacion: "La interfaz web es funcional pero no la más moderna." },
        { titulo: "Mantenimiento", explicacion: "La base de datos de Zabbix puede crecer mucho y requerir limpieza." }
      ]
    },
    cuadroComparativo: {
      titulo: "Monitoreo con Agente vs. SNMP",
      columnas: ["Característica", "Zabbix Agent", "SNMP"],
      filas: [
        ["Dispositivos", "Servidores (Windows/Linux)", "Routers, Switches, Impresoras"],
        ["Métricas", "Profundas (procesos, logs, disco)", "Básicas (tráfico, estado de puerto)"],
        ["Instalación", "Requiere instalar software", "Solo habilitar en el dispositivo"],
        ["Seguridad", "Cifrado soportado", "SNMPv3 es seguro, v2c no"],
        ["Carga de red", "Baja", "Muy baja"]
      ]
    },
    videos: [
      { titulo: "Instalar Zabbix Server en Ubuntu paso a paso", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v7_1", duracion: "25:30" },
      { titulo: "Instalar y configurar Zabbix Agent en Windows", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v7_2", duracion: "12:45" },
      { titulo: "Crear Triggers y Alertas en Zabbix", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v7_3", duracion: "16:20" },
      { titulo: "Monitorear un Router con SNMP en Zabbix", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v7_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-001-3ro-t1-8", modulo: "esp-001", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Seguridad en Servidores: Firewalls y SSH Seguro",
    introduccion: "Un servidor expuesto a Internet o a una red interna es un blanco constante de ataques. La primera línea de defensa es un firewall bien configurado y un acceso remoto (SSH/RDP) asegurado. Un técnico debe saber cómo cerrar puertos innecesarios y proteger las credenciales de acceso.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cada minuto, hay miles de intentos de fuerza bruta contra el puerto 22 (SSH) de cualquier servidor expuesto a Internet. Cambiar el puerto por defecto y, sobre todo, usar autenticación por claves en lugar de contraseñas, bloquea el 99.9% de estos ataques automáticos." },
    paraQueSirve: "• Configurar firewalls host-based (UFW, Windows Firewall)\n• Asegurar el acceso remoto por SSH\n• Implementar autenticación por claves criptográficas\n• Prevenir accesos no autorizados a servicios críticos",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Firewalls Host-Based", contenido: "<p>A diferencia de un firewall de red, este protege un solo servidor.</p><ul style='padding-left:1.5rem;'><li><strong>Linux (UFW):</strong> 'Uncomplicated Firewall'. Comando <code>sudo ufw enable</code>. Reglas: <code>sudo ufw allow 22/tcp</code> (SSH), <code>sudo ufw allow 80,443/tcp</code> (Web). Estado: <code>sudo ufw status</code>.</li><li><strong>Windows Firewall:</strong> Se gestiona mejor mediante GPOs en un entorno de dominio, permitiendo solo el tráfico necesario por perfil (Dominio, Privado, Público).</li></ul>" },
        { titulo: "8.2 Asegurar SSH en Linux", contenido: "<p>El archivo de configuración es <code>/etc/ssh/sshd_config</code>. Mejores prácticas:</p><ul style='padding-left:1.5rem;'><li><code>PermitRootLogin no</code>: Prohíbe el inicio de sesión directo como root.</li><li><code>PasswordAuthentication no</code>: Obliga a usar claves criptográficas, deshabilitando contraseñas.</li><li><code>Port 2222</code>: Cambiar el puerto por defecto para reducir el ruido de escaneos automáticos.</li><li>Reiniciar servicio: <code>sudo systemctl restart sshd</code>.</li></ul>" },
        { titulo: "8.3 Autenticación por Claves SSH", contenido: "<p>Más seguro que una contraseña:</p><ol style='padding-left:1.5rem;'><li>En el cliente, generar par de claves: <code>ssh-keygen -t rsa -b 4096</code>.</li><li>Esto crea <code>id_rsa</code> (privada, ¡no compartir!) y <code>id_rsa.pub</code> (pública).</li><li>Copiar la clave pública al servidor: <code>ssh-copy-id usuario@servidor</code>.</li><li>Ahora el cliente puede iniciar sesión sin contraseña, solo con su clave privada.</li></ol>" },
        { titulo: "8.4 Fail2Ban", contenido: "<p>Herramienta que monitorea los logs (ej. /var/log/auth.log) y banea temporalmente direcciones IP que muestran signos maliciosos, como demasiados intentos fallidos de contraseña.</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Detecta 5 fallos de SSH -> Añade una regla a UFW/iptables para bloquear esa IP por 10 minutos.</li><li><strong>Instalación:</strong> <code>sudo apt install fail2ban</code>.</li></ul>" },
        { titulo: "8.5 Principio de Menor Privilegio", contenido: "<p>Nunca ejecutar servicios como root. Si un servicio web (Apache/Nginx) se ejecuta como root y es comprometido, el atacante tiene control total del servidor. Los servicios deben correr con usuarios dedicados con permisos mínimos (ej. <code>www-data</code>).</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Defensa en profundidad", explicacion: "Múltiples capas de seguridad." },
      { titulo: "Restricción", explicacion: "Solo se permite lo estrictamente necesario." },
      { titulo: "Criptográfico", explicacion: "Uso de claves en lugar de secretos compartidos." },
      { titulo: "Automático", explicacion: "Fail2Ban responde a amenazas sin intervención humana." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Reduce drásticamente la superficie de ataque." },
        { titulo: "Auditoría", explicacion: "Las claves SSH permiten saber exactamente quién se conectó." },
        { titulo: "Automatización", explicacion: "Las claves permiten scripts de automatización sin guardar contraseñas en texto plano." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "La gestión de claves puede ser engorrosa si se pierden." },
        { titulo: "Bloqueo", explicacion: "Una mala configuración de firewall o SSH puede dejar al administrador fuera del servidor." }
      ]
    },
    cuadroComparativo: {
      titulo: "Contraseña vs. Clave SSH",
      columnas: ["Característica", "Contraseña", "Clave SSH"],
      filas: [
        ["Seguridad", "Baja (vulnerable a fuerza bruta)", "Muy Alta (criptografía asimétrica)"],
        ["Comodidad", "Baja (escribirla cada vez)", "Alta (automática con agente)"],
        ["Automatización", "No (requiere interactuar)", "Sí (ideal para scripts)"],
        ["Riesgo", "Phishing, reutilización", "Robo del archivo de clave privada"]
      ]
    },
    videos: [
      { titulo: "Configurar UFW en Linux paso a paso", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v8_1", duracion: "14:30" },
      { titulo: "Asegurar servidor SSH: claves y configuración", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v8_2", duracion: "18:45" },
      { titulo: "Instalar y configurar Fail2Ban", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v8_3", duracion: "12:20" },
      { titulo: "Firewall de Windows con Seguridad Avanzada", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v8_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-001-3ro-t1-9", modulo: "esp-001", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Virtualización Avanzada: Introducción a Docker Compose y Kubernetes",
    introduccion: "Si Docker permite crear un contenedor, Docker Compose permite definir y ejecutar aplicaciones multi-contenedor. Y si necesitas gestionar cientos de contenedores en varios servidores, Kubernetes es el estándar de la industria para la orquestación. Entender estos conceptos es vital para la TI moderna.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Kubernetes (K8s) fue diseñado originalmente por Google basándose en su sistema interno 'Borg'. Hoy es el sistema operativo de la nube, gestionando millones de contenedores en empresas como Spotify, Airbnb y la NASA." },
    paraQueSirve: "• Automatizar el despliegue de aplicaciones multi-servicio\n• Comprender los fundamentos de la orquestación de contenedores\n• Prepararte para roles de DevOps o Administración de Nube\n• Diferenciar entre un contenedor y un clúster",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Docker Compose", contenido: "<p>Herramienta para definir y ejecutar aplicaciones Docker de múltiples contenedores usando un archivo YAML.</p><ul style='padding-left:1.5rem;'><li><strong>Problema que resuelve:</strong> En lugar de ejecutar 5 comandos <code>docker run</code> manuales para una app (web, base de datos, caché), se define todo en un archivo <code>docker-compose.yml</code>.</li><li><strong>Comandos:</strong> <code>docker-compose up -d</code> (inicia todo en segundo plano), <code>docker-compose down</code> (detiene y elimina).</li><li><strong>Uso ideal:</strong> Entornos de desarrollo, pruebas y aplicaciones pequeñas en producción.</li></ul>" },
        { titulo: "9.2 ¿Qué es la Orquestación de Contenedores?", contenido: "<p>Cuando una aplicación crece, ya no cabe en un solo servidor. La orquestación gestiona:</p><ul style='padding-left:1.5rem;'><li><strong>Despliegue:</strong> Ejecutar contenedores en múltiples servidores.</li><li><strong>Escalado:</strong> Aumentar o disminuir el número de contenedores según la demanda.</li><li><strong>Auto-reparación:</strong> Si un contenedor falla, se reinicia o se mueve a otro servidor.</li><li><strong>Descubrimiento de servicios:</strong> Los contenedores se encuentran entre sí automáticamente.</li></ul>" },
        { titulo: "9.3 Introducción a Kubernetes (K8s)", contenido: "<p>La plataforma de orquestación de contenedores más popular.</p><ul style='padding-left:1.5rem;'><li><strong>Clúster:</strong> Conjunto de máquinas (nodos) que ejecutan aplicaciones en contenedores.</li><li><strong>Nodo Maestro (Control Plane):</strong> Toma las decisiones del clúster (programar, detectar fallos).</li><li><strong>Nodo Trabajador (Worker Node):</strong> Ejecuta las aplicaciones. Contiene el Kubelet (agente), un runtime de contenedores (Docker/containerd) y Kube-proxy (red).</li><li><strong>Pod:</strong> La unidad más pequeña en K8s. Puede contener uno o más contenedores que comparten red y almacenamiento.</li></ul>" },
        { titulo: "9.4 Conceptos clave de Kubernetes", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Deployment:</strong> Define el estado deseado de la aplicación (ej. 'quiero 3 copias de mi app web'). K8s se asegura de que siempre haya 3.</li><li><strong>Service:</strong> Proporciona una dirección IP y nombre DNS estable para acceder a un conjunto de Pods, aunque estos se destruyan y recreen.</li><li><strong>Namespace:</strong> Particiona el clúster en entornos virtuales (ej. 'desarrollo', 'producción').</li></ul>" },
        { titulo: "9.5 ¿Cuándo usar qué?", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Docker (solo):</strong> Pruebas locales, aplicaciones de un solo contenedor.</li><li><strong>Docker Compose:</strong> Aplicaciones multi-contenedor en un solo servidor (desarrollo, PYMES).</li><li><strong>Kubernetes:</strong> Aplicaciones empresariales críticas, alta disponibilidad, microservicios a gran escala.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Declarativo", explicacion: "Describes el estado deseado, el sistema lo hace realidad." },
      { titulo: "Escalable", explicacion: "De 1 a miles de nodos." },
      { titulo: "Resiliente", explicacion: "Se recupera automáticamente de fallos." },
      { titulo: "Portátil", explicacion: "Funciona en laptops, servidores físicos o cualquier nube." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Alta Disponibilidad", explicacion: "Sin tiempo de inactividad en actualizaciones." },
        { titulo: "Eficiencia", explicacion: "Uso óptimo de los recursos del hardware." },
        { titulo: "Ecosistema", explicacion: "Miles de herramientas integradas (Helm, Prometheus)." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Curva de aprendizaje muy empinada." },
        { titulo: "Recursos", explicacion: "El clúster de K8s consume recursos solo para mantenerse." },
        { titulo: "Overkill", explicacion: "Demasiado complejo para aplicaciones simples." }
      ]
    },
    cuadroComparativo: {
      titulo: "Docker Compose vs. Kubernetes",
      columnas: ["Característica", "Docker Compose", "Kubernetes"],
      filas: [
        ["Alcance", "Un solo servidor (host)", "Múltiples servidores (clúster)"],
        ["Complejidad", "Baja (un archivo YAML)", "Alta (múltiples manifiestos)"],
        ["Escalado", "Manual", "Automático (HPA)"],
        ["Auto-reparación", "Limitada", "Nativa y robusta"],
        ["Uso ideal", "Desarrollo, pruebas, apps simples", "Producción, microservicios, enterprise"]
      ]
    },
    videos: [
      { titulo: "Introducción a Docker Compose con ejemplo práctico", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v9_1", duracion: "18:30" },
      { titulo: "¿Qué es Kubernetes? Explicado para principiantes", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v9_2", duracion: "15:45" },
      { titulo: "Arquitectura de un clúster de Kubernetes", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v9_3", duracion: "16:20" },
      { titulo: "Diferencias entre Pod, Deployment y Service", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v9_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-001-3ro-t1-10", modulo: "esp-001", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Resolución Avanzada de Problemas (Troubleshooting) en Entornos Empresariales",
    introduccion: "Cuando un servidor falla, la presión es alta. Un técnico profesional no adivina; sigue una metodología lógica de resolución de problemas. Este tema integra todo lo aprendido para diagnosticar y solucionar fallos de red, rendimiento, servicios y seguridad de manera estructurada.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 70% del tiempo en troubleshooting no es arreglando el problema, sino identificando cuál es el problema real. Por eso, la metodología y la capacidad de aislar variables son más importantes que memorizar comandos." },
    paraQueSirve: "• Aplicar una metodología sistemática de resolución de problemas\n• Diagnosticar fallos de red, servicios y rendimiento\n• Utilizar herramientas avanzadas de diagnóstico\n• Documentar incidentes para prevenir recurrencias",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Metodología de Troubleshooting", contenido: "<p>Sigue estos pasos lógicos:</p><ol style='padding-left:1.5rem;'><li><strong>Identificar el problema:</strong> Preguntar al usuario, reproducir el fallo, revisar cambios recientes.</li><li><strong>Establecer una teoría:</strong> ¿Es la red? ¿Es el disco? ¿Es un servicio caído?</li><li><strong>Probar la teoría:</strong> Usar comandos de diagnóstico para confirmar o descartar.</li><li><strong>Establecer un plan de acción:</strong> Definir cómo se va a solucionar.</li><li><strong>Implementar la solución:</strong> Aplicar el cambio.</li><li><strong>Verificar la funcionalidad:</strong> Comprobar que el problema se resolvió y no se crearon otros.</li><li><strong>Documentar:</strong> Registrar el problema, la causa raíz y la solución.</li></ol>" },
        { titulo: "10.2 Diagnóstico de Red", contenido: "<p>Herramientas esenciales:</p><ul style='padding-left:1.5rem;'><li><code>ping</code>: Conectividad básica (ICMP).</li><li><code>tracert</code> (Win) / <code>traceroute</code> (Linux): Dónde se pierde la conexión en la ruta.</li><li><code>ipconfig /all</code> (Win) / <code>ip a</code> (Linux): Configuración de red local.</li><li><code>nslookup</code> / <code>dig</code>: Problemas de resolución de nombres DNS.</li><li><code>netstat -ano</code> (Win) / <code>ss -tuln</code> (Linux): Puertos abiertos y conexiones activas.</li><li><strong>Wireshark:</strong> Análisis profundo de paquetes de red (sniffing).</li></ul>" },
        { titulo: "10.3 Diagnóstico de Rendimiento", contenido: "<p>Identificar cuellos de botella:</p><ul style='padding-left:1.5rem;'><li><strong>Windows:</strong> Administrador de Tareas, Monitor de Recursos (<code>resmon</code>), Monitor de Rendimiento (<code>perfmon</code>).</li><li><strong>Linux:</strong> <code>top</code> o <code>htop</code> (CPU/RAM), <code>df -h</code> (disco), <code>free -m</code> (RAM), <code>iostat</code> (E/S de disco), <code>dmesg -T</code> (errores de kernel).</li><li><strong>Señales:</strong> Alta espera de disco (iowait), uso de swap, procesos en estado 'D' (Linux) o 'Uninterruptible'.</li></ul>" },
        { titulo: "10.4 Diagnóstico de Servicios", contenido: "<p>Cuando un servicio no arranca:</p><ul style='padding-left:1.5rem;'><li><strong>Windows:</strong> Visor de Eventos (Event Viewer) > Registros de Windows > Aplicación/Sistema. Comprobar dependencias del servicio.</li><li><strong>Linux:</strong> <code>systemctl status nombre_servicio</code> (muestra el error exacto). Revisar logs específicos en <code>/var/log/</code> (ej. <code>/var/log/nginx/error.log</code>).</li></ul>" },
        { titulo: "10.5 La importancia de la Documentación", contenido: "<p>Un problema resuelto pero no documentado, volverá a ocurrir.</p><ul style='padding-left:1.5rem;'><li><strong>Base de conocimientos (KB):</strong> Crear artículos con pasos de solución para problemas comunes.</li><li><strong>Sistema de tickets:</strong> Registrar todo incidente con su causa raíz (Root Cause Analysis - RCA).</li><li><strong>Monitoreo post-solución:</strong> Vigilar el sistema después del arreglo para asegurar estabilidad.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Metódico", explicacion: "No adivinar, seguir pasos lógicos." },
      { titulo: "Basado en evidencia", explicacion: "Usar logs y métricas, no suposiciones." },
      { titulo: "Aislado", explicacion: "Probar una variable a la vez." },
      { titulo: "Documentado", explicacion: "El conocimiento debe quedar registrado." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Resuelve problemas más rápido." },
        { titulo: "Prevención", explicacion: "La documentación evita que el problema se repita." },
        { titulo: "Profesionalismo", explicacion: "Transmite confianza al cliente o jefe." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Seguir la metodología al pie de la letra puede parecer lento al principio." },
        { titulo: "Presión", explicacion: "En entornos críticos, es difícil mantener la calma y seguir los pasos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Enfoque Amateur vs. Profesional en Troubleshooting",
      columnas: ["Aspecto", "Amateur", "Profesional"],
      filas: [
        ["Reacción", "Reiniciar a ciegas", "Revisar logs y métricas primero"],
        ["Cambios", "Hacer múltiples cambios a la vez", "Cambiar una variable y probar"],
        ["Solución", "Parche temporal", "Identificar y eliminar la causa raíz"],
        ["Post-solución", "Olvidar el problema", "Documentar y monitorear"]
      ]
    },
    videos: [
      { titulo: "Metodología de Troubleshooting de CompTIA", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v10_1", duracion: "16:30" },
      { titulo: "Diagnóstico de red con Wireshark y ping", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v10_2", duracion: "19:45" },
      { titulo: "Cómo leer logs de Linux para solucionar errores", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v10_3", duracion: "14:20" },
      { titulo: "Uso de systemctl para diagnosticar servicios caídos", url: "https://www.youtube.com/watch?v=esp001_3ro_t1_v10_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];