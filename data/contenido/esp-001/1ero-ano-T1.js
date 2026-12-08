/**
 * ESP-001: Sistemas Operativos y Aplicaciones
 * Nivel: 1ero BTI | Trimestre 1
 * 10 temas de Fundamentos de Sistemas Operativos
 */

export const temasEsp001_1ero_T1 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-001-1ero-t1-1", modulo: "esp-001", nivel: "1ero", trimestre: 1, unidad: 1,
    titulo: "¿Qué es un Sistema Operativo? Concepto y funciones principales",
    introduccion: "Cuando enciendes tu computadora, no ves el hardware crudo: ves un escritorio, íconos y ventanas. Eso es gracias al Sistema Operativo (SO), el software fundamental que administra todos los recursos del equipo (CPU, memoria, discos, dispositivos) y permite que el usuario interactúe con la máquina sin necesidad de conocer sus detalles internos. Sin un SO, una computadora sería solo un conjunto de piezas electrónicas incapaces de comunicarse entre sí.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En las primeras computadoras de los años 40 y 50 no existía el concepto de 'sistema operativo'. El usuario debía cargar manualmente el programa en la memoria, configurar la CPU y operar los periféricos directamente. El SO apareció como una capa de abstracción para simplificar esa complejidad." },
    paraQueSirve: "• Entender qué software realmente controla tu equipo\n• Diagnosticar por qué un PC 'se congela' o va lento\n• Comunicarte con técnicos usando los términos correctos\n• Prepararte para instalar y configurar SO en los siguientes temas\n• Comprender la diferencia entre hardware, SO y aplicaciones",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Definición de Sistema Operativo", contenido: "<p>Un <strong>Sistema Operativo</strong> es un conjunto de programas y datos que gestiona el <strong>hardware</strong> (CPU, memoria RAM, discos, puertos, dispositivos de entrada/salida) y ofrece servicios a los <strong>programas de aplicación</strong> (navegador, procesador de texto, juegos). Es el intermediario esencial entre el usuario y la máquina, traduciendo cada acción en órdenes eléctricas y lógicas.</p>" },
        { titulo: "1.2 Funciones principales del SO", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Gestión de procesos:</strong> decide qué programa usa la CPU y cuándo, creando la ilusión de multitarea.</li><li><strong>Gestión de memoria:</strong> asigna y libera RAM a cada aplicación, evitando que un programa invada la memoria de otro.</li><li><strong>Gestión de archivos:</strong> organiza los datos en discos, carpetas y archivos con nombres legibles.</li><li><strong>Gestión de dispositivos:</strong> controla teclado, mouse, impresora, USB mediante los drivers.</li><li><strong>Interfaz de usuario:</strong> permite interactuar con el equipo (gráfica o de texto).</li><li><strong>Seguridad y control de acceso:</strong> protege datos y verifica identidades.</li><li><strong>Comunicación en red:</strong> gestiona protocolos TCP/IP y conexiones.</li></ul>" },
        { titulo: "1.3 El SO como 'administrador de recursos'", contenido: "<p>Imagina el SO como el <strong>gerente de una empresa</strong>: los empleados son los programas, los recursos son la CPU y la RAM, y el gerente reparte el trabajo para que todos funcionen sin pelearse. Si un programa consume toda la memoria, el SO lo limita; si dos programas quieren el mismo archivo, el SO coordina el acceso. Esta metáfora es la base para entender cualquier sistema operativo moderno.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Multitarea", explicacion: "Ejecuta varios programas al mismo tiempo repartiendo el tiempo de CPU en fracciones de milisegundos." },
      { titulo: "Multiusuario", explicacion: "Permite que varios usuarios tengan su propio espacio, archivos y permisos." },
      { titulo: "Portabilidad", explicacion: "Puede adaptarse a distintos tipos de hardware (Intel, AMD, ARM) con mínimos cambios." },
      { titulo: "Estabilidad", explicacion: "Mantiene el sistema funcionando durante días o semanas sin fallas críticas." },
      { titulo: "Seguridad", explicacion: "Protege los datos del usuario frente a accesos no autorizados y malware." },
      { titulo: "Escalabilidad", explicacion: "Soporta desde un reloj inteligente hasta un supercomputador." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Facilidad de uso", explicacion: "No necesitas conocer el hardware para usar el equipo; el SO abstrae toda esa complejidad." },
        { titulo: "Eficiencia de recursos", explicacion: "Optimiza el uso de CPU, RAM y disco para que múltiples programas compartan la máquina." },
        { titulo: "Compatibilidad de software", explicacion: "Los programadores escriben para el SO, no para cada modelo de hardware específico." },
        { titulo: "Seguridad integrada", explicacion: "Protege los archivos del sistema y del usuario con permisos y control de acceso." }
      ],
      desventajas: [
        { titulo: "Consumo de recursos", explicacion: "El propio SO ocupa memoria y CPU que no están disponibles para las aplicaciones." },
        { titulo: "Vulnerabilidades", explicacion: "Al ser tan complejo, puede tener fallos de seguridad explotables por malware." },
        { titulo: "Curva de aprendizaje", explicacion: "Cada SO tiene su propia forma de operar; cambiar de uno a otro requiere tiempo." },
        { titulo: "Dependencia", explicacion: "Si el SO falla, el equipo queda inutilizable aunque el hardware esté perfecto." }
      ]
    },
    cuadroComparativo: {
      titulo: "Con SO vs. Sin SO",
      columnas: ["Aspecto", "Con Sistema Operativo", "Sin Sistema Operativo"],
      filas: [
        ["Uso cotidiano", "Interfaz gráfica amigable con íconos y ventanas", "Solo comandos en lenguaje máquina o ensamblador"],
        ["Multitarea", "Varios programas a la vez (navegador + música + Word)", "Un programa a la vez, bloqueando todo"],
        ["Gestión de archivos", "Carpetas, íconos, nombres legibles", "Direcciones de memoria en hexadecimal"],
        ["Usuarios", "Perfiles, permisos y contraseñas", "Acceso total sin control ni privacidad"],
        ["Hardware", "Detecta y configura dispositivos automáticamente", "El usuario debe programar cada periférico"]
      ]
    },
    videos: [
      { titulo: "¿Qué es un Sistema Operativo? Explicación fácil", url: "https://www.youtube.com/watch?v=fsuroRYmagw&t=76s", duracion: "08:37" },
      { titulo: "Funciones del Sistema Operativo a fondo", url: "https://www.youtube.com/watch?v=y3CnByob1ss", duracion: "06:07" },
      { titulo: "Hardware, SO y Aplicaciones: la cadena", url: "https://www.youtube.com/watch?v=gVaE2F0jOJs", duracion: "03:13" },
      { titulo: "¿Qué pasa si apagas el SO en una actualización?", url: "https://www.youtube.com/watch?v=YlczBSjVQQ4", duracion: "12:35" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-001-1ero-t1-2", modulo: "esp-001", nivel: "1ero", trimestre: 1, unidad: 1,
    titulo: "Historia y evolución de los Sistemas Operativos",
    introduccion: "Los sistemas operativos no siempre fueron gráficos ni intuitivos. Desde las tarjetas perforadas de cartón hasta los smartphones actuales, su evolución refleja la historia misma de la computación. Conocerla te permite entender por qué los SO actuales son como son, qué problemas resolvieron en cada época y cómo la tecnología avanza en espirales de complejidad creciente.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El primer sistema operativo de propósito general (GM-NAA I/O, 1956) no tenía pantalla ni teclado: los resultados se imprimían en papel y las órdenes se daban con tarjetas perforadas. Un 'error' significaba volver a perforar todo el lote de tarjetas." },
    paraQueSirve: "• Entender el origen de los SO que usas hoy\n• Valorar la evolución tecnológica y su impacto social\n• Comprender conceptos como 'línea de comandos' y 'interfaz gráfica'\n• Contextualizar Windows, Linux, macOS y Android\n• Prepararte para certificaciones y exámenes técnicos",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Generación 0 (1940-1955): Sin SO", contenido: "<p>Programación en <strong>lenguaje máquina</strong> con tarjetas perforadas o cables. El usuario operaba directamente la computadora, cargando un programa a la vez. No había gestión de memoria ni multitarea. Ejemplo: ENIAC, UNIVAC I.</p>" },
        { titulo: "2.2 Generación 1 (1955-1965): Monotarea por lotes", contenido: "<p>Aparece el <strong>Batch Monitor</strong>, un sistema que ejecutaba trabajos en cola, uno tras otro, sin intervención del usuario. Se optimiza el tiempo de CPU pero el usuario sigue sin interacción directa. Ejemplo: IBM OS/360.</p>" },
        { titulo: "2.3 Generación 2 (1965-1980): Multiprogramación y tiempo compartido", contenido: "<p>Los SO permiten que varios programas compartan la CPU simultáneamente. Nace el concepto de <strong>tiempo compartido</strong>: cada usuario tiene una terminal conectada al mismo mainframe. Aquí aparece <strong>UNIX</strong> (1969, Bell Labs), la base de Linux y macOS.</p>" },
        { titulo: "2.4 Generación 3 (1980-2000): Interfaz gráfica y PC", contenido: "<p>Con la llegada del PC, aparecen <strong>MS-DOS</strong> (línea de comandos) y luego <strong>Windows 1.0</strong> (1985), <strong>Windows 95</strong> (1995) con menú Inicio y barra de tareas. En 1984, Apple lanza <strong>Macintosh</strong> con interfaz gráfica revolucionaria. Linux nace en 1991 con Linus Torvalds.</p>" },
        { titulo: "2.5 Generación 4 (2000-actualidad): Móviles, nube y multiplataforma", contenido: "<p>Surgen <strong>Android</strong> (2008) e <strong>iOS</strong> (2007), y los SO se integran con servicios en la nube, asistentes de voz (Siri, Alexa) y multiplataforma. Windows 10/11 y macOS unifican experiencias entre PC, tablet y móvil.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "De lo físico a lo lógico", explicacion: "Pasó de tarjetas de cartón a interfaces táctiles y por voz." },
      { titulo: "De monotarea a multitarea", explicacion: "Hoy ejecutas música, navegador y Word al mismo tiempo." },
      { titulo: "De lo local a lo remoto", explicacion: "Los SO actuales se conectan con la nube y sincronizan datos." },
      { titulo: "De lo cerrado a lo abierto", explicacion: "Linux y Android demostraron que el código abierto puede dominar el mundo." },
      { titulo: "De lo genérico a lo especializado", explicacion: "Hay SO para escritorio, servidor, móvil, embebido e IoT." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Mejor usabilidad", explicacion: "Cada generación es más fácil de usar para el usuario final." },
        { titulo: "Más rendimiento", explicacion: "Aprovechan mejor el hardware moderno y las múltiples CPUs." },
        { titulo: "Ecosistema rico", explicacion: "Cada generación trae más programas, drivers y soporte." },
        { titulo: "Seguridad evolucionada", explicacion: "Los SO modernos tienen cifrado, sandboxing y control parental." }
      ],
      desventajas: [
        { titulo: "Obsolescencia", explicacion: "Los SO viejos dejan de recibir soporte y parches." },
        { titulo: "Complejidad creciente", explicacion: "Los SO modernos son enormes y difíciles de dominar del todo." },
        { titulo: "Consumo de recursos", explicacion: "Cada generación exige más RAM y CPU que la anterior." },
        { titulo: "Pérdida de control", explicacion: "El usuario promedio no sabe qué hace realmente su SO." }
      ]
    },
    cuadroComparativo: {
      titulo: "Generaciones de SO",
      columnas: ["Generación", "Época", "Característica clave", "Ejemplo"],
      filas: [
        ["0", "1940-1955", "Tarjetas perforadas, sin SO", "ENIAC, UNIVAC I"],
        ["1", "1955-1965", "Procesamiento por lotes (batch)", "IBM OS/360"],
        ["2", "1965-1980", "Multiprogramación y tiempo compartido", "UNIX, VMS"],
        ["3", "1980-2000", "Interfaz gráfica (GUI) y PC", "Windows 95, Mac OS, Linux"],
        ["4", "2000-hoy", "Móviles, nube y multiplataforma", "Android, iOS, Windows 11"]
      ]
    },
    videos: [
      { titulo: "Historia de los Sistemas Operativos", url: "https://www.youtube.com/watch?v=3plPtVRf0Os&t=67s", duracion: "08:47" },
      { titulo: "De las tarjetas perforadas a Windows 11", url: "https://www.youtube.com/watch?v=-2JkNvV-a2c", duracion: "11:04" },
      { titulo: "El nacimiento de UNIX y su legado", url: "https://www.youtube.com/watch?v=cuBqxOvkhi4&t=708s", duracion: "14:22" },
      { titulo: "Linus Torvalds y la creación de Linux", url: "https://www.youtube.com/watch?v=tzjn1FMGfdg", duracion: "13:17" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-001-1ero-t1-3", modulo: "esp-001", nivel: "1ero", trimestre: 1, unidad: 1,
    titulo: "Tipos de Sistemas Operativos: clasificación",
    introduccion: "No todos los sistemas operativos son iguales ni sirven para lo mismo. Se clasifican según cuántos usuarios atienden, cuántas tareas ejecutan a la vez, dónde se usan y si su código es abierto o cerrado. Como técnico de soporte, saber clasificarlos te permite elegir el SO adecuado para cada equipo y entender las limitaciones de cada uno.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un cajero automático, un microondas y un semáforo usan sistemas operativos embebidos, diseñados para una sola función específica. ¡No es Windows ni Linux de escritorio! El mundo está lleno de SO invisibles que no ves." },
    paraQueSirve: "• Identificar el tipo de SO según su uso\n• Elegir el sistema adecuado para un equipo nuevo\n• Entender términos como 'monousuario' y 'tiempo real'\n• Prepararte para la instalación del Tema 8\n• Diagnosticar problemas según el tipo de SO",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Según usuarios", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Monousuario:</strong> permite que solo un usuario use el equipo a la vez (MS-DOS, Windows 95).</li><li><strong>Multiusuario:</strong> varios usuarios simultáneos con sesiones independientes (Windows Server, Linux, UNIX).</li></ul>" },
        { titulo: "3.2 Según tareas", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Monotarea:</strong> ejecuta una tarea a la vez (MS-DOS, SO antiguos).</li><li><strong>Multitarea cooperativo:</strong> los programas ceden el control voluntariamente (Windows 3.1).</li><li><strong>Multitarea preemptivo:</strong> el SO decide quién usa la CPU (todos los SO modernos: Windows 10/11, Linux, macOS).</li></ul>" },
        { titulo: "3.3 Según distribución", contenido: "<ul style='padding-left:1.5rem;'><li><strong>De escritorio:</strong> para PC personales (Windows 11, Ubuntu, macOS).</li><li><strong>De servidor:</strong> para servicios de red y empresas (Windows Server, Red Hat, Debian).</li><li><strong>Embebidos:</strong> integrados en dispositivos (cajeros, electrodomésticos, IoT).</li><li><strong>De tiempo real:</strong> respuesta garantizada en microsegundos (industria, aviación, médicos).</li><li><strong>Móviles:</strong> para smartphones y tablets (Android, iOS).</li></ul>" },
        { titulo: "3.4 Según código", contenido: "<p><strong>Propietario:</strong> el código es privado, se paga licencia y no se puede modificar (Windows, macOS, iOS). <strong>Libre / de código abierto:</strong> el código es público, se puede inspeccionar, modificar y redistribuir (Linux, Android, FreeBSD). <strong>Híbrido:</strong> núcleo abierto con componentes propietarios (Android con drivers de fabricantes).</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Clasificación por uso", explicacion: "Cada tipo está optimizado para una tarea específica." },
      { titulo: "Escalabilidad", explicacion: "Los de servidor soportan más carga que los de escritorio." },
      { titulo: "Costo", explicacion: "Los libres no requieren licencia; los propietarios sí." },
      { titulo: "Seguridad", explicacion: "Los de tiempo real priorizan disponibilidad sobre confidencialidad." },
      { titulo: "Interfaz", explicacion: "Los móviles usan táctil; los servidores, terminal." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Especialización", explicacion: "Cada tipo rinde mejor en su ámbito específico." },
        { titulo: "Elección informada", explicacion: "Puedes seleccionar el SO ideal para cada necesidad." },
        { titulo: "Costos ajustados", explicacion: "Los libres permiten ahorrar en licencias." },
        { titulo: "Compatibilidad", explicacion: "Cada tipo tiene su ecosistema de apps y drivers." }
      ],
      desventajas: [
        { titulo: "Confusión inicial", explicacion: "Muchos términos pueden abrumar al estudiante nuevo." },
        { titulo: "Incompatibilidad", explicacion: "Un SO de servidor no es ideal para escritorio y viceversa." },
        { titulo: "Curva de aprendizaje", explicacion: "Cada tipo tiene su propia forma de operar." },
        { titulo: "Fragmentación", explicacion: "Hay tantas variantes que es difícil dominarlas todas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de SO por uso",
      columnas: ["Tipo", "Ejemplo", "Uso típico", "Usuarios"],
      filas: [
        ["Escritorio", "Windows 11 / Ubuntu", "PC personales", "Monousuario"],
        ["Servidor", "Windows Server / Red Hat", "Empresas y hosting", "Multiusuario"],
        ["Embebido", "Android / VxWorks", "Dispositivos y electrodomésticos", "Sin usuario directo"],
        ["Tiempo real", "FreeRTOS / QNX", "Industria y aviación", "Crítico"],
        ["Móvil", "Android / iOS", "Smartphones y tablets", "Monousuario"]
      ]
    },
    videos: [
      { titulo: "Tipos de Sistemas Operativos", url: "https://www.youtube.com/watch?v=E-9B6fYLKS0", duracion: "17:00" },
      { titulo: "Que son los sistemas operativos Monousuario", url: "https://www.youtube.com/watch?v=Lj2olzRfFKY", duracion: "05:44" },
      { titulo: "Que son los sistemas operativos Multiusuario", url: "https://www.youtube.com/watch?v=g-XOyXu7tj0", duracion: "04:45" },
      { titulo: "SO de tiempo real: ¿qué son?", url: "https://www.youtube.com/watch?v=t05P6SdpMOM", duracion: "15:57" },
      { titulo: "Software libre vs. propietario", url: "https://www.youtube.com/watch?v=d25nfQIgOB8", duracion: "10:16" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-001-1ero-t1-4", modulo: "esp-001", nivel: "1ero", trimestre: 1, unidad: 1,
    titulo: "Arquitectura de un SO: Kernel, Shell e interfaz",
    introduccion: "Un sistema operativo tiene 'capas' internas que trabajan juntas. El Kernel es el corazón y controla todo; la Shell es el intérprete que traduce tus órdenes; la interfaz gráfica (GUI) es lo que ves en pantalla. Entender esta arquitectura te permite diagnosticar fallas a fondo, saber qué componente está causando un problema y comunicarte con técnicos avanzados.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cuando tu PC se 'congela' y aparece la pantalla azul (BSOD) en Windows o el kernel panic en Linux, normalmente falló el Kernel. Es tan crítico que su error detiene todo el sistema, no solo un programa." },
    paraQueSirve: "• Comprender cómo 'piensa' el SO internamente\n• Diferenciar errores de hardware, kernel y aplicación\n• Usar la terminal (Shell) para tareas avanzadas\n• Prepararte para administración en 2do año\n• Diagnosticar fallas complejas con precisión",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 El Kernel (núcleo)", contenido: "<p>Es el <strong>programa central</strong> del SO, residente permanente en memoria. Controla la CPU, la memoria, los discos y los dispositivos. Tipos: <strong>monolítico</strong> (todo junto, rápido, Linux clásico), <strong>microkernel</strong> (mínimo, estable, QNX) e <strong>híbrido</strong> (Windows NT, macOS XNU). El Kernel opera en <strong>modo privilegiado</strong>, con acceso total al hardware.</p>" },
        { titulo: "4.2 La Shell (intérprete de comandos)", contenido: "<p>Es el programa que <strong>traduce</strong> las órdenes del usuario al Kernel. Puede ser de texto (CMD, Bash, PowerShell, Zsh) o gráfica (explorador de Windows, Finder de macOS). La Shell se ejecuta en <strong>modo usuario</strong>, con permisos limitados, por seguridad.</p>" },
        { titulo: "4.3 La interfaz gráfica (GUI)", contenido: "<p>Es la capa visual con <strong>ventanas, íconos, menús y botones</strong> que permite usar el SO con mouse y teclado sin memorizar comandos. Ejemplos: Windows Explorer, GNOME, KDE, macOS Finder. La GUI es, en el fondo, un programa que usa la Shell para hablar con el Kernel.</p>" },
        { titulo: "4.4 Programas de aplicación y API", contenido: "<p>No son parte del SO, pero se ejecutan <strong>sobre</strong> él: navegador, editor de texto, juegos. Usan los servicios del Kernel a través de la <strong>API</strong> (Application Programming Interface), que es el 'contrato' entre el programa y el sistema operativo.</p>" },
        { titulo: "4.5 Modo usuario vs. modo kernel", contenido: "<p>El procesador tiene dos modos: <strong>kernel</strong> (privilegiado, acceso total) y <strong>usuario</strong> (restringido, solo puede pedir servicios al Kernel). Cuando un programa necesita leer un archivo, hace una <strong>system call</strong> que cambia al modo kernel, ejecuta la operación y vuelve al modo usuario. Esta separación es la base de la seguridad.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estructura en capas", explicacion: "Kernel abajo, GUI arriba, aplicaciones en el medio." },
      { titulo: "API como puente", explicacion: "La API conecta programas con el Kernel de forma controlada." },
      { titulo: "Modo usuario vs. modo kernel", explicacion: "El Kernel opera en modo privilegiado; las apps en modo restringido." },
      { titulo: "System calls", explicacion: "Son el mecanismo para que un programa pida servicios al Kernel." },
      { titulo: "Espacios de memoria", explicacion: "El Kernel y las aplicaciones tienen memoria separada." },
      { titulo: "Modularidad", explicacion: "Muchos SO permiten cargar módulos del Kernel sin reiniciar." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Organización", explicacion: "Cada capa tiene una función clara y definida." },
        { titulo: "Seguridad", explicacion: "El modo kernel protege el sistema de apps maliciosas." },
        { titulo: "Estabilidad", explicacion: "Si una app falla, el Kernel sigue funcionando." },
        { titulo: "Portabilidad", explicacion: "Cambiar la GUI no afecta al Kernel." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Entender todas las capas requiere estudio serio." },
        { titulo: "Acoplamiento", explicacion: "Un fallo en el Kernel afecta a todo el sistema." },
        { titulo: "Overhead", explicacion: "Los cambios de modo y las system calls consumen CPU." },
        { titulo: "Dificultad de diagnóstico", explicacion: "Aislar un problema en la capa correcta no es trivial." }
      ]
    },
    cuadroComparativo: {
      titulo: "Capas del SO",
      columnas: ["Capa", "Función", "Ejemplo", "Modo"],
      filas: [
        ["Kernel", "Gestiona hardware y recursos", "Linux Kernel, NT Kernel", "Privilegiado"],
        ["Shell", "Interpreta comandos", "Bash, PowerShell, CMD", "Usuario"],
        ["GUI", "Interfaz visual", "Escritorio Windows, GNOME", "Usuario"],
        ["Aplicaciones", "Tareas del usuario", "Chrome, Word, VLC", "Usuario"],
        ["API", "Puente entre app y Kernel", "Win32 API, POSIX", "Transición"]
      ]
    },
    videos: [
      { titulo: "Arquitectura del Sistema Operativo", url: "https://www.youtube.com/watch?v=TFvnVLqDono", duracion: "02:44" },
      { titulo: "¿Qué es el Kernel?", url: "https://www.youtube.com/watch?v=3epohkSc0b4", duracion: "10:00" },
      { titulo: "Shell vs. GUI: ¿cuál es cuál?", url: "https://www.youtube.com/watch?v=1YxHXBsVNGQ", duracion: "09:17" },
      { titulo: "Modo kernel y modo usuario", url: "https://www.youtube.com/watch?v=r3kvL1CkTMk", duracion: "02:40" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-001-1ero-t1-5", modulo: "esp-001", nivel: "1ero", trimestre: 1, unidad: 1,
    titulo: "Windows: interfaz, escritorio y configuración básica",
    introduccion: "Windows es el SO de escritorio más usado del mundo (más del 70% del mercado). Como técnico de soporte, debes dominar su interfaz, el escritorio, el menú Inicio, la barra de tareas, el Explorador de archivos y el Panel de Configuración para resolver dudas frecuentes de los usuarios y personalizar equipos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Windows 11 recuperó el menú Inicio con íconos centrados, algo que no se veía desde Windows 95. ¡Microsoft revisita sus propias ideas cada 25 años!" },
    paraQueSirve: "• Dar soporte básico a usuarios de Windows\n• Personalizar el escritorio y la barra de tareas\n• Encontrar configuraciones rápidas\n• Resolver problemas comunes de interfaz\n• Prepararte para administración en 2do año",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Elementos del escritorio", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Fondo y íconos:</strong> acceso rápido a archivos, carpetas y apps.</li><li><strong>Barra de tareas:</strong> apps abiertas, accesos fijos, reloj, red, volumen.</li><li><strong>Menú Inicio:</strong> lista de programas, búsqueda, apagado.</li><li><strong>Bandeja del sistema:</strong> íconos ocultos (antivirus, Bluetooth, notificaciones).</li><li><strong>Widgets y noticias:</strong> panel lateral con información en vivo.</li></ul>" },
        { titulo: "5.2 Explorador de archivos", contenido: "<p>Gestiona carpetas y archivos. Permite copiar, mover, renombrar, eliminar y ver propiedades. La <strong>barra de direcciones</strong> muestra la ruta actual, el <strong>panel de navegación</strong> (izquierda) da acceso a lugares frecuentes, y el <strong>panel de detalles</strong> muestra metadatos. Atajos clave: <code>Ctrl+E</code> (abrir), <code>Alt+D</code> (editar ruta), <code>F2</code> (renombrar).</p>" },
        { titulo: "5.3 Configuración (Ajustes)", contenido: "<p>Desde <strong>Inicio > Configuración</strong> (o <code>Win+I</code>) se gestionan: sistema, Bluetooth y dispositivos, red, personalización, aplicaciones, cuentas, tiempo de actividad, privacidad, Windows Update. Es el reemplazo moderno del antiguo Panel de Control, aunque ambos coexisten.</p>" },
        { titulo: "5.4 Personalización rápida", contenido: "<p>Clic derecho en el escritorio > <strong>Personalizar</strong> cambia fondo, color, fuentes, tema, pantalla de bloqueo. También se pueden crear <strong>escritorios virtuales</strong> con <code>Win+Tab</code> para separar trabajo de ocio. Útil para adaptar equipos a usuarios específicos.</p>" },
        { titulo: "5.5 Herramientas de soporte", contenido: "<p>El técnico debe conocer: <strong>Administrador de tareas</strong> (<code>Ctrl+Shift+Esc</code>) para ver procesos y rendimiento; <strong>Visor de eventos</strong> para ver errores del sistema; <strong>Configuración del sistema</strong> (<code>msconfig</code>) para gestionar arranque; <strong>Terminal</strong> (PowerShell o CMD) para comandos avanzados.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Interfaz gráfica amigable", explicacion: "Ideal para usuarios finales sin experiencia técnica." },
      { titulo: "Amplia compatibilidad", explicacion: "Funciona con la mayoría de hardware y software del mercado." },
      { titulo: "Ecosistema de apps", explicacion: "Microsoft Store y miles de programas de terceros." },
      { titulo: "Multitarea intuitiva", explicacion: "Snap, escritorio virtual, vista de tareas." },
      { titulo: "Integración con Microsoft 365", explicacion: "Word, Excel, Outlook, OneDrive nativos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Fácil de usar", explicacion: "Curva de aprendizaje baja para el usuario promedio." },
        { titulo: "Soporte de software", explicacion: "La mayoría de apps están disponibles para Windows." },
        { titulo: "Gaming", explicacion: "DirectX y soporte de tarjetas gráficas lo hacen ideal para juegos." },
        { titulo: "Compatibilidad de hardware", explicacion: "Funciona con casi cualquier PC del mercado." }
      ],
      desventajas: [
        { titulo: "Costo de licencia", explicacion: "Windows no es gratis; una licencia OEM ronda los 100-140 USD." },
        { titulo: "Vulnerable a malware", explicacion: "Al ser popular, es blanco frecuente de virus y ransomware." },
        { titulo: "Actualizaciones forzadas", explicacion: "Windows Update puede reiniciar el equipo en momentos inoportunos." },
        { titulo: "Telemetría", explicacion: "Recopila datos de uso del usuario, lo que preocupa a algunos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Windows 10 vs. Windows 11",
      columnas: ["Aspecto", "Windows 10", "Windows 11"],
      filas: [
        ["Menú Inicio", "Izquierda, íconos a la izquierda", "Centrado, íconos centrados"],
        ["Requisitos", "Menores (TPM opcional)", "TPM 2.0 y CPU reciente obligatorios"],
        ["Ventanas", "Esquinas rectas", "Esquinas redondeadas y animaciones"],
        ["Soporte", "Hasta octubre 2025", "Vigente con actualizaciones"],
        ["Apps Android", "No nativo", "Amazon Appstore integrado"]
      ]
    },
    videos: [
      { titulo: "Recorrido por Windows 11", url: "https://www.youtube.com/watch?v=ShaCjM6DIwQ", duracion: "39:16" },
      { titulo: "Cómo usar el Explorador de archivos", url: "https://www.youtube.com/watch?v=xxb53RVvVLA", duracion: "04:58" },
      { titulo: "Configuración de Windows 11 paso a paso", url: "https://www.youtube.com/watch?v=EMThojsqBTY", duracion: "11:57" },
      { titulo: "Atajos de teclado esenciales de Windows", url: "https://www.youtube.com/watch?v=PsCgZqLTd2E", duracion: "06:30" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-001-1ero-t1-6", modulo: "esp-001", nivel: "1ero", trimestre: 1, unidad: 1,
    titulo: "Linux: distribuciones, terminal básica y ventajas",
    introduccion: "Linux es el SO libre más importante del mundo: corre en servidores, en Android, en supercomputadoras y en miles de dispositivos IoT. Aunque parece 'de expertos', su terminal y sus distribuciones son accesibles y muy poderosas para un técnico de soporte. Dominar Linux básico te abre puertas en el mundo profesional.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 90% de los servidores de Internet del mundo corren Linux. ¡Incluso tu Android está basado en el Kernel Linux! Cuando navegas en la web, casi seguro un Linux te está sirviendo la página." },
    paraQueSirve: "• Entender el SO que domina los servidores\n• Usar comandos básicos de terminal\n• Elegir una distribución según el uso\n• Prepararte para administración en 2do año\n• Instalar programas desde repositorios oficiales",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 ¿Qué es Linux?", contenido: "<p>Linux es un <strong>Kernel</strong> libre creado por <strong>Linus Torvalds</strong> en 1991. Sobre él se construyen <strong>distribuciones</strong> (distros) que incluyen programas, escritorio, gestor de paquetes y herramientas. El proyecto GNU (Richard Stallman, 1983) aportó las herramientas de software libre que, junto al Kernel Linux, forman el sistema completo (GNU/Linux).</p>" },
        { titulo: "6.2 Principales distribuciones", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Ubuntu:</strong> fácil, ideal para principiantes, soporte 5 años.</li><li><strong>Debian:</strong> estable, base de muchas distros, puramente libre.</li><li><strong>Fedora:</strong> innovadora, patrocinada por Red Hat, tecnología punta.</li><li><strong>Arch Linux:</strong> avanzada, para usuarios expertos, modelo rolling release.</li><li><strong>Linux Mint:</strong> interfaz similar a Windows, ideal para migrar.</li><li><strong>CentOS / Rocky:</strong> servidores empresariales, base RHEL.</li><li><strong>Kali Linux:</strong> pentesting y seguridad ofensiva.</li></ul>" },
        { titulo: "6.3 Terminal y comandos básicos", contenido: "<p>La terminal (consola) es el corazón de Linux. Comandos esenciales: <code>ls</code> (listar archivos), <code>cd</code> (cambiar directorio), <code>pwd</code> (dónde estoy), <code>mkdir</code> (crear carpeta), <code>touch</code> (crear archivo), <code>cp</code> (copiar), <code>mv</code> (mover/renombrar), <code>rm</code> (borrar), <code>cat</code> (ver contenido), <code>grep</code> (buscar texto), <code>sudo</code> (ejecutar como administrador), <code>man</code> (manual de un comando).</p>" },
        { titulo: "6.4 Gestor de paquetes", contenido: "<p>Instalas programas con <code>sudo apt install nombre</code> (Ubuntu/Debian), <code>sudo dnf install nombre</code> (Fedora/RHEL) o <code>sudo pacman -S nombre</code> (Arch). Es como la 'Microsoft Store' pero desde la terminal, con miles de paquetes oficiales y verificados.</p>" },
        { titulo: "6.5 Estructura de directorios", contenido: "<p>En Linux todo está en un árbol desde la raíz <code>/</code>: <code>/home</code> (archivos de usuario), <code>/etc</code> (configuración), <code>/var</code> (datos variables, logs), <code>/usr</code> (programas), <code>/bin</code> y <code>/sbin</code> (ejecutables), <code>/tmp</code> (temporal), <code>/dev</code> (dispositivos), <code>/mnt</code> y <code>/media</code> (montajes).</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Código abierto", explicacion: "Se puede inspeccionar, modificar y redistribuir libremente." },
      { titulo: "Gratuito", explicacion: "No requiere licencia de pago en la mayoría de distros." },
      { titulo: "Estabilidad", explicacion: "Ideal para servidores que no pueden caerse." },
      { titulo: "Comunidad", explicacion: "Soporte colaborativo mundial y foros activos." },
      { titulo: "Personalización", explicacion: "Se adapta a cualquier necesidad, desde un router hasta un supercomputador." },
      { titulo: "Seguridad", explicacion: "Menos malware que Windows por su arquitectura y comunidad." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Menos malware que Windows gracias a permisos y repositorios oficiales." },
        { titulo: "Rendimiento", explicacion: "Funciona bien en equipos modestos o antiguos." },
        { titulo: "Personalización", explicacion: "Se adapta a cualquier necesidad del usuario." },
        { titulo: "Gratuidad", explicacion: "No requiere pagar licencias para uso personal o empresarial." },
        { titulo: "Aprendizaje", explicacion: "Dominar Linux es una habilidad muy valorada en el mercado laboral." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "La terminal asusta al usuario nuevo." },
        { titulo: "Compatibilidad de software", explicacion: "Algunos programas (juegos AAA, Adobe, MS Office) no están para Linux." },
        { titulo: "Drivers de hardware", explicacion: "No todos los fabricantes soportan Linux oficialmente." },
        { titulo: "Fragmentación", explicacion: "Hay tantas distros que elegir puede ser abrumador." }
      ]
    },
    cuadroComparativo: {
      titulo: "Windows vs. Linux",
      columnas: ["Aspecto", "Windows", "Linux"],
      filas: [
        ["Costo", "Licencia de pago", "Gratuito"],
        ["Código", "Propietario", "Abierto"],
        ["Uso típico", "Escritorio y gaming", "Servidores, desarrollo y escritorio"],
        ["Gestión", "Panel de control y GUI", "Terminal + GUI"],
        ["Software", "Instaladores .exe", "Repositorios (apt, dnf, pacman)"],
        ["Personalización", "Limitada", "Total"]
      ]
    },
    videos: [
      { titulo: "Comandos básicos de Linux", url: "https://www.youtube.com/watch?v=8y5bMyW9XUA", duracion: "10:24" },
      { titulo: "Instalar Ubuntu paso a paso", url: "https://www.youtube.com/watch?v=CN0H6I3z2E8&t=9s", duracion: "08:29" },
      { titulo: "¿Qué es una distribución Linux?", url: "https://www.youtube.com/watch?v=NIQZOviElSU", duracion: "01:36" },
      { titulo: "Estructura de carpetas en Linux", url: "https://www.youtube.com/watch?v=6Xs0s71DMac", duracion: "10:00" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-001-1ero-t1-7", modulo: "esp-001", nivel: "1ero", trimestre: 1, unidad: 1,
    titulo: "macOS y sistemas operativos móviles (Android, iOS)",
    introduccion: "El mundo no es solo Windows y Linux. Apple tiene macOS en sus computadoras, y los móviles usan Android e iOS. Un técnico moderno debe conocer estos SO porque los usuarios los traen a soporte constantemente. Entender sus diferencias te permite dar soporte integral en cualquier entorno.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Android está basado en el Kernel Linux, pero con una capa de aplicaciones en Java/Kotlin. ¡Es Linux 'disfrazado' de móvil! Y macOS también está basado en UNIX, como Linux." },
    paraQueSirve: "• Dar soporte a equipos Apple y móviles\n• Entender ecosistemas cerrados vs. abiertos\n• Reconocer diferencias entre Android e iOS\n• Prepararte para soporte técnico integral\n• Diagnosticar problemas específicos de cada SO",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 macOS", contenido: "<p>SO de Apple para Mac. Basado en <strong>UNIX</strong> (BSD + Mach Kernel), con interfaz elegante, Finder, Dock, Launchpad y Spotlight. Es estable, seguro y optimizado para el hardware Apple. Su terminal (Terminal.app) usa Zsh/Bash, muy similar a Linux. Incluye herramientas únicas: Time Machine (respaldo), Mission Control (gestión de ventanas), AirDrop (transferencia inalámbrica).</p>" },
        { titulo: "7.2 Android", contenido: "<p>SO móvil más usado del mundo (más del 70% del mercado), basado en <strong>Linux Kernel</strong>. Es <strong>abierto</strong> (puedes instalar apps fuera de Play Store, modificar el sistema, instalar ROMs), personalizable y corre en miles de marcas (Samsung, Xiaomi, Motorola). Usa Java/Kotlin para apps. Su arquitectura: Kernel Linux > Runtime (ART) > Framework > Apps.</p>" },
        { titulo: "7.3 iOS / iPadOS", contenido: "<p>SO móvil de Apple, <strong>cerrado</strong>: solo funciona en iPhone/iPad, con apps oficiales en App Store. Prioriza seguridad y rendimiento sobre libertad. Usa Objective-C/Swift para apps. Su sandboxing es estricto: cada app tiene su propio espacio de archivos. iPadOS añade funcionalidad de escritorio (Stage Manager, multitarea).</p>" },
        { titulo: "7.4 Ecosistema Apple", contenido: "<p>macOS, iOS y iPadOS se integran perfectamente (AirDrop, Handoff, iCloud, Universal Clipboard). Un usuario puede empezar un correo en iPhone y terminarlo en Mac. Es una ventaja de soporte: un cliente Apple puede sincronizar todos sus equipos con una sola cuenta.</p>" },
        { titulo: "7.5 Fragmentación Android", contenido: "<p>Al ser abierto, Android se fragmenta: hay muchas versiones (10, 11, 12, 13, 14) y capas de fabricantes (One UI de Samsung, MIUI de Xiaomi). Esto complica el soporte: un problema puede depender de la versión de Android y la capa del fabricante.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "macOS: UNIX-based", explicacion: "Estabilidad, seguridad y terminal integrada." },
      { titulo: "Android: abierto", explicacion: "Personalizable, multi-marca, con ROMs alternativas." },
      { titulo: "iOS: cerrado", explicacion: "Control total de Apple, máxima seguridad y rendimiento." },
      { titulo: "Interfaz táctil", explicacion: "Diseñados para pantallas sensibles al tacto." },
      { titulo: "Ecosistema integrado", explicacion: "Los SO de Apple se comunican entre sí." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "macOS: integración", explicacion: "Funciona perfecto con iPhone y iPad." },
        { titulo: "Android: variedad", explicacion: "Hay equipos para todos los presupuestos." },
        { titulo: "iOS: seguridad", explicacion: "App Store revisa cada app antes de publicarla." },
        { titulo: "macOS: rendimiento", explicacion: "Optimizado al hardware Apple (Apple Silicon)." }
      ],
      desventajas: [
        { titulo: "macOS: costo", explicacion: "Solo en equipos Apple, generalmente caros." },
        { titulo: "iOS: cerrazón", explicacion: "No puedes instalar fuera de App Store fácilmente." },
        { titulo: "Android: fragmentación", explicacion: "Muchas versiones y capas dificultan el soporte." },
        { titulo: "Apple: reparación", explicacion: "Difícil de reparar por el usuario, servicio técnico oficial caro." }
      ]
    },
    cuadroComparativo: {
      titulo: "SO de escritorio vs. móvil",
      columnas: ["SO", "Tipo", "Código", "Ejemplo", "Kernel"],
      filas: [
        ["macOS", "Escritorio", "Propietario", "MacBook", "XNU (Darwin)"],
        ["Android", "Móvil", "Abierto (base Linux)", "Samsung, Xiaomi", "Linux"],
        ["iOS", "Móvil", "Propietario", "iPhone, iPad", "XNU (Darwin)"],
        ["Windows", "Escritorio", "Propietario", "PC genérico", "NT"]
      ]
    },
    videos: [
      { titulo: "Android vs. iOS: diferencias clave", url: "https://www.youtube.com/watch?v=mQJ2AR7BkQs", duracion: "30:58" },
      { titulo: "Introducción a macOS para usuarios de Windows", url: "https://www.youtube.com/watch?v=eMAShRleqnM", duracion: "08:11" },
      { titulo: "Cómo funciona Android por dentro", url: "https://www.youtube.com/watch?v=gr_B4MHRu3g", duracion: "12:50" },
      { titulo: "Ecosistema Apple: AirDrop", url: "https://www.youtube.com/watch?v=ITEg4459-HE", duracion: "06:19" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-001-1ero-t1-8", modulo: "esp-001", nivel: "1ero", trimestre: 1, unidad: 1,
    titulo: "Instalación de un sistema operativo: requisitos y particionado",
    introduccion: "Instalar un SO es una de las tareas más comunes del soporte técnico. Implica preparar el medio (USB), configurar la BIOS/UEFI, particionar el disco y seguir el asistente. Un error en el particionado puede borrar datos del usuario, por lo que un respaldo previo es obligatorio. Este tema te da las bases para instalar Windows y Linux desde cero.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Antes se instalaba Windows desde un disquete de 1.44 MB. Hoy se usa un pendrive USB con Rufus o la Media Creation Tool. ¡La tecnología avanza rápido! Windows 3.1 ocupaba 9 MB; Windows 11 ocupa 20 GB." },
    paraQueSirve: "• Instalar SO desde cero en un equipo nuevo\n• Recuperar equipos con SO dañado\n• Particionar discos sin perder datos\n• Configurar el orden de arranque (boot)\n• Preparar USB booteables con Rufus",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Requisitos previos", contenido: "<ul style='padding-left:1.5rem;'><li>Verificar que el hardware cumpla los <strong>requisitos mínimos</strong> del SO (CPU, RAM, disco, TPM 2.0 para Windows 11).</li><li><strong>Respaldo de datos</strong> del usuario en disco externo o nube.</li><li>Medio de instalación: USB booteable (Rufus, Media Creation Tool, balenaEtcher).</li><li>Licencia o clave de producto si aplica.</li><li>Conexión a Internet para actualizaciones y drivers.</li></ul>" },
        { titulo: "8.2 BIOS / UEFI y orden de arranque", contenido: "<p>La <strong>BIOS</strong> (antigua) o <strong>UEFI</strong> (moderna) decide desde qué dispositivo arranca el PC. Para instalar, debes entrar a Setup (<code>F2</code>, <code>Supr</code>, <code>F12</code> al encender) y poner el USB como primer dispositivo de arranque. UEFI añade <strong>Secure Boot</strong>, que solo permite arrancar sistemas firmados.</p>" },
        { titulo: "8.3 Particionado de disco", contenido: "<p>Se divide el disco en <strong>particiones</strong>: <code>EFI</code> (arranque, 100-500 MB), <code>MSR</code> (reserva, 16 MB), <code>Windows (C:)</code> (sistema, 60-100 GB), <code>Recuperación</code> (15 GB). En Linux: <code>/</code> (raíz, 20-50 GB), <code>swap</code> (memoria virtual, igual a RAM), <code>/home</code> (datos, el resto). El formato: NTFS para Windows, ext4 para Linux, APFS para macOS.</p>" },
        { titulo: "8.4 Proceso de instalación", contenido: "<p>Pasos: <strong>1)</strong> Arrancar desde USB, <strong>2)</strong> Elegir idioma y teclado, <strong>3)</strong> Seleccionar disco y particionar, <strong>4)</strong> Formatear, <strong>5)</strong> Copiar archivos, <strong>6)</strong> Reiniciar, <strong>7)</strong> Configurar usuario y contraseña, <strong>8)</strong> Instalar drivers, <strong>9)</strong> Windows Update / apt upgrade. Windows tarda 20-40 min; Linux puede tardar menos.</p>" },
        { titulo: "8.5 Doble arranque (dual boot)", contenido: "<p>Se puede instalar dos SO en el mismo equipo (Windows + Linux). El gestor de arranque <strong>GRUB</strong> (Linux) o <strong>Boot Manager</strong> (Windows) permite elegir cuál arrancar al encender. Recomendación: instalar Windows primero, luego Linux, para que GRUB detecte a Windows.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Medio booteable", explicacion: "USB o DVD que permite arrancar el instalador." },
      { titulo: "Particionado", explicacion: "Divide el disco en zonas lógicas independientes." },
      { titulo: "Formato de sistema de archivos", explicacion: "NTFS para Windows, ext4 para Linux, APFS para macOS." },
      { titulo: "Gestor de arranque", explicacion: "BIOS/UEFI decide qué SO inicia." },
      { titulo: "Respaldo previo", explicacion: "Obligatorio antes de particionar." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Equipo limpio", explicacion: "Instalación desde cero elimina malware y archivos basura." },
        { titulo: "Aprendizaje", explicacion: "Dominar la instalación es esencial en soporte técnico." },
        { titulo: "Personalización", explicacion: "Puedes elegir particiones, tamaño y SO a instalar." },
        { titulo: "Doble arranque", explicacion: "Permite tener Windows y Linux en el mismo equipo." }
      ],
      desventajas: [
        { titulo: "Riesgo de pérdida de datos", explicacion: "Un mal particionado borra información del usuario." },
        { titulo: "Tiempo", explicacion: "El proceso puede ser lento (20-60 minutos)." },
        { titulo: "Drivers faltantes", explicacion: "Tras instalar, puede faltar drivers de red, video o audio." },
        { titulo: "Licencias", explicacion: "Windows requiere activación con clave válida." }
      ]
    },
    cuadroComparativo: {
      titulo: "Sistemas de archivos",
      columnas: ["Sistema", "Usado por", "Característica", "Límite archivo"],
      filas: [
        ["NTFS", "Windows", "Soporta permisos, cifrado y archivos grandes", "16 TB"],
        ["ext4", "Linux", "Estable, eficiente, con journaling", "16 TB"],
        ["APFS", "macOS", "Optimizado para SSD, cifrado nativo", "8 EB"],
        ["FAT32", "Universal", "Compatible pero limitado", "4 GB"],
        ["exFAT", "USB/SD", "Sin límite de 4GB, compatible", "128 PB"]
      ]
    },
    videos: [
      { titulo: "Cómo instalar Windows 11 desde USB", url: "https://www.youtube.com/watch?v=Rj7YDLwWY6A&t=155s", duracion: "08:09" },
      { titulo: "Particionar disco sin perder datos", url: "https://www.youtube.com/watch?v=w7GU-IYNsZE&t=55s", duracion: "07:38" },
      { titulo: "Crear USB booteable con Rufus", url: "https://www.youtube.com/watch?v=csVz6pH-6aw&t=90s", duracion: "06:33" },
      { titulo: "Instalar Linux Ubuntu paso a paso", url: "https://www.youtube.com/watch?v=cQDOJb9FXnU", duracion: "09:13" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-001-1ero-t1-9", modulo: "esp-001", nivel: "1ero", trimestre: 1, unidad: 1,
    titulo: "Controladores (drivers): qué son y cómo instalarlos",
    introduccion: "Un controlador (driver) es el 'traductor' entre el hardware y el sistema operativo. Sin el driver correcto, la impresora, la tarjeta de video o el Wi-Fi no funcionan, o lo hacen mal. Es una de las causas más frecuentes de fallas en soporte técnico. Aprender a instalar, actualizar y diagnosticar drivers es esencial para cualquier técnico.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Windows Update ya instala la mayoría de drivers automáticamente, pero para tarjetas gráficas (NVIDIA, AMD) siempre conviene descargar el driver oficial del fabricante, que incluye optimizaciones para juegos y software profesional." },
    paraQueSirve: "• Diagnosticar hardware que 'no aparece' o no funciona\n• Instalar drivers correctos\n• Evitar malware disfrazado de driver\n• Optimizar rendimiento de video y sonido\n• Resolver pantallazos azules causados por drivers",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 ¿Qué es un driver?", contenido: "<p>Es un <strong>programa específico</strong> que permite al SO comunicarse con un dispositivo de hardware. Cada modelo de dispositivo tiene su driver (o es compatible con uno genérico). Sin driver, el SO 've' el hardware pero no sabe cómo usarlo.</p>" },
        { titulo: "9.2 Tipos de drivers", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Nativos:</strong> incluidos en el SO, funcionan 'básicamente'.</li><li><strong>Del fabricante:</strong> optimizados (NVIDIA, AMD, Intel, Realtek).</li><li><strong>Genéricos:</strong> funcionan sin optimización (Microsoft Basic Display Adapter).</li><li><strong>De terceros:</strong> no oficiales, riesgo de incompatibilidad.</li></ul>" },
        { titulo: "9.3 Instalación", contenido: "<p>Formas de instalar: <strong>1)</strong> Windows Update (automático, recomendado), <strong>2)</strong> Administrador de dispositivos (clic derecho > Actualizar), <strong>3)</strong> descarga del sitio del fabricante (NVIDIA, AMD, Intel, Realtek), <strong>4)</strong> programas como Driver Booster (con precaución), <strong>5)</strong> en Linux, el Kernel ya incluye la mayoría de drivers.</p>" },
        { titulo: "9.4 Problemas comunes", contenido: "<p>Síntomas de driver mal instalado: <strong>triángulo amarillo</strong> en Administrador de dispositivos, sonido que no funciona, Wi-Fi que se desconecta, pantalla negra al iniciar, juegos con FPS bajos. Solución: desinstalar (con DDU para gráficos) e instalar el driver correcto.</p>" },
        { titulo: "9.5 Actualización y rollback", contenido: "<p>Un driver nuevo puede causar problemas. En Windows: <strong>Administrador de dispositivos > Propiedades > Revertir controlador</strong>. En Linux: <code>apt downgrade</code> o <code>pacman -U</code> con paquete anterior. Mantener siempre una copia del driver funcional es buena práctica.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Específico por hardware", explicacion: "Cada dispositivo tiene su driver." },
      { titulo: "Actualizable", explicacion: "Los fabricantes lanzan mejoras periódicas." },
      { titulo: "Crítico para el rendimiento", explicacion: "Un buen driver de video mejora FPS en juegos." },
      { titulo: "Versionado", explicacion: "Los drivers tienen versión (ej. 531.61) para seguimiento." },
      { titulo: "Firmado digital", explicacion: "Windows exige drivers firmados para Secure Boot." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Funcionalidad", explicacion: "Sin driver, el hardware es inútil." },
        { titulo: "Optimización", explicacion: "Drivers oficiales dan máximo rendimiento." },
        { titulo: "Compatibilidad", explicacion: "Actualizaciones permiten usar hardware nuevo con SO antiguo." },
        { titulo: "Nuevas funciones", explicacion: "Los drivers añaden características con el tiempo." }
      ],
      desventajas: [
        { titulo: "Incompatibilidad", explicacion: "Un driver equivocado puede causar pantallazo azul (BSOD)." },
        { titulo: "Riesgo de malware", explicacion: "Sitios no oficiales pueden incluir virus disfrazados." },
        { titulo: "Dependencia del fabricante", explicacion: "Si el fabricante deja de actualizar, el hardware queda obsoleto." },
        { titulo: "Confusión de versiones", explicacion: "Hay muchas versiones y es fácil instalar la incorrecta." }
      ]
    },
    cuadroComparativo: {
      titulo: "Fuentes de drivers",
      columnas: ["Fuente", "Riesgo", "Recomendado", "Ejemplo"],
      filas: [
        ["Windows Update", "Bajo", "Sí, para la mayoría", "Automático"],
        ["Sitio del fabricante", "Nulo", "Sí, para video/audio", "nvidia.com, intel.com"],
        ["Administrador de dispositivos", "Bajo", "Sí, para actualizaciones", "Windows 10/11"],
        ["Programas de terceros", "Medio-alto", "Solo si es necesario", "Driver Booster"],
        ["Páginas desconocidas", "Alto (malware)", "Nunca", "Sitios piratas"]
      ]
    },
    videos: [
      { titulo: "Cómo instalar drivers correctamente", url: "https://www.youtube.com/watch?v=a2Krz-eK5_w&t=125s", duracion: "07:44" },
      { titulo: "Administrador de dispositivos explicado", url: "https://www.youtube.com/watch?v=tzKNIA0rOPk", duracion: "06:14" },
      { titulo: "Actualizar driver de NVIDIA paso a paso", url: "https://www.youtube.com/watch?v=0_iNp8UvAow&t=65s", duracion: "07:34" },
      { titulo: "Revertir driver tras un fallo", url: "https://www.youtube.com/watch?v=nM5N5nBc448", duracion: "01:21" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-001-1ero-t1-10", modulo: "esp-001", nivel: "1ero", trimestre: 1, unidad: 1,
    titulo: "Actualizaciones y mantenimiento preventivo del SO",
    introduccion: "Un sistema operativo sin mantenimiento se vuelve lento, inseguro y propenso a fallas. Las actualizaciones corrigen errores y vulnerabilidades; el mantenimiento preventivo (limpieza, respaldo, antivirus) evita problemas antes de que ocurran. Como técnico, debes enseñar a los usuarios a mantener sus equipos sanos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El ransomware WannaCry (2017) infectó 230.000 equipos en 150 países porque sus usuarios NO habían instalado un parche de Windows que ya estaba disponible desde marzo. ¡Una actualización pudo evitarlo!" },
    paraQueSirve: "• Mantener equipos seguros y rápidos\n• Aplicar parches de seguridad\n• Programar respaldos automáticos\n• Dar mantenimiento preventivo a clientes\n• Prevenir ransomware y pérdida de datos",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Tipos de actualizaciones", contenido: "<ul style='padding-left:1.5rem;'><li><strong>De seguridad:</strong> corrigen vulnerabilidades (críticas, instalar ASAP).</li><li><strong>De funciones:</strong> agregan nuevas características (opcional).</li><li><strong>De drivers:</strong> mejoran compatibilidad de hardware.</li><li><strong>De software:</strong> actualizan apps (navegador, antivirus).</li></ul>" },
        { titulo: "10.2 Windows Update", contenido: "<p>En Windows, ve a <strong>Configuración > Windows Update > Buscar actualizaciones</strong>. En Linux: <code>sudo apt update && sudo apt upgrade</code>. En macOS: <strong>Preferencias del Sistema > Actualización de software</strong>. Windows 11 permite pausar actualizaciones hasta 5 semanas.</p>" },
        { titulo: "10.3 Mantenimiento preventivo", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Limpieza de archivos temporales</strong> (Liberador de espacio en disco, <code>cleanmgr</code>).</li><li><strong>Desfragmentación</strong> (solo en discos HDD, nunca en SSD).</li><li><strong>Antivirus actualizado</strong> con escaneos periódicos.</li><li><strong>Respaldo de datos</strong> (local + nube).</li><li><strong>Monitoreo de temperatura</strong> y limpieza de polvo.</li><li><strong>Revisión de programas de arranque</strong> (Administrador de tareas > Inicio).</li></ul>" },
        { titulo: "10.4 Respaldos (backup)", contenido: "<p>Regla 3-2-1: <strong>3 copias</strong> de los datos, en <strong>2 medios</strong> diferentes (disco + nube), con <strong>1 copia externa</strong> (fuera del sitio). Herramientas: Windows Backup, Time Machine (macOS), rsync (Linux), OneDrive, Google Drive, Backblaze. Es la mejor defensa contra ransomware y pérdida de datos.</p>" },
        { titulo: "10.5 Monitoreo y diagnóstico", contenido: "<p>Herramientas de monitoreo: <strong>Administrador de tareas</strong> (rendimiento CPU, RAM, disco), <strong>Visor de eventos</strong> (errores del sistema), <strong>Resource Monitor</strong> (uso detallado), <strong>HWMonitor</strong> (temperaturas). Un técnico debe revisar estos datos antes de diagnosticar cualquier problema.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Seguridad", explicacion: "Las actualizaciones cierran vulnerabilidades." },
      { titulo: "Rendimiento", explicacion: "El mantenimiento previene lentitud." },
      { titulo: "Continuidad", explicacion: "Los respaldos garantizan recuperación." },
      { titulo: "Automatización", explicacion: "Windows Update y cron (Linux) programan tareas." },
      { titulo: "Documentación", explicacion: "Registrar mantenimientos ayuda al historial." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Prevención", explicacion: "Evita fallas antes de que ocurran." },
        { titulo: "Seguridad", explicacion: "Protege contra malware y ataques." },
        { titulo: "Rendimiento", explicacion: "Equipos limpios van más rápido." },
        { titulo: "Recuperación", explicacion: "Con respaldos, un desastre es solo un inconveniente." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Las actualizaciones pueden tardar y reiniciar el equipo." },
        { titulo: "Incompatibilidad", explicacion: "A veces una actualización rompe un programa." },
        { titulo: "Costo de almacenamiento", explicacion: "Los respaldos requieren discos o servicios de nube." },
        { titulo: "Dependencia del fabricante", explicacion: "Si no lanzan parches, el equipo queda vulnerable." }
      ]
    },
    cuadroComparativo: {
      titulo: "Mantenimiento preventivo vs. correctivo",
      columnas: ["Aspecto", "Preventivo", "Correctivo"],
      filas: [
        ["Cuándo", "Antes de la falla", "Después de la falla"],
        ["Costo", "Bajo (tiempo y herramientas)", "Alto (reparación o reemplazo)"],
        ["Ejemplo", "Actualizar y respaldar", "Reinstalar el SO"],
        ["Objetivo", "Evitar problemas", "Solucionar problemas"],
        ["Frecuencia", "Semanal/mensual", "Eventual"]
      ]
    },
    videos: [
      { titulo: "Mantenimiento preventivo de Windows", url: "https://www.youtube.com/watch?v=BCnQGgctQ_Y&t=34s", duracion: "05:59" },
      { titulo: "Cómo hacer respaldos con la regla 3-2-1", url: "https://www.youtube.com/watch?v=JIXqOr28TcI", duracion: "14:48" },
      { titulo: "Windows Update: configurar y pausar", url: "https://www.youtube.com/watch?v=0MX2fLv3Hy8&t=90s", duracion: "08:39" },
      { titulo: "Liberar espacio en disco en Windows", url: "https://www.youtube.com/watch?v=yxeb4gzlXHQ", duracion: "05:13" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];