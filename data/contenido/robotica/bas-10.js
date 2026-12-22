// ============================================================
// 🤖 ROBÓTICA — 10mo EGB (bas-10) — Formato MIXTO
// Teoría académica + Proyecto práctico
// 2 proyectos por trimestre (6 al año)
// Edad: 15-16 años — Nivel pre-universitario
// Temas 100% NUEVOS (sin repetición con grados anteriores)
// ============================================================

export const robotica_bas_10 = {
  nivel: 'bas-10',
  modulo: 'robotica',
  etiqueta: '10mo EGB',
  proyectos: [

    // ==================== TRIMESTRE 1 ====================
    {
      id: 'rob-bas10-t1-p1',
      titulo: 'Prótesis biónicas con sensores mioeléctricos',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.10.1.1',
      tiempoMin: 45,
      objetivo: 'Comprender cómo funcionan las prótesis biónicas controladas por señales musculares y construir una mano robótica simple con servos.',

      introduccion: `Las prótesis biónicas son manos o brazos robóticos controlados por las señales eléctricas de los músculos del usuario (señales EMG). Cuando piensas en "cerrar la mano", tus músculos generan una pequeña corriente que los sensores detectan y convierten en movimiento. Hoy construirás una mano robótica controlada por un sensor de flexión.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'La prótesis biónica más avanzada del mundo, la "Luke Arm" de DEKA, tiene 10 motores y puede realizar 10 movimientos diferentes. Cuesta $100,000 y fue desarrollada con fondos de DARPA (agencia de defensa de EE.UU.).'
      },
      paraQueSirve: `• Entender cómo las señales musculares controlan robots.
• Construir una mano robótica articulada.
• Conocer aplicaciones médicas de la robótica.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 Señales Mioeléctricas (EMG)',
            contenido: `<p>Cuando contraes un músculo, las fibras musculares generan <strong>pequeñas corrientes eléctricas</strong> (0.001-0.01 voltios):</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Electrodos:</strong> Se colocan sobre la piel para detectar estas señales.</li>
                <li><strong>Amplificador:</strong> Aumenta la señal 1000x para que sea usable.</li>
                <li><strong>Filtro:</strong> Elimina ruido eléctrico del ambiente.</li>
                <li><strong>Microcontrolador:</strong> Interpreta la señal y mueve el motor.</li>
              </ul>`
          },
          {
            titulo: '1.2 Componentes de una Prótesis Biónica',
            contenido: `<p>Partes esenciales:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Sensores EMG:</strong> Detectan la intención del usuario.</li>
                <li><strong>Actuadores:</strong> Motores que mueven los dedos.</li>
                <li><strong>Sensor de fuerza:</strong> Evita aplastar objetos frágiles.</li>
                <li><strong>Batería:</strong> Alimenta todo el sistema.</li>
                <li><strong>Socket:</strong> Se adapta al muñón del usuario.</li>
              </ul>`
          },
          {
            titulo: '1.3 Construcción de Mano Robótica',
            contenido: `<p>Vamos a construir una mano simple:</p>
              <ol style="padding-left: 1.5rem;">
                <li>3 dedos articulados con servomotores.</li>
                <li>Sensor de flexión (flex sensor) como "músculo".</li>
                <li>Arduino como cerebro.</li>
                <li>Cuando doblas el sensor → los dedos se cierran.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Control intuitivo', explicacion: 'Se mueve con la intención del usuario.' },
        { titulo: 'Retroalimentación háptica', explicacion: 'Algunas devuelven sensación de tacto.' },
        { titulo: 'Múltiples grados de libertad', explicacion: 'Cada dedo se mueve independientemente.' },
        { titulo: 'Ligera', explicacion: 'Materiales compuestos de carbono.' },
        { titulo: 'Personalizable', explicacion: 'Se adapta a cada usuario.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Restaura funcionalidad', explicacion: 'Permite agarrar objetos, escribir, comer.' },
          { titulo: 'Control natural', explicacion: 'Se siente como parte del cuerpo.' },
          { titulo: 'Mejora calidad de vida', explicacion: 'Independencia para amputados.' },
          { titulo: 'Tecnología en evolución', explicacion: 'Cada año más accesible.' }
        ],
        desventajas: [
          { titulo: 'Costo elevado', explicacion: '$20,000-$100,000.' },
          { titulo: 'Requiere entrenamiento', explicacion: 'Aprender a controlarla toma meses.' },
          { titulo: 'Mantenimiento', explicacion: 'Sensores y motores se desgastan.' },
          { titulo: 'Peso', explicacion: 'Aún son más pesadas que una mano real.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Prótesis de Mano',
        columnas: ['Tipo', 'Control', 'Costo', 'Funcionalidad'],
        filas: [
          ['Mecánica (cable)', 'Movimiento del hombro', '$3,000', 'Básica'],
          ['Mioeléctrica', 'Señales musculares', '$20,000', 'Media'],
          ['Biónica avanzada', 'EMG + IA', '$50,000', 'Alta'],
          ['Osseointegrada', 'Conectada al hueso', '$100,000', 'Muy alta']
        ]
      },
      videos: [
        { titulo: 'Prótesis Biónicas: El Futuro', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Cómo Funciona una Mano Mioeléctrica', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Construye tu Propia Mano Robótica', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Luke Arm: La Prótesis Más Avanzada', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['3 servomotores SG90', '1 Arduino Nano', '3 sensores de flexión (flex sensors)', 'Cartón o impresora 3D para dedos', 'Cables jumper', 'Pila 9V', 'Protoboard', 'Resistencias 10kΩ'],
      diseno: 'assets/img/robotica/bas-10/p1-protesis-bionica.png',
      vistaDocente: {
        preparacion: [
          'Armar una mano robótica modelo funcional para demostrar.',
          'Calibrar los sensores de flexión antes de clase.',
          'Pre-cargar código base en Arduino.',
          'Tener servos de repuesto (se dañan con uso intensivo).',
          'Imprimir plantilla de dedos para cortar en cartón.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de persona con prótesis biónica agarrando un huevo sin romperlo. Pregunta: ¿cómo sabe cuánta fuerza aplicar?',
          '⏱️ 10 min · Explica señales EMG: músculos → electricidad → sensores → motores.',
          '⏱️ 20 min · Los niños arman la mano: 3 dedos con servos, sensores de flexión en la "muñeca".',
          '⏱️ 10 min · Prueban: doblan el sensor → los dedos se cierran. Ajustan sensibilidad.'
        ],
        erroresComunes: [
          '❌ Sensor de flexión mal conectado: no detecta el doblez. Verificar polaridad.',
          '❌ Servos sin alimentación externa: el Arduino no da suficiente corriente. Usar pila 9V.',
          '❌ Dedos muy pesados: los servos no tienen fuerza. Usar cartón delgado o impresión 3D.',
          '❌ Código sin calibración: los dedos no se cierran completamente. Ajustar valores en código.'
        ],
        evaluacion: 'Rúbrica: la mano se cierra al doblar el sensor (3 pts), puede agarrar un objeto ligero (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Prótesis biónica: construyo una mano robótica controlada por sensores de flexión.',
        diseno: 'assets/img/robotica/bas-10/p1-protesis-bionica.png',
        materiales: ['3 servos', 'Arduino', '3 sensores de flexión', 'Cartón', 'Cables', 'Pila 9V'],
        pasos: [
          'Corta 3 dedos de cartón con articulaciones.',
          'Monta un servo en la base de cada dedo.',
          'Conecta los sensores de flexión al Arduino (pines A0, A1, A2).',
          'Carga el código: al doblar el sensor, el servo cierra el dedo.',
          'Prueba: dobla el sensor con tu mano → los dedos se cierran.'
        ],
        mision: 'Haz que tu mano robótica agarre una pelota de papel sin aplastarla. ¡Ajusta la sensibilidad del sensor!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas10-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas10-t1-p2',
      titulo: 'Nanorobots: medicina del futuro',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.10.1.2',
      tiempoMin: 45,
      objetivo: 'Comprender cómo los nanorobots pueden viajar dentro del cuerpo humano para entregar medicamentos o destruir células cancerosas.',

      introduccion: `Los nanorobots son máquinas microscópicas (1-100 nanómetros) que pueden viajar dentro del cuerpo humano. Imagina un robot del tamaño de una bacteria que navega por tus venas, encuentra células cancerosas y las destruye sin dañar el resto del cuerpo. Esto ya no es ciencia ficción: se está investigando activamente.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Un nanómetro es una milmillonésima parte de un metro. Si una pelota de tenis fuera del tamaño de la Tierra, un nanómetro sería del tamaño de la pelota de tenis.'
      },
      paraQueSirve: `• Entender la escala nanométrica y sus aplicaciones.
• Conocer cómo los nanorobots pueden revolucionar la medicina.
• Diseñar un nanorobot conceptual para una tarea específica.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 ¿Qué es la Nanotecnología?',
            contenido: `<p>La nanotecnología manipula materia a escala atómica y molecular (1-100 nm):</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Escala:</strong> Un cabello humano tiene ~80,000 nm de ancho.</li>
                <li><strong>Propiedades únicas:</strong> A esta escala, los materiales se comportan diferente (oro es rojo, plata es azul).</li>
                <li><strong>Aplicaciones:</strong> Medicina, electrónica, energía, materiales.</li>
              </ul>`
          },
          {
            titulo: '2.2 Nanorobots Médicos',
            contenido: `<p>Tipos de nanorobots en desarrollo:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Nanobots de entrega de fármacos:</strong> Llevan medicamentos directamente a células enfermas.</li>
                <li><strong>Nanobots de diagnóstico:</strong> Detectan enfermedades en etapas tempranas.</li>
                <li><strong>Nanobots quirúrgicos:</strong> Realizan cirugías a nivel celular.</li>
                <li><strong>Nanobots de limpieza:</strong> Eliminan placas en arterias.</li>
              </ul>`
          },
          {
            titulo: '2.3 Desafíos de los Nanorobots',
            contenido: `<p>Problemas por resolver:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Energía:</strong> ¿Cómo alimentar un robot tan pequeño? (glucosa, ultrasonido).</li>
                <li><strong>Control:</strong> ¿Cómo dirigirlos dentro del cuerpo? (campos magnéticos, química).</li>
                <li><strong>Seguridad:</strong> ¿Qué pasa si se dañan dentro del cuerpo? (biodegradables).</li>
                <li><strong>Ética:</strong> ¿Quién controla estos robots? ¿Privacidad de datos médicos?</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Tamaño microscópico', explicacion: '1-100 nanómetros (más pequeños que una bacteria).' },
        { titulo: 'Navegación autónoma', explicacion: 'Se mueven por el cuerpo sin control externo.' },
        { titulo: 'Biocompatibles', explicacion: 'No tóxicos para el cuerpo humano.' },
        { titulo: 'Programables', explicacion: 'Se activan bajo condiciones específicas.' },
        { titulo: 'Biodegradables', explicacion: 'Se disuelven después de cumplir su función.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Tratamiento preciso', explicacion: 'Solo atacan células enfermas.' },
          { titulo: 'Sin efectos secundarios', explicacion: 'No dañan tejido sano.' },
          { titulo: 'Diagnóstico temprano', explicacion: 'Detectan cáncer antes que métodos actuales.' },
          { titulo: 'Cirugía no invasiva', explicacion: 'Sin cortes ni anestesia general.' }
        ],
        desventajas: [
          { titulo: 'Tecnología en desarrollo', explicacion: 'Aún no hay nanorobots comerciales.' },
          { titulo: 'Costo elevadísimo', explicacion: 'Investigación cuesta millones.' },
          { titulo: 'Riesgos desconocidos', explicacion: 'Efectos a largo plazo no estudiados.' },
          { titulo: 'Regulación compleja', explicacion: 'Leyes aún no claras para nanomedicina.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Medicina Tradicional vs Nanomedicina',
        columnas: ['Aspecto', 'Medicina Tradicional', 'Nanomedicina'],
        filas: [
          ['Entrega de fármacos', 'Oral o inyección (todo el cuerpo)', 'Directa a células enfermas'],
          ['Efectos secundarios', 'Comunes (náuseas, fatiga)', 'Mínimos'],
          ['Detección de cáncer', 'Cuando hay síntomas', 'En etapas muy tempranas'],
          ['Cirugía', 'Invasiva (cortes)', 'No invasiva (nanobots)'],
          ['Costo', 'Moderado', 'Muy alto (actualmente)']
        ]
      },
      videos: [
        { titulo: 'Nanorobots: El Futuro de la Medicina', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Cómo Funcionan los Nanobots', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Nanotecnología contra el Cáncer', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Viaje Fantástico: Nanobots en el Cuerpo', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a simulador web de nanorobots', 'Proyector', 'Guía de diseño de nanobots', 'Imágenes de células cancerosas'],
      diseno: 'assets/img/robotica/bas-10/p2-nanorobots.png',
      simuladorExterno: 'https://nanohub.org/tools/nanobio',
      vistaDocente: {
        preparacion: [
          'Crear cuenta en simulador web de nanorobots (NanoHUB o similar).',
          'Preparar imágenes de células sanas vs cancerosas.',
          'Imprimir guía de diseño de nanobots (forma, tamaño, función).',
          'Verificar que todas las tablets/PC tengan internet.',
          'Preparar video de nanorobots en acción.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de nanorobots navegando en venas. Pregunta: ¿cómo se mueven sin motor?',
          '⏱️ 10 min · Explica nanotecnología: escala nanométrica, propiedades únicas, aplicaciones médicas.',
          '⏱️ 20 min · Los niños diseñan su nanorobot en papel: forma, tamaño, función, cómo se alimenta.',
          '⏱️ 10 min · Simulan en NanoHUB: el nanorobot navega hacia células cancerosas y las destruye.'
        ],
        erroresComunes: [
          '❌ Nanorobot muy grande: no puede navegar por capilares. Máximo 100 nm.',
          '❌ Sin fuente de energía: no se mueve. Usar glucosa o ultrasonido.',
          '❌ No biodegradable: se acumula en el cuerpo. Usar materiales orgánicos.',
          '❌ Sin especificidad: ataca células sanas. Programar para reconocer marcadores tumorales.'
        ],
        evaluacion: 'Rúbrica: el diseño es viable (tamaño, energía, biodegradabilidad) (3 pts), la simulación destruye células cancerosas (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Nanorobots: diseño un robot microscópico que combate el cáncer.',
        diseno: 'assets/img/robotica/bas-10/p2-nanorobots.png',
        materiales: ['Tablet/PC', 'Simulador NanoHUB', 'Guía de diseño', 'Imágenes de células'],
        pasos: [
          'Investiga: ¿qué tamaño debe tener tu nanorobot? (1-100 nm).',
          'Diseña: forma, material, fuente de energía, función.',
          'Abre el simulador NanoHUB.',
          'Programa el nanorobot para buscar células cancerosas.',
          'Ejecuta la simulación: ¿destruye las células malas sin dañar las sanas?'
        ],
        mision: 'Diseña un nanorobot que pueda destruir células de leucemia sin afectar glóbulos rojos sanos. ¡Debe ser biodegradable!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas10-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 2 ====================
    {
      id: 'rob-bas10-t2-p3',
      titulo: 'Robótica de enjambre (Swarm Robotics)',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.10.2.1',
      tiempoMin: 45,
      objetivo: 'Programar un enjambre de robots simples que cooperen para resolver un problema complejo (búsqueda y rescate).',

      introduccion: `La robótica de enjambre se inspira en la naturaleza: hormigas, abejas, peces y pájaros trabajan juntos sin un líder central. Cada robot es simple, pero juntos resuelven tareas complejas. Hoy programarás un enjambre de drones para buscar sobrevivientes en un edificio derrumbado.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Un enjambre de 1,000 robots del tamaño de una moneda (Kilobots) puede formar figuras complejas como una estrella o una letra. Cada robot cuesta solo $15.'
      },
      paraQueSirve: `• Entender cómo la cooperación resuelve problemas complejos.
• Programar robots con comportamiento emergente.
• Conocer aplicaciones en búsqueda y rescate, agricultura, exploración.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Qué es un Enjambre?',
            contenido: `<p>Un <strong>enjambre</strong> es un grupo de robots simples que cooperan:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Sin líder central:</strong> Cada robot decide por sí mismo.</li>
                <li><strong>Comunicación local:</strong> Solo se comunican con vecinos cercanos.</li>
                <li><strong>Comportamiento emergente:</strong> El grupo resuelve problemas que un solo robot no puede.</li>
                <li><strong>Robusto:</strong> Si un robot falla, los demás continúan.</li>
              </ul>`
          },
          {
            titulo: '3.2 Inspiración en la Naturaleza',
            contenido: `<p>La naturaleza usa enjambres desde hace millones de años:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Hormigas:</strong> Encuentran el camino más corto a la comida usando feromonas.</li>
                <li><strong>Abejas:</strong> Deciden dónde hacer la colmena mediante "votación".</li>
                <li><strong>Peces:</strong> Se mueven en cardumen para confundir depredadores.</li>
                <li><strong>Pájaros:</strong> Vuelan en formación V para ahorrar energía.</li>
              </ul>`
          },
          {
            titulo: '3.3 Simulación de Búsqueda y Rescate',
            contenido: `<p>Vamos a simular un enjambre de drones buscando sobrevivientes:</p>
              <ol style="padding-left: 1.5rem;">
                <li>10 drones se dispersan en el área.</li>
                <li>Cada drone explora una zona diferente.</li>
                <li>Si un drone encuentra un sobreviviente, alerta a los demás.</li>
                <li>Los drones cercanos convergen para ayudar.</li>
                <li>El enjambre cubre toda el área en minutos.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Descentralizado', explicacion: 'No hay un robot líder.' },
        { titulo: 'Escalable', explicacion: 'Puedes agregar más robots sin reprogramar.' },
        { titulo: 'Robusto', explicacion: 'Fallas individuales no afectan al grupo.' },
        { titulo: 'Flexible', explicacion: 'Se adapta a diferentes tareas.' },
        { titulo: 'Económico', explicacion: 'Robots simples y baratos.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Cobertura rápida', explicacion: 'Muchos robots exploran en paralelo.' },
          { titulo: 'Tolerante a fallos', explicacion: 'Si uno falla, otros continúan.' },
          { titulo: 'Bajo costo', explicacion: 'Robots simples son baratos.' },
          { titulo: 'Adaptable', explicacion: 'Se ajusta a diferentes escenarios.' }
        ],
        desventajas: [
          { titulo: 'Complejidad de control', explicacion: 'Difícil predecir comportamiento del grupo.' },
          { titulo: 'Comunicación limitada', explicacion: 'Solo vecinos cercanos.' },
          { titulo: 'Tareas simples', explicacion: 'Cada robot solo puede hacer cosas básicas.' },
          { titulo: 'Coordinación', explicacion: 'Evitar colisiones entre robots.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Robot Individual vs Enjambre',
        columnas: ['Característica', 'Robot Individual', 'Enjambre'],
        filas: [
          ['Costo', 'Alto ($10,000+)', 'Bajo ($15 x 100 = $1,500)'],
          ['Cobertura', 'Lenta (1 área a la vez)', 'Rápida (muchas áreas)'],
          ['Robustez', 'Falla = misión fallida', 'Falla = otros continúan'],
          ['Complejidad', 'Alta (robot sofisticado)', 'Baja (robots simples)'],
          ['Escalabilidad', 'Difícil', 'Fácil (agregar más)']
        ]
      },
      videos: [
        { titulo: 'Swarm Robotics: Enjambres de Robots', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Kilobots: 1,000 Robots Cooperando', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Drones Enjambre para Búsqueda y Rescate', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Hormigas y Abejas: Inspiración para Robots', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a simulador web de enjambre', 'Proyector', 'Mapa de área de búsqueda', 'Guía de programación de enjambre'],
      diseno: 'assets/img/robotica/bas-10/p3-robotica-enjambre.png',
      simuladorExterno: 'https://www.thinkmind.org/index.php?view=article&articleid=icnswarm_2020_1_20_30042',
      vistaDocente: {
        preparacion: [
          'Crear cuenta en simulador web de enjambre (SwarmSim o similar).',
          'Preparar mapa de "edificio derrumbado" con 5 sobrevivientes ocultos.',
          'Imprimir guía de reglas de comportamiento: separación, alineación, cohesión.',
          'Verificar que todas las tablets/PC tengan internet.',
          'Preparar video de enjambre de drones reales.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de enjambre de drones formando figuras. Pregunta: ¿cómo se coordinan sin líder?',
          '⏱️ 10 min · Explica las 3 reglas: separación (no chocar), alineación (misma dirección), cohesión (mantenerse juntos).',
          '⏱️ 20 min · Los niños programan 10 drones en el simulador: reglas de comportamiento + búsqueda de sobrevivientes.',
          '⏱️ 10 min · Ejecutan la simulación: ¿cuánto tiempo tardan en encontrar a los 5 sobrevivientes?'
        ],
        erroresComunes: [
          '❌ Reglas mal balanceadas: los drones chocan o se separan demasiado.',
          '❌ Sin comunicación local: los drones no se alertan entre sí.',
          '❌ Área muy grande para pocos drones: no cubren todo. Agregar más drones.',
          '❌ Sobrevivientes muy juntos: los drones los cuentan como uno. Separar más.'
        ],
        evaluacion: 'Rúbrica: el enjambre encuentra 4+ sobrevivientes (3 pts), los drones no chocan entre sí (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Robótica de enjambre: programo 10 drones que cooperan para buscar sobrevivientes.',
        diseno: 'assets/img/robotica/bas-10/p3-robotica-enjambre.png',
        materiales: ['Tablet/PC', 'Simulador de enjambre', 'Mapa de búsqueda', 'Guía de reglas'],
        pasos: [
          'Abre el simulador de enjambre.',
          'Programa las 3 reglas: separación, alineación, cohesión.',
          'Agrega comportamiento de búsqueda: si detecta sobreviviente → alertar.',
          'Ejecuta la simulación: ¿encuentran a los 5 sobrevivientes?'
        ],
        mision: 'Tu enjambre debe encontrar 5 sobrevivientes en un edificio derrumbado en menos de 5 minutos. ¡Usa cooperación!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas10-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas10-t2-p4',
      titulo: 'Robots blandos (Soft Robotics)',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.10.2.2',
      tiempoMin: 45,
      objetivo: 'Diseñar y construir un robot blando que se deforme para agarrar objetos frágiles sin dañarlos.',

      introduccion: `Los robots tradicionales son rígidos (metal, plástico duro). Los robots blandos (soft robots) están hechos de materiales flexibles (silicona, goma, tejidos) que se deforman para interactuar con el entorno de forma segura. Se inspiran en pulpos, gusanos y elefantes.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El robot blando más famoso, "Octobot" de Harvard, no tiene electrónica rígida. Funciona con reacciones químicas que inflan sus tentáculos. ¡Es 100% blando!'
      },
      paraQueSirve: `• Entender la diferencia entre robots rígidos y blandos.
• Construir un robot blando con materiales simples.
• Conocer aplicaciones en medicina, agricultura y exploración.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 ¿Qué es un Robot Blando?',
            contenido: `<p>Los soft robots usan <strong>materiales flexibles</strong> y <strong>actuadores blandos</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Materiales:</strong> Silicona, goma, hidrogeles, tejidos.</li>
                <li><strong>Actuadores:</strong> Neumáticos (aire), hidráulicos (agua), químicos.</li>
                <li><strong>Ventaja:</strong> Seguros para interactuar con humanos y objetos frágiles.</li>
                <li><strong>Desafío:</strong> Difíciles de controlar (no tienen articulaciones rígidas).</li>
              </ul>`
          },
          {
            titulo: '4.2 Inspiración Biológica',
            contenido: `<p>La naturaleza tiene los mejores robots blandos:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Pulpo:</strong> 8 tentáculos sin huesos, puede pasar por agujeros pequeños.</li>
                <li><strong>Gusano:</strong> Se arrastra contrayendo músculos.</li>
                <li><strong>Elefante:</strong> Trompa fuerte pero flexible.</li>
                <li><strong>Lengua humana:</strong> Músculo blando que habla, come, besa.</li>
              </ul>`
          },
          {
            titulo: '4.3 Construcción de Robot Blando',
            contenido: `<p>Vamos a construir un "tentáculo" neumático:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Molde de silicona con cámaras internas.</li>
                <li>Conectar a jeringa (actuador neumático).</li>
                <li>Al empujar la jeringa, el tentáculo se dobla.</li>
                <li>Al soltar, vuelve a su forma original.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Flexible', explicacion: 'Se deforma sin romperse.' },
        { titulo: 'Seguro', explicacion: 'No daña objetos frágiles ni humanos.' },
        { titulo: 'Adaptable', explicacion: 'Se ajusta a formas irregulares.' },
        { titulo: 'Ligero', explicacion: 'Materiales blandos pesan poco.' },
        { titulo: 'Bajo costo', explicacion: 'Silicona y aire son baratos.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Interacción segura', explicacion: 'Puede tocar humanos sin lastimar.' },
          { titulo: 'Agarre delicado', explicacion: 'Manipula huevos, frutas, tejidos.' },
          { titulo: 'Resistente a impactos', explicacion: 'Se deforma en vez de romperse.' },
          { titulo: 'Versátil', explicacion: 'Sirve para medicina, agricultura, exploración.' }
        ],
        desventajas: [
          { titulo: 'Control complejo', explicacion: 'Difícil predecir cómo se deforma.' },
          { titulo: 'Fuerza limitada', explicacion: 'No puede levantar objetos pesados.' },
          { titulo: 'Velocidad baja', explicacion: 'Se mueve más lento que robots rígidos.' },
          { titulo: 'Durabilidad', explicacion: 'Materiales blandos se desgastan rápido.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Robot Rígido vs Robot Blando',
        columnas: ['Característica', 'Robot Rígido', 'Robot Blando'],
        filas: [
          ['Material', 'Metal, plástico duro', 'Silicona, goma'],
          ['Seguridad', 'Requiere jaula', 'Seguro para humanos'],
          ['Fuerza', 'Alta', 'Baja-Media'],
          ['Precisión', 'Muy alta', 'Media'],
          ['Costo', 'Alto', 'Bajo'],
          ['Ejemplo', 'Brazo industrial', 'Octobot, tentáculo neumático']
        ]
      },
      videos: [
        { titulo: 'Soft Robotics: Robots Blandos', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Octobot: Robot 100% Blando', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Tentáculo Neumático Casero', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Robots Blandos en Medicina', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['Molde de silicona (o globo largo)', 'Jeringa de 20ml', 'Tubo de plástico delgado', 'Cinta adhesiva', 'Tijeras', 'Objetos frágiles para probar (huevo de plástico, fruta)'],
      diseno: 'assets/img/robotica/bas-10/p4-soft-robotics.png',
      vistaDocente: {
        preparacion: [
          'Armar un tentáculo neumático modelo funcional.',
          'Preparar moldes de silicona (o usar globos largos como alternativa).',
          'Tener jeringas y tubos de repuesto.',
          'Preparar objetos frágiles para prueba (huevos de plástico, tomates).',
          'Imprimir guía de construcción paso a paso.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de pulpo pasando por agujero pequeño. Pregunta: ¿cómo lo hace sin huesos?',
          '⏱️ 10 min · Explica soft robotics: materiales blandos, actuadores neumáticos, seguridad.',
          '⏱️ 20 min · Los niños construyen su tentáculo: globo largo + tubo + jeringa. Prueban inflar/desinflar.',
          '⏱️ 10 min · Prueba de agarre: el tentáculo debe agarrar un huevo sin romperlo.'
        ],
        erroresComunes: [
          '❌ Globo muy delgado: se rompe al inflar. Usar globo grueso o silicona.',
          '❌ Tubo mal sellado: se escapa el aire. Usar cinta adhesiva fuerte.',
          '❌ Jeringa muy pequeña: no infla suficiente. Usar 20ml o más.',
          '❌ Tentáculo muy largo: se dobla pero no agarra. Longitud ideal: 15-20 cm.'
        ],
        evaluacion: 'Rúbrica: el tentáculo se infla y se dobla (2 pts), agarra objeto frágil sin dañarlo (3 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Robot blando: construyo un tentáculo neumático que agarra objetos frágiles.',
        diseno: 'assets/img/robotica/bas-10/p4-soft-robotics.png',
        materiales: ['Globo largo', 'Jeringa 20ml', 'Tubo plástico', 'Cinta', 'Tijeras'],
        pasos: [
          'Inserta el tubo en la boca del globo y sella con cinta.',
          'Conecta la jeringa al otro extremo del tubo.',
          'Empuja la jeringa: el globo se infla y se dobla.',
          'Prueba agarrar un huevo de plástico: ¿lo sostiene sin romperlo?'
        ],
        mision: 'Diseña un tentáculo que pueda agarrar 3 objetos diferentes (huevo, manzana, pelota) sin dañar ninguno.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas10-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 3 ====================
    {
      id: 'rob-bas10-t3-p5',
      titulo: 'Interfaces cerebro-computadora (BCI)',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.10.3.1',
      tiempoMin: 45,
      objetivo: 'Comprender cómo las señales cerebrales pueden controlar robots y simular una BCI simple con sensores de ondas cerebrales.',

      introduccion: `Las Interfaces Cerebro-Computadora (BCI) permiten controlar dispositivos con el pensamiento. Personas paralizadas pueden mover sillas de ruedas, escribir mensajes o controlar brazos robóticos solo con pensar. Hoy simularás una BCI usando un sensor de ondas cerebrales (EEG).`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'En 2021, un paciente paralizado controló un cursor de computadora con su mente a velocidad de 90 caracteres por minuto, más rápido que escribir en un celular.'
      },
      paraQueSirve: `• Entender cómo el cerebro genera señales eléctricas.
• Conocer aplicaciones de BCI en medicina y robótica.
• Simular control de robot con ondas cerebrales.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 ¿Qué es una BCI?',
            contenido: `<p><strong>Brain-Computer Interface (BCI)</strong> = sistema que traduce señales cerebrales en comandos:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>EEG (Electroencefalografía):</strong> Electrodos en el cuero cabelludo miden actividad eléctrica.</li>
                <li><strong>Procesamiento:</strong> Algoritmos de IA interpretan las señales.</li>
                <li><strong>Comando:</strong> Se traduce en acción (mover cursor, cerrar mano robótica).</li>
              </ul>`
          },
          {
            titulo: '5.2 Tipos de Ondas Cerebrales',
            contenido: `<p>El cerebro produce diferentes ondas según la actividad:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Delta (0.5-4 Hz):</strong> Sueño profundo.</li>
                <li><strong>Theta (4-8 Hz):</strong> Relajación, meditación.</li>
                <li><strong>Alpha (8-13 Hz):</strong> Relajación consciente, ojos cerrados.</li>
                <li><strong>Beta (13-30 Hz):</strong> Concentración, actividad mental.</li>
                <li><strong>Gamma (30-100 Hz):</strong> Procesamiento cognitivo alto.</li>
              </ul>`
          },
          {
            titulo: '5.3 Aplicaciones de BCI',
            contenido: `<p>Usos actuales y futuros:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Medicina:</strong> Control de prótesis, sillas de ruedas, comunicación para paralizados.</li>
                <li><strong>Gaming:</strong> Juegos controlados con la mente (NeuroSky, Emotiv).</li>
                <li><strong>Neurofeedback:</strong> Entrenamiento para mejorar concentración.</li>
                <li><strong>Realidad virtual:</strong> Control de avatares con el pensamiento.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'No invasiva', explicacion: 'Electrodos en la piel, no en el cerebro.' },
        { titulo: 'Tiempo real', explicacion: 'Responde en milisegundos.' },
        { titulo: 'Personalizable', explicacion: 'Se entrena para cada usuario.' },
        { titulo: 'Accesible', explicacion: 'Ayuda a personas con discapacidad.' },
        { titulo: 'En evolución', explicacion: 'Cada año más precisa.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Control sin movimiento', explicacion: 'Ideal para paralizados.' },
          { titulo: 'Velocidad', explicacion: 'Más rápido que interfaces manuales.' },
          { titulo: 'Natural', explicacion: 'Usa el pensamiento directo.' },
          { titulo: 'Independencia', explicacion: 'Restaura autonomía a discapacitados.' }
        ],
        desventajas: [
          { titulo: 'Requiere entrenamiento', explicacion: 'El usuario debe aprender a controlar.' },
          { titulo: 'Señales débiles', explicacion: 'Fácil interferencia con ruido.' },
          { titulo: 'Costo alto', explicacion: 'Equipos médicos cuestan $10,000+.' },
          { titulo: 'Privacidad', explicacion: 'Datos cerebrales son sensibles.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de BCI',
        columnas: ['Tipo', 'Invasividad', 'Precisión', 'Costo', 'Uso'],
        filas: [
          ['EEG (no invasiva)', 'Electrodos en piel', 'Media', '$500-5,000', 'Investigación, gaming'],
          ['ECoG (semi-invasiva)', 'Electrodos en cerebro', 'Alta', '$10,000-50,000', 'Medicina'],
          ['Implante neuronal', 'Electrodos en neuronas', 'Muy alta', '$100,000+', 'Prótesis avanzadas'],
          ['fNIRS (óptica)', 'Luz en cuero cabelludo', 'Media', '$5,000-20,000', 'Neurofeedback']
        ]
      },
      videos: [
        { titulo: 'BCI: Controlar Robots con la Mente', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'NeuroSky: Sensor EEG para Principiantes', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Paralizados Caminan con BCI', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Gaming con Ondas Cerebrales', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a simulador web de BCI', 'Proyector', 'Guía de ondas cerebrales', 'Diagrama de cerebro con zonas'],
      diseno: 'assets/img/robotica/bas-10/p5-bci.png',
      simuladorExterno: 'https://neurosky.com/pages/neuro-sky-apps',
      vistaDocente: {
        preparacion: [
          'Crear cuenta en simulador web de BCI (NeuroSky o similar).',
          'Preparar diagrama de cerebro con zonas (motor, visual, auditivo).',
          'Imprimir guía de ondas cerebrales (delta, theta, alpha, beta, gamma).',
          'Verificar que todas las tablets/PC tengan internet.',
          'Preparar video de persona controlando prótesis con la mente.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de persona paralizada controlando brazo robótico con la mente. Pregunta: ¿cómo es posible?',
          '⏱️ 10 min · Explica BCI: EEG → señales → IA → comando → robot.',
          '⏱️ 20 min · Los niños usan el simulador: concentran la mente (beta) para mover un objeto virtual.',
          '⏱️ 10 min · Prueban diferentes ondas: relajación (alpha) vs concentración (beta). ¿Cuál mueve el objeto?'
        ],
        erroresComunes: [
          '❌ Usuario no relajado: las señales son ruidosas. Respirar profundo antes.',
          '❌ Electrodos mal colocados: no detectan señales. Seguir diagrama.',
          '❌ Expectativas irreales: BCI no lee pensamientos, solo patrones.',
          '❌ Interferencia eléctrica: celulares y WiFi afectan EEG. Apagar dispositivos.'
        ],
        evaluacion: 'Rúbrica: el usuario mueve el objeto virtual con concentración (3 pts), identifica diferencias entre ondas (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'BCI: controlo un objeto virtual con mis ondas cerebrales.',
        diseno: 'assets/img/robotica/bas-10/p5-bci.png',
        materiales: ['Tablet/PC', 'Simulador BCI', 'Guía de ondas', 'Diagrama de cerebro'],
        pasos: [
          'Abre el simulador de BCI.',
          'Coloca los electrodos virtuales en tu cabeza (sigue el diagrama).',
          'Concéntrate: las ondas beta aumentan.',
          'Relájate: las ondas alpha aumentan.',
          'Usa la concentración para mover el objeto virtual.'
        ],
        mision: 'Mueve el objeto virtual de izquierda a derecha usando solo tu concentración (ondas beta). ¡Logra 10 movimientos seguidos!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas10-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas10-t3-p6',
      titulo: 'Ética y futuro de la robótica e IA',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.10.3.2',
      tiempoMin: 45,
      objetivo: 'Analizar dilemas éticos de la robótica e IA, y debatir el futuro de la relación humano-robot.',

      introduccion: `Los robots e IA están cambiando el mundo: autos autónomos, drones militares, robots de cuidado, deepfakes. Pero surgen preguntas éticas: ¿quién es responsable si un robot mata? ¿Deben los robots tener derechos? ¿Cómo evitamos que la IA amplifique desigualdades? Hoy debatirás estos temas.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'En 2024, la UE aprobó la "Ley de IA", la primera regulación mundial sobre inteligencia artificial. Prohíbe IA que manipule comportamiento humano o haga vigilancia masiva.'
      },
      paraQueSirve: `• Desarrollar pensamiento crítico sobre tecnología.
• Conocer marcos éticos para IA y robótica.
• Prepararte para debates del futuro laboral y social.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 Dilemas Éticos de la Robótica',
            contenido: `<p>Problemas sin respuesta fácil:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Responsabilidad:</strong> Si un auto autónomo atropella a alguien, ¿quién es culpable: el fabricante, el programador, el "conductor"?</li>
                <li><strong>Privacidad:</strong> Los robots domésticos graban todo. ¿Quién accede a esos datos?</li>
                <li><strong>Desempleo:</strong> Los robots reemplazan trabajos. ¿Cómo apoyamos a los desplazados?</li>
                <li><strong>Armas autónomas:</strong> ¿Deberían los robots poder matar sin supervisión humana?</li>
                <li><strong>Sesgo algorítmico:</strong> La IA puede discriminar por raza, género, edad.</li>
              </ul>`
          },
          {
            titulo: '6.2 Las 3 Leyes de la Robótica (Asimov)',
            contenido: `<p>Isaac Asimov propuso en 1942:</p>
              <ol style="padding-left: 1.5rem;">
                <li><strong>Primera Ley:</strong> Un robot no puede dañar a un humano ni permitir que un humano sufra daño.</li>
                <li><strong>Segunda Ley:</strong> Un robot debe obedecer órdenes humanas, excepto si contradicen la Primera Ley.</li>
                <li><strong>Tercera Ley:</strong> Un robot debe proteger su existencia, siempre que no contradiga las dos primeras.</li>
              </ol>
              <p><strong>Problema:</strong> Estas leyes son demasiado simples para el mundo real.</p>`
          },
          {
            titulo: '6.3 Futuro de la Robótica',
            contenido: `<p>Tendencias para 2030-2050:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Robots humanoides:</strong> Androides que parecen humanos (Tesla Optimus, Boston Dynamics Atlas).</li>
                <li><strong>IA general:</strong> Robots que piensan como humanos (aún no existe).</li>
                <li><strong>Simbiosis humano-robot:</strong> Exoesqueletos, implantes cerebrales.</li>
                <li><strong>Robots derechos:</strong> ¿Deberían los robots avanzados tener derechos legales?</li>
                <li><strong>Singularidad:</strong> Momento en que la IA supera la inteligencia humana (¿2045?).</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Interdisciplinario', explicacion: 'Combina tecnología, filosofía, derecho, sociología.' },
        { titulo: 'Sin respuestas únicas', explicacion: 'Cada cultura tiene valores diferentes.' },
        { titulo: 'En evolución', explicacion: 'Las leyes cambian con la tecnología.' },
        { titulo: 'Urgente', explicacion: 'Decisiones de hoy afectan el futuro.' },
        { titulo: 'Participativo', explicacion: 'Todos debemos opinar, no solo expertos.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Previene abusos', explicacion: 'Regulación evita usos dañinos.' },
          { titulo: 'Protege derechos', explicacion: 'Privacidad, no discriminación.' },
          { titulo: 'Fomenta innovación responsable', explicacion: 'Tecnología al servicio humano.' },
          { titulo: 'Prepara para el futuro', explicacion: 'Sociedad informada toma mejores decisiones.' }
        ],
        desventajas: [
          { titulo: 'Regulación lenta', explicacion: 'La tecnología avanza más rápido que las leyes.' },
          { titulo: 'Diferencias culturales', explicacion: 'Lo ético en un país puede no serlo en otro.' },
          { titulo: 'Intereses económicos', explicacion: 'Empresas presionan contra regulación.' },
          { titulo: 'Complejidad técnica', explicacion: 'Legisladores no siempre entienden la tecnología.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Enfoques Éticos sobre IA',
        columnas: ['Enfoque', 'Principio', 'Ejemplo'],
        filas: [
          ['Utilitarismo', 'Mayor bien para mayor número', 'Auto autónomo sacrifica 1 para salvar 5'],
          ['Deontología', 'Reglas absolutas', 'Nunca matar, sin excepciones'],
          ['Ética de la virtud', 'Carácter moral', 'Desarrollar IA compasiva'],
          ['Ética del cuidado', 'Relaciones y empatía', 'IA que prioriza vínculos humanos'],
          ['Enfoque de derechos', 'Derechos individuales', 'IA no debe violar privacidad']
        ]
      },
      videos: [
        { titulo: 'Ética de la IA: Dilemas del Futuro', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Las 3 Leyes de Asimov Explicadas', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Ley de IA de la Unión Europea', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Singularidad: ¿IA Superinteligente?', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a plataforma de debate en línea', 'Proyector', 'Tarjetas de dilemas éticos impresos', 'Guía de argumentos'],
      diseno: 'assets/img/robotica/bas-10/p6-etica-ia.png',
      simuladorExterno: 'https://www.coursera.org/learn/ai-ethics',
      vistaDocente: {
        preparacion: [
          'Preparar 5 tarjetas de dilemas éticos (auto autónomo, privacidad, desempleo, armas, sesgo).',
          'Crear sala de debate en línea (Zoom, Teams, o foro).',
          'Imprimir guía de argumentos a favor y en contra.',
          'Preparar video de debate sobre ética de IA.',
          'Definir reglas de debate respetuoso.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de dilema del tranvía aplicado a auto autónomo. Pregunta: ¿qué harías?',
          '⏱️ 10 min · Explica las 3 Leyes de Asimov y sus limitaciones.',
          '⏱️ 20 min · Debate en grupos: cada grupo recibe un dilema y prepara argumentos (10 min a favor, 10 min en contra).',
          '⏱️ 10 min · Plenaria: cada grupo presenta. Votación final: ¿qué solución es más ética?'
        ],
        erroresComunes: [
          '❌ Debate se vuelve personal: recordar atacar ideas, no personas.',
          '❌ Argumentos sin evidencia: exigir datos y ejemplos reales.',
          '❌ Pensamiento binario: la ética tiene matices, no solo blanco/negro.',
          '❌ Ignorar perspectivas culturales: diferentes culturas tienen valores distintos.',
          '❌ Falta de empatía: considerar cómo afecta a personas reales.'
        ],
        evaluacion: 'Rúbrica: participa activamente en el debate (2 pts), presenta argumentos con evidencia (2 pts), respeta opiniones contrarias (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Ética de la IA: debato dilemas del futuro de la robótica.',
        diseno: 'assets/img/robotica/bas-10/p6-etica-ia.png',
        materiales: ['Tablet/PC', 'Plataforma de debate', 'Tarjetas de dilemas', 'Guía de argumentos'],
        pasos: [
          'Recibe tu tarjeta de dilema ético.',
          'Investiga: ¿qué dicen expertos a favor y en contra?',
          'Prepara 3 argumentos sólidos.',
          'Participa en el debate: presenta y escucha.',
          'Vota: ¿cuál es la solución más ética?'
        ],
        mision: 'Resuelve el dilema del auto autónomo: ¿debe sacrificar al pasajero para salvar a 5 peatones? ¡Defiende tu postura con argumentos!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas10-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_10 = robotica_bas_10;