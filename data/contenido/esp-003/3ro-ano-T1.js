/**
 * ESP-003: Redes y Conectividad
 * Nivel: 3ro BTI | Trimestre 1
 * 10 temas de Subnetting Avanzado, Enrutamiento y Diagnóstico
 */

export const temasEsp003_3ro_T1 = [

  // ============================================================
  // TEMA 1 (SUBNETTING IPv4 DETALLADO CON EJEMPLOS)
  // ============================================================
  {
    id: "esp-003-3ro-t1-1", modulo: "esp-003", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Cálculo detallado de Subredes IPv4: Network, Broadcast y Hosts",
    introduccion: "El subnetting es el arte de dividir una red grande en redes más pequeñas y eficientes. En este tema dominarás el cálculo manual para obtener la Dirección de Red, la Primera IP utilizable, la Última IP utilizable y el Broadcast de cualquier subred, usando el método del 'Incremento Mágico' y las fórmulas de hosts.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En una subred, la primera dirección (Network ID) y la última (Broadcast) nunca se pueden asignar a un dispositivo. Por eso, la fórmula para hosts válidos siempre resta 2: 2^h - 2. Si tienes una subred /30, tienes 4 IPs totales, pero solo 2 útiles para hosts (típico para enlaces punto a punto entre routers)." },
    paraQueSirve: "• Calcular manualmente rangos de IPs sin depender de software\n• Diseñar esquemas de direccionamiento eficientes para empresas\n• Determinar exactamente cuántos hosts soporta una máscara\n• Identificar errores de configuración en redes existentes",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Conceptos clave de una Subred", contenido: "<p>Cada subred tiene 4 direcciones fundamentales que debes saber calcular:</p><ul style='padding-left:1.5rem;'><li><strong>Dirección de Red (Network ID):</strong> La primera dirección del rango. Identifica a la subred. (Todos los bits de host en 0).</li><li><strong>Primera IP Utilizable:</strong> La primera dirección que se le puede asignar a un dispositivo (ej. un PC o el Gateway). Es la Dirección de Red + 1.</li><li><strong>Última IP Utilizable:</strong> La última dirección disponible para un dispositivo. Es el Broadcast - 1.</li><li><strong>Dirección de Broadcast:</strong> La última dirección del rango. Se usa para enviar datos a todos los dispositivos de la subred simultáneamente. (Todos los bits de host en 1).</li></ul>" },
        { titulo: "1.2 La Fórmula Mágica: Calcular Hosts y Subredes", contenido: "<p>Dos fórmulas que debes memorizar:</p><ul style='padding-left:1.5rem;'><li><strong>Hosts por subred:</strong> 2^h - 2, donde 'h' es el número de bits en 0 (bits de host) en la máscara.</li><li><strong>Número de subredes:</strong> 2^n, donde 'n' es el número de bits que 'pedimos prestados' a la porción de host original.</li></ul><p><strong>Ejemplo:</strong> Máscara /26 (255.255.255.192).<br>Bits totales = 32. Bits de red = 26. Bits de host (h) = 6.<br>Hosts = 2^6 - 2 = 64 - 2 = 62 hosts utilizables.</p>" },
        { titulo: "1.3 El 'Incremento Mágico' (Block Size)", contenido: "<p>Es la forma más rápida de encontrar los rangos de subredes sin convertir todo a binario:</p><ol style='padding-left:1.5rem;'><li>Identifica el 'octeto interesante': aquel donde la máscara NO es 255 ni 0.</li><li>Resta el valor de ese octeto de 256. Ese resultado es tu <strong>Incremento</strong>.</li><li>Las subredes comienzan en 0 y van sumando el Incremento.</li></ol><p><strong>Ejemplo:</strong> Red 192.168.10.0/26 (Máscara 255.255.255.192).<br>Octeto interesante: el 4to (192).<br>Incremento = 256 - 192 = <strong>64</strong>.<br>Subredes: .0, .64, .128, .192.</p>" },
        { titulo: "1.4 Ejemplo Paso a Paso: Red 192.168.10.0/27", contenido: "<p><strong>Datos:</strong> IP: 192.168.10.0, Máscara: /27 (255.255.255.224).</p><ol style='padding-left:1.5rem;'><li><strong>Bits de host (h):</strong> 32 - 27 = 5 bits.</li><li><strong>Hosts por subred:</strong> 2^5 - 2 = 32 - 2 = 30 hosts.</li><li><strong>Incremento:</strong> 256 - 224 = 32.</li><li><strong>Subredes:</strong> 192.168.10.0, .32, .64, .96...</li><li><strong>Análisis de la primera subred (192.168.10.0/27):</strong><ul style='padding-left:1.5rem;'><li>Network ID: 192.168.10.0</li><li>Primera IP: 192.168.10.1</li><li>Última IP: 192.168.10.30 (32 - 2)</li><li>Broadcast: 192.168.10.31 (32 - 1)</li></ul></li></ol>" },
        { titulo: "1.5 Ejercicio Práctico: Diseñar 4 subredes de una /24", contenido: "<p><strong>Problema:</strong> Tienes la red 192.168.1.0/24 y necesitas crear 4 subredes del mismo tamaño.</p><ol style='padding-left:1.5rem;'><li><strong>Bits necesarios:</strong> 2^n = 4 → n = 2 bits prestados.</li><li><strong>Nueva máscara:</strong> /24 + 2 = <strong>/26</strong> (255.255.255.192).</li><li><strong>Incremento:</strong> 256 - 192 = 64.</li><li><strong>Subredes resultantes:</strong><ul style='padding-left:1.5rem;'><li>Subred 1: 192.168.1.0/26 (Hosts: .1 a .62, Broadcast: .63)</li><li>Subred 2: 192.168.1.64/26 (Hosts: .65 a .126, Broadcast: .127)</li><li>Subred 3: 192.168.1.128/26 (Hosts: .129 a .190, Broadcast: .191)</li><li>Subred 4: 192.168.1.192/26 (Hosts: .193 a .254, Broadcast: .255)</li></ul></li></ol>" },
        { titulo: "1.6 Tabla de Referencia Rápida para /24 a /30", contenido: "<p>Memorizar esto acelera tu trabajo en un 80%:</p><ul style='padding-left:1.5rem;'><li><strong>/24:</strong> 256 IPs, 254 hosts. Incremento 1.</li><li><strong>/25:</strong> 128 IPs, 126 hosts. Incremento 128.</li><li><strong>/26:</strong> 64 IPs, 62 hosts. Incremento 64.</li><li><strong>/27:</strong> 32 IPs, 30 hosts. Incremento 32.</li><li><strong>/28:</strong> 16 IPs, 14 hosts. Incremento 16.</li><li><strong>/29:</strong> 8 IPs, 6 hosts. Incremento 8.</li><li><strong>/30:</strong> 4 IPs, 2 hosts. Incremento 4.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Matemático", explicacion: "Se basa en potencias de 2 y restas simples." },
      { titulo: "Determinista", explicacion: "Siempre da el mismo resultado para los mismos datos." },
      { titulo: "Fundamental", explicacion: "Es la base del diseño de redes IP." },
      { titulo: "Optimizador", explicacion: "Permite no desperdiciar direcciones IP." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Ajustas el tamaño de la red a la necesidad real." },
        { titulo: "Seguridad", explicacion: "Segmentar reduce el dominio de broadcast y aísla fallos." },
        { titulo: "Organización", explicacion: "Permite agrupar departamentos lógicamente." }
      ],
      desventajas: [
        { titulo: "Complejidad inicial", explicacion: "Requiere práctica para dominar el cálculo mental." },
        { titulo: "Gestión", explicacion: "Más subredes implican más configuraciones de routers (Inter-VLAN)." }
      ]
    },
    cuadroComparativo: {
      titulo: "Anatomía de una Subred /28 (Incremento 16)",
      columnas: ["Tipo de Dirección", "Ejemplo (Subred 192.168.1.0/28)", "Uso", "Asignable a Host?"],
      filas: [
        ["Network ID", "192.168.1.0", "Identifica la subred", "NO"],
        ["Primera Utilizable", "192.168.1.1", "Típicamente el Gateway/Router", "SÍ"],
        ["Rango Hosts", "192.168.1.2 - 192.168.1.14", "PCs, impresoras, servidores", "SÍ"],
        ["Última Utilizable", "192.168.1.14", "Último host posible", "SÍ"],
        ["Broadcast", "192.168.1.15", "Envío a todos en la subred", "NO"]
      ]
    },
    videos: [
      { titulo: "Subnetting IPv4: Cálculo de Network, Broadcast y Hosts", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v1_1", duracion: "18:30" },
      { titulo: "El método del Incremento Mágico explicado", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v1_2", duracion: "14:45" },
      { titulo: "Ejercicios prácticos de subnetting paso a paso", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v1_3", duracion: "20:20" },
      { titulo: "Tabla de referencia rápida de máscaras CIDR", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v1_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-003-3ro-t1-2", modulo: "esp-003", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "VLSM (Variable Length Subnet Mask) y CIDR",
    introduccion: "El subnetting tradicional (FLSM) desperdicia muchas IPs cuando tenemos redes de tamaños muy diferentes. VLSM permite usar máscaras de diferente longitud dentro de la misma red principal, optimizando al máximo el espacio. CIDR es la notación que nos permite escribir esto de forma simple.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Sin VLSM, si necesitas una red para 2 personas (un enlace entre routers) y otra para 100 personas, tendrías que asignar una red de 128 hosts a ambas, desperdiciando 126 IPs en el enlace. Con VLSM, asignas un /30 (2 hosts) al enlace y un /25 (126 hosts) a la oficina grande." },
    paraQueSirve: "• Optimizar el uso de direcciones IP en redes con necesidades heterogéneas\n• Diseñar esquemas de direccionamiento escalables\n• Entender la notación CIDR (/24, /26, etc.)\n• Prepararse para el enrutamiento eficiente en Internet",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 El problema del Subnetting Fijo (FLSM)", contenido: "<p>En FLSM (Fixed Length Subnet Mask), todas las subredes tienen el mismo tamaño. Esto es ineficiente:</p><ul style='padding-left:1.5rem;'><li>Si tienes una sede con 50 PCs y otra con 2, y usas una máscara para 62 hosts (/26), estás regalando 60 IPs en la sede pequeña.</li><li>VLSM soluciona esto permitiendo 'subnetear una subred'.</li></ul>" },
        { titulo: "2.2 ¿Qué es VLSM?", contenido: "<p>Variable Length Subnet Mask permite aplicar diferentes máscaras de subred a diferentes segmentos dentro de la misma red principal.</p><ul style='padding-left:1.5rem;'><li><strong>Requisito:</strong> El protocolo de enrutamiento debe soportar VLSM (ej. OSPF, EIGRP, RIPv2). RIPv1 no lo soporta.</li><li><strong>Metodología:</strong> Siempre se comienza subnetando para la red que requiere MÁS hosts, y luego se sigue con las más pequeñas.</li></ul>" },
        { titulo: "2.3 Ejemplo práctico de diseño VLSM", contenido: "<p><strong>Escenario:</strong> Red principal 192.168.1.0/24. Necesidades: Red A (100 hosts), Red B (50 hosts), Red C (2 hosts/enlace).</p><ol style='padding-left:1.5rem;'><li><strong>Red A (100 hosts):</strong> Necesita /25 (126 hosts). Rango: 192.168.1.0 - 192.168.1.127.</li><li><strong>Red B (50 hosts):</strong> Tomamos el siguiente bloque disponible (.128). Necesita /26 (62 hosts). Rango: 192.168.1.128 - 192.168.1.191.</li><li><strong>Red C (2 hosts):</strong> Tomamos el siguiente bloque (.192). Necesita /30 (2 hosts). Rango: 192.168.1.192 - 192.168.1.195.</li></ol><p>¡Ahorro masivo de espacio!</p>" },
        { titulo: "2.4 Notación CIDR", contenido: "<p>Classless Inter-Domain Routing es la forma abreviada de escribir máscaras:</p><ul style='padding-left:1.5rem;'><li>En lugar de escribir '255.255.255.0', escribimos '/24'.</li><li>Indica cuántos bits están en '1' en la máscara.</li><li>Permite la agregación de rutas (sumarización), reduciendo el tamaño de las tablas de enrutamiento en Internet.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Flexible", explicacion: "Se adapta a las necesidades reales de cada segmento." },
      { titulo: "Eficiente", explicacion: "Minimiza el desperdicio de direcciones IP." },
      { titulo: "Jerárquico", explicacion: "Permite estructurar redes grandes en bloques manejables." },
      { titulo: "Estándar", explicacion: "Es la forma en que funciona Internet hoy en día." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de IPs", explicacion: "Crítico en redes públicas o con espacio limitado." },
        { titulo: "Escalabilidad", explicacion: "Facilita el crecimiento ordenado de la red." },
        { titulo: "Sumarización", explicacion: "Mejora el rendimiento de los routers al reducir tablas." }
      ],
      desventajas: [
        { titulo: "Complejidad de diseño", explicacion: "Requiere planificación cuidadosa para evitar solapamientos." },
        { titulo: "Dificultad de troubleshooting", explicacion: "Si no está bien documentado, es difícil saber qué máscara corresponde a cada segmento." }
      ]
    },
    cuadroComparativo: {
      titulo: "FLSM vs. VLSM",
      columnas: ["Característica", "FLSM (Fixed)", "VLSM (Variable)"],
      filas: [
        ["Tamaño de subredes", "Todas iguales", "Diferentes según necesidad"],
        ["Eficiencia de IPs", "Baja (mucho desperdicio)", "Alta (ajuste fino)"],
        ["Complejidad", "Baja", "Media-Alta"],
        ["Requisito de enrutamiento", "Cualquier protocolo", "Protocolos Classless (OSPF, EIGRP, RIPv2)"],
        ["Uso típico", "Laboratorios, redes muy simples", "Empresas reales, ISPs"]
      ]
    },
    videos: [
      { titulo: "VLSM explicado con ejemplos prácticos", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v2_1", duracion: "16:30" },
      { titulo: "Diseño de direccionamiento IP con VLSM", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v2_2", duracion: "20:45" },
      { titulo: "Diferencia entre RIPv1 y RIPv2 (Soporte VLSM)", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v2_3", duracion: "12:20" },
      { titulo: "Sumarización de rutas CIDR", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v2_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-003-3ro-t1-3", modulo: "esp-003", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Enrutamiento Estático y Dinámico: Conceptos y Configuración",
    introduccion: "Los routers necesitan saber a dónde enviar los paquetes. Pueden aprenderlo manualmente (Estático) o automáticamente compartiendo información con otros routers (Dinámico). Entender cuándo usar cada uno y cómo funcionan protocolos como RIP y OSPF es vital para redes medianas y grandes.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Internet funciona gracias al enrutamiento dinámico. Si cada ruta tuviera que configurarse manualmente en los más de 100,000 routers que forman la columna vertebral de la web, el sistema colapsaría ante cualquier cambio de topología en segundos." },
    paraQueSirve: "• Configurar rutas estáticas para redes pequeñas o rutas por defecto\n• Comprender cómo los protocolos dinámicos (RIP, OSPF) descubren la red\n• Seleccionar el protocolo adecuado según el tamaño de la red\n• Diagnosticar problemas de enrutamiento con 'show ip route'",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 La Tabla de Enrutamiento", contenido: "<p>Es el 'mapa' que usa el router para decidir por dónde enviar un paquete:</p><ul style='padding-left:1.5rem;'><li><strong>Código de origen:</strong> C (Conectada), S (Estática), R (RIP), O (OSPF).</li><li><strong>Red destino y Máscara:</strong> A qué red se refiere la entrada.</li><li><strong>Next Hop (Siguiente salto):</strong> La IP del router vecino a quien se le debe enviar el paquete.</li><li><strong>Interface de salida:</strong> Por qué puerto físico del router saldrá el paquete.</li><li><strong>Métrica:</strong> El 'costo' de llegar a esa red (menor es mejor).</li><li><strong>Distancia Administrativa (AD):</strong> La 'confiabilidad' de la fuente (Estática=1, OSPF=110, RIP=120).</li></ul>" },
        { titulo: "3.2 Enrutamiento Estático", contenido: "<p>El administrador configura manualmente cada ruta:</p><ul style='padding-left:1.5rem;'><li><strong>Ventajas:</strong> No consume CPU/RAM del router, seguro (nadie más conoce las rutas), predecible.</li><li><strong>Desventajas:</strong> No se adapta a fallos (si un cable se rompe, la ruta no cambia sola), difícil de mantener en redes grandes.</li><li><strong>Comando Cisco:</strong> ip route [red_destino] [máscara] [next_hop o interface].</li><li><strong>Ruta por defecto (0.0.0.0/0):</strong> 'Si no sabes a dónde va, envíalo aquí'. Típico para conectar una LAN a Internet.</li></ul>" },
        { titulo: "3.3 Enrutamiento Dinámico", contenido: "<p>Los routers 'hablan' entre sí usando protocolos para compartir rutas:</p><ul style='padding-left:1.5rem;'><li><strong>Ventajas:</strong> Se adapta automáticamente a fallos (convergencia), escalable, menos configuración manual.</li><li><strong>Desventajas:</strong> Consume recursos (CPU, RAM, ancho de banda), más complejo de configurar y asegurar.</li><li><strong>Tipos:</strong> Vector Distancia (RIP) vs. Estado de Enlace (OSPF).</li></ul>" },
        { titulo: "3.4 Protocolo RIP (Routing Information Protocol)", contenido: "<p>Un protocolo antiguo pero simple:</p><ul style='padding-left:1.5rem;'><li><strong>Métrica:</strong> Saltos (Hops). Máximo 15 saltos (16 es infinito/inaccesible).</li><li><strong>Actualizaciones:</strong> Envía toda su tabla de enrutamiento a sus vecinos cada 30 segundos.</li><li><strong>Convergencia:</strong> Lenta. No ideal para redes grandes.</li><li><strong>Versiones:</strong> RIPv1 (no soporta VLSM), RIPv2 (soporta VLSM y autenticación).</li></ul>" },
        { titulo: "3.5 Protocolo OSPF (Open Shortest Path First)", contenido: "<p>El estándar actual para redes empresariales:</p><ul style='padding-left:1.5rem;'><li><strong>Tipo:</strong> Estado de Enlace (Link-State).</li><li><strong>Métrica:</strong> Costo basado en el ancho de banda del enlace (más preciso que saltos).</li><li><strong>Funcionamiento:</strong> Cada router crea un 'mapa' completo de la red (Base de datos de estado de enlace) y calcula el camino más corto usando el algoritmo de Dijkstra (SPF).</li><li><strong>Áreas:</strong> Permite dividir la red en 'Áreas' (Area 0 es el backbone) para reducir el tráfico de control.</li><li><strong>Convergencia:</strong> Muy rápida ante fallos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Escalable", explicacion: "OSPF permite crecer la red sin colapsar los routers." },
      { titulo: "Adaptativo", explicacion: "El enrutamiento dinámico reacciona a cambios en la topología." },
      { titulo: "Eficiente", explicacion: "Busca siempre el mejor camino (menor métrica)." },
      { titulo: "Robusto", explicacion: "Múltiples rutas de respaldo (redundancia)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Automatización", explicacion: "OSPF configura rutas nuevas automáticamente." },
        { titulo: "Tolerancia a fallos", explicacion: "Si un camino se rompe, usa otro alternativo." },
        { titulo: "Simplicidad (Estático)", explicacion: "Ideal para redes pequeñas con una sola salida a Internet." }
      ],
      desventajas: [
        { titulo: "Consumo de recursos", explicacion: "OSPF usa CPU y RAM para calcular rutas." },
        { titulo: "Complejidad", explicacion: "Diseñar áreas OSPF requiere conocimiento avanzado." },
        { titulo: "Seguridad", explicacion: "Los protocolos dinámicos pueden ser atacados si no se autentican." }
      ]
    },
    cuadroComparativo: {
      titulo: "Estático vs. RIP vs. OSPF",
      columnas: ["Característica", "Estático", "RIPv2", "OSPF"],
      filas: [
        ["Configuración", "Manual", "Automática (simple)", "Automática (compleja)"],
        ["Métrica", "N/A (fija)", "Saltos (Hops)", "Ancho de banda (Costo)"],
        ["Convergencia", "Nula (no cambia)", "Lenta", "Rápida"],
        ["Escalabilidad", "Redes muy pequeñas", "Redes pequeñas (<15 saltos)", "Redes grandes y empresariales"],
        ["Recursos del router", "Mínimos", "Bajos", "Medios/Altos"],
        ["Soporte VLSM", "Sí", "Sí", "Sí"]
      ]
    },
    videos: [
      { titulo: "Configuración de rutas estáticas en Cisco", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v3_1", duracion: "14:30" },
      { titulo: "Cómo funciona OSPF: Áreas y SPF", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v3_2", duracion: "18:45" },
      { titulo: "Diferencias entre RIP y OSPF", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v3_3", duracion: "12:20" },
      { titulo: "Comando show ip route explicado", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v3_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-003-3ro-t1-4", modulo: "esp-003", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Listas de Control de Acceso (ACLs) en Routers",
    introduccion: "Un router no solo enruta; también puede filtrar. Las ACLs son reglas de seguridad que permiten o deniegan el paso de paquetes basándose en IPs de origen/destino, puertos o protocolos. Son el firewall básico de cualquier red empresarial.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las ACLs se procesan en orden secuencial, de arriba hacia abajo. Si un paquete coincide con una regla, se ejecuta la acción (permitir/denegar) y se detiene la búsqueda. Por eso, el orden de las reglas es crítico: si pones un 'Deny Any' al principio, bloquearás todo el tráfico." },
    paraQueSirve: "• Restringir el acceso a redes sensibles (ej. Finanzas) desde otras VLANs\n• Bloquear tráfico no deseado (ej. P2P, redes sociales) en horas laborales\n• Proteger servidores internos de accesos externos no autorizados\n• Filtrar tráfico por tipo de protocolo (HTTP, FTP, ICMP)",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Tipos de ACLs", contenido: "<p>Existen dos categorías principales en routers Cisco:</p><ul style='padding-left:1.5rem;'><li><strong>ACL Estándar (1-99):</strong> Solo filtra basándose en la IP de origen. Es simple pero poco precisa. Se aplica cerca del destino.</li><li><strong>ACL Extendida (100-199):</strong> Filtra por IP de origen, IP de destino, protocolo (TCP/UDP) y puerto. Es mucho más granular. Se aplica cerca del origen para ahorrar ancho de banda.</li></ul>" },
        { titulo: "4.2 Sintaxis y reglas básicas", contenido: "<p>Estructura de una ACL extendida:</p><pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>access-list 100 permit tcp 192.168.10.0 0.0.0.255 host 192.168.20.5 eq 80</pre><ul style='padding-left:1.5rem;'><li><strong>100:</strong> Número de la ACL (extendida).</li><li><strong>permit/deny:</strong> Acción a tomar.</li><li><strong>tcp:</strong> Protocolo.</li><li><strong>192.168.10.0 0.0.0.255:</strong> IP de origen y su Wildcard Mask (inverso de la máscara de subred).</li><li><strong>host 192.168.20.5:</strong> IP de destino específica.</li><li><strong>eq 80:</strong> Puerto de destino (HTTP).</li></ul>" },
        { titulo: "4.3 La Wildcard Mask", contenido: "<p>Es el 'inverso' de la máscara de subred. Indica qué bits de la IP deben coincidir:</p><ul style='padding-left:1.5rem;'><li><strong>0:</strong> El bit debe coincidir exactamente.</li><li><strong>1:</strong> El bit puede ser cualquiera (no importa).</li><li><strong>Ejemplo:</strong> Para la red 192.168.1.0/24 (Máscara 255.255.255.0), la Wildcard es 0.0.0.255. Esto significa que los primeros 3 octetos deben coincidir, pero el último puede ser cualquiera.</li></ul>" },
        { titulo: "4.4 Aplicación de la ACL a una interfaz", contenido: "<p>Una ACL no hace nada hasta que se 'ata' a una interfaz y dirección:</p><pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>interface GigabitEthernet0/0\n ip access-group 100 in</pre><ul style='padding-left:1.5rem;'><li><strong>in:</strong> Filtra paquetes que entran a la interfaz.</li><li><strong>out:</strong> Filtra paquetes que salen de la interfaz.</li></ul><p><strong>Regla de oro:</strong> Al final de toda ACL existe un deny any implícito. Si el paquete no coincide con ninguna regla 'permit', se descarta.</p>" },
        { titulo: "4.5 Buenas prácticas de seguridad", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Orden específico:</strong> Coloca las reglas más específicas al principio y las generales al final.</li><li><strong>Comentarios:</strong> Usa la palabra clave remark para documentar qué hace cada regla.</li><li><strong>Pruebas:</strong> Siempre prueba la ACL en un entorno controlado antes de aplicarla en producción para no bloquear el acceso remoto (SSH/Telnet) al router.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Secuencial", explicacion: "Se lee de arriba hacia abajo; el orden importa." },
      { titulo: "Implicit Deny", explicacion: "Todo lo no permitido explícitamente, es denegado." },
      { titulo: "Filtrado", explicacion: "Actúa como un firewall básico de capa 3/4." },
      { titulo: "Bidireccional", explicacion: "Se puede aplicar en entrada (in) o salida (out)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Controla qué tráfico puede cruzar entre redes." },
        { titulo: "Rendimiento", explicacion: "Puede bloquear tráfico de broadcast o no deseado antes de que consuma ancho de banda." },
        { titulo: "Identificación", explicacion: "Ayuda a clasificar tráfico para QoS (Calidad de Servicio)." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Mal configuradas pueden bloquear todo el tráfico legítimo." },
        { titulo: "Mantenimiento", explicacion: "En redes grandes, gestionar cientos de reglas es difícil." },
        { titulo: "Inspección limitada", explicacion: "Las ACLs estándar no ven el contenido del paquete (Capa 7), solo cabeceras." }
      ]
    },
    cuadroComparativo: {
      titulo: "ACL Estándar vs. Extendida",
      columnas: ["Característica", "Estándar", "Extendida"],
      filas: [
        ["Rango numérico", "1 - 99", "100 - 199"],
        ["Criterio de filtrado", "Solo IP de origen", "Origen, Destino, Protocolo, Puerto"],
        ["Precisión", "Baja", "Alta"],
        ["Ubicación recomendada", "Cerca del destino", "Cerca del origen"],
        ["Ejemplo de uso", "Bloquear toda una red", "Permitir solo HTTP a un servidor específico"]
      ]
    },
    videos: [
      { titulo: "Configuración de ACLs Estándar y Extendidas", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v4_1", duracion: "16:30" },
      { titulo: "Cómo calcular la Wildcard Mask fácilmente", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v4_2", duracion: "12:45" },
      { titulo: "Orden de las reglas en una ACL (Implicit Deny)", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v4_3", duracion: "14:20" },
      { titulo: "Troubleshooting de ACLs con show access-lists", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v4_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-003-3ro-t1-5", modulo: "esp-003", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Tecnologías WAN y Conectividad de Larga Distancia",
    introduccion: "Conectar oficinas en diferentes ciudades o países requiere tecnologías WAN (Wide Area Network). Desde el clásico MPLS hasta las modernas conexiones por Fibra Óptica y 5G, entender estas tecnologías es esencial para diseñar la columna vertebral de una red corporativa.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más del 99% del tráfico internacional de Internet viaja a través de cables submarinos de fibra óptica, no por satélites. Estos cables, del grosor de una manguera de jardín, pueden transportar terabits de datos por segundo entre continentes." },
    paraQueSirve: "• Diferenciar entre tecnologías WAN: MPLS, Metro Ethernet, Fibra, 4G/5G\n• Seleccionar la tecnología adecuada según ancho de banda, latencia y costo\n• Comprender el concepto de 'Última Milla' y proveedores (ISPs)\n• Diseñar enlaces redundantes para alta disponibilidad",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 El concepto de WAN y la Última Milla", contenido: "<p>Una WAN conecta LANs distantes. El tramo final que llega a tu edificio se llama 'Última Milla' (Last Mile):</p><ul style='padding-left:1.5rem;'><li><strong>Cliente (CPE):</strong> El router de tu empresa.</li><li><strong>Demarcación:</strong> El punto físico donde termina la responsabilidad del ISP y empieza la tuya.</li><li><strong>Última Milla:</strong> El medio físico (cobre, fibra, radio) que conecta tu demarcación con la central del ISP.</li></ul>" },
        { titulo: "5.2 MPLS (Multiprotocol Label Switching)", contenido: "<p>El estándar de oro para empresas grandes:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Etiqueta los paquetes con un 'camino' preestablecido (LSP) a través de la red del proveedor, evitando el enrutamiento IP salto a salto.</li><li><strong>Ventajas:</strong> Baja latencia, garantía de ancho de banda, alta confiabilidad, soporte nativo para QoS (priorizar voz sobre datos).</li><li><strong>Desventaja:</strong> Costo elevado por Mbps comparado con Internet.</li></ul>" },
        { titulo: "5.3 Metro Ethernet y Fibra Dedicada", contenido: "<p>La alternativa moderna a MPLS:</p><ul style='padding-left:1.5rem;'><li><strong>Metro Ethernet:</strong> Extiende la red LAN a través de la infraestructura Ethernet del proveedor en una ciudad. Muy escalable (10Mbps a 10Gbps).</li><li><strong>Fibra Dedicada (DIA):</strong> Un hilo de fibra óptica solo para ti, simétrico (misma velocidad de subida y bajada). Ideal para servidores y enlaces críticos.</li></ul>" },
        { titulo: "5.4 Tecnologías Inalámbricas de Largo Alcance", contenido: "<p>Para lugares donde la fibra no llega:</p><ul style='padding-left:1.5rem;'><li><strong>Microondas (PtP/PtMP):</strong> Enlaces de radiofrecuencia entre torres. Requiere línea de vista visual. Latencia baja.</li><li><strong>Satélite (LEO vs GEO):</strong> Los satélites geoestacionarios (GEO) tienen alta latencia (600ms+). Los de órbita baja (LEO, como Starlink) reducen la latencia a 20-40ms, haciéndolos viables para empresas.</li><li><strong>4G/5G:</strong> Usado como respaldo (failover) o para sucursales pequeñas (SD-WAN).</li></ul>" },
        { titulo: "5.5 SD-WAN: La revolución moderna", contenido: "<p>Software-Defined WAN permite combinar múltiples tipos de enlaces (MPLS, Fibra, 4G) en una sola red lógica:</p><ul style='padding-left:1.5rem;'><li><strong>Inteligencia:</strong> Envía el tráfico crítico (Voz) por el enlace mejor (MPLS) y el tráfico no crítico (YouTube) por el más barato (Internet).</li><li><strong>Beneficio:</strong> Reduce costos al depender menos de MPLS y mejora la experiencia de usuario.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Larga distancia", explicacion: "Cubre desde ciudades hasta continentes." },
      { titulo: "Costosa", explicacion: "Los enlaces dedicados tienen un precio premium." },
      { titulo: "Gestionada", explicacion: "Generalmente operada por terceros (ISPs)." },
      { titulo: "Crítica", explicacion: "Conecta todas las sucursales; si cae, la empresa se aísla." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Conectividad global", explicacion: "Permite operaciones internacionales." },
        { titulo: "Redundancia", explicacion: "Se pueden contratar múltiples proveedores." },
        { titulo: "Escalabilidad", explicacion: "SD-WAN permite agregar enlaces fácilmente." }
      ],
      desventajas: [
        { titulo: "Latencia", explicacion: "La distancia física impone límites (velocidad de la luz)." },
        { titulo: "Costo", explicacion: "MPLS y Fibra Dedicada son caros." },
        { titulo: "Dependencia", explicacion: "Si el ISP falla, tu red se cae (necesitas SLA)." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tecnologías WAN Comparadas",
      columnas: ["Tecnología", "Ancho de Banda", "Latencia", "Costo", "Uso típico"],
      filas: [
        ["MPLS", "Medio-Alto", "Muy Baja", "Muy Alto", "Voz, Video, Datos críticos"],
        ["Fibra Dedicada (DIA)", "Muy Alto", "Baja", "Alto", "Data Centers, Enlaces principales"],
        ["Metro Ethernet", "Alto", "Baja", "Medio", "Conexión de sucursales urbanas"],
        ["SD-WAN (sobre Internet)", "Variable", "Variable", "Bajo", "Tráfico no crítico, respaldo"],
        ["Satélite LEO", "Medio", "Media-Baja", "Medio", "Zonas remotas sin fibra"]
      ]
    },
    videos: [
      { titulo: "¿Qué es MPLS y por qué lo usan las empresas?", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v5_1", duracion: "16:30" },
      { titulo: "Fibra Dedicada vs. Cable Coaxial vs. DSL", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v5_2", duracion: "14:45" },
      { titulo: "Introducción a SD-WAN para principiantes", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v5_3", duracion: "18:20" },
      { titulo: "Enlaces de microondas y satélite: cuándo usarlos", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v5_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-003-3ro-t1-6", modulo: "esp-003", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Redes Privadas Virtuales (VPN): Site-to-Site y Remote Access",
    introduccion: "Las VPNs permiten crear túneles seguros a través de redes públicas (como Internet) para conectar oficinas remotas o permitir que los empleados trabajen desde casa como si estuvieran en la oficina. La confidencialidad e integridad de los datos en tránsito es la prioridad.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una VPN no te hace 'invisible' en Internet, pero sí cifra tus datos. Si un atacante intercepta tu tráfico en una WiFi pública, solo verá basura ilegible. Sin embargo, el proveedor de VPN (o tu ISP) aún puede ver que estás enviando datos, solo no puede leer el contenido." },
    paraQueSirve: "• Conectar sucursales de forma segura a través de Internet (Site-to-Site)\n• Permitir el teletrabajo seguro (Remote Access)\n• Proteger datos sensibles en redes no confiables (WiFi pública)\n• Implementar túneles cifrados con IPsec y SSL/TLS",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 ¿Qué es una VPN y por qué es necesaria?", contenido: "<p>Una Red Privada Virtual extiende una red privada a través de una red pública. Sus pilares son:</p><ul style='padding-left:1.5rem;'><li><strong>Confidencialidad:</strong> Cifrado de datos (nadie puede leerlos).</li><li><strong>Integridad:</strong> Garantía de que los datos no fueron alterados en el camino.</li><li><strong>Autenticación:</strong> Verificar que ambos extremos del túnel son quienes dicen ser.</li></ul>" },
        { titulo: "6.2 VPN Site-to-Site (Router a Router)", contenido: "<p>Conecta dos oficinas (ej. Quito y Guayaquil) a través de Internet:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Los routers de borde de cada oficina negocian un túnel cifrado (generalmente IPsec). Los usuarios dentro de la LAN no necesitan configurar nada; su tráfico hacia la otra oficina pasa automáticamente por el túnel.</li><li><strong>Uso:</strong> Interconexión de sucursales, reemplazo económico de líneas privadas (MPLS).</li></ul>" },
        { titulo: "6.3 VPN Remote Access (Cliente a Gateway)", contenido: "<p>Permite a usuarios individuales conectarse desde cualquier lugar:</p><ul style='padding-left:1.5rem;'><li><strong>SSL/TLS VPN:</strong> Se accede desde el navegador web (HTTPS). No requiere instalar software especial. Ideal para acceso a aplicaciones web internas.</li><li><strong>IPsec Client:</strong> Requiere un software cliente (ej. Cisco AnyConnect, OpenVPN). Cifra TODO el tráfico del usuario (túnel completo). Ideal para teletrabajadores que necesitan acceso total a la red corporativa.</li></ul>" },
        { titulo: "6.4 Protocolos de VPN", contenido: "<ul style='padding-left:1.5rem;'><li><strong>IPsec:</strong> El estándar más robusto. Opera en Capa 3. Complejo de configurar pero muy seguro.</li><li><strong>SSL/TLS:</strong> El protocolo de la web segura. Más fácil de implementar para acceso remoto.</li><li><strong>WireGuard:</strong> Protocolo moderno, más rápido y simple que IPsec, ganando popularidad rápidamente.</li><li><strong>Obsoletos/Inseguros:</strong> PPTP y L2TP sin IPsec. No usar.</li></ul>" },
        { titulo: "6.5 Consideraciones de rendimiento y seguridad", contenido: "<p>El cifrado tiene un costo:</p><ul style='padding-left:1.5rem;'><li><strong>Overhead:</strong> Las cabeceras de la VPN añaden bytes a cada paquete, reduciendo ligeramente el ancho de banda útil.</li><li><strong>CPU:</strong> El cifrado/descifrado consume recursos del router/firewall. Se usan módulos de hardware (ASIC) para acelerarlo.</li><li><strong>MTU:</strong> A veces es necesario ajustar el tamaño máximo de paquete para evitar fragmentación dentro del túnel.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Segura", explicacion: "Cifrado de extremo a extremo." },
      { titulo: "Transparente", explicacion: "El usuario final siente que está en la red local." },
      { titulo: "Flexible", explicacion: "Permite movilidad y teletrabajo." },
      { titulo: "Económica", explicacion: "Usa Internet en lugar de líneas privadas costosas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de costos", explicacion: "Internet es más barato que MPLS." },
        { titulo: "Movilidad", explicacion: "Acceso desde cualquier lugar con internet." },
        { titulo: "Escalabilidad", explicacion: "Agregar nuevas sucursales o usuarios es sencillo." }
      ],
      desventajas: [
        { titulo: "Dependencia de Internet", explicacion: "Si el ISP local falla, la VPN cae." },
        { titulo: "Latencia", explicacion: "El cifrado y la distancia añaden retraso." },
        { titulo: "Complejidad de troubleshooting", explicacion: "Diagnosticar fallos de túneles IPsec requiere conocimiento profundo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de VPN",
      columnas: ["Tipo", "Conecta", "Protocolo típico", "Requiere cliente"],
      filas: [
        ["Site-to-Site", "Red a Red (Oficina a Oficina)", "IPsec", "No (configurado en router)"],
        ["Remote Access (SSL)", "Usuario a Red (Web)", "SSL/TLS", "No (Navegador)"],
        ["Remote Access (Full)", "Usuario a Red (Todo el tráfico)", "IPsec / WireGuard", "Sí (Software cliente)"]
      ]
    },
    videos: [
      { titulo: "Cómo funciona una VPN Site-to-Site", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v6_1", duracion: "14:30" },
      { titulo: "Configuración de VPN SSL para teletrabajo", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v6_2", duracion: "16:45" },
      { titulo: "IPsec vs. SSL: Diferencias y usos", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v6_3", duracion: "12:20" },
      { titulo: "Troubleshooting básico de túneles VPN", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v6_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-003-3ro-t1-7", modulo: "esp-003", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Monitoreo de Red con SNMP y Herramientas Básicas",
    introduccion: "No puedes gestionar lo que no puedes ver. El protocolo SNMP permite a los dispositivos de red (routers, switches, servidores) enviar información de estado a una estación central de monitoreo. Esto es la base para detectar fallos antes de que los usuarios se quejen.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "SNMP usa 'Traps' (trampas) para alertar. En lugar de que el servidor pregunte constantemente '¿estás bien?' (polling), el dispositivo envía un mensaje '¡Me estoy muriendo!' (trap) cuando ocurre un evento crítico, como la caída de un enlace o el sobrecalentamiento de un CPU." },
    paraQueSirve: "• Configurar SNMP en dispositivos de red\n• Utilizar herramientas como PRTG, Zabbix o Cacti para visualizar el tráfico\n• Generar alertas automáticas ante fallos\n• Planificar la capacidad de la red basándose en tendencias históricas",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Fundamentos de SNMP", contenido: "<p>Simple Network Management Protocol opera en Capa de Aplicación (UDP 161/162):</p><ul style='padding-left:1.5rem;'><li><strong>Agente:</strong> El software que corre en el dispositivo de red (router, switch) y recolecta datos.</li><li><strong>Manager (NMS):</strong> El servidor central que consulta a los agentes y muestra la información.</li><li><strong>MIB (Management Information Base):</strong> Una base de datos virtual que organiza la información del dispositivo en una estructura de árbol (OIDs).</li><li><strong>OID (Object Identifier):</strong> Un código único (ej. 1.3.6.1.2.1.1.1) que identifica una variable específica (ej. 'Descripción del sistema').</li></ul>" },
        { titulo: "7.2 Versiones de SNMP", contenido: "<ul style='padding-left:1.5rem;'><li><strong>SNMPv1:</strong> La original. Usa 'Community Strings' (como contraseñas en texto plano) para autenticar. Insegura.</li><li><strong>SNMPv2c:</strong> Mejora el rendimiento y tipos de datos, pero sigue usando Community Strings en texto plano. La más usada en redes internas.</li><li><strong>SNMPv3:</strong> La segura. Añade cifrado (privacidad) y autenticación fuerte (SHA/MD5). Obligatoria para enlaces a través de Internet.</li></ul>" },
        { titulo: "7.3 Configuración básica en Cisco IOS", contenido: "<p>Pasos para habilitar SNMP en un router:</p><pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>! Configurar la comunidad de solo lectura\nsnmp-server community PUBLIC_RO RO\n\n! Configurar la comunidad de lectura/escritura (cuidado)\nsnmp-server community PRIVATE_RW RW\n\n! Configurar el servidor NMS que recibirá los traps\nsnmp-server host 192.168.1.100 version 2c PUBLIC_RO\n\n! Habilitar el envío de traps\nsnmp-server enable traps</pre>" },
        { titulo: "7.4 Herramientas de Monitoreo", contenido: "<p>Software popular para visualizar datos SNMP:</p><ul style='padding-left:1.5rem;'><li><strong>PRTG Network Monitor:</strong> Muy popular en Windows, interfaz amigable, gratuito hasta 100 sensores.</li><li><strong>Zabbix:</strong> Open-source, muy potente, requiere Linux. Estándar en empresas.</li><li><strong>Cacti:</strong> Enfocado en gráficos de series de tiempo (uso de ancho de banda).</li><li><strong>Nagios:</strong> El abuelo del monitoreo. Muy flexible pero complejo de configurar.</li></ul>" },
        { titulo: "7.5 Alertas y Umbrales", contenido: "<p>Configurar el sistema para que avise antes de que ocurra un desastre:</p><ul style='padding-left:1.5rem;'><li><strong>Umbrales:</strong> Ej. 'Si el uso de CPU del router supera el 80% por 5 minutos, enviar email'.</li><li><strong>Canales:</strong> Email, SMS, Slack, Microsoft Teams, PagerDuty.</li><li><strong>Escalado:</strong> Si la alerta no se atiende en 30 minutos, notificar al gerente.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Pasivo", explicacion: "El agente responde a consultas o envía traps." },
      { titulo: "Estandarizado", explicacion: "Funciona con equipos de cualquier fabricante." },
      { titulo: "Escalable", explicacion: "Puede monitorear desde 10 hasta 100,000 dispositivos." },
      { titulo: "Histórico", explicacion: "Guarda datos para analizar tendencias." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Visibilidad", explicacion: "Conoces el estado de la red en tiempo real." },
        { titulo: "Proactividad", explicacion: "Detectas fallos antes que los usuarios." },
        { titulo: "Planificación", explicacion: "Los datos históricos ayudan a justificar upgrades." }
      ],
      desventajas: [
        { titulo: "Seguridad", explicacion: "SNMPv1/v2 envía datos en texto plano." },
        { titulo: "Consumo", explicacion: "Polling muy frecuente puede cargar el CPU del router." },
        { titulo: "Complejidad", explicacion: "Configurar MIBs personalizadas es difícil." }
      ]
    },
    cuadroComparativo: {
      titulo: "Polling vs. Traps",
      columnas: ["Método", "Dirección", "Frecuencia", "Uso típico"],
      filas: [
        ["Polling", "Manager -> Agente", "Cada X minutos (ej. 5 min)", "Recopilar métricas continuas (tráfico, CPU)"],
        ["Trap", "Agente -> Manager", "Evento asíncrono (inmediato)", "Alertas críticas (caída de enlace, reinicio)"]
      ]
    },
    videos: [
      { titulo: "Configuración de SNMPv2 en routers Cisco", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v7_1", duracion: "14:30" },
      { titulo: "Instalación de Zabbix para monitoreo de red", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v7_2", duracion: "22:45" },
      { titulo: "Cómo crear alertas y umbrales en PRTG", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v7_3", duracion: "16:20" },
      { titulo: "Diferencia entre SNMPv2 y SNMPv3", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v7_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-003-3ro-t1-8", modulo: "esp-003", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Introducción a IPv6: El futuro de las direcciones IP",
    introduccion: "Las direcciones IPv4 se agotaron. IPv6 es la solución: un espacio de direcciones prácticamente infinito (340 sextillones). Aunque su adopción es lenta, todo técnico moderno debe entender su formato, tipos de direcciones y cómo coexiste con IPv4.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Si asignaras un millón de direcciones IPv6 por segundo, tardarías más de 10 billones de años en agotarlas. Hay suficientes direcciones IPv6 para darle una IP única a cada grano de arena en la Tierra, y aún sobrarían." },
    paraQueSirve: "• Comprender la necesidad y urgencia de IPv6\n• Leer y abreviar direcciones IPv6 correctamente\n• Identificar los tipos de direcciones IPv6 (Unicast, Multicast, Anycast)\n• Configurar interfaces con IPv6 estático y SLAAC",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 ¿Por qué IPv6?", contenido: "<p>El agotamiento de IPv4 (4.29 mil millones de IPs) obligó a crear un nuevo protocolo:</p><ul style='padding-left:1.5rem;'><li><strong>Espacio:</strong> 128 bits vs 32 bits de IPv4.</li><li><strong>Simplificación:</strong> Cabecera más simple para enrutamiento eficiente.</li><li><strong>Seguridad:</strong> IPsec fue diseñado como parte integral del protocolo (aunque no siempre se usa).</li><li><strong>Autoconfiguración:</strong> Los dispositivos pueden configurarse solos sin DHCP (SLAAC).</li></ul>" },
        { titulo: "8.2 Formato y Notación", contenido: "<p>Una dirección IPv6 tiene 8 grupos de 4 dígitos hexadecimales, separados por dos puntos:</p><p style='text-align:center; font-family:monospace; font-size:1.1rem; background:#f4f4f4; padding:10px; border-radius:5px;'>2001:0db8:85a3:0000:0000:8a2e:0370:7334</p><ul style='padding-left:1.5rem;'><li><strong>Regla 1:</strong> Los ceros a la izquierda en cada grupo se pueden omitir. (0db8 -> db8).</li><li><strong>Regla 2:</strong> Un solo bloque de ceros consecutivos (::) se puede comprimir. (0000:0000 -> ::). ¡Solo se puede usar una vez!</li><li><strong>Ejemplo comprimido:</strong> 2001:db8:85a3::8a2e:370:7334.</li></ul>" },
        { titulo: "8.3 Tipos de Direcciones IPv6", contenido: "<p>A diferencia de IPv4, IPv6 no tiene Broadcast. Usa Multicast para eso:</p><ul style='padding-left:1.5rem;'><li><strong>Unicast Global:</strong> Equivalente a una IP pública. Empieza con 2000::/3.</li><li><strong>Link-Local:</strong> Solo válida en el segmento de red local. Empieza con FE80::/10. Se usa para vecindad y autoconfiguración.</li><li><strong>Unique Local (ULA):</strong> Equivalente a las IPs privadas (RFC1918). Empieza con FC00::/7.</li><li><strong>Multicast:</strong> Envío a un grupo. Empieza con FF00::/8.</li><li><strong>Anycast:</strong> Misma IP en múltiples servidores; el router envía al más cercano.</li></ul>" },
        { titulo: "8.4 SLAAC vs. DHCPv6", contenido: "<p>¿Cómo obtiene una IP un dispositivo IPv6?</p><ul style='padding-left:1.5rem;'><li><strong>SLAAC (Stateless Address Autoconfiguration):</strong> El router anuncia el prefijo de red (RA - Router Advertisement) y el dispositivo se genera su propia IP usando su MAC (EUI-64) o un número aleatorio (Privacy Extensions). Sin servidor central.</li><li><strong>DHCPv6 (Stateful):</strong> Similar a DHCP en IPv4. Un servidor asigna y gestiona las IPs.</li><li><strong>Híbrido:</strong> SLAAC para la IP, DHCPv6 para otros parámetros (DNS).</li></ul>" },
        { titulo: "8.5 Coexistencia IPv4/IPv6", contenido: "<p>La transición es lenta; ambos protocolos convivirán años:</p><ul style='padding-left:1.5rem;'><li><strong>Dual Stack:</strong> Los dispositivos corren IPv4 e IPv6 simultáneamente. La forma más común.</li><li><strong>Tunneling:</strong> Encapsular paquetes IPv6 dentro de IPv4 para cruzar redes que solo soportan IPv4 (ej. 6to4, Teredo).</li><li><strong>Traducción (NAT64):</strong> Convertir paquetes IPv6 a IPv4 para que un host IPv6 pueda hablar con un servidor IPv4.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Inmenso", explicacion: "Espacio de direcciones prácticamente ilimitado." },
      { titulo: "Jerárquico", explicacion: "Diseñado para una agregación de rutas eficiente." },
      { titulo: "Autoconfigurable", explicacion: "SLAAC permite configuración sin servidor." },
      { titulo: "Seguro", explicacion: "Diseñado con IPsec en mente." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Escalabilidad", explicacion: "No más NAT, cada dispositivo tiene IP pública." },
        { titulo: "Eficiencia", explicacion: "Tablas de enrutamiento más pequeñas." },
        { titulo: "Movilidad", explicacion: "Mejor soporte para dispositivos móviles." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Direcciones largas y difíciles de memorizar." },
        { titulo: "Compatibilidad", explicacion: "No se comunica nativamente con IPv4." },
        { titulo: "Adopción lenta", explicacion: "Aún requiere Dual Stack en la mayoría de redes." }
      ]
    },
    cuadroComparativo: {
      titulo: "IPv4 vs. IPv6",
      columnas: ["Característica", "IPv4", "IPv6"],
      filas: [
        ["Longitud", "32 bits", "128 bits"],
        ["Notación", "Decimal (192.168.1.1)", "Hexadecimal (2001:db8::1)"],
        ["Configuración", "DHCP o Manual", "SLAAC o DHCPv6"],
        ["Broadcast", "Sí", "No (usa Multicast)"],
        ["Seguridad", "Opcional (IPsec)", "Nativo (IPsec)"],
        ["NAT", "Necesario", "No necesario (pero existe NAT66)"]
      ]
    },
    videos: [
      { titulo: "Introducción a IPv6: Formato y Tipos", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v8_1", duracion: "16:30" },
      { titulo: "Cómo funciona SLAAC en IPv6", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v8_2", duracion: "14:45" },
      { titulo: "Configuración de Dual Stack en Cisco", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v8_3", duracion: "18:20" },
      { titulo: "Técnicas de transición: Tunneling y NAT64", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v8_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-003-3ro-t1-9", modulo: "esp-003", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Análisis de Tráfico de Red con Wireshark",
    introduccion: "Wireshark es el 'microscopio' del técnico de redes. Permite capturar y analizar cada paquete que viaja por la red. Es la herramienta definitiva para diagnosticar problemas complejos, entender protocolos y detectar anomalías de seguridad.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Wireshark puede analizar más de 1,500 protocolos diferentes. Desde el simple ARP hasta protocolos industriales oscuros. Es la herramienta estándar de facto en la industria, usada tanto por administradores de red como por analistas de seguridad forense." },
    paraQueSirve: "• Capturar tráfico de red en tiempo real\n• Filtrar paquetes por protocolo, IP o puerto\n• Analizar el handshake TCP y detectar problemas de conexión\n• Identificar tráfico malicioso o anomalías en la red",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Instalación y Captura", contenido: "<p>Primeros pasos con Wireshark:</p><ul style='padding-left:1.5rem;'><li><strong>Interfaz:</strong> Selecciona la tarjeta de red correcta (ej. Ethernet o Wi-Fi). En Windows, instala Npcap para permitir la captura.</li><li><strong>Promiscuous Mode:</strong> Permite a la tarjeta capturar TODO el tráfico del segmento, no solo el dirigido a ella. Útil en hubs o switches con port mirroring.</li><li><strong>Inicio:</strong> Haz doble clic en la interfaz para comenzar la captura. Verás cientos de paquetes aparecer en segundos.</li></ul>" },
        { titulo: "9.2 La Interfaz de Wireshark", contenido: "<p>Tres paneles principales:</p><ul style='padding-left:1.5rem;'><li><strong>Packet List:</strong> Lista de todos los paquetes capturados (No., Time, Source, Destination, Protocol, Length, Info).</li><li><strong>Packet Details:</strong> Desglose del paquete seleccionado por capas (Frame, Ethernet, IP, TCP/UDP, Application).</li><li><strong>Packet Bytes:</strong> La vista hexadecimal y ASCII del paquete crudo.</li></ul>" },
        { titulo: "9.3 Filtros de Captura y Visualización", contenido: "<p>La clave para no ahogarse en datos:</p><ul style='padding-left:1.5rem;'><li><strong>Filtros de visualización (Display Filters):</strong> Se aplican después de capturar. Ej: ip.addr == 192.168.1.1, tcp.port == 80, http.</li><li><strong>Filtros de captura (Capture Filters):</strong> Se aplican antes de capturar para ahorrar espacio. Sintaxis BPF. Ej: host 192.168.1.1, port 80.</li><li><strong>Colores:</strong> Wireshark colorea los paquetes (verde claro = TCP, morado = UDP, negro/rojo = errores) para identificación rápida.</li></ul>" },
        { titulo: "9.4 Análisis del TCP 3-Way Handshake", contenido: "<p>El ejemplo clásico para entender una conexión:</p><ol style='padding-left:1.5rem;'><li><strong>SYN:</strong> El cliente envía un paquete con flag SYN al servidor (quiero conectarme).</li><li><strong>SYN-ACK:</strong> El servidor responde con SYN y ACK (acepto, aquí estoy).</li><li><strong>ACK:</strong> El cliente responde con ACK (conectado). La comunicación comienza.</li></ol><p>En Wireshark, puedes seguir el flujo: Clic derecho -> Follow -> TCP Stream. Esto reconstruye la conversación completa en texto legible.</p>" },
        { titulo: "9.5 Detección de Problemas Comunes", contenido: "<p>Qué buscar cuando algo falla:</p><ul style='padding-left:1.5rem;'><li><strong>Retransmisiones TCP:</strong> Paquetes en negro con fondo rojo. Indican pérdida de paquetes o congestión.</li><li><strong>DNS Queries sin respuesta:</strong> El cliente pregunta, pero nadie responde. Problema de DNS o firewall.</li><li><strong>ARP Storms:</strong> Demasiadas solicitudes ARP. Puede indicar un loop de Capa 2 o un dispositivo buscando una IP inexistente.</li><li><strong>TCP Window Full/Zero:</strong> El receptor no puede procesar datos tan rápido como llegan. Problema de rendimiento.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Profundo", explicacion: "Permite ver cada bit del paquete." },
      { titulo: "Versátil", explicacion: "Soporta miles de protocolos." },
      { titulo: "Gratuito", explicacion: "Open source y multiplataforma." },
      { titulo: "Pasivo", explicacion: "Solo observa, no modifica el tráfico." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Diagnóstico preciso", explicacion: "La verdad absoluta está en los paquetes." },
        { titulo: "Seguridad", explicacion: "Permite detectar malware o escaneos de puertos." },
        { titulo: "Aprendizaje", explicacion: "La mejor herramienta para entender cómo funcionan las redes." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Puede ser abrumador para principiantes." },
        { titulo: "Volumen de datos", explicacion: "Capturas largas pueden ser de gigabytes." },
        { titulo: "Limitaciones en Switched Networks", explicacion: "Solo ves tu propio tráfico a menos que uses Port Mirroring." }
      ]
    },
    cuadroComparativo: {
      titulo: "Filtros de Wireshark Comunes",
      columnas: ["Objetivo", "Filtro de Visualización", "Uso"],
      filas: [
        ["Ver tráfico de una IP", "ip.addr == 192.168.1.10", "Aislar un host específico"],
        ["Ver tráfico HTTP", "http", "Analizar navegación web no cifrada"],
        ["Ver solo errores TCP", "tcp.analysis.flags", "Diagnosticar problemas de conexión"],
        ["Buscar un texto", "frame contains 'password'", "Encontrar credenciales en texto plano (HTTP/FTP)"],
        ["Seguir una conversación", "tcp.stream eq 5", "Ver el flujo completo de una sesión"]
      ]
    },
    videos: [
      { titulo: "Introducción a Wireshark para principiantes", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v9_1", duracion: "20:30" },
      { titulo: "Filtros de visualización esenciales", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v9_2", duracion: "14:45" },
      { titulo: "Análisis del TCP Handshake y Retransmisiones", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v9_3", duracion: "16:20" },
      { titulo: "Detección de problemas de red con Wireshark", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v9_4", duracion: "18:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-003-3ro-t1-10", modulo: "esp-003", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Troubleshooting Avanzado de Conectividad",
    introduccion: "Cuando las herramientas básicas (ping, ipconfig) no son suficientes, se necesita una metodología estructurada. Este tema enseña a aislar fallos complejos usando el modelo OSI, analizadores de paquetes y lógica deductiva.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 80% de los problemas de red se resuelven en las Capas 1 y 2 (Física y Enlace). Un cable mal ponchado, un puerto bloqueado por STP o una VLAN mal asignada son causas mucho más comunes que un fallo de enrutamiento OSPF." },
    paraQueSirve: "• Aplicar el modelo OSI para aislar fallos de red capa por capa\n• Utilizar herramientas avanzadas de diagnóstico\n• Resolver problemas de conectividad complejos\n• Documentar el proceso de troubleshooting para futuros referencia",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Metodología de Troubleshooting basada en OSI", contenido: "<p>Siempre de abajo hacia arriba (o divide y vencerás):</p><ol style='padding-left:1.5rem;'><li><strong>Capa 1 (Física):</strong> ¿Está el cable conectado? ¿Hay luces en el puerto? ¿El dispositivo está encendido?</li><li><strong>Capa 2 (Enlace):</strong> ¿Hay conectividad de enlace? (ARP, VLANs, STP, MAC Address).</li><li><strong>Capa 3 (Red):</strong> ¿Hay direccionamiento IP correcto? ¿Hay ruta hacia el destino? (Ping al gateway, traceroute).</li><li><strong>Capa 4 (Transporte):</strong> ¿El puerto está abierto? ¿Hay un firewall bloqueando? (Telnet, Test-NetConnection).</li><li><strong>Capa 7 (Aplicación):</strong> ¿El servicio está corriendo? ¿La URL es correcta? (DNS, HTTP, configuraciones de app).</li></ol>" },
        { titulo: "10.2 Herramientas Avanzadas de Diagnóstico", contenido: "<p>Más allá del ping:</p><ul style='padding-left:1.5rem;'><li><strong>Port Mirroring (SPAN):</strong> Copiar el tráfico de un puerto del switch a otro donde está conectado Wireshark para análisis.</li><li><strong>TDR (Time Domain Reflectometer):</strong> Herramienta (a veces integrada en switches) que mide la longitud del cable y detecta dónde está la ruptura o el cortocircuito.</li><li><strong>NetFlow/sFlow:</strong> Tecnología que permite al router exportar metadatos sobre el tráfico (quién habla con quién, cuánto, qué protocolo) a un colector para análisis.</li></ul>" },
        { titulo: "10.3 Problemas Comunes y Soluciones", contenido: "<p>Escenarios clásicos:</p><ul style='padding-left:1.5rem;'><li><strong>Duplex Mismatch:</strong> Un lado está en Full Duplex y el otro en Half. Causa lentitud extrema y errores de colisión. Solución: Forzar ambos lados o dejar en Auto.</li><li><strong>VLAN Mismatch:</strong> El puerto del switch está en la VLAN 10, pero el router espera la VLAN 20. No hay conectividad. Solución: Revisar configuración de puertos.</li><li><strong>DNS Failure:</strong> Puedes hacer ping a 8.8.8.8 pero no a google.com. Solución: Verificar configuración de DNS en el cliente o servidor.</li><li><strong>MTU Issues:</strong> Paquetes grandes se descartan. Solución: Ajustar MTU o habilitar Path MTU Discovery.</li></ul>" },
        { titulo: "10.4 Documentación del Troubleshooting", contenido: "<p>El proceso no termina hasta que se documenta:</p><ul style='padding-left:1.5rem;'><li><strong>Síntoma inicial:</strong> Qué reportó el usuario.</li><li><strong>Acciones tomadas:</strong> Qué comandos se ejecutaron y qué resultados dieron.</li><li><strong>Causa raíz:</strong> Qué se encontró realmente.</li><li><strong>Solución aplicada:</strong> Cómo se arregló.</li><li><strong>Prevención:</strong> Cómo evitar que vuelva a pasar.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Metódico", explicacion: "Sigue un orden lógico para no perder tiempo." },
      { titulo: "Analítico", explicacion: "Requiere interpretar datos y no solo mirar luces." },
      { titulo: "Documentado", explicacion: "Cada paso debe quedar registrado." },
      { titulo: "Resolutivo", explicacion: "El objetivo es restaurar el servicio lo antes posible." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Reduce el tiempo de inactividad (downtime)." },
        { titulo: "Aprendizaje", explicacion: "Cada problema resuelto mejora las habilidades del técnico." },
        { titulo: "Base de conocimiento", explicacion: "La documentación ayuda a resolver problemas similares en el futuro." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Un buen troubleshooting puede ser lento." },
        { titulo: "Estrés", explicacion: "La presión de restaurar el servicio puede llevar a errores." },
        { titulo: "Complejidad", explicacion: "Algunos problemas intermitentes son muy difíciles de reproducir." }
      ]
    },
    cuadroComparativo: {
      titulo: "Enfoques de Troubleshooting",
      columnas: ["Enfoque", "Descripción", "Cuándo usarlo"],
      filas: [
        ["Bottom-Up (OSI)", "Empezar por Capa 1 y subir", "Cuando sospechas de un fallo físico o de enlace"],
        ["Top-Down (OSI)", "Empezar por Capa 7 y bajar", "Cuando el usuario dice 'la aplicación no funciona'"],
        ["Divide y Vencerás", "Empezar por Capa 3 (Red) y subir/bajar según resultado", "El más eficiente para la mayoría de problemas"],
        ["Sustitución de componentes", "Cambiar cables, switches, etc. hasta que funcione", "Cuando hay hardware de repuesto disponible y urgencia"]
      ]
    },
    videos: [
      { titulo: "Metodología de Troubleshooting basada en OSI", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v10_1", duracion: "16:30" },
      { titulo: "Uso de Port Mirroring para análisis de tráfico", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v10_2", duracion: "14:45" },
      { titulo: "Resolución de problemas de VLAN y Trunking", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v10_3", duracion: "18:20" },
      { titulo: "Documentación efectiva de incidentes de red", url: "https://www.youtube.com/watch?v=esp003_3ro_t1_v10_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];