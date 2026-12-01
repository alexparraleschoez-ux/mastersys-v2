/**
 * ESP-005: Fundamentos de Electricidad y Electrónica
 * Nivel: 3ro BTI | Trimestre 1
 * 10 temas de Electrónica de Potencia y Sistemas Embebidos Avanzados
 */

export const temasEsp005_3ro_T1 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-005-3ro-t1-1", modulo: "esp-005", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Electrónica de Potencia: MOSFETs, IGBTs y Aplicaciones",
    introduccion: "La electrónica de potencia es la rama que maneja y convierte grandes cantidades de energía eléctrica. Los transistores MOSFET e IGBT son los reyes de esta disciplina, permitiendo controlar motores, fuentes y sistemas de energía renovable con alta eficiencia.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un solo módulo IGBT en un auto eléctrico Tesla puede manejar más de 400V y 300A, controlando el motor con una eficiencia superior al 95%." },
    paraQueSirve: "• Comprender el funcionamiento de MOSFETs e IGBTs\n• Diferenciar entre transistores de señal y de potencia\n• Diseñar circuitos de conmutación de alta potencia\n• Aplicar estos componentes en fuentes, inversores y control de motores",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 El MOSFET (Metal-Oxide-Semiconductor FET)", contenido: "<p>El transistor más usado en electrónica de potencia:</p><ul style='padding-left:1.5rem;'><li><strong>Terminales:</strong> Gate (G), Drain (D) y Source (S).</li><li><strong>Control:</strong> Se controla por voltaje en el Gate (no por corriente como el BJT).</li><li><strong>Tipos:</strong> N-Channel (más común) y P-Channel.</li><li><strong>Ventajas:</strong> Alta velocidad de conmutación, baja resistencia en saturación (RDS-on), ideal para PWM.</li><li><strong>Aplicaciones:</strong> Fuentes conmutadas, control de motores DC, amplificadores de audio clase D.</li></ul>" },
        { titulo: "1.2 El IGBT (Insulated-Gate Bipolar Transistor)", contenido: "<p>La combinación perfecta:</p><ul style='padding-left:1.5rem;'><li><strong>Estructura:</strong> Combina la entrada de alta impedancia del MOSFET con la capacidad de alta corriente del BJT.</li><li><strong>Terminales:</strong> Gate, Colector y Emisor (similar al BJT).</li><li><strong>Ventaja:</strong> Maneja voltajes de 600V a 6500V y corrientes de cientos de amperios.</li><li><strong>Aplicaciones:</strong> Inversores solares, variadores de frecuencia, trenes eléctricos, autos híbridos.</li></ul>" },
        { titulo: "1.3 Comparación: BJT vs MOSFET vs IGBT", contenido: "<p>Cuándo usar cada uno:</p><ul style='padding-left:1.5rem;'><li><strong>BJT:</strong> Baja frecuencia, bajo costo, aplicaciones simples.</li><li><strong>MOSFET:</strong> Alta frecuencia (kHz a MHz), baja y media potencia (hasta 200V).</li><li><strong>IGBT:</strong> Media frecuencia (kHz), alta potencia (600V+).</li></ul>" },
        { titulo: "1.4 Disipación de Potencia y Disipadores", contenido: "<p>Manejando el calor:</p><ul style='padding-left:1.5rem;'><li><strong>Pérdidas por conducción:</strong> P = I² × RDS-on (en MOSFET).</li><li><strong>Pérdidas por conmutación:</strong> Ocurren durante el cambio de estado.</li><li><strong>Disipador térmico:</strong> Obligatorio en aplicaciones de potencia.</li><li><strong>Pasta térmica:</strong> Mejora la transferencia de calor al disipador.</li><li><strong>Resistencia térmica (RθJA):</strong> Indica qué tan bien disipa el componente.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Alta eficiencia", explicacion: "Pérdidas mínimas en conmutación." },
      { titulo: "Alta velocidad", explicacion: "Conmutan en nanosegundos (MOSFET)." },
      { titulo: "Alta potencia", explicacion: "Manejan cientos de vatios o kilovatios." },
      { titulo: "Control preciso", explicacion: "Permiten PWM y regulación fina." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Convierten energía con mínimas pérdidas." },
        { titulo: "Tamaño", explicacion: "Permiten fuentes compactas de alta potencia." }
      ],
      desventajas: [
        { titulo: "Calor", explicacion: "Requieren disipadores y gestión térmica." },
        { titulo: "Costo", explicacion: "Los IGBTs de alta potencia son caros." }
      ]
    },
    simulador: {
      titulo: "Simulador: Curvas Características de MOSFET",
      descripcion: "Visualiza las curvas ID vs VGS de un MOSFET",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t1-tema1-mosfet.html",
      instrucciones: "Ajusta el voltaje de Gate y observa cómo cambia la corriente de Drain. Compara MOSFET N-Channel y P-Channel."
    },
    cuadroComparativo: {
      titulo: "BJT vs MOSFET vs IGBT",
      columnas: ["Característica", "BJT", "MOSFET", "IGBT"],
      filas: [
        ["Control", "Por corriente (Ib)", "Por voltaje (Vgs)", "Por voltaje (Vge)"],
        ["Velocidad", "Baja (kHz)", "Muy alta (MHz)", "Media (kHz)"],
        ["Potencia", "Baja-Media", "Baja-Media", "Alta (kW)"],
        ["Aplicación típica", "Amplificadores", "Fuentes conmutadas", "Inversores solares"]
      ]
    },
    videos: [
      { titulo: "MOSFET vs IGBT: diferencias y aplicaciones", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v1_1", duracion: "18:30" },
      { titulo: "Cómo usar MOSFETs para controlar motores", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v1_2", duracion: "16:45" },
      { titulo: "Diseño de disipadores térmicos", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v1_3", duracion: "14:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-005-3ro-t1-2", modulo: "esp-005", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Fuentes Conmutadas (Switching Power Supplies)",
    introduccion: "Las fuentes conmutadas han reemplazado a las lineales en la mayoría de aplicaciones modernas. Son más pequeñas, ligeras y eficientes, pero también más complejas de diseñar y reparar.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El cargador de tu laptop es una fuente conmutada. Si fuera lineal, pesaría más de 5 kg y se calentaría tanto que necesitaría un ventilador enorme." },
    paraQueSirve: "• Comprender el principio de funcionamiento de las fuentes conmutadas\n• Identificar las topologías más comunes (Buck, Boost, Flyback)\n• Diagnosticar fallas en fuentes conmutadas\n• Diseñar fuentes básicas para proyectos",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Principio de Conmutación", contenido: "<p>¿Por qué son más eficientes?</p><ul style='padding-left:1.5rem;'><li><strong>Fuentes lineales:</strong> Disipan el exceso de voltaje como calor (baja eficiencia).</li><li><strong>Fuentes conmutadas:</strong> Usan un transistor que conmuta a alta frecuencia (20kHz-1MHz), almacenando energía en inductores y capacitores.</li><li><strong>Eficiencia:</strong> 80-95% vs 30-60% de las lineales.</li><li><strong>Tamaño:</strong> Mucho más pequeñas porque los componentes magnéticos trabajan a alta frecuencia.</li></ul>" },
        { titulo: "2.2 Topología Buck (Reductora)", contenido: "<p>La más común en electrónica:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Baja el voltaje de entrada (ej. 12V → 5V).</li><li><strong>Componentes:</strong> MOSFET, inductor, diodo, capacitor.</li><li><strong>Fórmula:</strong> Vout = D × Vin (donde D es el ciclo de trabajo del PWM).</li><li><strong>Ejemplo:</strong> Reguladores LM2596, módulos MP1584.</li></ul>" },
        { titulo: "2.3 Topología Boost (Elevadora)", contenido: "<p>Cuando necesitas más voltaje:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Eleva el voltaje (ej. 5V → 12V).</li><li><strong>Aplicaciones:</strong> Cargadores de baterías, fuentes de tubos fluorescentes, LED drivers.</li><li><strong>Fórmula:</strong> Vout = Vin / (1 - D).</li><li><strong>Ejemplo:</strong> MT3608, XL6009.</li></ul>" },
        { titulo: "2.4 Topología Flyback (Aislada)", contenido: "<p>La más usada en cargadores:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Convierte AC de red a DC aislado (ej. 120V AC → 5V DC).</li><li><strong>Aislamiento:</strong> Usa un transformador de alta frecuencia para separar la red del circuito de baja tensión.</li><li><strong>Aplicaciones:</strong> Cargadores de celular, fuentes de PC, adaptadores de laptop.</li><li><strong>Seguridad:</strong> El aislamiento protege al usuario de la red eléctrica.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Eficiente", explicacion: "Convierte energía con mínimas pérdidas." },
      { titulo: "Compacta", explicacion: "Tamaño reducido gracias a alta frecuencia." },
      { titulo: "Versátil", explicacion: "Puede reducir, elevar o aislar voltajes." },
      { titulo: "Compleja", explicacion: "Requiere más componentes y diseño cuidadoso." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Menos calor, menos consumo energético." },
        { titulo: "Peso", explicacion: "Ideal para dispositivos portátiles." }
      ],
      desventajas: [
        { titulo: "Ruido", explicacion: "Genera interferencia electromagnética (EMI)." },
        { titulo: "Complejidad", explicacion: "Más difícil de reparar que una lineal." }
      ]
    },
    simulador: {
      titulo: "Simulador: Fuente Buck Interactiva",
      descripcion: "Ajusta el ciclo de trabajo y observa el voltaje de salida",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t1-tema2-buck.html",
      instrucciones: "Modifica el duty cycle del PWM y observa cómo cambia el voltaje de salida. Visualiza las formas de onda en el inductor y capacitor."
    },
    cuadroComparativo: {
      titulo: "Topologías de Fuentes Conmutadas",
      columnas: ["Topología", "Función", "Aislamiento", "Eficiencia típica"],
      filas: [
        ["Buck", "Reduce voltaje", "No", "85-95%"],
        ["Boost", "Eleva voltaje", "No", "80-90%"],
        ["Buck-Boost", "Reduce o eleva", "No", "75-85%"],
        ["Flyback", "Reduce/eleva/aisla", "Sí", "70-85%"]
      ]
    },
    videos: [
      { titulo: "Fuentes conmutadas explicadas desde cero", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v2_1", duracion: "22:30" },
      { titulo: "Topología Buck: diseño y cálculo", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v2_2", duracion: "18:45" },
      { titulo: "Reparación de fuentes conmutadas", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v2_3", duracion: "20:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-005-3ro-t1-3", modulo: "esp-005", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Inversores y Convertidores DC-DC",
    introduccion: "Los inversores convierten DC en AC, mientras que los convertidores DC-DC cambian un nivel de voltaje DC a otro. Son esenciales en energía solar, vehículos eléctricos y sistemas de respaldo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El inversor de un sistema solar doméstico convierte los 48V DC de las baterías en 120V/220V AC para tu casa, con eficiencias superiores al 97%." },
    paraQueSirve: "• Comprender el principio de inversión DC a AC\n• Diferenciar entre inversores de onda cuadrada, modificada y senoidal pura\n• Diseñar convertidores DC-DC para proyectos\n• Aplicar estos sistemas en energías renovables",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Principio del Inversor", contenido: "<p>De DC a AC:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Convierte voltaje DC (batería, panel solar) en AC (red eléctrica).</li><li><strong>Método:</strong> Conmutación rápida de transistores (MOSFET/IGBT) en configuración puente H.</li><li><strong>Aplicaciones:</strong> Sistemas solares, UPS, autos eléctricos, soldadoras inverter.</li></ul>" },
        { titulo: "3.2 Tipos de Onda de Salida", contenido: "<p>Calidad de la señal AC:</p><ul style='padding-left:1.5rem;'><li><strong>Onda cuadrada:</strong> La más simple, barata, pero incompatible con muchos equipos.</li><li><strong>Onda senoidal modificada:</strong> Aproximación escalonada, buena para la mayoría de equipos.</li><li><strong>Onda senoidal pura:</strong> Idéntica a la red eléctrica, compatible con todo. Más cara.</li></ul>" },
        { titulo: "3.3 Convertidores DC-DC", contenido: "<p>Cambiando niveles de voltaje DC:</p><ul style='padding-left:1.5rem;'><li><strong>Buck:</strong> Reduce voltaje (12V → 5V).</li><li><strong>Boost:</strong> Eleva voltaje (5V → 12V).</li><li><strong>Buck-Boost:</strong> Puede reducir o elevar.</li><li><strong>SEPIC/Cuk:</strong> Topologías avanzadas con aislamiento o polaridad invertida.</li></ul>" },
        { titulo: "3.4 Aplicaciones en Energía Solar", contenido: "<p>El corazón de los sistemas fotovoltaicos:</p><ul style='padding-left:1.5rem;'><li><strong>Panel solar:</strong> Genera DC variable (15-40V).</li><li><strong>Controlador MPPT:</strong> Convertidor DC-DC que maximiza la extracción de energía.</li><li><strong>Baterías:</strong> Almacenan energía en DC (12V, 24V, 48V).</li><li><strong>Inversor:</strong> Convierte DC de baterías a AC para el hogar.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Eficiente", explicacion: "Conversión con mínimas pérdidas." },
      { titulo: "Potente", explicacion: "Manejan desde watts hasta megawatts." },
      { titulo: "Versátil", explicacion: "Adaptable a múltiples aplicaciones." },
      { titulo: "Crítico", explicacion: "Fallos pueden dañar equipos conectados." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Autonomía", explicacion: "Permite usar energía DC en equipos AC." },
        { titulo: "Renovable", explicacion: "Habilita sistemas de energía solar y eólica." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Los de onda pura son caros." },
        { titulo: "Complejidad", explicacion: "Requieren diseño cuidadoso y protecciones." }
      ]
    },
    simulador: {
      titulo: "Simulador: Inversor y Formas de Onda",
      descripcion: "Compara onda cuadrada, modificada y senoidal pura",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t1-tema3-inversor.html",
      instrucciones: "Selecciona el tipo de onda y observa la forma de salida. Conecta diferentes cargas (resistiva, inductiva) y observa el comportamiento."
    },
    cuadroComparativo: {
      titulo: "Tipos de Inversores",
      columnas: ["Tipo", "Calidad de onda", "Precio", "Compatibilidad"],
      filas: [
        ["Onda cuadrada", "Mala", "Bajo", "Solo resistivas"],
        ["Senoidal modificada", "Media", "Medio", "La mayoría de equipos"],
        ["Senoidal pura", "Excelente", "Alto", "Todos los equipos"]
      ]
    },
    videos: [
      { titulo: "Inversores: tipos y aplicaciones", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v3_1", duracion: "20:30" },
      { titulo: "Convertidores DC-DC Buck y Boost", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v3_2", duracion: "18:45" },
      { titulo: "Sistemas solares completos: del panel al inversor", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v3_3", duracion: "22:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-005-3ro-t1-4", modulo: "esp-005", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Programación Avanzada de Microcontroladores",
    introduccion: "Más allá del básico setup() y loop(), los microcontroladores modernos ofrecen interrupciones, timers avanzados, modos de bajo consumo y ADC de alta resolución. Dominar estas características es esencial para proyectos profesionales.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El Arduino Uno puede ejecutar una interrupción en menos de 5 microsegundos. ¡Eso es más de 200,000 veces por segundo!" },
    paraQueSirve: "• Implementar interrupciones externas y por timer\n• Usar timers para PWM personalizado y mediciones precisas\n• Aplicar modos de bajo consumo (sleep) en proyectos a batería\n• Utilizar el ADC con mayor resolución y velocidad",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Interrupciones", contenido: "<p>Respuesta inmediata a eventos:</p><ul style='padding-left:1.5rem;'><li><strong>Concepto:</strong> El microcontrolador detiene el programa principal para atender un evento urgente.</li><li><strong>Tipos:</strong> Externas (pines 2 y 3 en Uno), por timer, por comunicación (UART, I2C).</li><li><strong>Función:</strong> <code>attachInterrupt(digitalPinToInterrupt(pin), funcion, modo);</code></li><li><strong>Modos:</strong> LOW, CHANGE, RISING, FALLING.</li><li><strong>Regla de oro:</strong> Las ISR (rutinas de interrupción) deben ser lo más cortas posible.</li></ul>" },
        { titulo: "4.2 Timers y Contadores Internos", contenido: "<p>El corazón del timing preciso:</p><ul style='padding-left:1.5rem;'><li><strong>Arduino Uno (ATmega328P):</strong> Tiene 3 timers (Timer0, Timer1, Timer2).</li><li><strong>Timer0 (8 bits):</strong> Usado por delay() y millis().</li><li><strong>Timer1 (16 bits):</strong> Usado por la librería Servo.</li><li><strong>Timer2 (8 bits):</strong> Usado por tone().</li><li><strong>Aplicaciones:</strong> PWM personalizado, generación de frecuencias precisas, mediciones de tiempo.</li></ul>" },
        { titulo: "4.3 Modos de Bajo Consumo (Sleep)", contenido: "<p>Para proyectos a batería:</p><ul style='padding-left:1.5rem;'><li><strong>Idle mode:</strong> CPU dormida, periféricos activos. Ahorro moderado.</li><li><strong>Power-down:</strong> Casi todo apagado, solo interrupciones externas o watchdog despiertan. Ahorro máximo.</li><li><strong>Watchdog timer:</strong> Despierta el MCU periódicamente para tareas.</li><li><strong>Ahorro típico:</strong> De 20mA a 0.005mA en power-down.</li></ul>" },
        { titulo: "4.4 ADC Avanzado", contenido: "<p>Más allá de analogRead():</p><ul style='padding-left:1.5rem;'><li><strong>Resolución:</strong> ATmega328P tiene ADC de 10 bits (0-1023).</li><li><strong>Velocidad:</strong> Hasta 15,000 muestras por segundo.</li><li><strong>Referencia:</strong> DEFAULT (5V), INTERNAL (1.1V), EXTERNAL.</li><li><strong>Promediado:</strong> Tomar múltiples lecturas para reducir ruido.</li><li><strong>Oversampling:</strong> Técnica para aumentar resolución a 12 o 16 bits.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Eficiente", explicacion: "Respuesta rápida a eventos críticos." },
      { titulo: "Preciso", explicacion: "Timers para mediciones exactas." },
      { titulo: "Optimizado", explicacion: "Sleep modes para bajo consumo." },
      { titulo: "Flexible", explicacion: "ADC configurable para distintas necesidades." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Multitarea", explicacion: "Atiende eventos sin bloquear el programa principal." },
        { titulo: "Autonomía", explicacion: "Meses o años de operación con batería." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere entender registros internos del MCU." },
        { titulo: "Debugging", explicacion: "Las interrupciones son difíciles de depurar." }
      ]
    },
    simulador: {
      titulo: "Simulador: Interrupciones y Timers",
      descripcion: "Visualiza cómo funcionan las interrupciones en tiempo real",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t1-tema4-interrupciones.html",
      instrucciones: "Genera pulsos en pines de interrupción y observa cómo el programa responde. Ajusta la frecuencia del timer y visualiza el PWM generado."
    },
    cuadroComparativo: {
      titulo: "Modos de Sleep del ATmega328P",
      columnas: ["Modo", "Consumo típico", "Despierta con", "Uso recomendado"],
      filas: [
        ["Idle", "~15 mA", "Cualquier interrupción", "Pausas cortas"],
        ["ADC Noise Reduction", "~6.5 mA", "ADC, interrupciones", "Mediciones precisas"],
        ["Power-save", "~1.5 mA", "Timer2, interrupciones", "Logging periódico"],
        ["Power-down", "~0.1 μA", "INT, Watchdog", "Máxima autonomía"]
      ]
    },
    videos: [
      { titulo: "Interrupciones en Arduino explicadas", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v4_1", duracion: "18:30" },
      { titulo: "Timers y PWM avanzado", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v4_2", duracion: "20:45" },
      { titulo: "Modos sleep para proyectos a batería", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v4_3", duracion: "16:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-005-3ro-t1-5", modulo: "esp-005", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Protocolos de Comunicación Avanzados: I2C, SPI, CAN y Modbus",
    introduccion: "Los sistemas electrónicos modernos requieren comunicación entre múltiples dispositivos. Los protocolos I2C, SPI, CAN y Modbus son los estándares industriales que permiten esta interacción de forma confiable y eficiente.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un automóvil moderno tiene más de 70 microcontroladores comunicándose a través de la red CAN (Controller Area Network), intercambiendo miles de mensajes por segundo." },
    paraQueSirve: "• Implementar comunicación I2C y SPI entre microcontroladores y sensores\n• Comprender el protocolo CAN usado en automoción e industria\n• Utilizar Modbus para comunicación industrial\n• Seleccionar el protocolo adecuado para cada aplicación",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 I2C (Inter-Integrated Circuit)", contenido: "<p>Comunicación con 2 cables:</p><ul style='padding-left:1.5rem;'><li><strong>Líneas:</strong> SDA (datos) y SCL (reloj).</li><li><strong>Arquitectura:</strong> Maestro-esclavo, múltiples esclavos con direcciones únicas (7 bits = 128 dispositivos).</li><li><strong>Velocidad:</strong> Estándar 100 kHz, Fast 400 kHz, Fast+ 1 MHz.</li><li><strong>Ventajas:</strong> Pocos cables, fácil de implementar.</li><li><strong>Desventajas:</strong> Velocidad limitada, distancia corta (~1m).</li><li><strong>Dispositivos típicos:</strong> Sensores (BMP280, MPU6050), displays OLED, RTC (DS3231).</li></ul>" },
        { titulo: "5.2 SPI (Serial Peripheral Interface)", contenido: "<p>Alta velocidad con 4 cables:</p><ul style='padding-left:1.5rem;'><li><strong>Líneas:</strong> MOSI, MISO, SCK, SS (Chip Select).</li><li><strong>Arquitectura:</strong> Maestro-esclavo, un esclavo por línea SS.</li><li><strong>Velocidad:</strong> Hasta varios MHz (mucho más rápido que I2C).</li><li><strong>Ventajas:</strong> Alta velocidad, full-duplex.</li><li><strong>Desventajas:</strong> Más cables, un SS por esclavo.</li><li><strong>Dispositivos típicos:</strong> Tarjetas SD, pantallas TFT, convertidores ADC/DAC rápidos.</li></ul>" },
        { titulo: "5.3 CAN (Controller Area Network)", contenido: "<p>El estándar automotriz e industrial:</p><ul style='padding-left:1.5rem;'><li><strong>Líneas:</strong> CAN_H y CAN_L (par diferencial).</li><li><strong>Arquitectura:</strong> Multi-maestro, todos los nodos pueden transmitir.</li><li><strong>Velocidad:</strong> Hasta 1 Mbps (distancia corta), 125 kbps (40m).</li><li><strong>Ventajas:</strong> Muy robusto, detección de errores, alta prioridad por ID.</li><li><strong>Aplicaciones:</strong> Automóviles, maquinaria industrial, sistemas médicos.</li><li><strong>Módulos:</strong> MCP2515 + TJA1050 para Arduino.</li></ul>" },
        { titulo: "5.4 Modbus (Comunicación Industrial)", contenido: "<p>El protocolo industrial por excelencia:</p><ul style='padding-left:1.5rem;'><li><strong>Variantes:</strong> Modbus RTU (serial RS-485), Modbus TCP (Ethernet).</li><li><strong>Arquitectura:</strong> Maestro-esclavo, hasta 247 esclavos.</li><li><strong>Datos:</strong> Registros de 16 bits (coils, inputs, holding registers).</li><li><strong>Aplicaciones:</strong> PLCs, variadores de frecuencia, medidores de energía, SCADA.</li><li><strong>Librerías Arduino:</strong> ArduinoModbus, ModbusMaster.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estandarizado", explicacion: "Protocolos universales en la industria." },
      { titulo: "Confiable", explicacion: "Mecanismos de detección de errores." },
      { titulo: "Escalable", explicacion: "Múltiples dispositivos en un mismo bus." },
      { titulo: "Eficiente", explicacion: "Optimizados para diferentes necesidades." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Interoperabilidad", explicacion: "Dispositivos de diferentes fabricantes pueden comunicarse." },
        { titulo: "Robustez", explicacion: "CAN y Modbus funcionan en ambientes industriales ruidosos." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere entender el protocolo a fondo." },
        { titulo: "Hardware adicional", explicacion: "Algunos requieren transceptores (CAN, RS-485)." }
      ]
    },
    simulador: {
      titulo: "Simulador: Analizador de Protocolos",
      descripcion: "Visualiza las señales de I2C, SPI y CAN en un osciloscopio virtual",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t1-tema5-protocolos.html",
      instrucciones: "Selecciona un protocolo y observa las formas de onda. Envía datos entre dispositivos virtuales y decodifica los mensajes."
    },
    cuadroComparativo: {
      titulo: "Comparación de Protocolos",
      columnas: ["Protocolo", "Cables", "Velocidad máx.", "Distancia", "Dispositivos"],
      filas: [
        ["I2C", "2 (SDA, SCL)", "1 MHz", "~1 m", "128"],
        ["SPI", "4+", "10+ MHz", "~1 m", "Ilimitado (con SS)"],
        ["CAN", "2 (H, L)", "1 Mbps", "40 m", "110+"],
        ["Modbus RTU", "2 (A, B)", "115.2 kbps", "1200 m", "247"]
      ]
    },
    videos: [
      { titulo: "I2C vs SPI: cuándo usar cada uno", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v5_1", duracion: "18:30" },
      { titulo: "Protocolo CAN explicado para Arduino", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v5_2", duracion: "20:45" },
      { titulo: "Modbus RTU con Arduino y RS-485", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v5_3", duracion: "22:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-005-3ro-t1-6", modulo: "esp-005", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Sistemas Embebidos con ESP32",
    introduccion: "El ESP32 es el microcontrolador más potente y versátil para proyectos IoT profesionales. Con WiFi, Bluetooth, dual-core y múltiples periféricos, es la evolución natural del Arduino para aplicaciones avanzadas.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El ESP32 tiene dos núcleos Xtensa a 240 MHz, lo que le permite ejecutar tareas en paralelo: un núcleo puede manejar el WiFi mientras el otro controla sensores." },
    paraQueSirve: "• Programar el ESP32 usando Arduino IDE y PlatformIO\n• Utilizar WiFi y Bluetooth en proyectos IoT\n• Aprovechar el dual-core para multitarea\n• Implementar servidores web y clientes MQTT",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Arquitectura del ESP32", contenido: "<p>Un powerhouse en un chip:</p><ul style='padding-left:1.5rem;'><li><strong>CPU:</strong> Dual-core Xtensa LX6 a 240 MHz.</li><li><strong>Memoria:</strong> 520 KB SRAM, 4 MB Flash (típicamente).</li><li><strong>Conectividad:</strong> WiFi 802.11 b/g/n, Bluetooth 4.2 BLE.</li><li><strong>Periféricos:</strong> 12-bit ADC, DAC, I2C, SPI, UART, CAN, Ethernet.</li><li><strong>Pines:</strong> 34 GPIOs (algunos solo entrada).</li><li><strong>Placas populares:</strong> ESP32 DevKit, NodeMCU-32S, ESP32-CAM.</li></ul>" },
        { titulo: "6.2 Programación con Arduino IDE", contenido: "<p>Configuración del entorno:</p><ul style='padding-left:1.5rem;'><li><strong>Instalación:</strong> Agregar URL de placas ESP32 en Preferencias.</li><li><strong>Librerías:</strong> WiFi.h, BluetoothSerial.h, WebServer.h, HTTPClient.h.</li><li><strong>Particiones:</strong> El flash se divide en bootloader, partición y sistema de archivos SPIFFS/LittleFS.</li><li><strong>Depuración:</strong> Monitor Serial a 115200 baudios.</li></ul>" },
        { titulo: "6.3 Multitarea con FreeRTOS", contenido: "<p>Dos núcleos, infinitas posibilidades:</p><ul style='padding-left:1.5rem;'><li><strong>FreeRTOS:</strong> Sistema operativo en tiempo real incluido en el ESP32.</li><li><strong>Tareas:</strong> Se ejecutan en Core 0 o Core 1.</li><li><strong>Creación:</strong> <code>xTaskCreatePinnedToCore(funcion, nombre, stack, param, prioridad, handle, core);</code></li><li><strong>Ejemplo:</strong> Una tarea lee sensores en Core 0, otra maneja WiFi en Core 1.</li><li><strong>Semáforos y colas:</strong> Para sincronización entre tareas.</li></ul>" },
        { titulo: "6.4 Servidor Web y API REST", contenido: "<p>El ESP32 como servidor:</p><ul style='padding-left:1.5rem;'><li><strong>WebServer.h:</strong> Crea un servidor HTTP en el ESP32.</li><li><strong>Rutas:</strong> <code>server.on('/', handler);</code></li><li><strong>HTML:</strong> Se puede servir desde SPIFFS o como string.</li><li><strong>API REST:</strong> Endpoints para controlar GPIOs, leer sensores.</li><li><strong>WebSocket:</strong> Comunicación en tiempo real con el navegador.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Potente", explicacion: "Dual-core a 240 MHz." },
      { titulo: "Conectado", explicacion: "WiFi y Bluetooth integrados." },
      { titulo: "Versátil", explicacion: "Múltiples periféricos y modos de operación." },
      { titulo: "Económico", explicacion: "Menos de $5 por placa." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rendimiento", explicacion: "Mucho más potente que Arduino Uno." },
        { titulo: "Conectividad", explicacion: "IoT nativo sin módulos adicionales." }
      ],
      desventajas: [
        { titulo: "Consumo", explicacion: "Mayor que un ATmega en sleep." },
        { titulo: "Complejidad", explicacion: "Curva de aprendizaje más pronunciada." }
      ]
    },
    simulador: {
      titulo: "Simulador: ESP32 Dual-Core",
      descripcion: "Visualiza la ejecución de tareas en ambos núcleos",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t1-tema6-esp32.html",
      instrucciones: "Crea tareas para cada núcleo y observa cómo se ejecutan en paralelo. Simula un servidor web y un cliente MQTT."
    },
    cuadroComparativo: {
      titulo: "Arduino Uno vs ESP32",
      columnas: ["Característica", "Arduino Uno", "ESP32"],
      filas: [
        ["CPU", "8-bit @ 16 MHz", "32-bit dual-core @ 240 MHz"],
        ["RAM", "2 KB", "520 KB"],
        ["Flash", "32 KB", "4 MB"],
        ["WiFi/Bluetooth", "No", "Sí (ambos)"],
        ["ADC", "10-bit", "12-bit"],
        ["GPIOs", "20", "34"],
        ["Precio", "$25", "$5-10"]
      ]
    },
    videos: [
      { titulo: "Introducción al ESP32 para usuarios de Arduino", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v6_1", duracion: "22:30" },
      { titulo: "Multitarea con FreeRTOS en ESP32", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v6_2", duracion: "20:45" },
      { titulo: "Servidor web con ESP32", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v6_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-005-3ro-t1-7", modulo: "esp-005", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Control PID: Teoría y Aplicación Práctica",
    introduccion: "El control PID (Proporcional-Integral-Derivativo) es el algoritmo de control más usado en la industria. Permite mantener variables como temperatura, velocidad o posición en un valor deseado con precisión y estabilidad.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más del 95% de los lazos de control en la industria usan PID. Desde el crucero de tu auto hasta el horno de tu casa, hay un PID trabajando detrás de escena." },
    paraQueSirve: "• Comprender los tres términos del control PID\n• Implementar un controlador PID en Arduino/ESP32\n• Sintonizar los parámetros Kp, Ki y Kd\n• Aplicar PID en control de temperatura, velocidad y posición",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Conceptos Fundamentales", contenido: "<p>El lazo de control:</p><ul style='padding-left:1.5rem;'><li><strong>Setpoint (SP):</strong> El valor deseado (ej. 25°C).</li><li><strong>Process Variable (PV):</strong> El valor medido actualmente.</li><li><strong>Error (e):</strong> Diferencia entre SP y PV (e = SP - PV).</li><li><strong>Control Variable (CV):</strong> La salida del controlador (ej. PWM al calentador).</li></ul>" },
        { titulo: "7.2 Los Tres Términos del PID", contenido: "<p>Cada término corrige un aspecto diferente:</p><ul style='padding-left:1.5rem;'><li><strong>P (Proporcional):</strong> Responde al error actual. Kp × e. Demasiado alto causa oscilaciones.</li><li><strong>I (Integral):</strong> Acumula el error en el tiempo. Elimina el error en estado estable. Ki × ∫e dt.</li><li><strong>D (Derivativo):</strong> Predice el futuro basándose en la tasa de cambio. Amortigua oscilaciones. Kd × de/dt.</li><li><strong>Fórmula:</strong> u(t) = Kp·e(t) + Ki·∫e(t)dt + Kd·de(t)/dt</li></ul>" },
        { titulo: "7.3 Implementación en Arduino", contenido: "<p>Código práctico:</p><ul style='padding-left:1.5rem;'><li><strong>Librería:</strong> PID_v1 de Brett Beauregard.</li><li><strong>Ejemplo:</strong> <pre>#include <PID_v1.h>\ndouble Setpoint, Input, Output;\nPID myPID(&Input, &Output, &Setpoint, Kp, Ki, Kd, DIRECT);\nmyPID.SetMode(AUTOMATIC);</pre></li><li><strong>Anti-windup:</strong> Limitar la acumulación del término integral.</li><li><strong>Sample time:</strong> Ejecutar el PID a intervalos regulares.</li></ul>" },
        { titulo: "7.4 Sintonización (Tuning)", contenido: "<p>Métodos para encontrar Kp, Ki, Kd:</p><ul style='padding-left:1.5rem;'><li><strong>Ziegler-Nichols:</strong> Método clásico basado en respuesta al escalón.</li><li><strong>Método manual:</strong> Empezar con solo P, luego agregar I, luego D.</li><li><strong>Auto-tuning:</strong> Algunas librerías lo implementan automáticamente.</li><li><strong>Herramientas:</strong> Arduino PID AutoTune Library, MATLAB PID Tuner.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Preciso", explicacion: "Mantiene la variable en el setpoint con mínimo error." },
      { titulo: "Estable", explicacion: "Responde a perturbaciones sin oscilar." },
      { titulo: "Universal", explicacion: "Aplicable a cualquier sistema de control." },
      { titulo: "Ajustable", explicacion: "Se puede sintonizar para diferentes respuestas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad", explicacion: "Solo 3 parámetros para ajustar." },
        { titulo: "Efectividad", explicacion: "Funciona en la mayoría de aplicaciones." }
      ],
      desventajas: [
        { titulo: "No lineal", explicacion: "Requiere re-sintonización si el sistema cambia mucho." },
        { titulo: "Saturación", explicacion: "El término integral puede acumularse demasiado." }
      ]
    },
    simulador: {
      titulo: "Simulador: Control PID de Temperatura",
      descripcion: "Ajusta Kp, Ki, Kd y observa la respuesta del sistema",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t1-tema7-pid.html",
      instrucciones: "Cambia el setpoint de temperatura y ajusta los parámetros PID. Observa cómo el sistema responde y se estabiliza."
    },
    cuadroComparativo: {
      titulo: "Efecto de Cada Término",
      columnas: ["Término", "Efecto principal", "Si es muy alto", "Si es muy bajo"],
      filas: [
        ["Kp (P)", "Respuesta rápida", "Oscilaciones", "Lento"],
        ["Ki (I)", "Elimina error estacionario", "Inestabilidad", "Error permanente"],
        ["Kd (D)", "Amortigua oscilaciones", "Ruido excesivo", "Sobreimpulso"]
      ]
    },
    videos: [
      { titulo: "Control PID explicado de forma simple", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v7_1", duracion: "20:30" },
      { titulo: "Implementación de PID en Arduino", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v7_2", duracion: "18:45" },
      { titulo: "Sintonización de PID: métodos prácticos", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v7_3", duracion: "16:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-005-3ro-t1-8", modulo: "esp-005", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Robótica Básica: Motores, Drivers y Cinemática",
    introduccion: "La robótica combina mecánica, electrónica y programación. En este tema aprenderás a controlar diferentes tipos de motores, usar drivers especializados y comprender los principios básicos de cinemática para robots móviles.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El robot aspirador Roomba usa un sistema de navegación basado en odometría (cuenta las vueltas de sus ruedas) y sensores para mapear tu casa." },
    paraQueSirve: "• Controlar motores DC, servos y motores paso a paso\n• Usar drivers como L298N, TB6612 y A4988\n• Comprender la cinemática de robots diferenciales\n• Construir un robot móvil básico",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Tipos de Motores en Robótica", contenido: "<p>Cada tipo tiene su aplicación:</p><ul style='padding-left:1.5rem;'><li><strong>DC (Corriente Directa):</strong> Simples, baratos, velocidad variable con PWM. Usados en ruedas.</li><li><strong>Servomotor:</strong> Posicionamiento preciso (0-180°). Usados en brazos robóticos.</li><li><strong>Servo de rotación continua:</strong> Como un DC pero con control de velocidad.</li><li><strong>Paso a paso (Stepper):</strong> Movimiento preciso por pasos. Usados en impresoras 3D y CNC.</li><li><strong>Brushless (BLDC):</strong> Alta eficiencia, usados en drones.</li></ul>" },
        { titulo: "8.2 Drivers de Motor", contenido: "<p>Interfaz entre microcontrolador y motor:</p><ul style='padding-left:1.5rem;'><li><strong>L298N:</strong> Puente H dual, hasta 2A por canal. Controla 2 motores DC o 1 stepper.</li><li><strong>TB6612FNG:</strong> Más eficiente que L298N, hasta 1.2A.</li><li><strong>A4988/DRV8825:</strong> Drivers para motores paso a paso con microstepping.</li><li><strong>ESC (Electronic Speed Controller):</strong> Para motores brushless de drones.</li><li><strong>Precaución:</strong> Siempre usar fuente externa para motores, no el Arduino.</li></ul>" },
        { titulo: "8.3 Cinemática de Robot Diferencial", contenido: "<p>El tipo más común de robot móvil:</p><ul style='padding-left:1.5rem;'><li><strong>Estructura:</strong> Dos ruedas motrices independientes + rueda loca.</li><li><strong>Movimiento:</strong> Adelante (ambas ruedas igual), girar (una rueda parada o reversa).</li><li><strong>Odometría:</strong> Calcular posición contando vueltas de ruedas (encoders).</li><li><strong>Fórmula:</strong> Velocidad lineal = (Vd + Vi)/2, Velocidad angular = (Vd - Vi)/distancia entre ruedas.</li></ul>" },
        { titulo: "8.4 Sensores para Robótica", contenido: "<p>Percepción del entorno:</p><ul style='padding-left:1.5rem;'><li><strong>Ultrasonido (HC-SR04):</strong> Detección de obstáculos.</li><li><strong>Infrarrojo:</strong> Seguidor de líneas.</li><li><strong>Encoder:</strong> Medición precisa de posición/velocidad de ruedas.</li><li><strong>IMU (MPU6050):</strong> Acelerómetro y giroscopio para balance.</li><li><strong>Cámara:</strong> Visión artificial (ESP32-CAM, Raspberry Pi).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Multidisciplinario", explicacion: "Combina mecánica, electrónica y software." },
      { titulo: "Interactivo", explicacion: "Responde al entorno en tiempo real." },
      { titulo: "Autónomo", explicacion: "Puede tomar decisiones basadas en sensores." },
      { titulo: "Escalable", explicacion: "Desde robots simples hasta humanoides." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Aprendizaje", explicacion: "Integra todos los conocimientos previos." },
        { titulo: "Aplicación real", explicacion: "Base de la automatización industrial." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Motores y drivers pueden ser caros." },
        { titulo: "Complejidad", explicacion: "Requiere integración de múltiples subsistemas." }
      ]
    },
    simulador: {
      titulo: "Simulador: Robot Diferencial Virtual",
      descripcion: "Controla un robot de 2 ruedas con diferentes sensores",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t1-tema8-robotica.html",
      instrucciones: "Programa el comportamiento del robot: evitar obstáculos, seguir línea, navegar por coordenadas. Observa la cinemática en tiempo real."
    },
    cuadroComparativo: {
      titulo: "Motores en Robótica",
      columnas: ["Tipo", "Control", "Precisión", "Aplicación típica"],
      filas: [
        ["DC", "Velocidad (PWM)", "Baja", "Ruedas, ventiladores"],
        ["Servo", "Posición (ángulo)", "Alta", "Brazos, cámaras"],
        ["Stepper", "Posición (pasos)", "Muy alta", "Impresoras 3D, CNC"],
        ["Brushless", "Velocidad (ESC)", "Media", "Drones, autos RC"]
      ]
    },
    videos: [
      { titulo: "Control de motores DC con L298N", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v8_1", duracion: "18:30" },
      { titulo: "Motores paso a paso con A4988", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v8_2", duracion: "20:45" },
      { titulo: "Construcción de robot seguidor de línea", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v8_3", duracion: "24:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-005-3ro-t1-9", modulo: "esp-005", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Diseño de PCBs Profesional con KiCad",
    introduccion: "Pasar de un prototipo en protoboard a una PCB profesional es el salto que separa al aficionado del ingeniero. KiCad es la herramienta open-source líder para diseñar PCBs de nivel industrial.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "KiCad es usado por empresas como CERN (el laboratorio de física de partículas) para diseñar sus PCBs. ¡Y es completamente gratuito!" },
    paraQueSirve: "• Instalar y configurar KiCad para diseño de PCBs\n• Crear esquemáticos profesionales con símbolos personalizados\n• Diseñar el layout de la PCB con reglas de diseño\n• Generar archivos Gerber para fabricación",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Introducción a KiCad", contenido: "<p>El flujo de trabajo profesional:</p><ul style='padding-left:1.5rem;'><li><strong>Eeschema:</strong> Editor de esquemáticos.</li><li><strong>Pcbnew:</strong> Editor de PCBs.</li><li><strong>Footprint Editor:</strong> Crea o modifica huellas de componentes.</li><li><strong>Symbol Editor:</strong> Crea símbolos personalizados.</li><li><strong>GerbView:</strong> Visualiza archivos Gerber antes de fabricar.</li></ul>" },
        { titulo: "9.2 Diseño del Esquemático", contenido: "<p>El plano lógico del circuito:</p><ul style='padding-left:1.5rem;'><li><strong>Biblioteca de símbolos:</strong> Usa símbolos estándar o crea los tuyos.</li><li><strong>Conexiones:</strong> Cables, buses, etiquetas de red (net labels).</li><li><strong>Alimentación:</strong> Símbolos de VCC, GND, PWR_FLAG.</li><li><strong>ERC (Electrical Rule Check):</strong> Verifica errores antes de pasar a PCB.</li><li><strong>Netlist:</strong> Archivo que conecta esquemático con PCB.</li></ul>" },
        { titulo: "9.3 Layout de la PCB", contenido: "<p>El diseño físico:</p><ul style='padding-left:1.5rem;'><li><strong>Footprints:</strong> Huella física de cada componente.</li><li><strong>Placement:</strong> Ubicación estratégica de componentes.</li><li><strong>Rutas (routing):</strong> Trazado de pistas de cobre.</li><li><strong>Reglas de diseño (DRC):</strong> Ancho mínimo de pista, separación, etc.</li><li><strong>Capas:</strong> Top (componentes), Bottom (soldadura), silkscreen, solder mask.</li><li><strong>Vías:</strong> Conexiones entre capas.</li><li><strong>Plano de tierra:</strong> Capa completa de cobre para GND.</li></ul>" },
        { titulo: "9.4 Fabricación de PCBs", contenido: "<p>Del diseño a la realidad:</p><ul style='padding-left:1.5rem;'><li><strong>Archivos Gerber:</strong> Estándar de la industria para fabricación.</li><li><strong>Archivo de taladros (Excellon):</strong> Define los agujeros.</li><li><strong>Fabricantes online:</strong> JLCPCB, PCBWay, NextPCB (desde $2 por 5 placas).</li><li><strong>Tiempos:</strong> 3-7 días de fabricación + envío.</li><li><strong>Inspección:</strong> Revisar primera placa antes de producción en masa.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Profesional", explicacion: "Estándar de la industria electrónica." },
      { titulo: "Preciso", explicacion: "Reglas de diseño estrictas." },
      { titulo: "Reproducible", explicacion: "Se pueden fabricar miles de copias idénticas." },
      { titulo: "Optimizado", explicacion: "Minimiza tamaño y costos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Calidad", explicacion: "Circuitos confiables y duraderos." },
        { titulo: "Tamaño", explicacion: "PCBs mucho más compactas que protoboards." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Diseñar una PCB toma horas o días." },
        { titulo: "Costo inicial", explicacion: "Fabricación mínima de 5-10 placas." }
      ]
    },
    simulador: {
      titulo: "Simulador: Editor de PCB Virtual",
      descripcion: "Practica el diseño de una PCB simple en el navegador",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t1-tema9-pcb.html",
      instrucciones: "Coloca componentes, traza pistas, ejecuta DRC y genera archivos Gerber virtuales. Incluye verificación de reglas de diseño."
    },
    cuadroComparativo: {
      titulo: "Protoboard vs PCB Profesional",
      columnas: ["Característica", "Protoboard", "PCB Profesional"],
      filas: [
        ["Uso", "Prototipo", "Producto final"],
        ["Confiabilidad", "Baja", "Alta"],
        ["Tamaño", "Grande", "Compacto"],
        ["Frecuencia máx.", "~10 MHz", "GHz"],
        ["Reproducción", "Manual", "Miles de copias idénticas"],
        ["Costo unitario", "Bajo (1 unidad)", "Bajo en volumen"]
      ]
    },
    videos: [
      { titulo: "KiCad desde cero: primer proyecto", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v9_1", duracion: "30:30" },
      { titulo: "Diseño de PCB de 2 capas", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v9_2", duracion: "24:45" },
      { titulo: "Cómo pedir PCBs a JLCPCB", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v9_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-005-3ro-t1-10", modulo: "esp-005", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Proyecto Integrador: Sistema Embebido Completo",
    introduccion: "Este proyecto final del trimestre integra electrónica de potencia, microcontroladores avanzados, comunicación y control. Diseñarás, construirás y programarás un sistema embebido completo con PCB propia.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un sistema embebido bien diseñado puede funcionar 10+ años sin intervención. Ejemplos: semáforos, cajeros automáticos, sistemas de riego agrícola." },
    paraQueSirve: "• Integrar todos los conocimientos del trimestre en un proyecto real\n• Diseñar una PCB profesional para el sistema\n• Implementar control PID y comunicación IoT\n• Documentar y presentar un proyecto de nivel ingeniería",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Opciones de Proyecto", contenido: "<p>Elige según tu interés:</p><ul style='padding-left:1.5rem;'><li><strong>Opción A: Controlador de Temperatura IoT.</strong> PID + ESP32 + MQTT + Dashboard web. Aplica a invernaderos, incubadoras, hornos.</li><li><strong>Opción B: Robot Seguidor de Línea Avanzado.</strong> Sensores IR + PID + motores DC + control remoto WiFi.</li><li><strong>Opción C: Estación de Monitoreo Ambiental.</strong> Múltiples sensores + ESP32 + SD card + ThingSpeak + alarma.</li></ul>" },
        { titulo: "10.2 Diseño del Sistema", contenido: "<p>Metodología profesional:</p><ol style='padding-left:1.5rem;'><li><strong>Requisitos:</strong> Qué debe hacer el sistema (especificaciones).</li><li><strong>Diagrama de bloques:</strong> Módulos y sus interconexiones.</li><li><strong>Selección de componentes:</strong> MCU, sensores, actuadores, fuente.</li><li><strong>Esquemático:</strong> Diseño en KiCad con todos los detalles.</li><li><strong>PCB:</strong> Layout optimizado, DRC, generación de Gerber.</li><li><strong>Fabricación:</strong> Envío a JLCPCB/PCBWay.</li></ol>" },
        { titulo: "10.3 Programación Modular", contenido: "<p>Código profesional:</p><ul style='padding-left:1.5rem;'><li><strong>Estructura:</strong> Separar en módulos (sensores.cpp, actuadores.cpp, comunicacion.cpp).</li><li><strong>FreeRTOS:</strong> Tareas para cada función (lectura, control, comunicación).</li><li><strong>Manejo de errores:</strong> Watchdog, reintentos, logging.</li><li><strong>OTA:</strong> Actualización del firmware por WiFi.</li><li><strong>Seguridad:</strong> Credenciales en archivo separado, no en GitHub.</li></ul>" },
        { titulo: "10.4 Documentación y Presentación", contenido: "<p>Entregables profesionales:</p><ul style='padding-left:1.5rem;'><li><strong>Informe técnico:</strong> Introducción, diseño, implementación, pruebas, conclusiones.</li><li><strong>Diagramas:</strong> Esquemático, PCB, diagrama de bloques, flujo de software.</li><li><strong>Código fuente:</strong> Comentado y en repositorio Git.</li><li><strong>Video demo:</strong> Funcionamiento del sistema (2-3 min).</li><li><strong>Presentación:</strong> 10-15 min defendiendo decisiones de diseño.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Une todos los temas del trimestre." },
      { titulo: "Profesional", explicacion: "Nivel de ingeniería, no solo hobby." },
      { titulo: "Funcional", explicacion: "Sistema completo y operativo." },
      { titulo: "Documentado", explicacion: "Listo para reproducir o comercializar." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Portafolio", explicacion: "Proyecto demostrable para empleos o universidad." },
        { titulo: "Experiencia real", explicacion: "Simula el flujo de trabajo de un ingeniero electrónico." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Requiere 4-6 semanas de trabajo." },
        { titulo: "Costo", explicacion: "Componentes + PCB: $30-100." }
      ]
    },
    simulador: {
      titulo: "Simulador: Planificador de Proyecto Embebido",
      descripcion: "Diseña tu sistema completo antes de construirlo",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/3ro-t1-tema10-proyecto.html",
      instrucciones: "Selecciona módulos, define requisitos, genera diagrama de bloques automático y lista de materiales. Simula el comportamiento antes de fabricar."
    },
    cuadroComparativo: {
      titulo: "Criterios de Evaluación del Proyecto",
      columnas: ["Criterio", "Peso", "Indicador de excelencia"],
      filas: [
        ["Diseño electrónico", "25%", "PCB profesional, sin errores de DRC"],
        ["Programación", "25%", "Código modular, comentado, con FreeRTOS"],
        ["Funcionalidad", "25%", "Cumple todos los requisitos especificados"],
        ["Documentación", "15%", "Informe completo, diagramas claros"],
        ["Presentación", "10%", "Demo fluida, defensa técnica sólida"]
      ]
    },
    videos: [
      { titulo: "De la idea al producto: flujo completo de diseño", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v10_1", duracion: "28:30" },
      { titulo: "Ejemplo: controlador de temperatura con PID e IoT", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v10_2", duracion: "32:45" },
      { titulo: "Cómo presentar un proyecto de ingeniería", url: "https://www.youtube.com/watch?v=esp005_3ro_t1_v10_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-3ro-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];