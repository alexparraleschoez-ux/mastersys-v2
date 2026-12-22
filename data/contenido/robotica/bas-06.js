// ============================================================
// 🤖 ROBÓTICA — 6to EGB (bas-06) — Formato MIXTO REALIZABLE
// Proyectos únicos (no repetidos con grados anteriores)
// Materiales reciclados - Presupuesto máximo $20
// Edad: 11-12 años — Electrónica avanzada y mecánica
// ============================================================

export const robotica_bas_06 = {
  nivel: 'bas-06',
  modulo: 'robotica',
  etiqueta: '6to EGB',
  proyectos: [

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 1 - PROYECTO 1
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas06-t1-p1',
      titulo: 'Detector de metales simple',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.6.1.1',
      tiempoMin: 45,
      presupuestoEstimado: '$8 (transistor + bobina)',
      objetivo: 'Construir un detector de metales funcional usando un transistor, una bobina y un LED, comprendiendo cómo los campos electromagnéticos detectan objetos metálicos.',

      introduccion: `Los detectores de metales se usan en aeropuertos, playas y arqueología para encontrar objetos ocultos. Funcionan creando un campo electromagnético que cambia cuando hay metal cerca. Hoy construirás el tuyo con componentes electrónicos básicos.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El detector de metales fue inventado en 1881 por Alexander Graham Bell (el mismo del teléfono) para buscar una bala en el cuerpo del presidente Garfield. ¡No la encontró porque usaron una cama con resortes metálicos que interfirieron!'
      },
      paraQueSirve: `• Entender cómo funcionan los detectores de metales reales.
• Aprender a usar transistores como interruptores sensibles.
• Construir un dispositivo útil para buscar monedas perdidas.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 ¿Cómo Funciona un Detector de Metales?',
            contenido: `<p>Un detector de metales tiene 3 partes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Bobina transmisora:</strong> Genera un campo electromagnético.</li>
                <li><strong>Objeto metálico:</strong> Altera el campo magnético.</li>
                <li><strong>Bobina receptora (o circuito):</strong> Detecta el cambio y activa una señal (LED o sonido).</li>
              </ul>
              <p><strong>Principio:</strong> Los metales conducen electricidad y afectan los campos magnéticos.</p>`
          },
          {
            titulo: '1.2 El Transistor como Sensor',
            contenido: `<p>Usaremos un transistor NPN (2N2222 o BC547) como interruptor sensible:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Base (B):</strong> Recibe la señal débil de la bobina.</li>
                <li><strong>Colector (C):</strong> Conectado al LED.</li>
                <li><strong>Emisor (E):</strong> Conectado a tierra (negativo).</li>
              </ul>
              <p>Cuando el metal se acerca, la bobina genera una pequeña corriente que activa la base del transistor, encendiendo el LED.</p>`
          },
          {
            titulo: '1.3 La Bobina',
            contenido: `<p>La bobina es alambre de cobre enrollado muchas vueltas:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Más vueltas = más sensibilidad.</strong></li>
                <li><strong>Diámetro grande = detecta a mayor distancia.</strong></li>
                <li><strong>Alambre delgado = más vueltas en menos espacio.</strong></li>
              </ul>
              <p>Enrollaremos 50-100 vueltas de alambre de cobre esmaltado alrededor de un tubo de cartón.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Detecta metales', explicacion: 'Hierro, cobre, aluminio, etc.' },
        { titulo: 'Señal visual', explicacion: 'LED se enciende al detectar metal.' },
        { titulo: 'Portátil', explicacion: 'Funciona con pila de 9V.' },
        { titulo: 'Sensible', explicacion: 'Detecta monedas a 2-5 cm.' },
        { titulo: 'Económico', explicacion: 'Menos de $10 en componentes.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Útil en la vida real', explicacion: 'Puedes buscar monedas perdidas.' },
          { titulo: 'Educativo', explicacion: 'Enseña electromagnetismo y transistores.' },
          { titulo: 'Fácil de construir', explicacion: 'Pocos componentes.' },
          { titulo: 'Funciona sin internet', explicacion: 'Solo necesita una pila.' }
        ],
        desventajas: [
          { titulo: 'Alcance limitado', explicacion: 'Solo detecta a pocos centímetros.' },
          { titulo: 'No distingue metales', explicacion: 'Suena igual para hierro o cobre.' },
          { titulo: 'Interferencias', explicacion: 'Metales grandes cercanos lo activan.' },
          { titulo: 'Requiere calibración', explicacion: 'Ajustar sensibilidad puede ser difícil.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Mi Detector vs Detector Profesional',
        columnas: ['Característica', 'Mi Detector', 'Detector Profesional'],
        filas: [
          ['Costo', '$8', '$100-1000'],
          ['Alcance', '2-5 cm', '20-50 cm'],
          ['Precisión', 'Baja (solo indica presencia)', 'Alta (identifica tipo de metal)'],
          ['Peso', '100g', '1-2 kg'],
          ['Uso', 'Educativo', 'Arqueología, seguridad']
        ]
      },
      videos: [
        { titulo: 'Cómo Funciona un Detector de Metales', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '06:30' },
        { titulo: 'Detector de Metales Casero con Transistor', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '08:15' },
        { titulo: 'Transistores Explicados para Niños', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '05:40' }
      ],

      materiales: [
        '1 transistor NPN (2N2222 o BC547)',
        '1 LED rojo',
        '1 resistencia de 1kΩ (marrón-negro-rojo)',
        '1 resistencia de 10kΩ (marrón-negro-naranja)',
        '1 metro de alambre de cobre esmaltado (calibre 26-28)',
        '1 tubo de cartón (de papel higiénico o de cocina)',
        '1 pila de 9V con conector snap',
        '1 protoboard pequeña (opcional)',
        'Cables jumper',
        'Cinta adhesiva',
        'Monedas o llaves (para probar)',
        'Multímetro (del docente, para verificar)'
      ],
      diseno: 'assets/img/robotica/bas-06/p1-detector-metales.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el detector modelo para verificar que funcione.',
          '📦 PREPARAR KITS: Armar 5 kits con transistor, resistencias, LED, alambre de cobre, pila 9V.',
          '🔧 BOBINAS PRE-ENROLLADAS: Enrollar 50 vueltas de alambre en tubos de cartón (1 por estudiante) para ahorrar tiempo.',
          '📋 IMPRIMIR: Diagrama de circuito del detector y tabla de colores de resistencias.',
          '🪙 PRUEBA: Tener monedas, llaves y objetos no metálicos (plástico, madera) para probar.',
          '⚠️ SEGURIDAD: El transistor puede calentarse si hay cortocircuito. Enseñar a desconectar rápido.',
          '🔍 MULTÍMETRO: Tener 2-3 multímetros para que los estudiantes verifiquen continuidad.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Esconde una moneda en el aula. Usa tu detector modelo para encontrarla. Pregunta: "¿Cómo sabe dónde está el metal?"',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra el circuito: pila → bobina → transistor (base) → LED. Explica que la bobina genera un campo magnético que cambia con el metal.',
          '⏱️ 10 min · PASO 1 - IDENTIFICAR TRANSISTOR: Cada estudiante recibe su transistor. Identifica las 3 patas: Base (B), Colector (C), Emisor (E). Usa el diagrama.',
          '⏱️ 10 min · PASO 2 - MONTAR CIRCUITO: En protoboard o con cables sueltos: conecta pila 9V → resistencia 10kΩ → base del transistor. Colector → resistencia 1kΩ → LED → emisor → negativo de pila. Bobina entre base y tierra.',
          '⏱️ 5 min · PASO 3 - PROBAR: Acerca una moneda a la bobina. ¿El LED se enciende? Prueba con plástico, madera, papel (no deben encender).',
          '⏱️ 5 min · PASO 4 - CALIBRAR: Si el LED siempre está encendido, aumenta la resistencia de base. Si nunca enciende, disminúyela.',
          '⏱️ 5 min · CIERRE: Competencia: ¿quién detecta la moneda más pequeña? ¿A qué distancia máxima funciona? Reflexión: "¿Dónde se usan detectores de metales en la vida real?"'
        ],
        erroresComunes: [
          '❌ Transistor al revés: Las patas B, C, E tienen orden específico. Solución: verificar con diagrama del fabricante.',
          '❌ Bobina con pocas vueltas: No genera campo suficiente. Solución: mínimo 50 vueltas.',
          '❌ Resistencia de base incorrecta: LED siempre encendido o nunca. Solución: probar con 10kΩ, ajustar si es necesario.',
          '❌ LED sin resistencia: Se quema. Solución: SIEMPRE usar resistencia en serie con LED.',
          '❌ Alambre de bobina con aislante: No conduce. Solución: pelar extremos con lija.',
          '❌ Pila agotada: No hay suficiente voltaje. Solución: usar pila nueva de 9V.',
          '❌ Cortocircuito: El transistor se calienta. Solución: desconectar inmediatamente y revisar conexiones.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El detector enciende el LED al acercar metal (3 pts), el estudiante explica el principio de funcionamiento (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Detector de metales: construyo un dispositivo que encuentra objetos metálicos.',
        diseno: 'assets/img/robotica/bas-06/p1-detector-metales.png',
        materiales: ['Transistor NPN', 'LED', '2 resistencias', 'Bobina de cobre', 'Pila 9V', 'Cables'],
        pasos: [
          'Identifica las 3 patas del transistor: Base, Colector, Emisor.',
          'Conecta el circuito: pila → resistencia → base del transistor.',
          'Conecta el LED al colector con su resistencia.',
          'Conecta la bobina entre la base y el negativo.',
          'Acerca una moneda a la bobina: ¿el LED se enciende?',
          'Prueba con otros objetos: ¿cuáles detecta?'
        ],
        mision: 'Tu detector debe encender el LED al acercar una moneda a 3 cm de distancia. ¡Busca monedas escondidas en el aula!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas06-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 1 - PROYECTO 2
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas06-t1-p2',
      titulo: 'Termómetro electrónico con LED',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.6.1.2',
      tiempoMin: 45,
      presupuestoEstimado: '$6 (termistor + LEDs)',
      objetivo: 'Construir un termómetro electrónico que use un termistor y LEDs de colores para indicar temperatura fría, templada y caliente.',

      introduccion: `Los termómetros digitales usan sensores llamados termistores que cambian su resistencia con la temperatura. Hoy construirás un termómetro visual con 3 LEDs: azul (frío), verde (templado) y rojo (caliente).`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El termistor fue inventado en 1930 por Samuel Ruben. Hoy está en tu celular, computadora y hasta en el horno de tu casa, midiendo temperatura para proteger los componentes.'
      },
      paraQueSirve: `• Aprender cómo los sensores miden temperatura.
• Construir un indicador visual de temperatura.
• Entender la relación entre resistencia y temperatura.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 ¿Qué es un Termistor?',
            contenido: `<p>Un termistor es una <strong>resistencia que cambia con la temperatura</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>NTC (Negative Temperature Coefficient):</strong> La resistencia BAJA cuando la temperatura SUBE. (El más común).</li>
                <li><strong>PTC (Positive Temperature Coefficient):</strong> La resistencia SUBE cuando la temperatura SUBE.</li>
              </ul>
              <p><strong>Usaremos NTC:</strong> Más calor = menos resistencia = más corriente = LED más brillante.</p>`
          },
          {
            titulo: '2.2 Circuito Divisor de Voltaje',
            contenido: `<p>Para medir el cambio de resistencia, usamos un <strong>divisor de voltaje</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Resistencia fija (10kΩ):</strong> Valor constante.</li>
                <li><strong>Termistor:</strong> Valor variable con temperatura.</li>
                <li><strong>Punto medio:</strong> El voltaje cambia según la temperatura.</li>
              </ul>
              <p>Este voltaje variable lo usamos para encender diferentes LEDs.</p>`
          },
          {
            titulo: '2.3 Comparador con Transistores',
            contenido: `<p>Usaremos 3 transistores como "interruptores de temperatura":</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Transistor 1 (azul):</strong> Se activa con poco voltaje (frío).</li>
                <li><strong>Transistor 2 (verde):</strong> Se activa con voltaje medio (templado).</li>
                <li><strong>Transistor 3 (rojo):</strong> Se activa con alto voltaje (caliente).</li>
              </ul>
              <p>Cada transistor tiene una resistencia de base diferente para activarse en distintos niveles.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Indicador visual', explicacion: 'LEDs de colores muestran la temperatura.' },
        { titulo: 'Sin pantalla digital', explicacion: 'Solo LEDs, más simple.' },
        { titulo: 'Rápido', explicacion: 'Responde en segundos.' },
        { titulo: 'Económico', explicacion: 'Menos de $10 en componentes.' },
        { titulo: 'Educativo', explicacion: 'Enseña sensores y comparadores.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Fácil de leer', explicacion: 'Colores intuitivos (azul=frío, rojo=caliente).' },
          { titulo: 'No necesita batería grande', explicacion: 'Funciona con pila de 9V.' },
          { titulo: 'Robusto', explicacion: 'No se daña fácilmente.' },
          { titulo: 'Económico', explicacion: 'Componentes baratos.' }
        ],
        desventajas: [
          { titulo: 'No es preciso', explicacion: 'Solo indica rangos, no grados exactos.' },
          { titulo: 'Calibración difícil', explicacion: 'Ajustar los puntos de cambio es complicado.' },
          { titulo: 'Rango limitado', explicacion: 'Solo mide temperatura ambiente (0-50°C).' },
          { titulo: 'Lento', explicacion: 'Tarda segundos en responder.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Termómetros',
        columnas: ['Tipo', 'Precisión', 'Costo', 'Uso'],
        filas: [
          ['De mercurio', 'Alta (±0.1°C)', '$5', 'Laboratorio'],
          ['Digital (LCD)', 'Media (±0.5°C)', '$10-30', 'Hogar, médico'],
          ['Infrarrojo', 'Media (±1°C)', '$30-100', 'Industrial, médico'],
          ['Mi termómetro LED', 'Baja (rangos)', '$6', 'Educativo']
        ]
      },
      videos: [
        { titulo: 'Termistor Explicado', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:45' },
        { titulo: 'Circuito Divisor de Voltaje', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '06:20' },
        { titulo: 'Termómetro Electrónico Casero', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:30' }
      ],

      materiales: [
        '1 termistor NTC (10kΩ a 25°C)',
        '3 LEDs (1 azul, 1 verde, 1 rojo)',
        '3 resistencias de 220Ω (para LEDs)',
        '1 resistencia de 10kΩ (fija, para divisor)',
        '3 transistores NPN (2N2222 o BC547)',
        '3 resistencias variables para base (1kΩ, 4.7kΩ, 10kΩ)',
        '1 pila de 9V con conector snap',
        '1 protoboard mediana',
        'Cables jumper',
        '1 vaso con agua caliente (para probar)',
        '1 vaso con agua helada (para probar)',
        'Termómetro real (del docente, para calibrar)'
      ],
      diseno: 'assets/img/robotica/bas-06/p2-termometro-led.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el termómetro modelo y calibrar los puntos de cambio (frío/templado/caliente).',
          '📦 PREPARAR KITS: Armar 5 kits con termistor, 3 LEDs, 3 transistores, resistencias, pila 9V.',
          '🌡️ AGUA: Preparar vasos con agua helada (5°C), ambiente (25°C) y caliente (50°C) para pruebas.',
          '📋 IMPRIMIR: Diagrama de circuito completo y tabla de calibración.',
          '🔍 TERMÓMETRO REAL: Tener 2-3 termómetros para que los estudiantes comparen lecturas.',
          '⚠️ SEGURIDAD: El agua caliente NO debe hervir (máximo 50°C) para evitar quemaduras.',
          '🔧 REPUESTOS: Tener termistores y transistores de repuesto (son sensibles).'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra un termómetro digital. Pregunta: "¿Cómo sabe la temperatura? ¿Tiene un termómetro de mercurio adentro?" Explica que usa un termistor.',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra el divisor de voltaje: pila → resistencia fija → termistor → tierra. El punto medio cambia con la temperatura.',
          '⏱️ 15 min · PASO 1 - MONTAR DIVISOR: Cada estudiante conecta en protoboard: pila 9V → resistencia 10kΩ → termistor → tierra. Mide voltaje en punto medio con multímetro (docente ayuda).',
          '⏱️ 10 min · PASO 2 - AGREGAR TRANSISTORES: Conecta 3 transistores al punto medio, cada uno con resistencia de base diferente (1kΩ, 4.7kΩ, 10kΩ). Cada transistor controla un LED.',
          '⏱️ 5 min · PASO 3 - CALIBRAR: Prueba con agua helada: ¿se enciende el LED azul? Agua ambiente: ¿verde? Agua caliente: ¿rojo? Ajusta resistencias de base si es necesario.',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué termómetro responde más rápido? Reflexión: "¿Dónde se usan termistores en la vida real? (celular, computadora, auto)"'
        ],
        erroresComunes: [
          '❌ Termistor al revés: No tiene polaridad, pero debe estar en contacto con el agua. Solución: sumergir solo la punta.',
          '❌ Transistores mal conectados: Las patas B, C, E tienen orden específico. Solución: verificar con diagrama.',
          '❌ Resistencias de base incorrectas: Los LEDs se encienden todos o ninguno. Solución: ajustar valores (1kΩ, 4.7kΩ, 10kΩ).',
          '❌ LEDs sin resistencia: Se queman. Solución: SIEMPRE usar 220Ω en serie.',
          '❌ Agua muy caliente: Daña el termistor. Solución: máximo 50°C.',
          '❌ Protoboard con conexiones flojas: Circuito intermitente. Solución: presionar bien los componentes.',
          '❌ Pila agotada: No hay suficiente voltaje. Solución: usar pila nueva.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El termómetro indica 3 rangos de temperatura correctamente (3 pts), el estudiante explica cómo funciona el termistor (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Termómetro electrónico: construyo un indicador de temperatura con LEDs.',
        diseno: 'assets/img/robotica/bas-06/p2-termometro-led.png',
        materiales: ['Termistor NTC', '3 LEDs', '3 transistores', 'Resistencias', 'Pila 9V', 'Protoboard'],
        pasos: [
          'Monta el divisor de voltaje: resistencia fija + termistor.',
          'Conecta 3 transistores con diferentes resistencias de base.',
          'Conecta un LED a cada transistor (azul, verde, rojo).',
          'Prueba con agua helada: ¿se enciende el azul?',
          'Prueba con agua ambiente: ¿se enciende el verde?',
          'Prueba con agua caliente: ¿se enciende el rojo?'
        ],
        mision: 'Tu termómetro debe cambiar de color según la temperatura. ¡Calibra para que azul sea menos de 15°C, verde 15-30°C, y rojo más de 30°C!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas06-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 2 - PROYECTO 3
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas06-t2-p3',
      titulo: 'Radio de galena (detector de cristal)',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.6.2.1',
      tiempoMin: 45,
      presupuestoEstimado: '$10 (audífono + cristal)',
      objetivo: 'Construir una radio simple sin electricidad que recepcione señales de radio AM usando un cristal detector y un audífono.',

      introduccion: `Antes de la electricidad en las casas, las personas escuchaban radio con "radios de galena" que no necesitaban pilas. Usaban un cristal especial (galena) que detectaba señales de radio. Hoy construirás tu propia radio que funciona sin electricidad.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'La radio de galena fue inventada en 1906 y fue muy popular hasta los años 1920. Los soldados en la Primera Guerra Mundial las usaban porque no necesitaban baterías y eran fáciles de esconder.'
      },
      paraQueSirve: `• Aprender sobre ondas de radio y recepción.
• Construir un dispositivo que funciona sin electricidad.
• Entender la historia de las comunicaciones.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Qué es una Radio de Galena?',
            contenido: `<p>Una radio de galena es un <strong>receptor de radio simple</strong> que no necesita electricidad:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Antena:</strong> Captura las ondas de radio del aire.</li>
                <li><strong>Bobina sintonizadora:</strong> Selecciona la estación (frecuencia).</li>
                <li><strong>Cristal detector:</strong> Convierte la señal de radio en sonido.</li>
                <li><strong>Audífono:</strong> Transforma la señal eléctrica en sonido audible.</li>
              </ul>
              <p><strong>Magia:</strong> ¡Toda la energía viene de las ondas de radio! No necesita pila.</p>`
          },
          {
            titulo: '3.2 Ondas de Radio AM',
            contenido: `<p>Las estaciones de radio AM emiten ondas electromagnéticas:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Frecuencia:</strong> Cada estación tiene una frecuencia (ej: 980 kHz).</li>
                <li><strong>Amplitud:</strong> La señal de audio "monta" la onda de radio.</li>
                <li><strong>Alcance:</strong> Las ondas AM viajan cientos de kilómetros.</li>
              </ul>
              <p>Tu antena captura estas ondas y la bobina sintoniza la estación.</p>`
          },
          {
            titulo: '3.3 El Cristal Detector',
            contenido: `<p>El cristal de galena (sulfuro de plomo) es un <strong>semiconductor natural</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Función:</strong> Deja pasar corriente en una dirección (como un diodo).</li>
                <li><strong>Alternativa moderna:</strong> Usamos un diodo 1N34A (más fácil de encontrar).</li>
                <li><strong>Resultado:</strong> Convierte la señal de radio en corriente que el audífono puede reproducir.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Sin electricidad', explicacion: 'Funciona solo con ondas de radio.' },
        { titulo: 'Simple', explicacion: 'Pocos componentes.' },
        { titulo: 'Histórica', explicacion: 'Tecnología de 1906.' },
        { titulo: 'Educativa', explicacion: 'Enseña principios de radio.' },
        { titulo: 'Funcional', explicacion: 'Realmente recibe estaciones.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'No necesita pilas', explicacion: 'Energía gratis del aire.' },
          { titulo: 'Fácil de construir', explicacion: 'Componentes simples.' },
          { titulo: 'Histórica', explicacion: 'Conecta con la historia de la radio.' },
          { titulo: 'Educativa', explicacion: 'Enseña electromagnetismo.' }
        ],
        desventajas: [
          { titulo: 'Sonido débil', explicacion: 'Solo se escucha con audífono.' },
          { titulo: 'Pocas estaciones', explicacion: 'Solo AM fuertes cercanas.' },
          { titulo: 'Requiere antena larga', explicacion: 'Mínimo 5 metros de cable.' },
          { titulo: 'Sintonización difícil', explicacion: 'Hay que ajustar la bobina con cuidado.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Radio de Galena vs Radio Moderna',
        columnas: ['Característica', 'Radio de Galena', 'Radio Moderna'],
        filas: [
          ['Energía', 'Ondas de radio', 'Pilas o enchufe'],
          ['Componentes', '4 (antena, bobina, cristal, audífono)', 'Miles (chips, transistores)'],
          ['Estaciones', '1-2 AM fuertes', 'Cientos (AM, FM, digital)'],
          ['Volumen', 'Solo audífono', 'Altavoces potentes'],
          ['Costo', '$10', '$20-200']
        ]
      },
      videos: [
        { titulo: 'Radio de Galena Explicada', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '07:15' },
        { titulo: 'Construye tu Radio sin Electricidad', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '09:30' },
        { titulo: 'Historia de la Radio', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:45' }
      ],

      materiales: [
        '1 audífono de alta impedancia (800Ω o más, de teléfono viejo)',
        '1 diodo detector 1N34A (o cristal de galena)',
        '1 metro de alambre de cobre esmaltado (calibre 22-26)',
        '1 tubo de cartón (de papel higiénico, para bobina)',
        '10 metros de cable largo (para antena)',
        '1 cable a tierra (puede ser tubería de agua)',
        '1 clip de papel (para sintonizar)',
        'Cinta adhesiva',
        'Lija (para pelar alambre)',
        'Tijeras'
      ],
      diseno: 'assets/img/robotica/bas-06/p3-radio-galena.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar la radio modelo y verificar que reciba al menos 1 estación AM local.',
          '📦 PREPARAR KITS: Armar 5 kits con audífono, diodo, alambre, tubo de cartón, cable largo.',
          '📻 ANTENA: Preparar cables de antena de 10 metros (pueden ser cables de teléfono viejos).',
          '🔧 BOBINAS PRE-ENROLLADAS: Enrollar 60-80 vueltas en tubos de cartón (1 por estudiante).',
          '📋 IMPRIMIR: Diagrama de radio de galena y mapa de estaciones AM locales.',
          '⚠️ SEGURIDAD: La antena debe estar LEJOS de cables eléctricos. NO usar cerca de enchufes.',
          '🔍 AUDÍFONOS: Conseguir audífonos viejos de teléfono (alta impedancia). Los audífonos modernos NO funcionan.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra una radio de galena histórica (foto). Pregunta: "¿Cómo creen que funciona sin pilas ni enchufe?"',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra: antena (captura ondas) → bobina (sintoniza) → diodo (detecta) → audífono (suena). Explica que la energía viene de las ondas de radio.',
          '⏱️ 10 min · PASO 1 - PREPARAR BOBINA: Cada estudiante enrolla 60-80 vueltas de alambre de cobre en el tubo de cartón. Deja 20 cm libres en cada extremo. Pela los extremos con lija.',
          '⏱️ 10 min · PASO 2 - CONECTAR CIRCUITO: Conecta antena (cable largo) a un extremo de la bobina. Conecta diodo entre el otro extremo de la bobina y el audífono. Conecta tierra al otro lado del audífono.',
          '⏱️ 5 min · PASO 3 - SINTONIZAR: Desliza el clip a lo largo de la bobina (cambia el número de vueltas). Escucha en el audífono. ¿Encuentras una estación?',
          '⏱️ 5 min · CIERRE: Competencia: ¿quién encuentra más estaciones? Reflexión: "¿Por qué las radios modernas son tan diferentes?" "¿Qué ventajas tenía la radio de galena?"'
        ],
        erroresComunes: [
          '❌ Audífono de baja impedancia: No funciona. Solución: usar audífono de 800Ω o más (de teléfono viejo).',
          '❌ Antena muy corta: No recibe señal. Solución: mínimo 5 metros, ideal 10 metros.',
          '❌ Sin tierra: Señal débil. Solución: conectar a tubería de agua o clavo en tierra.',
          '❌ Bobina con pocas vueltas: No sintoniza bien. Solución: 60-80 vueltas mínimo.',
          '❌ Diodo al revés: No detecta. Solución: invertir el diodo (tiene polaridad).',
          '❌ Alambre de bobina sin pelar: No hay contacto. Solución: lijar bien los extremos.',
          '❌ Estaciones lejanas: No se reciben. Solución: buscar estaciones AM locales fuertes.',
          '❌ Interferencias: Ruido eléctrico. Solución: alejar de computadoras y luces fluorescentes.'
        ],
        evaluacion: 'Rúbrica (5 puntos): La radio recibe al menos 1 estación (3 pts), el estudiante explica cómo funciona (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Radio de galena: construyo una radio que funciona sin electricidad.',
        diseno: 'assets/img/robotica/bas-06/p3-radio-galena.png',
        materiales: ['Audífono', 'Diodo 1N34A', 'Alambre de cobre', 'Tubo de cartón', 'Cable largo (antena)'],
        pasos: [
          'Enrolla 60-80 vueltas de alambre en el tubo de cartón (bobina).',
          'Conecta la antena (cable largo) a un extremo de la bobina.',
          'Conecta el diodo entre la bobina y el audífono.',
          'Conecta la tierra (cable a tubería) al otro lado del audífono.',
          'Desliza el clip por la bobina para sintonizar.',
          'Escucha: ¿encuentras una estación de radio?'
        ],
        mision: 'Tu radio debe recibir al menos 1 estación de radio AM. ¡Intenta encontrar 2 o más estaciones moviendo el clip!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas06-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 2 - PROYECTO 4
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas06-t2-p4',
      titulo: 'Juego de habilidad eléctrica',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.6.2.2',
      tiempoMin: 45,
      presupuestoEstimado: '$5 (alambre + buzzer)',
      objetivo: 'Construir un juego de habilidad donde un aro metálico debe recorrer un alambre sin tocarlo, activando un buzzer si hay contacto.',

      introduccion: `Los juegos de habilidad eléctrica son clásicos en ferias y museos de ciencia. Consisten en un alambre con forma de recorrido y un aro metálico que debes mover sin tocar el alambre. Si lo tocas, ¡suena una alarma! Hoy construirás el tuyo.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El juego de habilidad eléctrica más famoso se llama "Steady Hand Game" y fue inventado en los años 1950. Se usa en museos de ciencia para enseñar sobre circuitos eléctricos.'
      },
      paraQueSirve: `• Aprender sobre circuitos abiertos y cerrados.
• Desarrollar coordinación motriz fina.
• Construir un juego divertido y educativo.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 Circuito Abierto vs Cerrado',
            contenido: `<p>El juego funciona con un <strong>circuito abierto</strong> que se cierra al tocar:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Circuito abierto:</strong> El aro NO toca el alambre. No hay corriente. Silencio.</li>
                <li><strong>Circuito cerrado:</strong> El aro TOCA el alambre. Hay corriente. ¡Suena el buzzer!</li>
              </ul>
              <p><strong>Analogía:</strong> Como un puente levadizo. Cuando está levantado (abierto), no pasan autos. Cuando baja (cerrado), pasan.</p>`
          },
          {
            titulo: '4.2 Diseño del Recorrido',
            contenido: `<p>El alambre debe tener una forma desafiante:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Curvas:</strong> Difíciles de navegar.</li>
                <li><strong>Estrechamientos:</strong> Requieren precisión.</li>
                <li><strong>Loopings:</strong> Desafíos avanzados.</li>
              </ul>
              <p>Puedes usar alambre grueso (calibre 12-14) que mantenga la forma.</p>`
          },
          {
            titulo: '4.3 El Aro y el Mango',
            contenido: `<p>El aro debe ser:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Metal:</strong> Para conducir electricidad.</li>
                <li><strong>Diámetro pequeño:</strong> 2-3 cm (difícil pero posible).</li>
                <li><strong>Con mango aislado:</strong> Madera o plástico para no recibir shock.</li>
              </ul>
              <p><strong>Seguridad:</strong> Usamos solo 9V, no hay riesgo de shock eléctrico.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Interactivo', explicacion: 'Requiere habilidad manual.' },
        { titulo: 'Divertido', explicacion: 'Es un juego competitivo.' },
        { titulo: 'Educativo', explicacion: 'Enseña circuitos eléctricos.' },
        { titulo: 'Reutilizable', explicacion: 'Se puede jugar muchas veces.' },
        { titulo: 'Personalizable', explicacion: 'Puedes cambiar la forma del recorrido.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Entretenido', explicacion: 'Diversión garantizada.' },
          { titulo: 'Económico', explicacion: 'Menos de $10 en materiales.' },
          { titulo: 'Educativo', explicacion: 'Enseña electricidad.' },
          { titulo: 'Competitivo', explicacion: 'Puedes hacer torneos.' }
        ],
        desventajas: [
          { titulo: 'Requiere precisión', explicacion: 'Difícil para niños pequeños.' },
          { titulo: 'Alambre se dobla', explicacion: 'Si lo tocas mucho, se deforma.' },
          { titulo: 'Buzzer molesto', explicacion: 'Suena fuerte al fallar.' },
          { titulo: 'No es muy duradero', explicacion: 'El alambre se desgasta.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Juego de Habilidad vs Videojuego',
        columnas: ['Característica', 'Juego Eléctrico', 'Videojuego'],
        filas: [
          ['Interacción', 'Física (movimiento real)', 'Digital (control)'],
          ['Habilidad', 'Motricidad fina', 'Reflejos y estrategia'],
          ['Costo', '$10', '$50-200 (consola)'],
          ['Electricidad', 'Sí (9V)', 'Sí (batería o enchufe)'],
          ['Social', 'Multijugador físico', 'Multijugador virtual']
        ]
      },
      videos: [
        { titulo: 'Juego de Habilidad Eléctrico Casero', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '06:45' },
        { titulo: 'Circuitos Abiertos y Cerrados', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '05:20' },
        { titulo: 'Juegos de Feria con Electricidad', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '04:50' }
      ],

      materiales: [
        '2 metros de alambre grueso de cobre (calibre 12-14, rígido)',
        '1 aro metálico pequeño (2-3 cm de diámetro, de llavero)',
        '1 buzzer activo 3-5V',
        '1 pila de 9V con conector snap',
        '1 mango de madera o plástico (para el aro)',
        '1 base de madera o cartón grueso (30x20 cm)',
        'Cables con cocodrilo',
        'Cinta aislante',
        'Alicate (para doblar alambre, uso del docente)',
        'Tornillos pequeños (para fijar alambre a la base)'
      ],
      diseno: 'assets/img/robotica/bas-06/p4-juego-habilidad.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el juego modelo y verificar que el buzzer suene al tocar.',
          '📦 PREPARAR KITS: Armar 5 kits con alambre grueso, aro, buzzer, pila 9V, base.',
          '🔧 ALAMBRE PRE-DOBLADO: Preparar recorridos simples en forma de "S" o espiral (1 por estudiante).',
          '📋 IMPRIMIR: Diagrama de circuito y reglas del juego.',
          '⚠️ SEGURIDAD: El alambre grueso tiene bordes filosos al cortarlo. Usar guantes. El alicate es solo para el docente.',
          '🎯 RECORRIDOS: Tener 3 niveles de dificultad: fácil (curvas suaves), medio (estrechamientos), difícil (loopings).',
          '🏆 PREMIOS: Preparar pequeños premios para el ganador del torneo.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra el juego funcionando. Intenta pasar el aro sin tocar. Pregunta: "¿Por qué suena cuando toco? ¿Qué hay adentro?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra el circuito: pila → alambre del recorrido → (aire) → aro → buzzer → pila. Explica que al tocar, se cierra el circuito.',
          '⏱️ 10 min · PASO 1 - PREPARAR BASE: Cada estudiante toma su base de madera/cartón. Fija el alambre del recorrido con tornillos o cinta (formando curvas).',
          '⏱️ 10 min · PASO 2 - CONECTAR CIRCUITO: Conecta cable del (+) de la pila al inicio del alambre. Conecta el otro extremo del alambre a un terminal del buzzer. Conecta el otro terminal del buzzer al (-) de la pila.',
          '⏱️ 10 min · PASO 3 - PREPARAR ARO: Ata el aro metálico al mango de madera con cable. Conecta un cable del aro al otro extremo del circuito (que falta para cerrar).',
          '⏱️ 5 min · PASO 4 - PROBAR: Pasa el aro por el recorrido sin tocar. ¿Suena el buzzer cuando tocas? ¡Funciona! Practica.',
          '⏱️ 5 min · CIERRE: Torneo: ¿quién completa el recorrido más rápido sin tocar? Reflexión: "¿Cómo se relaciona esto con los circuitos de tu casa?"'
        ],
        erroresComunes: [
          '❌ Alambre del recorrido muy delgado: Se dobla fácil. Solución: usar calibre 12-14 (grueso).',
          '❌ Aro muy grande: Pasa sin tocar. Solución: usar aro de 2-3 cm de diámetro.',
          '❌ Buzzer no suena: Circuito abierto. Solución: verificar todas las conexiones.',
          '❌ Buzzer siempre suena: Cortocircuito. Solución: verificar que el aro NO toque el alambre cuando no debe.',
          '❌ Mango del aro conductor: Recibes shock leve. Solución: usar mango de madera o plástico.',
          '❌ Recorrido muy fácil: No es divertido. Solución: hacer curvas cerradas y estrechamientos.',
          '❌ Pila agotada: Buzzer débil. Solución: usar pila nueva de 9V.',
          '❌ Alambre mal fijado: Se mueve al tocar. Solución: asegurar bien con tornillos o cinta fuerte.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El juego funciona (buzzer suena al tocar) (3 pts), el estudiante completa el recorrido sin tocar (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Juego de habilidad eléctrica: construyo un juego donde no debo tocar el alambre.',
        diseno: 'assets/img/robotica/bas-06/p4-juego-habilidad.png',
        materiales: ['Alambre grueso', 'Aro metálico', 'Buzzer', 'Pila 9V', 'Mango', 'Base'],
        pasos: [
          'Fija el alambre en la base formando curvas (el recorrido).',
          'Conecta: pila (+) → alambre → buzzer → pila (-).',
          'Ata el aro al mango con cable.',
          'Conecta el aro al circuito (para cerrarlo al tocar).',
          'Pasa el aro por el recorrido sin tocar.',
          '¡Si tocas, suena el buzzer!'
        ],
        mision: 'Completa el recorrido sin que suene el buzzer. ¡Intenta hacerlo en menos de 30 segundos! ¿Puedes hacer un recorrido más difícil para tus compañeros?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas06-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 3 - PROYECTO 5
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas06-t3-p5',
      titulo: 'Ascensor hidráulico con jeringas',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.6.3.1',
      tiempoMin: 45,
      presupuestoEstimado: '$5 (jeringas + manguera)',
      objetivo: 'Construir un ascensor hidráulico usando 2 jeringas conectadas por una manguera, comprendiendo el principio de Pascal y la multiplicación de fuerza.',

      introduccion: `Los ascensores, grúas y frenos de autos usan hidráulica: líquido a presión que multiplica la fuerza. Hoy construirás un ascensor que puede levantar 10 veces más peso del que tú aplicas, usando solo jeringas y agua.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El ascensor hidráulico más alto del mundo está en el Gateway Arch de St. Louis (EE.UU.) y sube 192 metros. Usa el mismo principio que tu ascensor de jeringas, ¡pero con aceite a 2000 PSI!'
      },
      paraQueSirve: `• Entender el principio de Pascal (hidráulica).
• Construir un mecanismo que multiplica la fuerza.
• Aprender cómo funcionan ascensores y grúas reales.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 Principio de Pascal',
            contenido: `<p>Blaise Pascal descubrió en 1653 que:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>"La presión en un líquido se transmite igual en todas direcciones."</strong></li>
                <li><strong>Ejemplo:</strong> Si empujas una jeringa pequeña con 1 kg de fuerza, una jeringa grande recibe 10 kg de fuerza.</li>
                <li><strong>Fórmula:</strong> Fuerza grande = Fuerza pequeña × (Área grande ÷ Área pequeña).</li>
              </ul>
              <p><strong>Aplicación:</strong> Frenos de auto, ascensores, excavadoras, gatos hidráulicos.</p>`
          },
          {
            titulo: '5.2 Componentes del Sistema Hidráulico',
            contenido: `<p>Tu ascensor tendrá:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Jeringa pequeña (maestra):</strong> La que empujas con la mano.</li>
                <li><strong>Jeringa grande (esclava):</strong> La que levanta el peso.</li>
                <li><strong>Manguera:</strong> Conecta ambas jeringas.</li>
                <li><strong>Líquido:</strong> Agua con colorante (para ver el flujo).</li>
                <li><strong>Plataforma:</strong> Donde se coloca el peso.</li>
              </ul>`
          },
          {
            titulo: '5.3 Multiplicación de Fuerza',
            contenido: `<p>Ejemplo con jeringas de diferente tamaño:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Jeringa pequeña:</strong> 10 ml de capacidad.</li>
                <li><strong>Jeringa grande:</strong> 50 ml de capacidad.</li>
                <li><strong>Relación:</strong> 50 ÷ 10 = 5 veces más fuerza.</li>
                <li><strong>Resultado:</strong> Si empujas con 1 kg, la jeringa grande levanta 5 kg.</li>
              </ul>
              <p><strong>Trade-off:</strong> La jeringa grande se mueve menos distancia (5 veces menos).</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Multiplica fuerza', explicacion: 'Levanta más peso del que aplicas.' },
        { titulo: 'Movimiento suave', explicacion: 'El líquido amortigua.' },
        { titulo: 'Control preciso', explicacion: 'Puedes levantar poco a poco.' },
        { titulo: 'Económico', explicacion: 'Jeringas y manguera son baratas.' },
        { titulo: 'Educativo', explicacion: 'Enseña hidráulica y Pascal.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Levanta mucho peso', explicacion: 'Con poca fuerza.' },
          { titulo: 'Movimiento controlado', explicacion: 'No se cae de golpe.' },
          { titulo: 'Simple', explicacion: 'Pocas piezas.' },
          { titulo: 'Seguro', explicacion: 'No usa electricidad.' }
        ],
        desventajas: [
          { titulo: 'Lento', explicacion: 'El líquido fluye despacio.' },
          { titulo: 'Fugas', explicacion: 'Si hay burbujas o sellos malos, pierde fuerza.' },
          { titulo: 'Carrera limitada', explicacion: 'Solo sube lo que permite la jeringa.' },
          { titulo: 'Requiere líquido', explicacion: 'Si se derrama, hay que rellenar.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Hidráulica vs Neumática vs Eléctrica',
        columnas: ['Sistema', 'Fluido', 'Fuerza', 'Velocidad', 'Uso'],
        filas: [
          ['Hidráulica (tu proyecto)', 'Líquido (agua/aceite)', 'Muy alta', 'Media', 'Ascensores, frenos'],
          ['Neumática', 'Gas (aire comprimido)', 'Media', 'Alta', 'Fábricas, herramientas'],
          ['Eléctrica', 'Electricidad', 'Variable', 'Muy alta', 'Robots, electrodomésticos'],
          ['Manual', 'Tu fuerza', 'Baja', 'Baja', 'Herramientas simples']
        ]
      },
      videos: [
        { titulo: 'Principio de Pascal Explicado', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '06:20' },
        { titulo: 'Ascensor Hidráulico Casero', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '07:45' },
        { titulo: 'Cómo Funcionan los Frenos de Auto', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '05:30' }
      ],

      materiales: [
        '1 jeringa grande de 50 ml (sin aguja)',
        '1 jeringa pequeña de 10 ml (sin aguja)',
        '1 metro de manguera plástica transparente (diámetro interno 4-5 mm)',
        'Agua con colorante azul (para ver el flujo)',
        '2 tapones para jeringas (o silicón para sellar)',
        'Cartón grueso o madera pequeña (para plataforma del ascensor)',
        'Palitos de helado (para estructura)',
        'Cinta adhesiva fuerte',
        'Silicón frío (para sellar conexiones)',
        'Pesos para probar (monedas, tuercas, borradores)',
        'Tijeras',
        'Regla'
      ],
      diseno: 'assets/img/robotica/bas-06/p5-ascensor-hidraulico.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el ascensor modelo y verificar que levante al menos 500g.',
          '📦 PREPARAR KITS: Armar 5 kits con jeringas, manguera, cartón, palitos, silicón.',
          '💧 AGUA CON COLORANTE: Preparar agua azul en recipientes pequeños (1 por estudiante).',
          '🔧 JERINGAS SIN AGUJA: Verificar que todas las jeringas NO tengan aguja (seguridad).',
          '📋 IMPRIMIR: Diagrama de ascensor hidráulico y tabla de multiplicación de fuerza.',
          '⚠️ SEGURIDAD: Las jeringas son para uso médico reciclado. NO usar agujas. Silicón frío, no caliente.',
          '⚖️ PESOS: Tener monedas, tuercas y objetos de diferentes pesos para probar.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra un video de excavadora hidráulica levantando tierra. Pregunta: "¿Cómo levanta tanto peso con tan poca fuerza?"',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra el principio de Pascal: jeringa pequeña → manguera → jeringa grande. Explica la multiplicación de fuerza.',
          '⏱️ 10 min · PASO 1 - PREPARAR JERINGAS: Llena ambas jeringas con agua con colorante (sin burbujas). Conecta la manguera a ambas jeringas. Sella con silicón si es necesario.',
          '⏱️ 10 min · PASO 2 - CONSTRUIR ESTRUCTURA: Arma una torre con palitos de helado y cartón. La jeringa grande va en la base, la plataforma encima.',
          '⏱️ 10 min · PASO 3 - MONTAR ASCENSOR: Coloca la jeringa grande vertical en la base. Conecta la plataforma arriba. La jeringa pequeña queda al lado (la que empujas).',
          '⏱️ 5 min · PASO 4 - PROBAR: Empuja la jeringa pequeña. ¿Sube la plataforma? Coloca pesos. ¿Cuánto puede levantar?',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué ascensor levanta más peso? Calcula la multiplicación de fuerza. Reflexión: "¿Dónde más se usa hidráulica?"'
        ],
        erroresComunes: [
          '❌ Burbujas en la manguera: El ascensor no sube bien. Solución: llenar completamente con agua, sin aire.',
          '❌ Manguera muy larga: Pierde presión. Solución: máximo 1 metro.',
          '❌ Jeringas de igual tamaño: No hay multiplicación de fuerza. Solución: usar 10 ml y 50 ml.',
          '❌ Fugas en conexiones: Se sale el agua. Solución: sellar bien con silicón.',
          '❌ Plataforma inestable: Se cae el peso. Solución: hacer base ancha y estable.',
          '❌ Jeringa grande muy pesada: No sube. Solución: usar plataforma ligera (cartón delgado).',
          '❌ Agua sin colorante: No se ve el flujo. Solución: agregar colorante azul o rojo.',
          '❌ Estructura débil: Se dobla con el peso. Solución: reforzar con más palitos.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El ascensor levanta al menos 200g (3 pts), el estudiante calcula la multiplicación de fuerza (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Ascensor hidráulico: levanto peso con la fuerza del agua.',
        diseno: 'assets/img/robotica/bas-06/p5-ascensor-hidraulico.png',
        materiales: ['Jeringa 50 ml', 'Jeringa 10 ml', 'Manguera', 'Agua con colorante', 'Cartón', 'Palitos'],
        pasos: [
          'Llena las jeringas con agua azul (sin burbujas).',
          'Conecta las jeringas con la manguera.',
          'Arma la torre con palitos y cartón.',
          'Coloca la jeringa grande en la base con la plataforma arriba.',
          'Empuja la jeringa pequeña: ¿sube la plataforma?',
          'Coloca pesos: ¿cuánto puede levantar?'
        ],
        mision: 'Tu ascensor debe levantar al menos 5 monedas. ¿Cuántas veces más fuerza tiene la jeringa grande comparada con la pequeña?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas06-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 3 - PROYECTO 6
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas06-t3-p6',
      titulo: 'Piano electrónico con vasos de agua',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.6.3.2',
      tiempoMin: 45,
      presupuestoEstimado: '$4 (vasos + cables)',
      objetivo: 'Construir un piano electrónico usando vasos con agua que conducen electricidad, comprendiendo la conductividad y las notas musicales.',

      introduccion: `¿Sabías que el agua conduce electricidad? Puedes usar vasos con diferentes niveles de agua como teclas de un piano. Cada vaso produce una nota diferente. Hoy construirás tu propio instrumento musical electrónico.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Benjamin Franklin inventó el "armonio de vasos" en 1761, frotando copas de cristal con los dedos mojados. Mozart y Beethoven compusieron música para este instrumento.'
      },
      paraQueSirve: `• Aprender sobre conductividad eléctrica.
• Entender cómo el agua afecta el sonido.
• Construir un instrumento musical funcional.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 Conductividad del Agua',
            contenido: `<p>El agua pura NO conduce electricidad, pero el agua con sales SÍ:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Agua destilada:</strong> No conduce (no tiene sales).</li>
                <li><strong>Agua de la llave:</strong> Conduce poco (tiene algunas sales).</li>
                <li><strong>Agua con sal:</strong> Conduce mucho (muchas sales).</li>
              </ul>
              <p><strong>Para nuestro piano:</strong> Usamos agua con sal para que conduzca bien.</p>`
          },
          {
            titulo: '6.2 Cómo Funciona el Piano',
            contenido: `<p>Cada vaso es una "tecla" que cierra un circuito:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>2 cables en cada vaso:</strong> Uno al buzzer, otro a la pila.</li>
                <li><strong>Agua con sal:</strong> Conduce electricidad entre los cables.</li>
                <li><strong>Buzzer:</strong> Suena cuando el circuito se cierra.</li>
                <li><strong>Diferentes niveles de agua:</strong> Cambian la resistencia y el tono.</li>
              </ul>`
          },
          {
            titulo: '6.3 Notas Musicales',
            contenido: `<p>Las notas musicales tienen frecuencias específicas:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Do (C):</strong> 261 Hz</li>
                <li><strong>Re (D):</strong> 293 Hz</li>
                <li><strong>Mi (E):</strong> 329 Hz</li>
                <li><strong>Fa (F):</strong> 349 Hz</li>
                <li><strong>Sol (G):</strong> 392 Hz</li>
                <li><strong>La (A):</strong> 440 Hz</li>
                <li><strong>Si (B):</strong> 493 Hz</li>
              </ul>
              <p>Con 7 vasos puedes hacer una escala musical completa.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Musical', explicacion: 'Produce notas reales.' },
        { titulo: 'Interactivo', explicacion: 'Tocas con los dedos.' },
        { titulo: 'Económico', explicacion: 'Vasos y agua.' },
        { titulo: 'Educativo', explicacion: 'Enseña electricidad y música.' },
        { titulo: 'Personalizable', explicacion: 'Puedes cambiar las notas.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Fácil de construir', explicacion: 'Materiales caseros.' },
          { titulo: 'Divertido', explicacion: 'Puedes tocar canciones.' },
          { titulo: 'Educativo', explicacion: 'Enseña conductividad.' },
          { titulo: 'Seguro', explicacion: 'Solo 9V, sin riesgo.' }
        ],
        desventajas: [
          { titulo: 'Sonido simple', explicacion: 'Solo buzzer, no es muy musical.' },
          { titulo: 'Agua se evapora', explicacion: 'Hay que rellenar.' },
          { titulo: 'Cables se mojan', explicacion: 'Pueden oxidarse.' },
          { titulo: 'No es muy preciso', explicacion: 'Las notas no son perfectas.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Mi Piano vs Piano Real',
        columnas: ['Característica', 'Mi Piano de Vasos', 'Piano Real'],
        filas: [
          ['Teclas', '7 vasos', '88 teclas'],
          ['Sonido', 'Buzzer electrónico', 'Cuerdas y martillos'],
          ['Costo', '$4', '$500-100,000'],
          ['Portabilidad', 'Muy portable', 'Fijo'],
          ['Notas', '1 octava', '7+ octavas']
        ]
      },
      videos: [
        { titulo: 'Piano con Vasos de Agua', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:45' },
        { titulo: 'Conductividad Eléctrica del Agua', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:30' },
        { titulo: 'Notas Musicales y Frecuencias', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:15' }
      ],

      materiales: [
        '7 vasos transparentes (de plástico o vidrio)',
        '1 buzzer activo 3-5V (o altavoz pequeño)',
        '1 pila de 9V con conector snap',
        '8 cables con cocodrilo (diferentes colores)',
        'Sal de mesa (para hacer el agua conductora)',
        'Agua',
        'Colorante alimentario (opcional, para ver niveles)',
        '1 base de cartón (para organizar los vasos)',
        'Cinta adhesiva',
        'Marcador (para etiquetar notas)',
        'Jeringa o taza medidora (para niveles precisos)'
      ],
      diseno: 'assets/img/robotica/bas-06/p6-piano-vasos.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el piano modelo y verificar que cada vaso produzca una nota diferente.',
          '📦 PREPARAR KITS: Armar 5 kits con 7 vasos, buzzer, pila 9V, cables, sal.',
          '💧 AGUA CON SAL: Preparar agua con sal (1 cucharada por vaso) y colorante (opcional).',
          '📋 IMPRIMIR: Diagrama de circuito y tabla de notas musicales.',
          '🎵 CANCIONES: Preparar partituras simples (Cumpleaños feliz, Estrellita) para tocar.',
          '⚠️ SEGURIDAD: No usar vasos de vidrio si hay niños muy inquietos (mejor plástico). Cables con cocodrilo para evitar cortos.',
          '🔊 BUZZER: Tener buzzers de repuesto (se queman si conectan al revés).'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Toca "Cumpleaños feliz" en el piano de vasos. Pregunta: "¿Cómo creen que funciona? ¿Los vasos tienen electricidad?"',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra: pila → cable → vaso (agua con sal) → cable → buzzer → pila. Explica que el agua conduce y cierra el circuito.',
          '⏱️ 10 min · PASO 1 - PREPARAR VASOS: Llena 7 vasos con diferentes niveles de agua con sal (usar jeringa para precisión): vaso 1 = 50 ml, vaso 2 = 100 ml, etc.',
          '⏱️ 10 min · PASO 2 - CONECTAR CIRCUITO: Conecta un cable del (+) de la pila a un electrodo en cada vaso (alambre o clavo). Conecta el otro electrodo de cada vaso al buzzer. Conecta el buzzer al (-) de la pila.',
          '⏱️ 5 min · PASO 3 - PROBAR NOTAS: Toca cada vaso con el dedo mojado. ¿Suena diferente? Ajusta niveles de agua para afinar.',
          '⏱️ 5 min · PASO 4 - TOCAR CANCIÓN: Practica "Cumpleaños feliz" o "Estrellita". Competencia: ¿quién toca mejor?',
          '⏱️ 5 min · CIERRE: Reflexión: "¿Por qué diferentes niveles de agua producen diferentes notas?" "¿Qué otros líquidos conducen electricidad?"'
        ],
        erroresComunes: [
          '❌ Agua sin sal: No conduce bien. Solución: agregar más sal (1 cucharada por vaso).',
          '❌ Cables mal conectados: No suena. Solución: verificar que los cocodrilos agarren bien.',
          '❌ Buzzer al revés: No suena o suena débil. Solución: invertir polaridad.',
          '❌ Vasos muy juntos: Se tocan entre sí. Solución: separar 2-3 cm.',
          '❌ Niveles de agua muy similares: Las notas suenan igual. Solución: usar diferencias de 50 ml.',
          '❌ Dedos secos: No conducen bien. Solución: mojar los dedos en agua con sal.',
          '❌ Pila agotada: Buzzer débil. Solución: usar pila nueva de 9V.',
          '❌ Cables se oxidan: Mal contacto. Solución: usar cables con cocodrilo dorados.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El piano produce 7 notas diferentes (3 pts), el estudiante toca una canción simple (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Piano electrónico: construyo un instrumento musical con vasos de agua.',
        diseno: 'assets/img/robotica/bas-06/p6-piano-vasos.png',
        materiales: ['7 vasos', 'Buzzer', 'Pila 9V', '8 cables', 'Sal', 'Agua'],
        pasos: [
          'Llena 7 vasos con diferentes niveles de agua con sal.',
          'Conecta un cable de la pila a cada vaso.',
          'Conecta otro cable de cada vaso al buzzer.',
          'Conecta el buzzer al otro polo de la pila.',
          'Toca cada vaso con el dedo mojado.',
          '¡Ajusta los niveles hasta tener 7 notas diferentes!'
        ],
        mision: 'Tu piano debe tener 7 notas diferentes. ¡Aprende a tocar "Cumpleaños feliz" o "Estrellita"! ¿Puedes tocar otra canción?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas06-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_06 = robotica_bas_06;