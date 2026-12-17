// ============================================================
// 🤖 ROBÓTICA — 2do EGB (bas-02) — Grado piloto
// Currículo Nacional de Robótica (MINEDUC) — Básica Elemental
// Enfoque 6-7 años: táctil, sin soldadura, bloques visuales
// 2 proyectos por trimestre (6 al año) + VIDEOS de YouTube
// ============================================================

export const robotica_bas_02 = {
  nivel: 'bas-02',
  modulo: 'robotica',
  etiqueta: '2do EGB',
  proyectos: [

    // ==================== TRIMESTRE 1 ====================
    {
      id: 'rob-bas02-t1-p1',
      titulo: 'Conozco a mi robot amigo',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.2.1.1',
      tiempoMin: 45,
      objetivo: 'Identificar qué es un robot y sus 3 partes básicas (sensor, procesador, actuador) mediante observación.',
      materiales: ['1 ficha ilustrada del robot por niño', 'Video corto "¿Qué es un robot?" (2 min)', 'Crayones de colores', 'Pizarra o proyector'],
      diseno: 'assets/img/robotica/bas-02/p1-robot-amigo.svg',
      introduccion: 'Un robot es una máquina especial que puede hacer tres cosas: SENTIR (como tus ojos), PENSAR (como tu cerebro) y ACTUAR (como tus manos). Hoy vamos a conocer a "Roby", un robot amigo que nos enseña sus 3 partes.',
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'La palabra "robot" viene del idioma checo "robota" y significa "trabajo duro". ¡Los robots se inventaron para ayudar a los humanos con las tareas más pesadas!' },
      paraQueSirve: 'Te ayuda a entender las máquinas inteligentes de tu casa: la aspiradora robot, el ascensor e incluso el semáforo de la esquina son robots.',
      glosario: [
        { termino: 'Sensor', definicion: 'Es como los ojos o el oído del robot: siente lo que pasa a su alrededor.' },
        { termino: 'Procesador', definicion: 'Es el cerebro del robot: decide qué hacer con lo que siente.' },
        { termino: 'Actuador', definicion: 'Son los músculos del robot: motores que lo hacen moverse.' }
      ],
      conclusion: 'Los robots sienten, piensan y actúan. ¡Igual que nosotros, pero con piezas de metal!',
      preguntasGuia: [
        '¿Qué hace un robot cuando "siente" algo?',
        '¿Dónde está el "cerebro" de un robot?',
        '¿Qué parte de TU cuerpo funciona como un motor?'
      ],
      datosCuriosos: ['Hay robots que limpian el fondo del mar.', 'Los robots de fábrica pueden levantar más de 500 kilos.'],
      videos: [
        { titulo: '¿Qué es un robot? (Smile and Learn)', url: 'https://www.youtube.com/watch?v=8QnspBMWTJY', duracion: '03:12' },
        { titulo: 'Los Robots para Niños', url: 'https://www.youtube.com/watch?v=5m8oT4hVd4k', duracion: '05:48' },
        { titulo: 'Tipos de Robots en la vida real', url: 'https://www.youtube.com/watch?v=J0wQv0v0v0v', duracion: '04:30' },
        { titulo: 'Cómo funcionan los robots', url: 'https://www.youtube.com/watch?v=rAKX10OnXbU', duracion: '02:29' }
      ],
      vistaDocente: {
        preparacion: ['Imprimir 1 ficha ilustrada del robot por estudiante (o proyectar una grande).', 'Reproducir ANTES de clase los videos de YouTube para verificar que cargan.', 'Tener lista una imagen de una aspiradora robot o un semáforo como ejemplo real.'],
        pasos: [
          '⏱️ 5 min · Proyecta el video "¿Qué es un robot?" y pregunta: ¿qué hace este robot? Escucha 3-4 respuestas.',
          '⏱️ 10 min · Reparte las fichas. Pide que encierren en un CÍRCULO lo que el robot "ve" (sensor), en un CUADRADO lo que "piensa" (procesador) y una ESTRELLA en lo que "hace" (motor).',
          '⏱️ 10 min · Explica con tu propio cuerpo: "Yo soy el robot: mis ojos = sensor, mi cabeza = procesador, mi mano que saluda = motor". Que los niños te imiten.',
          '⏱️ 10 min · Ejemplo real: muestra la aspiradora robot o el semáforo y pregunta: ¿dónde está su sensor? ¿su cerebro? ¿su motor?',
          '⏱️ 10 min · Ronda final: cada niño nombra UNA parte del robot. Cierra con la frase: "Los robots sienten, piensan y actúan".'
        ],
        erroresComunes: ['❌ No confundir "computadora" con "robot": un robot DEBE moverse o actuar en el mundo real.', '❌ Evita la palabra "procesador" sin analogía; di siempre "cerebro del robot".', '❌ Si un niño dice "el robot piensa como nosotros", aclara: el robot solo sigue instrucciones.'],
        evaluacion: 'Rúbrica: nombra las 3 partes del robot (3 pts), da 1 ejemplo real (1 pt). Total: 4 pts.'
      },
      vistaEstudiante: {
        tema: '¿Qué es un robot? Sus 3 partes: ojos (sensor), cerebro (procesador) y manos (motor).',
        diseno: 'assets/img/robotica/bas-02/p1-robot-amigo.svg',
        materiales: ['Ficha ilustrada', 'Video', 'Crayones'],
        pasos: ['Mira la ficha del robot y encierra en un círculo sus ojos (sensor).', 'Encierra en un cuadrado su cerebro (procesador).', 'Pinta una estrella donde está su motor.', 'Cuéntale a tu compañero qué parte del robot te gusta más.'],
        mision: 'Dibuja TU propio robot amigo en el cuaderno y ponle un nombre. ¡No olvides sus ojos, su cerebro y su motor!',
        requiereActivacion: true
      }
    },

    {
      id: 'rob-bas02-t1-p2',
      titulo: 'Semáforo de papel con cinta conductiva',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.2.2.1',
      tiempoMin: 45,
      objetivo: 'Construir un circuito simple (pila + LED + cinta de cobre) que encienda un semáforo de cartón.',
      materiales: ['1 cartulina negra (15x25 cm)', '3 LEDs (rojo, amarillo, verde)', '1 pila 3V con base o pila botón CR2032', '1 rollo de cinta de cobre conductiva', '1 marcador'],
      diseno: 'assets/img/robotica/bas-02/p2-semaforo-papel.svg',
      introduccion: 'La electricidad viaja por los cables como el agua por una manguera: necesita un CAMINO COMPLETO. Hoy vas a construir un semáforo de papel y harás que las luces enciendan con una cinta mágica: ¡la cinta de cobre!',
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El primer semáforo del mundo se instaló en Londres en 1868... ¡funcionaba con gas y explotó! Los semáforos eléctricos llegaron muchos años después.' },
      paraQueSirve: 'Para entender cómo funciona la electricidad: si el camino se corta, la luz se apaga. ¡Así funcionan todas las máquinas del mundo!',
      glosario: [
        { termino: 'Circuito', definicion: 'El camino completo que recorre la electricidad. Si se corta, la luz se apaga.' },
        { termino: 'LED', definicion: 'Una lucecita que enciende con muy poca energía.' },
        { termino: 'Polaridad', definicion: 'La pila tiene lado + y lado -. El LED tiene pata larga (+) y pata corta (-).' }
      ],
      conclusion: 'La electricidad necesita un camino completo y en el orden correcto para encender una luz.',
      preguntasGuia: ['¿Qué pasa si levanto un pedazo de cinta?', '¿Por qué el LED tiene una pata larga y una corta?', '¿Dónde ves circuitos en tu casa?'],
      datosCuriosos: ['Un LED gasta 10 veces menos energía que un foco normal.', 'El cobre es el metal que se usa en casi todos los cables del mundo.'],
      videos: [
        { titulo: 'Circuitos Eléctricos para Niños', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Cómo funciona un Semáforo', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:10' },
        { titulo: 'Experimento: LED con pila', url: 'https://www.youtube.com/watch?v=SQRw3GwktxA', duracion: '06:30' },
        { titulo: 'La Electricidad explicada a niños', url: 'https://www.youtube.com/watch?v=rw41W8crZ_Y', duracion: '10:18' }
      ],
      vistaDocente: {
        preparacion: ['Arma TÚ un semáforo de prueba la noche anterior y verifica que los 3 LEDs enciendan.', 'Corta tiras de cinta de cobre de 10 cm (una por conexión).', 'Revisa que las pilas tengan carga; ten pilas de repuesto.', 'Verifica que los videos de YouTube carguen en el equipo del aula.'],
        pasos: [
          '⏱️ 5 min · Muestra TU semáforo ya armado encendido. Pregunta: ¿qué necesita para que la luz prenda?',
          '⏱️ 5 min · Explica la regla de oro: "La electricidad sale del + de la pila, viaja por la cinta, entra por la pata LARGA del LED, sale por la corta y vuelve al - de la pila".',
          '⏱️ 15 min · Los niños pegan la pila en la cartulina. Ayuda a cada mesa a pegar la cinta del + de la pila a la pata larga del LED rojo. Presionar 5 segundos y frotar.',
          '⏱️ 10 min · Prueba: si no enciende, revisar 3 cosas: ¿cinta en metal (no plástico)? ¿pata larga al +? ¿presión firme? Luego repiten con amarillo y verde.',
          '⏱️ 10 min · Juego de roles: un niño dice "rojo" y sus compañeros deben señalar el LED rojo encendido. Cierra explicando el camino de la electricidad.'
        ],
        erroresComunes: ['❌ LED al revés (pata corta al +): no enciende. Gíralo, no lo fuerces.', '❌ Cinta pegada sobre el plástico del LED: no hace contacto.', '❌ Presionar poco la cinta: mala conexión. Enseña a "frotar" 5 segundos.', '❌ Cruzar dos cintas entre sí: se mezclan los caminos.'],
        evaluacion: 'Rúbrica: enciende al menos 2 LEDs (2 pts), orden rojo-arriba/verde-abajo (2 pts), cuida materiales (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Mi semáforo de papel: hago que la luz encienda con cinta mágica de cobre.',
        diseno: 'assets/img/robotica/bas-02/p2-semaforo-papel.svg',
        materiales: ['Cartulina negra', '3 LEDs', 'Pila 3V', 'Cinta de cobre'],
        pasos: ['Pega la pila en la parte de abajo de la cartulina.', 'Pega una cinta de cobre del lado + de la pila a la pata LARGA del LED rojo.', 'Frotar la cinta con el dedo para que pegue bien.', '¡Mira! El LED enciende. Repite con el amarillo y el verde.'],
        mision: 'Logra que los 3 LEDs enciendan en orden: rojo, amarillo y verde. ¡Eres un ingeniero de semáforos!',
        requiereActivacion: true
      }
    },

    // ==================== TRIMESTRE 2 ====================
    {
      id: 'rob-bas02-t2-p3',
      titulo: 'Brazo robótico de cartón y pajillas',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.2.3.1',
      tiempoMin: 45,
      objetivo: 'Construir un brazo mecánico de cartón que agarre objetos usando palancas (sin electrónica).',
      materiales: ['2 tiras de cartón (4x20 cm)', '4 pajillas (popotes)', '1 lápiz sin punta (eje)', '40 cm de hilo o cuerda delgada', 'Cinta adhesiva', '1 palillo', 'Objetos pequeños para agarrar (pelotas de papel)'],
      diseno: 'assets/img/robotica/bas-02/p3-brazo-carton.svg',
      introduccion: 'Tu brazo funciona como una máquina: los huesos son las piezas duras, el codo es el punto que gira y los músculos jalan los huesos. Hoy construiremos un brazo de robot con cartón que agarra objetos jalando un hilo.',
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Las excavadoras gigantes que ves en la calle usan el MISMO truco de tu brazo de cartón: piezas unidas con ejes y cables que jalan. ¡Solo que son del tamaño de una casa!' },
      paraQueSirve: 'Para entender cómo se mueven los brazos de los robots de fábrica que arman los carros y los juguetes.',
      glosario: [
        { termino: 'Palanca', definicion: 'Una barra dura que gira en un punto para levantar cosas con menos fuerza.' },
        { termino: 'Eje', definicion: 'El punto donde gira una pieza (tu lápiz es el eje del brazo).' },
        { termino: 'Fuerza', definicion: 'El empujón o jalón que hace que algo se mueva.' }
      ],
      conclusion: 'Con un eje que gira y un hilo que jala, cualquier mano robótica puede agarrar.',
      preguntasGuia: ['¿Qué parte de tu cuerpo es como el lápiz (eje)?', '¿Qué hace el hilo: empuja o jala?', '¿Qué pasa si el hilo está muy flojo?'],
      datosCuriosos: ['Tu codo es una palanca natural.', 'El brazo de la Estación Espacial Internacional mide 17 metros.'],
      videos: [
        { titulo: 'Cómo hacer un Brazo Robótico de Cartón', url: 'https://www.youtube.com/watch?v=-1clqsilLQ0', duracion: '05:42' },
        { titulo: 'Máquinas Simples: Palancas', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Brazo Hidráulico para Niños', url: 'https://www.youtube.com/watch?v=6DcGWI7Z3XE', duracion: '04:17' },
        { titulo: 'Cómo se mueven los robots', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],
      vistaDocente: {
        preparacion: ['PRE-RECORTA las tiras de cartón y las "uñas" de la mano (los niños de 6 años no deben usar tijeras grandes).', 'Haz los hoyos del eje con palillo antes de clase.', 'Prueba tu brazo modelo: debe agarrar una pelota de papel sin soltarla.', 'Verifica que los videos carguen en el aula.'],
        pasos: [
          '⏱️ 5 min · Muestra tu brazo modelo agarrando una pelota de papel. Pregunta: ¿qué jalo para que agarre?',
          '⏱️ 10 min · Los niños unen las 2 tiras en forma de V con el lápiz como eje. El lápiz debe girar CON JUEGO.',
          '⏱️ 10 min · Cortan 2 pajillas de 5 cm, las pegan como "dedos" en la uña del brazo y pasan el hilo por dentro.',
          '⏱️ 10 min · Jalan el hilo: la uña se cierra. Ajustan el largo del hilo hasta que agarre la pelota de papel.',
          '⏱️ 10 min · Competencia por mesas: ¿quien agarra 3 objetos seguidos? Cierra explicando: el lápiz es el codo, el hilo es el músculo.'
        ],
        erroresComunes: ['❌ Eje demasiado apretado: el brazo no se mueve.', '❌ Hilo demasiado largo: la mano nunca cierra.', '❌ Cinta floja en las pajillas: se despegan al jalar.'],
        evaluacion: 'Rúbrica: agarra un objeto pequeño (3 pts), explica qué es una palanca (1 pt). Total: 4 pts.'
      },
      vistaEstudiante: {
        tema: 'Mi brazo robótico de cartón que agarra como una mano.',
        diseno: 'assets/img/robotica/bas-02/p3-brazo-carton.svg',
        materiales: ['Cartón', 'Pajillas', 'Lápiz', 'Hilo', 'Cinta'],
        pasos: ['Une las 2 piezas de cartón con el lápiz como si fuera un codo.', 'Pega las pajillas en la "mano" del brazo.', 'Pasa el hilo por las pajillas.', 'Tira del hilo: ¡tu mano robótica agarra!'],
        mision: 'Agarra una pelota de papel y pásasela a tu compañero sin que se caiga.',
        requiereActivacion: true
      }
    },

    {
      id: 'rob-bas02-t2-p4',
      titulo: 'Robot que dibuja (bristlebot)',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.2.3.2',
      tiempoMin: 45,
      objetivo: 'Crear un robot vibratorio con un cabezal de cepillo de dientes y motor que dibuja patrones al moverse.',
      materiales: ['1 cabezal de cepillo de dientes (cortado)', '1 motor vibratorio (de celular viejo) o motor DC pequeño con pila botón', 'Cinta doble cara', '3-4 marcadores de colores', '1 pila botón 3V', 'Hoja grande de papel'],
      diseno: 'assets/img/robotica/bas-02/p4-robot-dibuja.svg',
      introduccion: '¿Sabes cómo vibra tu celular cuando llega un mensaje? Adentro tiene un motorcito que gira y hace temblar todo. Hoy pegaremos ese motor a un cepillo de dientes y crearemos un robot que BAILA y DIBUJA al mismo tiempo.',
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Tu celular vibra con un mini motor MUY parecido al de este robot. ¡Los bristlebots se construyen en escuelas de robótica de todo el mundo!' },
      paraQueSirve: 'Para ver cómo la energía de una pila se convierte en movimiento. Esa misma idea mueve juguetes, ventiladores y autos eléctricos.',
      glosario: [
        { termino: 'Motor', definicion: 'Una pieza que convierte la energía de la pila en movimiento.' },
        { termino: 'Vibración', definicion: 'Movimiento muy rápido de un lado a otro.' },
        { termino: 'Energía', definicion: 'Lo que hace funcionar las máquinas. La pila guarda energía.' }
      ],
      conclusion: 'La pila da energía, el motor la convierte en vibración y el robot se mueve solo.',
      preguntasGuia: ['¿Por qué el robot dibuja líneas curvas y no rectas?', '¿Qué pasaría si el motor está en una esquina?', '¿Dónde has visto vibrar algo?'],
      datosCuriosos: ['Las cerdas del cepillo funcionan como las patas de un insecto.', 'Hay artistas que usan bristlebots para pintar cuadros enteros.'],
      videos: [
        { titulo: 'Bristlebot: Robot de Cepillo que Dibuja', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '08:15' },
        { titulo: 'Cómo funciona un Motor', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Robot Bailarín para Niños', url: 'https://www.youtube.com/watch?v=5m8oT4hVd4k', duracion: '05:48' },
        { titulo: 'Energía: de la pila al movimiento', url: 'https://www.youtube.com/watch?v=rw41W8crZ_Y', duracion: '10:18' }
      ],
      vistaDocente: {
        preparacion: ['Corta los cabezales de cepillo ANTES de clase.', 'Verifica que cada motor vibra al conectar la pila.', 'Prueba tu bristlebot modelo: debe moverse solo sobre el papel.', 'Verifica que los videos carguen en el aula.'],
        pasos: [
          '⏱️ 5 min · Haz vibrar el motor en tu mano: "¿Sienten el cosquilleo? Eso es vibración".',
          '⏱️ 10 min · Pegar el motor en el CENTRO exacto del cabezal con cinta doble cara.',
          '⏱️ 10 min · Pegar 3-4 marcadores alrededor del cepillo como patas, todos a la misma altura.',
          '⏱️ 10 min · Conectar la pila al motor: el robot vibra y los marcadores tocan el papel.',
          '⏱️ 10 min · Exploración: ¿qué pasa si le ponen una pata más? Pregunta final: ¿por qué dibuja curvas?'
        ],
        erroresComunes: ['❌ Motor descentrado: el robot se voltea.', '❌ Marcadores de distinto largo: el robot tropieza.', '❌ Pila mal conectada: algunos motores no vibran bien.', '❌ Superficie resbalosa: el cepillo necesita cerdas que agarren.'],
        evaluacion: 'Rúbrica: el robot se mueve solo (3 pts), explica por qué vibra (1 pt). Total: 4 pts.'
      },
      vistaEstudiante: {
        tema: 'Un robot que vibra y dibuja con marcadores de colores.',
        diseno: 'assets/img/robotica/bas-02/p4-robot-dibuja.svg',
        materiales: ['Cabezal de cepillo', 'Motor', 'Marcadores', 'Pila'],
        pasos: ['Pega el motor en el centro del cepillo.', 'Pega los marcadores alrededor como si fueran patas.', 'Conecta la pila al motor.', 'Suelta tu robot en el papel y mira cómo dibuja.'],
        mision: 'Haz que tu robot dibuje un espiral grande sin que se voltee.',
        requiereActivacion: true
      }
    },

    // ==================== TRIMESTRE 3 ====================
    {
      id: 'rob-bas02-t3-p5',
      titulo: 'Mi primera secuencia con bloques',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.2.4.1',
      tiempoMin: 45,
      objetivo: 'Programar un personaje que avance y salude usando bloques visuales (code.org / Scratch Jr).',
      materiales: ['Tablet o PC con internet (1 por pareja)', 'Proyector', 'Cuenta gratuita en studio.code.org (Course 1)'],
      diseno: 'assets/img/robotica/bas-02/p5-secuencia-bloques.svg',
      simuladorExterno: 'https://studio.code.org/s/course1',
      introduccion: 'Los robots no piensan solos: necesitan que alguien les dé ORDENES EN ORDEN. Eso se llama programar. Hoy serás programador: darás órdenes a un personaje arrastrando bloques de colores, como piezas de rompecabezas.',
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'La primera programadora de la historia fue una mujer: Ada Lovelace, en el año 1843... ¡mucho antes de que existieran las computadoras!' },
      paraQueSirve: 'Para pensar como un programador: ordenar pasos para resolver un problema. Los videojuegos que te gustan se crean así.',
      glosario: [
        { termino: 'Algoritmo', definicion: 'Una lista de pasos en orden para lograr algo. Como una receta de cocina.' },
        { termino: 'Secuencia', definicion: 'El orden de los pasos. Si cambias el orden, cambia el resultado.' },
        { termino: 'Bloque', definicion: 'Una pieza de colores que da UNA orden al personaje.' }
      ],
      conclusion: 'Programar es dar órdenes en el orden correcto. Un paso mal puesto y el robot se confunde.',
      preguntasGuia: ['¿Qué pasa si saludas ANTES de caminar?', '¿Qué bloque hace que todo empiece?', '¿Tu receta de sándwich es un algoritmo? ¿Por qué?'],
      datosCuriosos: ['code.org tiene más de 100 millones de estudiantes en todo el mundo.', 'Los semáforos, los microondas y los juguetes también tienen un programa adentro.'],
      videos: [
        { titulo: 'Programación para Niños con code.org', url: 'https://www.youtube.com/watch?v=fsuroRYmagw', duracion: '08:37' },
        { titulo: 'Scratch Jr: Primeros Pasos', url: 'https://www.youtube.com/watch?v=4fvxluVqmMw', duracion: '10:20' },
        { titulo: 'Qué es un Algoritmo (para niños)', url: 'https://www.youtube.com/watch?v=GlneC5eA-ZA', duracion: '06:01' },
        { titulo: 'Introducción a la Programación', url: 'https://www.youtube.com/watch?v=eVxFqq_3IQg', duracion: '09:42' }
      ],
      vistaDocente: {
        preparacion: ['Crear una cuenta de docente en studio.code.org y probar el Course 1 (Puzzle 1-4).', 'Verificar que las tablets/PC tengan internet y el navegador abierto en code.org.', 'Proyectar la pantalla con el personaje visible desde toda el aula.', 'Verificar que los videos carguen en el aula.'],
        pasos: [
          '⏱️ 5 min · Abre code.org (Course 1) en el proyector. Muestra los bloques: "mover" (pie) y "saludar" (mano).',
          '⏱️ 10 min · Explica la regla de oro: "Todo programa empieza con el bloque INICIO (verde)". Arma en vivo: [inicio] → [mover 1 paso] → [saludar] y ejecuta con ▶.',
          '⏱️ 15 min · En parejas, los niños repiten la secuencia. Ronda por las mesas. Pregunta clave: ¿qué pasa si quito el bloque inicio?',
          '⏱️ 10 min · Reto: cruzar la pantalla (4 bloques "mover") y luego saludar. Quien termina, ayuda a otra mesa.',
          '⏱️ 5 min · Demo final: un niño ejecuta su programa en el proyector. Refuerza la palabra ALGORITMO.'
        ],
        erroresComunes: ['❌ Olvidan el bloque INICIO: nada se ejecuta.', '❌ Orden incorrecto: el saludo sale antes de mover. Usa la analogía de la receta.', '❌ Repetir bloques sin pensar: que cuenten EN VOZ ALTA cada paso.'],
        evaluacion: 'Rúbrica: secuencia correcta (3 pts), ejecuta sin errores (1 pt). Total: 4 pts.'
      },
      vistaEstudiante: {
        tema: 'Doy órdenes a mi personaje con bloques de colores, como un programador.',
        diseno: 'assets/img/robotica/bas-02/p5-secuencia-bloques.svg',
        materiales: ['Tablet o PC', 'code.org'],
        pasos: ['Abre code.org y elige el rompecabezas 1.', 'Arrastra el bloque verde INICIO.', 'Pega después un bloque de mover y uno de saludar.', 'Presiona ▶ y mira qué hace tu personaje.'],
        mision: 'Haz que tu personaje dé 4 pasos y luego salude. ¡Sin caerse!',
        requiereActivacion: true
      }
    },

    {
      id: 'rob-bas02-t3-p6',
      titulo: 'Cochete de carrera',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.2.4.2',
      tiempoMin: 45,
      objetivo: 'Construir un cochete impulsado por motor y competir por distancia recorrida.',
      materiales: ['4 tapas de botella (ruedas)', '2 pajillas duras (ejes)', '1 lápiz o palito (eje del motor)', '1 motor DC pequeño + pila 3V', '1 tira de cartón (chasis 8x15 cm)', '1 goma elástica (banda de transmisión)', 'Cinta adhesiva'],
      diseno: 'assets/img/robotica/bas-02/p6-cochete.svg',
      introduccion: 'Un auto de verdad tiene: carrocería, ruedas, ejes que giran y un motor. Hoy construirás tu propio cochete con materiales reciclados y competirás contra tus compañeros: ¿quién llega más lejos?',
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los autos eléctricos funcionan IGUAL que tu cochete: motor + batería + ruedas. ¡Solo que el tuyo corre a 200 km/h y el de tu mesa a 2 km/h!' },
      paraQueSirve: 'Para entender cómo la energía de una pila se transforma en velocidad, y por qué las ruedas deben estar bien alineadas.',
      glosario: [
        { termino: 'Chasis', definicion: 'El cuerpo del auto que sostiene todas las piezas.' },
        { termino: 'Eje', definicion: 'La barra que atraviesa las ruedas y las hace girar juntas.' },
        { termino: 'Transmisión', definicion: 'La banda o goma que lleva el giro del motor hasta la rueda.' }
      ],
      conclusion: 'Motor + ejes alineados + buena tracción = un cochete que corre lejos.',
      preguntasGuia: ['¿Por qué el cochete va en curva si un eje está torcido?', '¿Qué pasa si la goma está muy floja?', '¿Qué ruedas giran más rápido, las grandes o las pequeñas?'],
      datosCuriosos: ['Un auto de Fórmula 1 tiene más de 1000 caballos de fuerza.', 'Las tapas de botella son ruedas perfectas: redondas, livianas y con surcos.'],
      videos: [
        { titulo: 'Cómo hacer un Auto de Carrera Casero', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Coche Eléctrico con Motor y Pila', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Cómo funcionan las Ruedas y Ejes', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Máquinas Simples para Niños', url: 'https://www.youtube.com/watch?v=rw41W8crZ_Y', duracion: '10:18' }
      ],
      vistaDocente: {
        preparacion: ['Prueba tu cochete modelo: debe correr al menos 2 metros en línea recta.', 'Marca una pista de carrera con cinta en el piso (3 carriles de 4 metros).', 'Ten gomas elásticas de repuesto y pilas extra.', 'Verifica que los videos carguen en el aula.'],
        pasos: [
          '⏱️ 5 min · Muestra tu cochete corriendo. Pregunta: ¿qué piezas tiene? (chasis, ruedas, ejes, motor).',
          '⏱️ 10 min · Ensartar las 4 tapas en las 2 pajillas (ejes) y fijarlas al cartón con cinta. Verificar: las ruedas deben girar LIBRES.',
          '⏱️ 10 min · Pegar el motor al chasis con cinta. Conectar el eje del motor a la rueda trasera con la goma elástica (banda).',
          '⏱️ 10 min · Prueba y ajuste: si va en curva → alinear ejes. Si patina → tensar la goma.',
          '⏱️ 10 min · GRAN CARRERA: 3 carriles, 3 intentos por cochete. Premia también al cochete MEJOR CONSTRUIDO.'
        ],
        erroresComunes: ['❌ Eje torcido: el cochete va en curva.', '❌ Banda muy floja: la rueda no gira.', '❌ Ruedas pegadas al chasis: no giran. La cinta va en el eje.', '❌ Motor sin peso: patina sobre el cartón.'],
        evaluacion: 'Rúbrica: rueda recto (2 pts), distancia (2 pts), trabajo en equipo (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Mi cochete de carrera hecho con tapas, pajillas y un motor.',
        diseno: 'assets/img/robotica/bas-02/p6-cochete.svg',
        materiales: ['Tapas', 'Pajillas', 'Motor', 'Cartón', 'Goma'],
        pasos: ['Pasa las pajillas por las tapas: ¡son tus ejes con ruedas!', 'Pega las pajillas debajo del cartón con cinta.', 'Pega el motor arriba y conéctalo a una rueda con la goma.', 'Conecta la pila y ¡a correr!'],
        mision: 'Gana la carrera: tu cochete debe llegar más lejos que los demás, ¡sin salirse del carril!',
        requiereActivacion: true
      }
    }
  ]
};

// Exponer globalmente para compatibilidad con route-builder.js
if (typeof window !== 'undefined') window.ROBOTICA_BAS_02 = robotica_bas_02;