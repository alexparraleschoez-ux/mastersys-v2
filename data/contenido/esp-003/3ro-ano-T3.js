/**
 * ESP-003: Redes y Conectividad
 * Nivel: 3ro BTI | Trimestre 3
 * 10 temas de Enrutamiento y Conectividad Avanzada
 */

export const temasEsp003_3ro_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: 'esp-003-3ro-t3-1', modulo: 'esp-003', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Fundamentos de Enrutamiento Dinámico: Introducción a OSPF',
    introduccion: 'Mientras el enrutamiento estático es útil para redes pequeñas, las redes empresariales requieren protocolos dinámicos que se adapten a cambios en la topología. OSPF (Open Shortest Path First) es el estándar de la industria para redes de área local y metropolitana, utilizando el algoritmo de Dijkstra para calcular la mejor ruta.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'OSPF es un protocolo de "Estado de Enlace" (Link-State). A diferencia de RIP, que solo conoce a sus vecinos, OSPF construye un mapa completo de toda la red (Base de Datos de Estado de Enlace) y calcula la ruta más corta de forma independiente.' },
    paraQueSirve: '• Comprender la diferencia entre enrutamiento estático y dinámico\n• Configurar OSPF de área única (Area 0) en routers Cisco\n• Verificar la tabla de enrutamiento y adyacencias OSPF\n• Diagnosticar problemas básicos de conectividad entre redes',
    desarrollo: {
      subtemas: [
        { titulo: '1.1 ¿Por qué Enrutamiento Dinámico?', contenido: '<p>El enrutamiento estático requiere configuración manual de cada ruta. En redes grandes, un cambio (ej. caída de un enlace) requiere actualizar manualmente todos los routers. Los protocolos dinámicos:</p><ul style="padding-left:1.5rem;"><li><strong>Descubren redes automáticamente.</strong></li><li><strong>Calculan la mejor ruta</strong> basándose en métricas (ancho de banda, saltos).</li><li><strong>Se adaptan a fallos</strong> recalculando rutas alternativas automáticamente.</li></ul>' },
        { titulo: '1.2 Protocolos de Estado de Enlace vs. Vector Distancia', contenido: '<ul style="padding-left:1.5rem;"><li><strong>Vector Distancia (ej. RIP):</strong> "Rumores de enrutamiento". Solo conoce la dirección y la distancia (saltos). Lento para converger, propenso a bucles.</li><li><strong>Estado de Enlace (ej. OSPF, IS-IS):</strong> Cada router conoce la topología completa. Envía "Hello" para descubrir vecinos y "LSA" (Link State Advertisements) para compartir información de enlaces. Convergencia rápida y sin bucles.</li></ul>' },
        { titulo: '1.3 Conceptos básicos de OSPF', contenido: '<ul style="padding-left:1.5rem;"><li><strong>Router ID (RID):</strong> Identificador único de 32 bits (ej. 1.1.1.1) para cada router OSPF.</li><li><strong>Área:</strong> Agrupación lógica de routers. El Área 0 (Backbone) es obligatoria y conecta todas las demás áreas.</li><li><strong>Costo (Cost):</strong> Métrica de OSPF. Se calcula como 10^8 / Ancho de banda del enlace. Un enlace de 100 Mbps tiene costo 1; uno de 10 Mbps tiene costo 10.</li></ul>' },
        { titulo: '1.4 Configuración básica de OSPF en Cisco IOS', contenido: '<pre style="background:#f4f4f4; padding:10px; border-radius:5px;">Router(config)# router ospf 1\nRouter(config-router)# router-id 1.1.1.1\nRouter(config-router)# network 192.168.1.0 0.0.0.255 area 0\nRouter(config-router)# network 10.0.0.0 0.0.0.3 area 0</pre><p>Nota: Se usa la <strong>wildcard mask</strong> (máscara inversa), no la máscara de subred normal.</p>' },
        { titulo: '1.5 Verificación y Troubleshooting de OSPF', contenido: '<ul style="padding-left:1.5rem;"><li><code>show ip ospf neighbor</code>: Muestra los vecinos adyacentes (debe estar en estado "FULL").</li><li><code>show ip route ospf</code>: Muestra solo las rutas aprendidas por OSPF (identificadas con "O").</li><li><code>show ip protocols</code>: Resume la configuración de enrutamiento dinámico.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Convergente', explicacion: 'Se adapta rápidamente a cambios en la red.' },
      { titulo: 'Libre de bucles', explicacion: 'Usa el algoritmo SPF (Shortest Path First) de Dijkstra.' },
      { titulo: 'Escalable', explicacion: 'Soporta redes grandes mediante el uso de áreas.' },
      { titulo: 'Estándar', explicacion: 'Protocolo abierto, funciona entre equipos de diferentes fabricantes.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Automatización', explicacion: 'No requiere configuración manual de rutas.' },
        { titulo: 'Eficiencia', explicacion: 'Elige la ruta con mayor ancho de banda.' },
        { titulo: 'Convergencia rápida', explicacion: 'Detecta y reacciona a fallos de enlace en segundos.' }
      ],
      desventajas: [
        { titulo: 'Complejidad', explicacion: 'Más difícil de configurar y entender que el enrutamiento estático.' },
        { titulo: 'Recursos', explicacion: 'Consume más CPU y RAM que RIP debido al cálculo SPF.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'OSPF vs. Enrutamiento Estático',
      columnas: ['Característica', 'OSPF (Dinámico)', 'Estático'],
      filas: [
        ['Configuración', 'Automática (anuncia redes)', 'Manual (ruta por ruta)'],
        ['Adaptación a fallos', 'Automática (recalcula ruta)', 'Manual (el administrador debe intervenir)'],
        ['Uso de recursos', 'Mayor (CPU/RAM para cálculos)', 'Mínimo'],
        ['Escalabilidad', 'Alta (ideal para redes medianas/grandes)', 'Baja (solo redes pequeñas o stub)'],
        ['Ancho de banda', 'Consume algo de ancho de banda (Hello, LSA)', 'Ninguno']
      ]
    },
    videos: [
      { titulo: 'Introducción a OSPF y concepto de Áreas', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v1_1', duracion: '16:30' },
      { titulo: 'Configuración de OSPF Área 0 en Packet Tracer', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v1_2', duracion: '18:45' },
      { titulo: 'Comandos de verificación de OSPF (show ip ospf neighbor)', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v1_3', duracion: '12:20' },
      { titulo: 'Diferencias entre protocolos de Enrutamiento', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v1_4', duracion: '14:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-003-3ro-trimestre-3-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: 'esp-003-3ro-t3-2', modulo: 'esp-003', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Conmutación Avanzada: VLANs, Trunking y Enrutamiento Inter-VLAN',
    introduccion: 'Las VLANs segmentan la red lógicamente, pero los dispositivos en diferentes VLANs no pueden comunicarse directamente. Para lograr esta comunicación, se requiere un router o un switch de Capa 3. El trunking (802.1Q) es el mecanismo que permite transportar tráfico de múltiples VLANs a través de un solo enlace.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El estándar IEEE 802.1Q inserta una etiqueta de 4 bytes en la trama Ethernet original. Esta etiqueta contiene el "VLAN ID" (12 bits), permitiendo identificar a qué VLAN pertenece la trama, y un campo de prioridad (CoS) para Calidad de Servicio (QoS).' },
    paraQueSirve: '• Configurar VLANs y puertos de acceso/trunk en switches\n• Implementar enrutamiento Inter-VLAN (Router-on-a-Stick o Switch L3)\n• Diagnosticar problemas de conectividad entre VLANs\n• Entender el etiquetado 802.1Q',
    desarrollo: {
      subtemas: [
        { titulo: '2.1 Repaso y configuración de VLANs', contenido: '<p>Las VLANs (Virtual LANs) dividen un switch físico en múltiples switches lógicos:</p><pre style="background:#f4f4f4; padding:10px; border-radius:5px;">Switch(config)# vlan 10\nSwitch(config-vlan)# name USUARIOS\nSwitch(config)# interface fa0/1\nSwitch(config-if)# switchport mode access\nSwitch(config-if)# switchport access vlan 10</pre>' },
        { titulo: '2.2 Enlaces Trunk (802.1Q)', contenido: '<p>Un enlace entre switches (o entre switch y router) debe ser Trunk para llevar tráfico de varias VLANs:</p><pre style="background:#f4f4f4; padding:10px; border-radius:5px;">Switch(config)# interface gi0/1\nSwitch(config-if)# switchport mode trunk\nSwitch(config-if)# switchport trunk allowed vlan 10,20,30</pre><p>La <strong>VLAN Nativa</strong> (por defecto VLAN 1) viaja sin etiqueta. Por seguridad, se recomienda cambiarla a una VLAN no utilizada (ej. VLAN 999).</p>' },
        { titulo: '2.3 Enrutamiento Inter-VLAN: Router-on-a-Stick', contenido: '<p>Un router con una sola interfaz física conectada al switch (en modo trunk) puede enrutar entre VLANs usando <strong>subinterfaces</strong>:</p><pre style="background:#f4f4f4; padding:10px; border-radius:5px;">Router(config)# interface gi0/0.10\nRouter(config-subif)# encapsulation dot1Q 10\nRouter(config-subif)# ip address 192.168.10.1 255.255.255.0</pre><p>Cada subinterface actúa como el Gateway por defecto de su VLAN.</p>' },
        { titulo: '2.4 Enrutamiento Inter-VLAN: Switch de Capa 3', contenido: '<p>Los switches modernos (Multilayer Switches) pueden enrutar internamente sin necesidad de un router externo, usando <strong>SVI (Switched Virtual Interfaces)</strong>:</p><pre style="background:#f4f4f4; padding:10px; border-radius:5px;">Switch(config)# ip routing\nSwitch(config)# interface vlan 10\nSwitch(config-if)# ip address 192.168.10.1 255.255.255.0</pre>' },
        { titulo: '2.5 Troubleshooting de VLANs y Trunking', contenido: '<ul style="padding-left:1.5rem;"><li><code>show vlan brief</code>: Verifica que los puertos estén en la VLAN correcta.</li><li><code>show interfaces trunk</code>: Confirma que el enlace está en modo trunk y permite las VLANs necesarias.</li><li><strong>Problema común:</strong> "VLAN Mismatch" (los extremos del trunk tienen diferentes VLANs nativas o permitidas), causando caída del enlace o tráfico no etiquetado.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Segmentado', explicacion: 'Aísla dominios de broadcast.' },
      { titulo: 'Flexible', explicacion: 'Los cambios son lógicos, no requieren recableado físico.' },
      { titulo: 'Seguro', explicacion: 'Separa tráfico de diferentes departamentos o niveles de confianza.' },
      { titulo: 'Eficiente', explicacion: 'Optimiza el uso del ancho de banda al limitar broadcasts.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Organización', explicacion: 'Agrupación lógica independiente de la ubicación física.' },
        { titulo: 'Seguridad', explicacion: 'Aislamiento de tráfico sensible.' },
        { titulo: 'Rendimiento', explicacion: 'Reducción del dominio de broadcast.' }
      ],
      desventajas: [
        { titulo: 'Complejidad', explicacion: 'Requiere planificación y configuración cuidadosa.' },
        { titulo: 'Costo', explicacion: 'Los switches de Capa 3 son más costosos que los de Capa 2.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Router-on-a-Stick vs. Switch L3',
      columnas: ['Característica', 'Router-on-a-Stick', 'Switch de Capa 3 (SVI)'],
      filas: [
        ['Hardware', 'Requiere router externo + switch', 'Todo en un solo dispositivo'],
        ['Rendimiento', 'Limitado por la interfaz física del router', 'Ruteo por hardware (wire-speed)'],
        ['Escalabilidad', 'Baja (cuello de botella en el enlace trunk)', 'Alta'],
        ['Costo', 'Menor (si ya se tiene el router)', 'Mayor (requiere switch Multilayer)'],
        ['Complejidad', 'Media (configuración de subinterfaces)', 'Baja (solo crear SVI y activar ip routing)']
      ]
    },
    videos: [
      { titulo: 'Configuración de VLANs y Trunk 802.1Q', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v2_1', duracion: '18:30' },
      { titulo: 'Enrutamiento Inter-VLAN: Router on a Stick', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v2_2', duracion: '16:45' },
      { titulo: 'Enrutamiento Inter-VLAN con Switch Layer 3', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v2_3', duracion: '14:20' },
      { titulo: 'Troubleshooting de VLANs y Trunks', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v2_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-003-3ro-trimestre-3-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: 'esp-003-3ro-t3-3', modulo: 'esp-003', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Seguridad Básica en Redes Locales (LAN)',
    introduccion: 'La seguridad no es solo un firewall en el borde de la red. Comienza en el switch de acceso. Proteger los puertos del switch contra accesos no autorizados, ataques de suplantación (spoofing) y bucles es fundamental para mantener la integridad de la red local.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Un ataque de "DHCP Starvation" puede agotar todas las direcciones IP disponibles en un servidor DHCP, impidiendo que usuarios legítimos se conecten a la red. La protección "DHCP Snooping" en switches previene esto bloqueando servidores DHCP no autorizados.' },
    paraQueSirve: '• Implementar Port Security para limitar dispositivos por puerto\n• Configurar DHCP Snooping y DAI (Dynamic ARP Inspection)\n• Proteger la red contra bucles con BPDU Guard\n• Auditar la seguridad básica de la capa de acceso',
    desarrollo: {
      subtemas: [
        { titulo: '3.1 Port Security (Seguridad de Puerto)', contenido: '<p>Permite restringir qué dispositivos (por dirección MAC) pueden conectarse a un puerto de switch:</p><pre style="background:#f4f4f4; padding:10px; border-radius:5px;">Switch(config-if)# switchport port-security\nSwitch(config-if)# switchport port-security maximum 2\nSwitch(config-if)# switchport port-security violation shutdown</pre><p>Acciones de violación: <strong>shutdown</strong> (apaga el puerto), <strong>restrict</strong> (descarta tráfico y envía alerta), <strong>protect</strong> (solo descarta tráfico).</p>' },
        { titulo: '3.2 DHCP Snooping', contenido: '<p>Previene ataques de servidores DHCP falsos (Rogue DHCP):</p><ul style="padding-left:1.5rem;"><li><strong>Puertos de Confianza (Trusted):</strong> Puertos conectados a servidores DHCP legítimos o a otros switches.</li><li><strong>Puertos No Confiables (Untrusted):</strong> Puertos de acceso a usuarios. El switch descarta cualquier mensaje DHCPOFFER que llegue por estos puertos.</li></ul>' },
        { titulo: '3.3 Dynamic ARP Inspection (DAI)', contenido: '<p>Previene ataques de envenenamiento de caché ARP (ARP Spoofing/Poisoning):</p><ul style="padding-left:1.5rem;"><li>Valida los paquetes ARP comparándolos con la base de datos de enlaces de DHCP Snooping.</li><li>Si un usuario intenta anunciar que él es el Gateway (IP del router), el switch descarta el paquete ARP si no coincide con la asignación DHCP legítima.</li></ul>' },
        { titulo: '3.4 Protección contra Bucles: BPDU Guard', contenido: '<p>El protocolo STP (Spanning Tree) previene bucles, pero un usuario podría conectar un switch no autorizado y alterar la topología:</p><ul style="padding-left:1.5rem;"><li><strong>BPDU Guard:</strong> Se habilita en puertos de acceso (PortFast). Si el puerto recibe una BPDU (indicando que se conectó otro switch), el puerto se deshabilita inmediatamente (estado err-disable) para proteger la topología.</li></ul>' },
        { titulo: '3.5 Mejores Prácticas de Seguridad en Switches', contenido: '<ul style="padding-left:1.5rem;"><li>Deshabilitar puertos no utilizados: <code>shutdown</code>.</li><li>Cambiar la VLAN nativa del trunk a una VLAN no utilizada (ej. VLAN 999).</li><li>Desactivar CDP/LLDP en puertos de acceso de usuarios.</li><li>Proteger el acceso de administración del switch (contraseñas fuertes, SSH en lugar de Telnet, AAA).</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Preventivo', explicacion: 'Bloquea ataques antes de que afecten la red.' },
      { titulo: 'Automático', explicacion: 'El switch reacciona automáticamente a violaciones.' },
      { titulo: 'Granular', explicacion: 'La seguridad se aplica puerto por puerto.' },
      { titulo: 'Esencial', explicacion: 'Primera línea de defensa en la capa de acceso.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Integridad', explicacion: 'Previene suplantación de identidad y servidores falsos.' },
        { titulo: 'Estabilidad', explicacion: 'Protege la topología contra bucles accidentales o maliciosos.' },
        { titulo: 'Control', explicacion: 'Sabe exactamente qué dispositivo está en cada puerto.' }
      ],
      desventajas: [
        { titulo: 'Administración', explicacion: 'Requiere planificación (ej. definir puertos trusted/untrusted).' },
        { titulo: 'Falsos positivos', explicacion: 'Una configuración errónea puede bloquear usuarios legítimos.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Mecanismos de Seguridad en Switches',
      columnas: ['Tecnología', 'Protege contra', 'Mecanismo de acción'],
      filas: [
        ['Port Security', 'Acceso no autorizado de dispositivos', 'Limita MACs por puerto, cierra puerto si se excede'],
        ['DHCP Snooping', 'Servidores DHCP falsos (Rogue)', 'Descarta DHCPOFFER en puertos no confiables'],
        ['DAI', 'Envenenamiento de caché ARP (Man-in-the-Middle)', 'Valida paquetes ARP contra la base de datos DHCP'],
        ['BPDU Guard', 'Bucles de capa 2 por switches no autorizados', 'Deshabilita el puerto si recibe una BPDU']
      ]
    },
    videos: [
      { titulo: 'Configuración de Port Security en Cisco', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v3_1', duracion: '14:30' },
      { titulo: 'DHCP Snooping y DAI explicados', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v3_2', duracion: '16:45' },
      { titulo: 'Protección contra bucles con BPDU Guard', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v3_3', duracion: '12:20' },
      { titulo: 'Mejores prácticas de seguridad en switches', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v3_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-003-3ro-trimestre-3-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: 'esp-003-3ro-t3-4', modulo: 'esp-003', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Redes Inalámbricas (WLAN) Avanzadas: Configuración y Troubleshooting',
    introduccion: 'El WiFi es el medio de acceso predominante para los usuarios finales. Configurar correctamente un Punto de Acceso (AP), seleccionar canales adecuados y aplicar seguridad robusta (WPA3) es esencial para garantizar una experiencia de usuario rápida y segura.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'En la banda de 2.4 GHz, solo hay 3 canales que no se superponen (1, 6 y 11). Si dos APs vecinos usan el canal 1 y 3, interferirán entre sí, degradando el rendimiento de ambos. La planificación de canales es crítica.' },
    paraQueSirve: '• Configurar Puntos de Acceso (APs) y Controladores WLAN\n• Planificar la asignación de canales y potencias de transmisión\n• Implementar seguridad WPA2/WPA3 Enterprise\n• Diagnosticar problemas comunes de cobertura e interferencia',
    desarrollo: {
      subtemas: [
        { titulo: '4.1 Componentes de una WLAN', contenido: '<ul style="padding-left:1.5rem;"><li><strong>STA (Station):</strong> El dispositivo del usuario (laptop, celular).</li><li><strong>AP (Access Point):</strong> Dispositivo que conecta las STAs a la red cableada.</li><li><strong>WLC (Wireless LAN Controller):</strong> En entornos empresariales, un controlador centralizado gestiona múltiples APs ligeros (LAPs), manejando configuración, seguridad y roaming.</li></ul>' },
        { titulo: '4.2 Bandas de Frecuencia y Canales', contenido: '<ul style="padding-left:1.5rem;"><li><strong>2.4 GHz:</strong> Mayor alcance, menor velocidad. Solo 3 canales no superpuestos (1, 6, 11). Muy propenso a interferencias (microondas, Bluetooth).</li><li><strong>5 GHz:</strong> Menor alcance, mayor velocidad. Muchos más canales no superpuestos. Menos interferencia.</li><li><strong>6 GHz (WiFi 6E/7):</strong> Espectro nuevo, ancho de banda masivo, sin interferencias heredadas.</li></ul>' },
        { titulo: '4.3 Seguridad WLAN', contenido: '<ul style="padding-left:1.5rem;"><li><strong>WPA2-Personal (PSK):</strong> Contraseña compartida. Vulnerable a ataques de diccionario si la contraseña es débil.</li><li><strong>WPA3-Personal:</strong> Usa SAE (Simultaneous Authentication of Equals), resistente a ataques de diccionario offline.</li><li><strong>WPA2/WPA3-Enterprise:</strong> Usa un servidor RADIUS (ej. FreeRADIUS, Cisco ISE) para autenticar a cada usuario individualmente con credenciales únicas (802.1X). Estándar empresarial.</li></ul>' },
        { titulo: '4.4 Troubleshooting de WLAN', contenido: '<p>Problemas comunes y soluciones:</p><ul style="padding-left:1.5rem;"><li><strong>Baja velocidad:</strong> Verificar interferencia de canales, distancia al AP, o que el cliente esté negociando en 2.4 GHz en lugar de 5 GHz.</li><li><strong>Desconexiones intermitentes:</strong> Posible problema de "Sticky Client" (el cliente se aferra a un AP lejano en lugar de hacer roaming a uno cercano). Solución: ajustar umbrales de roaming o usar bandas steering.</li><li><strong>No se conecta:</strong> Verificar contraseña, compatibilidad de seguridad (WPA2 vs WPA3), o límite de clientes en el AP.</li></ul>' },
        { titulo: '4.5 Herramientas de Diagnóstico WiFi', contenido: '<ul style="padding-left:1.5rem;"><li><strong>Analizadores de espectro:</strong> Identifican fuentes de interferencia no WiFi (ej. hornos microondas).</li><li><strong>WiFi Analyzer (Apps):</strong> Muestran los canales utilizados por APs vecinos para planificar la asignación de canales.</li><li><strong>Comandos:</strong> <code>show ap summary</code> (en WLC), <code>netsh wlan show interfaces</code> (en Windows).</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Flexible', explicacion: 'Permite movilidad y acceso desde cualquier punto.' },
      { titulo: 'Complejo', explicacion: 'Sujeto a interferencias físicas y lógicas.' },
      { titulo: 'Crítico', explicacion: 'Es el medio de acceso principal para la mayoría de usuarios.' },
      { titulo: 'Dinámico', explicacion: 'El entorno de RF cambia constantemente.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Movilidad', explicacion: 'Los usuarios no están atados a un cable.' },
        { titulo: 'Escalabilidad', explicacion: 'Fácil agregar más APs para cubrir más área.' },
        { titulo: 'Facilidad de despliegue', explicacion: 'No requiere tender cables a cada escritorio.' }
      ],
      desventajas: [
        { titulo: 'Interferencia', explicacion: 'Susceptible a obstáculos físicos y otras señales de radio.' },
        { titulo: 'Seguridad', explicacion: 'El medio es compartido y público, requiere cifrado robusto.' },
        { titulo: 'Rendimiento', explicacion: 'El ancho de banda se comparte entre todos los clientes del mismo AP.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'WPA2 vs. WPA3',
      columnas: ['Característica', 'WPA2', 'WPA3'],
      filas: [
        ['Autenticación Personal', 'PSK (Pre-Shared Key)', 'SAE (Simultaneous Authentication of Equals)'],
        ['Resistencia a diccionario', 'Vulnerable', 'Resistente (Forward Secrecy)'],
        ['Cifrado de datos', 'CCMP (AES-128)', 'GCMP-256 (más robusto)'],
        ['Adopción', 'Universal', 'En crecimiento (dispositivos modernos)']
      ]
    },
    videos: [
      { titulo: 'Planificación de canales WiFi (2.4 vs 5 GHz)', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v4_1', duracion: '16:30' },
      { titulo: 'Configuración de WPA3 y seguridad WLAN', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v4_2', duracion: '14:45' },
      { titulo: 'Troubleshooting de problemas comunes de WiFi', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v4_3', duracion: '18:20' },
      { titulo: 'Uso de herramientas de análisis de espectro WiFi', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v4_4', duracion: '12:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-003-3ro-trimestre-3-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: 'esp-003-3ro-t3-5', modulo: 'esp-003', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Servicios de Red Avanzados: DHCP, DNS y NTP en infraestructura',
    introduccion: 'Más allá de la conectividad básica, los usuarios dependen de servicios de red para funcionar correctamente. Un servidor DHCP mal configurado puede dejar a todos sin IP, un DNS lento puede hacer que "Internet parezca caído", y un NTP desincronizado puede romper la autenticación y los logs.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El protocolo NTP (Network Time Protocol) es tan crítico que muchos protocolos de seguridad (como Kerberos o la autenticación de certificados) fallan si la diferencia de hora entre el cliente y el servidor supera los 5 minutos.' },
    paraQueSirve: '• Configurar un router o switch como servidor DHCP\n• Entender la jerarquía y resolución DNS\n• Sincronizar la hora de la red con NTP\n• Diagnosticar fallos en estos servicios fundamentales',
    desarrollo: {
      subtemas: [
        { titulo: '5.1 DHCP en Routers y Switches', contenido: '<p>En redes medianas, el router o switch de Capa 3 actúa como servidor DHCP:</p><pre style="background:#f4f4f4; padding:10px; border-radius:5px;">Router(config)# ip dhcp pool USUARIOS\nRouter(dhcp-config)# network 192.168.10.0 255.255.255.0\nRouter(dhcp-config)# default-router 192.168.10.1\nRouter(dhcp-config)# dns-server 8.8.8.8\nRouter(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10</pre>' },
        { titulo: '5.2 Fundamentos de DNS (Domain Name System)', contenido: '<ul style="padding-left:1.5rem;"><li><strong>Jerarquía:</strong> Raíz (.) -> Dominios de Nivel Superior (.com, .ec) -> Dominios de segundo nivel (ejemplo.com).</li><li><strong>Tipos de registros:</strong> <strong>A</strong> (IPv4), <strong>AAAA</strong> (IPv6), <strong>CNAME</strong> (Alias), <strong>MX</strong> (Correo), <strong>NS</strong> (Servidor de nombres).</li><li><strong>Proceso de resolución:</strong> El cliente consulta al DNS recursivo, que a su vez consulta a los servidores raíz, TLD y autoritativos si no tiene la respuesta en caché.</li></ul>' },
        { titulo: '5.3 NTP (Network Time Protocol)', contenido: '<p>Mantiene todos los dispositivos de la red sincronizados:</p><pre style="background:#f4f4f4; padding:10px; border-radius:5px;">Router(config)# ntp server 192.168.100.10\nRouter(config)# clock timezone EST -5\nRouter# show ntp status</pre><p>Es crucial para la correlación de logs y la autenticación segura.</p>' },
        { titulo: '5.4 Troubleshooting de Servicios de Red', contenido: '<ul style="padding-left:1.5rem;"><li><strong>DHCP:</strong> <code>show ip dhcp binding</code> (para ver asignaciones), <code>debug ip dhcp server events</code>. Verificar que el puerto tenga la VLAN correcta y que el helper address esté configurado si el servidor está en otra VLAN.</li><li><strong>DNS:</strong> <code>nslookup</code> o <code>dig</code>. Verificar que el cliente tenga la IP del DNS correcta y que el servidor DNS pueda resolver nombres externos.</li><li><strong>NTP:</strong> <code>show ntp associations</code> para verificar si el dispositivo está sincronizado con la fuente de tiempo.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Fundamental', explicacion: 'Sin estos servicios, la red es prácticamente inutilizable.' },
      { titulo: 'Centralizado', explicacion: 'Un solo servidor puede dar servicio a toda la organización.' },
      { titulo: 'Automático', explicacion: 'DHCP y NTP operan sin intervención del usuario final.' },
      { titulo: 'Crítico', explicacion: 'Su fallo tiene un impacto inmediato y masivo.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Eficiencia', explicacion: 'Automatiza la configuración de red de los clientes.' },
        { titulo: 'Usabilidad', explicacion: 'Los usuarios solo necesitan recordar nombres, no IPs.' },
        { titulo: 'Consistencia', explicacion: 'NTP asegura que todos los eventos estén correctamente ordenados en el tiempo.' }
      ],
      desventajas: [
        { titulo: 'Punto de fallo', explicacion: 'Si el servidor DHCP o DNS cae, afecta a todos.' },
        { titulo: 'Complejidad', explicacion: 'Configurar DNS interno y zonas de búsqueda inversa requiere cuidado.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Servicios de Red Esenciales',
      columnas: ['Servicio', 'Puerto/Protocolo', 'Función Principal', 'Comando de verificación (Cisco)'],
      filas: [
        ['DHCP', 'UDP 67/68', 'Asignar IPs dinámicamente', 'show ip dhcp binding'],
        ['DNS', 'UDP/TCP 53', 'Resolver nombres a IPs', 'nslookup / dig'],
        ['NTP', 'UDP 123', 'Sincronizar relojes de la red', 'show ntp status'],
        ['HTTP/HTTPS', 'TCP 80/443', 'Servicio web y gestión de dispositivos', 'show running-config']
      ]
    },
    videos: [
      { titulo: 'Configuración de DHCP en Router Cisco', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v5_1', duracion: '14:30' },
      { titulo: 'Cómo funciona el DNS: Resolución de nombres', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v5_2', duracion: '16:45' },
      { titulo: 'Configuración y verificación de NTP', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v5_3', duracion: '12:20' },
      { titulo: 'Troubleshooting de DHCP y DNS', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v5_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-003-3ro-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: 'esp-003-3ro-t3-6', modulo: 'esp-003', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Monitoreo y Gestión de Redes: SNMP, NetFlow y Herramientas',
    introduccion: 'No se puede gestionar lo que no se mide. El monitoreo proactivo permite detectar cuellos de botella, fallos de enlaces y comportamientos anómalos antes de que los usuarios reporten una caída. SNMP y NetFlow son los pilares de la gestión de redes modernas.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'NetFlow puede revelar qué usuario o aplicación está consumiendo todo el ancho de banda (ej. descargas de BitTorrent o streaming de video en horas laborales), algo que SNMP por sí solo no puede detallar.' },
    paraQueSirve: '• Configurar SNMP en dispositivos de red\n• Entender el flujo de datos con NetFlow/IPFIX\n• Utilizar herramientas como PRTG, Zabbix o LibreNMS\n• Establecer umbrales y alertas proactivas',
    desarrollo: {
      subtemas: [
        { titulo: '6.1 SNMP (Simple Network Management Protocol)', contenido: '<p>Permite a un servidor (NMS) consultar y recibir alertas de los dispositivos de red:</p><ul style="padding-left:1.5rem;"><li><strong>MIB (Management Information Base):</strong> Base de datos de objetos que el dispositivo puede reportar.</li><li><strong>OID (Object Identifier):</strong> Identificador único de cada variable (ej. uso de CPU).</li><li><strong>Traps:</strong> Mensajes enviados proactivamente por el dispositivo al NMS cuando ocurre un evento (ej. enlace caído).</li><li><strong>Seguridad:</strong> Usar SNMPv3 con autenticación y cifrado, evitando las "community strings" en texto plano de v1/v2c.</li></ul>' },
        { titulo: '6.2 NetFlow / IPFIX', contenido: '<p>Mientras SNMP mide "cuánto" tráfico hay, NetFlow explica "quién" y "qué":</p><ul style="padding-left:1.5rem;"><li>Registra metadatos de cada flujo de tráfico: IP de origen, IP de destino, puertos, protocolo, cantidad de bytes y paquetes.</li><li>Un "colector" (ej. SolarWinds, PRTG, o herramientas open-source como ntopng) recibe estos datos y genera reportes de uso por aplicación o usuario.</li></ul>' },
        { titulo: '6.3 Herramientas de Monitoreo', contenido: '<ul style="padding-left:1.5rem;"><li><strong>Zabbix / LibreNMS:</strong> Soluciones open-source muy potentes. Requieren un servidor Linux, pero son altamente personalizables.</li><li><strong>PRTG Network Monitor:</strong> Solución comercial con interfaz amigable, gratuita hasta 100 sensores. Ideal para laboratorios y PYMES.</li><li><strong>Nagios:</strong> El clásico, muy flexible pero con una curva de aprendizaje pronunciada.</li></ul>' },
        { titulo: '6.4 Configuración de Alertas y Umbrales', contenido: '<p>El valor del monitoreo está en las alertas:</p><ul style="padding-left:1.5rem;"><li><strong>Umbrales:</strong> Configurar alertas cuando el uso de CPU supera el 80% por 5 minutos, o cuando un enlace pierde el 50% de los paquetes.</li><li><strong>Escalado:</strong> Si una alerta crítica no se atiende en 15 minutos, notificar automáticamente al supervisor.</li><li><strong>Medios:</strong> Correo electrónico, Telegram, Slack o sistemas de tickets (ServiceNow, Jira).</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Proactivo', explicacion: 'Detecta problemas antes de que causen una caída.' },
      { titulo: 'Centralizado', explicacion: 'Un solo panel de control para toda la red.' },
      { titulo: 'Histórico', explicacion: 'Permite analizar tendencias a lo largo del tiempo.' },
      { titulo: 'Automatizable', explicacion: 'Puede disparar scripts de remediación automática.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Visibilidad', explicacion: 'Conocimiento total del estado de la red.' },
        { titulo: 'Planificación', explicacion: 'Los datos históricos justifican upgrades de ancho de banda.' },
        { titulo: 'Rapidez', explicacion: 'Reduce el MTTR (Tiempo Medio de Reparación).' }
      ],
      desventajas: [
        { titulo: 'Ruido', explicacion: 'Mal configurado, puede generar cientos de alertas inútiles (fatiga de alertas).' },
        { titulo: 'Recursos', explicacion: 'El servidor de monitoreo requiere CPU, RAM y almacenamiento significativos.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'SNMP vs. NetFlow',
      columnas: ['Característica', 'SNMP', 'NetFlow / IPFIX'],
      filas: [
        ['Pregunta que responde', '¿El enlace está arriba? ¿Cuánto se usa?', '¿Quién está consumiendo el ancho de banda y con qué aplicación?'],
        ['Granularidad', 'Baja (promedios por interfaz)', 'Alta (por flujo, IP, puerto)'],
        ['Impacto en el dispositivo', 'Bajo', 'Moderado (requiere procesamiento de flujos)'],
        ['Almacenamiento', 'Bajo (valores numéricos)', 'Alto (registros detallados de cada flujo)']
      ]
    },
    videos: [
      { titulo: 'Configuración de SNMPv3 en Cisco', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v6_1', duracion: '16:30' },
      { titulo: 'Introducción a NetFlow y análisis de tráfico', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v6_2', duracion: '14:45' },
      { titulo: 'Instalación y configuración básica de Zabbix', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v6_3', duracion: '20:20' },
      { titulo: 'Cómo configurar alertas efectivas en redes', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v6_4', duracion: '12:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-003-3ro-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: 'esp-003-3ro-t3-7', modulo: 'esp-003', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Introducción a Redes Definidas por Software (SDN) y Virtualización',
    introduccion: 'La red tradicional depende de configurar cada dispositivo individualmente. SDN (Software-Defined Networking) separa el plano de control (la inteligencia) del plano de datos (el reenvío), permitiendo gestionar toda la red de forma centralizada y programable mediante software.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'En una red tradicional, si quieres cambiar una regla de seguridad, debes configurar 20 switches uno por uno. En SDN, haces el cambio una vez en el controlador central, y este lo distribuye instantáneamente a todos los switches.' },
    paraQueSirve: '• Comprender la arquitectura de separación de planos en SDN\n• Conocer los beneficios de la virtualización de funciones de red (NFV)\n• Entender el concepto de controlador centralizado\n• Prepararse para las tendencias futuras de la industria de redes',
    desarrollo: {
      subtemas: [
        { titulo: '7.1 El problema de las redes tradicionales', contenido: '<p>Las redes tradicionales son:</p><ul style="padding-left:1.5rem;"><li><strong>Descentralizadas:</strong> Cada router/switch toma sus propias decisiones de forma independiente.</li><li><strong>Complejas de gestionar:</strong> Configuración manual dispositivo por dispositivo.</li><li><strong>Rígidas:</strong> Difícil de adaptar a cambios rápidos en los requisitos del negocio.</li></ul>' },
        { titulo: '7.2 Arquitectura SDN (Software-Defined Networking)', contenido: '<p>SDN separa la red en tres capas:</p><ul style="padding-left:1.5rem;"><li><strong>Plano de Aplicación:</strong> Las aplicaciones de negocio (ej. firewall, balanceo de carga).</li><li><strong>Plano de Control:</strong> El "cerebro" centralizado (Controlador SDN, ej. Cisco DNA Center, OpenDaylight). Toma decisiones de enrutamiento y políticas.</li><li><strong>Plano de Datos (Infraestructura):</strong> Los switches y routers "tontos" que solo reenvían paquetes según las reglas que les da el controlador.</li></ul>' },
        { titulo: '7.3 Protocolos de Comunicación en SDN', contenido: '<ul style="padding-left:1.5rem;"><li><strong>Southbound API:</strong> Comunicación entre el Controlador y los dispositivos de red. El estándar más famoso es <strong>OpenFlow</strong>, aunque hoy se usan más NETCONF/YANG.</li><li><strong>Northbound API:</strong> Comunicación entre el Controlador y las aplicaciones de negocio (usualmente RESTful APIs).</li></ul>' },
        { titulo: '7.4 NFV (Network Functions Virtualization)', contenido: '<p>Complemento de SDN. Consiste en reemplazar dispositivos de red físicos dedicados (firewalls, routers, balanceadores) por software que se ejecuta en servidores estándar (x86):</p><ul style="padding-left:1.5rem;"><li><strong>Ejemplo:</strong> En lugar de comprar un firewall físico de $10,000, se instala un software de firewall (vFirewall) en una máquina virtual.</li><li><strong>Beneficio:</strong> Reducción de costos de hardware (CAPEX) y mayor agilidad para escalar.</li></ul>' },
        { titulo: '7.5 Beneficios y Casos de Uso de SDN', contenido: '<ul style="padding-left:1.5rem;"><li><strong>Automatización:</strong> Despliegue de nuevas sucursales en minutos, no días.</li><li><strong>Visibilidad global:</strong> El controlador tiene una vista completa de toda la topología y el flujo de tráfico.</li><li><strong>Seguridad dinámica:</strong> Aislar un dispositivo infectado con un solo clic en el controlador.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Centralizado', explicacion: 'El control se gestiona desde un punto único.' },
      { titulo: 'Programable', explicacion: 'La red se configura mediante APIs y software.' },
      { titulo: 'Ágil', explicacion: 'Adaptación rápida a los cambios del negocio.' },
      { titulo: 'Innovador', explicacion: 'Base de las redes modernas de centros de datos y campus.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Gestión simplificada', explicacion: 'Configuración centralizada y consistente.' },
        { titulo: 'Reducción de costos', explicacion: 'Menos dependencia de hardware propietario costoso.' },
        { titulo: 'Automatización', explicacion: 'Elimina errores humanos en la configuración repetitiva.' }
      ],
      desventajas: [
        { titulo: 'Punto de fallo', explicacion: 'Si el controlador SDN cae, la gestión de la red se detiene (aunque el reenvío puede continuar).' },
        { titulo: 'Curva de aprendizaje', explicacion: 'Requiere conocimientos de programación y redes.' },
        { titulo: 'Madurez', explicacion: 'Algunas implementaciones aún están en evolución.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Red Tradicional vs. SDN',
      columnas: ['Característica', 'Red Tradicional', 'SDN'],
      filas: [
        ['Plano de Control', 'Distribuido (en cada dispositivo)', 'Centralizado (Controlador)'],
        ['Configuración', 'Manual, dispositivo por dispositivo', 'Automática, centralizada vía software'],
        ['Flexibilidad', 'Baja (rígida)', 'Alta (programable y dinámica)'],
        ['Visibilidad', 'Limitada a cada dispositivo', 'Global y holística de toda la red'],
        ['Innovación', 'Lenta (depende del fabricante)', 'Rápida (vía aplicaciones y APIs)']
      ]
    },
    videos: [
      { titulo: 'Introducción a SDN y separación de planos', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v7_1', duracion: '16:30' },
      { titulo: '¿Qué es NFV y cómo complementa a SDN?', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v7_2', duracion: '14:45' },
      { titulo: 'Beneficios de las redes definidas por software', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v7_3', duracion: '12:20' },
      { titulo: 'Introducción a Cisco DNA Center y SD-Access', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v7_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-003-3ro-trimestre-3-tema7', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: 'esp-003-3ro-t3-8', modulo: 'esp-003', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Resolución Avanzada de Problemas de Conectividad',
    introduccion: 'El troubleshooting avanzado va más allá de un simple "ping". Requiere una metodología estructurada, el uso de herramientas de análisis de paquetes y la capacidad de interpretar logs para aislar la causa raíz de problemas complejos de conectividad.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Según estudios de la industria, más del 70% de los problemas de red reportados como "caídos" son en realidad problemas de configuración, DNS o saturación de enlaces, no fallos físicos del hardware.' },
    paraQueSirve: '• Aplicar metodologías de troubleshooting (ej. divid and conquer)\n• Utilizar Wireshark para análisis profundo de paquetes\n• Interpretar logs de dispositivos de red\n• Resolver problemas de enrutamiento, switching y servicios',
    desarrollo: {
      subtemas: [
        { titulo: '8.1 Metodologías de Troubleshooting', contenido: '<p>Enfoques estructurados para no perder tiempo:</p><ul style="padding-left:1.5rem;"><li><strong>Divide y Vencerás:</strong> Empezar por la Capa 3 (Red). Si el ping al gateway funciona, el problema no es de Capa 1 o 2. Si falla, bajar a Capa 2 (MAC, VLAN) o Capa 1 (cable).</li><li><strong>Enfoque Bottom-Up:</strong> Empezar por Capa 1 (cables, LEDs) y subir. Ideal cuando se sospecha de un fallo físico total.</li><li><strong>Enfoque Top-Down:</strong> Empezar por la aplicación (ej. el navegador web) y bajar. Útil cuando la red parece funcionar pero una app específica falla.</li></ul>' },
        { titulo: '8.2 Análisis de Paquetes con Wireshark', contenido: '<p>Cuando los comandos básicos no son suficientes, hay que ver el tráfico real:</p><ul style="padding-left:1.5rem;"><li><strong>Captura:</strong> Filtrar por dirección IP o puerto (ej. <code>ip.addr == 192.168.1.50</code>).</li><li><strong>Seguimiento de flujo:</strong> Clic derecho -> Follow -> TCP Stream para ver la conversación completa en texto.</li><li><strong>Indicadores de problema:</strong> Retransmisiones TCP (paquetes en negro/rojo), ventanas de congestión (TCP Zero Window), o paquetes ICMP "Destination Unreachable".</li></ul>' },
        { titulo: '8.3 Interpretación de Logs', contenido: '<p>Los dispositivos de red registran eventos críticos:</p><ul style="padding-left:1.5rem;"><li><strong>Syslog:</strong> Protocolo estándar para enviar logs a un servidor central (ej. servidor Linux con rsyslog o herramientas como Graylog).</li><li><strong>Niveles de severidad:</strong> 0 (Emergencia) a 7 (Debug). Para troubleshooting, revisar niveles 0 a 4 (Warnings y Errores).</li><li><strong>Ejemplo Cisco:</strong> <code>%LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down</code>.</li></ul>' },
        { titulo: '8.4 Troubleshooting de Enrutamiento', contenido: '<ul style="padding-left:1.5rem;"><li><strong>Problema:</strong> Dos redes no se comunican.</li><li><strong>Verificación:</strong> <code>show ip route</code> en cada router a lo largo del camino. Verificar que la ruta existe y que la interfaz de salida es la correcta.</li><li><strong>Causas comunes:</strong> Máscara de subred incorrecta en la configuración, interfaz apagada, o protocolo de enrutamiento (OSPF) sin adyacencia (verificar con <code>show ip ospf neighbor</code>).</li></ul>' },
        { titulo: '8.5 Documentación del Proceso', contenido: '<p>El troubleshooting no termina hasta que se documenta:</p><ul style="padding-left:1.5rem;"><li><strong>Síntoma:</strong> Descripción clara del problema reportado.</li><li><strong>Diagnóstico:</strong> Pasos realizados y hallazgos (ej. "Se encontró que el puerto 5 estaba en la VLAN incorrecta").</li><li><strong>Solución:</strong> Acción correctiva aplicada.</li><li><strong>Prevención:</strong> Recomendación para evitar que vuelva a ocurrir (ej. "Implementar auditoría de configuración de VLANs").</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Metódico', explicacion: 'Sigue un orden lógico para aislar la variable del problema.' },
      { titulo: 'Analítico', explicacion: 'Requiere interpretar datos (logs, capturas) y no solo adivinar.' },
      { titulo: 'Documentado', explicacion: 'El proceso y la solución deben quedar registrados.' },
      { titulo: 'Resolutivo', explicacion: 'El objetivo final es restaurar el servicio de forma estable.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Eficiencia', explicacion: 'Reduce drásticamente el tiempo de inactividad (MTTR).' },
        { titulo: 'Precisión', explicacion: 'Ataca la causa raíz, no solo el síntoma.' },
        { titulo: 'Aprendizaje', explicacion: 'Cada incidente documentado mejora el conocimiento del equipo.' }
      ],
      desventajas: [
        { titulo: 'Complejidad', explicacion: 'Requiere un conocimiento profundo de los protocolos.' },
        { titulo: 'Herramientas', explicacion: 'El análisis de paquetes puede generar grandes volúmenes de datos.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Enfoques de Troubleshooting',
      columnas: ['Enfoque', 'Descripción', 'Cuándo usarlo'],
      filas: [
        ['Divide y Vencerás', 'Probar la mitad de la ruta para descartar la mitad del problema', 'La mayoría de los casos, el más eficiente'],
        ['Bottom-Up', 'Empezar por Capa 1 (cables) y subir', 'Cuando se sospecha de un fallo físico total o nuevo despliegue'],
        ['Top-Down', 'Empezar por la aplicación y bajar', 'Cuando la red parece funcionar pero un servicio específico falla'],
        ['Sustitución', 'Reemplazar componentes sospechosos por otros conocidos como buenos', 'Cuando se dispone de repuestos y el tiempo es crítico']
      ]
    },
    videos: [
      { titulo: 'Metodologías de Troubleshooting de Red', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v8_1', duracion: '16:30' },
      { titulo: 'Análisis de problemas con Wireshark', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v8_2', duracion: '20:45' },
      { titulo: 'Interpretación de logs y syslog en redes', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v8_3', duracion: '14:20' },
      { titulo: 'Troubleshooting de OSPF y VLANs', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v8_4', duracion: '18:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-003-3ro-trimestre-3-tema8', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: 'esp-003-3ro-t3-9', modulo: 'esp-003', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Documentación y Reportes Técnicos de Red',
    introduccion: 'Una red no documentada es una red que no se puede mantener. La documentación técnica (diagramas, inventarios, informes de incidencias) es tan importante como la configuración de los equipos, ya que permite la escalabilidad, el troubleshooting eficiente y la transferencia de conocimiento.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los técnicos de red pasan hasta el 30% de su tiempo buscando información o intentando entender una red mal documentada. Un diagrama actualizado puede ahorrar horas de diagnóstico en una emergencia.' },
    paraQueSirve: '• Crear diagramas de red lógicos y físicos profesionales\n• Elaborar informes técnicos de incidencias y proyectos\n• Mantener un inventario actualizado de activos de red\n• Aplicar buenas prácticas de gestión de la configuración',
    desarrollo: {
      subtemas: [
        { titulo: '9.1 Tipos de Documentación de Red', contenido: '<p>Una documentación completa incluye:</p><ul style="padding-left:1.5rem;"><li><strong>Diagrama Físico:</strong> Muestra la ubicación real de los dispositivos, tipo de cableado y conexiones físicas.</li><li><strong>Diagrama Lógico:</strong> Muestra la topología lógica: VLANs, subredes, protocolos de enrutamiento y direcciones IP. Es el más útil para el troubleshooting.</li><li><strong>Inventario de Activos:</strong> Lista de dispositivos con modelo, número de serie, versión de firmware, ubicación y fecha de compra.</li><li><strong>Configuraciones:</strong> Copias de seguridad (backups) de los archivos de configuración de routers y switches.</li></ul>' },
        { titulo: '9.2 Herramientas de Diagramación', contenido: '<ul style="padding-left:1.5rem;"><li><strong>Microsoft Visio:</strong> Estándar corporativo, con stencils (plantillas) oficiales de Cisco, HP, etc.</li><li><strong>draw.io (diagrams.net):</strong> Herramienta gratuita, basada en web, con excelentes iconos de red. Ideal para estudiantes y PYMES.</li><li><strong>Lucidchart:</strong> Solución colaborativa en la nube, muy intuitiva.</li></ul>' },
        { titulo: '9.3 Elaboración de Informes Técnicos', contenido: '<p>Estructura de un informe de incidencia o proyecto:</p><ol style="padding-left:1.5rem;"><li><strong>Encabezado:</strong> Fecha, autor, destinatario, asunto.</li><li><strong>Resumen Ejecutivo:</strong> Breve descripción del problema y la solución (para gerencia).</li><li><strong>Descripción del Problema:</strong> Síntomas reportados y alcance del impacto.</li><li><strong>Diagnóstico:</strong> Pasos de investigación realizados y hallazgos (incluir capturas de pantalla o logs).</li><li><strong>Solución Aplicada:</strong> Descripción técnica de la corrección.</li><li><strong>Recomendaciones:</strong> Acciones preventivas para evitar la recurrencia.</li></ol>' },
        { titulo: '9.4 Gestión de la Configuración de Red', contenido: '<p>Prácticas para mantener el control:</p><ul style="padding-left:1.5rem;"><li><strong>Backups automáticos:</strong> Usar herramientas (ej. RANCID, Oxidized) para respaldar configuraciones diariamente.</li><li><strong>Control de cambios:</strong> Cualquier modificación debe ser planificada, probada en horario de bajo impacto y documentada.</li><li><strong>Estándares de nombrado:</strong> Convenciones claras para nombres de host (ej. SW-PISO2-01), interfaces y VLANs.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Esencial', explicacion: 'Sin documentación, el mantenimiento es caótico.' },
      { titulo: 'Dinámica', explicacion: 'Debe actualizarse con cada cambio en la red.' },
      { titulo: 'Estandarizada', explicacion: 'Sigue formatos y convenciones claras.' },
      { titulo: 'Accesible', explicacion: 'Debe estar disponible para el equipo técnico autorizado.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Eficiencia', explicacion: 'Acelera el troubleshooting y la incorporación de nuevo personal.' },
        { titulo: 'Continuidad', explicacion: 'Permite recuperar la red rápidamente tras un desastre.' },
        { titulo: 'Profesionalismo', explicacion: 'Refleja una gestión ordenada y seria.' }
      ],
      desventajas: [
        { titulo: 'Tiempo', explicacion: 'Mantenerla actualizada requiere disciplina y tiempo.' },
        { titulo: 'Obsolescencia', explicacion: 'Si no se actualiza, se vuelve obsoleta y peligrosa (da información falsa).' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Diagrama Físico vs. Lógico',
      columnas: ['Característica', 'Diagrama Físico', 'Diagrama Lógico'],
      filas: [
        ['Enfoque', 'Ubicación real, cables, racks', 'Flujo de datos, VLANs, IPs, enrutamiento'],
        ['Audiencia', 'Técnicos de campo, instaladores', 'Ingenieros de red, administradores de sistemas'],
        ['Detalle', 'Tipo de cable, puerto físico del switch', 'Subredes, protocolos, ACLs'],
        ['Actualización', 'Cuando se mueve un equipo o cable', 'Cuando se cambia una configuración lógica']
      ]
    },
    videos: [
      { titulo: 'Cómo crear diagramas de red profesionales con draw.io', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v9_1', duracion: '16:30' },
      { titulo: 'Estructura de un informe técnico de incidencias', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v9_2', duracion: '14:45' },
      { titulo: 'Mejores prácticas de documentación de redes', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v9_3', duracion: '12:20' },
      { titulo: 'Automatización de backups de configuración de red', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v9_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-003-3ro-trimestre-3-tema9', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: 'esp-003-3ro-t3-10', modulo: 'esp-003', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Proyecto Integrador: Diseño, Implementación y Troubleshooting de Red LAN/WLAN',
    introduccion: 'Este tema culmina el módulo integrando todos los conocimientos: el estudiante debe diseñar una red que cumpla con los requisitos de un caso de estudio, implementarla (física o en simulador como Packet Tracer), configurarla con VLANs, enrutamiento y seguridad, y documentar el proceso y las pruebas de funcionamiento.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'En el mundo real, un proyecto de red no termina cuando "funciona". Termina cuando está documentado, probado bajo estrés y entregado al equipo de operaciones con un plan de mantenimiento claro.' },
    paraQueSirve: '• Integrar conocimientos de direccionamiento, VLANs, enrutamiento y seguridad\n• Aplicar metodologías de implementación y pruebas\n• Elaborar documentación técnica profesional\n• Demostrar competencia para resolver problemas de conectividad de extremo a extremo',
    desarrollo: {
      subtemas: [
        { titulo: '10.1 Análisis del Caso de Estudio', contenido: '<p>El estudiante recibe un escenario (ej. "Una empresa con 1 sede y 2 sucursales, 50 usuarios, requerimiento de red de invitados y servidores") y debe:</p><ul style="padding-left:1.5rem;"><li>Identificar requerimientos técnicos (cantidad de IPs, tipos de dispositivos).</li><li>Determinar el hardware necesario (routers, switches, APs).</li><li>Definir la topología lógica y física.</li></ul>' },
        { titulo: '10.2 Diseño y Planificación', contenido: '<p>Entregables de esta fase:</p><ul style="padding-left:1.5rem;"><li><strong>Esquema de Direccionamiento IP:</strong> Tabla con VLANs, subredes, rangos utilizables y gateways (usando VLSM).</li><li><strong>Diagrama de Red:</strong> Diagrama lógico en draw.io o Visio mostrando dispositivos, enlaces y direcciones IP.</li><li><strong>Plan de Implementación:</strong> Pasos ordenados para configurar los dispositivos sin interrumpir servicios existentes (si aplica).</li></ul>' },
        { titulo: '10.3 Implementación y Configuración', contenido: '<p>Ejecución en simulador (Packet Tracer) o laboratorio físico:</p><ul style="padding-left:1.5rem;"><li>Configuración básica de dispositivos (hostnames, contraseñas, SSH).</li><li>Creación de VLANs y asignación de puertos.</li><li>Configuración de enlaces Trunk y Enrutamiento Inter-VLAN.</li><li>Implementación de servicios (DHCP, NTP) y seguridad básica (Port Security, contraseñas).</li></ul>' },
        { titulo: '10.4 Pruebas y Validación', contenido: '<p>No basta con que "no dé error". Se debe probar la funcionalidad:</p><ul style="padding-left:1.5rem;"><li><strong>Pruebas de conectividad:</strong> Ping y traceroute entre diferentes VLANs y hacia el exterior.</li><li><strong>Pruebas de servicios:</strong> Verificar que un cliente recibe IP por DHCP y puede resolver nombres DNS.</li><li><strong>Pruebas de seguridad:</strong> Intentar conectar un dispositivo no autorizado a un puerto y verificar que Port Security lo bloquee.</li></ul>' },
        { titulo: '10.5 Documentación Final y Presentación', contenido: '<p>El proyecto se cierra con un informe profesional que incluye:</p><ul style="padding-left:1.5rem;"><li>Resumen ejecutivo del proyecto.</li><li>Diagramas actualizados (As-Built).</li><li>Evidencias de las pruebas (capturas de pantalla de pings exitosos, tablas de enrutamiento, etc.).</li><li>Recomendaciones de mantenimiento preventivo y correctivo para el futuro.</li><li>Presentación oral defendiendo las decisiones de diseño tomadas.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Integrador', explicacion: 'Combina todos los temas del módulo.' },
      { titulo: 'Práctico', explicacion: 'Se basa en la implementación real o simulada.' },
      { titulo: 'Profesional', explicacion: 'Exige estándares de documentación y presentación.' },
      { titulo: 'Evaluativo', explicacion: 'Demuestra la competencia adquirida por el estudiante.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Experiencia real', explicacion: 'Simula el flujo de trabajo de un ingeniero de redes junior.' },
        { titulo: 'Portafolio', explicacion: 'El proyecto final puede ser mostrado a futuros empleadores.' },
        { titulo: 'Confianza', explicacion: 'Valida la capacidad del estudiante para resolver problemas complejos.' }
      ],
      desventajas: [
        { titulo: 'Complejidad', explicacion: 'Requiere coordinar múltiples tecnologías simultáneamente.' },
        { titulo: 'Tiempo', explicacion: 'Un proyecto bien hecho requiere dedicación y planificación.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Criterios de Evaluación del Proyecto',
      columnas: ['Criterio', 'Peso', 'Excelente', 'Aceptable', 'Deficiente'],
      filas: [
        ['Diseño y Direccionamiento', '25%', 'VLSM perfecto, sin desperdicio', 'Algunos errores menores de cálculo', 'Solapamientos o desperdicio masivo de IPs'],
        ['Implementación', '30%', 'Configuración completa, funcional y segura', 'Funciona pero con errores de seguridad o servicios', 'No funcional o incompleto'],
        ['Documentación', '25%', 'Diagramas claros, informe profesional y evidencias', 'Documentación básica, faltan evidencias', 'Documentación desordenada o inexistente'],
        ['Presentación', '20%', 'Defensa clara, domina el tema y responde preguntas', 'Explicación básica, algunas dudas', 'No puede justificar sus propias configuraciones']
      ]
    },
    videos: [
      { titulo: 'Cómo abordar un proyecto de redes de principio a fin', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v10_1', duracion: '20:30' },
      { titulo: 'Creación de un informe técnico profesional', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v10_2', duracion: '16:45' },
      { titulo: 'Pruebas de conectividad y validación en Packet Tracer', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v10_3', duracion: '18:20' },
      { titulo: 'Consejos para la presentación de proyectos técnicos', url: 'https://www.youtube.com/watch?v=esp003_3ro_t3_v10_4', duracion: '14:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-003-3ro-trimestre-3-tema10', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];