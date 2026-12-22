// ============================================================
// 🤖 ROBÓTICA — 4to EGB (bas-04) — Formato MIXTO REALIZABLE
// Proyectos 100% construibles con materiales reciclados
// Presupuesto máximo: $20 por proyecto
// Edad: 9-10 años — Electricidad, magnetismo y mecánica
// SIN Arduino/ESP32 (muy complejo para esta edad)
// ============================================================

export const robotica_bas_04 = {
  nivel: 'bas-04',
  modulo: 'robotica',
  etiqueta: '4to EGB',
  proyectos: [

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 1 - PROYECTO 1
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas04-t1-p1',
      titulo: 'Circuito eléctrico simple con interruptor',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.4.1.1',
      tiempoMin: 45,
      presupuestoEstimado: '$5 (materiales básicos)',
      objetivo: 'Construir un circuito eléctrico funcional con pila, cables, LED e interruptor, comprendiendo el flujo de corriente eléctrica.',

      introduccion: `La electricidad es como el agua que fluye por tuberías, pero en vez de agua son electrones moviéndose por cables. Hoy construirás tu primer circuito eléctrico y harás que una luz se encienda y apague con un interruptor que tú mismo fabricarás.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Benjamin Franklin descubrió que el rayo es electricidad en 1752, volando una cometa durante una tormenta. ¡Casi lo mata! Por eso inventó el pararrayos.'
      },
      paraQueSirve: `• Entender cómo funciona la electricidad en tu casa.
• Aprender a armar circuitos básicos.
• Conocer componentes eléctricos: pila, cables, LED, interruptor.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 ¿Qué es un Circuito Eléctrico?',
            contenido: `<p>Un circuito es un <strong>camino cerrado</strong> por donde fluye la electricidad:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Fuente de energía:</strong> La pila (batería) que da la electricidad.</li>
                <li><strong>Conductores:</strong> Cables que llevan la electricidad.</li>
                <li><strong>Carga:</strong> El LED que usa la electricidad (se enciende).</li>
                <li><strong>Interruptor:</strong> Abre o cierra el circuito (enciende/apaga).</li>
              </ul>
              <p><strong>Regla de oro:</strong> Si el circuito está abierto (interruptor apagado), la electricidad NO fluye. Si está cerrado (interruptor encendido), SÍ fluye.</p>`
          },
          {
            titulo: '1.2 Partes de una Pila',
            contenido: `<p>Una pila tiene 2 polos:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Polo positivo (+):</strong> El lado con el "botón" saliente.</li>
                <li><strong>Polo negativo (-):</strong> El lado plano.</li>
              </ul>
              <p>La electricidad siempre fluye del polo positivo al negativo. ¡Si conectas al revés, el LED no enciende!</p>`
          },
          {
            titulo: '1.3 El LED (Diodo Emisor de Luz)',
            contenido: `<p>El LED es una lucecita que:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Tiene 2 patas:</strong> Una larga (positivo +) y una corta (negativo -).</li>
                <li><strong>Solo funciona en una dirección:</strong> Si lo conectas al revés, no enciende.</li>
                <li><strong>Consume poca energía:</strong> Una pila lo mantiene encendido horas.</li>
              </ul>
              <p><strong>⚠️ IMPORTANTE:</strong> Nunca conectes un LED directo a la pila sin resistencia, ¡se quema!</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Circuito cerrado', explicacion: 'La electricidad fluye en un camino completo.' },
        { titulo: 'Polaridad', explicacion: 'El LED y la pila tienen lado positivo y negativo.' },
        { titulo: 'Controlable', explicacion: 'El interruptor permite encender y apagar.' },
        { titulo: 'Seguro', explicacion: 'Usa voltaje bajo (1.5V), no peligroso.' },
        { titulo: 'Reutilizable', explicacion: 'Puedes armar y desarmar muchas veces.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Fácil de construir', explicacion: 'Solo 4 componentes básicos.' },
          { titulo: 'Económico', explicacion: 'Materiales cuestan menos de $5.' },
          { titulo: 'Educativo', explicacion: 'Enseña fundamentos de electricidad.' },
          { titulo: 'Seguro', explicacion: 'Voltaje bajo, no hay riesgo de shock.' }
        ],
        desventajas: [
          { titulo: 'Solo enciende un LED', explicacion: 'No puede alimentar motores grandes.' },
          { titulo: 'Pila se agota', explicacion: 'Hay que cambiarla cada cierto tiempo.' },
          { titulo: 'Cables sueltos', explicacion: 'Si se desconectan, no funciona.' },
          { titulo: 'LED frágil', explicacion: 'Se quema si conectas al revés.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Circuito Abierto vs Circuito Cerrado',
        columnas: ['Característica', 'Circuito Abierto', 'Circuito Cerrado'],
        filas: [
          ['Interruptor', 'Apagado (abierto)', 'Encendido (cerrado)'],
          ['Flujo de electricidad', 'NO fluye', 'SÍ fluye'],
          ['LED', 'Apagado', 'Encendido'],
          ['Ejemplo', 'Luz apagada de tu cuarto', 'Luz encendida de tu cuarto'],
          ['Analogía', 'Puente levadizo levantado (no pasan autos)', 'Puente bajado (pasan autos)']
        ]
      },
      videos: [
        { titulo: 'Circuitos Eléctricos para Niños', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:30' },
        { titulo: 'Cómo Funciona un Interruptor', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '03:45' },
        { titulo: 'LEDs y Resistencias Explicados', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '04:20' }
      ],

      materiales: [
        '1 pila AA (1.5V) con portapilas',
        '1 LED rojo (cualquier color)',
        '1 resistencia de 220Ω (color: rojo-rojo-marrón)',
        '2 cables con cocodrilo (rojo y negro)',
        '1 clip de papel grande (para hacer interruptor)',
        '2 tachuelas o chinches metálicos',
        '1 base de cartón (10x15 cm)',
        'Cinta adhesiva',
        'Tijeras'
      ],
      diseno: 'assets/img/robotica/bas-04/p1-circuito-simple.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar cada LED con una pila para verificar que funcionen.',
          '📦 PREPARAR KITS: Armar 5 kits completos (1 por grupo de 4 estudiantes) con todos los componentes.',
          '✂️ PRE-CORTE: Cortar la base de cartón en rectángulos de 10x15 cm (1 por estudiante).',
          '📋 IMPRIMIR: Diagrama de conexión en tamaño grande para proyectar o pegar en pizarra.',
          '🔧 RESISTENCIAS: Tener resistencias de 220Ω de repuesto (se queman si conectan al revés).',
          '⚠️ SEGURIDAD: Explicar que NUNCA deben tocar los cables pelados con la pila conectada (aunque es seguro, es buena práctica).'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra una linterna. Enciéndela y apágala. Pregunta: "¿Qué hace que la luz se encienda y se apague?" Deja que toquen el interruptor.',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra un circuito simple: pila → cable → LED → cable → pila. Explica que la electricidad es como agua que necesita un camino cerrado para fluir.',
          '⏱️ 10 min · PASO 1 - PREPARAR BASE: Cada estudiante toma su cartón. Pega el portapilas en un extremo con cinta. Identifica el polo (+) y (-) de la pila.',
          '⏱️ 10 min · PASO 2 - CONECTAR LED: Conecta cable rojo del (+) de la pila a la pata LARGA del LED. Conecta resistencia a la pata CORTA del LED. Conecta cable negro del otro lado de la resistencia al (-) de la pila. ¡El LED debe encender!',
          '⏱️ 10 min · PASO 3 - FABRICAR INTERRUPTOR: Clava 2 tachuelas en el cartón (separadas 2 cm). Enrolla un extremo del cable rojo en una tachuela. Dobla el clip de papel en forma de "L" y clávalo en la otra tachuela. Al bajar el clip, toca la otra tachuela y cierra el circuito.',
          '⏱️ 5 min · PRUEBA Y CIERRE: Cada estudiante enciende y apaga su circuito con el interruptor de clip. Preguntas: "¿Qué pasa si quitas el clip?" "¿Por qué el LED no enciende sin el clip?"'
        ],
        erroresComunes: [
          '❌ LED al revés: No enciende. Solución: girar el LED 180° (pata larga va al positivo).',
          '❌ Resistencia olvidada: El LED se quema al instante. Solución: SIEMPRE poner resistencia en serie.',
          '❌ Cables sueltos: El circuito no cierra. Solución: asegurar bien los cocodrilos o enrollar cables.',
          '❌ Interruptor mal hecho: El clip no toca la tachuela. Solución: ajustar distancia entre tachuelas.',
          '❌ Pila agotada: El LED no enciende. Solución: probar con pila nueva.',
          '❌ Cortocircuito: Cables positivo y negativo se tocan sin LED. Solución: separar cables, la pila se calienta.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El circuito enciende el LED (2 pts), el interruptor funciona (2 pts), el estudiante explica el flujo de electricidad (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Mi primer circuito eléctrico: hago que un LED se encienda y apague.',
        diseno: 'assets/img/robotica/bas-04/p1-circuito-simple.png',
        materiales: ['Pila AA', 'LED rojo', 'Resistencia 220Ω', '2 cables', 'Clip de papel', '2 tachuelas', 'Cartón'],
        pasos: [
          'Pega el portapilas en el cartón con cinta.',
          'Conecta cable rojo del (+) de la pila a la pata LARGA del LED.',
          'Conecta resistencia a la pata CORTA del LED.',
          'Conecta cable negro del otro lado de la resistencia al (-) de la pila.',
          'Clava 2 tachuelas y haz el interruptor con el clip.',
          '¡Baja el clip y observa cómo se enciende el LED!'
        ],
        mision: 'Tu circuito debe encender y apagar el LED al menos 5 veces seguidas sin fallar. ¡Explica a tu compañero por qué funciona!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas04-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 1 - PROYECTO 2
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas04-t1-p2',
      titulo: 'Semáforo con 3 LEDs',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.4.1.2',
      tiempoMin: 45,
      presupuestoEstimado: '$8 (3 LEDs + materiales)',
      objetivo: 'Construir un semáforo funcional con 3 LEDs (rojo, amarillo, verde) que se enciendan en secuencia, comprendiendo circuitos en paralelo.',

      introduccion: `Los semáforos de la calle tienen 3 luces que se encienden en orden: rojo (parar), amarillo (precaución), verde (avanzar). Hoy construirás tu propio semáforo con 3 LEDs y aprenderás a conectar varios componentes en un mismo circuito.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El primer semáforo eléctrico se instaló en Londres en 1868, ¡antes de que existieran los autos! Usaba gas y explotó después de 23 días.'
      },
      paraQueSirve: `• Aprender a conectar múltiples LEDs en un circuito.
• Entender la diferencia entre circuito en serie y paralelo.
• Construir un dispositivo útil (semáforo).`,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 Circuito en Paralelo',
            contenido: `<p>Cuando conectas varios LEDs, puedes hacerlo de 2 formas:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>En serie:</strong> Uno después del otro. Si uno se quema, todos se apagan. (Como luces de Navidad viejas).</li>
                <li><strong>En paralelo:</strong> Cada LED tiene su propio camino. Si uno se quema, los demás siguen. (Como las luces de tu casa).</li>
              </ul>
              <p><strong>Nuestro semáforo usa paralelo:</strong> Cada LED tiene su propia resistencia y camino independiente.</p>`
          },
          {
            titulo: '2.2 Colores del Semáforo',
            contenido: `<p>Cada color tiene un significado:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Rojo:</strong> PARAR. Los autos deben detenerse.</li>
                <li><strong>Amarillo:</strong> PRECAUCIÓN. Prepárate para parar o avanzar.</li>
                <li><strong>Verde:</strong> AVANZAR. Los autos pueden pasar.</li>
              </ul>
              <p>La secuencia siempre es: Verde → Amarillo → Rojo → Verde...</p>`
          },
          {
            titulo: '2.3 Interruptor de 3 Posiciones',
            contenido: `<p>Para cambiar entre los 3 LEDs, usaremos un interruptor especial:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Posición 1:</strong> Conecta el LED rojo.</li>
                <li><strong>Posición 2:</strong> Conecta el LED amarillo.</li>
                <li><strong>Posición 3:</strong> Conecta el LED verde.</li>
              </ul>
              <p>Puedes hacerlo con 3 clips de papel o un interruptor rotativo.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: '3 LEDs independientes', explicacion: 'Cada color tiene su propio circuito.' },
        { titulo: 'Secuencia controlada', explicacion: 'Tú decides qué luz se enciende.' },
        { titulo: 'Paralelo', explicacion: 'Si un LED falla, los demás siguen.' },
        { titulo: 'Funcional', explicacion: 'Simula un semáforo real.' },
        { titulo: 'Educativo', explicacion: 'Enseña circuitos en paralelo.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Más complejo que 1 LED', explicacion: 'Aprende circuitos múltiples.' },
          { titulo: 'Útil', explicacion: 'Puedes usarlo para juegos de tráfico.' },
          { titulo: 'Visual', explicacion: '3 colores diferentes.' },
          { titulo: 'Introduce paralelo', explicacion: 'Concepto importante en electricidad.' }
        ],
        desventajas: [
          { titulo: 'Más cables', explicacion: 'Requiere más conexiones.' },
          { titulo: 'Más resistencias', explicacion: 'Cada LED necesita la suya.' },
          { titulo: 'Interruptor complejo', explicacion: 'Debe seleccionar entre 3 LEDs.' },
          { titulo: 'Consume más energía', explicacion: '3 LEDs gastan más pila.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Serie vs Paralelo',
        columnas: ['Característica', 'Serie', 'Paralelo (semáforo)'],
        filas: [
          ['Conexión', 'Uno después del otro', 'Cada uno con su camino'],
          ['Si un LED se quema', 'Todos se apagan', 'Los demás siguen'],
          ['Brillo', 'Más tenue', 'Brillo completo'],
          ['Uso en casa', 'No (luces viejas)', 'Sí (todas las luces)'],
          ['Complejidad', 'Simple', 'Moderada']
        ]
      },
      videos: [
        { titulo: 'Circuitos en Paralelo Explicados', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '06:15' },
        { titulo: 'Cómo Funciona un Semáforo', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:30' },
        { titulo: '3 LEDs con Un Solo Interruptor', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '05:20' }
      ],

      materiales: [
        '3 LEDs (1 rojo, 1 amarillo, 1 verde)',
        '3 resistencias de 220Ω',
        '1 pila AA con portapilas',
        '6 cables con cocodrilo (2 rojos, 2 negros, 2 amarillos)',
        '3 clips de papel grandes',
        '6 tachuelas o chinches metálicos',
        '1 base de cartón (15x20 cm)',
        'Cinta adhesiva',
        'Tijeras',
        'Marcadores para decorar'
      ],
      diseno: 'assets/img/robotica/bas-04/p2-semaforo-3leds.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar cada LED con pila para verificar colores y funcionamiento.',
          '📦 PREPARAR KITS: Armar 5 kits con 3 LEDs de diferentes colores, 3 resistencias, cables.',
          '✂️ PRE-CORTE: Cortar bases de cartón de 15x20 cm (1 por estudiante).',
          '📋 IMPRIMIR: Diagrama de circuito en paralelo con 3 LEDs.',
          '🎨 DECORACIÓN: Preparar plantilla de semáforo (caja rectangular con 3 círculos) para que los niños decoren.',
          '⚠️ SEGURIDAD: Recordar que cada LED necesita su resistencia. Sin resistencia = LED quemado.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra un semáforo real (foto o video). Pregunta: "¿Por qué tiene 3 colores? ¿Qué pasa si todos se encienden al mismo tiempo?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra circuito en paralelo: pila → 3 caminos separados → cada uno con su LED y resistencia → vuelve a pila.',
          '⏱️ 10 min · PASO 1 - PREPARAR BASE: Cada estudiante decora su cartón como un semáforo (caja negra con 3 círculos: rojo arriba, amarillo medio, verde abajo).',
          '⏱️ 15 min · PASO 2 - CONECTAR LEDs EN PARALELO: Conecta cable rojo del (+) de la pila a 3 tachuelas separadas. En cada tachuela, conecta resistencia → LED → cable negro → tachuela común → (-) de la pila.',
          '⏱️ 10 min · PASO 3 - INTERRUPTOR DE 3 POSICIONES: Usa 3 clips como interruptores. Cada clip conecta una tachuela del (+) con su LED. Al bajar un clip, ese LED se enciende.',
          '⏱️ 5 min · PRUEBA Y CIERRE: Cada estudiante prueba su semáforo: rojo (parar), amarillo (precaución), verde (avanzar). Preguntas: "¿Qué pasa si bajas 2 clips al mismo tiempo?"'
        ],
        erroresComunes: [
          '❌ LEDs en serie en vez de paralelo: Todos se encienden juntos o muy tenues. Solución: cada LED debe tener su propio camino desde la pila.',
          '❌ Resistencia olvidada en algún LED: Ese LED se quema. Solución: verificar que los 3 LEDs tengan resistencia.',
          '❌ Clips mal conectados: No hacen contacto. Solución: asegurar que el clip toque bien las tachuelas.',
          '❌ Cables enredados: Difícil seguir el circuito. Solución: usar cables de diferentes colores para cada LED.',
          '❌ LED al revés: No enciende. Solución: pata larga siempre al positivo.',
          '❌ Pila débil: Los 3 LEDs no encienden bien. Solución: usar pila nueva.'
        ],
        evaluacion: 'Rúbrica (5 puntos): Los 3 LEDs encienden independientemente (2 pts), el semáforo tiene secuencia correcta (rojo-amarillo-verde) (2 pts), el estudiante explica circuito en paralelo (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Semáforo con 3 LEDs: construyo un semáforo funcional con circuito en paralelo.',
        diseno: 'assets/img/robotica/bas-04/p2-semaforo-3leds.png',
        materiales: ['3 LEDs (rojo, amarillo, verde)', '3 resistencias', 'Pila AA', '6 cables', '3 clips', '6 tachuelas', 'Cartón'],
        pasos: [
          'Decora tu cartón como un semáforo (3 círculos de colores).',
          'Conecta el cable rojo del (+) de la pila a 3 tachuelas separadas.',
          'En cada tachuela: resistencia → LED → cable negro → tachuela común → (-) de la pila.',
          'Usa 3 clips como interruptores: cada uno controla un LED.',
          'Prueba: baja un clip y observa qué LED se enciende.',
          '¡Crea la secuencia: rojo (parar), amarillo (precaución), verde (avanzar)!'
        ],
        mision: 'Tu semáforo debe funcionar correctamente: solo un LED encendido a la vez, en la secuencia correcta. ¡Explícale a tu compañero por qué usamos circuito en paralelo!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas04-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 2 - PROYECTO 3
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas04-t2-p3',
      titulo: 'Motor eléctrico casero con imán y bobina',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.4.2.1',
      tiempoMin: 45,
      presupuestoEstimado: '$3 (imán + alambre)',
      objetivo: 'Construir un motor eléctrico simple usando un imán, una bobina de alambre y una pila, comprendiendo la relación entre electricidad y magnetismo.',

      introduccion: `¿Sabías que los motores eléctricos están en todas partes? Ventiladores, licuadoras, carros de juguete, incluso tu celular tiene un motorcito que vibra. Todos funcionan con el mismo principio: electricidad + imán = movimiento. Hoy construirás tu propio motor.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Michael Faraday inventó el primer motor eléctrico en 1821. ¡Era tan simple que cabía en la palma de su mano, igual que el que tú construirás!'
      },
      paraQueSirve: `• Entender cómo funcionan los motores eléctricos.
• Descubrir la relación entre electricidad y magnetismo.
• Construir un dispositivo que gira solo con una pila y un imán.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Cómo Funciona un Motor?',
            contenido: `<p>Un motor convierte <strong>energía eléctrica en movimiento</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Imán:</strong> Crea un campo magnético (fuerza invisible que atrae metales).</li>
                <li><strong>Bobina:</strong> Alambre enrollado que, cuando pasa electricidad, se convierte en imán temporal.</li>
                <li><strong>Interacción:</strong> Los 2 imanes se repelen y atraen, haciendo girar la bobina.</li>
              </ul>
              <p><strong>Secuencia:</strong> Pila → electricidad → bobina se imanta → repele al imán fijo → gira → se desimanta → vuelve a empezar.</p>`
          },
          {
            titulo: '3.2 La Bobina',
            contenido: `<p>La bobina es el corazón del motor:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Material:</strong> Alambre de cobre delgado (puedes sacar de un cable viejo).</li>
                <li><strong>Forma:</strong> Enrollado en círculo (10-15 vueltas).</li>
                <li><strong>Extremos:</strong> Deben estar pelados (sin esmalte) para que conduzcan electricidad.</li>
                <li><strong>Eje:</strong> Los extremos sirven como eje de rotación.</li>
              </ul>`
          },
          {
            titulo: '3.3 El Imán',
            contenido: `<p>El imán crea el campo magnético fijo:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Tipo:</strong> Imán de neodimio (fuerte) o imán de ferrita (común).</li>
                <li><strong>Posición:</strong> Debajo de la bobina.</li>
                <li><strong>Efecto:</strong> Atrae y repele la bobina cuando se imanta.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Convierte electricidad en movimiento', explicacion: 'Es la función básica de un motor.' },
        { titulo: 'Usa electromagnetismo', explicacion: 'Electricidad crea magnetismo temporal.' },
        { titulo: 'Gira continuamente', explicacion: 'Mientras haya electricidad, sigue girando.' },
        { titulo: 'Simple', explicacion: 'Solo 3 componentes: pila, imán, bobina.' },
        { titulo: 'Económico', explicacion: 'Materiales cuestan menos de $3.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Fácil de construir', explicacion: 'Pocos materiales.' },
          { titulo: 'Visual', explicacion: 'Ves el movimiento claramente.' },
          { titulo: 'Educativo', explicacion: 'Enseña electromagnetismo.' },
          { titulo: 'Funciona de verdad', explicacion: 'Gira solo con una pila AA.' }
        ],
        desventajas: [
          { titulo: 'Gira lento', explicacion: 'No es tan rápido como un motor comercial.' },
          { titulo: 'Se calienta', explicacion: 'La bobina se calienta después de 1-2 minutos.' },
          { titulo: 'Requiere ajuste', explicacion: 'La bobina debe estar balanceada.' },
          { titulo: 'Imán necesario', explicacion: 'Sin imán no funciona.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Mi Motor vs Motor de Licuadora',
        columnas: ['Característica', 'Mi Motor Casero', 'Motor de Licuadora'],
        filas: [
          ['Componentes', '3 (pila, imán, bobina)', 'Muchos (cobre, hierro, carbón, etc.)'],
          ['Velocidad', 'Lenta (1-2 vueltas/seg)', 'Rápida (1000+ vueltas/seg)'],
          ['Potencia', 'Muy baja', 'Alta (licua hielo)'],
          ['Costo', '$3', '$50-100'],
          ['Uso', 'Aprender', 'Trabajo real']
        ]
      },
      videos: [
        { titulo: 'Motor Eléctrico Casero Fácil', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:45' },
        { titulo: 'Electromagnetismo Explicado', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:50' },
        { titulo: 'Cómo Funcionan los Motores', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:20' }
      ],

      materiales: [
        '1 metro de alambre de cobre delgado (puedes sacar de cable viejo)',
        '1 imán pequeño (de neodimio o ferrita)',
        '1 pila AA con portapilas',
        '2 clips de papel grandes (para soportes)',
        '1 base de cartón (10x10 cm)',
        'Cinta adhesiva',
        'Tijeras',
        'Lija o cuchillo (para pelar alambre, uso del docente)',
        'Opcional: hélice de papel para ver el movimiento'
      ],
      diseno: 'assets/img/robotica/bas-04/p3-motor-electrico.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el motor modelo para verificar que funcione.',
          '📦 PREPARAR KITS: Armar 5 kits con alambre, imán, clips, pila.',
          '✂️ PRE-PELAR: Pelar los extremos del alambre de cobre (2 cm en cada extremo). Los niños NO deben usar cuchillo.',
          '🧲 IMANES: Tener imanes de repuesto (se pueden desmagnetizar o perder).',
          '📋 IMPRIMIR: Diagrama de motor con bobina, imán y soportes.',
          '⚠️ SEGURIDAD: La bobina se CALIENTA después de 1-2 minutos. Enseñar a desconectar la pila si se calienta.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra un ventilador o licuadora funcionando. Pregunta: "¿Qué hace que giren?" Explica que adentro hay un motor como el que construirán.',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra: pila → alambre → bobina → imán → movimiento. Explica que la electricidad convierte la bobina en imán temporal.',
          '⏱️ 10 min · PASO 1 - HACER LA BOBINA: Cada estudiante enrolla el alambre de cobre alrededor de un marcador (10-15 vueltas). Retira el marcador. Deja 3 cm de alambre libre en cada extremo. Pela los extremos con lija (el docente ayuda).',
          '⏱️ 10 min · PASO 2 - PREPARAR SOPORTES: Dobla 2 clips en forma de "L" invertida. Pégalos en la base de cartón (separados 4 cm). Estos serán los soportes del eje.',
          '⏱️ 10 min · PASO 3 - MONTAR MOTOR: Coloca la bobina sobre los soportes (los extremos pelados tocan los clips). Pon el imán debajo de la bobina. Conecta los clips a la pila con cables. ¡La bobina debe girar!',
          '⏱️ 5 min · PRUEBA Y CIERRE: Cada estudiante observa su motor girar. Pega una hélice de papel en la bobina para ver mejor el movimiento. Preguntas: "¿Qué pasa si inviertes la pila?" "¿Qué pasa si quitas el imán?"'
        ],
        erroresComunes: [
          '❌ Bobina mal balanceada: No gira o gira raro. Solución: enrollar bien, que sea simétrica.',
          '❌ Extremos no pelados: No hay contacto eléctrico. Solución: lijar bien los 2 cm finales.',
          '❌ Imán muy lejos: No hay fuerza magnética. Solución: poner imán justo debajo de la bobina (1-2 mm).',
          '❌ Clips mal doblados: La bobina se cae. Solución: doblar clips firmes, que sostengan bien.',
          '❌ Pila conectada al revés: La bobina gira al otro lado (no está mal, pero confunde). Solución: verificar polaridad.',
          '❌ Bobina se calienta: Normal después de 1-2 minutos. Solución: desconectar pila, dejar enfriar 30 segundos.',
          '❌ Alambre muy grueso: Muy pesado, no gira. Solución: usar alambre delgado (22-26 AWG).'
        ],
        evaluacion: 'Rúbrica (5 puntos): El motor gira continuamente (3 pts), el estudiante explica el principio electromagnético (2 pts). Total: 5 pts. Bono: +1 pt si agrega hélice y mueve algo.'
      },
      vistaEstudiante: {
        tema: 'Motor eléctrico casero: hago girar una bobina con electricidad y un imán.',
        diseno: 'assets/img/robotica/bas-04/p3-motor-electrico.png',
        materiales: ['Alambre de cobre', 'Imán', 'Pila AA', '2 clips', 'Cartón', 'Lija'],
        pasos: [
          'Enrolla el alambre 10-15 veces alrededor de un marcador.',
          'Deja 3 cm libres en cada extremo y pélalos con lija.',
          'Dobla 2 clips en "L" y pégalos en el cartón (soportes).',
          'Coloca la bobina sobre los clips (eje de rotación).',
          'Pon el imán debajo de la bobina.',
          'Conecta los clips a la pila. ¡La bobina gira!'
        ],
        mision: 'Tu motor debe girar al menos 10 segundos seguidos. ¡Agrega una hélice de papel y haz que mueva algo!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas04-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 2 - PROYECTO 4
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas04-t2-p4',
      titulo: 'Generador eléctrico manual (dinamo)',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.4.2.2',
      tiempoMin: 45,
      presupuestoEstimado: '$5 (motor reciclado + materiales)',
      objetivo: 'Construir un generador eléctrico que convierta movimiento manual en electricidad, encendiendo un LED al girar una manivela.',

      introduccion: `¿Alguna vez te has preguntado cómo se genera la electricidad que llega a tu casa? En las centrales eléctricas usan turbinas gigantes que giran con agua, viento o vapor. Hoy construirás tu propia central eléctrica en miniatura: un generador que convierte tu fuerza en electricidad.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'La represa hidroeléctrica de Itaipú (entre Brasil y Paraguay) genera suficiente electricidad para 15 millones de hogares. ¡Usa el mismo principio que tu generador manual!'
      },
      paraQueSirve: `• Entender cómo se genera la electricidad.
• Construir un dispositivo que produce energía limpia.
• Aprender la diferencia entre motor y generador.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 ¿Qué es un Generador?',
            contenido: `<p>Un generador es lo <strong>opuesto a un motor</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Motor:</strong> Electricidad → Movimiento (gira).</li>
                <li><strong>Generador:</strong> Movimiento (gira) → Electricidad.</li>
              </ul>
              <p><strong>Principio:</strong> Cuando mueves un imán cerca de una bobina de alambre, se genera electricidad. Esto se llama <strong>inducción electromagnética</strong> (descubierto por Faraday en 1831).</p>`
          },
          {
            titulo: '4.2 Cómo Funciona',
            contenido: `<p>Pasos de la generación:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Giras la manivela.</li>
                <li>La manivela hace girar el imán.</li>
                <li>El imán gira cerca de la bobina.</li>
                <li>Se genera electricidad en la bobina.</li>
                <li>La electricidad enciende el LED.</li>
              </ol>
              <p><strong>Más rápido gires = más electricidad = LED más brillante.</strong></p>`
          },
          {
            titulo: '4.3 Motor Reciclado como Generador',
            contenido: `<p>¡Cualquier motor DC puede ser generador!</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Sacas el motor</strong> de un juguete viejo.</li>
                <li><strong>Giras el eje</strong> con la mano (en vez de darle electricidad).</li>
                <li><strong>Los cables del motor</strong> ahora generan electricidad.</li>
                <li><strong>Conectas un LED</strong> y se enciende al girar.</li>
              </ul>
              <p>Es el mismo motor del proyecto anterior, ¡pero usado al revés!</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Convierte movimiento en electricidad', explicacion: 'Energía mecánica → energía eléctrica.' },
        { titulo: 'Energía limpia', explicacion: 'No usa combustible, solo tu fuerza.' },
        { titulo: 'Manual', explicacion: 'Tú giras la manivela.' },
        { titulo: 'Reciclado', explicacion: 'Usa motor de juguete viejo.' },
        { titulo: 'Educativo', explicacion: 'Enseña generación de energía.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Energía gratis', explicacion: 'Solo necesitas tu fuerza.' },
          { titulo: 'No contamina', explicacion: 'Cero emisiones.' },
          { titulo: 'Funciona siempre', explicacion: 'No depende del clima (como solar/eólica).' },
          { titulo: 'Recicla juguetes', explicacion: 'Reutiliza motores viejos.' }
        ],
        desventajas: [
          { titulo: 'Requiere esfuerzo', explicacion: 'Tienes que girar la manivela.' },
          { titulo: 'Poca energía', explicacion: 'Solo enciende un LED pequeño.' },
          { titulo: 'No es continuo', explicacion: 'Se detiene cuando dejas de girar.' },
          { titulo: 'Cansancio', explicacion: 'Después de 1-2 minutos te cansas.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Generadores',
        columnas: ['Tipo', 'Fuente de Movimiento', 'Escala', 'Uso'],
        filas: [
          ['Manual (tu proyecto)', 'Tu fuerza', 'Miniatura', 'Educativo'],
          ['Bicicleta', 'Pedaleo', 'Pequeña', 'Cargar celular'],
          ['Eólico', 'Viento', 'Gigante', 'Ciudades'],
          ['Hidroeléctrico', 'Agua', 'Enorme', 'Países'],
          ['Térmico', 'Vapor', 'Muy grande', 'Industria']
        ]
      },
      videos: [
        { titulo: 'Generador Eléctrico Casero', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '06:30' },
        { titulo: 'Cómo Funciona una Central Eléctrica', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '05:15' },
        { titulo: 'Energía Renovable Explicada', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '04:40' }
      ],

      materiales: [
        '1 motor DC pequeño (reciclado de juguete viejo)',
        '1 LED rojo o verde',
        '1 resistencia de 100Ω (opcional, para proteger LED)',
        '2 cables con cocodrilo',
        '1 caja de cartón pequeña (para la base)',
        '1 palito de brocheta largo (para manivela)',
        '1 tapa de botella (para volante)',
        'Cinta adhesiva',
        'Tijeras',
        'Silicón frío o cinta'
      ],
      diseno: 'assets/img/robotica/bas-04/p4-generador-manual.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Conseguir 5-10 juguetes viejos con motores (autos, robots, muñecas). Extraer los motores.',
          '📦 PREPARAR KITS: Armar 5 kits con motor reciclado, LED, cables, palito, tapa.',
          '🔧 PRUEBA: Verificar que cada motor genere electricidad al girar el eje (conectar LED y girar).',
          '📋 IMPRIMIR: Diagrama de generador con manivela, motor, LED.',
          '⚠️ SEGURIDAD: Los motores reciclados pueden tener bordes filosos. Revisar antes de entregar.',
          '💡 TIP: Tener LEDs de repuesto (se queman si conectan al revés o sin resistencia).'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra una bicicleta con luz dinámica. Gira la rueda y la luz se enciende. Pregunta: "¿De dónde saca la electricidad? ¡No tiene pilas!"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra: manivela → motor (al revés) → LED. Explica que el motor ahora es generador: movimiento → electricidad.',
          '⏱️ 10 min · PASO 1 - PREPARAR MOTOR: Cada estudiante toma su motor reciclado. Identifica los 2 cables (o terminales). Conecta el LED a los cables del motor (prueba: gira el eje con el dedo, el LED debe parpadear).',
          '⏱️ 10 min · PASO 2 - HACER MANIVELA: Pega la tapa de botella en el eje del motor con silicón. Inserta el palito de brocheta en la tapa (como manivela). Asegura con cinta.',
          '⏱️ 10 min · PASO 3 - MONTAR BASE: Pega el motor en la caja de cartón (base estable). Asegura que la manivela gire libremente. Conecta LED en la parte superior.',
          '⏱️ 5 min · PRUEBA Y CIERRE: Cada estudiante gira la manivela. ¿El LED se enciende? ¿Qué pasa si giras más rápido? ¿Y si giras al revés? Competencia: ¿quién hace brillar más el LED?'
        ],
        erroresComunes: [
          '❌ Motor no genera: Puede estar dañado. Solución: probar con otro motor.',
          '❌ LED al revés: No enciende. Solución: invertir los cables del LED.',
          '❌ Manivela muy floja: Se sale al girar. Solución: pegar bien con silicón.',
          '❌ Eje del motor difícil de girar: Motor muy viejo o sucio. Solución: lubricar con aceite de máquina (1 gota).',
          '❌ LED se quema: Girar muy rápido sin resistencia. Solución: agregar resistencia de 100Ω en serie.',
          '❌ Base inestable: El motor se mueve al girar. Solución: pegar bien con silicón o cinta doble cara.',
          '❌ Cables sueltos: No hay contacto. Solución: usar cocodrilos o soldar (docente).'
        ],
        evaluacion: 'Rúbrica (5 puntos): El generador enciende el LED al girar (3 pts), el estudiante explica la diferencia entre motor y generador (2 pts). Total: 5 pts. Bono: +1 pt si hace brillar el LED muy fuerte girando rápido.'
      },
      vistaEstudiante: {
        tema: 'Generador eléctrico manual: convierto mi fuerza en electricidad.',
        diseno: 'assets/img/robotica/bas-04/p4-generador-manual.png',
        materiales: ['Motor reciclado', 'LED', '2 cables', 'Palito', 'Tapa de botella', 'Caja de cartón'],
        pasos: [
          'Conecta el LED a los cables del motor.',
          'Gira el eje del motor con el dedo: ¿el LED parpadea?',
          'Pega la tapa de botella en el eje (volante).',
          'Inserta el palito en la tapa (manivela).',
          'Pega el motor en la caja de cartón (base).',
          'Gira la manivela: ¡el LED se enciende!'
        ],
        mision: 'Tu generador debe encender el LED al girar la manivela. ¿Qué pasa si giras más rápido? ¿Puedes hacer que brille muy fuerte?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas04-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 3 - PROYECTO 5
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas04-t3-p5',
      titulo: 'Sistema de engranajes y poleas',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.4.3.1',
      tiempoMin: 45,
      presupuestoEstimado: '$4 (cartón + palitos)',
      objetivo: 'Construir un sistema de engranajes y poleas con cartón que transmita movimiento, comprendiendo cómo se multiplican la fuerza y la velocidad.',

      introduccion: `Las bicicletas, los autos y las máquinas industriales usan engranajes y poleas para transmitir movimiento. Los engranajes son ruedas con dientes que encajan entre sí. Las poleas son ruedas con una ranura para una correa o cuerda. Hoy construirás ambos sistemas con cartón.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Los antiguos egipcios usaron poleas para construir las pirámides hace 4,500 años. ¡Sin poleas, no habrían podido levantar piedras de 2 toneladas!'
      },
      paraQueSirve: `• Entender cómo se transmite el movimiento en máquinas.
• Aprender la diferencia entre engranajes y poleas.
• Construir mecanismos que multiplican fuerza o velocidad.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 ¿Qué son los Engranajes?',
            contenido: `<p>Los engranajes son <strong>ruedas con dientes</strong> que encajan entre sí:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Función:</strong> Transmitir movimiento de un eje a otro.</li>
                <li><strong>Ventaja:</strong> Pueden cambiar la velocidad o la fuerza.</li>
                <li><strong>Ejemplo:</strong> Engranaje grande (lento, fuerte) → engranaje pequeño (rápido, débil).</li>
              </ul>
              <p><strong>Regla:</strong> Si un engranaje tiene el doble de dientes que otro, gira a la mitad de velocidad pero con el doble de fuerza.</p>`
          },
          {
            titulo: '5.2 ¿Qué son las Poleas?',
            contenido: `<p>Las poleas son <strong>ruedas con una ranura</strong> para una correa o cuerda:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Función:</strong> Transmitir movimiento a distancia (sin engranajes).</li>
                <li><strong>Ventaja:</strong> Pueden estar separadas (no necesitan encajar).</li>
                <li><strong>Ejemplo:</strong> Polea grande (lenta, fuerte) → correa → polea pequeña (rápida, débil).</li>
              </ul>
              <p><strong>Usos:</strong> Bicicletas (cadena y piñones), ascensores, grúas, ventiladores.</p>`
          },
          {
            titulo: '5.3 Multiplicación de Fuerza vs Velocidad',
            contenido: `<p>Depende del tamaño de los engranajes/poleas:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Grande → Pequeño:</strong> Más velocidad, menos fuerza. (Ej: bicicleta en terreno plano).</li>
                <li><strong>Pequeño → Grande:</strong> Más fuerza, menos velocidad. (Ej: bicicleta subiendo cuesta).</li>
              </ul>
              <p><strong>Fórmula simple:</strong> Relación = Dientes del grande ÷ Dientes del pequeño</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Transmite movimiento', explicacion: 'De un eje a otro.' },
        { titulo: 'Cambia velocidad', explicacion: 'Puede acelerar o desacelerar.' },
        { titulo: 'Cambia fuerza', explicacion: 'Puede multiplicar la fuerza.' },
        { titulo: 'Mecánico', explicacion: 'No usa electricidad.' },
        { titulo: 'Reciclado', explicacion: 'Hecho con cartón y palitos.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Fácil de construir', explicacion: 'Solo cartón y palitos.' },
          { titulo: 'Visual', explicacion: 'Ves cómo giran los engranajes.' },
          { titulo: 'Educativo', explicacion: 'Enseña mecánica básica.' },
          { titulo: 'Funcional', explicacion: 'Realmente transmite movimiento.' }
        ],
        desventajas: [
          { titulo: 'Cartón se desgasta', explicacion: 'Los dientes se rompen con uso.' },
          { titulo: 'No es preciso', explicacion: 'Los dientes de cartón no encajan perfecto.' },
          { titulo: 'Fricción', explicacion: 'Los palitos pueden atascarse.' },
          { titulo: 'Limitado', explicacion: 'No puede transmitir mucha fuerza.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Engranajes vs Poleas',
        columnas: ['Característica', 'Engranajes', 'Poleas'],
        filas: [
          ['Conexión', 'Dientes encajan', 'Correa o cuerda'],
          ['Distancia', 'Deben estar juntos', 'Pueden estar separados'],
          ['Precisión', 'Alta (no patina)', 'Media (puede patinar)'],
          ['Ruido', 'Más ruidoso', 'Más silencioso'],
          ['Uso común', 'Relojes, autos', 'Bicicletas, ascensores']
        ]
      },
      videos: [
        { titulo: 'Engranajes Explicados para Niños', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:20' },
        { titulo: 'Cómo Funcionan las Poleas', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:45' },
        { titulo: 'Bicicleta: Engranajes en Acción', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:10' }
      ],

      materiales: [
        'Cartón grueso (de cajas)',
        '4 palitos de brocheta (para ejes)',
        '2 tapas de botella grandes (para poleas)',
        '2 tapas de botella pequeñas (para poleas)',
        '1 banda elástica gruesa (o cordón)',
        'Tijeras (uso del docente)',
        'Regla',
        'Compás o plato para dibujar círculos',
        'Marcador',
        'Cinta adhesiva',
        'Silicón frío'
      ],
      diseno: 'assets/img/robotica/bas-04/p5-engranajes-poleas.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Dibujar plantillas de engranajes en cartón (grande: 8 cm diámetro, 12 dientes; pequeño: 4 cm diámetro, 6 dientes).',
          '✂️ PRE-CORTE: Cortar 2 engranajes grandes y 2 pequeños por estudiante. Los niños de 9 años pueden cortar con tijeras si el cartón no es muy grueso.',
          '📦 PREPARAR KITS: Armar 5 kits con engranajes cortados, palitos, tapas, banda elástica.',
          '📋 IMPRIMIR: Diagrama de sistema de engranajes y poleas.',
          '🔧 PRUEBA: Armar un modelo funcional para demostrar.',
          '⚠️ SEGURIDAD: Los palitos de brocheta son puntiagudos. Supervisar su uso.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra una bicicleta. Gira los pedales y observa cómo gira la rueda trasera. Pregunta: "¿Cómo se transmite el movimiento de los pedales a la rueda?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra: engranaje grande → engranaje pequeño (velocidad). Polea grande → correa → polea pequeña (también velocidad).',
          '⏱️ 15 min · PASO 1 - HACER ENGRANAJES: Cada estudiante dibuja 2 círculos en cartón (8 cm y 4 cm). Corta los círculos. Dibuja dientes en el borde (12 dientes en el grande, 6 en el pequeño). Recorta los dientes.',
          '⏱️ 10 min · PASO 2 - MONTAR ENGRANAJES: Inserta un palito en el centro de cada engranaje (eje). Coloca los engranajes en la base de cartón de forma que los dientes encajen. Gira uno: ¿el otro gira?',
          '⏱️ 10 min · PASO 3 - HACER POLEAS: Usa las tapas de botella como poleas. Conecta la tapa grande y la pequeña con la banda elástica. Gira una: ¿la otra gira?',
          '⏱️ 5 min · PRUEBA Y CIERRE: Compara engranajes vs poleas. Preguntas: "¿Cuál es más preciso?" "¿Cuál puede estar más separado?" "¿Qué pasa si usas 2 engranajes del mismo tamaño?"'
        ],
        erroresComunes: [
          '❌ Dientes mal cortados: No encajan. Solución: usar plantilla, cortar con cuidado.',
          '❌ Ejes muy flojos: Los engranajes se caen. Solución: asegurar palitos con silicón.',
          '❌ Engranajes muy separados: No encajan los dientes. Solución: ajustar distancia.',
          '❌ Banda elástica muy floja: Patina en las poleas. Solución: usar banda más ajustada.',
          '❌ Cartón muy delgado: Los dientes se doblan. Solución: usar cartón grueso o 2 capas.',
          '❌ Ejes torcidos: Los engranajes no giran bien. Solución: perforar centro con cuidado.',
          '❌ Poleas de diferente tamaño mal alineadas: La banda se sale. Solución: alinear bien.'
        ],
        evaluacion: 'Rúbrica (5 puntos): Los engranajes transmiten movimiento (2 pts), las poleas transmiten movimiento (2 pts), el estudiante explica la diferencia (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Engranajes y poleas: transmito movimiento con cartón.',
        diseno: 'assets/img/robotica/bas-04/p5-engranajes-poleas.png',
        materiales: ['Cartón', '4 palitos', '2 tapas grandes', '2 tapas pequeñas', 'Banda elástica', 'Tijeras'],
        pasos: [
          'Dibuja y corta 2 engranajes de cartón (grande y pequeño).',
          'Inserta palitos en el centro (ejes).',
          'Coloca los engranajes de forma que los dientes encajen.',
          'Gira uno: ¿el otro gira?',
          'Usa tapas de botella como poleas.',
          'Conecta las poleas con banda elástica. ¡Gira una y observa!'
        ],
        mision: 'Tu sistema de engranajes debe hacer que al girar el grande 1 vuelta, el pequeño gire 2 vueltas. ¡Compruébalo contando!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas04-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 3 - PROYECTO 6
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas04-t3-p6',
      titulo: 'Puente levadizo mecánico',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.4.3.2',
      tiempoMin: 45,
      presupuestoEstimado: '$6 (cartón + palitos + cuerda)',
      objetivo: 'Construir un puente levadizo funcional usando palancas, poleas y cuerdas, comprendiendo cómo las máquinas simples facilitan el trabajo.',

      introduccion: `Los puentes levadizos medievales se levantaban con cuerdas y poleas para proteger los castillos. Hoy construirás tu propio puente levadizo usando palancas (palitos), poleas (tapas de botella) y cuerdas (pabilo). ¡Podrás levantarlo y bajarlo con una manivela!`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El puente levadizo más famoso del mundo es el Tower Bridge de Londres. Se levanta para dejar pasar barcos altos por el río Támesis. ¡Tarda solo 1 minuto en abrirse!'
      },
      paraQueSirve: `• Aprender sobre máquinas simples (palanca, polea).
• Construir un mecanismo funcional.
• Entender cómo las máquinas facilitan el trabajo.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 La Palanca',
            contenido: `<p>Una palanca es una <strong>barra rígida que gira alrededor de un punto</strong> (punto de apoyo):</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ejemplo 1:</strong> Sube y baja (como un balancín de parque).</li>
                <li><strong>Ejemplo 2:</strong> Tijeras (2 palancas unidas).</li>
                <li><strong>Ejemplo 3:</strong> Tu brazo (el codo es el punto de apoyo).</li>
              </ul>
              <p><strong>En nuestro puente:</strong> El puente es la palanca, el eje es el punto de apoyo.</p>`
          },
          {
            titulo: '6.2 La Polea',
            contenido: `<p>Una polea es una <strong>rueda con una ranura</strong> para una cuerda:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Función:</strong> Cambiar la dirección de la fuerza.</li>
                <li><strong>Ejemplo:</strong> En vez de levantar algo hacia arriba, tiras de la cuerda hacia abajo.</li>
                <li><strong>Ventaja:</strong> Es más fácil tirar hacia abajo que levantar hacia arriba.</li>
              </ul>
              <p><strong>En nuestro puente:</strong> Las poleas cambian la dirección de la cuerda para levantar el puente.</p>`
          },
          {
            titulo: '6.3 Combinando Máquinas Simples',
            contenido: `<p>Nuestro puente usa 3 máquinas simples:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Palanca:</strong> El puente que sube y baja.</li>
                <li><strong>Polea:</strong> Cambia la dirección de la cuerda.</li>
                <li><strong>Torno (manivela):</strong> Enrolla la cuerda para levantar.</li>
              </ul>
              <p><strong>Resultado:</strong> Con poca fuerza levantas un puente pesado.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Funcional', explicacion: 'Realmente se levanta y baja.' },
        { titulo: 'Mecánico', explicacion: 'Usa palancas y poleas, no electricidad.' },
        { titulo: 'Controlable', explicacion: 'Tú decides cuándo levantarlo.' },
        { titulo: 'Reciclado', explicacion: 'Hecho con cartón y palitos.' },
        { titulo: 'Histórico', explicacion: 'Como los puentes medievales.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Educativo', explicacion: 'Enseña máquinas simples.' },
          { titulo: 'Divertido', explicacion: '¡Se mueve de verdad!' },
          { titulo: 'Económico', explicacion: 'Materiales reciclados.' },
          { titulo: 'Creativo', explicacion: 'Puedes decorarlo como un castillo.' }
        ],
        desventajas: [
          { titulo: 'Frágil', explicacion: 'El cartón se dobla con el peso.' },
          { titulo: 'Requiere ajuste', explicacion: 'Las cuerdas deben estar bien tensas.' },
          { titulo: 'No es muy grande', explicacion: 'Limitado por el tamaño del cartón.' },
          { titulo: 'Manual', explicacion: 'Tienes que girar la manivela.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Máquinas Simples en el Puente',
        columnas: ['Máquina', 'Función', 'Ejemplo en el Puente'],
        filas: [
          ['Palanca', 'Multiplicar fuerza', 'El puente que sube y baja'],
          ['Polea', 'Cambiar dirección', 'Tapa de botella con cuerda'],
          ['Torno', 'Enrollar cuerda', 'Manivela que levanta el puente'],
          ['Plano inclinado', 'Facilitar subida', 'Rampa del puente (cuando está bajo)']
        ]
      },
      videos: [
        { titulo: 'Puentes Levadizos Medievales', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:50' },
        { titulo: 'Máquinas Simples Explicadas', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '06:30' },
        { titulo: 'Cómo Construir un Puente Levadizo', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:15' }
      ],

      materiales: [
        'Cartón grueso (de caja grande)',
        '4 palitos de brocheta (para ejes y palancas)',
        '2 tapas de botella (para poleas)',
        '1 metro de pabilo o cuerda delgada',
        '1 palito largo (20 cm) para manivela',
        'Tijeras (uso del docente)',
        'Silicón frío o cinta adhesiva fuerte',
        'Cinta adhesiva',
        'Regla',
        'Marcadores para decorar',
        'Opcional: papel de colores para decorar como castillo'
      ],
      diseno: 'assets/img/robotica/bas-04/p6-puente-levadizo.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Armar un puente modelo funcional para demostrar.',
          '📦 PREPARAR KITS: Armar 5 kits con cartón cortado (base, puente, torres), palitos, tapas, pabilo.',
          '✂️ PRE-CORTE: Cortar las piezas de cartón: base (20x10 cm), puente (15x8 cm), 2 torres (10x8 cm cada una).',
          '📋 IMPRIMIR: Diagrama de puente levadizo con poleas y manivela.',
          '🎨 DECORACIÓN: Preparar papel de colores, marcadores, stickers de castillo.',
          '⚠️ SEGURIDAD: Los palitos de brocheta son puntiagudos. Supervisar su uso.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra foto o video del Tower Bridge de Londres levantándose. Pregunta: "¿Cómo creen que levantan un puente tan pesado?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra: puente (palanca) + poleas (tapas) + cuerda + manivela (torno). Explica cómo las 3 máquinas simples trabajan juntas.',
          '⏱️ 10 min · PASO 1 - ARMAR BASE Y TORRES: Cada estudiante pega las 2 torres en la base de cartón (una en cada extremo). Las torres deben estar firmes.',
          '⏱️ 10 min · PASO 2 - INSTALAR POLEAS: Clava un palito en la parte superior de cada torre (eje). Desliza una tapa de botella en cada palito (polea). Asegura con silicón.',
          '⏱️ 10 min · PASO 3 - CONECTAR PUENTE: Ata 2 cuerdas a los extremos del puente. Pasa las cuerdas por las poleas. Ata los otros extremos a la manivela (palito largo).',
          '⏱️ 5 min · PRUEBA Y DECORACIÓN: Gira la manivela: ¿el puente se levanta? Decora como castillo. Competencia: ¿qué puente se levanta más suave?'
        ],
        erroresComunes: [
          '❌ Torres débiles: Se caen al levantar el puente. Solución: reforzar con cartón doble o silicón.',
          '❌ Poleas muy apretadas: No giran. Solución: dejar holgura entre tapa y palito.',
          '❌ Cuerda muy floja: El puente no se levanta bien. Solución: tensar bien la cuerda.',
          '❌ Manivela muy corta: No hay palanca suficiente. Solución: usar palito de 20 cm.',
          '❌ Puente muy pesado: No se levanta fácil. Solución: usar cartón delgado para el puente.',
          '❌ Cuerda se enreda: No sube bien. Solución: guiar la cuerda con cuidado.',
          '❌ Poleas desalineadas: La cuerda se sale. Solución: alinear bien las tapas.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El puente se levanta y baja suavemente (3 pts), el estudiante identifica las 3 máquinas simples (palanca, polea, torno) (2 pts). Total: 5 pts. Bono: +1 pt si decora como castillo.'
      },
      vistaEstudiante: {
        tema: 'Puente levadizo mecánico: construyo un puente que sube y baja con poleas.',
        diseno: 'assets/img/robotica/bas-04/p6-puente-levadizo.png',
        materiales: ['Cartón', '4 palitos', '2 tapas', 'Pabilo', 'Palito largo', 'Silicón', 'Tijeras'],
        pasos: [
          'Pega las 2 torres en la base de cartón.',
          'Clava un palito en cada torre (eje de polea).',
          'Desliza una tapa en cada palito (poleas).',
          'Ata cuerdas al puente y pásalas por las poleas.',
          'Conecta las cuerdas a la manivela.',
          'Gira la manivela: ¡el puente se levanta!'
        ],
        mision: 'Tu puente debe levantarse completamente al girar la manivela. ¡Decóralo como un castillo medieval y explica cómo funcionan las poleas!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas04-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_04 = robotica_bas_04;