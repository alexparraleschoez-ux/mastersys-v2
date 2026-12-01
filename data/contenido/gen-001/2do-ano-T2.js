/**
 * CONTENIDO: GEN-001 | 2DO AÑO | TRIMESTRE 2
 * Módulo: Fundamentos de las TIC
 * Enfoque: Administración de Sistemas y Servidores
 */

const tema1 = {
  id: "gen-001-2do-t2-1", modulo: "gen-001", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Introducción a los Sistemas Operativos de Servidor (Windows Server vs Linux)",
  introduccion: "Un servidor es una computadora que proporciona servicios a otras computadoras (clientes). Elegir el sistema operativo adecuado es la primera decisión crítica en la administración de TI.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más del 90% de los servidores web del mundo corren sobre Linux. Sin embargo, en entornos corporativos con Active Directory, Windows Server sigue siendo el rey." },
  paraQueSirve: "• Elegir el SO de servidor adecuado según la necesidad\n• Entender las diferencias entre Windows Server y Linux\n• Prepararte para administrar servidores reales\n• Tomar decisiones de infraestructura informadas",
  desarrollo: {
    subtemas: [
      { titulo: "1.1 Windows Server", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Versiones:</strong> 2016, 2019, 2022 (cada 3 años).</li><li><strong>Fortalezas:</strong> Active Directory, integración con Office 365, interfaz gráfica (GUI).</li><li><strong>Debilidades:</strong> Costo de licencias, consumo de recursos, menos flexible.</li><li><strong>Uso típico:</strong> Empresas medianas/grandes con ecosistema Microsoft.</li></ul>" },
      { titulo: "1.2 Linux Server", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Distribuciones:</strong> Ubuntu Server, CentOS/RHEL, Debian, SUSE.</li><li><strong>Fortalezas:</strong> Gratuito, estable, seguro, altamente personalizable, línea de comandos potente.</li><li><strong>Debilidades:</strong> Curva de aprendizaje, menos soporte comercial (excepto RHEL).</li><li><strong>Uso típico:</strong> Servidores web, bases de datos, cloud, startups.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Estabilidad", explicacion: "Los servidores deben estar encendidos 24/7." },
    { titulo: "Seguridad", explicacion: "Parches regulares y configuraciones estrictas." },
    { titulo: "Escalabilidad", explicacion: "Capacidad de crecer según demanda." },
    { titulo: "Multiusuario", explicacion: "Soporta múltiples usuarios simultáneos." },
    { titulo: "Servicios en segundo plano", explicacion: "Daemons/services que corren sin intervención." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Windows: Integración", explicacion: "Perfecto con ecosistema Microsoft." },
      { titulo: "Linux: Costo", explicacion: "Gratuito y open source." },
      { titulo: "Windows: Soporte", explicacion: "Soporte oficial de Microsoft." },
      { titulo: "Linux: Comunidad", explicacion: "Miles de desarrolladores contribuyen." }
    ],
    desventajas: [
      { titulo: "Windows: Licencias", explicacion: "Costosas, especialmente por núcleo." },
      { titulo: "Linux: Curva de aprendizaje", explicacion: "Requiere aprender comandos." },
      { titulo: "Windows: Recursos", explicacion: "Consume más RAM y CPU." },
      { titulo: "Linux: Soporte comercial", explicacion: "Limitado sin suscripción RHEL." }
    ]
  },
  cuadroComparativo: {
    titulo: "Windows Server vs. Linux Server",
    columnas: ["Característica", "Windows Server", "Linux Server"],
    filas: [
      ["Costo", "Licencia paga (por núcleo)", "Gratuito (la mayoría de distros)"],
      ["Interfaz", "GUI potente + PowerShell", "CLI predominante + GUI opcional"],
      ["Estabilidad", "Buena (requiere reinicios para updates)", "Excelente (rara vez requiere reinicio)"],
      ["Seguridad", "Objetivo frecuente de malware", "Menos malware, pero requiere hardening"],
      ["Mercado", "~30% de servidores empresariales", "~70% de servidores web/cloud"]
    ]
  },
  videos: [
    { titulo: "Windows Server vs Linux: ¿Cuál Elegir?", url: "https://www.youtube.com/watch?v=XJ0OmGHiy3M", duracion: "12:02" },
    { titulo: "Introducción a Windows Server 2022", url: "https://www.youtube.com/watch?v=oieK6LYroPQ&list=PLnB2gEd2oMZaqYiNmioryiYDINhs9aZc-", duracion: "--:--" },
    { titulo: "Primeros Pasos con Ubuntu Server", url: "https://www.youtube.com/watch?v=SgM3kF27fBQ&list=PL1mVnioxC6puzLvXRhomGxBSzpu6YcXlG", duracion: "--:--" },
    { titulo: "sistemas operativos en la Producción comparativa ", url: "https://www.youtube.com/watch?v=aEar7jCGgOw", duracion: "16:34" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema2 = {
  id: "gen-001-2do-t2-2", modulo: "gen-001", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Instalación y Configuración Básica de Linux (Ubuntu Server)",
  introduccion: "Ubuntu Server es una de las distribuciones Linux más populares para servidores. Aprender a instalarla y configurarla es el primer paso para dominar la administración de sistemas.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Ubuntu se lanza cada 6 meses, pero las versiones LTS (Long Term Support) cada 2 años y reciben soporte por 5 años. ¡Siempre elige LTS para servidores!" },
  paraQueSirve: "• Instalar Ubuntu Server desde cero\n• Configurar red, hostname y usuarios básicos\n• Actualizar el sistema de forma segura\n• Preparar el servidor para instalar servicios",
  desarrollo: {
    subtemas: [
      { titulo: "2.1 Proceso de Instalación", contenido: "<ol style='padding-left:1.5rem;'><li>Descargar ISO de Ubuntu Server LTS desde ubuntu.com.</li><li>Crear USB booteable con Rufus o Etcher.</li><li>Arrancar desde USB en el servidor.</li><li>Seleccionar idioma, teclado y red.</li><li>Configurar particiones (recomendado: /, /home, swap).</li><li>Crear usuario administrador (NO usar root directamente).</li><li>Instalar OpenSSH server para acceso remoto.</li></ol>" },
      { titulo: "2.2 Configuración Post-Instalación", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Actualizar sistema:</strong> <code>sudo apt update && sudo apt upgrade</code></li><li><strong>Configurar firewall:</strong> <code>sudo ufw enable</code></li><li><strong>Configurar SSH:</strong> Editar <code>/etc/ssh/sshd_config</code></li><li><strong>Configurar NTP:</strong> Sincronizar hora con <code>timedatectl</code></li><li><strong>Instalar herramientas básicas:</strong> <code>sudo apt install htop curl wget git</code></li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "LTS", explicacion: "Versiones con soporte a largo plazo (5 años)." },
    { titulo: "APT", explicacion: "Gestor de paquetes Debian/Ubuntu." },
    { titulo: "Systemd", explicacion: "Sistema de inicio y gestión de servicios." },
    { titulo: "Sudo", explicacion: "Ejecutar comandos como root sin ser root." },
    { titulo: "SSH", explicacion: "Acceso remoto seguro por defecto." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Documentación", explicacion: "Comunidad enorme y documentación extensa." },
      { titulo: "Paquetes", explicacion: "Repositorios con miles de aplicaciones." },
      { titulo: "Estabilidad", explicacion: "LTS probada en producción." },
      { titulo: "Cloud-ready", explicacion: "Optimizada para AWS, Azure, GCP." }
    ],
    desventajas: [
      { titulo: "Snap", explicacion: "Paquetes Snap pueden ser lentos." },
      { titulo: "Actualizaciones", explicacion: "Requiere mantenimiento regular." },
      { titulo: "Curva de aprendizaje", explicacion: "CLI puede intimidar al inicio." },
      { titulo: "Soporte", explicacion: "Gratis pero sin SLA (pago con Ubuntu Pro)." }
    ]
  },
  cuadroComparativo: {
    titulo: "Comandos Esenciales Post-Instalación",
    columnas: ["Tarea", "Comando"],
    filas: [
      ["Actualizar sistema", "sudo apt update && sudo apt upgrade -y"],
      ["Ver IP", "ip a o ifconfig"],
      ["Ver servicios", "systemctl status"],
      ["Ver logs", "journalctl -u servicio"],
      ["Reiniciar servicio", "sudo systemctl restart servicio"]
    ]
  },
  videos: [
    { titulo: "Instalación de Ubuntu Server 22.04 LTS", url: "https://www.youtube.com/watch?v=lKCh0S8Bhlg", duracion: "23:50" },
    { titulo: "Configuración Post-Instalación de Ubuntu", url: "https://www.youtube.com/watch?v=EY3mGLEl7NY", duracion: "16:29" },
    { titulo: "Comandos Básicos de Linux para Servidores", url: "https://www.youtube.com/watch?v=0BA4k3jweaE", duracion: "18:47" },
    { titulo: "Configurar SSH de Forma Segura", url: "https://www.youtube.com/watch?v=RMS5zBYQIqA", duracion: "06:40" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema3 = {
  id: "gen-001-2do-t2-3", modulo: "gen-001", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Administración de Usuarios, Grupos y Permisos en Linux",
  introduccion: "La seguridad en Linux se basa en usuarios, grupos y permisos. Dominar estos conceptos es esencial para administrar cualquier servidor Linux de forma segura.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "En Linux, el usuario root (UID 0) tiene poder absoluto. Por eso, la mejor práctica es usar sudo y nunca iniciar sesión directamente como root." },
  paraQueSirve: "• Crear y gestionar usuarios y grupos\n• Asignar permisos de archivos y carpetas\n• Implementar el principio de menor privilegio\n• Asegurar el servidor contra accesos no autorizados",
  desarrollo: {
    subtemas: [
      { titulo: "3.1 Gestión de Usuarios", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Crear usuario:</strong> <code>sudo adduser nombre</code></li><li><strong>Eliminar usuario:</strong> <code>sudo deluser nombre</code></li><li><strong>Cambiar contraseña:</strong> <code>sudo passwd nombre</code></li><li><strong>Agregar a grupo sudo:</strong> <code>sudo usermod -aG sudo nombre</code></li><li><strong>Ver usuarios:</strong> <code>cat /etc/passwd</code></li></ul>" },
      { titulo: "3.2 Permisos de Archivos (chmod, chown)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Formato:</strong> rwxrwxrwx (lectura, escritura, ejecución para owner/group/others).</li><li><strong>chmod:</strong> Cambia permisos. Ej: <code>chmod 755 archivo</code> (rwxr-xr-x).</li><li><strong>chown:</strong> Cambia propietario. Ej: <code>chown usuario:grupo archivo</code>.</li><li><strong>Valores numéricos:</strong> r=4, w=2, x=1. Se suman por grupo.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Multiusuario", explicacion: "Múltiples usuarios con permisos distintos." },
    { titulo: "Jerárquico", explicacion: "root > sudoers > usuarios > invitados." },
    { titulo: "Granular", explicacion: "Permisos rwx para owner, group, others." },
    { titulo: "Auditable", explicacion: "Logs de acciones de usuarios." },
    { titulo: "Seguro", explicacion: "Principio de menor privilegio." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Seguridad", explicacion: "Control fino de accesos." },
      { titulo: "Organización", explicacion: "Grupos facilitan gestión masiva." },
      { titulo: "Auditoría", explicacion: "Trazabilidad de acciones." },
      { titulo: "Aislamiento", explicacion: "Usuarios no interfieren entre sí." }
    ],
    desventajas: [
      { titulo: "Complejidad", explicacion: "Muchos permisos pueden confundir." },
      { titulo: "Errores humanos", explicacion: "chmod 777 es peligroso." },
      { titulo: "Mantenimiento", explicacion: "Gestionar muchos usuarios toma tiempo." },
      { titulo: "Curva de aprendizaje", explicacion: "Sintaxis de permisos no trivial." }
    ]
  },
  cuadroComparativo: {
    titulo: "Permisos Numéricos vs. Simbólicos",
    columnas: ["Permiso", "Numérico", "Simbólico", "Significado"],
    filas: [
      ["Solo lectura", "4", "r--", "Leer pero no modificar"],
      ["Lectura y escritura", "6", "rw-", "Leer y modificar"],
      ["Ejecución", "1", "--x", "Ejecutar como programa"],
      ["Total (rwx)", "7", "rwx", "Control total"],
      ["Estándar archivo", "644", "rw-r--r--", "Owner escribe, otros leen"],
      ["Estándar carpeta", "755", "rwxr-xr-x", "Owner total, otros leen/ejecutan"]
    ]
  },
  videos: [
    { titulo: "Usuarios y Grupos en Linux", url: "https://www.youtube.com/watch?v=pPoMcdJjBdw", duracion: "08:13" },
    { titulo: "Permisos chmod y chown Explicados", url: "https://www.youtube.com/watch?v=ReqXpbr-aMM", duracion: "08:14" },
    { titulo: "sudo y sudoers: Gestión de Privilegios", url: "https://www.youtube.com/watch?v=2YFf8v-oVhU", duracion: "23:54" },
    { titulo: "Mejores Prácticas de Seguridad en Linux", url: "https://www.youtube.com/watch?v=G46BXc4JbJA", duracion: "09:38" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema4 = {
  id: "gen-001-2do-t2-4", modulo: "gen-001", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Servicios de Red en Linux (SSH, FTP, Apache/Nginx)",
  introduccion: "Un servidor sin servicios es solo una computadora. SSH, FTP y servidores web son los servicios fundamentales que todo administrador debe dominar.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Apache y Nginx juntos sirven más del 70% de todos los sitios web del mundo. Nginx es más rápido para contenido estático, Apache más flexible con módulos." },
  paraQueSirve: "• Configurar acceso remoto seguro con SSH\n• Transferir archivos con FTP/SFTP\n• Instalar y configurar un servidor web\n• Publicar sitios web en producción",
  desarrollo: {
    subtemas: [
      { titulo: "4.1 SSH (Secure Shell)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Instalar:</strong> <code>sudo apt install openssh-server</code></li><li><strong>Conectar:</strong> <code>ssh usuario@ip-servidor</code></li><li><strong>Configurar:</strong> Editar <code>/etc/ssh/sshd_config</code></li><li><strong>Mejores prácticas:</strong> Deshabilitar login root, usar claves SSH, cambiar puerto 22.</li></ul>" },
      { titulo: "4.2 FTP/SFTP", contenido: "<ul style='padding-left:1.5rem;'><li><strong>FTP (vsftpd):</strong> Transferencia de archivos (inseguro en texto plano).</li><li><strong>SFTP:</strong> FTP sobre SSH (seguro, recomendado).</li><li><strong>Instalar vsftpd:</strong> <code>sudo apt install vsftpd</code></li><li><strong>Configurar:</strong> <code>/etc/vsftpd.conf</code></li></ul>" },
      { titulo: "4.3 Servidores Web: Apache vs Nginx", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Apache:</strong> <code>sudo apt install apache2</code>. Usa archivos .htaccess, muy flexible.</li><li><strong>Nginx:</strong> <code>sudo apt install nginx</code>. Más rápido, menor consumo de memoria.</li><li><strong>Archivos de configuración:</strong> Apache en <code>/etc/apache2/</code>, Nginx en <code>/etc/nginx/</code>.</li><li><strong>Virtual Hosts:</strong> Múltiples sitios web en un solo servidor.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Daemon", explicacion: "Servicios corren en segundo plano." },
    { titulo: "Puertos", explicacion: "Cada servicio escucha en un puerto específico." },
    { titulo: "Logs", explicacion: "Registros de actividad en /var/log/." },
    { titulo: "Configuración", explicacion: "Archivos en /etc/." },
    { titulo: "Systemctl", explicacion: "Gestión de servicios con systemd." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "SSH: Seguro", explicacion: "Cifrado de extremo a extremo." },
      { titulo: "Apache: Flexible", explicacion: "Miles de módulos disponibles." },
      { titulo: "Nginx: Rápido", explicacion: "Alto rendimiento con pocos recursos." },
      { titulo: "SFTP: Seguro", explicacion: "Transferencia cifrada." }
    ],
    desventajas: [
      { titulo: "FTP: Inseguro", explicacion: "Contraseñas en texto plano." },
      { titulo: "Apache: Pesado", explicacion: "Consume más memoria que Nginx." },
      { titulo: "Nginx: Curva", explicacion: "Configuración menos intuitiva." },
      { titulo: "SSH: Brute force", explicacion: "Objetivo de ataques si no se hardenea." }
    ]
  },
  cuadroComparativo: {
    titulo: "Apache vs. Nginx",
    columnas: ["Característica", "Apache", "Nginx"],
    filas: [
      ["Arquitectura", "Proceso por conexión", "Asíncrono basado en eventos"],
      ["Rendimiento estático", "Bueno", "Excelente"],
      ["Rendimiento dinámico", "Excelente (mod_php)", "Requiere FastCGI"],
      [".htaccess", "Sí (por directorio)", "No (solo config global)"],
      ["Cuota de mercado", "~30%", "~40%"]
    ]
  },
  videos: [
    { titulo: "Configurar SSH de Forma Segura", url: "https://www.youtube.com/watch?v=g6Su5_6F1TE", duracion: "16:57" },
    { titulo: "Instalar y Configurar Apache en Ubuntu", url: "https://www.youtube.com/watch?v=VA-8hQt5hSo", duracion: "14:39" },
    { titulo: "Nginx vs Apache: ¿Cuál Usar?", url: "https://www.youtube.com/watch?v=PCB83ol-mbs", duracion: "12:41" },
    { titulo: "Configurar SFTP Seguro", url: "https://www.youtube.com/watch?v=NwjYXH1-Zqw", duracion: "07:17" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema5 = {
  id: "gen-001-2do-t2-5", modulo: "gen-001", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Active Directory y Gestión de Dominios (Windows Server)",
  introduccion: "Active Directory (AD) es el servicio de directorio de Microsoft que centraliza la gestión de usuarios, equipos y políticas en redes empresariales Windows.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Active Directory fue lanzado en 2000 con Windows 2000 Server. Hoy, más del 90% de las empresas Fortune 500 lo usan para gestionar sus redes." },
  paraQueSirve: "• Centralizar la gestión de usuarios y equipos\n• Implementar Single Sign-On (SSO)\n• Aplicar políticas de seguridad (GPO)\n• Administrar dominios empresariales",
  desarrollo: {
    subtemas: [
      { titulo: "5.1 Conceptos Fundamentales de AD", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Dominio:</strong> Límite de seguridad administrativo (ej. empresa.local).</li><li><strong>Árbol:</strong> Conjunto de dominios con espacio de nombres continuo.</li><li><strong>Bosque:</strong> Conjunto de árboles de dominios.</li><li><strong>Controlador de Dominio (DC):</strong> Servidor que ejecuta AD DS.</li><li><strong>Catálogo Global:</strong> Índice de todos los objetos del bosque.</li></ul>" },
      { titulo: "5.2 Objetos de AD y GPO", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Usuarios:</strong> Cuentas para personas.</li><li><strong>Grupos:</strong> Colecciones de usuarios (seguridad/distribución).</li><li><strong>Unidades Organizativas (OU):</strong> Contenedores para organizar objetos.</li><li><strong>GPO (Group Policy Objects):</strong> Políticas aplicadas a usuarios/equipos (ej. fondo de pantalla, restricciones).</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Centralizado", explicacion: "Un punto de control para toda la red." },
    { titulo: "Jerárquico", explicacion: "Estructura de árbol con herencia." },
    { titulo: "Escalable", explicacion: "Soporta desde 10 hasta millones de usuarios." },
    { titulo: "Seguro", explicacion: "Autenticación Kerberos, cifrado LDAP." },
    { titulo: "Integrado", explicacion: "Funciona con DNS, DHCP, Exchange." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "SSO", explicacion: "Un login para todos los servicios." },
      { titulo: "GPO", explicacion: "Control centralizado de configuraciones." },
      { titulo: "Seguridad", explicacion: "Políticas de contraseñas, auditoría." },
      { titulo: "Integración", explicacion: "Funciona con todo el ecosistema Microsoft." }
    ],
    desventajas: [
      { titulo: "Costo", explicacion: "Licencias de Windows Server + CALs." },
      { titulo: "Complejidad", explicacion: "Requiere conocimiento especializado." },
      { titulo: "Dependencia", explicacion: "Si el DC cae, la red sufre." },
      { titulo: "Vendor lock-in", explicacion: "Atado al ecosistema Microsoft." }
    ]
  },
  cuadroComparativo: {
    titulo: "AD vs. Alternativas Open Source",
    columnas: ["Característica", "Active Directory", "Samba4 / OpenLDAP"],
    filas: [
      ["Costo", "Licencia paga", "Gratuito"],
      ["Compatibilidad Windows", "Nativa", "Alta (Samba4)"],
      ["Soporte comercial", "Microsoft", "Comunidad / terceros"],
      ["Curva de aprendizaje", "Media", "Alta"],
      ["Uso típico", "Empresas Microsoft", "Mixtas / Linux"]
    ]
  },
  videos: [
    { titulo: "Active Directory desde Cero", url: "https://www.youtube.com/watch?v=daYt6R4PJrI", duracion: "40:16" },
    { titulo: "Instalar y Configurar un Controlador de Dominio", url: "https://www.youtube.com/watch?v=Nl5mN6K3ZrY", duracion: "10:08" },
    { titulo: "GPO: Políticas de Grupo Explicadas", url: "https://www.youtube.com/watch?v=VMnKyLFdZkQ", duracion: "15:59" },
    { titulo: "Unir Equipos Windows al Dominio", url: "https://www.youtube.com/watch?v=6hYOqK5DG10", duracion: "04:39" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema6 = {
  id: "gen-001-2do-t2-6", modulo: "gen-001", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Virtualización de Sistemas (Máquinas Virtuales con VirtualBox/VMware)",
  introduccion: "La virtualización permite ejecutar múltiples sistemas operativos en una sola máquina física. Es la base de la nube moderna y una habilidad esencial.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un solo servidor físico moderno puede ejecutar decenas de máquinas virtuales simultáneamente, aprovechando al máximo el hardware y ahorrando energía." },
  paraQueSirve: "• Crear entornos de prueba sin riesgo\n• Consolidar servidores físicos\n• Aprender diferentes SO sin hardware adicional\n• Preparar la base para la nube y contenedores",
  desarrollo: {
    subtemas: [
      { titulo: "6.1 Conceptos de Virtualización", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Host:</strong> La máquina física que ejecuta el hypervisor.</li><li><strong>Guest:</strong> La máquina virtual que corre sobre el host.</li><li><strong>Hypervisor:</strong> Software que crea y gestiona VMs.</li><li><strong>Tipo 1 (bare-metal):</strong> VMware ESXi, Hyper-V, Proxmox (corre directo sobre hardware).</li><li><strong>Tipo 2 (hosted):</strong> VirtualBox, VMware Workstation (corre sobre un SO).</li></ul>" },
      { titulo: "6.2 VirtualBox y VMware", contenido: "<ul style='padding-left:1.5rem;'><li><strong>VirtualBox:</strong> Gratuito, open source, ideal para aprendizaje.</li><li><strong>VMware Workstation:</strong> Pago, más rendimiento, funciones avanzadas.</li><li><strong>Componentes de una VM:</strong> CPU virtual, RAM, disco virtual (VMDK/VDI), red virtual.</li><li><strong>Snapshots:</strong> 'Fotos' del estado de la VM para revertir cambios.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Aislamiento", explicacion: "Cada VM es independiente." },
    { titulo: "Portabilidad", explicacion: "Las VMs se pueden mover entre hosts." },
    { titulo: "Snapshots", explicacion: "Puntos de restauración." },
    { titulo: "Redes virtuales", explicacion: "NAT, bridge, host-only, internal." },
    { titulo: "Overcommit", explicacion: "Asignar más recursos virtuales que físicos." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Consolidación", explicacion: "Menos servidores físicos." },
      { titulo: "Aislamiento", explicacion: "Fallo en una VM no afecta otras." },
      { titulo: "Pruebas", explicacion: "Entornos seguros para experimentar." },
      { titulo: "Backup", explicacion: "Fácil respaldar VMs completas." }
    ],
    desventajas: [
      { titulo: "Overhead", explicacion: "Rendimiento ligeramente inferior al nativo." },
      { titulo: "Recursos", explicacion: "Requiere mucha RAM y CPU." },
      { titulo: "Complejidad", explicacion: "Gestión de múltiples VMs." },
      { titulo: "Licencias", explicacion: "Algunos hypervisores son pagos." }
    ]
  },
  cuadroComparativo: {
    titulo: "VirtualBox vs. VMware Workstation",
    columnas: ["Característica", "VirtualBox", "VMware Workstation"],
    filas: [
      ["Costo", "Gratuito", "Pago (~$200)"],
      ["Rendimiento", "Bueno", "Excelente"],
      ["Snapshots", "Sí (limitados)", "Sí (avanzados)"],
      ["Uso empresarial", "Limitado", "Amplio"],
      ["Comunidad", "Grande", "Profesional"]
    ]
  },
  videos: [
    { titulo: "Virtualización Explicada desde Cero", url: "https://www.youtube.com/watch?v=CLdHQPyHeN0", duracion: "1:50:41" },
    { titulo: "Instalar Ubuntu en VirtualBox", url: "https://www.youtube.com/watch?v=58UgwGzUeq8", duracion: "05:07" },
    { titulo: "VMware Workstation: Guía Completa", url: "https://www.youtube.com/watch?v=099ixgBcwK0", duracion: "13:44" },
    { titulo: "Snapshots", url: "https://www.youtube.com/watch?v=FT3TCdw3_P0", duracion: "04:43" },
    { titulo: "Clonación de VMs", url: "https://www.youtube.com/watch?v=53jABF1sv9s&t=110s", duracion: "07:39" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema7 = {
  id: "gen-001-2do-t2-7", modulo: "gen-001", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Introducción a Contenedores (Conceptos Básicos de Docker)",
  introduccion: "Los contenedores son la evolución de la virtualización: más ligeros, rápidos y portables. Docker es la plataforma líder para crear y gestionar contenedores.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Mientras una VM tarda minutos en arrancar, un contenedor Docker inicia en segundos. Además, un contenedor consume solo los recursos de la aplicación, no un SO completo." },
  paraQueSirve: "• Entender la diferencia entre VMs y contenedores\n• Instalar y usar Docker básico\n• Crear y ejecutar contenedores\n• Prepararte para orquestación (Kubernetes)",
  desarrollo: {
    subtemas: [
      { titulo: "7.1 ¿Qué es un Contenedor?", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Definición:</strong> Paquete de software que incluye código, librerías y configuraciones.</li><li><strong>Diferencia con VM:</strong> Comparte el kernel del host, no necesita SO completo.</li><li><strong>Ventajas:</strong> Ligero, portable, rápido, consistente (funciona igual en dev y prod).</li><li><strong>Imagen vs. Contenedor:</strong> La imagen es la plantilla, el contenedor es la instancia en ejecución.</li></ul>" },
      { titulo: "7.2 Docker Básico", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Instalar:</strong> <code>sudo apt install docker.io</code></li><li><strong>Comandos clave:</strong><ul><li><code>docker pull imagen</code> - Descargar imagen</li><li><code>docker run imagen</code> - Ejecutar contenedor</li><li><code>docker ps</code> - Ver contenedores activos</li><li><code>docker stop id</code> - Detener contenedor</li><li><code>docker images</code> - Ver imágenes locales</li></ul></li><li><strong>Docker Hub:</strong> Repositorio público de imágenes (como GitHub para contenedores).</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Ligero", explicacion: "MBs en lugar de GBs." },
    { titulo: "Portable", explicacion: "Funciona igual en cualquier lugar." },
    { titulo: "Aislado", explicacion: "Cada contenedor es independiente." },
    { titulo: "Escalable", explicacion: "Fácil replicar contenedores." },
    { titulo: "Eficiente", explicacion: "Comparte recursos del host." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Rapidez", explicacion: "Inicio en segundos." },
      { titulo: "Consistencia", explicacion: "Mismo entorno en dev/prod." },
      { titulo: "Densidad", explicacion: "Más contenedores que VMs en un host." },
      { titulo: "Microservicios", explicacion: "Ideal para arquitecturas modernas." }
    ],
    desventajas: [
      { titulo: "Aislamiento", explicacion: "Menor que VMs (comparten kernel)." },
      { titulo: "Persistencia", explicacion: "Datos se pierden si no se montan volúmenes." },
      { titulo: "Redes", explicacion: "Configuración de red más compleja." },
      { titulo: "Seguridad", explicacion: "Contenedores mal configurados son riesgosos." }
    ]
  },
  cuadroComparativo: {
    titulo: "VMs vs. Contenedores",
    columnas: ["Característica", "Máquina Virtual", "Contenedor"],
    filas: [
      ["Tamaño", "GBs (SO completo)", "MBs (solo app + libs)"],
      ["Inicio", "Minutos", "Segundos"],
      ["Rendimiento", "Overhead de hypervisor", "Casi nativo"],
      ["Aislamiento", "Total (SO propio)", "Parcial (kernel compartido)"],
      ["Uso típico", "SOs diferentes", "Misma familia de SO"]
    ]
  },
  videos: [
    { titulo: "Docker Explicado en 10 Minutos", url: "https://www.youtube.com/watch?v=d2pYQmY90tI", duracion: "11:48" },
    { titulo: "Instalar Docker en Ubuntu Server", url: "https://www.youtube.com/watch?v=6aeNGkXgVb4", duracion: "08:24" },
    { titulo: "Tus Primeros Contenedores con Docker", url: "https://www.youtube.com/watch?v=AquOM-ISsnA&list=PLQhxXeq1oc2n7YnjRhq7qVMzZWtDY7Zz0", duracion: "--:--" },
    { titulo: "Docker Hub: Imágenes Listas para Usar", url: "https://www.youtube.com/watch?v=5CNQMeYUBPs&t=319s", duracion: "08:26" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema8 = {
  id: "gen-001-2do-t2-8", modulo: "gen-001", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Copias de Seguridad y Recuperación ante Desastres (Backup & DR)",
  introduccion: "Los datos son el activo más valioso de cualquier organización. Sin backups, un fallo de hardware, ransomware o desastre natural puede destruir años de trabajo en minutos.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 60% de las pequeñas empresas que pierden sus datos cierran en 6 meses. El costo promedio de un ataque de ransomware sin backup es de $200,000 USD." },
  paraQueSirve: "• Diseñar estrategias de backup efectivas\n• Implementar la regla 3-2-1\n• Crear planes de recuperación ante desastres\n• Proteger la continuidad del negocio",
  desarrollo: {
    subtemas: [
      { titulo: "8.1 Tipos de Backup", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Completo (Full):</strong> Copia todos los datos. Lento pero completo.</li><li><strong>Incremental:</strong> Solo cambios desde el último backup (cualquiera). Rápido, restauración más lenta.</li><li><strong>Diferencial:</strong> Cambios desde el último full. Balance entre velocidad y restauración.</li><li><strong>Sintético:</strong> Combina full + incrementales en un nuevo full virtual.</li></ul>" },
      { titulo: "8.2 La Regla 3-2-1", contenido: "<ul style='padding-left:1.5rem;'><li><strong>3</strong> copias de los datos (1 original + 2 backups).</li><li><strong>2</strong> medios de almacenamiento diferentes (disco + cinta, o disco + nube).</li><li><strong>1</strong> copia fuera del sitio (offsite, en otra ciudad o nube).</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Automatizado", explicacion: "Los backups deben ser automáticos." },
    { titulo: "Verificado", explicacion: "Probar restauraciones regularmente." },
    { titulo: "Cifrado", explicacion: "Backups deben estar cifrados." },
    { titulo: "Retención", explicacion: "Políticas de cuánto tiempo guardar." },
    { titulo: "Inmutable", explicacion: "Backups que no se pueden borrar (anti-ransomware)." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Continuidad", explicacion: "Recuperación rápida ante desastres." },
      { titulo: "Protección", explicacion: "Contra ransomware, fallos, errores humanos." },
      { titulo: "Cumplimiento", explicacion: "Requisito legal en muchas industrias." },
      { titulo: "Paz mental", explicacion: "Saber que los datos están seguros." }
    ],
    desventajas: [
      { titulo: "Costo", explicacion: "Almacenamiento adicional." },
      { titulo: "Tiempo", explicacion: "Backups completos pueden tardar horas." },
      { titulo: "Complejidad", explicacion: "Gestionar múltiples copias." },
      { titulo: "Falsa seguridad", explicacion: "Backups no probados pueden fallar." }
    ]
  },
  cuadroComparativo: {
    titulo: "Tipos de Backup",
    columnas: ["Tipo", "Velocidad Backup", "Velocidad Restauración", "Espacio"],
    filas: [
      ["Completo", "Lento", "Rápido", "Mucho"],
      ["Incremental", "Muy rápido", "Lento", "Poco"],
      ["Diferencial", "Rápido", "Medio", "Medio"],
      ["Sintético", "Variable", "Rápido", "Variable"]
    ]
  },
  videos: [
    { titulo: "Estrategias de Backup Explicadas", url: "https://www.youtube.com/watch?v=eEviOw5tgs4", duracion: "05:51" },
    { titulo: "La Regla 3-2-1 de Backups", url: "https://www.youtube.com/watch?v=PM_M4Iz6I4o", duracion: "03:13" },
    { titulo: "Recuperación ante Desastres (DRP)", url: "https://www.youtube.com/watch?v=FtHRKwmZewE", duracion: "09:36" },
    { titulo: "Backups contra Ransomware", url: "https://www.youtube.com/watch?v=Sx6gklWbK7Q", duracion: "34:00" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema9 = {
  id: "gen-001-2do-t2-9", modulo: "gen-001", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Monitoreo de Redes y Sistemas (Zabbix, PRTG, Nagios)",
  introduccion: "No puedes proteger lo que no puedes ver. El monitoreo permite detectar problemas antes de que afecten a los usuarios y planificar la capacidad futura.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El tiempo promedio de inactividad de un servidor cuesta $5,600 USD por minuto. Un buen sistema de monitoreo puede detectar problemas segundos después de que ocurren." },
  paraQueSirve: "• Detectar fallos antes de que afecten usuarios\n• Planificar capacidad y crecimiento\n• Cumplir SLAs (Acuerdos de Nivel de Servicio)\n• Generar reportes de rendimiento",
  desarrollo: {
    subtemas: [
      { titulo: "9.1 ¿Qué Monitorear?", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Disponibilidad:</strong> ¿Está el servicio arriba? (ping, puerto).</li><li><strong>Rendimiento:</strong> CPU, RAM, disco, red.</li><li><strong>Aplicaciones:</strong> Estado de servicios (Apache, MySQL, AD).</li><li><strong>Logs:</strong> Eventos de seguridad y errores.</li><li><strong>Métricas de negocio:</strong> Transacciones por segundo, usuarios activos.</li></ul>" },
      { titulo: "9.2 Herramientas Populares", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Zabbix:</strong> Open source, muy potente, curva de aprendizaje media.</li><li><strong>PRTG:</strong> Pago, interfaz amigable, ideal para redes Windows.</li><li><strong>Nagios:</strong> El clásico, muy flexible, configuración compleja.</li><li><strong>Prometheus + Grafana:</strong> Moderno, para entornos cloud/contenedores.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Tiempo real", explicacion: "Alertas inmediatas." },
    { titulo: "Histórico", explicacion: "Tendencias y reportes." },
    { titulo: "Automático", explicacion: "Detección sin intervención humana." },
    { titulo: "Escalable", explicacion: "Desde 10 hasta 100,000 dispositivos." },
    { titulo: "Integrable", explicacion: "Con email, Slack, SMS, tickets." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Detección temprana", explicacion: "Problemas antes de que escalen." },
      { titulo: "Planificación", explicacion: "Datos para decidir upgrades." },
      { titulo: "SLA", explicacion: "Cumplir acuerdos con clientes." },
      { titulo: "Automatización", explicacion: "Alertas y acciones automáticas." }
    ],
    desventajas: [
      { titulo: "Alert fatigue", explicacion: "Demasiadas alertas ignoradas." },
      { titulo: "Costo", explicacion: "Herramientas empresariales son caras." },
      { titulo: "Complejidad", explicacion: "Configurar bien toma tiempo." },
      { titulo: "Overhead", explicacion: "El monitoreo consume recursos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Herramientas de Monitoreo",
    columnas: ["Herramienta", "Tipo", "Mejor para", "Costo"],
    filas: [
      ["Zabbix", "Open Source", "Entornos mixtos grandes", "Gratis"],
      ["PRTG", "Comercial", "Redes Windows", "Pago por sensores"],
      ["Nagios", "Open Source", "Sysadmins experimentados", "Gratis (Core)"],
      ["Prometheus", "Open Source", "Cloud / Kubernetes", "Gratis"]
    ]
  },
  videos: [
    { titulo: "Monitoreo de Redes con Zabbix", url: "https://www.youtube.com/watch?v=O4NXD5FURwA", duracion: "14:47" },
    { titulo: "PRTG para Principiantes", url: "https://www.youtube.com/watch?v=cUT9yPM0x3U&list=PLKaCLrIfR81BC3tZUd_g-UovfwsJw_NOk", duracion: "--:--" },
    { titulo: "Prometheus + Grafana: Stack Moderno", url: "https://www.youtube.com/watch?v=oHRus443wAU", duracion: "24:56" },
    { titulo: "Alertas y Notificaciones en Monitoreo", url: "https://www.youtube.com/watch?v=FdOLMR-t-Io", duracion: "04:56" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema10 = {
  id: "gen-001-2do-t2-10", modulo: "gen-001", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Automatización Básica de Tareas (Scripts en Bash / PowerShell)",
  introduccion: "Si haces una tarea más de dos veces, automatízala. Los scripts en Bash (Linux) y PowerShell (Windows) permiten automatizar tareas repetitivas y reducir errores humanos.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los administradores de sistemas senior dedican hasta el 40% de su tiempo a automatización. Un buen script puede ahorrar horas de trabajo manual cada semana." },
  paraQueSirve: "• Automatizar tareas repetitivas (backups, logs, reportes)\n• Reducir errores humanos\n• Estandarizar procesos\n• Escalar la administración de sistemas",
  desarrollo: {
    subtemas: [
      { titulo: "10.1 Bash Scripting (Linux)", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>#!/bin/bash\n# Script de backup automático\nFECHA=$(date +%Y%m%d)\nDESTINO=/backup/servidor_$FECHA.tar.gz\n\necho 'Iniciando backup...'\ntar -czf $DESTINO /var/www/html\necho 'Backup completado: '$DESTINO\n\n# Enviar email de notificación\necho 'Backup completado' | mail -s 'Backup' admin@empresa.com</pre>" },
      { titulo: "10.2 PowerShell (Windows)", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'># Script de reporte de usuarios activos\n$usuarios = Get-ADUser -Filter * -Properties LastLogonDate |\n  Where-Object { $_.LastLogonDate -gt (Get-Date).AddDays(-30) }\n\n$usuarios | Export-Csv -Path 'C:\\reporte.csv' -NoTypeInformation\n\nSend-MailMessage -To 'admin@empresa.com' \\\n  -Subject 'Reporte de usuarios activos' \\\n  -Attachments 'C:\\reporte.csv'</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Repetible", explicacion: "Mismo resultado cada vez." },
    { titulo: "Programable", explicacion: "Lógica condicional y bucles." },
    { titulo: "Agendable", explicacion: "Cron (Linux) / Task Scheduler (Windows)." },
    { titulo: "Versionable", explicacion: "Scripts en Git para control de cambios." },
    { titulo: "Documentable", explicacion: "Comentarios explican el qué y por qué." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Ahorro de tiempo", explicacion: "Tareas de horas en segundos." },
      { titulo: "Consistencia", explicacion: "Mismo resultado siempre." },
      { titulo: "Escalabilidad", explicacion: "1 servidor o 1000 con el mismo script." },
      { titulo: "Documentación", explicacion: "El script documenta el proceso." }
    ],
    desventajas: [
      { titulo: "Curva de aprendizaje", explicacion: "Aprender scripting toma tiempo." },
      { titulo: "Mantenimiento", explicacion: "Scripts mal hechos son difíciles de mantener." },
      { titulo: "Errores en cascada", explicacion: "Un bug se replica automáticamente." },
      { titulo: "Seguridad", explicacion: "Scripts con credenciales son riesgosos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Bash vs. PowerShell",
    columnas: ["Característica", "Bash", "PowerShell"],
    filas: [
      ["SO", "Linux/macOS", "Windows (multiplataforma ahora)"],
      ["Sintaxis", "Texto plano", "Objetos .NET"],
      ["Curva", "Media", "Alta (pero más potente)"],
      ["Uso típico", "Administración Linux", "Administración Windows/AD"],
      ["Comunidad", "Enorme", "Creciente"]
    ]
  },
  videos: [
    { titulo: "Bash Scripting para Principiantes", url: "https://www.youtube.com/watch?v=tNeRFm2jY7c&t=136s", duracion: "34:06" },
    { titulo: "PowerShell desde Cero", url: "https://www.youtube.com/watch?v=lJSju4xwFAM", duracion: "1:45:20" },
    { titulo: "Automatizar Backups con Scripts", url: "https://www.youtube.com/watch?v=somdkAjMdH8", duracion: "37:40" },
    { titulo: "Cron Jobs", url: "https://www.youtube.com/watch?v=KtNZ1twkc7o", duracion: "02:12" },
    { titulo: "Task Scheduler", url: "https://www.youtube.com/watch?v=HjlI_2ApPBA", duracion: "14:44" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

export const temasGen001_2do_T2 = [
  tema1, tema2, tema3, tema4, tema5,
  tema6, tema7, tema8, tema9, tema10
];