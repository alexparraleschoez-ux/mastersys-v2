/**
 * CONTENIDO: GEN-001 | 2DO AÑO | TRIMESTRE 1
 * Módulo: Fundamentos de las TIC
 * Enfoque: Redes y Conectividad Avanzada
 */

const tema1 = {
  id: "gen-001-2do-t1-1", modulo: "gen-001", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Modelos de Red y Protocolos Avanzados (OSI y TCP/IP)",
  introduccion: "Para administrar redes empresariales, es crucial entender cómo viajan los datos. Los modelos OSI y TCP/IP son los mapas que describen este viaje capa por capa.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El modelo OSI tiene 7 capas, pero el modelo TCP/IP, que es el que realmente usa Internet, tiene 4 capas. ¡Son el idioma universal de los routers!" },
  paraQueSirve: "• Diagnosticar fallos de red identificando la capa afectada\n• Entender cómo se encapsulan los datos\n• Comunicarse efectivamente con otros profesionales de TI\n• Prepararse para certificaciones como CCNA",
  desarrollo: {
    subtemas: [
      { titulo: "1.1 El Modelo OSI (7 Capas)", contenido: "<ol style='padding-left:1.5rem;'><li><strong>Física:</strong> Cables, voltajes, bits.</li><li><strong>Enlace de Datos:</strong> MAC, Switches, tramas.</li><li><strong>Red:</strong> IP, Routers, paquetes.</li><li><strong>Transporte:</strong> TCP/UDP, puertos, segmentos.</li><li><strong>Sesión:</strong> Control de diálogos.</li><li><strong>Presentación:</strong> Cifrado, formatos (JPEG, ASCII).</li><li><strong>Aplicación:</strong> HTTP, FTP, SMTP (lo que ve el usuario).</li></ol>" },
      { titulo: "1.2 El Modelo TCP/IP (4 Capas)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Acceso a la Red:</strong> Combina Física y Enlace.</li><li><strong>Internet:</strong> Equivale a la capa de Red (IP).</li><li><strong>Transporte:</strong> TCP y UDP.</li><li><strong>Aplicación:</strong> Combina Sesión, Presentación y Aplicación.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Estándar universal", explicacion: "Usado por todos los fabricantes de equipos de red." },
    { titulo: "Modular", explicacion: "Cada capa tiene una función específica e independiente." },
    { titulo: "Encapsulamiento", explicacion: "Los datos se 'envuelven' con información de cada capa al bajar." },
    { titulo: "Abstracción", explicacion: "Permite cambiar tecnología en una capa sin afectar las demás." },
    { titulo: "Interoperabilidad", explicacion: "Permite que equipos de diferentes marcas se comuniquen." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Facilita el troubleshooting", explicacion: "Aísla el problema a una capa específica." },
      { titulo: "Estandarización", explicacion: "Todos los ingenieros hablan el mismo idioma." },
      { titulo: "Flexibilidad", explicacion: "Permite evolución tecnológica por capas." },
      { titulo: "Educación", explicacion: "Base fundamental para aprender redes." }
    ],
    desventajas: [
      { titulo: "Complejidad teórica", explicacion: "Puede ser abstracto para principiantes." },
      { titulo: "Overhead", explicacion: "Cada capa añade información extra (cabeceras)." },
      { titulo: "No siempre coincide con la realidad", explicacion: "Algunos protocolos saltan capas." },
      { titulo: "Curva de aprendizaje", explicacion: "Requiere memorizar funciones y protocolos." }
    ]
  },
  cuadroComparativo: {
    titulo: "OSI vs. TCP/IP",
    columnas: ["Modelo OSI", "Modelo TCP/IP", "Función Principal"],
    filas: [
      ["7 Capas", "4 Capas", "Estructura teórica vs. práctica"],
      ["Desarrollado por ISO", "Desarrollado por DoD (EE.UU.)", "Origen histórico"],
      ["Protocolos independientes", "Protocolos específicos (HTTP, IP)", "Enfoque de implementación"],
      ["Referencia académica", "Estándar de Internet real", "Uso en la industria"]
    ]
  },
  videos: [
    { titulo: "Modelo OSI Explicado Fácil", url: "https://www.youtube.com/watch?v=-QTNJws7PRg", duracion: "08:03" },
    { titulo: "TCP/IP vs OSI: Diferencias Clave", url: "https://www.youtube.com/watch?v=MqpIJLmMny8&t=80s", duracion: "09:01" },
    { titulo: "Encapsulamiento de Datos", url: "https://www.youtube.com/watch?v=e2ZuDct7-K8", duracion: "08:10" },
    { titulo: "Capa de Red a Fondo", url: "https://www.youtube.com/watch?v=ssWFVnILX3k", duracion: "12:13" },
    { titulo: "Capa de Transporte a Fondo", url: "https://www.youtube.com/watch?v=hZwwOunLxNE&t=13s", duracion: "13:23" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema2 = {
  id: "gen-001-2do-t1-2", modulo: "gen-001", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Dispositivos de Interconexión: Switches, Routers y Firewalls",
  introduccion: "La red no es solo cables; es inteligente gracias a dispositivos que toman decisiones. Aprender a configurar Switches, Routers y Firewalls es el pan de cada día del administrador de redes.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un Switch de capa 3 puede hacer el trabajo de un Router en redes pequeñas, pero un Router siempre será necesario para salir a Internet o conectar redes muy diferentes." },
  paraQueSirve: "• Seleccionar el equipo correcto para cada parte de la red\n• Configurar VLANs y rutas básicas\n• Proteger la red perímetralmente\n• Optimizar el tráfico de datos",
  desarrollo: {
    subtemas: [
      { titulo: "2.1 Switches (Capa 2 y 3)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Conecta dispositivos en la misma red LAN usando direcciones MAC.</li><li><strong>Tipos:</strong> Gestionables (configurables) vs No gestionables (plug & play).</li><li><strong>Características:</strong> Soporte para VLANs, PoE (Power over Ethernet), Link Aggregation.</li></ul>" },
      { titulo: "2.2 Routers (Capa 3)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Conecta redes diferentes (ej. tu LAN con Internet) usando direcciones IP.</li><li><strong>Tablas de enrutamiento:</strong> El 'mapa' que usa para decidir por dónde enviar los paquetes.</li><li><strong>Protocolos:</strong> RIP, OSPF, BGP (para redes grandes).</li></ul>" },
      { titulo: "2.3 Firewalls (Cortafuegos)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Filtra el tráfico entrante y saliente basado en reglas de seguridad.</li><li><strong>Tipos:</strong> Hardware (físico) vs Software (en el PC/Servidor).</li><li><strong>Funcionamiento:</strong> Inspección de paquetes, estado de conexión, aplicaciones.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Especialización", explicacion: "Cada dispositivo tiene una función de red específica." },
    { titulo: "Capas OSI", explicacion: "Operan en diferentes capas (2, 3, 4 o 7)." },
    { titulo: "Configuración", explicacion: "Requieren conocimientos de CLI (línea de comandos) o GUI." },
    { titulo: "Escalabilidad", explicacion: "Desde modelos SOHO hasta empresariales de alto rendimiento." },
    { titulo: "Seguridad", explicacion: "Primera línea de defensa contra ataques externos." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Segmentación", explicacion: "Dividen la red para mejorar rendimiento y seguridad." },
      { titulo: "Control de tráfico", explicacion: "Permiten priorizar aplicaciones críticas (QoS)." },
      { titulo: "Protección", explicacion: "Firewalls bloquean accesos no autorizados." },
      { titulo: "Conectividad global", explicacion: "Routers permiten acceso a Internet y WANs." }
    ],
    desventajas: [
      { titulo: "Costo", explicacion: "Equipos empresariales son inversiones significativas." },
      { titulo: "Complejidad", explicacion: "Configurar mal un Router o Firewall puede tumbar la red." },
      { titulo: "Punto de fallo", explicacion: "Si el Router principal cae, se pierde la conexión externa." },
      { titulo: "Mantenimiento", explicacion: "Requieren actualizaciones de firmware y monitoreo." }
    ]
  },
  cuadroComparativo: {
    titulo: "Switch vs. Router vs. Firewall",
    columnas: ["Dispositivo", "Capa OSI", "Función Principal", "Criterio de Decisión"],
    filas: [
      ["Switch", "2 (Enlace)", "Conectar dispositivos en LAN", "Dirección MAC"],
      ["Router", "3 (Red)", "Conectar redes diferentes (WAN/Internet)", "Dirección IP"],
      ["Firewall", "3 a 7", "Filtrar tráfico por seguridad", "Reglas, Puertos, IP, App"]
    ]
  },
  videos: [
    { titulo: "Diferencias entre Switch y Router", url: "https://www.youtube.com/watch?v=411yRBi-Hyk", duracion: "07:01" },
    { titulo: "Cómo Funciona un Firewall", url: "https://www.youtube.com/watch?v=kH6oP6JUnHI", duracion: "10:39" },
    { titulo: "Configuración Básica de Switch Gestionable", url: "https://www.youtube.com/watch?v=R_l2GiF59xk", duracion: "10:15" },
    { titulo: "Enrutamiento Estático vs Dinámico", url: "https://www.youtube.com/watch?v=xzU8lDpVoG8", duracion: "06:50" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema3 = {
  id: "gen-001-2do-t1-3", modulo: "gen-001", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Direccionamiento IP y Subnetting (IPv4 e IPv6)",
  introduccion: "Sin direcciones IP, Internet no existiría. El subnetting es el arte de dividir una red grande en redes más pequeñas y eficientes. Es una habilidad técnica esencial.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las direcciones IPv4 se agotaron oficialmente en 2011 (aunque hay reservas). Por eso IPv6, con sus 340 sextillones de direcciones, es el futuro (y el presente)." },
  paraQueSirve: "• Diseñar esquemas de direccionamiento para empresas\n• Calcular máscaras de subred y rangos útiles\n• Migrar o convivir con IPv6\n• Optimizar el uso de direcciones IP disponibles",
  desarrollo: {
    subtemas: [
      { titulo: "3.1 IPv4 y Máscaras de Subred", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Estructura:</strong> 32 bits, 4 octetos (ej. 192.168.1.10).</li><li><strong>Clases:</strong> A, B, C (públicas y privadas).</li><li><strong>Máscara de Subred:</strong> Define qué parte es red y qué parte es host (ej. 255.255.255.0 o /24).</li></ul>" },
      { titulo: "3.2 Subnetting (Cálculo de Subredes)", contenido: "<ol style='padding-left:1.5rem;'><li>Determinar cuántas subredes o hosts necesitas.</li><li>Tomar bits prestados de la parte de host.</li><li>Calcular el nuevo salto de bloque (block size).</li><li>Identificar la IP de red, broadcast y rango útil.</li></ol>" },
      { titulo: "3.3 Introducción a IPv6", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Estructura:</strong> 128 bits, hexadecimal (ej. 2001:0db8:85a3::8a2e:0370:7334).</li><li><strong>Ventajas:</strong> Espacio casi infinito, seguridad IPsec integrada, autoconfiguración.</li><li><strong>Notación:</strong> Se pueden ceros a la izquierda y bloques de ceros (::).</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Jerárquico", explicacion: "Permite agregar rutas resumidas en Internet." },
    { titulo: "Lógico", explicacion: "Se asigna por software, no es físico como la MAC." },
    { titulo: "Único (en su red)", explicacion: "No puede haber dos IPs iguales en la misma red." },
    { titulo: "Enmascarado", explicacion: "La máscara define el tamaño de la red." },
    { titulo: "Público vs Privado", explicacion: "IPs públicas para Internet, privadas para LANs (NAT)." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Organización", explicacion: "El subnetting segmenta y organiza el tráfico." },
      { titulo: "Seguridad", explicacion: "Aísla departamentos o servicios en subredes distintas." },
      { titulo: "Rendimiento", explicacion: "Reduce el dominio de broadcast, menos congestión." },
      { titulo: "Escalabilidad (IPv6)", explicacion: "Espacio de direcciones prácticamente ilimitado." }
    ],
    desventajas: [
      { titulo: "Complejidad matemática", explicacion: "El subnetting requiere práctica y cálculo binario." },
      { titulo: "Errores de configuración", explicacion: "Una máscara mal puesta aísla equipos." },
      { titulo: "Agotamiento IPv4", explicacion: "Obliga a usar NAT o comprar IPs caras." },
      { titulo: "Curva IPv6", explicacion: "Aprender la notación y configuración de IPv6 toma tiempo." }
    ]
  },
  cuadroComparativo: {
    titulo: "IPv4 vs. IPv6",
    columnas: ["Característica", "IPv4", "IPv6"],
    filas: [
      ["Longitud", "32 bits (4.300 millones)", "128 bits (340 sextillones)"],
      ["Notación", "Decimal (192.168.1.1)", "Hexadecimal (2001:db8::1)"],
      ["Configuración", "Manual o DHCP", "Manual, DHCPv6 o Autoconfiguración"],
      ["Seguridad", "IPsec opcional", "IPsec nativo e integrado"],
      ["Broadcast", "Usa Broadcast", "Usa Multicast (más eficiente)"]
    ]
  },
  videos: [
    { titulo: "Subnetting desde Cero (Paso a Paso)", url: "https://www.youtube.com/watch?v=kceWXMaJsew&list=PLINy58Bvq5_L2WfuQeZ4t77EEhj-sG675", duracion: "--:--" },
    { titulo: "IPv4 vs IPv6: Todo lo que Necesitas Saber", url: "https://www.youtube.com/watch?v=BgVfhIbMheI", duracion: "05:01" },
    { titulo: "Cómo Calcular Subredes Rápido", url: "https://www.youtube.com/watch?v=sLWYpqjT0_Y", duracion: "23:53" },
    { titulo: "Direcciones IP Públicas y Privadas (NAT)", url: "https://www.youtube.com/watch?v=42j3i3N2_4U", duracion: "04:41" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema4 = {
  id: "gen-001-2do-t1-4", modulo: "gen-001", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Redes Inalámbricas (WiFi 6/7) y Seguridad Wireless",
  introduccion: "El WiFi ya no es solo para navegar; es la red principal de muchas empresas. Con WiFi 6 y 7, la velocidad y capacidad se disparan, pero también los riesgos de seguridad.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "WiFi 7 (802.11be) puede alcanzar velocidades teóricas de hasta 46 Gbps, ¡más rápido que muchos cables de red tradicionales! Usa la banda de 6 GHz." },
  paraQueSirve: "• Diseñar redes WiFi empresariales de alto rendimiento\n• Configurar puntos de acceso y controladores\n• Implementar seguridad WPA3 y 802.1X\n• Solucionar problemas de interferencia y cobertura",
  desarrollo: {
    subtemas: [
      { titulo: "4.1 Estándares WiFi Modernos", contenido: "<ul style='padding-left:1.5rem;'><li><strong>WiFi 5 (802.11ac):</strong> Banda 5 GHz, hasta 3.5 Gbps.</li><li><strong>WiFi 6 (802.11ax):</strong> Bandas 2.4/5 GHz, OFDMA, mejor eficiencia en alta densidad.</li><li><strong>WiFi 6E:</strong> Agrega la banda de 6 GHz (menos interferencia).</li><li><strong>WiFi 7 (802.11be):</strong> 6 GHz, MLO (Multi-Link Operation), latencia ultra baja.</li></ul>" },
      { titulo: "4.2 Seguridad en Redes Wireless", contenido: "<ol style='padding-left:1.5rem;'><li><strong>WPA3:</strong> El estándar actual. Cifrado SAE, protección contra ataques de diccionario.</li><li><strong>WPA2:</strong> Aún usado, pero vulnerable a ataques KRACK si no está actualizado.</li><li><strong>802.1X / Enterprise:</strong> Autenticación por usuario (Radius/Active Directory), no solo por contraseña compartida.</li><li><strong>Redes de Invitados:</strong> VLAN separada, aislamiento de clientes, portal cautivo.</li></ol>" }
    ]
  },
  caracteristicas: [
    { titulo: "Mobilidad", explicacion: "Conectividad sin cables en movimiento." },
    { titulo: "Bandas de Frecuencia", explicacion: "2.4 GHz (alcance), 5 GHz (velocidad), 6 GHz (capacidad)." },
    { titulo: "Canales y Ancho de Banda", explicacion: "Gestión del espectro para evitar interferencias." },
    { titulo: "MIMO y MU-MIMO", explicacion: "Múltiples antenas para enviar datos a varios dispositivos a la vez." },
    { titulo: "Mesh (Malla)", explicacion: "Sistemas de múltiples nodos para cubrir grandes áreas." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Flexibilidad", explicacion: "Fácil agregar nuevos dispositivos sin cablear." },
      { titulo: "Velocidad (WiFi 6/7)", explicacion: "Rendimiento comparable a cable Gigabit." },
      { titulo: "Alta densidad", explicacion: "Soporta cientos de dispositivos por punto de acceso." },
      { titulo: "Roaming", explicacion: "Movimiento entre APs sin cortar la conexión." }
    ],
    desventajas: [
      { titulo: "Interferencias", explicacion: "Sensible a obstáculos físicos y otras redes." },
      { titulo: "Seguridad", explicacion: "Más vulnerable a escuchas si no se configura bien." },
      { titulo: "Latencia", explicacion: "Aunque mejora, el cable siempre será más estable para gaming/servidores." },
      { titulo: "Costo", explicacion: "Equipos WiFi 6/7 y controladores son costosos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Evolución del WiFi",
    columnas: ["Estándar", "Banda Principal", "Velocidad Máx (Teórica)", "Tecnología Clave"],
    filas: [
      ["WiFi 5 (ac)", "5 GHz", "3.5 Gbps", "MU-MIMO (Downlink)"],
      ["WiFi 6 (ax)", "2.4 / 5 GHz", "9.6 Gbps", "OFDMA, TWT"],
      ["WiFi 6E", "2.4 / 5 / 6 GHz", "9.6 Gbps", "Banda 6 GHz limpia"],
      ["WiFi 7 (be)", "2.4 / 5 / 6 GHz", "46 Gbps", "MLO, 320 MHz channels"]
    ]
  },
  videos: [
    { titulo: "WiFi 6 y 6E Explicados a Fondo", url: "https://www.youtube.com/watch?v=Mj1Ukp8iYxw", duracion: "05:26" },
    { titulo: "WiFi 7: La Nueva Era", url: "https://www.youtube.com/watch?v=5ZjG5qV20v0", duracion: "04:20" },
    { titulo: "Seguridad WPA3", url: "https://www.youtube.com/watch?v=SFT_6wpOUJQ", duracion: "07:37" },
    { titulo: "802.1X", url: "https://www.youtube.com/watch?v=Wv16F1LXcxc", duracion: "06:36" },
    { titulo: "Diseño de Redes WiFi Empresariales", url: "https://www.youtube.com/watch?v=fNjyLQW7cDw", duracion: "1:57:53" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema5 = {
  id: "gen-001-2do-t1-5", modulo: "gen-001", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Virtualización de Redes: VLANs y VPNs",
  introduccion: "Las VLANs permiten crear redes lógicas sobre una física, y las VPNs extienden la red de forma segura a través de Internet. Son pilares de la red moderna.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una VLAN (Virtual LAN) puede separar el tráfico de la cámara de seguridad del tráfico de los empleados, aunque estén conectados al mismo switch físico." },
  paraQueSirve: "• Segmentar redes por departamentos o funciones\n• Mejorar la seguridad y el rendimiento\n• Conectar sedes remotas de forma segura (Site-to-Site)\n• Permitir teletrabajo seguro (Remote Access VPN)",
  desarrollo: {
    subtemas: [
      { titulo: "5.1 VLANs (Virtual Local Area Networks)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Concepto:</strong> Agrupación lógica de dispositivos, independiente de su ubicación física.</li><li><strong>Beneficios:</strong> Reduce broadcasts, mejora seguridad, facilita gestión.</li><li><strong>Trunking (802.1Q):</strong> Etiqueta el tráfico para que viaje entre switches manteniendo la VLAN.</li><li><strong>Inter-VLAN Routing:</strong> Un Router o Switch L3 permite comunicación entre VLANs.</li></ul>" },
      { titulo: "5.2 VPNs (Virtual Private Networks)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Concepto:</strong> Túnel cifrado sobre una red pública (Internet).</li><li><strong>Tipos:</strong><ul><li><em>Remote Access:</em> Usuario remoto a la red corporativa (ej. OpenVPN, WireGuard).</li><li><em>Site-to-Site:</em> Conecta dos oficinas remotas como si fueran una LAN.</li></ul></li><li><strong>Protocolos:</strong> IPsec, SSL/TLS, WireGuard.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Lógica vs. Física", explicacion: "Separan el diseño lógico del cableado físico." },
    { titulo: "Seguridad", explicacion: "Aíslan tráfico sensible y cifran comunicaciones remotas." },
    { titulo: "Flexibilidad", explicacion: "Mover un usuario de departamento es cambiar su VLAN, no su cable." },
    { titulo: "Escalabilidad", explicacion: "Fácil agregar nuevas redes lógicas sin nuevo hardware." },
    { titulo: "Cifrado", explicacion: "Las VPNs protegen la confidencialidad de los datos en tránsito." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Aislamiento de tráfico", explicacion: "Mejora el rendimiento y la seguridad." },
      { titulo: "Conectividad remota", explicacion: "Permite teletrabajo y unión de sedes." },
      { titulo: "Reducción de costos", explicacion: "Las VPNs Site-to-Site reemplazan líneas arrendadas caras." },
      { titulo: "Gestión centralizada", explicacion: "Políticas de seguridad aplicadas por VLAN." }
    ],
    desventajas: [
      { titulo: "Complejidad de configuración", explicacion: "VLANs mal configuradas causan bucles o caídas." },
      { titulo: "Overhead de VPN", explicacion: "El cifrado consume CPU y puede reducir velocidad." },
      { titulo: "Punto único de fallo", explicacion: "Si el gateway VPN cae, se pierde la conexión remota." },
      { titulo: "Latencia", explicacion: "Las VPNs geográficamente lejanas añaden retraso." }
    ]
  },
  cuadroComparativo: {
    titulo: "VLAN vs. VPN",
    columnas: ["Característica", "VLAN", "VPN"],
    filas: [
      ["Alcance", "Red Local (LAN)", "Red Geográfica (WAN/Internet)"],
      ["Propósito", "Segmentar tráfico local", "Conectar redes remotas o usuarios"],
      ["Seguridad", "Aislamiento lógico", "Cifrado de datos en tránsito"],
      ["Capa OSI", "Principalmente Capa 2", "Capa 3 o superior"],
      ["Ejemplo de uso", "Separar Finanzas de Ventas", "Empleado trabajando desde casa"]
    ]
  },
  videos: [
    { titulo: "VLANs Explicadas y Configuradas", url: "https://www.youtube.com/watch?v=n8j9UcDsV2g", duracion: "07:20" },
    { titulo: "¿Cómo Funciona una VPN?", url: "https://www.youtube.com/watch?v=8EQKaVCuGaY", duracion: "03:19" },
    { titulo: "VPN Site-to-Site vs Remote Access", url: "https://www.youtube.com/watch?v=CWy3x3Wux6o", duracion: "09:07" },
    { titulo: "Trunking 802.1Q", url: "https://www.youtube.com/watch?v=rsaAiaAKCsc", duracion: "12:13" },
    { titulo: "Router on a Stick", url: "https://www.youtube.com/watch?v=pXphSVkUSxM", duracion: "10:02" },
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema6 = {
  id: "gen-001-2do-t1-6", modulo: "gen-001", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Introducción a la Nube (Cloud Computing: IaaS, PaaS, SaaS)",
  introduccion: "La nube no es más que 'las computadoras de otra persona', pero gestionadas a escala masiva. Entender los modelos de servicio es clave para la TI moderna.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Netflix no tiene sus propios servidores de video; usa AWS (Amazon Web Services). Si AWS cae, medio internet cae con él." },
  paraQueSirve: "• Elegir el modelo de nube adecuado para cada necesidad\n• Entender la responsabilidad compartida (qué protege el proveedor y qué proteges tú)\n• Migrar servicios locales a la nube\n• Reducir costos de infraestructura física (CapEx a OpEx)",
  desarrollo: {
    subtemas: [
      { titulo: "6.1 Modelos de Servicio", contenido: "<ul style='padding-left:1.5rem;'><li><strong>IaaS (Infraestructura como Servicio):</strong> Alquilas servidores, almacenamiento y red. Tú gestionas el SO y apps. (Ej. AWS EC2, Azure VMs).</li><li><strong>PaaS (Plataforma como Servicio):</strong> Alquilas el entorno para desarrollar y desplegar apps. No gestionas el SO. (Ej. Google App Engine, Heroku).</li><li><strong>SaaS (Software como Servicio):</strong> Usas la aplicación lista vía navegador. No gestionas nada. (Ej. Gmail, Office 365, Salesforce).</li></ul>" },
      { titulo: "6.2 Modelos de Despliegue", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Nube Pública:</strong> Infraestructura compartida, accesible por internet (AWS, Azure).</li><li><strong>Nube Privada:</strong> Infraestructura exclusiva para una organización (on-premise o hospedada).</li><li><strong>Nube Híbrida:</strong> Combina pública y privada, permitiendo mover cargas de trabajo entre ellas.</li><li><strong>Multi-Cloud:</strong> Usar servicios de varios proveedores (ej. AWS + Google Cloud) para evitar dependencia.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Autoservicio bajo demanda", explicacion: "Provisionar recursos sin intervención humana del proveedor." },
    { titulo: "Acceso amplio a la red", explicacion: "Disponible desde cualquier dispositivo con internet." },
    { titulo: "Agrupación de recursos (Pooling)", explicacion: "Recursos compartidos dinámicamente entre múltiples usuarios." },
    { titulo: "Rapidez y elasticidad", explicacion: "Escalar recursos hacia arriba o abajo rápidamente." },
    { titulo: "Servicio medido", explicacion: "Pagas solo por lo que usas (como la luz o el agua)." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Reducción de costos", explicacion: "No compras hardware, pagas suscripción." },
      { titulo: "Escalabilidad", explicacion: "Crece con tu negocio sin límites físicos." },
      { titulo: "Accesibilidad", explicacion: "Trabajo remoto y colaboración global." },
      { titulo: "Mantenimiento", explicacion: "El proveedor actualiza el hardware y parches base." }
    ],
    desventajas: [
      { titulo: "Dependencia de Internet", explicacion: "Sin conexión, no hay acceso a tus recursos." },
      { titulo: "Seguridad y Privacidad", explicacion: "Tus datos están en servidores de terceros." },
      { titulo: "Costos a largo plazo", explicacion: "La suscripción perpetua puede superar la compra." },
      { titulo: "Vendor Lock-in", explicacion: "Difícil migrar de un proveedor a otro." }
    ]
  },
  cuadroComparativo: {
    titulo: "Responsabilidad en la Nube",
    columnas: ["Modelo", "Tú Gestionas", "Proveedor Gestiona"],
    filas: [
      ["On-Premise (Local)", "Todo (Hardware a Datos)", "Nada"],
      ["IaaS", "Apps, Datos, SO, Redes", "Hardware, Virtualización"],
      ["PaaS", "Apps y Datos", "SO, Hardware, Redes"],
      ["SaaS", "Solo tus Datos y Configuración", "Todo lo demás"]
    ]
  },
  videos: [
    { titulo: "IaaS, PaaS, SaaS Explicados con Ejemplos", url: "https://www.youtube.com/watch?v=VR8aXePkQ5M&t=46s", duracion: "06:36" },
    { titulo: "Nube Pública vs. Privada vs. Híbrida", url: "https://www.youtube.com/watch?v=tW2Ut433Mrw", duracion: "04:00" },
    { titulo: "Modelo de Responsabilidad Compartida", url: "https://www.youtube.com/watch?v=pDaZZqVGUyw", duracion: "04:04" },
    { titulo: "Ventajas y Desventajas de la Nube", url: "https://www.youtube.com/watch?v=oZunMoDEozE", duracion: "06:57" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema7 = {
  id: "gen-001-2do-t1-7", modulo: "gen-001", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Proveedores de Servicios en la Nube (AWS, Azure, Google Cloud)",
  introduccion: "Los tres grandes (Big Three) dominan el mercado. Conocer sus servicios principales y diferencias es vital para cualquier arquitecto de soluciones.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "AWS (Amazon) tiene más del 30% del mercado mundial de nube. Microsoft Azure es el segundo, y Google Cloud (GCP) el tercero, aunque crece muy rápido en IA y datos." },
  paraQueSirve: "• Comparar ofertas de los principales proveedores\n• Seleccionar la nube adecuada según el ecosistema de la empresa\n• Conocer servicios clave: computación, almacenamiento, bases de datos\n• Aprovechar capas gratuitas para aprender",
  desarrollo: {
    subtemas: [
      { titulo: "7.1 Amazon Web Services (AWS)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Líder del mercado:</strong> El más maduro y con más servicios (más de 200).</li><li><strong>Servicios clave:</strong> EC2 (servidores), S3 (almacenamiento), RDS (bases de datos), Lambda (serverless).</li><li><strong>Fortaleza:</strong> Profundidad de servicios y ecosistema de partners.</li></ul>" },
      { titulo: "7.2 Microsoft Azure", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Integración:</strong> Perfecto si ya usas Windows Server, Active Directory, Office 365.</li><li><strong>Servicios clave:</strong> Azure VMs, Blob Storage, Azure SQL, Active Directory B2C.</li><li><strong>Fortaleza:</strong> Híbrido (conecta bien con centros de datos locales) y empresarial.</li></ul>" },
      { titulo: "7.3 Google Cloud Platform (GCP)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Innovación:</strong> Líder en Big Data, IA y Machine Learning (TensorFlow, BigQuery).</li><li><strong>Servicios clave:</strong> Compute Engine, Cloud Storage, BigQuery, Kubernetes Engine (GKE).</li><li><strong>Fortaleza:</strong> Red global de fibra óptica propia y precios competitivos.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Ecosistema", explicacion: "Cada uno tiene su propia suite de herramientas integradas." },
    { titulo: "Precios", explicacion: "Modelos complejos de pago por uso, con calculadoras online." },
    { titulo: "Certificaciones", explicacion: "Rutas claras de certificación profesional (ej. AWS Solutions Architect)." },
    { titulo: "Capa Gratuita", explicacion: "Los tres ofrecen free tiers para aprender." },
    { titulo: "Soporte", explicacion: "Niveles de soporte desde básico hasta empresarial 24/7." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Confiabilidad", explicacion: "SLA (Acuerdos de Nivel de Servicio) de hasta 99.99%." },
      { titulo: "Innovación constante", explicacion: "Nuevos servicios cada semana." },
      { titulo: "Seguridad de nivel mundial", explicacion: "Certificaciones ISO, SOC, HIPAA, etc." },
      { titulo: "Alcance global", explicacion: "Regiones y zonas de disponibilidad en todo el planeta." }
    ],
    desventajas: [
      { titulo: "Curva de aprendizaje", explicacion: "Tienen cientos de servicios, puede abrumar." },
      { titulo: "Facturación sorpresa", explicacion: "Si no monitorizas, puedes recibir facturas altas." },
      { titulo: "Soporte básico limitado", explicacion: "El soporte bueno cuesta extra." },
      { titulo: "Complejidad de IAM", explicacion: "Gestionar permisos es complejo y crítico." }
    ]
  },
  cuadroComparativo: {
    titulo: "Los Tres Grandes",
    columnas: ["Característica", "AWS", "Azure", "GCP"],
    filas: [
      ["Cuota de Mercado", "Líder (~32%)", "Segundo (~23%)", "Tercero (~10%)"],
      ["Fortaleza Principal", "Madurez y cantidad de servicios", "Integración Microsoft/Enterprise", "IA, Datos y Kubernetes"],
      ["Mejor para", "Startups y grandes empresas", "Empresas con ecosistema Microsoft", "Big Data y Machine Learning"],
      ["Computación", "EC2", "Azure VMs", "Compute Engine"],
      ["Almacenamiento", "S3", "Blob Storage", "Cloud Storage"]
    ]
  },
  videos: [
    { titulo: "AWS vs Azure vs Google Cloud: ¿Cuál Elegir?", url: "https://www.youtube.com/watch?v=oK1bdIHMCQo", duracion: "16:14" },
    { titulo: "Servicios Esenciales de AWS", url: "https://www.youtube.com/watch?v=QIMNep-nFZc", duracion: "10:35" },
    { titulo: "Introducción a Azure para Principiantes", url: "https://www.youtube.com/watch?v=dQFIvM2x-nE", duracion: "18:56" },
    { titulo: "Google Cloud: BigQuery", url: "https://www.youtube.com/watch?v=t2ajLvICKyg", duracion: "10:23" },
    { titulo: "Google Cloud: Machine Learning", url: "https://www.youtube.com/watch?v=f-Ly6qMETDY", duracion: "07:07" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema8 = {
  id: "gen-001-2do-t1-8", modulo: "gen-001", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Internet de las Cosas (IoT) y Domótica Aplicada",
  introduccion: "Miles de millones de dispositivos conectados: desde sensores industriales hasta bombillas inteligentes. El IoT está transformando cómo interactuamos con el entorno.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Se estima que para 2025 habrá más de 75 mil millones de dispositivos IoT en el mundo. ¡Eso son casi 10 dispositivos por cada humano en el planeta!" },
  paraQueSirve: "• Implementar soluciones de domótica en hogares y oficinas\n• Entender la arquitectura de un sistema IoT\n• Identificar riesgos de seguridad en dispositivos conectados\n• Diseñar redes capaces de soportar alta densidad de dispositivos",
  desarrollo: {
    subtemas: [
      { titulo: "8.1 Arquitectura IoT", contenido: "<ol style='padding-left:1.5rem;'><li><strong>Sensores/Actuadores:</strong> Recogen datos o realizan acciones (temperatura, encender luz).</li><li><strong>Conectividad:</strong> Envían datos (WiFi, Bluetooth, Zigbee, LoRaWAN, 5G).</li><li><strong>Procesamiento (Edge/Cloud):</strong> Los datos se procesan en el dispositivo (Edge) o en la nube.</li><li><strong>Aplicación/Usuario:</strong> Interfaz donde el usuario ve y controla todo (App móvil, Dashboard).</li></ol>" },
      { titulo: "8.2 Domótica y Protocolos", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Domótica:</strong> Automatización del hogar (luces, clima, seguridad).</li><li><strong>Protocolos:</strong><ul><li><em>Zigbee/Z-Wave:</em> Baja potencia, malla, ideal para sensores.</li><li><em>MQTT:</em> Ligero, para IoT industrial.</li><li><em>HomeKit/Matter:</em> Estándares de interoperabilidad.</li></ul></li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Conectividad masiva", explicacion: "Miles de dispositivos en una sola red." },
    { titulo: "Bajo consumo", explicacion: "Muchos dispositivos funcionan con baterías por años." },
    { titulo: "Datos en tiempo real", explicacion: "Monitoreo y actuación instantánea." },
    { titulo: "Interoperabilidad", explicacion: "Desafío de hacer que diferentes marcas funcionen juntas." },
    { titulo: "Automatización", explicacion: "Reglas y escenas que se ejecutan solas." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Eficiencia energética", explicacion: "Luces y clima que se apagan solos." },
      { titulo: "Seguridad", explicacion: "Cámaras y sensores de intrusión remotos." },
      { titulo: "Confort", explicacion: "Ambientes personalizados automáticamente." },
      { titulo: "Mantenimiento predictivo", explicacion: "Sensores que avisan antes de que una máquina falle." }
    ],
    desventajas: [
      { titulo: "Seguridad débil", explicacion: "Muchos IoT tienen contraseñas por defecto o sin actualizaciones." },
      { titulo: "Privacidad", explicacion: "Dispositivos que escuchan o ven constantemente." },
      { titulo: "Fragmentación", explicacion: "Demasiados protocolos y ecosistemas cerrados." },
      { titulo: "Dependencia de Internet", explicacion: "Si se cae la red, muchos dispositivos dejan de funcionar." }
    ]
  },
  cuadroComparativo: {
    titulo: "Protocolos IoT",
    columnas: ["Protocolo", "Alcance", "Consumo", "Uso Típico"],
    filas: [
      ["WiFi", "Medio (Interior)", "Alto", "Cámaras, electrodomésticos grandes"],
      ["Bluetooth/BLE", "Corto (10-100m)", "Muy Bajo", "Wearables, balizas"],
      ["Zigbee", "Medio (Malla)", "Bajo", "Sensores de hogar, bombillas"],
      ["LoRaWAN", "Largo (km)", "Muy Bajo", "Agricultura, ciudades inteligentes"],
      ["5G/NB-IoT", "Largo", "Variable", "Vehículos, industria crítica"]
    ]
  },
  videos: [
    { titulo: "IoT Explicado: Arquitectura y Casos de Uso", url: "https://www.youtube.com/watch?v=_jm5JFC3NfI", duracion: "02:42" },
    { titulo: "Domótica para Principiantes", url: "https://www.youtube.com/watch?v=HAFmpPphjqE", duracion: "14:49" },
    { titulo: "Zigbee vs WiFi", url: "https://www.youtube.com/watch?v=RjXJRwJpgnM&t=221s", duracion: "13:17" },
    { titulo: "Bluetooth para IoT", url: "https://www.youtube.com/watch?v=LqZ_dXDRr5I", duracion: "15:30" },
    { titulo: "Seguridad en IoT: Los Peligros", url: "https://www.youtube.com/watch?v=bc35Y6GuOTQ", duracion: "04:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema9 = {
  id: "gen-001-2do-t1-9", modulo: "gen-001", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Ciberseguridad Defensiva (IDS/IPS, Antivirus Empresarial)",
  introduccion: "La defensa en profundidad requiere múltiples capas. IDS/IPS, antivirus de nueva generación (NGAV) y SIEM son las herramientas del equipo azul (Blue Team).",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un IDS (Sistema de Detección de Intrusos) es como una cámara de seguridad: te avisa si algo malo pasa. Un IPS (Sistema de Prevención) es como un guardia de seguridad: te avisa Y detiene la amenaza." },
  paraQueSirve: "• Implementar sistemas de detección y prevención de intrusos\n• Gestionar antivirus centralizadamente en una empresa\n• Entender los conceptos básicos de un SIEM\n• Responder a incidentes de seguridad de forma estructurada",
  desarrollo: {
    subtemas: [
      { titulo: "9.1 IDS vs. IPS", contenido: "<ul style='padding-left:1.5rem;'><li><strong>IDS (Detección):</strong> Monitorea el tráfico, alerta sobre anomalías. Puede ser de Red (NIDS) o de Host (HIDS). Modos: Firma (conoce el ataque) y Anomalía (detecta comportamiento raro).</li><li><strong>IPS (Prevención):</strong> Se coloca 'en línea' (inline). No solo alerta, sino que bloquea activamente el tráfico malicioso.</li><li><strong>Ubicación:</strong> IDS en modo espejo (no afecta tráfico), IPS en modo puente (puede afectar si falla).</li></ul>" },
      { titulo: "9.2 Antivirus de Nueva Generación (NGAV) y EDR", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Antivirus Tradicional:</strong> Basado en firmas (busca virus conocidos).</li><li><strong>NGAV:</strong> Usa IA y comportamiento para detectar malware desconocido (zero-day).</li><li><strong>EDR (Endpoint Detection and Response):</strong> No solo previene, sino que graba toda la actividad del endpoint para investigar y responder a ataques avanzados.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Proactividad", explicacion: "Buscar amenazas antes de que causen daño." },
    { titulo: "Centralización", explicacion: "Gestión unificada desde una consola." },
    { titulo: "Automatización", explicacion: "Respuestas automáticas a amenazas conocidas." },
    { titulo: "Visibilidad", explicacion: "Ver qué está pasando en toda la red y endpoints." },
    { titulo: "Integración", explicacion: "Se conecta con firewalls y SIEMs." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Detección temprana", explicacion: "Identifica ataques en curso." },
      { titulo: "Prevención activa", explicacion: "Bloquea malware antes de que se ejecute." },
      { titulo: "Cumplimiento", explicacion: "Ayuda a cumplir normas de seguridad (ISO 27001)." },
      { titulo: "Forense", explicacion: "EDR permite investigar cómo entró el atacante." }
    ],
    desventajas: [
      { titulo: "Falsos positivos", explicacion: "Puede bloquear actividad legítima." },
      { titulo: "Costo", explicacion: "Soluciones empresariales son costosas." },
      { titulo: "Rendimiento", explicacion: "Agentes EDR pueden consumir recursos del PC." },
      { titulo: "Complejidad", explicacion: "Requiere personal capacitado para operar." }
    ]
  },
  cuadroComparativo: {
    titulo: "Evolución de la Seguridad de Endpoint",
    columnas: ["Generación", "Enfoque", "Limitación"],
    filas: [
      ["Antivirus (1ra Gen)", "Firmas de virus conocidos", "No detecta malware nuevo"],
      ["Antimalware (2da Gen)", "Comportamiento básico + Heurística", "Evasión mediante ofuscación"],
      ["NGAV (3ra Gen)", "IA y Machine Learning", "Puede tener falsos positivos"],
      ["EDR/XDR (4ta Gen)", "Detección, Investigación y Respuesta", "Requiere analistas expertos"]
    ]
  },
  videos: [
    { titulo: "IDS vs IPS: Diferencias y Configuración", url: "https://www.youtube.com/watch?v=6-asM2Bh2yE", duracion: "10:15" },
    { titulo: "¿Qué es EDR y por qué lo necesitas?", url: "https://www.youtube.com/watch?v=m6Nn2_s5Vek", duracion: "07:54" },
    { titulo: "Antivirus Tradicional vs. NGAV", url: "https://www.youtube.com/watch?v=npGez0oj0mw", duracion: "14:26" },
    { titulo: "Introducción a SIEM para Principiantes", url: "https://www.youtube.com/watch?v=xgxJUUaD3lg", duracion: "08:46" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema10 = {
  id: "gen-001-2do-t1-10", modulo: "gen-001", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Ciberseguridad Ofensiva Básica (Pentesting Conceptual y Ético)",
  introduccion: "Para defender bien, hay que pensar como un atacante. El pentesting ético simula ataques reales para encontrar vulnerabilidades antes que los criminales.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El estándar de oro en pentesting es el OSCP (Offensive Security Certified Professional). Su lema es 'Try Harder' (Inténtalo más), porque el hacking es 90% perseverancia." },
  paraQueSirve: "• Comprender las fases de un ataque cibernético\n• Conocer las herramientas básicas de pentesting (Nmap, Metasploit)\n• Entender la importancia de los informes de vulnerabilidades\n• Valorar la seguridad desde la perspectiva del atacante",
  desarrollo: {
    subtemas: [
      { titulo: "10.1 Fases del Pentesting", contenido: "<ol style='padding-left:1.5rem;'><li><strong>Reconocimiento:</strong> Recopilar información (OSINT, escaneos pasivos).</li><li><strong>Escaneo:</strong> Identificar puertos abiertos, servicios, vulnerabilidades (Nmap, Nessus).</li><li><strong>Explotación:</strong> Aprovechar la vulnerabilidad para ganar acceso (Metasploit).</li><li><strong>Mantenimiento de acceso:</strong> Instalar backdoors, escalar privilegios.</li><li><strong>Borrado de huellas:</strong> (Solo en ataques reales, en pentesting se documenta).</li><li><strong>Informe:</strong> Documento final con hallazgos y recomendaciones.</li></ol>" },
      { titulo: "10.2 Herramientas Básicas", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Nmap:</strong> El rey del escaneo de red. Descubre hosts y servicios.</li><li><strong>Metasploit:</strong> Framework de explotación. Tiene miles de exploits listos.</li><li><strong>Wireshark:</strong> Analizador de paquetes. Ve el tráfico de la red en crudo.</li><li><strong>Burp Suite:</strong> Para pentesting de aplicaciones web.</li><li><strong>Kali Linux:</strong> La distribución de Linux con todas estas herramientas preinstaladas.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Autorizado", explicacion: "Siempre con contrato y alcance definido." },
    { titulo: "Metódico", explicacion: "Sigue un proceso (OWASP, PTES)." },
    { titulo: "Creativo", explicacion: "Piensa fuera de la caja para encontrar fallos." },
    { titulo: "Documentado", explicacion: "El informe es el producto final más importante." },
    { titulo: "Ético", explicacion: "Nunca daña el sistema ni roba datos reales." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Descubre vulnerabilidades reales", explicacion: "No solo teóricas, sino explotables." },
      { titulo: "Prueba la defensa", explicacion: "Valida si tus IDS/IPS y Firewalls funcionan." },
      { titulo: "Cumplimiento", explicacion: "Requerido por muchas normas (PCI-DSS, ISO)." },
      { titulo: "Concienciación", explicacion: "Muestra a la dirección los riesgos reales." }
    ],
    desventajas: [
      { titulo: "Costo", explicacion: "Pentesters profesionales son caros." },
      { titulo: "Riesgo de interrupción", explicacion: "Un exploit mal ejecutado puede tumbar un servicio." },
      { titulo: "Instantánea en el tiempo", explicacion: "Solo prueba la seguridad en ese momento." },
      { titulo: "Falsos negativos", explicacion: "El pentester puede no encontrar algo que sí existe." }
    ]
  },
  cuadroComparativo: {
    titulo: "Caja Negra vs. Caja Blanca vs. Caja Gris",
    columnas: ["Tipo", "Conocimiento Previo", "Simula"],
    filas: [
      ["Caja Negra", "Ninguno (como un hacker externo)", "Ataque externo real"],
      ["Caja Blanca", "Total (código, redes, credenciales)", "Auditoría interna profunda"],
      ["Caja Gris", "Parcial (credenciales de usuario básico)", "Ataque de empleado o socio"]
    ]
  },
  videos: [
    { titulo: "¿Qué es el Pentesting y Cómo Empezar?", url: "https://www.youtube.com/watch?v=XZ9fy_4Eplw", duracion: "05:18" },
    { titulo: "Nmap para Principiantes: Escaneo de Redes", url: "https://www.youtube.com/watch?v=U5A3szBzne0", duracion: "18:28" },
    { titulo: "Metasploit: Tu Primer Exploit", url: "https://www.youtube.com/watch?v=KCtoBRi7HGg", duracion: "18:35" },
    { titulo: "Kali Linux: La Navaja Suiza del Hacker Ético", url: "https://www.youtube.com/watch?v=P7jvr_dnD8U", duracion: "4:13:16" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

export const temasGen001_2do_T1 = [
  tema1, tema2, tema3, tema4, tema5,
  tema6, tema7, tema8, tema9, tema10
];