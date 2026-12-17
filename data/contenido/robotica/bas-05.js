// ============================================================
// 🤖 ROBÓTICA — 5to EGB (bas-05) — Formato MIXTO
// Teoría académica + Proyecto práctico
// 2 proyectos por trimestre (6 al año)
// Edad: 10-11 años
// ============================================================

export const robotica_bas_05 = {
  nivel: 'bas-05',
  modulo: 'robotica',
  etiqueta: '5to EGB',
  proyectos: [

    // ==================== TRIMESTRE 1 ====================
    {
      id: 'rob-bas05-t1-p1',
      titulo: 'Ley de Ohm y resistencias',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.5.1.1',
      tiempoMin: 45,
      objetivo: 'Comprender la relación entre voltaje, corriente y resistencia, y aplicar la Ley de Ohm en circuitos simples.',

      introduccion: `La electricidad funciona como el agua en una tubería: el voltaje es la presión, la corriente es el caudal y la resistencia es el estrechamiento. En 1827, Georg Simon Ohm descubrió la fórmula que relaciona estas tres magnitudes: V = I × R. Hoy la usarás para diseñar circuitos seguros.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El cuerpo humano tiene una resistencia de aproximadamente 1,000 a 100,000 ohmios. Por eso una corriente de apenas 0.1 amperios puede ser mortal.'
      },
      paraQueSirve: `• Calcular el valor de resistencia necesario para proteger un LED.
• Entender por qué los cables se calientan.
• Diseñar circuitos seguros y eficientes.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 Las Tres Magnitudes Eléctricas',
            contenido: `<p>Antes de la fórmula, entiende cada concepto:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Voltaje (V):</strong> La "presión" que empuja los electrones. Se mide en voltios (V). Ej: una pila AA = 1.5V.</li>
                <li><strong>Corriente (I):</strong> La cantidad de electrones que fluyen por segundo. Se mide en amperios (A).</li>
                <li><strong>Resistencia (R):</strong> La oposición al flujo. Se mide en ohmios (Ω). Ej: un LED tiene ~220Ω.</li>
              </ul>`
          },
          {
            titulo: '1.2 La Fórmula de Ohm',
            contenido: `<p><strong>V = I × R</strong> (Voltaje = Corriente × Resistencia)</p>
              <p>De esta fórmula puedes despejar cualquiera:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>I = V ÷ R</strong> (para calcular corriente)</li>
                <li><strong>R = V ÷ I</strong> (para calcular resistencia)</li>
              </ul>
              <p><strong>Ejemplo:</strong> Si tienes una pila de 9V y un LED que necesita 0.02A, la resistencia necesaria es R = 9 ÷ 0.02 = 450Ω.</p>`
          },
          {
            titulo: '1.3 Código de Colores de Resistencias',
            contenido: `<p>Las resistencias tienen bandas de colores que indican su valor:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Negro = 0, Marrón = 1, Rojo = 2, Naranja = 3, Amarillo = 4</strong></li>
                <li><strong>Verde = 5, Azul = 6, Violeta = 7, Gris = 8, Blanco = 9</strong></li>
              </ul>
              <p>Las primeras 2 bandas son dígitos, la tercera es el multiplicador (número de ceros).</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Relación lineal', explicacion: 'Si duplicas el voltaje, la corriente se duplica (con R constante).' },
        { titulo: 'Universal', explicacion: 'Aplica a todos los materiales conductores.' },
        { titulo: 'Predecible', explicacion: 'Permite calcular valores antes de construir.' },
        { titulo: 'Seguridad', explicacion: 'Ayuda a evitar sobrecargas y cortocircuitos.' },
        { titulo: 'Fundamento de la electrónica', explicacion: 'Todas las fórmulas avanzadas se basan en ella.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Diseño preciso', explicacion: 'Calculas exactamente qué resistencia necesitas.' },
          { titulo: 'Seguridad', explicacion: 'Evitas quemar componentes.' },
          { titulo: 'Ahorro', explicacion: 'No desperdicias materiales.' },
          { titulo: 'Base para temas avanzados', explicacion: 'Sin Ohm no entiendes circuitos complejos.' }
        ],
        desventajas: [
          { titulo: 'No aplica a semiconductores', explicacion: 'Diodos y transistores no siguen la ley linealmente.' },
          { titulo: 'Requiere mediciones', explicacion: 'Necesitas multímetro para verificar.' },
          { titulo: 'Temperatura afecta', explicacion: 'La resistencia cambia con el calor.' },
          { titulo: 'Matemática básica', explicacion: 'Requiere saber dividir y multiplicar.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Analogía: Electricidad vs Agua',
        columnas: ['Concepto', 'Electricidad', 'Agua en tubería'],
        filas: [
          ['Voltaje (V)', 'Presión eléctrica', 'Presión del agua'],
          ['Corriente (I)', 'Flujo de electrones', 'Caudal de agua'],
          ['Resistencia (R)', 'Oposición al flujo', 'Estrechamiento de tubería'],
          ['Potencia (P)', 'V × I', 'Presión × caudal'],
          ['Cortocircuito', 'R ≈ 0, I muy alta', 'Tubería rota, agua a chorro']
        ]
      },
      videos: [
        { titulo: 'Ley de Ohm Explicada Fácil', url: 'https://www.youtube.com/watch?v=rw41W8crZ_Y', duracion: '10:18' },
        { titulo: 'Código de Colores de Resistencias', url: 'https://www.youtube.com/watch?v=6DcGWI7Z3XE', duracion: '07:12' },
        { titulo: 'Cómo Usar un Multímetro', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' },
        { titulo: 'Experimento: Midiendo Voltaje y Corriente', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' }
      ],

      materiales: ['1 multímetro digital', '3 resistencias (220Ω, 470Ω, 1kΩ)', '1 LED rojo', '1 pila 9V con conector', 'Cables con cocodrilo', 'Protoboard pequeña', 'Tabla de código de colores impresa'],
      diseno: 'assets/img/robotica/bas-05/p1-ley-ohm.png',
      vistaDocente: {
        preparacion: [
          'Calibrar los multímetros antes de clase (verificar con una resistencia conocida).',
          'Imprimir tabla de código de colores para cada estudiante.',
          'Preparar circuito de demostración con LED y resistencia de 470Ω.',
          'Tener resistencias de repuesto (se queman fácil con polaridad invertida).'
        ],
        pasos: [
          '⏱️ 5 min · Muestra la analogía agua-electricidad con una manguera. Pregunta: ¿qué pasa si aprietas la manguera?',
          '⏱️ 10 min · Explica V = I × R con ejemplos numéricos simples. Escribe 3 ejercicios en la pizarra.',
          '⏱️ 15 min · Los niños miden resistencias con el multímetro y verifican con el código de colores.',
          '⏱️ 10 min · Arman circuito: pila 9V → resistencia 470Ω → LED. Miden voltaje en el LED.',
          '⏱️ 5 min · Cierre: ¿qué pasa si quito la resistencia? (LED se quema). Importancia de Ohm.'
        ],
        erroresComunes: [
          '❌ Medir resistencia con el circuito energizado: da lectura falsa y puede dañar el multímetro.',
          '❌ Invertir polaridad del LED: no enciende (y puede quemarse).',
          '❌ Usar resistencia muy baja (<100Ω) con LED: se quema al instante.',
          '❌ Leer mal el código de colores: confundir rojo (2) con naranja (3).'
        ],
        evaluacion: 'Rúbrica: mide correctamente 3 resistencias (3 pts), calcula R para un LED con V=9V e I=0.02A (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Ley de Ohm: calculo voltaje, corriente y resistencia como un ingeniero.',
        diseno: 'assets/img/robotica/bas-05/p1-ley-ohm.png',
        materiales: ['Multímetro', '3 resistencias', 'LED rojo', 'Pila 9V', 'Cables', 'Protoboard'],
        pasos: [
          'Identifica los colores de cada resistencia y anota su valor.',
          'Mide con el multímetro para verificar.',
          'Arma el circuito: pila → resistencia → LED.',
          'Mide el voltaje en el LED. ¿Cuánto da?'
        ],
        mision: 'Calcula qué resistencia necesitas para un LED azul (3.2V, 0.02A) con pila de 9V. ¡Verifícalo armando el circuito!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas05-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas05-t1-p2',
      titulo: 'Electroimán y brújula electromagnética',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.5.1.2',
      tiempoMin: 45,
      objetivo: 'Construir un electroimán potente y una brújula electromagnética para comprender la relación entre electricidad y magnetismo.',

      introduccion: `En 1820, Hans Christian Ørsted descubrió que una corriente eléctrica crea un campo magnético a su alrededor. Este hallazgo revolucionario unió la electricidad y el magnetismo, dando nacimiento al electromagnetismo. Hoy construirás tu propio electroimán y una brújula que responde a la corriente.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El electroimán más potente del mundo está en el Laboratorio Nacional de Campo Magnético (EE.UU.) y genera 45 teslas: 1 millón de veces más fuerte que el campo magnético de la Tierra.'
      },
      paraQueSirve: `• Entender la relación entre electricidad y magnetismo.
• Construir dispositivos electromagnéticos simples.
• Comprender cómo funcionan motores y generadores.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 ¿Qué es el Electromagnetismo?',
            contenido: `<p>Cuando la corriente eléctrica fluye por un conductor, genera un <strong>campo magnético</strong> a su alrededor. Este campo:</p>
              <ul style="padding-left: 1.5rem;">
                <li>Es invisible pero real (puedes verlo con limaduras de hierro).</li>
                <li>Tiene polos norte y sur, como un imán normal.</li>
                <li>Desaparece cuando cortas la corriente.</li>
              </ul>`
          },
          {
            titulo: '2.2 Cómo Construir un Electroimán',
            contenido: `<p>Materiales y pasos:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Toma un clavo de hierro grande (núcleo).</li>
                <li>Enrolla cable de cobre esmaltado alrededor (100+ vueltas).</li>
                <li>Conecta los extremos a una pila.</li>
                <li>¡El clavo se imanta! Atrae clips, alfileres, etc.</li>
              </ol>
              <p><strong>Regla:</strong> Más vueltas = imán más fuerte. Más corriente = imán más fuerte.</p>`
          },
          {
            titulo: '2.3 Brújula Electromagnética',
            contenido: `<p>Si colocas una brújula cerca de un cable con corriente, la aguja se desvía. Esto demuestra que la corriente genera un campo magnético direccional.</p>
              <p><strong>Experimento de Ørsted:</strong> Coloca una brújula sobre un cable recto. Conecta la pila: la aguja gira 90°. Invierte la pila: la aguja gira en sentido contrario.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Temporal', explicacion: 'Solo funciona mientras pasa corriente.' },
        { titulo: 'Controlable', explicacion: 'Puedes encender/apagar con un interruptor.' },
        { titulo: 'Ajustable', explicacion: 'Más vueltas o más voltaje = más fuerza.' },
        { titulo: 'Direccional', explicacion: 'Los polos dependen del sentido de la corriente.' },
        { titulo: 'Reversible', explicacion: 'Invertir la pila invierte los polos.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Se puede apagar', explicacion: 'A diferencia de un imán permanente.' },
          { titulo: 'Fuerza variable', explicacion: 'Ajustas con voltaje o vueltas.' },
          { titulo: 'Aplicaciones industriales', explicacion: 'Grúas, motores, generadores.' },
          { titulo: 'Fácil de construir', explicacion: 'Clavo + cable + pila.' }
        ],
        desventajas: [
          { titulo: 'Requiere energía constante', explicacion: 'Si se acaba la pila, se apaga.' },
          { titulo: 'Se calienta', explicacion: 'El cable se calienta con corriente alta.' },
          { titulo: 'Fuerza limitada', explicacion: 'No levanta objetos muy pesados.' },
          { titulo: 'Depende del núcleo', explicacion: 'Solo funciona con materiales ferromagnéticos.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Imán Permanente vs Electroimán',
        columnas: ['Característica', 'Imán Permanente', 'Electroimán'],
        filas: [
          ['Duración', 'Siempre imantado', 'Solo con corriente'],
          ['Fuerza', 'Fija', 'Ajustable'],
          ['Polos', 'Fijos (N/S)', 'Invertibles'],
          ['Encender/Apagar', 'No se puede', 'Sí, con interruptor'],
          ['Ejemplo', 'Imán de nevera', 'Grúa de chatarra, motor']
        ]
      },
      videos: [
        { titulo: 'Cómo Hacer un Electroimán Potente', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Experimento de Ørsted: Brújula y Corriente', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Electromagnetismo Explicado', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Aplicaciones del Electroimán en la Industria', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 clavo de hierro grande (10 cm)', '2 metros de cable de cobre esmaltado (calibre 22)', '1 pila D (1.5V) con portapilas', 'Interruptor simple', 'Cinta aislante', 'Clips y alfileres para probar', '1 brújula pequeña', 'Lijas (para pelar cable)'],
      diseno: 'assets/img/robotica/bas-05/p2-electroiman-brujula.png',
      vistaDocente: {
        preparacion: [
          'Probar el electroimán antes de clase (debe levantar 5+ clips).',
          'Pelar 3 cm de esmalte en cada extremo del cable.',
          'Tener brújulas calibradas (lejos de objetos metálicos).',
          'Preparar video del experimento de Ørsted.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de grúa de chatarra con electroimán. Pregunta: ¿cómo levanta y suelta los autos?',
          '⏱️ 10 min · Explica: corriente → campo magnético. Más vueltas = más fuerza.',
          '⏱️ 15 min · Los niños enrollan 100 vueltas de cable en el clavo. Conectan a la pila con interruptor.',
          '⏱️ 10 min · Prueba 1: ¿cuántos clips levanta? Prueba 2: acerca la brújula al cable. ¿Qué pasa con la aguja?',
          '⏱️ 5 min · Invierte la pila: ¿la brújula gira al otro lado? Cierre: relación electricidad-magnetismo.'
        ],
        erroresComunes: [
          '❌ Cable sin pelar en los extremos: no hace contacto con la pila.',
          '❌ Pocas vueltas (menos de 50): el imán es muy débil.',
          '❌ Clavo de aluminio o acero inoxidable: no se imanta bien. Debe ser HIERRO dulce.',
          '❌ Brújula cerca de objetos metálicos: la aguja se desvía falsamente.',
          '❌ Tocar el cable mucho tiempo: se calienta. Usar intervalos de 30 segundos.'
        ],
        evaluacion: 'Rúbrica: el electroimán levanta 5+ clips (2 pts), la brújula responde a la corriente (2 pts), explica la relación electricidad-magnetismo (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Electroimán y brújula: descubro cómo la electricidad crea magnetismo.',
        diseno: 'assets/img/robotica/bas-05/p2-electroiman-brujula.png',
        materiales: ['Clavo de hierro', 'Cable de cobre', 'Pila D', 'Interruptor', 'Clips', 'Brújula'],
        pasos: [
          'Enrolla 100 vueltas de cable alrededor del clavo.',
          'Pela los extremos del cable.',
          'Conecta a la pila con el interruptor.',
          'Acerca clips: ¿cuántos levanta?',
          'Acerca la brújula al cable: ¿qué hace la aguja?'
        ],
        mision: 'Construye el electroimán más fuerte de la clase. ¡Invierte la pila y observa cómo cambian los polos!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas05-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 2 ====================
    {
      id: 'rob-bas05-t2-p3',
      titulo: 'Programación con variables y condicionales',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.5.2.1',
      tiempoMin: 45,
      objetivo: 'Usar variables y condicionales (si...entonces) en Scratch para crear un juego interactivo simple.',

      introduccion: `Las variables son como cajas que guardan información (números, textos). Los condicionales son decisiones: "SI pasa algo, ENTONCES haz esto". Combinando ambos, puedes crear juegos donde el personaje reaccione a lo que hace el jugador. Hoy harás un juego de "atrapa el punto".`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El primer videojuego de la historia, "Tennis for Two" (1958), usaba variables para guardar la posición de la pelota y condicionales para detectar si chocaba con la red.'
      },
      paraQueSirve: `• Crear juegos interactivos en Scratch.
• Entender cómo los programas toman decisiones.
• Prepararte para lenguajes como Python y JavaScript.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Qué es una Variable?',
            contenido: `<p>Una variable es un <strong>contenedor con nombre</strong> que guarda un valor que puede cambiar.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ejemplo:</strong> variable "puntos" empieza en 0. Cada vez que atrapas un objeto, sumas 1.</li>
                <li><strong>Tipos:</strong> números (edad: 10), textos (nombre: "Ana"), booleanos (vivo: sí/no).</li>
              </ul>
              <p>En Scratch, creas variables en la categoría <strong>"Variables"</strong> (naranja).</p>`
          },
          {
            titulo: '3.2 Condicionales: SI...ENTONCES',
            contenido: `<p>Un condicional permite que el programa <strong>tome decisiones</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>SI</strong> el personaje toca el borde, <strong>ENTONCES</strong> rebota.</li>
                <li><strong>SI</strong> la variable "vida" es 0, <strong>ENTONCES</strong> game over.</li>
                <li><strong>SI</strong> presionas espacio, <strong>ENTONCES</strong> salta.</li>
              </ul>
              <p>En Scratch, el bloque es <strong>"si...entonces"</strong> (amarillo, categoría Control).</p>`
          },
          {
            titulo: '3.3 Juego: Atrapa el Punto',
            contenido: `<p>Vamos a crear un juego donde:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Un personaje (gato) se mueve con las flechas.</li>
                <li>Un punto aparece en posiciones aleatorias.</li>
                <li>SI el gato toca el punto, ENTONCES suma 1 punto y el punto se mueve.</li>
                <li>El juego termina al llegar a 10 puntos.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Las variables almacenan datos', explicacion: 'Pueden cambiar durante el programa.' },
        { titulo: 'Los condicionales controlan el flujo', explicacion: 'El programa decide qué hacer según condiciones.' },
        { titulo: 'Combinables', explicacion: 'Puedes anidar condicionales dentro de otros.' },
        { titulo: 'Fundamentales', explicacion: 'Todos los programas las usan.' },
        { titulo: 'Visuales en Scratch', explicacion: 'Bloques de colores fáciles de entender.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Programas interactivos', explicacion: 'Reaccionan a lo que hace el usuario.' },
          { titulo: 'Juegos dinámicos', explicacion: 'Puntajes, vidas, niveles.' },
          { titulo: 'Lógica estructurada', explicacion: 'Piensas en causas y efectos.' },
          { titulo: 'Base para programación avanzada', explicacion: 'Python, Java, C++ usan lo mismo.' }
        ],
        desventajas: [
          { titulo: 'Requiere planificación', explicacion: 'Debes pensar todas las condiciones posibles.' },
          { titulo: 'Bugs lógicos', explicacion: 'Una condición mal puesta rompe el juego.' },
          { titulo: 'Curva de aprendizaje', explicacion: 'Al principio es confuso.' },
          { titulo: 'Depuración compleja', explicacion: 'Encontrar errores en condicionales anidados es difícil.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Variable vs Constante',
        columnas: ['Característica', 'Variable', 'Constante'],
        filas: [
          ['Valor', 'Puede cambiar', 'Fijo, no cambia'],
          ['Ejemplo en Scratch', 'puntos, vida, nivel', 'PI = 3.1416'],
          ['Uso', 'Contadores, puntajes', 'Valores universales'],
          ['Declaración', 'Crear variable', 'No existe en Scratch básico'],
          ['Ejemplo real', 'Edad de una persona', 'Velocidad de la luz']
        ]
      },
      videos: [
        { titulo: 'Variables en Scratch Explicadas', url: 'https://www.youtube.com/watch?v=fsuroRYmagw', duracion: '08:37' },
        { titulo: 'Condicionales SI...ENTONCES en Scratch', url: 'https://www.youtube.com/watch?v=GlneC5eA-ZA', duracion: '06:01' },
        { titulo: 'Crear un Juego en Scratch', url: 'https://www.youtube.com/watch?v=4fvxluVqmMw', duracion: '10:20' },
        { titulo: 'Variables y Condicionales en Python (avanzado)', url: 'https://www.youtube.com/watch?v=eVxFqq_3IQg', duracion: '09:42' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a scratch.mit.edu', 'Proyector para demostración', 'Cuenta gratuita en Scratch', 'Guía impresa de bloques de variables y control'],
      diseno: 'assets/img/robotica/bas-05/p3-scratch-variables.png',
      simuladorExterno: 'https://scratch.mit.edu/projects/editor/',
      vistaDocente: {
        preparacion: [
          'Crear proyecto ejemplo "Atrapa el punto" en scratch.mit.edu.',
          'Verificar que todas las tablets/PC tengan internet.',
          'Imprimir guía de bloques de Variables y Control.',
          'Preparar lista de condiciones para el juego (borde, punto, tecla).'
        ],
        pasos: [
          '⏱️ 5 min · Abre tu proyecto ejemplo en el proyector. Muestra cómo el gato atrapa puntos y suma.',
          '⏱️ 10 min · Explica variables: "puntos" es una caja que guarda un número. Condicionales: "SI toca punto, ENTONCES suma 1".',
          '⏱️ 20 min · Los niños crean su juego: variable "puntos", personaje que se mueve con flechas, objeto "punto" que aparece en posiciones aleatorias.',
          '⏱️ 10 min · Agregan condicional: SI gato toca punto, ENTONCES puntos +1 y punto se mueve. Prueban el juego.'
        ],
        erroresComunes: [
          '❌ Olvidar inicializar la variable "puntos" en 0 al empezar.',
          '❌ Condicional mal puesto: debe estar DENTRO del bucle "por siempre".',
          '❌ El punto no se mueve aleatoriamente: falta bloque "ir a posición aleatoria".',
          '❌ El gato se sale de la pantalla: agregar condicional "si toca borde, rebotar".'
        ],
        evaluacion: 'Rúbrica: el juego funciona (2 pts), usa variable "puntos" (1 pt), usa condicional SI...ENTONCES (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Variables y condicionales: creo mi primer juego en Scratch.',
        diseno: 'assets/img/robotica/bas-05/p3-scratch-variables.png',
        materiales: ['Tablet/PC', 'scratch.mit.edu', 'Guía de bloques'],
        pasos: [
          'Crea una variable llamada "puntos" en Scratch.',
          'Programa el gato para que se mueva con las flechas.',
          'Crea un objeto "punto" que aparezca en posiciones aleatorias.',
          'Agrega: SI gato toca punto, ENTONCES puntos +1 y punto se mueve.'
        ],
        mision: 'Haz que tu juego termine cuando llegues a 10 puntos. ¡Agrega un mensaje de "Ganaste"!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas05-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas05-t2-p4',
      titulo: 'Sensores de temperatura y humedad',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.5.2.2',
      tiempoMin: 45,
      objetivo: 'Conocer los sensores DHT11/DHT22 y construir una estación meteorológica simple con Arduino.',

      introduccion: `El clima afecta nuestra vida diaria: qué ropa usar, si regar las plantas, si llevar paraguas. Los meteorólogos usan sensores de temperatura y humedad para medir el clima. Hoy construirás tu propia estación meteorológica con Arduino y un sensor DHT11.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El sensor DHT11 puede medir temperatura entre 0°C y 50°C con precisión de ±2°C, y humedad entre 20% y 90% con precisión de ±5%. ¡Es el mismo tipo de sensor que usan las estaciones meteorológicas profesionales!'
      },
      paraQueSirve: `• Medir temperatura y humedad ambiental.
• Construir una estación meteorológica simple.
• Entender cómo los datos se muestran en pantallas LCD.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 Sensores DHT11 y DHT22',
            contenido: `<p>Son sensores digitales que miden temperatura y humedad:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>DHT11:</strong> Básico, barato, precisión moderada. Rango: 0-50°C, 20-90% HR.</li>
                <li><strong>DHT22:</strong> Más preciso, más caro. Rango: -40 a 80°C, 0-100% HR.</li>
              </ul>
              <p>Ambos tienen 4 pines: VCC (energía), GND (tierra), DATA (señal), NC (no conectado).</p>`
          },
          {
            titulo: '4.2 Conexión con Arduino',
            contenido: `<p>Pasos para conectar el DHT11 a Arduino:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Conecta VCC del sensor al pin 5V de Arduino.</li>
                <li>Conecta GND del sensor al pin GND de Arduino.</li>
                <li>Conecta DATA del sensor al pin digital 2 de Arduino.</li>
                <li>Agrega una resistencia de 10kΩ entre VCC y DATA (pull-up).</li>
              </ol>
              <p>Usa la librería <strong>DHT.h</strong> en el código de Arduino.</p>`
          },
          {
            titulo: '4.3 Mostrar Datos en LCD',
            contenido: `<p>Para ver los datos, conectamos una pantalla LCD 16x2:</p>
              <ul style="padding-left: 1.5rem;">
                <li>La LCD muestra 2 líneas de 16 caracteres cada una.</li>
                <li>Línea 1: "Temp: 25°C"</li>
                <li>Línea 2: "Hum: 60%"</li>
              </ul>
              <p>Usa la librería <strong>LiquidCrystal.h</strong> para controlar la LCD.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Digital', explicacion: 'Envía datos en formato digital (0 y 1), no analógico.' },
        { titulo: 'Precisión moderada', explicacion: 'DHT11: ±2°C, DHT22: ±0.5°C.' },
        { titulo: 'Bajo consumo', explicacion: 'Funciona con 3.3V o 5V.' },
        { titulo: 'Fácil de usar', explicacion: 'Solo 3 cables: VCC, GND, DATA.' },
        { titulo: 'Económico', explicacion: 'DHT11 cuesta menos de $2.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Mide dos variables', explicacion: 'Temperatura y humedad en un solo sensor.' },
          { titulo: 'Fácil integración', explicacion: 'Compatible con Arduino, Raspberry Pi, ESP32.' },
          { titulo: 'Datos en tiempo real', explicacion: 'Lectura cada 2 segundos.' },
          { titulo: 'Aplicaciones prácticas', explicacion: 'Invernaderos, bodegas, hogares.' }
        ],
        desventajas: [
          { titulo: 'Lectura lenta', explicacion: 'Máximo 1 lectura por segundo (DHT11).' },
          { titulo: 'Rango limitado', explicacion: 'DHT11 no mide bajo 0°C ni sobre 50°C.' },
          { titulo: 'Precisión moderada', explicacion: 'No sirve para laboratorios científicos.' },
          { titulo: 'Sensible a interferencias', explicacion: 'Cables largos pueden dar errores.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'DHT11 vs DHT22',
        columnas: ['Característica', 'DHT11', 'DHT22'],
        filas: [
          ['Precio', '~$2', '~$5'],
          ['Rango temperatura', '0 a 50°C', '-40 a 80°C'],
          ['Precisión temp.', '±2°C', '±0.5°C'],
          ['Rango humedad', '20-90% HR', '0-100% HR'],
          ['Precisión humedad', '±5%', '±2%'],
          ['Frecuencia lectura', '1 Hz', '0.5 Hz']
        ]
      },
      videos: [
        { titulo: 'Sensor DHT11 con Arduino: Tutorial', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Estación Meteorológica con Arduino', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Pantalla LCD con Arduino', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Sensores de Temperatura y Humedad', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 Arduino Nano', '1 sensor DHT11', '1 pantalla LCD 16x2 con módulo I2C', 'Cables jumper (macho-hembra)', '1 resistencia 10kΩ', 'Protoboard', 'Cable USB para Arduino', 'Computadora con Arduino IDE instalado'],
      diseno: 'assets/img/robotica/bas-05/p4-sensor-dht11.png',
      vistaDocente: {
        preparacion: [
          'Instalar librerías DHT.h y LiquidCrystal_I2C.h en Arduino IDE.',
          'Pre-cargar código de prueba en cada Arduino.',
          'Verificar que todos los sensores DHT11 funcionen.',
          'Tener Arduino IDE abierto en el proyector para mostrar el código.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra una estación meteorológica real (foto o video). Pregunta: ¿cómo mide la temperatura?',
          '⏱️ 10 min · Explica el sensor DHT11: 3 pines (VCC, GND, DATA), mide temp y humedad.',
          '⏱️ 15 min · Los niños conectan el DHT11 al Arduino según el diagrama. Suben el código de prueba.',
          '⏱️ 10 min · Conectan la LCD. Ven los datos en tiempo real: "Temp: 25°C, Hum: 60%".',
          '⏱️ 5 min · Prueban soplar sobre el sensor: ¿cambia la humedad? ¿Y la temperatura?'
        ],
        erroresComunes: [
          '❌ Sensor DHT11 mal conectado: los pines tienen orden específico (VCC, DATA, NC, GND).',
          '❌ Falta resistencia pull-up de 10kΩ: el sensor no envía datos estables.',
          '❌ LCD sin módulo I2C: requiere 6 cables en vez de 4. Usar módulo I2C simplifica.',
          '❌ Librerías no instaladas: el código no compila. Instalar DHT.h y LiquidCrystal_I2C.h.'
        ],
        evaluacion: 'Rúbrica: el sensor mide temperatura (2 pts), la LCD muestra datos (2 pts), explica cómo funciona (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Estación meteorológica: mido temperatura y humedad con Arduino.',
        diseno: 'assets/img/robotica/bas-05/p4-sensor-dht11.png',
        materiales: ['Arduino Nano', 'Sensor DHT11', 'LCD 16x2', 'Cables', 'Resistencia 10kΩ'],
        pasos: [
          'Conecta el DHT11 al Arduino: VCC→5V, GND→GND, DATA→pin 2.',
          'Agrega resistencia de 10kΩ entre VCC y DATA.',
          'Conecta la LCD al Arduino (4 cables con módulo I2C).',
          'Sube el código y observa los datos en la pantalla.'
        ],
        mision: 'Mide la temperatura y humedad de 3 lugares diferentes (aula, patio, biblioteca). ¿Cuál tiene más humedad?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas05-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 3 ====================
    {
      id: 'rob-bas05-t3-p5',
      titulo: 'Robot con control remoto infrarrojo',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.5.3.1',
      tiempoMin: 45,
      objetivo: 'Construir un robot controlado por control remoto infrarrojo usando Arduino y sensor IR.',

      introduccion: `Los controles remotos de TV usan luz infrarroja (IR) para enviar señales. Hoy construirás un robot que responda a un control remoto: avanzar, retroceder, girar, detenerse. Aprenderás cómo la luz invisible puede controlar máquinas.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'La luz infrarroja fue descubierta en 1800 por William Herschel, quien notó que un termómetro se calentaba más allá del rojo del espectro visible. ¡Existía luz que no podíamos ver!'
      },
      paraQueSirve: `• Entender cómo funciona la comunicación infrarroja.
• Construir un robot controlado remotamente.
• Aprender a decodificar señales IR con Arduino.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 ¿Qué es la Luz Infrarroja?',
            contenido: `<p>La luz infrarroja (IR) es una forma de <strong>luz invisible</strong> con longitud de onda mayor que la luz roja visible.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Longitud de onda:</strong> 700 nm a 1 mm (la luz visible es 400-700 nm).</li>
                <li><strong>Aplicaciones:</strong> Controles remotos, visión nocturna, termómetros, comunicaciones.</li>
                <li><strong>Seguridad:</strong> No es dañina para los ojos en bajas potencias.</li>
              </ul>`
          },
          {
            titulo: '5.2 Sensor IR y Control Remoto',
            contenido: `<p>El sensor IR (como TSOP1738) recibe señales de un control remoto:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Control remoto:</strong> Emite luz IR codificada (cada botón tiene un código único).</li>
                <li><strong>Sensor IR:</strong> Recibe la luz y la convierte en señal eléctrica.</li>
                <li><strong>Arduino:</strong> Decodifica la señal y ejecuta una acción.</li>
              </ul>
              <p><strong>Ejemplo:</strong> Botón "1" del control = código 0xFF30CF → Arduino hace que el robot avance.</p>`
          },
          {
            titulo: '5.3 Construcción del Robot',
            contenido: `<p>Materiales del robot:</p>
              <ul style="padding-left: 1.5rem;">
                <li>Chasis con 2 motores DC y ruedas.</li>
                <li>Arduino Nano como cerebro.</li>
                <li>Driver de motores L298N (controla velocidad y dirección).</li>
                <li>Sensor IR TSOP1738.</li>
                <li>Control remoto IR (cualquiera de TV sirve).</li>
                <li>Pila 9V para alimentar todo.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Inalámbrico', explicacion: 'No necesita cables entre control y robot.' },
        { titulo: 'Alcance limitado', explicacion: 'Funciona hasta ~10 metros en línea recta.' },
        { titulo: 'Direccional', explicacion: 'El sensor debe "ver" al control remoto.' },
        { titulo: 'Codificado', explicacion: 'Cada botón tiene un código único.' },
        { titulo: 'Económico', explicacion: 'Sensor IR cuesta menos de $1.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Control remoto', explicacion: 'Operas el robot desde distancia.' },
          { titulo: 'Fácil de implementar', explicacion: 'Sensor IR + Arduino = pocas conexiones.' },
          { titulo: 'Bajo consumo', explicacion: 'La luz IR gasta poca energía.' },
          { titulo: 'No interfiere con WiFi', explicacion: 'Usa frecuencia diferente (38 kHz).' }
        ],
        desventajas: [
          { titulo: 'Requiere línea de vista', explicacion: 'Obstáculos bloquean la señal.' },
          { titulo: 'Alcance corto', explicacion: 'Máximo 10 metros.' },
          { titulo: 'Interferencia de luz solar', explicacion: 'El sol puede saturar el sensor.' },
          { titulo: 'Unidireccional', explicacion: 'Solo el control envía, el robot no responde.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Control Remoto',
        columnas: ['Tipo', 'Alcance', 'Direccional', 'Uso Común'],
        filas: [
          ['Infrarrojo (IR)', '10 m', 'Sí (línea de vista)', 'TV, robots educativos'],
          ['Radiofrecuencia (RF)', '100 m', 'No (atraviesa paredes)', 'Autos RC, drones'],
          ['Bluetooth', '10 m', 'No', 'Celulares, audífonos'],
          ['WiFi', '100 m', 'No', 'Smart home, IoT']
        ]
      },
      videos: [
        { titulo: 'Control Remoto IR con Arduino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Sensor IR TSOP1738 Explicado', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Robot Controlado por IR', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Decodificando Señales IR', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 chasis de robot con 2 motores DC', '1 Arduino Nano', '1 driver de motores L298N', '1 sensor IR TSOP1738', '1 control remoto IR (cualquiera de TV)', 'Pila 9V con conector', 'Cables jumper', 'Destornillador pequeño'],
      diseno: 'assets/img/robotica/bas-05/p5-robot-ir.png',
      vistaDocente: {
        preparacion: [
          'Armar un robot modelo funcional para demostrar.',
          'Pre-cargar código de decodificación IR en Arduino.',
          'Verificar que todos los controles remotos funcionen (pilas cargadas).',
          'Tener diagrama de conexiones impreso para cada mesa.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra un control remoto de TV. Pregunta: ¿cómo le dice a la TV qué hacer?',
          '⏱️ 10 min · Explica: luz IR invisible + sensor + Arduino = control remoto.',
          '⏱️ 20 min · Los niños arman el robot: chasis, motores, L298N, Arduino, sensor IR.',
          '⏱️ 10 min · Prueban el control: botón 1 = avanzar, 2 = retroceder, 3 = girar izquierda, 4 = girar derecha, 5 = detener.'
        ],
        erroresComunes: [
          '❌ Sensor IR mal conectado: los 3 pines tienen orden (VCC, GND, DATA).',
          '❌ Control remoto sin pilas o con pilas agotadas.',
          '❌ Driver L298N sin alimentación externa: los motores no giran.',
          '❌ Código no decodifica bien: usar librería IRremote.h y verificar códigos hexadecimales.'
        ],
        evaluacion: 'Rúbrica: el robot responde a 4+ botones del control (3 pts), explica cómo funciona la luz IR (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Robot con control remoto IR: manejo mi robot con luz invisible.',
        diseno: 'assets/img/robotica/bas-05/p5-robot-ir.png',
        materiales: ['Chasis con motores', 'Arduino Nano', 'Driver L298N', 'Sensor IR', 'Control remoto', 'Pila 9V'],
        pasos: [
          'Arma el chasis con los 2 motores y las ruedas.',
          'Conecta el driver L298N a los motores y al Arduino.',
          'Conecta el sensor IR al Arduino (pin 11).',
          'Carga el código y prueba el control remoto.'
        ],
        mision: 'Haz que tu robot avance, retroceda, gire y se detenga con el control remoto. ¡Crea tu propio código de botones!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas05-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas05-t3-p6',
      titulo: 'Proyecto integrador: robot sumo',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.5.3.2',
      tiempoMin: 45,
      objetivo: 'Diseñar, construir y programar un robot sumo que empuje a otro robot fuera de un ring.',

      introduccion: `Los robots sumo compiten en un ring circular (dohyo): el objetivo es empujar al oponente fuera del ring. Es una de las competencias de robótica más populares en el mundo. Hoy diseñarás tu propio robot sumo usando todo lo aprendido: sensores, motores, programación.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El campeonato mundial de robots sumo (RoboSumo) se realiza cada año en Japón. Los robots más avanzados pesan solo 500 gramos pero pueden empujar objetos de 3 kg.'
      },
      paraQueSirve: `• Integrar todos los conocimientos del año.
• Diseñar un robot competitivo.
• Trabajar en equipo bajo presión.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 Reglas del Robot Sumo',
            contenido: `<p>Reglas básicas:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ring (dohyo):</strong> Círculo negro de 77 cm de diámetro con borde blanco.</li>
                <li><strong>Peso máximo:</strong> 500 gramos (categoría mini-sumo).</li>
                <li><strong>Tamaño máximo:</strong> 20 cm x 20 cm.</li>
                <li><strong>Objetivo:</strong> Empujar al oponente fuera del ring.</li>
                <li><strong>Duración:</strong> 3 minutos por ronda.</li>
              </ul>`
          },
          {
            titulo: '6.2 Sensores Necesarios',
            contenido: `<p>Tu robot necesita:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Sensor de borde (infrarrojo):</strong> Detecta el borde blanco del ring para no caerse.</li>
                <li><strong>Sensor de distancia (ultrasónico):</strong> Detecta al oponente para embestirlo.</li>
                <li><strong>Motores potentes:</strong> Para empujar con fuerza.</li>
              </ul>`
          },
          {
            titulo: '6.3 Estrategia de Programación',
            contenido: `<p>Algoritmo básico:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Avanzar hacia adelante buscando al oponente.</li>
                <li>Si sensor ultrasónico detecta objeto a <15 cm → embestir con fuerza.</li>
                <li>Si sensor de borde detecta línea blanca → retroceder y girar.</li>
                <li>Repetir hasta ganar o perder.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Autónomo', explicacion: 'Funciona sin control remoto durante la pelea.' },
        { titulo: 'Competitivo', explicacion: 'Diseñado para ganar.' },
        { titulo: 'Robusto', explicacion: 'Resiste impactos y empujones.' },
        { titulo: 'Estratégico', explicacion: 'Toma decisiones basadas en sensores.' },
        { titulo: 'Ligero', explicacion: 'Máximo 500g para categoría mini-sumo.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Integra todo lo aprendido', explicacion: 'Sensores, motores, programación.' },
          { titulo: 'Competitivo y divertido', explicacion: 'Emoción de ganar.' },
          { titulo: 'Trabajo en equipo', explicacion: 'Diseño, construcción, programación.' },
          { titulo: 'Aplicaciones reales', explicacion: 'Robots de seguridad, exploración.' }
        ],
        desventajas: [
          { titulo: 'Complejo de construir', explicacion: 'Requiere muchos componentes.' },
          { titulo: 'Costo elevado', explicacion: '$30-50 en materiales.' },
          { titulo: 'Tiempo de desarrollo', explicacion: 'Semanas de trabajo.' },
          { titulo: 'Frustración inicial', explicacion: 'No funciona a la primera.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Categorías de Robot Sumo',
        columnas: ['Categoría', 'Peso Máx.', 'Tamaño Máx.', 'Nivel'],
        filas: [
          ['Mini-sumo', '500 g', '20x20 cm', 'Principiante'],
          ['Sumo 3kg', '3 kg', '20x20 cm', 'Intermedio'],
          ['Sumo 10kg', '10 kg', 'Sin límite', 'Avanzado'],
          ['Mega-sumo', 'Sin límite', 'Sin límite', 'Profesional']
        ]
      },
      videos: [
        { titulo: 'Campeonato Mundial de Robot Sumo', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Cómo Construir un Robot Sumo', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Programación de Robot Sumo con Arduino', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Estrategias para Ganar en Robot Sumo', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 chasis resistente (acrílico o aluminio)', '2 motores DC de alto torque', '2 ruedas grandes con buen agarre', '1 rueda loca frontal', '1 Arduino Nano', '1 sensor ultrasónico HC-SR04', '2 sensores de borde IR', '1 driver de motores L298N', 'Pila 9V o batería LiPo', 'Cables jumper', 'Tornillos y tuercas', 'Destornillador', 'Cinta adhesiva fuerte'],
      diseno: 'assets/img/robotica/bas-05/p6-robot-sumo.png',
      vistaDocente: {
        preparacion: [
          'Armar 2 robots sumo modelo para demostración.',
          'Construir ring de robot sumo (círculo negro 77 cm con borde blanco).',
          'Pre-cargar código base en cada Arduino.',
          'Tener componentes de repuesto (motores, sensores, pilas).',
          'Preparar reglas de competencia impresas.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de competencia de robot sumo. Pregunta: ¿qué hace que un robot gane?',
          '⏱️ 10 min · Explica las reglas: peso, tamaño, sensores necesarios, estrategia.',
          '⏱️ 20 min · Los niños arman su robot: chasis, motores, sensores, Arduino.',
          '⏱️ 10 min · Prueba en el ring: ¿detecta el borde? ¿embiste al oponente? Ajustan código.'
        ],
        erroresComunes: [
          '❌ Robot muy pesado (>500g): descalificado en mini-sumo.',
          '❌ Sensor de borde muy alto: no detecta la línea blanca.',
          '❌ Motores con poco torque: no puede empujar al oponente.',
          '❌ Código sin lógica de embestida: el robot solo deambula.',
          '❌ Ruedas lisas: patinan en el ring. Usar ruedas con agarre.'
        ],
        evaluacion: 'Rúbrica: el robot funciona autónomamente (2 pts), detecta el borde (1 pt), embiste al oponente (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Robot sumo: diseño mi robot de combate autónomo.',
        diseno: 'assets/img/robotica/bas-05/p6-robot-sumo.png',
        materiales: ['Chasis', '2 motores', 'Ruedas', 'Arduino', 'Sensor ultrasónico', '2 sensores IR', 'Driver L298N', 'Pila'],
        pasos: [
          'Diseña tu robot en papel: dibuja chasis, ubicación de sensores.',
          'Arma el chasis con los motores y ruedas.',
          'Conecta sensores (ultrasónico frontal, IR en bordes).',
          'Programa: avanzar, detectar oponente, embestir, evitar borde.',
          'Prueba en el ring contra otro robot.'
        ],
        mision: 'Construye un robot sumo que gane al menos 1 pelea. ¡Usa estrategia: velocidad, fuerza o inteligencia!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas05-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_05 = robotica_bas_05;