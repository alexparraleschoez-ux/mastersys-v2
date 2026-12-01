/**
 * ESP-003: Redes y Conectividad
 * Nivel: 2do BTI | Trimestre 3
 * 10 temas de Servicios de Red y Switching Básico
 */

export const temasEsp003_2do_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-003-2do-t3-1", modulo: "esp-003", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "El protocolo DHCP: Funcionamiento (Proceso DORA) y beneficios",
    introduccion: "Configurar direcciones IP manualmente en cientos de dispositivos es inviable y propenso a errores. El protocolo DHCP (Dynamic Host Configuration Protocol) automatiza este proceso, asignando IPs, máscaras, gateways y DNS de forma dinámica y centralizada, simplificando enormemente la administración de redes.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "DHCP utiliza los puertos UDP 67 (servidor) y 68 (cliente). El proceso completo de asignación se conoce como DORA: Discover, Offer, Request, Acknowledge." },
    paraQueSirve: "• Comprender cómo los dispositivos obtienen su configuración de red automáticamente\n• Identificar las 4 fases del proceso DORA\n• Configurar rangos de IPs (pools) y reservas\n• Diagnosticar fallos de conectividad relacionados con DHCP",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 ¿Qué es DHCP?", contenido: "<p>Es un protocolo de la Capa de Aplicación (modelo OSI) que permite a un servidor asignar configuraciones de red a los clientes de forma automática. Sin DHCP, cada dispositivo requeriría configuración manual estática.</p>" },
        { titulo: "1.2 El proceso DORA paso a paso", contenido: "<ol style='padding-left:1.5rem;'><li><strong>Discover (Descubrimiento):</strong> El cliente envía un broadcast (255.255.255.255) preguntando '¿Hay algún servidor DHCP?'.</li><li><strong>Offer (Oferta):</strong> El servidor responde con un unicast o broadcast ofreciendo una IP disponible y otros parámetros.</li><li><strong>Request (Solicitud):</strong> El cliente responde solicitando formalmente la IP ofrecida.</li><li><strong>Acknowledge (Acuse de recibo):</strong> El servidor confirma la asignación y el cliente configura su interfaz de red.</li></ol>" },
        { titulo: "1.3 Concesión (Lease Time)", contenido: "<p>La IP no se asigna para siempre. El servidor DHCP otorga un 'tiempo de concesión' (lease time). Antes de que expire, el cliente debe renovar la concesión (enviando un Request directo al servidor). Si el cliente se desconecta, la IP vuelve al pool para ser reutilizada.</p>" },
        { titulo: "1.4 Reserva DHCP (DHCP Reservation)", contenido: "<p>Combina lo mejor de DHCP y la IP estática. El servidor DHCP asigna <strong>siempre la misma IP</strong> a un dispositivo específico, identificándolo por su dirección MAC. Ideal para impresoras de red, servidores o routers.</p>" },
        { titulo: "1.5 APIPA (Automatic Private IP Addressing)", contenido: "<p>Si un cliente no encuentra ningún servidor DHCP después de varios intentos de Discover, se autoasigna una dirección en el rango <strong>169.254.0.0/16</strong>. Esto indica un problema de conectividad con el servidor DHCP.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Automático", explicacion: "Elimina la configuración manual de red." },
      { titulo: "Centralizado", explicacion: "La gestión se realiza desde un único servidor." },
      { titulo: "Dinámico", explicacion: "Las IPs se reutilizan eficientemente." },
      { titulo: "Escalable", explicacion: "Soporta desde redes domésticas hasta empresariales masivas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Ahorra horas de trabajo administrativo." },
        { titulo: "Sin conflictos", explicacion: "El servidor garantiza que no se asignen IPs duplicadas." },
        { titulo: "Movilidad", explicacion: "Los dispositivos pueden moverse entre subredes y obtener configuración nueva automáticamente." }
      ],
      desventajas: [
        { titulo: "Punto único de fallo", explicacion: "Si el servidor DHCP cae, los nuevos dispositivos no obtienen red." },
        { titulo: "Seguridad", explicacion: "Un servidor DHCP no autorizado (Rogue DHCP) puede atacar la red." }
      ]
    },
    cuadroComparativo: {
      titulo: "IP Estática vs. DHCP",
      columnas: ["Característica", "IP Estática", "DHCP"],
      filas: [
        ["Configuración", "Manual en cada dispositivo", "Automática desde el servidor"],
        ["Riesgo de conflicto", "Alto (si no se documenta bien)", "Nulo (el servidor gestiona el pool)"],
        ["Administración", "Descentralizada y tediosa", "Centralizada y eficiente"],
        ["Uso ideal", "Servidores, routers, impresoras", "PCs de usuarios, dispositivos móviles, IoT"]
      ]
    },
    videos: [
      { titulo: "Cómo funciona DHCP y el proceso DORA", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v1_1", duracion: "14:30" },
      { titulo: "Configurar un servidor DHCP en Windows Server", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v1_2", duracion: "16:45" },
      { titulo: "Qué es APIPA y cómo diagnosticarlo", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v1_3", duracion: "10:20" },
      { titulo: "DHCP Relay: Conectando clientes a través de routers", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v1_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-003-2do-t3-2", modulo: "esp-003", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "El protocolo DNS: Resolución de nombres y registros básicos",
    introduccion: "Los humanos recordamos nombres (google.com), pero las redes usan números (142.250.190.46). El Sistema de Nombres de Dominio (DNS) es el 'directorío telefónico' de Internet, traduciendo nombres de dominio legibles a direcciones IP numéricas.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cuando escribes una URL en el navegador, tu PC primero consulta su caché local, luego al router, y finalmente a los servidores DNS de tu ISP o públicos (como 8.8.8.8) antes de poder establecer la conexión." },
    paraQueSirve: "• Entender el proceso de resolución de nombres de dominio\n• Identificar los tipos de registros DNS más comunes (A, CNAME, MX, NS)\n• Diagnosticar problemas de resolución de nombres\n• Configurar servidores DNS básicos",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 ¿Qué es DNS?", contenido: "<p>DNS (Domain Name System) es un sistema jerárquico y distribuido que mapea nombres de dominio a direcciones IP. Funciona principalmente sobre el protocolo <strong>UDP en el puerto 53</strong>.</p>" },
        { titulo: "2.2 El proceso de resolución de nombres", contenido: "<ol style='padding-left:1.5rem;'><li><strong>Consulta Recursiva:</strong> El cliente pregunta a su DNS local (ej. el router o el ISP). Este DNS se encarga de buscar la respuesta completa.</li><li><strong>Consulta Iterativa:</strong> El DNS local pregunta a la raíz (.), luego al TLD (.com), y finalmente al servidor de nombres autoritativo del dominio (ej. google.com) para obtener la IP.</li></ol>" },
        { titulo: "2.3 Registros DNS básicos", contenido: "<ul style='padding-left:1.5rem;'><li><strong>A (Address):</strong> Mapea un nombre de dominio a una dirección IPv4.</li><li><strong>AAAA:</strong> Mapea un nombre de dominio a una dirección IPv6.</li><li><strong>CNAME (Canonical Name):</strong> Un alias que apunta a otro nombre de dominio (ej. www apunta a la raíz).</li><li><strong>MX (Mail Exchange):</strong> Indica qué servidor recibe los correos electrónicos del dominio.</li><li><strong>NS (Name Server):</strong> Indica qué servidores DNS son autoritativos para el dominio.</li></ul>" },
        { titulo: "2.4 Caché DNS", contenido: "<p>Para acelerar las consultas, los sistemas operativos y los servidores DNS guardan las respuestas en una caché temporal (TTL - Time To Live). Si el TTL no ha expirado, se responde desde la caché sin consultar a Internet.</p>" },
        { titulo: "2.5 Diagnóstico de DNS", contenido: "<p>Herramientas esenciales:</p><ul style='padding-left:1.5rem;'><li><code>nslookup dominio.com</code> (Windows/Linux): Consulta un registro DNS específico.</li><li><code>dig dominio.com</code> (Linux/macOS): Proporciona información detallada de la consulta DNS.</li><li><code>ipconfig /flushdns</code> (Windows): Limpia la caché DNS local para forzar una nueva resolución.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Jerárquico", explicacion: "Organizado en árbol (raíz, TLD, dominio, subdominio)." },
      { titulo: "Distribuido", explicacion: "Ningún servidor tiene toda la información; se delega la autoridad." },
      { titulo: "Rápido", explicacion: "El uso de caché reduce drásticamente el tiempo de respuesta." },
      { titulo: "Crítico", explicacion: "Sin DNS, la navegación web por nombres es imposible." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Usabilidad", explicacion: "Los usuarios no necesitan memorizar direcciones IP." },
        { titulo: "Flexibilidad", explicacion: "Se puede cambiar la IP de un servidor sin cambiar su nombre de dominio." },
        { titulo: "Escalabilidad", explicacion: "El sistema distribuido soporta todo el tráfico de Internet." }
      ],
      desventajas: [
        { titulo: "Objetivo de ataques", explicacion: "Envenenamiento de caché (DNS Spoofing) o ataques DDoS." },
        { titulo: "Dependencia", explicacion: "Si el servidor DNS falla, los servicios web parecen caídos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Registros DNS Comunes",
      columnas: ["Tipo de Registro", "Función", "Ejemplo de valor"],
      filas: [
        ["A", "Nombre a IPv4", "192.0.2.1"],
        ["AAAA", "Nombre a IPv6", "2001:db8::1"],
        ["CNAME", "Alias a otro nombre", "www.ejemplo.com"],
        ["MX", "Servidor de correo", "mail.ejemplo.com (Prioridad 10)"],
        ["NS", "Servidor de nombres autoritativo", "ns1.ejemplo.com"]
      ]
    },
    videos: [
      { titulo: "Cómo funciona el DNS paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v2_1", duracion: "15:30" },
      { titulo: "Registros DNS explicados (A, CNAME, MX, NS)", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v2_2", duracion: "12:45" },
      { titulo: "Cómo usar nslookup y dig para diagnosticar", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v2_3", duracion: "11:20" },
      { titulo: "Qué es el envenenamiento de caché DNS", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v2_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-003-2do-t3-3", modulo: "esp-003", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Configuración de un servidor DHCP/DNS básico",
    introduccion: "Implementar servicios de red locales es una tarea fundamental del técnico. Ya sea en Windows Server o en Linux, configurar un servidor DHCP y DNS permite controlar la asignación de IPs y la resolución de nombres interna de la organización.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En una red empresarial, el servidor DNS suele estar integrado con el Directorio Activo (Active Directory), permitiendo que los equipos se encuentren por nombre (ej. \\servidor\\archivo) sin necesidad de Internet." },
    paraQueSirve: "• Instalar y configurar roles de servidor en Windows Server o Linux\n• Definir scopes (rangos) de DHCP y opciones como gateway y DNS\n• Crear zonas de búsqueda directa en DNS\n• Diagnosticar fallos en la asignación de servicios de red",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 DHCP en Windows Server", contenido: "<p>Pasos básicos:</p><ol style='padding-left:1.5rem;'><li>Instalar el rol 'DHCP Server' desde el Administrador del Servidor.</li><li>Autorizar el servidor en Active Directory (si aplica).</li><li>Crear un nuevo 'Ámbito' (Scope): definir el rango de IPs (ej. 192.168.1.100 a 192.168.1.200), la máscara de subred.</li><li>Configurar 'Opciones de ámbito': Router (Gateway) y Servidores DNS.</li><li>Activar el ámbito.</li></ol>" },
        { titulo: "3.2 DHCP en Linux (isc-dhcp-server)", contenido: "<p>Configuración mediante el archivo <code>/etc/dhcp/dhcpd.conf</code>:</p><pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>subnet 192.168.1.0 netmask 255.255.255.0 {\n  range 192.168.1.100 192.168.1.200;\n  option routers 192.168.1.1;\n  option domain-name-servers 8.8.8.8;\n}</pre><p>Reiniciar el servicio con <code>sudo systemctl restart isc-dhcp-server</code>.</p>" },
        { titulo: "3.3 DNS en Windows Server", contenido: "<p>Pasos básicos:</p><ol style='padding-left:1.5rem;'><li>Instalar el rol 'DNS Server'.</li><li>Abrir la consola de Administración DNS.</li><li>Crear una 'Zona de búsqueda directa' nueva (ej. empresa.local).</li><li>Agregar registros 'A' (Host) para mapear nombres (ej. 'servidor1') a IPs (ej. 192.168.1.10).</li></ol>" },
        { titulo: "3.4 DNS en Linux (Bind9)", contenido: "<p>El servidor DNS más común en Linux es BIND. Se configura editando archivos de zona en <code>/etc/bind/</code>:</p><ul style='padding-left:1.5rem;'><li><code>named.conf.local</code>: Define las zonas.</li><li>Archivos de zona: Contienen los registros (A, MX, CNAME).</li></ul><p>Reiniciar con <code>sudo systemctl restart bind9</code>.</p>" },
        { titulo: "3.5 Diagnóstico de servicios", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Windows:</strong> <code>ipconfig /all</code> para ver el servidor DHCP/DNS asignado. <code>nslookup</code> para probar la resolución.</li><li><strong>Linux:</strong> <code>cat /etc/resolv.conf</code> para ver los DNS. <code>journalctl -u isc-dhcp-server</code> para ver logs del servicio.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Centralizado", explicacion: "Un solo punto de administración para toda la red." },
      { titulo: "Configurable", explicacion: "Permite exclusiones, reservas y opciones personalizadas." },
      { titulo: "Crítico", explicacion: "Si estos servicios caen, la red deja de ser funcional para los usuarios." },
      { titulo: "Estandarizado", explicacion: "Sigue los RFCs, por lo que clientes de cualquier SO pueden usarlos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control", explicacion: "El administrador decide exactamente qué IPs y nombres se usan." },
        { titulo: "Automatización", explicacion: "Los clientes se configuran solos al conectarse." },
        { titulo: "Resolución interna", explicacion: "Permite usar nombres cortos (ej. 'impresora') en la red local." }
      ],
      desventajas: [
        { titulo: "Complejidad inicial", explicacion: "Requiere planificación de rangos y nombres." },
        { titulo: "Mantenimiento", explicacion: "Los registros DNS estáticos deben actualizarse manualmente si las IPs cambian." }
      ]
    },
    cuadroComparativo: {
      titulo: "Windows Server vs. Linux para Servicios de Red",
      columnas: ["Aspecto", "Windows Server", "Linux (Bind/ISC-DHCP)"],
      filas: [
        ["Interfaz", "Gráfica (GUI) intuitiva", "Principalmente línea de comandos y archivos de texto"],
        ["Facilidad de uso", "Alta para principiantes", "Media/Alta (requiere conocer sintaxis)"],
        ["Costo de licencia", "Alto", "Gratuito (Open Source)"],
        ["Integración", "Nativa con Active Directory", "Requiere configuración manual o herramientas como Samba"]
      ]
    },
    videos: [
      { titulo: "Instalar y configurar DHCP en Windows Server", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v3_1", duracion: "16:30" },
      { titulo: "Configurar DNS y Zona de Búsqueda Directa", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v3_2", duracion: "14:45" },
      { titulo: "Configurar servidor DHCP en Linux (Ubuntu)", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v3_3", duracion: "18:20" },
      { titulo: "Resolución de problemas comunes de DHCP y DNS", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v3_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-003-2do-t3-4", modulo: "esp-003", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "El protocolo NAT (Network Address Translation)",
    introduccion: "NAT es la tecnología que permite que millones de dispositivos con direcciones IP privadas compartan una o pocas direcciones IP públicas para acceder a Internet. Es la razón por la que el agotamiento de IPv4 no ha colapsado la red global.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Tu router doméstico realiza una variante de NAT llamada PAT (Port Address Translation) o NAT Overload. Usa el número de puerto de origen para distinguir qué dispositivo interno solicitó la conexión, permitiendo que cientos de dispositivos usen una sola IP pública." },
    paraQueSirve: "• Comprender cómo los dispositivos privados acceden a Internet\n• Diferenciar entre NAT estático, dinámico y PAT (Overload)\n• Configurar reglas básicas de NAT en un router\n• Entender el impacto de NAT en la seguridad y el troubleshooting",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 ¿Qué es NAT y por qué es necesario?", contenido: "<p>NAT traduce las direcciones IP privadas (no enrutables en Internet) a direcciones IP públicas (enrutables) en el borde de la red. Sin NAT, una PC con IP 192.168.1.10 no podría comunicarse con un servidor web en Internet.</p>" },
        { titulo: "4.2 Tipos de NAT", contenido: "<ul style='padding-left:1.5rem;'><li><strong>NAT Estático:</strong> Mapea una IP privada específica a una IP pública específica (1 a 1). Usado para servidores internos que deben ser accesibles desde fuera.</li><li><strong>NAT Dinámico:</strong> Mapea un pool de IPs privadas a un pool de IPs públicas (muchos a muchos).</li><li><strong>PAT (Port Address Translation) / NAT Overload:</strong> Mapea múltiples IPs privadas a una sola IP pública, utilizando diferentes números de puerto de origen para distinguir las conexiones. Es el más común en hogares y PYMES.</li></ul>" },
        { titulo: "4.3 Cómo funciona PAT (NAT Overload)", contenido: "<ol style='padding-left:1.5rem;'><li>La PC (192.168.1.10, puerto 1024) envía un paquete al servidor web (8.8.8.8, puerto 80).</li><li>El router recibe el paquete y cambia la IP de origen a su IP pública (201.45.67.89) y asigna un puerto nuevo (ej. 5000).</li><li>El router guarda esta traducción en su <strong>Tabla de Traducción NAT</strong>.</li><li>Cuando el servidor web responde a 201.45.67.89:5000, el router consulta su tabla, traduce de vuelta a 192.168.1.10:1024 y envía el paquete a la PC.</li></ol>" },
        { titulo: "4.4 Configuración básica de NAT en Cisco IOS", contenido: "<p>Comandos esenciales en un router:</p><pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>! Definir qué tráfico se traduce (ACL)\naccess-list 1 permit 192.168.1.0 0.0.0.255\n\n! Aplicar NAT a la interfaz externa (Internet)\ninterface GigabitEthernet0/0\n ip nat outside\n\n! Aplicar NAT a la interfaz interna (LAN)\ninterface GigabitEthernet0/1\n ip nat inside\n\n! Activar PAT (Overload)\nip nat inside source list 1 interface GigabitEthernet0/0 overload</pre>" },
        { titulo: "4.5 Diagnóstico de NAT", contenido: "<p>Comandos útiles en el router:</p><ul style='padding-left:1.5rem;'><li><code>show ip nat translations</code>: Muestra la tabla de traducciones activas.</li><li><code>show ip nat statistics</code>: Muestra estadísticas de aciertos y fallos de NAT.</li><li><code>debug ip nat</code>: Muestra en tiempo real las traducciones que se están realizando (usar con precaución en producción).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Traductor", explicacion: "Modifica las cabeceras IP de los paquetes en tránsito." },
      { titulo: "Salvador de IPv4", explicacion: "Permite la reutilización masiva de IPs privadas." },
      { titulo: "Barrera de seguridad", explicacion: "Oculta la topología interna de la red a Internet." },
      { titulo: "Complejo para P2P", explicacion: "Dificulta las conexiones entrantes directas (requiere Port Forwarding)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de IPs", explicacion: "Miles de dispositivos comparten una sola IP pública." },
        { titulo: "Seguridad básica", explicacion: "Los hosts internos no son visibles directamente desde Internet." },
        { titulo: "Flexibilidad", explicacion: "Se puede cambiar de proveedor de Internet sin reconfigurar toda la red interna." }
      ],
      desventajas: [
        { titulo: "Rendimiento", explicacion: "El router debe procesar y modificar cada paquete, consumiendo CPU." },
        { titulo: "Pérdida de trazabilidad", explicacion: "En los logs de Internet, todo el tráfico parece venir del router, no del usuario final." },
        { titulo: "Incompatibilidad", explicacion: "Algunos protocolos antiguos (como FTP activo o SIP) requieren helpers especiales (ALG) para funcionar con NAT." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de NAT",
      columnas: ["Tipo", "Mapeo", "Uso típico", "Eficiencia de IPs"],
      filas: [
        ["Estático", "1 IP privada : 1 IP pública", "Servidores web/correo internos", "Baja"],
        ["Dinámico", "Pool privado : Pool público", "Empresas con múltiples IPs públicas", "Media"],
        ["PAT (Overload)", "Múltiples privadas : 1 IP pública (usando puertos)", "Hogares, PYMES, la mayoría de las redes", "Muy Alta"]
      ]
    },
    videos: [
      { titulo: "Qué es NAT y cómo funciona (explicación fácil)", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v4_1", duracion: "14:30" },
      { titulo: "Diferencia entre NAT Estático, Dinámico y PAT", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v4_2", duracion: "16:45" },
      { titulo: "Configurar NAT/PAT en un router Cisco paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v4_3", duracion: "18:20" },
      { titulo: "Cómo ver la tabla de traducciones NAT (show ip nat translations)", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v4_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-003-2do-t3-5", modulo: "esp-003", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Puertos y Protocolos de Capa de Transporte (TCP vs. UDP)",
    introduccion: "La Capa de Transporte (Capa 4 del modelo OSI) es responsable de la comunicación extremo a extremo entre aplicaciones. Utiliza dos protocolos principales: TCP (confiable) y UDP (rápido), diferenciando los servicios mediante el uso de 'puertos' lógicos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los puertos del 0 al 1023 se conocen como 'puertos bien conocidos' (Well-Known Ports) y están reservados para servicios estándar como HTTP (80), HTTPS (443), SSH (22) y DNS (53)." },
    paraQueSirve: "• Diferenciar las características de TCP y UDP\n• Identificar los puertos estándar de los servicios de red más comunes\n• Comprender el proceso de establecimiento de conexión (3-way handshake)\n• Diagnosticar problemas de conectividad a nivel de aplicación",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 El concepto de Puerto", contenido: "<p>Un puerto es un número de 16 bits (0-65535) que identifica un proceso o servicio específico en un dispositivo. Mientras la IP identifica la <strong>máquina</strong>, el puerto identifica la <strong>aplicación</strong> dentro de esa máquina.</p><ul style='padding-left:1.5rem;'><li><strong>0-1023:</strong> Puertos bien conocidos (HTTP, FTP, SSH).</li><li><strong>1024-49151:</strong> Puertos registrados (SQL, servicios específicos).</li><li><strong>49152-65535:</strong> Puertos dinámicos/privados (usados por el cliente para la respuesta).</li></ul>" },
        { titulo: "5.2 Protocolo TCP (Transmission Control Protocol)", contenido: "<p>Es un protocolo <strong>orientado a conexión</strong> y confiable:</p><ul style='padding-left:1.5rem;'><li><strong>3-Way Handshake:</strong> Establece la conexión antes de enviar datos (SYN, SYN-ACK, ACK).</li><li><strong>Entrega garantizada:</strong> Usa acuses de recibo (ACK). Si un paquete se pierde, se retransmite.</li><li><strong>Control de flujo:</strong> Evita saturar al receptor.</li><li><strong>Uso:</strong> Web (HTTP/HTTPS), correo (SMTP, IMAP), transferencia de archivos (FTP), acceso remoto (SSH).</li></ul>" },
        { titulo: "5.3 Protocolo UDP (User Datagram Protocol)", contenido: "<p>Es un protocolo <strong>no orientado a conexión</strong> y no confiable, pero muy rápido:</p><ul style='padding-left:1.5rem;'><li><strong>Sin handshake:</strong> Envía los datos sin establecer conexión previa ('fire and forget').</li><li><strong>Sin garantías:</strong> No hay acuses de recibo ni retransmisiones. Los paquetes perdidos se pierden para siempre.</li><li><strong>Baja sobrecarga:</strong> La cabecera es más pequeña que la de TCP.</li><li><strong>Uso:</strong> Streaming de video/audio, VoIP, juegos en línea, DNS, DHCP.</li></ul>" },
        { titulo: "5.4 Puertos bien conocidos esenciales", contenido: "<ul style='padding-left:1.5rem;'><li><strong>20/21:</strong> FTP (Transferencia de archivos).</li><li><strong>22:</strong> SSH (Acceso remoto seguro).</li><li><strong>23:</strong> Telnet (Acceso remoto no seguro, texto plano).</li><li><strong>53:</strong> DNS (Resolución de nombres, usa TCP y UDP).</li><li><strong>67/68:</strong> DHCP (Servidor/Cliente).</li><li><strong>80:</strong> HTTP (Web no segura).</li><li><strong>443:</strong> HTTPS (Web segura con cifrado TLS/SSL).</li></ul>" },
        { titulo: "5.5 Diagnóstico de puertos", contenido: "<p>Herramientas para verificar puertos abiertos o bloqueados:</p><ul style='padding-left:1.5rem;'><li><code>netstat -an</code> (Windows/Linux): Muestra todas las conexiones y puertos a la escucha.</li><li><code>telnet IP PUERTO</code> o <code>Test-NetConnection -Port PUERTO</code> (PowerShell): Prueba si un puerto específico es accesible.</li><li><strong>Firewalls:</strong> A menudo bloquean puertos específicos. Verificar reglas de entrada/salida es clave en el troubleshooting.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Multiplexación", explicacion: "Permite múltiples comunicaciones simultáneas en una sola IP." },
      { titulo: "Específico", explicacion: "Cada servicio tiene un puerto asignado por convención." },
      { titulo: "Dual", explicacion: "TCP para confiabilidad, UDP para velocidad." },
      { titulo: "Filtrable", explicacion: "Los firewalls usan puertos para permitir o bloquear tráfico." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Organización", explicacion: "Los puertos permiten que un servidor ofrezca múltiples servicios." },
        { titulo: "Confiabilidad (TCP)", explicacion: "Garantiza que los datos lleguen completos y en orden." },
        { titulo: "Velocidad (UDP)", explicacion: "Ideal para aplicaciones en tiempo real donde la latencia es crítica." }
      ],
      desventajas: [
        { titulo: "Sobrecarga (TCP)", explicacion: "El handshake y los ACK consumen ancho de banda y tiempo." },
        { titulo: "Pérdida de datos (UDP)", explicacion: "No hay mecanismo de recuperación de paquetes perdidos." },
        { titulo: "Bloqueos", explicacion: "Los firewalls corporativos suelen bloquear puertos no estándar." }
      ]
    },
    cuadroComparativo: {
      titulo: "TCP vs. UDP",
      columnas: ["Característica", "TCP", "UDP"],
      filas: [
        ["Conexión", "Orientado a conexión (Handshake)", "No orientado a conexión"],
        ["Confiabilidad", "Alta (ACK, retransmisión)", "Baja (Best effort)"],
        ["Velocidad", "Más lento (por la sobrecarga)", "Muy rápido"],
        ["Orden de datos", "Garantizado", "No garantizado"],
        ["Uso típico", "Web, Email, SSH, FTP", "Streaming, VoIP, DNS, DHCP"]
      ]
    },
    videos: [
      { titulo: "TCP vs UDP: Diferencias explicadas", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v5_1", duracion: "12:30" },
      { titulo: "El 3-Way Handshake de TCP paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v5_2", duracion: "10:45" },
      { titulo: "Puertos bien conocidos que todo técnico debe saber", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v5_3", duracion: "14:20" },
      { titulo: "Cómo usar netstat y Test-NetConnection para diagnosticar puertos", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v5_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-003-2do-t3-6", modulo: "esp-003", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Introducción a las VLANs (Virtual LANs)",
    introduccion: "Una VLAN (Virtual Local Area Network) permite dividir un switch físico en múltiples redes lógicas independientes. Es una de las herramientas más poderosas para mejorar la seguridad, el rendimiento y la organización de una red sin necesidad de comprar hardware adicional.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Antes de las VLANs, si querías separar el tráfico de dos departamentos, tenías que comprar dos switches físicos diferentes. Las VLANs permitieron hacer esta separación de forma lógica en un solo dispositivo, ahorrando miles de dólares." },
    paraQueSirve: "• Comprender el concepto de dominio de broadcast y cómo las VLANs lo limitan\n• Identificar los beneficios de seguridad y rendimiento de las VLANs\n• Planificar la asignación de VLANs en una organización\n• Preparar la base para la configuración práctica en switches",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 ¿Qué es una VLAN?", contenido: "<p>Es una red de área local configurada de forma lógica en lugar de física. Los puertos de un switch se asignan a una VLAN específica. Los dispositivos en la VLAN 10 no pueden comunicarse directamente con los de la VLAN 20, como si estuvieran en switches separados, aunque compartan el mismo hardware.</p>" },
        { titulo: "6.2 El problema del dominio de broadcast", contenido: "<p>En una red plana (sin VLANs), un paquete de broadcast (como una solicitud ARP) se envía a <strong>todos</strong> los dispositivos del switch. En redes grandes, esto genera 'tormentas de broadcast' que consumen ancho de banda y recursos de CPU. Las VLANs dividen el dominio de broadcast, limitando este tráfico a un grupo más pequeño.</p>" },
        { titulo: "6.3 Beneficios de las VLANs", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Seguridad:</strong> Los departamentos sensibles (ej. Finanzas) pueden aislarse del resto de la red.</li><li><strong>Rendimiento:</strong> Se reduce el tráfico de broadcast innecesario.</li><li><strong>Organización lógica:</strong> Los usuarios se agrupan por función, no por ubicación física. Un usuario de 'Ventas' en el piso 1 y otro en el piso 3 pueden estar en la misma VLAN.</li><li><strong>Flexibilidad:</strong> Mover un usuario a otro departamento solo requiere cambiar la configuración del puerto del switch, no mover cables.</li></ul>" },
        { titulo: "6.4 VLAN por defecto y VLAN de gestión", contenido: "<ul style='padding-left:1.5rem;'><li><strong>VLAN 1:</strong> Es la VLAN por defecto en todos los puertos de un switch Cisco. Por seguridad, se recomienda no usarla para datos de usuario.</li><li><strong>VLAN de Gestión:</strong> Una VLAN específica (ej. VLAN 99) asignada a una interfaz virtual (SVI) para administrar el switch de forma remota (SSH/Telnet).</li></ul>" },
        { titulo: "6.5 Tipos de enlaces: Access vs. Trunk", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Puerto de Acceso (Access Port):</strong> Conecta dispositivos finales (PCs, impresoras). Pertenece a una sola VLAN y no etiqueta las tramas.</li><li><strong>Puerto Troncal (Trunk Port):</strong> Conecta switches entre sí o a un router. Transporta tráfico de <strong>múltiples VLANs</strong> simultáneamente utilizando etiquetado (tagging).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Lógica", explicacion: "La segmentación se hace por software, no por cableado." },
      { titulo: "Aislante", explicacion: "Separa dominios de broadcast y mejora la seguridad." },
      { titulo: "Flexible", explicacion: "Los usuarios pueden moverse físicamente sin cambiar de VLAN." },
      { titulo: "Estandarizada", explicacion: "El estándar IEEE 802.1Q garantiza la interoperabilidad entre marcas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de costos", explicacion: "No se necesita hardware adicional para segmentar." },
        { titulo: "Seguridad", explicacion: "Aísla grupos de usuarios de forma efectiva." },
        { titulo: "Gestión simplificada", explicacion: "Los cambios se hacen centralizadamente en el switch." }
      ],
      desventajas: [
        { titulo: "Complejidad de configuración", explicacion: "Requiere planificación y conocimiento de comandos de switch." },
        { titulo: "Enrutamiento necesario", explicacion: "Para que dos VLANs se comuniquen, se necesita un router o switch de Capa 3." },
        { titulo: "VLAN Hopping", explicacion: "Si no se configura bien, un atacante podría saltar entre VLANs." }
      ]
    },
    cuadroComparativo: {
      titulo: "Red Plana vs. Red con VLANs",
      columnas: ["Aspecto", "Red Plana (Sin VLANs)", "Red con VLANs"],
      filas: [
        ["Dominio de broadcast", "Único y grande (todo el switch)", "Múltiples y pequeños (uno por VLAN)"],
        ["Seguridad", "Baja (todos se ven entre sí)", "Alta (aislamiento lógico)"],
        ["Organización", "Física (por ubicación)", "Lógica (por departamento/función)"],
        ["Hardware necesario", "Múltiples switches para aislar", "Un solo switch gestionable"]
      ]
    },
    videos: [
      { titulo: "¿Qué es una VLAN y por qué usarla?", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v6_1", duracion: "14:30" },
      { titulo: "Dominios de colisión vs. Dominios de broadcast", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v6_2", duracion: "11:45" },
      { titulo: "Diferencia entre puertos Access y Trunk", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v6_3", duracion: "13:20" },
      { titulo: "Planificación de VLANs en una empresa", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v6_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-003-2do-t3-7", modulo: "esp-003", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Configuración básica de VLANs en un Switch gestionable",
    introduccion: "La teoría de las VLANs se materializa en la línea de comandos del switch. Aprender a crear VLANs, nombrarlas y asignar puertos a ellas es una habilidad práctica esencial para cualquier administrador de redes.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La VLAN 1 y las VLANs 1002-1005 están reservadas por defecto en switches Cisco y no se pueden eliminar. Por buenas prácticas de seguridad, se recomienda mover todos los puertos de usuario a una VLAN diferente (ej. VLAN 10) y usar una VLAN separada para la gestión." },
    paraQueSirve: "• Acceder a la línea de comandos (CLI) de un switch\n• Crear y nombrar VLANs\n• Asignar puertos a VLANs específicas (modo access)\n• Verificar la configuración con comandos de show",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Modos de configuración en Cisco IOS", contenido: "<p>Para configurar un switch, se navega por diferentes niveles de privilegio:</p><ul style='padding-left:1.5rem;'><li><code>Switch></code>: Modo de usuario (solo verificación básica).</li><li><code>Switch#</code>: Modo privilegiado (comandos <code>show</code>, <code>debug</code>). Se accede con <code>enable</code>.</li><li><code>Switch(config)#</code>: Modo de configuración global. Se accede con <code>configure terminal</code>.</li><li><code>Switch(config-if)#</code>: Modo de configuración de interfaz. Se accede con <code>interface [tipo/número]</code>.</li></ul>" },
        { titulo: "7.2 Creación de una VLAN", contenido: "<p>En modo de configuración global:</p><pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>Switch(config)# vlan 10\nSwitch(config-vlan)# name Ventas\nSwitch(config-vlan)# exit</pre><p>Esto crea la VLAN 10 y le asigna un nombre descriptivo, lo cual es crucial para la documentación.</p>" },
        { titulo: "7.3 Asignación de puertos a una VLAN (Access)", contenido: "<p>Los puertos que conectan PCs o impresoras se configuran como 'access':</p><pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>Switch(config)# interface fastEthernet 0/1\nSwitch(config-if)# switchport mode access\nSwitch(config-if)# switchport access vlan 10\nSwitch(config-if)# exit</pre><p>Esto asegura que todo el tráfico que entra por ese puerto se asigne a la VLAN 10.</p>" },
        { titulo: "7.4 Verificación de la configuración", contenido: "<p>Comandos esenciales para validar:</p><ul style='padding-left:1.5rem;'><li><code>show vlan brief</code>: Muestra una lista de todas las VLANs y los puertos asignados a cada una.</li><li><code>show interfaces [interfaz] switchport</code>: Muestra la configuración detallada de un puerto específico (modo, VLAN de acceso, VLAN nativa).</li><li><code>show running-config</code>: Muestra toda la configuración activa del switch.</li></ul>" },
        { titulo: "7.5 Eliminación de una VLAN", contenido: "<p>Para eliminar una VLAN (¡con precaución!):</p><pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>Switch(config)# no vlan 10</pre><p><strong>Nota:</strong> Si eliminas una VLAN, los puertos que estaban asignados a ella quedarán inactivos o volverán a la VLAN 1, lo que puede causar problemas de conectividad.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estructurada", explicacion: "Sigue una jerarquía de comandos lógica." },
      { titulo: "Persistente", explicacion: "Los cambios se guardan en la running-config (y startup-config si se guarda)." },
      { titulo: "Verificable", explicacion: "Múltiples comandos 'show' permiten auditar la configuración." },
      { titulo: "Estándar", explicacion: "La sintaxis de Cisco es la base para la mayoría de los switches del mercado." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control granular", explicacion: "Se puede segmentar la red puerto por puerto." },
        { titulo: "Documentación", explicacion: "Los nombres de las VLANs facilitan la administración." },
        { titulo: "Rapidez", explicacion: "Los cambios se aplican instantáneamente." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "La CLI puede intimidar a principiantes." },
        { titulo: "Propenso a errores", explicacion: "Un comando mal escrito puede aislar un departamento." },
        { titulo: "Dependencia de la marca", explicacion: "Aunque hay estándares, los comandos varían entre Cisco, HP, etc." }
      ]
    },
    cuadroComparativo: {
      titulo: "Modos de Puerto de Switch",
      columnas: ["Modo", "Tráfico de VLANs", "Dispositivo conectado", "Comando de configuración"],
      filas: [
        ["Access", "Una sola VLAN (sin etiqueta)", "PC, Impresora, Servidor", "switchport mode access"],
        ["Trunk", "Múltiples VLANs (etiquetadas 802.1Q)", "Otro Switch, Router", "switchport mode trunk"],
        ["Dynamic Auto", "Negocia ser Access o Trunk", "Variable", "switchport mode dynamic auto"],
        ["Dynamic Desirable", "Intenta activamente ser Trunk", "Variable", "switchport mode dynamic desirable"]
      ]
    },
    videos: [
      { titulo: "Configurar VLANs en un Switch Cisco paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v7_1", duracion: "16:30" },
      { titulo: "Comandos show vlan y show interfaces switchport", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v7_2", duracion: "12:45" },
      { titulo: "Errores comunes al configurar VLANs", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v7_3", duracion: "11:20" },
      { titulo: "Cómo guardar la configuración en un switch (copy running-config startup-config)", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v7_4", duracion: "08:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-003-2do-t3-8", modulo: "esp-003", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Enrutamiento Inter-VLAN (Router-on-a-Stick y Switch L3)",
    introduccion: "Las VLANs aíslan el tráfico, pero a menudo es necesario que se comuniquen (ej. un usuario en VLAN 10 necesita acceder al servidor en VLAN 20). Como los switches de Capa 2 no pueden enrutar entre VLANs, se necesita un dispositivo de Capa 3: un router o un switch multicapa.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El método 'Router-on-a-Stick' utiliza un solo enlace físico entre el switch y el router, pero ese enlace transporta múltiples VLANs mediante subinterfaces lógicas. Es una solución elegante y económica para redes pequeñas." },
    paraQueSirve: "• Comprender la necesidad de un dispositivo de Capa 3 para comunicar VLANs\n• Configurar enrutamiento Inter-VLAN usando Router-on-a-Stick\n• Entender el concepto de SVI (Switched Virtual Interface) en switches de Capa 3\n• Diagnosticar fallos de comunicación entre VLANs",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 ¿Por qué las VLANs no se comunican entre sí?", contenido: "<p>Una VLAN es un dominio de broadcast y de Capa 2. Para que un paquete salga de una VLAN y entre en otra, debe ser 'enrutado' (decisión de Capa 3). Un switch de Capa 2 solo reenvía tramas dentro de la misma VLAN.</p>" },
        { titulo: "8.2 Método 1: Router-on-a-Stick", contenido: "<p>Se utiliza un router con una sola conexión física al switch:</p><ol style='padding-left:1.5rem;'><li>El puerto del switch se configura como <strong>Trunk</strong> (para llevar todas las VLANs).</li><li>En el router, se crean <strong>subinterfaces</strong> lógicas (ej. GigabitEthernet0/0.10, GigabitEthernet0/0.20).</li><li>Cada subinterfaz se configura con el protocolo de encapsulación <strong>802.1Q</strong> y la VLAN correspondiente.</li><li>Cada subinterfaz actúa como la <strong>puerta de enlace (gateway)</strong> predeterminada para su VLAN.</li></ol>" },
        { titulo: "8.3 Configuración de Router-on-a-Stick (Cisco IOS)", contenido: "<pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>! En el router:\ninterface GigabitEthernet0/0.10\n encapsulation dot1Q 10\n ip address 192.168.10.1 255.255.255.0\n\ninterface GigabitEthernet0/0.20\n encapsulation dot1Q 20\n ip address 192.168.20.1 255.255.255.0</pre>" },
        { titulo: "8.4 Método 2: Switch de Capa 3 (Multicapa)", contenido: "<p>Los switches empresariales modernos tienen capacidades de enrutamiento. En lugar de un router externo, el switch usa <strong>SVIs (Switched Virtual Interfaces)</strong>:</p><pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>Switch(config)# interface vlan 10\nSwitch(config-if)# ip address 192.168.10.1 255.255.255.0\nSwitch(config-if)# no shutdown</pre><p>El switch debe tener habilitado el enrutamiento IP global con el comando <code>ip routing</code>.</p>" },
        { titulo: "8.5 Verificación y Troubleshooting", contenido: "<ul style='padding-left:1.5rem;'><li><code>show ip route</code>: Verifica que el router/switch tenga rutas hacia las redes de las VLANs.</li><li><code>show ip interface brief</code>: Confirma que las subinterfaces o SVIs estén 'up/up'.</li><li><strong>Prueba final:</strong> Un <code>ping</code> desde una PC en la VLAN 10 a la puerta de enlace de la VLAN 20, y luego a una PC en la VLAN 20.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Capa 3", explicacion: "Requiere enrutamiento, no solo conmutación." },
      { titulo: "Gateway", explicacion: "Cada VLAN necesita una dirección de gateway en el dispositivo de Capa 3." },
      { titulo: "Eficiente", explicacion: "El Switch L3 es más rápido que Router-on-a-Stick para tráfico interno." },
      { titulo: "Escalable", explicacion: "Permite el crecimiento de la red sin añadir routers físicos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Comunicación controlada", explicacion: "Se puede aplicar ACLs para filtrar el tráfico entre VLANs." },
        { titulo: "Flexibilidad", explicacion: "Router-on-a-Stick es barato; Switch L3 es de alto rendimiento." },
        { titulo: "Centralización", explicacion: "El enrutamiento se maneja en un punto lógico." }
      ],
      desventajas: [
        { titulo: "Cuello de botella (Router-on-a-Stick)", explicacion: "Todo el tráfico Inter-VLAN pasa por un solo enlace físico." },
        { titulo: "Complejidad", explicacion: "Requiere configurar tanto el switch (trunk) como el router (subinterfaces)." },
        { titulo: "Costo (Switch L3)", explicacion: "Los switches multicapa son significativamente más caros que los de Capa 2." }
      ]
    },
    cuadroComparativo: {
      titulo: "Router-on-a-Stick vs. Switch de Capa 3",
      columnas: ["Característica", "Router-on-a-Stick", "Switch de Capa 3"],
      filas: [
        ["Hardware", "Router externo + Switch L2", "Switch multicapa integrado"],
        ["Rendimiento", "Limitado por el enlace trunk único", "Muy alto (backplane del switch)"],
        ["Costo", "Bajo (usa equipos existentes)", "Alto (requiere switch especializado)"],
        ["Complejidad", "Media (subinterfaces)", "Baja (SVIs)"],
        ["Uso típico", "PYMES, laboratorios, redes pequeñas", "Empresas medianas/grandes, núcleo de red"]
      ]
    },
    videos: [
      { titulo: "Enrutamiento Inter-VLAN: Router-on-a-Stick explicado", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v8_1", duracion: "18:30" },
      { titulo: "Configurar subinterfaces 802.1Q en un router Cisco", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v8_2", duracion: "16:45" },
      { titulo: "Enrutamiento Inter-VLAN con Switch Layer 3 (SVI)", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v8_3", duracion: "15:20" },
      { titulo: "Troubleshooting de comunicación entre VLANs", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v8_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-003-2do-t3-9", modulo: "esp-003", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Protocolo de enlace troncal (Trunking) 802.1Q",
    introduccion: "Para que un enlace entre switches transporte tráfico de múltiples VLANs, debe configurarse como un enlace troncal (Trunk). El estándar IEEE 802.1Q es el método universal para 'etiquetar' las tramas, permitiendo que el switch receptor sepa a qué VLAN pertenece cada paquete.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El estándar 802.1Q inserta una etiqueta de 4 bytes dentro de la trama Ethernet original. Esto incluye un campo de 12 bits para el ID de la VLAN (permitiendo hasta 4096 VLANs). Debido a esta inserción, el tamaño máximo de la trama (MTU) aumenta de 1518 a 1522 bytes, conocido como 'Baby Giant'." },
    paraQueSirve: "• Comprender cómo viajan las tramas de múltiples VLANs por un solo enlace\n• Configurar puertos Trunk en switches Cisco\n• Entender el concepto de VLAN Nativa y sus implicaciones de seguridad\n• Diagnosticar problemas de etiquetado de tramas",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 ¿Qué es un enlace Trunk?", contenido: "<p>Un enlace Trunk es una conexión punto a punto entre dos switches (o un switch y un router) que transporta tráfico de <strong>más de una VLAN</strong>. A diferencia de un puerto de acceso, que pertenece a una sola VLAN, el trunk 'etiqueta' cada trama con su ID de VLAN antes de enviarla.</p>" },
        { titulo: "9.2 El estándar IEEE 802.1Q (Dot1q)", contenido: "<p>Es el estándar abierto y universal para trunking. Funciona modificando la trama Ethernet original:</p><ol style='padding-left:1.5rem;'><li>Inserta una etiqueta de 4 bytes después de la dirección MAC de origen.</li><li>Esta etiqueta contiene el <strong>VLAN ID (VID)</strong> (ej. VLAN 10).</li><li>El switch receptor lee la etiqueta, la quita y reenvía la trama al puerto de acceso correspondiente.</li></ol>" },
        { titulo: "9.3 La VLAN Nativa (Native VLAN)", contenido: "<p>Es una excepción en 802.1Q. Las tramas que pertenecen a la VLAN Nativa <strong>no se etiquetan</strong> al viajar por el trunk. Por defecto, la VLAN Nativa es la VLAN 1.</p><p><strong>Regla de oro:</strong> La VLAN Nativa debe ser la misma en ambos extremos del enlace trunk. Si no lo es, se produce un error de 'Native VLAN Mismatch' y posibles fugas de tráfico.</p>" },
        { titulo: "9.4 Configuración de Trunk en Cisco IOS", contenido: "<pre style='background:#f4f4f4; padding:10px; border-radius:5px;'>Switch(config)# interface gigabitEthernet 0/1\nSwitch(config-if)# switchport mode trunk\nSwitch(config-if)# switchport trunk native vlan 99\nSwitch(config-if)# switchport trunk allowed vlan 10,20,30</pre><p>Es una buena práctica de seguridad cambiar la VLAN nativa a una no utilizada (ej. 99) y limitar las VLANs permitidas en el trunk.</p>" },
        { titulo: "9.5 Verificación de Trunking", contenido: "<ul style='padding-left:1.5rem;'><li><code>show interfaces trunk</code>: Muestra los puertos que están en modo trunk, la VLAN nativa y las VLANs permitidas.</li><li><code>show interfaces [interfaz] switchport</code>: Confirma el modo administrativo (trunk) y el modo operativo (trunk).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Multiplexado", explicacion: "Un solo cable físico transporta múltiples redes lógicas." },
      { titulo: "Etiquetado", explicacion: "802.1Q modifica la trama para identificar la VLAN." },
      { titulo: "Estándar", explicacion: "Funciona entre switches de diferentes fabricantes." },
      { titulo: "Crítico", explicacion: "Sin trunking, las VLANs no pueden extenderse a través de múltiples switches." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de puertos", explicacion: "No se necesita un cable físico por cada VLAN entre switches." },
        { titulo: "Escalabilidad", explicacion: "Añadir una nueva VLAN solo requiere permitir su ID en el trunk." },
        { titulo: "Interoperabilidad", explicacion: "802.1Q es universal, a diferencia del protocolo propietario ISL de Cisco." }
      ],
      desventajas: [
        { titulo: "Overhead", explicacion: "La etiqueta de 4 bytes aumenta ligeramente el tamaño de cada trama." },
        { titulo: "Seguridad", explicacion: "Un atacante podría intentar 'VLAN Hopping' si la VLAN nativa no se asegura." },
        { titulo: "Complejidad", explicacion: "Requiere que ambos extremos del enlace estén configurados coherentemente." }
      ]
    },
    cuadroComparativo: {
      titulo: "ISL vs. 802.1Q",
      columnas: ["Característica", "ISL (Cisco Propietario)", "IEEE 802.1Q (Estándar)"],
      filas: [
        ["Compatibilidad", "Solo dispositivos Cisco antiguos", "Multimarca (estándar abierto)"],
        ["Método", "Encapsula la trama completa (añade 26 bytes + 4 CRC)", "Inserta una etiqueta de 4 bytes dentro de la trama"],
        ["VLAN Nativa", "No existe (todas las tramas se encapsulan)", "Sí, las tramas de la VLAN nativa no se etiquetan"],
        ["Uso actual", "Obsoleto", "Estándar universal actual"]
      ]
    },
    videos: [
      { titulo: "Qué es un enlace Trunk y cómo funciona 802.1Q", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v9_1", duracion: "15:30" },
      { titulo: "Configurar puertos Trunk en un switch Cisco", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v9_2", duracion: "14:45" },
      { titulo: "La VLAN Nativa y sus riesgos de seguridad", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v9_3", duracion: "12:20" },
      { titulo: "Comandos show para verificar trunking", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v9_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-003-2do-t3-10", modulo: "esp-003", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Diagnóstico y solución de problemas en servicios de red y VLANs",
    introduccion: "La teoría y la configuración son inútiles si no se puede verificar que funcionan. El troubleshooting de redes requiere un enfoque metódico, utilizando herramientas de diagnóstico para aislar fallos en DHCP, DNS, enrutamiento Inter-VLAN o configuración de switches.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 80% de los problemas de 'no hay internet' en redes con VLANs se deben a una de tres cosas: el puerto del switch no está en la VLAN correcta, la puerta de enlace (SVI o subinterfaz) está apagada, o el trunk no permite esa VLAN específica." },
    paraQueSirve: "• Aplicar una metodología de troubleshooting de abajo hacia arriba (Capa 1 a Capa 7)\n• Utilizar comandos de show y debug para aislar fallos\n• Resolver problemas comunes de asignación de VLANs y enrutamiento\n• Documentar incidentes y soluciones para referencia futura",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Metodología de Troubleshooting", contenido: "<p>El enfoque más efectivo es el modelo OSI de abajo hacia arriba:</p><ol style='padding-left:1.5rem;'><li><strong>Capa 1 (Física):</strong> ¿El cable está conectado? ¿Las luces del puerto están encendidas?</li><li><strong>Capa 2 (Enlace):</strong> ¿El puerto está en la VLAN correcta? ¿El trunk está activo?</li><li><strong>Capa 3 (Red):</strong> ¿La PC tiene una IP válida? ¿Puede hacer ping a su puerta de enlace?</li><li><strong>Capa 4+ (Aplicación):</strong> ¿Resuelve el DNS? ¿Permite el firewall el tráfico?</li></ol>" },
        { titulo: "10.2 Diagnóstico de problemas de VLAN", contenido: "<p>Síntomas y soluciones comunes:</p><ul style='padding-left:1.5rem;'><li><strong>Problema:</strong> Dos PCs en la 'misma' VLAN no se comunican.<br><strong>Verificación:</strong> <code>show vlan brief</strong>. ¿Están ambos puertos asignados a la misma VLAN?</li><li><strong>Problema:</strong> Una PC no obtiene IP por DHCP.<br><strong>Verificación:</strong> ¿El puerto está en la VLAN correcta? ¿El trunk hacia el servidor DHCP permite esa VLAN? ¿Hay una IP Helper Address configurada si el DHCP está en otra VLAN?</li></ul>" },
        { titulo: "10.3 Diagnóstico de Enrutamiento Inter-VLAN", contenido: "<p>Si una PC puede hacer ping a su gateway pero no a otra VLAN:</p><ul style='padding-left:1.5rem;'><li>Verificar que el enrutamiento IP esté habilitado en el switch/router (<code>show ip route</code>).</li><li>Verificar que las SVIs o subinterfaces estén en estado <code>up/up</code> (<code>show ip interface brief</code>).</li><li>Comprobar que no haya una ACL (Lista de Control de Acceso) bloqueando el tráfico entre las subredes.</li></ul>" },
        { titulo: "10.4 Comandos esenciales de diagnóstico en Cisco IOS", contenido: "<ul style='padding-left:1.5rem;'><li><code>show vlan brief</code>: Estado de las VLANs y asignación de puertos.</li><li><code>show interfaces trunk</code>: Estado de los enlaces troncales y VLANs permitidas.</li><li><code>show ip dhcp binding</code>: Muestra qué IPs ha asignado el servidor DHCP.</li><li><code>ping</code> y <code>tracert</code>: Pruebas de conectividad y ruta.</li><li><code>show mac address-table</code>: Verifica si el switch está aprendiendo las MACs en los puertos correctos.</li></ul>" },
        { titulo: "10.5 Documentación y buenas prácticas", contenido: "<p>Un troubleshooting efectivo no termina cuando se arregla el problema:</p><ul style='padding-left:1.5rem;'><li><strong>Documentar:</strong> Anotar el síntoma, la causa raíz y la solución aplicada.</li><li><strong>Monitoreo:</strong> Implementar herramientas como PRTG o Zabbix para recibir alertas antes de que los usuarios reporten fallos.</li><li><strong>Backups:</strong> Tener una copia de la configuración del switch (<code>copy running-config tftp</code>) para una recuperación rápida.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Metódico", explicacion: "Sigue un orden lógico para no pasar por alto detalles." },
      { titulo: "Basado en evidencia", explicacion: "Se basa en la salida de comandos, no en suposiciones." },
      { titulo: "Iterativo", explicacion: "Se prueban hipótesis hasta encontrar la causa raíz." },
      { titulo: "Documentado", explicacion: "Cada paso y hallazgo se registra para referencia futura." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Resolución rápida", explicacion: "Un método estructurado reduce el tiempo de inactividad." },
        { titulo: "Prevención", explicacion: "Identificar la causa raíz evita que el problema se repita." },
        { titulo: "Aprendizaje", explicacion: "Cada incidente resuelto mejora las habilidades del técnico." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Un diagnóstico exhaustivo puede ser lento en redes complejas." },
        { titulo: "Estrés", explicacion: "La presión de los usuarios puede llevar a saltarse pasos del método." },
        { titulo: "Conocimiento", explicacion: "Requiere un entendimiento profundo de cómo deberían funcionar las cosas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Enfoque de Troubleshooting",
      columnas: ["Enfoque", "Descripción", "Ventaja", "Desventaja"],
      filas: [
        ["De abajo hacia arriba (OSI)", "Empieza por cables (Capa 1) y sube hasta la aplicación", "Muy exhaustivo, no pasa por alto nada", "Puede ser lento si el problema es de Capa 7"],
        ["De arriba hacia abajo", "Empieza por la aplicación (¿funciona el software?) y baja", "Rápido si el problema es obvio (ej. error de configuración)", "Puede pasar por alto fallos físicos subyacentes"],
        ["Divide y vencerás", "Prueba en la mitad de la red para aislar el segmento fallido", "Muy eficiente en redes grandes", "Requiere un buen mapa mental de la topología"]
      ]
    },
    videos: [
      { titulo: "Metodología de troubleshooting de redes paso a paso", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v10_1", duracion: "16:30" },
      { titulo: "Cómo diagnosticar problemas de VLANs y Trunks", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v10_2", duracion: "14:45" },
      { titulo: "Comandos show esenciales para resolver fallos en Cisco", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v10_3", duracion: "12:20" },
      { titulo: "Resolución de problemas de enrutamiento Inter-VLAN", url: "https://www.youtube.com/watch?v=esp003_2do_t3_v10_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-003-2do-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];