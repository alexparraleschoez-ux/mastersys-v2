/**
 * ESP-003: Redes y Conectividad
 * Nivel: 3ro BTI | Trimestre 2
 * 10 temas de Subnetting IPv4 Avanzado, VLSM, CIDR y Diseño de Redes
 */

export const temasEsp003_3ro_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-003-3ro-t2-1", modulo: "esp-003", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Subnetting IPv4 Avanzado: Cálculo detallado de subredes",
    introduccion: "El subnetting avanzado permite dividir redes de forma precisa y eficiente. En este tema dominarás el cálculo manual de direcciones de red, broadcast, primera y última IP utilizable para cualquier máscara, usando el método del incremento mágico y las fórmulas de hosts.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un ingeniero de redes experimentado puede calcular subredes mentalmente en menos de 30 segundos. Esta habilidad se desarrolla con práctica constante usando la tabla de potencias de 2 y el método del incremento mágico." },
    paraQueSirve: "• Calcular manualmente rangos de IPs sin depender de software\n• Determinar exactamente cuántos hosts soporta cualquier máscara\n• Identificar errores de configuración en redes existentes\n• Diseñar esquemas de direccionamiento eficientes",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Conceptos fundamentales de subnetting", contenido: "<p>Cada subred tiene 4 direcciones críticas:</p><ul style='padding-left:1.5rem;'><li><strong>Dirección de Red (Network ID):</strong> Primera dirección del rango. Todos los bits de host en 0. NO asignable a hosts.</li><li><strong>Primera IP Utilizable:</strong> Dirección de Red + 1. Típicamente asignada al Gateway/Router.</li><li><strong>Última IP Utilizable:</strong> Broadcast - 1. Última dirección disponible para hosts.</li><li><strong>Dirección de Broadcast:</strong> Última dirección del rango. Todos los bits de host en 1. Usada para enviar a todos los dispositivos de la subred.</li></ul><p><strong>Fórmula de hosts utilizables:</strong> 2^h - 2, donde h = bits de host.</p>" },
        { titulo: "1.2 El método del Incremento Mágico (Block Size)", contenido: "<p>La forma más rápida de calcular subredes sin binario:</p><ol style='padding-left:1.5rem;'><li>Identifica el <strong>octeto interesante</strong>: donde la máscara NO es 255 ni 0.</li><li>Calcula el incremento: <strong>256 - valor_del_octeto</strong>.</li><li>Las subredes comienzan en 0 y suman el incremento.</li></ol><p><strong>Ejemplo:</strong> Red 192.168.10.0/26 (Máscara 255.255.255.192)</p><ul style='padding-left:1.5rem;'><li>Octeto interesante: 4to (192)</li><li>Incremento: 256 - 192 = <strong>64</strong></li><li>Subredes: .0, .64, .128, .192</li></ul>" },
        { titulo: "1.3 Ejemplo completo paso a paso", contenido: "<p><strong>Problema:</strong> Calcular todo para la subred 192.168.10.64/26</p><ol style='padding-left:1.5rem;'><li><strong>Máscara:</strong> /26 = 255.255.255.192</li><li><strong>Bits de host:</strong> 32 - 26 = 6 bits</li><li><strong>Hosts por subred:</strong> 2^6 - 2 = 64 - 2 = <strong>62 hosts</strong></li><li><strong>Incremento:</strong> 256 - 192 = 64</li><li><strong>Subredes:</strong> .0, .64, .128, .192</li><li><strong>Nuestra subred:</strong> 192.168.10.64</li><li><strong>Network ID:</strong> 192.168.10.64</li><li><strong>Primera IP:</strong> 192.168.10.65</li><li><strong>Última IP:</strong> 192.168.10.126 (128 - 2)</li><li><strong>Broadcast:</strong> 192.168.10.127 (128 - 1)</li></ol>" },
        { titulo: "1.4 Tabla de referencia rápida (/24 a /30)", contenido: "<p>Memorizar esto acelera tu trabajo en 80%:</p><ul style='padding-left:1.5rem;'><li><strong>/24:</strong> 256 IPs, 254 hosts. Incremento 1.</li><li><strong>/25:</strong> 128 IPs, 126 hosts. Incremento 128.</li><li><strong>/26:</strong> 64 IPs, 62 hosts. Incremento 64.</li><li><strong>/27:</strong> 32 IPs, 30 hosts. Incremento 32.</li><li><strong>/28:</strong> 16 IPs, 14 hosts. Incremento 16.</li><li><strong>/29:</strong> 8 IPs, 6 hosts. Incremento 8.</li><li><strong>/30:</strong> 4 IPs, 2 hosts. Incremento 4.</li></ul>" },
        { titulo: "1.5 Ejercicio práctico: diseñar 4 subredes de una /24", contenido: "<p><strong>Problema:</strong> Tienes 192.168.1.0/24 y necesitas 4 subredes del mismo tamaño.</p><ol style='padding-left:1.5rem;'><li><strong>Bits necesarios:</strong> 2^n = 4 → n = 2 bits prestados</li><li><strong>Nueva máscara:</strong> /24 + 2 = <strong>/26</strong> (255.255.255.192)</li><li><strong>Incremento:</strong> 256 - 192 = 64</li><li><strong>Subredes resultantes:</strong><ul style='padding-left:1.5rem;'><li>Subred 1: 192.168.1.0/26 (Hosts: .1 a .62, Broadcast: .63)</li><li>Subred 2: 192.168.1.64/26 (Hosts: .65 a .126, Broadcast: .127)</li><li>Subred 3: 192.168.1.128/26 (Hosts: .129 a .190, Broadcast: .191)</li><li>Subred 4: 192.168.1.192/26 (Hosts: .193 a .254, Broadcast: .255)</li></ul></li></ol>" }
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
        { titulo: "Gestión", explicacion: "Más subredes implican más configuraciones de routers." }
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
      { titulo: "Subnetting IPv4: Cálculo de Network, Broadcast y Hosts", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v1_1", duracion: "18:30" },
      { titulo: "El método del Incremento Mágico explicado", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v1_2", duracion: "14:45" },
      { titulo: "Ejercicios prácticos de subnetting paso a paso", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v1_3", duracion: "20:20" },
      { titulo: "Tabla de referencia rápida de máscaras CIDR", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v1_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-003-3ro-t2-2", modulo: "esp-003", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "VLSM (Variable Length Subnet Mask): diseño eficiente de redes",
    introduccion: "VLSM permite usar máscaras de diferente longitud dentro de la misma red principal, optimizando al máximo el espacio de direcciones IP. Es esencial para diseñar redes empresariales donde diferentes segmentos tienen necesidades muy distintas de hosts.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Sin VLSM, si necesitas una red para 2 personas (enlace entre routers) y otra para 100 personas, tendrías que asignar una red de 128 hosts a ambas, desperdiciando 126 IPs en el enlace. Con VLSM, asignas un /30 (2 hosts) al enlace y un /25 (126 hosts) a la oficina grande." },
    paraQueSirve: "• Optimizar el uso de direcciones IP en redes con necesidades heterogéneas\n• Diseñar esquemas de direccionamiento escalables\n• Reducir el desperdicio de direcciones IP\n• Prepararse para el enrutamiento eficiente en Internet",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 El problema del subnetting fijo (FLSM)", contenido: "<p>En FLSM (Fixed Length Subnet Mask), todas las subredes tienen el mismo tamaño:</p><ul style='padding-left:1.5rem;'><li>Si tienes una sede con 50 PCs y otra con 2, y usas una máscara para 62 hosts (/26), estás regalando 60 IPs en la sede pequeña.</li><li>VLSM soluciona esto permitiendo 'subnetear una subred'.</li><li><strong>Requisito:</strong> El protocolo de enrutamiento debe soportar VLSM (OSPF, EIGRP, RIPv2). RIPv1 NO lo soporta.</li></ul>" },
        { titulo: "2.2 Metodología de diseño VLSM", contenido: "<p>Regla de oro: <strong>Siempre comenzar por la subred que requiere MÁS hosts</strong>, y luego seguir con las más pequeñas.</p><ol style='padding-left:1.5rem;'><li>Listar todos los segmentos de red con sus requisitos de hosts.</li><li>Ordenar de mayor a menor número de hosts.</li><li>Asignar la máscara más ajustada a cada segmento.</li><li>Verificar que no haya solapamientos.</li></ol>" },
        { titulo: "2.3 Ejemplo práctico completo de VLSM", contenido: "<p><strong>Escenario:</strong> Red principal 192.168.1.0/24. Necesidades:</p><ul style='padding-left:1.5rem;'><li>Red A: 100 hosts (oficina principal)</li><li>Red B: 50 hosts (sucursal)</li><li>Red C: 10 hosts (servidores)</li><li>Red D: 2 hosts (enlace WAN entre routers)</li></ul><p><strong>Solución VLSM:</strong></p><ol style='padding-left:1.5rem;'><li><strong>Red A (100 hosts):</strong> Necesita /25 (126 hosts). Rango: 192.168.1.0 - 192.168.1.127</li><li><strong>Red B (50 hosts):</strong> Tomamos el siguiente bloque (.128). Necesita /26 (62 hosts). Rango: 192.168.1.128 - 192.168.1.191</li><li><strong>Red C (10 hosts):</strong> Tomamos el siguiente bloque (.192). Necesita /28 (14 hosts). Rango: 192.168.1.192 - 192.168.1.207</li><li><strong>Red D (2 hosts):</strong> Tomamos el siguiente bloque (.208). Necesita /30 (2 hosts). Rango: 192.168.1.208 - 192.168.1.211</li></ol><p><strong>Resultado:</strong> Usamos solo 212 IPs de 256 disponibles. ¡Ahorro del 17%!</p>" },
        { titulo: "2.4 Verificación de solapamientos", contenido: "<p>Cómo asegurar que las subredes no se superpongan:</p><ul style='padding-left:1.5rem;'><li>Cada subred debe comenzar donde terminó la anterior.</li><li>Usar la tabla de incrementos para verificar los rangos.</li><li>Herramientas como subnet calculators ayudan a validar.</li><li><strong>Error común:</strong> Asignar 192.168.1.0/25 y 192.168.1.64/26 (solapamiento en .64-.127).</li></ul>" },
        { titulo: "2.5 Notación CIDR y sumarización de rutas", contenido: "<p>CIDR (Classless Inter-Domain Routing) permite:</p><ul style='padding-left:1.5rem;'><li><strong>Notación abreviada:</strong> /24 en lugar de 255.255.255.0</li><li><strong>Sumarización:</strong> Agrupar redes contiguas en una sola entrada de routing. Ej: 192.168.0.0/24, 192.168.1.0/24, 192.168.2.0/24, 192.168.3.0/24 → 192.168.0.0/22</li><li><strong>Beneficio:</strong> Reduce el tamaño de las tablas de enrutamiento en Internet.</li></ul>" }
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
      { titulo: "VLSM explicado con ejemplos prácticos", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v2_1", duracion: "16:30" },
      { titulo: "Diseño de direccionamiento IP con VLSM", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v2_2", duracion: "20:45" },
      { titulo: "Diferencia entre RIPv1 y RIPv2 (Soporte VLSM)", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v2_3", duracion: "12:20" },
      { titulo: "Sumarización de rutas CIDR", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v2_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-003-3ro-t2-3", modulo: "esp-003", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "CIDR y sumarización de rutas",
    introduccion: "CIDR revolucionó Internet al eliminar las clases fijas de IP y permitir la asignación flexible de direcciones. La sumarización de rutas reduce el tamaño de las tablas de enrutamiento, haciendo que Internet sea escalable.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Sin CIDR y sumarización, las tablas de enrutamiento de los routers principales de Internet tendrían millones de entradas en lugar de las ~900,000 actuales. El colapso sería inevitable." },
    paraQueSirve: "• Comprender la notación CIDR y su importancia\n• Sumarizar rutas para optimizar tablas de enrutamiento\n• Diseñar esquemas de direccionamiento jerárquicos\n• Prepararse para el enrutamiento en Internet",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 ¿Qué es CIDR?", contenido: "<p>Classless Inter-Domain Routing elimina las clases fijas (A, B, C):</p><ul style='padding-left:1.5rem;'><li><strong>Notación:</strong> /24, /26, /28 en lugar de máscaras completas</li><li><strong>Flexibilidad:</strong> Permite cualquier longitud de máscara, no solo /8, /16, /24</li><li><strong>Eficiencia:</strong> Asigna solo las IPs necesarias, reduciendo el desperdicio</li><li><strong>Sumarización:</strong> Agrupa redes contiguas en una sola entrada</li></ul>" },
        { titulo: "3.2 Sumarización de rutas (Route Aggregation)", contenido: "<p>Proceso de combinar múltiples redes en una sola entrada:</p><ul style='padding-left:1.5rem;'><li><strong>Requisito:</strong> Las redes deben ser contiguas y tener un prefijo común</li><li><strong>Método:</strong> Encontrar los bits comunes más largos</li><li><strong>Ejemplo:</strong><ul style='padding-left:1.5rem;'><li>192.168.0.0/24</li><li>192.168.1.0/24</li><li>192.168.2.0/24</li><li>192.168.3.0/24</li><li>→ Sumarizado: 192.168.0.0/22</li></ul></li></ul>" },
        { titulo: "3.3 Cómo calcular la sumarización", contenido: "<p>Paso a paso:</p><ol style='padding-left:1.5rem;'><li>Convertir las redes a binario</li><li>Identificar los bits comunes desde la izquierda</li><li>Contar cuántos bits son iguales</li><li>Ese número es la nueva máscara CIDR</li></ol><p><strong>Ejemplo:</strong> 172.16.0.0/24, 172.16.1.0/24, 172.16.2.0/24, 172.16.3.0/24</p><ul style='padding-left:1.5rem;'><li>172.16.0.0: 10101100.00010000.00000000.00000000</li><li>172.16.3.0: 10101100.00010000.00000011.00000000</li><li>Bits comunes: 22 (los primeros 22 bits son iguales)</li><li>Resultado: 172.16.0.0/22</li></ul>" },
        { titulo: "3.4 Beneficios de la sumarización", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Tablas más pequeñas:</strong> Menos entradas en los routers</li><li><strong>Menor uso de CPU:</strong> Búsquedas más rápidas</li><li><strong>Menor ancho de banda:</strong> Menos actualizaciones de routing</li><li><strong>Estabilidad:</strong> Cambios en una red no afectan toda la tabla</li></ul>" },
        { titulo: "3.5 Diseño jerárquico de direccionamiento", contenido: "<p>Para facilitar la sumarización, diseña redes de forma jerárquica:</p><ul style='padding-left:1.5rem;'><li><strong>Región geográfica:</strong> Asigna bloques por país/ciudad</li><li><strong>Tipo de sitio:</strong> Sucursales, data centers, oficinas</li><li><strong>Función:</strong> Usuarios, servidores, infraestructura</li><li><strong>Ejemplo:</strong> 10.0.0.0/8 para toda la empresa, 10.1.0.0/16 para sucursales, 10.2.0.0/16 para data centers</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Flexible", explicacion: "Permite cualquier longitud de máscara." },
      { titulo: "Eficiente", explicacion: "Reduce el desperdicio de IPs y el tamaño de tablas." },
      { titulo: "Escalable", explicacion: "Es la base del enrutamiento en Internet." },
      { titulo: "Jerárquico", explicacion: "Facilita la organización y sumarización." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Optimización", explicacion: "Mejor uso del espacio de direcciones." },
        { titulo: "Rendimiento", explicacion: "Routers más rápidos con tablas pequeñas." },
        { titulo: "Estabilidad", explicacion: "Cambios locales no afectan toda la red." }
      ],
      desventajas: [
        { titulo: "Planificación", explicacion: "Requiere diseño cuidadoso desde el inicio." },
        { titulo: "Complejidad", explicacion: "Más difícil de entender que las clases fijas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Ejemplos de sumarización",
      columnas: ["Redes originales", "Redes sumarizadas", "Bits ahorrados"],
      filas: [
        ["192.168.0.0/24 a 192.168.3.0/24 (4 redes)", "192.168.0.0/22 (1 red)", "3 entradas"],
        ["10.0.0.0/24 a 10.0.15.0/24 (16 redes)", "10.0.0.0/20 (1 red)", "15 entradas"],
        ["172.16.0.0/24 a 172.16.7.0/24 (8 redes)", "172.16.0.0/21 (1 red)", "7 entradas"]
      ]
    },
    videos: [
      { titulo: "CIDR y sumarización de rutas explicados", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v3_1", duracion: "16:30" },
      { titulo: "Cómo calcular sumarización paso a paso", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v3_2", duracion: "18:45" },
      { titulo: "Diseño jerárquico de direccionamiento IP", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v3_3", duracion: "14:20" },
      { titulo: "Beneficios de CIDR en Internet", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v3_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-003-3ro-t2-4", modulo: "esp-003", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Diseño de esquemas de direccionamiento IP empresarial",
    introduccion: "Diseñar un esquema de direccionamiento IP es como planificar los cimientos de un edificio. Un buen diseño permite el crecimiento, facilita el troubleshooting y optimiza el rendimiento. Un mal diseño causa caos y costos elevados a largo plazo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Empresas que no planifican su direccionamiento IP suelen enfrentar 'agotamiento prematuro' de rangos, teniendo que renumerar toda la red (cambiar todas las IPs) cuando crecen, un proceso que puede tomar semanas y costar miles de dólares." },
    paraQueSirve: "• Diseñar esquemas de direccionamiento escalables y organizados\n• Planificar el crecimiento futuro de la red\n• Facilitar el troubleshooting y la documentación\n• Optimizar el uso de direcciones IP públicas y privadas",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Principios de un buen diseño", contenido: "<p>Reglas fundamentales:</p><ul style='padding-left:1.5rem;'><li><strong>Jerárquico:</strong> Organizar por regiones, sitios o funciones</li><li><strong>Consistente:</strong> Usar patrones predecibles (ej: todos los servidores en .1-.10)</li><li><strong>Escalable:</strong> Dejar espacio para crecimiento (no usar el 100% del rango)</li><li><strong>Documentado:</strong> Cada asignación debe estar registrada</li><li><strong>Sumarizable:</strong> Facilitar la agregación de rutas</li></ul>" },
        { titulo: "4.2 Uso de espacios privados (RFC 1918)", contenido: "<p>Rangos disponibles para redes internas:</p><ul style='padding-left:1.5rem;'><li><strong>10.0.0.0/8:</strong> 16 millones de IPs. Ideal para empresas grandes.</li><li><strong>172.16.0.0/12:</strong> 1 millón de IPs. Bueno para empresas medianas.</li><li><strong>192.168.0.0/16:</strong> 65,536 IPs. Típico para redes pequeñas/domésticas.</li></ul><p><strong>Recomendación:</strong> Usar 10.0.0.0/8 para empresas, asignando el segundo octeto por región o función.</p>" },
        { titulo: "4.3 Ejemplo de diseño para empresa mediana", contenido: "<p><strong>Escenario:</strong> Empresa con sede central y 3 sucursales</p><ul style='padding-left:1.5rem;'><li><strong>Sede Central (10.1.0.0/16):</strong><ul style='padding-left:1.5rem;'><li>Usuarios: 10.1.0.0/17 (32,766 hosts)</li><li>Servidores: 10.1.128.0/20 (4,094 hosts)</li><li>Voz IP: 10.1.144.0/20 (4,094 hosts)</li><li>Infraestructura: 10.1.160.0/20 (4,094 hosts)</li></ul></li><li><strong>Sucursal 1 (10.2.0.0/16):</strong> Similar estructura</li><li><strong>Sucursal 2 (10.3.0.0/16):</strong> Similar estructura</li><li><strong>Sucursal 3 (10.4.0.0/16):</strong> Similar estructura</li></ul><p><strong>Beneficio:</strong> Cada sucursal puede sumarizarse a /16</p>" },
        { titulo: "4.4 Asignación de VLANs y subredes", contenido: "<p>Mejores prácticas:</p><ul style='padding-left:1.5rem;'><li><strong>VLAN 10:</strong> Usuarios (10.1.10.0/24)</li><li><strong>VLAN 20:</strong> Servidores (10.1.20.0/24)</li><li><strong>VLAN 30:</strong> Voz IP (10.1.30.0/24)</li><li><strong>VLAN 40:</strong> Invitados (10.1.40.0/24)</li><li><strong>VLAN 50:</strong> Gestión (10.1.50.0/24)</li></ul><p>Usar el tercer octeto para identificar la VLAN facilita el troubleshooting.</p>" },
        { titulo: "4.5 Planificación de crecimiento", contenido: "<p>Reglas para el futuro:</p><ul style='padding-left:1.5rem;'><li><strong>Regla del 50%:</strong> No usar más del 50% del rango asignado</li><li><strong>Reservas:</strong> Dejar bloques contiguos para expansión</li><li><strong>Documentación:</strong> Mantener un IPAM (IP Address Management)</li><li><strong>Revisión anual:</strong> Auditar el uso y planificar necesidades</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estratégico", explicacion: "Requiere visión a largo plazo." },
      { titulo: "Organizado", explicacion: "Patrones claros y consistentes." },
      { titulo: "Documentado", explicacion: "Todo debe estar registrado." },
      { titulo: "Flexible", explicacion: "Permite cambios y crecimiento." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Escalabilidad", explicacion: "La red puede crecer sin renumeración." },
        { titulo: "Mantenibilidad", explicacion: "Fácil de entender y troubleshoot." },
        { titulo: "Eficiencia", explicacion: "Optimiza el uso de IPs." }
      ],
      desventajas: [
        { titulo: "Tiempo inicial", explicacion: "Requiere planificación detallada." },
        { titulo: "Complejidad", explicacion: "Más difícil que asignar IPs al azar." }
      ]
    },
    cuadroComparativo: {
      titulo: "Mal diseño vs. Buen diseño",
      columnas: ["Aspecto", "Mal diseño", "Buen diseño"],
      filas: [
        ["Organización", "IPs asignadas al azar", "Patrón jerárquico claro"],
        ["Crecimiento", "Se agota rápido", "Reserva para expansión"],
        ["Sumarización", "Imposible", "Fácil y eficiente"],
        ["Troubleshooting", "Difícil", "Intuitivo"],
        ["Documentación", "Inexistente", "Completa y actualizada"]
      ]
    },
    videos: [
      { titulo: "Diseño de esquemas de direccionamiento IP", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v4_1", duracion: "20:30" },
      { titulo: "Mejores prácticas para redes empresariales", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v4_2", duracion: "16:45" },
      { titulo: "Cómo planificar el crecimiento de la red", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v4_3", duracion: "14:20" },
      { titulo: "Herramientas IPAM para gestión de direcciones", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v4_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-003-3ro-t2-5", modulo: "esp-003", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Subnetting para redes punto a punto (/30 y /31)",
    introduccion: "Los enlaces entre routers (WAN) solo necesitan 2 IPs. Usar una /24 para esto desperdicia 252 direcciones. Las máscaras /30 y /31 están diseñadas específicamente para estos enlaces, maximizando la eficiencia.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En una red grande con 100 enlaces WAN, usar /24 en lugar de /30 desperdiciaría 25,200 direcciones IP. Eso equivale a casi 100 redes completas de tamaño medio." },
    paraQueSirve: "• Optimizar el uso de IPs en enlaces WAN\n• Comprender las máscaras /30 y /31\n• Configurar enlaces punto a punto eficientemente\n• Ahorrar espacio en esquemas de direccionamiento",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 El problema de los enlaces WAN", contenido: "<p>Un enlace entre dos routers solo necesita 2 IPs (una para cada interfaz):</p><ul style='padding-left:1.5rem;'><li>Usar /24: 256 IPs totales, 254 utilizables. Desperdicio: 252 IPs (99.2%)</li><li>Usar /30: 4 IPs totales, 2 utilizables. Desperdicio: 0 IPs (0%)</li><li>Usar /31: 2 IPs totales, 2 utilizables. Desperdicio: 0 IPs (0%)</li></ul>" },
        { titulo: "5.2 La máscara /30 (255.255.255.252)", contenido: "<p>Estándar tradicional para enlaces punto a punto:</p><ul style='padding-left:1.5rem;'><li><strong>Total IPs:</strong> 4</li><li><strong>IPs utilizables:</strong> 2 (2^2 - 2 = 2)</li><li><strong>Incremento:</strong> 4</li><li><strong>Ejemplo:</strong> 192.168.1.0/30<ul style='padding-left:1.5rem;'><li>Network: 192.168.1.0</li><li>Router A: 192.168.1.1</li><li>Router B: 192.168.1.2</li><li>Broadcast: 192.168.1.3</li></ul></li></ul>" },
        { titulo: "5.3 La máscara /31 (255.255.255.254)", contenido: "<p>Estándar moderno (RFC 3021) para enlaces punto a punto:</p><ul style='padding-left:1.5rem;'><li><strong>Total IPs:</strong> 2</li><li><strong>IPs utilizables:</strong> 2 (ambas, sin network ni broadcast)</li><li><strong>Incremento:</strong> 2</li><li><strong>Ejemplo:</strong> 192.168.1.0/31<ul style='padding-left:1.5rem;'><li>Router A: 192.168.1.0</li><li>Router B: 192.168.1.1</li></ul></li><li><strong>Requisito:</strong> Ambos routers deben soportar RFC 3021</li></ul>" },
        { titulo: "5.4 Cuándo usar /30 vs /31", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Usar /30:</strong> Cuando necesitas broadcast (ej: protocolos legacy) o routers antiguos</li><li><strong>Usar /31:</strong> Enlaces modernos punto a punto (la mayoría de casos actuales)</li><li><strong>No usar:</strong> Para redes con más de 2 dispositivos (obviamente)</li></ul>" },
        { titulo: "5.5 Ejemplo de diseño de enlaces WAN", contenido: "<p><strong>Escenario:</strong> Empresa con sede central y 5 sucursales conectadas por WAN</p><ul style='padding-left:1.5rem;'><li>Enlace 1 (Sede-Sucursal1): 10.255.0.0/31</li><li>Enlace 2 (Sede-Sucursal2): 10.255.0.2/31</li><li>Enlace 3 (Sede-Sucursal3): 10.255.0.4/31</li><li>Enlace 4 (Sede-Sucursal4): 10.255.0.6/31</li><li>Enlace 5 (Sede-Sucursal5): 10.255.0.8/31</li></ul><p><strong>Total usado:</strong> 10 IPs de un bloque /28 (16 IPs). Eficiencia: 62.5%</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Eficiente", explicacion: "Máximo aprovechamiento de IPs." },
      { titulo: "Específico", explicacion: "Diseñado para enlaces de 2 dispositivos." },
      { titulo: "Moderno", explicacion: "/31 es el estándar actual." },
      { titulo: "Optimizador", explicacion: "Reduce el desperdicio drásticamente." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de IPs", explicacion: "99% de eficiencia vs 0.8% de /24." },
        { titulo: "Simplicidad", explicacion: "Fácil de calcular y documentar." },
        { titulo: "Estándar", explicacion: "Soportado por todos los routers modernos." }
      ],
      desventajas: [
        { titulo: "Limitado", explicacion: "Solo para 2 dispositivos." },
        { titulo: "Compatibilidad", explicacion: "/31 requiere soporte RFC 3021." }
      ]
    },
    cuadroComparativo: {
      titulo: "Comparación de máscaras para enlaces WAN",
      columnas: ["Máscara", "IPs totales", "IPs utilizables", "Desperdicio", "Uso recomendado"],
      filas: [
        ["/24", "256", "254", "252 (99.2%)", "Nunca para WAN"],
        ["/30", "4", "2", "0 (0%)", "Enlaces legacy o con broadcast"],
        ["/31", "2", "2", "0 (0%)", "Enlaces modernos punto a punto"]
      ]
    },
    videos: [
      { titulo: "Subnetting para enlaces WAN: /30 y /31", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v5_1", duracion: "14:30" },
      { titulo: "RFC 3021: Uso de máscaras /31", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v5_2", duracion: "12:45" },
      { titulo: "Diseño de enlaces WAN eficientes", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v5_3", duracion: "16:20" },
      { titulo: "Configuración de /31 en routers Cisco", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v5_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-003-3ro-t2-6", modulo: "esp-003", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "NAT avanzado: PAT, Static NAT y Port Forwarding",
    introduccion: "NAT (Network Address Translation) permite que múltiples dispositivos con IPs privadas compartan una o pocas IPs públicas. PAT (Port Address Translation) es la forma más común, permitiendo que miles de dispositivos salgan a Internet con una sola IP pública.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Tu router doméstico usa PAT. Cuando 10 dispositivos en tu casa acceden a Google simultáneamente, todos salen con la misma IP pública, pero el router usa diferentes puertos de origen (ej: 50001, 50002, 50003) para distinguir las conexiones." },
    paraQueSirve: "• Comprender cómo funciona NAT/PAT en profundidad\n• Configurar Static NAT para servidores internos\n• Implementar Port Forwarding para servicios accesibles desde Internet\n• Diagnosticar problemas de conectividad relacionados con NAT",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 PAT (Port Address Translation) o NAT Overload", contenido: "<p>El tipo de NAT más común en hogares y PYMES:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Múltiples IPs privadas → Una IP pública + diferentes puertos</li><li><strong>Ejemplo:</strong><ul style='padding-left:1.5rem;'><li>PC1 (192.168.1.10:1024) → Router (201.45.67.89:50001) → Internet</li><li>PC2 (192.168.1.11:1024) → Router (201.45.67.89:50002) → Internet</li><li>PC3 (192.168.1.12:1024) → Router (201.45.67.89:50003) → Internet</li></ul></li><li><strong>Tabla NAT:</strong> El router mantiene registro de cada traducción</li><li><strong>Límite:</strong> ~64,000 conexiones simultáneas (límite de puertos)</li></ul>" },
        { titulo: "6.2 Static NAT (NAT estático)", contenido: "<p>Mapeo fijo 1:1 entre IP privada y pública:</p><ul style='padding-left:1.5rem;'><li><strong>Uso:</strong> Servidores internos que deben ser accesibles desde Internet</li><li><strong>Ejemplo:</strong> Servidor web interno 192.168.1.100 → IP pública 201.45.67.100</li><li><strong>Ventaja:</strong> IP pública fija y predecible</li><li><strong>Desventaja:</strong> Consume una IP pública por cada servidor</li></ul>" },
        { titulo: "6.3 Port Forwarding (Redirección de puertos)", contenido: "<p>Permite acceder a servicios internos desde Internet:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Puerto específico de IP pública → IP privada interna</li><li><strong>Ejemplo:</strong><ul style='padding-left:1.5rem;'><li>201.45.67.89:80 → 192.168.1.100:80 (Servidor web)</li><li>201.45.67.89:22 → 192.168.1.50:22 (Servidor SSH)</li><li>201.45.67.89:3389 → 192.168.1.60:3389 (Escritorio remoto)</li></ul></li><li><strong>Seguridad:</strong> Solo expone el puerto necesario, no todo el equipo</li></ul>" },
        { titulo: "6.4 Configuración de NAT en Cisco IOS", contenido: "<p>Ejemplo de PAT (NAT Overload):</p><pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>! Definir qué tráfico se traduce (ACL)\naccess-list 1 permit 192.168.1.0 0.0.0.255\n\n! Marcar interfaces\ninterface GigabitEthernet0/0\n ip nat inside\n\ninterface GigabitEthernet0/1\n ip nat outside\n\n! Activar PAT\nip nat inside source list 1 interface GigabitEthernet0/1 overload</pre>" },
        { titulo: "6.5 Diagnóstico y troubleshooting de NAT", contenido: "<p>Comandos esenciales:</p><ul style='padding-left:1.5rem;'><li><code>show ip nat translations</code>: Ver traducciones activas</li><li><code>show ip nat statistics</code>: Estadísticas de NAT</li><li><code>debug ip nat</code>: Ver traducciones en tiempo real (cuidado en producción)</li><li><strong>Problemas comunes:</strong><ul style='padding-left:1.5rem;'><li>Agotamiento de puertos (demasiadas conexiones)</li><li>ACL incorrecta (no coincide el tráfico)</li><li>Interfaces mal marcadas (inside/outside)</li></ul></li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Traductor", explicacion: "Convierte IPs privadas en públicas." },
      { titulo: "Eficiente", explicacion: "Permite compartir IPs públicas." },
      { titulo: "Seguro", explicacion: "Oculta la topología interna." },
      { titulo: "Complejo", explicacion: "Requiere configuración cuidadosa." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de IPs", explicacion: "Miles de dispositivos con una sola IP pública." },
        { titulo: "Seguridad", explicacion: "Los hosts internos no son visibles directamente." },
        { titulo: "Flexibilidad", explicacion: "Se puede cambiar de ISP sin reconfigurar la red interna." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Dificulta el troubleshooting y algunas aplicaciones." },
        { titulo: "Rendimiento", explicacion: "El router debe procesar cada paquete." },
        { titulo: "Limitaciones", explicacion: "Algunos protocolos (FTP, SIP) requieren ALG." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de NAT",
      columnas: ["Tipo", "Mapeo", "Uso típico", "Eficiencia de IPs"],
      filas: [
        ["PAT (Overload)", "Muchas privadas : 1 pública (usando puertos)", "Hogares, PYMES, la mayoría de redes", "Muy Alta"],
        ["Static NAT", "1 privada : 1 pública (fijo)", "Servidores accesibles desde Internet", "Baja"],
        ["Dynamic NAT", "Pool privado : Pool público", "Empresas con múltiples IPs públicas", "Media"]
      ]
    },
    videos: [
      { titulo: "NAT y PAT explicados con ejemplos", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v6_1", duracion: "16:30" },
      { titulo: "Configuración de NAT en Cisco IOS", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v6_2", duracion: "18:45" },
      { titulo: "Port Forwarding para servidores internos", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v6_3", duracion: "14:20" },
      { titulo: "Troubleshooting de NAT con show y debug", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v6_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-003-3ro-t2-7", modulo: "esp-003", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "IPv6: Subnetting y diseño de direccionamiento",
    introduccion: "IPv6 tiene 128 bits, lo que proporciona 340 sextillones de direcciones. Aunque el espacio es inmenso, el subnetting en IPv6 sigue principios similares a IPv4 pero con consideraciones especiales debido al tamaño masivo del espacio de direcciones.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Con IPv6, puedes asignar una subred /64 (18 trillones de IPs) a cada enlace de tu red, incluso si solo tiene 2 dispositivos. Esto simplifica la autoconfiguración (SLAAC) y elimina la necesidad de calcular tamaños exactos." },
    paraQueSirve: "• Comprender el subnetting en IPv6\n• Diseñar esquemas de direccionamiento IPv6 eficientes\n• Configurar subredes /64 para enlaces\n• Planificar la migración de IPv4 a IPv6",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Estructura de una dirección IPv6", contenido: "<p>Formato y componentes:</p><ul style='padding-left:1.5rem;'><li><strong>Longitud:</strong> 128 bits (vs 32 bits de IPv4)</li><li><strong>Notación:</strong> 8 grupos de 4 dígitos hexadecimales separados por ':'</li><li><strong>Ejemplo:</strong> 2001:0db8:85a3:0000:0000:8a2e:0370:7334</li><li><strong>Compresión:</strong> 2001:db8:85a3::8a2e:370:7334 (ceros consecutivos comprimidos)</li><li><strong>Partes:</strong> Prefijo de red (primeros 64 bits) + Identificador de interfaz (últimos 64 bits)</li></ul>" },
        { titulo: "7.2 El estándar /64 para subredes IPv6", contenido: "<p>Por qué /64 es el estándar:</p><ul style='padding-left:1.5rem;'><li><strong>SLAAC:</strong> La autoconfiguración requiere /64 para funcionar</li><li><strong>EUI-64:</strong> El identificador de interfaz usa 64 bits</li><li><strong>Simplicidad:</strong> No necesitas calcular tamaños exactos</li><li><strong>Espacio abundante:</strong> 18 trillones de IPs por subred es más que suficiente</li><li><strong>Recomendación:</strong> Asignar /64 a cada LAN, incluso si tiene 2 dispositivos</li></ul>" },
        { titulo: "7.3 Diseño de esquema de direccionamiento IPv6", contenido: "<p>Estructura jerárquica recomendada:</p><ul style='padding-left:1.5rem;'><li><strong>Global Routing Prefix:</strong> Asignado por el ISP (ej: 2001:db8::/32)</li><li><strong>Subnet ID:</strong> Bits para tus subredes (ej: 16 bits = 65,536 subredes)</li><li><strong>Interface ID:</strong> Últimos 64 bits para hosts</li></ul><p><strong>Ejemplo de diseño:</strong></p><ul style='padding-left:1.5rem;'><li>2001:db8:0001::/48 - Sede Central</li><li>2001:db8:0002::/48 - Sucursal 1</li><li>2001:db8:0003::/48 - Sucursal 2</li><li>Cada /48 permite 65,536 subredes /64</li></ul>" },
        { titulo: "7.4 Tipos de direcciones IPv6", contenido: "<p>Clasificación importante:</p><ul style='padding-left:1.5rem;'><li><strong>Global Unicast:</strong> 2000::/3 (ruteables en Internet, como IPs públicas)</li><li><strong>Unique Local:</strong> fc00::/7 (como IPs privadas RFC1918)</li><li><strong>Link-Local:</strong> fe80::/10 (solo válidas en el enlace local, autoconfiguradas)</li><li><strong>Multicast:</strong> ff00::/8 (reemplaza al broadcast)</li><li><strong>Loopback:</strong> ::1 (equivalente a 127.0.0.1)</li></ul>" },
        { titulo: "7.5 Migración de IPv4 a IPv6", contenido: "<p>Estrategias de transición:</p><ul style='padding-left:1.5rem;'><li><strong>Dual Stack:</strong> Ejecutar IPv4 e IPv6 simultáneamente (más común)</li><li><strong>Tunneling:</strong> Encapsular IPv6 en IPv4 para cruzar redes IPv4-only</li><li><strong>Translation:</strong> NAT64 para comunicación entre hosts IPv6 y servidores IPv4</li><li><strong>Recomendación:</strong> Empezar con Dual Stack en la LAN, luego expandir a WAN</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Inmenso", explicacion: "Espacio de direcciones prácticamente ilimitado." },
      { titulo: "Jerárquico", explicacion: "Diseñado para agregación eficiente de rutas." },
      { titulo: "Autoconfigurable", explicacion: "SLAAC permite configuración sin servidor." },
      { titulo: "Moderno", explicacion: "Diseñado con seguridad y eficiencia en mente." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Espacio", explicacion: "Nunca se agotará en la práctica." },
        { titulo: "Simplicidad", explicacion: "No necesitas NAT ni calcular tamaños exactos." },
        { titulo: "Autoconfiguración", explicacion: "SLAAC reduce la carga administrativa." }
      ],
      desventajas: [
        { titulo: "Compatibilidad", explicacion: "No se comunica nativamente con IPv4." },
        { titulo: "Curva de aprendizaje", explicacion: "Direcciones largas y diferentes conceptos." },
        { titulo: "Adopción lenta", explicacion: "Aún requiere Dual Stack en la mayoría de redes." }
      ]
    },
    cuadroComparativo: {
      titulo: "IPv4 vs IPv6 Subnetting",
      columnas: ["Aspecto", "IPv4", "IPv6"],
      filas: [
        ["Tamaño de subred típico", "Variable (/24, /26, /28, etc.)", "Fijo (/64 para LANs)"],
        ["Cálculo de hosts", "2^h - 2 (complejo)", "Siempre /64 (simple)"],
        ["NAT", "Necesario", "No necesario"],
        ["Broadcast", "Sí", "No (usa Multicast)"],
        ["Autoconfiguración", "DHCP", "SLAAC o DHCPv6"]
      ]
    },
    videos: [
      { titulo: "Subnetting en IPv6: El estándar /64", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v7_1", duracion: "16:30" },
      { titulo: "Diseño de esquemas de direccionamiento IPv6", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v7_2", duracion: "18:45" },
      { titulo: "SLAAC y autoconfiguración en IPv6", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v7_3", duracion: "14:20" },
      { titulo: "Migración de IPv4 a IPv6: Dual Stack", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v7_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-003-3ro-t2-8", modulo: "esp-003", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Herramientas de cálculo y validación de subredes",
    introduccion: "Aunque el cálculo mental es esencial, las herramientas de software agilizan el diseño y validación de esquemas de direccionamiento. Conocer estas herramientas y cómo interpretar sus resultados es fundamental para el trabajo profesional.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los ingenieros de redes usan calculadoras de subredes no porque no sepan calcular, sino para validar diseños complejos y evitar errores humanos en redes con cientos de subredes." },
    paraQueSirve: "• Utilizar calculadoras de subredes online y offline\n• Validar diseños de direccionamiento IP\n• Detectar solapamientos y errores\n• Documentar esquemas de red profesionalmente",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Calculadoras de subredes online", contenido: "<p>Herramientas web populares:</p><ul style='padding-left:1.5rem;'><li><strong>Subnet-Calculator.com:</strong> Simple y rápida para cálculos básicos</li><li><strong>IPAddressGuide.com:</strong> Muestra información detallada de cualquier IP</li><li><strong>SubnetCalculator.org:</strong> Permite diseñar esquemas VLSM</li><li><strong>IP Calculator (ipcalc):</strong> Herramienta de línea de comandos en Linux</li></ul><p><strong>Limitaciones:</strong> No reemplazan el conocimiento, solo lo validan</p>" },
        { titulo: "8.2 Herramientas de línea de comandos", contenido: "<p>Utilidades nativas y de terceros:</p><ul style='padding-left:1.5rem;'><li><strong>ipcalc (Linux):</strong> <code>ipcalc 192.168.1.0/24</code> muestra toda la información de la subred</li><li><strong>sipcalc:</strong> Más avanzado, soporta IPv6</li><li><strong>PowerShell (Windows):</strong> <code>Get-NetIPAddress</code> y módulos de networking</li><li><strong>Python:</strong> Librería <code>ipaddress</code> para cálculos programáticos</li></ul>" },
        { titulo: "8.3 Software de gestión IP (IPAM)", contenido: "<p>Para empresas con redes grandes:</p><ul style='padding-left:1.5rem;'><li><strong>NetBox:</strong> Open-source, el más popular para documentación de red</li><li><strong>phpIPAM:</strong> Gestión web de direcciones IP</li><li><strong>Infoblox:</strong> Solución enterprise con DNS/DHCP integrado</li><li><strong>Funciones:</strong> Inventario, asignación, detección de conflictos, reportes</li></ul>" },
        { titulo: "8.4 Validación de diseños", contenido: "<p>Qué verificar en un esquema de direccionamiento:</p><ul style='padding-left:1.5rem;'><li><strong>Solapamientos:</strong> Que ninguna subred se superponga con otra</li><li><strong>Espacio suficiente:</strong> Que cada subred tenga hosts suficientes</li><li><strong>Sumarización:</strong> Que las redes puedan agregarse eficientemente</li><li><strong>Reservas:</strong> Que haya espacio para crecimiento futuro</li><li><strong>Consistencia:</strong> Que siga patrones lógicos y documentados</li></ul>" },
        { titulo: "8.5 Documentación profesional", contenido: "<p>Elementos esenciales de la documentación:</p><ul style='padding-left:1.5rem;'><li><strong>Tabla de subredes:</strong> Red, máscara, rango usable, broadcast, propósito</li><li><strong>Diagramas:</strong> Visualización de la topología con IPs</li><li><strong>Políticas:</strong> Reglas de asignación (ej: servidores en .1-.10)</li><li><strong>Historial:</strong> Cambios realizados y por qué</li><li><strong>Acceso:</strong> Documento accesible para todo el equipo técnico</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Automatizado", explicacion: "Agiliza cálculos complejos." },
      { titulo: "Validador", explicacion: "Detecta errores humanos." },
      { titulo: "Documentador", explicacion: "Genera reportes profesionales." },
      { titulo: "Complementario", explicacion: "No reemplaza el conocimiento, lo potencia." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Velocidad", explicacion: "Cálculos instantáneos." },
        { titulo: "Precisión", explicacion: "Sin errores de cálculo." },
        { titulo: "Escalabilidad", explicacion: "Maneja redes grandes fácilmente." }
      ],
      desventajas: [
        { titulo: "Dependencia", explicacion: "No usarlas como muleta sin entender la base." },
        { titulo: "Costo", explicacion: "Algunas herramientas enterprise son caras." }
      ]
    },
    cuadroComparativo: {
      titulo: "Herramientas de subnetting",
      columnas: ["Herramienta", "Tipo", "Uso ideal", "Costo"],
      filas: [
        ["Calculadoras web", "Online", "Cálculos rápidos y validación", "Gratis"],
        ["ipcalc/sipcalc", "CLI", "Automatización en scripts", "Gratis"],
        ["NetBox", "IPAM", "Documentación enterprise", "Open-source"],
        ["Infoblox", "IPAM", "Grandes empresas con DNS/DHCP", "Licencia paga"]
      ]
    },
    videos: [
      { titulo: "Uso de calculadoras de subredes online", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v8_1", duracion: "12:30" },
      { titulo: "ipcalc: Herramienta de línea de comandos", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v8_2", duracion: "10:45" },
      { titulo: "Introducción a NetBox para gestión IP", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v8_3", duracion: "18:20" },
      { titulo: "Documentación profesional de esquemas IP", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v8_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-003-3ro-t2-9", modulo: "esp-003", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Troubleshooting de problemas de direccionamiento IP",
    introduccion: "Los problemas de direccionamiento IP son la causa #1 de fallos de conectividad en redes. Saber diagnosticar y resolver conflictos de IP, máscaras incorrectas y problemas de gateway es esencial para cualquier técnico de redes.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 70% de los tickets de soporte de red se resuelven verificando la configuración IP del cliente: dirección correcta, máscara adecuada, gateway reachable y DNS funcional." },
    paraQueSirve: "• Diagnosticar problemas comunes de direccionamiento IP\n• Resolver conflictos de direcciones IP\n• Identificar configuraciones incorrectas de máscara y gateway\n• Usar herramientas de diagnóstico de red efectivamente",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Problemas comunes de direccionamiento", contenido: "<p>Los fallos más frecuentes:</p><ul style='padding-left:1.5rem;'><li><strong>IP duplicada:</strong> Dos dispositivos con la misma IP causan conflictos</li><li><strong>Máscara incorrecta:</strong> El dispositivo no sabe qué es local y qué es remoto</li><li><strong>Gateway incorrecto o inalcanzable:</strong> No hay salida a otras redes</li><li><strong>DNS mal configurado:</strong> No se resuelven nombres de dominio</li><li><strong>APIPA (169.254.x.x):</strong> Fallo en la obtención de IP por DHCP</li></ul>" },
        { titulo: "9.2 Metodología de diagnóstico", contenido: "<p>Enfoque sistemático capa por capa:</p><ol style='padding-left:1.5rem;'><li><strong>Verificar configuración local:</strong> <code>ipconfig /all</code> o <code>ip a</code></li><li><strong>Probar loopback:</strong> <code>ping 127.0.0.1</code> (pila TCP/IP local)</li><li><strong>Probar IP local:</strong> <code>ping [tu_IP]</code> (tarjeta de red)</li><li><strong>Probar gateway:</strong> <code>ping [IP_gateway]</code> (conectividad local)</li><li><strong>Probar Internet:</strong> <code>ping 8.8.8.8</code> (salida a Internet)</li><li><strong>Probar DNS:</strong> <code>ping google.com</code> (resolución de nombres)</li></ol>" },
        { titulo: "9.3 Detección y resolución de conflictos de IP", contenido: "<p>Cómo identificar y solucionar IPs duplicadas:</p><ul style='padding-left:1.5rem;'><li><strong>Síntomas:</strong> Conectividad intermitente, mensajes de conflicto en el SO</li><li><strong>Detección:</strong><ul style='padding-left:1.5rem;'><li>Desconectar el dispositivo sospechoso y hacer ping a su IP</li><li>Si responde, hay otro dispositivo con esa IP</li><li>Usar <code>arp -a</code> para ver la MAC asociada</li></ul></li><li><strong>Solución:</strong> Cambiar la IP de uno de los dispositivos o corregir el DHCP</li></ul>" },
        { titulo: "9.4 Problemas de máscara de subred", contenido: "<p>Cómo diagnosticar máscaras incorrectas:</p><ul style='padding-left:1.5rem;'><li><strong>Síntoma:</strong> Puedes hacer ping a algunas IPs locales pero no a otras que deberían estar en la misma red</li><li><strong>Verificación:</strong> Calcular manualmente el rango de la subred con la máscara configurada</li><li><strong>Ejemplo:</strong> Si tienes 192.168.1.10/24 pero el gateway es 192.168.2.1, no podrás alcanzarlo porque está en otra subred</li><li><strong>Solución:</strong> Corregir la máscara o la IP para que coincidan con el diseño de red</li></ul>" },
        { titulo: "9.5 Herramientas avanzadas de diagnóstico", contenido: "<p>Más allá del ping básico:</p><ul style='padding-left:1.5rem;'><li><strong>arp:</strong> <code>arp -a</code> muestra la tabla ARP (IP a MAC)</li><li><strong>tracert/traceroute:</strong> Muestra la ruta hacia un destino</li><li><strong>nslookup/dig:</strong> Diagnóstico de DNS</li><li><strong>netstat:</strong> Conexiones activas y puertos abiertos</li><li><strong>Wireshark:</strong> Análisis profundo de paquetes para problemas complejos</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Sistemático", explicacion: "Sigue un orden lógico de diagnóstico." },
      { titulo: "Metódico", explicacion: "Aísla el problema capa por capa." },
      { titulo: "Práctico", explicacion: "Se basa en herramientas reales." },
      { titulo: "Resolutivo", explicacion: "Enfocado en soluciones rápidas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Resuelve problemas rápidamente." },
        { titulo: "Precisión", explicacion: "Identifica la causa raíz exacta." },
        { titulo: "Reproducibilidad", explicacion: "Metodología aplicable a cualquier red." }
      ],
      desventajas: [
        { titulo: "Conocimiento requerido", explicacion: "Necesita entender TCP/IP en profundidad." },
        { titulo: "Tiempo", explicacion: "El diagnóstico completo puede ser lento." }
      ]
    },
    cuadroComparativo: {
      titulo: "Síntomas y causas comunes",
      columnas: ["Síntoma", "Causa probable", "Herramienta de diagnóstico", "Solución"],
      filas: [
        ["No hay conectividad", "IP APIPA (169.254.x.x)", "ipconfig", "Verificar DHCP"],
        ["Ping a gateway falla", "Máscara incorrecta o gateway mal configurado", "ipconfig + ping", "Corregir configuración"],
        ["Ping a Internet falla", "Gateway no enruta o firewall bloquea", "tracert", "Revisar router/firewall"],
        ["Navegador no funciona", "DNS mal configurado", "nslookup", "Configurar DNS correcto"],
        ["Conectividad intermitente", "IP duplicada", "arp -a + ping", "Cambiar IP conflictiva"]
      ]
    },
    videos: [
      { titulo: "Troubleshooting de problemas IP paso a paso", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v9_1", duracion: "18:30" },
      { titulo: "Cómo detectar y resolver conflictos de IP", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v9_2", duracion: "14:45" },
      { titulo: "Diagnóstico de problemas de máscara y gateway", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v9_3", duracion: "16:20" },
      { titulo: "Uso avanzado de arp, tracert y nslookup", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v9_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-003-3ro-t2-10", modulo: "esp-003", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Proyecto práctico: Diseño completo de direccionamiento IP",
    introduccion: "Es hora de aplicar todo lo aprendido en un proyecto integrador. Diseñarás el esquema de direccionamiento IP completo para una empresa ficticia, aplicando VLSM, CIDR, buenas prácticas y documentación profesional.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un diseño de direccionamiento IP bien documentado puede ahorrar cientos de horas de troubleshooting al año. Los técnicos saben exactamente dónde buscar cada dispositivo basándose en su IP." },
    paraQueSirve: "• Integrar todos los conocimientos de subnetting en un proyecto real\n• Diseñar esquemas de direccionamiento profesionales\n• Documentar redes de forma clara y completa\n• Prepararte para roles de administrador de redes",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Requisitos del proyecto", contenido: "<p><strong>Escenario:</strong> Empresa 'TechCorp' con:</p><ul style='padding-left:1.5rem;'><li>Sede central: 200 usuarios, 20 servidores, 50 dispositivos IoT</li><li>3 sucursales: 50 usuarios cada una, 5 servidores cada una</li><li>Enlaces WAN entre sede y sucursales</li><li>Red de invitados: 100 dispositivos simultáneos</li><li>Red de gestión: 30 dispositivos de infraestructura</li></ul><p><strong>Restricciones:</strong> Usar espacio privado 10.0.0.0/8</p>" },
        { titulo: "10.2 Fase 1: Análisis de requisitos", contenido: "<p>Documentar necesidades:</p><ul style='padding-left:1.5rem;'><li>Listar todos los segmentos de red necesarios</li><li>Calcular hosts requeridos para cada segmento</li><li>Identificar requisitos especiales (servidores, IoT, invitados)</li><li>Planificar crecimiento futuro (regla del 50%)</li></ul><p><strong>Entregable:</strong> Tabla de requisitos con hosts necesarios y crecimiento proyectado</p>" },
        { titulo: "10.3 Fase 2: Diseño del esquema", contenido: "<p>Aplicar VLSM y principios de diseño:</p><ul style='padding-left:1.5rem;'><li>Asignar bloques por región (sede, sucursales)</li><li>Usar VLSM para ajustar tamaños a necesidades reales</li><li>Reservar espacio para crecimiento</li><li>Facilitar sumarización de rutas</li></ul><p><strong>Ejemplo de asignación:</strong></p><ul style='padding-left:1.5rem;'><li>10.1.0.0/16 - Sede Central</li><li>10.2.0.0/16 - Sucursal 1</li><li>10.3.0.0/16 - Sucursal 2</li><li>10.4.0.0/16 - Sucursal 3</li></ul>" },
        { titulo: "10.4 Fase 3: Documentación profesional", contenido: "<p>Crear documentación completa:</p><ul style='padding-left:1.5rem;'><li><strong>Tabla maestra de subredes:</strong> Red, máscara, rango usable, broadcast, VLAN, propósito</li><li><strong>Diagramas de red:</strong> Topología física y lógica con IPs</li><li><strong>Políticas de asignación:</strong> Reglas para futuras asignaciones</li><li><strong>Plan de crecimiento:</strong> Espacio reservado para expansión</li></ul><p><strong>Herramientas:</strong> NetBox, Excel, Visio, draw.io</p>" },
        { titulo: "10.5 Fase 4: Validación y presentación", contenido: "<p>Verificar el diseño:</p><ul style='padding-left:1.5rem;'><li>Validar que no hay solapamientos</li><li>Verificar que todas las necesidades están cubiertas</li><li>Confirmar que hay espacio para crecimiento</li><li>Revisar que la sumarización es posible</li></ul><p><strong>Presentación:</strong> Documento profesional con executive summary, diseño técnico, tablas y diagramas</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Combina todos los conocimientos del trimestre." },
      { titulo: "Práctico", explicacion: "Simula un escenario real de trabajo." },
      { titulo: "Profesional", explicacion: "Requiere documentación de nivel enterprise." },
      { titulo: "Evaluable", explicacion: "Criterios claros de éxito." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Aplicación real", explicacion: "Prepara para el mundo laboral." },
        { titulo: "Portafolio", explicacion: "Proyecto demostrable para empleadores." },
        { titulo: "Confianza", explicacion: "Valida las habilidades adquiridas." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere integrar muchos conceptos." },
        { titulo: "Tiempo", explicacion: "Un diseño completo lleva horas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Criterios de evaluación del proyecto",
      columnas: ["Criterio", "Peso", "Excelente", "Aceptable", "Deficiente"],
      filas: [
        ["Eficiencia de IPs", "25%", "Desperdicio <10%", "Desperdicio 10-30%", "Desperdicio >30%"],
        ["Documentación", "25%", "Completa y profesional", "Adecuada", "Incompleta"],
        ["Escalabilidad", "20%", "Crece 100%+", "Crece 50%", "Sin crecimiento"],
        ["Sumarización", "15%", "Optima", "Parcial", "Imposible"],
        ["Presentación", "15%", "Clara y visual", "Adecuada", "Confusa"]
      ]
    },
    videos: [
      { titulo: "Ejemplo completo de diseño de direccionamiento IP", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v10_1", duracion: "24:30" },
      { titulo: "Documentación profesional con NetBox", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v10_2", duracion: "18:45" },
      { titulo: "Presentación de proyectos de red a stakeholders", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v10_3", duracion: "16:20" },
      { titulo: "Errores comunes en diseño de direccionamiento", url: "https://www.youtube.com/watch?v=esp003_3ro_t2_v10_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-3ro-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];