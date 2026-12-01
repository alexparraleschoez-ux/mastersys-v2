/**
 * ESP-001: Sistemas Operativos y Aplicaciones
 * Nivel: 1ero BTI | Trimestre 2
 * 10 temas de Instalación, Configuración y Mantenimiento Básico de Windows
 */

export const temasEsp001_1ero_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-001-1ero-t2-1", modulo: "esp-001", nivel: "1ero", trimestre: 2, unidad: 2,
    titulo: "Preparación del equipo antes de instalar Windows",
    introduccion: "Antes de instalar Windows, es fundamental preparar el equipo para evitar pérdida de datos, incompatibilidades y errores durante el proceso. Una buena preparación reduce el tiempo de instalación en un 50% y previene problemas futuros. Como técnico de soporte, esta es la fase más importante: un error aquí puede costar horas de trabajo y datos irrecuperables del cliente.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 70% de los problemas post-instalación de Windows se deben a una preparación incorrecta: respaldos faltantes, drivers incompatibles o hardware que no cumple los requisitos mínimos. Una checklist previa evita el 90% de estos problemas." },
    paraQueSirve: "• Evitar pérdida de datos del usuario durante la instalación\n• Verificar que el equipo cumple los requisitos de Windows 11\n• Identificar hardware incompatible antes de comenzar\n• Planificar el particionado del disco\n• Reducir el tiempo total de instalación",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Respaldo de datos del usuario", contenido: "<p>Antes de tocar cualquier disco, haz un <strong>respaldo completo</strong> de los datos importantes del usuario. Usa la <strong>regla 3-2-1</strong>: 3 copias, en 2 medios diferentes, con 1 copia fuera del sitio. Herramientas recomendadas: <strong>File History</strong> de Windows, <strong>OneDrive</strong>, disco externo USB, o servicios en la nube como Google Drive.</p><p>Carpetas críticas a respaldar: <code>C:\\Users\\[usuario]\\Documents</code>, <code>Desktop</code>, <code>Downloads</code>, <code>Pictures</code>, <code>Videos</code>, <code>Music</code>, y archivos de configuración de programas específicos (navegadores, correo, contabilidad).</p>" },
        { titulo: "1.2 Verificación de requisitos de hardware", contenido: "<p>Windows 11 tiene requisitos estrictos que Windows 10 no tenía:</p><ul style='padding-left:1.5rem;'><li><strong>CPU:</strong> 1 GHz o más rápido, 2+ núcleos, compatible con 64 bits.</li><li><strong>RAM:</strong> 4 GB mínimo (8 GB recomendado).</li><li><strong>Almacenamiento:</strong> 64 GB mínimo.</li><li><strong>Firmware:</strong> UEFI con Secure Boot.</li><li><strong>TPM:</strong> Versión 2.0 (Trusted Platform Module).</li><li><strong>GPU:</strong> Compatible con DirectX 12 o posterior con controlador WDDM 2.0.</li><li><strong>Pantalla:</strong> HD (720p), mayor a 9\" diagonal, 8 bits por canal de color.</li></ul><p>Usa la herramienta oficial <strong>PC Health Check</strong> de Microsoft para verificar automáticamente.</p>" },
        { titulo: "1.3 Inventario de hardware y drivers", contenido: "<p>Antes de formatear, anota el modelo exacto del equipo, motherboard, tarjeta de video, tarjeta de red y otros dispositivos críticos. Descarga los <strong>drivers más recientes</strong> desde el sitio del fabricante y guárdalos en un USB. Esto te salvará si Windows no detecta la red o el video después de instalar.</p>" },
        { titulo: "1.4 Lista de software instalado", contenido: "<p>Haz una lista del software que el usuario necesita: Office, antivirus, programas de contabilidad, navegadores, etc. Así podrás reinstalarlos rápidamente. Guarda también las <strong>claves de licencia</strong> de programas de pago.</p>" },
        { titulo: "1.5 Desconexión de periféricos innecesarios", contenido: "<p>Desconecta impresoras, scanners, cámaras, discos externos y otros dispositivos USB antes de instalar. Windows puede confundirse con múltiples dispositivos durante la instalación. Deja solo teclado, mouse y monitor conectados.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Preventiva", explicacion: "Evita problemas antes de que ocurran." },
      { titulo: "Metódica", explicacion: "Sigue una checklist paso a paso." },
      { titulo: "Documentada", explicacion: "Registra todo para referencia futura." },
      { titulo: "Segura", explicacion: "Protege los datos del usuario." },
      { titulo: "Eficiente", explicacion: "Reduce el tiempo total de instalación." },
      { titulo: "Profesional", explicacion: "Diferencia un técnico novato de uno experimentado." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad de datos", explicacion: "El usuario no pierde información valiosa." },
        { titulo: "Instalación limpia", explicacion: "Sin conflictos de hardware o software." },
        { titulo: "Menos soporte post-instalación", explicacion: "El equipo funciona bien desde el inicio." },
        { titulo: "Profesionalismo", explicacion: "El cliente confía en tu trabajo." }
      ],
      desventajas: [
        { titulo: "Tiempo inicial", explicacion: "La preparación toma 30-60 minutos." },
        { titulo: "Espacio de almacenamiento", explicacion: "Necesitas disco externo o nube para respaldos." },
        { titulo: "Dependencia del usuario", explicacion: "A veces el usuario no coopera con el respaldo." },
        { titulo: "Complejidad", explicacion: "Requiere conocimiento de hardware y software." }
      ]
    },
    cuadroComparativo: {
      titulo: "Con preparación vs. Sin preparación",
      columnas: ["Aspecto", "Con preparación", "Sin preparación"],
      filas: [
        ["Datos del usuario", "Seguros en respaldo", "En riesgo de pérdida total"],
        ["Tiempo de instalación", "2-3 horas", "4-8 horas (con problemas)"],
        ["Drivers", "Listos en USB", "Búsqueda improvisada"],
        ["Software", "Lista organizada", "Olvidos y reinstalaciones"],
        ["Satisfacción del cliente", "Alta", "Baja"]
      ]
    },
    videos: [
      { titulo: "Checklist antes de formatear una PC", url: "https://www.youtube.com/watch?v=esp001_t2_v1_1", duracion: "12:30" },
      { titulo: "Cómo hacer respaldo completo de Windows", url: "https://www.youtube.com/watch?v=esp001_t2_v1_2", duracion: "15:45" },
      { titulo: "PC Health Check: verificar requisitos de Windows 11", url: "https://www.youtube.com/watch?v=esp001_t2_v1_3", duracion: "08:20" },
      { titulo: "Inventario de hardware con Speccy", url: "https://www.youtube.com/watch?v=esp001_t2_v1_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-001-1ero-t2-2", modulo: "esp-001", nivel: "1ero", trimestre: 2, unidad: 2,
    titulo: "Creación de USB booteable con Media Creation Tool y Rufus",
    introduccion: "Un USB booteable es la llave que abre la puerta a la instalación de Windows. Sin él, no puedes instalar el sistema operativo desde cero. Aprender a crearlo con las herramientas oficiales de Microsoft (Media Creation Tool) y con Rufus (para opciones avanzadas) es una habilidad esencial para cualquier técnico de soporte.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Antes de los USB, Windows se instalaba desde 30-40 disquetes de 1.44 MB. ¡Imagina cambiar 40 discos durante la instalación! Hoy un solo USB de 8 GB contiene todo el sistema operativo." },
    paraQueSirve: "• Crear medios de instalación de Windows desde cero\n• Reparar equipos con Windows dañado\n• Instalar Windows en equipos nuevos sin SO\n• Tener un USB de rescate siempre disponible\n• Dominar herramientas profesionales como Rufus",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Requisitos del USB", contenido: "<p>Necesitas un pendrive USB de <strong>mínimo 8 GB</strong> (recomendado 16 GB o más). El proceso <strong>borrará todo</strong> el contenido del USB, así que respalda lo que tenga antes. USB 3.0 es recomendado por velocidad, pero USB 2.0 funciona.</p>" },
        { titulo: "2.2 Media Creation Tool (oficial de Microsoft)", contenido: "<p>Es la herramienta oficial y más sencilla. Pasos:</p><ol style='padding-left:1.5rem;'><li>Descarga desde <strong>microsoft.com/software-download/windows11</strong>.</li><li>Ejecuta <code>MediaCreationTool.exe</code> como administrador.</li><li>Acepta los términos de licencia.</li><li>Selecciona <strong>'Crear medios de instalación'</strong>.</li><li>Elige idioma, edición y arquitectura (64 bits recomendado).</li><li>Selecciona <strong>'Unidad flash USB'</strong>.</li><li>Selecciona tu USB y espera 10-30 minutos.</li></ol>" },
        { titulo: "2.3 Rufus (opciones avanzadas)", contenido: "<p><strong>Rufus</strong> es una herramienta gratuita y portable que ofrece más control:</p><ul style='padding-left:1.5rem;'><li>Permite crear USB de Windows 11 <strong>sin requisitos de TPM 2.0</strong> (útil para equipos viejos).</li><li>Permite crear USB con <strong>Windows To Go</strong> (Windows portable).</li><li>Soporta imágenes ISO descargadas por separado.</li><li>Permite elegir entre <strong>GPT/UEFI</strong> o <strong>MBR/BIOS</strong>.</li></ul><p>Descarga desde <strong>rufus.ie</strong>, selecciona la ISO, elige GPT para UEFI, y haz clic en INICIAR.</p>" },
        { titulo: "2.4 Descargar ISO oficial de Windows", contenido: "<p>Si prefieres descargar la ISO primero (para tenerla como respaldo), ve a la página oficial de Microsoft, selecciona la edición y descarga el archivo <code>.iso</code>. Luego usa Rufus para grabarla en el USB.</p>" },
        { titulo: "2.5 Verificación del USB booteable", contenido: "<p>Para verificar que el USB funciona: reinicia el equipo, entra a BIOS/UEFI (F2, Supr, F12), selecciona el USB como primer dispositivo de arranque, y deberías ver la pantalla de instalación de Windows. Si no arranca, el USB no está bien creado.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Portable", explicacion: "Lleva el instalador a cualquier equipo." },
      { titulo: "Reutilizable", explicacion: "Puedes regrabar el USB múltiples veces." },
      { titulo: "Rápido", explicacion: "USB 3.0 instala más rápido que DVD." },
      { titulo: "Confiable", explicacion: "Menos errores que DVD o red." },
      { titulo: "Versátil", explicacion: "Sirve para instalación, reparación y rescate." },
      { titulo: "Oficial", explicacion: "Herramientas de Microsoft garantizan autenticidad." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Velocidad", explicacion: "USB 3.0 es 10x más rápido que DVD." },
        { titulo: "Capacidad", explicacion: "8 GB o más, suficiente para Windows y drivers." },
        { titulo: "Reutilización", explicacion: "Puedes regrabarlo cuantas veces necesites." },
        { titulo: "Portabilidad", explicacion: "Cabe en el bolsillo, siempre disponible." }
      ],
      desventajas: [
        { titulo: "Se borra todo", explicacion: "El USB queda formateado." },
        { titulo: "Depende del hardware", explicacion: "Algunos equipos viejos no arrancan desde USB." },
        { titulo: "Tiempo de creación", explicacion: "10-30 minutos según velocidad del USB." },
        { titulo: "Costo inicial", explicacion: "Necesitas comprar un USB de 8+ GB." }
      ]
    },
    cuadroComparativo: {
      titulo: "Media Creation Tool vs. Rufus",
      columnas: ["Característica", "Media Creation Tool", "Rufus"],
      filas: [
        ["Origen", "Oficial de Microsoft", "Terceros (gratuito)"],
        ["Facilidad", "Muy fácil, guiado", "Requiere ISO previa"],
        ["Opciones avanzadas", "Limitadas", "Muchas (TPM, GPT/MBR)"],
        ["Bypass TPM 2.0", "No", "Sí"],
        ["Velocidad", "Media", "Rápida"],
        ["Uso recomendado", "Usuarios normales", "Técnicos avanzados"]
      ]
    },
    videos: [
      { titulo: "Crear USB booteable con Media Creation Tool", url: "https://www.youtube.com/watch?v=esp001_t2_v2_1", duracion: "10:30" },
      { titulo: "Rufus: opciones avanzadas para Windows 11", url: "https://www.youtube.com/watch?v=esp001_t2_v2_2", duracion: "14:20" },
      { titulo: "Descargar ISO oficial de Windows 11", url: "https://www.youtube.com/watch?v=esp001_t2_v2_3", duracion: "08:45" },
      { titulo: "Verificar que el USB bootea correctamente", url: "https://www.youtube.com/watch?v=esp001_t2_v2_4", duracion: "07:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-001-1ero-t2-3", modulo: "esp-001", nivel: "1ero", trimestre: 2, unidad: 2,
    titulo: "Configuración de BIOS/UEFI y Secure Boot",
    introduccion: "La BIOS (Basic Input/Output System) y su evolución moderna, la UEFI (Unified Extensible Firmware Interface), son el primer software que se ejecuta al encender la computadora. Configurarlas correctamente es esencial para arrancar desde USB, habilitar Secure Boot y garantizar una instalación segura de Windows 11.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La BIOS original fue creada por IBM en 1981 y tenía solo 8 KB. La UEFI moderna puede tener más de 32 MB y soporta ratón, red, interfaces gráficas y arranque seguro. ¡Una evolución de 40 años!" },
    paraQueSirve: "• Acceder a la configuración del firmware del equipo\n• Cambiar el orden de arranque para instalar desde USB\n• Habilitar Secure Boot para Windows 11\n• Activar/desactivar TPM 2.0\n• Diagnosticar problemas de hardware desde el firmware",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Diferencias entre BIOS y UEFI", contenido: "<p><strong>BIOS</strong> (Legacy): antigua, interfaz de texto, solo teclado, límite de particiones MBR (2.2 TB), arranque más lento.</p><p><strong>UEFI</strong> (moderna): interfaz gráfica, soporta mouse, particiones GPT (hasta 9.4 ZB), arranque rápido, Secure Boot, red integrada.</p><p>Windows 11 <strong>requiere UEFI</strong>, no funciona con BIOS Legacy.</p>" },
        { titulo: "3.2 Cómo entrar a BIOS/UEFI", contenido: "<p>Al encender el equipo, presiona repetidamente la tecla correspondiente antes de que cargue Windows:</p><ul style='padding-left:1.5rem;'><li><strong>Dell, Lenovo, Acer:</strong> F2 o Supr (Del)</li><li><strong>HP:</strong> F10 o Esc</li><li><strong>ASUS:</strong> F2 o Supr</li><li><strong>MSI:</strong> Supr (Del)</li><li><strong>Toshiba:</strong> F2 o F12</li></ul><p>En Windows 10/11 también puedes entrar desde <strong>Configuración > Recuperación > Inicio avanzado > Solucionar problemas > Opciones avanzadas > Configuración de firmware UEFI</strong>.</p>" },
        { titulo: "3.3 Orden de arranque (Boot Order)", contenido: "<p>Dentro de BIOS/UEFI, busca la pestaña <strong>Boot</strong> o <strong>Arranque</strong>. Cambia el orden para que el <strong>USB</strong> sea el primer dispositivo. Guarda con <strong>F10</strong> y reinicia. El equipo arrancará desde el USB de instalación.</p>" },
        { titulo: "3.4 Secure Boot", contenido: "<p><strong>Secure Boot</strong> es una función de UEFI que solo permite arrancar sistemas operativos firmados digitalmente. Windows 11 lo requiere activado. Está en la pestaña <strong>Security</strong> o <strong>Boot</strong> de la UEFI. Actívalo si está desactivado.</p>" },
        { titulo: "3.5 TPM 2.0 (Trusted Platform Module)", contenido: "<p>El <strong>TPM 2.0</strong> es un chip de seguridad que almacena claves de cifrado. Windows 11 lo requiere. En la UEFI, busca <strong>Security > TPM</strong> o <strong>PTT</strong> (Intel) / <strong>fTPM</strong> (AMD) y actívalo. Si no existe en el equipo, necesitarás un módulo TPM físico o usar Rufus para bypass.</p>" },
        { titulo: "3.6 Modo Legacy vs. UEFI", contenido: "<p>Algunas UEFI permiten arrancar en modo <strong>Legacy (CSM)</strong> para compatibilidad con sistemas antiguos. Para Windows 11, debes usar <strong>UEFI puro</strong> (sin CSM). Desactiva CSM/Legacy si está activado.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Primer software en ejecutarse", explicacion: "Antes que el SO, la UEFI inicia el hardware." },
      { titulo: "Independiente del SO", explicacion: "Funciona aunque no haya Windows instalado." },
      { titulo: "Configurable", explicacion: "Permite ajustar hardware a bajo nivel." },
      { titulo: "Seguridad", explicacion: "Secure Boot y TPM protegen el arranque." },
      { titulo: "Diagnóstico", explicacion: "Muestra información de hardware y temperaturas." },
      { titulo: "Actualizable", explicacion: "El firmware puede actualizarse (flashing)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control total del hardware", explicacion: "Configuras cada aspecto del arranque." },
        { titulo: "Seguridad mejorada", explicacion: "Secure Boot y TPM previenen malware de arranque." },
        { titulo: "Arranque rápido", explicacion: "UEFI es más rápido que BIOS Legacy." },
        { titulo: "Soporte de discos grandes", explicacion: "GPT soporta discos de más de 2.2 TB." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Interfaz confusa para principiantes." },
        { titulo: "Riesgo de brick", explicacion: "Actualizar mal el firmware daña el equipo." },
        { titulo: "Variedad de interfaces", explicacion: "Cada fabricante tiene su propia UEFI." },
        { titulo: "Incompatibilidad Legacy", explicacion: "SO antiguos no arrancan en UEFI puro." }
      ]
    },
    cuadroComparativo: {
      titulo: "BIOS Legacy vs. UEFI",
      columnas: ["Característica", "BIOS Legacy", "UEFI"],
      filas: [
        ["Interfaz", "Texto, solo teclado", "Gráfica, soporta mouse"],
        ["Particiones", "MBR (máx 2.2 TB)", "GPT (hasta 9.4 ZB)"],
        ["Arranque", "Lento", "Rápido"],
        ["Seguridad", "Básica", "Secure Boot + TPM"],
        ["SO soportados", "Windows XP, 7, Linux viejo", "Windows 8, 10, 11, Linux moderno"],
        ["Actualización", "Difícil y riesgosa", "Más segura y sencilla"]
      ]
    },
    videos: [
      { titulo: "Cómo entrar a BIOS/UEFI en cualquier PC", url: "https://www.youtube.com/watch?v=esp001_t2_v3_1", duracion: "09:30" },
      { titulo: "Configurar orden de arranque para USB", url: "https://www.youtube.com/watch?v=esp001_t2_v3_2", duracion: "11:45" },
      { titulo: "Activar Secure Boot y TPM 2.0", url: "https://www.youtube.com/watch?v=esp001_t2_v3_3", duracion: "13:20" },
      { titulo: "Diferencias entre BIOS y UEFI explicadas", url: "https://www.youtube.com/watch?v=esp001_t2_v3_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-001-1ero-t2-4", modulo: "esp-001", nivel: "1ero", trimestre: 2, unidad: 2,
    titulo: "Proceso de instalación de Windows 11 paso a paso",
    introduccion: "Llegó el momento de la verdad: instalar Windows 11 desde cero. Este proceso, bien ejecutado, toma entre 20 y 40 minutos. Como técnico, debes dominarlo de memoria para hacerlo con los ojos cerrados (metafóricamente). Cada paso tiene su propósito y saltarse uno puede causar problemas graves.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Windows 11 tiene más de 50 GB de archivos de instalación comprimidos. Durante la instalación, se descomprimen, copian y configuran más de 200,000 archivos individuales en el disco." },
    paraQueSirve: "• Instalar Windows 11 desde cero en cualquier equipo compatible\n• Realizar instalaciones limpias (clean install)\n• Recuperar equipos con Windows dañado\n• Preparar equipos nuevos para el usuario\n• Dominar el flujo completo de instalación",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Arrancar desde el USB", contenido: "<p>Con el USB booteable conectado, reinicia el equipo y presiona la tecla de Boot Menu (F12, F9, Esc según fabricante). Selecciona el USB con UEFI. Deberías ver la pantalla azul de instalación de Windows.</p>" },
        { titulo: "4.2 Pantalla inicial de instalación", contenido: "<p>Selecciona:</p><ul style='padding-left:1.5rem;'><li><strong>Idioma:</strong> Español (tu país).</li><li><strong>Formato de hora y moneda:</strong> Español.</li><li><strong>Teclado:</strong> Español (Latinoamericano) o el que uses.</li></ul><p>Haz clic en <strong>'Instalar ahora'</strong>.</p>" },
        { titulo: "4.3 Activación de Windows", contenido: "<p>Si tienes clave de producto, ingrésala. Si no, haz clic en <strong>'No tengo clave de producto'</strong> y podrás activarlo después. Selecciona la edición: <strong>Windows 11 Home</strong> o <strong>Pro</strong> (Pro tiene más funciones empresariales).</p>" },
        { titulo: "4.4 Tipo de instalación", contenido: "<p>Selecciona <strong>'Personalizada: instalar solo Windows (avanzado)'</strong>. La opción 'Actualización' solo sirve si ya hay un Windows instalado y quieres conservar archivos.</p>" },
        { titulo: "4.5 Particionado del disco", contenido: "<p>Verás una lista de particiones existentes. Para instalación limpia:</p><ol style='padding-left:1.5rem;'><li>Selecciona cada partición y haz clic en <strong>'Eliminar'</strong> hasta que solo quede <strong>'Espacio sin asignar'</strong>.</li><li>Selecciona el espacio sin asignar y haz clic en <strong>'Nuevo'</strong> o directamente en <strong>'Siguiente'</strong> (Windows creará las particiones automáticamente: EFI, MSR, principal, recuperación).</li></ol><p>⚠️ <strong>ADVERTENCIA:</strong> Eliminar particiones borra TODOS los datos del disco. Asegúrate de tener respaldo.</p>" },
        { titulo: "4.6 Copia de archivos e instalación", contenido: "<p>Windows copiará archivos (10-20 min), instalará características (5-10 min) y actualizaciones (5-10 min). El equipo se reiniciará varias veces. <strong>No apagues ni desconectes</strong> durante este proceso.</p>" },
        { titulo: "4.7 Configuración regional y de cuenta", contenido: "<p>Después de reiniciar, configura:</p><ul style='padding-left:1.5rem;'><li><strong>Región:</strong> tu país.</li><li><strong>Distribución de teclado:</strong> Español.</li><li><strong>Segundo teclado:</strong> omitir si no necesitas.</li><li><strong>Red:</strong> conecta WiFi o Ethernet (obligatorio en Home).</li><li><strong>Nombre del equipo:</strong> el que prefieras.</li><li><strong>Cuenta:</strong> Microsoft (obligatorio en Home) o cuenta local (con truco en Pro).</li><li><strong>Contraseña:</strong> para la cuenta.</li><li><strong>PIN:</strong> opcional pero recomendado.</li><li><strong>Privacidad:</strong> desactiva lo que no necesites (ubicación, publicidad, etc.).</li></ul>" },
        { titulo: "4.8 Escritorio y primeros pasos", contenido: "<p>¡Listo! Verás el escritorio de Windows 11. Ahora debes:</p><ul style='padding-left:1.5rem;'><li>Ejecutar Windows Update para instalar todas las actualizaciones.</li><li>Instalar drivers faltantes desde el Administrador de dispositivos.</li><li>Instalar el software esencial (navegador, Office, antivirus).</li><li>Configurar el firewall y las actualizaciones automáticas.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Automatizado", explicacion: "La mayoría del proceso es automático." },
      { titulo: "Guiado", explicacion: "Asistente paso a paso con instrucciones claras." },
      { titulo: "Reversible", explicacion: "Puedes cancelar en cualquier momento antes de particionar." },
      { titulo: "Multi-reinicio", explicacion: "El equipo se reinicia varias veces." },
      { titulo: "Validado", explicacion: "Verifica hardware y compatibilidad durante la instalación." },
      { titulo: "Personalizable", explicacion: "Eliges edición, idioma, teclado y cuenta." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Limpieza total", explicacion: "Elimina malware, errores y archivos basura." },
        { titulo: "Rendimiento óptimo", explicacion: "Windows nuevo funciona más rápido." },
        { titulo: "Actualizaciones al día", explicacion: "Instalas la versión más reciente." },
        { titulo: "Configuración personalizada", explicacion: "Adaptas el SO a tus necesidades." }
      ],
      desventajas: [
        { titulo: "Pérdida de datos", explicacion: "Si no respaldas, pierdes todo." },
        { titulo: "Tiempo", explicacion: "30-60 minutos de instalación + configuración." },
        { titulo: "Reinstalación de software", explicacion: "Debes reinstalar todos los programas." },
        { titulo: "Configuración manual", explicacion: "Personalización, cuentas, preferencias." }
      ]
    },
    cuadroComparativo: {
      titulo: "Instalación limpia vs. Actualización",
      columnas: ["Aspecto", "Instalación limpia", "Actualización in-place"],
      filas: [
        ["Datos del usuario", "Se borran (respaldo necesario)", "Se conservan"],
        ["Programas instalados", "Se borran", "Se conservan"],
        ["Rendimiento", "Óptimo", "Puede arrastrar problemas"],
        ["Tiempo", "1-2 horas", "2-4 horas"],
        ["Limpieza de errores", "Total", "Parcial"],
        ["Recomendado cuando", "Equipo lento o infectado", "SO funcional, solo actualizar"]
      ]
    },
    videos: [
      { titulo: "Instalar Windows 11 desde USB paso a paso", url: "https://www.youtube.com/watch?v=esp001_t2_v4_1", duracion: "18:30" },
      { titulo: "Particionado correcto durante instalación", url: "https://www.youtube.com/watch?v=esp001_t2_v4_2", duracion: "12:45" },
      { titulo: "Configuración inicial de Windows 11 (OOBE)", url: "https://www.youtube.com/watch?v=esp001_t2_v4_3", duracion: "14:20" },
      { titulo: "Errores comunes en instalación y cómo evitarlos", url: "https://www.youtube.com/watch?v=esp001_t2_v4_4", duracion: "11:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-001-1ero-t2-5", modulo: "esp-001", nivel: "1ero", trimestre: 2, unidad: 2,
    titulo: "Activación de Windows y tipos de licencias",
    introduccion: "Windows requiere activación para funcionar legalmente y sin restricciones. Entender los tipos de licencias (OEM, Retail, Volumen) te permite asesorar correctamente a los clientes y evitar problemas legales. Un Windows no activado tiene limitaciones importantes que afectan la experiencia del usuario.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una licencia OEM de Windows 11 Home cuesta alrededor de $140 USD al por menor, pero los fabricantes de equipos la pagan a menos de $50 USD por unidad. Por eso las laptops nuevas ya vienen con Windows activado." },
    paraQueSirve: "• Activar Windows legalmente en cualquier equipo\n• Identificar el tipo de licencia instalado\n• Asesorar a clientes sobre opciones de licencia\n• Diagnosticar problemas de activación\n• Evitar piratería y sus consecuencias legales",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 ¿Por qué activar Windows?", contenido: "<p>Sin activación, Windows tiene limitaciones:</p><ul style='padding-left:1.5rem;'><li>Marca de agua <strong>'Activar Windows'</strong> en la esquina inferior derecha.</li><li>No puedes <strong>personalizar</strong> el escritorio (fondo, colores, temas).</li><li>Algunas <strong>actualizaciones</strong> pueden no instalarse.</li><li>Mensajes recurrentes pidiendo activación.</li><li>Funciones como <strong>Windows Hello</strong> pueden no funcionar.</li></ul>" },
        { titulo: "5.2 Tipos de licencias", contenido: "<ul style='padding-left:1.5rem;'><li><strong>OEM (Original Equipment Manufacturer):</strong> viene preinstalada en equipos nuevos. Ligada al hardware (motherboard). No se puede transferir a otro equipo. Más económica.</li><li><strong>Retail (FPP - Full Packaged Product):</strong> comprada por separado en tienda. Se puede transferir a otro equipo (desactivando el anterior). Más cara.</li><li><strong>Volumen (VL):</strong> para empresas con muchos equipos. Usa servidores KMS o claves MAK. Requiere contrato con Microsoft.</li><li><strong>Educación:</strong> para instituciones educativas, similar a Volumen pero con descuentos.</li><li><strong>Gratis con accesibilidad:</strong> Microsoft aún permite activación gratuita para usuarios de tecnologías de asistencia.</li></ul>" },
        { titulo: "5.3 Cómo verificar el estado de activación", contenido: "<p>Ve a <strong>Configuración > Sistema > Activación</strong>. Ahí verás:</p><ul style='padding-left:1.5rem;'><li>Estado: <strong>'Activo'</strong> o <strong>'No activado'</strong>.</li><li>Tipo de licencia: OEM, Retail o Volumen.</li><li>Método de activación: clave de producto o cuenta Microsoft.</li></ul><p>También puedes usar el comando <code>slmgr /xpr</code> en CMD (como administrador) para ver la expiración.</p>" },
        { titulo: "5.4 Activar Windows con clave de producto", contenido: "<p>En <strong>Configuración > Sistema > Activación > Cambiar clave de producto</strong>, ingresa la clave de 25 caracteres (formato: XXXXX-XXXXX-XXXXX-XXXXX-XXXXX). Windows se conectará a los servidores de Microsoft y activará.</p>" },
        { titulo: "5.5 Activar Windows con cuenta Microsoft", contenido: "<p>Si vinculas tu licencia a una cuenta Microsoft, puedes reactivar Windows automáticamente al reinstalar. Solo inicia sesión con la misma cuenta y Windows se activará solo. Ideal para equipos con licencia Retail.</p>" },
        { titulo: "5.6 Solución de problemas de activación", contenido: "<p>Si Windows no se activa:</p><ul style='padding-left:1.5rem;'><li>Verifica conexión a Internet.</li><li>Ejecuta el <strong>Solucionador de problemas de activación</strong> (en la misma pantalla de Activación).</li><li>Si cambiaste hardware importante (motherboard), usa la opción <strong>'Cambié el hardware'</strong>.</li><li>Si la clave es inválida, contacta a Microsoft Support.</li><li>Errores comunes: 0xC004C003 (clave bloqueada), 0xC004F074 (servidor KMS no disponible).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Legal", explicacion: "Cumple con los términos de licencia de Microsoft." },
      { titulo: "Vinculada al hardware (OEM)", explicacion: "La licencia OEM no se transfiere." },
      { titulo: "Transferible (Retail)", explicacion: "La licencia Retail sí se puede mover." },
      { titulo: "Verificable", explicacion: "Puedes comprobar el estado en cualquier momento." },
      { titulo: "Renovable", explicacion: "Se reactiva automáticamente tras reinstalar." },
      { titulo: "Segura", explicacion: "Protege contra piratería y malware." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Funcionalidad completa", explicacion: "Todas las características de Windows disponibles." },
        { titulo: "Actualizaciones", explicacion: "Recibes todas las actualizaciones de seguridad." },
        { titulo: "Soporte oficial", explicacion: "Microsoft da soporte a licencias válidas." },
        { titulo: "Legalidad", explicacion: "Cumplimiento con leyes de propiedad intelectual." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Una licencia Retail cuesta $140-200 USD." },
        { titulo: "Vinculación (OEM)", explicacion: "Si cambia el motherboard, pierdes la licencia." },
        { titulo: "Verificación online", explicacion: "Requiere Internet para activar." },
        { titulo: "Piratería tentadora", explicacion: "Muchos usuarios buscan claves gratis (ilegal y riesgoso)." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de licencia de Windows",
      columnas: ["Tipo", "Transferible", "Precio", "Uso típico", "Vinculación"],
      filas: [
        ["OEM", "No", "$50-140 USD", "Equipos nuevos", "Motherboard"],
        ["Retail", "Sí", "$140-200 USD", "Usuarios individuales", "Cuenta Microsoft"],
        ["Volumen", "Sí (empresarial)", "Por contrato", "Empresas", "Servidor KMS"],
        ["Educación", "Sí (institución)", "Descuento", "Escuelas/universidades", "Institución"]
      ]
    },
    videos: [
      { titulo: "Tipos de licencias de Windows explicados", url: "https://www.youtube.com/watch?v=esp001_t2_v5_1", duracion: "11:30" },
      { titulo: "Cómo activar Windows 11 legalmente", url: "https://www.youtube.com/watch?v=esp001_t2_v5_2", duracion: "09:45" },
      { titulo: "Verificar tipo de licencia instalada", url: "https://www.youtube.com/watch?v=esp001_t2_v5_3", duracion: "07:20" },
      { titulo: "Solucionar errores de activación de Windows", url: "https://www.youtube.com/watch?v=esp001_t2_v5_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-001-1ero-t2-6", modulo: "esp-001", nivel: "1ero", trimestre: 2, unidad: 2,
    titulo: "Configuración inicial post-instalación (OOBE)",
    introduccion: "OOBE (Out of Box Experience) es la configuración inicial que Windows te pide al encenderlo por primera vez. Incluye idioma, región, red, cuenta de usuario, privacidad y más. Una buena configuración inicial define la experiencia del usuario durante todo el uso del equipo. Como técnico, debes dominar esta fase para entregar equipos listos para usar.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Microsoft invierte millones en diseñar el OOBE. Cada pregunta, cada animación y cada opción está estudiada para reducir la fricción del usuario. Un mal OOBE puede hacer que el usuario devuelva el equipo." },
    paraQueSirve: "• Configurar Windows recién instalado para el usuario final\n• Establecer cuenta de usuario y seguridad\n• Configurar red, privacidad y actualizaciones\n• Instalar software esencial\n• Dejar el equipo listo para uso inmediato",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Configuración regional", contenido: "<p>Primeros pasos del OOBE:</p><ul style='padding-left:1.5rem;'><li><strong>Región:</strong> define formato de fecha, hora y moneda.</li><li><strong>Distribución de teclado:</strong> Español (Latinoamericano) para ñ y acentos.</li><li><strong>Segundo teclado:</strong> opcional (inglés para programadores).</li></ul>" },
        { titulo: "6.2 Conexión a red", content: "<p>Windows 11 Home <strong>exige conexión a Internet</strong> para continuar. Conecta WiFi o cable Ethernet. Si no tienes red, hay un truco para saltar este paso en Pro: <code>OOBE\\BYPASSNRO</code> en CMD (Shift+F10 durante OOBE).</p>" },
        { titulo: "6.3 Cuenta de usuario", contenido: "<p>Dos opciones:</p><ul style='padding-left:1.5rem;'><li><strong>Cuenta Microsoft:</strong> sincroniza configuración, OneDrive, tienda, etc. Obligatoria en Home.</li><li><strong>Cuenta local:</strong> solo en el equipo, sin sincronización. Disponible en Pro con truco.</li></ul><p>Define nombre de usuario, contraseña y PIN (recomendado para acceso rápido).</p>" },
        { titulo: "6.4 Configuración de privacidad", contenido: "<p>Windows 11 pide permisos para:</p><ul style='padding-left:1.5rem;'><li><strong>Ubicación:</strong> desactivar si no se necesita.</li><li><strong>Buscar dispositivo:</strong> útil para laptops.</li><li><strong>Diagnósticos:</strong> enviar datos a Microsoft (opcional).</li><li><strong>Experiencias personalizadas:</strong> publicidad basada en uso (desactivar recomendado).</li><li><strong>ID de publicidad:</strong> desactivar para menos anuncios.</li></ul>" },
        { titulo: "6.5 Servicios opcionales", contenido: "<p>Windows sugiere instalar:</p><ul style='padding-left:1.5rem;'><li><strong>Microsoft 365:</strong> Office de pago (opcional).</li><li><strong>OneDrive:</strong> 5 GB gratis en la nube (recomendado).</li><li><strong>Xbox Game Pass:</strong> suscripción de juegos (opcional).</li><li><strong>Family Safety:</strong> control parental (si hay niños).</li></ul>" },
        { titulo: "6.6 Finalización y primer inicio", contenido: "<p>Windows aplicará la configuración y mostrará el escritorio. Este proceso puede tardar 5-15 minutos. No apagues el equipo durante este tiempo. Al finalizar, tendrás un Windows funcional listo para personalizar.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Guiado", explicacion: "Asistente paso a paso fácil de seguir." },
      { titulo: "Personalizable", explicacion: "Adaptas Windows a tus necesidades." },
      { titulo: "Obligatorio", explicacion: "No puedes saltarlo completamente." },
      { titulo: "Único", explicacion: "Solo aparece la primera vez." },
      { titulo: "Configurable después", explicacion: "Puedes cambiar todo desde Configuración." },
      { titulo: "Multi-usuario", explicacion: "Puedes crear varias cuentas después." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Configuración completa", explicacion: "Todo listo desde el primer uso." },
        { titulo: "Personalización", explicacion: "Adaptas Windows a tu gusto." },
        { titulo: "Seguridad inicial", explicacion: "Contraseñas y PIN desde el inicio." },
        { titulo: "Integración Microsoft", explicacion: "OneDrive, tienda, servicios conectados." }
      ],
      desventajas: [
        { titulo: "Largo", explicacion: "Puede tomar 15-30 minutos." },
        { titulo: "Obligatorio en Home", explicacion: "Cuenta Microsoft obligatoria." },
        { titulo: "Privacidad", explicacion: "Muchas opciones de telemetría activadas por defecto." },
        { titulo: "Confusión", explicacion: "Usuarios novatos pueden no entender algunas opciones." }
      ]
    },
    cuadroComparativo: {
      titulo: "Cuenta Microsoft vs. Cuenta local",
      columnas: ["Característica", "Cuenta Microsoft", "Cuenta local"],
      filas: [
        ["Sincronización", "Sí (configuración, OneDrive)", "No"],
        ["Tienda Microsoft", "Completa", "Limitada"],
        ["Recuperación de contraseña", "Online", "Solo local"],
        ["Disponibilidad", "Home y Pro", "Solo Pro (con truco)"],
        ["Privacidad", "Menor (datos en Microsoft)", "Mayor (todo local)"],
        ["Recomendado para", "Usuarios conectados", "Privacidad máxima"]
      ]
    },
    videos: [
      { titulo: "Configuración inicial de Windows 11 (OOBE)", url: "https://www.youtube.com/watch?v=esp001_t2_v6_1", duracion: "16:30" },
      { titulo: "Cuenta Microsoft vs. cuenta local", url: "https://www.youtube.com/watch?v=esp001_t2_v6_2", duracion: "10:45" },
      { titulo: "Configurar privacidad en Windows 11", url: "https://www.youtube.com/watch?v=esp001_t2_v6_3", duracion: "12:20" },
      { titulo: "Saltar cuenta Microsoft en Windows 11 Home", url: "https://www.youtube.com/watch?v=esp001_t2_v6_4", duracion: "08:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-001-1ero-t2-7", modulo: "esp-001", nivel: "1ero", trimestre: 2, unidad: 2,
    titulo: "Instalación y actualización de drivers en Windows",
    introduccion: "Después de instalar Windows, muchos dispositivos pueden no funcionar correctamente porque faltan drivers. La tarjeta de video puede tener resolución baja, el WiFi puede no conectar, o el sonido puede no funcionar. Instalar los drivers correctos es el siguiente paso crítico para dejar el equipo 100% funcional.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Windows 10 y 11 incluyen más de 10,000 drivers genéricos en su base de datos. Por eso la mayoría de dispositivos funcionan 'out of the box'. Pero para máximo rendimiento (especialmente video y audio), siempre conviene instalar el driver oficial del fabricante." },
    paraQueSirve: "• Hacer que todo el hardware funcione correctamente\n• Optimizar rendimiento de video, audio y red\n• Resolver problemas de dispositivos no detectados\n• Mantener drivers actualizados para seguridad\n• Diagnosticar fallos de hardware mediante drivers",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Windows Update como primera fuente", contenido: "<p>Después de instalar Windows, ejecuta <strong>Windows Update</strong> inmediatamente. Descargará e instalará automáticamente la mayoría de drivers necesarios. Ve a <strong>Configuración > Windows Update > Buscar actualizaciones</strong>. También revisa <strong>Opciones avanzadas > Actualizaciones opcionales</strong> donde suelen estar drivers adicionales.</p>" },
        { titulo: "7.2 Administrador de dispositivos", contenido: "<p>Accede con clic derecho en Inicio > <strong>Administrador de dispositivos</strong>. Aquí verás todos los dispositivos del equipo:</p><ul style='padding-left:1.5rem;'><li><strong>Sin ícono:</strong> driver instalado correctamente.</li><li><strong>Triángulo amarillo:</strong> problema con el driver (falta, incompatible o con error).</li><li><strong>Flecha hacia abajo:</strong> dispositivo deshabilitado.</li></ul><p>Clic derecho en un dispositivo > <strong>'Actualizar controlador'</strong> > <strong>'Buscar automáticamente'</strong>.</p>" },
        { titulo: "7.3 Drivers del fabricante (recomendado)", contenido: "<p>Para máximo rendimiento, descarga drivers oficiales:</p><ul style='padding-left:1.5rem;'><li><strong>Tarjeta de video:</strong> NVIDIA (GeForce Experience), AMD (Adrenalin), Intel (Arc).</li><li><strong>Chipset y motherboard:</strong> sitio del fabricante (ASUS, MSI, Gigabyte, Dell, HP, Lenovo).</li><li><strong>Red y WiFi:</strong> Intel, Realtek, Qualcomm.</li><li><strong>Audio:</strong> Realtek, Creative.</li><li><strong>Impresoras:</strong> HP, Epson, Canon, Brother.</li></ul>" },
        { titulo: "7.4 Instalación manual de drivers", contenido: "<p>Si Windows no encuentra el driver:</p><ol style='padding-left:1.5rem;'><li>Descarga el driver desde el sitio del fabricante.</li><li>Descomprime si es necesario.</li><li>En Administrador de dispositivos, clic derecho > <strong>'Actualizar controlador'</strong> > <strong>'Buscar en mi equipo'</strong>.</li><li>Selecciona la carpeta del driver descomprimido.</li><li>Sigue el asistente y reinicia si es necesario.</li></ol>" },
        { titulo: "7.5 DDU (Display Driver Uninstaller)", contenido: "<p>Para drivers de video problemáticos, usa <strong>DDU</strong> (gratuito). Elimina completamente el driver anterior antes de instalar el nuevo. Útil cuando hay conflictos, pantallazos azules o bajo rendimiento en juegos. Descarga desde <strong>guru3d.com</strong>.</p>" },
        { titulo: "7.6 Verificación de instalación correcta", contenido: "<p>Después de instalar drivers:</p><ul style='padding-left:1.5rem;'><li>Revisa el <strong>Administrador de dispositivos</strong>: no debe haber triángulos amarillos.</li><li>Verifica la <strong>resolución de pantalla</strong>: debe ser la nativa del monitor.</li><li>Prueba el <strong>sonido</strong>: debe funcionar en todos los canales.</li><li>Verifica la <strong>red</strong>: WiFi y Ethernet deben conectar.</li><li>Comprueba <strong>USB y periféricos</strong>: todos deben responder.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Específico por hardware", explicacion: "Cada dispositivo necesita su driver exacto." },
      { titulo: "Versionado", explicacion: "Los drivers tienen versión y fecha de release." },
      { titulo: "Firmado digitalmente", explicacion: "Windows exige firma para Secure Boot." },
      { titulo: "Actualizable", explicacion: "Los fabricantes lanzan mejoras periódicas." },
      { titulo: "Crítico para rendimiento", explicacion: "Un buen driver de video duplica FPS en juegos." },
      { titulo: "Reversible", explicacion: "Puedes volver a la versión anterior si hay problemas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Funcionalidad completa", explicacion: "Todo el hardware funciona al 100%." },
        { titulo: "Rendimiento óptimo", explicacion: "Drivers oficiales dan máximo rendimiento." },
        { titulo: "Estabilidad", explicacion: "Menos errores y pantallazos azules." },
        { titulo: "Nuevas funciones", explicacion: "Drivers añaden características con el tiempo." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Instalar todos los drivers puede tomar 1-2 horas." },
        { titulo: "Incompatibilidad", explicacion: "Un driver equivocado causa BSOD." },
        { titulo: "Búsqueda", explicacion: "Encontrar el driver correcto puede ser difícil." },
        { titulo: "Actualizaciones constantes", explicacion: "Requiere mantenimiento periódico." }
      ]
    },
    cuadroComparativo: {
      titulo: "Fuentes de drivers",
      columnas: ["Fuente", "Ventaja", "Desventaja", "Recomendado"],
      filas: [
        ["Windows Update", "Automático, seguro", "Drivers genéricos", "Sí, primero"],
        ["Fabricante (sitio web)", "Oficial, optimizado", "Requiere búsqueda manual", "Sí, para video/audio"],
        ["Administrador de dispositivos", "Integrado, fácil", "No siempre encuentra el mejor", "Para dispositivos básicos"],
        ["Programas de terceros", "Automatizado", "Riesgo de malware", "Solo si es necesario"],
        ["DDU + fabricante", "Limpio, óptimo", "Requiere reinicio en modo seguro", "Para problemas de video"]
      ]
    },
    videos: [
      { titulo: "Instalar drivers después de formatear", url: "https://www.youtube.com/watch?v=esp001_t2_v7_1", duracion: "14:30" },
      { titulo: "Administrador de dispositivos explicado", url: "https://www.youtube.com/watch?v=esp001_t2_v7_2", duracion: "11:45" },
      { titulo: "Instalar driver de NVIDIA paso a paso", url: "https://www.youtube.com/watch?v=esp001_t2_v7_3", duracion: "09:20" },
      { titulo: "Usar DDU para limpiar drivers de video", url: "https://www.youtube.com/watch?v=esp001_t2_v7_4", duracion: "12:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-001-1ero-t2-8", modulo: "esp-001", nivel: "1ero", trimestre: 2, unidad: 2,
    titulo: "Windows Update y parches de seguridad",
    introduccion: "Windows Update es el sistema de actualizaciones de Microsoft que mantiene tu equipo seguro y actualizado. Los parches de seguridad corrigen vulnerabilidades que los hackers podrían explotar. Ignorar las actualizaciones es la causa #1 de infecciones por ransomware y malware en equipos Windows.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El ataque WannaCry de 2017 afectó a más de 230,000 equipos en 150 países. Todos tenían en común: NO habían instalado un parche de seguridad que Microsoft había publicado 2 meses antes. Una simple actualización habría prevenido el desastre." },
    paraQueSirve: "• Mantener el equipo protegido contra amenazas\n• Corregir errores y bugs del sistema\n• Obtener nuevas funciones y mejoras\n• Cumplir con políticas de seguridad empresarial\n• Prevenir ataques de ransomware y malware",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Tipos de actualizaciones de Windows", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Actualizaciones de seguridad:</strong> corrigen vulnerabilidades críticas. <strong>Instalar ASAP.</strong></li><li><strong>Actualizaciones acumulativas:</strong> incluyen todas las anteriores + correcciones. Mensuales (Patch Tuesday, segundo martes de cada mes).</li><li><strong>Actualizaciones de características:</strong> añaden nuevas funciones (2 veces al año).</li><li><strong>Actualizaciones de drivers:</strong> mejoran compatibilidad de hardware.</li><li><strong>Actualizaciones de .NET y otros componentes:</strong> necesarios para algunas apps.</li></ul>" },
        { titulo: "8.2 Configurar Windows Update", contenido: "<p>Ve a <strong>Configuración > Windows Update</strong>:</p><ul style='padding-left:1.5rem;'><li><strong>Buscar actualizaciones:</strong> fuerza la búsqueda manual.</li><li><strong>Pausar hasta:</strong> detiene actualizaciones hasta 5 semanas.</li><li><strong>Horario activo:</strong> define cuándo NO reiniciar automáticamente.</li><li><strong>Opciones avanzadas:</strong> actualizaciones opcionales, historial, solución de problemas.</li></ul>" },
        { titulo: "8.3 Patch Tuesday", contenido: "<p>Microsoft lanza actualizaciones de seguridad el <strong>segundo martes de cada mes</strong>. Es el día más importante para administradores de sistemas. Revisa el <strong>historial de actualizaciones</strong> para ver qué se instaló y cuándo.</p>" },
        { titulo: "8.4 Actualizaciones opcionales", contenido: "<p>En <strong>Opciones avanzadas > Actualizaciones opcionales</strong> encontrarás:</p><ul style='padding-left:1.5rem;'><li>Drivers adicionales recomendados por Microsoft.</li><li>Actualizaciones de .NET Framework.</li><li>Actualizaciones de características futuras.</li></ul><p>Revisa cuidadosamente antes de instalar. No todas son necesarias.</p>" },
        { titulo: "8.5 Solución de problemas de Windows Update", contenido: "<p>Si Windows Update falla:</p><ol style='padding-left:1.5rem;'><li>Ejecuta el <strong>Solucionador de problemas</strong> (Configuración > Sistema > Solucionar problemas).</li><li>Detén el servicio Windows Update: <code>net stop wuauserv</code> en CMD admin.</li><li>Borra la carpeta <code>C:\\Windows\\SoftwareDistribution\\Download</code>.</li><li>Reinicia el servicio: <code>net start wuauserv</code>.</li><li>Vuelve a buscar actualizaciones.</li></ol>" },
        { titulo: "8.6 Actualizaciones en empresas", contenido: "<p>En entornos empresariales se usa <strong>WSUS</strong> (Windows Server Update Services) o <strong>Microsoft Intune</strong> para controlar qué actualizaciones se instalan y cuándo. Esto evita que una actualización problemática afecte a toda la empresa.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Automático", explicacion: "Se ejecuta solo en segundo plano." },
      { titulo: "Obligatorio (seguridad)", explicacion: "Las de seguridad no se pueden desactivar fácilmente." },
      { titulo: "Acumulativo", explicacion: "Cada update incluye los anteriores." },
      { titulo: "Requiere reinicio", explicacion: "Algunas actualizaciones necesitan reiniciar." },
      { titulo: "Verificable", explicacion: "Puedes ver el historial completo." },
      { titulo: "Reversible", explicacion: "Puedes desinstalar actualizaciones problemáticas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Protege contra vulnerabilidades conocidas." },
        { titulo: "Estabilidad", explicacion: "Corrige bugs y errores del sistema." },
        { titulo: "Nuevas funciones", explicacion: "Agrega características periódicamente." },
        { titulo: "Automatización", explicacion: "No requiere intervención del usuario." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Descargar e instalar puede tardar." },
        { titulo: "Reinicios inesperados", explicacion: "Puede reiniciar en momentos inoportunos." },
        { titulo: "Incompatibilidad", explicacion: "A veces rompe programas o drivers." },
        { titulo: "Consumo de datos", explicacion: "Descargas grandes en conexiones limitadas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de actualizaciones",
      columnas: ["Tipo", "Frecuencia", "Importancia", "Requiere reinicio"],
      filas: [
        ["Seguridad", "Mensual (Patch Tuesday)", "Crítica", "A veces"],
        ["Acumulativa", "Mensual", "Alta", "Sí"],
        ["De características", "2 veces al año", "Media", "Sí"],
        ["De drivers", "Variable", "Media", "A veces"],
        ["De .NET", "Variable", "Baja-Media", "A veces"]
      ]
    },
    videos: [
      { titulo: "Configurar Windows Update correctamente", url: "https://www.youtube.com/watch?v=esp001_t2_v8_1", duracion: "11:30" },
      { titulo: "Qué es Patch Tuesday y por qué importa", url: "https://www.youtube.com/watch?v=esp001_t2_v8_2", duracion: "09:45" },
      { titulo: "Solucionar errores de Windows Update", url: "https://www.youtube.com/watch?v=esp001_t2_v8_3", duracion: "13:20" },
      { titulo: "Desinstalar una actualización problemática", url: "https://www.youtube.com/watch?v=esp001_t2_v8_4", duracion: "08:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-001-1ero-t2-9", modulo: "esp-001", nivel: "1ero", trimestre: 2, unidad: 2,
    titulo: "Herramientas de mantenimiento del sistema",
    introduccion: "Windows incluye herramientas integradas para mantener el sistema limpio, rápido y saludable. Usarlas regularmente previene lentitud, errores y fallas. Como técnico, debes conocerlas todas para dar mantenimiento preventivo a los equipos de tus clientes.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un equipo Windows sin mantenimiento puede volverse 50% más lento en 6 meses. Archivos temporales, registro hinchado y programas de inicio innecesarios son los principales culpables. 30 minutos de mantenimiento mensual lo mantienen como nuevo." },
    paraQueSirve: "• Mantener el equipo rápido y responsive\n• Liberar espacio en disco\n• Corregir errores del sistema de archivos\n• Optimizar el rendimiento\n• Diagnosticar problemas antes de que sean graves",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Liberador de espacio en disco", contenido: "<p>Herramienta integrada para borrar archivos temporales, caché y basura. Acceso: busca <strong>'Liberador de espacio en disco'</strong> o ejecuta <code>cleanmgr</code>. Selecciona la unidad (normalmente C:) y marca:</p><ul style='padding-left:1.5rem;'><li>Archivos temporales de Internet.</li><li>Papelera de reciclaje.</li><li>Archivos temporales.</li><li>Miniaturas.</li><li>Archivos de informe de errores.</li><li><strong>Limpieza de archivos de sistema:</strong> incluye Windows Update antiguos (puede liberar 5-20 GB).</li></ul>" },
        { titulo: "9.2 Desfragmentador y optimizador de unidades", contenido: "<p>Reorganiza archivos fragmentados en discos <strong>HDD</strong> para mejorar velocidad. Acceso: busca <strong>'Desfragmentar y optimizar unidades'</strong>.</p><p>⚠️ <strong>IMPORTANTE:</strong> <strong>NUNCA desfragmentes un SSD</strong>. Los SSD no se benefician y se dañan. Windows detecta automáticamente el tipo de disco y aplica 'Optimizar' (TRIM) en SSD en lugar de desfragmentar.</p>" },
        { titulo: "9.3 Comprobador de archivos de sistema (SFC)", contenido: "<p>Repara archivos de sistema corruptos. Ejecuta en CMD como administrador:</p><p><code>sfc /scannow</code></p><p>Analiza y repara automáticamente. Si no puede reparar, usa:</p><p><code>DISM /Online /Cleanup-Image /RestoreHealth</code></p><p>Reinicia después de ejecutar.</p>" },
        { titulo: "9.4 Administrador de tareas", contenido: "<p>Acceso: <code>Ctrl+Shift+Esc</code> o clic derecho en barra de tareas. Pestañas clave:</p><ul style='padding-left:1.5rem;'><li><strong>Procesos:</strong> qué programas consumen CPU, RAM, disco, red.</li><li><strong>Rendimiento:</strong> gráficas en tiempo real de recursos.</li><li><strong>Inicio:</strong> programas que arrancan con Windows (deshabilita los innecesarios).</li><li><strong>Usuarios:</strong> consumo por usuario (en multiusuario).</li><li><strong>Detalles:</strong> vista avanzada de procesos.</li><li><strong>Servicios:</strong> servicios de Windows activos.</li></ul>" },
        { titulo: "9.5 Monitor de recursos y rendimiento", contenido: "<p>Acceso: busca <strong>'Monitor de recursos'</strong> o ejecuta <code>resmon</code>. Muestra en tiempo real:</p><ul style='padding-left:1.5rem;'><li>Uso detallado de CPU por proceso.</li><li>Actividad de disco (lectura/escritura).</li><li>Uso de red por aplicación.</li><li>Memoria RAM disponible y en uso.</li></ul>" },
        { titulo: "9.6 Visor de eventos", contenido: "<p>Registro detallado de todo lo que pasa en Windows. Acceso: busca <strong>'Visor de eventos'</strong> o ejecuta <code>eventvwr</code>. Secciones clave:</p><ul style='padding-left:1.5rem;'><li><strong>Registros de Windows > Sistema:</strong> errores del SO.</li><li><strong>Registros de Windows > Aplicación:</strong> errores de programas.</li><li><strong>Registros de Windows > Seguridad:</strong> intentos de acceso.</li></ul><p>Útil para diagnosticar fallos y pantallazos azules.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integradas", explicacion: "Vienen con Windows, no requieren instalación." },
      { titulo: "Gratuitas", explicacion: "Sin costo adicional." },
      { titulo: "Automatizables", explicacion: "Se pueden programar con Programador de tareas." },
      { titulo: "Seguras", explicacion: "No dañan el sistema si se usan correctamente." },
      { titulo: "Diagnósticas", explicacion: "Ayudan a identificar problemas." },
      { titulo: "Preventivas", explicacion: "Evitan fallas antes de que ocurran." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rendimiento", explicacion: "Mantienen el equipo rápido." },
        { titulo: "Espacio", explicacion: "Liberan GB de disco." },
        { titulo: "Estabilidad", explicacion: "Corrigen errores del sistema." },
        { titulo: "Diagnóstico", explicacion: "Identifican problemas ocultos." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Algunas herramientas tardan en ejecutarse." },
        { titulo: "Conocimiento", explicacion: "Requieren saber qué hacer con los resultados." },
        { titulo: "Riesgo (SFC/DISM)", explicacion: "Mal uso puede dañar el sistema." },
        { titulo: "Falsos positivos", explicacion: "A veces reportan problemas inexistentes." }
      ]
    },
    cuadroComparativo: {
      titulo: "Herramientas de mantenimiento",
      columnas: ["Herramienta", "Función", "Frecuencia", "Riesgo"],
      filas: [
        ["Liberador de espacio", "Borrar archivos basura", "Mensual", "Bajo"],
        ["Desfragmentador", "Optimizar HDD", "Mensual (solo HDD)", "Bajo"],
        ["SFC /scannow", "Reparar archivos de sistema", "Cuando hay errores", "Medio"],
        ["DISM", "Reparar imagen de Windows", "Cuando SFC falla", "Medio"],
        ["Administrador de tareas", "Monitorear procesos", "Según necesidad", "Bajo"],
        ["Visor de eventos", "Ver logs del sistema", "Cuando hay fallos", "Bajo"]
      ]
    },
    videos: [
      { titulo: "Mantenimiento completo de Windows 11", url: "https://www.youtube.com/watch?v=esp001_t2_v9_1", duracion: "18:30" },
      { titulo: "Liberar espacio en disco paso a paso", url: "https://www.youtube.com/watch?v=esp001_t2_v9_2", duracion: "10:45" },
      { titulo: "SFC y DISM: reparar Windows", url: "https://www.youtube.com/watch?v=esp001_t2_v9_3", duracion: "12:20" },
      { titulo: "Usar el Visor de eventos para diagnosticar", url: "https://www.youtube.com/watch?v=esp001_t2_v9_4", duracion: "14:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-001-1ero-t2-10", modulo: "esp-001", nivel: "1ero", trimestre: 2, unidad: 2,
    titulo: "Puntos de restauración y respaldos básicos",
    introduccion: "Un punto de restauración es una 'foto' del estado del sistema en un momento dado. Si algo sale mal (actualización fallida, driver problemático, malware), puedes volver atrás en el tiempo sin perder tus archivos personales. Los respaldos, por otro lado, protegen tus archivos contra pérdida total. Juntos son tu red de seguridad.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Windows crea puntos de restauración automáticamente antes de instalar actualizaciones importantes y drivers. Pero no confíes solo en eso: crea los tuyos manualmente antes de cambios riesgosos." },
    paraQueSirve: "• Revertir cambios problemáticos en el sistema\n• Proteger contra actualizaciones fallidas\n• Recuperar el equipo tras infección de malware\n• Respaldar archivos importantes contra pérdida\n• Tener un plan de recuperación ante desastres",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 ¿Qué es un punto de restauración?", contenido: "<p>Es una <strong>copia del registro de Windows, configuración del sistema y drivers instalados</strong> en un momento específico. NO incluye archivos personales (documentos, fotos). Si algo falla, puedes 'viajar en el tiempo' a ese punto.</p>" },
        { titulo: "10.2 Crear un punto de restauración manualmente", contenido: "<ol style='padding-left:1.5rem;'><li>Busca <strong>'Crear un punto de restauración'</strong> en el menú Inicio.</li><li>En la pestaña <strong>'Protección del sistema'</strong>, selecciona la unidad (C:) y haz clic en <strong>'Configurar'</strong>.</li><li>Activa <strong>'Protección del sistema'</strong> y asigna espacio (5-10% del disco).</li><li>Haz clic en <strong>'Crear'</strong>, ponle un nombre descriptivo (ej. 'Antes de instalar driver NVIDIA') y espera.</li></ol>" },
        { titulo: "10.3 Restaurar el sistema a un punto anterior", contenido: "<ol style='padding-left:1.5rem;'><li>Busca <strong>'Crear un punto de restauración'</strong> > botón <strong>'Restaurar sistema'</strong>.</li><li>Selecciona <strong>'Elegir otro punto de restauración diferente'</strong>.</li><li>Selecciona el punto deseado (por fecha y descripción).</li><li>Haz clic en <strong>'Buscar programas afectados'</strong> para ver qué se desinstalará.</li><li>Confirma y espera (15-30 minutos). El equipo se reiniciará.</li></ol><p>⚠️ No interrumpas el proceso. Tus archivos personales NO se afectan.</p>" },
        { titulo: "10.4 Puntos de restauración automáticos", contenido: "<p>Windows crea puntos automáticamente:</p><ul style='padding-left:1.5rem;'><li>Antes de instalar actualizaciones de Windows.</li><li>Antes de instalar drivers nuevos.</li><li>Cada 7 días si no hay otros puntos.</li><li>Cuando el espacio asignado se llena, borra los más antiguos.</li></ul>" },
        { titulo: "10.5 Historial de archivos (File History)", contenido: "<p>Herramienta de respaldo de archivos personales. Guarda versiones de tus documentos, fotos, etc. en un disco externo o red.</p><p>Configuración: <strong>Configuración > Sistema > Almacenamiento > Opciones de copia de seguridad avanzadas > Copia de seguridad con Historial de archivos</strong>.</p><p>Recomendación: disco externo USB conectado permanentemente o unidad de red.</p>" },
        { titulo: "10.6 Respaldo completo con Imagen del sistema", contenido: "<p>Crea una <strong>imagen exacta</strong> de todo el disco (SO, programas, archivos). Para restaurar, necesitas arrancar desde un USB de recuperación.</p><p>Acceso: <strong>Panel de Control > Sistema y seguridad > Copia de seguridad y restauración (Windows 7)</strong> > <strong>'Crear una imagen del sistema'</strong>.</p><p>Recomendado: hacer una imagen después de configurar el equipo perfectamente, y otra cada 3-6 meses.</p>" },
        { titulo: "10.7 USB de recuperación de Windows", contenido: "<p>Crea un USB que te permite arrancar y reparar Windows incluso si no inicia. Necesitas un USB de 16 GB.</p><p>Busca <strong>'Crear una unidad de recuperación'</strong> en el menú Inicio. Marca <strong>'Copiar archivos de recuperación del sistema'</strong>. Este USB te salvará en emergencias.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Reversible", explicacion: "Puedes volver a un estado anterior." },
      { titulo: "Automático", explicacion: "Windows crea puntos solo." },
      { titulo: "Selectivo", explicacion: "Eliges qué respaldar." },
      { titulo: "Programable", explicacion: "Puedes agendar respaldos automáticos." },
      { titulo: "Completo", explicacion: "Imagen del sistema respalda todo." },
      { titulo: "Portátil", explicacion: "USB de recuperación funciona en cualquier equipo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Red contra fallos y malware." },
        { titulo: "Rapidez", explicacion: "Restaurar es más rápido que reinstalar." },
        { titulo: "Conservación de datos", explicacion: "Archivos personales no se pierden." },
        { titulo: "Automatización", explicacion: "Windows hace mucho solo." }
      ],
      desventajas: [
        { titulo: "Espacio en disco", explicacion: "Los puntos e imágenes ocupan GB." },
        { titulo: "No protege contra todo", explicacion: "Fallos de hardware no se reparan." },
        { titulo: "Tiempo de restauración", explicacion: "Puede tomar 30-60 minutos." },
        { titulo: "Configuración inicial", explicacion: "Requiere tiempo para configurar respaldos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de respaldo en Windows",
      columnas: ["Tipo", "Qué respalda", "Tiempo", "Espacio", "Uso típico"],
      filas: [
        ["Punto de restauración", "Sistema y configuración", "Minutos", "Poco (GB)", "Revertir cambios"],
        ["Historial de archivos", "Archivos personales", "Horas", "Medio", "Versiones de documentos"],
        ["Imagen del sistema", "Todo el disco", "Horas", "Mucho (100+ GB)", "Recuperación total"],
        ["USB de recuperación", "Herramientas de reparación", "Minutos", "16 GB", "Arranque de emergencia"]
      ]
    },
    videos: [
      { titulo: "Crear y usar puntos de restauración", url: "https://www.youtube.com/watch?v=esp001_t2_v10_1", duracion: "12:30" },
      { titulo: "Historial de archivos paso a paso", url: "https://www.youtube.com/watch?v=esp001_t2_v10_2", duracion: "14:45" },
      { titulo: "Crear imagen completa del sistema", url: "https://www.youtube.com/watch?v=esp001_t2_v10_3", duracion: "16:20" },
      { titulo: "USB de recuperación de Windows 11", url: "https://www.youtube.com/watch?v=esp001_t2_v10_4", duracion: "11:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-1ero-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];