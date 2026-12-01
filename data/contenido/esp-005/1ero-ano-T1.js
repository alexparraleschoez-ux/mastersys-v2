/**
 * ESP-005: Fundamentos de Electricidad y Electrónica
 * Nivel: 1ro BTI | Trimestre 1
 * 10 temas de Introducción, Magnitudes, Ley de Ohm, Seguridad y Herramientas
 */

export const temasEsp005_1ro_T1 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-005-1ro-t1-1", modulo: "esp-005", nivel: "1ro", trimestre: 1, unidad: 1,
    titulo: "Introducción a la Electricidad: El Átomo y los Electrones",
    introduccion: "La electricidad está presente en todo lo que nos rodea. Para entenderla, debemos comenzar desde lo más pequeño: el átomo. En este tema descubrirás cómo los electrones, esas pequeñas partículas que orbitan el núcleo, son los responsables de todo fenómeno eléctrico.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El cuerpo humano es conductor de electricidad porque contiene agua y sales minerales. Por eso debemos tener tanto cuidado al trabajar con circuitos eléctricos." },
    paraQueSirve: "• Comprender la estructura básica del átomo y el rol de los electrones\n• Diferenciar entre conductores, aislantes y semiconductores\n• Entender cómo se genera la corriente eléctrica\n• Identificar materiales comunes en circuitos electrónicos",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 El Átomo: La Base de Todo", contenido: "<p>Todo en el universo está hecho de átomos. Cada átomo tiene:</p><ul style='padding-left:1.5rem;'><li><strong>Núcleo:</strong> Contiene protones (carga positiva +) y neutrones (sin carga).</li><li><strong>Electrones:</strong> Partículas con carga negativa (-) que orbitan alrededor del núcleo en diferentes niveles de energía.</li><li><strong>Equilibrio:</strong> En un átomo neutro, el número de protones es igual al número de electrones.</li></ul>" },
        { titulo: "1.2 Electrones Libres y Corriente Eléctrica", contenido: "<p>No todos los electrones están fuertemente unidos al núcleo:</p><ul style='padding-left:1.5rem;'><li><strong>Electrones libres:</strong> Son los que están en la capa más externa y pueden moverse fácilmente de un átomo a otro.</li><li><strong>Corriente eléctrica:</strong> Es el flujo ordenado de electrones libres a través de un material conductor.</li><li><strong>Analogía:</strong> Imagina una fila de canicas. Si empujas la primera, todas se mueven. Así fluyen los electrones en un cable.</li></ul>" },
        { titulo: "1.3 Conductores, Aislantes y Semiconductores", contenido: "<p>Los materiales se clasifican según cómo permiten el flujo de electrones:</p><ul style='padding-left:1.5rem;'><li><strong>Conductores:</strong> Tienen muchos electrones libres. Ejemplos: cobre, plata, oro, aluminio, agua con sales.</li><li><strong>Aislantes:</strong> Tienen muy pocos electrones libres. Ejemplos: plástico, vidrio, goma, madera seca, cerámica.</li><li><strong>Semiconductores:</strong> Su conductividad puede controlarse. Ejemplos: silicio, germanio. Son la base de la electrónica moderna (transistores, chips).</li></ul>" },
        { titulo: "1.4 ¿Cómo se Genera la Electricidad?", contenido: "<p>La electricidad se genera cuando separamos electrones de sus átomos. Métodos comunes:</p><ul style='padding-left:1.5rem;'><li><strong>Químico:</strong> Baterías y pilas (reacción química libera electrones).</li><li><strong>Magnético:</strong> Generadores y dinamos (imán girando cerca de bobina de cobre).</li><li><strong>Luminoso:</strong> Celdas solares (luz golpea material semiconductor y libera electrones).</li><li><strong>Térmico:</strong> Termopares (diferencia de temperatura entre dos metales diferentes).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Fundamental", explicacion: "Es la base de toda la electrónica." },
      { titulo: "Invisible", explicacion: "No vemos los electrones, pero vemos sus efectos." },
      { titulo: "Universal", explicacion: "Las mismas reglas aplican en todo el universo." },
      { titulo: "Controlable", explicacion: "Podemos dirigir el flujo de electrones para hacer trabajo útil." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Versatilidad", explicacion: "La electricidad puede convertirse en luz, calor, movimiento, sonido, etc." },
        { titulo: "Transporte", explicacion: "Se puede transportar a largas distancias por cables." },
        { titulo: "Almacenamiento", explicacion: "Se puede guardar en baterías para usar después." }
      ],
      desventajas: [
        { titulo: "Peligrosidad", explicacion: "Puede causar quemaduras, paro cardíaco o incendios si no se maneja con respeto." },
        { titulo: "Invisible", explicacion: "No podemos verla, olerla ni escucharla hasta que hace efecto." }
      ]
    },
    simulador: {
      titulo: "Simulador: El Átomo y el Flujo de Electrones",
      descripcion: "Visualiza cómo los electrones se mueven en diferentes materiales",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t1-tema1-atomo.html",
      instrucciones: "Haz clic en los diferentes materiales (cobre, plástico, silicio) para ver cómo se comportan los electrones. Observa la diferencia entre conductores, aislantes y semiconductores."
    },
    cuadroComparativo: {
      titulo: "Comparación de Materiales",
      columnas: ["Material", "Tipo", "Electrones Libres", "Uso Común"],
      filas: [
        ["Cobre", "Conductor", "Muchos", "Cables eléctricos"],
        ["Plástico", "Aislante", "Muy pocos", "Recubrimiento de cables"],
        ["Silicio", "Semiconductor", "Controlables", "Chips de computadoras"],
        ["Oro", "Conductor", "Muchos", "Conectores de alta calidad"],
        ["Vidrio", "Aislante", "Muy pocos", "Aislantes de alta tensión"]
      ]
    },
    videos: [
      { titulo: "Estructura del átomo y electrones libres", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v1_1", duracion: "12:30" },
      { titulo: "Conductores vs Aislantes: experimentos visuales", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v1_2", duracion: "10:45" },
      { titulo: "Cómo se genera la electricidad", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v1_3", duracion: "14:20" },
      { titulo: "Semiconductores: la base de la electrónica moderna", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v1_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-005-1ro-t1-2", modulo: "esp-005", nivel: "1ro", trimestre: 1, unidad: 1,
    titulo: "Magnitudes Eléctricas: Voltaje, Corriente y Resistencia",
    introduccion: "Para trabajar con electricidad, necesitamos medirla. Existen tres magnitudes fundamentales que describen todo comportamiento eléctrico: Voltaje (la presión), Corriente (el flujo) y Resistencia (la oposición). Dominar estas tres magnitudes es esencial para cualquier técnico.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El voltaje de una batería de carro es 12V, pero puede entregar cientos de amperios. El voltaje de una batería de 9V es menor, pero no puede entregar tanta corriente. ¡El voltaje no lo es todo!" },
    paraQueSirve: "• Comprender qué es el voltaje, la corriente y la resistencia\n• Conocer las unidades de medida (Voltios, Amperios, Ohmios)\n• Entender la relación entre estas tres magnitudes\n• Prepararse para aplicar la Ley de Ohm",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Voltaje (V) - La Presión Eléctrica", contenido: "<p>El voltaje es la 'fuerza' que empuja a los electrones a través de un circuito:</p><ul style='padding-left:1.5rem;'><li><strong>Símbolo:</strong> V (también E para 'fuerza electromotriz')</li><li><strong>Unidad:</strong> Voltio (V)</li><li><strong>Analogía hidráulica:</strong> Es como la presión del agua en una tubería. Más presión = más fuerza para mover el agua.</li><li><strong>Ejemplos comunes:</strong> Pila AA = 1.5V, Batería de carro = 12V, Enchufe de casa = 120V o 220V.</li></ul>" },
        { titulo: "2.2 Corriente (I) - El Flujo de Electrones", contenido: "<p>La corriente es la cantidad de electrones que fluyen por segundo:</p><ul style='padding-left:1.5rem;'><li><strong>Símbolo:</strong> I (del francés 'intensité')</li><li><strong>Unidad:</strong> Amperio (A)</li><li><strong>Analogía hidráulica:</strong> Es como el caudal de agua (litros por segundo) que pasa por la tubería.</li><li><strong>Submúltiplos:</strong> 1 mA (miliamperio) = 0.001 A, 1 μA (microamperio) = 0.000001 A</li><li><strong>Ejemplos:</strong> LED = 20 mA, Celular cargando = 1-2 A, Secador de pelo = 10-15 A.</li></ul>" },
        { titulo: "2.3 Resistencia (R) - La Oposición al Flujo", contenido: "<p>La resistencia es la oposición que presenta un material al paso de la corriente:</p><ul style='padding-left:1.5rem;'><li><strong>Símbolo:</strong> R</li><li><strong>Unidad:</strong> Ohmio (Ω - letra griega Omega)</li><li><strong>Analogía hidráulica:</strong> Es como el diámetro de la tubería. Tubería delgada = más resistencia al flujo de agua.</li><li><strong>Múltiplos:</strong> 1 kΩ (kiloohmio) = 1,000 Ω, 1 MΩ (megaohmio) = 1,000,000 Ω</li><li><strong>Ejemplos:</strong> Cable de cobre = muy baja resistencia, Plástico = muy alta resistencia.</li></ul>" },
        { titulo: "2.4 La Relación entre V, I y R", contenido: "<p>Estas tres magnitudes están íntimamente relacionadas:</p><ul style='padding-left:1.5rem;'><li><strong>Si aumentas el voltaje</strong> (más presión), aumenta la corriente (más flujo).</li><li><strong>Si aumentas la resistencia</strong> (más oposición), disminuye la corriente (menos flujo).</li><li><strong>Si mantienes el voltaje</strong> y cambias la resistencia, la corriente se ajusta automáticamente.</li><li><strong>Esto se formaliza en la Ley de Ohm</strong> que veremos en el próximo tema.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Medibles", explicacion: "Se pueden cuantificar con instrumentos como el multímetro." },
      { titulo: "Relacionadas", explicacion: "Cambiar una afecta a las otras dos." },
      { titulo: "Fundamentales", explicacion: "Toda la electrónica se basa en estas tres magnitudes." },
      { titulo: "Universales", explicacion: "Las mismas unidades se usan en todo el mundo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Estandarización", explicacion: "Todos los técnicos hablamos el mismo idioma." },
        { titulo: "Predictibilidad", explicacion: "Podemos calcular cómo se comportará un circuito antes de armarlo." },
        { titulo: "Seguridad", explicacion: "Conocer estas magnitudes nos permite trabajar sin riesgos." }
      ],
      desventajas: [
        { titulo: "Abstractas", explicacion: "No podemos verlas directamente, solo sus efectos." },
        { titulo: "Confusión inicial", explicacion: "Es fácil confundir voltaje con corriente al principio." }
      ]
    },
    simulador: {
      titulo: "Simulador: Medición de Magnitudes con Multímetro Virtual",
      descripcion: "Practica la medición de voltaje, corriente y resistencia",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t1-tema2-multimetro.html",
      instrucciones: "Selecciona qué magnitud quieres medir (V, I o R), conecta las puntas del multímetro virtual al componente correcto y lee el valor. Practica con diferentes fuentes y resistencias."
    },
    cuadroComparativo: {
      titulo: "Analogía Hidráulica: Electricidad vs Agua",
      columnas: ["Concepto Eléctrico", "Analogía con Agua", "Unidad", "Instrumento de Medición"],
      filas: [
        ["Voltaje (V)", "Presión del agua", "Voltio (V)", "Voltímetro"],
        ["Corriente (I)", "Caudal (litros/seg)", "Amperio (A)", "Amperímetro"],
        ["Resistencia (R)", "Diámetro de tubería", "Ohmio (Ω)", "Ohmímetro"],
        ["Potencia (P)", "Fuerza del chorro", "Vatio (W)", "Vatímetro"]
      ]
    },
    videos: [
      { titulo: "Voltaje, Corriente y Resistencia explicados con analogías", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v2_1", duracion: "14:30" },
      { titulo: "Cómo usar el multímetro para medir V, I y R", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v2_2", duracion: "16:45" },
      { titulo: "Unidades eléctricas: Voltios, Amperios y Ohmios", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v2_3", duracion: "12:20" },
      { titulo: "La analogía hidráulica para entender la electricidad", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v2_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-005-1ro-t1-3", modulo: "esp-005", nivel: "1ro", trimestre: 1, unidad: 1,
    titulo: "La Ley de Ohm: La Fórmula Sagrada de la Electrónica",
    introduccion: "La Ley de Ohm es la ecuación más importante en electrónica. Establece la relación matemática exacta entre voltaje, corriente y resistencia. Con esta ley puedes calcular cualquier valor desconocido si conoces los otros dos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Georg Simon Ohm publicó esta ley en 1827. Al principio fue ridiculizado por otros científicos, pero hoy su nombre es recordado en cada circuito eléctrico del mundo." },
    paraQueSirve: "• Aplicar la fórmula V = I × R para resolver circuitos simples\n• Calcular el voltaje, corriente o resistencia cuando conoces los otros dos valores\n• Usar el triángulo de la Ley de Ohm como herramienta de cálculo\n• Dimensionar componentes correctamente en circuitos básicos",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 La Fórmula de la Ley de Ohm", contenido: "<p>La relación fundamental es:</p><div style='background:#f4f4f4; padding:15px; border-radius:5px; text-align:center; font-size:1.2em; margin:10px 0;'><strong>V = I × R</strong></div><p>Donde:</p><ul style='padding-left:1.5rem;'><li><strong>V</strong> = Voltaje en Voltios (V)</li><li><strong>I</strong> = Corriente en Amperios (A)</li><li><strong>R</strong> = Resistencia en Ohmios (Ω)</li></ul>" },
        { titulo: "3.2 El Triángulo de la Ley de Ohm", contenido: "<p>Una herramienta visual para recordar las tres variantes:</p><div style='background:#f4f4f4; padding:15px; border-radius:5px; text-align:center; margin:10px 0;'><pre style='font-size:1.1em;'>    V\n   / \\\n  I   R</pre></div><ul style='padding-left:1.5rem;'><li><strong>Para calcular V:</strong> Tapa V → queda I × R</li><li><strong>Para calcular I:</strong> Tapa I → queda V ÷ R</li><li><strong>Para calcular R:</strong> Tapa R → queda V ÷ I</li></ul>" },
        { titulo: "3.3 Ejemplos Prácticos de Cálculo", contenido: "<p><strong>Ejemplo 1:</strong> ¿Cuánta corriente fluye en un circuito con una batería de 9V y una resistencia de 3Ω?</p><div style='background:#f4f4f4; padding:15px; border-radius:5px; margin:10px 0;'><strong>Solución:</strong> I = V ÷ R = 9V ÷ 3Ω = <strong>3 Amperios</strong></div><p><strong>Ejemplo 2:</strong> ¿Qué resistencia necesitamos para limitar la corriente a 0.5A con una fuente de 12V?</p><div style='background:#f4f4f4; padding:15px; border-radius:5px; margin:10px 0;'><strong>Solución:</strong> R = V ÷ I = 12V ÷ 0.5A = <strong>24 Ohmios</strong></div>" },
        { titulo: "3.4 Aplicaciones de la Ley de Ohm", contenido: "<p>¿Para qué sirve en la vida real?</p><ul style='padding-left:1.5rem;'><li><strong>Dimensionar resistencias:</strong> Calcular qué resistencia usar para proteger un LED.</li><li><strong>Diagnosticar fallas:</strong> Si mides V e I, puedes calcular R y detectar si un componente está dañado.</li><li><strong>Diseñar circuitos:</strong> Determinar qué fuente de poder necesitas para tu proyecto.</li><li><strong>Seguridad:</strong> Calcular si un cable soportará la corriente sin calentarse demasiado.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Universal", explicacion: "Aplica a todos los circuitos eléctricos." },
      { titulo: "Simple", explicacion: "Solo requiere una fórmula básica." },
      { titulo: "Poderosa", explicacion: "Permite resolver infinidad de problemas." },
      { titulo: "Fundamental", explicacion: "Es la base de toda la electrónica." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Predictibilidad", explicacion: "Puedes calcular el comportamiento de un circuito antes de armarlo." },
        { titulo: "Seguridad", explicacion: "Evitas sobrecargar componentes." },
        { titulo: "Eficiencia", explicacion: "Dimensionas correctamente los componentes." }
      ],
      desventajas: [
        { titulo: "Idealización", explicacion: "Asume condiciones perfectas (temperatura constante, componentes ideales)." },
        { titulo: "Solo DC", explicacion: "Esta forma simple solo aplica a corriente directa (veremos AC después)." }
      ]
    },
    simulador: {
      titulo: "Simulador: Calculadora Interactiva de la Ley de Ohm",
      descripcion: "Resuelve circuitos simples aplicando V = I × R",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t1-tema3-ley-ohm.html",
      instrucciones: "Ingresa dos valores conocidos (V, I o R) y el simulador calculará el tercero automáticamente. Experimenta cambiando los valores y observa cómo se afectan entre sí. Incluye ejemplos prácticos con LEDs y resistencias."
    },
    cuadroComparativo: {
      titulo: "Fórmulas de la Ley de Ohm",
      columnas: ["¿Qué quieres calcular?", "Fórmula", "Ejemplo"],
      filas: [
        ["Voltaje (V)", "V = I × R", "Si I = 2A y R = 5Ω → V = 10V"],
        ["Corriente (I)", "I = V ÷ R", "Si V = 12V y R = 4Ω → I = 3A"],
        ["Resistencia (R)", "R = V ÷ I", "Si V = 9V e I = 0.3A → R = 30Ω"]
      ]
    },
    videos: [
      { titulo: "La Ley de Ohm explicada paso a paso", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v3_1", duracion: "16:30" },
      { titulo: "El triángulo de la Ley de Ohm: cómo usarlo", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v3_2", duracion: "12:45" },
      { titulo: "Ejercicios prácticos de la Ley de Ohm", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v3_3", duracion: "18:20" },
      { titulo: "Aplicaciones reales de la Ley de Ohm", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v3_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-005-1ro-t1-4", modulo: "esp-005", nivel: "1ro", trimestre: 1, unidad: 1,
    titulo: "Seguridad Eléctrica: Protegiendo tu Vida y la de Otros",
    introduccion: "La electricidad puede ser mortal si no se respeta. En este tema aprenderás las normas de seguridad esenciales que todo técnico debe conocer y aplicar. No son sugerencias, son reglas que pueden salvarte la vida.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Solo 0.1 Amperios (100 mA) de corriente pasando por el corazón humano durante 2 segundos puede ser fatal. Una batería de carro puede entregar 500 Amperios. ¡El respeto por la electricidad es primordial!" },
    paraQueSirve: "• Identificar los riesgos eléctricos en el taller y en el hogar\n• Conocer y usar correctamente el Equipo de Protección Personal (EPP)\n• Aplicar las normas básicas de seguridad al trabajar con circuitos\n• Saber cómo actuar en caso de accidente eléctrico",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Efectos de la Corriente en el Cuerpo Humano", contenido: "<p>El cuerpo humano es conductor. Efectos según la corriente:</p><ul style='padding-left:1.5rem;'><li><strong>1 mA:</strong> Apenas perceptible (cosquilleo).</li><li><strong>10 mA:</strong> Contracción muscular, no puedes soltar el cable.</li><li><strong>30 mA:</strong> Dificultad para respirar.</li><li><strong>100 mA:</strong> Fibrilación ventricular (potencialmente mortal).</li><li><strong>2 A:</strong> Paro cardíaco y quemaduras graves.</li></ul><p><strong>¡Nunca subestimes la electricidad!</strong></p>" },
        { titulo: "4.2 Equipo de Protección Personal (EPP)", contenido: "<p>Elementos esenciales al trabajar con electricidad:</p><ul style='padding-left:1.5rem;'><li><strong>Gafas de seguridad:</strong> Protegen los ojos de chispas o componentes que puedan saltar.</li><li><strong>Guantes dieléctricos:</strong> Aíslan las manos de la corriente (especialmente en alta tensión).</li><li><strong>Calzado aislante:</strong> Botas con suela de goma que no conduzcan electricidad.</li><li><strong>Ropa adecuada:</strong> Sin partes metálicas expuestas, preferiblemente de algodón.</li></ul>" },
        { titulo: "4.3 Normas de Seguridad en el Taller", contenido: "<p>Reglas que siempre debes seguir:</p><ol style='padding-left:1.5rem;'><li><strong>Desconecta antes de tocar:</strong> Siempre trabaja con el circuito apagado y desconectado.</li><li><strong>Un mano a la vez:</strong> Al medir circuitos energizados, usa solo una mano (la otra en el bolsillo) para evitar que la corriente pase por el corazón.</li><li><strong>No trabajes solo:</strong> Siempre debe haber alguien cerca en caso de accidente.</li><li><strong>Área limpia y seca:</strong> El agua y el desorden son enemigos de la seguridad eléctrica.</li><li><strong>Señalización:</strong> Usa letreros de 'Peligro: Alto Voltaje' cuando trabajes con circuitos energizados.</li></ol>" },
        { titulo: "4.4 Qué Hacer en Caso de Accidente", contenido: "<p>Protocolo de emergencia:</p><ol style='padding-left:1.5rem;'><li><strong>No toques a la víctima</strong> si sigue en contacto con la fuente eléctrica.</li><li><strong>Desconecta la fuente</strong> (baja el breaker o desconecta el cable).</li><li><strong>Si no puedes desconectar,</strong> usa un objeto NO conductor (madera seca, plástico) para separar a la víctima.</li><li><strong>Llama a emergencias</strong> inmediatamente.</li><li><strong>Si la víctima no respira,</strong> inicia RCP si estás capacitado.</li><li><strong>No muevas a la víctima</strong> a menos que esté en peligro inmediato (incendio).</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Obligatoria", explicacion: "No es opcional, es un requisito para trabajar." },
      { titulo: "Preventiva", explicacion: "Busca evitar accidentes antes de que ocurran." },
      { titulo: "Vital", explicacion: "Puede significar la diferencia entre la vida y la muerte." },
      { titulo: "Universal", explicacion: "Las mismas reglas aplican en todo el mundo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección", explicacion: "Previene accidentes graves y fatales." },
        { titulo: "Confianza", explicacion: "Trabajas con tranquilidad sabiendo que estás protegido." },
        { titulo: "Profesionalismo", explicacion: "Demuestra que eres un técnico responsable." }
      ],
      desventajas: [
        { titulo: "Incomodidad", explicacion: "El EPP puede ser incómodo en climas calurosos." },
        { titulo: "Tiempo", explicacion: "Seguir todos los protocolos toma más tiempo." }
      ]
    },
    simulador: {
      titulo: "Simulador: Identificación de Riesgos Eléctricos",
      descripcion: "Juego interactivo para identificar peligros en un taller eléctrico",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t1-tema4-seguridad.html",
      instrucciones: "Explora el taller virtual y haz clic en los elementos peligrosos (cables pelados, agua cerca de equipos, falta de EPP, etc.). Cada acierto te da puntos. Identifica al menos 10 riesgos para aprobar."
    },
    cuadroComparativo: {
      titulo: "Situaciones Seguras vs. Peligrosas",
      columnas: ["Situación", "¿Seguro o Peligroso?", "Razón"],
      filas: [
        ["Trabajar con circuito desconectado", "✅ Seguro", "No hay flujo de corriente"],
        ["Tocar cables pelados con las manos mojadas", "❌ Peligroso", "El agua reduce la resistencia de la piel"],
        ["Usar guantes dieléctricos en alta tensión", "✅ Seguro", "Aíslan del contacto eléctrico"],
        ["Trabajar solo en circuito energizado", "❌ Peligroso", "Nadie puede ayudarte si hay accidente"],
        ["Medir con una mano y la otra en el bolsillo", "✅ Seguro", "Evita que la corriente pase por el corazón"]
      ]
    },
    videos: [
      { titulo: "Seguridad eléctrica básica para técnicos", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v4_1", duracion: "16:30" },
      { titulo: "Efectos de la corriente eléctrica en el cuerpo humano", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v4_2", duracion: "12:45" },
      { titulo: "Uso correcto del EPP en trabajos eléctricos", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v4_3", duracion: "14:20" },
      { titulo: "Primeros auxilios en accidentes eléctricos", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v4_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-005-1ro-t1-5", modulo: "esp-005", nivel: "1ro", trimestre: 1, unidad: 1,
    titulo: "Herramientas Básicas del Taller de Electrónica",
    introduccion: "Un buen técnico conoce sus herramientas. En este tema aprenderás a identificar, usar y cuidar las herramientas esenciales del taller de electrónica: el multímetro, el cautín, los pelacables y más.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El multímetro digital moderno puede medir voltaje, corriente, resistencia, continuidad, capacitancia y hasta temperatura. Es la navaja suiza del técnico electrónico." },
    paraQueSirve: "• Identificar las herramientas básicas del taller de electrónica\n• Usar correctamente el multímetro para medir V, I y R\n• Manejar el cautín y materiales de soldadura de forma segura\n• Conocer el uso de pelacables, destornilladores y pinzas",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 El Multímetro Digital", contenido: "<p>La herramienta más importante del técnico:</p><ul style='padding-left:1.5rem;'><li><strong>Funciones básicas:</strong> Voltímetro (V), Amperímetro (A), Ohmímetro (Ω).</li><li><strong>Partes:</strong> Pantalla LCD, perilla selectora, bornes de conexión (COM, VΩmA, 10A).</li><li><strong>Uso correcto:</strong><ul style='padding-left:1.5rem;'><li>Para medir voltaje: conectar en paralelo con el componente.</li><li>Para medir corriente: conectar en serie con el circuito.</li><li>Para medir resistencia: componente desconectado del circuito.</li></ul></li></ul>" },
        { titulo: "5.2 El Cautín y la Soldadura", contenido: "<p>Herramientas para unir componentes:</p><ul style='padding-left:1.5rem;'><li><strong>Cautín:</strong> Herramienta que se calienta (300-400°C) para fundir el estaño.</li><li><strong>Estaño:</strong> Aleación de estaño y plomo (o sin plomo) que se funde para crear uniones eléctricas.</li><li><strong>Flux:</strong> Pasta que ayuda al estaño a fluir y adherirse mejor.</li><li><strong>Soporte para cautín:</strong> Base metálica para apoyar el cautín caliente de forma segura.</li></ul>" },
        { titulo: "5.3 Pelacables y Pinzas", contenido: "<p>Herramientas para manipular cables y componentes:</p><ul style='padding-left:1.5rem;'><li><strong>Pelacables:</strong> Herramienta para remover el aislamiento de los cables sin dañar el conductor.</li><li><strong>Pinzas de punta:</strong> Para sujetar componentes pequeños y doblar terminales.</li><li><strong>Pinzas de corte:</strong> Para cortar cables y terminales de componentes.</li><li><strong>Tijeras para electrónica:</strong> Para cortar materiales delgados y precisos.</li></ul>" },
        { titulo: "5.4 Destornilladores y Otras Herramientas", contenido: "<p>Herramientas de uso general:</p><ul style='padding-left:1.5rem;'><li><strong>Destornilladores:</strong> Plano y Phillips, preferiblemente aislados (mango de goma).</li><li><strong>Lupa o microscopio:</strong> Para inspeccionar soldaduras y componentes pequeños.</li><li><strong>Protoboard:</strong> Tablero de pruebas para armar circuitos sin soldar.</li><li><strong>Cables jumper:</strong> Cables con conectores para protoboard.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Específicas", explicacion: "Cada herramienta tiene un propósito definido." },
      { titulo: "De precisión", explicacion: "Permiten trabajar con componentes pequeños." },
      { titulo: "Duraderas", explicacion: "Con buen cuidado duran años." },
      { titulo: "Seguras", explicacion: "Diseñadas para proteger al técnico." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Las herramientas correctas hacen el trabajo más rápido y mejor." },
        { titulo: "Precisión", explicacion: "Permiten mediciones exactas y soldaduras limpias." },
        { titulo: "Seguridad", explicacion: "Herramientas aisladas protegen de descargas." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Herramientas de calidad tienen precio elevado." },
        { titulo: "Mantenimiento", explicacion: "Requieren cuidado y calibración periódica." }
      ]
    },
    simulador: {
      titulo: "Simulador: Uso del Multímetro Virtual",
      descripcion: "Practica la medición de componentes reales con un multímetro virtual",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t1-tema5-herramientas.html",
      instrucciones: "Selecciona la función del multímetro (Voltaje, Corriente, Resistencia, Continuidad), conecta las puntas a los componentes virtuales y practica las mediciones. Incluye ejercicios guiados paso a paso."
    },
    cuadroComparativo: {
      titulo: "Herramientas Esenciales del Taller",
      columnas: ["Herramienta", "Uso Principal", "Precaución"],
      filas: [
        ["Multímetro", "Medir V, I, R y continuidad", "No medir corriente en paralelo (daña el equipo)"],
        ["Cautín", "Soldar componentes", "Usar soporte, no tocar la punta caliente"],
        ["Pelacables", "Remover aislamiento de cables", "Usar calibre correcto para no dañar el conductor"],
        ["Pinzas de punta", "Sujetar componentes pequeños", "No usar para apretar tornillos"],
        ["Protoboard", "Armar circuitos de prueba", "Verificar conexiones antes de energizar"]
      ]
    },
    videos: [
      { titulo: "Cómo usar el multímetro digital: guía completa", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v5_1", duracion: "18:30" },
      { titulo: "Técnicas básicas de soldadura con cautín", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v5_2", duracion: "16:45" },
      { titulo: "Herramientas esenciales para tu taller de electrónica", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v5_3", duracion: "14:20" },
      { titulo: "Cómo usar la protoboard para circuitos de prueba", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v5_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-005-1ro-t1-6", modulo: "esp-005", nivel: "1ro", trimestre: 1, unidad: 1,
    titulo: "Circuitos Eléctricos Básicos: Conceptos y Componentes",
    introduccion: "Un circuito eléctrico es el camino cerrado por donde fluyen los electrones. En este tema aprenderás los componentes básicos que forman cualquier circuito y cómo se conectan entre sí para crear funcionalidad.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El circuito eléctrico más simple del mundo tiene solo 4 componentes: una fuente de energía, un conductor, una carga y un interruptor. ¡Y con eso puedes encender una luz!" },
    paraQueSirve: "• Identificar los componentes básicos de un circuito eléctrico\n• Comprender cómo fluye la corriente en un circuito cerrado\n• Diferenciar entre circuito abierto, cerrado y en cortocircuito\n• Leer diagramas esquemáticos básicos",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 ¿Qué es un Circuito Eléctrico?", contenido: "<p>Un circuito eléctrico es un camino cerrado por donde fluyen los electrones:</p><ul style='padding-left:1.5rem;'><li><strong>Fuente de energía:</strong> Proporciona el voltaje (batería, fuente de poder).</li><li><strong>Conductores:</strong> Cables que transportan la corriente.</li><li><strong>Carga:</strong> Componente que consume energía (LED, motor, resistencia).</li><li><strong>Interruptor:</strong> Controla el flujo de corriente (abierto/cerrado).</li></ul>" },
        { titulo: "6.2 Tipos de Circuitos", contenido: "<p>Según su estado:</p><ul style='padding-left:1.5rem;'><li><strong>Circuito cerrado:</strong> El camino está completo, la corriente fluye.</li><li><strong>Circuito abierto:</strong> Hay una interrupción, la corriente no fluye.</li><li><strong>Cortocircuito:</strong> La corriente encuentra un camino de muy baja resistencia, puede ser peligroso.</li></ul>" },
        { titulo: "6.3 Componentes Básicos", contenido: "<p>Los elementos fundamentales de cualquier circuito:</p><ul style='padding-left:1.5rem;'><li><strong>Resistencias:</strong> Limitan el flujo de corriente.</li><li><strong>Capacitores:</strong> Almacenan energía eléctrica temporalmente.</li><li><strong>Inductores:</strong> Almacenan energía en forma de campo magnético.</li><li><strong>Diodos:</strong> Permiten el flujo de corriente en una sola dirección.</li><li><strong>Transistores:</strong> Actúan como interruptores o amplificadores.</li></ul>" },
        { titulo: "6.4 Diagramas Esquemáticos", contenido: "<p>Los circuitos se representan con símbolos estandarizados:</p><ul style='padding-left:1.5rem;'><li><strong>Símbolos:</strong> Cada componente tiene un símbolo único reconocido internacionalmente.</li><li><strong>Líneas:</strong> Representan los cables o conexiones.</li><li><strong>Nodos:</strong> Puntos donde se conectan tres o más cables.</li><li><strong>Lectura:</strong> Se leen de izquierda a derecha, de la fuente a la carga.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Cerrado", explicacion: "Debe formar un camino completo para que fluya la corriente." },
      { titulo: "Dirigido", explicacion: "La corriente fluye en una dirección específica." },
      { titulo: "Medible", explicacion: "Se pueden medir V, I y R en cualquier punto." },
      { titulo: "Funcional", explicacion: "Realiza una tarea específica (encender luz, mover motor, etc.)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control", explicacion: "Podemos controlar el flujo de energía eléctrica." },
        { titulo: "Versatilidad", explicacion: "Se pueden crear infinitas combinaciones de componentes." },
        { titulo: "Escalabilidad", explicacion: "Desde circuitos simples hasta computadoras completas." }
      ],
      desventajas: [
        { titulo: "Fragilidad", explicacion: "Un componente dañado puede afectar todo el circuito." },
        { titulo: "Complejidad", explicacion: "Circuitos grandes pueden ser difíciles de diagnosticar." }
      ]
    },
    simulador: {
      titulo: "Simulador: Constructor de Circuitos Básicos",
      descripcion: "Arma circuitos simples arrastrando componentes",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t1-tema6-circuitos.html",
      instrucciones: "Arrastra componentes (batería, resistencia, LED, interruptor) al área de trabajo y conéctalos con cables. Observa cómo fluye la corriente cuando cierras el circuito. Experimenta con diferentes configuraciones."
    },
    cuadroComparativo: {
      titulo: "Estados de un Circuito",
      columnas: ["Estado", "¿Fluye corriente?", "Ejemplo"],
      filas: [
        ["Cerrado", "✅ Sí", "Interruptor encendido, luz encendida"],
        ["Abierto", "❌ No", "Interruptor apagado, luz apagada"],
        ["Cortocircuito", "⚠️ Demasiada", "Cable pelado tocando otro cable"]
      ]
    },
    videos: [
      { titulo: "Componentes básicos de un circuito eléctrico", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v6_1", duracion: "16:30" },
      { titulo: "Cómo leer diagramas esquemáticos", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v6_2", duracion: "14:45" },
      { titulo: "Circuito abierto vs cerrado vs cortocircuito", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v6_3", duracion: "12:20" },
      { titulo: "Símbolos de componentes electrónicos", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v6_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-005-1ro-t1-7", modulo: "esp-005", nivel: "1ro", trimestre: 1, unidad: 1,
    titulo: "El Multímetro: Uso y Mediciones Prácticas",
    introduccion: "El multímetro es la herramienta más versátil del técnico electrónico. En este tema aprenderás a usarlo correctamente para medir voltaje, corriente, resistencia y continuidad, evitando errores comunes que pueden dañar el equipo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Si conectas el multímetro en modo de corriente (Amperímetro) en paralelo con un componente, puedes dañar el fusible interno del multímetro o incluso el equipo. ¡Siempre mide corriente en serie!" },
    paraQueSirve: "• Configurar correctamente el multímetro para cada tipo de medición\n• Medir voltaje en componentes y fuentes de poder\n• Medir corriente en circuitos simples\n• Verificar continuidad y resistencia de componentes",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Partes del Multímetro", contenido: "<p>Conoce tu herramienta:</p><ul style='padding-left:1.5rem;'><li><strong>Pantalla LCD:</strong> Muestra el valor medido.</li><li><strong>Perilla selectora:</strong> Selecciona la función y el rango de medición.</li><li><strong>Borne COM:</strong> Conexión común (cable negro).</li><li><strong>Borne VΩmA:</strong> Para medir voltaje, resistencia y corriente baja (cable rojo).</li><li><strong>Borne 10A:</strong> Para medir corrientes altas hasta 10 amperios.</li></ul>" },
        { titulo: "7.2 Medición de Voltaje (Voltímetro)", contenido: "<p>Cómo medir voltaje correctamente:</p><ol style='padding-left:1.5rem;'><li>Selecciona la función de voltaje (V) en la perilla.</li><li>Elige el rango apropiado (DC para baterías, AC para enchufes).</li><li>Conecta el cable negro en COM y el rojo en VΩmA.</li><li>Conecta las puntas en <strong>paralelo</strong> con el componente.</li><li>Lee el valor en la pantalla.</li></ol>" },
        { titulo: "7.3 Medición de Corriente (Amperímetro)", contenido: "<p>Cómo medir corriente correctamente:</p><ol style='padding-left:1.5rem;'><li>Selecciona la función de corriente (A) en la perilla.</li><li>Elige el rango (mA para corrientes pequeñas, 10A para grandes).</li><li>Conecta el cable negro en COM y el rojo en el borne de corriente.</li><li>Conecta el multímetro en <strong>serie</strong> con el circuito (debes abrir el circuito).</li><li>Lee el valor en la pantalla.</li></ol>" },
        { titulo: "7.4 Medición de Resistencia y Continuidad", contenido: "<p>Cómo medir resistencia y verificar continuidad:</p><ul style='padding-left:1.5rem;'><li><strong>Resistencia:</strong> Selecciona Ω, conecta las puntas a los extremos del componente (desconectado del circuito), lee el valor.</li><li><strong>Continuidad:</strong> Selecciona el símbolo de diodo/continuidad, conecta las puntas a los extremos del cable. Si suena el buzzer, hay continuidad (el cable está bueno).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Versátil", explicacion: "Mide múltiples magnitudes con un solo instrumento." },
      { titulo: "Preciso", explicacion: "Proporciona mediciones exactas cuando se usa correctamente." },
      { titulo: "Portátil", explicacion: "Fácil de transportar y usar en campo." },
      { titulo: "Esencial", explicacion: "Indispensable para cualquier técnico electrónico." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Multifuncional", explicacion: "Reemplaza varios instrumentos de medición." },
        { titulo: "Económico", explicacion: "Un buen multímetro digital es accesible." },
        { titulo: "Seguro", explicacion: "Protecciones internas previenen daños por mal uso." }
      ],
      desventajas: [
        { titulo: "Fragilidad", explicacion: "Se puede dañar si se usa incorrectamente." },
        { titulo: "Limitaciones", explicacion: "No mide todas las magnitudes (ej. frecuencia en modelos básicos)." }
      ]
    },
    simulador: {
      titulo: "Simulador: Práctica de Mediciones con Multímetro",
      descripcion: "Ejercicios guiados de medición de componentes reales",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t1-tema7-multimetro-practica.html",
      instrucciones: "Completa los ejercicios de medición: mide el voltaje de diferentes baterías, la resistencia de varios componentes y verifica la continuidad de cables. Cada ejercicio tiene una meta específica."
    },
    cuadroComparativo: {
      titulo: "Conexiones Correctas del Multímetro",
      columnas: ["Medición", "Conexión", "Borne Rojo", "Precaución"],
      filas: [
        ["Voltaje", "En paralelo", "VΩmA", "Seleccionar rango adecuado"],
        ["Corriente baja", "En serie", "VΩmA", "Abrir el circuito"],
        ["Corriente alta", "En serie", "10A", "No exceder 10A"],
        ["Resistencia", "En el componente", "VΩmA", "Componente desconectado"]
      ]
    },
    videos: [
      { titulo: "Tutorial completo de multímetro digital", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v7_1", duracion: "20:30" },
      { titulo: "Cómo medir voltaje correctamente", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v7_2", duracion: "12:45" },
      { titulo: "Cómo medir corriente sin dañar el multímetro", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v7_3", duracion: "14:20" },
      { titulo: "Prueba de continuidad y resistencia", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v7_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-005-1ro-t1-8", modulo: "esp-005", nivel: "1ro", trimestre: 1, unidad: 1,
    titulo: "Código de Colores de Resistencias",
    introduccion: "Las resistencias son los componentes más comunes en electrónica. Como son muy pequeñas para escribir su valor, usan un código de colores. Aprender este código es esencial para cualquier técnico.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El código de colores de resistencias fue creado en la década de 1920 y todavía se usa hoy. A pesar de la tecnología moderna, este sistema simple y efectivo sigue siendo el estándar mundial." },
    paraQueSirve: "• Leer el valor de una resistencia usando el código de colores\n• Identificar la tolerancia de una resistencia\n• Calcular el valor de resistencias de 4, 5 y 6 bandas\n• Seleccionar la resistencia correcta para un circuito",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 ¿Qué es una Resistencia?", contenido: "<p>La resistencia es un componente que limita el flujo de corriente:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Controlar la cantidad de corriente que pasa por un circuito.</li><li><strong>Unidad:</strong> Ohmios (Ω).</li><li><strong>Aplicaciones:</strong> Proteger LEDs, dividir voltaje, limitar corriente, generar calor.</li></ul>" },
        { titulo: "8.2 El Código de Colores", contenido: "<p>Cada color representa un número:</p><ul style='padding-left:1.5rem;'><li><strong>Negro = 0</strong></li><li><strong>Marrón = 1</strong></li><li><strong>Rojo = 2</strong></li><li><strong>Naranja = 3</strong></li><li><strong>Amarillo = 4</strong></li><li><strong>Verde = 5</strong></li><li><strong>Azul = 6</strong></li><li><strong>Violeta = 7</strong></li><li><strong>Gris = 8</strong></li><li><strong>Blanco = 9</strong></li></ul>" },
        { titulo: "8.3 Resistencias de 4 Bandas", contenido: "<p>La forma más común:</p><ul style='padding-left:1.5rem;'><li><strong>Banda 1:</strong> Primer dígito.</li><li><strong>Banda 2:</strong> Segundo dígito.</li><li><strong>Banda 3:</strong> Multiplicador (número de ceros).</li><li><strong>Banda 4:</strong> Tolerancia (Dorado = 5%, Plateado = 10%).</li><li><strong>Ejemplo:</strong> Marrón-Negro-Rojo-Dorado = 10 × 100 = 1,000Ω = 1kΩ ±5%</li></ul>" },
        { titulo: "8.4 Resistencias de 5 y 6 Bandas", contenido: "<p>Para mayor precisión:</p><ul style='padding-left:1.5rem;'><li><strong>5 bandas:</strong> 3 dígitos + multiplicador + tolerancia. Ejemplo: Marrón-Negro-Negro-Rojo-Marrón = 100 × 100 = 10,000Ω = 10kΩ ±1%</li><li><strong>6 bandas:</strong> 5 bandas + coeficiente de temperatura (cómo cambia el valor con la temperatura).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Universal", explicacion: "El mismo código se usa en todo el mundo." },
      { titulo: "Compacto", explicacion: "Permite escribir valores grandes en espacios pequeños." },
      { titulo: "Visual", explicacion: "Fácil de leer una vez que memorizas los colores." },
      { titulo: "Estándar", explicacion: "No ha cambiado en décadas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad", explicacion: "No requiere instrumentos para leer el valor." },
        { titulo: "Durabilidad", explicacion: "Los colores no se borran fácilmente." },
        { titulo: "Economía", explicacion: "No requiere impresión de números." }
      ],
      desventajas: [
        { titulo: "Memorización", explicacion: "Hay que aprender los colores de memoria." },
        { titulo: "Daltonismo", explicacion: "Personas con problemas de visión de colores pueden tener dificultades." }
      ]
    },
    simulador: {
      titulo: "Simulador: Calculadora de Código de Colores",
      descripcion: "Aprende a leer resistencias seleccionando colores",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t1-tema8-resistencias.html",
      instrucciones: "Selecciona los colores de las bandas de la resistencia y el simulador calculará el valor en ohmios. Incluye modo de práctica donde el simulador te muestra una resistencia y debes adivinar su valor."
    },
    cuadroComparativo: {
      titulo: "Tabla de Colores de Resistencias",
      columnas: ["Color", "Dígito", "Multiplicador", "Tolerancia"],
      filas: [
        ["Negro", "0", "×1", "-"],
        ["Marrón", "1", "×10", "±1%"],
        ["Rojo", "2", "×100", "±2%"],
        ["Naranja", "3", "×1,000", "-"],
        ["Amarillo", "4", "×10,000", "-"],
        ["Verde", "5", "×100,000", "±0.5%"],
        ["Azul", "6", "×1,000,000", "±0.25%"],
        ["Violeta", "7", "×10,000,000", "±0.1%"],
        ["Gris", "8", "×100,000,000", "±0.05%"],
        ["Blanco", "9", "×1,000,000,000", "-"],
        ["Dorado", "-", "×0.1", "±5%"],
        ["Plateado", "-", "×0.01", "±10%"]
      ]
    },
    videos: [
      { titulo: "Código de colores de resistencias explicado", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v8_1", duracion: "14:30" },
      { titulo: "Cómo leer resistencias de 4, 5 y 6 bandas", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v8_2", duracion: "12:45" },
      { titulo: "Trucos para memorizar el código de colores", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v8_3", duracion: "10:20" },
      { titulo: "Calculadora de resistencias online", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v8_4", duracion: "8:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-005-1ro-t1-9", modulo: "esp-005", nivel: "1ro", trimestre: 1, unidad: 1,
    titulo: "Pilas, Baterías y Fuentes de Energía",
    introduccion: "Todo circuito necesita una fuente de energía. En este tema aprenderás sobre los diferentes tipos de fuentes de energía eléctrica, desde pilas simples hasta fuentes de poder complejas, y cómo seleccionar la adecuada para cada aplicación.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La primera batería fue inventada por Alessandro Volta en 1800, usando discos de cobre y zinc separados por cartón empapado en salmuera. ¡Más de 200 años después, seguimos usando el mismo principio!" },
    paraQueSirve: "• Diferenciar entre pilas, baterías y fuentes de poder\n• Conocer los tipos de baterías recargables y no recargables\n• Calcular la capacidad de una batería en mAh\n• Seleccionar la fuente de energía adecuada para un proyecto",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Pilas y Baterías", contenido: "<p>Fuentes de energía portátiles:</p><ul style='padding-left:1.5rem;'><li><strong>Pila:</strong> Celda electroquímica simple (ej. AA, AAA).</li><li><strong>Batería:</strong> Conjunto de pilas conectadas (ej. batería de carro = 6 celdas de 2V).</li><li><strong>Tipos:</strong> Alcalinas (no recargables), NiMH, Li-ion (recargables).</li><li><strong>Capacidad:</strong> Se mide en mAh (miliamperios-hora). Una batería de 2000mAh puede entregar 2000mA durante 1 hora.</li></ul>" },
        { titulo: "9.2 Fuentes de Poder", contenido: "<p>Convierten la energía de la red eléctrica en voltajes útiles:</p><ul style='padding-left:1.5rem;'><li><strong>Fuentes lineales:</strong> Transformador + rectificador + filtro + regulador. Pesadas pero estables.</li><li><strong>Fuentes conmutadas:</strong> Más eficientes y ligeras, usadas en computadoras y cargadores.</li><li><strong>Fuentes de laboratorio:</strong> Voltaje y corriente ajustables, ideales para pruebas.</li></ul>" },
        { titulo: "9.3 Energía Solar", contenido: "<p>Fuentes de energía renovable:</p><ul style='padding-left:1.5rem;'><li><strong>Celdas solares:</strong> Convierten luz en electricidad.</li><li><strong>Paneles solares:</strong> Conjunto de celdas conectadas.</li><li><strong>Aplicaciones:</strong> Calculadoras, cargadores portátiles, sistemas de iluminación.</li></ul>" },
        { titulo: "9.4 Selección de la Fuente Adecuada", contenido: "<p>Criterios para elegir:</p><ul style='padding-left:1.5rem;'><li><strong>Voltaje requerido:</strong> Debe coincidir con el circuito.</li><li><strong>Corriente necesaria:</strong> La fuente debe poder entregar al menos la corriente que el circuito consume.</li><li><strong>Portabilidad:</strong> ¿Necesitas mover el dispositivo?</li><li><strong>Duración:</strong> ¿Cuánto tiempo debe funcionar sin recargar?</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Esencial", explicacion: "Sin fuente de energía, no hay circuito." },
      { titulo: "Variada", explicacion: "Existen muchos tipos para diferentes aplicaciones." },
      { titulo: "Limitada", explicacion: "Todas tienen capacidad finita de energía." },
      { titulo: "Recargable", explicacion: "Muchas pueden reutilizarse múltiples veces." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Portabilidad", explicacion: "Las baterías permiten dispositivos móviles." },
        { titulo: "Disponibilidad", explicacion: "Energía disponible en cualquier lugar." },
        { titulo: "Silencio", explicacion: "No generan ruido como los generadores." }
      ],
      desventajas: [
        { titulo: "Capacidad limitada", explicacion: "Se agotan y necesitan recarga o reemplazo." },
        { titulo: "Degradación", explicacion: "Las baterías pierden capacidad con el tiempo." },
        { titulo: "Impacto ambiental", explicacion: "Desecho incorrecto contamina el medio ambiente." }
      ]
    },
    simulador: {
      titulo: "Simulador: Calculadora de Duración de Batería",
      descripcion: "Calcula cuánto tiempo durará una batería en tu circuito",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t1-tema9-baterias.html",
      instrucciones: "Ingresa la capacidad de la batería (mAh) y el consumo de tu circuito (mA). El simulador calculará cuántas horas durará la batería. Experimenta con diferentes combinaciones."
    },
    cuadroComparativo: {
      titulo: "Tipos de Fuentes de Energía",
      columnas: ["Tipo", "Voltaje Típico", "Capacidad", "Uso Común"],
      filas: [
        ["Pila AA", "1.5V", "2000-3000 mAh", "Controles remotos, juguetes"],
        ["Batería 9V", "9V", "500-600 mAh", "Multímetros, alarmas"],
        ["Batería de carro", "12V", "40-100 Ah", "Automóviles"],
        ["Batería Li-ion", "3.7V", "1000-5000 mAh", "Celulares, laptops"],
        ["Fuente de laboratorio", "0-30V ajustable", "Ilimitada (mientras esté enchufada)", "Pruebas y desarrollo"]
      ]
    },
    videos: [
      { titulo: "Tipos de baterías y sus aplicaciones", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v9_1", duracion: "16:30" },
      { titulo: "Cómo calcular la duración de una batería", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v9_2", duracion: "12:45" },
      { titulo: "Fuentes de poder: lineales vs conmutadas", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v9_3", duracion: "14:20" },
      { titulo: "Energía solar para principiantes", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v9_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-005-1ro-t1-10", modulo: "esp-005", nivel: "1ro", trimestre: 1, unidad: 1,
    titulo: "Práctica Integradora: Mi Primer Circuito",
    introduccion: "Es hora de poner en práctica todo lo aprendido. En este tema construirás tu primer circuito funcional: una luz LED controlada por un interruptor, aplicando la Ley de Ohm para calcular la resistencia correcta.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El LED (Diodo Emisor de Luz) fue inventado en 1962, pero no fue hasta la década de 1990 que se desarrollaron los LEDs azules, lo que permitió crear LEDs blancos y revolucionar la iluminación." },
    paraQueSirve: "• Integrar todos los conocimientos del trimestre en un proyecto práctico\n• Calcular la resistencia correcta para proteger un LED\n• Armar un circuito funcional en protoboard\n• Medir voltaje y corriente en un circuito real",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Materiales Necesarios", contenido: "<p>Lista de componentes:</p><ul style='padding-left:1.5rem;'><li><strong>Protoboard:</strong> Tablero de pruebas sin soldadura.</li><li><strong>LED rojo:</strong> Diodo emisor de luz (voltaje directo ~2V, corriente ~20mA).</li><li><strong>Resistencia de 330Ω:</strong> Para limitar la corriente del LED.</li><li><strong>Batería de 9V:</strong> Fuente de energía.</li><li><strong>Conector para batería de 9V:</strong> Para conectar la batería al circuito.</li><li><strong>Cables jumper:</strong> Para hacer las conexiones.</li></ul>" },
        { titulo: "10.2 Cálculo de la Resistencia", contenido: "<p>Aplicando la Ley de Ohm:</p><div style='background:#f4f4f4; padding:15px; border-radius:5px; margin:10px 0;'><strong>Datos:</strong><br>V fuente = 9V<br>V LED = 2V<br>I LED = 20mA = 0.02A<br><br><strong>Cálculo:</strong><br>V resistencia = V fuente - V LED = 9V - 2V = 7V<br>R = V ÷ I = 7V ÷ 0.02A = 350Ω<br><br><strong>Valor comercial más cercano:</strong> 330Ω</div>" },
        { titulo: "10.3 Armado del Circuito", contenido: "<p>Pasos para armar el circuito:</p><ol style='padding-left:1.5rem;'><li>Conecta el positivo de la batería a una fila del protoboard.</li><li>Conecta la resistencia de 330Ω desde el positivo hasta el ánodo (pata larga) del LED.</li><li>Conecta el cátodo (pata corta) del LED al negativo de la batería.</li><li>Verifica todas las conexiones.</li><li>Conecta la batería y observa cómo se enciende el LED.</li></ol>" },
        { titulo: "10.4 Mediciones y Verificación", contenido: "<p>Usa el multímetro para verificar:</p><ul style='padding-left:1.5rem;'><li><strong>Voltaje en el LED:</strong> Debe ser aproximadamente 2V.</li><li><strong>Voltaje en la resistencia:</strong> Debe ser aproximadamente 7V.</li><li><strong>Corriente del circuito:</strong> Debe ser aproximadamente 20mA.</li><li><strong>Resistencia real:</strong> Mide la resistencia para verificar su valor.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Práctico", explicacion: "Aplica la teoría en un proyecto real." },
      { titulo: "Seguro", explicacion: "Usa voltajes bajos (9V) que no son peligrosos." },
      { titulo: "Educativo", explicacion: "Refuerza todos los conceptos del trimestre." },
      { titulo: "Satisfactorio", explicacion: "Ver resultados tangibles motiva al estudiante." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Aprendizaje", explicacion: "Aprender haciendo es más efectivo que solo teoría." },
        { titulo: "Confianza", explicacion: "Completar un proyecto aumenta la confianza del estudiante." },
        { titulo: "Base", explicacion: "Este circuito simple es la base de proyectos más complejos." }
      ],
      desventajas: [
        { titulo: "Simplicidad", explicacion: "Es un circuito muy básico, pero necesario." },
        { titulo: "Materiales", explicacion: "Requiere componentes específicos." }
      ]
    },
    simulador: {
      titulo: "Simulador: Circuito LED Interactivo",
      descripcion: "Arma y prueba el circuito LED virtualmente",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t1-tema10-led.html",
      instrucciones: "Arrastra los componentes (batería, resistencia, LED) al área de trabajo y conéctalos. Cambia el valor de la resistencia y observa cómo afecta el brillo del LED. Mide voltaje y corriente con el multímetro virtual."
    },
    cuadroComparativo: {
      titulo: "Verificación del Circuito",
      columnas: ["Medición", "Valor Esperado", "¿Qué indica si es diferente?"],
      filas: [
        ["Voltaje en LED", "~2V", "LED dañado o resistencia incorrecta"],
        ["Voltaje en resistencia", "~7V", "Conexión incorrecta"],
        ["Corriente del circuito", "~20mA", "Resistencia incorrecta"],
        ["Brillo del LED", "Normal", "Corriente muy baja o muy alta"]
      ]
    },
    videos: [
      { titulo: "Cómo armar tu primer circuito con LED", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v10_1", duracion: "18:30" },
      { titulo: "Cálculo de resistencia para LED paso a paso", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v10_2", duracion: "14:45" },
      { titulo: "Uso de protoboard para principiantes", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v10_3", duracion: "16:20" },
      { titulo: "Mediciones en circuitos reales con multímetro", url: "https://www.youtube.com/watch?v=esp005_1ro_t1_v10_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];