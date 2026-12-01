/**
 * ESP-003: Redes y Conectividad
 * Nivel: 2do BTI | Trimestre 2
 * 10 temas de Fundamentos del Direccionamiento IPv4
 */

export const temasEsp003_2do_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-003-2do-t2-1", modulo: "esp-003", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Estructura de una dirección IPv4",
    introduccion: "La dirección IPv4 es el identificador único que permite a cada dispositivo comunicarse en una red. Comprender su estructura de 32 bits divididos en 4 octetos es el primer paso fundamental para dominar el direccionamiento, el subnetting y toda la lógica de las redes IP.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El espacio total de direcciones IPv4 es de 2^32 = 4,294,967,296 direcciones únicas. Aunque parece mucho, con el crecimiento explosivo de Internet, este espacio se agotó oficialmente en 2011, lo que aceleró la adopción de IPv6." },
    paraQueSirve: "• Identificar un dispositivo de forma única en una red\n• Comprender la notación decimal punteada\n• Relacionar los 32 bits con los 4 octetos\n• Preparar la base para entender máscaras de subred y subnetting",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 ¿Qué es una dirección IPv4?", contenido: "<p>Es un identificador numérico de <strong>32 bits</strong> asignado a cada dispositivo conectado a una red que usa el protocolo IP. Permite que los datos lleguen desde el origen hasta el destino correcto, de forma similar a como una dirección postal permite que una carta llegue a su destinatario.</p>" },
        { titulo: "1.2 Notación decimal punteada", contenido: "<p>Los 32 bits se dividen en <strong>4 grupos de 8 bits</strong> llamados <strong>octetos</strong>. Cada octeto se convierte a decimal (0-255) y se separa con puntos:</p><p style='text-align:center; font-family:monospace; font-size:1.2rem; background:#f4f4f4; padding:10px; border-radius:5px;'>192.168.1.10</p><ul style='padding-left:1.5rem;'><li>192 → Primer octeto</li><li>168 → Segundo octeto</li><li>1 → Tercer octeto</li><li>10 → Cuarto octeto</li></ul>" },
        { titulo: "1.3 Rango de valores por octeto", contenido: "<p>Cada octeto tiene 8 bits, por lo que puede representar valores de:</p><ul style='padding-left:1.5rem;'><li><strong>Mínimo:</strong> 00000000 en binario = 0 en decimal</li><li><strong>Máximo:</strong> 11111111 en binario = 255 en decimal</li></ul><p>Por eso, cada número en una dirección IPv4 siempre está entre <strong>0 y 255</strong>. Una dirección como <code>192.168.1.300</code> es inválida.</p>" },
        { titulo: "1.4 Conversión de un octeto de decimal a binario", contenido: "<p>Usamos la tabla de potencias de 2 que ya conoces:</p><p style='text-align:center; font-family:monospace; font-size:1.1rem; background:#f4f4f4; padding:10px; border-radius:5px;'>128 | 64 | 32 | 16 | 8 | 4 | 2 | 1</p><p><strong>Ejemplo:</strong> Convertir el octeto <code>192</code> a binario.</p><ol style='padding-left:1.5rem;'><li>192 >= 128? Sí → pon 1, resta 64.</li><li>64 >= 64? Sí → pon 1, resta 0.</li><li>El resto es 0, así que los 6 bits restantes son 0.</li><li>Resultado: <code>11000000</code>.</li></ol>" },
        { titulo: "1.5 Partes de una dirección IP: Red y Host", contenido: "<p>Cada dirección IPv4 tiene dos partes fundamentales:</p><ul style='padding-left:1.5rem;'><li><strong>Parte de Red:</strong> Identifica la red a la que pertenece el dispositivo (como el nombre de una calle).</li><li><strong>Parte de Host:</strong> Identifica al dispositivo específico dentro de esa red (como el número de la casa).</li></ul><p>La <strong>máscara de subred</strong> (que veremos en el Tema 3) es la que le dice a la computadora cuántos bits corresponden a la red y cuántos al host.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Única", explicacion: "Cada dispositivo en una misma red debe tener una IP distinta." },
      { titulo: "Jerárquica", explicacion: "Dividida en porción de red y porción de host." },
      { titulo: "De 32 bits", explicacion: "Limitada a 4,294 millones de direcciones únicas." },
      { titulo: "Lógica", explicacion: "No está ligada al hardware físico (a diferencia de la MAC)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Universal", explicacion: "Es el estándar mundial para comunicación en redes." },
        { titulo: "Legible", explicacion: "La notación decimal punteada es fácil para los humanos." },
        { titulo: "Jerárquica", explicacion: "Permite el enrutamiento eficiente en Internet." }
      ],
      desventajas: [
        { titulo: "Espacio agotado", explicacion: "Los 4,294 millones de direcciones ya no son suficientes." },
        { titulo: "Complejidad", explicacion: "Requiere entender binario y máscaras para configurarla bien." },
        { titulo: "Configuración manual", explicacion: "Sin DHCP, configurarla a mano es propenso a errores." }
      ]
    },
    cuadroComparativo: {
      titulo: "Dirección MAC vs. Dirección IP",
      columnas: ["Característica", "Dirección MAC", "Dirección IP"],
      filas: [
        ["Longitud", "48 bits (6 bytes)", "32 bits (4 bytes)"],
        ["Formato", "Hexadecimal (00:1A:2B...)", "Decimal punteado (192.168.1.1)"],
        ["Capa OSI", "Capa 2 (Enlace)", "Capa 3 (Red)"],
        ["Asignación", "Física (de fábrica)", "Lógica (configurable)"],
        ["Alcance", "Solo en la LAN local", "Global (a través de Internet)"],
        ["Cambia al moverse", "No", "Sí (cambia según la red)"]
      ]
    },
    videos: [
      { titulo: "Estructura de una dirección IPv4 explicada", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v1_1", duracion: "12:30" },
      { titulo: "Cómo convertir un octeto de decimal a binario", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v1_2", duracion: "10:45" },
      { titulo: "Partes de una IP: Red y Host", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v1_3", duracion: "14:20" },
      { titulo: "Notación decimal punteada paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v1_4", duracion: "09:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-003-2do-t2-2", modulo: "esp-003", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Clases de direcciones IP (A, B, C, D, E) y sus rangos",
    introduccion: "Originalmente, las direcciones IPv4 se organizaron en 'clases' para facilitar el enrutamiento en los inicios de Internet. Aunque hoy usamos CIDR (Classless Inter-Domain Routing), entender las clases A, B y C sigue siendo fundamental para comprender cómo se divide una dirección en red y host.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La Clase A fue diseñada para organizaciones gigantescas (como el Departamento de Defensa de EE.UU.), con más de 16 millones de hosts por red. Hoy en día, ese esquema es extremadamente ineficiente, por lo que se reemplazó por CIDR y VLSM." },
    paraQueSirve: "• Identificar a qué clase pertenece una dirección IP mirando su primer octeto\n• Comprender el diseño original de Internet\n• Saber cuántos hosts soporta cada clase\n• Entender la evolución hacia CIDR y el subnetting moderno",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 ¿Cómo se identifica la clase de una IP?", contenido: "<p>La clase se determina por los <strong>primeros bits del primer octeto</strong>:</p><ul style='padding-left:1.5rem;'><li><strong>Clase A:</strong> Empieza con bit 0 (0 a 127 en decimal).</li><li><strong>Clase B:</strong> Empieza con bits 10 (128 a 191 en decimal).</li><li><strong>Clase C:</strong> Empieza con bits 110 (192 a 223 en decimal).</li><li><strong>Clase D:</strong> Empieza con bits 1110 (224 a 239) - Multicast.</li><li><strong>Clase E:</strong> Empieza con bits 1111 (240 a 255) - Experimental.</li></ul>" },
        { titulo: "2.2 Clase A: Redes gigantescas", contenido: "<p>Diseñada para pocas redes con muchísimos hosts:</p><ul style='padding-left:1.5rem;'><li><strong>Rango del primer octeto:</strong> 1 a 126 (el 0 y el 127 están reservados).</li><li><strong>Máscara por defecto:</strong> 255.0.0.0 (/8).</li><li><strong>Estructura:</strong> Red.Host.Host.Host.</li><li><strong>Hosts por red:</strong> 2^24 - 2 = 16,777,214 hosts.</li><li><strong>Ejemplo:</strong> 10.0.0.1 (usado en redes privadas grandes).</li></ul>" },
        { titulo: "2.3 Clase B: Redes medianas", contenido: "<p>Balance entre número de redes y hosts:</p><ul style='padding-left:1.5rem;'><li><strong>Rango del primer octeto:</strong> 128 a 191.</li><li><strong>Máscara por defecto:</strong> 255.255.0.0 (/16).</li><li><strong>Estructura:</strong> Red.Red.Host.Host.</li><li><strong>Hosts por red:</strong> 2^16 - 2 = 65,534 hosts.</li><li><strong>Ejemplo:</strong> 172.16.0.1 (usado en redes privadas medianas).</li></ul>" },
        { titulo: "2.4 Clase C: Redes pequeñas", contenido: "<p>La más común en redes locales pequeñas:</p><ul style='padding-left:1.5rem;'><li><strong>Rango del primer octeto:</strong> 192 a 223.</li><li><strong>Máscara por defecto:</strong> 255.255.255.0 (/24).</li><li><strong>Estructura:</strong> Red.Red.Red.Host.</li><li><strong>Hosts por red:</strong> 2^8 - 2 = 254 hosts.</li><li><strong>Ejemplo:</strong> 192.168.1.1 (la red doméstica típica).</li></ul>" },
        { titulo: "2.5 Clases D y E: Usos especiales", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Clase D (224-239):</strong> Reservada para <strong>Multicast</strong> (envío de datos a un grupo de dispositivos, como streaming de video).</li><li><strong>Clase E (240-255):</strong> Reservada para <strong>uso experimental</strong> e investigación. No se usa en redes productivas.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Jerárquica", explicacion: "Cada clase define cuántos bits son de red y cuántos de host." },
      { titulo: "Histórica", explicacion: "Fue el esquema original de Internet, hoy reemplazado por CIDR." },
      { titulo: "Predecible", explicacion: "Solo mirando el primer octeto sabes la clase." },
      { titulo: "Rígida", explicacion: "Desperdicia muchas direcciones (por eso se creó CIDR)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad", explicacion: "Fácil de identificar la clase con solo mirar el primer octeto." },
        { titulo: "Enrutamiento eficiente (en su época)", explicacion: "Los routers podían decidir la ruta solo con el primer octeto." },
        { titulo: "Educativa", explicacion: "Es la mejor forma de aprender los fundamentos del direccionamiento." }
      ],
      desventajas: [
        { titulo: "Desperdicio", explicacion: "Una organización con 300 hosts recibía una Clase B (65,534 hosts), desperdiciando más del 99%." },
        { titulo: "Agotamiento rápido", explicacion: "Contribuyó al agotamiento prematuro de IPv4." },
        { titulo: "Obsoleta", explicacion: "Reemplazada por CIDR y VLSM en 1993." }
      ]
    },
    cuadroComparativo: {
      titulo: "Resumen de Clases de Direcciones IP",
      columnas: ["Clase", "Rango 1er octeto", "Máscara por defecto", "Hosts por red", "Uso típico"],
      filas: [
        ["A", "1 - 126", "255.0.0.0 (/8)", "16,777,214", "Redes gigantescas"],
        ["B", "128 - 191", "255.255.0.0 (/16)", "65,534", "Redes medianas"],
        ["C", "192 - 223", "255.255.255.0 (/24)", "254", "Redes pequeñas/LAN"],
        ["D", "224 - 239", "N/A (Multicast)", "N/A", "Streaming, videoconferencia"],
        ["E", "240 - 255", "N/A (Experimental)", "N/A", "Investigación"]
      ]
    },
    videos: [
      { titulo: "Clases de direcciones IP explicadas (A, B, C, D, E)", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v2_1", duracion: "14:30" },
      { titulo: "Cómo identificar la clase de una IP en segundos", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v2_2", duracion: "10:45" },
      { titulo: "Por qué las clases IP ya no se usan (introducción a CIDR)", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v2_3", duracion: "12:20" },
      { titulo: "Ejercicios prácticos de clasificación de IPs", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v2_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-003-2do-t2-3", modulo: "esp-003", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Máscaras de subred por defecto y su función lógica",
    introduccion: "La máscara de subred es la 'regla' que le dice a una computadora qué parte de una dirección IP es la red y qué parte es el host. Sin ella, la IP es solo un número sin contexto. Dominar la máscara es el paso previo indispensable para aprender subnetting.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una máscara de subred también se puede escribir en notación CIDR (Classless Inter-Domain Routing), como /24. Este número indica cuántos bits consecutivos de la máscara están en '1'. Por ejemplo, 255.255.255.0 tiene 24 bits en 1, por eso es /24." },
    paraQueSirve: "• Determinar qué parte de una IP es red y qué parte es host\n• Interpretar máscaras en notación decimal y CIDR (/24)\n• Calcular la dirección de red aplicando una operación AND lógica\n• Preparar la base matemática para el subnetting",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 ¿Qué es una máscara de subred?", contenido: "<p>Es un número de 32 bits, igual que la IP, que actúa como un 'filtro':</p><ul style='padding-left:1.5rem;'><li>Los bits en <strong>1</strong> indican la porción de <strong>RED</strong>.</li><li>Los bits en <strong>0</strong> indican la porción de <strong>HOST</strong>.</li></ul><p>Ejemplo: Máscara <code>255.255.255.0</code> en binario es <code>11111111.11111111.11111111.00000000</code>. Los primeros 24 bits son red, los últimos 8 son host.</p>" },
        { titulo: "3.2 Máscaras por defecto según la clase", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Clase A:</strong> 255.0.0.0 → /8 → 8 bits de red, 24 de host.</li><li><strong>Clase B:</strong> 255.255.0.0 → /16 → 16 bits de red, 16 de host.</li><li><strong>Clase C:</strong> 255.255.255.0 → /24 → 24 bits de red, 8 de host.</li></ul>" },
        { titulo: "3.3 Notación CIDR (la barra inclinada)", content: "<p>Es una forma abreviada de escribir la máscara:</p><ul style='padding-left:1.5rem;'><li><code>192.168.1.10/24</code> significa que la máscara es 255.255.255.0.</li><li><code>10.0.0.5/8</code> significa que la máscara es 255.0.0.0.</li><li><code>172.16.0.1/16</code> significa que la máscara es 255.255.0.0.</li></ul><p>El número después de la '/' indica cuántos bits consecutivos de la máscara son '1'.</p>" },
        { titulo: "3.4 La operación AND lógica", contenido: "<p>Es la operación matemática que usa la computadora para calcular la <strong>Dirección de Red</strong>:</p><ul style='padding-left:1.5rem;'><li><strong>Regla del AND:</strong> 1 AND 1 = 1; cualquier otra combinación = 0.</li><li><strong>Proceso:</strong> Se aplica bit a bit entre la IP y la máscara.</li></ul><p><strong>Ejemplo:</strong> IP: 192.168.1.10, Máscara: 255.255.255.0</p><ul style='padding-left:1.5rem;'><li>192 AND 255 = 192</li><li>168 AND 255 = 168</li><li>1 AND 255 = 1</li><li>10 AND 0 = 0</li><li><strong>Resultado (Dirección de Red):</strong> 192.168.1.0</li></ul>" },
        { titulo: "3.5 ¿Por qué es importante la máscara?", contenido: "<p>Sin la máscara, una IP como <code>192.168.1.10</code> no tiene significado de red. Podría ser:</p><ul style='padding-left:1.5rem;'><li>Con máscara /24: Red 192.168.1.0, Host 10.</li><li>Con máscara /16: Red 192.168.0.0, Host 1.10.</li><li>Con máscara /8: Red 192.0.0.0, Host 168.1.10.</li></ul><p>La máscara define el 'tamaño' de la red y cuántos hosts puede tener.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Complementaria", explicacion: "Siempre acompaña a una dirección IP." },
      { titulo: "Determinista", explicacion: "Define sin ambigüedad qué es red y qué es host." },
      { titulo: "Binaria", explicacion: "Se basa en bits en 1 (red) y bits en 0 (host)." },
      { titulo: "Flexible", explicacion: "Con CIDR puede tener cualquier longitud, no solo /8, /16 o /24." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Claridad", explicacion: "Permite calcular la dirección de red de forma matemática." },
        { titulo: "Eficiencia", explicacion: "Con CIDR, se puede ajustar el tamaño de la red a la necesidad real." },
        { titulo: "Enrutamiento", explicacion: "Los routers usan la máscara para decidir a dónde enviar los paquetes." }
      ],
      desventajas: [
        { titulo: "Complejidad inicial", explicacion: "Entender la operación AND requiere práctica." },
        { titulo: "Error humano", explicacion: "Una máscara mal configurada aísla el dispositivo de la red." },
        { titulo: "Dependencia", explicacion: "Sin máscara, la IP es inútil para el enrutamiento." }
      ]
    },
    cuadroComparativo: {
      titulo: "Máscaras por defecto y su notación CIDR",
      columnas: ["Clase", "Máscara decimal", "Notación CIDR", "Bits de red", "Bits de host"],
      filas: [
        ["A", "255.0.0.0", "/8", "8", "24"],
        ["B", "255.255.0.0", "/16", "16", "16"],
        ["C", "255.255.255.0", "/24", "24", "8"],
        ["Ejemplo /25", "255.255.255.128", "/25", "25", "7"],
        ["Ejemplo /30", "255.255.255.252", "/30", "30", "2"]
      ]
    },
    videos: [
      { titulo: "¿Qué es una máscara de subred y para qué sirve?", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v3_1", duracion: "14:30" },
      { titulo: "Notación CIDR (/24, /16, /8) explicada", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v3_2", duracion: "11:45" },
      { titulo: "Operación AND lógica entre IP y máscara", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v3_3", duracion: "13:20" },
      { titulo: "Cómo calcular la dirección de red paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v3_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-003-2do-t2-4", modulo: "esp-003", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Dirección de Red, Dirección de Host y Dirección de Broadcast",
    introduccion: "Dentro de cada subred existen tres tipos de direcciones especiales que no se pueden asignar a dispositivos: la Dirección de Red (identifica la subred), la Dirección de Broadcast (para enviar a todos) y las Direcciones de Host (las que sí se asignan a los dispositivos). Diferenciarlas es esencial para configurar redes sin errores.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En una subred típica de 256 direcciones (como 192.168.1.0/24), solo 254 pueden usarse para dispositivos. La primera (192.168.1.0) es la dirección de red y la última (192.168.1.255) es el broadcast. ¡Nunca asignes estas dos a un dispositivo!" },
    paraQueSirve: "• Identificar la dirección de red de cualquier subred\n• Calcular la dirección de broadcast\n• Determinar el rango de IPs utilizables para hosts\n• Evitar errores de configuración al asignar IPs manualmente",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Dirección de Red (Network Address)", contenido: "<p>Es la <strong>primera dirección</strong> de la subred. Se obtiene poniendo todos los bits de host en <strong>0</strong>.</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Identifica la subred completa. No se asigna a ningún dispositivo.</li><li><strong>Ejemplo:</strong> En la red 192.168.1.0/24, la dirección de red es <code>192.168.1.0</code>.</li><li><strong>Cómo calcularla:</strong> Aplicar la operación AND entre la IP y la máscara.</li></ul>" },
        { titulo: "4.2 Dirección de Broadcast", contenido: "<p>Es la <strong>última dirección</strong> de la subred. Se obtiene poniendo todos los bits de host en <strong>1</strong>.</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Permite enviar un paquete a <strong>todos los dispositivos</strong> de la subred simultáneamente.</li><li><strong>Ejemplo:</strong> En la red 192.168.1.0/24, el broadcast es <code>192.168.1.255</code>.</li><li><strong>Uso:</strong> Protocolos como ARP y DHCP usan broadcast para descubrir dispositivos.</li></ul>" },
        { titulo: "4.3 Direcciones de Host utilizables", contenido: "<p>Son todas las direcciones <strong>entre</strong> la dirección de red y el broadcast:</p><ul style='padding-left:1.5rem;'><li><strong>Primera IP utilizable:</strong> Dirección de red + 1.</li><li><strong>Última IP utilizable:</strong> Broadcast - 1.</li><li><strong>Fórmula de hosts:</strong> 2^n - 2, donde 'n' es el número de bits de host.</li></ul><p><strong>Ejemplo en /24:</strong> 2^8 - 2 = 256 - 2 = <strong>254 hosts utilizables</strong> (del .1 al .254).</p>" },
        { titulo: "4.4 Ejemplo completo paso a paso", contenido: "<p><strong>Dada la IP:</strong> 192.168.10.45/24</p><ol style='padding-left:1.5rem;'><li><strong>Máscara:</strong> 255.255.255.0 → 24 bits de red, 8 bits de host.</li><li><strong>Dirección de Red:</strong> 192.168.10.0 (ponemos los 8 bits de host en 0).</li><li><strong>Broadcast:</strong> 192.168.10.255 (ponemos los 8 bits de host en 1).</li><li><strong>Primera IP utilizable:</strong> 192.168.10.1.</li><li><strong>Última IP utilizable:</strong> 192.168.10.254.</li><li><strong>Total de hosts:</strong> 254.</li></ol>" },
        { titulo: "4.5 Errores comunes al asignar IPs", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Error 1:</strong> Asignar la dirección de red (ej. 192.168.1.0) a un dispositivo. Causa conflictos de enrutamiento.</li><li><strong>Error 2:</strong> Asignar el broadcast (ej. 192.168.1.255). Causa tráfico masivo no deseado.</li><li><strong>Error 3:</strong> Asignar dos dispositivos con la misma IP. Causa conflicto IP y pérdida de conectividad.</li><li><strong>Error 4:</strong> Usar una máscara incorrecta, haciendo que el dispositivo 'piense' que está en una red diferente.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Especiales", explicacion: "Red y Broadcast no se asignan a hosts." },
      { titulo: "Calculables", explicacion: "Se derivan matemáticamente de la IP y la máscara." },
      { titulo: "Excluyentes", explicacion: "Cada subred tiene exactamente una Red y un Broadcast." },
      { titulo: "Funcionales", explicacion: "Tienen roles específicos en la comunicación de red." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Organización", explicacion: "Permite estructurar las redes de forma lógica." },
        { titulo: "Eficiencia", explicacion: "El broadcast permite comunicarse con todos sin conocer sus IPs individuales." },
        { titulo: "Identificación", explicacion: "La dirección de red identifica unívocamente a la subred." }
      ],
      desventajas: [
        { titulo: "Pérdida de 2 IPs", explicacion: "En subredes muy pequeñas (ej. /30 con 2 hosts), perder 2 IPs es un 50% de desperdicio." },
        { titulo: "Confusión", explicacion: "Los principiantes suelen asignar la IP de red o broadcast por error." },
        { titulo: "Tráfico broadcast", explicacion: "Demasiados broadcasts pueden saturar una red grande." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de direcciones en una subred /24",
      columnas: ["Tipo de dirección", "Ejemplo en 192.168.1.0/24", "¿Se asigna a un host?", "Función"],
      filas: [
        ["Dirección de Red", "192.168.1.0", "NO", "Identifica la subred"],
        ["Primera IP utilizable", "192.168.1.1", "SÍ", "Típicamente el Gateway/Router"],
        ["IPs de Host", "192.168.1.2 - 192.168.1.254", "SÍ", "Dispositivos finales (PCs, impresoras)"],
        ["Última IP utilizable", "192.168.1.254", "SÍ", "Último host disponible"],
        ["Dirección de Broadcast", "192.168.1.255", "NO", "Enviar a todos los hosts de la subred"]
      ]
    },
    videos: [
      { titulo: "Dirección de Red, Host y Broadcast explicadas", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v4_1", duracion: "13:30" },
      { titulo: "Cómo calcular la primera y última IP utilizable", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v4_2", duracion: "11:45" },
      { titulo: "Errores comunes al asignar IPs manualmente", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v4_3", duracion: "10:20" },
      { titulo: "Ejercicios prácticos: identifica Red, Host y Broadcast", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v4_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-003-2do-t2-5", modulo: "esp-003", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "La Puerta de Enlace Predeterminada (Default Gateway)",
    introduccion: "Cuando un dispositivo necesita comunicarse con otra red (por ejemplo, salir a Internet), no sabe cómo hacerlo por sí solo. Para eso existe la Puerta de Enlace Predeterminada: el router que actúa como 'puerta de salida' de la red local hacia el exterior.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Por convención, la puerta de enlace suele ser la primera o la última IP utilizable de la subred. En una red 192.168.1.0/24, es muy común ver el router en 192.168.1.1 o en 192.168.1.254. Esto no es una regla técnica, sino una buena práctica de organización." },
    paraQueSirve: "• Entender cómo un dispositivo envía tráfico fuera de su red local\n• Configurar correctamente el gateway en equipos y routers\n• Diagnosticar problemas de conectividad a Internet\n• Comprender el flujo de los paquetes entre redes",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 ¿Qué es el Default Gateway?", contenido: "<p>Es la <strong>dirección IP del router</strong> que conecta la red local con otras redes (incluyendo Internet). Cuando un dispositivo quiere enviar datos a una IP que <strong>no está en su misma subred</strong>, envía el paquete al gateway, y este se encarga de enrutarlo hacia el destino.</p><p><strong>Analogía:</strong> Es como la puerta de salida de un edificio. Para ir a otro edificio, primero debes salir por esa puerta.</p>" },
        { titulo: "5.2 ¿Cómo decide un dispositivo si usar el gateway?", contenido: "<p>El dispositivo compara su propia IP y máscara con la IP de destino:</p><ol style='padding-left:1.5rem;'><li>Aplica la operación AND entre su IP y su máscara → obtiene su <strong>Dirección de Red</strong>.</li><li>Hace lo mismo con la IP de destino.</li><li><strong>Si ambas redes son iguales:</strong> El destino está en la misma LAN → envía el paquete directamente (usa ARP para obtener la MAC del destino).</li><li><strong>Si son diferentes:</strong> El destino está en otra red → envía el paquete al <strong>gateway</strong> (usa ARP para obtener la MAC del router).</li></ol>" },
        { titulo: "5.3 Configuración del Gateway", contenido: "<p>El gateway se configura en cada dispositivo (o se asigna por DHCP):</p><ul style='padding-left:1.5rem;'><li><strong>En Windows:</strong> Panel de Control > Red e Internet > Adaptador de red > Propiedades > IPv4 > Puerta de enlace predeterminada.</li><li><strong>En Linux:</strong> Comando <code>ip route add default via 192.168.1.1</code> o en el archivo de configuración de la interfaz.</li><li><strong>Por DHCP:</strong> El servidor DHCP asigna automáticamente el gateway junto con la IP y la máscara.</li></ul>" },
        { titulo: "5.4 Diagnóstico de problemas con el Gateway", contenido: "<p>Si no puedes salir a Internet, verifica el gateway:</p><ol style='padding-left:1.5rem;'><li><code>ipconfig</code> (Windows) o <code>ip route</code> (Linux): Verifica que el gateway esté configurado.</li><li><code>ping [IP_del_Gateway]</code>: Si no responde, hay un problema local (cable, switch, o el router está caído).</li><li><code>ping 8.8.8.8</code>: Si el gateway responde pero esto no, el problema es del router hacia Internet (o del proveedor).</li><li><code>ping google.com</code>: Si lo anterior funciona pero esto no, el problema es de DNS.</li></ol>" },
        { titulo: "5.5 Múltiples gateways y rutas estáticas", contenido: "<p>En redes complejas puede haber más de una salida:</p><ul style='padding-left:1.5rem;'><li><strong>Rutas estáticas:</strong> Reglas manuales que le dicen al dispositivo 'para llegar a la red X, usa el gateway Y'.</li><li><strong>Métricas:</strong> Si hay varios gateways, el dispositivo usa el de menor métrica (costo) por defecto.</li><li><strong>En la práctica:</strong> La mayoría de redes pequeñas tienen un solo gateway (el router doméstico o corporativo).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Esencial", explicacion: "Sin gateway, no hay salida a otras redes." },
      { titulo: "Único por defecto", explicacion: "Cada interfaz de red tiene un solo gateway predeterminado." },
      { titulo: "Configurable", explicacion: "Se puede cambiar manualmente o asignar por DHCP." },
      { titulo: "Local", explicacion: "Debe estar en la misma subred que el dispositivo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad", explicacion: "El dispositivo no necesita conocer todas las rutas de Internet." },
        { titulo: "Centralización", explicacion: "Todo el tráfico externo pasa por un punto controlable (el router)." },
        { titulo: "Seguridad", explicacion: "El gateway puede filtrar tráfico con un firewall." }
      ],
      desventajas: [
        { titulo: "Punto único de fallo", explicacion: "Si el gateway cae, nadie sale a Internet." },
        { titulo: "Cuello de botella", explicacion: "Todo el tráfico externo pasa por un solo dispositivo." },
        { titulo: "Configuración manual", explicacion: "Si se configura mal, el dispositivo queda aislado." }
      ]
    },
    cuadroComparativo: {
      titulo: "¿Qué pasa si...?",
      columnas: ["Escenario", "Consecuencia", "Solución"],
      filas: [
        ["No hay gateway configurado", "Solo puedes comunicarte dentro de la LAN local", "Configurar la IP del router como gateway"],
        ["Gateway incorrecto", "No sales a Internet, pero la LAN funciona", "Corregir la IP del gateway"],
        ["Gateway caído (router apagado)", "Nadie en la red tiene Internet", "Reiniciar o reparar el router"],
        ["Gateway en otra subred", "El dispositivo no puede alcanzarlo", "Reconfigurar IP o máscara para que coincidan"]
      ]
    },
    videos: [
      { titulo: "¿Qué es la Puerta de Enlace Predeterminada?", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v5_1", duracion: "11:30" },
      { titulo: "Cómo un dispositivo decide si usar el gateway", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v5_2", duracion: "13:45" },
      { titulo: "Configurar el gateway manualmente en Windows y Linux", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v5_3", duracion: "10:20" },
      { titulo: "Diagnóstico de problemas con el gateway paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v5_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-003-2do-t2-6", modulo: "esp-003", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Direcciones IP Públicas vs. Privadas (RFC 1918)",
    introduccion: "No todas las direcciones IP son iguales. Algunas son únicas en todo el mundo (públicas) y otras pueden reutilizarse en millones de redes locales (privadas). Esta distinción es la que permite que Internet funcione a pesar del agotamiento de IPv4, gracias al NAT (Network Address Translation).",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Gracias a las IPs privadas y al NAT, miles de millones de dispositivos pueden compartir un pequeño número de IPs públicas. Tu casa, la de tu vecino y la de tu primo probablemente usen la misma IP privada (192.168.1.100), pero cada una sale a Internet con una IP pública diferente asignada por el proveedor." },
    paraQueSirve: "• Diferenciar entre IPs públicas y privadas\n• Identificar los rangos privados definidos por RFC 1918\n• Comprender cómo funciona el NAT para salir a Internet\n• Diseñar redes locales usando espacios privados sin conflictos",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Direcciones IP Públicas", contenido: "<p>Son direcciones <strong>únicas a nivel mundial</strong>, asignadas por los <strong>RIRs</strong> (Registros Regionales de Internet) como LACNIC (Latinoamérica), ARIN (Norteamérica), RIPE (Europa).</p><ul style='padding-left:1.5rem;'><li><strong>Uso:</strong> Identificar dispositivos directamente accesibles desde Internet (servidores web, routers de borde).</li><li><strong>Costo:</strong> Se 'alquilan' a través del proveedor de Internet (ISP).</li><li><strong>Ejemplo:</strong> 8.8.8.8 (DNS de Google), 1.1.1.1 (Cloudflare).</li></ul>" },
        { titulo: "6.2 Direcciones IP Privadas (RFC 1918)", contenido: "<p>Son rangos reservados para uso <strong>interno</strong> en redes locales. No son enrutables en Internet:</p><ul style='padding-left:1.5rem;'><li><strong>Clase A privada:</strong> 10.0.0.0 a 10.255.255.255 (10.0.0.0/8) → 16 millones de IPs.</li><li><strong>Clase B privada:</strong> 172.16.0.0 a 172.31.255.255 (172.16.0.0/12) → 1 millón de IPs.</li><li><strong>Clase C privada:</strong> 192.168.0.0 a 192.168.255.255 (192.168.0.0/16) → 65,536 IPs.</li></ul><p>Cualquiera puede usar estas IPs en su red local sin pedir permiso.</p>" },
        { titulo: "6.3 ¿Por qué existen las IPs privadas?", contenido: "<p>Dos razones principales:</p><ol style='padding-left:1.5rem;'><li><strong>Ahorro de IPs públicas:</strong> En lugar de dar una IP pública a cada dispositivo del mundo (lo cual es imposible con solo 4,294 millones), se reutilizan las privadas en cada red local.</li><li><strong>Seguridad:</strong> Los dispositivos con IP privada no son directamente accesibles desde Internet. Están 'ocultos' detrás del router, lo que añade una capa de protección natural.</li></ol>" },
        { titulo: "6.4 NAT (Network Address Translation)", contenido: "<p>Es el mecanismo que permite que dispositivos con IP privada salgan a Internet:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Cuando tu PC (192.168.1.10) quiere acceder a Google, envía el paquete al router. El router <strong>reemplaza</strong> la IP privada de origen por su IP pública (ej. 201.45.67.89) y lo envía a Internet.</li><li><strong>Respuesta:</strong> Cuando Google responde, lo hace a la IP pública del router. El router recuerda qué dispositivo interno hizo la solicitud y reenvía la respuesta a 192.168.1.10.</li><li><strong>Resultado:</strong> Miles de dispositivos comparten una sola IP pública.</li></ul>" },
        { titulo: "6.5 Otras IPs especiales", contenido: "<ul style='padding-left:1.5rem;'><li><strong>127.0.0.0/8 (Loopback):</strong> Dirección de 'retorno'. 127.0.0.1 es 'localhost', usada para que un dispositivo se comunique consigo mismo.</li><li><strong>169.254.0.0/16 (APIPA):</strong> Asignada automáticamente cuando un dispositivo no logra obtener IP por DHCP. Indica un problema de red.</li><li><strong>0.0.0.0:</strong> Significa 'red no especificada' o 'todas las interfaces'.</li><li><strong>255.255.255.255:</strong> Broadcast limitado (a todos los dispositivos de la red local).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Jerárquica", explicacion: "Las públicas son únicas globalmente; las privadas, reutilizables localmente." },
      { titulo: "Traducible", explicacion: "El NAT convierte privadas en públicas para salir a Internet." },
      { titulo: "Segura", explicacion: "Las privadas no son accesibles directamente desde Internet." },
      { titulo: "Estandarizada", explicacion: "Definidas por el RFC 1918 de IETF." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Escalabilidad", explicacion: "Permite que miles de millones de dispositivos usen Internet con pocas IPs públicas." },
        { titulo: "Seguridad", explicacion: "Ocultamiento natural de los dispositivos internos." },
        { titulo: "Gratuidad", explicacion: "Las IPs privadas no cuestan dinero." },
        { titulo: "Flexibilidad", explicacion: "Puedes diseñar tu red local como quieras." }
      ],
      desventajas: [
        { titulo: "No accesible desde fuera", explicacion: "Para acceder a un dispositivo privado desde Internet se necesita port forwarding o VPN." },
        { titulo: "Complejidad del NAT", explicacion: "Puede romper algunos protocolos (ej. juegos P2P, VoIP) si no se configura bien." },
        { titulo: "Agotamiento de públicas", explicacion: "Aunque el NAT ayuda, las IPs públicas siguen siendo un recurso escaso y caro." }
      ]
    },
    cuadroComparativo: {
      titulo: "IP Pública vs. IP Privada",
      columnas: ["Característica", "IP Pública", "IP Privada (RFC 1918)"],
      filas: [
        ["Unicidad", "Única en todo el mundo", "Reutilizable en cada red local"],
        ["Enrutamiento en Internet", "Sí", "No (bloqueada por los routers de Internet)"],
        ["Costo", "Se paga al ISP", "Gratis"],
        ["Asignación", "Por el ISP o RIR", "Por el administrador de la red local"],
        ["Accesibilidad", "Directamente accesible desde Internet", "Solo accesible desde dentro de la red local"],
        ["Ejemplo", "8.8.8.8", "192.168.1.100"]
      ]
    },
    videos: [
      { titulo: "Diferencia entre IP Pública e IP Privada", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v6_1", duracion: "12:30" },
      { titulo: "Rangos privados RFC 1918 explicados", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v6_2", duracion: "10:45" },
      { titulo: "Cómo funciona el NAT paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v6_3", duracion: "14:20" },
      { titulo: "IPs especiales: Loopback, APIPA y Broadcast", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v6_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-003-2do-t2-7", modulo: "esp-003", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Introducción al Subnetting: ¿Por qué dividir una red?",
    introduccion: "El subnetting es el proceso de dividir una red grande en redes más pequeñas (subredes). Es una de las habilidades más importantes en redes, ya que permite optimizar el uso de direcciones IP, mejorar la seguridad y organizar mejor la infraestructura.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Sin subnetting, una organización con 500 dispositivos tendría que usar una red Clase B completa (65,534 IPs), desperdiciando más del 99% del espacio. Con subnetting, puede dividir esa red en varias subredes de 254 hosts (Clase C) y usar solo lo que necesita." },
    paraQueSirve: "• Entender la necesidad de dividir redes grandes en subredes más pequeñas\n• Identificar los beneficios del subnetting (seguridad, rendimiento, organización)\n• Comprender el concepto de 'pedir prestados bits' a la porción de host\n• Preparar la base para el cálculo de subredes en el próximo trimestre",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 ¿Qué es el Subnetting?", contenido: "<p>Es la práctica de <strong>dividir una red IP grande en múltiples redes más pequeñas</strong> (subredes), tomando prestados bits de la porción de host y asignándolos a la porción de red.</p><p><strong>Analogía:</strong> Imagina un edificio grande (la red original) que divides en apartamentos (subredes). Cada apartamento tiene su propia dirección, pero todos pertenecen al mismo edificio.</p>" },
        { titulo: "7.2 ¿Por qué hacer Subnetting?", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Optimización de IPs:</strong> Evita desperdiciar direcciones. En lugar de dar 254 IPs a una oficina de 10 personas, creas una subred de 14 IPs (/28).</li><li><strong>Seguridad:</strong> Las subredes aíslan departamentos (ej. Finanzas no puede ver directamente la red de RRHH).</li><li><strong>Rendimiento:</strong> Reduce el tráfico broadcast. Un broadcast en una subred de 14 hosts es menos pesado que en una de 254.</li><li><strong>Organización:</strong> Facilita la administración lógica de la red (una subred por piso, por departamento, por tipo de dispositivo).</li></ul>" },
        { titulo: "7.3 El concepto de 'pedir prestados bits'", contenido: "<p>Para crear subredes, 'tomamos prestados' bits de la porción de host y los sumamos a la porción de red:</p><ul style='padding-left:1.5rem;'><li><strong>Ejemplo:</strong> Una red Clase C (192.168.1.0/24) tiene 8 bits de host.</li><li>Si 'pedimos prestado' 1 bit, la máscara pasa de /24 a <strong>/25</strong>.</li><li>Esto crea <strong>2 subredes</strong> (2^1 = 2), cada una con 7 bits de host (2^7 - 2 = 126 hosts).</li><li>Si pedimos 2 bits, la máscara es <strong>/26</strong>, creando 4 subredes con 62 hosts cada una.</li></ul>" },
        { titulo: "7.4 Fórmula básica de subnetting", contenido: "<p>Dos fórmulas fundamentales:</p><ul style='padding-left:1.5rem;'><li><strong>Número de subredes:</strong> 2^n, donde 'n' es el número de bits prestados.</li><li><strong>Número de hosts por subred:</strong> 2^h - 2, donde 'h' es el número de bits restantes de host (restamos 2 por la dirección de red y el broadcast).</li></ul><p><strong>Ejemplo:</strong> De una /24 tomamos 3 bits prestados:</p><ul style='padding-left:1.5rem;'><li>Subredes: 2^3 = 8 subredes.</li><li>Hosts por subred: 2^5 - 2 = 30 hosts.</li><li>Nueva máscara: /27 (24 + 3 = 27).</li></ul>" },
        { titulo: "7.5 Introducción a CIDR y VLSM", contenido: "<p>El subnetting moderno usa dos conceptos clave:</p><ul style='padding-left:1.5rem;'><li><strong>CIDR (Classless Inter-Domain Routing):</strong> Permite usar máscaras de cualquier longitud, no solo /8, /16 o /24. Ej: /27, /29, /30.</li><li><strong>VLSM (Variable Length Subnet Mask):</strong> Permite usar diferentes tamaños de máscara dentro de la misma red principal, optimizando aún más el espacio. Ej: una subred /26 para 60 hosts y otra /30 para un enlace punto a punto de 2 hosts.</li></ul><p>Estos conceptos los profundizaremos en 3er año.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Divisivo", explicacion: "Parte una red grande en varias pequeñas." },
      { titulo: "Optimizador", explicacion: "Aprovecha al máximo el espacio de direcciones IP." },
      { titulo: "Organizador", explicacion: "Permite estructurar la red lógicamente." },
      { titulo: "Seguro", explicacion: "Aísla segmentos de red para contener fallos y ataques." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Reduce el desperdicio de direcciones IP." },
        { titulo: "Seguridad", explicacion: "Aislamiento lógico entre departamentos." },
        { titulo: "Rendimiento", explicacion: "Menos tráfico broadcast por subred." },
        { titulo: "Escalabilidad", explicacion: "Permite crecer de forma organizada." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere planificación y conocimiento técnico." },
        { titulo: "Configuración", explicacion: "Cada subred necesita su propio gateway y configuración DHCP." },
        { titulo: "Enrutamiento", explicacion: "Se necesita un router (o switch L3) para comunicar subredes entre sí." }
      ]
    },
    cuadroComparativo: {
      titulo: "Antes y después del Subnetting",
      columnas: ["Aspecto", "Sin Subnetting (1 red /24)", "Con Subnetting (4 redes /26)"],
      filas: [
        ["Hosts disponibles", "254", "62 por subred (248 en total)"],
        ["Dominio de broadcast", "1 grande (254 dispositivos)", "4 pequeños (62 dispositivos c/u)"],
        ["Seguridad", "Todos ven a todos", "Subredes aisladas entre sí"],
        ["Organización", "Una sola red plana", "4 redes lógicas (ej. por departamento)"],
        ["Desperdicio", "Alto si solo usas 50 IPs", "Bajo (ajustable a la necesidad)"]
      ]
    },
    videos: [
      { titulo: "¿Qué es el Subnetting y por qué es importante?", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v7_1", duracion: "14:30" },
      { titulo: "Cómo 'pedir prestados bits' para crear subredes", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v7_2", duracion: "16:45" },
      { titulo: "Fórmulas básicas de subnetting explicadas", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v7_3", duracion: "12:20" },
      { titulo: "Introducción a CIDR y VLSM", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v7_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-003-2do-t2-8", modulo: "esp-003", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Lógica binaria aplicada a las máscaras de subred",
    introduccion: "El subnetting es, en esencia, matemática binaria. Entender cómo los bits de la máscara determinan el tamaño de la red y cómo se 'piden prestados' bits es la clave para dominar el cálculo de subredes. Este tema refuerza la conversión binario-decimal aplicada específicamente a máscaras.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las máscaras de subred válidas siempre tienen los bits en '1' consecutivos desde la izquierda, seguidos de bits en '0'. No existen máscaras como 10101010. Esta regla es lo que hace posible el cálculo rápido de subredes." },
    paraQueSirve: "• Convertir máscaras de subred entre notación decimal, binaria y CIDR\n• Calcular rápidamente el 'incremento mágico' (block size) entre subredes\n• Determinar el número de hosts y subredes disponibles\n• Preparar la habilidad mental para hacer subnetting sin calculadora",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Máscaras en binario: la regla de los 1s consecutivos", contenido: "<p>Toda máscara válida tiene esta forma:</p><p style='text-align:center; font-family:monospace; background:#f4f4f4; padding:10px; border-radius:5px;'>11111111.11111111.11111111.00000000</p><p>Los 1s (porción de red) siempre están a la izquierda, los 0s (porción de host) a la derecha. Nunca se intercalan.</p>" },
        { titulo: "8.2 Tabla de valores de máscaras por octeto", contenido: "<p>Memorizar esta tabla acelera el subnetting mental:</p><p style='text-align:center; font-family:monospace; background:#f4f4f4; padding:10px; border-radius:5px;'>Bits en 1 | Valor decimal<br>10000000 = 128<br>11000000 = 192<br>11100000 = 224<br>11110000 = 240<br>11111000 = 248<br>11111100 = 252<br>11111110 = 254<br>11111111 = 255</p>" },
        { titulo: "8.3 El 'incremento mágico' (Block Size)", contenido: "<p>Es el valor que separa una subred de la siguiente. Se calcula restando el valor del octeto 'interesante' (el que no es 255 ni 0) de 256:</p><ul style='padding-left:1.5rem;'><li><strong>Ejemplo:</strong> Máscara 255.255.255.192 (/26). El octeto interesante es el cuarto (192).</li><li>Incremento = 256 - 192 = <strong>64</strong>.</li><li>Las subredes serán: .0, .64, .128, .192.</li></ul><p>Este 'incremento mágico' es la clave para calcular subredes rápidamente.</p>" },
        { titulo: "8.4 Relación entre bits prestados y número de subredes", contenido: "<p>Cada bit que 'prestamos' duplica el número de subredes:</p><ul style='padding-left:1.5rem;'><li>0 bits prestados → 1 subred (la red original).</li><li>1 bit prestado → 2 subredes.</li><li>2 bits prestados → 4 subredes.</li><li>3 bits prestados → 8 subredes.</li><li>n bits prestados → 2^n subredes.</li></ul><p>Y simultáneamente, se reduce el número de hosts por subred a la mitad con cada bit prestado.</p>" },
        { titulo: "8.5 Ejercicio guiado: Subnetting mental", contenido: "<p><strong>Problema:</strong> Dada la red 192.168.10.0/24, crear 4 subredes.</p><ol style='padding-left:1.5rem;'><li>Necesito 4 subredes → 2^n = 4 → n = 2 bits prestados.</li><li>Nueva máscara: /24 + 2 = <strong>/26</strong> → 255.255.255.192.</li><li>Incremento mágico: 256 - 192 = <strong>64</strong>.</li><li>Subredes: 192.168.10.0, .64, .128, .192.</li><li>Hosts por subred: 2^6 - 2 = <strong>62 hosts</strong>.</li><li>Rangos: .1 a .62, .65 a .126, .129 a .190, .193 a .254.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Binaria", explicacion: "Toda la lógica se basa en bits en 1 y 0." },
      { titulo: "Predecible", explicacion: "Las máscaras siempre siguen el patrón de 1s consecutivos." },
      { titulo: "Matemática", explicacion: "Se basa en potencias de 2 y restas simples." },
      { titulo: "Memorizable", explicacion: "Con práctica, se puede hacer subnetting mentalmente." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Velocidad", explicacion: "Con la tabla memorizada, el cálculo es casi instantáneo." },
        { titulo: "Precisión", explicacion: "La matemática binaria no deja lugar a ambigüedades." },
        { titulo: "Independencia", explicacion: "No necesitas calculadora ni software para subnetting básico." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Requiere práctica para dominar la conversión mental." },
        { titulo: "Propenso a errores", explicacion: "Un bit mal contado arruina toda la subred." },
        { titulo: "Abstracto", explicacion: "Trabajar con binario no es intuitivo al principio." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tabla rápida de máscaras comunes",
      columnas: ["CIDR", "Máscara decimal", "Bits de host", "Hosts utilizables", "Incremento"],
      filas: [
        ["/24", "255.255.255.0", "8", "254", "1"],
        ["/25", "255.255.255.128", "7", "126", "128"],
        ["/26", "255.255.255.192", "6", "62", "64"],
        ["/27", "255.255.255.224", "5", "30", "32"],
        ["/28", "255.255.255.240", "4", "14", "16"],
        ["/29", "255.255.255.248", "3", "6", "8"],
        ["/30", "255.255.255.252", "2", "2", "4"]
      ]
    },
    videos: [
      { titulo: "La tabla de máscaras binarias que debes memorizar", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v8_1", duracion: "13:30" },
      { titulo: "Cómo calcular el 'incremento mágico' rápidamente", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v8_2", duracion: "11:45" },
      { titulo: "Subnetting mental: ejercicios guiados", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v8_3", duracion: "16:20" },
      { titulo: "Relación entre bits prestados, subredes y hosts", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v8_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-003-2do-t2-9", modulo: "esp-003", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Configuración manual de IPv4 en Windows y Linux",
    introduccion: "Aunque DHCP asigna IPs automáticamente, todo técnico debe saber configurar una IP manualmente. Ya sea para un servidor, un router o para diagnosticar problemas de red, la configuración estática es una habilidad esencial.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cuando configuras una IP manualmente y dejas el campo de DNS en blanco, podrás comunicarte con otros dispositivos de la red local, pero no podrás navegar por Internet ni resolver nombres de dominio. El DNS es tan importante como la IP misma." },
    paraQueSirve: "• Configurar una IP estática en Windows y Linux\n• Entender la relación entre IP, máscara, gateway y DNS\n• Diagnosticar problemas de conectividad por mala configuración\n• Preparar servidores y dispositivos de red con IPs fijas",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Los 4 parámetros esenciales", contenido: "<p>Toda configuración IP manual requiere estos 4 datos:</p><ul style='padding-left:1.5rem;'><li><strong>Dirección IP:</strong> La identidad del dispositivo (ej. 192.168.1.10).</li><li><strong>Máscara de subred:</strong> Define el tamaño de la red (ej. 255.255.255.0 o /24).</li><li><strong>Puerta de enlace (Gateway):</strong> La IP del router para salir a otras redes (ej. 192.168.1.1).</li><li><strong>Servidores DNS:</strong> Los servidores que resuelven nombres de dominio (ej. 8.8.8.8, 1.1.1.1).</li></ul>" },
        { titulo: "9.2 Configuración manual en Windows", contenido: "<p>Pasos detallados:</p><ol style='padding-left:1.5rem;'><li>Panel de Control > Red e Internet > Centro de redes y recursos compartidos.</li><li>Clic en 'Cambiar configuración del adaptador'.</li><li>Clic derecho en la conexión (Ethernet o WiFi) > Propiedades.</li><li>Seleccionar 'Protocolo de Internet versión 4 (TCP/IPv4)' > Propiedades.</li><li>Seleccionar 'Usar la siguiente dirección IP' y llenar los 4 campos.</li><li>Aceptar y cerrar. Verificar con <code>ipconfig</code> en CMD.</li></ol>" },
        { titulo: "9.3 Configuración manual en Linux (Ubuntu/Debian)", contenido: "<p>Método gráfico (Netplan en versiones modernas):</p><ol style='padding-left:1.5rem;'><li>Editar el archivo <code>/etc/netplan/01-netcfg.yaml</code> (el nombre puede variar).</li><li>Agregar la configuración estática:</li></ol><pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>network:\n  version: 2\n  ethernets:\n    eth0:\n      addresses: [192.168.1.10/24]\n      gateway4: 192.168.1.1\n      nameservers:\n        addresses: [8.8.8.8, 1.1.1.1]</pre><ol style='padding-left:1.5rem;' start='3'><li>Aplicar con <code>sudo netplan apply</code>.</li></ol>" },
        { titulo: "9.4 Configuración manual en Linux (método ip command)", contenido: "<p>Para cambios temporales (no persistentes):</p><ul style='padding-left:1.5rem;'><li><code>sudo ip addr add 192.168.1.10/24 dev eth0</code> → Asigna la IP.</li><li><code>sudo ip route add default via 192.168.1.1</code> → Configura el gateway.</li><li><code>sudo ip link set eth0 up</code> → Activa la interfaz.</li></ul><p>Para hacerlos persistentes, se debe editar el archivo de configuración de la distribución (Netplan en Ubuntu, /etc/network/interfaces en Debian antiguo, NetworkManager en otras).</p>" },
        { titulo: "9.5 Verificación y diagnóstico", contenido: "<p>Después de configurar, verifica:</p><ul style='padding-left:1.5rem;'><li><code>ipconfig /all</code> (Windows) o <code>ip a</code> (Linux): Confirma que la IP, máscara y gateway están correctos.</li><li><code>ping 127.0.0.1</code>: Prueba la pila TCP/IP local.</li><li><code>ping [IP_del_Gateway]</code>: Prueba la conectividad con el router.</li><li><code>ping 8.8.8.8</code>: Prueba la salida a Internet.</li><li><code>ping google.com</code>: Prueba la resolución DNS.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Manual", explicacion: "Requiere intervención del administrador." },
      { titulo: "Persistente", explicacion: "La configuración se mantiene tras reinicios (si se guarda correctamente)." },
      { titulo: "Específica", explicacion: "Cada sistema operativo tiene su propio método." },
      { titulo: "Crítica", explicacion: "Un error en un solo parámetro puede aislar el dispositivo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control total", explicacion: "El administrador decide exactamente qué IP usa cada dispositivo." },
        { titulo: "Estabilidad", explicacion: "La IP no cambia, ideal para servidores y dispositivos de red." },
        { titulo: "Diagnóstico", explicacion: "Permite aislar problemas de DHCP configurando manualmente." }
      ],
      desventajas: [
        { titulo: "Propenso a errores", explicacion: "Un typo en la IP o máscara puede romper la conectividad." },
        { titulo: "No escalable", explicacion: "Configurar 100 dispositivos a mano es inviable." },
        { titulo: "Conflictos", explicacion: "Si dos dispositivos reciben la misma IP estática, habrá conflicto." }
      ]
    },
    cuadroComparativo: {
      titulo: "Configuración Estática vs. DHCP",
      columnas: ["Aspecto", "IP Estática (Manual)", "DHCP (Automática)"],
      filas: [
        ["Asignación", "Manual por el administrador", "Automática por el servidor DHCP"],
        ["Persistencia", "Fija, no cambia", "Puede cambiar al renovar la concesión"],
        ["Uso ideal", "Servidores, routers, impresoras de red", "PCs de usuarios, dispositivos móviles"],
        ["Administración", "Requiere documentación y control", "Centralizada en el servidor DHCP"],
        ["Riesgo", "Conflictos de IP si no se documenta bien", "Dependencia del servidor DHCP"],
        ["Ejemplo", "192.168.1.10 (servidor web)", "192.168.1.105 (laptop de usuario)"]
      ]
    },
    videos: [
      { titulo: "Cómo configurar una IP estática en Windows 10/11", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v9_1", duracion: "10:30" },
      { titulo: "Configurar IP estática en Linux con Netplan", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v9_2", duracion: "12:45" },
      { titulo: "Configurar IP manualmente con el comando 'ip' en Linux", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v9_3", duracion: "11:20" },
      { titulo: "Verificación y diagnóstico post-configuración", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v9_4", duracion: "09:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-003-2do-t2-10", modulo: "esp-003", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Práctica guiada: Identificación y clasificación de direcciones IP",
    introduccion: "Es hora de poner en práctica todo lo aprendido. Este tema integrador presenta ejercicios reales donde el estudiante debe identificar la clase, la máscara, la dirección de red, el broadcast y el rango de hosts utilizables de diversas direcciones IP.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los ingenieros de redes experimentados pueden calcular subredes mentalmente en segundos. Esta habilidad no es magia: es práctica constante con ejercicios como los que verás en este tema. ¡Tú también puedes lograrlo!" },
    paraQueSirve: "• Consolidar todos los conceptos de direccionamiento IPv4\n• Desarrollar la habilidad de cálculo mental de subredes\n• Identificar errores comunes en configuraciones de red\n• Prepararse para el subnetting avanzado del 3er año",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Ejercicio tipo 1: Identificar la clase y máscara", contenido: "<p><strong>Dada la IP:</strong> 172.16.45.100</p><ol style='padding-left:1.5rem;'><li><strong>Primer octeto:</strong> 172 → está en el rango 128-191 → <strong>Clase B</strong>.</li><li><strong>Máscara por defecto:</strong> 255.255.0.0 (/16).</li><li><strong>Dirección de red:</strong> 172.16.0.0 (ponemos los bits de host en 0).</li><li><strong>Broadcast:</strong> 172.16.255.255 (ponemos los bits de host en 1).</li><li><strong>Rango de hosts:</strong> 172.16.0.1 a 172.16.255.254.</li><li><strong>Total de hosts:</strong> 2^16 - 2 = 65,534.</li></ol>" },
        { titulo: "10.2 Ejercicio tipo 2: Calcular con máscara no estándar", contenido: "<p><strong>Dada la IP:</strong> 192.168.10.50/27</p><ol style='padding-left:1.5rem;'><li><strong>Máscara:</strong> /27 → 255.255.255.224.</li><li><strong>Bits de host:</strong> 32 - 27 = 5 bits.</li><li><strong>Hosts por subred:</strong> 2^5 - 2 = 30 hosts.</li><li><strong>Incremento mágico:</strong> 256 - 224 = 32.</li><li><strong>Subredes:</strong> .0, .32, .64, .96, .128, .160, .192, .224.</li><li><strong>¿A qué subred pertenece .50?</strong> Entre .32 y .64 → subred <strong>192.168.10.32</strong>.</li><li><strong>Broadcast de esa subred:</strong> 192.168.10.63 (la siguiente subred - 1).</li><li><strong>Rango utilizable:</strong> 192.168.10.33 a 192.168.10.62.</li></ol>" },
        { titulo: "10.3 Ejercicio tipo 3: Identificar errores de configuración", contenido: "<p><strong>Caso:</strong> Un técnico configura un PC con IP 192.168.1.300/24. ¿Qué está mal?</p><ul style='padding-left:1.5rem;'><li><strong>Error:</strong> 300 no es un valor válido para un octeto (máximo 255).</li><li><strong>Corrección:</strong> Usar una IP válida como 192.168.1.30.</li></ul><p><strong>Caso 2:</strong> IP 192.168.1.0/24 asignada a un PC.</p><ul style='padding-left:1.5rem;'><li><strong>Error:</strong> .0 es la dirección de red, no se puede asignar a un host.</li><li><strong>Corrección:</strong> Usar una IP del rango .1 a .254.</li></ul>" },
        { titulo: "10.4 Ejercicio tipo 4: Determinar si dos IPs están en la misma red", contenido: "<p><strong>Dadas:</strong> IP1 = 192.168.1.10/24, IP2 = 192.168.2.20/24</p><ol style='padding-left:1.5rem;'><li>Calculamos la red de IP1: 192.168.1.10 AND 255.255.255.0 = <strong>192.168.1.0</strong>.</li><li>Calculamos la red de IP2: 192.168.2.20 AND 255.255.255.0 = <strong>192.168.2.0</strong>.</li><li><strong>Conclusión:</strong> Son redes diferentes. Para comunicarse, necesitan un router.</li></ol><p><strong>Caso 2:</strong> IP1 = 192.168.1.10/16, IP2 = 192.168.2.20/16</p><ul style='padding-left:1.5rem;'><li>Ambas dan red 192.168.0.0 → <strong>misma red</strong>, se comunican directamente.</li></ul>" },
        { titulo: "10.5 Ejercicio integrador: Diseño de una red pequeña", contenido: "<p><strong>Escenario:</strong> Una empresa necesita 4 subredes para sus departamentos (Ventas, RRHH, TI, Gerencia), cada una con hasta 50 dispositivos.</p><ol style='padding-left:1.5rem;'><li><strong>Red base:</strong> 192.168.10.0/24 (256 IPs totales).</li><li><strong>Requerimiento:</strong> 4 subredes con 50 hosts c/u.</li><li><strong>Bits de host necesarios:</strong> 2^6 - 2 = 62 hosts (suficiente para 50).</li><li><strong>Bits de red:</strong> 32 - 6 = 26 → máscara <strong>/26</strong>.</li><li><strong>Subredes resultantes:</strong><ul style='padding-left:1.5rem;'><li>Ventas: 192.168.10.0/26 (hosts .1 a .62)</li><li>RRHH: 192.168.10.64/26 (hosts .65 a .126)</li><li>TI: 192.168.10.128/26 (hosts .129 a .190)</li><li>Gerencia: 192.168.10.192/26 (hosts .193 a .254)</li></ul></li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Práctica", explicacion: "Aplica la teoría en escenarios reales." },
      { titulo: "Integradora", explicacion: "Combina todos los conceptos del trimestre." },
      { titulo: "Progresiva", explicacion: "De ejercicios simples a complejos." },
      { titulo: "Diagnóstica", explicacion: "Entrena la identificación de errores." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Consolidación", explicacion: "Refuerza todo lo aprendido en el trimestre." },
        { titulo: "Habilidad mental", explicacion: "Desarrolla la capacidad de cálculo rápido de subredes." },
        { titulo: "Preparación", explicacion: "Deja al estudiante listo para el subnetting avanzado de 3er año." }
      ],
      desventajas: [
        { titulo: "Requiere práctica", explicacion: "No se domina solo leyendo; hay que hacer muchos ejercicios." },
        { titulo: "Frustración inicial", explicacion: "Los primeros cálculos pueden ser lentos y propensos a errores." }
      ]
    },
    cuadroComparativo: {
      titulo: "Resumen de ejercicios tipo",
      columnas: ["Tipo de ejercicio", "Habilidad que desarrolla", "Nivel de dificultad"],
      filas: [
        ["Identificar clase y máscara", "Reconocimiento rápido", "Básico"],
        ["Calcular con máscara no estándar", "Subnetting mental", "Intermedio"],
        ["Identificar errores", "Diagnóstico y atención al detalle", "Intermedio"],
        ["Determinar si dos IPs están en la misma red", "Operación AND y lógica de red", "Intermedio"],
        ["Diseño de red completa", "Planificación y aplicación integral", "Avanzado"]
      ]
    },
    videos: [
      { titulo: "Ejercicios resueltos de direccionamiento IP", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v10_1", duracion: "18:30" },
      { titulo: "Cómo calcular subredes mentalmente en 30 segundos", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v10_2", duracion: "14:45" },
      { titulo: "Errores comunes en configuración IP y cómo detectarlos", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v10_3", duracion: "12:20" },
      { titulo: "Diseño de una red corporativa pequeña paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t2_v10_4", duracion: "20:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];