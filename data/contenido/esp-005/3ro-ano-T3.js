/**
 * ESP-005: Fundamentos de Electricidad y Electrónica
 * Nivel: 3ro BTI | Trimestre 3
 * 10 temas de Proyectos Avanzados, IA, Robótica Móvil y Tecnologías Emergentes
 */

export const temasEsp005_3ro_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-005-3ro-t3-1", modulo: "esp-005", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Sistemas SCADA y HMI Industriales",
    introduccion: "SCADA (Supervisory Control and Data Acquisition) es el sistema nervioso central de las plantas industriales modernas. Permite supervisar, controlar y registrar procesos a gran escala desde una interfaz centralizada.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El ataque Stuxnet de 2010 fue el primer ciberarma conocida, diseñada específicamente para sabotear sistemas SCADA de centrifugadoras nucleares en Irán." },
    paraQueSirve: "• Comprender la arquitectura de un sistema SCADA\n• Diseñar interfaces HMI (Human Machine Interface) profesionales\n• Implementar adquisición de datos y alarmas\n• Integrar SCADA con PLCs y sistemas IoT",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Arquitectura SCADA", contenido: "<p>Los 4 niveles de un sistema SCADA:</p><ul style='padding-left:1.5rem;'><li><strong>Nivel de campo:</strong> Sensores y actuadores (temperatura, presión, válvulas).</li><li><strong>Nivel de control:</strong> PLCs, RTUs (Remote Terminal Units) que ejecutan la lógica.</li><li><strong>Nivel de supervisión:</strong> Servidores SCADA, bases de datos históricas.</li><li><strong>Nivel empresarial:</strong> HMI, dashboards, reportes, integración con ERP.</li></ul>" },
        { titulo: "1.2 Diseño de HMI", contenido: "<p>Interfaces efectivas para operadores:</p><ul style='padding-left:1.5rem;'><li><strong>Principios:</strong> Claridad, consistencia, jerarquía visual, feedback inmediato.</li><li><strong>Elementos:</strong> Mimic diagrams (réplicas del proceso), tendencias, alarmas, controles.</li><li><strong>Colores:</strong> Verde=normal, Amarillo=advertencia, Rojo=alarma, Gris=offline.</li><li><strong>Herramientas:</strong> Ignition, WinCC, FactoryTalk, Node-RED.</li></ul>" },
        { titulo: "1.3 Adquisición y Registro de Datos", contenido: "<p>Historian y tendencias:</p><ul style='padding-left:1.5rem;'><li><strong>Historian:</strong> Base de datos optimizada para series de tiempo (ej: InfluxDB, OSIsoft PI).</li><li><strong>Sampling:</strong> Frecuencia de muestreo según criticidad (1s a 1h).</li><li><strong>Compresión:</strong> Algoritmos como 'swinging door' para reducir almacenamiento.</li><li><strong>Análisis:</strong> Detección de anomalías, predicción de fallos.</li></ul>" },
        { titulo: "1.4 Integración SCADA-IoT", contenido: "<p>La convergencia OT/IT:</p><ul style='padding-left:1.5rem;'><li><strong>Protocolos:</strong> OPC UA como puente universal entre PLCs y la nube.</li><li><strong>Edge Computing:</strong> Procesamiento local antes de enviar a la nube.</li><li><strong>Digital Twin:</strong> Réplica virtual del proceso en tiempo real.</li><li><strong>Ciberseguridad:</strong> Segmentación de red, autenticación, cifrado.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Centralizado", explicacion: "Control unificado de toda la planta." },
      { titulo: "Tiempo real", explicacion: "Monitoreo y respuesta inmediata." },
      { titulo: "Histórico", explicacion: "Registro de datos para análisis." },
      { titulo: "Escalable", explicacion: "De una máquina a miles." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Visibilidad", explicacion: "Panorama completo del proceso." },
        { titulo: "Eficiencia", explicacion: "Detección temprana de problemas." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Licencias y hardware caros." },
        { titulo: "Complejidad", explicacion: "Requiere especialistas." }
      ]
    },
    simulador: {
      titulo: "Simulador: Dashboard SCADA Virtual",
      descripcion: "Diseña una interfaz HMI con alarmas y tendencias",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t3-tema1-scada.html",
      instrucciones: "Crea un dashboard con medidores, gráficos de tendencia y alarmas para un proceso industrial simulado."
    },
    cuadroComparativo: {
      titulo: "SCADA vs IoT Platform",
      columnas: ["Característica", "SCADA Tradicional", "Plataforma IoT"],
      filas: [
        ["Alcance", "Planta industrial", "Global (miles de dispositivos)"],
        ["Protocolos", "Modbus, OPC, DNP3", "MQTT, HTTP, CoAP"],
        ["Latencia", "Muy baja (ms)", "Variable"],
        ["Costo", "Alto (licencias)", "Bajo (open source)"],
        ["Escalabilidad", "Limitada", "Muy alta (cloud)"]
      ]
    },
    videos: [
      { titulo: "Sistemas SCADA desde cero", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v1_1", duracion: "26:30" },
      { titulo: "Diseño de HMI profesionales", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v1_2", duracion: "22:45" },
      { titulo: "Integración SCADA con IoT y OPC UA", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v1_3", duracion: "24:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-005-3ro-t3-2", modulo: "esp-005", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Vehículos Eléctricos y BMS (Battery Management System)",
    introduccion: "La electromovilidad está revolucionando el transporte. Los vehículos eléctricos (EV) requieren electrónica de potencia avanzada, gestión térmica y sistemas BMS sofisticados para manejar baterías de alta energía de forma segura.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un Tesla Model S tiene más de 7,000 celdas de batería 18650 gestionadas por un BMS que monitorea cada celda individualmente miles de veces por segundo." },
    paraQueSirve: "• Comprender la arquitectura de un vehículo eléctrico\n• Diseñar sistemas BMS para baterías de litio\n• Implementar balanceo de celdas y protección\n• Entender los sistemas de carga (AC/DC, V2G)",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Arquitectura de un Vehículo Eléctrico", contenido: "<p>Componentes principales:</p><ul style='padding-left:1.5rem;'><li><strong>Batería (HV):</strong> 400-800V DC, 50-100 kWh.</li><li><strong>Inversor de tracción:</strong> Convierte DC a AC trifásica para el motor.</li><li><strong>Motor eléctrico:</strong> Típicamente AC síncrono de imanes permanentes.</li><li><strong>Cargador onboard (OBC):</strong> Convierte AC de red a DC para la batería.</li><li><strong>DC-DC converter:</strong> Baja 400V a 12V para accesorios.</li><li><strong>VCU (Vehicle Control Unit):</strong> El 'cerebro' que coordina todo.</li></ul>" },
        { titulo: "2.2 Battery Management System (BMS)", contenido: "<p>El guardián de la batería:</p><ul style='padding-left:1.5rem;'><li><strong>Funciones:</strong> Medición de voltaje, corriente y temperatura de cada celda.</li><li><strong>Estimación SOC:</strong> State of Charge (% de carga restante).</li><li><strong>Estimación SOH:</strong> State of Health (degradación de la batería).</li><li><strong>Protecciones:</strong> Sobre-voltaje, bajo-voltaje, sobre-corriente, sobre-temperatura.</li><li><strong>Comunicación:</strong> CAN bus con el VCU.</li></ul>" },
        { titulo: "2.3 Balanceo de Celdas", contenido: "<p>Mantener la batería saludable:</p><ul style='padding-left:1.5rem;'><li><strong>Problema:</strong> Las celdas se desbalancean con el uso, reduciendo la capacidad útil.</li><li><strong>Balanceo pasivo:</strong> Disipa energía de celdas con más carga mediante resistencias (simple pero ineficiente).</li><li><strong>Balanceo activo:</strong> Transfiere energía entre celdas usando capacitores o inductores (eficiente pero complejo).</li><li><strong>Topologías:</strong> Flyback, switched capacitor, inductor compartido.</li></ul>" },
        { titulo: "2.4 Sistemas de Carga", contenido: "<p>Del enchufe a la batería:</p><ul style='padding-left:1.5rem;'><li><strong>Nivel 1 (AC lento):</strong> 120V, 1.4 kW, 8-12 horas.</li><li><strong>Nivel 2 (AC rápido):</strong> 240V, 7-22 kW, 2-6 horas.</li><li><strong>DC Fast Charge:</strong> 50-350 kW, 20-40 minutos al 80%.</li><li><strong>V2G (Vehicle to Grid):</strong> El EV devuelve energía a la red en horas pico.</li><li><strong>Estándares:</strong> CCS, CHAdeMO, Tesla Supercharger, NACS.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Alta potencia", explicacion: "Maneja cientos de kW." },
      { titulo: "Seguro", explicacion: "Múltiples capas de protección." },
      { titulo: "Eficiente", explicacion: "Recuperación de energía en frenado." },
      { titulo: "Conectado", explicacion: "Telemetría y actualizaciones OTA." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Cero emisiones", explicacion: "No contamina localmente." },
        { titulo: "Bajo mantenimiento", explicacion: "Menos piezas móviles que un motor térmico." }
      ],
      desventajas: [
        { titulo: "Autonomía", explicacion: "Limitada por la batería." },
        { titulo: "Tiempo de carga", explicacion: "Mayor que llenar gasolina." }
      ]
    },
    simulador: {
      titulo: "Simulador: BMS y Balanceo de Celdas",
      descripcion: "Simula el comportamiento de un pack de baterías con BMS",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t3-tema2-bms.html",
      instrucciones: "Observa cómo el BMS monitorea cada celda, balancea cargas y protege contra condiciones peligrosas."
    },
    cuadroComparativo: {
      titulo: "Tipos de Baterías para EV",
      columnas: ["Tipo", "Densidad Energética", "Ciclos de Vida", "Seguridad"],
      filas: [
        ["NMC (Li-ion)", "Alta", "1000-2000", "Media"],
        ["LFP (LiFePO4)", "Media", "3000-5000", "Alta"],
        ["NCA (Tesla)", "Muy alta", "1000-1500", "Media-Baja"],
        ["Sólido (futuro)", "Muy alta", "5000+", "Muy alta"]
      ]
    },
    videos: [
      { titulo: "Arquitectura de vehículos eléctricos", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v2_1", duracion: "24:30" },
      { titulo: "Diseño de BMS para baterías de litio", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v2_2", duracion: "26:45" },
      { titulo: "Balanceo activo vs pasivo de celdas", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v2_3", duracion: "20:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-005-3ro-t3-3", modulo: "esp-005", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Impresión 3D y Manufactura Aditiva en Electrónica",
    introduccion: "La impresión 3D está transformando la fabricación de prototipos electrónicos, desde carcasas personalizadas hasta circuitos impresos con tinta conductora y componentes embebidos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La NASA está investigando impresión 3D de circuitos electrónicos en el espacio para reparar satélites sin necesidad de repuestos físicos." },
    paraQueSirve: "• Utilizar impresoras 3D FDM y resina para prototipos\n• Diseñar carcasas electrónicas con CAD\n• Explorar la impresión de circuitos con tinta conductora\n• Integrar componentes electrónicos durante la impresión",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Tecnologías de Impresión 3D", contenido: "<p>Métodos principales:</p><ul style='padding-left:1.5rem;'><li><strong>FDM (Fused Deposition Modeling):</strong> Extrusión de filamento plástico (PLA, ABS, PETG). La más común y económica.</li><li><strong>SLA (Stereolithography):</strong> Curado de resina con láser. Alta resolución, ideal para detalles finos.</li><li><strong>SLS (Selective Laser Sintering):</strong> Sinterizado de polvo con láser. Piezas funcionales sin soportes.</li><li><strong>PolyJet:</strong> Inyección de fotopolímeros. Multicolor y multimaterial.</li></ul>" },
        { titulo: "3.2 Diseño de Carcasas con CAD", contenido: "<p>De la idea al modelo 3D:</p><ul style='padding-left:1.5rem;'><li><strong>Software:</strong> Fusion 360, FreeCAD, SolidWorks, Tinkercad (principiantes).</li><li><strong>Consideraciones:</strong> Tolerancias (0.2-0.5mm), ventilación, acceso a conectores, montaje de PCB.</li><li><strong>Insertos roscados:</strong> Tuercas de latón insertadas en caliente para tornillos.</li><li><strong>Encaje a presión:</strong> Clips diseñados para ensamblaje sin tornillos.</li></ul>" },
        { titulo: "3.3 Electrónica Impresa (Printed Electronics)", contenido: "<p>El futuro de los circuitos:</p><ul style='padding-left:1.5rem;'><li><strong>Tintas conductoras:</strong> Nanopartículas de plata, cobre o grafeno.</li><li><strong>Técnicas:</strong> Inkjet printing, aerosol jet, screen printing.</li><li><strong>Aplicaciones:</strong> Antenas RFID, sensores flexibles, wearables, etiquetas inteligentes.</li><li><strong>Limitaciones:</strong> Conductividad menor que el cobre tradicional.</li></ul>" },
        { titulo: "3.4 Componentes Embebidos en Impresión 3D", contenido: "<p>Electrónica dentro de la pieza:</p><ul style='padding-left:1.5rem;'><li><strong>Pausa en capa:</strong> Detener la impresión para insertar componentes (imanes, LEDs, cables).</li><li><strong>Canales internos:</strong> Espacios huecos para cableado o refrigeración líquida.</li><li><strong>Aplicaciones:</strong> Robots blandos, prótesis con sensores, dispositivos IoT personalizados.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Personalizable", explicacion: "Cada pieza puede ser única." },
      { titulo: "Rápida", explicacion: "Prototipos en horas, no semanas." },
      { titulo: "Sustractiva vs Aditiva", explicacion: "Solo se usa material donde se necesita." },
      { titulo: "Compleja", explicacion: "Geometrías imposibles con métodos tradicionales." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Iteración rápida", explicacion: "Diseña, imprime, prueba, repite." },
        { titulo: "Bajo costo", explicacion: "Ideal para pequeñas series." }
      ],
      desventajas: [
        { titulo: "Velocidad", explicacion: "Lenta para producción en masa." },
        { titulo: "Acabado", explicacion: "Requiere post-procesado." }
      ]
    },
    simulador: {
      titulo: "Simulador: Diseño de Carcasa para PCB",
      descripcion: "Diseña una carcasa 3D para tu proyecto electrónico",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t3-tema3-impresion3d.html",
      instrucciones: "Importa las dimensiones de tu PCB y diseña una carcasa con ventilación, conectores y montaje."
    },
    cuadroComparativo: {
      titulo: "FDM vs SLA vs SLS",
      columnas: ["Tecnología", "Resolución", "Costo", "Uso típico"],
      filas: [
        ["FDM", "0.1-0.3 mm", "$", "Prototipos funcionales"],
        ["SLA", "0.025-0.1 mm", "$$", "Detalles finos, joyería"],
        ["SLS", "0.1-0.2 mm", "$$$", "Piezas finales, ingeniería"]
      ]
    },
    videos: [
      { titulo: "Impresión 3D para electrónica: guía completa", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v3_1", duracion: "22:30" },
      { titulo: "Diseño de carcasas con Fusion 360", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v3_2", duracion: "28:45" },
      { titulo: "Electrónica impresa: el futuro de los circuitos", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v3_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-005-3ro-t3-4", modulo: "esp-005", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Inteligencia Artificial Aplicada a la Electrónica",
    introduccion: "La IA está transformando la electrónica: desde el diseño automático de circuitos hasta el mantenimiento predictivo y la optimización de sistemas. Comprender estas herramientas es esencial para el ingeniero del futuro.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Google usó IA para diseñar un chip TPU (Tensor Processing Unit) que superó el diseño hecho por humanos en rendimiento y eficiencia energética." },
    paraQueSirve: "• Aplicar machine learning al diagnóstico de fallas electrónicas\n• Usar redes neuronales para procesamiento de señales\n• Implementar visión artificial en sistemas embebidos\n• Optimizar diseños con algoritmos genéticos",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 IA para Diagnóstico de Fallas", contenido: "<p>Detección inteligente de problemas:</p><ul style='padding-left:1.5rem;'><li><strong>Clasificación:</strong> Modelos que identifican el tipo de falla (corto, abierto, componente dañado) a partir de mediciones.</li><li><strong>Detección de anomalías:</strong> Autoencoders que aprenden el comportamiento normal y alertan desviaciones.</li><li><strong>Datos:</strong> Voltajes, corrientes, temperaturas, vibraciones, imágenes térmicas.</li><li><strong>Ejemplo:</strong> Detección de soldaduras frías por visión computacional.</li></ul>" },
        { titulo: "4.2 Redes Neuronales para Procesamiento de Señales", contenido: "<p>Deep Learning en señales:</p><ul style='padding-left:1.5rem;'><li><strong>CNN (Convolutional):</strong> Para espectrogramas de audio o imágenes de osciloscopio.</li><li><strong>RNN/LSTM:</strong> Para series de tiempo (consumo energético, vibraciones).</li><li><strong>Transformers:</strong> Para secuencias largas y atención a patrones.</li><li><strong>Aplicaciones:</strong> Reconocimiento de voz, detección de fallos en motores, ECG médico.</li></ul>" },
        { titulo: "4.3 Visión Artificial en Sistemas Embebidos", contenido: "<p>Ojos inteligentes:</p><ul style='padding-left:1.5rem;'><li><strong>Hardware:</strong> Raspberry Pi con cámara, Jetson Nano, ESP32-CAM, Kendryte K210.</li><li><strong>Frameworks:</strong> TensorFlow Lite, PyTorch Mobile, OpenCV.</li><li><strong>Aplicaciones:</strong> Reconocimiento facial, lectura de placas, inspección de calidad, robots autónomos.</li><li><strong>Optimización:</strong> Quantización, pruning, knowledge distillation para ejecutar en hardware limitado.</li></ul>" },
        { titulo: "4.4 Diseño Asistido por IA", contenido: "<p>IA que diseña circuitos:</p><ul style='padding-left:1.5rem;'><li><strong>Auto-routing:</strong> Algoritmos que optimizan el enrutado de PCBs (ej: Autodesk Circuits).</li><li><strong>Optimización de componentes:</strong> Selección automática de valores para cumplir especificaciones.</li><li><strong>Algoritmos genéticos:</strong> Evolución de diseños para optimizar múltiples objetivos.</li><li><strong>Generación de código:</strong> IA que escribe firmware a partir de especificaciones (ej: GitHub Copilot).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Adaptativa", explicacion: "Aprende de los datos." },
      { titulo: "Predictiva", explicacion: "Anticipa fallos y comportamientos." },
      { titulo: "Automatizada", explicacion: "Reduce intervención humana." },
      { titulo: "Escalable", explicacion: "Mejora con más datos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Optimiza procesos complejos." },
        { titulo: "Precisión", explicacion: "Detecta patrones imperceptibles." }
      ],
      desventajas: [
        { titulo: "Caja negra", explicacion: "Difícil de interpretar." },
        { titulo: "Datos", explicacion: "Requiere grandes datasets de calidad." }
      ]
    },
    simulador: {
      titulo: "Simulador: Clasificador de Fallas con IA",
      descripcion: "Entrena un modelo simple para diagnosticar fallas electrónicas",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t3-tema4-ia.html",
      instrucciones: "Carga datos de mediciones de circuitos buenos y fallados. Entrena un clasificador y prueba con nuevos datos."
    },
    cuadroComparativo: {
      titulo: "IA Tradicional vs Deep Learning",
      columnas: ["Característica", "ML Clásico", "Deep Learning"],
      filas: [
        ["Datos necesarios", "Pocos (100s)", "Muchos (1000s+)"],
        ["Feature engineering", "Manual", "Automático"],
        ["Interpretabilidad", "Alta", "Baja"],
        ["Hardware", "CPU", "GPU/TPU"],
        ["Aplicación típica", "Tablas, señales simples", "Imágenes, audio, texto"]
      ]
    },
    videos: [
      { titulo: "IA aplicada a la electrónica industrial", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v4_1", duracion: "24:30" },
      { titulo: "Visión artificial con Raspberry Pi", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v4_2", duracion: "26:45" },
      { titulo: "Diseño de circuitos asistido por IA", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v4_3", duracion: "20:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-005-3ro-t3-5", modulo: "esp-005", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Drones y Sistemas Aéreos No Tripulados (UAV)",
    introduccion: "Los drones combinan electrónica de potencia, control automático, comunicaciones y visión por computadora. Son una plataforma perfecta para integrar todos los conocimientos del programa.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El mercado de drones crecerá a más de $50 mil millones para 2030, con aplicaciones en agricultura, logística, inspección industrial y defensa." },
    paraQueSirve: "• Comprender la arquitectura electrónica de un dron\n• Programar controladores de vuelo\n• Implementar navegación autónoma con GPS y visión\n• Diseñar sistemas de comunicación drone-tierra",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Arquitectura de un Dron", contenido: "<p>Componentes electrónicos:</p><ul style='padding-left:1.5rem;'><li><strong>Frame:</strong> Estructura (carbono, plástico impreso).</li><li><strong>Motores:</strong> Brushless outrunner (ej: 2212 920KV).</li><li><strong>ESCs:</strong> Controladores electrónicos de velocidad (30-120A).</li><li><strong>Flight Controller:</strong> STM32 con IMU (MPU6000), barómetro, magnetómetro.</li><li><strong>Batería:</strong> LiPo 3S-6S (11-22V), alta tasa de descarga (C-rating).</li><li><strong>Radio:</strong> Transmisor 2.4GHz (ELRS, Crossfire) + receptor.</li><li><strong>Video:</strong> Cámara FPV 5.8GHz o digital (DJI, Walksnail).</li></ul>" },
        { titulo: "5.2 Control de Vuelo y PID", contenido: "<p>Estabilización automática:</p><ul style='padding-left:1.5rem;'><li><strong>3 lazos PID:</strong> Roll, Pitch, Yaw (cada eje tiene su controlador).</li><li><strong>Sensores:</strong> Giroscopio (velocidad angular), acelerómetro (inclinación), magnetómetro (rumbo).</li><li><strong>Filtro:</strong> Complementario o Kalman para fusionar sensores.</li><li><strong>Firmware:</strong> Betaflight, ArduPilot, PX4 (open source).</li></ul>" },
        { titulo: "5.3 Navegación Autónoma", contenido: "<p>Volar sin piloto:</p><ul style='padding-left:1.5rem;'><li><strong>GPS:</strong> Posicionamiento global (precisión 2-5m, RTK: cm).</li><li><strong>Waypoints:</strong> Puntos de ruta preprogramados.</li><li><strong>Obstacle avoidance:</strong> LIDAR, ultrasonido, visión estéreo.</li><li><strong>Return to Home:</strong> Función de seguridad automática.</li><li><strong>SLAM:</strong> Mapeo y localización en interiores sin GPS.</li></ul>" },
        { titulo: "5.4 Aplicaciones Profesionales", contenido: "<p>Más allá del hobby:</p><ul style='padding-left:1.5rem;'><li><strong>Agricultura de precisión:</strong> Fumigación, monitoreo de cultivos con multispectral.</li><li><strong>Inspección industrial:</strong> Torres, paneles solares, líneas eléctricas.</li><li><strong>Fotogrametría:</strong> Mapas 3D y modelos digitales del terreno.</li><li><strong>Logística:</strong> Entrega de paquetes (Amazon Prime Air, Wing).</li><li><strong>Defensa:</strong> Vigilancia, reconocimiento, kamikaze drones.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Autónomo", explicacion: "Vuela solo con programación." },
      { titulo: "Ágil", explicacion: "Maniobras rápidas y precisas." },
      { titulo: "Conectado", explicacion: "Telemetría en tiempo real." },
      { titulo: "Versátil", explicacion: "Múltiples aplicaciones." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Acceso", explicacion: "Llega a lugares peligrosos o inaccesibles." },
        { titulo: "Eficiencia", explicacion: "Más rápido y barato que métodos tradicionales." }
      ],
      desventajas: [
        { titulo: "Autonomía", explicacion: "20-40 minutos típicos." },
        { titulo: "Regulación", explicacion: "Restricciones legales de vuelo." }
      ]
    },
    simulador: {
      titulo: "Simulador: Control de Vuelo de Dron",
      descripcion: "Ajusta los parámetros PID y observa la estabilidad del dron",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t3-tema5-dron.html",
      instrucciones: "Modifica Kp, Ki, Kd para roll, pitch y yaw. Observa cómo responde el dron virtual a perturbaciones."
    },
    cuadroComparativo: {
      titulo: "Tipos de Drones",
      columnas: ["Tipo", "Autonomía", "Carga útil", "Aplicación"],
      filas: [
        ["Quadcopter", "20-30 min", "0.5-2 kg", "Fotografía, hobby"],
        ["Hexacopter", "25-35 min", "2-5 kg", "Cine profesional"],
        ["Ala fija", "1-4 horas", "1-10 kg", "Mapeo, vigilancia"],
        ["VTOL híbrido", "1-2 horas", "2-5 kg", "Inspección, logística"]
      ]
    },
    videos: [
      { titulo: "Electrónica de un dron: componentes y funcionamiento", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v5_1", duracion: "26:30" },
      { titulo: "Programación de controladores de vuelo con ArduPilot", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v5_2", duracion: "28:45" },
      { titulo: "Navegación autónoma y SLAM en drones", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v5_3", duracion: "22:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-005-3ro-t3-6", modulo: "esp-005", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Bioelectrónica y Dispositivos Wearables",
    introduccion: "La electrónica se fusiona con el cuerpo humano: desde marcapasos hasta relojes inteligentes que monitorean la salud. La bioelectrónica es una de las áreas de más rápido crecimiento en la ingeniería.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El primer marcapasos implantable fue creado en 1958 por Rune Elmqvist y se implantó en un paciente de 43 años. Ese paciente vivió hasta los 86 años, con 26 marcapasos a lo largo de su vida." },
    paraQueSirve: "• Diseñar circuitos para señales biomédicas (ECG, EEG, EMG)\n• Implementar wearables con sensores de salud\n• Comprender las normativas de dispositivos médicos\n• Explorar interfaces cerebro-computadora (BCI)",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Señales Biomédicas", contenido: "<p>El cuerpo habla en electricidad:</p><ul style='padding-left:1.5rem;'><li><strong>ECG (Electrocardiograma):</strong> 0.5-5 mV, 0.05-150 Hz. Actividad eléctrica del corazón.</li><li><strong>EEG (Electroencefalograma):</strong> 10-100 μV, 0.5-100 Hz. Actividad cerebral.</li><li><strong>EMG (Electromiograma):</strong> 0.1-5 mV, 10-500 Hz. Actividad muscular.</li><li><strong>Retos:</strong> Señales muy pequeñas, mucho ruido (50/60 Hz de red, movimiento).</li></ul>" },
        { titulo: "6.2 Instrumentación Biomédica", contenido: "<p>Circuitos para señales débiles:</p><ul style='padding-left:1.5rem;'><li><strong>Amplificador de instrumentación:</strong> Alto CMRR (>100 dB) para rechazar ruido de modo común.</li><li><strong>Filtros:</strong> Notch a 50/60 Hz, pasa-bandas según señal.</li><li><strong>ADC:</strong> Alta resolución (16-24 bits) para capturar microvoltios.</li><li><strong>Aislamiento:</strong> Optoacopladores o aislamiento galvánico para seguridad del paciente.</li></ul>" },
        { titulo: "6.3 Wearables de Consumo", contenido: "<p>Tecnología en la muñeca:</p><ul style='padding-left:1.5rem;'><li><strong>Sensores:</strong> PPG (fotopletismografía) para ritmo cardíaco, SpO2, acelerómetro para pasos.</li><li><strong>MCUs:</strong> nRF52832 (Bluetooth LE), ESP32, Apollo3 (Ambiq, ultra bajo consumo).</li><li><strong>Baterías:</strong> LiPo pequeñas (100-500 mAh), carga inalámbrica Qi.</li><li><strong>Conectividad:</strong> BLE a smartphone, luego a la nube.</li></ul>" },
        { titulo: "6.4 Interfaces Cerebro-Computadora (BCI)", contenido: "<p>Pensamiento como control:</p><ul style='padding-left:1.5rem;'><li><strong>No invasivas:</strong> EEG con electrodos en el cuero cabelludo (OpenBCI, Emotiv).</li><li><strong>Invasivas:</strong> Electrodos implantados (Neuralink, Blackrock Microsystems).</li><li><strong>Aplicaciones:</strong> Control de prótesis, comunicación para paralizados, neurofeedback.</li><li><strong>Desafíos:</strong> Resolución espacial, biocompatibilidad, procesamiento en tiempo real.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Segura", explicacion: "Protección del paciente es primordial." },
      { titulo: "Precisa", explicacion: "Mediciones de microvoltios." },
      { titulo: "Miniaturizada", explicacion: "Dispositivos portátiles o implantables." },
      { titulo: "Regulada", explicacion: "Normas estrictas (FDA, CE)."}
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Salud", explicacion: "Monitoreo continuo y prevención." },
        { titulo: "Accesibilidad", explicacion: "Tecnología para personas con discapacidad." }
      ],
      desventajas: [
        { titulo: "Privacidad", explicacion: "Datos de salud muy sensibles." },
        { titulo: "Regulación", explicacion: "Procesos de aprobación largos y costosos." }
      ]
    },
    simulador: {
      titulo: "Simulador: Lectura de Señal ECG",
      descripcion: "Procesa una señal de electrocardiograma con filtros digitales",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t3-tema6-bioelectronica.html",
      instrucciones: "Aplica filtros notch y pasa-banda a una señal ECG ruidosa. Identifica las ondas P, QRS y T."
    },
    cuadroComparativo: {
      titulo: "Dispositivos Biomédicos",
      columnas: ["Tipo", "Invasividad", "Aplicación", "Ejemplo"],
      filas: [
        ["Wearable", "No invasivo", "Monitoreo continuo", "Apple Watch, Fitbit"],
        ["Implantable", "Invasivo", "Terapia crónica", "Marcapasos, marcapasos"],
        ["Ingerible", "No invasivo", "Diagnóstico GI", "Cápsula endoscópica"],
        ["BCI", "Variable", "Control neural", "Neuralink, OpenBCI"]
      ]
    },
    videos: [
      { titulo: "Electrónica para señales biomédicas", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v6_1", duracion: "24:30" },
      { titulo: "Diseño de wearables con BLE", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v6_2", duracion: "22:45" },
      { titulo: "Interfaces cerebro-computadora: el futuro", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v6_3", duracion: "26:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-005-3ro-t3-7", modulo: "esp-005", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Computación Cuántica para Ingenieros Electrónicos",
    introduccion: "La computación cuántica promete resolver problemas imposibles para computadoras clásicas. Aunque aún en etapas tempranas, los ingenieros electrónicos deben entender sus fundamentos para el futuro cercano.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En 2019, Google afirmó haber logrado la 'supremacía cuántica' con su procesador Sycamore de 53 qubits, resolviendo en 200 segundos un problema que tomaría 10,000 años a la supercomputadora más potente." },
    paraQueSirve: "• Comprender los principios de la computación cuántica\n• Diferenciar qubits de bits clásicos\n• Conocer las tecnologías de implementación (superconductores, iones atrapados)\n• Identificar aplicaciones futuras en electrónica",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Bits vs Qubits", contenido: "<p>La revolución cuántica:</p><ul style='padding-left:1.5rem;'><li><strong>Bit clásico:</strong> 0 o 1.</li><li><strong>Qubit:</strong> Puede estar en superposición de 0 y 1 simultáneamente (α|0⟩ + β|1⟩).</li><li><strong>Entrelazamiento:</strong> Dos qubits correlacionados de forma que medir uno afecta al otro instantáneamente.</li><li><strong>Interferencia:</strong> Las probabilidades pueden reforzarse o cancelarse.</li></ul>" },
        { titulo: "7.2 Tecnologías de Qubits", contenido: "<p>Cómo se construyen:</p><ul style='padding-left:1.5rem;'><li><strong>Superconductores:</strong> Circuitos LC a temperaturas cercanas al cero absoluto (IBM, Google).</li><li><strong>Iones atrapados:</strong> Átomos ionizados suspendidos en campos electromagnéticos (IonQ).</li><li><strong>Puntos cuánticos:</strong> Electrones confinados en semiconductores (Intel).</li><li><strong>Fotónicos:</strong> Fotones como qubits (Xanadu).</li><li><strong>Topológicos:</strong> Majorana fermions (Microsoft, aún experimental).</li></ul>" },
        { titulo: "7.3 Aplicaciones Potenciales", contenido: "<p>Problemas que resolverá:</p><ul style='padding-left:1.5rem;'><li><strong>Criptografía:</strong> Algoritmo de Shor rompe RSA/ECC. Necesita criptografía post-cuántica.</li><li><strong>Optimización:</strong> Logística, finanzas, diseño de circuitos.</li><li><strong>Simulación:</strong> Moléculas para fármacos, nuevos materiales, superconductores.</li><li><strong>Machine Learning:</strong> Quantum ML para patrones complejos.</li></ul>" },
        { titulo: "7.4 Impacto en la Electrónica", contenido: "<p>Lo que viene:</p><ul style='padding-left:1.5rem;'><li><strong>Crioelectrónica:</strong> Circuitos que operan a 4 Kelvin (-269°C).</li><li><strong>Nuevos materiales:</strong> Superconductores a temperatura ambiente (santo grial).</li><li><strong>Diseño asistido:</strong> Optimización cuántica de PCBs y chips.</li><li><strong>Seguridad:</strong> Transición a criptografía post-cuántica en IoT.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Probabilística", explicacion: "Resultados con cierta probabilidad." },
      { titulo: "Paralela", explicacion: "Explora múltiples soluciones a la vez." },
      { titulo: "Frágil", explicacion: "Decoherencia por ruido ambiental." },
      { titulo: "Transformadora", explicacion: "Cambiará múltiples industrias." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Potencia", explicacion: "Exponencial para problemas específicos." },
        { titulo: "Nuevas fronteras", explicacion: "Resuelve lo imposible clásicamente." }
      ],
      desventajas: [
        { titulo: "Temperatura", explicacion: "Requiere criogenia extrema." },
        { titulo: "Errores", explicacion: "Necesita corrección cuántica (miles de qubits físicos por lógico)." }
      ]
    },
    simulador: {
      titulo: "Simulador: Puertas Lógicas Cuánticas",
      descripcion: "Experimenta con qubits y puertas cuánticas básicas",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t3-tema7-cuantica.html",
      instrucciones: "Aplica puertas Hadamard, CNOT y mide qubits. Observa la superposición y el entrelazamiento."
    },
    cuadroComparativo: {
      titulo: "Computación Clásica vs Cuántica",
      columnas: ["Característica", "Clásica", "Cuántica"],
      filas: [
        ["Unidad básica", "Bit (0 o 1)", "Qubit (superposición)"],
        ["Operaciones", "Secuenciales", "Paralelas (superposición)"],
        ["Escalado", "Lineal", "Exponencial (2^n estados)"],
        ["Temperatura", "Ambiente", "Cercana al cero absoluto"],
        ["Madurez", "Comercial", "Experimental/NISQ"]
      ]
    },
    videos: [
      { titulo: "Computación cuántica explicada para ingenieros", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v7_1", duracion: "22:30" },
      { titulo: "Qubits y puertas lógicas cuánticas", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v7_2", duracion: "24:45" },
      { titulo: "Aplicaciones prácticas de la computación cuántica", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v7_3", duracion: "20:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-005-3ro-t3-8", modulo: "esp-005", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Nanotecnología y MEMS (Sistemas Microelectromecánicos)",
    introduccion: "La nanotecnología y los MEMS permiten crear sensores y actuadores microscópicos integrados en chips. Están en tu celular, auto y equipo médico, aunque no los veas.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El acelerómetro de tu smartphone es un MEMS del tamaño de un grano de arena que detecta movimientos con precisión de milésimas de g." },
    paraQueSirve: "• Comprender la fabricación de MEMS\n• Identificar aplicaciones de sensores MEMS\n• Explorar la nanoelectrónica y sus límites\n• Conocer materiales avanzados (grafeno, nanotubos)",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 ¿Qué son los MEMS?", contenido: "<p>Máquinas microscópicas:</p><ul style='padding-left:1.5rem;'><li><strong>Definición:</strong> Sistemas que integran componentes mecánicos, sensores, actuadores y electrónica en escala micrométrica (1-100 μm).</li><li><strong>Fabricación:</strong> Técnicas de litografía y grabado similares a las de circuitos integrados.</li><li><strong>Materiales:</strong> Silicio, polisilicio, nitruro de silicio, metales.</li><li><strong>Empaque:</strong> Crítico: debe proteger sin restringir el movimiento mecánico.</li></ul>" },
        { titulo: "8.2 Sensores MEMS Comunes", contenido: "<p>En todos lados:</p><ul style='padding-left:1.5rem;'><li><strong>Acelerómetros:</strong> Masa suspendida que se desplaza con la aceleración (capacitivo).</li><li><strong>Giroscopios:</strong> Efecto Coriolis en masa vibrante.</li><li><strong>Magnetómetros:</strong> Efecto Hall o magnetorresistivo.</li><li><strong>Presión:</strong> Membrana que se deforma (automóviles, altímetros).</li><li><strong>Micrófonos:</strong> Membrana capacitiva (todos los smartphones).</li><li><strong>Proyectores DLP:</strong> Micro-espejos que redirectan luz (Texas Instruments).</li></ul>" },
        { titulo: "8.3 Nanotecnología en Electrónica", contenido: "<p>El mundo atómico:</p><ul style='padding-left:1.5rem;'><li><strong>Límite de Moore:</strong> Transistores de 2nm (2025) se acercan al tamaño atómico.</li><li><strong>Nanotubos de carbono:</strong> 100x más fuertes que el acero, conductores excepcionales.</li><li><strong>Grafeno:</strong> Una capa de átomos de carbono, conductor térmico y eléctrico extraordinario.</li><li><strong>Puntos cuánticos:</strong> Nanocristales semiconductores para displays QLED y celdas solares.</li></ul>" },
        { titulo: "8.4 Aplicaciones Futuras", contenido: "<p>Lo que viene:</p><ul style='padding-left:1.5rem;'><li><strong>Nanomedicina:</strong> Nanobots para entrega dirigida de fármacos.</li><li><strong>Energía:</strong> Nanogeneradores que cosechan energía del movimiento corporal.</li><li><strong>Computación:</strong> Transistores de un solo átomo, computación neuromórfica.</li><li><strong>Materiales:</strong> Metamateriales con propiedades no naturales (invisibilidad).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Miniaturizado", explicacion: "Escala micro o nano." },
      { titulo: "Integrado", explicacion: "Mecánica + electrónica en un chip." },
      { titulo: "Bajo consumo", explicacion: "Muy poca energía para operar." },
      { titulo: "Alto volumen", explicacion: "Fabricación en masa como ICs." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Tamaño", explicacion: "Dispositivos más pequeños y portátiles." },
        { titulo: "Costo", explicacion: "Bajo en producción masiva." }
      ],
      desventajas: [
        { titulo: "Fragilidad", explicacion: "Estructuras delicadas." },
        { titulo: "Empaque", explicacion: "Complejo y costoso." }
      ]
    },
    simulador: {
      titulo: "Simulador: Acelerómetro MEMS Virtual",
      descripcion: "Visualiza el funcionamiento interno de un acelerómetro MEMS",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t3-tema8-mems.html",
      instrucciones: "Mueve el dispositivo virtual y observa cómo la masa suspendida se desplaza, cambiando la capacitancia y generando la señal de salida."
    },
    cuadroComparativo: {
      titulo: "Escala de Tecnologías",
      columnas: ["Escala", "Tamaño", "Ejemplo", "Aplicación"],
      filas: [
        ["Macro", ">1 mm", "Motor DC", "Robótica industrial"],
        ["MEMS", "1-1000 μm", "Acelerómetro", "Smartphones, autos"],
        ["Nanotech", "1-100 nm", "Nanotubo", "Sensores, energía"],
        ["Atómica", "<1 nm", "Átomo individual", "Computación cuántica"]
      ]
    },
    videos: [
      { titulo: "MEMS: máquinas microscópicas explicadas", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v8_1", duracion: "20:30" },
      { titulo: "Fabricación de sensores MEMS", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v8_2", duracion: "22:45" },
      { titulo: "Nanotecnología: el futuro de la electrónica", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v8_3", duracion: "24:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-005-3ro-t3-9", modulo: "esp-005", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Ética Profesional, Normativas y Sostenibilidad",
    introduccion: "El ingeniero electrónico del futuro no solo debe saber diseñar circuitos, sino también actuar con ética, cumplir normativas internacionales y diseñar con responsabilidad ambiental.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La basura electrónica (e-waste) es el flujo de residuos de más rápido crecimiento en el mundo: más de 50 millones de toneladas al año, de las cuales solo se recicla el 20%." },
    paraQueSirve: "• Aplicar códigos de ética profesional en ingeniería\n• Cumplir normativas internacionales (CE, FCC, RoHS, REACH)\n• Diseñar productos electrónicos sostenibles y reciclables\n• Entender la responsabilidad social del ingeniero",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Ética en Ingeniería Electrónica", contenido: "<p>Principios fundamentales:</p><ul style='padding-left:1.5rem;'><li><strong>Seguridad primero:</strong> La seguridad pública es la prioridad número uno (código IEEE/NSPE).</li><li><strong>Honestidad:</strong> No falsificar datos, no plagiar, reportar conflictos de interés.</li><li><strong>Competencia:</strong> Solo aceptar trabajos para los que se está cualificado.</li><li><strong>Confidencialidad:</strong> Proteger información sensible del cliente o empleador.</li><li><strong>Responsabilidad:</strong> Asumir las consecuencias de los diseños propios.</li></ul>" },
        { titulo: "9.2 Normativas Internacionales", contenido: "<p>Certificaciones obligatorias:</p><ul style='padding-left:1.5rem;'><li><strong>CE (Conformité Européenne):</strong> Requerido para vender en Europa (seguridad, EMC, salud).</li><li><strong>FCC (EE.UU.):</strong> Regula interferencias electromagnéticas de dispositivos electrónicos.</li><li><strong>RoHS:</strong> Restricción de sustancias peligrosas (plomo, mercurio, cadmio).</li><li><strong>REACH:</strong> Registro y evaluación de sustancias químicas en la UE.</li><li><strong>UL:</strong> Seguridad eléctrica (muy importante en Norteamérica).</li><li><strong>ISO 9001:</strong> Gestión de calidad en fabricación.</li></ul>" },
        { titulo: "9.3 Diseño Sostenible (Green Electronics)", contenido: "<p>Electrónica responsable:</p><ul style='padding-left:1.5rem;'><li><strong>Ecodiseño:</strong> Minimizar impacto ambiental en todo el ciclo de vida.</li><li><strong>Eficiencia energética:</strong> Normas Energy Star, ErP, 80 PLUS para fuentes.</li><li><strong>Materiales:</strong> Biodegradables, reciclados, libres de conflictos (no de zonas de guerra).</li><li><strong>Reparabilidad:</strong> Derecho a reparar, diseño modular, disponibilidad de repuestos.</li><li><strong>Fin de vida:</strong> Facilitar reciclaje, marcar componentes, evitar pegamentos permanentes.</li></ul>" },
        { titulo: "9.4 Responsabilidad Social del Ingeniero", contenido: "<p>Más allá del código:</p><ul style='padding-left:1.5rem;'><li><strong>Brecha digital:</strong> Diseñar tecnología accesible para todos.</li><li><strong>Obsolescencia programada:</strong> Práctica cuestionable de limitar vida útil artificialmente.</li><li><strong>Privacidad:</strong> Proteger datos de usuarios en dispositivos IoT.</li><li><strong>Impacto social:</strong> Tecnología para bien común (salud, educación, medio ambiente).</li><li><strong>Desarrollo sostenible:</strong> Alinear proyectos con los 17 Objetivos de Desarrollo Sostenible de la ONU.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Obligatoria", explicacion: "No es opcional, es ley." },
      { titulo: "Global", explicacion: "Estándares internacionales." },
      { titulo: "Evolutiva", explicacion: "Se actualiza constantemente." },
      { titulo: "Integral", explicacion: "Cubre todo el ciclo de vida." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confianza", explicacion: "Los clientes confían en productos certificados." },
        { titulo: "Acceso a mercados", explicacion: "Sin certificaciones no se puede vender." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Certificaciones son caras y lentas." },
        { titulo: "Complejidad", explicacion: "Múltiples normativas por región." }
      ]
    },
    simulador: {
      titulo: "Simulador: Evaluación de Ciclo de Vida",
      descripcion: "Analiza el impacto ambiental de un producto electrónico",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t3-tema9-etica.html",
      instrucciones: "Selecciona materiales y procesos de fabricación. Observa el impacto ambiental total y las alternativas sostenibles."
    },
    cuadroComparativo: {
      titulo: "Prácticas Éticas vs No Éticas",
      columnas: ["Situación", "Ético", "No ético"],
      filas: [
        ["Reportar fallas", "Notificar al cliente inmediatamente", "Ocultar para evitar costos"],
        ["Uso de componentes", "Especificar según normas", "Usar falsificados para ahorrar"],
        ["Propiedad intelectual", "Respetar licencias y patentes", "Copiar diseños sin autorización"],
        ["Medio ambiente", "Diseñar para reciclaje", "Obsolescencia programada"]
      ]
    },
    videos: [
      { titulo: "Ética profesional en ingeniería electrónica", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v9_1", duracion: "20:30" },
      { titulo: "Normativas CE, FCC, RoHS explicadas", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v9_2", duracion: "22:45" },
      { titulo: "Diseño sostenible y economía circular", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v9_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-005-3ro-t3-10", modulo: "esp-005", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Proyecto Final de Carrera: Sistema Electrónico Profesional",
    introduccion: "El proyecto final es la culminación de 3 años de formación. Deberás concebir, diseñar, construir, programar y documentar un sistema electrónico completo que resuelva un problema real, demostrando dominio técnico y profesionalismo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 80% de los reclutadores en empresas tecnológicas consideran el portafolio de proyectos más importante que el título universitario al evaluar candidatos junior." },
    paraQueSirve: "• Integrar todos los conocimientos de los 3 años en un proyecto real\n• Aplicar metodologías profesionales de ingeniería\n• Generar un portafolio demostrable para el mundo laboral\n• Defender técnicamente un proyecto ante un panel evaluador",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Definición del Proyecto", contenido: "<p>El punto de partida:</p><ul style='padding-left:1.5rem;'><li><strong>Problema real:</strong> Identificar una necesidad concreta (industria, sociedad, medio ambiente).</li><li><strong>Investigación:</strong> Estado del arte, soluciones existentes, brechas.</li><li><strong>Propuesta de valor:</strong> Qué hace único a tu proyecto.</li><li><strong>Alcance:</strong> Qué incluye y qué NO incluye (evitar 'scope creep').</li><li><strong>Objetivos SMART:</strong> Específicos, Medibles, Alcanzables, Relevantes, Temporales.</li></ul>" },
        { titulo: "10.2 Diseño Integral", contenido: "<p>De la idea al plano:</p><ul style='padding-left:1.5rem;'><li><strong>Arquitectura de sistema:</strong> Diagrama de bloques completo.</li><li><strong>Hardware:</strong> Esquemático, selección de componentes, PCB multicapa.</li><li><strong>Firmware:</strong> Arquitectura de software, RTOS, drivers, protocolos.</li><li><strong>Backend/Nube:</strong> Base de datos, API, dashboard (si aplica).</li><li><strong>Mecánica:</strong> Carcasa impresa en 3D o manufacturada.</li><li><strong>Simulación:</strong> Validar antes de fabricar (LTspice, KiCad, MATLAB).</li></ul>" },
        { titulo: "10.3 Implementación Profesional", contenido: "<p>Construcción de calidad:</p><ul style='padding-left:1.5rem;'><li><strong>Prototipo:</strong> Versión funcional para validar concepto.</li><li><strong>PCB final:</strong> Diseño multicapa, fabricación profesional.</li><li><strong>Ensamblaje:</strong> SMD con estación de aire caliente o reflow.</li><li><strong>Pruebas:</strong> Unitarias, integración, estrés, EMC básica.</li><li><strong>Iteración:</strong> Múltiples versiones hasta cumplir especificaciones.</li></ul>" },
        { titulo: "10.4 Documentación y Defensa", contenido: "<p>El entregable final:</p><ul style='padding-left:1.5rem;'><li><strong>Informe técnico:</strong> 30-50 páginas con introducción, diseño, implementación, resultados, conclusiones.</li><li><strong>Código fuente:</strong> En GitHub, comentado, con README profesional.</li><li><strong>Archivos de diseño:</strong> Esquemáticos, PCB (Gerber), CAD 3D, BOM.</li><li><strong>Video demo:</strong> 3-5 minutos mostrando el sistema funcionando.</li><li><strong>Defensa oral:</strong> 15 min presentación + 10 min preguntas del panel.</li><li><strong>Portafolio:</strong> Página web o PDF con fotos, videos y descripción.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Une todos los conocimientos del programa." },
      { titulo: "Profesional", explicacion: "Nivel de ingeniería, no académico." },
      { titulo: "Innovador", explicacion: "Aporta valor real." },
      { titulo: "Documentado", explicacion: "Reproducible y mantenible." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Portafolio", explicacion: "Demostración tangible de habilidades." },
        { titulo: "Experiencia", explicacion: "Simula el flujo de trabajo profesional." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Requiere 3-6 meses de trabajo intenso." },
        { titulo: "Recursos", explicacion: "Componentes, PCBs, servicios pueden costar $100-500." }
      ]
    },
    simulador: {
      titulo: "Simulador: Planificador de Proyecto Final",
      descripcion: "Organiza tu proyecto de carrera paso a paso",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t3-tema10-proyecto-final.html",
      instrucciones: "Define problema, objetivos, arquitectura, cronograma y genera automáticamente un plan de proyecto profesional."
    },
    cuadroComparativo: {
      titulo: "Criterios de Evaluación del Proyecto Final",
      columnas: ["Criterio", "Peso", "Indicador de excelencia"],
      filas: [
        ["Innovación y relevancia", "15%", "Resuelve un problema real de forma original"],
        ["Complejidad técnica", "25%", "Integra múltiples tecnologías avanzadas"],
        ["Funcionalidad", "25%", "Sistema completo, robusto y operativo"],
        ["Documentación", "15%", "Profesional, reproducible, bien presentada"],
        ["Defensa oral", "10%", "Clara, convincente, responde preguntas con solidez"],
        ["Impacto social/ambiental", "10%", "Aporta valor a la sociedad o medio ambiente"]
      ]
    },
    videos: [
      { titulo: "Cómo gestionar un proyecto de ingeniería de principio a fin", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v10_1", duracion: "28:30" },
      { titulo: "Ejemplos de proyectos finales destacados", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v10_2", duracion: "24:45" },
      { titulo: "Cómo hacer una defensa de proyecto exitosa", url: "https://www.youtube.com/watch?v=esp005_3ro_t3_v10_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];