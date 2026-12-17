// ============================================================
// 🤖 ROBÓTICA — 2do EGB (bas-02) — Grado piloto
// Fuente: Currículo Nacional de Robótica (MINEDUC) — Básica Elemental
// Enfoque 6-7 años: táctil, sin soldadura, bloques visuales simples
// Estructura: 2 proyectos por trimestre (6 al año)
// ============================================================

export const robotica_bas_02 = {
  nivel: 'bas-02',
  modulo: 'robotica',
  etiqueta: '2do EGB',
  proyectos: [

    // ---------------- TRIMESTRE 1 ----------------
    {
      id: 'rob-bas02-t1-p1',
      titulo: 'Conozco a mi robot amigo',
      trimestre: 1,
      unidad: 1,
      objetivo: 'Identificar qué es un robot y sus 3 partes básicas (sensor, procesador, actuador) mediante observación.',
      codigoCurricular: 'R.2.1.1', // destreza de reconocimiento (referencia MINEDUC)
      tiempoMin: 45,
      materiales: ['Fichas ilustradas de robots', 'Video corto "¿Qué es un robot?"', 'Crayones'],
      diseno: 'assets/img/robotica/bas-02/p1-robot-amigo.png', // 👈 sube tu imagen aquí
      // 🔒 VISTA DOCENTE (detallada, paso a paso, con tips de errores)
      vistaDocente: {
        pasos: [
          '1. Proyecta el video "¿Qué es un robot?" (2 min) y pregunta: ¿qué hace este robot?',
          '2. Reparte las fichas ilustradas. Pide que encierren en un círculo lo que "ve" (sensor), lo que "piensa" (procesador) y lo que "hace" (motor/actuador).',
          '3. Explica con un ejemplo físico: "Yo soy el robot: mis ojos = sensor, mi cabeza = procesador, mi mano = motor".',
          '4. Cierra con una ronda donde cada niño nombra UNA parte del robot.'
        ],
        erroresComunes: [
          '❌ No confundir "computadora" con "robot": un robot DEBE moverse o actuar en el mundo real.',
          '❌ Evita la palabra "procesador" sin analogía; usa "cerebro del robot".'
        ],
        evaluacion: 'Rúbrica: nombra 3 partes del robot (3 pts), da 1 ejemplo (1 pt).'
      },
      // 👀 VISTA ESTUDIANTE (solo tema + diseño + materiales; proceso bloqueado)
      vistaEstudiante: {
        tema: '¿Qué es un robot? Sus 3 partes: ojos (sensor), cerebro (procesador) y manos (motor).',
        diseno: 'assets/img/robotica/bas-02/p1-robot-amigo.png',
        materiales: ['Fichas ilustradas', 'Video', 'Crayones'],
        requiereActivacion: true // 🔒 el docente debe activar el proceso
      }
    },

    {
      id: 'rob-bas02-t1-p2',
      titulo: 'Semáforo de papel con cinta conductiva',
      trimestre: 1,
      unidad: 1,
      objetivo: 'Construir un circuito simple (pila + LED + cinta de cobre) que encienda un semáforo de cartón.',
      codigoCurricular: 'R.2.2.1',
      tiempoMin: 45,
      materiales: ['Cartulina negra (base)', '3 LEDs (rojo, amarillo, verde)', 'Pila 3V con base', 'Cinta de cobre conductiva', 'Marcador'],
      diseno: 'assets/img/robotica/bas-02/p2-semaforo-papel.png',
      vistaDocente: {
        pasos: [
          '1. Muestra el circuito ya armado por ti como ejemplo (¡no lo desarmes!).',
          '2. Pega la pila en la cartulina. Explica: el lado "+" va a la pata larga del LED.',
          '3. Pega la cinta de cobre del "+" de la pila a la pata larga del LED, y del "-" a la pata corta. Presiona 5 seg para que pegue.',
          '4. Prueba: si el LED no enciende, revisa que la cinta toque el metal (no el plástico).',
          '5. Repite con los otros 2 LEDs para el semáforo.'
        ],
        erroresComunes: [
          '❌ LED al revés (pata corta al +): no enciende. Gíralo.',
          '❌ Cinta sobre la parte aislante del LED: no hace contacto. Pega SOLO en las patas metálicas.',
          '❌ Presionar poco la cinta: mala conexión. Enseña a "frotar" con el dedo.'
        ],
        evaluacion: 'Rúbrica: enciende al menos 2 LEDs (2 pts), orden del semáforo correcto (2 pts).'
      },
      vistaEstudiante: {
        tema: 'Mi semáforo de papel: hago que la luz encienda con cinta mágica (cobre).',
        diseno: 'assets/img/robotica/bas-02/p2-semaforo-papel.png',
        materiales: ['Cartulina', '3 LEDs', 'Pila', 'Cinta de cobre'],
        requiereActivacion: true
      }
    },

    // ---------------- TRIMESTRE 2 ----------------
    {
      id: 'rob-bas02-t2-p3',
      titulo: 'Brazo robótico de cartón y pajillas',
      trimestre: 2,
      unidad: 2,
      objetivo: 'Construir un brazo mecánico de cartón que agarre objetos usando palancas (sin electrónica).',
      codigoCurricular: 'R.2.3.1',
      tiempoMin: 45,
      materiales: ['Cartón', 'Pajillas (popotes)', 'Lápiz (eje)', 'Cuerda o hilo', 'Cinta adhesiva'],
      diseno: 'assets/img/robotica/bas-02/p3-brazo-carton.png',
      vistaDocente: {
        pasos: [
          '1. Recorta (o pre-recorta) las 2 piezas del brazo en cartón (forma de "V").',
          '2. Une las piezas con un lápiz como eje (haz un hoyo primero con un palillo).',
          '3. Pasa el hilo por las pajillas para formar la "mano" que abre/cierra.',
          '4. Tira del hilo: el brazo agarra. Explica: esto es una PALANCA.'
        ],
        erroresComunes: [
          '❌ Eje muy apretado: no se mueve. Deja el lápiz con juego.',
          '❌ Hilo demasiado largo: la mano no cierra. Ajusta el largo.'
        ],
        evaluacion: 'Rúbrica: agarra un objeto pequeño (3 pts), explica qué es una palanca (1 pt).'
      },
      vistaEstudiante: {
        tema: 'Mi brazo robótico de cartón que agarra como una mano.',
        diseno: 'assets/img/robotica/bas-02/p3-brazo-carton.png',
        materiales: ['Cartón', 'Pajillas', 'Lápiz', 'Hilo'],
        requiereActivacion: true
      }
    },

    {
      id: 'rob-bas02-t2-p4',
      titulo: 'Robot que dibuja (bristlebot)',
      trimestre: 2,
      unidad: 2,
      objetivo: 'Crear un robot vibratorio con un cepillo de dientes y motor que dibuja patrones al moverse.',
      codigoCurricular: 'R.2.3.2',
      tiempoMin: 45,
      materiales: ['Cepillo de dientes (cabezal)', 'Motor vibratorio (de celular viejo) o motor con pila botón', 'Cinta doble cara', 'Marcadores', 'Hoja grande'],
      diseno: 'assets/img/robotica/bas-02/p4-robot-dibuja.png',
      vistaDocente: {
        pasos: [
          '1. Pega el motor en el cabezal del cepillo con cinta doble cara (el peso debe estar centrado).',
          '2. Pega 3-4 marcadores en el borde del cepillo como "patas".',
          '3. Conecta la pila al motor: el robot vibra y los marcadores dibujan.',
          '4. Deja que el robot "bailé" sobre la hoja. Pregunta: ¿por qué dibuja líneas curvas?'
        ],
        erroresComunes: [
          '❌ Motor descentrado: el robot se voltea. Pégalo en el centro exacto.',
          '❌ Marcadores de distinto largo: el robot tropieza. Iguala las patas.'
        ],
        evaluacion: 'Rúbrica: el robot se mueve solo (3 pts), explica por qué vibra (1 pt).'
      },
      vistaEstudiante: {
        tema: 'Un robot que vibra y dibuja con marcadores.',
        diseno: 'assets/img/robotica/bas-02/p4-robot-dibuja.png',
        materiales: ['Cepillo', 'Motor', 'Marcadores', 'Pila'],
        requiereActivacion: true
      }
    },

    // ---------------- TRIMESTRE 3 ----------------
    {
      id: 'rob-bas02-t3-p5',
      titulo: 'Mi primera secuencia con bloques',
      trimestre: 3,
      unidad: 3,
      objetivo: 'Programar un sprite que avance y salude usando bloques visuales (mBlock/Scratch Jr).',
      codigoCurricular: 'R.2.4.1',
      tiempoMin: 45,
      materiales: ['Tablet/PC con mBlock o Scratch Jr', 'Proyector'],
      diseno: 'assets/img/robotica/bas-02/p5-secuencia-bloques.png',
      simuladorExterno: 'https://studio.code.org/s/course1', // 👈 código.org, ideal para 6-7 años
      vistaDocente: {
        pasos: [
          '1. Abre code.org (Course 1) en el proyector. Muestra el bloque "mover" y "saludar".',
          '2. Pide que arrastren: [inicio] → [mover 1 paso] → [saludar].',
          '3. Ejecutan y observan. Pregunta: ¿qué pasa si cambio el orden?',
          '4. Reto: que el sprite cruce la pantalla (4 "mover") y luego salude.'
        ],
        erroresComunes: [
          '❌ Olvidan el bloque "inicio": nada ejecuta. Enseña que SIEMPRE empieza con "cuando tocas ▶".',
          '❌ Orden incorrecto: el saludo sale antes de mover. Habla de la "receta de cocina" (secuencia).'
        ],
        evaluacion: 'Rúbrica: secuencia correcta (3 pts), ejecuta sin error (1 pt).'
      },
      vistaEstudiante: {
        tema: 'Doy órdenes a mi personaje con bloques de colores.',
        diseno: 'assets/img/robotica/bas-02/p5-secuencia-bloques.png',
        materiales: ['Tablet/PC', 'code.org'],
        requiereActivacion: true
      }
    },

    {
      id: 'rob-bas02-t3-p6',
      titulo: 'Cochete de carrera',
      trimestre: 3,
      unidad: 3,
      objetivo: 'Construir un cochete impulsado por motor o goma elástica y competir por distancia.',
      codigoCurricular: 'R.2.4.2',
      tiempoMin: 45,
      materiales: ['Tapas (ruedas)', 'Pajilla (eje)', 'Motor pequeño + pila' , 'Cartón (chasis)', 'Cinta'],
      diseno: 'assets/img/robotica/bas-02/p6-cochete.png',
      vistaDocente: {
        pasos: [
          '1. Ensarta las tapas en la pajilla (eje) y fíjalas con cinta al chasis de cartón.',
          '2. Pega el motor al chasis y conéctalo al eje (una goma como "banda" entre motor y rueda).',
          '3. Prueba en el piso. Ajusta el eje: si la rueda baila, aprieta con cinta.',
          '4. Carrera final: ¿quién llega más lejos?'
        ],
        erroresComunes: [
          '❌ Eje torcido: el cochete va en curva. Alinea las 2 ruedas.',
          '❌ Banda muy floja: no gira la rueda. Tensa la goma.'
        ],
        evaluacion: 'Rúbrica: rueda recto (2 pts), distancia (2 pts).'
      },
      vistaEstudiante: {
        tema: 'Mi cochete que corre con un motor.',
        diseno: 'assets/img/robotica/bas-02/p6-cochete.png',
        materiales: ['Tapas', 'Pajilla', 'Motor', 'Cartón'],
        requiereActivacion: true
      }
    }
  ]
};

// Exponer globalmente para compatibilidad con route-builder.js
if (typeof window !== 'undefined') window.ROBOTICA_BAS_02 = robotica_bas_02;