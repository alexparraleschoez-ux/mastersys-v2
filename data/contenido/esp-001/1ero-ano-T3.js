/**
 * ESP-001: Sistemas Operativos y Aplicaciones
 * Nivel: 1ero BTI | Trimestre 3
 * 10 temas de Introducción a Sistemas Operativos de Código Abierto (Linux Básico)
 */

export const temasEsp001_1ero_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-001-1ero-t3-1", modulo: "esp-001", nivel: "1ero", trimestre: 3, unidad: 3,
    titulo: "Introducción a Linux y el movimiento de software libre",
    introduccion: "Linux no es solo un sistema operativo: es un movimiento filosófico y tecnológico que cambió la forma en que entendemos el software. Creado por Linus Torvalds en 1991, Linux se basa en el Kernel libre y es la base de Android, servidores web, supercomputadoras y millones de dispositivos. Entender Linux es entender el presente y futuro de la tecnología.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 96.3% de los servidores web del mundo corren Linux. El 100% de las supercomputadoras TOP500 usan Linux. Android (basado en Linux) tiene más de 3 mil millones de usuarios activos. ¡Linux está en todas partes!" },
    paraQueSirve: "• Comprender la filosofía del software libre\n• Entender por qué Linux domina servidores y móviles\n• Diferenciar entre Kernel Linux y distribuciones\n• Prepararte para usar Linux en el mundo profesional\n• Valorar la importancia del código abierto",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 ¿Qué es Linux?", contenido: "<p><strong>Linux</strong> es un <strong>Kernel</strong> (núcleo de sistema operativo) libre y de código abierto, creado por <strong>Linus Torvalds</strong> en 1991. El Kernel es el corazón que controla el hardware, pero para tener un sistema operativo completo necesitas herramientas adicionales.</p><p>El proyecto <strong>GNU</strong> (iniciado por Richard Stallman en 1983) creó las herramientas de software libre que, combinadas con el Kernel Linux, forman el sistema operativo completo llamado <strong>GNU/Linux</strong>.</p>" },
        { titulo: "1.2 Filosofía del Software Libre", contenido: "<p>El <strong>Software Libre</strong> (Free Software) se basa en 4 libertades esenciales:</p><ul style='padding-left:1.5rem;'><li><strong>Libertad 0:</strong> Ejecutar el programa como desees, para cualquier propósito.</li><li><strong>Libertad 1:</strong> Estudiar cómo funciona el programa y modificarlo (acceso al código fuente).</li><li><strong>Libertad 2:</strong> Redistribuir copias para ayudar a otros.</li><li><strong>Libertad 3:</strong> Mejorar el programa y publicar las mejoras para toda la comunidad.</li></ul><p>Estas libertades garantizan que el software sea de la comunidad, para la comunidad.</p>" },
        { titulo: "1.3 Código Abierto (Open Source)", contenido: "<p>El <strong>Código Abierto</strong> (Open Source) es un término más práctico que enfatiza los beneficios del desarrollo colaborativo: mejor calidad, más seguridad, innovación rápida. Aunque similar al Software Libre, se enfoca más en aspectos técnicos que filosóficos.</p><p>Ejemplos: Linux, Apache, Firefox, Android, WordPress, Python.</p>" },
        { titulo: "1.4 Diferencias entre Software Libre, Código Abierto y Propietario", contenido: "<p><strong>Software Libre:</strong> Ética y libertad (FSF, GNU).</p><p><strong>Código Abierto:</strong> Pragmatismo y calidad técnica (OSI).</p><p><strong>Software Propietario:</strong> Código cerrado, licencia restrictiva, sin acceso al código fuente (Windows, macOS, Adobe).</p>" },
        { titulo: "1.5 ¿Por qué Linux es tan importante?", contenido: "<p>Linux domina en:</p><ul style='padding-left:1.5rem;'><li><strong>Servidores web:</strong> 96.3% del mercado.</li><li><strong>Supercomputadoras:</strong> 100% del TOP500.</li><li><strong>Móviles:</strong> Android (basado en Linux) tiene 70% del mercado.</li><li><strong>IoT y embebidos:</strong> Routers, smart TVs, automóviles.</li><li><strong>Nube:</strong> AWS, Google Cloud, Azure corren principalmente Linux.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Libre", explicacion: "Código abierto, modificable y redistribuible." },
      { titulo: "Gratuito", explicacion: "La mayoría de distribuciones no cuestan nada." },
      { titulo: "Seguro", explicacion: "Menos vulnerable a malware que Windows." },
      { titulo: "Estable", explicacion: "Puede funcionar años sin reiniciarse." },
      { titulo: "Personalizable", explicacion: "Adaptable a cualquier necesidad." },
      { titulo: "Comunitario", explicacion: "Desarrollado por miles de colaboradores mundiales." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Sin costos de licencia", explicacion: "Ahorro significativo para empresas y usuarios." },
        { titulo: "Seguridad", explicacion: "Arquitectura robusta y actualizaciones rápidas." },
        { titulo: "Rendimiento", explicacion: "Funciona bien en hardware antiguo y moderno." },
        { titulo: "Privacidad", explicacion: "No recopila datos del usuario como Windows." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Requiere tiempo para dominar la terminal." },
        { titulo: "Compatibilidad de software", explicacion: "Algunos programas (Adobe, MS Office) no están disponibles." },
        { titulo: "Drivers de hardware", explicacion: "No todos los fabricantes soportan Linux oficialmente." },
        { titulo: "Soporte técnico", explicacion: "Depende de la comunidad, no de una empresa." }
      ]
    },
    cuadroComparativo: {
      titulo: "Software Libre vs. Propietario",
      columnas: ["Aspecto", "Software Libre (Linux)", "Software Propietario (Windows)"],
      filas: [
        ["Código fuente", "Abierto y modificable", "Cerrado y privado"],
        ["Costo", "Gratuito", "Licencia de pago"],
        ["Modificación", "Permitida y fomentada", "Prohibida"],
        ["Distribución", "Libre", "Restringida"],
        ["Soporte", "Comunidad", "Empresa"],
        ["Privacidad", "Alta", "Telemetría activa"]
      ]
    },
    videos: [
      { titulo: "¿Qué es Linux y por qué es importante?", url: "https://www.youtube.com/watch?v=NIQZOviElSU", duracion: "01:36" },
      { titulo: "Historia de Linux y Linus Torvalds", url: "https://www.youtube.com/watch?v=rjzU6D7XY7c&t=402s", duracion: "17:39" },
      { titulo: "Software Libre vs. Código Abierto", url: "https://www.youtube.com/watch?v=pRbs3xTltqA&t=7s", duracion: "14:10" },
      { titulo: "Por qué Linux domina el mundo", url: "https://www.youtube.com/watch?v=f4exOo4ngIA", duracion: "09:41" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-001-1ero-t3-2", modulo: "esp-001", nivel: "1ero", trimestre: 3, unidad: 3,
    titulo: "Principales distribuciones Linux y sus características",
    introduccion: "Linux no es un solo sistema operativo: existen cientos de 'distribuciones' (distros) que combinan el Kernel Linux con diferentes herramientas, escritorios y gestores de paquetes. Cada distro tiene su enfoque: algunas para principiantes, otras para servidores, otras para seguridad. Elegir la distro correcta es el primer paso para usar Linux efectivamente.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Existen más de 600 distribuciones Linux activas. DistroWatch.com las rastrea todas. Las más populares son Ubuntu, Debian, Fedora, Arch y Linux Mint, pero hay distros especializadas para todo: gaming (SteamOS), privacidad (Tails), hacking (Kali), y hasta para computadoras antiguas (Puppy Linux)." },
    paraQueSirve: "• Identificar la distribución Linux adecuada para cada necesidad\n• Entender las diferencias entre distros populares\n• Prepararte para instalar Linux en el próximo tema\n• Conocer el ecosistema Linux completo\n• Tomar decisiones informadas como técnico",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 ¿Qué es una distribución Linux?", contenido: "<p>Una <strong>distribución</strong> (distro) es un sistema operativo completo basado en el Kernel Linux, que incluye:</p><ul style='padding-left:1.5rem;'><li><strong>Kernel Linux:</strong> el núcleo del sistema.</li><li><strong>Herramientas GNU:</strong> comandos básicos (bash, grep, sed).</li><li><strong>Escritorio:</strong> interfaz gráfica (GNOME, KDE, XFCE).</li><li><strong>Gestor de paquetes:</strong> para instalar software (apt, dnf, pacman).</li><li><strong>Software preinstalado:</strong> navegador, editor de texto, reproductor.</li></ul>" },
        { titulo: "2.2 Familias de distribuciones", contenido: "<p>Las distros se agrupan en familias según su base:</p><ul style='padding-left:1.5rem;'><li><strong>Familia Debian:</strong> Debian, Ubuntu, Linux Mint, Pop!_OS. Usan <code>apt</code>.</li><li><strong>Familia Red Hat:</strong> Fedora, RHEL, CentOS, Rocky. Usan <code>dnf</code> o <code>yum</code>.</li><li><strong>Familia Arch:</strong> Arch Linux, Manjaro, EndeavourOS. Usan <code>pacman</code>.</li><li><strong>Familia SUSE:</strong> openSUSE, SUSE Linux Enterprise. Usan <code>zypper</code>.</li><li><strong>Independientes:</strong> Gentoo, Slackware, NixOS.</li></ul>" },
        { titulo: "2.3 Distribuciones para principiantes", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Ubuntu:</strong> la más popular, fácil de usar, soporte 5 años. Ideal para migrar desde Windows.</li><li><strong>Linux Mint:</strong> interfaz similar a Windows, muy estable. Perfecta para usuarios novatos.</li><li><strong>Pop!_OS:</strong> basada en Ubuntu, optimizada para gaming y desarrolladores.</li><li><strong>Zorin OS:</strong> diseñada para parecerse a Windows, muy intuitiva.</li></ul>" },
        { titulo: "2.4 Distribuciones para servidores", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Debian:</strong> extremadamente estable, base de Ubuntu. Ideal para servidores.</li><li><strong>Ubuntu Server:</strong> versión sin escritorio de Ubuntu, muy popular en la nube.</li><li><strong>CentOS / Rocky Linux:</strong> clones de RHEL, gratuitos y estables.</li><li><strong>Red Hat Enterprise Linux (RHEL):</strong> estándar empresarial, de pago.</li></ul>" },
        { titulo: "2.5 Distribuciones especializadas", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Kali Linux:</strong> pentesting y seguridad ofensiva. Herramientas de hacking ético.</li><li><strong>Tails:</strong> privacidad y anonimato. Usado por Edward Snowden.</li><li><strong>SteamOS:</strong> gaming, basado en Arch. Usado en Steam Deck.</li><li><strong>Raspberry Pi OS:</strong> para dispositivos Raspberry Pi.</li><li><strong>Alpine Linux:</strong> minimalista, para contenedores Docker.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Variedad", explicacion: "Hay una distro para cada necesidad." },
      { titulo: "Especialización", explicacion: "Diseñadas para usos específicos." },
      { titulo: "Comunidad", explicacion: "Cada distro tiene su propia comunidad de soporte." },
      { titulo: "Gestor de paquetes", explicacion: "Cada familia usa su propio sistema." },
      { titulo: "Ciclo de lanzamiento", explicacion: "Algunas son rolling release, otras puntuales." },
      { titulo: "Soporte", explicacion: "Desde comunitario hasta empresarial." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Elección", explicacion: "Puedes elegir la distro perfecta para ti." },
        { titulo: "Especialización", explicacion: "Distro optimizada para tu uso." },
        { titulo: "Innovación", explicacion: "Cada distro experimenta con nuevas ideas." },
        { titulo: "Competencia", explicacion: "Mejora continua entre distros." }
      ],
      desventajas: [
        { titulo: "Parálisis por análisis", explicacion: "Demasiadas opciones pueden abrumar." },
        { titulo: "Fragmentación", explicacion: "Comunidad dividida entre distros." },
        { titulo: "Incompatibilidad", explicacion: "Algunos programas solo funcionan en ciertas distros." },
        { titulo: "Curva de aprendizaje", explicacion: "Cambiar de distro requiere reaprender." }
      ]
    },
    cuadroComparativo: {
      titulo: "Distribuciones Linux populares",
      columnas: ["Distribución", "Base", "Gestor", "Uso típico", "Dificultad"],
      filas: [
        ["Ubuntu", "Debian", "apt", "Escritorio/Servidor", "Baja"],
        ["Linux Mint", "Ubuntu", "apt", "Escritorio", "Muy baja"],
        ["Debian", "Independiente", "apt", "Servidor", "Media"],
        ["Fedora", "Independiente", "dnf", "Escritorio/Desarrollo", "Media"],
        ["Arch Linux", "Independiente", "pacman", "Expertos", "Alta"],
        ["Kali Linux", "Debian", "apt", "Seguridad", "Alta"]
      ]
    },
    videos: [
      { titulo: "Mejores distribuciones Linux para principiantes", url: "https://www.youtube.com/watch?v=EjTqx7q89-M", duracion: "08:31" },
      { titulo: "Ubuntu vs. Linux Mint: ¿cuál elegir?", url: "https://www.youtube.com/watch?v=89xuEpZaks8", duracion: "13:01" },
      { titulo: "Distribuciones Linux para servidores", url: "https://www.youtube.com/watch?v=CHdVXJB7Bkw", duracion: "07:20" },
      { titulo: "Kali Linux: hacking ético", url: "https://www.youtube.com/watch?v=nsmSZPLhGGU", duracion: "12:49" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-001-1ero-t3-3", modulo: "esp-001", nivel: "1ero", trimestre: 3, unidad: 3,
    titulo: "Instalación de Linux: dual boot y máquina virtual",
    introduccion: "Instalar Linux puede hacerse de dos formas principales: en dual boot (junto a Windows en el mismo equipo) o en una máquina virtual (dentro de Windows). El dual boot te da rendimiento nativo; la máquina virtual te permite probar Linux sin riesgos. Como técnico, debes dominar ambos métodos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Puedes probar Linux sin instalarlo usando un 'Live USB'. Arrancas desde el USB y usas Linux completo desde la memoria, sin tocar el disco duro. Es perfecto para probar antes de instalar." },
    paraQueSirve: "• Instalar Linux en dual boot con Windows\n• Crear máquinas virtuales para probar Linux\n• Usar Live USB para probar distros\n• Preparar el equipo para instalación\n• Recuperar sistemas dañados con Live USB",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Preparación antes de instalar", contenido: "<p>Antes de instalar Linux:</p><ul style='padding-left:1.5rem;'><li><strong>Respaldar datos</strong> importantes de Windows.</li><li><strong>Verificar requisitos</strong>: 2 GB RAM mínimo (4 GB recomendado), 20 GB disco.</li><li><strong>Descargar ISO</strong> de la distro elegida desde sitio oficial.</li><li><strong>Crear USB booteable</strong> con Rufus o balenaEtcher.</li><li><strong>Desactivar Secure Boot</strong> en BIOS/UEFI (opcional, algunas distros lo requieren).</li></ul>" },
        { titulo: "3.2 Live USB: probar antes de instalar", contenido: "<p>Un <strong>Live USB</strong> te permite usar Linux sin instalarlo:</p><ol style='padding-left:1.5rem;'><li>Crea USB booteable con la ISO.</li><li>Arranca desde el USB (Boot Menu: F12, F9, Esc).</li><li>Selecciona 'Try Linux' o 'Probar sin instalar'.</li><li>Usa Linux completo desde la RAM.</li><li>Al reiniciar, vuelves a Windows sin cambios.</li></ol><p>Perfecto para probar hardware compatible y familiarizarte con la interfaz.</p>" },
        { titulo: "3.3 Instalación en dual boot", contenido: "<p><strong>Dual boot</strong> permite tener Windows y Linux en el mismo equipo:</p><ol style='padding-left:1.5rem;'><li><strong>Redimensionar partición de Windows:</strong> usa 'Administrador de discos' en Windows para liberar espacio (mínimo 30 GB).</li><li><strong>Arrancar desde USB</strong> de Linux.</li><li><strong>Seleccionar 'Instalar junto a Windows'</strong> (opción automática) o particionado manual.</li><li><strong>Configurar particiones:</strong> raíz (/) de 20-30 GB, swap igual a RAM, /home para datos.</li><li><strong>Instalar GRUB</strong> (gestor de arranque) en el disco principal.</li><li><strong>Reiniciar:</strong> GRUB te permitirá elegir Windows o Linux al arrancar.</li></ol>" },
        { titulo: "3.4 Particionado manual en Linux", contenido: "<p>Particiones típicas para Linux:</p><ul style='padding-left:1.5rem;'><li><strong>/ (raíz):</strong> sistema operativo, 20-30 GB. Formato ext4.</li><li><strong>/home:</strong> archivos del usuario, el resto del disco. Formato ext4.</li><li><strong>swap:</strong> memoria virtual, igual a RAM (o 2 GB si RAM > 8 GB). Formato swap.</li><li><strong>/boot/efi:</strong> partición EFI, 500 MB. Formato FAT32 (si UEFI).</li></ul>" },
        { titulo: "3.5 Máquina virtual con VirtualBox", contenido: "<p><strong>VirtualBox</strong> (gratuito de Oracle) permite ejecutar Linux dentro de Windows:</p><ol style='padding-left:1.5rem;'><li>Descarga e instala VirtualBox desde virtualbox.org.</li><li>Descarga Extension Pack para USB 3.0.</li><li>Crea nueva máquina: nombre, tipo Linux, versión Ubuntu (o la que uses).</li><li>Asigna RAM (2-4 GB) y disco virtual (20-50 GB).</li><li>Monta la ISO en configuración > almacenamiento.</li><li>Inicia la máquina e instala Linux normalmente.</li></ol><p>Ventaja: no afecta Windows. Desventaja: rendimiento reducido.</p>" },
        { titulo: "3.6 Máquina virtual con VMware", contenido: "<p><strong>VMware Workstation Player</strong> (gratuito para uso personal) es alternativa a VirtualBox:</p><ul style='padding-left:1.5rem;'><li>Más rendimiento gráfico que VirtualBox.</li><li>Mejor integración con Windows.</li><li>Soporte para snapshots (puntos de restauración).</li><li>Instalación similar: crear VM, asignar recursos, montar ISO, instalar.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Flexible", explicacion: "Múltiples métodos de instalación." },
      { titulo: "Seguro", explicacion: "Live USB y VM permiten probar sin riesgos." },
      { titulo: "Reversible", explicacion: "Puedes desinstalar Linux sin afectar Windows." },
      { titulo: "Personalizable", explicacion: "Eliges particiones y configuración." },
      { titulo: "Multi-boot", explicacion: "Puedes tener varios SO en un equipo." },
      { titulo: "Portátil", explicacion: "Live USB funciona en cualquier PC." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rendimiento nativo (dual boot)", explicacion: "Linux usa todo el hardware." },
        { titulo: "Sin riesgos (VM)", explicacion: "No afecta Windows." },
        { titulo: "Prueba gratuita (Live USB)", explicacion: "Antes de instalar." },
        { titulo: "Aprendizaje", explicacion: "Dominar instalación es esencial." }
      ],
      desventajas: [
        { titulo: "Complejidad (dual boot)", explicacion: "Particionado puede ser confuso." },
        { titulo: "Riesgo de datos", explicacion: "Error en particionado borra Windows." },
        { titulo: "Rendimiento (VM)", explicacion: "Menor que nativo." },
        { titulo: "Tiempo", explicacion: "Instalación toma 30-60 minutos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Métodos de instalación de Linux",
      columnas: ["Método", "Rendimiento", "Riesgo", "Uso típico", "Dificultad"],
      filas: [
        ["Dual boot", "Nativo (100%)", "Medio (particionado)", "Uso diario", "Media"],
        ["Máquina virtual", "Reducido (70-80%)", "Bajo", "Pruebas/aprendizaje", "Baja"],
        ["Live USB", "Limitado (RAM)", "Nulo", "Probar antes de instalar", "Muy baja"],
        ["Wubi (obsoleto)", "Reducido", "Bajo", "Instalación dentro de Windows", "Muy baja"]
      ]
    },
    videos: [
      { titulo: "Instalar Ubuntu en dual boot con Windows", url: "https://www.youtube.com/watch?v=wIj7sHK0SkQ&t=91s", duracion: "20:07" },
      { titulo: "Crear máquina virtual con VirtualBox", url: "https://www.youtube.com/watch?v=hZ5J-wYuIO0", duracion: "11:29" },
      { titulo: "Usar Live USB para probar Linux", url: "https://www.youtube.com/watch?v=I_EvKn1qc9s", duracion: "05:04" },
      { titulo: "Particionado manual en Linux", url: "https://www.youtube.com/watch?v=hh8p5hlwToQ", duracion: "10:54" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-001-1ero-t3-4", modulo: "esp-001", nivel: "1ero", trimestre: 3, unidad: 3,
    titulo: "Interfaz gráfica de Linux: escritorios GNOME, KDE y XFCE",
    introduccion: "A diferencia de Windows que tiene una sola interfaz, Linux ofrece múltiples 'entornos de escritorio' (DE). Cada uno tiene su estilo, rendimiento y filosofía. GNOME es moderno y minimalista, KDE es personalizable y potente, XFCE es ligero para equipos antiguos. Elegir el escritorio correcto define tu experiencia con Linux.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Puedes instalar múltiples escritorios en la misma instalación de Linux y elegir cuál usar al iniciar sesión. ¡Es como tener Windows, macOS y Linux en un solo sistema!" },
    paraQueSirve: "• Identificar el escritorio Linux adecuado para tu hardware\n• Personalizar la interfaz de Linux\n• Navegar eficientemente por el escritorio\n• Resolver problemas de interfaz como técnico\n• Optimizar rendimiento según el equipo",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 ¿Qué es un entorno de escritorio?", contenido: "<p>Un <strong>entorno de escritorio</strong> (Desktop Environment, DE) es la interfaz gráfica de Linux. Incluye:</p><ul style='padding-left:1.5rem;'><li><strong>Gestor de ventanas:</strong> controla cómo se muestran las ventanas.</li><li><strong>Panel/barra de tareas:</strong> menú, accesos, reloj.</li><li><strong>Gestor de archivos:</strong> explorador gráfico.</li><li><strong>Aplicaciones básicas:</strong> terminal, editor, navegador.</li><li><strong>Configuración:</strong> personalización del sistema.</li></ul>" },
        { titulo: "4.2 GNOME: moderno y minimalista", contenido: "<p><strong>GNOME</strong> es el escritorio por defecto de Ubuntu, Fedora y Debian:</p><ul style='padding-left:1.5rem;'><li><strong>Filosofía:</strong> simple, limpio, enfocado en productividad.</li><li><strong>Interfaz:</strong> Activities Overview (super key), dock lateral, sin escritorio tradicional.</li><li><strong>Aplicaciones:</strong> Nautilus (archivos), GNOME Terminal, GNOME Settings.</li><li><strong>Extensiones:</strong> personalizables desde extensions.gnome.org.</li><li><strong>Requisitos:</strong> 4 GB RAM recomendado, GPU con aceleración 3D.</li></ul>" },
        { titulo: "4.3 KDE Plasma: personalizable y potente", contenido: "<p><strong>KDE Plasma</strong> es el escritorio de Kubuntu, Fedora KDE, openSUSE:</p><ul style='padding-left:1.5rem;'><li><strong>Filosofía:</strong> máxima personalización, similar a Windows.</li><li><strong>Interfaz:</strong> panel inferior, menú de aplicaciones, escritorio tradicional.</li><li><strong>Aplicaciones:</strong> Dolphin (archivos), Konsole (terminal), System Settings.</li><li><strong>Widgets:</strong> cientos de widgets personalizables.</li><li><strong>Requisitos:</strong> 4 GB RAM, pero muy optimizado.</li></ul>" },
        { titulo: "4.4 XFCE: ligero y clásico", contenido: "<p><strong>XFCE</strong> es el escritorio de Xubuntu, Linux Mint XFCE:</p><ul style='padding-left:1.5rem;'><li><strong>Filosofía:</strong> ligero, rápido, tradicional.</li><li><strong>Interfaz:</strong> panel superior e inferior, menú clásico, escritorio tradicional.</li><li><strong>Aplicaciones:</strong> Thunar (archivos), XFCE Terminal.</li><li><strong>Ideal para:</strong> equipos antiguos (2 GB RAM), servidores con GUI.</li><li><strong>Requisitos:</strong> 2 GB RAM, sin aceleración 3D necesaria.</li></ul>" },
        { titulo: "4.5 Otros escritorios populares", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Cinnamon:</strong> de Linux Mint, similar a Windows 7. Muy intuitivo.</li><li><strong>MATE:</strong> fork de GNOME 2, clásico y ligero.</li><li><strong>LXDE/LXQt:</strong> ultra ligero, para equipos muy antiguos.</li><li><strong>Budgie:</strong> moderno y elegante, de Solus OS.</li><li><strong>Pantheon:</strong> de elementary OS, similar a macOS.</li></ul>" },
        { titulo: "4.6 Cambiar de escritorio", contenido: "<p>En la mayoría de distros puedes instalar múltiples escritorios:</p><p><code>sudo apt install ubuntu-desktop</code> (GNOME)</p><p><code>sudo apt install kubuntu-desktop</code> (KDE)</p><p><code>sudo apt install xubuntu-desktop</code> (XFCE)</p><p>Al iniciar sesión, haz clic en el ícono de engranaje junto a tu usuario y selecciona el escritorio.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Modular", explicacion: "Puedes cambiar de escritorio fácilmente." },
      { titulo: "Personalizable", explicacion: "Cada escritorio tiene opciones únicas." },
      { titulo: "Ligero (XFCE)", explicacion: "Funciona en hardware antiguo." },
      { titulo: "Moderno (GNOME)", explicacion: "Interfaz limpia y productiva." },
      { titulo: "Potente (KDE)", explicacion: "Máxima personalización." },
      { titulo: "Tradicional (Cinnamon)", explicacion: "Similar a Windows." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Elección", explicacion: "Escritorio para cada gusto y hardware." },
        { titulo: "Rendimiento", explicacion: "XFCE revive equipos antiguos." },
        { titulo: "Productividad", explicacion: "GNOME enfocado en trabajo." },
        { titulo: "Personalización", explicacion: "KDE permite cambiar todo." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Cada escritorio es diferente." },
        { titulo: "Consumo de recursos", explicacion: "GNOME y KDE requieren más RAM." },
        { titulo: "Inconsistencia", explicacion: "Apps de un escritorio se ven raras en otro." },
        { titulo: "Configuración", explicacion: "Personalizar requiere tiempo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Entornos de escritorio Linux",
      columnas: ["Escritorio", "RAM mínima", "Estilo", "Distro típica", "Uso ideal"],
      filas: [
        ["GNOME", "4 GB", "Moderno, minimalista", "Ubuntu, Fedora", "Productividad"],
        ["KDE Plasma", "4 GB", "Personalizable, Windows-like", "Kubuntu", "Personalización"],
        ["XFCE", "2 GB", "Ligero, clásico", "Xubuntu", "Equipos antiguos"],
        ["Cinnamon", "4 GB", "Tradicional, Windows 7", "Linux Mint", "Migración desde Windows"],
        ["MATE", "2 GB", "Clásico GNOME 2", "Ubuntu MATE", "Nostalgia"],
        ["LXDE", "1 GB", "Ultra ligero", "Lubuntu", "Hardware muy antiguo"]
      ]
    },
    videos: [
      { titulo: "GNOME vs. KDE vs. XFCE: comparación", url: "https://www.youtube.com/watch?v=2JBGQfPR5xQ", duracion: "03:00" },
      { titulo: "Personalizar GNOME con extensiones", url: "https://www.youtube.com/watch?v=XU0veX_c5O0", duracion: "20:34" },
      { titulo: "KDE Plasma: el escritorio más personalizable", url: "https://www.youtube.com/watch?v=UXA8zFuSb-U", duracion: "10:17" },
      { titulo: "XFCE: Linux rápido en equipos antiguos", url: "https://www.youtube.com/watch?v=PDu2yUWbzsw", duracion: "12:54" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-001-1ero-t3-5", modulo: "esp-001", nivel: "1ero", trimestre: 3, unidad: 3,
    titulo: "La terminal de Linux: primeros pasos",
    introduccion: "La terminal (consola) es el corazón de Linux. Aunque los escritorios gráficos son cómodos, la terminal te da poder total sobre el sistema. Como técnico, debes dominar la terminal para diagnosticar problemas, automatizar tareas y administrar servidores. No le temas: es más sencilla de lo que parece.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 90% de los administradores de sistemas Linux usan la terminal diariamente. Los servidores Linux no tienen interfaz gráfica: todo se administra por terminal. Dominarla es esencial para trabajar en TI." },
    paraQueSirve: "• Navegar por el sistema de archivos de Linux\n• Ejecutar comandos esenciales\n• Diagnosticar problemas del sistema\n• Automatizar tareas con scripts\n• Administrar servidores Linux",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 ¿Qué es la terminal?", contenido: "<p>La <strong>terminal</strong> (también llamada consola, shell o CLI - Command Line Interface) es un programa que te permite interactuar con el sistema operativo escribiendo comandos de texto.</p><p>En Linux, la terminal más común es <strong>Bash</strong> (Bourne Again Shell), aunque también existen <strong>Zsh</strong>, <strong>Fish</strong> y otras.</p>" },
        { titulo: "5.2 Abrir la terminal", contenido: "<p>Métodos para abrir la terminal:</p><ul style='padding-left:1.5rem;'><li><strong>Atajo de teclado:</strong> <code>Ctrl+Alt+T</code> (en la mayoría de distros).</li><li><strong>Menú de aplicaciones:</strong> busca 'Terminal' o 'Consola'.</li><li><strong>Clic derecho en el escritorio:</strong> 'Abrir terminal aquí' (en algunos escritorios).</li><li><strong>TTY:</strong> <code>Ctrl+Alt+F2</code> a <code>F6</code> para terminales virtuales (sin GUI).</li></ul>" },
        { titulo: "5.3 Estructura del prompt", contenido: "<p>El <strong>prompt</strong> es la línea donde escribes comandos. Típicamente se ve así:</p><p><code>usuario@equipo:~$</code></p><ul style='padding-left:1.5rem;'><li><strong>usuario:</strong> tu nombre de usuario.</li><li><strong>@equipo:</strong> nombre del computador.</li><li><strong>~:</strong> directorio actual (~ = home del usuario).</li><li><strong>$:</strong> usuario normal. <strong>#</strong> = root (administrador).</li></ul>" },
        { titulo: "5.4 Sintaxis de comandos", contenido: "<p>La estructura básica es:</p><p><code>comando [opciones] [argumentos]</code></p><p>Ejemplos:</p><ul style='padding-left:1.5rem;'><li><code>ls -la /home</code> → comando <code>ls</code>, opción <code>-la</code>, argumento <code>/home</code>.</li><li><code>cp archivo.txt /destino/</code> → copia archivo.txt a /destino/.</li><li><code>sudo apt update</code> → ejecuta apt update como administrador.</li></ul>" },
        { titulo: "5.5 Comandos básicos de navegación", contenido: "<p>Comandos esenciales para moverte:</p><ul style='padding-left:1.5rem;'><li><code>pwd</code> → muestra directorio actual (print working directory).</li><li><code>ls</code> → lista archivos del directorio actual.</li><li><code>cd /ruta</code> → cambia al directorio especificado.</li><li><code>cd ..</code> → sube un nivel.</li><li><code>cd ~</code> o <code>cd</code> → va al home del usuario.</li><li><code>cd -</code> → vuelve al directorio anterior.</li></ul>" },
        { titulo: "5.6 Autocompletado y historial", contenido: "<p>La terminal tiene ayudas poderosas:</p><ul style='padding-left:1.5rem;'><li><strong>Tab:</strong> autocompleta comandos y rutas. Presiona Tab dos veces para ver opciones.</li><li><strong>Flecha arriba/abajo:</strong> navega por el historial de comandos.</li><li><strong>Ctrl+R:</strong> búsqueda inversa en el historial.</li><li><strong>history:</strong> muestra todos los comandos ejecutados.</li><li><strong>Ctrl+C:</strong> cancela el comando actual.</li><li><strong>Ctrl+L:</strong> limpia la pantalla (equivalente a <code>clear</code>).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Potente", explicacion: "Control total sobre el sistema." },
      { titulo: "Eficiente", explicacion: "Más rápido que la GUI para muchas tareas." },
      { titulo: "Automatizable", explicacion: "Scripts para tareas repetitivas." },
      { titulo: "Universal", explicacion: "Funciona en todas las distros." },
      { titulo: "Ligera", explicacion: "No consume recursos gráficos." },
      { titulo: "Remota", explicacion: "Permite administrar servidores a distancia." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control total", explicacion: "Acceso a todas las funciones del sistema." },
        { titulo: "Automatización", explicacion: "Scripts para tareas repetitivas." },
        { titulo: "Rendimiento", explicacion: "Más rápido que la GUI." },
        { titulo: "Diagnóstico", explicacion: "Información detallada del sistema." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Requiere memorizar comandos." },
        { titulo: "Sin interfaz visual", explicacion: "Todo es texto." },
        { titulo: "Riesgo de errores", explicacion: "Un comando mal escrito puede dañar el sistema." },
        { titulo: "Intimidante", explicacion: "Asusta a usuarios novatos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Terminal vs. Interfaz gráfica",
      columnas: ["Aspecto", "Terminal (CLI)", "Interfaz gráfica (GUI)"],
      filas: [
        ["Velocidad", "Rápida (comandos directos)", "Lenta (navegación con mouse)"],
        ["Recursos", "Mínimos", "Consume RAM y GPU"],
        ["Automatización", "Scripts fáciles", "Difícil de automatizar"],
        ["Aprendizaje", "Requiere memorizar", "Intuitiva"],
        ["Control", "Total", "Limitado"],
        ["Uso remoto", "SSH (ligero)", "Escritorio remoto (pesado)"]
      ]
    },
    videos: [
      { titulo: "Introducción a la terminal de Linux", url: "https://www.youtube.com/watch?v=3xQRR3iNqDQ", duracion: "14:39" },
      { titulo: "Comandos básicos de Linux para principiantes", url: "https://www.youtube.com/watch?v=BZN7Tqeu8eA", duracion: "09:50" },
      { titulo: "Navegar por el sistema de archivos", url: "https://www.youtube.com/watch?v=a915kUwPmWY", duracion: "08:41" },
      { titulo: "Autocompletado y trucos de la terminal", url: "https://www.youtube.com/watch?v=B6YiXInMPRA", duracion: "23:19" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-001-1ero-t3-6", modulo: "esp-001", nivel: "1ero", trimestre: 3, unidad: 3,
    titulo: "Comandos esenciales para navegación y gestión de archivos",
    introduccion: "Dominar los comandos de gestión de archivos es fundamental para usar Linux eficientemente. Estos comandos te permiten crear, copiar, mover, eliminar y buscar archivos y directorios desde la terminal. Son la base para cualquier tarea administrativa en Linux.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En Linux, TODO es un archivo: los directorios son archivos, los dispositivos son archivos (/dev/sda), e incluso los procesos son archivos (/proc). Esta filosofía unifica todo el sistema." },
    paraQueSirve: "• Gestionar archivos y directorios desde la terminal\n• Crear, copiar, mover y eliminar archivos eficientemente\n• Buscar archivos y contenido\n• Ver propiedades y permisos de archivos\n• Automatizar tareas de gestión de archivos",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Listar archivos: ls", contenido: "<p>El comando <code>ls</code> lista archivos y directorios:</p><ul style='padding-left:1.5rem;'><li><code>ls</code> → lista simple del directorio actual.</li><li><code>ls -l</code> → lista detallada (permisos, tamaño, fecha).</li><li><code>ls -a</code> → incluye archivos ocultos (empiezan con .).</li><li><code>ls -la</code> → lista detallada con ocultos.</li><li><code>ls -lh</code> → tamaños en formato humano (KB, MB, GB).</li><li><code>ls /ruta</code> → lista otra ubicación.</li></ul>" },
        { titulo: "6.2 Crear directorios: mkdir", contenido: "<p>El comando <code>mkdir</code> crea directorios:</p><ul style='padding-left:1.5rem;'><li><code>mkdir carpeta</code> → crea una carpeta.</li><li><code>mkdir carpeta1 carpeta2</code> → crea múltiples carpetas.</li><li><code>mkdir -p ruta/subruta/carpeta</code> → crea estructura completa.</li></ul>" },
        { titulo: "6.3 Crear archivos: touch y echo", contenido: "<p>Métodos para crear archivos:</p><ul style='padding-left:1.5rem;'><li><code>touch archivo.txt</code> → crea archivo vacío o actualiza timestamp.</li><li><code>echo 'contenido' > archivo.txt</code> → crea archivo con texto.</li><li><code>echo 'más texto' >> archivo.txt</code> → agrega texto al final.</li><li><code>nano archivo.txt</code> → abre editor de texto.</li></ul>" },
        { titulo: "6.4 Copiar archivos: cp", contenido: "<p>El comando <code>cp</code> copia archivos y directorios:</p><ul style='padding-left:1.5rem;'><li><code>cp archivo.txt destino/</code> → copia archivo a destino.</li><li><code>cp archivo.txt nuevo_nombre.txt</code> → copia y renombra.</li><li><code>cp -r carpeta/ destino/</code> → copia directorio completo (recursive).</li><li><code>cp -i archivo.txt destino/</code> → pregunta antes de sobrescribir.</li></ul>" },
        { titulo: "6.5 Mover y renombrar: mv", contenido: "<p>El comando <code>mv</code> mueve o renombra:</p><ul style='padding-left:1.5rem;'><li><code>mv archivo.txt destino/</code> → mueve archivo.</li><li><code>mv archivo.txt nuevo_nombre.txt</code> → renombra archivo.</li><li><code>mv -i archivo.txt destino/</code> → pregunta antes de sobrescribir.</li></ul>" },
        { titulo: "6.6 Eliminar archivos y directorios: rm", contenido: "<p>El comando <code>rm</code> elimina (¡cuidado! no hay papelera):</p><ul style='padding-left:1.5rem;'><li><code>rm archivo.txt</code> → elimina archivo.</li><li><code>rm -r carpeta/</code> → elimina directorio completo (recursive).</li><li><code>rm -rf carpeta/</code> → elimina forzado sin preguntar (¡PELIGROSO!).</li><li><code>rm -i archivo.txt</code> → pregunta antes de eliminar.</li></ul><p>⚠️ <strong>ADVERTENCIA:</strong> <code>rm -rf /</code> borra TODO el sistema. Nunca lo ejecutes.</p>" },
        { titulo: "6.7 Ver contenido de archivos", contenido: "<p>Comandos para ver archivos:</p><ul style='padding-left:1.5rem;'><li><code>cat archivo.txt</code> → muestra todo el contenido.</li><li><code>less archivo.txt</code> → muestra página por página (q para salir).</li><li><code>head archivo.txt</code> → primeras 10 líneas.</li><li><code>tail archivo.txt</code> → últimas 10 líneas.</li><li><code>tail -f archivo.log</code> → sigue el archivo en tiempo real (logs).</li></ul>" },
        { titulo: "6.8 Buscar archivos: find y locate", contenido: "<p>Comandos de búsqueda:</p><ul style='padding-left:1.5rem;'><li><code>find /ruta -nombre 'archivo.txt'</code> → busca por nombre.</li><li><code>find / -tipo f -tamaño +100M</code> → archivos mayores a 100 MB.</li><li><code>locate archivo.txt</code> → búsqueda rápida (base de datos actualizada con <code>updatedb</code>).</li><li><code>grep 'texto' archivo.txt</code> → busca texto dentro de archivos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Consistente", explicacion: "Misma sintaxis en todas las distros." },
      { titulo: "Potente", explicacion: "Combinable con pipes y redirecciones." },
      { titulo: "Eficiente", explicacion: "Más rápido que la GUI para批量操作." },
      { titulo: "Automatizable", explicacion: "Perfecto para scripts." },
      { titulo: "Universal", explicacion: "Funciona en cualquier Linux." },
      { titulo: "Preciso", explicacion: "Control exacto sobre archivos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Velocidad", explicacion: "Operaciones más rápidas que GUI." },
        { titulo: "Automatización", explicacion: "Scripts para tareas repetitivas." },
        { titulo: "Control", explicacion: "Opciones avanzadas disponibles." },
        { titulo: "Remoto", explicacion: "Funciona por SSH en servidores." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Requiere memorizar comandos." },
        { titulo: "Sin confirmación", explicacion: "rm borra sin papelera." },
        { titulo: "Sintaxis estricta", explicacion: "Un error puede causar problemas." },
        { titulo: "No intuitivo", explicacion: "Difícil para usuarios de GUI." }
      ]
    },
    cuadroComparativo: {
      titulo: "Comandos de gestión de archivos",
      columnas: ["Acción", "Comando", "Ejemplo", "Opciones útiles"],
      filas: [
        ["Listar", "ls", "ls -la /home", "-l, -a, -h"],
        ["Crear carpeta", "mkdir", "mkdir -p a/b/c", "-p"],
        ["Crear archivo", "touch", "touch archivo.txt", "Ninguna"],
        ["Copiar", "cp", "cp -r carpeta/ destino/", "-r, -i"],
        ["Mover/Renombrar", "mv", "mv archivo.txt nuevo.txt", "-i"],
        ["Eliminar", "rm", "rm -rf carpeta/", "-r, -f, -i"],
        ["Ver contenido", "cat", "cat archivo.txt", "less, head, tail"],
        ["Buscar", "find", "find / -name '*.txt'", "-name, -type, -size"]
      ]
    },
    videos: [
      { titulo: "Comandos esenciales de Linux", url: "https://www.youtube.com/watch?v=8y5bMyW9XUA", duracion: "10:24" },
      { titulo: "Gestión de archivos en terminal", url: "https://www.youtube.com/watch?v=dhIvRmGMpyM", duracion: "16:48" },
      { titulo: "find y grep: búsqueda avanzada", url: "https://www.youtube.com/watch?v=A4yngkJ3m7s", duracion: "14:59" },
      { titulo: "Trucos de productividad en terminal", url: "https://www.youtube.com/watch?v=s4-IDaK-LKE", duracion: "05:58" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-001-1ero-t3-7", modulo: "esp-001", nivel: "1ero", trimestre: 3, unidad: 3,
    titulo: "Permisos, usuarios y grupos en Linux",
    introduccion: "Linux es un sistema multiusuario con un sistema de permisos robusto. Cada archivo tiene propietario, grupo y permisos de lectura, escritura y ejecución. Entender este sistema es crucial para la seguridad y administración de Linux. Como técnico, debes saber gestionar usuarios y permisos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El comando 'chmod 777' da permisos totales a todos los usuarios. Es muy inseguro y nunca debe usarse en producción. El principio de mínimo privilegio dice: dar solo los permisos necesarios." },
    paraQueSirve: "• Gestionar usuarios y grupos en Linux\n• Configurar permisos de archivos y directorios\n• Proteger datos sensibles\n• Administrar accesos en servidores\n• Diagnosticar problemas de permisos",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Sistema de usuarios en Linux", contenido: "<p>Linux tiene tres tipos de usuarios:</p><ul style='padding-left:1.5rem;'><li><strong>Root (administrador):</strong> usuario supremo con acceso total. UID 0.</li><li><strong>Usuarios normales:</strong> usuarios del sistema con permisos limitados. UID 1000+.</li><li><strong>Usuarios del sistema:</strong> para servicios (www-data, mysql). UID 1-999.</li></ul><p>Cada usuario tiene:</p><ul style='padding-left:1.5rem;'><li><strong>Nombre de usuario:</strong> identificador único.</li><li><strong>UID:</strong> User ID numérico.</li><li><strong>Home:</strong> directorio personal (/home/usuario).</li><li><strong>Shell:</strong> terminal asignada (/bin/bash).</li><li><strong>Grupos:</strong> grupos a los que pertenece.</li></ul>" },
        { titulo: "7.2 Gestión de usuarios", contenido: "<p>Comandos para gestionar usuarios:</p><ul style='padding-left:1.5rem;'><li><code>whoami</code> → muestra usuario actual.</li><li><code>id</code> → muestra UID, GID y grupos.</li><li><code>sudo adduser nombre</code> → crea usuario nuevo (Debian/Ubuntu).</li><li><code>sudo useradd nombre</code> → crea usuario (todas las distros).</li><li><code>sudo passwd nombre</code> → establece contraseña.</li><li><code>sudo deluser nombre</code> → elimina usuario.</li><li><code>sudo usermod -aG grupo nombre</code> → agrega usuario a grupo.</li></ul>" },
        { titulo: "7.3 Grupos en Linux", contenido: "<p>Los <strong>grupos</strong> permiten gestionar permisos colectivamente:</p><ul style='padding-left:1.5rem;'><li><strong>Grupo primario:</strong> grupo principal del usuario.</li><li><strong>Grupos secundarios:</strong> grupos adicionales.</li><li><code>groups</code> → muestra grupos del usuario actual.</li><li><code>sudo groupadd nombre</code> → crea grupo.</li><li><code>sudo groupdel nombre</code> → elimina grupo.</li><li><code>sudo usermod -aG sudo nombre</code> → agrega usuario al grupo sudo (administrador).</li></ul>" },
        { titulo: "7.4 Permisos de archivos", contenido: "<p>Cada archivo tiene tres tipos de permisos:</p><ul style='padding-left:1.5rem;'><li><strong>r (read):</strong> lectura. Valor 4.</li><li><strong>w (write):</strong> escritura. Valor 2.</li><li><strong>x (execute):</strong> ejecución. Valor 1.</li></ul><p>Y tres niveles de acceso:</p><ul style='padding-left:1.5rem;'><li><strong>Propietario (user):</strong> dueño del archivo.</li><li><strong>Grupo (group):</strong> grupo del archivo.</li><li><strong>Otros (others):</strong> todos los demás.</li></ul><p>Ejemplo: <code>-rwxr-xr--</code> → propietario: rwx, grupo: r-x, otros: r--</p>" },
        { titulo: "7.5 Cambiar permisos: chmod", contenido: "<p>El comando <code>chmod</code> cambia permisos:</p><ul style='padding-left:1.5rem;'><li><strong>Modo simbólico:</strong> <code>chmod u+x archivo</code> (agrega ejecución al usuario).</li><li><strong>Modo numérico:</strong> <code>chmod 755 archivo</code> (rwxr-xr-x).</li></ul><p>Valores numéricos comunes:</p><ul style='padding-left:1.5rem;'><li><code>777</code> → rwxrwxrwx (todos los permisos, inseguro).</li><li><code>755</code> → rwxr-xr-x (propietario total, otros lectura/ejecución).</li><li><code>644</code> → rw-r--r-- (propietario lectura/escritura, otros solo lectura).</li><li><code>600</code> → rw------- (solo propietario lee y escribe).</li></ul>" },
        { titulo: "7.6 Cambiar propietario: chown", contenido: "<p>El comando <code>chown</code> cambia propietario y grupo:</p><ul style='padding-left:1.5rem;'><li><code>chown usuario archivo</code> → cambia propietario.</li><li><code>chown usuario:grupo archivo</code> → cambia propietario y grupo.</li><li><code>chown -R usuario:grupo carpeta/</code> → cambia recursivamente.</li><li><code>chgrp grupo archivo</code> → solo cambia grupo.</li></ul>" },
        { titulo: "7.7 Comando sudo", contenido: "<p><code>sudo</code> (superuser do) permite ejecutar comandos como root:</p><ul style='padding-left:1.5rem;'><li><code>sudo comando</code> → ejecuta comando como administrador.</li><li><code>sudo -i</code> → inicia sesión como root.</li><li><code>sudo su</code> → cambia a root.</li><li><code>sudo -k</code> → olvida la contraseña de sudo (timeout).</li></ul><p>Los usuarios deben estar en el grupo <code>sudo</code> (Debian/Ubuntu) o <code>wheel</code> (Red Hat/Fedora) para usar sudo.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Multiusuario", explicacion: "Múltiples usuarios con permisos separados." },
      { titulo: "Seguro", explicacion: "Permisos granulares protegen datos." },
      { titulo: "Flexible", explicacion: "Grupos permiten gestión colectiva." },
      { titulo: "Robusto", explicacion: "Sistema de permisos maduro." },
      { titulo: "Auditable", explicacion: "Se puede rastrear quién hizo qué." },
      { titulo: "Escalable", explicacion: "Funciona desde PC hasta servidores." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Permisos evitan accesos no autorizados." },
        { titulo: "Organización", explicacion: "Grupos facilitan gestión." },
        { titulo: "Control", explicacion: "Administrador tiene control total." },
        { titulo: "Auditoría", explicacion: "Se puede rastrear actividad." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Sistema de permisos puede ser confuso." },
        { titulo: "Errores", explicacion: "Mal chmod puede bloquear acceso." },
        { titulo: "Administración", explicacion: "Requiere gestión activa de usuarios." },
        { titulo: "Curva de aprendizaje", explicacion: "Conceptos nuevos para usuarios de Windows." }
      ]
    },
    cuadroComparativo: {
      titulo: "Permisos de archivos en Linux",
      columnas: ["Permiso", "Símbolo", "Valor", "Significado"],
      filas: [
        ["Lectura", "r", "4", "Ver contenido del archivo"],
        ["Escritura", "w", "2", "Modificar el archivo"],
        ["Ejecución", "x", "1", "Ejecutar como programa"],
        ["Sin permiso", "-", "0", "Sin acceso"],
        ["Total (rwx)", "rwx", "7", "Todos los permisos"],
        ["Solo lectura (r--)", "r--", "4", "Solo leer"]
      ]
    },
    videos: [
      { titulo: "Usuarios y permisos en Linux", url: "https://www.youtube.com/watch?v=Ws67Q", duracion: "15:46" },
      { titulo: "chmod explicados", url: "https://www.youtube.com/watch?v=MbdJ42OKdf8", duracion: "09:39" },
      { titulo: "chown y chgrp explicados", url: "https://www.youtube.com/watch?v=tivLO7Knuvs", duracion: "12:39" },
      { titulo: "sudo: cómo usarlo correctamente", url: "https://www.youtube.com/watch?v=Hc9Tfr3tY_A&t=40s", duracion: "08:46" },
      { titulo: "Gestión de grupos en Linux", url: "https://www.youtube.com/watch?v=44Pq-2Ryx8k&t=7s", duracion: "11:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-001-1ero-t3-8", modulo: "esp-001", nivel: "1ero", trimestre: 3, unidad: 3,
    titulo: "Instalación de software: gestores de paquetes (apt, dnf, pacman)",
    introduccion: "En Linux, el software se instala mediante 'gestores de paquetes', no descargando instaladores .exe como en Windows. Estos gestores descargan, instalan, actualizan y desinstalan software automáticamente desde repositorios oficiales. Es más seguro, rápido y confiable que el método de Windows.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los repositorios de Ubuntu tienen más de 60,000 paquetes disponibles. Con un solo comando puedes instalar cualquier programa, y se actualiza automáticamente con el sistema. ¡No más buscar instaladores en internet!" },
    paraQueSirve: "• Instalar software en Linux de forma segura\n• Actualizar todos los programas automáticamente\n• Desinstalar software limpiamente\n• Buscar programas disponibles\n• Gestionar dependencias automáticamente",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 ¿Qué es un gestor de paquetes?", contenido: "<p>Un <strong>gestor de paquetes</strong> es una herramienta que automatiza la instalación, actualización y desinstalación de software. Funciona con <strong>repositorios</strong> (servidores con paquetes verificados).</p><p>Ventajas sobre Windows:</p><ul style='padding-left:1.5rem;'><li><strong>Seguridad:</strong> paquetes verificados y firmados.</li><li><strong>Actualizaciones centralizadas:</strong> todo se actualiza con un comando.</li><li><strong>Dependencias automáticas:</strong> instala bibliotecas necesarias.</li><li><strong>Desinstalación limpia:</strong> no deja archivos basura.</li></ul>" },
        { titulo: "8.2 APT (Debian/Ubuntu)", contenido: "<p><strong>APT</strong> (Advanced Package Tool) es el gestor de Debian, Ubuntu, Linux Mint:</p><ul style='padding-left:1.5rem;'><li><code>sudo apt update</code> → actualiza lista de paquetes disponibles.</li><li><code>sudo apt upgrade</code> → actualiza todos los paquetes instalados.</li><li><code>sudo apt install nombre</code> → instala un paquete.</li><li><code>sudo apt remove nombre</code> → desinstala un paquete.</li><li><code>sudo apt purge nombre</code> → desinstala y borra configuración.</li><li><code>sudo apt autoremove</code> → borra dependencias huérfanas.</li><li><code>apt search nombre</code> → busca paquetes.</li><li><code>apt show nombre</code> → muestra información del paquete.</li></ul>" },
        { titulo: "8.3 DNF (Fedora/RHEL)", contenido: "<p><strong>DNF</strong> (Dandified YUM) es el gestor de Fedora, RHEL, CentOS:</p><ul style='padding-left:1.5rem;'><li><code>sudo dnf update</code> → actualiza todo.</li><li><code>sudo dnf install nombre</code> → instala un paquete.</li><li><code>sudo dnf remove nombre</code> → desinstala.</li><li><code>dnf search nombre</code> → busca paquetes.</li><li><code>dnf info nombre</code> → información del paquete.</li><li><code>sudo dnf autoremove</code> → limpia dependencias.</li></ul>" },
        { titulo: "8.4 Pacman (Arch Linux)", contenido: "<p><strong>Pacman</strong> es el gestor de Arch Linux, Manjaro:</p><ul style='padding-left:1.5rem;'><li><code>sudo pacman -Syu</code> → actualiza todo.</li><li><code>sudo pacman -S nombre</code> → instala un paquete.</li><li><code>sudo pacman -R nombre</code> → desinstala.</li><li><code>sudo pacman -Rns nombre</code> → desinstala con dependencias.</li><li><code>pacman -Ss nombre</code> → busca paquetes.</li><li><code>pacman -Si nombre</code> → información del paquete.</li></ul>" },
        { titulo: "8.5 Snap y Flatpak (paquetes universales)", contenido: "<p><strong>Snap</strong> (Canonical) y <strong>Flatpak</strong> son formatos universales que funcionan en cualquier distro:</p><ul style='padding-left:1.5rem;'><li><strong>Snap:</strong> <code>sudo snap install nombre</code>, <code>snap find nombre</code>.</li><li><strong>Flatpak:</strong> <code>flatpak install nombre</code>, <code>flatpak search nombre</code>.</li><li>Ventajas: apps actualizadas, aisladas, multi-distro.</li><li>Desventajas: más pesadas, lentas al iniciar.</li></ul>" },
        { titulo: "8.6 Instalación manual (.deb, .rpm, .tar.gz)", contenido: "<p>A veces necesitas instalar software fuera de repositorios:</p><ul style='padding-left:1.5rem;'><li><strong>.deb (Debian/Ubuntu):</strong> <code>sudo dpkg -i paquete.deb</code>, luego <code>sudo apt --fix-broken install</code>.</li><li><strong>.rpm (Fedora/RHEL):</strong> <code>sudo rpm -i paquete.rpm</code> o <code>sudo dnf install paquete.rpm</code>.</li><li><strong>.tar.gz:</strong> <code>tar -xzf archivo.tar.gz</code>, luego <code>./configure && make && sudo make install</code>.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Automatizado", explicacion: "Instalación y actualizaciones automáticas." },
      { titulo: "Seguro", explicacion: "Paquetes verificados de repositorios oficiales." },
      { titulo: "Centralizado", explicacion: "Todo el software desde un solo lugar." },
      { titulo: "Dependencias", explicacion: "Instala bibliotecas necesarias automáticamente." },
      { titulo: "Limpio", explicacion: "Desinstalación sin archivos residuales." },
      { titulo: "Actualizable", explicacion: "Todo el sistema actualizable con un comando." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Repositorios oficiales verificados." },
        { titulo: "Facilidad", explicacion: "Un comando instala cualquier programa." },
        { titulo: "Actualizaciones", explicacion: "Todo actualizado automáticamente." },
        { titulo: "Dependencias", explicacion: "No necesitas buscar bibliotecas." }
      ],
      desventajas: [
        { titulo: "Software limitado", explicacion: "No todos los programas están en repositorios." },
        { titulo: "Versiones antiguas", explicacion: "Algunas distros tienen software viejo." },
        { titulo: "Dependencia de internet", explicacion: "Necesitas conexión para instalar." },
        { titulo: "Curva de aprendizaje", explicacion: "Comandos nuevos para usuarios de Windows." }
      ]
    },
    cuadroComparativo: {
      titulo: "Gestores de paquetes Linux",
      columnas: ["Gestor", "Distros", "Instalar", "Actualizar", "Buscar"],
      filas: [
        ["APT", "Debian, Ubuntu", "apt install", "apt upgrade", "apt search"],
        ["DNF", "Fedora, RHEL", "dnf install", "dnf update", "dnf search"],
        ["Pacman", "Arch, Manjaro", "pacman -S", "pacman -Syu", "pacman -Ss"],
        ["Snap", "Todas", "snap install", "snap refresh", "snap find"],
        ["Flatpak", "Todas", "flatpak install", "flatpak update", "flatpak search"]
      ]
    },
    videos: [
      { titulo: "Gestores de paquetes en Linux", url: "https://www.youtube.com/watch?v=6t3mim3aiwc", duracion: "05:53" },
      { titulo: "APT: instalación de software en Ubuntu", url: "https://www.youtube.com/watch?v=ZAoL5NtkLYI", duracion: "09:45" },
      { titulo: "Snap y Flatpak: paquetes universales", url: "https://www.youtube.com/watch?v=EW9qjebz7kU", duracion: "08:28" },
      { titulo: "Instalar software desde código fuente", url: "https://www.youtube.com/watch?v=3VDcUsgpMmY", duracion: "27:56" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-001-1ero-t3-9", modulo: "esp-001", nivel: "1ero", trimestre: 3, unidad: 3,
    titulo: "Configuración básica de red en Linux",
    introduccion: "Linux es el rey de las redes: la mayoría de servidores web, routers y firewalls corren Linux. Configurar red en Linux es esencial para cualquier técnico. Desde conectar WiFi hasta configurar servidores, Linux tiene herramientas poderosas para gestionar redes.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El comando 'ping' fue creado en 1983 por Mike Muuss para diagnosticar redes. Su nombre viene del sonido del sonar de submarinos. ¡Se usa en Windows, Linux y macOS!" },
    paraQueSirve: "• Configurar conexiones de red en Linux\n• Diagnosticar problemas de red\n• Configurar WiFi y Ethernet\n• Entender direcciones IP y DNS\n• Prepararte para administración de redes",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Ver información de red", contenido: "<p>Comandos para ver configuración de red:</p><ul style='padding-left:1.5rem;'><li><code>ip addr</code> o <code>ifconfig</code> → muestra interfaces de red y IPs.</li><li><code>ip route</code> → muestra tabla de enrutamiento (gateway).</li><li><code>cat /etc/resolv.conf</code> → muestra servidores DNS.</li><li><code>hostname</code> → nombre del equipo.</li><li><code>hostname -I</code> → todas las IPs del equipo.</li></ul>" },
        { titulo: "9.2 Configurar red con nmcli", contenido: "<p><strong>nmcli</strong> (Network Manager Command Line) gestiona redes:</p><ul style='padding-left:1.5rem;'><li><code>nmcli device status</code> → estado de interfaces.</li><li><code>nmcli device wifi list</code> → lista redes WiFi disponibles.</li><li><code>nmcli device wifi connect 'SSID' password 'clave'</code> → conecta a WiFi.</li><li><code>nmcli connection show</code> → conexiones guardadas.</li><li><code>nmcli connection up nombre</code> → activa conexión.</li></ul>" },
        { titulo: "9.3 Configurar IP estática", contenido: "<p>Para IP fija, edita el archivo de configuración:</p><p><code>sudo nano /etc/netplan/01-netcfg.yaml</code> (Ubuntu)</p><p>O usa la interfaz gráfica: Configuración > Red > IPv4 > Manual.</p><p>Configuración típica:</p><ul style='padding-left:1.5rem;'><li><strong>IP:</strong> 192.168.1.100</li><li><strong>Máscara:</strong> 255.255.255.0 (/24)</li><li><strong>Gateway:</strong> 192.168.1.1</li><li><strong>DNS:</strong> 8.8.8.8, 8.8.4.4 (Google)</li></ul>" },
        { titulo: "9.4 Comandos de diagnóstico de red", contenido: "<p>Herramientas para diagnosticar:</p><ul style='padding-left:1.5rem;'><li><code>ping google.com</code> → verifica conectividad.</li><li><code>ping -c 4 google.com</code> → 4 pings y detiene.</li><li><code>traceroute google.com</code> → ruta de paquetes.</li><li><code>nslookup google.com</code> → resuelve DNS.</li><li><code>dig google.com</code> → información DNS detallada.</li><li><code>netstat -tuln</code> → puertos abiertos.</li><li><code>ss -tuln</code> → versión moderna de netstat.</li></ul>" },
        { titulo: "9.5 Firewall básico con UFW", contenido: "<p><strong>UFW</strong> (Uncomplicated Firewall) simplifica iptables:</p><ul style='padding-left:1.5rem;'><li><code>sudo ufw status</code> → estado del firewall.</li><li><code>sudo ufw enable</code> → activa firewall.</li><li><code>sudo ufw allow 22/tcp</code> → permite SSH.</li><li><code>sudo ufw allow 80/tcp</code> → permite HTTP.</li><li><code>sudo ufw deny 443/tcp</code> → bloquea HTTPS.</li><li><code>sudo ufw delete allow 80/tcp</code> → elimina regla.</li></ul>" },
        { titulo: "9.6 SSH: acceso remoto", contenido: "<p><strong>SSH</strong> (Secure Shell) permite administrar equipos remotamente:</p><ul style='padding-left:1.5rem;'><li><code>sudo apt install openssh-server</code> → instala servidor SSH.</li><li><code>ssh usuario@192.168.1.100</code> → conecta a equipo remoto.</li><li><code>exit</code> → cierra sesión SSH.</li><li><code>scp archivo.txt usuario@host:/ruta</code> → copia archivos por SSH.</li></ul><p>Puerto por defecto: 22. Siempre cambia la contraseña de root y usa claves SSH en producción.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Potente", explicacion: "Herramientas profesionales de red." },
      { titulo: "Flexible", explicacion: "Configuración manual o automática." },
      { titulo: "Seguro", explicacion: "Firewall y SSH integrados." },
      { titulo: "Diagnóstico", explicacion: "Herramientas avanzadas de troubleshooting." },
      { titulo: "Estándar", explicacion: "Protocolos universales (TCP/IP)." },
      { titulo: "Remoto", explicacion: "Administración a distancia con SSH." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control total", explicacion: "Configuración completa de red." },
        { titulo: "Seguridad", explicacion: "Firewall y cifrado integrados." },
        { titulo: "Diagnóstico", explicacion: "Herramientas avanzadas." },
        { titulo: "Automatización", explicacion: "Scripts para configuración." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Configuración manual puede ser difícil." },
        { titulo: "Curva de aprendizaje", explicacion: "Muchos comandos y conceptos." },
        { titulo: "Errores", explicacion: "Mal configuración puede aislar el equipo." },
        { titulo: "Documentación", explicacion: "Requiere leer manuales." }
      ]
    },
    cuadroComparativo: {
      titulo: "Herramientas de red en Linux",
      columnas: ["Herramienta", "Función", "Comando típico", "Uso"],
      filas: [
        ["ip/ifconfig", "Ver IPs", "ip addr", "Diagnóstico"],
        ["nmcli", "Gestionar redes", "nmcli device wifi", "Configuración"],
        ["ping", "Conectividad", "ping google.com", "Prueba básica"],
        ["traceroute", "Ruta de paquetes", "traceroute google.com", "Diagnóstico"],
        ["nslookup/dig", "DNS", "nslookup google.com", "Resolución nombres"],
        ["UFW", "Firewall", "ufw allow 22", "Seguridad"],
        ["SSH", "Acceso remoto", "ssh user@host", "Administración"]
      ]
    },
    videos: [
      { titulo: "Configuración de red en Linux", url: "https://www.youtube.com/watch?v=liR6BeQgF20&t=89s", duracion: "25:44" },
      { titulo: "nmcli: gestionar redes desde terminal", url: "https://www.youtube.com/watch?v=mhjFwDUrwLg", duracion: "13:14" },
      { titulo: "Firewall UFW en Ubuntu", url: "https://www.youtube.com/watch?v=tXBVHf1srOg&t=7s", duracion: "03:54" },
      { titulo: "SSH: acceso remoto seguro", url: "https://www.youtube.com/watch?v=-OR6fHeggmU", duracion: "41:11" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-001-1ero-t3-10", modulo: "esp-001", nivel: "1ero", trimestre: 3, unidad: 3,
    titulo: "Mantenimiento, actualizaciones y personalización de Linux",
    introduccion: "Linux requiere menos mantenimiento que Windows, pero no es cero. Actualizaciones regulares, limpieza de paquetes huérfanos y personalización del sistema mantienen Linux rápido y seguro. Como técnico, debes saber mantener Linux en óptimas condiciones.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Linux puede funcionar años sin reiniciarse. El récord es de un servidor que estuvo 1,000+ días sin reinicio. Las actualizaciones se aplican sin reiniciar (live patching). ¡Eso es estabilidad!" },
    paraQueSirve: "• Mantener Linux actualizado y seguro\n• Limpiar paquetes y archivos innecesarios\n• Personalizar el sistema\n• Diagnosticar problemas de rendimiento\n• Automatizar tareas de mantenimiento",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Actualizar el sistema", contenido: "<p>Mantener Linux actualizado es crucial para seguridad:</p><ul style='padding-left:1.5rem;'><li><strong>Ubuntu/Debian:</strong> <code>sudo apt update && sudo apt upgrade</code></li><li><strong>Fedora:</strong> <code>sudo dnf update</code></li><li><strong>Arch:</strong> <code>sudo pacman -Syu</code></li><li><strong>Actualizaciones de seguridad:</strong> <code>sudo unattended-upgrades</code> (automático en Ubuntu Server).</li></ul><p>Reinicia solo si se actualizó el Kernel: <code>sudo reboot</code>.</p>" },
        { titulo: "10.2 Limpiar paquetes huérfanos", contenido: "<p>Desinstalar software deja dependencias huérfanas. Límpialas:</p><ul style='padding-left:1.5rem;'><li><strong>Ubuntu/Debian:</strong> <code>sudo apt autoremove</code></li><li><strong>Fedora:</strong> <code>sudo dnf autoremove</code></li><li><strong>Arch:</strong> <code>sudo pacman -Rns $(pacman -Qdtq)</code></li></ul><p>También limpia caché de paquetes:</p><ul style='padding-left:1.5rem;'><li><code>sudo apt clean</code> (Ubuntu)</li><li><code>sudo dnf clean all</code> (Fedora)</li></ul>" },
        { titulo: "10.3 Limpiar archivos temporales y logs", contenido: "<p>Archivos temporales y logs crecen con el tiempo:</p><ul style='padding-left:1.5rem;'><li><code>sudo journalctl --vacuum-time=7d</code> → logs de systemd de 7 días.</li><li><code>rm -rf ~/.cache/*</code> → caché del usuario.</li><li><code>sudo rm -rf /tmp/*</code> → archivos temporales del sistema.</li><li><code>baobab</code> → analizador de uso de disco (GUI).</li><li><code>ncdu</code> → analizador de disco en terminal.</li></ul>" },
        { titulo: "10.4 Monitoreo de rendimiento", contenido: "<p>Herramientas para ver rendimiento:</p><ul style='padding-left:1.5rem;'><li><code>top</code> → procesos en tiempo real (q para salir).</li><li><code>htop</code> → top mejorado (instalar con <code>sudo apt install htop</code>).</li><li><code>df -h</code> → espacio en disco.</li><li><code>free -h</code> → uso de RAM.</li><li><code>uptime</code> → tiempo encendido y carga.</li><li><code>lsof</code> → archivos abiertos por procesos.</li></ul>" },
        { titulo: "10.5 Personalización del sistema", contenido: "<p>Linux es altamente personalizable:</p><ul style='padding-left:1.5rem;'><li><strong>Temas:</strong> <code>gnome-tweaks</code> para cambiar temas GTK.</li><li><strong>Íconos:</strong> descarga paquetes de íconos y aplícalos.</li><li><strong>Wallpapers:</strong> cambia fondo desde configuración.</li><li><strong>Extensiones GNOME:</strong> extensions.gnome.org.</li><li><strong>Dotfiles:</strong> archivos de configuración en ~/.config/.</li><li><strong>Scripts de inicio:</strong> ~/.bashrc para personalizar terminal.</li></ul>" },
        { titulo: "10.6 Automatización con cron", contenido: "<p><strong>Cron</strong> programa tareas automáticas:</p><ul style='padding-left:1.5rem;'><li><code>crontab -e</code> → edita tareas del usuario.</li><li><code>sudo crontab -e</code> → tareas de root.</li><li>Formato: <code>minuto hora día mes día_semana comando</code></li><li>Ejemplo: <code>0 2 * * * /ruta/script.sh</code> → ejecuta a las 2 AM diario.</li><li><code>crontab -l</code> → lista tareas.</li></ul><p>Alternativa moderna: <strong>systemd timers</strong>.</p>" },
        { titulo: "10.7 Respaldos en Linux", contenido: "<p>Herramientas de respaldo:</p><ul style='padding-left:1.5rem;'><li><strong>rsync:</strong> <code>rsync -av /origen/ /destino/</code> → sincroniza archivos.</li><li><strong>Timeshift:</strong> puntos de restauración del sistema (como Windows).</li><li><strong>Déjà Dup:</strong> respaldos simples con GUI.</li><li><strong>Tar:</strong> <code>tar -czf respaldo.tar.gz /home</code> → comprime directorios.</li></ul><p>Recomendación: respaldo automático diario con rsync a disco externo.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Automatizable", explicacion: "Cron y systemd timers para tareas." },
      { titulo: "Ligero", explicacion: "Menos mantenimiento que Windows." },
      { titulo: "Estable", explicacion: "Puede funcionar años sin reiniciar." },
      { titulo: "Personalizable", explicacion: "Cada aspecto modificable." },
      { titulo: "Monitoreable", explicacion: "Herramientas de diagnóstico integradas." },
      { titulo: "Seguro", explicacion: "Actualizaciones de seguridad rápidas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Estabilidad", explicacion: "Menos reinicios y problemas." },
        { titulo: "Rendimiento", explicacion: "Se mantiene rápido con el tiempo." },
        { titulo: "Automatización", explicacion: "Tareas programadas fácilmente." },
        { titulo: "Personalización", explicacion: "Sistema adaptado a tus necesidades." }
      ],
      desventajas: [
        { titulo: "Conocimiento técnico", explicacion: "Requiere aprender comandos." },
        { titulo: "Tiempo inicial", explicacion: "Configuración lleva tiempo." },
        { titulo: "Actualizaciones", explicacion: "A veces rompen configuraciones." },
        { titulo: "Documentación", explicacion: "Necesitas leer manuales." }
      ]
    },
    cuadroComparativo: {
      titulo: "Mantenimiento Linux vs. Windows",
      columnas: ["Aspecto", "Linux", "Windows"],
      filas: [
        ["Actualizaciones", "Un comando, sin reinicio", "Windows Update, reinicios frecuentes"],
        ["Limpieza", "apt autoremove", "Disk Cleanup, CCleaner"],
        ["Desfragmentación", "No necesaria (SSD/HDD moderno)", "Necesaria en HDD"],
        ["Antivirus", "Opcional (raro malware)", "Obligatorio"],
        ["Personalización", "Total (temas, extensiones)", "Limitada"],
        ["Automatización", "Cron, systemd timers", "Task Scheduler"],
        ["Respaldos", "rsync, Timeshift", "File History, Backup"]
      ]
    },
    videos: [
      { titulo: "Mantenimiento completo de Linux", url: "https://www.youtube.com/watch?v=TqMREjXSW-w", duracion: "10:56" },
      { titulo: "Actualizar y limpiar Ubuntu", url: "https://www.youtube.com/watch?v=IHAf8xcr3DM", duracion: "03:58" },
      { titulo: "Personalizar GNOME con extensiones", url: "https://www.youtube.com/watch?v=vfxueKCUqLA", duracion: "07:22" },
      { titulo: "Automatizar tareas con cron", url: "https://www.youtube.com/watch?v=oIGhCix-wEc", duracion: "05:30" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];