/**
 * ESP-005: Fundamentos de Electricidad y Electrónica
 * Nivel: 2do BTI | Trimestre 1
 * 10 temas de Electrónica Analógica: Transistores, Op-Amps, 555 y Filtros
 */

export const temasEsp005_2do_T1 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-005-2do-t1-1", modulo: "esp-005", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "El Transistor Bipolar (BJT): Fundamentos y Conmutación",
    introduccion: "El transistor bipolar de unión (BJT) es el componente más importante de la electrónica moderna. Actúa como un interruptor controlado por corriente o como un amplificador, revolucionando la tecnología al reemplazar a las voluminosas válvulas de vacío.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El primer transistor se inventó en 1947 en los Laboratorios Bell. Hoy en día, un solo microprocesador puede contener más de 50 mil millones de transistores microscópicos." },
    paraQueSirve: "• Comprender la estructura y funcionamiento de los transistores NPN y PNP\n• Identificar las tres regiones de operación: corte, activa y saturación\n• Utilizar el transistor como interruptor electrónico (conmutación)\n• Calcular corrientes de base, colector y emisor",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Estructura del Transistor BJT", contenido: "<p>El BJT tiene tres terminales y dos uniones PN:</p><ul style='padding-left:1.5rem;'><li><strong>Emisor (E):</strong> Emite portadores de carga (fuertemente dopado).</li><li><strong>Base (B):</strong> Capa delgada y ligeramente dopada que controla el flujo.</li><li><strong>Colector (C):</strong> Recoge los portadores de carga (moderadamente dopado).</li><li><strong>Tipos:</strong> NPN (el más común, la corriente fluye de C a E) y PNP.</li></ul>" },
        { titulo: "1.2 Principio de Funcionamiento", contenido: "<p>El transistor es un dispositivo controlado por corriente:</p><ul style='padding-left:1.5rem;'><li>Una pequeña corriente en la base (Ib) controla una corriente mucho mayor entre colector y emisor (Ic).</li><li><strong>Ganancia de corriente (β o hFE):</strong> Relación entre Ic e Ib (Ic = β × Ib). Típicamente varía entre 50 y 300.</li></ul>" },
        { titulo: "1.3 Regiones de Operación", contenido: "<p>El transistor puede trabajar en tres modos:</p><ul style='padding-left:1.5rem;'><li><strong>Corte:</strong> Ib = 0. El transistor está 'apagado'. No fluye corriente (interruptor abierto).</li><li><strong>Activa:</strong> El transistor amplifica. Ic es proporcional a Ib. Usado en amplificadores.</li><li><strong>Saturación:</strong> Ib es suficientemente alta para que el transistor conduzca al máximo. Vce ≈ 0.2V. Usado como interruptor cerrado.</li></ul>" },
        { titulo: "1.4 El Transistor como Interruptor (Switch)", contenido: "<p>Aplicación digital más común:</p><ul style='padding-left:1.5rem;'><li><strong>Estado OFF:</strong> Voltaje de base = 0V. El LED o relé conectado al colector está apagado.</li><li><strong>Estado ON:</strong> Se aplica voltaje a la base a través de una resistencia limitadora. El transistor se satura y permite el paso de corriente a la carga.</li><li><strong>Resistencia de base:</strong> Se calcula para asegurar la saturación: Rb = (V_in - 0.7V) / Ib_sat.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Controlado por corriente", explicacion: "La corriente de base controla la de colector." },
      { titulo: "Unidireccional", explicacion: "La corriente convencional fluye en una dirección específica según el tipo (NPN/PNP)." },
      { titulo: "Rápido", explicacion: "Puede conmutar millones de veces por segundo." },
      { titulo: "Compacto", explicacion: "Permite miniaturización extrema de circuitos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Consume muy poca energía de control." },
        { titulo: "Durabilidad", explicacion: "No tiene partes móviles, a diferencia de los relés mecánicos." },
        { titulo: "Versatilidad", explicacion: "Sirve tanto para conmutación digital como para amplificación analógica." }
      ],
      desventajas: [
        { titulo: "Sensibilidad térmica", explicacion: "La ganancia (β) varía con la temperatura." },
        { titulo: "Limitación de potencia", explicacion: "Los BJT estándar disipan calor y requieren disipadores a altas corrientes." }
      ]
    },
    simulador: {
      titulo: "Simulador: Transistor como Interruptor",
      descripcion: "Controla un LED usando un transistor NPN",
      tipo: "interactivo",
      url: "simuladores/esp-005/2do-t1-tema1-transistor-switch.html",
      instrucciones: "Ajusta el voltaje de entrada a la base y observa cómo el transistor pasa de corte a saturación, encendiendo el LED en el colector."
    },
    cuadroComparativo: {
      titulo: "Regiones de Operación del BJT",
      columnas: ["Región", "Unión Base-Emisor", "Unión Base-Colector", "Aplicación típica"],
      filas: [
        ["Corte", "Polarizada inversamente", "Polarizada inversamente", "Interruptor abierto (OFF)"],
        ["Activa", "Polarizada directamente", "Polarizada inversamente", "Amplificación lineal"],
        ["Saturación", "Polarizada directamente", "Polarizada directamente", "Interruptor cerrado (ON)"]
      ]
    },
    videos: [
      { titulo: "Funcionamiento del transistor BJT explicado", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v1_1", duracion: "16:30" },
      { titulo: "Transistor como interruptor: cálculo y práctica", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v1_2", duracion: "14:45" },
      { titulo: "Diferencias entre NPN y PNP", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v1_3", duracion: "12:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-005-2do-t1-2", modulo: "esp-005", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "El Transistor como Amplificador",
    introduccion: "Además de actuar como interruptor, el transistor puede amplificar señales débiles (como las de un micrófono) a niveles útiles para manejar altavoces o etapas posteriores. Esta es la base de toda la electrónica analógica y de audio.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La configuración de 'Emisor Común' es la más utilizada porque proporciona ganancia tanto de voltaje como de corriente, invirtiendo la fase de la señal de salida." },
    paraQueSirve: "• Entender el concepto de ganancia de voltaje y corriente\n• Diseñar circuitos de polarización por divisor de voltaje\n• Analizar la configuración de Emisor Común\n• Calcular el punto de operación en DC (Punto Q)",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Concepto de Amplificación", contenido: "<p>¿Qué significa amplificar?</p><ul style='padding-left:1.5rem;'><li><strong>Definición:</strong> Aumentar la amplitud de una señal (voltaje o corriente) sin distorsionar su forma de onda.</li><li><strong>Fuente de energía:</strong> El transistor no crea energía; usa la energía de la fuente de alimentación (Vcc) para 'copiar' la señal de entrada a mayor escala.</li><li><strong>Ganancia (Av):</strong> Relación entre el voltaje de salida y el de entrada (Av = V_out / V_in).</li></ul>" },
        { titulo: "2.2 Polarización del Transistor", contenido: "<p>Establecer el punto de operación en DC (Punto Q):</p><ul style='padding-left:1.5rem;'><li><strong>Objetivo:</strong> Mantener el transistor en la región activa para que pueda amplificar señales AC sin recortarlas (distorsión).</li><li><strong>Polarización fija:</strong> Simple pero inestable con los cambios de temperatura y β.</li><li><strong>Polarización por divisor de voltaje:</strong> La más estable y utilizada. Usa dos resistencias en la base para fijar el voltaje de base independientemente de β.</li></ul>" },
        { titulo: "2.3 Configuración de Emisor Común", contenido: "<p>La configuración reina de la amplificación:</p><ul style='padding-left:1.5rem;'><li><strong>Entrada:</strong> Se aplica a la Base.</li><li><strong>Salida:</strong> Se toma del Colector.</li><li><strong>Emisor:</strong> Es común a la entrada y la salida (a menudo con una resistencia de estabilización).</li><li><strong>Características:</strong> Alta ganancia de voltaje, ganancia de corriente moderada, inversión de fase de 180°.</li></ul>" },
        { titulo: "2.4 Análisis del Circuito Amplificador", contenido: "<p>Pasos para el diseño:</p><ol style='padding-left:1.5rem;'><li><strong>Análisis DC:</strong> Calcular el Punto Q (Ic y Vce) ignorando la señal AC (capacitores abiertos).</li><li><strong>Análisis AC:</strong> Calcular la ganancia (Av) y la impedancia de entrada/salida, considerando los capacitores como cortocircuitos.</li><li><strong>Capacitores de acople:</strong> Bloquean el DC pero dejan pasar la señal AC entre etapas.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Lineal", explicacion: "En la región activa, la salida es proporcional a la entrada." },
      { titulo: "Estabilizado", explicacion: "La polarización por divisor de voltaje reduce la dependencia de β." },
      { titulo: "Inversor", explicacion: "La señal de salida está desfasada 180° respecto a la entrada." },
      { titulo: "Acoplado", explicacion: "Usa capacitores para separar las etapas DC y AC." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Alta ganancia", explicacion: "Puede amplificar señales de milivoltios a voltios." },
        { titulo: "Bajo costo", explicacion: "Los transistores BJT son extremadamente económicos." }
      ],
      desventajas: [
        { titulo: "Distorsión", explicacion: "Si la señal es muy grande, recorta la onda (saturación/corte)." },
        { titulo: "Ancho de banda", explicacion: "La ganancia disminuye a frecuencias muy altas." }
      ]
    },
    simulador: {
      titulo: "Simulador: Amplificador de Emisor Común",
      descripcion: "Observa cómo una pequeña señal de entrada se amplifica en la salida",
      tipo: "interactivo",
      url: "simuladores/esp-005/2do-t1-tema2-amplificador.html",
      instrucciones: "Ajusta la amplitud de la señal de entrada y observa la forma de onda de salida. Intenta subir demasiado la entrada para ver la distorsión por recorte."
    },
    cuadroComparativo: {
      titulo: "Configuraciones Básicas del BJT",
      columnas: ["Configuración", "Ganancia de Voltaje", "Ganancia de Corriente", "Desfase"],
      filas: [
        ["Emisor Común", "Alta", "Media", "180°"],
        ["Colector Común (Seguidor)", "Menor que 1 (≈1)", "Alta", "0°"],
        ["Base Común", "Alta", "Menor que 1 (≈1)", "0°"]
      ]
    },
    videos: [
      { titulo: "Transistor como amplificador: teoría y práctica", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v2_1", duracion: "18:30" },
      { titulo: "Polarización por divisor de voltaje paso a paso", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v2_2", duracion: "16:45" },
      { titulo: "Análisis DC y AC de un amplificador", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v2_3", duracion: "20:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-005-2do-t1-3", modulo: "esp-005", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Fuentes de Poder Reguladas Lineales",
    introduccion: "Los circuitos electrónicos requieren voltajes de CC estables y libres de ruido. Las fuentes reguladas lineales toman el voltaje rectificado y filtrado, y lo mantienen constante independientemente de las variaciones en la carga o en la línea de CA.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La serie 78xx (como el 7805) es tan confiable y popular que se ha fabricado en miles de millones de unidades desde los años 70, siendo un estándar de la industria." },
    paraQueSirve: "• Comprender el funcionamiento de los reguladores de voltaje fijos y variables\n• Diseñar fuentes de alimentación con protección contra cortocircuitos\n• Calcular la disipación de potencia y seleccionar disipadores de calor\n• Medir el 'ripple' y la regulación de carga/línea",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Reguladores de Voltaje Fijos (Serie 78xx/79xx)", contenido: "<p>La solución simple y robusta:</p><ul style='padding-left:1.5rem;'><li><strong>78xx:</strong> Reguladores positivos (ej. 7805 = +5V, 7812 = +12V).</li><li><strong>79xx:</strong> Reguladores negativos (ej. 7905 = -5V).</li><li><strong>Requisitos:</strong> El voltaje de entrada debe ser al menos 2V-3V mayor que el de salida (voltaje de 'dropout').</li><li><strong>Protecciones internas:</strong> Incluyen limitación de corriente y apagado térmico.</li></ul>" },
        { titulo: "3.2 Reguladores Variables (LM317/LM337)", contenido: "<p>Ajuste a la medida:</p><ul style='padding-left:1.5rem;'><li><strong>LM317:</strong> Regulador positivo ajustable de 1.25V a 37V.</li><li><strong>Fórmula:</strong> V_out = 1.25V × (1 + R2/R1) + I_adj × R2.</li><li><strong>Aplicación:</strong> Fuentes de laboratorio variables donde se necesita un voltaje específico no estandarizado.</li></ul>" },
        { titulo: "3.3 Diseño de la Fuente Completa", contenido: "<p>Etapas de una fuente lineal:</p><ol style='padding-left:1.5rem;'><li><strong>Transformación:</strong> Baja el voltaje de CA.</li><li><strong>Rectificación:</strong> Puente de diodos a CC pulsante.</li><li><strong>Filtrado:</strong> Capacitor grande para reducir el ripple.</li><li><strong>Regulación:</strong> El CI regulador estabiliza el voltaje.</li><li><strong>Filtrado de salida:</strong> Capacitor pequeño (ej. 100nF) para mejorar la respuesta transitoria.</li></ol>" },
        { titulo: "3.4 Disipación de Potencia y Disipadores", contenido: "<p>El talón de Aquiles de los reguladores lineales:</p><ul style='padding-left:1.5rem;'><li><strong>Potencia disipada:</strong> P_d = (V_in - V_out) × I_carga.</li><li><strong>Problema:</strong> Esta potencia se convierte en calor. Si V_in es muy alto, el regulador se sobrecalienta.</li><li><strong>Solución:</strong> Usar un disipador de calor (heat sink) para aumentar la superficie de enfriamiento y mantener la temperatura de unión por debajo de 125°C.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estable", explicacion: "Mantiene el voltaje de salida constante ante variaciones." },
      { titulo: "Bajo ruido", explicacion: "A diferencia de las conmutadas, generan muy poco ruido eléctrico." },
      { titulo: "Simple", explicacion: "Requieren muy pocos componentes externos." },
      { titulo: "Ineficiente", explicacion: "Disipan el exceso de voltaje como calor." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad", explicacion: "Fáciles de diseñar y construir." },
        { titulo: "Respuesta rápida", explicacion: "Reaccionan rápidamente a cambios en la carga." }
      ],
      desventajas: [
        { titulo: "Eficiencia", explicacion: "Pueden ser muy ineficientes si la diferencia V_in - V_out es grande." },
        { titulo: "Calor", explicacion: "Requieren disipadores voluminosos para corrientes altas." }
      ]
    },
    simulador: {
      titulo: "Simulador: Diseño de Fuente con LM317",
      descripcion: "Calcula y simula el voltaje de salida ajustando las resistencias",
      tipo: "interactivo",
      url: "simuladores/esp-005/2do-t1-tema3-lm317.html",
      instrucciones: "Ajusta los valores de R1 y R2 y observa cómo cambia el voltaje de salida. El simulador también te avisará si el regulador se sobrecalienta."
    },
    cuadroComparativo: {
      titulo: "Regulador Lineal vs Conmutado (Switching)",
      columnas: ["Característica", "Regulador Lineal", "Regulador Conmutado"],
      filas: [
        ["Eficiencia", "Baja (30-60%)", "Alta (80-95%)"],
        ["Ruido de salida", "Muy bajo", "Moderado/Alto"],
        ["Complejidad", "Baja (pocos componentes)", "Alta (inductores, MOSFETs, control)"],
        ["Tamaño", "Grande (por el disipador)", "Pequeño"]
      ]
    },
    videos: [
      { titulo: "Diseño de fuente de poder con 7805", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v3_1", duracion: "16:30" },
      { titulo: "Cómo usar el regulador variable LM317", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v3_2", duracion: "14:45" },
      { titulo: "Cálculo y selección de disipadores de calor", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v3_3", duracion: "12:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-005-2do-t1-4", modulo: "esp-005", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "El Amplificador Operacional (Op-Amp): Fundamentos",
    introduccion: "El amplificador operacional es un circuito integrado que contiene decenas de transistores diseñados para amplificar señales de CC y CA con un rendimiento cercano al ideal. Es el bloque de construcción más versátil de la electrónica analógica.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El Op-Amp más famoso de la historia es el LM741, introducido en 1968. Aunque hoy existen versiones mucho mejores, el 741 sigue siendo el estándar educativo para aprender los principios de operación." },
    paraQueSirve: "• Identificar las características ideales de un Op-Amp\n• Comprender el concepto de realimentación negativa\n• Analizar y diseñar configuraciones inversora y no inversora\n• Calcular la ganancia de circuitos con Op-Amps",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Símbolo y Terminales", contenido: "<p>La interfaz del Op-Amp:</p><ul style='padding-left:1.5rem;'><li><strong>Entrada no inversora (+):</strong> La señal de salida está en fase con esta entrada.</li><li><strong>Entrada inversora (-):</strong> La señal de salida está desfasada 180° respecto a esta entrada.</li><li><strong>Salida:</strong> Proporciona el voltaje amplificado.</li><li><strong>Alimentación:</strong> Requiere fuentes duales (ej. +15V y -15V) o simple, dependiendo de la aplicación.</li></ul>" },
        { titulo: "4.2 Características del Op-Amp Ideal", contenido: "<p>Suposiciones para simplificar el análisis:</p><ul style='padding-left:1.5rem;'><li><strong>Ganancia de lazo abierto (A_OL):</strong> Infinita.</li><li><strong>Impedancia de entrada:</strong> Infinita (no entra corriente a las entradas).</li><li><strong>Impedancia de salida:</strong> Cero (puede entregar la corriente necesaria sin caer el voltaje).</li><li><strong>Ancho de banda:</strong> Infinito.</li></ul>" },
        { titulo: "4.3 La Regla de Oro: Realimentación Negativa", contenido: "<p>El secreto del funcionamiento lineal:</p><ul style='padding-left:1.5rem;'><li>Al conectar una parte de la salida a la entrada inversora (-), el Op-Amp ajusta su salida para que la diferencia de voltaje entre sus dos entradas sea <strong>cero</strong>.</li><li>Esto crea un 'cortocircuito virtual' entre las entradas: V+ ≈ V-.</li><li>Sin realimentación negativa, el Op-Amp funciona como comparador (saturación).</li></ul>" },
        { titulo: "4.4 Configuraciones Básicas", contenido: "<p>Los dos bloques fundamentales:</p><ul style='padding-left:1.5rem;'><li><strong>Inversor:</strong> La señal entra por (-). Ganancia Av = -Rf / Rin. La señal se invierte.</li><li><strong>No inversor:</strong> La señal entra por (+). Ganancia Av = 1 + (Rf / Rin). La señal mantiene la fase.</li><li><strong>Seguidor de voltaje:</strong> Caso especial del no inversor con ganancia 1. Se usa como buffer de alta impedancia.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Diferencial", explicacion: "Amplifica la diferencia de voltaje entre sus dos entradas." },
      { titulo: "Alta ganancia", explicacion: "Puede amplificar señales de microvoltios." },
      { titulo: "Versátil", explicacion: "Con pocas resistencias externas se pueden crear cientos de circuitos." },
      { titulo: "Lineal", explicacion: "Con realimentación negativa, la salida es proporcional a la entrada." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Precisión", explicacion: "Permite realizar operaciones matemáticas analógicas exactas." },
        { titulo: "Aislamiento", explicacion: "La alta impedancia de entrada no carga la fuente de señal." }
      ],
      desventajas: [
        { titulo: "Saturación", explicacion: "La salida no puede exceder los voltajes de alimentación." },
        { titulo: "Velocidad", explicacion: "Está limitado por el 'slew rate' (tasa de slew) a altas frecuencias." }
      ]
    },
    simulador: {
      titulo: "Simulador: Configuraciones de Op-Amp",
      descripcion: "Construye circuitos inversores y no inversores y mide su ganancia",
      tipo: "interactivo",
      url: "simuladores/esp-005/2do-t1-tema4-opamp.html",
      instrucciones: "Cambia los valores de las resistencias de realimentación y observa cómo cambia la ganancia y la forma de onda de salida."
    },
    cuadroComparativo: {
      titulo: "Inversor vs No Inversor",
      columnas: ["Característica", "Amplificador Inversor", "Amplificador No Inversor"],
      filas: [
        ["Entrada de señal", "Terminal inversora (-)", "Terminal no inversora (+)"],
        ["Fase de salida", "Invertida (180°)", "En fase (0°)"],
        ["Ganancia de voltaje", "-Rf / Rin", "1 + (Rf / Rin)"],
        ["Impedancia de entrada", "Baja (igual a Rin)", "Muy alta (casi infinita)"]
      ]
    },
    videos: [
      { titulo: "Introducción al Amplificador Operacional", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v4_1", duracion: "18:30" },
      { titulo: "Análisis del amplificador inversor y no inversor", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v4_2", duracion: "16:45" },
      { titulo: "El seguidor de voltaje (Buffer)", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v4_3", duracion: "12:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-005-2do-t1-5", modulo: "esp-005", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Aplicaciones del Amplificador Operacional",
    introduccion: "Más allá de la simple amplificación, los Op-Amps pueden configurarse para realizar operaciones matemáticas, comparar voltajes y acondicionar señales de sensores, siendo el puente entre el mundo analógico y el digital.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los primeros computadores 'analógicos' de los años 50 y 60 usaban redes de amplificadores operacionales para resolver ecuaciones diferenciales complejas en tiempo real, mucho antes de que las computadoras digitales fueran lo suficientemente rápidas." },
    paraQueSirve: "• Diseñar circuitos comparadores con y sin histéresis\n• Implementar sumadores y restadores de señales\n• Acondicionar señales de sensores para microcontroladores\n• Comprender el concepto de histéresis y el disparador de Schmitt",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 El Comparador de Voltaje", contenido: "<p>El Op-Amp en lazo abierto:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Compara el voltaje de la entrada no inversora (V+) con el de la inversora (V-).</li><li><strong>Salida:</strong> Si V+ > V-, la salida satura al voltaje positivo de alimentación (+Vsat). Si V+ < V-, satura al negativo (-Vsat).</li><li><strong>Aplicación:</strong> Detección de umbrales, como un termostato electrónico.</li></ul>" },
        { titulo: "5.2 El Disparador de Schmitt (Comparador con Histéresis)", contenido: "<p>Solucionando el problema del ruido:</p><ul style='padding-left:1.5rem;'><li><strong>Problema:</strong> Un comparador simple puede oscilar rápidamente si la señal de entrada tiene ruido cerca del umbral.</li><li><strong>Solución:</strong> Aplicar realimentación positiva. Esto crea dos umbrales de conmutación (uno para subir y otro para bajar), llamado histéresis.</li><li><strong>Resultado:</strong> La salida es limpia y libre de rebotes, ideal para interfaces digitales.</li></ul>" },
        { titulo: "5.3 Sumador y Restador", contenido: "<p>Operaciones matemáticas analógicas:</p><ul style='padding-left:1.5rem;'><li><strong>Sumador inversor:</strong> V_out = -(V1 + V2 + ...). Útil para mezclar señales de audio.</li><li><strong>Restador (Amplificador de diferencia):</strong> V_out = V2 - V1. Es la base de los amplificadores de instrumentación usados en medicina (ej. ECG) para rechazar ruido de modo común.</li></ul>" },
        { titulo: "5.4 Acondicionamiento de Señales", contenido: "<p>Preparando señales para el mundo digital:</p><ul style='padding-left:1.5rem;'><li><strong>Amplificación:</strong> Elevar una señal de milivoltios (ej. de un termopar) a un rango de 0-5V.</li><li><strong>Desplazamiento de nivel (Offset):</strong> Sumar un voltaje de CC para que una señal AC (que va de -V a +V) se mueva a un rango positivo (0 a +V) que un ADC pueda leer.</li><li><strong>Filtrado:</strong> Eliminar frecuencias no deseadas antes de la digitalización.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Matemático", explicacion: "Puede sumar, restar, integrar y derivar señales." },
      { titulo: "Robusto", explicacion: "La histéresis lo hace inmune al ruido en comparadores." },
      { titulo: "Interfaz", explicacion: "Conecta sensores analógicos con sistemas digitales." },
      { titulo: "Preciso", explicacion: "Permite mediciones y controles de alta exactitud." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Flexibilidad", explicacion: "Un solo tipo de CI puede hacer docenas de funciones diferentes." },
        { titulo: "Bajo costo", explicacion: "Op-amps como el LM358 o LM324 son extremadamente baratos." }
      ],
      desventajas: [
        { titulo: "Limitaciones de salida", explicacion: "No puede entregar corrientes altas (típicamente < 20mA)." },
        { titulo: "Voltajes de saturación", explicacion: "La salida nunca alcanza exactamente los voltajes de alimentación." }
      ]
    },
    simulador: {
      titulo: "Simulador: Comparador con Histéresis (Schmitt)",
      descripcion: "Observa cómo la histéresis elimina los rebotes causados por el ruido",
      tipo: "interactivo",
      url: "simuladores/esp-005/2do-t1-tema5-schmitt.html",
      instrucciones: "Agrega ruido a la señal de entrada y ajusta el nivel de histéresis para ver cómo la salida se mantiene estable."
    },
    cuadroComparativo: {
      titulo: "Comparador Simple vs Disparador de Schmitt",
      columnas: ["Característica", "Comparador Simple", "Disparador de Schmitt"],
      filas: [
        ["Realimentación", "Ninguna (lazo abierto)", "Positiva"],
        ["Umbrales de conmutación", "Uno solo", "Dos (umbral superior e inferior)"],
        ["Respuesta al ruido", "Mala (oscila en el umbral)", "Excelente (inmune a ruido pequeño)"],
        ["Aplicación típica", "Detección de nivel simple", "Acondicionamiento de señales para digitales"]
      ]
    },
    videos: [
      { titulo: "El comparador de voltaje y sus aplicaciones", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v5_1", duracion: "16:30" },
      { titulo: "Disparador de Schmitt y histéresis explicados", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v5_2", duracion: "14:45" },
      { titulo: "Circuito sumador y restador con Op-Amp", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v5_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-005-2do-t1-6", modulo: "esp-005", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Osciladores y Generadores de Señal",
    introduccion: "Un oscilador es un circuito que convierte la energía de CC en una señal de CA periódica (senoidal, cuadrada o triangular) sin necesidad de una señal de entrada externa. Son el 'corazón' que da el ritmo a relojes, radios y microcontroladores.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El criterio de Barkhausen, formulado en 1921, establece las dos condiciones necesarias para la oscilación: la ganancia de lazo debe ser igual a 1 y el desfase total debe ser 0° o 360°." },
    paraQueSirve: "• Comprender el principio de funcionamiento de los osciladores\n• Aplicar el criterio de Barkhausen\n• Diseñar osciladores RC (puente de Wien, desplazamiento de fase)\n• Entender el funcionamiento y la precisión de los osciladores de cristal",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Principios de la Oscilación", contenido: "<p>¿Cómo se genera una señal de la nada?</p><ul style='padding-left:1.5rem;'><li><strong>Retroalimentación positiva:</strong> A diferencia de los amplificadores, los osciladores realimentan una parte de la señal de salida a la entrada en fase, reforzando la señal.</li><li><strong>Criterio de Barkhausen:</strong> 1) La ganancia de lazo (Aβ) debe ser ≥ 1. 2) El desfase total alrededor del lazo debe ser 0° o múltiplo de 360°.</li><li><strong>Ruido inicial:</strong> El ruido térmico del circuito proporciona la chispa inicial que el lazo amplifica hasta la saturación.</li></ul>" },
        { titulo: "6.2 Osciladores RC", contenido: "<p>Generación de frecuencias bajas y medias:</p><ul style='padding-left:1.5rem;'><li><strong>Oscilador de desplazamiento de fase:</strong> Usa una red de tres filtros RC para lograr un desfase de 180°, que sumado a los 180° del amplificador inversor, cumple la condición de oscilación.</li><li><strong>Puente de Wien:</strong> Genera ondas senoidales de muy baja distorsión. Usado en generadores de audio de alta calidad.</li><li><strong>Frecuencia:</strong> Determinada por los valores de R y C (f = 1 / (2πRC)).</li></ul>" },
        { titulo: "6.3 Osciladores de Cristal (Quartz)", contenido: "<p>Precisión y estabilidad:</p><ul style='padding-left:1.5rem;'><li><strong>Efecto piezoeléctrico:</strong> El cristal de cuarzo vibra mecánicamente a una frecuencia muy precisa cuando se le aplica un voltaje.</li><li><strong>Ventaja:</strong> Estabilidad de frecuencia extremadamente alta (variaciones de partes por millón), imposible de lograr con RC.</li><li><strong>Aplicación:</strong> Relojes de cuarzo, microcontroladores, sistemas de comunicación.</li></ul>" },
        { titulo: "6.4 Osciladores Controlados por Voltaje (VCO)", contenido: "<p>Frecuencia variable:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> La frecuencia de oscilación se controla mediante un voltaje de entrada analógico.</li><li><strong>Aplicación:</strong> Moduladores de frecuencia (FM), sintetizadores de música y bucles de enganche de fase (PLL).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Autónomo", explicacion: "No requiere señal de entrada para funcionar." },
      { titulo: "Periódico", explicacion: "Genera formas de onda repetitivas." },
      { titulo: "Estable", explicacion: "Los osciladores de cristal mantienen la frecuencia con el tiempo y la temperatura." },
      { titulo: "Fundamental", explicacion: "Esencial para la sincronización en sistemas digitales." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Versatilidad", explicacion: "Pueden generar senoidales, cuadradas o triangulares." },
        { titulo: "Precisión", explicacion: "Los cristales de cuarzo ofrecen una exactitud inigualable." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Diseñar osciladores senoidales de baja distorsión requiere cuidado." },
        { titulo: "Deriva", explicacion: "Los osciladores RC varían su frecuencia con la temperatura." }
      ]
    },
    simulador: {
      titulo: "Simulador: Oscilador de Cristal",
      descripcion: "Visualiza la vibración y la frecuencia de resonancia de un cristal de cuarzo",
      tipo: "interactivo",
      url: "simuladores/esp-005/2do-t1-tema6-oscilador.html",
      instrucciones: "Cambia el valor del cristal y observa cómo cambia la frecuencia de oscilación en el osciloscopio virtual."
    },
    cuadroComparativo: {
      titulo: "Tipos de Osciladores",
      columnas: ["Tipo", "Forma de Onda", "Estabilidad de Frecuencia", "Rango de Frecuencia"],
      filas: [
        ["RC (Desplazamiento de fase)", "Senoidal", "Baja", "Bajas (Hz a kHz)"],
        ["Relajación (ej. 555)", "Cuadrada/Triangular", "Media", "Bajas a Medias (Hz a MHz)"],
        ["Cristal de Cuarzo", "Senoidal/Cuadrada", "Muy Alta", "Medias a Altas (kHz a MHz)"]
      ]
    },
    videos: [
      { titulo: "Principios de oscilación y Criterio de Barkhausen", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v6_1", duracion: "16:30" },
      { titulo: "Oscilador de cristal de cuarzo explicado", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v6_2", duracion: "14:45" },
      { titulo: "Diseño de osciladores RC", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v6_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-005-2do-t1-7", modulo: "esp-005", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "El Temporizador 555 en Profundidad",
    introduccion: "El CI 555 es el circuito integrado más vendido de la historia. Su combinación de simplicidad, bajo costo y versatilidad lo hace indispensable para generar retardos de tiempo (monoestable) y ondas cuadradas (astable).",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 555 fue diseñado por Hans Camenzind en Signetics en 1971. Originalmente se llamaba 'SE555' y 'NE555'. A pesar de su edad, sigue siendo el componente favorito para proyectos de electrónica y robótica." },
    paraQueSirve: "• Identificar la función de cada uno de los 8 pines del 555\n• Diseñar circuitos en modo monoestable (temporizador de un disparo)\n• Diseñar circuitos en modo astable (generador de onda cuadrada)\n• Calcular frecuencias, periodos y ciclos de trabajo (duty cycle)",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Arquitectura Interna del 555", contenido: "<p>¿Qué hay dentro del chip?</p><ul style='padding-left:1.5rem;'><li><strong>Divisor de voltaje:</strong> Tres resistencias de 5kΩ (de ahí el nombre '555') que crean referencias de 1/3 y 2/3 de Vcc.</li><li><strong>Comparadores:</strong> Dos comparadores que monitorean los pines de disparo (Trigger) y umbral (Threshold).</li><li><strong>Flip-Flop RS:</strong> Memoria que cambia de estado según la salida de los comparadores.</li><li><strong>Transistor de descarga:</strong> Conecta el pin 7 a tierra para descargar el capacitor externo.</li></ul>" },
        { titulo: "7.2 Modo Monoestable (Temporizador)", contenido: "<p>Un pulso de salida por cada disparo:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Un pulso negativo en el pin 2 (Trigger) hace que la salida (pin 3) suba a Vcc.</li><li><strong>Duración:</strong> La salida permanece alta durante un tiempo T = 1.1 × R × C, mientras el capacitor se carga.</li><li><strong>Aplicación:</strong> Temporizadores de luces, antirrebote de botones, generador de pulsos de ancho fijo.</li></ul>" },
        { titulo: "7.3 Modo Astable (Oscilador)", contenido: "<p>Generación continua de onda cuadrada:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> El capacitor se carga y descarga continuamente entre 1/3 y 2/3 de Vcc.</li><li><strong>Frecuencia:</strong> f = 1.44 / ((R1 + 2×R2) × C).</li><li><strong>Ciclo de trabajo (Duty Cycle):</strong> Porcentaje de tiempo que la señal está en alto. Siempre > 50% en la configuración básica.</li><li><strong>Aplicación:</strong> Intermitentes de LED, generación de reloj para circuitos digitales, tonos de audio.</li></ul>" },
        { titulo: "7.4 Consideraciones Prácticas", contenido: "<p>Consejos para un diseño exitoso:</p><ul style='padding-left:1.5rem;'><li><strong>Capacitor de control:</strong> Un capacitor de 10nF en el pin 5 reduce el ruido y estabiliza las referencias de voltaje.</li><li><strong>Corriente de salida:</strong> El pin 3 puede entregar o absorber hasta 200mA, suficiente para un LED o un relé pequeño.</li><li><strong>Limitaciones:</strong> No es adecuado para frecuencias muy altas (> 100 kHz) o aplicaciones que requieren un ciclo de trabajo exactamente del 50%.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Versátil", explicacion: "Puede funcionar como temporizador, oscilador o disparador." },
      { titulo: "Robusto", explicacion: "Tolera variaciones en el voltaje de alimentación (4.5V a 15V)." },
      { titulo: "Económico", explicacion: "Es uno de los CI más baratos disponibles." },
      { titulo: "Fácil de usar", explicacion: "Requiere muy pocos componentes externos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad", explicacion: "Fácil de entender y construir para principiantes." },
        { titulo: "Corriente de salida", explicacion: "Puede manejar cargas directamente sin transistores adicionales." }
      ],
      desventajas: [
        { titulo: "Precisión", explicacion: "Depende de la tolerancia de los capacitores y resistores externos." },
        { titulo: "Consumo", explicacion: "Consume más corriente que los osciladores CMOS modernos." }
      ]
    },
    simulador: {
      titulo: "Simulador: Temporizador 555 Astable y Monoestable",
      descripcion: "Diseña circuitos con el 555 y observa las formas de onda en tiempo real",
      tipo: "interactivo",
      url: "simuladores/esp-005/2do-t1-tema7-555.html",
      instrucciones: "Selecciona el modo (Astable o Monoestable), ajusta R y C, y observa cómo cambian el periodo y el ciclo de trabajo en el osciloscopio virtual."
    },
    cuadroComparativo: {
      titulo: "Modo Monoestable vs Astable",
      columnas: ["Característica", "Monoestable", "Astable"],
      filas: [
        ["Estados", "Un estado estable, uno inestable", "Ningún estado estable (oscila)"],
        ["Disparo", "Requiere un pulso de disparo externo", "Autodisparado continuo"],
        ["Salida", "Un solo pulso de ancho fijo", "Onda cuadrada continua"],
        ["Fórmula de tiempo", "T = 1.1 × R × C", "T = 0.693 × (R1 + 2×R2) × C"]
      ]
    },
    videos: [
      { titulo: "Funcionamiento interno del CI 555", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v7_1", duracion: "18:30" },
      { titulo: "555 en modo Monoestable: diseño y cálculo", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v7_2", duracion: "14:45" },
      { titulo: "555 en modo Astable: generador de onda cuadrada", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v7_3", duracion: "16:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-005-2do-t1-8", modulo: "esp-005", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Filtros Electrónicos: Pasivos y Activos",
    introduccion: "Los filtros permiten seleccionar o rechazar rangos específicos de frecuencias. Son esenciales en audio, comunicaciones y procesamiento de señales para eliminar ruido o separar canales.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El filtro de paso bajo más simple es simplemente un capacitor en paralelo con la carga. Los primeros filtros de radio se construyeron con bobinas y capacitores antes de la invención de los amplificadores operacionales." },
    paraQueSirve: "• Diferenciar entre filtros pasivos y activos\n• Calcular la frecuencia de corte (fc) de filtros RC\n• Diseñar filtros de paso bajo, paso alto y paso banda\n• Comprender el concepto de pendiente (dB/década) y orden del filtro",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Fundamentos de los Filtros", contenido: "<p>Conceptos clave:</p><ul style='padding-left:1.5rem;'><li><strong>Banda de paso:</strong> Rango de frecuencias que el filtro deja pasar con mínima atenuación.</li><li><strong>Banda de rechazo:</strong> Rango de frecuencias que el filtro atenúa significativamente.</li><li><strong>Frecuencia de corte (fc):</strong> La frecuencia a la que la potencia de la señal cae a la mitad (-3 dB). fc = 1 / (2πRC).</li><li><strong>Pendiente:</strong> La rapidez con la que el filtro atenúa la señal fuera de la banda de paso (ej. -20 dB/década para un filtro de 1er orden).</li></ul>" },
        { titulo: "8.2 Filtros Pasivos", contenido: "<p>Sin componentes activos:</p><ul style='padding-left:1.5rem;'><li><strong>Paso bajo (RC):</strong> El capacitor está en paralelo con la salida. Deja pasar bajas frecuencias y corta las altas.</li><li><strong>Paso alto (RC):</strong> El capacitor está en serie con la señal. Bloquea la CC y deja pasar las altas frecuencias.</li><li><strong>Limitación:</strong> No tienen ganancia y su impedancia de salida puede cargar la siguiente etapa.</li></ul>" },
        { titulo: "8.3 Filtros Activos", contenido: "<p>La mejora con Op-Amps:</p><ul style='padding-left:1.5rem;'><li><strong>Ventaja:</strong> El Op-Amp proporciona ganancia y aísla las etapas (alta impedancia de entrada, baja de salida).</li><li><strong>Filtro de Sallen-Key:</strong> Una topología popular para filtros de 2do orden (pendiente de -40 dB/década), logrando una transición más nítida entre banda de paso y rechazo.</li><li><strong>Tipos:</strong> Butterworth (respuesta plana), Chebyshev (transición más rápida con rizado).</li></ul>" },
        { titulo: "8.4 Filtros Paso Banda y Rechaza Banda", contenido: "<p>Combinando respuestas:</p><ul style='padding-left:1.5rem;'><li><strong>Paso banda:</strong> Se crea cascada un filtro paso alto y uno paso bajo. Permite un rango específico de frecuencias (ej. sintonización de radio).</li><li><strong>Rechaza banda (Notch):</strong> Bloquea una frecuencia específica (ej. eliminar el zumbido de 60 Hz de la red eléctrica) y deja pasar el resto.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Selectivo", explicacion: "Distingue entre diferentes frecuencias." },
      { titulo: "Ordenado", explicacion: "El orden define la pendiente de atenuación." },
      { titulo: "Lineal", explicacion: "No distorsiona la forma de onda dentro de la banda de paso." },
      { titulo: "Esencial", explicacion: "Crítico en cualquier sistema de comunicación o audio." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Limpieza de señal", explicacion: "Elimina ruido y interferencias no deseadas." },
        { titulo: "Aislamiento", explicacion: "Los filtros activos no cargan la fuente de señal." }
      ],
      desventajas: [
        { titulo: "Limitación de frecuencia", explicacion: "Los filtros activos están limitados por el ancho de banda del Op-Amp." },
        { titulo: "Complejidad", explicacion: "Los filtros de orden alto requieren múltiples componentes y ajuste." }
      ]
    },
    simulador: {
      titulo: "Simulador: Respuesta en Frecuencia de Filtros",
      descripcion: "Visualiza el diagrama de Bode de filtros paso bajo y paso alto",
      tipo: "interactivo",
      url: "simuladores/esp-005/2do-t1-tema8-filtros.html",
      instrucciones: "Cambia los valores de R y C y observa cómo se desplaza la frecuencia de corte en el gráfico de respuesta en frecuencia."
    },
    cuadroComparativo: {
      titulo: "Filtros Pasivos vs Activos",
      columnas: ["Característica", "Filtro Pasivo", "Filtro Activo"],
      filas: [
        ["Componentes", "Solo R, L, C", "R, C y Op-Amps (o transistores)"],
        ["Ganancia", "Siempre < 1 (atenuación)", "Puede ser > 1 (amplificación)"],
        ["Impedancia de salida", "Alta (depende de la carga)", "Muy baja (gracias al Op-Amp)"],
        ["Rango de frecuencia", "Muy alto (hasta MHz o GHz)", "Limitado por el Op-Amp (típicamente < 100 kHz)"]
      ]
    },
    videos: [
      { titulo: "Introducción a los filtros electrónicos", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v8_1", duracion: "16:30" },
      { titulo: "Diseño de filtros activos con Op-Amp", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v8_2", duracion: "18:45" },
      { titulo: "Filtros paso banda y rechazo de banda", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v8_3", duracion: "14:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-005-2do-t1-9", modulo: "esp-005", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Tiristores y Triacs: Control de Potencia en CA",
    introduccion: "Cuando se necesita controlar grandes cantidades de potencia en corriente alterna (como la velocidad de un motor o el brillo de una lámpara), los transistores no son la mejor opción. Los tiristores (SCR) y Triacs son los reyes del control de potencia.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La palabra 'Tiristor' es una combinación de 'Tiratón' (como un gas de tubos de vacío) y 'Transistor'. El TRIAC es esencialmente dos SCR conectados en antiparalelo para manejar ambos semiciclos de la CA." },
    paraQueSirve: "• Comprender el funcionamiento del SCR como interruptor de enganche (latching)\n• Utilizar el TRIAC y el DIAC para control de potencia en CA\n• Diseñar circuitos básicos de dimmers de luz\n• Aplicar medidas de seguridad en el manejo de voltajes de red",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 El Rectificador Controlado de Silicio (SCR)", contenido: "<p>El interruptor de un solo sentido:</p><ul style='padding-left:1.5rem;'><li><strong>Estructura:</strong> Cuatro capas (PNPN) con tres terminales: Ánodo, Cátodo y Puerta (Gate).</li><li><strong>Funcionamiento:</strong> No conduce hasta que se aplica un pulso de corriente a la puerta. Una vez que conduce, la puerta pierde el control y el SCR solo se apaga cuando la corriente del ánodo cae por debajo de un valor mínimo (corriente de mantenimiento).</li><li><strong>Aplicación:</strong> Rectificación controlada, protección contra sobretensiones (Crowbar).</li></ul>" },
        { titulo: "9.2 El TRIAC: Control Bidireccional", contenido: "<p>El rey de la CA:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Similar al SCR, pero puede conducir en ambos sentidos (ambos semiciclos de la CA).</li><li><strong>Disparo:</strong> Se activa con un pulso en la puerta, independientemente de la polaridad del voltaje principal.</li><li><strong>Aplicación:</strong> Control de velocidad de motores universales, dimmers de iluminación, control de temperatura.</li></ul>" },
        { titulo: "9.3 El DIAC: El Disparador", contenido: "<p>El compañero del TRIAC:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Es un diodo bidireccional que no conduce hasta que el voltaje a través de él alcanza un umbral de ruptura (típicamente ~30V).</li><li><strong>Uso:</strong> Se coloca en serie con la puerta del TRIAC para asegurar que el disparo sea nítido y simétrico en ambos semiciclos, mejorando el control.</li></ul>" },
        { titulo: "9.4 Circuito Básico de un Dimmer", contenido: "<p>Control de fase:</p><ul style='padding-left:1.5rem;'><li><strong>Principio:</strong> Retrasar el momento en que el TRIAC se dispara durante cada semiciclo de la CA.</li><li><strong>Implementación:</strong> Una red RC (potenciómetro y capacitor) carga lentamente. Cuando el voltaje del capacitor alcanza el umbral del DIAC, este dispara el TRIAC.</li><li><strong>Resultado:</strong> Al girar el potenciómetro, se cambia el ángulo de conducción, variando la potencia promedio entregada a la carga (lámpara).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Alta potencia", explicacion: "Pueden manejar cientos de voltios y amperios." },
      { titulo: "Enganche", explicacion: "Una vez disparados, permanecen conduciendo hasta que la corriente cae." },
      { titulo: "Eficiente", explicacion: "Disipan poca potencia en comparación con resistencias variables." },
      { titulo: "Rápido", explicacion: "Conmutan en microsegundos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control de potencia", explicacion: "Ideal para cargas de CA de alta potencia." },
        { titulo: "Robustez", explicacion: "Muy resistentes a sobrecargas transitorias." }
      ],
      desventajas: [
        { titulo: "Ruido eléctrico", explicacion: "La conmutación abrupta genera armónicos y EMI." },
        { titulo: "No apto para CC", explicacion: "El TRIAC no se apaga en CC (no hay cruce por cero)." }
      ]
    },
    simulador: {
      titulo: "Simulador: Dimmer con TRIAC y DIAC",
      descripcion: "Ajusta el ángulo de disparo y observa cómo cambia la potencia en la carga",
      tipo: "interactivo",
      url: "simuladores/esp-005/2do-t1-tema9-triac.html",
      instrucciones: "Gira el potenciómetro virtual y observa cómo se recorta la onda senoidal en el osciloscopio, variando el brillo de la lámpara."
    },
    cuadroComparativo: {
      titulo: "SCR vs TRIAC",
      columnas: ["Característica", "SCR", "TRIAC"],
      filas: [
        ["Dirección de conducción", "Unidireccional (solo un semiciclo)", "Bidireccional (ambos semiciclos)"],
        ["Terminales", "Ánodo, Cátodo, Puerta", "MT1, MT2, Puerta"],
        ["Aplicación principal", "Rectificación controlada, protección", "Control de potencia en CA (dimmers)"],
        ["Apagado", "Cuando la corriente cae a cero", "Cuando la corriente cae a cero (cruce por cero)"]
      ]
    },
    videos: [
      { titulo: "Funcionamiento del SCR y el TRIAC", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v9_1", duracion: "16:30" },
      { titulo: "Diseño de un circuito Dimmer con TRIAC y DIAC", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v9_2", duracion: "18:45" },
      { titulo: "Control de fase y ángulo de disparo", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v9_3", duracion: "14:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-005-2do-t1-10", modulo: "esp-005", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Práctica Integradora T1: Amplificador de Audio o Fuente Variable",
    introduccion: "Es hora de unir todo lo aprendido en Electrónica Analógica. En este proyecto, elegirás entre construir un amplificador de audio básico (usando un Op-Amp o transistor) o una fuente de poder variable (usando LM317), llevando el circuito desde el esquemático hasta la prueba funcional.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El proceso de depuración (debugging) de un circuito analógico requiere el 50% del tiempo del proyecto. Aprender a usar el osciloscopio y el multímetro de forma sistemática es la habilidad más valiosa de un técnico." },
    paraQueSirve: "• Integrar conocimientos de transistores, Op-Amps o reguladores en un proyecto real\n• Interpretar y seguir un diagrama esquemático para el armado\n• Aplicar técnicas de soldadura y montaje en protoboard o PCB\n• Realizar pruebas de funcionamiento y depuración de fallas",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Opción A: Amplificador de Audio Básico", contenido: "<p>Proyecto de amplificación:</p><ul style='padding-left:1.5rem;'><li><strong>Objetivo:</strong> Amplificar la señal de un micrófono o reproductor de audio para mover un pequeño altavoz.</li><li><strong>Componentes:</strong> Transistor BJT (configuración emisor común) o un Op-Amp (ej. LM386).</li><li><strong>Desafío:</strong> Polarizar correctamente el transistor para evitar distorsión (recorte de la señal).</li><li><strong>Prueba:</strong> Inyectar una señal senoidal y observar la entrada y salida en el osciloscopio.</li></ul>" },
        { titulo: "10.2 Opción B: Fuente de Poder Variable", contenido: "<p>Proyecto de regulación:</p><ul style='padding-left:1.5rem;'><li><strong>Objetivo:</strong> Construir una fuente que entregue de 1.25V a 12V ajustables.</li><li><strong>Componentes:</strong> Transformador, puente de diodos, capacitor de filtro, LM317, potenciómetro y capacitores de estabilización.</li><li><strong>Desafío:</strong> Calcular las resistencias para el rango deseado y montar el LM317 en un disipador de calor.</li><li><strong>Prueba:</strong> Medir el voltaje de salida con el multímetro mientras se gira el potenciómetro y se aplica una carga.</li></ul>" },
        { titulo: "10.3 Proceso de Ensamblaje y Soldadura", contenido: "<p>De la teoría a la práctica:</p><ol style='padding-left:1.5rem;'><li><strong>Verificación de componentes:</strong> Medir resistencias y verificar polaridad de capacitores/diodos antes de soldar.</li><li><strong>Montaje:</strong> Soldar primero los componentes de perfil bajo (resistencias, diodos) y luego los altos (capacitores, reguladores).</li><li><strong>Inspección:</strong> Revisar visualmente en busca de puentes de soldadura o soldaduras frías.</li></ol>" },
        { titulo: "10.4 Pruebas y Depuración (Debugging)", contenido: "<p>¿Qué hacer si no funciona?</p><ul style='padding-left:1.5rem;'><li><strong>Inspección visual:</strong> Buscar soldaduras frías, componentes invertidos o cortos.</li><li><strong>Prueba de continuidad:</strong> Verificar que no haya cortos entre Vcc y GND antes de energizar.</li><li><strong>Medición de puntos de prueba:</strong> Medir voltajes en puntos clave (ej. la salida del regulador o el colector del transistor) y comparar con los valores teóricos.</li><li><strong>Aislamiento:</strong> Desconectar la carga para ver si el problema está en la etapa de potencia o en la carga.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Combina múltiples conceptos del trimestre." },
      { titulo: "Práctico", explicacion: "Enfocado en la construcción y prueba real." },
      { titulo: "Metódico", explicacion: "Requiere seguir un proceso de ensamblaje y prueba ordenado." },
      { titulo: "Formativo", explicacion: "La depuración de errores es donde más se aprende." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Experiencia real", explicacion: "Simula el flujo de trabajo de un técnico de electrónica." },
        { titulo: "Portafolio", explicacion: "Un proyecto funcional que se puede mostrar." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "El ensamblaje y la depuración toman más tiempo del esperado." },
        { titulo: "Frustración", explicacion: "Encontrar fallas puede ser desafiante para los principiantes." }
      ]
    },
    simulador: {
      titulo: "Simulador: Depuración de Circuito Analógico",
      descripcion: "Encuentra la falla en un circuito de amplificador o fuente de poder",
      tipo: "interactivo",
      url: "simuladores/esp-005/2do-t1-tema10-debug.html",
      instrucciones: "El simulador presenta un circuito con una falla intencional (soldadura fría, componente invertido). Usa el multímetro virtual para encontrar y corregir el error."
    },
    cuadroComparativo: {
      titulo: "Etapas de la Depuración",
      columnas: ["Paso", "Acción", "Herramienta"],
      filas: [
        ["1. Inspección", "Buscar errores visuales obvios", "Lupa, buena iluminación"],
        ["2. Continuidad", "Verificar cortos y conexiones abiertas", "Multímetro (modo beep)"],
        ["3. Voltajes DC", "Medir puntos de polarización clave", "Multímetro (modo DC)"],
        ["4. Señal AC", "Rastrear la señal a través del circuito", "Osciloscopio"]
      ]
    },
    videos: [
      { titulo: "Cómo depurar un circuito electrónico paso a paso", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v10_1", duracion: "20:30" },
      { titulo: "Montaje y soldadura de un amplificador de audio", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v10_2", duracion: "18:45" },
      { titulo: "Pruebas de una fuente de poder con LM317", url: "https://www.youtube.com/watch?v=esp005_2do_t1_v10_3", duracion: "16:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];