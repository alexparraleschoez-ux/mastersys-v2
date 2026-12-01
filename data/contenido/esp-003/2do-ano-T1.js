/**
 * ESP-003: Redes y Conectividad
 * Nivel: 2do BTI | Trimestre 1
 * 10 temas de Fundamentos de Redes, Sistemas Numéricos y ASCII
 */

export const temasEsp003_2do_T1 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-003-2do-t1-1", modulo: "esp-003", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Introducción a las redes de computadoras",
    introduccion: "Una red de computadoras es un conjunto de dispositivos interconectados que comparten recursos e información. Desde enviar un mensaje de WhatsApp hasta acceder a un servidor empresarial, todo depende de las redes. Entender sus tipos y alcance es el primer paso para dominar la conectividad.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La primera red de computadoras a gran escala fue ARPANET, creada en 1969 por el Departamento de Defensa de EE.UU. Fue la precursora directa de lo que hoy conocemos como Internet." },
    paraQueSirve: "• Comprender cómo se comunican los dispositivos\n• Diferenciar entre tipos de redes según su alcance (LAN, WAN, MAN)\n• Identificar los beneficios de compartir recursos en red\n• Preparar la base para aprender protocolos y direccionamiento",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 ¿Qué es una red de computadoras?", contenido: "<p>Es un sistema de transmisión de datos que conecta dos o más computadoras y dispositivos periféricos (impresoras, servidores) para compartir información, hardware y software. La comunicación se rige por <strong>protocolos</strong> (reglas), siendo TCP/IP el más importante.</p>" },
        { titulo: "1.2 Clasificación por alcance geográfico", contenido: "<ul style='padding-left:1.5rem;'><li><strong>PAN (Personal Area Network):</strong> Alcance de pocos metros (ej. Bluetooth entre tu celular y audífonos).</li><li><strong>LAN (Local Area Network):</strong> Red de área local. Cubre un edificio, una casa o una oficina (ej. la red WiFi de tu casa o el laboratorio del colegio).</li><li><strong>MAN (Metropolitan Area Network):</strong> Red de área metropolitana. Cubre una ciudad o campus grande (ej. red de cable de una ciudad).</li><li><strong>WAN (Wide Area Network):</strong> Red de área amplia. Cubre países o continentes. <strong>Internet</strong> es la WAN más grande del mundo.</li></ul>" },
        { titulo: "1.3 Clasificación por relación funcional", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Red Cliente-Servidor:</strong> Hay computadoras dedicadas (servidores) que proporcionan recursos, y otras (clientes) que los solicitan. Es el modelo de Internet y las empresas.</li><li><strong>Red Peer-to-Peer (P2P):</strong> Todos los equipos tienen el mismo nivel; cualquiera puede compartir archivos directamente con otro sin un servidor central (ej. redes domésticas simples o BitTorrent).</li></ul>" },
        { titulo: "1.4 Beneficios de las redes", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Compartir recursos:</strong> Una sola impresora o conexión a internet para muchos usuarios.</li><li><strong>Comunicación:</strong> Correo electrónico, mensajería, videoconferencias.</li><li><strong>Centralización de datos:</strong> Copias de seguridad y archivos guardados en un servidor seguro.</li><li><strong>Acceso remoto:</strong> Trabajar o administrar equipos desde cualquier lugar del mundo.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Interconectada", explicacion: "Une dispositivos heterogéneos." },
      { titulo: "Regulada", explicacion: "Funciona bajo protocolos estandarizados." },
      { titulo: "Escalable", explicacion: "Puede crecer desde 2 hasta millones de dispositivos." },
      { titulo: "Versátil", explicacion: "Soporta voz, video y datos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Reduce costos al compartir hardware." },
        { titulo: "Colaboración", explicacion: "Facilita el trabajo en equipo." },
        { titulo: "Accesibilidad", explicacion: "Información disponible desde cualquier nodo." }
      ],
      desventajas: [
        { titulo: "Seguridad", explicacion: "Mayor superficie de ataque para hackers." },
        { titulo: "Dependencia", explicacion: "Si la red cae, se detiene la productividad." },
        { titulo: "Costo inicial", explicacion: "Requiere inversión en cableado y equipos." }
      ]
    },
       cuadroComparativo: {
      titulo: "Tipos de Redes por Alcance",
      columnas: ["Tipo", "Alcance", "Ejemplo común", "Velocidad típica"],
      filas: [
        ["PAN", "< 10 metros", "Bluetooth, USB", "2-24 Mbps"],
        ["LAN", "< 1 kilómetro", "WiFi de casa, red de oficina", "100 Mbps - 10 Gbps"],
        ["MAN", "< 50 kilómetros", "Red de una universidad o ciudad", "100 Mbps - 1 Gbps"],
        ["WAN", "Ilimitado (Global)", "Internet", "Variable (depende del proveedor)"]
      ]
    },
    videos: [
      { titulo: "¿Qué es una red de computadoras? Explicación fácil", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v1_1", duracion: "10:30" },
      { titulo: "Tipos de redes: LAN, WAN, MAN, PAN", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v1_2", duracion: "08:45" },
      { titulo: "Arquitectura Cliente-Servidor vs P2P", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v1_3", duracion: "12:20" },
      { titulo: "Historia de Internet: De ARPANET a la Web", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v1_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2 (REQUERIMIENTO ESPECÍFICO: BINARIO A DECIMAL Y VICEVERSA)
  // ============================================================
  {
    id: "esp-003-2do-t1-2", modulo: "esp-003", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Sistemas numéricos: Conversión Binario-Decimal",
    introduccion: "Las computadoras y las redes no entienden de números decimales (0-9); solo entienden de estados eléctricos: encendido (1) y apagado (0). Este es el sistema binario. Dominar la conversión entre decimal y binario es la habilidad matemática más importante para un técnico de redes, ya que es la base absoluta para calcular direcciones IP y subredes.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cada posición en un número binario representa una potencia de 2. De derecha a izquierda, los valores son: 1, 2, 4, 8, 16, 32, 64, 128. Memorizar esta secuencia de 8 bits (un byte) te permitirá hacer conversiones de IP mentalmente en segundos." },
    paraQueSirve: "• Entender cómo las computadoras representan los datos\n• Realizar conversiones manuales de Binario a Decimal y viceversa\n• Preparar la base matemática indispensable para el cálculo de Subredes IPv4 en 3er año\n• Interpretar direcciones MAC y máscaras de red a nivel de bits",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 El sistema Binario (Base 2)", contenido: "<p>Utiliza solo dos dígitos: <strong>0</strong> y <strong>1</strong>. Cada dígito se llama <strong>bit</strong> (binary digit). Un grupo de 8 bits se llama <strong>byte</strong> u <strong>octeto</strong>. En redes IPv4, una dirección se compone de 4 octetos (ej. 192.168.1.1).</p><p>La tabla de valores posicionales de un octeto (de izquierda a derecha) es:</p><p style='text-align:center; font-family:monospace; font-size:1.2rem; background:#f4f4f4; padding:10px; border-radius:5px;'>128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</p>" },
        { titulo: "2.2 Conversión de Binario a Decimal (Método de la suma)", contenido: "<p><strong>Regla:</strong> Multiplica cada bit por su valor posicional y suma los resultados. Si el bit es 0, el valor es 0. Si es 1, sumas el valor de esa posición.</p><p><strong>Ejemplo:</strong> Convertir <code>11000000</code> a Decimal.</p><ol style='padding-left:1.5rem;'><li>Alineamos los bits con sus valores: <code>1(128) + 1(64) + 0(32) + 0(16) + 0(8) + 0(4) + 0(2) + 0(1)</code></li><li>Sumamos solo donde hay un 1: <code>128 + 64 = 192</code>.</li><li><strong>Resultado:</strong> 192 en decimal.</li></ol>" },
        { titulo: "2.3 Conversión de Decimal a Binario (Método de la resta)", contenido: "<p><strong>Regla:</strong> Compara el número decimal con los valores posicionales (de 128 a 1). Si el número es mayor o igual, pon un 1 y resta ese valor. Si es menor, pon un 0 y pasa al siguiente valor.</p><p><strong>Ejemplo:</strong> Convertir <code>168</code> a Binario.</p><ol style='padding-left:1.5rem;'><li>¿168 >= 128? <strong>Sí</strong>. Pon 1. Resta: 168 - 128 = 40.</li><li>¿40 >= 64? <strong>No</strong>. Pon 0.</li><li>¿40 >= 32? <strong>Sí</strong>. Pon 1. Resta: 40 - 32 = 8.</li><li>¿8 >= 16? <strong>No</strong>. Pon 0.</li><li>¿8 >= 8? <strong>Sí</strong>. Pon 1. Resta: 8 - 8 = 0.</li><li>El resto es 0, así que los últimos tres bits (4, 2, 1) son 0.</li><li><strong>Resultado:</strong> <code>10101000</code>.</li></ol>" },
        { titulo: "2.4 Práctica con direcciones de red", contenido: "<p>En redes, aplicamos esto a cada octeto por separado.</p><p><strong>Ejemplo:</strong> El primer octeto de una dirección IP es <code>10</code>.</p><ul style='padding-left:1.5rem;'><li>10 no llega a 128, 64, 32, 16. (0000)</li><li>10 >= 8? Sí (1). Resta 2.</li><li>2 >= 4? No (0).</li><li>2 >= 2? Sí (1). Resta 0.</li><li>1 >= 1? No (0).</li><li>Binario: <code>00001010</code>.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Fundamental", explicacion: "Es el idioma nativo de toda la electrónica digital." },
      { titulo: "Posicional", explicacion: "El valor de un bit depende de su ubicación." },
      { titulo: "Escalable", explicacion: "Se puede extender a 16, 32 o 64 bits." },
      { titulo: "Determinista", explicacion: "Siempre hay una única respuesta correcta." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad hardware", explicacion: "Fácil de implementar con interruptores (transistores)." },
        { titulo: "Confiabilidad", explicacion: "Menos propenso a errores de interpretación de voltaje." },
        { titulo: "Base del subnetting", explicacion: "Permite calcular redes y hosts de forma lógica." }
      ],
      desventajas: [
        { titulo: "Legibilidad humana", explicacion: "Los números binarios largos son difíciles de leer para las personas." },
        { titulo: "Longitud", explicacion: "Representar números grandes requiere muchos bits." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tabla de Conversión Rápida (Primeros 8 valores)",
      columnas: ["Decimal", "Binario (8 bits)", "Uso en Redes"],
      filas: [
        ["0", "00000000", "Dirección de red (ej. 192.168.1.0)"],
        ["1", "00000001", "Primer host utilizable"],
        ["128", "10000000", "Inicio de máscara de subred /25"],
        ["192", "11000000", "Inicio de dirección Clase C o máscara /26"],
        ["224", "11100000", "Inicio de dirección Multicast"],
        ["255", "11111111", "Dirección de Broadcast o máscara completa"]
      ]
    },
    videos: [
      { titulo: "Cómo convertir de Binario a Decimal fácil y rápido", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v2_1", duracion: "12:30" },
      { titulo: "Cómo convertir de Decimal a Binario (Método de la resta)", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v2_2", duracion: "14:45" },
      { titulo: "Tabla de potencias de 2: La clave para redes", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v2_3", duracion: "08:20" },
      { titulo: "Ejercicios prácticos de conversión para subnetting", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v2_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3 (REQUERIMIENTO ESPECÍFICO: TABLA ASCII)
  // ============================================================
  {
    id: "esp-003-2do-t1-3", modulo: "esp-003", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "La Tabla ASCII y la representación de datos en redes",
    introduccion: "Si el binario es el idioma de la máquina, la tabla ASCII es el diccionario que traduce ese idioma a algo que los humanos podemos entender: letras, números y símbolos. Cuando envías un correo o una página web, tu computadora convierte cada letra en un número decimal y luego en binario usando el estándar ASCII.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "ASCII significa 'American Standard Code for Information Interchange'. Originalmente solo tenía 128 caracteres (0-127), usando 7 bits. Luego se extendió a 256 (8 bits) para incluir letras con tilde (como la 'ñ') y símbolos gráficos, conocido como ASCII extendido." },
    paraQueSirve: "• Comprender cómo el texto se convierte en datos transmitibles por una red\n• Relacionar caracteres con sus valores decimales y binarios\n• Entender la base de los protocolos de texto como HTTP o SMTP\n• Preparar el terreno para entender codificaciones modernas como UTF-8",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 ¿Qué es la Tabla ASCII?", contenido: "<p>Es una codificación de caracteres que asigna un <strong>número decimal único</strong> a cada letra, número o símbolo. Como las computadoras solo entienden binario, ese número decimal se convierte inmediatamente a 8 bits (1 byte) para su procesamiento y transmisión.</p>" },
        { titulo: "3.2 Estructura de la tabla ASCII", contenido: "<p>La tabla se divide en dos partes:</p><ul style='padding-left:1.5rem;'><li><strong>ASCII Estándar (0-127):</strong> Incluye letras mayúsculas (A-Z: 65-90), minúsculas (a-z: 97-122), números (0-9: 48-57) y caracteres de control (como 'Enter' o 'Tab').</li><li><strong>ASCII Extendido (128-255):</strong> Incluye caracteres especiales de otros idiomas (ej. 'ñ' es 164, 'á' es 160) y símbolos gráficos.</li></ul>" },
        { titulo: "3.3 Ejemplo práctico de conversión completa", contenido: "<p><strong>Objetivo:</strong> Transmitir la letra <strong>'A'</strong> por la red.</p><ol style='padding-left:1.5rem;'><li><strong>Paso 1 (Humano a Decimal):</strong> Buscamos 'A' en la tabla ASCII. Su valor decimal es <strong>65</strong>.</li><li><strong>Paso 2 (Decimal a Binario):</strong> Convertimos 65 usando el método del Tema 2.<ul style='padding-left:1.5rem;'><li>65 >= 64? Sí (1). Resta 1.</li><li>1 >= 1? Sí (1). Resta 0.</li><li>Relleno con ceros: <strong>01000001</strong>.</li></ul></li><li><strong>Paso 3 (Transmisión):</strong> La tarjeta de red envía la secuencia eléctrica: Apagado, Encendido, Apagado... (01000001).</li><li><strong>Paso 4 (Recepción):</strong> La computadora receptora lee 01000001, lo convierte a 65 y busca en su tabla ASCII: ¡Es una 'A'!</li></ol>" },
        { titulo: "3.4 La importancia de ASCII en los protocolos de red", contenido: "<p>Muchos protocolos de Internet están basados en texto ASCII:</p><ul style='padding-left:1.5rem;'><li><strong>HTTP (Web):</strong> Cuando tu navegador pide una página, envía el texto <code>GET / HTTP/1.1</code>. Cada una de esas letras se convierte a su código ASCII antes de viajar por los cables.</li><li><strong>SMTP (Correo):</strong> Los comandos como <code>MAIL FROM:</code> se envían como caracteres ASCII.</li><li><strong>Comandos de consola:</strong> Cuando escribes <code>ping 8.8.8.8</code>, cada tecla que presionas se traduce a su valor ASCII.</li></ul>" },
        { titulo: "3.5 De ASCII a Unicode (UTF-8)", contenido: "<p>ASCII es limitado (solo 256 caracteres). Para soportar todos los idiomas del mundo (chino, árabe, emojis), se creó <strong>Unicode</strong>. El formato más común hoy en día es <strong>UTF-8</strong>, que es compatible con ASCII para los primeros 128 caracteres, pero usa hasta 4 bytes para caracteres complejos. Por eso, entender ASCII sigue siendo la base de todo.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estándar", explicacion: "Universalmente aceptado en la industria informática." },
      { titulo: "Traductor", explicacion: "Puente entre el lenguaje humano y el lenguaje de máquina." },
      { titulo: "Fijo", explicacion: "Cada carácter tiene un valor numérico inmutable." },
      { titulo: "Fundacional", explicacion: "Base sobre la que se construyeron codificaciones modernas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad", explicacion: "Fácil de implementar y requiere poco almacenamiento (1 byte)." },
        { titulo: "Compatibilidad", explicacion: "Funciona en cualquier sistema operativo o dispositivo." },
        { titulo: "Eficiencia", explicacion: "Ideal para protocolos de red básicos y archivos de configuración." }
      ],
      desventajas: [
        { titulo: "Limitado", explicacion: "No puede representar emojis o alfabetos no latinos (sin extensión)." },
        { titulo: "Obsolescencia relativa", explicacion: "Ha sido mayormente reemplazado por UTF-8 en la web moderna." }
      ]
    },
    cuadroComparativo: {
      titulo: "Ejemplos de Conversión de Caracteres Comunes",
      columnas: ["Carácter", "Valor Decimal (ASCII)", "Valor Binario (8 bits)"],
      filas: [
        ["'A' (Mayúscula)", "65", "01000001"],
        ["'a' (Minúscula)", "97", "01100001"],
        ["'0' (Cero)", "48", "00110000"],
        ["' ' (Espacio)", "32", "00100000"],
        ["'ñ' (ASCII Extendido)", "164", "10100100"]
      ]
    },
    videos: [
      { titulo: "¿Qué es la Tabla ASCII y cómo funciona?", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v3_1", duracion: "11:30" },
      { titulo: "Cómo se convierte el texto a binario (Ejemplo paso a paso)", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v3_2", duracion: "13:45" },
      { titulo: "Diferencia entre ASCII y Unicode (UTF-8)", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v3_3", duracion: "10:20" },
      { titulo: "Cómo los protocolos de red usan ASCII", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v3_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-003-2do-t1-4", modulo: "esp-003", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Topologías de red y medios de transmisión",
    introduccion: "La topología define cómo se conectan físicamente los dispositivos en una red. Elegir la topología y el medio de transmisión adecuados (cable de cobre, fibra óptica o ondas de radio) determina la velocidad, el costo y la confiabilidad de la red.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La topología en 'Estrella' es la más usada en el mundo (incluyendo tu casa y oficina) porque si un cable falla, solo se afecta un dispositivo. En cambio, en la antigua topología de 'Anillo' o 'Bus', un solo cable roto podía tumbar toda la red." },
    paraQueSirve: "• Identificar las diferentes formas de interconectar dispositivos\n• Seleccionar el medio de transmisión adecuado según la distancia y el ancho de banda\n• Comprender las ventajas y desventajas de cada diseño de red\n• Diagnosticar fallos físicos basados en la topología",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Topologías Físicas", contenido: "<p>Es la disposición real de los cables y dispositivos:</p><ul style='padding-left:1.5rem;'><li><strong>Estrella:</strong> Todos los nodos se conectan a un dispositivo central (Switch o Router). Es la más común, fácil de administrar y de diagnosticar fallos.</li><li><strong>Bus:</strong> Un solo cable backbone conecta todos los dispositivos. Obsoleta, propensa a colisiones y fallos totales si el cable se corta.</li><li><strong>Anillo:</strong> Cada dispositivo se conecta a otros dos, formando un círculo. Los datos viajan en una dirección. Usada en redes Token Ring o FDDI (hoy en desuso).</li><li><strong>Malla (Mesh):</strong> Cada dispositivo está conectado a varios o todos los demás. Máxima redundancia y confiabilidad, pero muy costosa. Usada en Internet y redes críticas.</li></ul>" },
        { titulo: "4.2 Medios de Transmisión Guiados (Cableados)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Par Trenzado (UTP/STP):</strong> El más común (ej. Cable de red Cat5e, Cat6). Usa 8 hilos de cobre trenzados para reducir interferencias. Alcance máximo: 100 metros. Conector: RJ45.</li><li><strong>Fibra Óptica:</strong> Transmite datos mediante pulsos de luz a través de filamentos de vidrio o plástico. Inmune a interferencias electromagnéticas. Alcance de kilómetros. Tipos: Monomodo (larga distancia) y Multimodo (corta distancia).</li><li><strong>Coaxial:</strong> Un conductor de cobre rodeado de aislamiento y malla metálica. Usado antiguamente en redes y actualmente en televisión por cable e internet por cable (DOCSIS).</li></ul>" },
        { titulo: "4.3 Medios de Transmisión No Guiados (Inalámbricos)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>WiFi (IEEE 802.11):</strong> Usa ondas de radio en frecuencias de 2.4 GHz (mayor alcance, más interferencia) y 5 GHz / 6 GHz (mayor velocidad, menor alcance).</li><li><strong>Bluetooth:</strong> Para redes PAN de corto alcance y bajo consumo.</li><li><strong>Microondas y Satélite:</strong> Para enlaces de larga distancia donde el cableado es imposible (ej. entre montañas o en el mar).</li></ul>" },
        { titulo: "4.4 Criterios para elegir un medio", contenido: "<p>Factores a considerar:</p><ul style='padding-left:1.5rem;'><li><strong>Longitud:</strong> ¿La distancia supera los 100 metros? Usa Fibra Óptica.</li><li><strong>Ancho de banda:</strong> ¿Necesitas 10 Gbps? Usa Cat6a o Fibra.</li><li><strong>Ambiente:</strong> ¿Hay mucha interferencia eléctrica (fábrica)? Usa Fibra o STP, evita UTP.</li><li><strong>Presupuesto:</strong> UTP es el más económico; Fibra y equipos inalámbricos de alta gama son más costosos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Determinante", explicacion: "Define el rendimiento máximo de la red." },
      { titulo: "Física vs. Lógica", explicacion: "La disposición de cables puede diferir del flujo de datos." },
      { titulo: "Evolucionada", explicacion: "De cables coaxiales a fibra óptica de alta velocidad." },
      { titulo: "Híbrida", explicacion: "Las redes modernas combinan cableado y WiFi." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confiabilidad", explicacion: "El cableado (especialmente fibra) es más estable que el WiFi." },
        { titulo: "Seguridad", explicacion: "Es más difícil interceptar físicamente un cable que una señal de radio." },
        { titulo: "Velocidad", explicacion: "Los medios guiados ofrecen anchos de banda muy superiores." }
      ],
      desventajas: [
        { titulo: "Movilidad", explicacion: "El cableado limita el movimiento de los dispositivos." },
        { titulo: "Instalación", explicacion: "El cableado estructurado requiere obra y planificación." },
        { titulo: "Costo", explicacion: "La fibra óptica y sus transceptores son costosos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Comparativa de Medios de Transmisión",
      columnas: ["Medio", "Velocidad típica", "Distancia máx.", "Inmunidad a interferencias"],
      filas: [
        ["UTP Cat6", "1 Gbps - 10 Gbps", "100 metros", "Media (tiene trenzado)"],
        ["Fibra Multimodo", "10 Gbps - 100 Gbps", "300 - 550 metros", "Total (usa luz)"],
        ["Fibra Monomodo", "100 Gbps+", "Kilómetros", "Total (usa luz)"],
        ["WiFi 6 (5 GHz)", "Hasta 2.4 Gbps (teórico)", "30 - 50 metros", "Baja (sufre interferencias)"]
      ]
    },
    videos: [
      { titulo: "Topologías de red explicadas con ejemplos", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v4_1", duracion: "14:30" },
      { titulo: "Diferencias entre Cable UTP, STP y Fibra Óptica", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v4_2", duracion: "16:45" },
      { titulo: "¿Cuándo usar Fibra Óptica Monomodo vs Multimodo?", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v4_3", duracion: "12:20" },
      { titulo: "WiFi 2.4GHz vs 5GHz: ¿Cuál elegir?", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v4_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-003-2do-t1-5", modulo: "esp-003", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "El Modelo OSI y la suite de protocolos TCP/IP",
    introduccion: "Para que dos computadoras se comuniquen, deben seguir un conjunto de reglas llamadas protocolos. El Modelo OSI es un marco teórico de 7 capas que describe cómo deberían funcionar las redes. TCP/IP es el modelo real de 4 capas que usa Internet. Entender estas capas es vital para diagnosticar en qué punto de la red ocurre un fallo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cuando envías un mensaje por WhatsApp, tu teléfono no envía el texto de una sola vez. Lo divide en pequeños 'paquetes', le agrega direcciones (Capa de Red), se asegura de que lleguen (Capa de Transporte) y los convierte en señales eléctricas o de radio (Capa de Acceso a la Red). Todo esto ocurre en milisegundos." },
    paraQueSirve: "• Comprender el proceso de encapsulamiento y desencapsulamiento de datos\n• Diferenciar entre el modelo teórico OSI y el modelo práctico TCP/IP\n• Identificar en qué capa opera cada dispositivo de red (Switch, Router, etc.)\n• Diagnosticar problemas de red de forma estructurada",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 El Modelo OSI (7 Capas)", contenido: "<p>Open Systems Interconnection. De arriba (más cerca del usuario) hacia abajo (más cerca del cable):</p><ol style='padding-left:1.5rem;'><li><strong>Aplicación:</strong> Interfaz con el usuario (HTTP, FTP, SMTP).</li><li><strong>Presentación:</strong> Formato y cifrado de datos (JPEG, ASCII, SSL/TLS).</li><li><strong>Sesión:</strong> Establece, mantiene y termina conexiones.</li><li><strong>Transporte:</strong> Entrega confiable de extremo a extremo, control de flujo (TCP, UDP).</li><li><strong>Red:</strong> Direccionamiento lógico (IP) y enrutamiento entre redes (Routers).</li><li><strong>Enlace de Datos:</strong> Direccionamiento físico (MAC) y acceso al medio (Switches).</li><li><strong>Física:</strong> Transmisión de bits puros a través del medio (cables, señales de radio).</li></ol>" },
        { titulo: "5.2 El Modelo TCP/IP (4 Capas)", contenido: "<p>Es el modelo que realmente usa Internet. Agrupa las funciones del OSI:</p><ol style='padding-left:1.5rem;'><li><strong>Aplicación:</strong> Combina las capas de Aplicación, Presentación y Sesión del OSI. Protocolos: HTTP, DNS, DHCP.</li><li><strong>Transporte:</strong> Igual que en OSI. Protocolos: TCP (confiable, con acuse de recibo) y UDP (rápido, sin garantías, para video/streaming).</li><li><strong>Internet (Red):</strong> Igual que la capa de Red del OSI. Protocolo principal: IPv4 / IPv6.</li><li><strong>Acceso a la Red:</strong> Combina las capas de Enlace y Física del OSI. Incluye Ethernet, WiFi, MAC.</li></ol>" },
        { titulo: "5.3 Encapsulamiento de Datos", contenido: "<p>Cuando envías datos, bajan por las capas y cada una les agrega información (cabecera):</p><ul style='padding-left:1.5rem;'><li><strong>Datos (Capa Aplicación):</strong> El mensaje original.</li><li><strong>Segmento (Capa Transporte):</strong> Se agregan puertos (ej. Puerto 80 para web).</li><li><strong>Paquete (Capa Red):</strong> Se agregan direcciones IP de origen y destino.</li><li><strong>Trama (Capa Enlace):</strong> Se agregan direcciones MAC de origen y destino.</li><li><strong>Bits (Capa Física):</strong> Se convierte en señales eléctricas o de luz.</li></ul>" },
        { titulo: "5.4 Dispositivos por capa", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Capa 1 (Física):</strong> Cables, Hubs, Repetidores.</li><li><strong>Capa 2 (Enlace):</strong> Switches, Puntos de Acceso (AP), Tarjetas de Red (NIC).</li><li><strong>Capa 3 (Red):</strong> Routers, Firewalls de capa 3.</li><li><strong>Capa 4 y superiores:</strong> Firewalls de aplicación, Servidores Proxy, Computadoras finales.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Jerárquico", explicacion: "Cada capa tiene una función específica y depende de la inferior." },
      { titulo: "Estándar", explicacion: "Permite que equipos de diferentes fabricantes se comuniquen." },
      { titulo: "Modular", explicacion: "Se puede actualizar una capa sin afectar a las demás." },
      { titulo: "Universal", explicacion: "TCP/IP es el idioma común de todo el planeta." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Diagnóstico", explicacion: "Permite aislar fallos a una capa específica." },
        { titulo: "Interoperabilidad", explicacion: "Garantiza que un iPhone pueda hablar con un servidor Linux." },
        { titulo: "Educativo", explicacion: "El modelo OSI es la mejor forma de aprender redes." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "El modelo OSI de 7 capas puede ser abrumador al inicio." },
        { titulo: "Overhead", explicacion: "El encapsulamiento agrega bytes extra a cada paquete, reduciendo ligeramente la eficiencia." }
      ]
    },
    cuadroComparativo: {
      titulo: "Modelo OSI vs. Modelo TCP/IP",
      columnas: ["Modelo OSI (7 capas)", "Modelo TCP/IP (4 capas)", "Protocolos de ejemplo"],
      filas: [
        ["7. Aplicación", "1. Aplicación", "HTTP, FTP, DNS"],
        ["6. Presentación", "1. Aplicación", "ASCII, JPEG, TLS"],
        ["5. Sesión", "1. Aplicación", "NetBIOS, RPC"],
        ["4. Transporte", "2. Transporte", "TCP, UDP"],
        ["3. Red", "3. Internet", "IPv4, IPv6, ICMP"],
        ["2. Enlace de Datos", "4. Acceso a la Red", "Ethernet, WiFi, MAC"],
        ["1. Física", "4. Acceso a la Red", "UTP, Fibra, Radio"]
      ]
    },
    videos: [
      { titulo: "El Modelo OSI explicado de forma sencilla", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v5_1", duracion: "15:30" },
      { titulo: "Diferencias entre OSI y TCP/IP", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v5_2", duracion: "12:45" },
      { titulo: "Proceso de Encapsulamiento de datos paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v5_3", duracion: "14:20" },
      { titulo: "TCP vs UDP: ¿Cuál es la diferencia?", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v5_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-003-2do-t1-6", modulo: "esp-003", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Dispositivos de interconexión de redes",
    introduccion: "Una red no es solo un conjunto de cables; necesita dispositivos inteligentes que dirijan el tráfico. Desde el humilde Hub hasta el sofisticado Router, cada dispositivo opera en una capa específica del modelo OSI y cumple una función vital para que los datos lleguen a su destino.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un Hub (concentrador) es tan 'tonto' que cuando recibe un dato, lo replica y lo envía por TODOS sus puertos, sin importar a quién vaya dirigido. Esto genera colisiones y lentitud. Por eso han sido completamente reemplazados por Switches, que son inteligentes y envían el dato solo al puerto de destino." },
    paraQueSirve: "• Diferenciar las funciones de Hubs, Switches, Routers y Access Points\n• Seleccionar el dispositivo adecuado para cada segmento de la red\n• Comprender cómo se mueven los datos a través de una red\n• Diagnosticar problemas de conectividad a nivel de hardware",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Repetidor y Hub (Capa 1 - Física)", contenido: "<p><strong>Repetidor:</strong> Recibe una señal debilitada, la limpia y la retransmite con mayor potencia para extender la distancia del cable.</p><p><strong>Hub (Concentrador):</strong> Es un repetidor de múltiples puertos. Conecta varios dispositivos, pero opera en modo 'half-duplex' (no puede enviar y recibir al mismo tiempo) y envía todo el tráfico a todos los puertos, creando un único 'dominio de colisión'. <strong>Obsoleto en redes modernas.</strong></p>" },
        { titulo: "6.2 Switch (Conmutador) (Capa 2 - Enlace de Datos)", contenido: "<p>Es el dispositivo central de las LAN modernas. A diferencia del Hub, el Switch es inteligente:</p><ul style='padding-left:1.5rem;'><li>Aprende las direcciones MAC de los dispositivos conectados a cada puerto y las guarda en una 'Tabla MAC'.</li><li>Cuando recibe una trama, la envía <strong>únicamente</strong> al puerto donde está el dispositivo de destino.</li><li>Permite comunicación 'full-duplex' (enviar y recibir simultáneamente).</li><li>Elimina las colisiones, creando un 'dominio de colisión' por cada puerto.</li><li><strong>Switch de Capa 3:</strong> Algunos switches avanzados pueden hacer enrutamiento básico (funciones de IP).</li></ul>" },
        { titulo: "6.3 Router (Enrutador) (Capa 3 - Red)", contenido: "<p>Es el dispositivo que conecta <strong>diferentes redes</strong> (ej. tu red LAN doméstica con la red WAN de Internet).</p><ul style='padding-left:1.5rem;'><li>Toma decisiones basadas en <strong>direcciones IP</strong> (no MAC).</li><li>Utiliza una 'Tabla de Enrutamiento' para determinar el mejor camino hacia el destino.</li><li>Proporciona servicios como NAT (Traducción de Direcciones de Red), permitiendo que múltiples dispositivos de tu casa compartan una sola IP pública de Internet.</li><li>Actúa como una barrera de seguridad básica (Firewall).</li></ul>" },
        { titulo: "6.4 Access Point (Punto de Acceso) y Wireless Router", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Access Point (AP):</strong> Extiende una red cableada al ámbito inalámbrico. Conecta dispositivos WiFi a la red LAN. Opera principalmente en Capa 2.</li><li><strong>Wireless Router (Router Inalámbrico):</strong> El dispositivo que tienes en casa. Es un dispositivo 'todo en uno' que incluye: un Router, un Switch de 4 puertos, un Access Point WiFi y un Firewall básico.</li></ul>" },
        { titulo: "6.5 Modem (Modulador-Demodulador)", contenido: "<p>Convierte las señales digitales de la computadora en señales analógicas (o de luz/radio) aptas para el medio de transmisión del proveedor de internet (línea telefónica, cable coaxial o fibra), y viceversa. Hoy en día, suele estar integrado en el Router (Gateway residencial).</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Especializado", explicacion: "Cada dispositivo resuelve un problema de conectividad específico." },
      { titulo: "Jerárquico", explicacion: "Se organizan en capas (Acceso, Distribución, Núcleo)." },
      { titulo: "Evolucionado", explicacion: "De dispositivos tontos (Hub) a dispositivos inteligentes y programables." },
      { titulo: "Interoperable", explicacion: "Trabajan juntos gracias a estándares como IEEE 802.3 (Ethernet)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Los switches optimizan el tráfico y eliminan colisiones." },
        { titulo: "Conectividad global", explicacion: "Los routers hacen posible Internet." },
        { titulo: "Movilidad", explicacion: "Los AP permiten la conexión sin cables." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Los switches y routers empresariales son costosos." },
        { titulo: "Punto de fallo", explicacion: "Si el router principal cae, se pierde la conexión a Internet." },
        { titulo: "Complejidad", explicacion: "Configurar routers y switches requiere conocimientos avanzados." }
      ]
    },
    cuadroComparativo: {
      titulo: "Hub vs. Switch vs. Router",
      columnas: ["Dispositivo", "Capa OSI", "Toma decisiones basadas en", "Dominio de colisión"],
      filas: [
        ["Hub", "1 (Física)", "Nada (repite todo)", "Uno grande (todos los puertos)"],
        ["Switch", "2 (Enlace)", "Dirección MAC", "Uno por cada puerto"],
        ["Router", "3 (Red)", "Dirección IP", "Separa redes (no propaga colisiones)"]
      ]
    },
    videos: [
      { titulo: "Diferencia entre Hub, Switch y Router", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v6_1", duracion: "12:30" },
      { titulo: "Cómo funciona un Switch y la tabla MAC", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v6_2", duracion: "14:45" },
      { titulo: "Qué hace un Router y qué es el NAT", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v6_3", duracion: "16:20" },
      { titulo: "Diferencia entre Access Point y Router Inalámbrico", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v6_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-003-2do-t1-7", modulo: "esp-003", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Direccionamiento MAC y el dominio de broadcast",
    introduccion: "Para que los dispositivos en una red local (LAN) se encuentren, necesitan una identificación física única e inmutable. Esta es la dirección MAC (Media Access Control). A diferencia de la IP, que puede cambiar, la MAC viene grabada de fábrica en la tarjeta de red. Entender cómo funciona es clave para la seguridad y el diagnóstico de red.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una dirección MAC tiene 48 bits (6 bytes) y se representa en hexadecimal (ej. 00:1A:2B:3C:4D:5E). Los primeros 3 bytes identifican al fabricante (OUI), por lo que al ver una MAC, ¡puedes saber si la tarjeta de red es de Intel, Apple o Cisco!" },
    paraQueSirve: "• Identificar dispositivos de forma única a nivel de hardware\n• Comprender cómo los switches dirigen el tráfico dentro de una LAN\n• Diferenciar entre unicast, multicast y broadcast\n• Implementar filtros de seguridad básicos (Filtrado MAC)",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Estructura de la dirección MAC", contenido: "<p>Es un identificador de 48 bits, escrito en 6 pares de dígitos hexadecimales separados por dos puntos o guiones.</p><ul style='padding-left:1.5rem;'><li><strong>OUI (Organizationally Unique Identifier):</strong> Los primeros 24 bits (3 bytes). Asignado por el IEEE al fabricante (ej. 00:50:56 es VMware).</li><li><strong>NIC Specific:</strong> Los últimos 24 bits (3 bytes). Asignado por el fabricante de forma única a cada tarjeta de red producida.</li><li><strong>Bit de broadcast/multicast:</strong> El bit menos significativo del primer byte indica si la trama es para un solo dispositivo (0) o para un grupo (1).</li></ul>" },
        { titulo: "7.2 Comunicación en la Capa de Enlace: Unicast, Multicast, Broadcast", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Unicast:</strong> Comunicación de uno a uno. La trama tiene la MAC de origen y la MAC específica de destino. (Ej. Tu PC hablando con el servidor).</li><li><strong>Multicast:</strong> Comunicación de uno a un grupo específico de dispositivos que se han suscrito a esa dirección MAC multicast (usado en streaming de video o protocolos de enrutamiento).</li><li><strong>Broadcast:</strong> Comunicación de uno a todos. La dirección MAC de destino es <code>FF:FF:FF:FF:FF:FF</code>. Todos los dispositivos de la LAN deben procesar esta trama. (Ej. Una solicitud ARP preguntando '¿Quién tiene esta IP?').</li></ul>" },
        { titulo: "7.3 El papel del Switch y la Tabla MAC", contenido: "<p>Un switch aprende de forma dinámica:</p><ol style='padding-left:1.5rem;'><li>Cuando la PC A envía datos a la PC B, el switch lee la <strong>MAC de origen</strong> (PC A) y la asocia con el <strong>puerto</strong> por el que entró. Lo guarda en su tabla.</li><li>Luego mira la <strong>MAC de destino</strong> (PC B).</li><li>Si la MAC de destino ya está en su tabla, envía la trama <strong>solo</strong> por ese puerto (Unicast).</li><li>Si <strong>no</strong> conoce la MAC de destino, envía la trama por <strong>todos</strong> los puertos excepto el de origen. Esto se llama <strong>Broadcast de desconocido</strong> (Unknown Unicast Flood).</li></ol>" },
        { titulo: "7.4 Protocolo ARP (Address Resolution Protocol)", contenido: "<p>Es el puente entre la Capa 3 (IP) y la Capa 2 (MAC). Cuando tu computadora quiere hablar con otra en la misma red, conoce su IP, pero <strong>necesita su MAC</strong> para crear la trama.</p><ul style='padding-left:1.5rem;'><li>Tu PC envía un <strong>ARP Request</strong> (Broadcast): '¿Quién tiene la IP 192.168.1.50? Dile a mi MAC'. </li><li>La PC con esa IP responde con un <strong>ARP Reply</strong> (Unicast): 'Yo tengo esa IP, mi MAC es AA:BB:CC...'. </li><li>Tu PC guarda esta relación en su <strong>Tabla ARP</strong> (caché) para no tener que preguntar de nuevo inmediatamente.</li></ul>" },
        { titulo: "7.5 Seguridad y Filtrado MAC", content: "<p>Aunque una MAC se puede 'spoofear' (falsificar) por software, el filtrado MAC sigue siendo una capa básica de seguridad:</p><ul style='padding-left:1.5rem;'><li><strong>Port Security en Switches:</strong> Configurar un puerto para que solo aprenda una o dos MACs específicas. Si se conecta un dispositivo no autorizado, el switch apaga el puerto.</li><li><strong>Filtrado MAC en WiFi:</strong> Permitir o denegar la conexión a la red inalámbrica basándose en la dirección MAC del dispositivo. (Nota: No es seguro por sí solo debido al spoofing, pero es un disuasivo básico).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Física", explicacion: "Asignada al hardware, no a la red lógica." },
      { titulo: "Plana", explicacion: "No tiene estructura jerárquica como la IP (no indica red ni host)." },
      { titulo: "Única", explicacion: "No deberían existir dos MAC iguales en la misma LAN." },
      { titulo: "Local", explicacion: "Solo es relevante dentro de la misma red de broadcast (LAN)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Identificación precisa", explicacion: "Permite saber exactamente qué dispositivo físico está en la red." },
        { titulo: "Eficiencia del Switch", explicacion: "La tabla MAC permite un reenvío rápido y sin colisiones." },
        { titulo: "Resolución de nombres", explicacion: "ARP es rápido y esencial para la comunicación local." }
      ],
      desventajas: [
        { titulo: "No enrutabble", explicacion: "Las direcciones MAC no pueden cruzar un router." },
        { titulo: "Falsificable", explicacion: "El MAC Spoofing permite a un atacante suplantar una identidad de hardware." },
        { titulo: "Broadcast storms", explicacion: "Demasiados broadcasts (como ARP) pueden saturar una red lenta." }
      ]
    },
    cuadroComparativo: {
      titulo: "Dirección IP vs. Dirección MAC",
      columnas: ["Característica", "Dirección IP (Capa 3)", "Dirección MAC (Capa 2)"],
      filas: [
        ["Propósito", "Identificación lógica y enrutamiento global", "Identificación física y entrega local"],
        ["Longitud", "32 bits (IPv4) o 128 bits (IPv6)", "48 bits"],
        ["Formato", "Decimal (192.168.1.1)", "Hexadecimal (00:1A:2B:3C:4D:5E)"],
        ["Asignación", "Manual (estática) o por DHCP (dinámica)", "Grabada por el fabricante (quemada en la NIC)"],
        ["Cambio", "Cambia al moverse de red", "No cambia (a menos que se falsifique)"],
        ["Alcance", "Extremo a extremo (End-to-End)", "Salto a salto (Hop-by-Hop)"]
      ]
    },
    videos: [
      { titulo: "¿Qué es una dirección MAC y para qué sirve?", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v7_1", duracion: "11:30" },
      { titulo: "Cómo funciona el protocolo ARP paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v7_2", duracion: "14:45" },
      { titulo: "Cómo un Switch aprende direcciones MAC", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v7_3", duracion: "12:20" },
      { titulo: "Diferencias clave entre IP y MAC", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v7_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-003-2do-t1-8", modulo: "esp-003", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Cableado estructurado: Normas T568A y T568B",
    introduccion: "El cableado estructurado es el sistema nervioso de cualquier edificio moderno. No se trata solo de 'conectar cables', sino de seguir estándares internacionales que garantizan la velocidad, la mínima interferencia y la capacidad de diagnóstico. Dominar el ponchado de cables UTP bajo las normas T568A y T568B es una habilidad práctica fundamental.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Aunque existen 8 hilos (4 pares) en un cable de red, para una conexión de 10/100 Mbps (Fast Ethernet) solo se usan 4 hilos (los pares 2 y 3: Naranja y Verde). Sin embargo, para 1000 Mbps (Gigabit Ethernet) y PoE (Power over Ethernet), se requieren los 8 hilos. Por eso siempre se debe ponchar el cable completo." },
    paraQueSirve: "• Identificar las categorías de cable UTP (Cat5e, Cat6, Cat6a)\n• Comprender la importancia del trenzado para la cancelación de interferencias\n• Aplicar correctamente las normas de colores T568A y T568B\n• Fabricar cables rectos (Straight-through) y cruzados (Crossover)",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Categorías de cable UTP (Unshielded Twisted Pair)", contenido: "<p>El rendimiento del cable depende de su categoría (Cat):</p><ul style='padding-left:1.5rem;'><li><strong>Cat5e:</strong> Hasta 1 Gbps a 100 metros. El estándar mínimo actual.</li><li><strong>Cat6:</strong> Hasta 1 Gbps (y 10 Gbps a distancias cortas, < 55m). Tiene un separador de plástico interno para reducir la diafonía (crosstalk).</li><li><strong>Cat6a:</strong> 10 Gbps a 100 metros. Blindaje mejorado, ideal para entornos con interferencias.</li><li><strong>Cat7/Cat8:</strong> Para centros de datos de ultra alta velocidad (40 Gbps - 200 Gbps), con blindaje individual por par.</li></ul>" },
        { titulo: "8.2 La importancia del trenzado y la diafonía", contenido: "<p>Los cables no están rectos; están trenzados en pares. ¿Por qué?</p><ul style='padding-left:1.5rem;'><li><strong>Cancelación electromagnética:</strong> Cuando la corriente fluye por un cable, genera un campo electromagnético que puede interferir con el cable vecino (diafonía o crosstalk). Al trenzarlos, las interferencias se cancelan mutuamente.</li><li><strong>Regla de oro:</strong> Al ponchar un conector RJ45, se debe <strong>destrenzar lo menos posible</strong> (menos de 1.3 cm o media pulgada) para mantener la integridad de la señal.</li></ul>" },
        { titulo: "8.3 Normas de ponchado: T568A y T568B", contenido: "<p>La TIA/EIA define dos estándares de orden de colores para los 8 hilos. <strong>Ambos son igualmente válidos</strong>, lo importante es la consistencia:</p><p style='text-align:center; font-family:monospace; background:#f4f4f4; padding:10px; border-radius:5px;'><strong>T568A:</strong> Blanco-Verde, Verde, Blanco-Naranja, Azul, Blanco-Azul, Naranja, Blanco-Café, Café.</p><p style='text-align:center; font-family:monospace; background:#f4f4f4; padding:10px; border-radius:5px;'><strong>T568B:</strong> Blanco-Naranja, Naranja, Blanco-Verde, Azul, Blanco-Azul, Verde, Blanco-Café, Café.</p><p><em>Nota: La única diferencia entre A y B es que se intercambian el par Naranja y el par Verde.</em></p>" },
        { titulo: "8.4 Tipos de cables: Recto vs. Cruzado", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Cable Recto (Straight-through):</strong> T568B en ambos extremos (o T568A en ambos). Se usa para conectar dispositivos <strong>diferentes</strong> (ej. PC a Switch, Router a Switch). <strong>Es el más usado (99% de los casos).</strong></li><li><strong>Cable Cruzado (Crossover):</strong> T568A en un extremo y T568B en el otro. Se usaba antiguamente para conectar dispositivos <strong>iguales</strong> (ej. PC a PC, Switch a Switch). <em>Nota: Los dispositivos modernos tienen 'Auto-MDIX', que detecta y corrige el tipo de cable automáticamente, haciendo el cable cruzado obsoleto en la práctica.</em></li></ul>" },
        { titulo: "8.5 Herramientas y proceso de ponchado", contenido: "<ol style='padding-left:1.5rem;'><li><strong>Pelar:</strong> Usar la herramienta pelacables para retirar unos 3 cm de la chaqueta exterior sin dañar los hilos.</li><li><strong>Destrenzar y alinear:</strong> Destrenzar los pares y alinearlos en el orden de colores correcto (ej. T568B). Cortar las puntas de forma recta y pareja, dejando unos 1.3 cm de cable.</li><li><strong>Insertar:</strong> Introducir los hilos en el conector RJ45 con los contactos dorados hacia arriba. Asegurarse de que cada hilo llegue hasta el fondo y que la chaqueta del cable entre en el conector (para alivio de tensión).</li><li><strong>Crimpar:</strong> Usar la crimpadora para presionar los contactos dorados y que penetren en el aislamiento de cada hilo, creando el contacto eléctrico.</li><li><strong>Verificar:</strong> Usar un probador de cables (cable tester) para verificar que los 8 LEDs se enciendan en el orden correcto (1 al 8).</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estandarizado", explicacion: "Sigue normas internacionales (TIA/EIA) para garantizar compatibilidad." },
      { titulo: "Físico", explicacion: "Requiere destreza manual y herramientas específicas." },
      { titulo: "Crítico", explicacion: "Un mal ponchado causa fallos intermitentes difíciles de diagnosticar." },
      { titulo: "Económico", explicacion: "El cable UTP es la solución de conectividad más barata y eficaz." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Alto rendimiento", explicacion: "Cat6 soporta Gigabit Ethernet de forma fiable." },
        { titulo: "Flexibilidad", explicacion: "Fácil de instalar y modificar en comparación con la fibra." },
        { titulo: "Diagnóstico", explicacion: "Un probador de cables identifica fallos de ponchado en segundos." }
      ],
      desventajas: [
        { titulo: "Distancia limitada", explicacion: "Máximo 100 metros por segmento." },
        { titulo: "Interferencia", explicacion: "El UTP es susceptible a interferencias electromagnéticas fuertes (motores, luces fluorescentes)." },
        { titulo: "Error humano", explicacion: "Un ponchado mal hecho es la causa #1 de fallos en redes nuevas." }
      ]
    },
    cuadroComparativo: {
      titulo: "T568A vs. T568B",
      columnas: ["Pin", "Norma T568A", "Norma T568B", "Uso típico"],
      filas: [
        ["1", "Blanco-Verde", "Blanco-Naranja", "Tx+ (Transmisión)"],
        ["2", "Verde", "Naranja", "Tx- (Transmisión)"],
        ["3", "Blanco-Naranja", "Blanco-Verde", "Rx+ (Recepción)"],
        ["4", "Azul", "Azul", "Uso libre / PoE"],
        ["5", "Blanco-Azul", "Blanco-Azul", "Uso libre / PoE"],
        ["6", "Naranja", "Verde", "Rx- (Recepción)"],
        ["7", "Blanco-Café", "Blanco-Café", "Uso libre / PoE"],
        ["8", "Café", "Café", "Uso libre / PoE"]
      ]
    },
    videos: [
      { titulo: "Cómo ponchar un cable de red RJ45 paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v8_1", duracion: "12:30" },
      { titulo: "Diferencia entre T568A y T568B", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v8_2", duracion: "08:45" },
      { titulo: "Cable Recto vs. Cable Cruzado: Cuándo usar cada uno", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v8_3", duracion: "10:20" },
      { titulo: "Cómo usar un probador de cables de red", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v8_4", duracion: "07:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-003-2do-t1-9", modulo: "esp-003", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Herramientas de diagnóstico básico de red en línea de comandos",
    introduccion: "Cuando un usuario dice 'no tengo internet', un técnico profesional no adivina; diagnostica. Las utilidades de línea de comandos integradas en Windows, Linux y macOS son las primeras y más poderosas herramientas para aislar si el problema es local, de la red o de Internet.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El comando 'ping' debe su nombre al sonido del sonar de los submarinos. Fue creado en 1983 por Mike Muuss para diagnosticar problemas en una red. Envía un paquete ICMP 'Echo Request' y espera un 'Echo Reply', midiendo el tiempo que tarda en milisegundos (latencia)." },
    paraQueSirve: "• Verificar la conectividad de red paso a paso\n• Identificar si el fallo es en la tarjeta de red, el router local o el proveedor de Internet\n• Resolver nombres de dominio a direcciones IP\n• Rastrear la ruta que siguen los paquetes a través de Internet",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 ipconfig (Windows) / ifconfig o ip (Linux/macOS)", contenido: "<p>Muestra la configuración actual de la red del dispositivo.</p><ul style='padding-left:1.5rem;'><li><strong>ipconfig (Windows):</strong> Muestra la dirección IPv4, la máscara de subred y la puerta de enlace predeterminada (Gateway).</li><li><strong>ipconfig /all:</strong> Muestra información detallada, incluyendo la dirección MAC física y los servidores DNS asignados.</li><li><strong>ipconfig /release y /renew:</strong> Libera y solicita una nueva dirección IP al servidor DHCP (útil si la PC tiene una IP de APIPA 169.254.x.x).</li><li><strong>ifconfig / ip a (Linux):</strong> El equivalente en sistemas Unix.</li></ul>" },
        { titulo: "9.2 ping: La prueba de conectividad básica", contenido: "<p>Verifica si un host es alcanzable y mide la latencia.</p><ul style='padding-left:1.5rem;'><li><strong>Sintaxis:</strong> <code>ping [dirección IP o nombre de dominio]</code></li><li><strong>Diagnóstico escalonado:</strong><ol style='padding-left:1.5rem;'><li><code>ping 127.0.0.1</code> (Loopback): Prueba que la pila TCP/IP de tu propia PC funciona.</li><li><code>ping [Tu_IP]</code>: Prueba que tu tarjeta de red está bien configurada.</li><li><code>ping [IP_del_Gateway]</code>: Prueba que tu PC se comunica con el router local (cable y switch funcionan).</li><li><code>ping 8.8.8.8</code> (DNS de Google): Prueba que tienes salida a Internet.</li><li><code>ping google.com</code>: Prueba que la resolución de nombres (DNS) funciona.</li></ol></li></ul>" },
        { titulo: "9.3 tracert (Windows) / traceroute (Linux/macOS)", contenido: "<p>Muestra la ruta (los 'saltos' o routers) que siguen los paquetes para llegar al destino.</p><ul style='padding-left:1.5rem;'><li><strong>Uso:</strong> <code>tracert google.com</code></li><li><strong>Diagnóstico:</strong> Si el ping falla, tracert te dice exactamente <strong>dónde</strong> se detiene. Si se detiene en el primer salto, el problema es tu router. Si se detiene en el salto 8, el problema es del proveedor de Internet o de la red intermedia.</li><li>Muestra la latencia en milisegundos de cada salto.</li></ul>" },
        { titulo: "9.4 nslookup y dig: Diagnóstico de DNS", contenido: "<p>Cuando puedes acceder por IP (8.8.8.8) pero no por nombre (google.com), el problema es el DNS.</p><ul style='padding-left:1.5rem;'><li><strong>nslookup [dominio]:</strong> Consulta al servidor DNS configurado y devuelve la dirección IP asociada al nombre. Ej: <code>nslookup microsoft.com</code>.</li><li><strong>nslookup:</strong> (sin argumentos) Entra en modo interactivo, donde puedes cambiar el servidor DNS a consultar (ej. <code>server 8.8.8.8</code>) para verificar si el problema es tu DNS local o el del proveedor.</li></ul>" },
        { titulo: "9.5 arp: Visualización de la tabla ARP", contenido: "<p>Muestra la correspondencia entre direcciones IP y direcciones MAC que tu computadora ha aprendido recientemente.</p><ul style='padding-left:1.5rem;'><li><strong>Comando:</strong> <code>arp -a</code></li><li><strong>Uso:</strong> Útil para detectar conflictos de IP (dos dispositivos con la misma IP pero diferente MAC) o para verificar la MAC del gateway.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Nativa", explicacion: "No requiere instalación de software adicional." },
      { titulo: "Rápida", explicacion: "Proporciona resultados en milisegundos." },
      { titulo: "Escalonada", explicacion: "Permite aislar el problema capa por capa." },
      { titulo: "Universal", explicacion: "Conceptos aplicables en Windows, Linux, macOS y redes." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Precisión", explicacion: "Elimina las conjeturas sobre la causa del fallo." },
        { titulo: "Gratuita", explicacion: "Incluida en todos los sistemas operativos." },
        { titulo: "Versátil", explicacion: "Sirve para redes locales y para Internet." }
      ],
      desventajas: [
        { titulo: "Interfaz de texto", explicacion: "Puede intimidar a usuarios no técnicos." },
        { titulo: "Bloqueo por Firewall", explicacion: "Muchos servidores bloquean los paquetes ICMP (ping), dando falsos negativos de 'caído'." }
      ]
    },
    cuadroComparativo: {
      titulo: "Resumen de Comandos de Diagnóstico",
      columnas: ["Comando", "Función principal", "Capa OSI que verifica"],
      filas: [
        ["ipconfig / ip a", "Ver configuración de red local (IP, Máscara, Gateway)", "Capa 3 (Red)"],
        ["ping", "Probar conectividad y latencia con otro host", "Capa 3 (Red)"],
        ["tracert", "Ver la ruta y los saltos hasta un destino", "Capa 3 (Red)"],
        ["nslookup", "Probar la resolución de nombres de dominio (DNS)", "Capa 7 (Aplicación)"],
        ["arp -a", "Ver la tabla de traducción IP a MAC", "Capa 2/3 (Enlace/Red)"]
      ]
    },
    videos: [
      { titulo: "Cómo diagnosticar problemas de red con ping y tracert", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v9_1", duracion: "14:30" },
      { titulo: "Uso de ipconfig y resolución de problemas de IP", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v9_2", duracion: "11:45" },
      { titulo: "Cómo usar nslookup para diagnosticar fallos de DNS", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v9_3", duracion: "10:20" },
      { titulo: "Comandos de red esenciales que todo técnico debe saber", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v9_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-003-2do-t1-10", modulo: "esp-003", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Introducción a la seguridad en redes locales",
    introduccion: "Una red sin seguridad es una invitación abierta a ataques. Desde el acceso no autorizado a archivos hasta la interceptación de contraseñas, las amenazas son reales. Implementar medidas básicas de seguridad en la LAN y la WLAN es una responsabilidad crítica del técnico de soporte.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El protocolo WEP (Wired Equivalent Privacy), usado en los primeros días del WiFi, puede ser descifrado por un atacante en menos de 5 minutos con herramientas gratuitas. Por eso, hoy en día es obligatorio usar como mínimo WPA2, y preferiblemente WPA3." },
    paraQueSirve: "• Proteger la confidencialidad e integridad de los datos en la red\n• Prevenir el acceso no autorizado de dispositivos a la red local\n• Configurar una red WiFi doméstica o de oficina de forma segura\n• Entender las amenazas básicas como el sniffing y el spoofing",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Principios de la seguridad en redes (CIA)", contenido: "<p>Todo esfuerzo de seguridad busca proteger tres pilares:</p><ul style='padding-left:1.5rem;'><li><strong>Confidencialidad:</strong> Solo las personas autorizadas pueden ver los datos (ej. mediante cifrado).</li><li><strong>Integridad:</strong> Los datos no son alterados durante la transmisión (ej. mediante hashes).</li><li><strong>Disponibilidad:</strong> La red y los servicios están accesibles cuando se necesitan (protección contra ataques de Denegación de Servicio - DoS).</li></ul>" },
        { titulo: "10.2 Seguridad en redes inalámbricas (WiFi)", contenido: "<p>El medio de transmisión es el aire, cualquiera puede intentar conectarse. Medidas esenciales:</p><ul style='padding-left:1.5rem;'><li><strong>Cifrado:</strong> Usar <strong>WPA2-AES</strong> o <strong>WPA3</strong>. <strong>Nunca</strong> usar WEP o WPA (TKIP), ya que son vulnerables.</li><li><strong>Contraseña fuerte:</strong> Mínimo 12 caracteres, combinando mayúsculas, minúsculas, números y símbolos. Evitar palabras del diccionario.</li><li><strong>Cambio de credenciales por defecto:</strong> Cambiar el usuario y contraseña de administración del router (no solo la clave del WiFi).</li><li><strong>Desactivar WPS:</strong> Wi-Fi Protected Setup tiene vulnerabilidades conocidas que permiten adivinar la clave por fuerza bruta.</li></ul>" },
        { titulo: "10.3 Seguridad en redes cableadas (Switches)", contenido: "<p>El cableado es más seguro que el WiFi, pero no invulnerable:</p><ul style='padding-left:1.5rem;'><li><strong>Desactivar puertos no usados:</strong> En un switch gestionable, deshabilitar los puertos que no tienen un dispositivo conectado para evitar que alguien conecte una laptop no autorizada.</li><li><strong>Port Security:</strong> Limitar el número de direcciones MAC que pueden aprenderse en un puerto, o vincular un puerto a una MAC específica.</li><li><strong>Segmentación (VLANs):</strong> Dividir la red lógica en redes virtuales separadas (ej. una VLAN para empleados, otra para invitados, otra para servidores), limitando el alcance de un posible ataque.</li></ul>" },
        { titulo: "10.4 El Firewall: La primera línea de defensa", contenido: "<p>Un firewall (cortafuegos) filtra el tráfico de red basándose en reglas de seguridad.</p><ul style='padding-left:1.5rem;'><li><strong>Firewall de Red:</strong> Dispositivo (o software en el router) que filtra el tráfico entre la red interna (LAN) y externa (Internet). Bloquea conexiones entrantes no solicitadas.</li><li><strong>Firewall de Host:</strong> Software en la computadora individual (ej. Firewall de Windows Defender). Controla qué aplicaciones pueden comunicarse con la red.</li><li><strong>Regla básica:</strong> 'Denegar todo por defecto, permitir solo lo necesario'.</li></ul>" },
        { titulo: "10.5 Amenazas comunes y buenas prácticas", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Sniffing:</strong> Interceptar y leer tráfico de red. <em>Defensa:</em> Usar protocolos cifrados (HTTPS en lugar de HTTP, SSH en lugar de Telnet).</li><li><strong>Spoofing:</strong> Falsificar una identidad (ej. MAC Spoofing o IP Spoofing). <em>Defensa:</em> Filtrado de puertos y autenticación fuerte.</li><li><strong>Ingeniería Social:</strong> Manipular a las personas para que revelen contraseñas. <em>Defensa:</em> Capacitación y concienciación de los usuarios.</li><li><strong>Buena práctica:</strong> Actualizar constantemente el firmware del router y los sistemas operativos para parchear vulnerabilidades conocidas.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Proactiva", explicacion: "Busca prevenir el ataque antes de que ocurra." },
      { titulo: "En capas", explicacion: "La seguridad debe aplicarse en el dispositivo, el switch y el router." },
      { titulo: "Dinámica", explicacion: "Las amenazas evolucionan, las defensas deben actualizarse." },
      { titulo: "Esencial", explicacion: "No es un lujo, es un requisito básico de cualquier red." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección de datos", explicacion: "Evita robos de información confidencial." },
        { titulo: "Estabilidad", explicacion: "Previene que dispositivos maliciosos saturen la red." },
        { titulo: "Cumplimiento", explicacion: "Satisface requisitos básicos de normativas de protección de datos." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Una mala configuración puede bloquear tráfico legítimo." },
        { titulo: "Falsa sensación de seguridad", explicacion: "Ningún sistema es 100% seguro; el factor humano es el eslabón más débil." }
      ]
    },
    cuadroComparativo: {
      titulo: "Protocolos de Seguridad WiFi",
      columnas: ["Protocolo", "Año", "Cifrado", "Nivel de Seguridad"],
      filas: [
        ["WEP", "1999", "RC4", "Obsoleto e Inseguro (Romper en minutos)"],
        ["WPA", "2003", "TKIP", "Obsoleto (Transición)"],
        ["WPA2", "2004", "AES", "Seguro (Estándar actual mínimo)"],
        ["WPA3", "2018", "AES-256 / SAE", "Muy Seguro (Protección contra fuerza bruta)"]
      ]
    },
    videos: [
      { titulo: "Cómo asegurar tu red WiFi (WPA2/WPA3)", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v10_1", duracion: "12:30" },
      { titulo: "Qué es un Firewall y cómo funciona", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v10_2", duracion: "14:45" },
      { titulo: "Introducción a las VLANs para segmentación de red", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v10_3", duracion: "16:20" },
      { titulo: "Amenazas comunes en redes: Sniffing y Spoofing", url: "https://www.youtube.com/watch?v=esp003_2do_t1_v10_4", duracion: "13:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];