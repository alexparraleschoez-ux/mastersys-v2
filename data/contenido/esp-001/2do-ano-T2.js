/**
 * ESP-001: Sistemas Operativos y Aplicaciones
 * Nivel: 2do BTI | Trimestre 2
 * 10 temas de Gestión de Almacenamiento, Sistemas de Archivos y Copias de Seguridad
 */

export const temasEsp001_2do_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-001-2do-t2-1", modulo: "esp-001", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Tipos de almacenamiento: HDD, SSD, NVMe y almacenamiento externo",
    introduccion: "El almacenamiento es donde residen todos los datos de un equipo: sistema operativo, programas, documentos, fotos y videos. Conocer los diferentes tipos de almacenamiento (HDD, SSD, NVMe) y sus características es fundamental para un técnico de soporte, ya que determina la velocidad, capacidad y confiabilidad del equipo. Elegir el almacenamiento correcto puede hacer la diferencia entre un equipo rápido y uno que se siente 'lento'.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un SSD NVMe moderno puede leer datos a más de 7,000 MB/s, mientras que un HDD tradicional apenas alcanza 150 MB/s. ¡Eso es más de 45 veces más rápido! Sin embargo, los HDD siguen siendo útiles para almacenamiento masivo por su menor costo por GB." },
    paraQueSirve: "• Identificar el tipo de almacenamiento adecuado para cada necesidad\n• Diagnosticar problemas de rendimiento relacionados con el disco\n• Recomendar upgrades de almacenamiento a clientes\n• Entender las diferencias de velocidad, capacidad y durabilidad\n• Prepararte para configurar sistemas de almacenamiento empresarial",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 HDD (Hard Disk Drive)", contenido: "<p>El <strong>HDD</strong> es el almacenamiento tradicional con <strong>platos magnéticos giratorios</strong> y un cabezal lector. Ventajas: alto capacidad (hasta 20+ TB), bajo costo por GB, larga vida útil para almacenamiento en frío. Desventajas: lento (5400-7200 RPM), frágil a golpes, consume más energía, genera ruido.</p><p>Usos típicos: servidores de archivos, NAS, respaldos, almacenamiento masivo.</p>" },
        { titulo: "1.2 SSD SATA (Solid State Drive)", contenido: "<p>El <strong>SSD SATA</strong> usa <strong>memoria flash NAND</strong> sin partes móviles. Velocidades de hasta 550 MB/s (límite de SATA III). Ventajas: 4-5x más rápido que HDD, silencioso, resistente a golpes, bajo consumo. Desventajas: más caro por GB que HDD, vida útil limitada por ciclos de escritura (aunque moderna: 500-1000 TBW).</p><p>Usos típicos: sistemas operativos, programas, equipos de oficina y gaming.</p>" },
        { titulo: "1.3 SSD NVMe (Non-Volatile Memory Express)", contenido: "<p>El <strong>NVMe</strong> es un SSD que se conecta directamente al bus <strong>PCIe</strong> (no por SATA). Velocidades de 1,500 a 7,000+ MB/s. Ventajas: ultra rápido, ideal para cargas de trabajo intensivas. Desventajas: más caro, genera más calor, requiere ranura M.2 o U.2.</p><p>Formatos: <strong>M.2 2280</strong> (el más común en laptops y PCs), <strong>U.2</strong> (empresarial), <strong>AIC</strong> (Add-In Card).</p>" },
        { titulo: "1.4 Almacenamiento externo", contenido: "<p>Dispositivos portátiles para respaldo y transporte de datos:</p><ul style='padding-left:1.5rem;'><li><strong>USB Flash Drive:</strong> pequeño, portátil, 32 GB - 2 TB. Ideal para transporte rápido.</li><li><strong>HDD externo:</strong> 1-5 TB, económico, para respaldos grandes.</li><li><strong>SSD externo:</strong> rápido y resistente, ideal para edición de video en campo.</li><li><strong>NAS (Network Attached Storage):</strong> almacenamiento en red para empresas/hogares.</li></ul>" },
        { titulo: "1.5 Comparativa y recomendaciones", contenido: "<p>Criterios de selección:</p><ul style='padding-left:1.5rem;'><li><strong>Velocidad:</strong> NVMe > SSD SATA > HDD.</li><li><strong>Capacidad/Costo:</strong> HDD > SSD SATA > NVMe.</li><li><strong>Durabilidad:</strong> SSD (sin partes móviles) > HDD.</li><li><strong>Uso recomendado:</strong> NVMe para sistema y programas críticos, SSD SATA para uso general, HDD para almacenamiento masivo y respaldos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Volatilidad", explicacion: "Todos son no volátiles (conservan datos sin energía)." },
      { titulo: "Interfaz", explicacion: "SATA, PCIe, USB, según el tipo." },
      { titulo: "Factor de forma", explicacion: "3.5\", 2.5\", M.2, U.2, externo." },
      { titulo: "Rendimiento", explicacion: "Varía drásticamente entre tecnologías." },
      { titulo: "Durabilidad", explicacion: "SSD tiene TBW, HDD tiene horas de operación." },
      { titulo: "Costo", explicacion: "HDD más económico por GB, NVMe más caro." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Variedad", explicacion: "Hay opción para cada necesidad y presupuesto." },
        { titulo: "Evolución", explicacion: "La tecnología mejora constantemente." },
        { titulo: "Compatibilidad", explicacion: "Estándares universales (SATA, PCIe, USB)." },
        { titulo: "Escalabilidad", explicacion: "Se pueden combinar varios tipos." }
      ],
      desventajas: [
        { titulo: "Costo NVMe", explicacion: "Aún caro para capacidades grandes." },
        { titulo: "Fragilidad HDD", explicacion: "Sensible a golpes y vibraciones." },
        { titulo: "Vida útil SSD", explicacion: "Limitada por ciclos de escritura (aunque larga)." },
        { titulo: "Compatibilidad", explicacion: "Equipos viejos no soportan NVMe." }
      ]
    },
    cuadroComparativo: {
      titulo: "Comparativa de tipos de almacenamiento",
      columnas: ["Tipo", "Velocidad máx.", "Capacidad típica", "Costo/GB", "Uso ideal"],
      filas: [
        ["HDD 3.5\"", "150-200 MB/s", "1-20 TB", "Bajo", "Almacenamiento masivo"],
        ["SSD SATA 2.5\"", "500-550 MB/s", "250 GB-4 TB", "Medio", "Sistema y programas"],
        ["SSD NVMe M.2", "1,500-7,000 MB/s", "250 GB-4 TB", "Alto", "Gaming, edición, servidores"],
        ["USB Flash", "100-400 MB/s", "32 GB-2 TB", "Medio-Alto", "Transporte portátil"],
        ["NAS (Red)", "Depende de red", "Múltiples TB", "Variable", "Respaldo empresarial"]
      ]
    },
    videos: [
      { titulo: "HDD vs SSD vs NVMe: diferencias y rendimiento", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v1_1", duracion: "14:30" },
      { titulo: "Cómo elegir el almacenamiento correcto", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v1_2", duracion: "11:45" },
      { titulo: "Instalación de SSD NVMe M.2 paso a paso", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v1_3", duracion: "09:20" },
      { titulo: "NAS: almacenamiento en red para empresas", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v1_4", duracion: "16:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-001-2do-t2-2", modulo: "esp-001", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Sistemas de archivos: NTFS, FAT32, exFAT, ext4, APFS",
    introduccion: "Un sistema de archivos es la forma en que un sistema operativo organiza y gestiona los datos en un disco. Determina cómo se nombran, almacenan, recuperan y protegen los archivos. Cada sistema operativo tiene sus sistemas de archivos preferidos, y elegir el correcto es crucial para la compatibilidad, seguridad y rendimiento.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "FAT32 fue creado en 1996 y aún se usa hoy en memorias USB por su compatibilidad universal. Sin embargo, tiene un límite de 4 GB por archivo, lo que lo hace inútil para videos en alta definición. exFAT fue creado para resolver este problema manteniendo la compatibilidad." },
    paraQueSirve: "• Formatear discos con el sistema de archivos adecuado\n• Entender las limitaciones de cada sistema de archivos\n• Resolver problemas de compatibilidad entre sistemas operativos\n• Configurar discos para diferentes usos (sistema, datos, intercambio)\n• Prepararte para administración de servidores",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 NTFS (New Technology File System)", contenido: "<p>Sistema de archivos predeterminado de <strong>Windows</strong> desde NT. Características:</p><ul style='padding-left:1.5rem;'><li><strong>Permisos:</strong> control de acceso granular por usuario/grupo.</li><li><strong>Cifrado:</strong> EFS (Encrypting File System).</li><li><strong>Compresión:</strong> nativa de archivos y carpetas.</li><li><strong>Journaling:</strong> registro de cambios para recuperación.</li><li><strong>Cuotas:</strong> límite de espacio por usuario.</li><li><strong>Tamaño máximo:</strong> 16 EB (exabytes).</li><li><strong>Límite de archivo:</strong> 16 TB.</li></ul><p>Compatibilidad: Windows (nativo), Linux (lectura/escritura con driver), macOS (solo lectura).</p>" },
        { titulo: "2.2 FAT32 (File Allocation Table 32)", contenido: "<p>Sistema de archivos <strong>antiguo pero universalmente compatible</strong>:</p><ul style='padding-left:1.5rem;'><li><strong>Ventaja:</strong> compatible con Windows, macOS, Linux, consolas, TVs, autos.</li><li><strong>Desventaja:</strong> límite de 4 GB por archivo.</li><li><strong>Desventaja:</strong> límite de 2 TB por partición.</li><li><strong>Sin seguridad:</strong> no tiene permisos ni cifrado.</li><li><strong>Sin journaling:</strong> vulnerable a corrupción.</li></ul><p>Uso actual: memorias USB pequeñas, dispositivos embebidos.</p>" },
        { titulo: "2.3 exFAT (Extended FAT)", contenido: "<p>Evolution de FAT32 creado por Microsoft:</p><ul style='padding-left:1.5rem;'><li><strong>Sin límite de 4 GB</strong> por archivo.</li><li><strong>Compatible</strong> con Windows, macOS, Linux (con driver), consolas modernas.</li><li><strong>Ideal para:</strong> memorias USB grandes, tarjetas SD, discos externos de intercambio.</li><li><strong>Sin journaling:</strong> menos seguro que NTFS/ext4.</li></ul><p>Recomendado para discos que se usan entre Windows y Mac.</p>" },
        { titulo: "2.4 ext4 (Fourth Extended File System)", contenido: "<p>Sistema de archivos predeterminado de <strong>Linux</strong>:</p><ul style='padding-left:1.5rem;'><li><strong>Journaling:</strong> recuperación ante fallos.</li><li><strong>Tamaño máximo:</strong> 1 EB por archivo, 50 TB por volumen.</li><li><strong>Permisos:</strong> sistema de permisos Linux (rwx).</li><li><strong>Extents:</strong> mejora el rendimiento con archivos grandes.</li><li><strong>Compatibilidad:</strong> nativo en Linux, lectura en Windows con software adicional, macOS con driver.</li></ul><p>Versión moderna: <strong>btrfs</strong> y <strong>ZFS</strong> para servidores.</p>" },
        { titulo: "2.5 APFS (Apple File System)", contenido: "<p>Sistema de archivos de <strong>Apple</strong> desde macOS 10.13:</p><ul style='padding-left:1.5rem;'><li><strong>Optimizado para SSD:</strong> cifrado nativo, copias instantáneas (snapshots).</li><li><strong>Compatibilidad:</strong> solo macOS e iOS.</li><li><strong>Tamaño máximo:</strong> 8 EB.</li><li><strong>Características:</strong> espacio compartido, clones de archivos.</li></ul><p>No es compatible con Windows ni Linux nativamente.</p>" },
        { titulo: "2.6 Cómo elegir el sistema de archivos correcto", contenido: "<p>Criterios de selección:</p><ul style='padding-left:1.5rem;'><li><strong>Solo Windows:</strong> NTFS.</li><li><strong>Solo Linux:</strong> ext4.</li><li><strong>Solo macOS:</strong> APFS.</li><li><strong>Intercambio Windows-Mac:</strong> exFAT.</li><li><strong>Compatibilidad universal (archivos pequeños):</strong> FAT32.</li><li><strong>Servidor Linux:</strong> ext4, btrfs o ZFS.</li><li><strong>Alto rendimiento:</strong> NTFS (Windows), ext4/btrfs (Linux), APFS (Mac).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Journaling", explicacion: "Registro de cambios para recuperación (NTFS, ext4, APFS)." },
      { titulo: "Permisos", explicacion: "Control de acceso (NTFS, ext4)." },
      { titulo: "Cifrado", explicacion: "Protección de datos (NTFS con EFS, APFS)." },
      { titulo: "Compatibilidad", explicacion: "Varía entre sistemas operativos." },
      { titulo: "Tamaño máximo", explicacion: "Límites de archivo y volumen." },
      { titulo: "Rendimiento", explicacion: "Optimizado para HDD o SSD." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Especialización", explicacion: "Cada sistema optimizado para su SO." },
        { titulo: "Seguridad", explicacion: "Permisos y cifrado en sistemas modernos." },
        { titulo: "Confiabilidad", explicacion: "Journaling previene corrupción." },
        { titulo: "Rendimiento", explicacion: "Optimizados para SSD modernos." }
      ],
      desventajas: [
        { titulo: "Incompatibilidad", explicacion: "No todos los SO leen todos los formatos." },
        { titulo: "Limitaciones FAT32", explicacion: "4 GB por archivo es muy restrictivo." },
        { titulo: "Complejidad", explicacion: "Algunos requieren drivers adicionales." },
        { titulo: "Costo de conversión", explicacion: "Cambiar de sistema de archivos requiere formateo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Sistemas de archivos comparados",
      columnas: ["Sistema", "SO nativo", "Límite archivo", "Journaling", "Permisos", "Uso ideal"],
      filas: [
        ["NTFS", "Windows", "16 TB", "Sí", "Sí", "Discos Windows"],
        ["FAT32", "Universal", "4 GB", "No", "No", "USB pequeños"],
        ["exFAT", "Windows/Mac", "128 PB", "No", "No", "Intercambio Win-Mac"],
        ["ext4", "Linux", "16 TB", "Sí", "Sí", "Discos Linux"],
        ["APFS", "macOS", "8 EB", "Sí", "Sí", "Discos Apple"],
        ["btrfs", "Linux", "16 EB", "Sí", "Sí", "Servidores Linux"]
      ]
    },
    videos: [
      { titulo: "Sistemas de archivos explicados: NTFS, FAT32, exFAT", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v2_1", duracion: "13:30" },
      { titulo: "ext4 vs NTFS: diferencias y rendimiento", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v2_2", duracion: "11:45" },
      { titulo: "Cómo formatear un disco en diferentes sistemas", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v2_3", duracion: "09:20" },
      { titulo: "APFS: el sistema de archivos de Apple", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v2_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-001-2do-t2-3", modulo: "esp-001", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Particionado de discos: MBR vs GPT, particiones primarias, extendidas y lógicas",
    introduccion: "Particionar un disco es dividirlo en secciones lógicas independientes, cada una con su propio sistema de archivos. Esto permite tener múltiples sistemas operativos, separar datos del sistema, o organizar la información de forma eficiente. Entender MBR vs GPT y los tipos de particiones es esencial para cualquier técnico.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "MBR (Master Boot Record) fue creado en 1983 y tiene un límite de 2.2 TB por disco. GPT (GUID Partition Table), introducido con UEFI, soporta discos de hasta 9.4 ZB (zettabytes). ¡Eso es 4,000 veces más que MBR!" },
    paraQueSirve: "• Particionar discos correctamente para instalación de SO\n• Entender las limitaciones de MBR y ventajas de GPT\n• Crear particiones primarias, extendidas y lógicas\n• Resolver problemas de arranque dual\n• Preparar discos para diferentes configuraciones",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 ¿Qué es una partición?", contenido: "<p>Una <strong>partición</strong> es una división lógica de un disco físico. Cada partición actúa como un 'disco independiente' con su propio sistema de archivos. Usos comunes:</p><ul style='padding-left:1.5rem;'><li><strong>Separar SO y datos:</strong> si Windows falla, los datos en otra partición están seguros.</li><li><strong>Dual boot:</strong> Windows en una partición, Linux en otra.</li><li><strong>Organización:</strong> sistema, programas, datos, respaldos en particiones separadas.</li></ul>" },
        { titulo: "3.2 MBR (Master Boot Record)", contenido: "<p>Esquema de particionado <strong>antiguo</strong> (1983):</p><ul style='padding-left:1.5rem;'><li><strong>Límite:</strong> máximo 4 particiones primarias (o 3 primarias + 1 extendida con lógicas).</li><li><strong>Tamaño máximo:</strong> 2.2 TB por disco.</li><li><strong>Arranque:</strong> BIOS Legacy.</li><li><strong>Ubicación:</strong> primeros 512 bytes del disco.</li></ul><p>Uso actual: discos pequeños, equipos antiguos con BIOS.</p>" },
        { titulo: "3.3 GPT (GUID Partition Table)", contenido: "<p>Esquema de particionado <strong>moderno</strong> (UEFI):</p><ul style='padding-left:1.5rem;'><li><strong>Límite:</strong> hasta 128 particiones (en Windows).</li><li><strong>Tamaño máximo:</strong> 9.4 ZB (zettabytes).</li><li><strong>Arranque:</strong> UEFI (requiere Secure Boot para Windows 11).</li><li><strong>Redundancia:</strong> tabla de particiones copiada al final del disco.</li></ul><p>Uso actual: todos los equipos modernos, discos grandes.</p>" },
        { titulo: "3.4 Tipos de particiones en MBR", contenido: "<p>En MBR existen tres tipos:</p><ul style='padding-left:1.5rem;'><li><strong>Primaria:</strong> puede contener un SO y ser booteable. Máximo 4.</li><li><strong>Extendida:</strong> contenedor para particiones lógicas. Solo 1 por disco.</li><li><strong>Lógica:</strong> dentro de la extendida, para almacenar datos. Ilimitadas (prácticamente).</li></ul><p>Ejemplo: 3 primarias (Windows, Linux, Datos) + 1 extendida con 2 lógicas (Documentos, Multimedia).</p>" },
        { titulo: "3.5 Particiones en GPT", contenido: "<p>En GPT no hay distinción entre primarias, extendidas y lógicas. Todas son <strong>particiones GPT</strong>:</p><ul style='padding-left:1.5rem;'><li><strong>Partición EFI (ESP):</strong> 100-500 MB, FAT32, contiene el bootloader.</li><li><strong>Partición MSR:</strong> 16 MB, reserva de Microsoft.</li><li><strong>Partición principal:</strong> donde se instala el SO (C: en Windows, / en Linux).</li><li><strong>Partición de recuperación:</strong> 500 MB-1 GB, herramientas de restauración.</li></ul>" },
        { titulo: "3.6 Herramientas de particionado", contenido: "<p>Herramientas para gestionar particiones:</p><ul style='padding-left:1.5rem;'><li><strong>Windows:</strong> Administrador de discos (diskmgmt.msc), diskpart (CMD), EaseUS Partition Master.</li><li><strong>Linux:</strong> fdisk, parted, gparted (GUI), lsblk (ver particiones).</li><li><strong>macOS:</strong> Utilidad de Discos.</li><li><strong>Multiplataforma:</strong> GParted Live USB.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Independencia", explicacion: "Cada partición funciona como disco separado." },
      { titulo: "Flexibilidad", explicacion: "Múltiples SO y organizaciones posibles." },
      { titulo: "Seguridad", explicacion: "Aislamiento de datos y sistema." },
      { titulo: "Rendimiento", explicacion: "Separar SO de datos mejora mantenimiento." },
      { titulo: "Organización", explicacion: "Estructura lógica clara." },
      { titulo: "Recuperación", explicacion: "Partición de recuperación para emergencias." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Organización", explicacion: "Separación clara de sistema y datos." },
        { titulo: "Dual boot", explicacion: "Múltiples SO en un disco." },
        { titulo: "Seguridad", explicacion: "Aislamiento de particiones." },
        { titulo: "Mantenimiento", explicacion: "Formatear una no afecta las otras." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Configuración inicial requiere conocimiento." },
        { titulo: "Espacio desperdiciado", explicacion: "Particiones mal dimensionadas." },
        { titulo: "Riesgo de datos", explicacion: "Error en particionado puede borrar todo." },
        { titulo: "Limitaciones MBR", explicacion: "Solo 4 particiones primarias y 2.2 TB." }
      ]
    },
    cuadroComparativo: {
      titulo: "MBR vs GPT",
      columnas: ["Característica", "MBR", "GPT"],
      filas: [
        ["Año de creación", "1983", "2010 (UEFI)"],
        ["Particiones máximas", "4 primarias", "128 (Windows)"],
        ["Tamaño máximo disco", "2.2 TB", "9.4 ZB"],
        ["Tipo de arranque", "BIOS Legacy", "UEFI"],
        ["Redundancia", "No", "Sí (tabla al final)"],
        ["Uso actual", "Equipos antiguos", "Equipos modernos"]
      ]
    },
    videos: [
      { titulo: "MBR vs GPT: diferencias y cuándo usar cada uno", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v3_1", duracion: "12:30" },
      { titulo: "Particionado de discos en Windows paso a paso", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v3_2", duracion: "15:45" },
      { titulo: "GParted: particionado en Linux", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v3_3", duracion: "14:20" },
      { titulo: "Dual boot: particionado para Windows y Linux", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v3_4", duracion: "18:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-001-2do-t2-4", modulo: "esp-001", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Herramientas de gestión de discos en Windows (Administrador de discos, diskpart)",
    introduccion: "Windows incluye herramientas poderosas para gestionar discos y particiones. El Administrador de discos ofrece una interfaz gráfica intuitiva, mientras que diskpart proporciona control total desde la línea de comandos. Dominar ambas herramientas es esencial para cualquier técnico de soporte Windows.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "diskpart puede hacer cosas que el Administrador de discos no permite, como convertir discos de MBR a GPT sin perder datos (en algunos casos), crear particiones de recuperación, y limpiar completamente un disco con el comando 'clean'. ¡Pero cuidado: un error en diskpart puede borrar todo!" },
    paraQueSirve: "• Gestionar discos y particiones en Windows\n• Crear, eliminar y redimensionar particiones\n• Asignar y cambiar letras de unidad\n• Convertir entre MBR y GPT\n• Diagnosticar problemas de discos\n• Automatizar tareas con scripts de diskpart",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Administrador de discos (diskmgmt.msc)", contenido: "<p>Herramienta gráfica para gestión básica:</p><ul style='padding-left:1.5rem;'><li><strong>Acceso:</strong> clic derecho en Inicio > Administración de discos, o <code>diskmgmt.msc</code>.</li><li><strong>Funciones:</strong> crear/eliminar particiones, formatear, cambiar letras, extender/reducir volúmenes, inicializar discos.</li><li><strong>Limitaciones:</strong> no puede mover particiones, no convierte MBR a GPT con datos.</li></ul><p>Interfaz: vista superior (lista de volúmenes), vista inferior (representación gráfica de discos).</p>" },
        { titulo: "4.2 diskpart: línea de comandos", contenido: "<p>Herramienta avanzada de particionado:</p><ul style='padding-left:1.5rem;'><li><strong>Acceso:</strong> CMD como administrador > <code>diskpart</code>.</li><li><strong>Comandos básicos:</strong> <code>list disk</code>, <code>select disk 0</code>, <code>list partition</code>, <code>create partition primary</code>, <code>format fs=ntfs quick</code>, <code>assign letter=E</code>.</li><li><strong>Comandos avanzados:</strong> <code>clean</code> (borra todo), <code>convert gpt</code>, <code>convert mbr</code>, <code>extend</code>, <code>shrink</code>.</li></ul><p>⚠️ <strong>Precaución:</strong> diskpart no tiene confirmaciones. Un error puede borrar datos.</p>" },
        { titulo: "4.3 Inicializar un disco nuevo", contenido: "<p>Cuando conectas un disco nuevo, Windows lo muestra como 'No inicializado':</p><ol style='padding-left:1.5rem;'><li>Abre Administrador de discos.</li><li>Haz clic derecho en el disco > <strong>Inicializar disco</strong>.</li><li>Elige <strong>MBR</strong> (discos < 2 TB, BIOS) o <strong>GPT</strong> (discos > 2 TB, UEFI).</li><li>Crea un volumen nuevo (clic derecho en espacio no asignado > Nuevo volumen simple).</li><li>Asigna letra, formatea (NTFS recomendado), asigna etiqueta.</li></ol>" },
        { titulo: "4.4 Redimensionar particiones", contenido: "<p>Para cambiar el tamaño de una partición existente:</p><ul style='padding-left:1.5rem;'><li><strong>Reducir:</strong> clic derecho > Reducir volumen. Libera espacio no asignado.</li><li><strong>Extender:</strong> clic derecho > Extender volumen. Requiere espacio no asignado adyacente a la derecha.</li></ul><p>⚠️ <strong>Limitación:</strong> no se puede extender si el espacio no está inmediatamente a la derecha. Solución: usar software de terceros como MiniTool Partition Wizard.</p>" },
        { titulo: "4.5 Cambiar letra de unidad", contenido: "<p>Para cambiar la letra asignada (D:, E:, etc.):</p><ol style='padding-left:1.5rem;'><li>Administrador de discos > clic derecho en el volumen > <strong>Cambiar letra y rutas de acceso</strong>.</li><li>Clic en <strong>Cambiar</strong> > selecciona nueva letra > Aceptar.</li></ol><p>Útil cuando hay conflictos de letras o para organizar unidades.</p>" },
        { titulo: "4.6 Convertir entre MBR y GPT", contenido: "<p>Métodos de conversión:</p><ul style='padding-left:1.5rem;'><li><strong>Sin perder datos (Windows 10 1703+):</strong> <code>mbr2gpt /convert</code> desde CMD admin.</li><li><strong>Con pérdida de datos:</strong> diskpart > <code>clean</code> > <code>convert gpt</code> (o mbr).</li><li><strong>Software de terceros:</strong> EaseUS, MiniTool (conversión sin pérdida).</li></ul><p>Requisito para GPT: UEFI habilitado en BIOS.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Gráfica (Administrador)", explicacion: "Intuitiva para tareas básicas." },
      { titulo: "CLI (diskpart)", explicacion: "Potente y automatizable." },
      { titulo: "Integrada", explicacion: "Viene con Windows, sin instalación." },
      { titulo: "Versátil", explicacion: "Múltiples operaciones posibles." },
      { titulo: "Segura (con cuidado)", explicacion: "diskpart requiere precaución." },
      { titulo: "Compatible", explicacion: "Funciona en todas las versiones de Windows." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Gratuita", explicacion: "Incluida en Windows." },
        { titulo: "Completa", explicacion: "Cubre la mayoría de necesidades." },
        { titulo: "Confiable", explicacion: "Herramienta oficial de Microsoft." },
        { titulo: "Automatizable", explicacion: "diskpart acepta scripts." }
      ],
      desventajas: [
        { titulo: "Limitaciones gráficas", explicacion: "Administrador no puede todo." },
        { titulo: "Riesgo diskpart", explicacion: "Errores pueden borrar datos." },
        { titulo: "No mueve particiones", explicacion: "Requiere software de terceros." },
        { titulo: "Curva de aprendizaje", explicacion: "diskpart requiere práctica." }
      ]
    },
    cuadroComparativo: {
      titulo: "Administrador de discos vs. diskpart",
      columnas: ["Característica", "Administrador de discos", "diskpart"],
      filas: [
        ["Interfaz", "Gráfica", "Línea de comandos"],
        ["Facilidad", "Alta", "Media-Baja"],
        ["Funciones", "Básicas", "Avanzadas"],
        ["Mover particiones", "No", "No (requiere terceros)"],
        ["Automatización", "No", "Sí (scripts)"],
        ["Riesgo", "Bajo", "Alto si no se tiene cuidado"]
      ]
    },
    videos: [
      { titulo: "Administrador de discos de Windows completo", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v4_1", duracion: "16:30" },
      { titulo: "diskpart: comandos esenciales", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v4_2", duracion: "14:45" },
      { titulo: "Convertir MBR a GPT sin perder datos", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v4_3", duracion: "11:20" },
      { titulo: "Redimensionar particiones en Windows", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v4_4", duracion: "13:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-001-2do-t2-5", modulo: "esp-001", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Herramientas de gestión de discos en Linux (fdisk, parted, lsblk)",
    introduccion: "Linux ofrece herramientas poderosas y flexibles para gestionar discos desde la terminal. fdisk es la herramienta clásica para MBR, parted maneja tanto MBR como GPT, y lsblk proporciona una vista clara de la estructura de discos. Dominar estas herramientas es esencial para administrar servidores Linux.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El comando 'lsblk' (list block devices) muestra una vista en árbol de todos los discos y particiones, incluyendo sus puntos de montaje. Es una de las primeras herramientas que usa un administrador de sistemas Linux para diagnosticar problemas de almacenamiento." },
    paraQueSirve: "• Gestionar discos y particiones en Linux\n• Crear, eliminar y redimensionar particiones\n• Identificar discos y sus características\n• Formatear particiones con diferentes sistemas de archivos\n• Montar y desmontar sistemas de archivos\n• Prepararte para administración de servidores Linux",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 lsblk: listar dispositivos de bloque", contenido: "<p>Comando para ver la estructura de discos:</p><p><code>lsblk</code> → muestra discos, particiones, tamaños y puntos de montaje.</p><p><code>lsblk -f</code> → incluye sistema de archivos y UUID.</p><p><code>lsblk -o NAME,SIZE,FSTYPE,MOUNTPOINT</code> → columnas personalizadas.</p><p>Salida típica:</p><pre style='background:#f4f4f4; padding:1rem; border-radius:4px;'>NAME   SIZE FSTYPE MOUNTPOINT\nsda    500G\n├─sda1 100G ext4   /\n├─sda2   4G swap   [SWAP]\n└─sda3 396G ext4   /home</pre>" },
        { titulo: "5.2 fdisk: particionado clásico (MBR)", contenido: "<p>Herramienta interactiva para MBR:</p><p><code>sudo fdisk -l</code> → lista todas las particiones.</p><p><code>sudo fdisk /dev/sda</code> → entra en modo interactivo.</p><p>Comandos dentro de fdisk:</p><ul style='padding-left:1.5rem;'><li><code>m</code> → ayuda.</li><li><code>p</code> → imprimir tabla de particiones.</li><li><code>n</code> → nueva partición.</li><li><code>d</code> → eliminar partición.</li><li><code>t</code> → cambiar tipo.</li><li><code>w</code> → escribir cambios y salir.</li><li><code>q</code> → salir sin guardar.</li></ul><p>⚠️ Los cambios se aplican al escribir con <code>w</code>.</p>" },
        { titulo: "5.3 parted: particionado avanzado (MBR y GPT)", contenido: "<p>Herramienta más moderna y flexible:</p><p><code>sudo parted /dev/sda</code> → modo interactivo.</p><p><code>sudo parted -l</code> → lista todas las particiones.</p><p>Comandos en parted:</p><ul style='padding-left:1.5rem;'><li><code>print</code> → muestra tabla.</li><li><code>mklabel gpt</code> → crea tabla GPT (¡borra todo!).</li><li><code>mkpart primary ext4 0% 50%</code> → crea partición del 0% al 50%.</li><li><code>rm 1</code> → elimina partición 1.</li><li><code>resizepart 1 100GB</code> → redimensiona partición 1.</li><li><code>quit</code> → salir.</li></ul>" },
        { titulo: "5.4 Formatear particiones", contenido: "<p>Después de crear una partición, hay que formatearla:</p><ul style='padding-left:1.5rem;'><li><code>sudo mkfs.ext4 /dev/sda1</code> → formatea como ext4.</li><li><code>sudo mkfs.ntfs /dev/sda1</code> → formatea como NTFS (requiere ntfs-3g).</li><li><code>sudo mkfs.vfat /dev/sda1</code> → formatea como FAT32.</li><li><code>sudo mkfs.xfs /dev/sda1</code> → formatea como XFS (servidores).</li></ul><p>⚠️ <strong>Formatear borra todos los datos</strong> de la partición.</p>" },
        { titulo: "5.5 Montar y desmontar sistemas de archivos", contenido: "<p>En Linux, los sistemas de archivos se 'montan' en el árbol de directorios:</p><p><code>sudo mount /dev/sda1 /mnt/disco</code> → monta sda1 en /mnt/disco.</p><p><code>sudo umount /mnt/disco</code> → desmonta.</p><p><code>df -h</code> → muestra espacio usado y disponible de todos los montajes.</p><p>Para montaje automático al iniciar, editar <code>/etc/fstab</code>:</p><pre style='background:#f4f4f4; padding:1rem; border-radius:4px;'>/dev/sda1  /mnt/disco  ext4  defaults  0  2</pre>" },
        { titulo: "5.6 GParted: interfaz gráfica", contenido: "<p>Si prefieres GUI, <strong>GParted</strong> es la mejor opción:</p><p><code>sudo apt install gparted</code> (Debian/Ubuntu).</p><p>Características:</p><ul style='padding-left:1.5rem;'><li>Interfaz gráfica intuitiva.</li><li>Soporta MBR y GPT.</li><li>Puede mover, redimensionar, copiar particiones.</li><li>Soporta múltiples sistemas de archivos.</li><li>Incluido en GParted Live USB para rescate.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "CLI (terminal)", explicacion: "Control total desde línea de comandos." },
      { titulo: "Flexible", explicacion: "Múltiples herramientas para diferentes necesidades." },
      { titulo: "Potente", explicacion: "Operaciones avanzadas posibles." },
      { titulo: "Automatizable", explicacion: "Scripts para tareas repetitivas." },
      { titulo: "Universal", explicacion: "Funciona en todas las distros." },
      { titulo: "GUI opcional", explicacion: "GParted para quienes prefieren gráficos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control total", explicacion: "Acceso completo al sistema de almacenamiento." },
        { titulo: "Gratuito", explicacion: "Incluido en todas las distros." },
        { titulo: "Versátil", explicacion: "Múltiples herramientas disponibles." },
        { titulo: "Automatizable", explicacion: "Perfecto para servidores y scripts." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Requiere conocer comandos." },
        { titulo: "Riesgo", explicacion: "Errores pueden borrar datos." },
        { titulo: "Sin confirmación", explicacion: "Algunos comandos son destructivos inmediatos." },
        { titulo: "Complejidad", explicacion: "Múltiples herramientas pueden confundir." }
      ]
    },
    cuadroComparativo: {
      titulo: "Herramientas de particionado en Linux",
      columnas: ["Herramienta", "Tipo", "MBR/GPT", "Uso típico", "Dificultad"],
      filas: [
        ["fdisk", "CLI", "MBR", "Particionado básico", "Media"],
        ["parted", "CLI", "MBR y GPT", "Particionado avanzado", "Alta"],
        ["lsblk", "CLI", "Solo lectura", "Ver estructura", "Baja"],
        ["GParted", "GUI", "MBR y GPT", "Uso gráfico", "Baja"],
        ["blkid", "CLI", "Solo lectura", "Ver UUID y tipo", "Baja"]
      ]
    },
    videos: [
      { titulo: "fdisk y parted: particionado en Linux", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v5_1", duracion: "18:30" },
      { titulo: "lsblk y df: monitoreo de discos", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v5_2", duracion: "12:45" },
      { titulo: "GParted: particionado gráfico en Linux", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v5_3", duracion: "15:20" },
      { titulo: "Montar discos y editar fstab", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v5_4", duracion: "14:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-001-2do-t2-6", modulo: "esp-001", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "RAID: niveles, configuración y usos",
    introduccion: "RAID (Redundant Array of Independent Disks) es una tecnología que combina múltiples discos físicos en una unidad lógica para mejorar rendimiento, confiabilidad o ambos. Es fundamental en servidores y entornos empresariales donde la pérdida de datos es inaceptable. Como técnico, debes entender los niveles de RAID para recomendar la configuración adecuada.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "RAID 5 puede sobrevivir a la falla de UN disco sin perder datos. RAID 6 puede sobrevivir a DOS discos fallados simultáneamente. Por eso RAID 6 es preferido en servidores con muchos discos donde el riesgo de falla múltiple es mayor." },
    paraQueSirve: "• Configurar RAID para mejorar rendimiento o redundancia\n• Elegir el nivel de RAID adecuado según la necesidad\n• Entender las diferencias entre RAID por hardware y software\n• Implementar soluciones de almacenamiento confiables\n• Prepararte para administración de servidores",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 ¿Qué es RAID?", contenido: "<p><strong>RAID</strong> combina múltiples discos físicos en una unidad lógica:</p><ul style='padding-left:1.5rem;'><li><strong>Rendimiento:</strong> distribuye datos para lectura/escritura paralela.</li><li><strong>Redundancia:</strong> duplica datos para tolerancia a fallos.</li><li><strong>Capacidad:</strong> suma o combina espacios de discos.</li></ul><p>Tipos: <strong>RAID por hardware</strong> (controladora dedicada, más caro, mejor rendimiento) y <strong>RAID por software</strong> (gestionado por SO, más económico, flexible).</p>" },
        { titulo: "6.2 RAID 0 (Striping)", contenido: "<p><strong>Divide datos en bloques</strong> y los distribuye entre 2+ discos:</p><ul style='padding-left:1.5rem;'><li><strong>Ventaja:</strong> máximo rendimiento (lectura/escritura paralela).</li><li><strong>Desventaja:</strong> sin redundancia. Si falla UN disco, se pierden TODOS los datos.</li><li><strong>Capacidad:</strong> suma de todos los discos.</li><li><strong>Uso:</strong> edición de video, gaming, caché (donde velocidad es crítica y los datos son prescindibles).</li></ul><p>Mínimo: 2 discos.</p>" },
        { titulo: "6.3 RAID 1 (Mirroring)", contenido: "<p><strong>Duplica datos</strong> en 2 discos idénticos:</p><ul style='padding-left:1.5rem;'><li><strong>Ventaja:</strong> alta disponibilidad. Si falla un disco, el otro tiene todo.</li><li><strong>Desventaja:</strong> capacidad se reduce a la mitad.</li><li><strong>Rendimiento:</strong> lectura mejorada, escritura similar a un disco.</li><li><strong>Uso:</strong> servidores críticos, bases de datos, sistemas operativos.</li></ul><p>Mínimo: 2 discos.</p>" },
        { titulo: "6.4 RAID 5 (Striping con paridad distribuida)", contenido: "<p><strong>Distribuye datos y paridad</strong> entre 3+ discos:</p><ul style='padding-left:1.5rem;'><li><strong>Ventaja:</strong> buen rendimiento y tolera falla de 1 disco.</li><li><strong>Desventaja:</strong> reconstrucción lenta tras falla, riesgo durante rebuild.</li><li><strong>Capacidad:</strong> (n-1) discos, donde n es número total.</li><li><strong>Uso:</strong> servidores de archivos, bases de datos medianas.</li></ul><p>Mínimo: 3 discos.</p>" },
        { titulo: "6.5 RAID 6 (Striping con doble paridad)", contenido: "<p>Similar a RAID 5 pero con <strong>dos bloques de paridad</strong>:</p><ul style='padding-left:1.5rem;'><li><strong>Ventaja:</strong> tolera falla de 2 discos simultáneos.</li><li><strong>Desventaja:</strong> menor rendimiento de escritura que RAID 5.</li><li><strong>Capacidad:</strong> (n-2) discos.</li><li><strong>Uso:</strong> servidores grandes con muchos discos, almacenamiento crítico.</li></ul><p>Mínimo: 4 discos.</p>" },
        { titulo: "6.6 RAID 10 (1+0: Mirroring + Striping)", contenido: "<p>Combina <strong>RAID 1 y RAID 0</strong>:</p><ul style='padding-left:1.5rem;'><li><strong>Ventaja:</strong> alto rendimiento y redundancia.</li><li><strong>Desventaja:</strong> costo elevado (50% de capacidad útil).</li><li><strong>Capacidad:</strong> 50% del total de discos.</li><li><strong>Uso:</strong> bases de datos de alto rendimiento, servidores críticos.</li></ul><p>Mínimo: 4 discos (2 espejos de 2 discos cada uno).</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Redundancia", explicacion: "Protección contra fallos de disco." },
      { titulo: "Rendimiento", explicacion: "Mejora velocidad de lectura/escritura." },
      { titulo: "Capacidad", explicacion: "Combina espacios de múltiples discos." },
      { titulo: "Tolerancia a fallos", explicacion: "Sobrevive a fallos de disco." },
      { titulo: "Escalabilidad", explicacion: "Se puede expandir añadiendo discos." },
      { titulo: "Flexibilidad", explicacion: "Múltiples niveles para diferentes necesidades." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confiabilidad", explicacion: "Protección contra pérdida de datos." },
        { titulo: "Rendimiento", explicacion: "Velocidad mejorada en lectura/escritura." },
        { titulo: "Disponibilidad", explicacion: "Servidor sigue funcionando tras fallo." },
        { titulo: "Escalabilidad", explicacion: "Crece con las necesidades." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Requiere múltiples discos." },
        { titulo: "Complejidad", explicacion: "Configuración y mantenimiento." },
        { titulo: "Capacidad útil", explicacion: "RAID 1 y 10 reducen capacidad a la mitad." },
        { titulo: "Reconstrucción", explicacion: "Lenta y riesgosa tras fallo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Niveles de RAID comparados",
      columnas: ["Nivel", "Mín. discos", "Capacidad útil", "Tolerancia fallos", "Rendimiento", "Uso típico"],
      filas: [
        ["RAID 0", "2", "100%", "Ninguna", "Máximo", "Velocidad crítica"],
        ["RAID 1", "2", "50%", "1 disco", "Lectura alta", "Servidores críticos"],
        ["RAID 5", "3", "(n-1)/n", "1 disco", "Alto", "Servidores de archivos"],
        ["RAID 6", "4", "(n-2)/n", "2 discos", "Alto", "Almacenamiento grande"],
        ["RAID 10", "4", "50%", "1 por espejo", "Máximo", "Bases de datos"]
      ]
    },
    videos: [
      { titulo: "RAID explicado: niveles 0, 1, 5, 6, 10", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v6_1", duracion: "17:30" },
      { titulo: "Configurar RAID por software en Windows", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v6_2", duracion: "14:45" },
      { titulo: "RAID en Linux con mdadm", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v6_3", duracion: "19:20" },
      { titulo: "RAID por hardware vs. software", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v6_4", duracion: "12:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-001-2do-t2-7", modulo: "esp-001", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Copias de seguridad: tipos (completa, incremental, diferencial)",
    introduccion: "Las copias de seguridad (backups) son la última línea de defensa contra la pérdida de datos. Ya sea por fallo de hardware, ransomware, error humano o desastre natural, un respaldo adecuado puede salvar años de trabajo. Entender los tipos de backup y sus trade-offs es esencial para diseñar una estrategia efectiva.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 60% de las pequeñas empresas que pierden sus datos cierran en los 6 meses siguientes (National Archives & Records Administration). Sin embargo, solo el 23% hace respaldos diarios. ¡La diferencia entre sobrevivir y cerrar puede ser un simple backup!" },
    paraQueSirve: "• Diseñar estrategias de respaldo efectivas\n• Elegir el tipo de backup adecuado según la necesidad\n• Minimizar el tiempo de recuperación (RTO)\n• Minimizar la pérdida de datos (RPO)\n• Proteger contra ransomware y desastres",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Conceptos clave: RTO y RPO", contenido: "<p>Dos métricas fundamentales en backup:</p><ul style='padding-left:1.5rem;'><li><strong>RTO (Recovery Time Objective):</strong> tiempo máximo aceptable para recuperar los datos. Ej: 4 horas.</li><li><strong>RPO (Recovery Point Objective):</strong> cantidad máxima de datos aceptable perder. Ej: 24 horas (último backup de hace 24h).</li></ul><p>Menor RTO/RPO = mayor costo. Hay que balancear según criticidad.</p>" },
        { titulo: "7.2 Backup completo (Full)", contenido: "<p>Copia <strong>todos los datos seleccionados</strong>:</p><ul style='padding-left:1.5rem;'><li><strong>Ventaja:</strong> recuperación rápida (un solo conjunto).</li><li><strong>Desventaja:</strong> lento, consume mucho espacio y tiempo.</li><li><strong>Frecuencia:</strong> semanal o mensual.</li><li><strong>Ejemplo:</strong> cada domingo a las 2 AM se hace backup completo.</li></ul><p>Base para backups incrementales y diferenciales.</p>" },
        { titulo: "7.3 Backup incremental", contenido: "<p>Copia <strong>solo los datos cambiados desde el último backup</strong> (cualquier tipo):</p><ul style='padding-left:1.5rem;'><li><strong>Ventaja:</strong> rápido, poco espacio.</li><li><strong>Desventaja:</strong> recuperación lenta (necesita full + todos los incrementales).</li><li><strong>Frecuencia:</strong> diario o varias veces al día.</li><li><strong>Ejemplo:</strong> Lun-Sáb incremental, Dom full.</li></ul><p>Si falla el miércoles, necesitas: full del domingo + incremental de lunes + martes + miércoles.</p>" },
        { titulo: "7.4 Backup diferencial", contenido: "<p>Copia <strong>todos los datos cambiados desde el último backup completo</strong>:</p><ul style='padding-left:1.5rem;'><li><strong>Ventaja:</strong> recuperación más rápida que incremental (full + último diferencial).</li><li><strong>Desventaja:</strong> más espacio que incremental (crece cada día).</li><li><strong>Frecuencia:</strong> diario.</li><li><strong>Ejemplo:</strong> Lun full, Mar-Sáb diferencial.</li></ul><p>Si falla el viernes, necesitas: full del lunes + diferencial del jueves (el más reciente).</p>" },
        { titulo: "7.5 Comparación y elección", contenido: "<p>Criterios para elegir:</p><ul style='padding-left:1.5rem;'><li><strong>Backup completo:</strong> cuando el tiempo de recuperación es crítico y hay espacio/tiempo suficiente.</li><li><strong>Incremental:</strong> cuando el espacio es limitado y se puede tolerar recuperación más lenta.</li><li><strong>Diferencial:</strong> balance entre espacio y tiempo de recuperación.</li></ul><p>Estrategia común: <strong>full semanal + incremental diario</strong> o <strong>full mensual + diferencial diario</strong>.</p>" },
        { titulo: "7.6 Backup 3-2-1", contenido: "<p>La <strong>regla de oro</strong> del backup:</p><ul style='padding-left:1.5rem;'><li><strong>3 copias</strong> de los datos (original + 2 respaldos).</li><li><strong>2 medios diferentes</strong> (disco local + nube, o disco + cinta).</li><li><strong>1 copia fuera del sitio</strong> (nube, otra oficina, banco).</li></ul><p>Protege contra: fallo de hardware, robo, incendio, ransomware, desastre natural.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Automatizable", explicacion: "Se puede programar para ejecutarse solo." },
      { titulo: "Verificable", explicacion: "Se debe probar la restauración periódicamente." },
      { titulo: "Cifrado", explicacion: "Protección de datos sensibles en el backup." },
      { titulo: "Compresión", explicacion: "Reduce espacio de almacenamiento." },
      { titulo: "Deduplicación", explicacion: "Elimina datos repetidos para ahorrar espacio." },
      { titulo: "Retención", explicacion: "Política de cuánto tiempo conservar backups." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección", explicacion: "Última línea de defensa contra pérdida." },
        { titulo: "Recuperación", explicacion: "Permite volver a estado anterior." },
        { titulo: "Cumplimiento", explicacion: "Requisito legal en muchas industrias." },
        { titulo: "Tranquilidad", explicacion: "Saber que los datos están seguros." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Almacenamiento adicional requerido." },
        { titulo: "Tiempo", explicacion: "Backups completos pueden ser lentos." },
        { titulo: "Complejidad", explicacion: "Diseñar estrategia requiere conocimiento." },
        { titulo: "Mantenimiento", explicacion: "Verificación y pruebas periódicas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de backup comparados",
      columnas: ["Tipo", "Espacio", "Tiempo backup", "Tiempo recuperación", "Complejidad"],
      filas: [
        ["Completo", "Alto", "Lento", "Rápido", "Baja"],
        ["Incremental", "Bajo", "Rápido", "Lento", "Alta"],
        ["Diferencial", "Medio", "Medio", "Medio", "Media"],
        ["Espejo", "Alto (x2)", "Rápido", "Inmediato", "Baja"],
        ["Snapshot", "Variable", "Instantáneo", "Rápido", "Media"]
      ]
    },
    videos: [
      { titulo: "Tipos de backup: completo, incremental, diferencial", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v7_1", duracion: "15:30" },
      { titulo: "Estrategia de backup 3-2-1", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v7_2", duracion: "12:45" },
      { titulo: "RTO y RPO: métricas de backup", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v7_3", duracion: "11:20" },
      { titulo: "Herramientas de backup en Windows y Linux", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v7_4", duracion: "16:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-001-2do-t2-8", modulo: "esp-001", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Estrategias de respaldo: regla 3-2-1, rotación de medios",
    introduccion: "Tener backups no es suficiente: necesitas una ESTRATEGIA que garantice que los datos se recuperen cuando sea necesario. La regla 3-2-1 es el estándar de la industria, y la rotación de medios (esquemas como Torre de Hanoi o GFS) optimiza el uso de cintas o discos. Como técnico, debes diseñar e implementar estas estrategias.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 23% de las empresas que sufren un desastre sin backup cierran inmediatamente, y el 43% no vuelve a abrir. De las que tienen backup, el 96% se recupera completamente. La diferencia entre cerrar y sobrevivir es una estrategia de respaldo bien diseñada." },
    paraQueSirve: "• Diseñar estrategias de respaldo robustas\n• Implementar la regla 3-2-1\n• Configurar rotación de medios (GFS, Torre de Hanoi)\n• Automatizar backups con programación\n• Verificar integridad de respaldos\n• Prepararte para administración empresarial",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 La regla 3-2-1", contenido: "<p>El estándar de oro en backup:</p><ul style='padding-left:1.5rem;'><li><strong>3 copias</strong> de los datos: 1 original + 2 respaldos.</li><li><strong>2 medios diferentes</strong>: ej. disco local + cinta, o disco + nube.</li><li><strong>1 copia fuera del sitio</strong>: nube, otra oficina, caja fuerte.</li></ul><p>Protege contra: fallo de hardware, robo, incendio, inundación, ransomware, error humano.</p><p>Variante moderna <strong>3-2-1-1-0</strong>: +1 copia offline/inmutable +0 errores en verificación.</p>" },
        { titulo: "8.2 Medios de almacenamiento para backup", contenido: "<p>Opciones disponibles:</p><ul style='padding-left:1.5rem;'><li><strong>Disco duro externo:</strong> rápido, económico, portátil. Riesgo: fallo mecánico.</li><li><strong>NAS (Network Attached Storage):</strong> almacenamiento en red, RAID integrado.</li><li><strong>Cintas (LTO):</strong> largo plazo, muy económico por GB, offline. Lectura secuencial lenta.</li><li><strong>Nube:</strong> accesible desde cualquier lugar, escalable. Costo recurrente, depende de internet.</li><li><strong>Discos ópticos (M-Disc):</strong> larga duración (100+ años), baja capacidad.</li></ul>" },
        { titulo: "8.3 Esquema GFS (Grandfather-Father-Son)", contenido: "<p>Rotación clásica de medios:</p><ul style='padding-left:1.5rem;'><li><strong>Hijo (Son):</strong> backup diario, se reutiliza cada semana.</li><li><strong>Padre (Father):</strong> backup semanal (ej. viernes), se reutiliza cada mes.</li><li><strong>Abuelo (Grandfather):</strong> backup mensual (ej. último viernes), se conserva 1 año.</li></ul><p>Ventaja: múltiples puntos de recuperación. Desventaja: requiere muchos medios.</p>" },
        { titulo: "8.4 Torre de Hanoi (Hanoi Tower)", contenido: "<p>Esquema de rotación más eficiente que GFS:</p><ul style='padding-left:1.5rem;'><li>Usa secuencia recursiva para maximizar retención con menos medios.</li><li>Ejemplo con 5 cintas: A, B, A, C, A, B, A, D, A, B, A, C, A, B, A, E...</li><li>Permite recuperar datos de hace días, semanas o meses con menos cintas que GFS.</li></ul><p>Complejo de implementar manualmente, pero software de backup lo automatiza.</p>" },
        { titulo: "8.5 Backups inmutables", contenido: "<p>Protección contra <strong>ransomware</strong>:</p><ul style='padding-left:1.5rem;'><li><strong>Inmutable:</strong> una vez escrito, no se puede modificar ni borrar hasta que expire el período de retención.</li><li><strong>Implementación:</strong> almacenamiento WORM (Write Once Read Many), S3 Object Lock en AWS, repositorios hardened en Veeam.</li><li><strong>Aislado:</strong> copia offline o en red separada (air-gapped).</li></ul><p>Esencial contra ransomware moderno que busca y cifra backups.</p>" },
        { titulo: "8.6 Verificación y pruebas de restauración", contenido: "<p>Un backup no verificado es como no tener backup:</p><ul style='padding-left:1.5rem;'><li><strong>Verificación automática:</strong> checksums, hashes para detectar corrupción.</li><li><strong>Pruebas de restauración:</strong> periódicamente (trimestral) restaurar archivos aleatorios.</li><li><strong>Documentación:</strong> procedimiento de restauración escrito y probado.</li><li><strong>Simulacros:</strong> ejercicio anual de recuperación ante desastres completo.</li></ul><p>Regla: <strong>si no has probado la restauración, no tienes backup</strong>.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Automatizable", explicacion: "Programación de backups sin intervención." },
      { titulo: "Verificable", explicacion: "Checksums y pruebas de restauración." },
      { titulo: "Escalable", explicacion: "Crece con las necesidades." },
      { titulo: "Seguro", explicacion: "Cifrado y copias inmutables." },
      { titulo: "Documentado", explicacion: "Procedimientos escritos y probados." },
      { titulo: "Probado", explicacion: "Simulacros periódicos de recuperación." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección múltiple", explicacion: "Diferentes capas de seguridad." },
        { titulo: "Recuperación garantizada", explicacion: "Pruebas aseguran que funciona." },
        { titulo: "Cumplimiento", explicacion: "Satisface requisitos legales." },
        { titulo: "Tranquilidad", explicacion: "Saber que los datos están seguros." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Múltiples medios y ubicaciones." },
        { titulo: "Complejidad", explicacion: "Diseñar e implementar requiere expertise." },
        { titulo: "Mantenimiento", explicacion: "Rotación, verificación, pruebas." },
        { titulo: "Tiempo", explicacion: "Backups y pruebas consumen tiempo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Esquemas de rotación de backups",
      columnas: ["Esquema", "Medios necesarios", "Retención", "Complejidad", "Uso típico"],
      filas: [
        ["GFS", "Alto (20-30)", "1 año+", "Baja", "Empresas tradicionales"],
        ["Torre de Hanoi", "Medio (5-10)", "Variable", "Alta", "Optimización de medios"],
        ["3-2-1", "3+ medios", "Según política", "Media", "Estándar de industria"],
        ["3-2-1-1-0", "4+ medios", "Según política", "Alta", "Protección ransomware"],
        ["Continuo (CDP)", "Alto", "Cada cambio", "Muy alta", "Datos críticos"]
      ]
    },
    videos: [
      { titulo: "Regla 3-2-1 de backup explicada", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v8_1", duracion: "13:30" },
      { titulo: "Esquema GFS vs. Torre de Hanoi", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v8_2", duracion: "16:45" },
      { titulo: "Backups inmutables contra ransomware", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v8_3", duracion: "14:20" },
      { titulo: "Cómo probar la restauración de backups", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v8_4", duracion: "11:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-001-2do-t2-9", modulo: "esp-001", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Recuperación de datos: herramientas y técnicas",
    introduccion: "A pesar de los backups, a veces se necesita recuperar datos de discos dañados, borrados accidentalmente o corruptos. La recuperación de datos es una disciplina especializada que combina software, hardware y conocimientos forenses. Como técnico, debes conocer las técnicas básicas y saber cuándo derivar a un especialista.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cuando 'borras' un archivo, no se elimina realmente: solo se marca el espacio como disponible. Hasta que se sobrescriba, el archivo es recuperable con software especializado. Por eso, ante pérdida de datos, LO PRIMERO es dejar de usar el disco inmediatamente." },
    paraQueSirve: "• Recuperar archivos borrados accidentalmente\n• Diagnosticar discos dañados\n• Usar herramientas de recuperación básicas\n• Saber cuándo derivar a un laboratorio especializado\n• Implementar prevención de pérdida de datos",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Tipos de pérdida de datos", contenido: "<p>Causas comunes:</p><ul style='padding-left:1.5rem;'><li><strong>Lógico:</strong> borrado accidental, formateo, corrupción de sistema de archivos, virus.</li><li><strong>Físico:</strong> fallo mecánico (HDD), daño electrónico, golpes, agua, fuego.</li><li><strong>Humano:</strong> error del usuario, sabotaje interno.</li><li><strong>Natural:</strong> desastres (incendio, inundación, terremoto).</li></ul><p>Recuperación lógica: software. Recuperación física: laboratorio especializado (sala limpia).</p>" },
        { titulo: "9.2 Primeros auxilios ante pérdida de datos", contenido: "<p>Acciones inmediatas:</p><ol style='padding-left:1.5rem;'><li><strong>NO usar el disco afectado</strong> (evita sobrescritura).</li><li><strong>NO instalar software de recuperación en el mismo disco</strong>.</li><li><strong>Documentar</strong> qué pasó (qué se borró, cuándo, cómo).</li><li><strong>Evaluar</strong> si es recuperación lógica o física.</li><li><strong>Si es físico:</strong> apagar inmediatamente y derivar a laboratorio.</li><li><strong>Si es lógico:</strong> crear imagen del disco antes de intentar recuperación.</li></ol>" },
        { titulo: "9.3 Crear imagen de disco", contenido: "<p>Copia bit-a-bit del disco para trabajar sobre ella:</p><ul style='padding-left:1.5rem;'><li><strong>Linux:</strong> <code>dd if=/dev/sda of=/ruta/imagen.img bs=4M status=progress</code></li><li><strong>Windows:</strong> FTK Imager, dd for Windows, HDD Raw Copy Tool.</li><li><strong>Mac:</strong> <code>dd</code> o Disk Utility > Nueva imagen.</li></ul><p>Trabajar siempre sobre la imagen, nunca sobre el disco original.</p>" },
        { titulo: "9.4 Herramientas de recuperación de software", contenido: "<p>Software popular para recuperación lógica:</p><ul style='padding-left:1.5rem;'><li><strong>TestDisk:</strong> gratuito, recupera particiones perdidas, repara boot sector.</li><li><strong>PhotoRec:</strong> gratuito, recupera archivos por firma (carving), sin importar sistema de archivos.</li><li><strong>Recuva:</strong> gratuito (Windows), fácil de usar, para archivos borrados recientes.</li><li><strong>EaseUS Data Recovery:</strong> pago, interfaz amigable, buena tasa de éxito.</li><li><strong>R-Studio:</strong> pago, profesional, soporta RAID y sistemas de archivos complejos.</li><li><strong>dmde:</strong> gratuito/pago, muy potente para casos complejos.</li></ul>" },
        { titulo: "9.5 Técnicas de recuperación", contenido: "<p>Métodos comunes:</p><ul style='padding-left:1.5rem;'><li><strong>File carving:</strong> busca firmas de archivos (headers) sin depender del sistema de archivos. PhotoRec usa esta técnica.</li><li><strong>Recuperación de tabla de archivos:</strong> reconstruye FAT, MFT (NTFS), inodos (ext4).</li><li><strong>Recuperación de particiones:</strong> TestDisk escanea el disco buscando firmas de particiones.</li><li><strong>Análisis forense:</strong> técnicas avanzadas para investigación legal.</li></ul>" },
        { titulo: "9.6 Cuándo derivar a un laboratorio", contenido: "<p>Señales de que necesitas ayuda profesional:</p><ul style='padding-left:1.5rem;'><li>El disco hace <strong>ruidos extraños</strong> (clic, raspado).</li><li>No es <strong>detectado</strong> por la BIOS/UEFI.</li><li><strong>Cayó</strong> o sufrió golpe físico.</li><li>Estuvo expuesto a <strong>agua o fuego</strong>.</li><li>Datos <strong>críticos</strong> que no puedes arriesgar.</li></ul><p>Laboratorios tienen <strong>salas limpias</strong> (clase 100) para abrir discos sin contaminar. Costo: $300-$3000 USD según complejidad.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Urgente", explicacion: "Requiere acción inmediata para maximizar éxito." },
      { titulo: "Delicada", explicacion: "Manipulación cuidadosa para no empeorar." },
      { titulo: "Técnica", explicacion: "Requiere conocimiento especializado." },
      { titulo: "Costosa", explicacion: "Laboratorios profesionales son caros." },
      { titulo: "No garantizada", explicacion: "Éxito depende del tipo y grado de daño." },
      { titulo: "Preventiva", explicacion: "Mejor prevención (backups) que recuperación." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Última esperanza", explicacion: "Puede salvar datos críticos." },
        { titulo: "Forense", explicacion: "Útil en investigaciones legales." },
        { titulo: "Aprendizaje", explicacion: "Enseña importancia de backups." },
        { titulo: "Herramientas gratuitas", explicacion: "TestDisk y PhotoRec son poderosos y gratis." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Laboratorios profesionales son caros." },
        { titulo: "Tiempo", explicacion: "Recuperación puede tardar días o semanas." },
        { titulo: "No garantizada", explicacion: "Éxito no siempre asegurado." },
        { titulo: "Estrés", explicacion: "Situación de alta presión." }
      ]
    },
    cuadroComparativo: {
      titulo: "Recuperación lógica vs. física",
      columnas: ["Aspecto", "Recuperación lógica", "Recuperación física"],
      filas: [
        ["Causa", "Borrado, corrupción, virus", "Fallo mecánico, daño electrónico"],
        ["Herramientas", "Software (TestDisk, Recuva)", "Sala limpia, microscopio"],
        ["Costo", "Gratis a $200", "$300 a $3000+"],
        ["Tiempo", "Horas a días", "Días a semanas"],
        ["Éxito", "Alto si no se sobrescribe", "Variable según daño"],
        ["Quién lo hace", "Técnico con software", "Laboratorio especializado"]
      ]
    },
    videos: [
      { titulo: "Recuperación de datos con TestDisk y PhotoRec", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v9_1", duracion: "20:30" },
      { titulo: "Recuva: recuperar archivos borrados en Windows", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v9_2", duracion: "12:45" },
      { titulo: "Crear imagen de disco con dd", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v9_3", duracion: "15:20" },
      { titulo: "Cuándo acudir a un laboratorio de recuperación", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v9_4", duracion: "11:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-001-2do-t2-10", modulo: "esp-001", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Almacenamiento en la nube: OneDrive, Google Drive, Nextcloud, sincronización",
    introduccion: "La nube ha revolucionado el almacenamiento: acceso desde cualquier lugar, sincronización automática, colaboración en tiempo real y respaldos off-site. Servicios como OneDrive, Google Drive y Dropbox son populares para usuarios, mientras que Nextcloud y ownCloud ofrecen soluciones privadas para empresas. Como técnico, debes entender estas tecnologías para asesorar a clientes.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 94% de las empresas usan servicios en la nube de alguna forma (Flexera 2023). Sin embargo, el 68% ha sufrido una brecha de datos en la nube. La seguridad en la nube es responsabilidad compartida: el proveedor protege la infraestructura, tú proteges tus datos y accesos." },
    paraQueSirve: "• Configurar servicios de almacenamiento en la nube\n• Sincronizar archivos entre dispositivos\n• Compartir archivos de forma segura\n• Implementar soluciones cloud para empresas\n• Entender seguridad y privacidad en la nube",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 ¿Qué es el almacenamiento en la nube?", contenido: "<p>Servicio que almacena datos en servidores remotos accesibles por internet:</p><ul style='padding-left:1.5rem;'><li><strong>Ventajas:</strong> acceso desde cualquier lugar, sincronización automática, colaboración, respaldo off-site, escalabilidad.</li><li><strong>Desventajas:</strong> depende de internet, costos recurrentes, privacidad (datos en servidores de terceros), seguridad (responsabilidad compartida).</li></ul><p>Modelos: <strong>IaaS</strong> (infraestructura), <strong>PaaS</strong> (plataforma), <strong>SaaS</strong> (software, ej. Google Drive).</p>" },
        { titulo: "10.2 OneDrive (Microsoft)", contenido: "<p>Integrado con Windows y Microsoft 365:</p><ul style='padding-left:1.5rem;'><li><strong>Gratis:</strong> 5 GB.</li><li><strong>Microsoft 365 Personal:</strong> 1 TB + Office.</li><li><strong>Microsoft 365 Familia:</strong> 6 TB (1 TB x 6 usuarios).</li><li><strong>Integración:</strong> Windows 10/11 nativo, Office online.</li><li><strong>Funciones:</strong> Files On-Demand (archivos bajo demanda), Personal Vault (bóveda personal), versión de archivos.</li></ul><p>Ideal para usuarios de ecosistema Microsoft.</p>" },
        { titulo: "10.3 Google Drive", contenido: "<p>Integrado con Google Workspace:</p><ul style='padding-left:1.5rem;'><li><strong>Gratis:</strong> 15 GB (compartido con Gmail y Photos).</li><li><strong>Google One:</strong> 100 GB, 200 GB, 2 TB, 10 TB, 20 TB, 30 TB.</li><li><strong>Integración:</strong> Google Docs, Sheets, Slides (colaboración en tiempo real).</li><li><strong>Funciones:</strong> búsqueda inteligente, ML para organización, compartir granular.</li></ul><p>Ideal para colaboración y ecosistema Google.</p>" },
        { titulo: "10.4 Dropbox", contenido: "<p>Pionero del almacenamiento en la nube:</p><ul style='padding-left:1.5rem;'><li><strong>Gratis:</strong> 2 GB (poco).</li><li><strong>Plus:</strong> 2 TB.</li><li><strong>Family:</strong> 2 TB para 6 usuarios.</li><li><strong>Business:</strong> 3 TB+ por usuario.</li><li><strong>Funciones:</strong> sincronización selectiva, Smart Sync, integración con muchas apps.</li></ul><p>Ideal para profesionales y equipos que necesitan sincronización confiable.</p>" },
        { titulo: "10.5 Nextcloud (solución privada)", contenido: "<p>Alternativa <strong>autohospedada</strong> y de código abierto:</p><ul style='padding-left:1.5rem;'><li><strong>Control total:</strong> tus datos en tu servidor.</li><li><strong>Privacidad:</strong> sin terceros (GDPR compliant).</li><li><strong>Funciones:</strong> archivos, calendario, contactos, videollamadas, Office online (Collabora).</li><li><strong>Requisitos:</strong> servidor propio (VPS, NAS, servidor local).</li><li><strong>Costo:</strong> software gratis, pero necesitas hardware/hosting.</li></ul><p>Ideal para empresas que necesitan control total y privacidad.</p>" },
        { titulo: "10.6 Sincronización y colaboración", contenido: "<p>Conceptos clave:</p><ul style='padding-left:1.5rem;'><li><strong>Sincronización bidireccional:</strong> cambios en cualquier dispositivo se reflejan en todos.</li><li><strong>Sincronización selectiva:</strong> elegir qué carpetas sincronizar localmente.</li><li><strong>Archivos bajo demanda:</strong> ver todos los archivos sin descargarlos hasta abrirlos.</li><li><strong>Colaboración en tiempo real:</strong> múltiples usuarios editando el mismo documento.</li><li><strong>Control de versiones:</strong> historial de cambios, restaurar versiones anteriores.</li><li><strong>Compartir:</strong> enlaces públicos, permisos (ver, comentar, editar), caducidad.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Accesible", explicacion: "Desde cualquier lugar con internet." },
      { titulo: "Sincronizado", explicacion: "Cambios se reflejan en todos los dispositivos." },
      { titulo: "Colaborativo", explicacion: "Múltiples usuarios trabajando juntos." },
      { titulo: "Escalable", explicacion: "Crece según necesidades." },
      { titulo: "Seguro", explicacion: "Cifrado en tránsito y en reposo." },
      { titulo: "Flexible", explicacion: "Múltiples proveedores y modelos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Accesibilidad", explicacion: "Datos disponibles desde cualquier lugar." },
        { titulo: "Colaboración", explicacion: "Trabajo en equipo en tiempo real." },
        { titulo: "Respaldo", explicacion: "Copia off-site automática." },
        { titulo: "Escalabilidad", explicacion: "Crece sin límites físicos." }
      ],
      desventajas: [
        { titulo: "Dependencia de internet", explicacion: "Sin conexión, no hay acceso." },
        { titulo: "Costo recurrente", explicacion: "Suscripciones mensuales/anuales." },
        { titulo: "Privacidad", explicacion: "Datos en servidores de terceros." },
        { titulo: "Seguridad", explicacion: "Responsabilidad compartida, riesgos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Servicios de almacenamiento en la nube",
      columnas: ["Servicio", "Gratis", "Pago inicial", "Integración", "Privacidad", "Uso ideal"],
      filas: [
        ["OneDrive", "5 GB", "1 TB ($7/mes)", "Microsoft 365", "Media", "Usuarios Windows/Office"],
        ["Google Drive", "15 GB", "100 GB ($2/mes)", "Google Workspace", "Media", "Colaboración, Android"],
        ["Dropbox", "2 GB", "2 TB ($12/mes)", "Muchas apps", "Media", "Profesionales, sincronización"],
        ["Nextcloud", "Ilimitado*", "Costo servidor", "Autohospedado", "Alta", "Empresas, privacidad"],
        ["iCloud", "5 GB", "50 GB ($1/mes)", "Apple", "Alta", "Usuarios Apple"]
      ]
    },
    videos: [
      { titulo: "OneDrive vs Google Drive vs Dropbox: comparación", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v10_1", duracion: "16:30" },
      { titulo: "Nextcloud: tu propia nube privada", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v10_2", duracion: "19:45" },
      { titulo: "Sincronización y colaboración en la nube", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v10_3", duracion: "13:20" },
      { titulo: "Seguridad en la nube: mejores prácticas", url: "https://www.youtube.com/watch?v=esp001_2do_t2_v10_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];