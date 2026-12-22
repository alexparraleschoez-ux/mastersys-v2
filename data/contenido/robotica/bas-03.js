// ============================================================
// 🤖 ROBÓTICA — 3ro EGB (bas-03) — REESTRUCTURADO
// Proyectos 100% realizables con materiales reciclados
// Presupuesto máximo: $20 por proyecto
// Edad: 8-9 años (proyectos manuales y mecánicos)
// SIN Arduino/ESP32 en este grado (muy caro/complejo)
// ============================================================

export const robotica_bas_03 = {
  nivel: 'bas-03',
  modulo: 'robotica',
  etiqueta: '3ro EGB',
  proyectos: [

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 1 - PROYECTO 1
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas03-t1-p1',
      titulo: 'Mi primer robot de cartón con ruedas de tapas',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.3.1.1',
      tiempoMin: 45,
      presupuestoEstimado: '$2 (100% reciclado)',
      objetivo: 'Construir un robot móvil usando cartón reciclado y tapas de botella como ruedas, comprendiendo las partes básicas de un robot (cuerpo, ruedas, movimiento).',

      introduccion: `Hoy serás un ingeniero robótico. Vas a construir tu primer robot usando materiales que normalmente botarías a la basura: cartón, tapas de botella y palitos. ¡Descubrirás que con creatividad puedes crear máquinas increíbles!`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El robot más caro del mundo cuesta $2 millones de dólares. ¡Pero tú puedes construir uno funcional con materiales que encuentras en tu casa por menos de $2!'
      },
      paraQueSirve: `• Aprender que la robótica no necesita materiales caros.
• Entender las partes básicas de un robot: cuerpo, ruedas, movimiento.
• Desarrollar creatividad y reciclaje.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 ¿Qué es un Robot?',
            contenido: `<p>Un robot es una <strong>máquina que puede moverse y hacer tareas</strong>. Todos los robots tienen 3 partes básicas:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Cuerpo (chasis):</strong> La estructura que sostiene todo.</li>
                <li><strong>Ruedas o patas:</strong> Lo que le permite moverse.</li>
                <li><strong>Cerebro:</strong> Lo que le dice qué hacer (en nuestro caso, ¡TÚ eres el cerebro!).</li>
              </ul>`
          },
          {
            titulo: '1.2 Materiales Reciclados en Robótica',
            contenido: `<p>Podemos usar muchos materiales reciclados:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Cartón:</strong> Para el cuerpo del robot.</li>
                <li><strong>Tapas de botella:</strong> Perfectas para ruedas (son redondas y giran).</li>
                <li><strong>Palitos de helado:</strong> Para ejes y brazos.</li>
                <li><strong>Botellas plásticas:</strong> Para el cuerpo o depósitos.</li>
              </ul>`
          },
          {
            titulo: '1.3 Cómo Funcionan las Ruedas',
            contenido: `<p>Las ruedas son el invento más importante para el movimiento:</p>
              <ul style="padding-left: 1.5rem;">
                <li>Una rueda gira alrededor de un <strong>eje</strong> (un palito).</li>
                <li>Si el eje gira, la rueda gira y el robot se mueve.</li>
                <li>Las ruedas reducen la fricción (resistencia) con el suelo.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Hecho con reciclaje', explicacion: 'Usa materiales que iban a la basura.' },
        { titulo: 'Móvil', explicacion: 'Tiene ruedas que le permiten desplazarse.' },
        { titulo: 'Personalizable', explicacion: 'Puedes decorarlo como quieras.' },
        { titulo: 'Económico', explicacion: 'Cuesta menos de $2.' },
        { titulo: 'Educativo', explicacion: 'Enseña principios básicos de robótica.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Muy barato', explicacion: 'Materiales gratuitos o de bajo costo.' },
          { titulo: 'Fácil de construir', explicacion: 'No necesita herramientas especiales.' },
          { titulo: 'Ecológico', explicacion: 'Reciclas materiales.' },
          { titulo: 'Divertido', explicacion: 'Puedes decorarlo y hacerlo único.' }
        ],
        desventajas: [
          { titulo: 'No tiene motor', explicacion: 'Debes empujarlo con la mano.' },
          { titulo: 'Frágil', explicacion: 'El cartón se puede romper.' },
          { titulo: 'No es programable', explicacion: 'Tú eres quien lo controla.' },
          { titulo: 'Ruedas simples', explicacion: 'No tienen suspensión.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Mi Robot de Cartón vs Robot Industrial',
        columnas: ['Característica', 'Mi Robot', 'Robot Industrial'],
        filas: [
          ['Costo', '$2', '$10,000+'],
          ['Material', 'Cartón reciclado', 'Metal y plástico'],
          ['Movimiento', 'Manual (empujar)', 'Motor eléctrico'],
          ['Control', 'Tú (manual)', 'Computadora'],
          ['Función', 'Aprender y jugar', 'Trabajar en fábrica']
        ]
      },
      videos: [
        { titulo: 'Cómo Hacer un Robot de Cartón', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:30' },
        { titulo: 'Ruedas con Tapas de Botella', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '03:45' },
        { titulo: 'Robots Hechos con Reciclaje', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '04:20' }
      ],

      // ═══════════════════════════════════════════════════
      // 📋 GUÍA DOCENTE DETALLADA
      // ═══════════════════════════════════════════════════
      materiales: [
        '1 caja de cartón mediana (de zapatos o cereales)',
        '4 tapas de botella plástica (del mismo tamaño)',
        '2 palitos de brocheta o palitos de helado largos',
        '2 pitillos (popotes) de plástico',
        'Cinta adhesiva o silicón frío',
        'Tijeras (uso del docente)',
        'Marcadores o crayones para decorar',
        'Opcional: ojos móviles de plástico, stickers'
      ],
      diseno: 'assets/img/robotica/bas-03/p1-robot-carton-tapas.png',
      vistaDocente: {
        preparacion: [
          '📦 RECOLECCIÓN PREVIA (1 semana antes): Pedir a los estudiantes que traigan cajas de cartón y tapas de botella limpias.',
          '✂️ PRE-CORTE: Cortar los pitillos en trozos de 4 cm (2 por estudiante). Hacer 2 hoyos pequeños en cada lado de la caja para los ejes.',
          '🧪 PRUEBA PREVIA: Armar un robot modelo completo para mostrar el resultado final.',
          '📋 IMPRESIÓN: Imprimir plantilla de decoración (opcional) con caritas de robot.',
          '⚠️ SEGURIDAD: Tener silicón frío (NO caliente) para evitar quemaduras. Si usas silicón caliente, solo el docente lo aplica.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra el robot modelo ya armado. Hazlo rodar por el escritorio. Pregunta: "¿De qué creen que está hecho?" Deja que toquen las tapas y el cartón.',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en la pizarra las 3 partes de un robot (cuerpo, ruedas, cerebro). Explica que hoy ellos serán el "cerebro" que mueve el robot.',
          '⏱️ 10 min · PASO 1 - EL CUERPO: Cada estudiante toma su caja de cartón. Ayúdalos a hacer 2 hoyos pequeños en cada lado (usa un lápiz para perforar). Los hoyos deben estar alineados.',
          '⏱️ 10 min · PASO 2 - LOS EJES: Inserta los pitillos cortos en los hoyos (serán los "rodamientos"). Pasa los palitos de brocheta por dentro de los pitillos. Verifica que giren libremente.',
          '⏱️ 10 min · PASO 3 - LAS RUEDAS: Presiona las tapas de botella en los extremos de los palitos. Si quedan flojas, agrega un poco de silicón. ¡Las 4 ruedas deben tocar el suelo!',
          '⏱️ 5 min · PASO 4 - DECORACIÓN: Los estudiantes decoran su robot con marcadores, ojos móviles, stickers. ¡Cada robot debe ser único!',
          '⏱️ 5 min · PRUEBA Y CIERRE: Cada estudiante hace rodar su robot. Preguntas de reflexión: "¿Qué pasa si las ruedas son de diferente tamaño?" "¿Por qué las tapas son redondas?"'
        ],
        erroresComunes: [
          '❌ Hoyos desalineados: Las ruedas quedan chuecas y el robot no rueda recto. Solución: medir bien con regla antes de perforar.',
          '❌ Palitos muy largos: Sobresalen y se enganchan. Solución: cortar con tijeras al tamaño exacto.',
          '❌ Tapas flojas: Se caen al rodar. Solución: aplicar silicón en el centro de la tapa antes de insertar el palito.',
          '❌ Caja muy liviana: El robot se voltea. Solución: agregar peso dentro (monedas o piedras pequeñas).',
          '❌ Pitillos muy apretados: Los palitos no giran. Solución: usar pitillos de mayor diámetro o aflojar con un lápiz.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El robot rueda suavemente (2 pts), las 4 ruedas están firmes (1 pt), tiene decoración creativa (1 pt), el estudiante explica las 3 partes del robot (1 pt).'
      },
      vistaEstudiante: {
        tema: 'Mi primer robot de cartón: construyo un vehículo con ruedas de tapas.',
        diseno: 'assets/img/robotica/bas-03/p1-robot-carton-tapas.png',
        materiales: ['Caja de cartón', '4 tapas de botella', '2 palitos', '2 pitillos', 'Cinta o silicón', 'Marcadores'],
        pasos: [
          'Toma tu caja de cartón: ¡ese será el cuerpo de tu robot!',
          'Pide ayuda al profe para hacer 2 hoyos en cada lado de la caja.',
          'Inserta los pitillos en los hoyos (son los "rodamientos").',
          'Pasa los palitos por dentro de los pitillos.',
          'Presiona las tapas de botella en los extremos de los palitos: ¡son las ruedas!',
          'Decora tu robot con marcadores y ojos móviles. ¡Ponle un nombre!'
        ],
        mision: 'Construye tu robot de cartón y haz una carrera con tus compañeros. ¿Cuál robot rueda más lejos con un solo empujón?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas03-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 1 - PROYECTO 2
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas03-t1-p2',
      titulo: 'Brazo mecánico de cartón que agarra objetos',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.3.1.2',
      tiempoMin: 45,
      presupuestoEstimado: '$3 (materiales reciclados)',
      objetivo: 'Construir un brazo mecánico articulado con cartón y encuadernadores que pueda agarrar objetos pequeños, comprendiendo el concepto de articulaciones y palancas.',

      introduccion: `Los robots industriales tienen brazos que agarran, levantan y mueven objetos. Esos brazos tienen "articulaciones" como nuestro codo y muñeca. Hoy construirás tu propio brazo mecánico usando solo cartón y encuadernadores (chinchetas mariposa).`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El brazo robótico más grande del mundo puede levantar un carro (1,500 kg). ¡Pero funciona con el mismo principio que tu brazo de cartón: articulaciones y palancas!'
      },
      paraQueSirve: `• Entender cómo funcionan las articulaciones de un robot.
• Aprender el concepto de palanca.
• Construir un mecanismo que agarra objetos.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 ¿Qué es una Articulación?',
            contenido: `<p>Una articulación es un <strong>punto donde dos piezas se unen y pueden moverse</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Tu codo:</strong> Articulación que dobla el brazo.</li>
                <li><strong>Tu muñeca:</strong> Articulación que gira la mano.</li>
                <li><strong>En el robot:</strong> Usaremos encuadernadores como articulaciones.</li>
              </ul>`
          },
          {
            titulo: '2.2 La Palanca',
            contenido: `<p>Una palanca es una barra que gira alrededor de un punto (articulación):</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ejemplo:</strong> Cuando levantas algo con el brazo, tu codo es la palanca.</li>
                <li><strong>En nuestro robot:</strong> Cada pieza de cartón es una palanca.</li>
                <li><strong>Fuerza:</strong> Tú aplicas fuerza con los dedos para mover las palancas.</li>
              </ul>`
          },
          {
            titulo: '2.3 La Pinza',
            contenido: `<p>La pinza es la "mano" del robot. Puede:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Abrirse:</strong> Para soltar objetos.</li>
                <li><strong>Cerrarse:</strong> Para agarrar objetos.</li>
                <li><strong>Ser de diferentes tamaños:</strong> Según lo que necesites agarrar.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Articulado', explicacion: 'Tiene 3 puntos de movimiento (hombro, codo, pinza).' },
        { titulo: 'Manual', explicacion: 'Tú lo mueves con los dedos.' },
        { titulo: 'Funcional', explicacion: 'Puede agarrar objetos pequeños.' },
        { titulo: 'Reciclado', explicacion: 'Hecho con cartón y encuadernadores.' },
        { titulo: 'Económico', explicacion: 'Cuesta menos de $3.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Fácil de construir', explicacion: 'Solo necesita cartón y encuadernadores.' },
          { titulo: 'Educativo', explicacion: 'Enseña articulaciones y palancas.' },
          { titulo: 'Funcional', explicacion: 'Realmente puede agarrar objetos.' },
          { titulo: 'Reutilizable', explicacion: 'Puedes usarlo muchas veces.' }
        ],
        desventajas: [
          { titulo: 'No tiene motor', explicacion: 'Debes moverlo con la mano.' },
          { titulo: 'Fuerza limitada', explicacion: 'Solo agarra objetos livianos.' },
          { titulo: 'Frágil', explicacion: 'El cartón se puede doblar.' },
          { titulo: 'No es programable', explicacion: 'Tú controlas cada movimiento.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Mi Brazo vs Brazo Humano vs Brazo Industrial',
        columnas: ['Característica', 'Mi Brazo', 'Brazo Humano', 'Brazo Industrial'],
        filas: [
          ['Articulaciones', '3 (encuadernadores)', '3 (hombro, codo, muñeca)', '6 o más'],
          ['Fuerza', 'Levanta 50g', 'Levanta 20 kg', 'Levanta 1,500 kg'],
          ['Control', 'Manual (dedos)', 'Cerebro y nervios', 'Computadora'],
          ['Material', 'Cartón', 'Huesos y músculos', 'Metal'],
          ['Costo', '$3', '$0 (natural)', '$50,000+']
        ]
      },
      videos: [
        { titulo: 'Brazo Robótico de Cartón', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '06:15' },
        { titulo: 'Articulaciones y Palancas', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:30' },
        { titulo: 'Brazos Robóticos en Fábricas', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '05:20' }
      ],

      materiales: [
        'Cartón grueso (de caja de zapatos o más grueso)',
        '6 encuadernadores mariposa (chinchetas de dos patas)',
        'Tijeras (uso del docente)',
        'Regla',
        'Lápiz para marcar',
        'Cinta adhesiva',
        'Opcional: palitos de helado para reforzar',
        'Objetos pequeños para agarrar (borradores, tapitas, pelotas de papel)'
      ],
      diseno: 'assets/img/robotica/bas-03/p2-brazo-mecanico-carton.png',
      vistaDocente: {
        preparacion: [
          '📐 PLANTILLA: Dibujar en cartón las 4 piezas del brazo (2 para el brazo largo, 2 para el antebrazo, 2 para la pinza). Medidas: brazo=20cm, antebrazo=15cm, pinza=8cm. Ancho=3cm.',
          '✂️ PRE-CORTE: Cortar las plantillas con anticipación (los niños de 8 años no deben usar cúter). Tener 2 juegos por estudiante.',
          '📌 ENCUADERNADORES: Tener 6 por estudiante. Probar que giren libremente antes de clase.',
          '🎯 OBJETOS DE PRUEBA: Preparar borradores, tapitas de botella, pelotas de papel para que los niños prueben agarrar.',
          '⚠️ SEGURIDAD: Las puntas de los encuadernadores pueden pinchar. Enseñar a doblar las patas hacia afuera.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra tu brazo modelo. Agarra un borrador con la pinza. Pregunta: "¿Cómo creen que funciona? ¿Tiene músculos?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra un brazo humano y marca hombro, codo, muñeca. Explica que el robot tendrá 3 articulaciones iguales.',
          '⏱️ 10 min · PASO 1 - BRAZO PRINCIPAL: Entrega 2 piezas largas de cartón (20 cm). Los estudiantes las superponen y unen con 2 encuadernadores en los extremos (serán hombro y codo).',
          '⏱️ 10 min · PASO 2 - ANTEBRAZO: Entrega 2 piezas medianas (15 cm). Une al brazo principal con 2 encuadernadores en el "codo".',
          '⏱️ 10 min · PASO 3 - PINZA: Entrega 2 piezas pequeñas (8 cm). Une al antebrazo con 2 encuadernadores en la "muñeca". Las piezas de la pinza deben poder abrirse y cerrarse.',
          '⏱️ 5 min · PRUEBA: Cada estudiante agarra objetos pequeños con la pinza. ¿Qué puede agarrar? ¿Qué no? Reflexión: "¿Por qué algunos objetos se caen?"'
        ],
        erroresComunes: [
          '❌ Encuadernadores muy apretados: Las articulaciones no se mueven. Solución: aflojar un poco las patas.',
          '❌ Piezas muy delgadas: El cartón se dobla al agarrar. Solución: pegar 2 capas de cartón con cinta.',
          '❌ Pinza muy grande: No puede agarrar objetos pequeños. Solución: hacer la pinza de 8 cm máximo.',
          '❌ Articulaciones en el lugar equivocado: El brazo no se dobla bien. Solución: seguir la plantilla exactamente.',
          '❌ Patas de encuadernador sin doblar: Pinchan al estudiante. Solución: doblar siempre hacia afuera.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El brazo tiene 3 articulaciones funcionales (2 pts), puede agarrar un objeto pequeño (2 pts), el estudiante explica qué es una articulación (1 pt).'
      },
      vistaEstudiante: {
        tema: 'Brazo mecánico: construyo un brazo articulado que agarra objetos.',
        diseno: 'assets/img/robotica/bas-03/p2-brazo-mecanico-carton.png',
        materiales: ['Cartón grueso', '6 encuadernadores', 'Tijeras (profe)', 'Regla', 'Cinta adhesiva'],
        pasos: [
          'Toma las 2 piezas largas de cartón: ¡ese es tu brazo!',
          'Únelas con 2 encuadernadores en los extremos (hombro y codo).',
          'Agrega las 2 piezas medianas (antebrazo) con 2 encuadernadores más.',
          'Agrega las 2 piezas pequeñas (pinza) con los últimos 2 encuadernadores.',
          'Abre y cierra la pinza con tus dedos.',
          '¡Prueba agarrar objetos pequeños!'
        ],
        mision: 'Tu brazo debe poder agarrar 3 objetos diferentes: un borrador, una tapita y una pelota de papel. ¿Cuál es el más difícil de agarrar? ¿Por qué?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas03-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 2 - PROYECTO 3
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas03-t2-p3',
      titulo: 'Vehículo propulsado por globo (energía del aire)',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.3.2.1',
      tiempoMin: 45,
      presupuestoEstimado: '$1 (100% reciclado)',
      objetivo: 'Construir un vehículo que se mueva usando la energía del aire de un globo, comprendiendo el principio de acción y reacción.',

      introduccion: `¿Sabías que puedes hacer que un vehículo se mueva SIN motor, SIN batería, SIN electricidad? Solo necesitas un globo y el poder del aire. Hoy construirás un carro que se impulsa con el aire que sale de un globo, ¡igual que un cohete espacial!`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Los cohetes espaciales funcionan con el mismo principio que tu carro de globo: expulsan gas hacia atrás para avanzar hacia adelante. ¡La NASA usa la misma ciencia que tú!'
      },
      paraQueSirve: `• Entender el principio de acción y reacción (3ra Ley de Newton).
• Construir un vehículo con energía renovable (aire).
• Aprender sobre propulsión.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 El Principio de Acción y Reacción',
            contenido: `<p>Cuando el aire sale del globo hacia atrás (ACCIÓN), el carro se mueve hacia adelante (REACCIÓN):</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ejemplo 1:</strong> Si empujas una pared, la pared te empuja a ti.</li>
                <li><strong>Ejemplo 2:</strong> Un pez mueve el agua hacia atrás y avanza hacia adelante.</li>
                <li><strong>Ejemplo 3:</strong> Un cohete expulsa gas hacia abajo y sube hacia arriba.</li>
              </ul>`
          },
          {
            titulo: '3.2 Partes del Vehículo',
            contenido: `<p>Tu carro necesita:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Cuerpo:</strong> Una botella plástica pequeña.</li>
                <li><strong>Ruedas:</strong> 4 tapas de botella.</li>
                <li><strong>Ejes:</strong> 2 palitos de brocheta.</li>
                <li><strong>Motor:</strong> ¡El globo inflado!</li>
                <li><strong>Escape:</strong> Un pitillo (popote) conectado al globo.</li>
              </ul>`
          },
          {
            titulo: '3.3 Cómo Funciona',
            contenido: `<p>Pasos del movimiento:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Inflas el globo (guardas energía).</li>
                <li>Tapas el pitillo con el dedo (la energía se queda dentro).</li>
                <li>Pones el carro en el suelo.</li>
                <li>Sueltas el dedo: el aire sale → el carro avanza.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Propulsión por aire', explicacion: 'Se mueve con la energía del globo.' },
        { titulo: 'Sin motor eléctrico', explicacion: 'No necesita baterías.' },
        { titulo: 'Ecológico', explicacion: 'Solo usa aire, no contamina.' },
        { titulo: 'Reutilizable', explicacion: 'Puedes inflar el globo muchas veces.' },
        { titulo: 'Divertido', explicacion: '¡Puedes hacer carreras!' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Muy económico', explicacion: 'Cuesta menos de $1.' },
          { titulo: 'Fácil de construir', explicacion: 'Materiales reciclados.' },
          { titulo: 'Educativo', explicacion: 'Enseña física de forma divertida.' },
          { titulo: 'Competitivo', explicacion: 'Puedes hacer carreras con compañeros.' }
        ],
        desventajas: [
          { titulo: 'Distancia limitada', explicacion: 'Solo avanza mientras hay aire en el globo.' },
          { titulo: 'No se puede controlar', explicacion: 'Va en línea recta, no puedes girarlo.' },
          { titulo: 'Depende del globo', explicacion: 'Si el globo se rompe, no funciona.' },
          { titulo: 'Velocidad variable', explicacion: 'Depende de cuánto inflaste el globo.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Propulsión',
        columnas: ['Tipo', 'Energía', 'Ejemplo', 'Velocidad'],
        filas: [
          ['Globo (tu proyecto)', 'Aire comprimido', 'Carro de globo', 'Media'],
          ['Eléctrica', 'Batería', 'Auto de juguete', 'Rápida'],
          ['Gasolina', 'Combustible', 'Auto real', 'Muy rápida'],
          ['Cohete', 'Combustible especial', 'NASA', 'Súper rápida']
        ]
      },
      videos: [
        { titulo: 'Carro Propulsado por Globo', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '04:45' },
        { titulo: 'Principio de Acción y Reacción', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '05:30' },
        { titulo: 'Cohetes Espaciales Explicados', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:10' }
      ],

      materiales: [
        '1 botella plástica pequeña (de 500 ml, vacía y limpia)',
        '4 tapas de botella del mismo tamaño (para ruedas)',
        '2 palitos de brocheta (para ejes)',
        '2 pitillos (popotes) rectos',
        '1 globo grande (de los que se inflan con la boca)',
        'Cinta adhesiva',
        'Tijeras (uso del docente)',
        'Silicón frío o cinta para sellar',
        'Opcional: cartulina para decorar'
      ],
      diseno: 'assets/img/robotica/bas-03/p3-carro-globo.png',
      vistaDocente: {
        preparacion: [
          '🍾 BOTELLAS: Pedir con anticipación que traigan botellas plásticas pequeñas vacías. Lavarlas y secarlas.',
          '🎈 GLOBOS: Comprar globos grandes (más aire = más distancia). Probar que no tengan fugas.',
          '📏 PLANTILLA: Preparar una guía visual de cómo perforar la botella para los ejes.',
          '🏁 PISTA: Preparar una pista de carreras en el piso (cinta adhesiva marcando inicio y meta a 3 metros).',
          '⚠️ SEGURIDAD: Los palitos de brocheta son puntiagudos. Supervisar su uso. Tener curitas disponibles.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Infla un globo y suéltalo sin amarrar. Vuela por el aula. Pregunta: "¿Por qué se mueve? ¿Qué lo empuja?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra el principio acción-reacción. "El aire sale hacia atrás (acción) → el globo va hacia adelante (reacción)".',
          '⏱️ 10 min · PASO 1 - CUERPO: Cada estudiante toma su botella. Con ayuda del docente, perforar 4 hoyos pequeños (2 de cada lado) para los ejes. Los hoyos deben estar alineados.',
          '⏱️ 10 min · PASO 2 - RUEDAS: Insertar los palitos de brocheta en los pitillos (serán los ejes). Pasar los palitos por los hoyos de la botella. Pegar las tapas en los extremos con silicón.',
          '⏱️ 10 min · PASO 3 - MOTOR DE GLOBO: Inflar el globo y torcer la boca (no amarrar). Insertar un pitillo en la boca del globo y sellar con cinta. Pegar el globo encima de la botella con el pitillo apuntando hacia atrás.',
          '⏱️ 5 min · PRUEBA Y CARRERA: Inflar el globo, tapar el pitillo con el dedo, poner el carro en la línea de inicio, soltar. ¡CARRERA! Medir qué carro llega más lejos.'
        ],
        erroresComunes: [
          '❌ Hoyos desalineados: Las ruedas quedan chuecas y el carro no va recto. Solución: usar regla para marcar antes de perforar.',
          '❌ Fugas de aire en el globo: El carro no avanza. Solución: sellar bien la unión globo-pitillo con cinta adhesiva.',
          '❌ Ruedas muy pequeñas: El carro no rueda bien. Solución: usar tapas de botella grandes (de gaseosa de 2 litros).',
          '❌ Ejes muy flojos: Las ruedas se caen. Solución: agregar silicón en los extremos.',
          '❌ Globo muy pequeño: Poco aire = poca distancia. Solución: usar globos grandes y inflar al máximo.',
          '❌ Pitillo doblado: El aire no sale bien. Solución: usar pitillos rectos, no flexibles.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El carro se mueve con el globo (2 pts), llega al menos 1 metro de distancia (2 pts), el estudiante explica el principio acción-reacción (1 pt). Bono: +1 pt si gana la carrera.'
      },
      vistaEstudiante: {
        tema: 'Carro propulsado por globo: mi vehículo se mueve con aire.',
        diseno: 'assets/img/robotica/bas-03/p3-carro-globo.png',
        materiales: ['Botella plástica', '4 tapas', '2 palitos', '2 pitillos', '1 globo', 'Cinta adhesiva'],
        pasos: [
          'Toma tu botella plástica: ¡ese será el cuerpo del carro!',
          'Pide ayuda al profe para hacer 4 hoyos (2 de cada lado).',
          'Inserta los palitos con pitillos: serán los ejes.',
          'Pega las tapas en los extremos: ¡son las ruedas!',
          'Infla el globo y pégalo arriba con el pitillo apuntando atrás.',
          'Infla el globo, tapa el pitillo, pon el carro en el suelo y ¡SUELTA!'
        ],
        mision: 'Tu carro debe llegar al menos a 2 metros de distancia. ¿Qué pasa si inflas más el globo? ¿Llega más lejos? ¡Experimenta!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas03-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 2 - PROYECTO 4
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas03-t2-p4',
      titulo: 'Marioneta robot con hilos (robot articulado)',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.3.2.2',
      tiempoMin: 45,
      presupuestoEstimado: '$2 (100% reciclado)',
      objetivo: 'Construir una marioneta robot articulada con cartón e hilos, comprendiendo cómo los cables controlan el movimiento de los robots.',

      introduccion: `Los robots se mueven gracias a "cables" que tiran de sus partes, igual que las marionetas. Hoy construirás un robot de cartón que se mueve con hilos, ¡igual que una marioneta! Aprenderás cómo los cables controlan el movimiento.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Los robots humanoides (con forma de persona) usan cables de acero para mover los dedos. ¡Tu marioneta de cartón funciona con el mismo principio!'
      },
      paraQueSirve: `• Entender cómo los cables controlan el movimiento.
• Construir un robot articulado.
• Aprender sobre robots humanoides.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 Robots con Cables',
            contenido: `<p>Muchos robots usan cables para moverse:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Robots humanoides:</strong> Cables de acero mueven los dedos.</li>
                <li><strong>Grúas:</strong> Cables de metal levantan objetos pesados.</li>
                <li><strong>Bicicletas:</strong> Cables frenan las ruedas.</li>
                <li><strong>Tu marioneta:</strong> Hilos mueven los brazos y piernas.</li>
              </ul>`
          },
          {
            titulo: '4.2 Partes de una Marioneta Robot',
            contenido: `<p>Tu robot tendrá:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Cabeza:</strong> Cartón con cara dibujada.</li>
                <li><strong>Cuerpo:</strong> Rectángulo de cartón.</li>
                <li><strong>Brazos:</strong> 2 piezas largas de cartón.</li>
                <li><strong>Piernas:</strong> 2 piezas largas de cartón.</li>
                <li><strong>Hilos:</strong> 4 hilos (uno por cada extremidad).</li>
                <li><strong>Control:</strong> Un palito十字 (cruz) para sostener los hilos.</li>
              </ul>`
          },
          {
            titulo: '4.3 Cómo Funciona',
            contenido: `<p>Cuando tiras de un hilo:</p>
              <ol style="padding-left: 1.5rem;">
                <li>El hilo jala la extremidad (brazo o pierna).</li>
                <li>La extremidad se levanta.</li>
                <li>Cuando sueltas el hilo, la gravedad la baja.</li>
                <li>¡Puedes hacer que tu robot baile!</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Articulado', explicacion: 'Tiene brazos y piernas que se mueven.' },
        { titulo: 'Controlado por hilos', explicacion: 'Tú mueves los hilos para controlarlo.' },
        { titulo: 'Humanoide', explicacion: 'Tiene forma de persona.' },
        { titulo: 'Reciclado', explicacion: 'Hecho con cartón e hilos.' },
        { titulo: 'Creativo', explicacion: 'Puedes diseñarlo como quieras.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Muy económico', explicacion: 'Solo necesita cartón e hilos.' },
          { titulo: 'Fácil de construir', explicacion: 'No requiere herramientas especiales.' },
          { titulo: 'Divertido', explicacion: 'Puedes hacer que baile y se mueva.' },
          { titulo: 'Educativo', explicacion: 'Enseña sobre cables y movimiento.' }
        ],
        desventajas: [
          { titulo: 'No es autónomo', explicacion: 'Necesitas sostener los hilos.' },
          { titulo: 'Movimientos limitados', explicacion: 'Solo sube y baja extremidades.' },
          { titulo: 'Frágil', explicacion: 'El cartón se puede romper.' },
          { titulo: 'Requiere práctica', explicacion: 'Hay que aprender a coordinar los hilos.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Mi Marioneta vs Robot Humanoide',
        columnas: ['Característica', 'Mi Marioneta', 'Robot Humanoide'],
        filas: [
          ['Control', 'Hilos manuales', 'Cables de acero + motores'],
          ['Movimiento', 'Arriba y abajo', 'Complejo (caminar, agarrar)'],
          ['Material', 'Cartón', 'Metal y plástico'],
          ['Costo', '$2', '$100,000+'],
          ['Tamaño', '30 cm', '1.70 m']
        ]
      },
      videos: [
        { titulo: 'Cómo Hacer una Marioneta de Cartón', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:20' },
        { titulo: 'Robots Humanoides con Cables', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:45' },
        { titulo: 'Marionetas Tradicionales', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:30' }
      ],

      materiales: [
        'Cartón grueso (de caja de zapatos)',
        'Hilo de pita o lana (4 trozos de 50 cm cada uno)',
        '1 palito de brocheta largo (para el control cruz)',
        'Encuadernadores mariposa (4 unidades)',
        'Tijeras (uso del docente)',
        'Marcadores o crayones para decorar',
        'Cinta adhesiva',
        'Ojos móviles de plástico (opcional)',
        'Regla'
      ],
      diseno: 'assets/img/robotica/bas-03/p4-marioneta-robot.png',
      vistaDocente: {
        preparacion: [
          '📐 PLANTILLAS: Preparar 5 plantillas de cartón por estudiante: 1 cabeza (círculo 8cm), 1 cuerpo (rectángulo 10x15cm), 2 brazos (rectángulos 3x12cm), 2 piernas (rectángulos 4x15cm).',
          '✂️ PRE-CORTE: Cortar las plantillas con anticipación. Los niños de 8 años no deben usar cúter.',
          '🧵 HILOS: Cortar 4 trozos de 50 cm por estudiante. Usar hilo de pita (más resistente que lana).',
          '📌 ENCUADERNADORES: Tener 4 por estudiante para las articulaciones.',
          '🎭 DECORACIÓN: Preparar marcadores, crayones y ojos móviles para decorar.',
          '⚠️ SEGURIDAD: Los palitos de brocheta son puntiagudos. Supervisar su uso.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra una marioneta ya armada. Hazla "bailar" moviendo los hilos. Pregunta: "¿Cómo creen que se mueve? ¿Tiene motores?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra cómo los hilos jalan las extremidades. "Cuando tú tiras el hilo, el brazo sube. Cuando sueltas, baja por gravedad".',
          '⏱️ 10 min · PASO 1 - CUERPO Y CABEZA: Entrega el cuerpo (rectángulo grande) y la cabeza (círculo). Une con 1 encuadernador en el "cuello". Decora la cara con marcadores.',
          '⏱️ 10 min · PASO 2 - BRAZOS Y PIERNAS: Entrega 2 brazos y 2 piernas. Une cada uno al cuerpo con 1 encuadernador (hombros y caderas). Verifica que giren libremente.',
          '⏱️ 10 min · PASO 3 - HILOS: Ata 1 hilo a cada extremidad (brazo izquierdo, brazo derecho, pierna izquierda, pierna derecha). Los otros extremos átalos al palito cruz.',
          '⏱️ 5 min · PRUEBA Y BAILE: Cada estudiante sostiene el palito cruz y mueve los hilos. ¡Haz que tu robot baile! Competencia: ¿quién hace la mejor coreografía?'
        ],
        erroresComunes: [
          '❌ Hilos muy cortos: La marioneta no se puede mover bien. Solución: usar hilos de 50 cm mínimo.',
          '❌ Encuadernadores muy apretados: Las extremidades no giran. Solución: aflojar un poco.',
          '❌ Hilos enredados: No se puede controlar. Solución: atar cada hilo a una parte diferente del palito cruz.',
          '❌ Cabeza muy pesada: La marioneta se cae hacia adelante. Solución: usar cartón delgado para la cabeza.',
          '❌ Extremidades muy largas: Se enredan. Solución: brazos de 12 cm, piernas de 15 cm máximo.',
          '❌ Nudos mal hechos: Los hilos se sueltan. Solución: hacer doble nudo y reforzar con cinta.'
        ],
        evaluacion: 'Rúbrica (5 puntos): La marioneta tiene 4 extremidades que se mueven (2 pts), puede "bailar" coordinadamente (2 pts), el estudiante explica cómo los hilos controlan el movimiento (1 pt).'
      },
      vistaEstudiante: {
        tema: 'Marioneta robot: construyo un robot humanoide controlado por hilos.',
        diseno: 'assets/img/robotica/bas-03/p4-marioneta-robot.png',
        materiales: ['Cartón', '4 hilos de 50 cm', '1 palito largo', '4 encuadernadores', 'Marcadores'],
        pasos: [
          'Toma el cuerpo (rectángulo grande) y la cabeza (círculo). Únelos con 1 encuadernador.',
          'Decora la cara de tu robot con marcadores. ¡Ponle ojos, boca, pelo!',
          'Agrega los 2 brazos y 2 piernas con encuadernadores (hombros y caderas).',
          'Ata 1 hilo a cada extremidad (4 hilos en total).',
          'Ata los otros extremos al palito cruz.',
          'Sostén el palito y ¡haz bailar a tu robot!'
        ],
        mision: 'Tu marioneta robot debe poder levantar ambos brazos y una pierna al mismo tiempo. ¡Inventa una coreografía y preséntala a la clase!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas03-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 3 - PROYECTO 5
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas03-t3-p5',
      titulo: 'Catapulta robotizada (lanzador mecánico)',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.3.3.1',
      tiempoMin: 45,
      presupuestoEstimado: '$3 (materiales reciclados)',
      objetivo: 'Construir una catapulta mecánica con palitos de helado y gomas elásticas que lance objetos pequeños, comprendiendo el concepto de energía potencial y cinética.',

      introduccion: `Las catapultas son máquinas antiguas que lanzan objetos usando energía almacenada. Hoy construirás tu propia catapulta con palitos de helado y gomas elásticas. ¡Aprenderás cómo la energía se guarda y se libera!`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Las catapultas medievales podían lanzar piedras de 90 kg a 300 metros de distancia. ¡Usaban el mismo principio que tu catapulta de palitos!'
      },
      paraQueSirve: `• Entender energía potencial (guardada) y cinética (en movimiento).
• Construir una máquina simple funcional.
• Aprender sobre palancas y tensión.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 Energía Potencial y Cinética',
            contenido: `<p>Dos tipos de energía:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Energía Potencial:</strong> Energía guardada. Ejemplo: una goma elástica estirada, una pelota en lo alto de una montaña.</li>
                <li><strong>Energía Cinética:</strong> Energía de movimiento. Ejemplo: una pelota rodando, un auto en marcha.</li>
                <li><strong>En la catapulta:</strong> Estiras la goma (potencial) → sueltas → la pelota vuela (cinética).</li>
              </ul>`
          },
          {
            titulo: '5.2 La Palanca',
            contenido: `<p>La catapulta es una palanca:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Punto de apoyo:</strong> Donde la palanca gira (los palitos cruzados).</li>
                <li><strong>Fuerza:</strong> La goma elástica que jala.</li>
                <li><strong>Carga:</strong> La pelota que lanzas.</li>
              </ul>
              <p>Cuanto más estires la goma, más lejos llegará la pelota.</p>`
          },
          {
            titulo: '5.3 Partes de la Catapulta',
            contenido: `<p>Tu catapulta tendrá:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Base:</strong> 7 palitos juntos (plataforma estable).</li>
                <li><strong>Brazo lanzador:</strong> 1 palito largo que se mueve.</li>
                <li><strong>Gomas elásticas:</strong> Guardan la energía.</li>
                <li><strong>Cucharita:</strong> Sostiene la pelota (puede ser una tapa de botella).</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Mecánica', explicacion: 'Funciona con palancas y gomas, sin electricidad.' },
        { titulo: 'Ajustable', explicacion: 'Puedes cambiar la fuerza estirando más o menos.' },
        { titulo: 'Reutilizable', explicacion: 'La puedes usar muchas veces.' },
        { titulo: 'Segura', explicacion: 'Lanza objetos livianos (pelotas de papel).' },
        { titulo: 'Divertida', explicacion: '¡Puedes hacer competencias de lanzamiento!' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Muy económica', explicacion: 'Palitos y gomas cuestan centavos.' },
          { titulo: 'Fácil de construir', explicacion: 'Solo necesita palitos y gomas.' },
          { titulo: 'Educativa', explicacion: 'Enseña física de forma práctica.' },
          { titulo: 'Competitiva', explicacion: 'Puedes hacer torneos de lanzamiento.' }
        ],
        desventajas: [
          { titulo: 'Precisión limitada', explicacion: 'Difícil apuntar exactamente.' },
          { titulo: 'Alcance corto', explicacion: 'Solo lanza a 2-3 metros.' },
          { titulo: 'Gomas se desgastan', explicacion: 'Hay que cambiarlas cada cierto tiempo.' },
          { titulo: 'No es programable', explicacion: 'Tú controlas cuándo lanzar.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Mi Catapulta vs Catapulta Medieval',
        columnas: ['Característica', 'Mi Catapulta', 'Catapulta Medieval'],
        filas: [
          ['Material', 'Palitos de helado', 'Madera de árbol'],
          ['Energía', 'Gomas elásticas', 'Cuerdas tensadas'],
          ['Alcance', '2-3 metros', '300 metros'],
          ['Proyectil', 'Pelota de papel', 'Piedra de 90 kg'],
          ['Costo', '$3', '$10,000 (en esa época)']
        ]
      },
      videos: [
        { titulo: 'Catapulta de Palitos de Helado', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:45' },
        { titulo: 'Energía Potencial y Cinética', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:50' },
        { titulo: 'Catapultas Medievales', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:20' }
      ],

      materiales: [
        '10 palitos de helado (de madera, planos)',
        '4 gomas elásticas (de las que vienen en el pelo o de oficina)',
        '1 tapa de botella pequeña (para la cucharita)',
        'Cinta adhesiva',
        'Pelotas de papel (para lanzar)',
        'Tijeras (uso del docente)',
        'Opcional: silicón frío para reforzar',
        'Regla para medir distancia de lanzamiento'
      ],
      diseno: 'assets/img/robotica/bas-03/p5-catapulta-palitos.png',
      vistaDocente: {
        preparacion: [
          '🥢 PALITOS: Comprar palitos de helado planos (no redondos). Tener 12 por estudiante (2 de repuesto).',
          '🔵 GOMAS: Usar gomas elásticas medianas (ni muy flojas ni muy duras). Tener 6 por estudiante.',
          '🎯 OBJETIVOS: Preparar pelotas de papel del mismo tamaño (2 cm de diámetro) para lanzar.',
          '📏 PISTA: Marcar en el piso distancias: 1m, 2m, 3m con cinta adhesiva.',
          '🏆 COMPETENCIA: Preparar un torneo: cada estudiante lanza 3 veces, se suma la distancia.',
          '⚠️ SEGURIDAD: Establecer regla: "Solo se lanza cuando el profe dice OK". Nadie frente a la catapulta.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra video corto de catapulta medieval lanzando. Pregunta: "¿Cómo creen que guardan la energía para lanzar tan lejos?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra energía potencial (goma estirada) → cinética (pelota volando). "La goma guarda energía como un resorte".',
          '⏱️ 10 min · PASO 1 - BASE: Apila 7 palitos uno sobre otro. Ata los extremos con gomas elásticas (bien apretados). Esta es la base estable.',
          '⏱️ 10 min · PASO 2 - BRAZO LANZADOR: Toma 2 palitos y únelos en un extremo con una goma (como tijeras). Este será el brazo que se mueve.',
          '⏱️ 10 min · PASO 3 - ENSAMBLAJE: Inserta el brazo lanzador entre la base (como una tijera entre los dedos). Ata con goma en el medio. Pega la tapa de botella en la punta del brazo (cucharita).',
          '⏱️ 5 min · PRUEBA Y TORNEO: Coloca una pelota de papel en la cucharita. Estira el brazo hacia atrás y suelta. ¡Mide la distancia! Torneo: ¿quién lanza más lejos?'
        ],
        erroresComunes: [
          '❌ Gomas muy flojas: La catapulta no tiene fuerza. Solución: usar gomas más tensas o agregar más gomas.',
          '❌ Base inestable: La catapulta se voltea al lanzar. Solución: asegurar bien los 7 palitos con 2 gomas en cada extremo.',
          '❌ Brazo muy corto: No tiene palanca suficiente. Solución: usar 2 palitos largos para el brazo.',
          '❌ Cucharita muy pequeña: La pelota se cae. Solución: usar tapa de botella grande o hacer una con cartón.',
          '❌ Lanzamiento hacia arriba: La pelota sube mucho pero no avanza. Solución: ajustar el ángulo de la cucharita.',
          '❌ Gomas se rompen: Tener repuestos. Las gomas viejas se quiebran.'
        ],
        evaluacion: 'Rúbrica (5 puntos): La catapulta funciona y lanza (2 pts), la pelota llega al menos 1 metro (2 pts), el estudiante explica energía potencial y cinética (1 pt). Bono: +1 pt si gana el torneo.'
      },
      vistaEstudiante: {
        tema: 'Catapulta mecánica: lanzo objetos con energía de gomas elásticas.',
        diseno: 'assets/img/robotica/bas-03/p5-catapulta-palitos.png',
        materiales: ['10 palitos de helado', '4 gomas elásticas', '1 tapa de botella', 'Cinta adhesiva', 'Pelotas de papel'],
        pasos: [
          'Apila 7 palitos y átalos con gomas en los extremos: ¡esa es la base!',
          'Toma 2 palitos y únelos en un extremo con una goma: ¡ese es el brazo!',
          'Inserta el brazo en la base y ata con goma en el medio.',
          'Pega la tapa de botella en la punta del brazo (será la cucharita).',
          'Coloca una pelota de papel en la cucharita.',
          'Estira el brazo hacia atrás y ¡SUELTA! Mide qué tan lejos llega.'
        ],
        mision: 'Tu catapulta debe lanzar una pelota de papel al menos 2 metros. ¡Participa en el torneo de la clase! ¿Quién lanza más lejos?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas03-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 3 - PROYECTO 6
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas03-t3-p6',
      titulo: 'Robot vibrador (Bristlebot) con motor de juguete viejo',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.3.3.2',
      tiempoMin: 45,
      presupuestoEstimado: '$5 (motor reciclado + materiales)',
      objetivo: 'Construir un robot vibrador usando un motor DC reciclado de un juguete viejo, comprendiendo cómo la vibración genera movimiento.',

      introduccion: `¿Tienes un juguete viejo que ya no funciona? ¡No lo botes! Adentro tiene un motor pequeño que podemos reutilizar. Hoy construirás un "Bristlebot": un robot que se mueve vibrando, usando un motor reciclado y un cepillo de dientes.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Los teléfonos celulares vibran gracias a un motorcito muy parecido al que usaremos. Cuando te llega un mensaje, ese motorcito gira y hace vibrar todo el teléfono.'
      },
      paraQueSirve: `• Aprender a reciclar motores de juguetes viejos.
• Entender cómo la vibración genera movimiento.
• Construir un robot autónomo (se mueve solo).`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 ¿Qué es un Motor DC?',
            contenido: `<p>Un motor DC (de corriente directa) convierte electricidad en movimiento:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Entrada:</strong> Electricidad (de una pila).</li>
                <li><strong>Salida:</strong> Movimiento de rotación (gira).</li>
                <li><strong>Ejemplos:</strong> Ventiladores, juguetes, licuadoras.</li>
              </ul>
              <p>En nuestro proyecto, el motor tendrá un peso desbalanceado que lo hará VIBRAR en vez de girar suavemente.</p>`
          },
          {
            titulo: '6.2 La Vibración como Movimiento',
            contenido: `<p>Cuando algo vibra rápidamente:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ejemplo 1:</strong> Si pones un celular vibrando en la mesa, se mueve solo.</li>
                <li><strong>Ejemplo 2:</strong> Las cerdas del cepillo de dientes actúan como "patas" que empujan.</li>
                <li><strong>En nuestro robot:</strong> La vibración + cerdas inclinadas = movimiento hacia adelante.</li>
              </ul>`
          },
          {
            titulo: '6.3 Cómo Reciclar un Motor',
            contenido: `<p>Pasos para sacar un motor de un juguete viejo:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Abre el juguete con destornillador (con ayuda de un adulto).</li>
                <li>Identifica el motorcito (cilindro pequeño con 2 cables).</li>
                <li>Corta los cables dejando 5 cm de largo.</li>
                <li>Prueba con una pila: si gira, ¡funciona!</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Autónomo', explicacion: 'Se mueve solo cuando enciendes el motor.' },
        { titulo: 'Vibrador', explicacion: 'Se mueve vibrando, no con ruedas.' },
        { titulo: 'Reciclado', explicacion: 'Usa motor de juguete viejo.' },
        { titulo: 'Simple', explicacion: 'Pocas piezas, fácil de armar.' },
        { titulo: 'Divertido', explicacion: '¡Se mueve solo y hace ruido!' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Económico', explicacion: 'Reutilizas motor de juguete viejo.' },
          { titulo: 'Autónomo', explicacion: 'Se mueve solo con la pila.' },
          { titulo: 'Ecológico', explicacion: 'Reciclas en vez de botar.' },
          { titulo: 'Educativo', explicacion: 'Enseña sobre motores y vibración.' }
        ],
        desventajas: [
          { titulo: 'No se puede controlar', explicacion: 'Va en la dirección que quiera.' },
          { titulo: 'Ruidoso', explicacion: 'El motor hace vibración sonora.' },
          { titulo: 'Pilas se agotan', explicacion: 'Necesitas cambiar las pilas.' },
          { titulo: 'Frágil', explicacion: 'Las cerdas se pueden doblar.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Mi Bristlebot vs Robot con Ruedas',
        columnas: ['Característica', 'Bristlebot (vibración)', 'Robot con Ruedas'],
        filas: [
          ['Movimiento', 'Vibración', 'Ruedas girando'],
          ['Control de dirección', 'No tiene (aleatorio)', 'Sí (con volante)'],
          ['Terreno', 'Solo superficies lisas', 'Varios terrenos'],
          ['Complejidad', 'Muy simple', 'Más complejo'],
          ['Costo', '$5', '$15-20']
        ]
      },
      videos: [
        { titulo: 'Cómo Hacer un Bristlebot', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '04:30' },
        { titulo: 'Motores DC Explicados', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '05:15' },
        { titulo: 'Reciclaje de Juguetes Electrónicos', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:40' }
      ],

      materiales: [
        '1 motor DC pequeño (reciclado de juguete viejo)',
        '1 cepillo de dientes viejo (las cerdas serán las "patas")',
        '1 pila de botón CR2032 o 2 pilas AA con portapilas',
        'Cinta adhesiva de doble cara',
        'Cables delgados (puedes sacar del mismo juguete)',
        '1 peso pequeño (tuerca o moneda) para desbalancear el motor',
        'Tijeras (uso del docente)',
        'Opcional: ojos móviles, marcadores para decorar',
        'Cinta aislante negra'
      ],
      diseno: 'assets/img/robotica/bas-03/p6-bristlebot-motor.png',
      vistaDocente: {
        preparacion: [
          '🎮 RECOLECCIÓN DE MOTORES: Pedir con 2 semanas de anticipación que traigan juguetes electrónicos viejos que ya no funcionen (carros, robots, muñecas con sonido).',
          '🪥 CEPILLOS: Pedir que traigan cepillos de dientes viejos (los que ya no usan). Tener 5 de repuesto.',
          '🔋 PILAS: Comprar pilas de botón CR2032 (son las más seguras para niños) o portapilas AA. Tener 10 de repuesto.',
          '⚖️ PESOS: Conseguir tuercas pequeñas o monedas de 1 centavo para desbalancear el motor.',
          '🔧 HERRAMIENTAS: Tener destornilladores pequeños para abrir juguetes. Solo el docente los usa.',
          '⚠️ SEGURIDAD: Supervisar el manejo de motores y cables. No dejar que los niños toquen los cables pelados con la pila conectada (puede calentar).'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra un Bristlebot ya armado funcionando. Vibra y se mueve solo por la mesa. Pregunta: "¿Cómo creen que se mueve sin ruedas?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra cómo la vibración + cerdas inclinadas = movimiento. Muestra un motor de juguete viejo. "Este motorcito hacía girar las ruedas, ahora lo usaremos para vibrar".',
          '⏱️ 10 min · PASO 1 - RECICLAR MOTOR: Con ayuda del docente, abrir 1 juguete viejo por grupo. Identificar el motor (cilindro plateado con 2 cables). Cortar cables dejando 5 cm. Probar con pila: debe girar.',
          '⏱️ 10 min · PASO 2 - PREPARAR CEPILLO: Cortar el mango del cepillo dejando solo la cabeza con cerdas (3 cm). Las cerdas deben estar inclinadas hacia un lado (si están rectas, doblarlas con cuidado).',
          '⏱️ 10 min · PASO 3 - ARMAR ROBOT: Pegar el motor encima del cepillo con cinta doble cara. Agregar el peso (tuerca) en el eje del motor para desbalancear. Conectar cables a la pila. ¡Debe vibrar!',
          '⏱️ 5 min · PRUEBA Y CARRERA: Colocar el Bristlebot en la mesa. Encender (conectar cables a pila). ¡Se mueve solo! Competencia: ¿cuál robot llega más lejos en 10 segundos?'
        ],
        erroresComunes: [
          '❌ Motor no gira: Puede estar dañado. Solución: probar con otra pila. Si no funciona, usar otro motor.',
          '❌ Robot no se mueve: Las cerdas están muy rectas. Solución: doblarlas ligeramente hacia un lado.',
          '❌ Robot gira en círculos: El peso está mal puesto. Solución: centrar la tuerca en el eje del motor.',
          '❌ Cables se sueltan: La cinta no sostiene bien. Solución: usar cinta aislante en vez de cinta adhesiva normal.',
          '❌ Pila se agota rápido: Los Bristlebots consumen mucha energía. Solución: tener pilas de repuesto.',
          '❌ Robot muy pesado: No vibra bien. Solución: usar cepillo de cerdas suaves, no duras.',
          '❌ Motor se calienta: Normal después de 1 minuto. Solución: apagar y dejar enfriar 30 segundos.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El robot vibra y se mueve solo (2 pts), llega al menos 30 cm en 10 segundos (2 pts), el estudiante explica cómo funciona la vibración (1 pt). Bono: +1 pt si gana la carrera.'
      },
      vistaEstudiante: {
        tema: 'Robot vibrador (Bristlebot): reciclo un motor y creo un robot que se mueve solo.',
        diseno: 'assets/img/robotica/bas-03/p6-bristlebot-motor.png',
        materiales: ['Motor de juguete viejo', 'Cepillo de dientes', 'Pila de botón', 'Cinta doble cara', 'Tuerca pequeña'],
        pasos: [
          'Con ayuda del profe, saca el motor de un juguete viejo.',
          'Corta el mango del cepillo dejando solo las cerdas.',
          'Pega el motor encima del cepillo con cinta doble cara.',
          'Agrega una tuerca pequeña en el eje del motor (para que vibre).',
          'Conecta los cables del motor a la pila.',
          '¡Observa cómo tu robot se mueve solo vibrando!'
        ],
        mision: 'Tu Bristlebot debe moverse al menos 50 cm sin ayuda. ¡Participa en la carrera de robots! ¿Cuál llega más lejos en 10 segundos?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas03-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_03 = robotica_bas_03;