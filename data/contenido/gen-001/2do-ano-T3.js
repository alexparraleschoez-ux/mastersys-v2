/**
 * CONTENIDO: GEN-001 | 2DO AÑO | TRIMESTRE 3
 * Módulo: Fundamentos de las TIC
 * Enfoque: Gestión de TI y Futuro Tecnológico
 */

const tema1 = {
  id: "gen-001-2do-t3-1", modulo: "gen-001", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Big Data y Analítica de Datos Básica",
  introduccion: "El Big Data se refiere a conjuntos de datos tan grandes y complejos que requieren herramientas especiales para procesarlos. La analítica de datos permite extraer valor y tomar decisiones basadas en hechos, no en intuición.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cada día se generan 2.5 quintillones de bytes de datos en el mundo. El 90% de todos los datos existentes fueron creados en los últimos dos años." },
  paraQueSirve: "• Comprender el concepto de las 5 V's del Big Data\n• Diferenciar entre datos estructurados y no estructurados\n• Conocer herramientas básicas de visualización (Dashboards)\n• Tomar decisiones empresariales basadas en datos",
  desarrollo: {
    subtemas: [
      { titulo: "1.1 Las 5 V's del Big Data", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Volumen:</strong> Cantidad masiva de datos (Terabytes, Petabytes).</li><li><strong>Velocidad:</strong> Rapidez con la que se generan y procesan los datos.</li><li><strong>Variedad:</strong> Diferentes formatos (texto, video, sensores, logs).</li><li><strong>Veracidad:</strong> Calidad y confiabilidad de los datos.</li><li><strong>Valor:</strong> La capacidad de extraer información útil y accionable.</li></ul>" },
      { titulo: "1.2 Tipos de Datos y Analítica", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Estructurados:</strong> Bases de datos relacionales (filas y columnas).</li><li><strong>No estructurados:</strong> Correos, redes sociales, videos, imágenes.</li><li><strong>Analítica Descriptiva:</strong> ¿Qué pasó? (Reportes, dashboards).</li><li><strong>Analítica Predictiva:</strong> ¿Qué podría pasar? (Machine Learning básico).</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Masivo", explicacion: "Supera la capacidad de las bases de datos tradicionales." },
    { titulo: "En tiempo real", explicacion: "Muchos flujos de datos requieren procesamiento inmediato." },
    { titulo: "Heterogéneo", explicacion: "Mezcla de fuentes internas y externas." },
    { titulo: "Orientado a valor", explicacion: "El objetivo final es la toma de decisiones." },
    { titulo: "Escalable", explicacion: "Requiere infraestructura que crece con los datos (Hadoop, Spark)." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Mejor toma de decisiones", explicacion: "Basada en evidencia, no en corazonadas." },
      { titulo: "Personalización", explicacion: "Ofertas y servicios adaptados al cliente." },
      { titulo: "Detección de fraudes", explicacion: "Patrones anómalos se detectan al instante." },
      { titulo: "Eficiencia operativa", explicacion: "Optimización de procesos y recursos." }
    ],
    desventajas: [
      { titulo: "Privacidad", explicacion: "Riesgo de exposición de datos sensibles." },
      { titulo: "Costo de infraestructura", explicacion: "Almacenar y procesar es caro." },
      { titulo: "Escasez de talento", explicacion: "Faltan científicos y analistas de datos." },
      { titulo: "Calidad de datos", explicacion: "\"Garbage in, garbage out\" (Basura entra, basura sale)." }
    ]
  },
  cuadroComparativo: {
    titulo: "Analítica Descriptiva vs. Predictiva",
    columnas: ["Característica", "Descriptiva", "Predictiva"],
    filas: [
      ["Pregunta", "¿Qué pasó?", "¿Qué podría pasar?"],
      ["Técnica", "Agregación, minería de datos", "Machine Learning, estadística"],
      ["Ejemplo", "Ventas del último trimestre", "Pronóstico de ventas del próximo mes"],
      ["Complejidad", "Baja a Media", "Alta"]
    ]
  },
  videos: [
    { titulo: "Big Data Explicado en 5 Minutos", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v1", duracion: "05:30" },
    { titulo: "Las 5 V's del Big Data", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v2", duracion: "08:45" },
    { titulo: "Introducción a Power BI / Tableau", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v3", duracion: "15:20" },
    { titulo: "Ética en el Uso de Datos", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v4", duracion: "10:15" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema2 = {
  id: "gen-001-2do-t3-2", modulo: "gen-001", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Inteligencia Artificial Aplicada a las TIC",
  introduccion: "La IA ya no es ciencia ficción. Está integrada en asistentes virtuales, sistemas de recomendación, ciberseguridad y automatización de procesos empresariales (RPA).",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 77% de los dispositivos que usamos diariamente tienen alguna forma de IA integrada, desde el desbloqueo facial de tu teléfono hasta el algoritmo de Netflix." },
  paraQueSirve: "• Identificar casos de uso real de IA en empresas\n• Diferenciar entre IA débil (estrecha) e IA fuerte (general)\n• Comprender conceptos básicos de Machine Learning\n• Evaluar el impacto ético y laboral de la IA",
  desarrollo: {
    subtemas: [
      { titulo: "2.1 Tipos de Inteligencia Artificial", contenido: "<ul style='padding-left:1.5rem;'><li><strong>IA Débil (ANI):</strong> Diseñada para una tarea específica (ej. Siri, AlphaGo, filtros de spam).</li><li><strong>IA Fuerte (AGI):</strong> Hipotética, con capacidad cognitiva humana general (aún no existe).</li><li><strong>Machine Learning (ML):</strong> Algoritmos que aprenden patrones de datos sin ser programados explícitamente.</li><li><strong>Deep Learning:</strong> Redes neuronales artificiales inspiradas en el cerebro humano.</li></ul>" },
      { titulo: "2.2 Casos de Uso Empresarial", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Chatbots y Asistentes:</strong> Atención al cliente 24/7.</li><li><strong>Mantenimiento Predictivo:</strong> Sensores que predicen fallas en maquinaria.</li><li><strong>Ciberseguridad:</strong> Detección de anomalías en tiempo real.</li><li><strong>RPA (Robotic Process Automation):</strong> Bots que automatizan tareas repetitivas de oficina.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Aprendizaje", explicacion: "Mejora su rendimiento con más datos." },
    { titulo: "Automatización", explicacion: "Ejecuta tareas sin intervención humana constante." },
    { titulo: "Adaptabilidad", explicacion: "Se ajusta a nuevos patrones o entornos." },
    { titulo: "Procesamiento de lenguaje", explicacion: "NLP permite entender y generar texto humano." },
    { titulo: "Visión por computadora", explicacion: "Capacidad de 'ver' e interpretar imágenes." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Eficiencia", explicacion: "Procesa millones de datos en segundos." },
      { titulo: "Disponibilidad", explicacion: "No necesita dormir ni vacaciones." },
      { titulo: "Precisión", explicacion: "Reduce errores humanos en tareas repetitivas." },
      { titulo: "Innovación", explicacion: "Habilita productos y servicios imposibles antes." }
    ],
    desventajas: [
      { titulo: "Sesgo algorítmico", explicacion: "Puede perpetuar discriminaciones presentes en los datos." },
      { titulo: "Caja negra", explicacion: "A veces es difícil explicar por qué la IA tomó una decisión." },
      { titulo: "Desplazamiento laboral", explicacion: "Automatiza trabajos rutinarios." },
      { titulo: "Dependencia", explicacion: "Pérdida de habilidades humanas básicas." }
    ]
  },
  cuadroComparativo: {
    titulo: "Programación Tradicional vs. Machine Learning",
    columnas: ["Aspecto", "Programación Tradicional", "Machine Learning"],
    filas: [
      ["Entrada", "Datos + Reglas", "Datos + Respuestas"],
      ["Salida", "Respuestas", "Reglas (Modelo)"],
      ["Mantenimiento", "Actualizar reglas manualmente", "Reentrenar con nuevos datos"],
      ["Complejidad", "Baja para tareas simples", "Alta, requiere ciencia de datos"]
    ]
  },
  videos: [
    { titulo: "IA y Machine Learning Explicados", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v5", duracion: "12:30" },
    { titulo: "Casos de Uso de IA en Empresas", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v6", duracion: "14:45" },
    { titulo: "¿Qué es el Deep Learning?", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v7", duracion: "10:20" },
    { titulo: "Ética y Sesgos en la Inteligencia Artificial", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v8", duracion: "11:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema3 = {
  id: "gen-001-2do-t3-3", modulo: "gen-001", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Blockchain y sus Aplicaciones Empresariales",
  introduccion: "Más allá de las criptomonedas, Blockchain es una tecnología de registro distribuido que ofrece transparencia, inmutabilidad y trazabilidad, revolucionando cadenas de suministro, contratos y gestión de identidad.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Walmart utiliza blockchain para rastrear el origen de sus alimentos. Lo que antes tomaba 7 días investigar, ahora toma 2.2 segundos." },
  paraQueSirve: "• Entender el concepto de libro mayor distribuido (Distributed Ledger)\n• Identificar aplicaciones de blockchain fuera de las finanzas\n• Comprender los conceptos de Smart Contracts\n• Evaluar cuándo usar blockchain y cuándo no",
  desarrollo: {
    subtemas: [
      { titulo: "3.1 Conceptos Clave de Blockchain", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Bloque:</strong> Paquete de datos con transacciones.</li><li><strong>Cadena:</strong> Cada bloque contiene el hash (huella digital) del bloque anterior, haciéndolo inmutable.</li><li><strong>Descentralización:</strong> No hay una autoridad central; la red valida las transacciones por consenso.</li><li><strong>Consenso:</strong> Mecanismos como Proof of Work (PoW) o Proof of Stake (PoS) para acordar la verdad.</li></ul>" },
      { titulo: "3.2 Aplicaciones Empresariales", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Cadena de Suministro:</strong> Trazabilidad de productos desde el origen hasta el consumidor.</li><li><strong>Smart Contracts:</strong> Contratos que se ejecutan automáticamente cuando se cumplen condiciones.</li><li><strong>Gestión de Identidad:</strong> Identidades digitales soberanas y verificables.</li><li><strong>Votación electrónica:</strong> Sistemas resistentes a la manipulación.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Inmutable", explicacion: "Los datos registrados no se pueden alterar." },
    { titulo: "Transparente", explicacion: "Todas las partes autorizadas ven el mismo registro." },
    { titulo: "Descentralizado", explicacion: "Sin punto único de fallo." },
    { titulo: "Seguro", explicacion: "Protegido por criptografía avanzada." },
    { titulo: "Auditable", explicacion: "Historial completo y verificable de todas las transacciones." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Confianza", explicacion: "Elimina la necesidad de intermediarios." },
      { titulo: "Trazabilidad", explicacion: "Seguimiento perfecto de activos." },
      { titulo: "Automatización", explicacion: "Smart contracts reducen trámites burocráticos." },
      { titulo: "Resiliencia", explicacion: "La red sigue funcionando aunque caigan nodos." }
    ],
    desventajas: [
      { titulo: "Escalabilidad", explicacion: "Procesa menos transacciones por segundo que sistemas centralizados." },
      { titulo: "Consumo energético", explicacion: "Algunos mecanismos de consenso (PoW) gastan mucha electricidad." },
      { titulo: "Irreversibilidad", explicacion: "Si pierdes tu clave privada o te equivocas, no hay 'deshacer'." },
      { titulo: "Complejidad regulatoria", explicacion: "Las leyes aún están alcanzando a la tecnología." }
    ]
  },
  cuadroComparativo: {
    titulo: "Base de Datos Tradicional vs. Blockchain",
    columnas: ["Característica", "Base de Datos Centralizada", "Blockchain"],
    filas: [
      ["Control", "Administrador único", "Distribuido entre nodos"],
      ["Modificación", "CRUD completo (Crear, Leer, Actualizar, Borrar)", "Solo Crear y Leer (inmutable)"],
      ["Velocidad", "Muy rápida", "Más lenta (por el consenso)"],
      ["Confianza", "Se confía en el administrador", "Se confía en la criptografía y el consenso"],
      ["Costo", "Bajo", "Alto (infraestructura y energía)"]
    ]
  },
  videos: [
    { titulo: "Blockchain Explicado para No Técnicos", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v9", duracion: "10:30" },
    { titulo: "Smart Contracts: El Futuro de los Acuerdos", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v10", duracion: "12:45" },
    { titulo: "Blockchain en la Cadena de Suministro", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v11", duracion: "09:20" },
    { titulo: "Mitos y Realidades de Blockchain", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v12", duracion: "14:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema4 = {
  id: "gen-001-2do-t3-4", modulo: "gen-001", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Realidad Aumentada (AR) y Realidad Virtual (VR) en la Industria",
  introduccion: "AR y VR están transformando la capacitación, el diseño y el mantenimiento industrial, permitiendo visualizar datos en el mundo real o sumergirse en entornos simulados.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Boeing utiliza gafas de Realidad Aumentada para guiar a los técnicos en el cableado de aviones, reduciendo el tiempo de producción en un 25% y los errores a casi cero." },
  paraQueSirve: "• Diferenciar entre Realidad Virtual, Aumentada y Mixta\n• Identificar casos de uso industrial de XR (Realidad Extendida)\n• Conocer el hardware básico (gafas, sensores)\n• Evaluar el ROI de implementar XR en una empresa",
  desarrollo: {
    subtemas: [
      { titulo: "4.1 Definiciones de Realidad Extendida (XR)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Realidad Virtual (VR):</strong> Entorno completamente digital que reemplaza la realidad (ej. Oculus Quest).</li><li><strong>Realidad Aumentada (AR):</strong> Superpone elementos digitales sobre el mundo real (ej. Pokémon GO, IKEA Place).</li><li><strong>Realidad Mixta (MR):</strong> Los objetos digitales interactúan con el entorno real en tiempo real (ej. Microsoft HoloLens).</li></ul>" },
      { titulo: "4.2 Aplicaciones Industriales", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Capacitación:</strong> Simuladores de alto riesgo sin peligro real (cirugía, operación de maquinaria).</li><li><strong>Mantenimiento:</strong> Instrucciones superpuestas sobre la máquina que se está reparando.</li><li><strong>Diseño y Prototipado:</strong> Visualizar modelos 3D a escala real antes de fabricarlos.</li><li><strong>Logística:</strong> Gafas AR que indican la ruta óptima en almacenes.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Inmersión", explicacion: "Sensación de 'estar allí' (especialmente en VR)." },
    { titulo: "Interactividad", explicacion: "El usuario puede manipular el entorno o los objetos." },
    { titulo: "Contextualidad", explicacion: "La información se presenta justo donde y cuando se necesita." },
    { titulo: "Seguridad", explicacion: "Permite practicar situaciones peligrosas sin riesgo." },
    { titulo: "Colaboración remota", explicacion: "Expertos pueden 'ver' lo que ve el técnico en campo." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Reducción de errores", explicacion: "Guías visuales paso a paso." },
      { titulo: "Ahorro de costos", explicacion: "Menos viajes de expertos, menos material de práctica." },
      { titulo: "Retención del conocimiento", explicacion: "Aprender haciendo es más efectivo que leer." },
      { titulo: "Diferenciación", explicacion: "Experiencias de cliente o empleado memorables." }
    ],
    desventajas: [
      { titulo: "Costo del hardware", explicacion: "Gafas de calidad empresarial son costosas." },
      { titulo: "Mareo por movimiento", explicacion: "Algunos usuarios experimentan cinetosis en VR." },
      { titulo: "Fatiga", explicacion: "Usar gafas pesadas por largos periodos es incómodo." },
      { titulo: "Desarrollo de contenido", explicacion: "Crear experiencias 3D personalizadas es complejo." }
    ]
  },
  cuadroComparativo: {
    titulo: "VR vs. AR vs. MR",
    columnas: ["Tecnología", "Entorno", "Interacción con lo real", "Ejemplo"],
    filas: [
      ["VR", "100% Digital", "Nula", "Oculus Quest, simuladores de vuelo"],
      ["AR", "Real + Digital superpuesto", "Limitada", "Filtros de Instagram, Pokémon GO"],
      ["MR", "Real + Digital interactivo", "Alta", "Microsoft HoloLens, Magic Leap"]
    ]
  },
  videos: [
    { titulo: "VR, AR y MR Explicadas", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v13", duracion: "09:30" },
    { titulo: "Realidad Aumentada en la Industria 4.0", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v14", duracion: "11:45" },
    { titulo: "Capacitación con Realidad Virtual", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v15", duracion: "08:20" },
    { titulo: "El Futuro de las Gafas Inteligentes", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v16", duracion: "13:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema5 = {
  id: "gen-001-2do-t3-5", modulo: "gen-001", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Computación Cuántica: Conceptos Básicos y Futuro",
  introduccion: "La computación cuántica utiliza las leyes de la mecánica cuántica para resolver problemas demasiado complejos para las computadoras clásicas, prometiendo revolucionar la criptografía, la medicina y la optimización.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "En 2019, Google afirmó lograr la 'supremacía cuántica' con su procesador Sycamore, realizando en 200 segundos un cálculo que a la supercomputadora clásica más potente le tomaría 10,000 años." },
  paraQueSirve: "• Comprender la diferencia entre bits y qubits\n• Entender conceptos como superposición y entrelazamiento\n• Identificar las áreas que la computación cuántica transformará\n• Conocer el impacto en la ciberseguridad actual",
  desarrollo: {
    subtemas: [
      { titulo: "5.1 Bits vs. Qubits", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Bit clásico:</strong> Puede ser 0 o 1.</li><li><strong>Qubit (Quantum Bit):</strong> Puede estar en estado 0, 1, o una superposición de ambos simultáneamente.</li><li><strong>Superposición:</strong> Capacidad de existir en múltiples estados a la vez, multiplicando la potencia de cálculo.</li><li><strong>Entrelazamiento:</strong> Dos qubits se vinculan de tal forma que el estado de uno afecta instantáneamente al otro, sin importar la distancia.</li></ul>" },
      { titulo: "5.2 Aplicaciones Potenciales", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Criptografía:</strong> Romper cifrados actuales (RSA) y crear redes cuánticas inviolables (QKD).</li><li><strong>Descubrimiento de fármacos:</strong> Simular moléculas complejas a nivel atómico.</li><li><strong>Optimización:</strong> Rutas logísticas, carteras de inversión, gestión del tráfico.</li><li><strong>Inteligencia Artificial:</strong> Entrenamiento de modelos de ML exponencialmente más rápido.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Probabilística", explicacion: "Da respuestas con un cierto grado de probabilidad, no certeza absoluta." },
    { titulo: "Fragilidad", explicacion: "Los qubits son sensibles al ruido y la temperatura (requieren enfriamiento criogénico)." },
    { titulo: "Especializada", explicacion: "No reemplazará a tu laptop; resolverá problemas específicos." },
    { titulo: "Escalabilidad", explicacion: "El gran desafío actual es aumentar el número de qubits estables." },
    { titulo: "Disruptiva", explicacion: "Cambiará paradigmas en múltiples industrias." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Velocidad exponencial", explicacion: "Resuelve ciertos problemas millones de veces más rápido." },
      { titulo: "Simulación de la naturaleza", explicacion: "Modela sistemas químicos y físicos con precisión." },
      { titulo: "Optimización global", explicacion: "Encuentra la mejor solución entre billones de posibilidades." },
      { titulo: "Avance científico", explicacion: "Acelera descubrimientos en física, química y biología." }
    ],
    desventajas: [
      { titulo: "Inmadurez tecnológica", explicacion: "Aún está en fase de investigación y desarrollo." },
      { titulo: "Costo extremo", explicacion: "Requiere infraestructura criogénica y de vacío." },
      { titulo: "Tasa de error", explicacion: "Los qubits son propensos a la decoherencia (pérdida de estado)." },
      { titulo: "Amenaza criptográfica", explicacion: "Puede volver obsoletos los sistemas de seguridad actuales." }
    ]
  },
  cuadroComparativo: {
    titulo: "Computación Clásica vs. Cuántica",
    columnas: ["Característica", "Clásica", "Cuántica"],
    filas: [
      ["Unidad básica", "Bit (0 o 1)", "Qubit (0, 1 o superposición)"],
      ["Procesamiento", "Secuencial o paralelo limitado", "Paralelismo masivo por superposición"],
      ["Mejor para", "Tareas cotidianas, lógica booleana", "Optimización, simulación, factorización"],
      ["Estado actual", "Madura y ubicua", "Experimental y en nubes especializadas"],
      ["Temperatura de operación", "Ambiente", "Cerca del cero absoluto (-273°C)"]
    ]
  },
  videos: [
    { titulo: "Computación Cuántica Explicada Fácil", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v17", duracion: "11:30" },
    { titulo: "¿Qué es un Qubit?", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v18", duracion: "08:45" },
    { titulo: "El Peligro Cuántico para la Ciberseguridad", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v19", duracion: "12:20" },
    { titulo: "IBM Quantum Experience: Tour Virtual", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v20", duracion: "14:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema6 = {
  id: "gen-001-2do-t3-6", modulo: "gen-001", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Gestión de Servicios de TI (Introducción a ITIL)",
  introduccion: "ITIL (Information Technology Infrastructure Library) es el marco de trabajo más aceptado mundialmente para la Gestión de Servicios de TI (ITSM), alineando los servicios de TI con las necesidades del negocio.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más del 80% de las empresas Fortune 500 utilizan ITIL como base para gestionar sus servicios de TI, desde la mesa de ayuda hasta la gestión de cambios." },
  paraQueSirve: "• Entender el ciclo de vida de los servicios de TI\n• Conocer las prácticas clave de ITIL 4\n• Mejorar la calidad y eficiencia del soporte técnico\n• Hablar el idioma estándar de la gestión de TI",
  desarrollo: {
    subtemas: [
      { titulo: "6.1 El Sistema de Valor del Servicio (SVS)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Principios Rectores:</strong> Guías universales (ej. 'Enfócate en el valor', 'Empieza donde estés').</li><li><strong>Gobernanza:</strong> Evaluar, dirigir y monitorear.</li><li><strong>Cadena de Valor del Servicio:</strong> Planificar, Mejorar, Comprometer, Diseñar, Obtener/Construir, Entregar y Soportar.</li><li><strong>Prácticas:</strong> 34 prácticas de gestión (ej. Mesa de Servicio, Gestión de Incidentes).</li></ul>" },
      { titulo: "6.2 Prácticas Esenciales para Soporte", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Mesa de Servicio (Service Desk):</strong> Punto único de contacto (SPOC) entre el proveedor y los usuarios.</li><li><strong>Gestión de Incidentes:</strong> Restaurar el servicio normal lo más rápido posible.</li><li><strong>Gestión de Problemas:</strong> Encontrar la causa raíz de los incidentes recurrentes.</li><li><strong>Gestión de Cambios:</strong> Controlar el riesgo de modificar la infraestructura.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Orientado al valor", explicacion: "Todo proceso debe aportar valor al cliente." },
    { titulo: "Flexible", explicacion: "ITIL 4 se adapta a metodologías ágiles y DevOps." },
    { titulo: "Holístico", explicacion: "Considera personas, procesos, tecnología y socios." },
    { titulo: "Mejora continua", explicacion: "Siempre se puede optimizar (modelo CSI)." },
    { titulo: "Estándar global", explicacion: "Certificaciones reconocidas en todo el mundo." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Estandarización", explicacion: "Procesos consistentes y predecibles." },
      { titulo: "Satisfacción del cliente", explicacion: "Mejor alineación con las necesidades del negocio." },
      { titulo: "Reducción de costos", explicacion: "Eliminación de esfuerzos duplicados." },
      { titulo: "Gestión de riesgos", explicacion: "Cambios controlados y seguros." }
    ],
    desventajas: [
      { titulo: "Complejidad", explicacion: "Implementar todo el marco puede ser abrumador." },
      { titulo: "Rigidez percibida", explicacion: "Si se aplica de forma burocrática, frena la agilidad." },
      { titulo: "Costo de certificación", explicacion: "Capacitar al personal tiene un costo." },
      { titulo: "Resistencia al cambio", explicacion: "Los equipos pueden rechazar nuevos procesos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Incidente vs. Problema en ITIL",
    columnas: ["Característica", "Incidente", "Problema"],
    filas: [
      ["Definición", "Interrupción no planificada del servicio", "Causa raíz de uno o más incidentes"],
      ["Objetivo", "Restaurar el servicio rápidamente", "Eliminar la causa raíz permanentemente"],
      ["Ejemplo", "La impresora no imprime", "El driver de la impresora tiene un bug"],
      ["Solución temporal", "Reiniciar la impresora (Workaround)", "Actualizar el driver (Solución definitiva)"]
    ]
  },
  videos: [
    { titulo: "ITIL 4 Explicado en 10 Minutos", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v21", duracion: "10:30" },
    { titulo: "Diferencia entre Incidente y Problema", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v22", duracion: "08:45" },
    { titulo: "La Cadena de Valor del Servicio", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v23", duracion: "12:20" },
    { titulo: "Cómo Implementar ITIL en una PYME", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v24", duracion: "14:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema7 = {
  id: "gen-001-2do-t3-7", modulo: "gen-001", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Gobernanza de TI y Alineación con el Negocio (COBIT)",
  introduccion: "La gobernanza de TI asegura que la tecnología soporte los objetivos del negocio, gestione los riesgos adecuadamente y utilice los recursos de forma responsable. COBIT es el marco líder en esta área.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Según Gartner, el 60% de los fracasos en transformación digital se deben a una mala gobernanza de TI, no a fallos tecnológicos." },
  paraQueSirve: "• Entender la diferencia entre gestión y gobernanza de TI\n• Conocer los principios de COBIT 2019\n• Alinear las inversiones en TI con la estrategia empresarial\n• Gestionar el riesgo tecnológico de forma estructurada",
  desarrollo: {
    subtemas: [
      { titulo: "7.1 Gobernanza vs. Gestión de TI", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Gobernanza (Directorio/Junta):</strong> Evaluar necesidades, dirigir la estrategia y monitorear el cumplimiento. (¿Hacemos las cosas correctas?).</li><li><strong>Gestión (Gerencia de TI):</strong> Planificar, construir, ejecutar y monitorear las actividades diarias. (¿Hacemos las cosas correctamente?).</li></ul>" },
      { titulo: "7.2 Principios de COBIT 2019", contenido: "<ol style='padding-left:1.5rem;'><li><strong>Sistema de gobernanza:</strong> Debe satisfacer las necesidades de las partes interesadas.</li><li><strong>Enfoque holístico:</strong> Considera procesos, estructuras organizativas, cultura y personas.</li><li><strong>Marco dinámico:</strong> Se adapta al contexto y tamaño de la organización.</li><li><strong>Separación de gobernanza y gestión:</strong> Roles y responsabilidades claros.</li></ol>" }
    ]
  },
  caracteristicas: [
    { titulo: "Alineación estratégica", explicacion: "TI no es un centro de costo, es un habilitador del negocio." },
    { titulo: "Entrega de valor", explicacion: "Maximizar beneficios y optimizar costos." },
    { titulo: "Gestión de riesgos", explicacion: "Identificar y mitigar amenazas tecnológicas." },
    { titulo: "Gestión de recursos", explicacion: "Uso óptimo de aplicaciones, información, infraestructura y personas." },
    { titulo: "Medición del desempeño", explicacion: "KPIs y métricas para evaluar el éxito." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Toma de decisiones", explicacion: "Basada en datos y alineada al negocio." },
      { titulo: "Cumplimiento normativo", explicacion: "Facilita auditorías y cumplimiento legal." },
      { titulo: "Optimización de recursos", explicacion: "Evita duplicidad de herramientas y esfuerzos." },
      { titulo: "Confianza de la junta", explicacion: "Transparencia en las inversiones de TI." }
    ],
    desventajas: [
      { titulo: "Burocracia", explicacion: "Puede ralentizar la toma de decisiones si se aplica mal." },
      { titulo: "Complejidad", explicacion: "COBIT es un marco extenso y detallado." },
      { titulo: "Costo de implementación", explicacion: "Requiere consultoría y capacitación." },
      { titulo: "Resistencia cultural", explicacion: "Cambio de mentalidad de 'TI como soporte' a 'TI como socio'." }
    ]
  },
  cuadroComparativo: {
    titulo: "ITIL vs. COBIT",
    columnas: ["Característica", "ITIL", "COBIT"],
    filas: [
      ["Enfoque", "Gestión de Servicios de TI", "Gobernanza y Gestión de TI empresarial"],
      ["Alcance", "Operativo y táctico", "Estratégico y directivo"],
      ["Audiencia", "Gerentes de TI, equipos de soporte", "Junta directiva, auditores, CIO"],
      ["Pregunta clave", "¿Cómo entregamos valor con servicios?", "¿TI está alineada y controlada?"],
      ["Complementariedad", "Se usan juntos: COBIT gobierna, ITIL gestiona", "Se usan juntos: COBIT gobierna, ITIL gestiona"]
    ]
  },
  videos: [
    { titulo: "Gobernanza de TI Explicada", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v25", duracion: "12:30" },
    { titulo: "Introducción a COBIT 2019", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v26", duracion: "15:45" },
    { titulo: "Diferencia entre Gobernanza y Gestión", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v27", duracion: "09:20" },
    { titulo: "Alineando TI con el Negocio", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v28", duracion: "11:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema8 = {
  id: "gen-001-2do-t3-8", modulo: "gen-001", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Normas ISO en Tecnología (ISO 27001, ISO 9001)",
  introduccion: "Las normas ISO proporcionan marcos internacionales para garantizar la calidad, la seguridad de la información y la continuidad del negocio, siendo requisitos frecuentes en licitaciones y contratos empresariales.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más de 100,000 organizaciones en el mundo están certificadas en ISO 27001, convirtiéndola en el estándar de oro para la Gestión de la Seguridad de la Información (SGSI)." },
  paraQueSirve: "• Comprender el propósito de las certificaciones ISO\n• Diferenciar entre ISO 9001 (Calidad) e ISO 27001 (Seguridad)\n• Entender el ciclo PHVA (Planificar, Hacer, Verificar, Actuar)\n• Preparar a la organización para una auditoría de certificación",
  desarrollo: {
    subtemas: [
      { titulo: "8.1 ISO 9001: Gestión de la Calidad", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Objetivo:</strong> Satisfacción del cliente y mejora continua de procesos.</li><li><strong>Enfoque:</strong> Procesos estandarizados, documentación y medición.</li><li><strong>Aplicación en TI:</strong> Calidad en el desarrollo de software, soporte técnico y entrega de proyectos.</li></ul>" },
      { titulo: "8.2 ISO 27001: Seguridad de la Información", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Objetivo:</strong> Proteger la confidencialidad, integridad y disponibilidad (CID) de la información.</li><li><strong>SGSI:</strong> Sistema de Gestión de Seguridad de la Información basado en riesgos.</li><li><strong>Anexo A:</strong> 93 controles de seguridad (políticas de contraseñas, control de acceso, criptografía, etc.).</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Internacional", explicacion: "Reconocidas y válidas en todo el mundo." },
    { titulo: "Voluntaria", explicacion: "Ninguna ley obliga a certificarse, pero el mercado lo exige." },
    { titulo: "Ciclo PHVA", explicacion: "Mejora continua (Plan-Do-Check-Act)." },
    { titulo: "Basada en riesgos", explicacion: "Especialmente ISO 27001, enfoca recursos donde el riesgo es mayor." },
    { titulo: "Auditable", explicacion: "Requiere auditorías internas y externas periódicas." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Ventaja competitiva", explicacion: "Requisito para licitaciones públicas y grandes clientes." },
      { titulo: "Confianza", explicacion: "Demuestra compromiso con la calidad y seguridad." },
      { titulo: "Eficiencia", explicacion: "Procesos documentados reducen errores." },
      { titulo: "Cumplimiento legal", explicacion: "Ayuda a cumplir con leyes de protección de datos." }
    ],
    desventajas: [
      { titulo: "Costo", explicacion: "Consultoría, implementación y auditorías son caras." },
      { titulo: "Tiempo", explicacion: "El proceso de certificación puede tomar de 6 a 18 meses." },
      { titulo: "Burocracia", explicacion: "Exige documentación extensa y rigurosa." },
      { titulo: "Mantenimiento", explicacion: "Requiere auditorías de vigilancia anuales." }
    ]
  },
  cuadroComparativo: {
    titulo: "ISO 9001 vs. ISO 27001",
    columnas: ["Característica", "ISO 9001 (Calidad)", "ISO 27001 (Seguridad)"],
    filas: [
      ["Enfoque principal", "Satisfacción del cliente", "Protección de la información"],
      ["Propiedad protegida", "Procesos y productos", "Confidencialidad, Integridad, Disponibilidad"],
      ["Evaluación de riesgos", "Riesgos para la calidad", "Riesgos de seguridad de la información"],
      ["Control típico", "Control de documentos, satisfacción", "Control de acceso, cifrado, backups"]
    ]
  },
  videos: [
    { titulo: "ISO 27001 Explicada en 10 Minutos", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v29", duracion: "10:30" },
    { titulo: "Diferencias entre ISO 9001 e ISO 27001", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v30", duracion: "08:45" },
    { titulo: "El Ciclo PHVA en la Práctica", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v31", duracion: "11:20" },
    { titulo: "Cómo Prepararse para una Auditoría ISO", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v32", duracion: "14:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema9 = {
  id: "gen-001-2do-t3-9", modulo: "gen-001", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Sostenibilidad y Green IT en el Centro de Datos",
  introduccion: "Los centros de datos consumen el 1-2% de la electricidad mundial. Green IT busca minimizar este impacto ambiental mediante eficiencia energética, hardware sostenible y prácticas de economía circular.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Enfriar los servidores representa hasta el 40% del consumo energético de un centro de datos tradicional. Las nuevas técnicas de 'free cooling' pueden reducir esto drásticamente." },
  paraQueSirve: "• Calcular y entender la huella de carbono de la TI\n• Conocer métricas como PUE (Power Usage Effectiveness)\n• Implementar prácticas de Green IT en la organización\n• Cumplir con regulaciones ambientales emergentes",
  desarrollo: {
    subtemas: [
      { titulo: "9.1 Desafíos Ambientales de la TI", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Consumo energético:</strong> Servidores, refrigeración y redes.</li><li><strong>E-waste (Basura electrónica):</strong> 50 millones de toneladas anuales, con metales pesados tóxicos.</li><li><strong>Huella de carbono:</strong> Emisiones de CO2 asociadas a la generación de electricidad.</li><li><strong>Agua:</strong> Los sistemas de refrigeración consumen millones de litros.</li></ul>" },
      { titulo: "9.2 Estrategias de Green IT", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Virtualización y Consolidación:</strong> Menos servidores físicos = menos energía.</li><li><strong>Refrigeración eficiente:</strong> Free cooling, pasillos calientes/fríos, refrigeración líquida.</li><li><strong>Hardware sostenible:</strong> Equipos con certificación ENERGY STAR, EPEAT.</li><li><strong>Economía circular:</strong> Reutilizar, reparar y reciclar equipos al final de su vida útil.</li><li><strong>Energías renovables:</strong> Centros de datos alimentados por solar o eólica.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Eficiencia", explicacion: "Hacer más con menos recursos." },
    { titulo: "Responsabilidad", explicacion: "Compromiso con el medio ambiente y la sociedad." },
    { titulo: "Regulatoria", explicacion: "Cumplimiento de leyes ambientales cada vez más estrictas." },
    { titulo: "Económica", explicacion: "Ahorro en facturas de electricidad a largo plazo." },
    { titulo: "Reputacional", explicacion: "Mejora la imagen de marca de la empresa." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Ahorro de costos", explicacion: "Reducción significativa en facturas de energía." },
      { titulo: "Cumplimiento", explicacion: "Evita multas por regulaciones ambientales." },
      { titulo: "Innovación", explicacion: "Impulsa la adopción de tecnologías más eficientes." },
      { titulo: "Retención de talento", explicacion: "Los empleados prefieren empresas con propósito." }
    ],
    desventajas: [
      { titulo: "Inversión inicial", explicacion: "El hardware eficiente o las renovables son más caras." },
      { titulo: "Complejidad de medición", explicacion: "Calcular la huella de carbono exacta es difícil." },
      { titulo: "Greenwashing", explicacion: "Riesgo de hacer afirmaciones ambientales falsas." },
      { titulo: "Ciclo de vida del hardware", explicacion: "Reemplazar equipos antiguos por nuevos eficientes tiene un costo ambiental inicial." }
    ]
  },
  cuadroComparativo: {
    titulo: "Centro de Datos Tradicional vs. Green",
    columnas: ["Característica", "Tradicional", "Green IT"],
    filas: [
      ["PUE (Eficiencia)", "> 2.0 (Ineficiente)", "< 1.2 (Muy eficiente)"],
      ["Refrigeración", "Aire acondicionado constante", "Free cooling, pasillos contenidos"],
      ["Servidores", "Subutilizados (10-15% de capacidad)", "Virtualizados y consolidados (70%+)"],
      ["Energía", "Red eléctrica fósil", "Mix con energías renovables"],
      ["Fin de vida", "Vertedero", "Reciclaje certificado y reutilización"]
    ]
  },
  videos: [
    { titulo: "¿Qué es Green IT?", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v33", duracion: "09:30" },
    { titulo: "Eficiencia Energética en Centros de Datos", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v34", duracion: "12:45" },
    { titulo: "El Problema de la Basura Electrónica", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v35", duracion: "10:20" },
    { titulo: "Cómo Calcular la Huella de Carbono de TI", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v36", duracion: "11:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema10 = {
  id: "gen-001-2do-t3-10", modulo: "gen-001", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Proyecto Integrador: Diseño de una Infraestructura de Red y Servidores",
  introduccion: "Este tema consolida todo lo aprendido en 2do año. Los estudiantes aplicarán conocimientos de redes, servidores, virtualización, seguridad y gestión para diseñar una solución TI completa para un caso de negocio real.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un buen diseño de infraestructura no se trata de comprar la tecnología más cara, sino de elegir la combinación correcta de componentes que satisfaga los requisitos de negocio, seguridad y presupuesto." },
  paraQueSirve: "• Integrar conocimientos de redes, sistemas y seguridad\n• Elaborar un documento de diseño de arquitectura TI\n• Justificar decisiones técnicas y de presupuesto\n• Presentar soluciones profesionales a clientes o directivos",
  desarrollo: {
    subtemas: [
      { titulo: "10.1 Fases del Diseño de Infraestructura", contenido: "<ol style='padding-left:1.5rem;'><li><strong>Levantamiento de requisitos:</strong> ¿Cuántos usuarios? ¿Qué aplicaciones? ¿Presupuesto?</li><li><strong>Diseño lógico:</strong> Direccionamiento IP, VLANs, topología de red.</li><li><strong>Diseño físico:</strong> Selección de hardware (switches, routers, servidores, UPS).</li><li><strong>Diseño de seguridad:</strong> Firewalls, políticas de backup, monitoreo.</li><li><strong>Documentación y presupuesto:</strong> Diagramas, manuales y cotización.</li></ol>" },
      { titulo: "10.2 Herramientas de Diseño", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Diagramación:</strong> Draw.io, Lucidchart, Microsoft Visio.</li><li><strong>Simulación:</strong> Cisco Packet Tracer, GNS3 (para probar la red antes de comprar).</li><li><strong>Presupuesto:</strong> Hojas de cálculo con costos de licencias, hardware y soporte.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Integral", explicacion: "Abarca todas las capas de la infraestructura." },
    { titulo: "Escalable", explicacion: "Diseñado para crecer con la empresa." },
    { titulo: "Resiliente", explicacion: "Tiene redundancia para evitar puntos únicos de fallo." },
    { titulo: "Seguro", explicacion: "La seguridad se diseña desde el inicio (Security by Design)." },
    { titulo: "Documentado", explicacion: "Un diseño no documentado es imposible de mantener." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Visión holística", explicacion: "Entender cómo todas las piezas encajan." },
      { titulo: "Experiencia práctica", explicacion: "Simula el trabajo real de un ingeniero de sistemas." },
      { titulo: "Portafolio", explicacion: "El proyecto final sirve como muestra de competencias." },
      { titulo: "Trabajo en equipo", explicacion: "Desarrolla habilidades de colaboración y presentación." }
    ],
    desventajas: [
      { titulo: "Complejidad", explicacion: "Integrar múltiples tecnologías es un desafío." },
      { titulo: "Tiempo", explicacion: "Un buen diseño requiere investigación y iteración." },
      { titulo: "Costos ficticios", explicacion: "Es difícil estimar precios reales sin experiencia de compra." },
      { titulo: "Curva de aprendizaje", explicacion: "Dominar herramientas como Packet Tracer toma tiempo." }
    ]
  },
  cuadroComparativo: {
    titulo: "Diseño Deficiente vs. Diseño Profesional",
    columnas: ["Aspecto", "Diseño Deficiente", "Diseño Profesional"],
    filas: [
      ["Documentación", "Inexistente o desactualizada", "Diagramas, manuales y políticas claras"],
      ["Seguridad", "Agregada al final o ignorada", "Integrada desde la fase de requisitos"],
      ["Escalabilidad", "Límites rígidos, requiere rediseño", "Modular, crece agregando módulos"],
      ["Presupuesto", "Oculto o subestimado", "Transparente, con CAPEX y OPEX detallados"],
      ["Pruebas", "Ninguna, se prueba en producción", "Simulado y validado antes de implementar"]
    ]
  },
  videos: [
    { titulo: "Cómo Diseñar una Red Empresarial desde Cero", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v37", duracion: "25:30" },
    { titulo: "Uso de Cisco Packet Tracer para Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v38", duracion: "18:45" },
    { titulo: "Elaboración de un Presupuesto TI", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v39", duracion: "14:20" },
    { titulo: "Presentación Efectiva de Proyectos Técnicos", url: "https://www.youtube.com/watch?v=ejemplo_2do_t3_v40", duracion: "12:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-2do-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

export const temasGen001_2do_T3 = [
  tema1, tema2, tema3, tema4, tema5,
  tema6, tema7, tema8, tema9, tema10
];