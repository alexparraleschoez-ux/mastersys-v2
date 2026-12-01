/**
 * ESP-005: Fundamentos de Electricidad y Electrónica
 * Nivel: 3ro BTI | Trimestre 2
 * 10 temas de Sistemas Avanzados, Automatización y Tecnologías Emergentes
 */

export const temasEsp005_3ro_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-005-3ro-t2-1", modulo: "esp-005", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Sistemas de Control Avanzados y Lazo Cerrado",
    introduccion: "Más allá del PID básico, los sistemas de control modernos utilizan estrategias avanzadas como control predictivo, adaptativo y difuso (fuzzy) para manejar procesos complejos no lineales en la industria.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El control difuso (fuzzy logic) se usa en lavadoras modernas para determinar automáticamente la cantidad de agua y tiempo de lavado según la carga de ropa." },
    paraQueSirve: "• Comprender sistemas de control de lazo cerrado avanzados\n• Implementar control predictivo y adaptativo\n• Diseñar controladores difusos (fuzzy logic)\n• Aplicar estos sistemas en procesos industriales complejos",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Control Predictivo (MPC)", contenido: "<p>Anticipándose al futuro:</p><ul style='padding-left:1.5rem;'><li><strong>Concepto:</strong> Usa un modelo matemático del sistema para predecir su comportamiento futuro y optimizar la acción de control.</li><li><strong>Ventaja:</strong> Maneja restricciones (ej: temperatura máxima) y sistemas con retardos.</li><li><strong>Aplicaciones:</strong> Refinerías, plantas químicas, robots de alta precisión.</li><li><strong>Requiere:</strong> Mayor poder de cómputo que un PID simple.</li></ul>" },
        { titulo: "1.2 Control Adaptativo", contenido: "<p>Se ajusta solo a los cambios:</p><ul style='padding-left:1.5rem;'><li><strong>Concepto:</strong> El controlador ajusta sus parámetros automáticamente cuando el sistema cambia (ej: desgaste de componentes, cambios de carga).</li><li><strong>Tipos:</strong> MRAC (Model Reference Adaptive Control) y Self-Tuning Regulators.</li><li><strong>Aplicaciones:</strong> Aviones (control de vuelo con cambios de masa), motores eléctricos con carga variable.</li></ul>" },
        { titulo: "1.3 Lógica Difusa (Fuzzy Logic)", contenido: "<p>Pensando como un humano:</p><ul style='padding-left:1.5rem;'><li><strong>Problema del control tradicional:</strong> Solo entiende 'sí/no', 'alto/bajo'.</li><li><strong>Solución fuzzy:</strong> Maneja conceptos como 'un poco caliente', 'muy rápido', 'casi lleno'.</li><li><strong>Componentes:</strong> Fuzzificación (entradas → conjuntos difusos), Reglas (IF-THEN), Defuzzificación (salida nítida).</li><li><strong>Ejemplo:</strong> Aire acondicionado que ajusta suavemente la temperatura sin oscilaciones.</li></ul>" },
        { titulo: "1.4 Control en Cascada y Relación", contenido: "<p>Sistemas multivariable:</p><ul style='padding-left:1.5rem;'><li><strong>Cascada:</strong> Un controlador maestro ajusta el setpoint de un controlador esclavo (ej: control de temperatura con control de flujo).</li><li><strong>Relación:</strong> Mantiene una proporción fija entre dos variables (ej: mezcla de combustible y aire).</li><li><strong>Feedforward:</strong> Compensa perturbaciones medidas antes de que afecten el sistema.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Inteligente", explicacion: "Se adapta y predice el comportamiento del sistema." },
      { titulo: "Robusto", explicacion: "Maneja perturbaciones y cambios en el proceso." },
      { titulo: "Complejo", explicacion: "Requiere modelos matemáticos y mayor cómputo." },
      { titulo: "Preciso", explicacion: "Logra mejor rendimiento que el PID simple." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rendimiento", explicacion: "Mejor control en sistemas complejos y no lineales." },
        { titulo: "Flexibilidad", explicacion: "Se adapta a cambios sin re-sintonización manual." }
      ],
      desventajas: [
        { titulo: "Costo computacional", explicacion: "Requiere procesadores más potentes." },
        { titulo: "Complejidad de diseño", explicacion: "Necesita modelado matemático avanzado." }
      ]
    },
    simulador: {
      titulo: "Simulador: Control Difuso de Temperatura",
      descripcion: "Implementa un controlador fuzzy para mantener temperatura estable",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t2-tema1-fuzzy.html",
      instrucciones: "Define reglas difusas (IF temperatura es 'alta' THEN enfriar 'mucho') y observa cómo el sistema responde suavemente sin oscilaciones."
    },
    cuadroComparativo: {
      titulo: "PID vs Control Avanzado",
      columnas: ["Característica", "PID Clásico", "Control Avanzado (MPC/Fuzzy)"],
      filas: [
        ["Complejidad", "Baja", "Alta"],
        ["Costo computacional", "Mínimo", "Moderado-Alto"],
        ["Manejo de no linealidades", "Limitado", "Excelente"],
        ["Sintonización", "Manual (Ziegler-Nichols)", "Automática o basada en reglas"],
        ["Aplicación típica", "Procesos simples", "Procesos complejos industriales"]
      ]
    },
    videos: [
      { titulo: "Control predictivo (MPC) explicado", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v1_1", duracion: "22:30" },
      { titulo: "Lógica difusa en sistemas de control", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v1_2", duracion: "20:45" },
      { titulo: "Control adaptativo en robótica", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v1_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-005-3ro-t2-2", modulo: "esp-005", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Procesamiento Digital de Señales (DSP)",
    introduccion: "El DSP es la tecnología que permite filtrar, comprimir y analizar señales digitales: desde el audio de tu celular hasta las imágenes de un satélite. Es fundamental en telecomunicaciones, medicina y entretenimiento.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El formato MP3 usa DSP para comprimir audio eliminando frecuencias que el oído humano no puede percibir, reduciendo el tamaño del archivo hasta 10 veces." },
    paraQueSirve: "• Comprender el muestreo y la digitalización de señales\n• Implementar filtros digitales (FIR e IIR)\n• Analizar señales en el dominio de la frecuencia (FFT)\n• Aplicar DSP en audio, imágenes y comunicaciones",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Muestreo y Teorema de Nyquist", contenido: "<p>De analógico a digital:</p><ul style='padding-left:1.5rem;'><li><strong>Muestreo:</strong> Tomar valores de una señal analógica a intervalos regulares.</li><li><strong>Teorema de Nyquist:</strong> La frecuencia de muestreo debe ser al menos 2× la frecuencia máxima de la señal (fs ≥ 2×fmax).</li><li><strong>Aliasing:</strong> Si no se cumple Nyquist, aparecen frecuencias falsas (artefactos).</li><li><strong>Ejemplo:</strong> Audio CD: 44.1 kHz (para capturar hasta 20 kHz, límite del oído humano).</li></ul>" },
        { titulo: "2.2 Filtros Digitales", contenido: "<p>Procesamiento en el dominio digital:</p><ul style='padding-left:1.5rem;'><li><strong>FIR (Finite Impulse Response):</strong> Estables, fase lineal, pero requieren más coeficientes. Ecuación: y[n] = Σ b[k]·x[n-k]</li><li><strong>IIR (Infinite Impulse Response):</strong> Más eficientes pero pueden ser inestables. Usan realimentación: y[n] = Σ b[k]·x[n-k] - Σ a[k]·y[n-k]</li><li><strong>Implementación:</strong> En Arduino con librerías como ArduinoFFT, en DSPs dedicados (TI TMS320).</li></ul>" },
        { titulo: "2.3 Transformada Rápida de Fourier (FFT)", contenido: "<p>Del tiempo a la frecuencia:</p><ul style='padding-left:1.5rem;'><li><strong>Concepto:</strong> Descompone una señal en sus componentes de frecuencia.</li><li><strong>FFT:</strong> Algoritmo eficiente que reduce el cálculo de O(N²) a O(N·log N).</li><li><strong>Aplicaciones:</strong> Análisis espectral, compresión de audio/imágenes, detección de tonos (DTMF en teléfonos).</li><li><strong>Visualización:</strong> Espectrogramas en reproductores de música, ecualizadores.</li></ul>" },
        { titulo: "2.4 Aplicaciones de DSP", contenido: "<p>En la vida cotidiana:</p><ul style='padding-left:1.5rem;'><li><strong>Audio:</strong> Ecualizadores, cancelación de ruido, compresión MP3/AAC.</li><li><strong>Imágenes:</strong> Filtros de suavizado, detección de bordes, compresión JPEG.</li><li><strong>Telecomunicaciones:</strong> Modulación/demodulación (4G, 5G, WiFi).</li><li><strong>Medicina:</strong> ECG, EEG, resonancia magnética.</li><li><strong>Radar/Sonar:</strong> Detección y localización de objetos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Preciso", explicacion: "Procesamiento matemático exacto." },
      { titulo: "Flexible", explicacion: "Se reprograma sin cambiar hardware." },
      { titulo: "Rápido", explicacion: "Procesa millones de muestras por segundo." },
      { titulo: "Universal", explicacion: "Aplicable a cualquier tipo de señal." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Reproducibilidad", explicacion: "Mismo resultado siempre, sin deriva térmica." },
        { titulo: "Integración", explicacion: "Se implementa en software o FPGAs." }
      ],
      desventajas: [
        { titulo: "Latencia", explicacion: "Introduce retraso por el procesamiento." },
        { titulo: "Consumo", explicacion: "Alto poder de cómputo = mayor consumo energético." }
      ]
    },
    simulador: {
      titulo: "Simulador: Analizador de Espectro FFT",
      descripcion: "Visualiza una señal en el dominio del tiempo y la frecuencia",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t2-tema2-dsp.html",
      instrucciones: "Genera señales (senoidal, cuadrada, ruido) y observa su representación en el dominio de la frecuencia mediante FFT."
    },
    cuadroComparativo: {
      titulo: "Filtros Analógicos vs Digitales",
      columnas: ["Característica", "Analógico (RC, LC)", "Digital (FIR, IIR)"],
      filas: [
        ["Componentes", "Resistencias, capacitores, inductores", "Algoritmos en software/hardware"],
        ["Precisión", "Limitada por tolerancias", "Exacta (depende de bits)"],
        ["Flexibilidad", "Fija (cambiar componentes)", "Reprogramable"],
        ["Deriva térmica", "Sí (cambia con temperatura)", "No"],
        ["Frecuencia máxima", "GHz (microondas)", "Limitada por velocidad de muestreo"]
      ]
    },
    videos: [
      { titulo: "Procesamiento Digital de Señales desde cero", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v2_1", duracion: "24:30" },
      { titulo: "FFT explicada visualmente", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v2_2", duracion: "20:45" },
      { titulo: "Filtros digitales FIR e IIR", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v2_3", duracion: "22:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-005-3ro-t2-3", modulo: "esp-005", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Comunicaciones Digitales y Redes Industriales",
    introduccion: "Las redes industriales permiten que máquinas, sensores y controladores se comuniquen en tiempo real. Protocolos como Ethernet/IP, PROFINET y Modbus TCP son la columna vertebral de la Industria 4.0.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una fábrica moderna puede tener más de 10,000 dispositivos conectados en red, intercambiando millones de mensajes por segundo con latencias menores a 1 milisegundo." },
    paraQueSirve: "• Comprender los fundamentos de comunicaciones digitales\n• Implementar protocolos industriales (Modbus TCP, Ethernet/IP)\n• Diseñar redes de sensores inalámbricos (WSN)\n• Integrar sistemas IoT industriales (IIoT)",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Fundamentos de Comunicaciones Digitales", contenido: "<p>Transmitiendo bits:</p><ul style='padding-left:1.5rem;'><li><strong>Modulación:</strong> ASK, FSK, PSK, QAM (codificar datos en señales analógicas).</li><li><strong>Codificación de canal:</strong> Detección y corrección de errores (CRC, Hamming).</li><li><strong>Ancho de banda vs Tasa de datos:</strong> Teorema de Shannon-Hartley: C = B·log2(1+S/N).</li><li><strong>Medios:</strong> Cable par trenzado, fibra óptica, radiofrecuencia.</li></ul>" },
        { titulo: "3.2 Redes Industriales Cableadas", contenido: "<p>Protocolos de fábrica:</p><ul style='padding-left:1.5rem;'><li><strong>Modbus TCP:</strong> Extensión de Modbus RTU sobre Ethernet. Simple y universal.</li><li><strong>PROFINET:</strong> Estándar de Siemens, tiempo real determinista.</li><li><strong>EtherNet/IP:</strong> Usa CIP (Common Industrial Protocol) sobre Ethernet estándar.</li><li><strong>DeviceNet/CANopen:</strong> Para redes de sensores y actuadores de campo.</li></ul>" },
        { titulo: "3.3 Redes Inalámbricas Industriales", contenido: "<p>Libertad de cables:</p><ul style='padding-left:1.5rem;'><li><strong>WirelessHART:</strong> Extensión de HART para comunicaciones inalámbricas en plantas.</li><li><strong>ISA100.11a:</strong> Estándar para automatización inalámbrica.</li><li><strong>LoRaWAN:</strong> Largo alcance, bajo consumo, ideal para IoT industrial.</li><li><strong>5G Industrial:</strong> Ultra baja latencia (<1ms) para control en tiempo real.</li></ul>" },
        { titulo: "3.4 Industria 4.0 e IIoT", contenido: "<p>La fábrica inteligente:</p><ul style='padding-left:1.5rem;'><li><strong>Concepto:</strong> Integración de IoT, big data, IA y cloud en manufactura.</li><li><strong>Digital Twin:</strong> Réplica virtual de un proceso físico para simulación y optimización.</li><li><strong>Edge Computing:</strong> Procesar datos cerca de la fuente (en el dispositivo) en lugar de en la nube.</li><li><strong>Ciberseguridad industrial:</strong> Proteger sistemas críticos de ataques (norma IEC 62443).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Determinista", explicacion: "Tiempo de respuesta garantizado." },
      { titulo: "Robusto", explicacion: "Resiste ambientes industriales ruidosos." },
      { titulo: "Escalable", explicacion: "De pocos a miles de dispositivos." },
      { titulo: "Interoperable", explicacion: "Dispositivos de diferentes fabricantes." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Integración", explicacion: "Conecta todos los sistemas de la fábrica." },
        { titulo: "Monitoreo", explicacion: "Datos en tiempo real para toma de decisiones." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere especialistas en redes." },
        { titulo: "Seguridad", explicacion: "Vulnerable a ciberataques si no se protege." }
      ]
    },
    simulador: {
      titulo: "Simulador: Red Industrial Modbus TCP",
      descripcion: "Simula una red de dispositivos Modbus con maestro y esclavos",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t2-tema3-redes.html",
      instrucciones: "Configura un maestro Modbus y varios esclavos (sensores, actuadores). Lee y escribe registros, observa el tráfico de red."
    },
    cuadroComparativo: {
      titulo: "Protocolos Industriales",
      columnas: ["Protocolo", "Medio", "Velocidad", "Aplicación típica"],
      filas: [
        ["Modbus RTU", "RS-485", "115.2 kbps", "PLCs, sensores"],
        ["Modbus TCP", "Ethernet", "100 Mbps", "SCADA, HMIs"],
        ["PROFINET", "Ethernet", "100 Mbps", "Automatización Siemens"],
        ["CAN", "Par trenzado", "1 Mbps", "Automotriz, maquinaria"]
      ]
    },
    videos: [
      { titulo: "Redes industriales: Modbus, PROFINET, Ethernet/IP", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v3_1", duracion: "26:30" },
      { titulo: "Industria 4.0 e IIoT explicados", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v3_2", duracion: "22:45" },
      { titulo: "Ciberseguridad en sistemas industriales", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v3_3", duracion: "20:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-005-3ro-t2-4", modulo: "esp-005", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Automatización Industrial con PLCs",
    introduccion: "Los PLCs (Controladores Lógicos Programables) son las computadoras industriales que controlan fábricas, plantas de tratamiento, líneas de ensamblaje y procesos continuos. Son el cerebro de la automatización moderna.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El primer PLC fue inventado en 1968 por Dick Morley para General Motors, reemplazando miles de relés electromecánicos. Hoy controlan desde semáforos hasta plantas nucleares." },
    paraQueSirve: "• Comprender la arquitectura y funcionamiento de un PLC\n• Programar en lenguaje Ladder (escalera)\n• Configurar entradas/salidas digitales y analógicas\n• Diseñar sistemas de automatización básicos",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Arquitectura de un PLC", contenido: "<p>Componentes principales:</p><ul style='padding-left:1.5rem;'><li><strong>CPU:</strong> Procesa el programa y coordina todas las operaciones.</li><li><strong>Memoria:</strong> Almacena el programa, datos y configuración (RAM, EEPROM).</li><li><strong>Módulos de E/S:</strong> Interfaces con el mundo físico (digitales, analógicas, especiales).</li><li><strong>Fuente de poder:</strong> Convierte AC a DC para los circuitos internos.</li><li><strong>Bus de comunicación:</strong> Conecta CPU con módulos de E/S y otros dispositivos.</li></ul>" },
        { titulo: "4.2 Lenguajes de Programación IEC 61131-3", contenido: "<p>Estándar internacional:</p><ul style='padding-left:1.5rem;'><li><strong>Ladder (LD):</strong> Diagramas de escalera, similar a esquemas de relés. El más usado.</li><li><strong>Function Block Diagram (FBD):</strong> Bloques funcionales conectados.</li><li><strong>Structured Text (ST):</strong> Similar a Pascal, para algoritmos complejos.</li><li><strong>Instruction List (IL):</strong> Ensamblador, bajo nivel.</li><li><strong>Sequential Function Chart (SFC):</strong> Para procesos secuenciales.</li></ul>" },
        { titulo: "4.3 Programación en Ladder", contenido: "<p>El lenguaje más popular:</p><ul style='padding-left:1.5rem;'><li><strong>Contactos:</strong> Normalmente abiertos (NA) y normalmente cerrados (NC).</li><li><strong>Bobinas:</strong> Salidas que se activan/desactivan.</li><li><strong>Temporizadores:</strong> TON (on-delay), TOF (off-delay), TP (pulse).</li><li><strong>Contadores:</strong> CTU (count up), CTD (count down).</li><li><strong>Ejemplo:</strong> Arranque/paro de motor con enclavamiento (self-holding).</li></ul>" },
        { titulo: "4.4 Aplicaciones Industriales", contenido: "<p>¿Dónde se usan los PLCs?</p><ul style='padding-left:1.5rem;'><li><strong>Manufactura:</strong> Líneas de ensamblaje, robots, CNC.</li><li><strong>Procesos continuos:</strong> Plantas químicas, refinerías, tratamiento de agua.</li><li><strong>Infraestructura:</strong> Semáforos, elevadores, HVAC de edificios.</li><li><strong>Energía:</strong> Subestaciones eléctricas, generadores, renovables.</li><li><strong>Alimentación:</strong> Empaquetado, llenado, pasteurización.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Robusto", explicacion: "Diseñado para ambientes industriales hostiles." },
      { titulo: "Determinista", explicacion: "Respuesta en tiempo real garantizada." },
      { titulo: "Confiable", explicacion: "Opera 24/7/365 sin fallos." },
      { titulo: "Flexible", explicacion: "Reprogramable para diferentes tareas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confiabilidad", explicacion: "MTBF (tiempo medio entre fallos) de años." },
        { titulo: "Estandarización", explicacion: "Lenguajes IEC 61131-3 universales." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "PLCs industriales son caros ($500-$10,000+)." },
        { titulo: "Curva de aprendizaje", explicacion: "Requiere capacitación especializada." }
      ]
    },
    simulador: {
      titulo: "Simulador: Programación PLC en Ladder",
      descripcion: "Programa un PLC virtual con lenguaje Ladder",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t2-tema4-plc.html",
      instrucciones: "Crea un programa Ladder para controlar un motor con botón de arranque/paro, temporizador y contador. Simula las entradas y observa las salidas."
    },
    cuadroComparativo: {
      titulo: "PLC vs Arduino vs PC Industrial",
      columnas: ["Característica", "PLC", "Arduino", "PC Industrial"],
      filas: [
        ["Ambiente", "Industrial (IP67)", "Prototipo/Lab", "Oficina/Control"],
        ["Confiabilidad", "Muy alta (24/7)", "Media", "Alta"],
        ["Programación", "Ladder, FBD, ST", "C/C++", "Windows/Linux"],
        ["Precio", "$500-$10,000", "$5-$50", "$1,000-$5,000"],
        ["Tiempo real", "Determinista", "No garantizado", "Depende del SO"]
      ]
    },
    videos: [
      { titulo: "PLCs desde cero: arquitectura y programación", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v4_1", duracion: "28:30" },
      { titulo: "Programación Ladder paso a paso", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v4_2", duracion: "24:45" },
      { titulo: "Aplicaciones industriales de PLCs", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v4_3", duracion: "22:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-005-3ro-t2-5", modulo: "esp-005", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Energías Renovables y Sistemas Fotovoltaicos",
    introduccion: "La transición energética hacia fuentes renovables es el mayor desafío tecnológico del siglo XXI. Los sistemas fotovoltaicos, eólicos y de almacenamiento requieren conocimientos avanzados de electrónica de potencia y control.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En 2023, la energía solar fotovoltaica representó el 75% de toda la nueva capacidad de generación eléctrica instalada a nivel mundial. ¡Es la fuente de energía de más rápido crecimiento!" },
    paraQueSirve: "• Comprender el funcionamiento de celdas y paneles solares\n• Diseñar sistemas fotovoltaicos aislados y conectados a red\n• Implementar seguidores MPPT para máxima eficiencia\n• Integrar sistemas de almacenamiento con baterías",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Celdas y Paneles Solares", contenido: "<p>De la luz a la electricidad:</p><ul style='padding-left:1.5rem;'><li><strong>Efecto fotovoltaico:</strong> Los fotones de luz liberan electrones en el silicio, generando corriente.</li><li><strong>Celda solar:</strong> Unidad básica (~0.5V, 6-8A). Típicamente 156×156 mm.</li><li><strong>Módulo/Panel:</strong> 60-72 celdas en serie (~30-40V, 8-10A, 300-400W).</li><li><strong>Curva I-V:</strong> Característica no lineal con punto de máxima potencia (MPP).</li><li><strong>Eficiencia:</strong> 15-22% para silicio cristalino comercial.</li></ul>" },
        { titulo: "5.2 Sistemas Fotovoltaicos", contenido: "<p>Configuraciones típicas:</p><ul style='padding-left:1.5rem;'><li><strong>Aislado (Off-grid):</strong> Paneles → Controlador → Baterías → Inversor → Cargas. Para zonas remotas.</li><li><strong>Conectado a red (On-grid):</strong> Paneles → Inversor grid-tie → Red eléctrica. Sin baterías.</li><li><strong>Híbrido:</strong> Combina ambos, con baterías para respaldo.</li><li><strong>Componentes:</strong> Paneles, inversor, controlador de carga, baterías, protecciones.</li></ul>" },
        { titulo: "5.3 Seguidores MPPT", contenido: "<p>Maximizando la energía:</p><ul style='padding-left:1.5rem;'><li><strong>Problema:</strong> El MPP cambia con la irradiancia y temperatura.</li><li><strong>Solución:</strong> Algoritmo MPPT que ajusta continuamente el punto de operación.</li><li><strong>Algoritmos:</strong> Perturb & Observe (P&O), Incremental Conductance (IncCond).</li><li><strong>Ganancia:</strong> 15-30% más energía comparado con controladores PWM simples.</li></ul>" },
        { titulo: "5.4 Almacenamiento con Baterías", contenido: "<p>Guardando la energía:</p><ul style='padding-left:1.5rem;'><li><strong>Tipos:</strong> Plomo-ácido (baratas, pesadas), Litio-ion (ligeras, caras), Litio LiFePO4 (seguras, larga vida).</li><li><strong>Capacidad:</strong> Medida en Ah o kWh. Ej: 48V 200Ah = 9.6 kWh.</li><li><strong>Ciclos de vida:</strong> Plomo: 500-1000 ciclos. Litio: 3000-10,000 ciclos.</li><li><strong>BMS (Battery Management System):</strong> Protege contra sobrecarga, sobredescarga, desbalance.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Limpia", explicacion: "Sin emisiones de CO2 durante operación." },
      { titulo: "Renovable", explicacion: "Fuente inagotable (sol, viento)." },
      { titulo: "Distribuida", explicacion: "Se puede generar cerca del consumo." },
      { titulo: "Variable", explicacion: "Depende del clima y hora del día." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Sostenibilidad", explicacion: "Reduce dependencia de combustibles fósiles." },
        { titulo: "Autonomía", explicacion: "Energía en lugares remotos sin red." }
      ],
      desventajas: [
        { titulo: "Intermitencia", explicacion: "No genera de noche o con nubes." },
        { titulo: "Costo inicial", explicacion: "Inversión alta en paneles y baterías." }
      ]
    },
    simulador: {
      titulo: "Simulador: Sistema Fotovoltaico Completo",
      descripcion: "Diseña y simula un sistema solar con paneles, inversor y baterías",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t2-tema5-solar.html",
      instrucciones: "Configura el número de paneles, orientación, ubicación geográfica. Simula la generación diaria/anual y dimensiona el banco de baterías."
    },
    cuadroComparativo: {
      titulo: "Tipos de Sistemas Solares",
      columnas: ["Tipo", "Baterías", "Inversor", "Aplicación"],
      filas: [
        ["Off-grid", "Obligatorias", "Off-grid", "Zonas remotas"],
        ["On-grid", "No necesarias", "Grid-tie", "Casas con red"],
        ["Híbrido", "Opcionales", "Híbrido", "Respaldo energético"],
        ["Bombeo solar", "No necesarias", "No requiere", "Riego agrícola"]
      ]
    },
    videos: [
      { titulo: "Energía solar fotovoltaica: de la celda al sistema", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v5_1", duracion: "26:30" },
      { titulo: "Diseño de sistemas off-grid y on-grid", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v5_2", duracion: "24:45" },
      { titulo: "Seguidores MPPT: cómo maximizar la energía solar", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v5_3", duracion: "20:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-005-3ro-t2-6", modulo: "esp-005", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Robótica Avanzada y Visión por Computadora",
    introduccion: "La robótica moderna combina mecánica de precisión, electrónica avanzada, inteligencia artificial y visión por computadora para crear máquinas autónomas que interactúan con el mundo real.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los robots de Boston Dynamics pueden correr, saltar y hacer backflips. Usan dozens de sensores, actuadores y algoritmos de control en tiempo real para mantener el equilibrio." },
    paraQueSirve: "• Comprender la arquitectura de robots autónomos\n• Implementar visión por computadora con cámaras\n• Programar navegación y mapeo (SLAM)\n• Integrar IA para toma de decisiones",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Arquitectura de Robots Autónomos", contenido: "<p>El cerebro del robot:</p><ul style='padding-left:1.5rem;'><li><strong>Sensores:</strong> LIDAR, cámaras, IMU, encoders, ultrasonido, táctiles.</li><li><strong>Procesamiento:</strong> CPU/GPU para visión, MCU para control de motores.</li><li><strong>Actuadores:</strong> Motores DC, servos, actuadores lineales, grippers.</li><li><strong>Comunicación:</strong> ROS (Robot Operating System) para coordinar módulos.</li><li><strong>Energía:</strong> Baterías LiPo o Li-ion con BMS.</li></ul>" },
        { titulo: "6.2 Visión por Computadora", contenido: "<p>Los ojos del robot:</p><ul style='padding-left:1.5rem;'><li><strong>Cámaras:</strong> RGB, profundidad (RealSense, Kinect), térmicas.</li><li><strong>Procesamiento:</strong> OpenCV para detección de objetos, seguimiento, reconocimiento.</li><li><strong>Deep Learning:</strong> Redes neuronales (YOLO, SSD) para detección en tiempo real.</li><li><strong>Aplicaciones:</strong> Navegación, inspección, manipulación, reconocimiento facial.</li></ul>" },
        { titulo: "6.3 Navegación y SLAM", contenido: "<p>Moverse en el mundo:</p><ul style='padding-left:1.5rem;'><li><strong>SLAM:</strong> Simultaneous Localization and Mapping: construir mapa mientras se localiza.</li><li><strong>Sensores:</strong> LIDAR 2D/3D, cámaras estéreo, odometría visual.</li><li><strong>Algoritmos:</strong> Gmapping, Cartographer, ORB-SLAM.</li><li><strong>Planificación de ruta:</strong> A*, Dijkstra, RRT para encontrar caminos óptimos.</li></ul>" },
        { titulo: "6.4 Brazos Robóticos y Manipulación", contenido: "<p>Interactuando con objetos:</p><ul style='padding-left:1.5rem;'><li><strong>Cinemática directa:</strong> Calcular posición del efector final dados los ángulos.</li><li><strong>Cinemática inversa:</strong> Calcular ángulos para alcanzar una posición.</li><li><strong>Control:</strong> Control de posición, velocidad, fuerza/impedancia.</li><li><strong>Aplicaciones:</strong> Ensamblaje, soldadura, pintura, cirugía, servicio.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Autónomo", explicacion: "Toma decisiones sin intervención humana." },
      { titulo: "Adaptable", explicacion: "Se ajusta a cambios en el entorno." },
      { titulo: "Preciso", explicacion: "Movimientos exactos y repetibles." },
      { titulo: "Inteligente", explicacion: "Aprende y mejora con la experiencia." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Productividad", explicacion: "Trabaja 24/7 sin fatiga." },
        { titulo: "Seguridad", explicacion: "Opera en ambientes peligrosos para humanos." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Robots industriales son muy caros." },
        { titulo: "Complejidad", explicacion: "Requiere mantenimiento especializado." }
      ]
    },
    simulador: {
      titulo: "Simulador: Robot con Visión por Computadora",
      descripcion: "Controla un robot virtual que detecta y sigue objetos",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t2-tema6-robot-vision.html",
      instrucciones: "Usa una cámara virtual para detectar objetos de colores. Programa el robot para que los siga o los evite. Visualiza el procesamiento de imagen en tiempo real."
    },
    cuadroComparativo: {
      titulo: "Tipos de Robots",
      columnas: ["Tipo", "Movilidad", "Aplicación", "Ejemplo"],
      filas: [
        ["Brazo industrial", "Fijo", "Manufactura", "KUKA, ABB"],
        ["AGV/AMR", "Ruedas", "Logística", "Amazon warehouse"],
        ["Humanoide", "Bípedo", "Servicio", "Atlas, ASIMO"],
        ["Dron", "Aéreo", "Inspección", "DJI, Parrot"],
        ["Submarino", "Acuático", "Exploración", "ROVs"]
      ]
    },
    videos: [
      { titulo: "Robótica autónoma: sensores y actuadores", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v6_1", duracion: "28:30" },
      { titulo: "Visión por computadora con OpenCV", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v6_2", duracion: "26:45" },
      { titulo: "SLAM y navegación autónoma", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v6_3", duracion: "24:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-005-3ro-t2-7", modulo: "esp-005", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Machine Learning en Sistemas Embebidos (TinyML)",
    introduccion: "TinyML lleva la inteligencia artificial a microcontroladores de bajo consumo, permitiendo que dispositivos pequeños realicen inferencia de modelos de machine learning sin conexión a la nube.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "TensorFlow Lite for Microcontrollers puede ejecutar modelos de reconocimiento de voz en un Arduino Nano, consumiendo menos de 1 mW de potencia." },
    paraQueSirve: "• Comprender los fundamentos de machine learning\n• Implementar modelos de IA en microcontroladores\n• Usar TensorFlow Lite para Microcontrollers\n• Crear aplicaciones de detección y clasificación embebidas",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Fundamentos de Machine Learning", contenido: "<p>Aprendizaje automático:</p><ul style='padding-left:1.5rem;'><li><strong>Supervisado:</strong> Entrenar con datos etiquetados (ej: imágenes de gatos vs perros).</li><li><strong>No supervisado:</strong> Encontrar patrones en datos sin etiquetas (clustering).</li><li><strong>Por refuerzo:</strong> Aprender por prueba y error con recompensas.</li><li><strong>Redes neuronales:</strong> Capas de neuronas artificiales que aprenden representaciones.</li></ul>" },
        { titulo: "7.2 TinyML: IA en Microcontroladores", contenido: "<p>ML en dispositivos pequeños:</p><ul style='padding-left:1.5rem;'><li><strong>Restricciones:</strong> Memoria limitada (KB), bajo consumo (mW), sin GPU.</li><li><strong>Soluciones:</strong> Modelos cuantizados (8-bit), pruning, knowledge distillation.</li><li><strong>Frameworks:</strong> TensorFlow Lite Micro, Edge Impulse, ONNX Runtime Micro.</li><li><strong>Hardware:</strong> Arduino Nano 33 BLE, ESP32, STM32, Cortex-M55 con Ethos-U.</li></ul>" },
        { titulo: "7.3 Aplicaciones de TinyML", contenido: "<p>Casos de uso reales:</p><ul style='padding-left:1.5rem;'><li><strong>Detección de voz:</strong> Wake words ('Hey Google'), comandos simples.</li><li><strong>Visión:</strong> Detección de personas, reconocimiento de gestos.</li><li><strong>Predictivo:</strong> Mantenimiento predictivo de máquinas (vibraciones anormales).</li><li><strong>Salud:</strong> Detección de anomalías en ECG, monitoreo de actividad.</li><li><strong>Agricultura:</strong> Detección de plagas, optimización de riego.</li></ul>" },
        { titulo: "7.4 Flujo de Trabajo TinyML", contenido: "<p>Del entrenamiento al despliegue:</p><ol style='padding-left:1.5rem;'><li><strong>Recolección de datos:</strong> Capturar datos del sensor en el dispositivo.</li><li><strong>Entrenamiento:</strong> En PC/cloud con frameworks como TensorFlow/PyTorch.</li><li><strong>Optimización:</strong> Cuantización, conversión a TFLite.</li><li><strong>Despliegue:</strong> Cargar modelo en el microcontrolador.</li><li><strong>Inferencia:</strong> Ejecutar predicciones en tiempo real.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Eficiente", explicacion: "Bajo consumo de energía y memoria." },
      { titulo: "Autónomo", explicacion: "Funciona sin conexión a internet." },
      { titulo: "Inteligente", explicacion: "Aprende patrones complejos." },
      { titulo: "Compacto", explicacion: "Modelos de pocos KB." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Privacidad", explicacion: "Los datos no salen del dispositivo." },
        { titulo: "Latencia", explicacion: "Inferencia en milisegundos, local." }
      ],
      desventajas: [
        { titulo: "Limitaciones", explicacion: "Modelos pequeños, menos precisos." },
        { titulo: "Complejidad", explicacion: "Requiere conocimientos de ML y embebidos." }
      ]
    },
    simulador: {
      titulo: "Simulador: Clasificador de Imágenes TinyML",
      descripcion: "Entrena y despliega un modelo de clasificación en un microcontrolador virtual",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t2-tema7-tinyml.html",
      instrucciones: "Carga imágenes de entrenamiento, entrena un modelo simple, cuantízalo y simula su ejecución en un microcontrolador virtual."
    },
    cuadroComparativo: {
      titulo: "ML en Cloud vs Edge vs TinyML",
      columnas: ["Característica", "Cloud ML", "Edge ML", "TinyML"],
      filas: [
        ["Hardware", "GPUs potentes", "CPUs/GPUs medianas", "Microcontroladores"],
        ["Latencia", "Alta (segundos)", "Media (ms)", "Baja (ms)"],
        ["Consumo", "Alto (kW)", "Medio (W)", "Bajo (mW)"],
        ["Conectividad", "Requerida", "Opcional", "No necesaria"],
        ["Precisión", "Muy alta", "Alta", "Media"]
      ]
    },
    videos: [
      { titulo: "TinyML: Machine Learning en microcontroladores", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v7_1", duracion: "24:30" },
      { titulo: "TensorFlow Lite para Microcontrollers", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v7_2", duracion: "22:45" },
      { titulo: "Aplicaciones reales de TinyML", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v7_3", duracion: "20:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-005-3ro-t2-8", modulo: "esp-005", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Diseño de PCBs Multicapa y Alta Velocidad",
    introduccion: "Las PCBs modernas de alta velocidad (como las de smartphones y routers) requieren diseños multicapa con control de impedancia, técnicas de enrutamiento avanzadas y consideraciones de integridad de señal.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La placa madre de un iPhone tiene más de 20 capas de cobre, con pistas de menos de 50 micras de ancho (más delgadas que un cabello humano)." },
    paraQueSirve: "• Diseñar PCBs de 4, 6 y 8 capas\n• Implementar control de impedancia para señales de alta velocidad\n• Aplicar técnicas de enrutamiento diferencial y emparejado\n• Validar diseños con simulación de integridad de señal",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 PCBs Multicapa", contenido: "<p>Más allá de 2 capas:</p><ul style='padding-left:1.5rem;'><li><strong>Estructura:</strong> Capas alternas de cobre y prepeg (material aislante).</li><li><strong>Stackup típico 4 capas:</strong> Signal - GND - Power - Signal.</li><li><strong>6-8 capas:</strong> Múltiples planos de tierra y potencia para mejor integridad.</li><li><strong>Vías:</strong> Through-hole, blind, buried, microvias (para HDI).</li><li><strong>Aplicaciones:</strong> Smartphones, routers, GPUs, FPGAs.</li></ul>" },
        { titulo: "8.2 Control de Impedancia", contenido: "<p>Señales de alta velocidad:</p><ul style='padding-left:1.5rem;'><li><strong>Problema:</strong> A frecuencias altas (>100 MHz), las pistas actúan como líneas de transmisión.</li><li><strong>Impedancia característica:</strong> Típicamente 50Ω (single-ended) o 100Ω (diferencial).</li><li><strong>Factores:</strong> Ancho de pista, espesor de dieléctrico, constante dieléctrica (Er).</li><li><strong>Herramientas:</strong> Calculadoras de impedancia (Saturn PCB Toolkit, Polar Instruments).</li></ul>" },
        { titulo: "8.3 Enrutamiento de Señales Críticas", contenido: "<p>Técnicas avanzadas:</p><ul style='padding-left:1.5rem;'><li><strong>Pares diferenciales:</strong> USB, HDMI, Ethernet. Rutas paralelas de igual longitud.</li><li><strong>Longitud emparejada:</strong> Compensar diferencias con serpentinas (meandering).</li><li><strong>Referencia de plano:</strong> Siempre sobre plano de tierra continuo.</li><li><strong>Vías de retorno:</strong> Vías de stitching cerca de cambios de capa.</li><li><strong>Separación:</strong> Mantener señales ruidosas (clock) alejadas de sensibles (analógicas).</li></ul>" },
        { titulo: "8.4 Integridad de Señal y Potencia", contenido: "<p>Validación del diseño:</p><ul style='padding-left:1.5rem;'><li><strong>Reflexiones:</strong> Causadas por discontinuidades de impedancia.</li><li><strong>Crosstalk:</strong> Interferencia entre pistas adyacentes.</li><li><strong>Power Integrity:</strong> Decoupling capacitors, planos de potencia sólidos.</li><li><strong>Simulación:</strong> Herramientas como HyperLynx, Sigrity, ADS.</li><li><strong>Medición:</strong> TDR (Time Domain Reflectometry) para verificar impedancia.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Complejo", explicacion: "Requiere conocimientos avanzados de EM." },
      { titulo: "Preciso", explicacion: "Tolerancias de ±10% en impedancia." },
      { titulo: "Costoso", explicacion: "Fabricación y validación caras." },
      { titulo: "Crítico", explicacion: "Errores causan fallos intermitentes." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Densidad", explicacion: "Más componentes en menos espacio." },
        { titulo: "Rendimiento", explicacion: "Señales limpias a alta velocidad." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "4-8 capas cuesta 3-5× más que 2 capas." },
        { titulo: "Fabricación", explicacion: "Requiere proveedores especializados." }
      ]
    },
    simulador: {
      titulo: "Simulador: Calculadora de Impedancia de Pistas",
      descripcion: "Calcula la impedancia de pistas microstrip y stripline",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t2-tema8-pcb-avanzado.html",
      instrucciones: "Ajusta ancho de pista, espesor de dieléctrico y constante dieléctrica. Observa cómo cambia la impedancia característica."
    },
    cuadroComparativo: {
      titulo: "Tipos de PCB por Capas",
      columnas: ["Capas", "Complejidad", "Costo relativo", "Aplicación típica"],
      filas: [
        ["1-2", "Baja", "1×", "Prototipos, hobby"],
        ["4", "Media", "2-3×", "IoT, embebidos"],
        ["6-8", "Alta", "4-6×", "Smartphones, routers"],
        ["10+", "Muy alta", "8-10×", "GPUs, FPGAs, servidores"]
      ]
    },
    videos: [
      { titulo: "Diseño de PCBs multicapa desde cero", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v8_1", duracion: "32:30" },
      { titulo: "Control de impedancia en PCBs de alta velocidad", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v8_2", duracion: "28:45" },
      { titulo: "Integridad de señal y simulación", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v8_3", duracion: "26:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-005-3ro-t2-9", modulo: "esp-005", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Ciberseguridad en Sistemas Embebidos e IoT",
    introduccion: "Con miles de millones de dispositivos IoT conectados, la ciberseguridad se ha vuelto crítica. Un dispositivo vulnerable puede ser la puerta de entrada a ataques que comprometan redes enteras o infraestructura crítica.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El ataque Mirai de 2016 infectó más de 600,000 dispositivos IoT (cámaras, routers) con contraseñas por defecto, lanzando un ataque DDoS que tumbó servicios como Twitter y Netflix." },
    paraQueSirve: "• Identificar vulnerabilidades comunes en dispositivos IoT\n• Implementar prácticas de secure coding en embebidos\n• Configurar autenticación y cifrado en comunicaciones\n• Diseñar arquitecturas IoT seguras",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Amenazas en Sistemas Embebidos", contenido: "<p>Vectores de ataque comunes:</p><ul style='padding-left:1.5rem;'><li><strong>Físicos:</strong> Extracción de firmware, glitching, side-channel attacks.</li><li><strong>Red:</strong> Man-in-the-middle, spoofing, replay attacks.</li><li><strong>Software:</strong> Buffer overflows, inyección de código, credenciales hardcodeadas.</li><li><strong>Supply chain:</strong> Componentes comprometidos en fabricación.</li></ul>" },
        { titulo: "9.2 Secure Boot y Firmware Signing", contenido: "<p>Arranque seguro:</p><ul style='padding-left:1.5rem;'><li><strong>Cadena de confianza:</strong> ROM → Bootloader → Firmware → Aplicación.</li><li><strong>Firma digital:</strong> Cada etapa verifica la firma criptográfica de la siguiente.</li><li><strong>Claves:</strong> Almacenadas en hardware seguro (Secure Element, TPM, HSM).</li><li><strong>Actualizaciones:</strong> OTA firmadas y verificadas antes de instalar.</li></ul>" },
        { titulo: "9.3 Cifrado y Autenticación", contenido: "<p>Protegiendo comunicaciones:</p><ul style='padding-left:1.5rem;'><li><strong>Cifrado en tránsito:</strong> TLS/SSL para HTTPS, MQTT over TLS.</li><li><strong>Cifrado en reposo:</strong> AES-256 para datos almacenados en Flash.</li><li><strong>Autenticación:</strong> Certificados X.509, tokens JWT, OAuth 2.0.</li><li><strong>Claves:</strong> Nunca hardcodeadas; usar secure storage o provisioning.</li></ul>" },
        { titulo: "9.4 Estándares y Mejores Prácticas", contenido: "<p>Marcos de seguridad:</p><ul style='padding-left:1.5rem;'><li><strong>OWASP IoT Top 10:</strong> Lista de vulnerabilidades más críticas.</li><li><strong>IEC 62443:</strong> Estándar de ciberseguridad industrial.</li><li><strong>NIST IoT Guidelines:</strong> Recomendaciones para fabricantes.</li><li><strong>Privacy by Design:</strong> Minimizar recolección de datos, cifrado por defecto.</li><li><strong>Penetration testing:</strong> Pruebas de seguridad regulares.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Crítico", explicacion: "Fallos de seguridad pueden ser catastróficos." },
      { titulo: "Multicapa", explicacion: "Defensa en profundidad (hardware + software + red)." },
      { titulo: "Evolutivo", explicacion: "Nuevas amenazas constantemente." },
      { titulo: "Regulatorio", explicacion: "Cumplimiento legal obligatorio." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección", explicacion: "Previene ataques y pérdida de datos." },
        { titulo: "Confianza", explicacion: "Clientes y reguladores confían en el producto." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Hardware seguro y desarrollo seguro son caros." },
        { titulo: "Complejidad", explicacion: "Agrega complejidad al diseño y mantenimiento." }
      ]
    },
    simulador: {
      titulo: "Simulador: Análisis de Vulnerabilidades IoT",
      descripcion: "Identifica y corrige vulnerabilidades en un dispositivo IoT virtual",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t2-tema9-ciberseguridad.html",
      instrucciones: "Analiza un dispositivo IoT con vulnerabilidades comunes (credenciales default, firmware sin firmar, puertos abiertos). Aplica parches y verifica la seguridad."
    },
    cuadroComparativo: {
      titulo: "Niveles de Seguridad IoT",
      columnas: ["Nivel", "Medidas", "Costo", "Aplicación"],
      filas: [
        ["Básico", "Contraseñas únicas, actualizaciones", "Bajo", "Dispositivos consumer"],
        ["Medio", "Cifrado TLS, secure boot", "Medio", "IoT industrial"],
        ["Alto", "Secure element, HSM, pentesting", "Alto", "Infraestructura crítica"],
        ["Máximo", "Air-gap, redundancia, certificaciones", "Muy alto", "Militar/nuclear"]
      ]
    },
    videos: [
      { titulo: "Ciberseguridad en IoT: amenazas y defensas", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v9_1", duracion: "26:30" },
      { titulo: "Secure boot y firmware signing", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v9_2", duracion: "24:45" },
      { titulo: "OWASP IoT Top 10 explicado", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v9_3", duracion: "22:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-005-3ro-t2-10", modulo: "esp-005", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Proyecto Final de Carrera: Sistema IoT Industrial",
    introduccion: "El proyecto culminante del programa integra todos los conocimientos: electrónica de potencia, sistemas embebidos, comunicaciones, control y ciberseguridad en un sistema IoT industrial completo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los proyectos de fin de carrera bien documentados son el 70% del éxito en entrevistas de trabajo para ingenieros electrónicos. Las empresas valoran más un proyecto funcional que las calificaciones." },
    paraQueSirve: "• Integrar todos los conocimientos del programa en un proyecto real\n• Diseñar un sistema IoT industrial completo\n• Implementar prácticas profesionales de ingeniería\n• Preparar un portafolio demostrable para el mundo laboral",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Definición del Proyecto", contenido: "<p>Alcance y objetivos:</p><ul style='padding-left:1.5rem;'><li><strong>Problema:</strong> Identificar una necesidad real de la industria local.</li><li><strong>Objetivos:</strong> SMART (Específicos, Medibles, Alcanzables, Relevantes, Temporales).</li><li><strong>Alcance:</strong> Qué incluye y qué NO incluye el proyecto.</li><li><strong>Stakeholders:</strong> Quiénes se benefician y quiénes afectan el proyecto.</li></ul>" },
        { titulo: "10.2 Diseño del Sistema", contenido: "<p>Arquitectura completa:</p><ul style='padding-left:1.5rem;'><li><strong>Hardware:</strong> Selección de MCU, sensores, actuadores, fuente, PCB.</li><li><strong>Firmware:</strong> Arquitectura de software, RTOS, drivers, protocolos.</li><li><strong>Comunicaciones:</strong> WiFi/LoRa/Cellular, MQTT/HTTP, cloud platform.</li><li><strong>Backend:</strong> Base de datos, API, dashboard, alertas.</li><li><strong>Seguridad:</strong> Autenticación, cifrado, secure boot, actualizaciones OTA.</li></ul>" },
        { titulo: "10.3 Implementación y Pruebas", contenido: "<p>Metodología ágil:</p><ul style='padding-left:1.5rem;'><li><strong>Sprints:</strong> Iteraciones de 2 semanas con entregables funcionales.</li><li><strong>Prototipado:</strong> Protoboard → PCB custom → Producto final.</li><li><strong>Testing:</strong> Unitario, integración, sistema, aceptación.</li><li><strong>Documentación:</strong> Código comentado, diagramas, manual de usuario.</li></ul>" },
        { titulo: "10.4 Presentación y Defensa", contenido: "<p>Demostración profesional:</p><ul style='padding-left:1.5rem;'><li><strong>Demo en vivo:</strong> Sistema funcionando con casos de uso reales.</li><li><strong>Documentación técnica:</strong> Esquemáticos, PCB, código fuente, BOM.</li><li><strong>Video:</strong> Demostración de 3-5 minutos del sistema.</li><li><strong>Defensa:</strong> Presentación de 15 min + 10 min de preguntas.</li><li><strong>Portafolio:</strong> Repositorio GitHub con README profesional.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Une todos los conocimientos del programa." },
      { titulo: "Profesional", explicacion: "Nivel de ingeniería, no académico." },
      { titulo: "Innovador", explicacion: "Aporta valor real a la industria." },
      { titulo: "Documentado", explicacion: "Listo para reproducir o comercializar." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Portafolio", explicacion: "Demostración tangible de habilidades." },
        { titulo: "Experiencia", explicacion: "Simula flujo de trabajo profesional." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Requiere 3-6 meses de trabajo." },
        { titulo: "Recursos", explicacion: "Componentes, PCBs, servicios cloud." }
      ]
    },
    simulador: {
      titulo: "Simulador: Planificador de Proyecto IoT",
      descripcion: "Diseña la arquitectura completa de tu sistema IoT",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t2-tema10-proyecto-iot.html",
      instrucciones: "Selecciona componentes, define arquitectura, genera diagrama de bloques automático, BOM y cronograma de implementación."
    },
    cuadroComparativo: {
      titulo: "Criterios de Evaluación del Proyecto Final",
      columnas: ["Criterio", "Peso", "Indicador de excelencia"],
      filas: [
        ["Innovación", "20%", "Solución original a problema real"],
        ["Complejidad técnica", "25%", "Uso avanzado de múltiples tecnologías"],
        ["Funcionalidad", "25%", "Sistema completo y operativo"],
        ["Documentación", "15%", "Profesional, reproducible"],
        ["Presentación", "15%", "Clara, convincente, demo fluida"]
      ]
    },
    videos: [
      { titulo: "Cómo gestionar un proyecto de ingeniería", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v10_1", duracion: "24:30" },
      { titulo: "Ejemplos de proyectos IoT industriales", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v10_2", duracion: "28:45" },
      { titulo: "Cómo presentar tu proyecto final", url: "https://www.youtube.com/watch?v=esp005_3ro_t2_v10_3", duracion: "20:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];