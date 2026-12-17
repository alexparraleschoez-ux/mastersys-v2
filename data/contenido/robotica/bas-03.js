// ============================================================
// 🤖 ROBÓTICA — 3ro EGB (bas-03) — Formato MIXTO
// Teoría académica + Proyecto práctico
// 2 proyectos por trimestre (6 al año)
// ============================================================

export const robotica_bas_03 = {
  nivel: 'bas-03',
  modulo: 'robotica',
  etiqueta: '3ro EGB',
  proyectos: [

    // ==================== TRIMESTRE 1 ====================
    {
      id: 'rob-bas03-t1-p1',
      titulo: '¿Qué es un robot? Partes y funciones básicas',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.3.1.1',
      tiempoMin: 45,
      objetivo: 'Identificar las partes fundamentales de un robot (sensor, procesador, actuador) y construir un robot simple con materiales reciclados.',

      // 📚 CONTENIDO ACADÉMICO (igual que gen-001)
      introduccion: `Los robots son máquinas especiales que pueden realizar tareas de forma automática o semiautomática. Desde los robots que limpian tu casa hasta los que exploran el espacio, todos comparten características básicas que vamos a descubrir en este tema.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El primer robot industrial se instaló en una fábrica de General Motors en 1961. Se llamaba "Unimate" y su trabajo era levantar piezas calientes de metal.'
      },
      paraQueSirve: `• Identificar las partes fundamentales de un robot (sensor, procesador, actuador).
• Comprender cómo los robots ayudan en tareas cotidianas.
• Diferenciar entre máquinas simples y robots inteligentes.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 Definición de Robot',
            contenido: `<p>Un robot es una máquina programable capaz de realizar tareas de forma autónoma o semiautónoma. Los robots tienen tres características esenciales:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Sentir:</strong> Perciben su entorno mediante sensores.</li>
                <li><strong>Pensar:</strong> Procesan información y toman decisiones.</li>
                <li><strong>Actuar:</strong> Realizan movimientos o acciones físicas.</li>
              </ul>`
          },
          {
            titulo: '1.2 Partes de un Robot',
            contenido: `<p>Todo robot tiene tres componentes principales:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Sensores:</strong> Son como los ojos y oídos del robot. Detectan luz, sonido, temperatura, distancia, etc.</li>
                <li><strong>Procesador:</strong> Es el cerebro del robot. Recibe información de los sensores y decide qué hacer.</li>
                <li><strong>Actuadores:</strong> Son los músculos del robot. Motores, ruedas, brazos que permiten moverse o manipular objetos.</li>
              </ul>`
          },
          {
            titulo: '1.3 Tipos de Robots en la Vida Cotidiana',
            contenido: `<p>Los robots están en todas partes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Robots domésticos:</strong> Aspiradoras robot, cortadoras de césped automáticas.</li>
                <li><strong>Robots industriales:</strong> Ensamblan carros, empacan productos.</li>
                <li><strong>Robots de servicio:</strong> Cajeros automáticos, dispensadores de comida.</li>
                <li><strong>Robots de exploración:</strong> Rovers en Marte, submarinos no tripulados.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Autonomía', explicacion: 'Pueden trabajar sin intervención humana constante.' },
        { titulo: 'Programabilidad', explicacion: 'Siguen instrucciones codificadas en su procesador.' },
        { titulo: 'Sensores múltiples', explicacion: 'Detectan cambios en su entorno (luz, sonido, movimiento).' },
        { titulo: 'Actuadores mecánicos', explicacion: 'Tienen partes móviles que realizan acciones físicas.' },
        { titulo: 'Repetibilidad', explicacion: 'Pueden realizar la misma tarea muchas veces con precisión.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Realizan tareas peligrosas', explicacion: 'Exploran volcanes, fondos marinos, espacios radiactivos.' },
          { titulo: 'Trabajan sin cansarse', explicacion: 'No necesitan descanso, comida ni vacaciones.' },
          { titulo: 'Precisión exacta', explicacion: 'Realizan movimientos milimétricos repetidamente.' },
          { titulo: 'Ayudan en el hogar', explicacion: 'Aspiradoras, cortadoras de césped automáticas.' }
        ],
        desventajas: [
          { titulo: 'Costo elevado', explicacion: 'Los robots industriales cuestan miles de dólares.' },
          { titulo: 'Requieren mantenimiento', explicacion: 'Necesitan reparaciones y actualizaciones.' },
          { titulo: 'No tienen creatividad', explicacion: 'Solo hacen lo que se les programa.' },
          { titulo: 'Pueden reemplazar trabajos', explicacion: 'Algunas profesiones desaparecen por la automatización.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Máquina Simple vs Robot',
        columnas: ['Característica', 'Máquina Simple', 'Robot'],
        filas: [
          ['Autonomía', 'No, necesita operador', 'Sí, trabaja solo'],
          ['Sensores', 'No tiene', 'Sí, detecta el entorno'],
          ['Programación', 'No se programa', 'Sí, sigue instrucciones'],
          ['Tareas', 'Una sola función', 'Múltiples funciones'],
          ['Ejemplo', 'Martillo, palanca', 'Aspiradora robot, brazo industrial']
        ]
      },
      videos: [
        { titulo: '¿Qué es un Robot? Explicación para Niños', url: 'https://www.youtube.com/watch?v=8QnspBMWTJY', duracion: '03:12' },
        { titulo: 'Partes de un Robot Explicadas', url: 'https://www.youtube.com/watch?v=5m8oT4hVd4k', duracion: '05:48' },
        { titulo: 'Robots en la Vida Cotidiana', url: 'https://www.youtube.com/watch?v=rAKX10OnXbU', duracion: '04:30' },
        { titulo: 'Cómo Funcionan los Robots', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '08:15' }
      ],

      // 🛠️ PROYECTO PRÁCTICO (igual que bas-02)
      materiales: ['1 ficha ilustrada de robot por niño', 'Video corto "¿Qué es un robot?" (2 min)', 'Crayones de colores', 'Pizarra o proyector', 'Cartón reciclado', 'Tapas de botella', 'Palitos de helado', 'Goma', 'Tijeras'],
      diseno: 'assets/img/robotica/bas-03/p1-robot-partes.png',
      vistaDocente: {
        preparacion: [
          'Imprimir 1 ficha ilustrada del robot por estudiante (o proyectar una grande).',
          'Reproducir ANTES de clase los videos de YouTube para verificar que cargan.',
          'Preparar materiales reciclados para el proyecto práctico (cartón, tapas, palitos).',
          'Tener lista una imagen de una aspiradora robot o un semáforo como ejemplo real.'
        ],
        pasos: [
          '⏱️ 5 min · Proyecta el video "¿Qué es un robot?" y pregunta: ¿qué hace este robot? Escucha 3-4 respuestas.',
          '⏱️ 10 min · Explica las 3 partes del robot (sensor, procesador, actuador) usando tu cuerpo como analogía.',
          '⏱️ 15 min · Los niños construyen su propio robot con materiales reciclados: cuerpo de cartón, ruedas de tapas, brazos de palitos.',
          '⏱️ 10 min · Cada niño presenta su robot y explica: ¿dónde está su sensor? ¿su procesador? ¿su actuador?',
          '⏱️ 5 min · Cierre: reflexiona sobre cómo los robots ayudan en la vida diaria.'
        ],
        erroresComunes: [
          '❌ No confundir "computadora" con "robot": un robot DEBE moverse o actuar en el mundo real.',
          '❌ Evita la palabra "procesador" sin analogía; di siempre "cerebro del robot".',
          '❌ Si un niño dice "el robot piensa como nosotros", aclara: el robot solo sigue instrucciones.'
        ],
        evaluacion: 'Rúbrica: identifica las 3 partes del robot (3 pts), construye su robot con materiales reciclados (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: '¿Qué es un robot? Sus 3 partes: ojos (sensor), cerebro (procesador) y manos (motor).',
        diseno: 'assets/img/robotica/bas-03/p1-robot-partes.png',
        materiales: ['Ficha ilustrada', 'Video', 'Crayones', 'Cartón', 'Tapas', 'Palitos', 'Goma'],
        pasos: [
          'Mira la ficha del robot y encierra en un círculo sus ojos (sensor).',
          'Encierra en un cuadrado su cerebro (procesador).',
          'Pinta una estrella donde está su motor (actuador).',
          'Construye tu propio robot con cartón, tapas y palitos.',
          'Presenta tu robot y explica sus 3 partes.'
        ],
        mision: 'Construye TU propio robot amigo con materiales reciclados. ¡No olvides sus ojos (sensor), su cerebro (procesador) y sus manos (actuador)!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas03-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas03-t1-p2',
      titulo: 'Sensores: Los ojos y oídos del robot',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.3.1.2',
      tiempoMin: 45,
      objetivo: 'Conocer los tipos de sensores más comunes en robótica y construir un circuito simple con sensor de luz.',

      introduccion: `Los sensores son componentes esenciales que permiten a los robots percibir su entorno. Sin sensores, un robot sería como una persona sin ojos ni oídos: no podría saber qué hay a su alrededor ni reaccionar a los cambios.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Los autos autónomos (sin conductor) usan más de 20 sensores diferentes: cámaras, radares, ultrasonido, GPS y lidar para "ver" el camino.'
      },
      paraQueSirve: `• Conocer los tipos de sensores más comunes en robótica.
• Entender cómo los robots perciben el entorno.
• Identificar sensores en objetos cotidianos.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 ¿Qué es un Sensor?',
            contenido: `<p>Un sensor es un dispositivo que detecta cambios físicos o químicos en el entorno y los convierte en señales eléctricas que el procesador del robot puede entender.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ejemplo humano:</strong> Tus ojos son sensores de luz, tus oídos son sensores de sonido.</li>
                <li><strong>Ejemplo robot:</strong> Una cámara es sensor de luz, un micrófono es sensor de sonido.</li>
              </ul>`
          },
          {
            titulo: '2.2 Tipos de Sensores Comunes',
            contenido: `<p>Los sensores más usados en robótica son:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Sensor de luz (fotorresistencia):</strong> Detecta si hay luz u oscuridad.</li>
                <li><strong>Sensor de distancia (ultrasónico):</strong> Mide qué tan lejos está un objeto.</li>
                <li><strong>Sensor de tacto (botón):</strong> Detecta cuando algo lo toca.</li>
                <li><strong>Sensor de sonido (micrófono):</strong> Captura sonidos del ambiente.</li>
                <li><strong>Sensor de temperatura (termistor):</strong> Mide el calor o frío.</li>
              </ul>`
          },
          {
            titulo: '2.3 Sensores en la Vida Diaria',
            contenido: `<p>Usas sensores todos los días sin darte cuenta:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Celular:</strong> Sensor de luz para ajustar brillo, acelerómetro para girar pantalla.</li>
                <li><strong>Auto:</strong> Sensor de estacionamiento, sensor de lluvia.</li>
                <li><strong>Casa:</strong> Termostato (sensor de temperatura), detector de humo.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Convierten señales físicas en eléctricas', explicacion: 'Luz, sonido, temperatura → voltaje que el procesador entiende.' },
        { titulo: 'Tienen rango de detección', explicacion: 'Cada sensor funciona dentro de límites (ej: 2cm a 4m para ultrasónico).' },
        { titulo: 'Precisión variable', explicacion: 'Algunos son muy exactos, otros aproximados.' },
        { titulo: 'Consumen poca energía', explicacion: 'La mayoría usa muy poca electricidad.' },
        { titulo: 'Se conectan al procesador', explicacion: 'Envían información constantemente al "cerebro" del robot.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Percepción del entorno', explicacion: 'El robot puede "ver" y "sentir" lo que lo rodea.' },
          { titulo: 'Automatización inteligente', explicacion: 'El robot reacciona solo a cambios sin intervención humana.' },
          { titulo: 'Seguridad', explicacion: 'Detectan peligros (fuego, gas, obstáculos).' },
          { titulo: 'Precisión en mediciones', explicacion: 'Miden temperatura, distancia, luz con exactitud.' }
        ],
        desventajas: [
          { titulo: 'Pueden fallar', explicacion: 'Sensores sucios o dañados dan lecturas incorrectas.' },
          { titulo: 'Limitados por el ambiente', explicacion: 'Luz muy brillante puede cegar sensores de luz.' },
          { titulo: 'Requieren calibración', explicacion: 'A veces necesitan ajuste para funcionar bien.' },
          { titulo: 'Costo adicional', explicacion: 'Sensores de alta precisión son caros.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Sensores',
        columnas: ['Sensor', 'Qué Detecta', 'Ejemplo de Uso'],
        filas: [
          ['Fotorresistencia', 'Luz / Oscuridad', 'Lámpara que se enciende de noche'],
          ['Ultrasónico', 'Distancia a objetos', 'Auto que estaciona solo'],
          ['Tacto (botón)', 'Presión física', 'Puerta que se abre al tocar'],
          ['Micrófono', 'Sonido', 'Asistente de voz (Alexa)'],
          ['Termistor', 'Temperatura', 'Termostato del aire acondicionado']
        ]
      },
      videos: [
        { titulo: 'Sensores para Robots Explicados', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Cómo Funciona un Sensor Ultrasónico', url: 'https://www.youtube.com/watch?v=rw41W8crZ_Y', duracion: '10:18' },
        { titulo: 'Tipos de Sensores en Robótica', url: 'https://www.youtube.com/watch?v=6DcGWI7Z3XE', duracion: '07:12' },
        { titulo: 'Sensores en la Vida Cotidiana', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 pila AA con portapilas', '2 cables con cocodrilo (rojo y negro)', '1 LED', '1 fotorresistencia (sensor de luz)', 'Cartulina para base', 'Cinta adhesiva'],
      diseno: 'assets/img/robotica/bas-03/p2-sensor-luz.png',
      vistaDocente: {
        preparacion: [
          'Verificar que cada fotorresistencia funcione antes de clase.',
          'Pre-cortar los cables con cocodrilo en ambos extremos.',
          'Tener pilas de repuesto.',
          'Imprimir diagrama de conexión para cada mesa.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra un circuito con sensor de luz funcionando. Pregunta: ¿qué hace que la luz se encienda sola?',
          '⏱️ 10 min · Explica cómo funciona una fotorresistencia: detecta luz y cambia su resistencia eléctrica.',
          '⏱️ 20 min · Los niños arman el circuito: pila → fotorresistencia → LED. Prueban tapando el sensor con la mano.',
          '⏱️ 10 min · Experimento: ¿qué pasa si acercas una linterna? ¿Y si lo cubres completamente?'
        ],
        erroresComunes: [
          '❌ Fotorresistencia al revés: no tiene polaridad, pero debe estar en serie con el LED.',
          '❌ LED sin resistencia: se quema. Siempre poner resistencia en serie.',
          '❌ Cables flojos: no hacen contacto. Asegurar que los cocodrilos muerdan bien.'
        ],
        evaluacion: 'Rúbrica: el circuito funciona con el sensor (3 pts), explica cómo detecta la luz (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Sensores de luz: hago que un LED se encienda solo cuando hay oscuridad.',
        diseno: 'assets/img/robotica/bas-03/p2-sensor-luz.png',
        materiales: ['Pila AA', 'Cables con cocodrilo', 'LED', 'Fotorresistencia', 'Cartulina'],
        pasos: [
          'Conecta la pila al LED con los cables.',
          'Agrega la fotorresistencia en el camino.',
          'Tapa el sensor con la mano: ¿qué pasa con la luz?',
          'Aleja la mano: ¿vuelve a encenderse?'
        ],
        mision: 'Construye un circuito que se encienda solo cuando está oscuro. ¡Es como una lámpara automática!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas03-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 2 ====================
    {
      id: 'rob-bas03-t2-p3',
      titulo: 'Actuadores: Los músculos del robot',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.3.2.1',
      tiempoMin: 45,
      objetivo: 'Identificar los tipos de actuadores más comunes y construir un brazo robótico simple con servomotor.',

      introduccion: `Los actuadores son los componentes que permiten a los robots moverse y realizar acciones físicas. Si los sensores son los sentidos y el procesador es el cerebro, los actuadores son los músculos que hacen que el robot se mueva, agarre objetos o produzca sonido.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El robot humanoide más avanzado del mundo, Atlas de Boston Dynamics, tiene 28 actuadores hidráulicos que le permiten correr, saltar y hacer volteretas.'
      },
      paraQueSirve: `• Identificar los tipos de actuadores más comunes.
• Comprender cómo los robots realizan movimientos.
• Relacionar actuadores con partes del cuerpo humano.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Qué es un Actuador?',
            contenido: `<p>Un actuador es un dispositivo que convierte energía (eléctrica, hidráulica, neumática) en movimiento mecánico. Es el componente que "hace algo" en el mundo físico.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ejemplo humano:</strong> Tus músculos son actuadores: convierten energía química en movimiento.</li>
                <li><strong>Ejemplo robot:</strong> Un motor es un actuador: convierte electricidad en rotación.</li>
              </ul>`
          },
          {
            titulo: '3.2 Tipos de Actuadores',
            contenido: `<p>Los actuadores más comunes en robótica son:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Motor DC (corriente continua):</strong> Gira continuamente. Usado en ruedas, ventiladores.</li>
                <li><strong>Servomotor:</strong> Gira un ángulo específico (0° a 180°). Usado en brazos robóticos.</li>
                <li><strong>Motor paso a paso:</strong> Gira en pasos pequeños y precisos. Usado en impresoras 3D.</li>
                <li><strong>Actuador lineal:</strong> Se extiende y retrae como un pistón. Usado en puertas automáticas.</li>
                <li><strong>Altavoz (buzzer):</strong> Produce sonido. Es un actuador acústico.</li>
              </ul>`
          },
          {
            titulo: '3.3 Actuadores en Objetos Cotidianos',
            contenido: `<p>Los actuadores están en todas partes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Juguete a control remoto:</strong> Motor DC hace girar las ruedas.</li>
                <li><strong>Puerta de garage:</strong> Actuador lineal la abre y cierra.</li>
                <li><strong>Impresora:</strong> Motor paso a paso mueve el cabezal.</li>
                <li><strong>Timbre:</strong> Buzzer produce el sonido.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Convierten energía en movimiento', explicacion: 'Eléctrica → mecánica, hidráulica → lineal, etc.' },
        { titulo: 'Tienen fuerza limitada', explicacion: 'Cada actuador puede mover cierto peso máximo.' },
        { titulo: 'Velocidad variable', explicacion: 'Algunos giran rápido, otros lento pero con fuerza.' },
        { titulo: 'Precisión diferente', explicacion: 'Servomotores son muy precisos, motores DC no tanto.' },
        { titulo: 'Consumen energía', explicacion: 'Necesitan baterías o fuente de poder para funcionar.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Permiten movimiento', explicacion: 'Sin actuadores, el robot no podría hacer nada físico.' },
          { titulo: 'Fuerza controlada', explicacion: 'Pueden levantar objetos pesados con precisión.' },
          { titulo: 'Repetibilidad', explicacion: 'Hacen el mismo movimiento miles de veces igual.' },
          { titulo: 'Variedad de tipos', explicacion: 'Hay actuadores para cada necesidad (girar, empujar, sonar).' }
        ],
        desventajas: [
          { titulo: 'Consumen mucha energía', explicacion: 'Los motores gastan batería rápidamente.' },
          { titulo: 'Generan calor', explicacion: 'Pueden calentarse con uso prolongado.' },
          { titulo: 'Ruido mecánico', explicacion: 'Algunos actuadores son ruidosos.' },
          { titulo: 'Desgaste físico', explicacion: 'Las piezas móviles se dañan con el tiempo.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Actuadores',
        columnas: ['Actuador', 'Tipo de Movimiento', 'Uso Común'],
        filas: [
          ['Motor DC', 'Rotación continua', 'Ruedas de robot, ventilador'],
          ['Servomotor', 'Rotación precisa (0-180°)', 'Brazo robótico, timón de avión'],
          ['Motor paso a paso', 'Rotación en pasos pequeños', 'Impresora 3D, escáner'],
          ['Actuador lineal', 'Movimiento recto (extender/retraer)', 'Puerta automática, cama hospitalaria'],
          ['Buzzer/Altavoz', 'Vibración (sonido)', 'Timbre, alarma, notificación']
        ]
      },
      videos: [
        { titulo: '¿Qué es un Actuador?', url: 'https://www.youtube.com/watch?v=-1clqsilLQ0', duracion: '05:42' },
        { titulo: 'Tipos de Motores en Robótica', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Servomotores Explicados', url: 'https://www.youtube.com/watch?v=6DcGWI7Z3XE', duracion: '04:17' },
        { titulo: 'Actuadores en la Vida Real', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 servomotor pequeño (SG90)', '1 Arduino Nano o micro:bit', 'Cables jumper', 'Cartón grueso', 'Palitos de helado', 'Tornillos pequeños', 'Destornillador', 'Pila 9V con conector'],
      diseno: 'assets/img/robotica/bas-03/p3-brazo-servo.png',
      vistaDocente: {
        preparacion: [
          'Probar cada servomotor antes de clase (algunos vienen defectuosos).',
          'Pre-cargar el código de prueba en el Arduino/micro:bit.',
          'Pre-cortar las piezas de cartón para el brazo.',
          'Tener destornilladores pequeños para cada mesa.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra un servomotor girando. Pregunta: ¿qué diferencia hay con un motor normal?',
          '⏱️ 10 min · Explica que el servomotor gira ángulos exactos (0°, 90°, 180°), no da vueltas completas.',
          '⏱️ 20 min · Los niños arman el brazo: unen las piezas de cartón con el servomotor como "codo". Conectan los cables al Arduino.',
          '⏱️ 10 min · Programan: "girar a 90°, esperar 2 segundos, volver a 0°". Observan el movimiento.'
        ],
        erroresComunes: [
          '❌ Servomotor conectado al revés: los cables tienen orden (tierra, voltaje, señal).',
          '❌ Código con ángulo mayor a 180°: el servomotor se fuerza y puede dañarse.',
          '❌ Piezas de cartón muy flojas: el brazo se cae. Asegurar con tornillos o goma fuerte.'
        ],
        evaluacion: 'Rúbrica: el brazo se mueve con el servomotor (3 pts), programa un ángulo específico (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Brazo robótico con servomotor: hago que se mueva en ángulos exactos.',
        diseno: 'assets/img/robotica/bas-03/p3-brazo-servo.png',
        materiales: ['Servomotor', 'Arduino/micro:bit', 'Cables', 'Cartón', 'Palitos', 'Tornillos'],
        pasos: [
          'Arma el brazo con las piezas de cartón y el servomotor como codo.',
          'Conecta los cables del servomotor al Arduino.',
          'Programa: "girar a 90°, esperar, volver a 0°".',
          'Observa cómo el brazo se mueve en ángulos exactos.'
        ],
        mision: 'Programa tu brazo robótico para que levante un objeto pequeño. ¡Usa ángulos precisos!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas03-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas03-t2-p4',
      titulo: 'Programación básica: Dar órdenes al robot',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.3.2.2',
      tiempoMin: 45,
      objetivo: 'Entender qué es un algoritmo y programar un robot simple con bloques visuales para que siga una ruta.',

      introduccion: `Los robots no piensan por sí solos: necesitan que alguien les dé instrucciones precisas. Eso es programar: escribir una lista de pasos en orden para que el robot sepa qué hacer. Hoy aprenderás los conceptos básicos de programación robótica.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El primer programa de computadora fue escrito por Ada Lovelace en 1843, ¡100 años antes de que existieran las computadoras electrónicas!'
      },
      paraQueSirve: `• Entender qué es un algoritmo y una secuencia.
• Aprender a dar instrucciones en orden lógico.
• Iniciarse en el pensamiento computacional.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 ¿Qué es Programar?',
            contenido: `<p>Programar es darle instrucciones a una máquina (como un robot) para que haga algo. Las instrucciones deben ser:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Claras:</strong> Sin ambigüedades.</li>
                <li><strong>En orden:</strong> Paso 1, paso 2, paso 3...</li>
                <li><strong>Completas:</strong> Incluir todos los pasos necesarios.</li>
              </ul>
              <p><strong>Ejemplo:</strong> Para que un robot cruce la calle: 1) Mirar a la izquierda, 2) Mirar a la derecha, 3) Si no viene auto, caminar.</p>`
          },
          {
            titulo: '4.2 Algoritmos: Recetas para Robots',
            contenido: `<p>Un algoritmo es una lista de pasos para resolver un problema. Es como una receta de cocina:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Receta de sándwich:</strong> 1) Tomar pan, 2) Poner jamón, 3) Poner queso, 4) Cerrar.</li>
                <li><strong>Algoritmo para robot:</strong> 1) Avanzar 3 pasos, 2) Girar derecha, 3) Avanzar 2 pasos, 4) Saludar.</li>
              </ul>
              <p>Si cambias el orden, el resultado es diferente (¡imagina poner el queso antes que el jamón!).</p>`
          },
          {
            titulo: '4.3 Bloques de Programación Visual',
            contenido: `<p>Los niños aprenden a programar con bloques de colores que se encajan como rompecabezas:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Bloque verde (inicio):</strong> Siempre va primero.</li>
                <li><strong>Bloque azul (movimiento):</strong> Mover adelante, atrás, girar.</li>
                <li><strong>Bloque amarillo (acción):</strong> Saludar, encender luz, hacer sonido.</li>
                <li><strong>Bloque rojo (fin):</strong> Termina el programa.</li>
              </ul>
              <p>Plataformas como Scratch Jr y code.org usan estos bloques.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Secuencia ordenada', explicacion: 'Los pasos deben ejecutarse en el orden correcto.' },
        { titulo: 'Instrucciones claras', explicacion: 'Cada paso debe ser específico y sin ambigüedad.' },
        { titulo: 'Repetible', explicacion: 'El mismo algoritmo produce el mismo resultado siempre.' },
        { titulo: 'Finito', explicacion: 'Debe tener un inicio y un fin claros.' },
        { titulo: 'Lógico', explicacion: 'Los pasos deben tener sentido en conjunto.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Automatiza tareas', explicacion: 'El robot hace el trabajo solo una vez programado.' },
          { titulo: 'Precisión', explicacion: 'No comete errores si el programa está bien hecho.' },
          { titulo: 'Reutilizable', explicacion: 'El mismo programa sirve muchas veces.' },
          { titulo: 'Desarrolla pensamiento lógico', explicacion: 'Aprender a programar mejora la resolución de problemas.' }
        ],
        desventajas: [
          { titulo: 'Requiere aprendizaje', explicacion: 'Programar no es intuitivo al principio.' },
          { titulo: 'Errores de lógica', explicacion: 'Un paso mal puesto y el robot no funciona.' },
          { titulo: 'Rigidez', explicacion: 'El robot solo hace lo programado, no improvisa.' },
          { titulo: 'Tiempo de desarrollo', explicacion: 'Crear un buen programa puede tomar horas.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Programación Visual vs Textual',
        columnas: ['Característica', 'Bloques Visuales (Scratch)', 'Código Textual (Python)'],
        filas: [
          ['Edad recomendada', '6-12 años', '12+ años'],
          ['Facilidad', 'Muy fácil (arrastrar bloques)', 'Requiere escribir'],
          ['Errores de sintaxis', 'Imposibles (bloques encajan)', 'Comunes (olvidar coma, paréntesis)'],
          ['Potencia', 'Básica a intermedia', 'Muy avanzada'],
          ['Uso profesional', 'Educativo', 'Industria, investigación']
        ]
      },
      videos: [
        { titulo: 'Programación para Niños con Scratch', url: 'https://www.youtube.com/watch?v=fsuroRYmagw', duracion: '08:37' },
        { titulo: 'Qué es un Algoritmo Explicado', url: 'https://www.youtube.com/watch?v=GlneC5eA-ZA', duracion: '06:01' },
        { titulo: 'Bloques de Programación Visual', url: 'https://www.youtube.com/watch?v=4fvxluVqmMw', duracion: '10:20' },
        { titulo: 'Primeros Pasos en code.org', url: 'https://www.youtube.com/watch?v=eVxFqq_3IQg', duracion: '09:42' }
      ],

      materiales: ['1 tablet/PC por pareja', 'Acceso a code.org o Scratch Jr', 'Proyector para demostración', 'Laberinto impreso en papel', 'Fichas de bloques de colores (opcional)'],
      diseno: 'assets/img/robotica/bas-03/p4-programacion-bloques.png',
      simuladorExterno: 'https://studio.code.org/s/course2',
      vistaDocente: {
        preparacion: [
          'Crear cuenta docente en code.org y probar el curso 2 (lección de secuencias).',
          'Preparar un "laberinto" en el piso con cinta para prueba física.',
          'Verificar que todas las tablets tengan internet.',
          'Imprimir fichas de bloques de colores para actividad sin pantalla.'
        ],
        pasos: [
          '⏱️ 5 min · Juego físico: un niño con ojos vendados avanza, otro le dice "para" cuando hay obstáculo. Así funciona un sensor.',
          '⏱️ 10 min · Abre code.org Course 2. Muestra el bloque "si hay obstáculo, girar".',
          '⏱️ 20 min · Los niños programan: [inicio] → [avanzar] → [si obstáculo] → [girar derecha] → [repetir].',
          '⏱️ 10 min · Prueba en el laberinto del piso (si hay robots físicos) o en el simulador.'
        ],
        erroresComunes: [
          '❌ Olvidar el bloque "repetir": el robot solo avanza una vez y se detiene.',
          '❌ Sensor mal calibrado: detecta obstáculos muy lejos o muy cerca.',
          '❌ Girar siempre al mismo lado: se queda en esquina. Alternar izquierda/derecha.'
        ],
        evaluacion: 'Rúbrica: el robot avanza (2 pts), gira al detectar obstáculo (3 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Programación con bloques: doy órdenes a mi robot para que esquive obstáculos.',
        diseno: 'assets/img/robotica/bas-03/p4-programacion-bloques.png',
        materiales: ['Tablet/PC', 'code.org', 'Laberinto de cinta (opcional)'],
        pasos: [
          'Abre code.org y elige el curso 2.',
          'Arrastra el bloque "avanzar" y el bloque "si hay obstáculo".',
          'Conecta: avanzar → si obstáculo → girar.',
          'Presiona ▶ y mira cómo tu robot esquiva los obstáculos.'
        ],
        mision: 'Haz que tu robot llegue al final del laberinto sin chocar. ¡Usa el bloque "repetir"!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas03-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 3 ====================
    {
      id: 'rob-bas03-t3-p5',
      titulo: 'Robots en la naturaleza: Biomimética',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.3.3.1',
      tiempoMin: 45,
      objetivo: 'Conocer ejemplos de robots inspirados en animales y construir un robot que imite el movimiento de un insecto.',

      introduccion: `La biomimética es la ciencia de imitar a la naturaleza para crear tecnología. Muchos robots se inspiran en animales: los que vuelan como pájaros, los que nadan como peces, los que caminan como insectos. Vamos a descubrir cómo la naturaleza inspira a los ingenieros.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El robot "RoboBee" de Harvard pesa menos que un clip de papel y puede volar batiendo alas 120 veces por segundo, ¡igual que una abeja real!'
      },
      paraQueSirve: `• Conocer ejemplos de robots inspirados en animales.
• Entender qué es la biomimética.
• Valorar la naturaleza como fuente de innovación.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 ¿Qué es la Biomimética?',
            contenido: `<p>La biomimética (bio = vida, mimesis = imitar) es copiar ideas de la naturaleza para resolver problemas humanos.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ejemplo 1:</strong> El velcro se inventó imitando los abrojos que se pegan a la ropa.</li>
                <li><strong>Ejemplo 2:</strong> Los trenes bala japoneses tienen nariz de martín pescador para reducir ruido.</li>
                <li><strong>Ejemplo 3:</strong> Los trajes de natación imitan la piel de tiburón para ser más rápidos.</li>
              </ul>`
          },
          {
            titulo: '5.2 Robots que Imitan Animales',
            contenido: `<p>Los ingenieros crean robots basados en animales:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>RoboCheetah:</strong> Robot que corre como un guepardo (30 km/h).</li>
                <li><strong>RoboBee:</strong> Robot volador del tamaño de una abeja.</li>
                <li><strong>RoboLobster:</strong> Robot submarino que camina como langosta.</li>
                <li><strong>Snake Robot:</strong> Robot serpiente que se arrastra por tubos estrechos.</li>
                <li><strong>RoboDog:</strong> Perro robot que camina en cuatro patas (Spot de Boston Dynamics).</li>
              </ul>`
          },
          {
            titulo: '5.3 ¿Por qué Imitar a la Naturaleza?',
            contenido: `<p>La naturaleza lleva millones de años evolucionando. Los animales ya resolvieron problemas que los ingenieros enfrentan:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Eficiencia energética:</strong> Los pájaros vuelan gastando poca energía.</li>
                <li><strong>Adaptabilidad:</strong> Los peces nadan en cualquier dirección.</li>
                <li><strong>Resistencia:</strong> Los insectos cargan 10 veces su peso.</li>
                <li><strong>Camuflaje:</strong> Los pulpos cambian de color para esconderse.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Inspiración natural', explicacion: 'Copia soluciones que la naturaleza ya perfeccionó.' },
        { titulo: 'Eficiencia', explicacion: 'Los animales son muy eficientes energéticamente.' },
        { titulo: 'Adaptabilidad', explicacion: 'Los robots biomiméticos se adaptan a diferentes terrenos.' },
        { titulo: 'Innovación', explicacion: 'Combina biología con ingeniería.' },
        { titulo: 'Sostenibilidad', explicacion: 'Muchos usan materiales reciclables o biodegradables.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Soluciones probadas', explicacion: 'La naturaleza ya testeó estas soluciones por millones de años.' },
          { titulo: 'Eficiencia energética', explicacion: 'Los animales son muy eficientes, los robots también.' },
          { titulo: 'Versatilidad', explicacion: 'Pueden moverse en terrenos difíciles (agua, aire, tierra).' },
          { titulo: 'Inspiración creativa', explicacion: 'Nuevas ideas surgen de observar la naturaleza.' }
        ],
        desventajas: [
          { titulo: 'Complejidad técnica', explicacion: 'Imitar movimientos naturales es difícil.' },
          { titulo: 'Costo elevado', explicacion: 'La investigación biomimética es cara.' },
          { titulo: 'Limitaciones materiales', explicacion: 'No todos los materiales naturales se pueden replicar.' },
          { titulo: 'Ética ambiental', explicacion: 'Algunos preocupan por el impacto en ecosistemas.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Animal vs Robot Biomimético',
        columnas: ['Animal', 'Robot Inspirado', 'Característica Copiada'],
        filas: [
          ['Guepardo', 'RoboCheetah', 'Velocidad al correr'],
          ['Abeja', 'RoboBee', 'Vuelo con alas pequeñas'],
          ['Langosta', 'RoboLobster', 'Caminar bajo el agua'],
          ['Serpiente', 'Snake Robot', 'Arrastrarse por tubos'],
          ['Perro', 'RoboDog (Spot)', 'Caminar en 4 patas']
        ]
      },
      videos: [
        { titulo: 'Robots que Imitan Animales', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Biomimética: La Naturaleza Inspira la Tecnología', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'RoboBee: El Robot Abeja de Harvard', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Spot: El Perro Robot de Boston Dynamics', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['6 palitos de helado', '1 motor DC pequeño', '1 pila AA con portapilas', 'Cinta adhesiva', 'Tijeras', 'Ojos plásticos (opcional)', 'Marcadores para decorar'],
      diseno: 'assets/img/robotica/bas-03/p5-robot-insecto.png',
      vistaDocente: {
        preparacion: [
          'Pre-cortar los palitos de helado en tamaños específicos (4 cortos para patas, 2 largos para cuerpo).',
          'Verificar que cada motor DC funcione al conectar la pila.',
          'Tener ejemplos de insectos reales o imágenes para mostrar.',
          'Preparar una pista de obstáculos para probar los robots.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra un video de RoboBee o Spot. Pregunta: ¿qué animal imita este robot?',
          '⏱️ 10 min · Explica la biomimética: copiamos ideas de la naturaleza para crear tecnología.',
          '⏱️ 20 min · Los niños construyen su robot insecto: cuerpo de palitos, patas de palitos cortos, motor en el centro.',
          '⏱️ 10 min · Prueba: conectan la pila y el robot vibra/camina. Decoran con ojos y marcadores.'
        ],
        erroresComunes: [
          '❌ Motor mal conectado: los cables tienen polaridad (+ y -). Si no funciona, invertir.',
          '❌ Patas muy largas: el robot se voltea. Cortar a 3-4 cm.',
          '❌ Peso desbalanceado: el robot gira en círculo. Distribuir materiales simétricamente.'
        ],
        evaluacion: 'Rúbrica: el robot se mueve solo (3 pts), imita un animal (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Robot insecto biomimético: construyo un robot que camina como un bicho.',
        diseno: 'assets/img/robotica/bas-03/p5-robot-insecto.png',
        materiales: ['Palitos de helado', 'Motor DC', 'Pila AA', 'Cinta', 'Tijeras', 'Ojos plásticos'],
        pasos: [
          'Une 2 palitos largos para hacer el cuerpo.',
          'Pega 4 palitos cortos como patas.',
          'Conecta el motor en el centro del cuerpo.',
          'Conecta la pila y observa cómo camina tu robot insecto.'
        ],
        mision: 'Construye un robot que imite el movimiento de un insecto. ¡Decóralo con ojos y hazlo caminar por la pista!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas03-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas03-t3-p6',
      titulo: 'Mi primer robot: Diseño y construcción',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.3.3.2',
      tiempoMin: 45,
      objetivo: 'Aplicar todos los conocimientos (sensores, actuadores, programación) para diseñar y construir un robot simple funcional.',

      introduccion: `Después de aprender sobre sensores, actuadores y programación, es hora de diseñar tu propio robot. En este tema aprenderás a planificar, construir y probar un robot simple usando materiales reciclados y componentes básicos.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El robot más pequeño del mundo mide 0.1 milímetros (más delgado que un cabello humano) y fue creado por científicos en Francia.'
      },
      paraQueSirve: `• Aplicar conocimientos de sensores, actuadores y programación.
• Diseñar un robot simple con materiales cotidianos.
• Trabajar en equipo para resolver problemas.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 Planificación del Robot',
            contenido: `<p>Antes de construir, debes planificar:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>¿Qué hará tu robot?</strong> Ej: caminar, girar, levantar objetos.</li>
                <li><strong>¿Qué sensores necesita?</strong> Ej: sensor de luz para seguir una línea.</li>
                <li><strong>¿Qué actuadores usará?</strong> Ej: motor DC para las ruedas.</li>
                <li><strong>¿Cómo se programará?</strong> Ej: bloques visuales en Scratch.</li>
              </ul>
              <p><strong>Ejemplo de plan:</strong> Robot que sigue una línea negra en el piso usando sensor de luz y dos motores.</p>`
          },
          {
            titulo: '6.2 Materiales para Construir',
            contenido: `<p>Puedes usar materiales reciclados y económicos:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Estructura:</strong> Cartón, botellas plásticas, palitos de helado.</li>
                <li><strong>Ruedas:</strong> Tapas de botella, CDs viejos.</li>
                <li><strong>Ejes:</strong> Palitos de brocheta, lápices.</li>
                <li><strong>Motor:</strong> Motor DC pequeño (de juguete viejo).</li>
                <li><strong>Batería:</strong> Pila de 9V o portapilas AA.</li>
                <li><strong>Conexiones:</strong> Cables delgados, cinta aislante.</li>
              </ul>`
          },
          {
            titulo: '6.3 Construcción Paso a Paso',
            contenido: `<p>Sigue estos pasos para construir tu robot:</p>
              <ol style="padding-left: 1.5rem;">
                <li><strong>Corta la base:</strong> Usa cartón resistente (15cm x 10cm).</li>
                <li><strong>Instala los motores:</strong> Pégalos en la parte trasera con cinta.</li>
                <li><strong>Coloca las ruedas:</strong> Conecta las tapas a los ejes de los motores.</li>
                <li><strong>Agrega la rueda frontal:</strong> Una tapa pequeña que gire libremente.</li>
                <li><strong>Conecta la batería:</strong> Pégala en el centro para equilibrar el peso.</li>
                <li><strong>Programa:</strong> Usa bloques para que avance 3 segundos y gire.</li>
                <li><strong>Prueba:</strong> ¿Funciona? Ajusta si es necesario.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Diseño simple', explicacion: 'Pocas piezas, fácil de construir.' },
        { titulo: 'Materiales accesibles', explicacion: 'Reciclados o económicos.' },
        { titulo: 'Funcional', explicacion: 'Realiza una tarea específica.' },
        { titulo: 'Reparable', explicacion: 'Si algo falla, se puede arreglar fácil.' },
        { titulo: 'Mejorable', explicacion: 'Puedes agregarle más sensores o funciones.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Aprendizaje práctico', explicacion: 'Aplicas la teoría en un proyecto real.' },
          { titulo: 'Creatividad', explicacion: 'Diseñas tu propio robot único.' },
          { titulo: 'Trabajo en equipo', explicacion: 'Colaboras con compañeros para resolver problemas.' },
          { titulo: 'Satisfacción', explicacion: 'Ver tu robot funcionar es muy gratificante.' }
        ],
        desventajas: [
          { titulo: 'Requiere tiempo', explicacion: 'Construir lleva varias horas.' },
          { titulo: 'Posibles fallos', explicacion: 'Algo puede no funcionar a la primera.' },
          { titulo: 'Materiales limitados', explicacion: 'No todos tienen acceso a motores o sensores.' },
          { titulo: 'Frustración inicial', explicacion: 'Puede ser difícil al principio.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Robot Simple vs Robot Complejo',
        columnas: ['Característica', 'Robot Simple (Tu Proyecto)', 'Robot Complejo (Industrial)'],
        filas: [
          ['Costo', '$5-20 (materiales reciclados)', '$1000-100000'],
          ['Tiempo de construcción', '2-4 horas', 'Meses o años'],
          ['Funciones', '1-2 tareas básicas', 'Múltiples tareas complejas'],
          ['Programación', 'Bloques visuales simples', 'Código avanzado (Python, C++)'],
          ['Uso', 'Educativo, diversión', 'Industria, medicina, exploración']
        ]
      },
      videos: [
        { titulo: 'Cómo Construir un Robot Simple con Cartón', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Robot Seguidor de Línea Casero', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Materiales Reciclados para Robótica', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Mi Primer Robot: Guía Completa', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['Cartón resistente (15x10 cm)', '2 motores DC pequeños', '4 tapas de botella (ruedas)', '2 palitos de brocheta (ejes)', '1 pila 9V con conector', 'Cables jumper', 'Cinta adhesiva', 'Tijeras', 'Marcadores para decorar'],
      diseno: 'assets/img/robotica/bas-03/p6-robot-completo.png',
      vistaDocente: {
        preparacion: [
          'Armar un robot modelo funcional para mostrar.',
          'Pre-cortar el cartón en tamaños estándar (15x10 cm).',
          'Verificar que todos los motores funcionen.',
          'Preparar una pista de prueba (línea negra en el piso).',
          'Tener pilas de repuesto y cables extra.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra tu robot modelo funcionando. Pregunta: ¿qué piezas tiene?',
          '⏱️ 10 min · Los niños diseñan su robot en papel: dibujan la base, ubicación de motores, ruedas.',
          '⏱️ 20 min · Construcción: cortan cartón, pegan motores, instalan ruedas, conectan batería.',
          '⏱️ 10 min · Prueba en la pista: ¿avanza? ¿gira? Ajustan si es necesario.'
        ],
        erroresComunes: [
          '❌ Motores mal pegados: se caen al moverse. Usar cinta fuerte o goma.',
          '❌ Ruedas desalineadas: el robot va en curva. Alinear bien los ejes.',
          '❌ Batería suelta: se cae y se desconecta. Pegar firmemente en el centro.',
          '❌ Cables flojos: no hacen contacto. Asegurar con cinta aislante.'
        ],
        evaluacion: 'Rúbrica: el robot se mueve (3 pts), diseño creativo (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Mi primer robot completo: diseño, construyo y pruebo mi propio robot.',
        diseno: 'assets/img/robotica/bas-03/p6-robot-completo.png',
        materiales: ['Cartón', '2 motores DC', '4 tapas', 'Palitos', 'Pila 9V', 'Cables', 'Cinta', 'Tijeras'],
        pasos: [
          'Diseña tu robot en papel: dibuja la base, motores, ruedas.',
          'Corta el cartón y pega los motores.',
          'Instala las ruedas con los palitos como ejes.',
          'Conecta la batería y los cables.',
          'Prueba tu robot: ¿avanza? ¿gira? ¡Ajusta si es necesario!'
        ],
        mision: 'Construye tu primer robot funcional. ¡Debe avanzar al menos 1 metro en línea recta!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas03-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    }
  ]
};

// Exponer globalmente para compatibilidad
if (typeof window !== 'undefined') window.ROBOTICA_BAS_03 = robotica_bas_03;