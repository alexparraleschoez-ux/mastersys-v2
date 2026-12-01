/**
 * CONTENIDO: GEN-001 | 1ERO BTI | TRIMESTRE 2
 * Módulo: Fundamentos de las TIC
 * Total: 10 Temas - Redes y Servicios Digitales
 */

// ═══════════════════════════════════════════════════════
// TEMA 1: Introducción a las Redes de Computadoras
// ═══════════════════════════════════════════════════════
const tema1 = {
  id: "gen-001-t2-t1",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Introducción a las Redes de Computadoras",
  introduccion: `Una red de computadoras es un conjunto de dispositivos interconectados que comparten recursos e información. Desde la red doméstica de tu casa hasta internet global, las redes son la columna vertebral de la comunicación moderna.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "ARPANET, la precursora de internet, fue creada en 1969 por el Departamento de Defensa de EE.UU. Solo conectaba 4 computadoras universitarias. Hoy internet conecta más de 5,000 millones de dispositivos."
  },
  paraQueSirve: `• Comprender cómo funcionan las redes que usas diariamente.
• Diagnosticar problemas básicos de conectividad.
• Configurar redes domésticas pequeñas.
• Fundamento para estudiar redes avanzadas.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "1.1 ¿Qué es una Red de Computadoras?",
        contenido: `<p>Una red de computadoras es un sistema de comunicación que permite a dos o más dispositivos compartir información y recursos.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Dispositivos:</strong> Computadoras, smartphones, impresoras, routers.</li>
            <li><strong>Medios de transmisión:</strong> Cables (Ethernet, fibra óptica) o inalámbricos (WiFi, Bluetooth).</li>
            <li><strong>Protocolos:</strong> Reglas que governan la comunicación (TCP/IP).</li>
          </ul>`
      },
      {
        titulo: "1.2 Componentes de una Red",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Nodos:</strong> Dispositivos conectados (PC, impresora, servidor).</li>
            <li><strong>Medios de transmisión:</strong> Cables o señales inalámbricas.</li>
            <li><strong>Dispositivos de interconexión:</strong> Router, switch, hub.</li>
            <li><strong>Protocolos:</strong> Reglas de comunicación (TCP/IP, HTTP).</li>
            <li><strong>Software de red:</strong> Sistemas operativos de red, drivers.</li>
          </ol>`
      },
      {
        titulo: "1.3 Tipos de Redes según su Alcance",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>PAN (Personal Area Network):</strong> Red personal (Bluetooth, ~10m).</li>
            <li><strong>LAN (Local Area Network):</strong> Red local (oficina, casa, ~100m).</li>
            <li><strong>MAN (Metropolitan Area Network):</strong> Red metropolitana (ciudad, ~50km).</li>
            <li><strong>WAN (Wide Area Network):</strong> Red de área amplia (país, continente).</li>
            <li><strong>Internet:</strong> La WAN más grande del mundo.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Compartición de recursos", explicacion: "Permite compartir impresoras, archivos y conexión a internet entre varios dispositivos." },
    { titulo: "Comunicación rápida", explicacion: "Los datos viajan a velocidades de hasta 10 Gbps en redes modernas." },
    { titulo: "Escalabilidad", explicacion: "Se pueden agregar más dispositivos según las necesidades." },
    { titulo: "Centralización de datos", explicacion: "Los servidores almacenan información de forma centralizada y segura." },
    { titulo: "Colaboración", explicacion: "Múltiples usuarios pueden trabajar en los mismos documentos simultáneamente." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Eficiencia en el trabajo", explicacion: "Compartir recursos reduce costos y tiempo." },
      { titulo: "Comunicación instantánea", explicacion: "Email, mensajería y videollamadas en tiempo real." },
      { titulo: "Acceso remoto a información", explicacion: "Trabajar desde cualquier lugar con conexión." },
      { titulo: "Respaldo centralizado", explicacion: "Backups automáticos en servidores." }
    ],
    desventajas: [
      { titulo: "Dependencia de la conectividad", explicacion: "Si la red cae, todo el trabajo se detiene." },
      { titulo: "Riesgos de seguridad", explicacion: "Hackers pueden acceder a datos sensibles." },
      { titulo: "Costo de implementación", explicacion: "Equipos de red de calidad son costosos." },
      { titulo: "Mantenimiento técnico", explicacion: "Requiere personal especializado." }
    ]
  },
  cuadroComparativo: {
    titulo: "Tipos de Redes según Alcance",
    columnas: ["Tipo", "Alcance", "Velocidad", "Ejemplo"],
    filas: [
      ["PAN", "~10 metros", "Hasta 3 Mbps", "Bluetooth entre celular y audífonos"],
      ["LAN", "~100 metros", "Hasta 10 Gbps", "Red de una oficina"],
      ["MAN", "~50 km", "Hasta 1 Gbps", "Red de una ciudad (cable TV)"],
      ["WAN", "~Miles de km", "Variable", "Internet global"],
      ["WLAN","~100 metros", "Hasta 9.6 Gbps", "WiFi doméstico"]
    ]
  },
  videos: [
    { titulo: "¿Qué es una Red de Computadoras?", url: "https://www.youtube.com/watch?v=ejemplo_r2_t1_v1", duracion: "08:30" },
    { titulo: "Componentes de una Red Explicados", url: "https://www.youtube.com/watch?v=ejemplo_r2_t1_v2", duracion: "12:15" },
    { titulo: "Tipos de Redes: LAN, MAN, WAN", url: "https://www.youtube.com/watch?v=ejemplo_r2_t1_v3", duracion: "10:45" },
    { titulo: "Cómo Funciona Internet", url: "https://www.youtube.com/watch?v=ejemplo_r2_t1_v4", duracion: "14:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 2: Tipos de Redes (LAN, MAN, WAN)
// ═══════════════════════════════════════════════════════
const tema2 = {
  id: "gen-001-t2-t2",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Tipos de Redes: LAN, MAN y WAN",
  introduccion: `Las redes se clasifican según su alcance geográfico. Conocer estas diferencias es fundamental para diseñar, implementar y administrar redes eficientes según las necesidades de cada organización.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "La red LAN más grande del mundo está en el campus de la Universidad de Cambridge, conectando más de 30,000 dispositivos en un solo edificio."
  },
  paraQueSirve: `• Seleccionar el tipo de red adecuado para cada situación.
• Diseñar infraestructuras de red escalables.
• Comprender las limitaciones de cada tipo de red.
• Optimizar el rendimiento de la red.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "2.1 LAN (Local Area Network)",
        contenido: `<p>Red de área local que conecta dispositivos en un espacio reducido (casa, oficina, edificio).</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Alcance:</strong> Hasta 100-200 metros.</li>
            <li><strong>Velocidad:</strong> 100 Mbps a 10 Gbps.</li>
            <li><strong>Medio:</strong> Cable Ethernet o WiFi.</li>
            <li><strong>Administración:</strong> Privada, por el propietario.</li>
            <li><strong>Ejemplo:</strong> Red de una oficina con 20 computadoras.</li>
          </ul>`
      },
      {
        titulo: "2.2 MAN (Metropolitan Area Network)",
        contenido: `<p>Red de área metropolitana que conecta varias LANs en una ciudad.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Alcance:</strong> Hasta 50-100 km.</li>
            <li><strong>Velocidad:</strong> 100 Mbps a 1 Gbps.</li>
            <li><strong>Medio:</strong> Fibra óptica principalmente.</li>
            <li><strong>Administración:</strong> Empresas de telecomunicaciones o gobiernos.</li>
            <li><strong>Ejemplo:</strong> Red de cable TV de una ciudad.</li>
          </ul>`
      },
      {
        titulo: "2.3 WAN (Wide Area Network)",
        contenido: `<p>Red de área amplia que conecta redes en diferentes países o continentes.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Alcance:</strong> Miles de kilómetros.</li>
            <li><strong>Velocidad:</strong> Variable (depende del proveedor).</li>
            <li><strong>Medio:</strong> Fibra óptica submarina, satélites.</li>
            <li><strong>Administración:</strong> Múltiples proveedores (ISPs).</li>
            <li><strong>Ejemplo:</strong> Internet, red de una empresa multinacional.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "LAN es de alta velocidad", explicacion: "Al ser corta distancia, permite velocidades muy altas." },
    { titulo: "MAN conecta ciudades", explicacion: "Ideal para gobiernos y empresas con sedes en una misma ciudad." },
    { titulo: "WAN tiene mayor latencia", explicacion: "La distancia hace que los datos tarden más en llegar." },
    { titulo: "Cada tipo tiene costos diferentes", explicacion: "LAN es barata, WAN es muy costosa." },
    { titulo: "Se pueden combinar", explicacion: "Una WAN puede conectar múltiples LANs y MANs." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "LAN: Bajo costo", explicacion: "Fácil y económica de implementar." },
      { titulo: "MAN: Cobertura urbana", explicacion: "Conecta toda una ciudad eficientemente." },
      { titulo: "WAN: Alcance global", explicacion: "Permite comunicación mundial." },
      { titulo: "Escalabilidad", explicacion: "Se pueden expandir según necesidades." }
    ],
    desventajas: [
      { titulo: "LAN: Alcance limitado", explicacion: "Solo funciona en espacios reducidos." },
      { titulo: "MAN: Costo medio-alto", explicacion: "Requiere infraestructura de fibra óptica." },
      { titulo: "WAN: Alta latencia", explicacion: "La distancia genera retrasos." },
      { titulo: "WAN: Compleja administración", explicacion: "Requiere expertos en redes." }
    ]
  },
  cuadroComparativo: {
    titulo: "Comparación LAN vs MAN vs WAN",
    columnas: ["Característica", "LAN", "MAN", "WAN"],
    filas: [
      ["Alcance", "100-200m", "50-100km", "Miles de km"],
      ["Velocidad", "Hasta 10 Gbps", "Hasta 1 Gbps", "Variable"],
      ["Costo", "Bajo", "Medio", "Alto"],
      ["Administración", "Privada", "Mixta", "Múltiples ISPs"],
      ["Ejemplo", "Red de oficina", "Cable TV ciudad", "Internet"]
    ]
  },
  videos: [
    { titulo: "LAN, MAN, WAN Explicados", url: "https://www.youtube.com/watch?v=ejemplo_r2_t2_v1", duracion: "09:15" },
    { titulo: "Diseñando una Red LAN", url: "https://www.youtube.com/watch?v=ejemplo_r2_t2_v2", duracion: "15:30" },
    { titulo: "Redes MAN en Ciudades Inteligentes", url: "https://www.youtube.com/watch?v=ejemplo_r2_t2_v3", duracion: "11:45" },
    { titulo: "Cómo Funciona una WAN Global", url: "https://www.youtube.com/watch?v=ejemplo_r2_t2_v4", duracion: "13:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 3: Topologías de Red
// ═══════════════════════════════════════════════════════
const tema3 = {
  id: "gen-001-t2-t3",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Topologías de Red",
  introduccion: `La topología de red define cómo se conectan físicamente los dispositivos entre sí. Cada topología tiene ventajas y desventajas que la hacen adecuada para diferentes escenarios.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "La topología de estrella es la más usada en redes modernas porque si un cable falla, solo afecta a un dispositivo, no a toda la red."
  },
  paraQueSirve: `• Diseñar redes eficientes según el espacio y presupuesto.
• Diagnosticar fallas de conectividad.
• Seleccionar la topología adecuada para cada proyecto.
• Comprender cómo viajan los datos en una red.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "3.1 Topología de Bus",
        contenido: `<p>Todos los dispositivos se conectan a un único cable central (bus).</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Ventaja:</strong> Fácil de instalar, económico.</li>
            <li><strong>Desventaja:</strong> Si el cable central falla, toda la red cae.</li>
            <li><strong>Uso:</strong> Redes pequeñas antiguas (obsoleta).</li>
          </ul>`
      },
      {
        titulo: "3.2 Topología de Estrella",
        contenido: `<p>Todos los dispositivos se conectan a un punto central (switch o hub).</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Ventaja:</strong> Falla de un cable solo afecta un dispositivo.</li>
            <li><strong>Desventaja:</strong> Si el switch central falla, toda la red cae.</li>
            <li><strong>Uso:</strong> La más usada en redes LAN modernas.</li>
          </ul>`
      },
      {
        titulo: "3.3 Topología de Anillo",
        contenido: `<p>Cada dispositivo se conecta a otros dos formando un círculo.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Ventaja:</strong> Tráfico ordenado, sin colisiones.</li>
            <li><strong>Desventaja:</strong> Si un dispositivo falla, el anillo se rompe.</li>
            <li><strong>Uso:</strong> Redes Token Ring (poco común hoy).</li>
          </ul>`
      },
      {
        titulo: "3.4 Topología de Malla",
        contenido: `<p>Cada dispositivo se conecta a todos los demás (malla completa) o a varios (malla parcial).</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Ventaja:</strong> Máxima redundancia y confiabilidad.</li>
            <li><strong>Desventaja:</strong> Muy costosa y compleja de cablear.</li>
            <li><strong>Uso:</strong> Internet, redes militares, centros de datos.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "La estrella es la más popular", explicacion: "Usada en el 90% de las redes LAN modernas." },
    { titulo: "La malla es la más confiable", explicacion: "Tiene múltiples rutas para los datos." },
    { titulo: "El bus es obsoleta", explicacion: "Casi no se usa en redes nuevas." },
    { titulo: "El anillo es poco común", explicacion: "Solo en redes especializadas." },
    { titulo: "Se pueden combinar topologías", explicacion: "Las redes reales suelen ser híbridas." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Estrella: Fácil diagnóstico", explicacion: "Problemas se aíslan fácilmente." },
      { titulo: "Malla: Alta confiabilidad", explicacion: "Rutas alternativas ante fallas." },
      { titulo: "Bus: Económica", explicacion: "Poco cable necesario." },
      { titulo: "Anillo: Tráfico ordenado", explicacion: "Sin colisiones de datos." }
    ],
    desventajas: [
      { titulo: "Estrella: Punto único de falla", explicacion: "El switch central es crítico." },
      { titulo: "Malla: Muy costosa", explicacion: "Requiere mucho cable y puertos." },
      { titulo: "Bus: Poco confiable", explicacion: "Cable central es punto de falla." },
      { titulo: "Anillo: Difícil de expandir", explicacion: "Agregar dispositivos rompe el anillo." }
    ]
  },
  cuadroComparativo: {
    titulo: "Comparación de Topologías",
    columnas: ["Topología", "Costo", "Confiabilidad", "Escalabilidad", "Uso Actual"],
    filas: [
      ["Bus", "Muy bajo", "Baja", "Baja", "Obsoleta"],
      ["Estrella", "Medio", "Alta", "Alta", "Muy usada"],
      ["Anillo", "Medio", "Media", "Baja", "Poco usada"],
      ["Malla", "Muy alto", "Muy alta", "Media", "Redes críticas"],
      ["Árbol", "Alto", "Alta", "Muy alta", "Empresas grandes"]
    ]
  },
  videos: [
    { titulo: "Topologías de Red Explicadas", url: "https://www.youtube.com/watch?v=ejemplo_r2_t3_v1", duracion: "11:20" },
    { titulo: "Topología de Estrella en la Práctica", url: "https://www.youtube.com/watch?v=ejemplo_r2_t3_v2", duracion: "08:45" },
    { titulo: "Redes en Malla: Cómo Funcionan", url: "https://www.youtube.com/watch?v=ejemplo_r2_t3_v3", duracion: "13:10" },
    { titulo: "Diseñando tu Primera Red", url: "https://www.youtube.com/watch?v=ejemplo_r2_t3_v4", duracion: "16:30" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 4: Protocolos de Comunicación (TCP/IP)
// ═══════════════════════════════════════════════════════
const tema4 = {
  id: "gen-001-t2-t4",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Protocolos de Comunicación: TCP/IP",
  introduccion: `Los protocolos son las reglas que permiten que los dispositivos se comuniquen en una red. TCP/IP es el conjunto de protocolos fundamental de internet, sin el cual la comunicación global sería imposible.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "TCP/IP fue desarrollado en 1974 por Vinton Cerf y Bob Kahn, considerados los 'Padres de Internet'. Recibieron el Premio Turing en 2004 por este trabajo."
  },
  paraQueSirve: `• Comprender cómo viajan los datos por internet.
• Configurar direcciones IP en dispositivos.
• Diagnosticar problemas de conectividad.
• Fundamento para certificaciones en redes (CCNA).`,
  desarrollo: {
    subtemas: [
      {
        titulo: "4.1 ¿Qué es un Protocolo?",
        contenido: `<p>Un protocolo es un conjunto de reglas que definen cómo se comunican los dispositivos en una red.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Sintaxis:</strong> Formato de los datos.</li>
            <li><strong>Semántica:</strong> Significado de los datos.</li>
            <li><strong>Temporización:</strong> Cuándo y a qué velocidad enviar.</li>
          </ul>`
      },
      {
        titulo: "4.2 El Modelo TCP/IP",
        contenido: `<p>TCP/IP tiene 4 capas:</p>
          <ol style="padding-left: 1.5rem;">
            <li><strong>Capa de Aplicación:</strong> HTTP, FTP, SMTP, DNS.</li>
            <li><strong>Capa de Transporte:</strong> TCP (confiable), UDP (rápido).</li>
            <li><strong>Capa de Internet:</strong> IP (direccionamiento y ruteo).</li>
            <li><strong>Capa de Acceso a Red:</strong> Ethernet, WiFi, fibra óptica.</li>
          </ol>`
      },
      {
        titulo: "4.3 Direcciones IP",
        contenido: `<p>Cada dispositivo en una red tiene una dirección IP única:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>IPv4:</strong> 4 números (ej: 192.168.1.1). 4,300 millones de direcciones.</li>
            <li><strong>IPv6:</strong> 8 grupos hexadecimales. 340 sextillones de direcciones.</li>
            <li><strong>IP Pública:</strong> Identifica tu red en internet.</li>
            <li><strong>IP Privada:</strong> Identifica dispositivos dentro de tu red local.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "TCP es confiable", explicacion: "Garantiza que los datos lleguen completos y en orden." },
    { titulo: "UDP es rápido", explicacion: "No garantiza entrega, pero es ideal para video y voz." },
    { titulo: "IP direcciona dispositivos", explicacion: "Cada equipo tiene una dirección única." },
    { titulo: "HTTP es para web", explicacion: "Protocolo que usan los navegadores." },
    { titulo: "DNS traduce nombres", explicacion: "Convierte www.google.com en una IP numérica." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "TCP: Entrega garantizada", explicacion: "Ideal para archivos, emails, páginas web." },
      { titulo: "UDP: Baja latencia", explicacion: "Perfecto para streaming y videollamadas." },
      { titulo: "IP: Direccionamiento universal", explicacion: "Cualquier dispositivo puede ser ubicado." },
      { titulo: "DNS: Fácil de usar", explicacion: "No necesitamos memorizar números IP." }
    ],
    desventajas: [
      { titulo: "TCP: Más lento", explicacion: "La verificación agrega overhead." },
      { titulo: "UDP: No confiable", explicacion: "Puede perder paquetes de datos." },
      { titulo: "IPv4: Direcciones agotadas", explicacion: "Ya no hay suficientes IPs IPv4." },
      { titulo: "IPv6: Complejo de implementar", explicacion: "Requiere actualización de equipos." }
    ]
  },
  cuadroComparativo: {
    titulo: "TCP vs UDP",
    columnas: ["Característica", "TCP", "UDP"],
    filas: [
      ["Confiabilidad", "Alta (garantiza entrega)", "Baja (no garantiza)"],
      ["Velocidad", "Más lento", "Más rápido"],
      ["Orden de datos", "Mantiene el orden", "No garantiza orden"],
      ["Uso típico", "Web, email, archivos", "Video, voz, juegos"],
      ["Overhead", "Alto", "Bajo"]
    ]
  },
  videos: [
    { titulo: "TCP/IP Explicado Fácil", url: "https://www.youtube.com/watch?v=ejemplo_r2_t4_v1", duracion: "12:40" },
    { titulo: "¿Cómo Funciona una Dirección IP?", url: "https://www.youtube.com/watch?v=ejemplo_r2_t4_v2", duracion: "09:25" },
    { titulo: "DNS: El Teléfono de Internet", url: "https://www.youtube.com/watch?v=ejemplo_r2_t4_v3", duracion: "07:50" },
    { titulo: "IPv4 vs IPv6: Diferencias", url: "https://www.youtube.com/watch?v=ejemplo_r2_t4_v4", duracion: "11:15" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 5: Medios de Transmisión
// ═══════════════════════════════════════════════════════
const tema5 = {
  id: "gen-001-t2-t5",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Medios de Transmisión: Cableados e Inalámbricos",
  introduccion: `Los medios de transmisión son los canales físicos o inalámbricos por donde viajan los datos en una red. La elección del medio adecuado determina la velocidad, distancia y confiabilidad de la comunicación.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Un cable de fibra óptica del grosor de un cabello humano puede transmitir 10 terabits por segundo, equivalente a 1.25 terabytes por segundo. ¡Podrías descargar 1,000 películas HD en un segundo!"
  },
  paraQueSirve: `• Seleccionar el medio de transmisión adecuado.
• Instalar cableado de red correctamente.
• Configurar redes inalámbricas seguras.
• Diagnosticar problemas de conectividad física.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "5.1 Medios Guiados (Cableados)",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Cable de Par Trenzado (UTP):</strong> El más común en LAN. Categorías: Cat5e (1 Gbps), Cat6 (10 Gbps), Cat7 (100 Gbps).</li>
            <li><strong>Cable Coaxial:</strong> Usado en TV por cable y redes antiguas. Buen aislamiento.</li>
            <li><strong>Fibra Óptica:</strong> Transmite luz. Velocidades de hasta 100 Gbps. Inmune a interferencias.</li>
          </ol>`
      },
      {
        titulo: "5.2 Medios No Guiados (Inalámbricos)",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>WiFi (IEEE 802.11):</strong> Estándares: b (11 Mbps), g (54 Mbps), n (600 Mbps), ac (3.5 Gbps), ax (9.6 Gbps).</li>
            <li><strong>Bluetooth:</strong> Corto alcance (~10m), baja energía. Para periféricos.</li>
            <li><strong>Infrarrojo:</strong> Línea de vista requerida. Usado en controles remotos.</li>
            <li><strong>Microondas:</strong> Larga distancia, requiere antenas alineadas.</li>
            <li><strong>Satélite:</strong> Cobertura global, alta latencia (~600ms).</li>
          </ul>`
      },
      {
        titulo: "5.3 ¿Cuándo Usar Cada Medio?",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>UTP:</strong> Redes LAN económicas, distancias cortas (&lt;100m).</li>
            <li><strong>Fibra óptica:</strong> Backbones de red, largas distancias, alta velocidad.</li>
            <li><strong>WiFi:</strong> Movilidad, dispositivos móviles, hogares.</li>
            <li><strong>Microondas/Satélite:</strong> Zonas rurales, comunicaciones de emergencia.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "UTP es económico", explicacion: "El cable de red más usado y accesible." },
    { titulo: "Fibra óptica es rápida", explicacion: "La tecnología más veloz disponible comercialmente." },
    { titulo: "WiFi ofrece movilidad", explicacion: "Sin cables, ideal para dispositivos móviles." },
    { titulo: "Bluetooth es de bajo consumo", explicacion: "Perfecto para dispositivos con batería." },
    { titulo: "Satélite tiene alta latencia", explicacion: "La distancia causa retrasos en la comunicación." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "UTP: Fácil instalación", explicacion: "Se conecta con conectores RJ45 simples." },
      { titulo: "Fibra: Inmune a interferencias", explicacion: "No le afecta electricidad ni magnetismo." },
      { titulo: "WiFi: Movilidad total", explicacion: "Conecta dispositivos en movimiento." },
      { titulo: "Satélite: Cobertura global", explicacion: "Llega a cualquier lugar del planeta." }
    ],
    desventajas: [
      { titulo: "UTP: Distancia limitada", explicacion: "Máximo 100 metros sin repetidor." },
      { titulo: "Fibra: Costosa", explicacion: "Equipos y instalación son caros." },
      { titulo: "WiFi: Interferencias", explicacion: "Otras redes y dispositivos afectan la señal." },
      { titulo: "Satélite: Alta latencia", explicacion: "No apto para gaming o videollamadas." }
    ]
  },
  cuadroComparativo: {
    titulo: "Comparación de Medios de Transmisión",
    columnas: ["Medio", "Velocidad Máx", "Distancia Máx", "Costo", "Uso Típico"],
    filas: [
      ["UTP Cat6", "10 Gbps", "100m", "Bajo", "Redes LAN"],
      ["Fibra Óptica", "100 Gbps", "100km", "Alto", "Backbones"],
      ["WiFi 6", "9.6 Gbps", "50m", "Medio", "Hogares/Oficinas"],
      ["Bluetooth 5", "2 Mbps", "240m", "Muy bajo", "Periféricos"],
      ["Satélite", "1 Gbps", "Global", "Muy alto", "Zonas remotas"]
    ]
  },
  videos: [
    { titulo: "Tipos de Cable de Red", url: "https://www.youtube.com/watch?v=ejemplo_r2_t5_v1", duracion: "10:30" },
    { titulo: "Fibra Óptica Explicada", url: "https://www.youtube.com/watch?v=ejemplo_r2_t5_v2", duracion: "14:20" },
    { titulo: "WiFi 6: La Nueva Generación", url: "https://www.youtube.com/watch?v=ejemplo_r2_t5_v3", duracion: "09:45" },
    { titulo: "Cableado Estructurado Profesional", url: "https://www.youtube.com/watch?v=ejemplo_r2_t5_v4", duracion: "18:15" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 6: Servicios de Internet
// ═══════════════════════════════════════════════════════
const tema6 = {
  id: "gen-001-t2-t6",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Servicios de Internet: Email, Cloud y Streaming",
  introduccion: `Internet ofrece múltiples servicios que han transformado nuestra forma de comunicarnos, trabajar y entretenernos. Desde el correo electrónico hasta la nube y el streaming, estos servicios son parte esencial de la vida digital moderna.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Cada minuto se envían 200 millones de emails, se suben 500 horas de video a YouTube y se realizan 6 millones de búsquedas en Google. ¡Internet nunca duerme!"
  },
  paraQueSirve: `• Usar servicios de internet de forma eficiente.
• Configurar correo electrónico profesional.
• Almacenar datos de forma segura en la nube.
• Acceder a contenido multimedia en streaming.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "6.1 Correo Electrónico (Email)",
        contenido: `<p>Sistema de comunicación asíncrona que permite enviar mensajes con archivos adjuntos.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Protocolos:</strong> SMTP (envío), POP3/IMAP (recepción).</li>
            <li><strong>Proveedores populares:</strong> Gmail, Outlook, Yahoo Mail.</li>
            <li><strong>Partes de un email:</strong> De, Para, Asunto, Cuerpo, Adjuntos.</li>
            <li><strong>Seguridad:</strong> Cifrado TLS, autenticación 2FA.</li>
          </ul>`
      },
      {
        titulo: "6.2 Computación en la Nube (Cloud)",
        contenido: `<p>Servicios de almacenamiento y procesamiento en servidores remotos accesibles por internet.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Almacenamiento:</strong> Google Drive, OneDrive, Dropbox.</li>
            <li><strong>Software:</strong> Google Workspace, Microsoft 365.</li>
            <li><strong>Infraestructura:</strong> AWS, Azure, Google Cloud.</li>
            <li><strong>Ventajas:</strong> Acceso desde cualquier lugar, escalabilidad, backups automáticos.</li>
          </ul>`
      },
      {
        titulo: "6.3 Streaming de Contenido",
        contenido: `<p>Transmisión de audio y video en tiempo real sin necesidad de descargar archivos.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Video:</strong> Netflix, YouTube, Disney+, Prime Video.</li>
            <li><strong>Música:</strong> Spotify, Apple Music, YouTube Music.</li>
            <li><strong>En vivo:</strong> Twitch, YouTube Live, Facebook Live.</li>
            <li><strong>Requisitos:</strong> Conexión estable de al menos 5 Mbps para HD.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Email es asíncrono", explicacion: "No requiere que ambos usuarios estén conectados al mismo tiempo." },
    { titulo: "La nube es escalable", explicacion: "Puedes aumentar o reducir recursos según necesites." },
    { titulo: "Streaming es en tiempo real", explicacion: "El contenido se reproduce mientras se descarga." },
    { titulo: "Los servicios son globales", explicacion: "Accesibles desde cualquier lugar con internet." },
    { titulo: "Requieren autenticación", explicacion: "Cuentas de usuario para proteger la información." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Email: Comunicación formal", explicacion: "Estándar profesional en el mundo laboral." },
      { titulo: "Cloud: Acceso universal", explicacion: "Tus archivos disponibles en cualquier dispositivo." },
      { titulo: "Streaming: Sin descargas", explicacion: "Contenido inmediato sin ocupar espacio." },
      { titulo: "Todos: Actualizaciones automáticas", explicacion: "Siempre tienes la versión más reciente." }
    ],
    desventajas: [
      { titulo: "Email: Spam y phishing", explicacion: "Correo no deseado y estafas." },
      { titulo: "Cloud: Dependencia de internet", explicacion: "Sin conexión, no accedes a tus archivos." },
      { titulo: "Streaming: Consumo de datos", explicacion: "Gasta mucho ancho de banda." },
      { titulo: "Todos: Privacidad", explicacion: "Tus datos están en servidores de terceros." }
    ]
  },
  cuadroComparativo: {
    titulo: "Servicios de Almacenamiento en la Nube",
    columnas: ["Servicio", "Gratis", "Pago", "Integración"],
    filas: [
      ["Google Drive", "15 GB", "100 GB por $2/mes", "Google Workspace"],
      ["OneDrive", "5 GB", "100 GB por $2/mes", "Microsoft 365"],
      ["Dropbox", "2 GB", "2 TB por $10/mes", "Multiplataforma"],
      ["iCloud", "5 GB", "50 GB por $1/mes", "Ecosistema Apple"],
      ["Mega", "20 GB", "400 GB por $5/mes", "Multiplataforma"]
    ]
  },
  videos: [
    { titulo: "Gmail para Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_r2_t6_v1", duracion: "15:30" },
    { titulo: "Google Drive: Todo lo que Necesitas Saber", url: "https://www.youtube.com/watch?v=ejemplo_r2_t6_v2", duracion: "12:45" },
    { titulo: "Netflix vs Disney+ vs Prime", url: "https://www.youtube.com/watch?v=ejemplo_r2_t6_v3", duracion: "10:20" },
    { titulo: "Streaming en Vivo con OBS", url: "https://www.youtube.com/watch?v=ejemplo_r2_t6_v4", duracion: "20:15" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 7: Comercio Electrónico
// ═══════════════════════════════════════════════════════
const tema7 = {
  id: "gen-001-t2-t7",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Comercio Electrónico y Negocios Digitales",
  introduccion: `El comercio electrónico (e-commerce) es la compra y venta de productos y servicios a través de internet. Ha revolucionado la forma en que hacemos negocios, permitiendo transacciones globales las 24 horas del día.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Amazon fue fundado en 1994 como una librería online. Hoy es la empresa de e-commerce más grande del mundo, con más de 300 millones de usuarios activos y ventas anuales superiores a $500 mil millones."
  },
  paraQueSirve: `• Comprender los modelos de negocio digitales.
• Crear tiendas online básicas.
• Realizar compras seguras en internet.
• Identificar oportunidades de negocio digital.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "7.1 Modelos de E-commerce",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>B2C (Business to Consumer):</strong> Empresa vende a consumidor final (Amazon, Mercado Libre).</li>
            <li><strong>B2B (Business to Business):</strong> Empresa vende a otra empresa (Alibaba).</li>
            <li><strong>C2C (Consumer to Consumer):</strong> Consumidor vende a consumidor (eBay, Facebook Marketplace).</li>
            <li><strong>C2B (Consumer to Business):</strong> Consumidor ofrece servicios a empresas (freelancers en Upwork).</li>
          </ul>`
      },
      {
        titulo: "7.2 Plataformas de E-commerce",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Shopify:</strong> Plataforma todo-en-uno para crear tiendas. $29/mes.</li>
            <li><strong>WooCommerce:</strong> Plugin gratuito para WordPress. Requiere hosting.</li>
            <li><strong>Mercado Shops:</strong> Integrado con Mercado Libre. Popular en Latinoamérica.</li>
            <li><strong>Tiendanube:</strong> Plataforma latinoamericana, fácil de usar.</li>
          </ol>`
      },
      {
        titulo: "7.3 Pagos Digitales Seguros",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Tarjetas de crédito/débito:</strong> Visa, Mastercard, con cifrado SSL.</li>
            <li><strong>PayPal:</strong> Intermediario seguro, no comparte datos de tarjeta.</li>
            <li><strong>Transferencias bancarias:</strong> Directas pero más lentas.</li>
            <li><strong>Criptomonedas:</strong> Bitcoin, Ethereum (volátil pero descentralizado).</li>
            <li><strong>Billeteras digitales:</strong> Apple Pay, Google Pay, Samsung Pay.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Disponible 24/7", explicacion: "Las tiendas online nunca cierran." },
    { titulo: "Alcance global", explicacion: "Puedes vender a cualquier país." },
    { titulo: "Menores costos operativos", explicacion: "No necesitas local físico." },
    { titulo: "Personalización", explicacion: "Recomendaciones basadas en comportamiento." },
    { titulo: "Analítica en tiempo real", explicacion: "Métricas detalladas de ventas y usuarios." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Mayor alcance de mercado", explicacion: "Vendes a todo el mundo, no solo localmente." },
      { titulo: "Menores costos fijos", explicacion: "Sin alquiler de local físico." },
      { titulo: "Automatización", explicacion: "Procesos de venta automatizados." },
      { titulo: "Datos del cliente", explicacion: "Información valiosa para marketing." }
    ],
    desventajas: [
      { titulo: "Competencia global", explicacion: "Compites con empresas de todo el mundo." },
      { titulo: "Seguridad", explicacion: "Riesgo de fraudes y ciberataques." },
      { titulo: "Logística", explicacion: "Envíos y devoluciones complejos." },
      { titulo: "Dependencia tecnológica", explicacion: "Si el sitio cae, pierdes ventas." }
    ]
  },
  cuadroComparativo: {
    titulo: "Plataformas de E-commerce",
    columnas: ["Plataforma", "Costo", "Facilidad", "Ideal para"],
    filas: [
      ["Shopify", "$29-299/mes", "Muy fácil", "Principiantes y PYMES"],
      ["WooCommerce", "Gratis + hosting", "Media", "Usuarios de WordPress"],
      ["Mercado Shops", "Comisión por venta", "Fácil", "Vendedores en LATAM"],
      ["Tiendanube", "$15-50/mes", "Fácil", "Negocios latinoamericanos"],
      ["Magento", "Gratis/Enterprise", "Difícil", "Grandes empresas"]
    ]
  },
  videos: [
    { titulo: "Cómo Crear una Tienda Online", url: "https://www.youtube.com/watch?v=ejemplo_r2_t7_v1", duracion: "25:40" },
    { titulo: "Shopify para Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_r2_t7_v2", duracion: "18:30" },
    { titulo: "Pagos Digitales Seguros", url: "https://www.youtube.com/watch?v=ejemplo_r2_t7_v3", duracion: "12:15" },
    { titulo: "Marketing para E-commerce", url: "https://www.youtube.com/watch?v=ejemplo_r2_t7_v4", duracion: "22:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 8: Gobierno Electrónico
// ═══════════════════════════════════════════════════════
const tema8 = {
  id: "gen-001-t2-t8",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Gobierno Electrónico y Servicios Públicos Digitales",
  introduccion: `El gobierno electrónico (e-gobierno) es el uso de tecnologías de información por parte del gobierno para proporcionar servicios a ciudadanos, empresas y otras entidades gubernamentales de forma más eficiente y transparente.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Estonia es el país líder en e-gobierno. El 99% de sus servicios públicos son digitales, incluyendo votaciones online. Los ciudadanos estonios pueden firmar documentos digitalmente con validez legal desde 2002."
  },
  paraQueSirve: `• Acceder a servicios públicos de forma digital.
• Realizar trámites sin filas ni papeleo.
• Conocer los derechos digitales del ciudadano.
• Participar en la democracia digital.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "8.1 ¿Qué es el Gobierno Electrónico?",
        contenido: `<p>Uso de TIC por el gobierno para mejorar servicios públicos, transparencia y participación ciudadana.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>G2C (Government to Citizen):</strong> Servicios al ciudadano (impuestos, cédula).</li>
            <li><strong>G2B (Government to Business):</strong> Servicios a empresas (permisos, licencias).</li>
            <li><strong>G2G (Government to Government):</strong> Entre instituciones gubernamentales.</li>
          </ul>`
      },
      {
        titulo: "8.2 E-gobierno en Ecuador",
        contenido: `<p>Ecuador ha avanzado en digitalización de servicios públicos:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Registro Civil:</strong> Cédula, pasaporte, certificados online.</li>
            <li><strong>SRI:</strong> Declaración de impuestos en línea.</li>
            <li><strong>IESS:</strong> Afiliación y consultas de afiliados.</li>
            <li><strong>Ant:</strong> Licencias de conducir y trámites vehiculares.</li>
            <li><strong>Gobierno.gob.ec:</strong> Portal unificado de servicios.</li>
          </ul>`
      },
      {
        titulo: "8.3 Beneficios del E-gobierno",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Eficiencia:</strong> Trámites más rápidos (minutos vs días).</li>
            <li><strong>Transparencia:</strong> Información pública accesible.</li>
            <li><strong>Ahorro:</strong> Menos papel, menos desplazamientos.</li>
            <li><strong>Inclusión:</strong> Acceso desde zonas remotas.</li>
            <li><strong>Participación:</strong> Consultas ciudadanas online.</li>
          </ol>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Disponible 24/7", explicacion: "Los servicios digitales no tienen horario de atención." },
    { titulo: "Sin filas", explicacion: "Trámites desde casa sin esperar." },
    { titulo: "Trazabilidad", explicacion: "Puedes seguir el estado de tu trámite." },
    { titulo: "Reducción de corrupción", explicacion: "Menos contacto humano = menos sobornos." },
    { titulo: "Datos abiertos", explicacion: "Información pública disponible para todos." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Ahorro de tiempo", explicacion: "Trámites en minutos en lugar de días." },
      { titulo: "Menor costo", explicacion: "Sin transporte ni copias físicas." },
      { titulo: "Accesibilidad", explicacion: "Personas con discapacidad pueden acceder más fácil." },
      { titulo: "Ambiental", explicacion: "Menos papel = menos deforestación." }
    ],
    desventajas: [
      { titulo: "Brecha digital", explicacion: "No todos tienen acceso a internet." },
      { titulo: "Seguridad de datos", explicacion: "Riesgo de hackeo a bases de datos gubernamentales." },
      { titulo: "Resistencia al cambio", explicacion: "Algunos ciudadanos prefieren lo presencial." },
      { titulo: "Infraestructura", explicacion: "Requiere inversión en servidores y conectividad." }
    ]
  },
  cuadroComparativo: {
    titulo: "Trámite Presencial vs Digital",
    columnas: ["Aspecto", "Presencial", "Digital"],
    filas: [
      ["Tiempo", "Horas o días", "Minutos"],
      ["Costo", "Transporte + copias", "Solo internet"],
      ["Horario", "8:00-17:00", "24/7"],
      ["Documentos", "Físicos originales", "Digitalizados"],
      ["Seguimiento", "Presencial", "Online en tiempo real"]
    ]
  },
  videos: [
    { titulo: "Gobierno Electrónico en Ecuador", url: "https://www.youtube.com/watch?v=ejemplo_r2_t8_v1", duracion: "11:30" },
    { titulo: "Cómo Hacer Trámites en Línea", url: "https://www.youtube.com/watch?v=ejemplo_r2_t8_v2", duracion: "14:20" },
    { titulo: "Estonia: El País Más Digital", url: "https://www.youtube.com/watch?v=ejemplo_r2_t8_v3", duracion: "16:45" },
    { titulo: "Firma Digital en Ecuador", url: "https://www.youtube.com/watch?v=ejemplo_r2_t8_v4", duracion: "09:15" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 9: Redes Sociales y Comunicación Digital
// ═══════════════════════════════════════════════════════
const tema9 = {
  id: "gen-001-t2-t9",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Redes Sociales y Comunicación Digital",
  introduccion: `Las redes sociales son plataformas digitales que permiten crear perfiles, conectar con otras personas y compartir contenido. Han transformado la comunicación humana, el marketing y hasta la política moderna.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Facebook fue creado en 2004 por Mark Zuckerberg en su dormitorio de Harvard. Hoy tiene más de 3,000 millones de usuarios activos mensuales, casi el 40% de la población mundial."
  },
  paraQueSirve: `• Usar redes sociales de forma responsable y profesional.
• Crear presencia digital para negocios.
• Proteger la privacidad en redes sociales.
• Identificar noticias falsas (fake news).`,
  desarrollo: {
    subtemas: [
      {
        titulo: "9.1 Principales Redes Sociales",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Facebook:</strong> 3,000M usuarios. Red social generalista.</li>
            <li><strong>Instagram:</strong> 2,000M usuarios. Fotos y videos cortos.</li>
            <li><strong>WhatsApp:</strong> 2,700M usuarios. Mensajería instantánea.</li>
            <li><strong>TikTok:</strong> 1,500M usuarios. Videos cortos virales.</li>
            <li><strong>LinkedIn:</strong> 900M usuarios. Red profesional.</li>
            <li><strong>X (Twitter):</strong> 550M usuarios. Microblogging y noticias.</li>
          </ul>`
      },
      {
        titulo: "9.2 Comunicación Digital Efectiva",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Claridad:</strong> Mensajes concisos y directos.</li>
            <li><strong>Netiqueta:</strong> Normas de comportamiento en internet.</li>
            <li><strong>Privacidad:</strong> Configurar quién ve tu contenido.</li>
            <li><strong>Verificación:</strong> Confirmar información antes de compartir.</li>
            <li><strong>Respeto:</strong> Tratar a otros como quieres ser tratado.</li>
          </ol>`
      },
      {
        titulo: "9.3 Fake News y Desinformación",
        contenido: `<p>Las noticias falsas son información deliberadamente errónea difundida para engañar.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Cómo identificarlas:</strong> Verificar fuente, fecha, autor, otras fuentes.</li>
            <li><strong>Herramientas:</strong> Fact-checking (AFP Factual, Ecuador Chequea).</li>
            <li><strong>Consecuencias:</strong> Manipulación política, pánico, daño reputacional.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Inmediatez", explicacion: "La información se comparte en tiempo real." },
    { titulo: "Viralidad", explicacion: "Contenido puede llegar a millones en horas." },
    { titulo: "Interactividad", explicacion: "Los usuarios comentan, comparten y reaccionan." },
    { titulo: "Alcance global", explicacion: "Sin fronteras geográficas." },
    { titulo: "Algoritmos personalizados", explicacion: "Cada usuario ve contenido diferente." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Conexión global", explicacion: "Comunicarte con cualquier persona del mundo." },
      { titulo: "Marketing gratuito", explicacion: "Promocionar negocios sin costo." },
      { titulo: "Información rápida", explicacion: "Noticias en tiempo real." },
      { titulo: "Comunidades", explicacion: "Grupos con intereses comunes." }
    ],
    desventajas: [
      { titulo: "Adicción", explicacion: "Uso excesivo afecta salud mental." },
      { titulo: "Ciberacoso", explicacion: "Bullying y hostigamiento online." },
      { titulo: "Fake news", explicacion: "Desinformación que se propaga rápido." },
      { titulo: "Privacidad", explicacion: "Datos personales expuestos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Redes Sociales por Propósito",
    columnas: ["Propósito", "Red Recomendada", "Tipo de Contenido"],
    filas: [
      ["Personal", "Facebook, Instagram", "Fotos, vida diaria"],
      ["Profesional", "LinkedIn", "CV, logros, networking"],
      ["Noticias", "X (Twitter)", "Texto corto, enlaces"],
      ["Entretenimiento", "TikTok, YouTube", "Videos cortos/largos"],
      ["Mensajería", "WhatsApp, Telegram", "Chats privados/grupales"]
    ]
  },
  videos: [
    { titulo: "Uso Profesional de Redes Sociales", url: "https://www.youtube.com/watch?v=ejemplo_r2_t9_v1", duracion: "14:30" },
    { titulo: "Cómo Detectar Fake News", url: "https://www.youtube.com/watch?v=ejemplo_r2_t9_v2", duracion: "10:15" },
    { titulo: "Privacidad en Redes Sociales", url: "https://www.youtube.com/watch?v=ejemplo_r2_t9_v3", duracion: "12:40" },
    { titulo: "Marketing Digital para Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_r2_t9_v4", duracion: "20:25" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 10: Tecnologías Emergentes
// ═══════════════════════════════════════════════════════
const tema10 = {
  id: "gen-001-t2-t10",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Tecnologías Emergentes: IoT, IA y Big Data",
  introduccion: `Las tecnologías emergentes están transformando el mundo a una velocidad sin precedentes. Internet de las Cosas (IoT), Inteligencia Artificial (IA) y Big Data son las tres fuerzas que definirán el futuro digital de la humanidad.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Para 2025 se estima que habrá más de 75,000 millones de dispositivos IoT conectados en el mundo. Eso significa aproximadamente 10 dispositivos conectados por cada persona en el planeta."
  },
  paraQueSirve: `• Comprender las tecnologías del futuro.
• Identificar oportunidades laborales en tech.
• Prepararse para la transformación digital.
• Tomar decisiones informadas sobre tecnología.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "10.1 Internet de las Cosas (IoT)",
        contenido: `<p>Red de objetos físicos conectados a internet que recopilan e intercambian datos.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Ejemplos:</strong> Smart TVs, relojes inteligentes, casas inteligentes, carros conectados.</li>
            <li><strong>Beneficios:</strong> Automatización, eficiencia energética, monitoreo remoto.</li>
            <li><strong>Riesgos:</strong> Seguridad, privacidad, dependencia tecnológica.</li>
          </ul>`
      },
      {
        titulo: "10.2 Inteligencia Artificial (IA)",
        contenido: `<p>Simulación de inteligencia humana en máquinas que aprenden y toman decisiones.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Machine Learning:</strong> Máquinas que aprenden de datos.</li>
            <li><strong>Deep Learning:</strong> Redes neuronales complejas.</li>
            <li><strong>Aplicaciones:</strong> ChatGPT, asistentes de voz, carros autónomos, diagnósticos médicos.</li>
            <li><strong>Ética:</strong> Sesgos algorítmicos, privacidad, desplazamiento laboral.</li>
          </ul>`
      },
      {
        titulo: "10.3 Big Data",
        contenido: `<p>Conjuntos de datos tan grandes que requieren herramientas especiales para procesarlos.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Las 5 V's:</strong> Volumen, Velocidad, Variedad, Veracidad, Valor.</li>
            <li><strong>Aplicaciones:</strong> Marketing personalizado, medicina predictiva, ciudades inteligentes.</li>
            <li><strong>Herramientas:</strong> Hadoop, Spark, Tableau, Power BI.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "IoT conecta objetos cotidianos", explicacion: "Desde refrigeradores hasta semáforos." },
    { titulo: "IA aprende de datos", explicacion: "Mejora su rendimiento con más información." },
    { titulo: "Big Data procesa millones de registros", explicacion: "Encuentra patrones invisibles al ojo humano." },
    { titulo: "Todas convergen", explicacion: "IoT genera datos, Big Data los procesa, IA los analiza." },
    { titulo: "Transforman industrias", explicacion: "Salud, transporte, agricultura, educación." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Automatización inteligente", explicacion: "Tareas complejas realizadas sin humanos." },
      { titulo: "Decisiones basadas en datos", explicacion: "Menos intuición, más evidencia." },
      { titulo: "Eficiencia operativa", explicacion: "Procesos más rápidos y baratos." },
      { titulo: "Innovación constante", explicacion: "Nuevas soluciones a problemas antiguos." }
    ],
    desventajas: [
      { titulo: "Desplazamiento laboral", explicacion: "Algunos trabajos serán reemplazados." },
      { titulo: "Privacidad comprometida", explicacion: "Datos personales masivamente recolectados." },
      { titulo: "Dependencia tecnológica", explicacion: "Vulnerabilidad ante fallos técnicos." },
      { titulo: "Brecha digital ampliada", explicacion: "Quienes no acceden quedan más atrás." }
    ]
  },
  cuadroComparativo: {
    titulo: "Tecnologías Emergentes",
    columnas: ["Tecnología", "Enfoque", "Aplicación Principal", "Madurez"],
    filas: [
      ["IoT", "Conectar objetos", "Casas/ciudades inteligentes", "Alta"],
      ["IA", "Simular inteligencia", "Asistentes, diagnósticos", "Media-Alta"],
      ["Big Data", "Analizar grandes volúmenes", "Marketing, ciencia", "Alta"],
      ["Blockchain", "Registros descentralizados", "Criptomonedas, contratos", "Media"],
      ["Realidad Aumentada", "Superponer digital a real", "Educación, juegos", "Media"],
      ["5G", "Conectividad ultrarrápida", "IoT, streaming 4K/8K", "Alta"]
    ]
  },
  videos: [
    { titulo: "Internet de las Cosas Explicado", url: "https://www.youtube.com/watch?v=ejemplo_r2_t10_v1", duracion: "13:20" },
    { titulo: "Inteligencia Artificial para Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_r2_t10_v2", duracion: "18:45" },
    { titulo: "Big Data: El Petróleo del Siglo XXI", url: "https://www.youtube.com/watch?v=ejemplo_r2_t10_v3", duracion: "15:10" },
    { titulo: "El Futuro de la Tecnología", url: "https://www.youtube.com/watch?v=ejemplo_r2_t10_v4", duracion: "22:30" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// ✅ EXPORTAR TODOS LOS TEMAS DEL TRIMESTRE 2
// ═══════════════════════════════════════════════════════
export const temasGen001_1ero_T2 = [
  tema1, tema2, tema3, tema4, tema5,
  tema6, tema7, tema8, tema9, tema10
];