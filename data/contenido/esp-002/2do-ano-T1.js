/**
 * ESP-002: Mantenimiento Preventivo y Correctivo
 * Nivel: 2do BTI | Trimestre 1
 * 10 temas de Fundamentos, Herramientas y Seguridad en el Taller
 */

export const temasEsp002_2do_T1 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-002-2do-t1-1", modulo: "esp-002", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Normas de seguridad y salud ocupacional en el taller de cómputo",
    introduccion: "Un taller de servicio técnico no es solo un lugar para reparar computadoras; es un entorno de trabajo que presenta riesgos eléctricos, ergonómicos y químicos. Conocer y aplicar las normas de seguridad y salud ocupacional no es opcional: es la primera línea de defensa para proteger tu integridad física y la de tus compañeros.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Según la OIT (Organización Internacional del Trabajo), los accidentes en talleres de electrónica suelen deberse a descuidos básicos: no usar equipo de protección personal (EPP), posturas incorrectas prolongadas o manipular fuentes de poder conectadas a la red eléctrica." },
    paraQueSirve: "• Prevenir accidentes laborales (descargas, cortes, lesiones musculares)\n• Cumplir con la legislación laboral y normativas de seguridad\n• Crear un entorno de trabajo profesional y organizado\n• Prolongar tu vida útil como técnico sin lesiones crónicas",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Equipo de Protección Personal (EPP)", contenido: "<p>El EPP es tu primera barrera de defensa:</p><ul style='padding-left:1.5rem;'><li><strong>Gafas de seguridad:</strong> Protegen los ojos de partículas metálicas, restos de soldadura o líquidos de baterías.</li><li><strong>Guantes antiestáticos o de nitrilo:</strong> Protegen contra descargas menores y contaminantes químicos.</li><li><strong>Calzado con suela aislante:</strong> Previene el cierre de circuitos a tierra a través del cuerpo.</li><li><strong>Mascarilla:</strong> Útil al usar aire comprimido o limpiar componentes con mucho polvo.</li></ul>" },
        { titulo: "1.2 Seguridad Eléctrica Básica", contenido: "<p>Reglas de oro en el taller:</p><ul style='padding-left:1.5rem;'><li><strong>Desconectar siempre:</strong> Nunca manipules el interior de una PC o una fuente de poder sin antes desconectar el cable de la red eléctrica.</li><li><strong>Descarga de capacitores:</strong> Las fuentes de poder pueden almacenar carga letal incluso desconectadas. Nunca las abras si no eres un técnico especializado.</li><li><strong>Instalaciones adecuadas:</strong> El taller debe tener interruptores diferenciales (disyuntores) y toma corrientes con conexión a tierra física.</li></ul>" },
        { titulo: "1.3 Ergonomía en el Puesto de Trabajo", contenido: "<p>El trabajo de técnico implica muchas horas en la misma postura:</p><ul style='padding-left:1.5rem;'><li><strong>Altura de la mesa:</strong> Debe permitir que los codos formen un ángulo de 90 grados.</li><li><strong>Iluminación:</strong> Luz blanca fría y directa sobre la zona de trabajo, sin reflejos en la pantalla.</li><li><strong>Pausas activas:</strong> Estiramientos de muñecas, cuello y espalda cada 2 horas para prevenir el síndrome del túnel carpiano y lesiones lumbares.</li></ul>" },
        { titulo: "1.4 Manejo de Sustancias Químicas", contenido: "<p>Productos comunes y sus riesgos:</p><ul style='padding-left:1.5rem;'><li><strong>Alcohol isopropílico:</strong> Es inflamable. Usar en áreas ventiladas, lejos de chispas o llamas.</li><li><strong>Pasta térmica:</strong> Algunas contienen compuestos metálicos que conducen electricidad. Limpiar el exceso inmediatamente.</li><li><strong>Limpiadores de contactos:</strong> Usar con moderación y en lugares ventilados, ya que sus vapores pueden ser irritantes.</li></ul>" },
        { titulo: "1.5 Prevención y Respuesta a Emergencias", contenido: "<p>El taller debe estar preparado para lo peor:</p><ul style='padding-left:1.5rem;'><li><strong>Extintores:</strong> Debe haber extintores tipo CO2 (dióxido de carbono) o PQS (Polvo Químico Seco) aptos para fuegos clase C (equipos eléctricos). <strong>Nunca usar agua.</strong></li><li><strong>Botiquín:</strong> Equipado con vendas, gasas, solución salina y crema para quemaduras leves.</li><li><strong>Señalización:</strong> Rutas de evacuación y salidas de emergencia claramente marcadas.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Preventiva", explicacion: "Busca evitar el accidente antes de que ocurra." },
      { titulo: "Obligatoria", explicacion: "Respaldada por leyes de salud ocupacional." },
      { titulo: "Integral", explicacion: "Cubre aspectos físicos, eléctricos y ergonómicos." },
      { titulo: "Continua", explicacion: "Requiere revisión y actualización constante." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección vital", explicacion: "Previene lesiones graves o fatales." },
        { titulo: "Productividad", explicacion: "Un entorno seguro reduce el ausentismo." },
        { titulo: "Profesionalismo", explicacion: "Un taller ordenado y seguro genera confianza en el cliente." },
        { titulo: "Ahorro", explicacion: "Evita costos por accidentes, multas y equipos dañados." }
      ],
      desventajas: [
        { titulo: "Costo inicial", explicacion: "Comprar EPP y extintores requiere inversión." },
        { titulo: "Comodidad", explicacion: "El EPP puede ser incómodo en climas cálidos." },
        { titulo: "Disciplina", explicacion: "Requiere establecer y hacer cumplir hábitos estrictos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Extintores: ¿Cuál usar en el taller?",
      columnas: ["Tipo de Extintor", "Clase de Fuego", "Uso en Electrónica", "Residuo"],
      filas: [
        ["Agua", "Clase A (Sólidos)", "PROHIBIDO (Riesgo de electrocución)", "Alto (daña equipos)"],
        ["PQS (Polvo Químico)", "Clase A, B, C", "Aceptable, pero ensucia", "Alto (corrosivo para circuitos)"],
        ["CO2 (Dióxido de Carbono)", "Clase B, C", "IDEAL (No conduce electricidad)", "Nulo (se evapora)"],
        ["Espuma", "Clase A, B", "PROHIBIDO", "Alto"]
      ]
    },
    videos: [
      { titulo: "Seguridad en el taller de servicio técnico", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v1_1", duracion: "14:30" },
      { titulo: "Ergonomía para técnicos de computación", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v1_2", duracion: "10:45" },
      { titulo: "Cómo usar un extintor CO2 correctamente", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v1_3", duracion: "08:20" },
      { titulo: "Riesgos eléctricos en la reparación de PCs", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v1_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-002-2do-t1-2", modulo: "esp-002", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Electricidad básica para técnicos de soporte",
    introduccion: "No necesitas ser un ingeniero eléctrico, pero un técnico de soporte debe entender los conceptos fundamentales de la electricidad. Saber la diferencia entre voltaje, corriente y resistencia, y cómo se relacionan, es crucial para diagnosticar fallos en fuentes de poder, evitar cortocircuitos y usar el multímetro con confianza.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una fuente de poder de PC moderna no solo 'baja' el voltaje. Convierte la Corriente Alterna (AC) de la pared en Corriente Directa (DC) y la regula a múltiples voltajes (12V, 5V, 3.3V) con una eficiencia que a menudo supera el 80% (certificación 80 Plus)." },
    paraQueSirve: "• Comprender cómo llega y se distribuye la energía en una computadora\n• Utilizar el multímetro de forma segura y efectiva\n• Diagnosticar fallos básicos de fuentes de poder y cables\n• Evitar daños por conexiones incorrectas o sobrecargas",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Conceptos Fundamentales", contenido: "<p>La electricidad es el flujo de electrones a través de un conductor:</p><ul style='padding-left:1.5rem;'><li><strong>Voltaje (V):</strong> La 'presión' que empuja a los electrones. Se mide en Voltios (V). En una PC, la red trae 110V o 220V AC, y la fuente lo convierte a 12V, 5V y 3.3V DC.</li><li><strong>Corriente (I):</strong> La cantidad de electrones que fluyen por segundo. Se mide en Amperios (A).</li><li><strong>Resistencia (R):</strong> La oposición al flujo de electrones. Se mide en Ohmios (Ω). Los cables tienen baja resistencia; los aislantes, muy alta.</li><li><strong>Potencia (P):</strong> La cantidad de trabajo realizado por unidad de tiempo. Se mide en Watts (W). Fórmula: P = V x I.</li></ul>" },
        { titulo: "2.2 La Ley de Ohm", contenido: "<p>La relación fundamental entre voltaje, corriente y resistencia:</p><p style='text-align:center; font-size:1.2rem; font-weight:bold;'>V = I × R</p><ul style='padding-left:1.5rem;'><li>Si el voltaje es constante y la resistencia baja, la corriente aumenta (esto es un cortocircuito).</li><li>Es la base para entender por qué un cable delgado se calienta si pasa mucha corriente por él.</li></ul>" },
        { titulo: "2.3 Corriente Alterna (AC) vs. Corriente Directa (DC)", contenido: "<ul style='padding-left:1.5rem;'><li><strong>AC (Corriente Alterna):</strong> Los electrones cambian de dirección periódicamente (ej. 60 Hz). Es la que llega a tu casa desde la red eléctrica. Ideal para transmisión a larga distancia.</li><li><strong>DC (Corriente Directa):</strong> Los electrones fluyen en una sola dirección. Es la que usan los componentes electrónicos de la PC (CPU, RAM, discos). La fuente de poder (PSU) hace esta conversión (rectificación).</li></ul>" },
        { titulo: "2.4 La Fuente de Poder (PSU) y sus Rieles", contenido: "<p>Una fuente ATX moderna entrega varios voltajes DC por 'rieles' (cables de colores):</p><ul style='padding-left:1.5rem;'><li><strong>Amarillo (+12V):</strong> Alimenta los componentes que más energía consumen: CPU, GPU, motores de discos duros y ventiladores.</li><li><strong>Rojo (+5V):</strong> Alimenta circuitos lógicos de la placa madre, puertos USB y algunos discos.</li><li><strong>Naranja (+3.3V):</strong> Alimenta directamente la memoria RAM y chips de la placa madre.</li><li><strong>Negro (GND):</strong> Tierra o masa. Es el retorno del circuito y referencia de 0V.</li></ul>" },
        { titulo: "2.5 Uso Básico del Multímetro", contenido: "<p>El multímetro es la herramienta de diagnóstico eléctrico por excelencia:</p><ul style='padding-left:1.5rem;'><li><strong>Medir Voltaje DC:</strong> Seleccionar el rango de 20V DC. Puntas en el conector de la fuente (ej. amarillo y negro) para verificar si entrega 12V.</li><li><strong>Prueba de Continuidad:</strong> El multímetro emite un pitido si hay un camino eléctrico cerrado. Útil para verificar si un cable está cortado por dentro o si un fusible está quemado.</li><li><strong>Precaución:</strong> Nunca medir resistencia o continuidad en un circuito energizado (puede dañar el multímetro).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Fundamental", explicacion: "Base de todo diagnóstico de hardware." },
      { titulo: "Medible", explicacion: "Se puede cuantificar con herramientas como el multímetro." },
      { titulo: "Peligrosa", explicacion: "Requiere respeto y protocolos de seguridad." },
      { titulo: "Transformable", explicacion: "La PSU convierte AC en DC y regula voltajes." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Diagnóstico preciso", explicacion: "Permite identificar fallos eléctricos reales, no solo suposiciones." },
        { titulo: "Seguridad", explicacion: "Entender la electricidad previene accidentes y daños a equipos." },
        { titulo: "Versatilidad", explicacion: "El multímetro sirve para PCs, electrodomésticos y automoción." }
      ],
      desventajas: [
        { titulo: "Riesgo", explicacion: "Un mal uso del multímetro puede causar cortocircuitos." },
        { titulo: "Curva de aprendizaje", explicacion: "Requiere práctica para interpretar lecturas correctamente." }
      ]
    },
    cuadroComparativo: {
      titulo: "Voltajes de una Fuente ATX",
      columnas: ["Color del Cable", "Voltaje", "Componentes que alimenta principalmente"],
      filas: [
        ["Amarillo", "+12V", "CPU, GPU, Ventiladores, Motores de disco"],
        ["Rojo", "+5V", "Placa madre, Puertos USB, Discos SSD"],
        ["Naranja", "+3.3V", "Memoria RAM, Chips de la placa madre"],
        ["Negro", "0V (Tierra/GND)", "Retorno del circuito, referencia común"],
        ["Azul", "-12V", "Circuitos de comunicación serial (uso minoritario hoy)"]
      ]
    },
    videos: [
      { titulo: "Electricidad básica para técnicos de PC", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v2_1", duracion: "16:30" },
      { titulo: "La Ley de Ohm explicada de forma sencilla", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v2_2", duracion: "11:45" },
      { titulo: "Cómo usar un multímetro digital paso a paso", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v2_3", duracion: "14:20" },
      { titulo: "Desglose de los voltajes de una fuente ATX", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v2_4", duracion: "13:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-002-2do-t1-3", modulo: "esp-002", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Manejo de ESD (Descarga Electrostática) y prevención",
    introduccion: "La Descarga Electrostática (ESD, por sus siglas en inglés) es el enemigo silencioso del técnico. Una chispa que ni siquiera puedes sentir (por debajo de 3,000 voltios) es más que suficiente para freír los microscópicos transistores de un procesador o una memoria RAM. Aprender a neutralizar la estática es una habilidad no negociable.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Caminar sobre una alfombra en un día seco puede generar hasta 15,000 voltios de electricidad estática en tu cuerpo. Un componente moderno de PC puede dañarse permanentemente con tan solo 30 voltios. ¡Nunca sentirías la descarga, pero el componente sí!" },
    paraQueSirve: "• Evitar daños invisibles o inmediatos a componentes electrónicos sensibles\n• Prolongar la vida útil de los equipos que reparas\n• Cumplir con estándares de calidad y garantía del taller\n• Desarrollar hábitos profesionales de manipulación de hardware",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 ¿Qué es la ESD?", contenido: "<p>La ESD es la transferencia repentina de carga eléctrica entre dos objetos con diferentes potenciales eléctricos (ej. tu cuerpo y una placa madre). Esta transferencia ocurre en nanosegundos y genera un pico de corriente que funde las pistas microscópicas de los circuitos integrados.</p><p>El daño puede ser <strong>catastrófico</strong> (el componente deja de funcionar al instante) o <strong>latente</strong> (el componente se debilita y falla semanas o meses después, lo que es peor para la reputación del taller).</p>" },
        { titulo: "3.2 Factores que Aumentan la ESD", contenido: "<p>El riesgo de descarga no es constante. Aumenta con:</p><ul style='padding-left:1.5rem;'><li><strong>Baja humedad:</strong> El aire seco (menos del 30% de humedad relativa) es un excelente aislante, permitiendo que la carga se acumule en tu cuerpo.</li><li><strong>Materiales sintéticos:</strong> Ropa de poliéster, nylon, alfombras de fibra sintética y suelas de goma generan mucha estática.</li><li><strong>Movimiento:</strong> Frotar los pies contra el suelo o manipular bolsas de plástico.</li></ul>" },
        { titulo: "3.3 Herramientas y Equipos Anti-ESD", contenido: "<p>El kit básico de protección de todo técnico:</p><ul style='padding-left:1.5rem;'><li><strong>Pulsera antiestática:</strong> Se coloca en la muñeca y se conecta a un punto de tierra (chasis metálico de la PC o toma de tierra). Drena la carga de tu cuerpo continuamente.</li><li><strong>Alfombrilla antiestática:</strong> Se coloca en la mesa de trabajo, conectada a tierra. Proporciona una superficie segura para apoyar los componentes.</li><li><strong>Bolsas antiestáticas:</strong> Las bolsas plateadas o rosadas de Faraday. <strong>Regla de oro:</strong> Los componentes solo deben salir de la bolsa en la estación de trabajo protegida y volver a ella inmediatamente si no se instalan.</li><li><strong>Spray antiestático:</strong> Para tratar alfombras o ropa en ambientes muy secos.</li></ul>" },
        { titulo: "3.4 Buenas Prácticas de Manipulación", contenido: "<p>Si no tienes equipo antiestático profesional, sigue estas reglas:</p><ol style='padding-left:1.5rem;'><li><strong>Tócate con el chasis:</strong> Antes de tocar cualquier componente interno, toca con ambas manos una parte metálica sin pintar del chasis de la PC (con la fuente conectada a la pared pero apagada, para que el chasis esté a tierra).</li><li><strong>Agarra por los bordes:</strong> Nunca toques los contactos dorados de la RAM, la CPU o los pines de los conectores. Agarra las tarjetas por los bordes laterales.</li><li><strong>Evita la ropa sintética:</strong> Usa ropa de algodón.</li><li><strong>No trabajes sobre alfombras:</strong> Si es inevitable, usa calzado con suela de cuero o camina descalzo (si el suelo no es alfombra).</li></ol>" },
        { titulo: "3.5 Mitos sobre la ESD", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Mito:</strong> 'Si no sentí el chispazo, no hubo daño'. <strong>Realidad:</strong> El daño latente es el más común y peligroso.</li><li><strong>Mito:</strong> 'Las computadoras modernas ya tienen protección contra ESD'. <strong>Realidad:</strong> Tienen <em>alguna</em> protección, pero los componentes individuales (como la RAM fuera de la placa) siguen siendo extremadamente vulnerables.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Invisible", explicacion: "La mayoría de las descargas dañinas no se sienten." },
      { titulo: "Acumulativa", explicacion: "El ambiente seco y la ropa sintética la potencian." },
      { titulo: "Prevenible", explicacion: "Con herramientas y hábitos simples se reduce a casi cero." },
      { titulo: "Destructiva", explicacion: "Puede arruinar componentes costosos en un instante." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección de inversión", explicacion: "Evita tener que reemplazar componentes por daño propio." },
        { titulo: "Reputación", explicacion: "Garantiza que el equipo del cliente no sufra fallos prematuros." },
        { titulo: "Bajo costo", explicacion: "Una pulsera antiestática es muy económica comparada con el daño que previene." }
      ],
      desventajas: [
        { titulo: "Incomodidad", explicacion: "La pulsera puede resultar molesta para algunos técnicos." },
        { titulo: "Falsa seguridad", explicacion: "Una pulsera mal conectada a tierra no sirve de nada." }
      ]
    },
    cuadroComparativo: {
      titulo: "Niveles de Voltaje y Percepción Humana vs. Daño a Componentes",
      columnas: ["Voltaje", "Percepción Humana", "Daño a Componentes Sensibles"],
      filas: [
        ["10V - 50V", "Imperceptible", "Posible daño a chips modernos"],
        ["1,000V - 2,000V", "Imperceptible", "Daño severo o destrucción"],
        ["3,000V - 4,000V", "Se siente un ligero cosquilleo", "Destrucción total de componentes"],
        ["10,000V+", "Chispazo visible y doloroso", "Destrucción total y posible daño físico al técnico"]
      ]
    },
    videos: [
      { titulo: "¿Qué es la ESD y cómo destruir tu PC sin querer?", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v3_1", duracion: "12:30" },
      { titulo: "Cómo usar correctamente una pulsera antiestática", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v3_2", duracion: "08:45" },
      { titulo: "Mitos y realidades sobre la electricidad estática", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v3_3", duracion: "11:20" },
      { titulo: "Buenas prácticas al manipular hardware sensible", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v3_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-002-2do-t1-4", modulo: "esp-002", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Herramientas especializadas de hardware para el técnico",
    introduccion: "Un buen carpintero no usa un martillo para todo; un buen técnico de cómputo tampoco. Conocer, seleccionar y utilizar correctamente las herramientas especializadas no solo hace el trabajo más rápido y limpio, sino que previene daños por manipulación inadecuada (como rayar tornillos o romper conectores).",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Usar un destornillador de punta plana (pala) en un tornillo de cabeza Phillips (cruz) es la causa #1 de tornillos 'barridos' o 'zafados' en gabinetes de PC. Un set de destornilladores de precisión con las puntas correctas se paga solo con el primer tornillo que salva." },
    paraQueSirve: "• Realizar desarmados y armados sin dañar la carcasa o componentes\n• Diagnosticar fallos eléctricos con precisión\n• Aplicar compuestos térmicos de forma profesional\n• Mantener el orden y la limpieza durante la intervención",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Herramientas de Desensamble y Ensamble", contenido: "<p>La base de todo taller:</p><ul style='padding-left:1.5rem;'><li><strong>Set de destornilladores de precisión:</strong> Debe incluir Phillips (#0, #1, #2), plano pequeño, y puntas Torx (T6, T8, T10) para laptops y discos duros modernos.</li><li><strong>Pinzas de punta fina:</strong> Para manipular jumpers, conectores pequeños o recuperar tornillos caídos en lugares estrechos.</li><li><strong>Pinzas antiestáticas:</strong> De plástico o recubiertas, para manipular componentes sensibles sin riesgo de ESD.</li><li><strong>Espátula de plástico o púas de apertura:</strong> Para abrir carcasas de laptops o consolas sin rayar el plástico o romper las pestañas de sujeción.</li></ul>" },
        { titulo: "4.2 Herramientas de Diagnóstico Eléctrico", contenido: "<p>Para ir más allá de la simple inspección visual:</p><ul style='padding-left:1.5rem;'><li><strong>Multímetro digital:</strong> Imprescindible para medir voltajes de la fuente de poder, probar continuidad de cables y verificar fusibles.</li><li><strong>Probador de fuentes de poder (PSU Tester):</strong> Dispositivo dedicado que se conecta a los conectores ATX, EPS y PCIe para verificar rápidamente si la fuente entrega los voltajes correctos sin necesidad de encender la PC. (Nota: No reemplaza al multímetro para mediciones precisas bajo carga).</li></ul>" },
        { titulo: "4.3 Herramientas de Limpieza y Mantenimiento", contenido: "<p>La limpieza es el 50% del mantenimiento preventivo:</p><ul style='padding-left:1.5rem;'><li><strong>Sopladora de aire eléctrico o aire comprimido en lata:</strong> Para remover el polvo de disipadores, ventiladores y placas. <strong>Precaución:</strong> No dejar que los ventiladores giren libremente con el aire a presión, ya que pueden generar voltaje inverso y dañar la placa o el propio ventilador.</li><li><strong>Brochas antiestáticas:</strong> De cerdas suaves para remover polvo adherido sin rayar componentes.</li><li><strong>Alcohol isopropílico (99%):</strong> Para limpiar contactos de RAM, disipar restos de pasta térmica y desengrasar. Se evapora rápido y no deja residuos conductivos.</li><li><strong>Pasta térmica de calidad:</strong> Compuesto que mejora la transferencia de calor entre el CPU/GPU y el disipador.</li></ul>" },
        { titulo: "4.4 Herramientas de Organización", contenido: "<p>Un taller desordenado es un taller ineficiente y peligroso:</p><ul style='padding-left:1.5rem;'><li><strong>Tapete magnético o organizador de tornillos:</strong> Fundamental para no perder los tornillos, que tienen diferentes longitudes y tipos (especialmente en laptops). Un tornillo largo en un agujero corto puede perforar la placa madre.</li><li><strong>Cajas de almacenamiento con divisiones:</strong> Para guardar componentes pequeños como jumpers, cables SATA o tornillería específica.</li></ul>" },
        { titulo: "4.5 Mantenimiento de las Herramientas", contenido: "<p>Las herramientas también necesitan cuidado:</p><ul style='padding-left:1.5rem;'><li>Limpiar las puntas de los destornilladores para evitar que resbalen.</li><li>Calibrar o verificar el multímetro periódicamente con una fuente de voltaje conocida.</li><li>Reemplazar las brochas cuando las cerdas estén desgastadas o contaminadas con grasa.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Especializada", explicacion: "Cada herramienta tiene una función específica." },
      { titulo: "Protectora", explicacion: "Diseñadas para no dañar los componentes." },
      { titulo: "Duradera", explicacion: "Una buena inversión que dura años con cuidado." },
      { titulo: "Organizativa", explicacion: "Ayudan a mantener el flujo de trabajo ordenado." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "El trabajo se realiza más rápido y con menos esfuerzo." },
        { titulo: "Seguridad", explicacion: "Reduce el riesgo de dañar el equipo del cliente." },
        { titulo: "Profesionalismo", explicacion: "Un técnico con buenas herramientas inspira confianza." },
        { titulo: "Precisión", explicacion: "Permite diagnósticos eléctricos confiables." }
      ],
      desventajas: [
        { titulo: "Costo inicial", explicacion: "Un set completo de calidad requiere inversión." },
        { titulo: "Mantenimiento", explicacion: "Las herramientas requieren cuidado y eventual reemplazo." },
        { titulo: "Curva de aprendizaje", explicacion: "Saber usar un multímetro correctamente toma práctica." }
      ]
    },
    cuadroComparativo: {
      titulo: "Aire Comprimido en Lata vs. Sopladora Eléctrica",
      columnas: ["Característica", "Aire Comprimido en Lata", "Sopladora Eléctrica"],
      filas: [
        ["Costo inicial", "Bajo", "Alto"],
        ["Costo a largo plazo", "Alto (se acaba)", "Bajo (solo electricidad)"],
        ["Potencia", "Media, disminuye al enfriarse la lata", "Alta y constante"],
        ["Riesgo de humedad", "Alto (puede expulsar líquido si se inclina)", "Nulo"],
        ["Impacto ambiental", "Alto (desechable)", "Bajo (reutilizable)"],
        ["Uso ideal", "Trabajos ocasionales o en campo", "Taller fijo con alto volumen de trabajo"]
      ]
    },
    videos: [
      { titulo: "El kit de herramientas esencial para técnicos de PC", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v4_1", duracion: "15:30" },
      { titulo: "Cómo usar un multímetro para diagnosticar PCs", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v4_2", duracion: "18:45" },
      { titulo: "Limpieza profesional de PC: herramientas y técnicas", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v4_3", duracion: "14:20" },
      { titulo: "Cómo aplicar pasta térmica correctamente", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v4_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-002-2do-t1-5", modulo: "esp-002", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Identificación y función de componentes internos de la PC",
    introduccion: "Antes de reparar, hay que conocer. Un técnico debe ser capaz de identificar cada componente dentro del chasis, entender su función específica en el sistema y reconocer los signos físicos de que está fallando. Este conocimiento es la base de todo diagnóstico de hardware.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La placa madre (motherboard) no es solo un 'tablero' que conecta cosas. Es una red de capas de cobre microscópico (a veces 6 u 8 capas) que distribuye energía y datos a velocidades de gigahertz. Un solo corte en una de estas pistas internas puede inutilizar toda la placa." },
    paraQueSirve: "• Identificar rápidamente cada componente y su ubicación\n• Comprender cómo interactúan entre sí para formar el sistema\n• Diagnosticar fallos basados en síntomas físicos o de rendimiento\n• Realizar upgrades o reemplazos de forma segura y compatible",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 La Placa Madre (Motherboard)", contenido: "<p>Es la columna vertebral del sistema:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Interconecta todos los componentes, distribuye la energía desde la PSU y gestiona la comunicación de datos a través del Chipset.</li><li><strong>Componentes clave:</strong> Socket del CPU, ranuras RAM (DIMM), ranuras de expansión (PCIe), conectores SATA/M.2, BIOS/UEFI (chip de memoria con el firmware), y el panel de conectores de E/S (USB, audio, red).</li><li><strong>Factores de forma:</strong> ATX (estándar), Micro-ATX (compacto), Mini-ITX (ultra compacto). Determina el tamaño del gabinete compatible.</li></ul>" },
        { titulo: "5.2 El Procesador (CPU)", contenido: "<p>El 'cerebro' que ejecuta las instrucciones:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Realiza cálculos aritméticos, lógicos y de control. Su velocidad se mide en GHz y su eficiencia en número de núcleos e hilos.</li><li><strong>Fabricantes:</strong> Intel (Core i3, i5, i7, i9) y AMD (Ryzen 3, 5, 7, 9).</li><li><strong>Refrigeración:</strong> Genera mucho calor. Requiere un disipador y ventilador (cooler) con pasta térmica de calidad. Sin refrigeración, se apaga por protección térmica en segundos.</li></ul>" },
        { titulo: "5.3 La Memoria RAM", contenido: "<p>El espacio de trabajo temporal del CPU:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Almacena temporalmente los datos y programas que el CPU está usando activamente. Es volátil (se borra al apagar).</li><li><strong>Generaciones:</strong> DDR4 y DDR5 son las actuales. No son físicamente compatibles entre sí (la muesca está en diferente posición).</li><li><strong>Síntomas de fallo:</strong> Pantallazos azules (BSOD) aleatorios, el equipo no arranca (beep codes), o reinicios espontáneos.</li></ul>" },
        { titulo: "5.4 La Unidad de Procesamiento Gráfico (GPU)", contenido: "<p>El motor de renderizado visual:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Calcula y renderiza imágenes, video y gráficos 3D. Puede ser integrada (en el CPU) o dedicada (tarjeta de video PCIe).</li><li><strong>Requisitos:</strong> Las GPU dedicadas de gama media/alta requieren conectores de alimentación PCIe adicionales de la fuente de poder y un flujo de aire adecuado en el chasis.</li></ul>" },
        { titulo: "5.5 Almacenamiento (HDD, SSD, NVMe)", contenido: "<p>Donde viven los datos de forma permanente:</p><ul style='padding-left:1.5rem;'><li><strong>HDD (Disco Duro Mecánico):</strong> Usa platos magnéticos. Lento, ruidoso, pero económico y de gran capacidad. Frágil a golpes.</li><li><strong>SSD SATA:</strong> Usa memoria flash. 5x más rápido que un HDD, silencioso y resistente a golpes. Se conecta por cable SATA.</li><li><strong>SSD NVMe (M.2):</strong> Se conecta directamente al bus PCIe de la placa madre. Velocidades de hasta 7,000 MB/s. Es el estándar actual para el sistema operativo.</li></ul>" },
        { titulo: "5.6 La Fuente de Poder (PSU)", contenido: "<p>El corazón energético del sistema:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Convierte la corriente alterna (AC) de la pared en corriente directa (DC) de múltiples voltajes (12V, 5V, 3.3V) para los componentes.</li><li><strong>Importancia:</strong> Una fuente de mala calidad puede dañar permanentemente todos los demás componentes. Siempre verificar la certificación (ej. 80 Plus Bronze/Gold) y la potencia real (Watts) en el riel de +12V.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Interdependiente", explicacion: "Un fallo en un componente afecta a todo el sistema." },
      { titulo: "Estandarizado", explicacion: "Sigue factores de forma y conectores universales." },
      { titulo: "Sensible", explicacion: "Requiere manejo cuidadoso (ESD, fuerza física)." },
      { titulo: "Evolutivo", explicacion: "Las generaciones cambian la compatibilidad (ej. DDR4 a DDR5)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Diagnóstico rápido", explicacion: "Conocer los componentes permite aislar fallos visualmente." },
        { titulo: "Upgrades", explicacion: "Permite mejorar el equipo de forma modular." },
        { titulo: "Prevención", explicacion: "Identificar componentes sobrecalentados o inflados evita fallos mayores." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "La gran variedad de modelos y generaciones puede confundir." },
        { titulo: "Compatibilidad", explicacion: "No todos los componentes funcionan juntos (ej. CPU y Motherboard)." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de Almacenamiento",
      columnas: ["Tipo", "Velocidad", "Resistencia a golpes", "Precio por GB", "Uso ideal"],
      filas: [
        ["HDD (Mecánico)", "Muy baja (80-160 MB/s)", "Baja (partes móviles)", "Muy bajo", "Almacenamiento masivo, backups"],
        ["SSD SATA", "Media (500-550 MB/s)", "Alta (sin partes móviles)", "Medio", "Sistemas operativos, uso general"],
        ["SSD NVMe (M.2)", "Muy alta (3,500-7,000 MB/s)", "Alta", "Alto", "Edición de video, gaming, carga rápida de apps"]
      ]
    },
    videos: [
      { titulo: "Anatomía de una PC: todos los componentes explicados", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v5_1", duracion: "18:30" },
      { titulo: "Diferencias entre HDD, SSD SATA y NVMe", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v5_2", duracion: "14:45" },
      { titulo: "Cómo identificar una fuente de poder de calidad", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v5_3", duracion: "16:20" },
      { titulo: "Compatibilidad entre CPU y Placa Madre", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v5_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-002-2do-t1-6", modulo: "esp-002", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Lectura e interpretación de manuales técnicos y diagramas",
    introduccion: "Un técnico profesional no adivina; consulta la documentación. Los manuales del fabricante y los diagramas esquemáticos son el mapa del tesoro para entender cómo está diseñado un equipo, dónde se conectan los cables y cuáles son los límites operativos de cada componente.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Muchos técnicos pierden horas intentando conectar un panel frontal o diagnosticar un jumper porque no consultaron el manual de la placa madre. El 90% de las dudas de conexión están resueltas en las primeras páginas del manual del fabricante." },
    paraQueSirve: "• Conectar correctamente los cables del panel frontal y USB\n• Identificar la ubicación de jumpers y conectores oscuros\n• Conocer las especificaciones máximas de expansión del equipo\n• Diagnosticar fallos basados en códigos de error del fabricante",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 El Manual de Usuario y el Manual de Servicio", contenido: "<p>Existen dos tipos de documentación:</p><ul style='padding-left:1.5rem;'><li><strong>Manual de Usuario:</strong> Dirigido al cliente final. Explica características básicas, instalación de software y garantías.</li><li><strong>Manual de Servicio (Service Manual):</strong> Dirigido a técnicos. Incluye diagramas de placa, ubicación de componentes, procedimientos de desarmado paso a paso, códigos de error y especificaciones de tornillería. Es el documento más valioso en el taller.</li></ul>" },
        { titulo: "6.2 Interpretación del Diagrama de la Placa Madre", contenido: "<p>El diagrama (layout) es un mapa visual de la placa madre:</p><ul style='padding-left:1.5rem;'><li><strong>Etiquetado de conectores:</strong> Identifica dónde va cada cosa (ej. <code>SATA1</code>, <code>USB_30</code>, <code>ATX_12V</code>).</li><li><strong>Panel Frontal (F_PANEL):</strong> El diagrama muestra la polaridad exacta de los pines para Power SW, Reset SW, HDD LED y Power LED. Conectar un LED al revés no lo daña, simplemente no enciende.</li><li><strong>Jumpers:</strong> Pequeños conectores que cierran un circuito para configurar la placa (ej. borrar la CMOS, seleccionar el voltaje del USB). El manual indica su posición predeterminada.</li></ul>" },
        { titulo: "6.3 Especificaciones Técnicas Clave", contenido: "<p>Lo que debes buscar en la hoja de especificaciones:</p><ul style='padding-left:1.5rem;'><li><strong>Socket del CPU:</strong> (ej. LGA 1700, AM5). Determina qué procesadores son compatibles.</li><li><strong>Chipset:</strong> (ej. B660, X670). Define las características (overclocking, número de líneas PCIe).</li><li><strong>Soporte de RAM:</strong> Tipo (DDR4/DDR5), velocidad máxima (ej. 6000 MHz) y capacidad máxima total.</li><li><strong>Factor de forma:</strong> Para asegurar que cabe en el gabinete.</li></ul>" },
        { titulo: "6.4 Códigos de Error y Beep Codes", contenido: "<p>La placa madre se comunica cuando no puede arrancar:</p><ul style='padding-left:1.5rem;'><li><strong>Beep Codes (Pitidos):</strong> Patrones de sonidos de la bocina interna. Ej: 1 pitido largo y 2 cortos suele indicar fallo de video (varía según el fabricante de la BIOS: AMI, Award, Phoenix).</li><li><strong>Debug LEDs:</strong> Luces pequeñas en la placa madre etiquetadas como CPU, DRAM, VGA, BOOT. La luz que se queda encendida indica el componente que está fallando en el POST.</li><li><strong>Códigos Q-Code:</strong> Displays de dos dígitos en placas madre de gama alta que muestran un código hexadecimal específico del error. El manual tiene la tabla de decodificación.</li></ul>" },
        { titulo: "6.5 Dónde Encontrar la Documentación", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Sitio web del fabricante:</strong> La fuente más confiable. Buscar por el modelo exacto (ej. 'ASUS ROG Strix B550-F manual').</li><li><strong>Etiqueta en el hardware:</strong> El modelo exacto suele estar impreso en la placa madre o en la etiqueta de la laptop.</li><li><strong>Software de sistema:</strong> Herramientas como CPU-Z o la información del sistema de Windows pueden revelar el modelo exacto de la placa madre para buscarlo en internet.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Específica", explicacion: "Cada modelo tiene su propia documentación única." },
      { titulo: "Detallada", explicacion: "Incluye desde tornillos hasta códigos de error." },
      { titulo: "Esencial", explicacion: "Evita suposiciones que pueden dañar el equipo." },
      { titulo: "Accesible", explicacion: "Disponible gratuitamente en formato PDF en la web." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Precisión", explicacion: "Elimina el error humano en conexiones y configuraciones." },
        { titulo: "Rapidez", explicacion: "Encontrar la solución en el manual es más rápido que adivinar." },
        { titulo: "Profesionalismo", explicacion: "Demostrar conocimiento del manual genera confianza en el cliente." }
      ],
      desventajas: [
        { titulo: "Idioma", explicacion: "Algunos manuales solo están disponibles en inglés o chino." },
        { titulo: "Desactualización", explicacion: "A veces los manuales online no reflejan revisiones menores del hardware." },
        { titulo: "Disponibilidad", explicacion: "Equipos muy antiguos pueden tener manuales difíciles de encontrar." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de Indicadores de Fallo en Placa Madre",
      columnas: ["Tipo", "Descripción", "Facilidad de uso", "Precisión"],
      filas: [
        ["Beep Codes", "Pitidos de la bocina interna", "Media (requiere memorizar o tener tabla)", "Baja (códigos genéricos)"],
        ["Debug LEDs", "Luces LED etiquetadas (CPU, DRAM, etc.)", "Alta (visual y directo)", "Media (indica el área, no el fallo específico)"],
        ["Q-Code Display", "Display numérico de dos dígitos", "Media (requiere consultar el manual)", "Muy Alta (error específico)"]
      ]
    },
    videos: [
      { titulo: "Cómo leer un manual de placa madre como un profesional", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v6_1", duracion: "16:30" },
      { titulo: "Conexión correcta del panel frontal (F_PANEL)", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v6_2", duracion: "11:45" },
      { titulo: "Interpretación de Debug LEDs y Q-Codes", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v6_3", duracion: "14:20" },
      { titulo: "Cómo encontrar el manual de cualquier laptop o PC", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v6_4", duracion: "09:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-002-2do-t1-7", modulo: "esp-002", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Protocolos de recepción y diagnóstico inicial de equipos",
    introduccion: "El primer contacto con el equipo del cliente es crucial. Un protocolo de recepción estandarizado no solo protege al taller de reclamos injustificados, sino que establece una base sólida para el diagnóstico. Lo que no se documenta al ingreso, se asume como 'ya estaba roto' o 'no es nuestra responsabilidad'.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más del 30% de las disputas en talleres de servicio técnico se deben a una recepción deficiente: el cliente afirma que el equipo tenía un accesorio o funcionaba de cierta manera, y el taller no lo documentó. Una orden de trabajo detallada es tu mejor defensa legal y profesional." },
    paraQueSirve: "• Establecer un contrato claro de responsabilidad con el cliente\n• Documentar el estado físico y funcional inicial del equipo\n• Optimizar el tiempo de diagnóstico con un checklist estructurado\n• Generar confianza y profesionalismo desde el primer momento",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 La Orden de Trabajo (OT)", contenido: "<p>Es el documento legal y operativo más importante del taller. Debe contener:</p><ul style='padding-left:1.5rem;'><li><strong>Datos del cliente:</strong> Nombre, teléfono, correo, dirección.</li><li><strong>Datos del equipo:</strong> Marca, modelo, número de serie, especificaciones (CPU, RAM, disco).</li><li><strong>Accesorios entregados:</strong> Cargador, funda, mouse, cable de poder. (¡Siempre anotarlos!).</li><li><strong>Falla reportada por el cliente:</strong> En sus propias palabras (ej. 'se apaga solo cuando juego').</li><li><strong>Estado físico:</strong> Rayones, golpes, teclas faltantes, pantalla agrietada. (Tomar fotos es altamente recomendado).</li><li><strong>Firma del cliente:</strong> Aceptando los términos de servicio, diagnóstico y presupuesto.</li></ul>" },
        { titulo: "7.2 El Checklist de Ingreso", contenido: "<p>Una prueba rápida de 5 minutos al recibir el equipo:</p><ol style='padding-left:1.5rem;'><li><strong>Inspección visual externa:</strong> Buscar daños físicos obvios.</li><li><strong>Prueba de encendido:</strong> ¿Enciende? ¿Llega al BIOS o al sistema operativo?</li><li><strong>Verificación de sistema:</strong> Si enciende, anotar la versión del SO y si hay contraseñas de usuario o BIOS (esto debe documentarse, ya que el técnico no debe adivinarlas).</li><li><strong>Prueba de carga (si es laptop):</strong> ¿El cargador funciona? ¿La batería carga?</li></ol>" },
        { titulo: "7.3 Manejo de Contraseñas y Datos", contenido: "<p>Políticas claras para evitar problemas:</p><ul style='padding-left:1.5rem;'><li><strong>Política de datos:</strong> El taller no se hace responsable por la pérdida de datos. Se debe recomendar (y documentar) que el cliente respalde su información antes de dejar el equipo, o firmar una exoneración de responsabilidad.</li><li><strong>Contraseñas:</strong> Si el equipo tiene contraseña de BIOS o de usuario, el cliente debe proporcionarla. Si no la tiene, el servicio de 'remoción de contraseña' debe cotizarse por separado y puede implicar el borrado de datos.</li></ul>" },
        { titulo: "7.4 El Proceso de Diagnóstico", contenido: "<p>Una vez en el taller, el técnico sigue un flujo lógico:</p><ol style='padding-left:1.5rem;'><li><strong>Reproducción de la falla:</strong> Intentar que el problema ocurra de nuevo para entenderlo.</li><li><strong>Aislamiento:</strong> Desconectar periféricos no esenciales para descartar que sean la causa.</li><li><strong>Pruebas de hardware:</strong> Uso de multímetro, probador de fuentes, o software de diagnóstico (ej. MemTest86 para RAM, CrystalDiskInfo para discos).</li><li><strong>Documentación del hallazgo:</strong> Anotar la causa raíz real, que puede ser diferente a la falla reportada por el cliente.</li></ol>" },
        { titulo: "7.5 Comunicación del Presupuesto", contenido: "<p>Antes de cualquier reparación, el cliente debe aprobar:</p><ul style='padding-left:1.5rem;'><li><strong>Diagnóstico claro:</strong> Explicado en términos que el cliente entienda (evitar jerga técnica innecesaria).</li><li><strong>Costo de repuestos:</strong> Desglosado.</li><li><strong>Costo de mano de obra:</strong> El valor del servicio técnico.</li><li><strong>Tiempo estimado:</strong> Cuándo estará listo.</li><li><strong>Garantía:</strong> Qué cubre la reparación y por cuánto tiempo (ej. 30 días sobre el componente reemplazado).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estructurado", explicacion: "Sigue un orden lógico y repetible." },
      { titulo: "Documental", explicacion: "Todo queda registrado por escrito." },
      { titulo: "Protector", explicacion: "Resguarda tanto al cliente como al técnico." },
      { titulo: "Transparente", explicacion: "Evita sorpresas en el presupuesto final." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección legal", explicacion: "La OT firmada es un contrato válido." },
        { titulo: "Eficiencia", explicacion: "El checklist evita olvidar pasos de diagnóstico." },
        { titulo: "Confianza", explicacion: "El cliente percibe orden y profesionalismo." },
        { titulo: "Trazabilidad", explicacion: "Se puede rastrear el historial completo del equipo." }
      ],
      desventajas: [
        { titulo: "Tiempo inicial", explicacion: "Llenar la OT toma minutos valiosos al inicio." },
        { titulo: "Resistencia del cliente", explicacion: "Algunos clientes se molestan si se les pregunta por contraseñas o estado físico previo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Recepción Profesional vs. Recepción Informal",
      columnas: ["Aspecto", "Taller Profesional", "Taller Informal"],
      filas: [
        ["Documentación", "Orden de trabajo detallada y firmada", "Un papel con el nombre y 'no prende'"],
        ["Inspección física", "Checklist y fotos del estado actual", "Se asume que está bien"],
        ["Responsabilidad de datos", "Exoneración firmada o backup previo", "Promesas verbales sin respaldo"],
        ["Presupuesto", "Desglosado y aprobado antes de reparar", "Se da un precio al final sin explicación"],
        ["Garantía", "Por escrito, con condiciones claras", "Verbal y ambigua"]
      ]
    },
    videos: [
      { titulo: "Cómo crear una Orden de Trabajo profesional", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v7_1", duracion: "14:30" },
      { titulo: "Checklist de recepción de equipos en taller", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v7_2", duracion: "11:45" },
      { titulo: "Cómo manejar la responsabilidad de los datos del cliente", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v7_3", duracion: "10:20" },
      { titulo: "Flujo de diagnóstico paso a paso en el taller", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v7_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-002-2do-t1-8", modulo: "esp-002", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Limpieza y mantenimiento básico de periféricos",
    introduccion: "No todo el mantenimiento es abrir el chasis. Los periféricos (teclados, mouse, monitores, impresoras) son la interfaz directa con el usuario y acumulan suciedad, bacterias y desgaste a un ritmo acelerado. Un mantenimiento adecuado no solo mejora la estética, sino que prolonga drásticamente su vida útil y previene fallos de entrada.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Estudios microbiológicos han demostrado que un teclado de oficina promedio puede tener hasta 400 veces más bacterias que un inodoro. Una limpieza regular no es solo una cuestión de mantenimiento técnico, sino de salud e higiene." },
    paraQueSirve: "• Mejorar la experiencia y ergonomía del usuario final\n• Prevenir fallos por suciedad (teclas pegadas, doble clic en mouse)\n• Prolongar la vida útil de los periféricos\n• Ofrecer un servicio de valor agregado al cliente",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Limpieza de Teclados", contenido: "<p>El periférico que más sufre:</p><ul style='padding-left:1.5rem;'><li><strong>Teclados de membrana:</strong> Invertir y sacudir suavemente para caer migajas. Usar aire comprimido entre las teclas. Limpiar la superficie con un paño de microfibra ligeramente humedecido con alcohol isopropílico.</li><li><strong>Teclados mecánicos:</strong> Usar un extractor de keycaps (capuchones) para retirar las teclas. Limpiar el switch y la placa con un pincel antiestático y aire comprimido. Las keycaps se pueden lavar con agua y jabón suave (¡secar completamente antes de volver a colocar!).</li><li><strong>Precaución:</strong> Nunca rociar líquido directamente sobre el teclado.</li></ul>" },
        { titulo: "8.2 Limpieza de Mouse", contenido: "<p>El enemigo del mouse es el óxido y la suciedad en el sensor:</p><ul style='padding-left:1.5rem;'><li><strong>Mouse óptico/láser:</strong> Limpiar el lente del sensor en la parte inferior con un hisopo de algodón seco o con un poco de alcohol isopropílico. Un pelo o pelusa en el sensor causa saltos o lentitud.</li><li><strong>Mouse de ruedas (scroll):</strong> La rueda acumula grasa de los dedos. Limpiar el eje de la rueda con un hisopo con alcohol para restaurar el desplazamiento suave.</li><li><strong>Superficie:</strong> Limpiar la carcasa con paño de microfibra y alcohol isopropílico.</li></ul>" },
        { titulo: "8.3 Limpieza de Monitores y Pantallas", contenido: "<p>¡Cuidado! Las pantallas son delicadas:</p><ul style='padding-left:1.5rem;'><li><strong>Nunca usar:</strong> Limpiavidrios convencionales, papel toalla, o telas ásperas. Destruyen el recubrimiento antirreflejo.</li><li><strong>Método correcto:</strong> Usar exclusivamente un paño de microfibra limpio y seco para el polvo. Para manchas de grasa, humedecer ligeramente el paño (no la pantalla) con un limpiador específico para pantallas o agua destilada. Frotar suavemente en círculos.</li><li><strong>Laptops:</strong> Cerrar la pantalla con cuidado, asegurando que no quede ningún objeto (como un lápiz o audífonos) sobre el teclado que pueda agrietar la pantalla al cerrar.</li></ul>" },
        { titulo: "8.4 Mantenimiento Básico de Impresoras", contenido: "<p>Varía según la tecnología:</p><ul style='padding-left:1.5rem;'><li><strong>Inyección de tinta:</strong> Ejecutar la utilidad de 'Limpieza de cabezales' desde el software del fabricante si hay rayas en la impresión. No dejar la impresora inactiva por meses, ya que la tinta se seca y obstruye los inyectores permanentemente.</li><li><strong>Láser:</strong> Limpiar el rodillo de toma de papel con un paño húmedo para mejorar la tracción si la hoja no entra. Sacudir suavemente el cartucho de tóner para redistribuir el polvo si la impresión sale clara.</li><li><strong>General:</strong> Mantener la bandeja de papel libre de polvo y usar papel de buena calidad para evitar atascos.</li></ul>" },
        { titulo: "8.5 Frecuencia Recomendada", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Entorno de oficina limpia:</strong> Limpieza superficial mensual.</li><li><strong>Entorno industrial o con polvo:</strong> Limpieza semanal de periféricos y mensual de interiores.</li><li><strong>Siempre:</strong> Desconectar el periférico de la PC antes de limpiarlo con líquidos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Preventiva", explicacion: "Evita fallos prematuros por acumulación de suciedad." },
      { titulo: "Delicada", explicacion: "Requiere productos y técnicas que no dañen los materiales." },
      { titulo: "Higiénica", explicacion: "Mejora la salud del usuario." },
      { titulo: "Frecuente", explicacion: "Debe realizarse periódicamente, no solo cuando falla." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Larga vida útil", explicacion: "Previene el desgaste prematuro de contactos y plásticos." },
        { titulo: "Rendimiento", explicacion: "Restaura la sensibilidad y precisión del input." },
        { titulo: "Estética", explicacion: "El equipo se ve y se siente como nuevo." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Una limpieza profunda de teclado mecánico toma tiempo." },
        { titulo: "Riesgo", explicacion: "Usar los productos equivocados puede dañar los recubrimientos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Productos de Limpieza: ¿Sí o No?",
      columnas: ["Producto", "Uso en Periféricos", "Riesgo"],
      filas: [
        ["Alcohol Isopropílico (99%)", "SÍ (ideal para contactos y plásticos)", "Bajo (se evapora rápido)"],
        ["Agua con jabón suave", "SÍ (solo para keycaps desmontados)", "Medio (si no se secan bien)"],
        ["Limpiavidrios con amoníaco", "NO", "Alto (daña recubrimientos de pantallas)"],
        ["Papel toalla / Servilletas", "NO", "Alto (raya superficies y deja pelusa)"],
        ["Aire comprimido", "SÍ", "Bajo (no inclinar la lata para no expulsar líquido)"]
      ]
    },
    videos: [
      { titulo: "Cómo limpiar un teclado mecánico a fondo", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v8_1", duracion: "16:30" },
      { titulo: "Limpieza segura de monitores y pantallas de laptop", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v8_2", duracion: "10:45" },
      { titulo: "Arreglar un mouse con doble clic o scroll sucio", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v8_3", duracion: "12:20" },
      { titulo: "Mantenimiento preventivo de impresoras de inyección y láser", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v8_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-002-2do-t1-9", modulo: "esp-002", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Gestión de residuos electrónicos (RAEE) y normativas ambientales",
    introduccion: "Cada componente que reemplazamos se convierte en un residuo. Los Residuos de Aparatos Eléctricos y Electrónicos (RAEE) contienen metales pesados tóxicos (plomo, mercurio, cadmio) que, si se desechan en basureros comunes, contaminan el suelo y el agua. Un técnico responsable debe saber cómo gestionar estos residuos de forma legal y ecológica.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una sola pila de botón puede contaminar hasta 600,000 litros de agua, y una placa madre contiene oro, plata, cobre y paladio que pueden ser recuperados y reciclados. El reciclaje de RAEE no es solo una obligación ambiental, sino una oportunidad de economía circular." },
    paraQueSirve: "• Cumplir con la legislación ambiental local y nacional\n• Prevenir la contaminación por metales pesados\n• Fomentar la economía circular y el reciclaje responsable\n• Mejorar la imagen corporativa del taller como empresa verde",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 ¿Qué son los RAEE?", contenido: "<p>Son todos los aparatos que dependen de corrientes eléctricas o campos electromagnéticos para funcionar, y que han llegado al final de su vida útil:</p><ul style='padding-left:1.5rem;'><li><strong>Grandes electrodomésticos:</strong> Refrigeradores, lavadoras.</li><li><strong>Pequeños electrodomésticos:</strong> Licuadoras, secadores de pelo.</li><li><strong>Equipos de informática y telecomunicaciones:</strong> PCs, laptops, monitores, impresoras, celulares, cables, placas madre.</li><li><strong>Pilas y acumuladores:</strong> Baterías de laptop, pilas alcalinas, baterías de UPS.</li></ul>" },
        { titulo: "9.2 Componentes Peligrosos en una PC", contenido: "<p>No todo es plástico y silicio inocuo:</p><ul style='padding-left:1.5rem;'><li><strong>Placas de circuito impreso (PCBs):</strong> Contienen plomo en la soldadura (en equipos antiguos), berilio y retardantes de llama bromados.</li><li><strong>Monitores CRT (de tubo):</strong> El vidrio contiene grandes cantidades de plomo para bloquear la radiación.</li><li><strong>Pilas CMOS y baterías de laptop:</strong> Contienen litio y otros metales pesados que pueden incendiarse o lixiviarse en vertederos.</li><li><strong>Lámparas fluorescentes (en algunos monitores viejos):</strong> Contienen vapor de mercurio, altamente tóxico.</li></ul>" },
        { titulo: "9.3 La Jerarquía de Gestión de Residuos", contenido: "<p>El enfoque correcto sigue un orden de prioridad:</p><ol style='padding-left:1.5rem;'><li><strong>Prevención:</strong> Comprar equipos duraderos y reparar en lugar de reemplazar (lo que hace el técnico).</li><li><strong>Reutilización:</strong> Donar o vender equipos que aún funcionan, o rescatar componentes funcionales de equipos dañados.</li><li><strong>Reciclaje:</strong> Entregar los residuos a gestores autorizados que separan los materiales (plástico, cobre, oro, vidrio) para su reutilización en la industria.</li><li><strong>Disposición final:</strong> Solo para lo que no se puede reciclar, en vertederos controlados (la última opción).</li></ol>" },
        { titulo: "9.4 Normativas y Responsabilidad del Taller", contenido: "<p>Dependiendo del país, existen leyes específicas (ej. directiva WEEE en Europa, leyes de RAEE en Latinoamérica):</p><ul style='padding-left:1.5rem;'><li><strong>Prohibición de vertido:</strong> Es ilegal tirar RAEE en la basura doméstica o quemarlos.</li><li><strong>Almacenamiento temporal:</strong> El taller debe tener un área designada, seca y segura para acumular los residuos antes de su recolección.</li><li><strong>Certificados de disposición:</strong> Al entregar los residuos a una empresa recicladora autorizada, esta debe emitir un certificado que acredita la gestión responsable. El taller debe guardar estos certificados como respaldo legal.</li></ul>" },
        { titulo: "9.5 Buenas Prácticas en el Taller", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Desensamble selectivo:</strong> Separar plásticos, metales, cables y baterías en contenedores diferentes.</li><li><strong>Manejo de baterías de litio:</strong> Nunca perforar o incinerar. Si una batería está hinchada, colocarla en un contenedor de arena o a prueba de fuego hasta su reciclaje.</li><li><strong>Educación al cliente:</strong> Ofrecer el servicio de disposición final de su equipo antiguo como parte del servicio de upgrade, cobrando una pequeña tarifa o absorbiéndola como valor agregado.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Obligatoria", explicacion: "Regulada por leyes ambientales." },
      { titulo: "Ética", explicacion: "Protege el medio ambiente y la salud pública." },
      { titulo: "Trazable", explicacion: "Requiere documentación y certificados." },
      { titulo: "Económica", explicacion: "El reciclaje recupera materiales valiosos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Cumplimiento legal", explicacion: "Evita multas y sanciones." },
        { titulo: "Imagen verde", explicacion: "Atrae a clientes conscientes del medio ambiente." },
        { titulo: "Recuperación de valor", explicacion: "Algunos gestores pagan por ciertos metales (cobre, aluminio)." }
      ],
      desventajas: [
        { titulo: "Logística", explicacion: "Encontrar gestores autorizados puede ser difícil en algunas zonas." },
        { titulo: "Costo", explicacion: "Algunos gestores cobran por recibir ciertos residuos peligrosos." },
        { titulo: "Espacio", explicacion: "Requiere área de almacenamiento temporal en el taller." }
      ]
    },
    cuadroComparativo: {
      titulo: "Destino de Componentes Comunes",
      columnas: ["Componente", "Destino Correcto", "Destino Incorrecto (Peligroso)"],
      filas: [
        ["Placa Madre", "Reciclador de metales electrónicos", "Basura doméstica o quema"],
        ["Batería de Laptop", "Punto de reciclaje de pilas/baterías", "Basura doméstica (riesgo de incendio)"],
        ["Cables de cobre", "Reciclaje de metales (separar del plástico)", "Basura doméstica"],
        ["Monitor CRT", "Gestor especializado en vidrio con plomo", "Roto en el patio o basurero"],
        ["Carcasas de plástico", "Reciclaje de plásticos o reutilización", "Basura doméstica"]
      ]
    },
    videos: [
      { titulo: "¿Qué son los RAEE y por qué son peligrosos?", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v9_1", duracion: "14:30" },
      { titulo: "Cómo reciclar componentes de PC correctamente", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v9_2", duracion: "12:45" },
      { titulo: "El peligro de las baterías de litio hinchadas", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v9_3", duracion: "10:20" },
      { titulo: "Economía circular en la reparación de electrónicos", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v9_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-002-2do-t1-10", modulo: "esp-002", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Ética profesional y atención al cliente en el servicio técnico",
    introduccion: "La habilidad técnica te consigue el trabajo, pero la ética y la atención al cliente te consiguen la reputación y la clientela recurrente. Un técnico que miente, sobrefactura o trata mal al cliente, no importa cuán buen diagnóstico haga, fracasará a largo plazo. La confianza es el activo más valioso de un taller.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Según estudios de servicio al cliente, un cliente insatisfecho se lo cuenta a un promedio de 15 personas, mientras que un cliente satisfecho solo se lo cuenta a 3. Sin embargo, un cliente que tiene un problema resuelto de manera excepcionalmente honesta y rápida, se convierte en un promotor leal de por vida." },
    paraQueSirve: "• Construir una reputación sólida y una base de clientes leales\n• Evitar conflictos legales y quejas ante autoridades de consumo\n• Diferenciarse de la competencia desleal\n• Desarrollar una carrera profesional sostenible y satisfactoria",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Honestidad y Transparencia", contenido: "<p>La base de la confianza:</p><ul style='padding-left:1.5rem;'><li><strong>Diagnóstico real:</strong> No inventar fallos para cobrar más. Si el problema es un cable suelto, cobrar solo por la revisión o un monto simbólico, y explicarlo.</li><li><strong>Presupuestos claros:</strong> Desglosar el costo de repuestos y mano de obra. Si surge un imprevisto durante la reparación, contactar al cliente <em>antes</em> de proceder y explicar el nuevo costo.</li><li><strong>Reparar vs. Reemplazar:</strong> Recomendar lo que es mejor para el cliente, no lo que deja más margen de ganancia. A veces, recomendar comprar un equipo nuevo es la opción más honesta si la reparación es antieconómica.</li></ul>" },
        { titulo: "10.2 Confidencialidad y Privacidad", contenido: "<p>El técnico tiene acceso a la vida digital del cliente:</p><ul style='padding-left:1.5rem;'><li><strong>Secreto profesional:</strong> Nunca revisar archivos personales (fotos, documentos, correos) a menos que sea estrictamente necesario para la reparación (ej. recuperar un archivo específico).</li><li><strong>Protección de datos:</strong> No copiar, distribuir ni comentar sobre la información encontrada en el equipo del cliente.</li><li><strong>Contraseñas:</strong> Si el cliente proporciona una contraseña para la reparación, esta debe ser eliminada o cambiada al entregar el equipo, y nunca almacenada en lugares inseguros.</li></ul>" },
        { titulo: "10.3 Comunicación Efectiva", contenido: "<p>Adaptar el mensaje al interlocutor:</p><ul style='padding-left:1.5rem;'><li><strong>Evitar el 'tecnicismo':</strong> Explicar el problema en términos que el cliente entienda. En lugar de 'el MOSFET del VRM está en corto', decir 'un componente de la placa que regula la energía al procesador se dañó'.</li><li><strong>Escucha activa:</strong> Dejar que el cliente describa la falla sin interrumpir. A menudo, la pista más importante está en los detalles que ellos notan.</li><li><strong>Actualizaciones:</strong> Mantener al cliente informado sobre el progreso, especialmente si la reparación se demora más de lo prometido.</li></ul>" },
        { titulo: "10.4 Garantías y Responsabilidad Post-Venta", content: "<p>Honrar la palabra dada:</p><ul style='padding-left:1.5rem;'><li><strong>Garantía por escrito:</strong> Especificar claramente qué cubre (ej. el componente reemplazado y la mano de obra asociada) y por cuánto tiempo (ej. 30, 60 o 90 días).</li><li><strong>Exclusiones:</strong> Aclarar qué no cubre la garantía (ej. daños por golpes, líquidos o virus posteriores a la entrega).</li><li><strong>Atención de reclamos:</strong> Si un equipo regresa por el mismo fallo dentro del período de garantía, repararlo sin costo adicional y con prioridad. Es una inversión en reputación.</li></ul>" },
        { titulo: "10.5 Manejo de Situaciones Difíciles", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Cliente enojado:</strong> Mantener la calma, escuchar sin ponerse a la defensiva, y enfocarse en la solución, no en la culpa.</li><li><strong>Error propio:</strong> Si el técnico daña un componente, admitirlo, asumir la responsabilidad y reemplazarlo a su propio costo. La honestidad en el error genera más confianza que intentar ocultarlo.</li><li><strong>Límites:</strong> Saber decir 'no' a trabajos que exceden la capacidad técnica del taller o que son éticamente cuestionables (ej. clonar software con licencia).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Humana", explicacion: "Pone a la persona y su confianza en el centro." },
      { titulo: "Transparente", explicacion: "No oculta información ni costos." },
      { titulo: "Profesional", explicacion: "Mantiene la calma y el respeto en todo momento." },
      { titulo: "Sostenible", explicacion: "Construye un negocio a largo plazo, no una ganancia rápida." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Lealtad del cliente", explicacion: "Los clientes honestos regresan y recomiendan." },
        { titulo: "Paz mental", explicacion: "Trabajar con ética reduce el estrés y los conflictos." },
        { titulo: "Diferenciación", explicacion: "En un mercado con mala reputación, la honestidad destaca." }
      ],
      desventajas: [
        { titulo: "Ganancias a corto plazo", explicacion: "Se pierden 'negocios' deshonestos que otros talleres sí toman." },
        { titulo: "Tiempo", explicacion: "Explicar las cosas bien toma más tiempo que dar una respuesta evasiva." }
      ]
    },
    cuadroComparativo: {
      titulo: "Técnico Ético vs. Técnico Deshonesto",
      columnas: ["Situación", "Técnico Ético", "Técnico Deshonesto"],
      filas: [
        ["Falla menor (cable suelto)", "Lo ajusta, cobra poco o nada, explica lo sucedido", "Dice que la placa está dañada, cobra una reparación costosa"],
        ["Equipo irreparable", "Recomienda comprar uno nuevo y explica por qué", "Cobra por 'intentos' de reparación sin solución"],
        ["Acceso a datos", "Solo accede a lo estrictamente necesario para la reparación", "Curiosea en fotos, correos y archivos personales"],
        ["Garantía", "Honra la garantía sin poner excusas", "Busca tecnicismos para anular la garantía"],
        ["Comunicación", "Explica en términos claros y sencillos", "Usa jerga técnica para confundir e intimidar"]
      ]
    },
    videos: [
      { titulo: "Ética profesional en el servicio técnico de computadoras", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v10_1", duracion: "16:30" },
      { titulo: "Cómo manejar clientes difíciles en el taller", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v10_2", duracion: "14:45" },
      { titulo: "La importancia de la transparencia en los presupuestos", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v10_3", duracion: "11:20" },
      { titulo: "Privacidad y confidencialidad de datos del cliente", url: "https://www.youtube.com/watch?v=esp002_2do_t1_v10_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];