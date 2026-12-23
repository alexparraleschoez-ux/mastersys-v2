// ============================================================
// 🤖 ROBÓTICA — 7mo EGB (bas-07) — Formato MIXTO REALIZABLE
// Teoría + Proyecto + MANUAL/GUÍA estilo infografía con SVGs
// Materiales reciclados - Presupuesto < $20 - Edad: 12-13 años
// ============================================================

export const robotica_bas_07 = {
  nivel: 'bas-07',
  modulo: 'robotica',
  etiqueta: '7mo EGB',
  proyectos: [

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 1 - PROYECTO 1: Alarma de luz con LDR
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas07-t1-p1',
      titulo: 'Alarma de luz con LDR',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.7.1.1',
      tiempoMin: 45,
      presupuestoEstimado: '$7',
      objetivo: 'Construir una alarma que se active con la oscuridad usando un sensor LDR, un transistor y un buzzer.',

      introduccion: `Las alarmas de seguridad usan sensores para detectar cambios en el ambiente. Un LDR (fotorresistencia) es un sensor que cambia su resistencia según la luz: mucha luz = poca resistencia, poca luz = mucha resistencia. Hoy construirás una alarma que suena cuando alguien apaga la luz.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Las farolas de las calles usan LDR: cuando oscurece, el LDR detecta la falta de luz y enciende la lámpara automáticamente. ¡Tu alarma funciona con el mismo principio!'
      },
      paraQueSirve: `• Aprender cómo funcionan los sensores de luz.
• Construir un circuito con transistor como interruptor automático.
• Entender aplicaciones de sensores en la vida real.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 ¿Qué es un LDR?',
            contenido: `<p>Un LDR (fotorresistencia) es un componente que <strong>cambia su resistencia con la luz</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Con luz:</strong> Resistencia baja (100-1000Ω) → pasa corriente.</li>
                <li><strong>Sin luz:</strong> Resistencia alta (1MΩ o más) → no pasa corriente.</li>
                <li><strong>Símbolo:</strong> Un resistor con flechas de luz apuntando.</li>
              </ul>
              <p><strong>Aplicaciones:</strong> Farolas automáticas, cámaras fotográficas, alarmas, juguetes.</p>`
          },
          {
            titulo: '1.2 El Transistor como Interruptor Automático',
            contenido: `<p>Usaremos un transistor NPN (2N2222) como "interruptor controlado por luz":</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Base (B):</strong> Recibe señal del LDR.</li>
                <li><strong>Colector (C):</strong> Conectado al buzzer.</li>
                <li><strong>Emisor (E):</strong> Conectado a tierra.</li>
              </ul>
              <p><strong>Funcionamiento:</strong> Cuando hay luz, el LDR tiene baja resistencia, la base recibe corriente y el transistor "abre" el circuito del buzzer. Cuando oscurece, la base no recibe corriente y el transistor "cierra" el circuito → ¡suena el buzzer!</p>`
          },
          {
            titulo: '1.3 Circuito de la Alarma',
            contenido: `<p>El circuito tiene 2 partes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Sensor:</strong> LDR + resistencia fija (divisor de voltaje).</li>
                <li><strong>Actuador:</strong> Transistor + buzzer.</li>
              </ul>
              <p>Cuando la luz baja, el voltaje en la base del transistor cambia y activa el buzzer automáticamente.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Automática', explicacion: 'Se activa sola con la oscuridad.' },
        { titulo: 'Sensor pasivo', explicacion: 'No necesita energía para detectar.' },
        { titulo: 'Respuesta rápida', explicacion: 'Reacciona en milisegundos.' },
        { titulo: 'Económica', explicacion: 'LDR cuesta menos de $1.' },
        { titulo: 'Educativa', explicacion: 'Enseña sensores y transistores.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'No necesita batería grande', explicacion: 'Solo 9V.' },
          { titulo: 'Funciona de noche', explicacion: 'Detecta oscuridad.' },
          { titulo: 'Simple', explicacion: 'Pocos componentes.' },
          { titulo: 'Útil', explicacion: 'Protege contra intrusos nocturnos.' }
        ],
        desventajas: [
          { titulo: 'Falsas alarmas', explicacion: 'Nubes o sombras la activan.' },
          { titulo: 'No distingue personas', explicacion: 'Solo detecta luz.' },
          { titulo: 'Requiere calibración', explicacion: 'Ajustar sensibilidad.' },
          { titulo: 'Alcance limitado', explicacion: 'Solo detecta cambios de luz cercanos.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Sensores de Luz',
        columnas: ['Sensor', 'Función', 'Uso', 'Costo'],
        filas: [
          ['LDR', 'Detecta intensidad de luz', 'Farolas, alarmas', '$0.50'],
          ['Fotodiodo', 'Detecta luz rápida', 'Fibra óptica', '$2'],
          ['Fototransistor', 'Luz + amplificación', 'Controles remotos', '$1'],
          ['Sensor de color', 'Detecta colores', 'Robótica avanzada', '$10']
        ]
      },
      videos: [
        { titulo: 'LDR Explicado para Principiantes', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:30' },
        { titulo: 'Alarma de Oscuridad con Transistor', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '07:15' },
        { titulo: 'Sensores de Luz en la Vida Real', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '04:45' }
      ],

      materiales: ['1 LDR (fotorresistencia)', '1 transistor NPN (2N2222 o BC547)', '1 buzzer activo 3-5V', '1 resistencia de 10kΩ (marrón-negro-naranja)', '1 resistencia de 1kΩ (marrón-negro-rojo)', '1 pila de 9V con conector snap', '1 protoboard pequeña', 'Cables jumper', '1 caja de cartón pequeña (carcasa)', 'Cinta adhesiva', 'Tijeras', 'Linterna (para probar)'],
      diseno: 'assets/img/robotica/bas-07/p1-alarma-ldr.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar la alarma modelo para verificar que funcione con luz y oscuridad.',
          '📦 PREPARAR KITS: Armar 5 kits con LDR, transistor, buzzer, resistencias, pila 9V.',
          '🔦 LINTERNA: Tener 2-3 linternas para simular luz/oscuridad.',
          '📋 IMPRIMIR: Diagrama de circuito y tabla de valores de LDR.',
          '⚠️ SEGURIDAD: El transistor puede calentarse si hay cortocircuito.',
          '🔍 MULTÍMETRO: Tener 2-3 multímetros para medir resistencia del LDR.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Apaga la luz del aula. Pregunta: "¿Cómo saben las farolas cuándo encenderse?" Muestra un LDR y explica que detecta luz.',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra el circuito: pila → LDR + resistencia (divisor) → base del transistor → buzzer.',
          '⏱️ 10 min · MEDIR LDR: Cada estudiante usa el multímetro para medir la resistencia del LDR con luz y sin luz (cubrir con la mano).',
          '⏱️ 10 min · MONTAR CIRCUITO: En protoboard: pila 9V → LDR en serie con resistencia 10kΩ → base del transistor. Colector → buzzer → resistencia 1kΩ → emisor → tierra.',
          '⏱️ 5 min · PROBAR: Encienden la luz (no debe sonar). Apagan la luz o cubren el LDR: ¡debe sonar!',
          '⏱️ 5 min · CALIBRAR: Cambian la resistencia de 10kΩ por 4.7kΩ o 22kΩ. ¿Cómo cambia la sensibilidad?',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué alarma es más sensible? Reflexión: "¿Dónde más se usan sensores de luz?"'
        ],
        erroresComunes: [
          '❌ LDR al revés: No tiene polaridad, pero debe estar en el divisor de voltaje correcto.',
          '❌ Transistor mal conectado: Las patas B, C, E tienen orden específico.',
          '❌ Buzzer al revés: No suena. Invertir polaridad del buzzer.',
          '❌ Resistencia incorrecta: La alarma suena siempre o nunca.',
          '❌ Luz ambiental muy fuerte: La alarma no se activa. Probar en lugar más oscuro.',
          '❌ Pila agotada: Buzzer débil. Usar pila nueva de 9V.'
        ],
        evaluacion: 'Rúbrica (5 puntos): La alarma suena cuando hay oscuridad (3 pts), el estudiante explica cómo funciona el LDR (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Alarma de luz: construyo una alarma que suena cuando hay oscuridad.',
        diseno: 'assets/img/robotica/bas-07/p1-alarma-ldr.png',
        materiales: ['LDR', 'Transistor NPN', 'Buzzer', '2 resistencias', 'Pila 9V', 'Protoboard'],
        pasos: [
          'Identifica las 3 patas del transistor: Base, Colector, Emisor.',
          'Conecta el LDR y la resistencia de 10kΩ formando un divisor de voltaje.',
          'Conecta la base del transistor al punto medio del divisor.',
          'Conecta el buzzer al colector del transistor con resistencia de 1kΩ.',
          'Conecta la pila de 9V.',
          'Apaga la luz: ¡la alarma debe sonar!'
        ],
        mision: 'Tu alarma debe sonar cuando cubres el LDR con la mano. ¡Ajusta la resistencia para que sea muy sensible!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas07-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$7',
        tiempoEstimado: '20 minutos',
        nivel: 'Fácil',
        preparacion: {
          titulo: 'Preparación',
          materiales: [
            '1 LDR (fotorresistencia)',
            '1 transistor NPN (2N2222 o BC547)',
            '1 buzzer activo 3-5V',
            '1 resistencia de 10kΩ (marrón-negro-naranja) → resistencia del divisor',
            '1 resistencia de 1kΩ (marrón-negro-rojo) → protección del buzzer',
            '1 pila de 9V con conector snap',
            '1 protoboard pequeña',
            '5 cables jumper',
            '1 caja de cartón pequeña (carcasa)',
            'Cinta adhesiva y tijeras',
            'Linterna (para probar)'
          ],
          herramientas: [
            'Multímetro (del docente, para medir el LDR)',
            'Destornillador pequeño',
            'Cúter (solo docente, para la caja)'
          ]
        },
        pasosArmado: [
          { numero: 1, titulo: 'Identifica las 3 patas del transistor NPN', descripcion: 'Toma el transistor con la cara plana hacia ti. De izquierda a derecha las patas son: Emisor (E), Base (B), Colector (C). Inserta el transistor en la protoboard cruzando la ranura central (3 patas en 3 filas distintas).', icono: '🔍', tipoAccion: 'generico', componentes: ['Transistor NPN', 'Protoboard'], detalle: 'Si lo pones al revés, el buzzer nunca sonará. Verifica con el datasheet del 2N2222: orden E-B-C mirando la parte plana.' },
          { numero: 2, titulo: 'Arma el divisor de voltaje (¡IMPORTANTE!)', descripcion: 'Conecta la resistencia de 10kΩ entre el riel POSITIVO (+) de la protoboard y la fila de la BASE del transistor. Luego conecta el LDR entre esa MISMA fila de la base y el riel NEGATIVO (-) (tierra).', icono: '🔌', tipoAccion: 'insertar', componentes: ['Resistencia 10kΩ', 'LDR', 'Protoboard'], detalle: 'Para que suene con OSCURIDAD, el LDR va hacia tierra y la 10kΩ hacia el positivo. Así: con luz el LDR "jala" la base a tierra (transistor apagado); con oscuridad el LDR se abre y la 10kΩ sube el voltaje de la base (transistor enciende).' },
          { numero: 3, titulo: 'Conecta el buzzer al colector', descripcion: 'Conecta el cable POSITIVO (+) del buzzer al riel positivo (+) de la pila. Conecta el cable NEGATIVO (-) del buzzer a la resistencia de 1kΩ, y el otro lado de la 1kΩ a la fila del COLECTOR del transistor.', icono: '🔊', tipoAccion: 'conectar', componentes: ['Buzzer', 'Resistencia 1kΩ', 'Colector'], detalle: 'El buzzer activo tiene polaridad: el cable rojo es (+). La 1kΩ protege el transistor del pico de corriente del buzzer.' },
          { numero: 4, titulo: 'Conecta el emisor a tierra', descripcion: 'Conecta la fila del EMISOR del transistor al riel NEGATIVO (-) de la protoboard.', icono: '⚡', tipoAccion: 'conectar', componentes: ['Emisor', 'Riel negativo'], detalle: 'Sin esta conexión no hay camino de corriente y el transistor no conduce.' },
          { numero: 5, titulo: 'Alimenta con la pila de 9V', descripcion: 'Conecta el cable ROJO del conector snap al riel POSITIVO (+) y el cable NEGRO al riel NEGATIVO (-) de la protoboard. Verifica que los rieles estén bien conectados (la mayoría de protoboards tienen rieles partidos en el medio: únelos si es necesario).', icono: '🔋', tipoAccion: 'conectar', componentes: ['Pila 9V', 'Rieles protoboard'], detalle: 'Si los rieles están divididos, el voltaje no llega a todos los contactos. Revisa con el multímetro que haya 9V en el riel.' },
          { numero: 6, titulo: 'Prueba con luz y oscuridad', descripcion: 'Con la luz del aula encendida, el buzzer NO debe sonar. Cubre el LDR con el dedo o apaga la luz: el buzzer DEBE sonar. Si está al revés, invierte la posición del LDR y la 10kΩ.', icono: '💡', tipoAccion: 'probar', componentes: ['Linterna', 'LDR'], detalle: 'Este es el punto de verificación clave. Si no pasa, revisa las conexiones de la base (paso 2).' },
          { numero: 7, titulo: 'Calibra la sensibilidad', descripcion: 'Cambia la resistencia de 10kΩ por 4.7kΩ (más sensible: suena con poca oscuridad) o por 22kΩ (menos sensible: necesita más oscuridad). Anota qué valor te funciona mejor.', icono: '🎯', tipoAccion: 'probar', componentes: ['Resistencias 4.7kΩ', 'Resistencias 22kΩ'], detalle: 'Fórmula aproximada: la base supera 0.7V cuando R_LDR > (R_fija × (V_base/0.7 - 1)). Ajusta R_fija para tu luz ambiente.' },
          { numero: 8, titulo: 'Verifica con multímetro', descripcion: 'Mide el voltaje en la base del transistor con luz (debe ser < 0.7V) y con oscuridad (debe ser > 0.7V). Esto confirma que el divisor funciona.', icono: '📊', tipoAccion: 'probar', componentes: ['Multímetro', 'Base transistor'], detalle: 'El docente ayuda con el multímetro. Si la base nunca pasa de 0.7V, la 10kΩ está demasiado grande para tu LDR.' }
        ],
        guiaMontaje: {
          titulo: 'Guía para el montaje final (carcasa)',
          pasos: [
            'Corta la caja de cartón para hacer una carcasa tipo casita.',
            'Coloca el circuito dentro de la caja con cinta doble cara.',
            'Deja el LDR expuesto en la parte frontal (haz una ventanita).',
            'Haz un agujero en la tapa para que salga el sonido del buzzer.',
            'Fija la pila 9V dentro con velcro o cinta.',
            'Cierra la caja y pégala a la pared o mesa con cinta adhesiva.'
          ]
        },
        sugerencias: 'Si la alarma suena demasiado (con poca sombra), aumenta la resistencia del divisor (22kΩ). Si no suena casi nunca, bájala (4.7kΩ). Para que suene CON luz en vez de con oscuridad, intercambia la posición del LDR y la resistencia de 10kΩ. Usa una caja negra para que parezca una alarma real.'
      }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 1 - PROYECTO 2: Motor Stirling
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas07-t1-p2',
      titulo: 'Motor Stirling casero',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.7.1.2',
      tiempoMin: 45,
      presupuestoEstimado: '$10',
      objetivo: 'Construir un motor Stirling simple usando una lata, un globo y una vela, comprendiendo cómo la energía térmica se convierte en movimiento mecánico.',

      introduccion: `El motor Stirling fue inventado en 1816 y funciona con cualquier fuente de calor: sol, fuego, agua caliente. A diferencia de los motores de gasolina, no necesita combustión interna. Hoy construirás uno con materiales reciclados que girará solo con el calor de una vela.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'La NASA usa motores Stirling para generar electricidad en misiones espaciales. El rover Curiosity en Marte usa un generador termoeléctrico basado en el principio Stirling.'
      },
      paraQueSirve: `• Entender la conversión de energía térmica en mecánica.
• Construir un motor que funciona con cualquier fuente de calor.
• Aprender sobre energías renovables y eficiencia.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 ¿Cómo Funciona un Motor Stirling?',
            contenido: `<p>El motor Stirling usa <strong>cambios de temperatura</strong> para mover un pistón:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Aire caliente:</strong> Se expande y empuja el pistón.</li>
                <li><strong>Aire frío:</strong> Se contrae y succiona el pistón.</li>
                <li><strong>Ciclo:</strong> Calentar → expandir → enfriar → contraer → repetir.</li>
              </ul>
              <p><strong>Ventaja:</strong> Puede usar cualquier fuente de calor (sol, fuego, agua caliente, geotérmica).</p>`
          },
          {
            titulo: '2.2 Partes del Motor',
            contenido: `<p>Tu motor tendrá:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Cilindro:</strong> Una lata de refresco (cámara de aire).</li>
                <li><strong>Pistón:</strong> Un globo estirado sobre la lata (membrana flexible).</li>
                <li><strong>Biela:</strong> Un palito que conecta el pistón al volante.</li>
                <li><strong>Volante:</strong> Un CD o tapa que gira (almacena energía).</li>
                <li><strong>Fuente de calor:</strong> Una vela debajo de la lata.</li>
              </ul>`
          },
          {
            titulo: '2.3 Construcción Paso a Paso',
            contenido: `<p>Vamos a construirlo:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Corta la parte superior de una lata de refresco.</li>
                <li>Estira un globo sobre la abertura (será el pistón).</li>
                <li>Conecta un palito al centro del globo (biela).</li>
                <li>Conecta la biela a un CD o tapa (volante).</li>
                <li>Coloca una vela debajo de la lata.</li>
                <li>¡El calor hace girar el volante!</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Funciona con cualquier calor', explicacion: 'Vela, sol, agua caliente.' },
        { titulo: 'Silencioso', explicacion: 'No tiene explosiones.' },
        { titulo: 'Ecológico', explicacion: 'No emite gases tóxicos.' },
        { titulo: 'Simple', explicacion: 'Pocas piezas móviles.' },
        { titulo: 'Educativo', explicacion: 'Enseña termodinámica.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Energía renovable', explicacion: 'Usa calor del sol o fuego.' },
          { titulo: 'Bajo mantenimiento', explicacion: 'Pocas piezas.' },
          { titulo: 'Silencioso', explicacion: 'Ideal para hospitales, hogares.' },
          { titulo: 'Eficiente', explicacion: 'Convierte bien el calor en movimiento.' }
        ],
        desventajas: [
          { titulo: 'Potencia baja', explicacion: 'No sirve para autos grandes.' },
          { titulo: 'Lento para arrancar', explicacion: 'Necesita calentarse primero.' },
          { titulo: 'Requiere fuente de calor constante', explicacion: 'Si se apaga la vela, se detiene.' },
          { titulo: 'Complejo de construir bien', explicacion: 'Necesita buen sellado.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Motor Stirling vs Motor de Gasolina',
        columnas: ['Característica', 'Motor Stirling', 'Motor de Gasolina'],
        filas: [
          ['Fuente de energía', 'Cualquier calor', 'Gasolina (combustión)'],
          ['Emisiones', 'Cero (externas)', 'CO2, contaminantes'],
          ['Ruido', 'Silencioso', 'Ruidoso'],
          ['Eficiencia', 'Alta (teórica)', 'Media (30-40%)'],
          ['Uso', 'Generación eléctrica', 'Autos, motos']
        ]
      },
      videos: [
        { titulo: 'Motor Stirling Casero Fácil', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '08:30' },
        { titulo: 'Cómo Funciona un Motor Stirling', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '06:45' },
        { titulo: 'Energía Térmica y Movimiento', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '05:20' }
      ],

      materiales: ['1 lata de refresco vacía (de aluminio, grande)', '1 globo grande', '1 CD viejo o tapa de plástico grande (para volante)', '1 palito de brocheta largo (para biela)', '1 vela pequeña (tea light)', '1 base de madera o cartón grueso (20x20 cm)', 'Cinta adhesiva fuerte', 'Silicón frío o caliente', 'Tijeras', 'Cúter (uso del docente)', 'Alfiler o aguja (para hacer agujero en el globo)', 'Encendedor (solo docente)'],
      diseno: 'assets/img/robotica/bas-07/p2-motor-stirling.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Construir un motor Stirling modelo funcional y probarlo con vela.',
          '📦 PREPARAR KITS: Armar 5 kits con lata, globo, CD, palito, vela, base.',
          '✂️ PRE-CORTE: Cortar la parte superior de las latas (uso del docente con cúter).',
          '🕯️ VELAS: Tener velas de repuesto (se consumen rápido).',
          '📋 IMPRIMIR: Diagrama de motor Stirling con partes etiquetadas.',
          '⚠️ SEGURIDAD: Las velas son fuego abierto. Supervisar constantemente. Tener extintor o agua cerca.',
          '🔧 HERRAMIENTAS: Cúter y tijeras solo para el docente.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra el motor Stirling funcionando con una vela. Pregunta: "¿Cómo es posible? ¡No tiene pilas ni motor eléctrico!"',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra el ciclo: aire se calienta → se expande → empuja el globo → mueve la biela → gira el volante → aire se enfría → se contrae → vuelve a empezar.',
          '⏱️ 10 min · PASO 1 - PREPARAR LATA: El docente corta la parte superior de la lata. Lija los bordes filosos.',
          '⏱️ 10 min · PASO 2 - INSTALAR GLOBO: Cada estudiante estira el globo sobre la abertura de la lata. Debe quedar tenso como un tambor. Haz un pequeño agujero en el centro con alfiler.',
          '⏱️ 10 min · PASO 3 - CONECTAR BIELA: Inserta el palito de brocheta en el agujero del globo. Conecta el otro extremo al CD (volante) con silicón. El palito debe estar descentrado.',
          '⏱️ 5 min · PASO 4 - MONTAR BASE: Pega la lata en la base de madera/cartón. Coloca el CD de forma que pueda girar libremente.',
          '⏱️ 5 min · PASO 5 - PROBAR: El docente enciende la vela y la coloca debajo de la lata. Espera 30-60 segundos. ¡El volante empieza a girar!',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué motor gira más rápido? Reflexión: "¿Dónde se usan motores Stirling en la vida real?"'
        ],
        erroresComunes: [
          '❌ Globo muy flojo: No hay suficiente presión. Estirar bien el globo sobre la lata.',
          '❌ Globo muy tenso: No se mueve. Usar globo más grande o estirar menos.',
          '❌ Biela mal conectada: No transmite movimiento. Centrar bien el palito en el globo.',
          '❌ Volante muy pesado: No gira. Usar CD en vez de tapa de metal.',
          '❌ Vela muy lejos: No calienta suficiente. Colocar a 2-3 cm de la lata.',
          '❌ Fugas de aire: El globo no sella bien. Usar cinta adhesiva alrededor del globo.',
          '❌ Biela muy larga: Se dobla. Usar palito corto (10-15 cm).',
          '❌ Volante desbalanceado: Vibra mucho. Centrar bien la biela en el CD.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El motor gira con la vela (3 pts), el estudiante explica el ciclo termodinámico (2 pts). Total: 5 pts. Bono: +1 pt si logra que gire rápido.'
      },
      vistaEstudiante: {
        tema: 'Motor Stirling: construyo un motor que funciona con calor de vela.',
        diseno: 'assets/img/robotica/bas-07/p2-motor-stirling.png',
        materiales: ['Lata de refresco', 'Globo', 'CD', 'Palito', 'Vela', 'Base'],
        pasos: [
          'El profe corta la parte superior de la lata.',
          'Estira el globo sobre la abertura (como un tambor).',
          'Haz un agujero en el centro del globo con alfiler.',
          'Inserta el palito en el agujero y conéctalo al CD.',
          'Pega la lata en la base.',
          'El profe enciende la vela debajo: ¡el CD gira!'
        ],
        mision: 'Tu motor debe girar el CD al menos 10 vueltas seguidas. ¿Qué pasa si usas 2 velas? ¿Gira más rápido?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas07-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$10',
        tiempoEstimado: '25 minutos',
        nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: [
            '1 lata de refresco vacía (de aluminio, grande)',
            '1 globo grande (de los que se inflan con la boca)',
            '1 CD viejo o tapa de plástico grande (para volante)',
            '1 palito de brocheta largo (para biela)',
            '1 vela pequeña (tea light)',
            '1 base de madera o cartón grueso (20x20 cm)',
            'Cinta adhesiva fuerte',
            'Silicón frío o caliente',
            'Tijeras',
            'Alfiler o aguja (para hacer agujero en el globo)'
          ],
          herramientas: [
            'Cúter (solo docente)',
            'Encendedor (solo docente)',
            'Lija (para bordes de la lata)'
          ]
        },
        pasosArmado: [
          { numero: 1, titulo: 'Prepara la lata', descripcion: 'El docente corta la parte superior de la lata y lija los bordes filosos.', icono: '✂️', tipoAccion: 'cortar', componentes: ['Lata de aluminio'], detalle: 'La lata será el cilindro del motor. Debe quedar limpia y sin bordes cortantes.' },
          { numero: 2, titulo: 'Estira el globo sobre la lata', descripcion: 'Corta el cuello del globo y estira la parte ancha sobre la abertura de la lata como un tambor.', icono: '🎈', tipoAccion: 'pegar', componentes: ['Globo', 'Lata'], detalle: 'Debe quedar TENSO pero no tanto que se rompa. Esta será la membrana del pistón.' },
          { numero: 3, titulo: 'Haz un agujero en el centro del globo', descripcion: 'Con el alfiler, haz un pequeño agujero en el centro exacto del globo.', icono: '📍', tipoAccion: 'cortar', componentes: ['Alfiler', 'Globo'], detalle: 'El agujero debe ser lo suficientemente pequeño para que el palito entre ajustado.' },
          { numero: 4, titulo: 'Inserta la biela (palito)', descripcion: 'Inserta el palito de brocheta en el agujero del globo. Fíjalo con una gota de silicón.', icono: '🥢', tipoAccion: 'insertar', componentes: ['Palito de brocheta', 'Globo'], detalle: 'El palito debe quedar perpendicular al globo. Este será el eje que transmite el movimiento.' },
          { numero: 5, titulo: 'Conecta la biela al volante (CD)', descripcion: 'Pega el otro extremo del palito al CD con silicón, DESCENTRADO (no en el centro exacto).', icono: '💿', tipoAccion: 'pegar', componentes: ['CD', 'Palito', 'Silicón'], detalle: 'Al estar descentrado, el movimiento vertical del globo se convierte en rotación del CD.' },
          { numero: 6, titulo: 'Monta todo en la base', descripcion: 'Pega la lata en la base de madera/cartón. Asegúrate de que el CD pueda girar libremente.', icono: '🪵', tipoAccion: 'pegar', componentes: ['Lata', 'Base', 'CD'], detalle: 'El CD no debe rozar con la base ni con la lata.' },
          { numero: 7, titulo: 'Enciende la vela', descripcion: 'El docente enciende la vela y la coloca debajo de la lata (a 2-3 cm).', icono: '🕯️', tipoAccion: 'probar', componentes: ['Vela', 'Lata'], detalle: 'Espera 30-60 segundos hasta que el aire dentro se caliente.' },
          { numero: 8, titulo: '¡Observa el motor funcionar!', descripcion: 'El aire caliente expande el globo, la biela empuja el CD y ¡el volante gira solo!', icono: '🔄', tipoAccion: 'probar', componentes: ['Volante', 'Motor completo'], detalle: 'Si no arranca, sopla suavemente el CD para darle el primer impulso.' }
        ],
        guiaMontaje: {
          titulo: 'Consejos para que funcione mejor',
          pasos: [
            'El globo debe estar bien tenso pero no a punto de romperse.',
            'La biela debe estar descentrada en el CD (a 1-2 cm del centro).',
            'La vela debe estar a 2-3 cm de la base de la lata.',
            'El CD debe girar libremente, sin rozar nada.',
            'Si usas 2 velas, el motor girará más rápido (pero cuidado con el globo).'
          ]
        },
        sugerencias: 'Si el motor no arranca, verifica: 1) ¿El globo está bien tenso? 2) ¿La biela está descentrada? 3) ¿La vela está cerca? 4) ¿El CD gira libremente?'
      }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 2 - PROYECTO 3: Teléfono de vasos
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas07-t2-p3',
      titulo: 'Teléfono de vasos con hilo',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.7.2.1',
      tiempoMin: 45,
      presupuestoEstimado: '$2',
      objetivo: 'Construir un teléfono de vasos con hilo que transmita sonido a distancia, comprendiendo cómo las vibraciones viajan por medios sólidos.',

      introduccion: `Antes de los teléfonos eléctricos, las personas usaban "teléfonos de hilo" para comunicarse a distancia. El sonido viaja como vibraciones a través del hilo tensado. Hoy construirás el tuyo y descubrirás cómo funciona la transmisión de sonido.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El teléfono de hilo fue inventado en 1664 por Robert Hooke, ¡200 años antes que el teléfono de Alexander Graham Bell! Se usaba en barcos para comunicarse entre la cubierta y la bodega.'
      },
      paraQueSirve: `• Entender cómo viaja el sonido en diferentes medios.
• Construir un dispositivo de comunicación simple.
• Aprender sobre vibraciones y ondas.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Cómo Viaja el Sonido?',
            contenido: `<p>El sonido es una <strong>vibración</strong> que viaja por el aire, agua o sólidos:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>En el aire:</strong> Las moléculas chocan entre sí transmitiendo la vibración.</li>
                <li><strong>En sólidos:</strong> Las moléculas están más juntas, el sonido viaja más rápido.</li>
                <li><strong>En el hilo:</strong> Las fibras del hilo transmiten vibraciones de un vaso al otro.</li>
              </ul>
              <p><strong>Velocidad del sonido:</strong> Aire: 343 m/s | Agua: 1,480 m/s | Acero: 5,960 m/s</p>`
          },
          {
            titulo: '3.2 Partes del Teléfono de Vasos',
            contenido: `<p>Tu teléfono tiene 3 partes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Vasos (micrófono y altavoz):</strong> Capturan y amplifican el sonido.</li>
                <li><strong>Hilo (cable):</strong> Transmite las vibraciones.</li>
                <li><strong>Nudos (conectores):</strong> Mantienen el hilo dentro del vaso.</li>
              </ul>
              <p><strong>Secreto:</strong> El hilo debe estar TENSO para que funcione bien.</p>`
          },
          {
            titulo: '3.3 Mejoras al Diseño Básico',
            contenido: `<p>Podemos mejorar el teléfono de vasos:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Hilo más grueso:</strong> Transmite mejor las vibraciones.</li>
                <li><strong>Vasos de plástico delgado:</strong> Vibran mejor que los de cartón grueso.</li>
                <li><strong>Hilo de nylon:</strong> Mejor que algodón (menos elasticidad).</li>
                <li><strong>Vasos más grandes:</strong> Amplifican más el sonido.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Transmite sonido', explicacion: 'Voz de un vaso a otro.' },
        { titulo: 'Sin electricidad', explicacion: 'Solo vibraciones mecánicas.' },
        { titulo: 'Larga distancia', explicacion: 'Hasta 50 metros con hilo tenso.' },
        { titulo: 'Económico', explicacion: 'Menos de $2 en materiales.' },
        { titulo: 'Educativo', explicacion: 'Enseña ondas y vibraciones.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'No necesita batería', explicacion: 'Funciona siempre.' },
          { titulo: 'Privado', explicacion: 'Solo los del hilo escuchan.' },
          { titulo: 'Fácil de construir', explicacion: '5 minutos.' },
          { titulo: 'Divertido', explicacion: 'Juego y ciencia.' }
        ],
        desventajas: [
          { titulo: 'Hilo debe estar tenso', explicacion: 'Si se afloja, no funciona.' },
          { titulo: 'Distancia limitada', explicacion: 'Máximo 50 metros.' },
          { titulo: 'Ruido ambiental', explicacion: 'El viento afecta.' },
          { titulo: 'Solo 2 personas', explicacion: 'No es como un teléfono real.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Medios de Transmisión de Sonido',
        columnas: ['Medio', 'Velocidad', 'Distancia', 'Calidad'],
        filas: [
          ['Aire', '343 m/s', 'Corta', 'Buena'],
          ['Hilo tenso', '1,000+ m/s', 'Media (50m)', 'Regular'],
          ['Agua', '1,480 m/s', 'Larga', 'Buena'],
          ['Acero', '5,960 m/s', 'Muy larga', 'Excelente'],
          ['Fibra óptica', '200,000 km/s', 'Global', 'Perfecta']
        ]
      },
      videos: [
        { titulo: 'Teléfono de Vasos Explicado', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '04:30' },
        { titulo: 'Cómo Viaja el Sonido', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '05:45' },
        { titulo: 'Experimento de Vibraciones', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:20' }
      ],

      materiales: ['2 vasos de plástico delgado (o de papel)', '10 metros de hilo de nylon o algodón grueso', '2 clips de papel pequeños', '1 alfiler o aguja (uso del docente)', 'Tijeras', 'Cinta adhesiva', 'Regla (para medir distancia)', 'Opcional: vasos de diferentes tamaños para comparar'],
      diseno: 'assets/img/robotica/bas-07/p3-telefono-vasos.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el teléfono modelo para verificar que funcione a 10 metros.',
          '📦 PREPARAR KITS: Armar 5 kits con 2 vasos, 10 metros de hilo, 2 clips.',
          '🪡 AGUJAS: Tener agujas con punta roma (seguridad) o hacer los agujeros antes de clase.',
          '📋 IMPRIMIR: Diagrama de teléfono de vasos y tabla de distancias máximas.',
          '📏 ESPACIO: Necesitas un pasillo o patio largo (mínimo 20 metros) para probar.',
          '⚠️ SEGURIDAD: Las agujas son puntiagudas. Solo el docente las usa.',
          '🎤 PRUEBA: Preparar frases cortas para transmitir ("Hola", "¿Me escuchas?", "SOS").'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Dos estudiantes hablan por un teléfono de vasos a 10 metros. Pregunta: "¿Cómo llega el sonido de un vaso al otro? ¡No hay cables eléctricos!"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra: voz → vibración en vaso → vibración en hilo → vibración en otro vaso → oído.',
          '⏱️ 10 min · PASO 1 - PREPARAR VASOS: El docente hace un agujero pequeño en el fondo de cada vaso con alfiler. Los estudiantes pasan el hilo por el agujero.',
          '⏱️ 5 min · PASO 2 - HACER NUDOS: Cada estudiante ata un clip en el extremo del hilo (dentro del vaso). El clip evita que el hilo se salga.',
          '⏱️ 10 min · PASO 3 - PROBAR CORTO: Dos estudiantes se separan 2 metros. Uno habla, el otro escucha. ¿Se escucha bien? Ajustan la tensión del hilo.',
          '⏱️ 10 min · PASO 4 - PROBAR LARGO: Se separan 10, 20, 30 metros. ¿Hasta qué distancia funciona? Anotan resultados.',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué par transmite un mensaje más largo sin errores?'
        ],
        erroresComunes: [
          '❌ Hilo flojo: No transmite vibraciones. Tensar bien el hilo.',
          '❌ Agujero muy grande: El clip se sale. Hacer agujero pequeño (2-3 mm).',
          '❌ Vasos de cartón grueso: No vibran bien. Usar vasos de plástico delgado.',
          '❌ Hilo muy delgado: Se rompe fácil. Usar hilo grueso o cordón.',
          '❌ Tocar el hilo: Amortigua las vibraciones. NO tocar el hilo mientras hablan.',
          '❌ Mucho ruido ambiental: No se escucha. Buscar lugar silencioso.',
          '❌ Nudos mal hechos: El clip se suelta. Hacer doble nudo.',
          '❌ Vasos muy pequeños: No amplifican bien. Usar vasos grandes.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El teléfono funciona a 5 metros (2 pts), transmite un mensaje claro (2 pts), el estudiante explica cómo viaja el sonido (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Teléfono de vasos: comunico a distancia con hilo y vasos.',
        diseno: 'assets/img/robotica/bas-07/p3-telefono-vasos.png',
        materiales: ['2 vasos', 'Hilo', '2 clips', 'Agujero en el fondo'],
        pasos: [
          'El profe hace un agujero en el fondo de cada vaso.',
          'Pasa el hilo por el agujero.',
          'Ata un clip en el extremo (dentro del vaso).',
          'Tensa el hilo con tu compañero.',
          'Habla en un vaso, tu compañero escucha en el otro.',
          'Prueba a diferentes distancias: 5m, 10m, 20m.'
        ],
        mision: 'Tu teléfono debe funcionar a 10 metros. Transmite un mensaje secreto: "La robótica es divertida". ¿Tu compañero lo entiende?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas07-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$2',
        tiempoEstimado: '10 minutos',
        nivel: 'Muy Fácil',
        preparacion: {
          titulo: 'Preparación',
          materiales: [
            '2 vasos de plástico delgado (o de papel)',
            '10 metros de hilo de nylon o algodón grueso',
            '2 clips de papel pequeños',
            'Tijeras',
            'Cinta adhesiva',
            'Regla (para medir distancia)'
          ],
          herramientas: [
            '1 alfiler o aguja (uso del docente)',
            'Opcional: vasos de diferentes tamaños para comparar'
          ]
        },
        pasosArmado: [
          { numero: 1, titulo: 'Haz un agujero en el fondo de cada vaso', descripcion: 'El docente hace un agujero pequeño (2-3 mm) en el centro del fondo de cada vaso con el alfiler.', icono: '🕳️', tipoAccion: 'cortar', componentes: ['Vasos', 'Alfiler'], detalle: 'El agujero debe ser lo suficientemente pequeño para que el hilo pase ajustado.' },
          { numero: 2, titulo: 'Pasa el hilo por el primer vaso', descripcion: 'Inserta un extremo del hilo por el agujero del primer vaso (de afuera hacia adentro).', icono: '🧵', tipoAccion: 'insertar', componentes: ['Hilo', 'Vaso'], detalle: 'Deja unos 5 cm de hilo dentro del vaso para hacer el nudo.' },
          { numero: 3, titulo: 'Ata el clip dentro del vaso', descripcion: 'Ata un clip en el extremo del hilo (dentro del vaso). El clip evita que el hilo se salga.', icono: '📎', tipoAccion: 'conectar', componentes: ['Clip', 'Hilo'], detalle: 'Haz un doble nudo para que el clip no se suelte al tensar el hilo.' },
          { numero: 4, titulo: 'Repite con el segundo vaso', descripcion: 'Pasa el otro extremo del hilo por el segundo vaso y ata otro clip.', icono: '🔄', tipoAccion: 'conectar', componentes: ['Segundo vaso', 'Segundo clip'], detalle: 'Ahora tienes un hilo con un vaso en cada extremo.' },
          { numero: 5, titulo: 'Tensa el hilo', descripcion: 'Tú y tu compañero se separan y estiran el hilo hasta que quede TENSO como una cuerda de guitarra.', icono: '📏', tipoAccion: 'generico', componentes: ['Hilo tenso'], detalle: 'El hilo DEBE estar tenso. Si está flojo, las vibraciones no viajan.' },
          { numero: 6, titulo: 'Prueba a 2 metros', descripcion: 'Uno habla en su vaso (sin tocar el hilo), el otro escucha en su vaso. ¿Se escucha bien?', icono: '🗣️', tipoAccion: 'probar', componentes: ['2 vasos', 'Hilo tenso'], detalle: 'Habla claro y cerca del vaso. No grites, solo habla normal.' },
          { numero: 7, titulo: 'Prueba a diferentes distancias', descripcion: 'Sepárense 5m, 10m, 15m, 20m. ¿Hasta qué distancia funciona bien?', icono: '🎯', tipoAccion: 'probar', componentes: ['Regla', 'Compañero'], detalle: 'Anoten los resultados: ¿a qué distancia se escuchó mejor?' },
          { numero: 8, titulo: 'Experimenta con diferentes hilos', descripcion: 'Prueba con hilo de nylon, algodón, seda. ¿Cuál transmite mejor el sonido?', icono: '🔬', tipoAccion: 'probar', componentes: ['Hilos de distintos materiales'], detalle: 'El nylon suele funcionar mejor porque es menos elástico.' }
        ],
        guiaMontaje: {
          titulo: 'Consejos para que funcione mejor',
          pasos: [
            'El hilo DEBE estar tenso en todo momento. Si se afloja, no funciona.',
            'NO toques el hilo con los dedos mientras hablan. Tu mano absorbe las vibraciones.',
            'Habla claro y cerca del vaso. No grites, solo habla normal.',
            'Los vasos de plástico delgado funcionan mejor que los de cartón grueso.',
            'Busca un lugar silencioso. El ruido ambiental interfiere.'
          ]
        },
        sugerencias: 'Si no se escucha bien, verifica: 1) ¿El hilo está tenso? 2) ¿Los clips están bien atados? 3) ¿Estás tocando el hilo? 4) ¿Hay mucho ruido alrededor?'
      }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 2 - PROYECTO 4: Generador eólico mini
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas07-t2-p4',
      titulo: 'Generador eólico mini',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.7.2.2',
      tiempoMin: 45,
      presupuestoEstimado: '$8',
      objetivo: 'Construir un generador eólico simple usando un motor DC como generador y aspas de botella plástica, comprendiendo cómo el viento se convierte en electricidad.',

      introduccion: `Los molinos de viento modernos generan electricidad para miles de hogares. Usan aspas gigantes que giran con el viento y mueven un generador. Hoy construirás tu propio generador eólico en miniatura que encenderá un LED con el viento de un ventilador.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El aerogenerador más grande del mundo tiene aspas de 107 metros de largo (como un campo de fútbol). Genera 12 MW de potencia, suficiente para 16,000 hogares.'
      },
      paraQueSirve: `• Entender cómo funciona la energía eólica.
• Construir un generador que convierte viento en electricidad.
• Aprender sobre energías renovables.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 ¿Cómo Funciona un Aerogenerador?',
            contenido: `<p>Un aerogenerador tiene 3 partes principales:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Aspas (palas):</strong> Capturan la energía del viento y giran.</li>
                <li><strong>Generador:</strong> Convierte el movimiento rotacional en electricidad.</li>
                <li><strong>Torre:</strong> Eleva las aspas para captar más viento.</li>
              </ul>
              <p><strong>Principio:</strong> Viento → aspas giran → generador produce electricidad → LED se enciende.</p>`
          },
          {
            titulo: '4.2 Motor DC como Generador',
            contenido: `<p>Un motor DC puede funcionar al revés como generador:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Como motor:</strong> Electricidad → movimiento.</li>
                <li><strong>Como generador:</strong> Movimiento → electricidad.</li>
              </ul>
              <p>Cuando giras el eje de un motor DC con la mano, genera un pequeño voltaje (0.5-3V). ¡Suficiente para encender un LED!</p>`
          },
          {
            titulo: '4.3 Diseño de Aspas Eficientes',
            contenido: `<p>Las aspas deben ser:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ligeras:</strong> Para girar con poco viento.</li>
                <li><strong>Aerodinámicas:</strong> Forma de ala de avión.</li>
                <li><strong>Inclinadas:</strong> Ángulo de 15-30° para captar viento.</li>
                <li><strong>Balanceadas:</strong> Mismo peso en cada aspa.</li>
              </ul>
              <p>Usaremos botellas plásticas cortadas en forma de aspas.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Energía renovable', explicacion: 'Usa viento, no contamina.' },
        { titulo: 'Genera electricidad', explicacion: 'Enciende un LED.' },
        { titulo: 'Ecológico', explicacion: 'Materiales reciclados.' },
        { titulo: 'Educativo', explicacion: 'Enseña energía eólica.' },
        { titulo: 'Funcional', explicacion: 'Realmente genera energía.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Energía limpia', explicacion: 'No produce CO2.' },
          { titulo: 'Renovable', explicacion: 'El viento no se agota.' },
          { titulo: 'Bajo costo', explicacion: 'Materiales reciclados.' },
          { titulo: 'Silencioso', explicacion: 'No hace ruido.' }
        ],
        desventajas: [
          { titulo: 'Depende del viento', explicacion: 'Sin viento, no genera.' },
          { titulo: 'Potencia baja', explicacion: 'Solo enciende un LED.' },
          { titulo: 'Intermitente', explicacion: 'El viento cambia.' },
          { titulo: 'Requiere espacio', explicacion: 'Necesita área abierta.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Fuentes de Energía Renovable',
        columnas: ['Fuente', 'Disponibilidad', 'Costo', 'Potencia'],
        filas: [
          ['Eólica (viento)', 'Variable', 'Media', 'Alta (MW)'],
          ['Solar (sol)', 'Diurna', 'Baja', 'Media (kW)'],
          ['Hidroeléctrica (agua)', 'Constante', 'Alta', 'Muy alta (GW)'],
          ['Geotérmica (calor tierra)', 'Constante', 'Muy alta', 'Alta (MW)'],
          ['Mi generador eólico', 'Con ventilador', '$8', 'Muy baja (mW)']
        ]
      },
      videos: [
        { titulo: 'Cómo Funciona un Aerogenerador', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '06:45' },
        { titulo: 'Generador Eólico Casero', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '07:30' },
        { titulo: 'Energía Eólica Explicada', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '05:15' }
      ],

      materiales: ['1 motor DC pequeño (de juguete viejo, 3-6V)', '1 LED rojo o verde', '1 botella plástica pequeña (de 500 ml)', '1 palito de brocheta largo (para eje)', '1 base de madera o cartón grueso (20x15 cm)', 'Cinta adhesiva fuerte', 'Silicón frío o caliente', 'Tijeras', 'Cúter (uso del docente)', 'Ventilador (para probar)', 'Cables delgados', 'Multímetro (del docente, para medir voltaje)'],
      diseno: 'assets/img/robotica/bas-07/p4-generador-eolico.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el generador modelo con ventilador para verificar que encienda el LED.',
          '📦 PREPARAR KITS: Armar 5 kits con motor DC, LED, botella, palito, base.',
          '✂️ PRE-CORTE: Cortar las botellas en 3-4 aspas (uso del docente con cúter).',
          '🔧 MOTORES: Conseguir motores DC de juguetes viejos (pedir a padres). Verificar que generen voltaje al girar.',
          '📋 IMPRIMIR: Diagrama de generador eólico y tabla de voltaje vs velocidad del viento.',
          '💨 VENTILADOR: Tener 2-3 ventiladores para probar los generadores.',
          '⚠️ SEGURIDAD: El cúter es solo para el docente. Las aspas de botella pueden tener bordes filosos.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra video de parque eólico con aerogeneradores gigantes. Pregunta: "¿Cómo convierten el viento en electricidad para tu casa?"',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra: viento → aspas giran → motor (generador) → electricidad → LED. Explica que el motor DC funciona al revés como generador.',
          '⏱️ 10 min · PASO 1 - PREPARAR ASPAS: El docente corta la botella en 3-4 aspas curvas. Los estudiantes lijan los bordes filosos.',
          '⏱️ 10 min · PASO 2 - MONTAR EJE: Inserta el palito de brocheta en el eje del motor DC. Pega las aspas al palito con silicón (formando una hélice).',
          '⏱️ 5 min · PASO 3 - CONECTAR LED: Conecta los cables del motor al LED (respetando polaridad: pata larga al +).',
          '⏱️ 5 min · PASO 4 - MONTAR BASE: Pega el motor en la base de madera/cartón. Asegura que las aspas giren libremente.',
          '⏱️ 5 min · PASO 5 - PROBAR: Usa el ventilador para soplar las aspas. ¿El LED se enciende? Mide el voltaje con multímetro.',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué generador produce más voltaje? Reflexión: "¿Por qué los aerogeneradores reales son tan altos?"'
        ],
        erroresComunes: [
          '❌ Motor no genera: Puede estar dañado. Probar con otro motor.',
          '❌ LED al revés: No enciende. Invertir los cables del LED.',
          '❌ Aspas muy pesadas: No giran con poco viento. Usar botella delgada.',
          '❌ Aspas desbalanceadas: Vibra mucho. Cortar aspas del mismo tamaño.',
          '❌ Eje flojo: Las aspas no giran bien. Asegurar palito con silicón.',
          '❌ Ventilador muy lejos: No hay suficiente viento. Acercar a 20-30 cm.',
          '❌ Cables sueltos: No hay contacto. Asegurar con cinta o soldar (docente).',
          '❌ Aspas muy pequeñas: No captan suficiente viento. Usar aspas de 10-15 cm.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El generador enciende el LED con ventilador (3 pts), el estudiante explica cómo funciona (2 pts). Total: 5 pts. Bono: +1 pt si mide el voltaje generado.'
      },
      vistaEstudiante: {
        tema: 'Generador eólico: convierto viento en electricidad con aspas de botella.',
        diseno: 'assets/img/robotica/bas-07/p4-generador-eolico.png',
        materiales: ['Motor DC', 'LED', 'Botella plástica', 'Palito', 'Base', 'Ventilador'],
        pasos: [
          'Corta la botella en 3-4 aspas curvas (el profe te ayuda).',
          'Inserta el palito en el eje del motor.',
          'Pega las aspas al palito formando una hélice.',
          'Conecta el LED al motor (respeta polaridad).',
          'Pega el motor en la base.',
          'Usa el ventilador: ¿el LED se enciende?'
        ],
        mision: 'Tu generador debe encender el LED con el ventilador. ¿Cuántos voltios genera? ¡Intenta mejorar el diseño para generar más!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas07-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$8',
        tiempoEstimado: '20 minutos',
        nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: [
            '1 motor DC pequeño (de juguete viejo, 3-6V)',
            '1 LED rojo o verde',
            '1 botella plástica pequeña (de 500 ml)',
            '1 palito de brocheta largo (para eje)',
            '1 base de madera o cartón grueso (20x15 cm)',
            'Cinta adhesiva fuerte',
            'Silicón frío o caliente',
            'Tijeras',
            'Cables delgados (10 cm c/u)'
          ],
          herramientas: [
            'Cúter (uso del docente)',
            'Ventilador (para probar)',
            'Multímetro (del docente, para medir voltaje)'
          ]
        },
        pasosArmado: [
          { numero: 1, titulo: 'Corta las aspas de la botella', descripcion: 'El docente corta la botella plástica en 3-4 aspas curvas usando el cúter.', icono: '✂️', tipoAccion: 'cortar', componentes: ['Botella plástica', 'Cúter'], detalle: 'Las aspas deben ser curvas (como una hélice) para captar mejor el viento.' },
          { numero: 2, titulo: 'Lija los bordes filosos', descripcion: 'Lija los bordes de las aspas con lija para que no corten.', icono: '📐', tipoAccion: 'generico', componentes: ['Lija', 'Aspas'], detalle: 'Los bordes filosos pueden cortar los dedos. Lija bien todos los bordes.' },
          { numero: 3, titulo: 'Inserta el palito en el eje del motor', descripcion: 'Inserta el palito de brocheta en el eje del motor DC (el agujero pequeño que gira).', icono: '🥢', tipoAccion: 'insertar', componentes: ['Palito', 'Eje del motor'], detalle: 'El palito debe quedar firme. Si está flojo, agrega una gota de silicón.' },
          { numero: 4, titulo: 'Pega las aspas al palito', descripcion: 'Pega las 3-4 aspas al palito con silicón, formando una hélice (como un ventilador).', icono: '🌀', tipoAccion: 'pegar', componentes: ['Aspas', 'Palito', 'Silicón'], detalle: 'Las aspas deben estar inclinadas 15-30° para "empujar" el viento. Todas en la misma dirección.' },
          { numero: 5, titulo: 'Conecta el LED al motor', descripcion: 'Conecta el LED al motor: pata larga del LED al cable rojo del motor (+), pata corta al cable negro (-).', icono: '💡', tipoAccion: 'conectar', componentes: ['LED', 'Motor DC', 'Cables'], detalle: 'El LED tiene polaridad. Si no enciende, invierte los cables.' },
          { numero: 6, titulo: 'Pega el motor en la base', descripcion: 'Pega el motor en la base de cartón/madera con silicón o cinta adhesiva fuerte.', icono: '🪵', tipoAccion: 'pegar', componentes: ['Motor', 'Base', 'Silicón'], detalle: 'Asegúrate de que las aspas puedan girar libremente sin tocar la base.' },
          { numero: 7, titulo: 'Prueba con el ventilador', descripcion: 'Pide al profe que use el ventilador para soplar tus aspas. ¿El LED se enciende?', icono: '💨', tipoAccion: 'probar', componentes: ['Ventilador', 'Generador'], detalle: 'Si no enciende, verifica: 1) ¿Las aspas giran? 2) ¿El LED está bien conectado? 3) ¿El ventilador está cerca (20-30 cm)?' },
          { numero: 8, titulo: 'Mide el voltaje generado', descripcion: 'El profe mide el voltaje con el multímetro. ¿Cuántos voltios genera tu generador?', icono: '📊', tipoAccion: 'probar', componentes: ['Multímetro', 'Generador'], detalle: 'Un generador casero típico genera 0.5-3V. Un LED necesita ~2V para encender.' }
        ],
        guiaMontaje: {
          titulo: 'Consejos para generar más energía',
          pasos: [
            'Usa aspas más grandes (corta una botella de 1.5L en vez de 500ml).',
            'Inclina las aspas a 20-25° para captar mejor el viento.',
            'Asegúrate de que las aspas estén balanceadas (mismo peso).',
            'Coloca el ventilador más cerca (pero no tanto que dañe las aspas).',
            'Usa un LED de bajo consumo (rojo o verde, no blanco).'
          ]
        },
        sugerencias: 'Si el LED no enciende pero el motor gira, puede ser que genere poco voltaje. Prueba con un multímetro. Si genera menos de 1.5V, el LED no encenderá (necesita ~2V).'
      }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 3 - PROYECTO 5: Semáforo con CI 555
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas07-t3-p5',
      titulo: 'Semáforo inteligente con temporizador 555',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.7.3.1',
      tiempoMin: 45,
      presupuestoEstimado: '$12',
      objetivo: 'Construir un semáforo automático que cambie de color usando un circuito integrado 555, comprendiendo cómo los temporizadores controlan secuencias.',

      introduccion: `Los semáforos reales usan temporizadores para cambiar de color automáticamente. El circuito integrado 555 es un "chip" que puede crear pulsos de tiempo precisos. Hoy construirás un semáforo que cambia de rojo a amarillo a verde solo, sin que nadie lo controle.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El circuito integrado 555 fue inventado en 1972 por Hans Camenzind. Se han fabricado más de 1,000 millones de unidades. ¡Es el chip más vendido de la historia!'
      },
      paraQueSirve: `• Aprender sobre circuitos integrados y temporizadores.
• Construir un semáforo automático funcional.
• Entender cómo funcionan los semáforos reales.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 ¿Qué es un Circuito Integrado (CI)?',
            contenido: `<p>Un CI es un <strong>chip con muchos componentes dentro</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Transistores:</strong> Miles o millones en un chip pequeño.</li>
                <li><strong>Resistencias:</strong> Para controlar corriente.</li>
                <li><strong>Capacitores:</strong> Para almacenar energía.</li>
                <li><strong>Función:</strong> Hacer algo específico (temporizar, amplificar, computar).</li>
              </ul>
              <p><strong>El 555:</strong> Es un temporizador que crea pulsos de tiempo precisos.</p>`
          },
          {
            titulo: '5.2 El Temporizador 555',
            contenido: `<p>El CI 555 tiene 8 patas con funciones específicas:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Pata 1 (GND):</strong> Tierra (negativo).</li>
                <li><strong>Pata 2 (Trigger):</strong> Dispara el temporizador.</li>
                <li><strong>Pata 3 (Output):</strong> Salida (alto/bajo).</li>
                <li><strong>Pata 4 (Reset):</strong> Reinicia.</li>
                <li><strong>Pata 5 (Control):</strong> Control de voltaje.</li>
                <li><strong>Pata 6 (Threshold):</strong> Umbral.</li>
                <li><strong>Pata 7 (Discharge):</strong> Descarga.</li>
                <li><strong>Pata 8 (VCC):</strong> Alimentación (positivo).</li>
              </ul>`
          },
          {
            titulo: '5.3 Secuencia del Semáforo',
            contenido: `<p>El semáforo sigue esta secuencia:</p>
              <ol style="padding-left: 1.5rem;">
                <li><strong>Rojo (10 segundos):</strong> Parar.</li>
                <li><strong>Rojo + Amarillo (2 segundos):</strong> Prepararse.</li>
                <li><strong>Verde (10 segundos):</strong> Avanzar.</li>
                <li><strong>Amarillo (3 segundos):</strong> Precaución.</li>
                <li><strong>Vuelve a rojo.</strong></li>
              </ol>
              <p>Usaremos 3 LEDs y el 555 para controlar los tiempos.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Automático', explicacion: 'Cambia solo sin intervención.' },
        { titulo: 'Preciso', explicacion: 'Tiempos exactos con el 555.' },
        { titulo: 'Confiable', explicacion: 'Funciona 24/7.' },
        { titulo: 'Económico', explicacion: 'El CI 555 cuesta $0.50.' },
        { titulo: 'Educativo', explicacion: 'Enseña electrónica digital.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'No necesita operador', explicacion: 'Funciona solo.' },
          { titulo: 'Tiempos precisos', explicacion: 'Control exacto.' },
          { titulo: 'Bajo consumo', explicacion: 'Usa poca energía.' },
          { titulo: 'Duradero', explicacion: 'Años de funcionamiento.' }
        ],
        desventajas: [
          { titulo: 'Tiempos fijos', explicacion: 'No se adapta al tráfico.' },
          { titulo: 'Complejo de construir', explicacion: 'Requiere precisión.' },
          { titulo: 'Requiere energía constante', explicacion: 'Si se va la luz, no funciona.' },
          { titulo: 'Mantenimiento', explicacion: 'LEDs se queman con el tiempo.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Semáforo Manual vs Automático',
        columnas: ['Característica', 'Manual (policía)', 'Automático (555)'],
        filas: [
          ['Control', 'Humano', 'Circuito electrónico'],
          ['Precisión', 'Variable', 'Exacta'],
          ['Costo', 'Alto (salario)', 'Bajo ($12)'],
          ['Horas', '8 horas/día', '24/7'],
          ['Errores', 'Posibles', 'Mínimos']
        ]
      },
      videos: [
        { titulo: 'Circuito 555 Explicado', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '08:15' },
        { titulo: 'Semáforo con CI 555', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '06:30' },
        { titulo: 'Circuitos Integrados para Principiantes', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '05:45' }
      ],

      materiales: ['1 circuito integrado 555 (temporizador)', '3 LEDs (1 rojo, 1 amarillo, 1 verde)', '3 resistencias de 220Ω (para LEDs)', '2 resistencias de 10kΩ (para temporización)', '1 capacitor de 100μF (para temporización)', '1 capacitor de 10μF (para temporización)', '1 pila de 9V con conector snap', '1 protoboard mediana', 'Cables jumper', '1 caja de cartón (para carcasa de semáforo)', 'Marcador negro (para pintar la caja)', 'Tijeras', 'Cinta adhesiva'],
      diseno: 'assets/img/robotica/bas-07/p5-semaforo-555.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el semáforo modelo para verificar la secuencia de colores.',
          '📦 PREPARAR KITS: Armar 5 kits con CI 555, 3 LEDs, resistencias, capacitores, pila 9V.',
          '🔧 CI 555: Tener chips de repuesto (son sensibles a estática). Manipular con cuidado.',
          '📋 IMPRIMIR: Diagrama de pines del CI 555 y esquema de conexión del semáforo.',
          '📦 CARCASAS: Preparar cajas de cartón pintadas de negro con 3 agujeros para LEDs.',
          '⚠️ SEGURIDAD: Los capacitores pueden tener carga. Enseñar a descargar antes de tocar.',
          '🔍 MULTÍMETRO: Tener 2-3 multímetros para verificar voltajes en diferentes puntos.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra un semáforo real funcionando. Pregunta: "¿Cómo sabe cuándo cambiar de color? ¿Hay un policía adentro?" Explica que usa un temporizador.',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra el CI 555 con sus 8 patas. Explica que crea pulsos de tiempo. Muestra el diagrama de conexión del semáforo.',
          '⏱️ 15 min · PASO 1 - MONTAR CI 555: Cada estudiante inserta el CI 555 en la protoboard (cruzando el centro). Conecta pata 8 a (+) y pata 1 a (-) de la pila.',
          '⏱️ 10 min · PASO 2 - CONECTAR TEMPORIZACIÓN: Conecta resistencias y capacitores según diagrama: R1 (10kΩ) entre patas 7 y 8, R2 (10kΩ) entre patas 6 y 7, C1 (100μF) entre pata 6 y tierra.',
          '⏱️ 10 min · PASO 3 - CONECTAR LEDs: Conecta LED rojo a pata 3 (output) con resistencia 220Ω. Conecta LED amarillo y verde con transistores para secuencia.',
          '⏱️ 5 min · PASO 4 - PROBAR: Conecta la pila. ¿Los LEDs cambian de color automáticamente? Mide los tiempos con cronómetro.',
          '⏱️ 5 min · PASO 5 - CARCASA: Coloca el circuito en la caja de cartón pintada de negro. Los LEDs deben verse por los agujeros.',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué semáforo tiene la secuencia más precisa?'
        ],
        erroresComunes: [
          '❌ CI 555 al revés: No funciona. Verificar muesca (indicador de pata 1).',
          '❌ Capacitores al revés: Pueden explotar. Verificar polaridad (banda negativa).',
          '❌ LEDs sin resistencia: Se queman. SIEMPRE usar 220Ω en serie.',
          '❌ Conexiones flojas en protoboard: Circuito intermitente. Presionar bien.',
          '❌ Tiempos incorrectos: Resistencias o capacitores wrong values. Verificar valores.',
          '❌ Pila agotada: No hay suficiente voltaje. Usar pila nueva de 9V.',
          '❌ Secuencia incorrecta: Transistores mal conectados. Revisar diagrama.',
          '❌ CI 555 dañado por estática: No funciona. Manipular con cuidado, tocar metal antes.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El semáforo cambia de color automáticamente (3 pts), la secuencia es correcta (rojo-amarillo-verde) (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Semáforo inteligente: construyo un semáforo automático con circuito integrado.',
        diseno: 'assets/img/robotica/bas-07/p5-semaforo-555.png',
        materiales: ['CI 555', '3 LEDs', 'Resistencias', 'Capacitores', 'Pila 9V', 'Protoboard'],
        pasos: [
          'Inserta el CI 555 en la protoboard.',
          'Conecta la pila (pata 8 a +, pata 1 a -).',
          'Agrega resistencias y capacitores para temporización.',
          'Conecta los 3 LEDs con sus resistencias.',
          'Conecta la pila: ¿los LEDs cambian solos?',
          'Coloca todo en la caja de cartón negra.'
        ],
        mision: 'Tu semáforo debe cambiar de rojo a verde automáticamente. ¿Cuánto dura cada color? ¡Ajusta los capacitores para cambiar los tiempos!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas07-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$12',
        tiempoEstimado: '30 minutos',
        nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: [
            '1 circuito integrado 555 (temporizador)',
            '3 LEDs (1 rojo, 1 amarillo, 1 verde)',
            '3 resistencias de 220Ω (para LEDs)',
            '2 resistencias de 10kΩ (para temporización)',
            '1 capacitor de 100μF',
            '1 capacitor de 10μF',
            '1 pila de 9V con conector snap',
            '1 protoboard mediana',
            'Cables jumper (10 unidades)',
            '1 caja de cartón (para carcasa)',
            'Marcador negro',
            'Tijeras',
            'Cinta adhesiva'
          ],
          herramientas: [
            'Multímetro (del docente)',
            'Diagrama de pines del CI 555 impreso'
          ]
        },
        pasosArmado: [
          { numero: 1, titulo: 'Identifica las 8 patas del CI 555', descripcion: 'El CI 555 tiene 8 patas. La muesca (hendidura) indica dónde está la pata 1.', icono: '🔍', tipoAccion: 'generico', componentes: ['CI 555'], detalle: 'Pata 1: GND, Pata 2: Trigger, Pata 3: Output, Pata 4: Reset, Pata 5: Control, Pata 6: Threshold, Pata 7: Discharge, Pata 8: VCC.' },
          { numero: 2, titulo: 'Inserta el CI 555 en la protoboard', descripcion: 'Coloca el CI 555 cruzando el centro de la protoboard (las patas 1-4 a un lado, 5-8 al otro).', icono: '🔌', tipoAccion: 'insertar', componentes: ['CI 555', 'Protoboard'], detalle: 'Asegúrate de que la muesca quede hacia arriba. No dobles las patas.' },
          { numero: 3, titulo: 'Conecta la alimentación', descripcion: 'Conecta la pata 8 (VCC) al positivo (+) de la pila 9V. Conecta la pata 1 (GND) al negativo (-).', icono: '🔋', tipoAccion: 'conectar', componentes: ['Pata 8', 'Pata 1', 'Pila 9V'], detalle: 'Usa cables rojo para positivo y negro para negativo.' },
          { numero: 4, titulo: 'Conecta el circuito de temporización', descripcion: 'Conecta R1 (10kΩ) entre patas 7 y 8. Conecta R2 (10kΩ) entre patas 6 y 7. Conecta C1 (100μF) entre pata 6 y tierra.', icono: '⏱️', tipoAccion: 'conectar', componentes: ['R1', 'R2', 'C1', 'Patas 6, 7, 8'], detalle: 'Los capacitores tienen polaridad: la banda negativa va al lado negativo.' },
          { numero: 5, titulo: 'Conecta el LED rojo', descripcion: 'Conecta el LED rojo a la pata 3 (Output) con resistencia de 220Ω en serie.', icono: '🔴', tipoAccion: 'conectar', componentes: ['LED rojo', 'Resistencia 220Ω', 'Pata 3'], detalle: 'La pata larga del LED es el positivo. La resistencia protege el LED.' },
          { numero: 6, titulo: 'Conecta LEDs amarillo y verde', descripcion: 'Conecta los otros 2 LEDs con transistores para la secuencia automática.', icono: '🟡', tipoAccion: 'conectar', componentes: ['LED amarillo', 'LED verde', 'Transistores'], detalle: 'Usa el diagrama del profe para conectar los transistores correctamente.' },
          { numero: 7, titulo: 'Prueba el semáforo', descripcion: 'Conecta la pila. ¿Los LEDs cambian de color automáticamente? Mide los tiempos con cronómetro.', icono: '🚦', tipoAccion: 'probar', componentes: ['Pila', 'Cronómetro'], detalle: 'Secuencia esperada: Rojo (10s) → Amarillo (2s) → Verde (10s) → Amarillo (3s) → Rojo.' },
          { numero: 8, titulo: 'Monta la carcasa', descripcion: 'Coloca el circuito en la caja de cartón pintada de negro. Los LEDs deben verse por los agujeros.', icono: '📦', tipoAccion: 'pegar', componentes: ['Caja de cartón', 'Circuito'], detalle: 'Haz 3 agujeros en la caja para que salgan los LEDs (rojo arriba, amarillo medio, verde abajo).' }
        ],
        guiaMontaje: {
          titulo: 'Consejos para que funcione bien',
          pasos: [
            'Verifica la orientación del CI 555 (la muesca indica pata 1).',
            'Los capacitores tienen polaridad: respétala o pueden explotar.',
            'SIEMPRE usa resistencia de 220Ω en serie con cada LED.',
            'Si los tiempos no son correctos, cambia los valores de R1, R2 o C1.',
            'Fórmula: Tiempo = 0.693 × (R1 + 2×R2) × C1'
          ]
        },
        sugerencias: 'Para cambiar los tiempos: aumenta C1 para tiempos más largos, disminúyelo para tiempos más cortos. Prueba con C1 = 220μF para rojo de 20 segundos.'
      }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 3 - PROYECTO 6: Robot seguidor de luz
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas07-t3-p6',
      titulo: 'Robot seguidor de luz con fotorresistencias',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.7.3.2',
      tiempoMin: 45,
      presupuestoEstimado: '$15',
      objetivo: 'Construir un robot simple que siga una fuente de luz usando 2 fotorresistencias (LDR) y 2 motores, comprendiendo cómo los robots usan sensores para tomar decisiones.',

      introduccion: `Los robots industriales usan sensores para seguir líneas, evitar obstáculos o buscar luz. Hoy construirás un robot "fototrópico" que se mueve hacia la luz, como una planta que busca el sol. Usará 2 LDR para "ver" de dónde viene la luz y 2 motores para moverse.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Las plantas usan un proceso llamado "fototropismo" para crecer hacia la luz. Tu robot hará lo mismo, ¡pero con electrónica en vez de biología!'
      },
      paraQueSirve: `• Aprender cómo los robots usan sensores para navegar.
• Construir un robot autónomo simple.
• Entender la relación entre sensores y actuadores.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 ¿Cómo "Ve" un Robot?',
            contenido: `<p>Los robots usan sensores para percibir el ambiente:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>LDR (luz):</strong> Detecta intensidad de luz.</li>
                <li><strong>Ultrasónico:</strong> Mide distancia con sonido.</li>
                <li><strong>Infrarrojo:</strong> Detecta objetos y líneas.</li>
                <li><strong>Cámara:</strong> "Ve" imágenes completas.</li>
              </ul>
              <p><strong>Nuestro robot:</strong> Usa 2 LDR (izquierdo y derecho) para comparar luz.</p>`
          },
          {
            titulo: '6.2 Lógica del Robot Seguidor',
            contenido: `<p>El robot decide así:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Si LDR izquierdo > LDR derecho:</strong> La luz está a la izquierda → gira izquierda.</li>
                <li><strong>Si LDR derecho > LDR izquierdo:</strong> La luz está a la derecha → gira derecha.</li>
                <li><strong>Si ambos iguales:</strong> La luz está al frente → avanza recto.</li>
              </ul>
              <p>Usaremos transistores para convertir la señal de los LDR en movimiento de motores.</p>`
          },
          {
            titulo: '6.3 Construcción del Robot',
            contenido: `<p>Partes del robot:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Chasis:</strong> Base de cartón o plástico.</li>
                <li><strong>Motores:</strong> 2 motores DC con ruedas.</li>
                <li><strong>Sensores:</strong> 2 LDR en la parte frontal.</li>
                <li><strong>Cerebro:</strong> 2 transistores que comparan LDRs.</li>
                <li><strong>Energía:</strong> Pila de 9V.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Autónomo', explicacion: 'Se mueve solo hacia la luz.' },
        { titulo: 'Sensor dual', explicacion: '2 LDR para comparar.' },
        { titulo: 'Reactivo', explicacion: 'Responde al ambiente.' },
        { titulo: 'Simple', explicacion: 'Sin programación.' },
        { titulo: 'Educativo', explicacion: 'Enseña robótica básica.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'No necesita programación', explicacion: 'Circuito analógico.' },
          { titulo: 'Respuesta rápida', explicacion: 'Reacciona al instante.' },
          { titulo: 'Económico', explicacion: 'Menos de $15.' },
          { titulo: 'Educativo', explicacion: 'Fácil de entender.' }
        ],
        desventajas: [
          { titulo: 'Solo sigue luz', explicacion: 'No hace otras tareas.' },
          { titulo: 'Confuso con múltiples luces', explicacion: 'No sabe cuál seguir.' },
          { titulo: 'Lento', explicacion: 'Motores pequeños.' },
          { titulo: 'Frágil', explicacion: 'Cartón se daña fácil.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Robots Seguidores',
        columnas: ['Tipo', 'Sensor', 'Complejidad', 'Uso'],
        filas: [
          ['Seguidor de luz (tuyo)', 'LDR', 'Baja', 'Educativo'],
          ['Seguidor de línea', 'Infrarrojo', 'Media', 'Industrial'],
          ['Evita obstáculos', 'Ultrasónico', 'Media', 'Aspiradoras robot'],
          ['Robot autónomo', 'Cámara + IA', 'Alta', 'Autos self-driving']
        ]
      },
      videos: [
        { titulo: 'Robot Seguidor de Luz Casero', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '09:15' },
        { titulo: 'LDR y Transistores en Robótica', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '06:30' },
        { titulo: 'Cómo los Robots "Ven"', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:45' }
      ],

      materiales: ['2 motores DC pequeños (3-6V, de juguete)', '2 LDR (fotorresistencias)', '2 transistores NPN (2N2222 o BC547)', '2 resistencias de 10kΩ (para LDR)', '2 resistencias de 220Ω (para motores)', '1 pila de 9V con conector snap', '1 base de cartón grueso (15x10 cm)', '2 ruedas (tapas de botella grandes)', '1 rueda loca (tapa pequeña o canica)', 'Palitos de brocheta (para ejes)', 'Cables jumper', 'Cinta adhesiva fuerte', 'Silicón frío', 'Tijeras', 'Linterna (para probar)'],
      diseno: 'assets/img/robotica/bas-07/p6-robot-seguidor-luz.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el robot modelo para verificar que siga la luz.',
          '📦 PREPARAR KITS: Armar 5 kits con 2 motores, 2 LDR, 2 transistores, resistencias, ruedas.',
          '🔧 RUEDAS: Preparar ruedas de tapas de botella con agujeros para ejes.',
          '📋 IMPRIMIR: Diagrama de circuito completo y esquema de montaje del robot.',
          '🔦 LINTERNA: Tener 2-3 linternas potentes para probar los robots.',
          '⚠️ SEGURIDAD: Los motores pueden calentarse. Enseñar a desconectar si huelen raro.',
          '🏁 PISTA: Preparar un área oscura con una linterna como "sol" para que los robots compitan.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra una planta creciendo hacia la ventana. Pregunta: "¿Cómo sabe la planta dónde está el sol? ¿Tiene ojos?" Explica el fototropismo.',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra el circuito: 2 LDR → 2 transistores → 2 motores. Explica que el robot compara la luz de ambos lados y gira hacia el más brillante.',
          '⏱️ 10 min · PASO 1 - MONTAR CHASIS: Cada estudiante arma la base de cartón con 2 motores en los lados y rueda loca al frente.',
          '⏱️ 10 min · PASO 2 - CONECTAR SENSORES: Conecta los 2 LDR en la parte frontal (separados 5 cm). Cada LDR va con su resistencia de 10kΩ a la base de un transistor.',
          '⏱️ 10 min · PASO 3 - CONECTAR MOTORES: Conecta cada motor al colector de su transistor con resistencia de 220Ω. Conecta todo a la pila de 9V.',
          '⏱️ 5 min · PASO 4 - PROBAR: Apaga la luz del aula. Usa la linterna: ¿el robot se mueve hacia la luz? Ajusta la posición de los LDR si es necesario.',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué robot llega primero a la linterna? Reflexión: "¿Cómo podrías hacer que el robot evite obstáculos en vez de seguir luz?"'
        ],
        erroresComunes: [
          '❌ LDR mal conectados: El robot no responde a la luz. Verificar conexión a base del transistor.',
          '❌ Transistores al revés: Las patas B, C, E tienen orden específico. Usar diagrama.',
          '❌ Motores no giran: Falta energía o conexión. Verificar pila y cables.',
          '❌ Robot gira en círculos: Un LDR recibe más luz que el otro. Balancear LDRs.',
          '❌ Ruedas patinan: Superficie muy lisa. Agregar cinta adhesiva en ruedas.',
          '❌ LDRs muy juntos: No detectan dirección. Separar 5-10 cm.',
          '❌ Luz ambiental muy fuerte: El robot no distingue la linterna. Probar en lugar oscuro.',
          '❌ Pila agotada: Motores débiles. Usar pila nueva.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El robot se mueve hacia la luz (3 pts), el estudiante explica cómo funcionan los LDR (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Robot seguidor de luz: construyo un robot que busca la luz como una planta.',
        diseno: 'assets/img/robotica/bas-07/p6-robot-seguidor-luz.png',
        materiales: ['2 motores', '2 LDR', '2 transistores', 'Resistencias', 'Pila 9V', 'Ruedas', 'Cartón'],
        pasos: [
          'Arma el chasis con 2 motores y ruedas.',
          'Conecta los 2 LDR en la parte frontal.',
          'Conecta cada LDR a un transistor.',
          'Conecta cada transistor a un motor.',
          'Conecta todo a la pila de 9V.',
          'Apaga la luz y usa una linterna: ¡el robot la sigue!'
        ],
        mision: 'Tu robot debe moverse hacia la linterna en un cuarto oscuro. ¡Compite con tus compañeros!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas07-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$15',
        tiempoEstimado: '35 minutos',
        nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: [
            '2 motores DC pequeños (3-6V, de juguete)',
            '2 LDR (fotorresistencias)',
            '2 transistores NPN (2N2222 o BC547)',
            '2 resistencias de 10kΩ (para LDR)',
            '2 resistencias de 220Ω (para motores)',
            '1 pila de 9V con conector snap',
            '1 base de cartón grueso (15x10 cm)',
            '2 ruedas (tapas de botella grandes)',
            '1 rueda loca (tapa pequeña o canica)',
            'Palitos de brocheta (para ejes)',
            'Cables jumper (15 unidades)',
            'Cinta adhesiva fuerte',
            'Silicón frío',
            'Tijeras'
          ],
          herramientas: [
            'Linterna (para probar)',
            'Destornillador pequeño',
            'Regla'
          ]
        },
        pasosArmado: [
          { numero: 1, titulo: 'Arma el chasis del robot', descripcion: 'Pega los 2 motores DC en los lados de la base de cartón (uno a la izquierda, otro a la derecha).', icono: '🛠️', tipoAccion: 'pegar', componentes: ['Motores DC', 'Base de cartón', 'Silicón'], detalle: 'Los motores deben estar alineados y mirando hacia adelante. Usa silicón para pegarlos firmemente.' },
          { numero: 2, titulo: 'Instala las ruedas', descripcion: 'Conecta una rueda (tapa de botella) a cada motor. Agrega la rueda loca (canica) en la parte frontal.', icono: '🎡', tipoAccion: 'pegar', componentes: ['Ruedas', 'Motores', 'Rueda loca'], detalle: 'Las ruedas deben girar libremente. Si están muy apretadas, el robot no se moverá.' },
          { numero: 3, titulo: 'Conecta los 2 LDR en la parte frontal', descripcion: 'Pega los 2 LDR en la parte frontal del robot, separados 5-10 cm entre sí.', icono: '👁️', tipoAccion: 'pegar', componentes: ['2 LDR', 'Parte frontal'], detalle: 'Los LDR deben mirar hacia adelante. Sepáralos bien para que detecten la dirección de la luz.' },
          { numero: 4, titulo: 'Conecta cada LDR a un transistor', descripcion: 'Conecta cada LDR con su resistencia de 10kΩ a la base de un transistor.', icono: '🔌', tipoAccion: 'conectar', componentes: ['LDR', 'Resistencia 10kΩ', 'Base transistor'], detalle: 'LDR izquierdo → transistor izquierdo. LDR derecho → transistor derecho.' },
          { numero: 5, titulo: 'Conecta cada transistor a un motor', descripcion: 'Conecta el colector de cada transistor a su motor con resistencia de 220Ω en serie.', icono: '⚡', tipoAccion: 'conectar', componentes: ['Colector', 'Motor', 'Resistencia 220Ω'], detalle: 'Transistor izquierdo → motor izquierdo. Transistor derecho → motor derecho.' },
          { numero: 6, titulo: 'Conecta todo a la pila de 9V', descripcion: 'Conecta el positivo (+) de la pila al circuito y el negativo (-) a tierra.', icono: '🔋', tipoAccion: 'conectar', componentes: ['Pila 9V', 'Circuito', 'Tierra'], detalle: 'Verifica la polaridad. Si conectas al revés, los motores girarán al revés.' },
          { numero: 7, titulo: 'Prueba el robot en la oscuridad', descripcion: 'Apaga la luz del aula. Usa la linterna: ¿el robot se mueve hacia la luz?', icono: '🔦', tipoAccion: 'probar', componentes: ['Linterna', 'Robot', 'Aula oscura'], detalle: 'Si no se mueve, verifica: 1) ¿La pila tiene carga? 2) ¿Los LDR están bien conectados? 3) ¿Los motores giran?' },
          { numero: 8, titulo: 'Ajusta la posición de los LDR', descripcion: 'Si el robot no sigue bien la luz, ajusta la posición o separación de los LDR.', icono: '🎯', tipoAccion: 'probar', componentes: ['LDR', 'Posición'], detalle: 'Más separados = detecta mejor la dirección. Menos separados = responde más rápido.' }
        ],
        guiaMontaje: {
          titulo: 'Consejos para que el robot siga bien la luz',
          pasos: [
            'Los LDR deben estar SEPARADOS (5-10 cm) para detectar la dirección.',
            'Si el robot gira en círculos, un LDR está recibiendo más luz que el otro.',
            'Los motores deben girar en la MISMA dirección para que el robot avance recto.',
            'Prueba en un lugar oscuro para que el robot detecte mejor la linterna.',
            'Si el robot no se mueve, verifica que la pila tenga carga.',
            'Puedes usar cinta adhesiva en las ruedas para mejor tracción.'
          ]
        },
        sugerencias: 'Si quieres que el robot HUYA de la luz en vez de seguirla, invierte la conexión de los LDR (el que iba a la base del transistor, ahora va a tierra, y viceversa).'
      }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_07 = robotica_bas_07;