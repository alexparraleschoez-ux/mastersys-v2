// ============================================================
// 🤖 ROBÓTICA — 4to EGB (bas-04) — Formato MIXTO
// Teoría académica + Proyecto práctico
// 2 proyectos por trimestre (6 al año)
// Edad: 9-10 años
// ============================================================

export const robotica_bas_04 = {
  nivel: 'bas-04',
  modulo: 'robotica',
  etiqueta: '4to EGB',
  proyectos: [

    // ==================== TRIMESTRE 1 ====================
    {
      id: 'rob-bas04-t1-p1',
      titulo: 'Circuitos en serie y paralelo',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.4.1.1',
      tiempoMin: 45,
      objetivo: 'Construir circuitos eléctricos en serie y paralelo, comprendiendo cómo fluye la corriente en cada configuración.',

      introduccion: `La electricidad necesita un camino cerrado para circular. Cuando conectamos varios componentes (como LEDs o motores), podemos hacerlo de dos formas: en SERIE (uno detrás de otro) o en PARALELO (cada uno con su propio camino). Hoy descubrirás la diferencia construyendo ambos circuitos.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Las luces de Navidad antiguas estaban en SERIE: si una se quemaba, ¡todas se apagaban! Las modernas están en PARALELO: si una falla, las demás siguen encendidas.'
      },
      paraQueSirve: `• Diferenciar circuitos en serie y paralelo.
• Entender por qué las casas usan circuitos en paralelo.
• Diagnosticar fallas eléctricas simples.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 Circuito en Serie',
            contenido: `<p>Los componentes se conectan <strong>uno después del otro</strong>, formando un solo camino para la electricidad.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ventaja:</strong> Simple de construir.</li>
                <li><strong>Desventaja:</strong> Si un componente falla, todo el circuito se detiene.</li>
                <li><strong>Ejemplo:</strong> Luces de Navidad antiguas, linternas simples.</li>
              </ul>`
          },
          {
            titulo: '1.2 Circuito en Paralelo',
            contenido: `<p>Cada componente tiene <strong>su propio camino</strong> independiente desde la pila.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ventaja:</strong> Si un componente falla, los demás siguen funcionando.</li>
                <li><strong>Desventaja:</strong> Consume más energía de la pila.</li>
                <li><strong>Ejemplo:</strong> Instalaciones eléctricas de casas, autos, computadoras.</li>
              </ul>`
          },
          {
            titulo: '1.3 Comparación Práctica',
            contenido: `<p>En un circuito en SERIE, los LEDs se ven más tenues porque comparten la energía. En PARALELO, cada LED recibe toda la energía de la pila y brilla con más fuerza.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Serie: un solo camino', explicacion: 'La electricidad pasa por todos los componentes en orden.' },
        { titulo: 'Paralelo: múltiples caminos', explicacion: 'Cada componente tiene su propia ruta independiente.' },
        { titulo: 'Brillo diferente', explicacion: 'En serie los LEDs brillan menos; en paralelo brillan más.' },
        { titulo: 'Fallas distintas', explicacion: 'Serie: un fallo apaga todo. Paralelo: los demás siguen.' },
        { titulo: 'Consumo de energía', explicacion: 'Paralelo gasta más batería que serie.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Serie: fácil de construir', explicacion: 'Pocos cables, ideal para proyectos simples.' },
          { titulo: 'Paralelo: más confiable', explicacion: 'Un fallo no afecta a los demás componentes.' },
          { titulo: 'Paralelo: brillo uniforme', explicacion: 'Todos los LEDs brillan con la misma intensidad.' },
          { titulo: 'Paralelo: independiente', explicacion: 'Puedes encender/apagar cada componente por separado.' }
        ],
        desventajas: [
          { titulo: 'Serie: todo o nada', explicacion: 'Un componente roto apaga todo el circuito.' },
          { titulo: 'Serie: brillo reducido', explicacion: 'Más componentes = menos brillo en cada uno.' },
          { titulo: 'Paralelo: más cables', explicacion: 'Requiere más conexiones y planificación.' },
          { titulo: 'Paralelo: gasta más batería', explicacion: 'La pila se agota más rápido.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Serie vs Paralelo',
        columnas: ['Característica', 'Circuito en Serie', 'Circuito en Paralelo'],
        filas: [
          ['Caminos de corriente', 'Uno solo', 'Varios independientes'],
          ['Si un LED se quema', 'Todos se apagan', 'Los demás siguen'],
          ['Brillo de los LEDs', 'Más tenue', 'Más brillante'],
          ['Consumo de batería', 'Menor', 'Mayor'],
          ['Uso común', 'Luces navideñas antiguas', 'Casas, autos, PCs']
        ]
      },
      videos: [
        { titulo: 'Circuitos en Serie y Paralelo Explicados', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Experimento: Serie vs Paralelo con LEDs', url: 'https://www.youtube.com/watch?v=rw41W8crZ_Y', duracion: '10:18' },
        { titulo: 'Cómo Funciona la Electricidad en Casa', url: 'https://www.youtube.com/watch?v=6DcGWI7Z3XE', duracion: '07:12' },
        { titulo: 'Luces de Navidad: ¿Serie o Paralelo?', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['2 pilas AA con portapilas', '4 LEDs rojos', '8 cables con cocodrilo (4 rojos, 4 negros)', 'Cartulina para base', 'Cinta adhesiva', 'Marcador para etiquetar'],
      diseno: 'assets/img/robotica/bas-04/p1-circuitos-serie-paralelo.png',
      vistaDocente: {
        preparacion: [
          'Armar 2 circuitos modelo (uno en serie, otro en paralelo) para mostrar.',
          'Verificar que todos los LEDs funcionen antes de clase.',
          'Pre-cortar cables de 15 cm para agilizar.',
          'Imprimir diagramas de conexión para cada mesa.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra las luces de Navidad antiguas (video). Pregunta: ¿por qué si una se quema, todas se apagan?',
          '⏱️ 10 min · Explica la diferencia entre serie (un camino) y paralelo (varios caminos) con analogía de carreteras.',
          '⏱️ 15 min · Los niños arman el circuito en SERIE con 2 LEDs. Observan el brillo.',
          '⏱️ 10 min · Arman el circuito en PARALELO con 2 LEDs. Comparan el brillo.',
          '⏱️ 5 min · Cierre: ¿por qué las casas usan paralelo? Discusión grupal.'
        ],
        erroresComunes: [
          '❌ LED al revés: la pata larga va al +. Si no enciende, gíralo.',
          '❌ Cables flojos: no hacen contacto. Asegurar que los cocodrilos muerdan bien el metal.',
          '❌ Confundir los circuitos: etiquetar cada base con "SERIE" o "PARALELO".'
        ],
        evaluacion: 'Rúbrica: arma ambos circuitos (3 pts), explica la diferencia (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Circuitos en serie y paralelo: descubre cómo fluye la electricidad.',
        diseno: 'assets/img/robotica/bas-04/p1-circuitos-serie-paralelo.png',
        materiales: ['2 pilas AA', '4 LEDs', '8 cables con cocodrilo', 'Cartulina', 'Cinta'],
        pasos: [
          'Arma el circuito en SERIE: pila → LED1 → LED2 → pila.',
          'Observa el brillo de los LEDs.',
          'Arma el circuito en PARALELO: cada LED con su propio camino a la pila.',
          'Compara: ¿cuál brilla más? ¿Por qué?'
        ],
        mision: 'Construye ambos circuitos y explica a tu compañero por qué las casas usan paralelo.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas04-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas04-t1-p2',
      titulo: 'Electroimán casero',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.4.1.2',
      tiempoMin: 45,
      objetivo: 'Construir un electroimán simple y comprender cómo la electricidad genera magnetismo.',

      introduccion: `¿Sabías que la electricidad puede crear imanes? Cuando la corriente eléctrica pasa por un cable enrollado, genera un campo magnético. Esto se llama ELECTROIMÁN y se usa en grúas de chatarra, timbres y hasta en los trenes bala de Japón.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El electroimán más grande del mundo está en el CERN (Suiza) y pesa 10,000 toneladas. Se usa para acelerar partículas a la velocidad de la luz.'
      },
      paraQueSirve: `• Entender la relación entre electricidad y magnetismo.
• Construir un electroimán funcional.
• Conocer aplicaciones reales (grúas, timbres, trenes).`,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 ¿Qué es un Electroimán?',
            contenido: `<p>Un electroimán es un imán que <strong>solo funciona cuando pasa corriente eléctrica</strong> por un cable enrollado alrededor de un núcleo de hierro.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Núcleo:</strong> Clavo de hierro (el imán se forma aquí).</li>
                <li><strong>Bobina:</strong> Cable de cobre enrollado muchas vueltas.</li>
                <li><strong>Corriente:</strong> Pila que hace circular la electricidad.</li>
              </ul>`
          },
          {
            titulo: '2.2 Cómo Funciona',
            contenido: `<p>Cuando la electricidad circula por el cable enrollado, crea un campo magnético alrededor del clavo. El clavo se "imanta" y puede atraer objetos metálicos pequeños (clips, alfileres).</p>
              <p><strong>Regla:</strong> Más vueltas de cable = imán más fuerte.</p>`
          },
          {
            titulo: '2.3 Aplicaciones Reales',
            contenido: `<p>Los electroimanes están en todas partes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Grúas de chatarra:</strong> Levantan autos y los sueltan al cortar la corriente.</li>
                <li><strong>Timbres:</strong> El electroimán golpea la campana.</li>
                <li><strong>Trenes bala:</strong> Flotan sobre rieles magnéticos (levitación).</li>
                <li><strong>Parlantes:</strong> Convierten electricidad en sonido usando electroimanes.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Temporal', explicacion: 'Solo es imán cuando pasa corriente.' },
        { titulo: 'Controlable', explicacion: 'Se puede encender/apagar con un interruptor.' },
        { titulo: 'Ajustable', explicacion: 'Más vueltas o más corriente = más fuerza.' },
        { titulo: 'Reversible', explicacion: 'Cambiar la polaridad de la pila invierte los polos.' },
        { titulo: 'Calienta', explicacion: 'El cable se calienta con uso prolongado.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Se puede apagar', explicacion: 'A diferencia de un imán permanente.' },
          { titulo: 'Fuerza ajustable', explicacion: 'Más vueltas = más potencia.' },
          { titulo: 'Versátil', explicacion: 'Se usa en grúas, timbres, motores, parlantes.' },
          { titulo: 'Económico', explicacion: 'Materiales baratos (clavo, cable, pila).' }
        ],
        desventajas: [
          { titulo: 'Requiere energía', explicacion: 'Necesita pila o fuente eléctrica.' },
          { titulo: 'Se calienta', explicacion: 'Uso prolongado calienta el cable.' },
          { titulo: 'Fuerza limitada', explicacion: 'No levanta objetos muy pesados.' },
          { titulo: 'Depende del núcleo', explicacion: 'Solo funciona con materiales ferromagnéticos (hierro).' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Imán Permanente vs Electroimán',
        columnas: ['Característica', 'Imán Permanente', 'Electroimán'],
        filas: [
          ['Duración', 'Siempre es imán', 'Solo con corriente'],
          ['Fuerza', 'Fija', 'Ajustable'],
          ['Encender/Apagar', 'No se puede', 'Sí, con interruptor'],
          ['Ejemplo', 'Imán de nevera', 'Grúa de chatarra'],
          ['Costo', 'Bajo', 'Medio (necesita energía)']
        ]
      },
      videos: [
        { titulo: 'Cómo Hacer un Electroimán Casero', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Electroimanes Explicados para Niños', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Grúas de Chatarra con Electroimán', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Trenes de Levitación Magnética', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 clavo de hierro grande (10 cm)', '1 metro de cable de cobre delgado (esmaltado o con aislante)', '1 pila AA con portapilas', 'Cinta aislante', 'Clips o alfileres para probar', 'Lijas (para pelar el cable)'],
      diseno: 'assets/img/robotica/bas-04/p2-electroiman.png',
      vistaDocente: {
        preparacion: [
          'Probar el electroimán antes de clase (verificar que levante al menos 3 clips).',
          'Pelar 2 cm de aislante en cada extremo del cable.',
          'Tener clips/alfileres en recipientes pequeños para cada mesa.',
          'Preparar video de grúas de chatarra para motivar.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de grúa de chatarra levantando autos. Pregunta: ¿cómo lo hace?',
          '⏱️ 10 min · Explica: electricidad + cable enrollado + clavo = electroimán.',
          '⏱️ 20 min · Los niños enrollan el cable alrededor del clavo (50 vueltas mínimo). Conectan a la pila.',
          '⏱️ 10 min · Prueba: acercan clips. ¿Cuántos levanta? Experimentan con más/menos vueltas.'
        ],
        erroresComunes: [
          '❌ Cable sin pelar en los extremos: no hace contacto con la pila.',
          '❌ Pocas vueltas (menos de 30): el imán es muy débil.',
          '❌ Clavo de aluminio o plástico: no funciona. Debe ser de HIERRO.',
          '❌ Tocar el cable mucho tiempo: se calienta. Usar intervalos cortos.'
        ],
        evaluacion: 'Rúbrica: el electroimán levanta al menos 3 clips (3 pts), explica cómo funciona (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Electroimán casero: convierto un clavo en imán con electricidad.',
        diseno: 'assets/img/robotica/bas-04/p2-electroiman.png',
        materiales: ['Clavo de hierro', 'Cable de cobre', 'Pila AA', 'Cinta aislante', 'Clips'],
        pasos: [
          'Enrolla el cable alrededor del clavo (50 vueltas, bien juntas).',
          'Pela 2 cm de aislante en cada extremo del cable.',
          'Conecta un extremo al + de la pila y el otro al -.',
          'Acerca clips al clavo: ¡se vuelven imán!'
        ],
        mision: 'Haz que tu electroimán levante la mayor cantidad de clips posible. ¡Prueba con más vueltas!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas04-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 2 ====================
    {
      id: 'rob-bas04-t2-p3',
      titulo: 'Programación con Scratch: animaciones',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.4.2.1',
      tiempoMin: 45,
      objetivo: 'Crear una animación simple en Scratch usando bloques de movimiento, apariencia y sonido.',

      introduccion: `Scratch es un lenguaje de programación visual creado por el MIT para que niños como tú aprendan a programar creando juegos, historias y animaciones. Hoy harás que un personaje se mueva, hable y haga sonidos.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Scratch fue creado en 2007 por el MIT (Instituto Tecnológico de Massachusetts) y hoy tiene más de 100 millones de proyectos creados por niños en todo el mundo.'
      },
      paraQueSirve: `• Iniciarse en la programación de forma visual.
• Crear animaciones y juegos simples.
• Desarrollar pensamiento lógico y creativo.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Qué es Scratch?',
            contenido: `<p>Scratch es una plataforma donde programas arrastrando <strong>bloques de colores</strong> como piezas de rompecabezas. Cada bloque da una orden al personaje (llamado "sprite").</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Bloques azules:</strong> Movimiento (avanzar, girar, ir a x,y).</li>
                <li><strong>Bloques morados:</strong> Apariencia (decir, cambiar disfraz, tamaño).</li>
                <li><strong>Bloques rosados:</strong> Sonido (tocar sonido, cambiar volumen).</li>
                <li><strong>Bloques amarillos:</strong> Control (repetir, si...entonces).</li>
              </ul>`
          },
          {
            titulo: '3.2 Mi Primera Animación',
            contenido: `<p>Vamos a crear una animación donde el personaje:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Aparece en el centro.</li>
                <li>Se mueve 10 pasos.</li>
                <li>Dice "¡Hola!" por 2 segundos.</li>
                <li>Toca un sonido.</li>
                <li>Vuelve al inicio y repite.</li>
              </ol>`
          },
          {
            titulo: '3.3 Eventos y Bucles',
            contenido: `<p>Los <strong>eventos</strong> son señales que inician el programa (ej: "al hacer clic en bandera verde"). Los <strong>bucles</strong> repiten acciones (ej: "repetir 10 veces").</p>
              <p>Combinando eventos + bloques + bucles, puedes crear animaciones complejas.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Visual (bloques de colores)', explicacion: 'No hay que escribir código, solo arrastrar.' },
        { titulo: 'Gratuito y online', explicacion: 'Funciona en cualquier navegador sin instalar nada.' },
        { titulo: 'Comunidad global', explicacion: 'Millones de proyectos compartidos.' },
        { titulo: 'Multimedia', explicacion: 'Puedes usar imágenes, sonidos y videos.' },
        { titulo: 'Ideal para principiantes', explicacion: 'Diseñado para niños de 8-16 años.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Fácil de aprender', explicacion: 'Los bloques encajan como rompecabezas.' },
          { titulo: 'Creativo', explicacion: 'Puedes hacer juegos, historias, animaciones.' },
          { titulo: 'Colaborativo', explicacion: 'Compartes proyectos con otros niños.' },
          { titulo: 'Desarrolla lógica', explicacion: 'Piensas en secuencias y condiciones.' }
        ],
        desventajas: [
          { titulo: 'Limitado para proyectos grandes', explicacion: 'No sirve para apps profesionales.' },
          { titulo: 'Requiere internet', explicacion: 'La versión online necesita conexión.' },
          { titulo: 'Puede ser lento', explicacion: 'Proyectos muy complejos se ejecutan lento.' },
          { titulo: 'No enseña sintaxis', explicacion: 'No prepara para lenguajes como Python.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Scratch vs Python',
        columnas: ['Característica', 'Scratch', 'Python'],
        filas: [
          ['Tipo', 'Visual (bloques)', 'Textual (código)'],
          ['Edad recomendada', '8-16 años', '12+ años'],
          ['Facilidad', 'Muy fácil', 'Requiere aprendizaje'],
          ['Uso', 'Educativo, juegos simples', 'Profesional, IA, web'],
          ['Instalación', 'Ninguna (online)', 'Requiere instalar']
        ]
      },
      videos: [
        { titulo: 'Scratch para Principiantes: Mi Primer Proyecto', url: 'https://www.youtube.com/watch?v=fsuroRYmagw', duracion: '08:37' },
        { titulo: 'Cómo Hacer una Animación en Scratch', url: 'https://www.youtube.com/watch?v=GlneC5eA-ZA', duracion: '06:01' },
        { titulo: 'Bloques de Movimiento y Apariencia', url: 'https://www.youtube.com/watch?v=4fvxluVqmMw', duracion: '10:20' },
        { titulo: 'Eventos y Bucles en Scratch', url: 'https://www.youtube.com/watch?v=eVxFqq_3IQg', duracion: '09:42' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a scratch.mit.edu', 'Proyector para demostración', 'Cuenta gratuita en Scratch (opcional)'],
      diseno: 'assets/img/robotica/bas-04/p3-scratch-animacion.png',
      simuladorExterno: 'https://scratch.mit.edu/projects/editor/',
      vistaDocente: {
        preparacion: [
          'Crear cuenta docente en scratch.mit.edu y probar el editor.',
          'Preparar un proyecto ejemplo (animación simple) para mostrar.',
          'Verificar que todas las tablets/PC tengan internet.',
          'Imprimir guía rápida de bloques para cada estudiante.'
        ],
        pasos: [
          '⏱️ 5 min · Abre scratch.mit.edu en el proyector. Muestra el personaje (gato) y los bloques.',
          '⏱️ 10 min · Explica: bloques azules = movimiento, morados = apariencia, rosados = sonido.',
          '⏱️ 20 min · Los niños crean su animación: [al hacer clic en bandera] → [mover 10 pasos] → [decir "¡Hola!"] → [tocar sonido].',
          '⏱️ 10 min · Agregan un bucle: [repetir 10 veces] para que la animación se repita.'
        ],
        erroresComunes: [
          '❌ Olvidar el bloque "al hacer clic en bandera verde": el programa no inicia.',
          '❌ Bloques desconectados: deben encajar como rompecabezas.',
          '❌ No guardar el proyecto: se pierde al cerrar el navegador.'
        ],
        evaluacion: 'Rúbrica: la animación se ejecuta (3 pts), usa al menos 3 tipos de bloques (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Animación en Scratch: hago que mi personaje se mueva y hable.',
        diseno: 'assets/img/robotica/bas-04/p3-scratch-animacion.png',
        materiales: ['Tablet/PC', 'scratch.mit.edu', 'Guía de bloques'],
        pasos: [
          'Abre scratch.mit.edu y haz clic en "Crear".',
          'Arrastra el bloque "al hacer clic en bandera verde".',
          'Agrega: mover 10 pasos, decir "¡Hola!" por 2 segundos.',
          'Presiona la bandera verde y mira tu animación.'
        ],
        mision: 'Crea una animación donde tu personaje baile y diga tu nombre. ¡Compártela con la clase!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas04-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas04-t2-p4',
      titulo: 'Sensor de distancia ultrasónico',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.4.2.2',
      tiempoMin: 45,
      objetivo: 'Conocer cómo funciona un sensor ultrasónico y construir un medidor de distancia simple.',

      introduccion: `Los murciélagos y delfines usan el ultrasonido para "ver" en la oscuridad: emiten un sonido y miden cuánto tarda en rebotar. Los robots hacen lo mismo con sensores ultrasónicos. Hoy aprenderás cómo funcionan y construirás uno.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Los autos modernos tienen sensores ultrasónicos en el parachoques para estacionarse. ¡Pitan más rápido cuando estás cerca del objeto!'
      },
      paraQueSirve: `• Entender cómo los robots miden distancias.
• Conocer aplicaciones del ultrasonido (ecografías, sonar).
• Construir un medidor de distancia simple.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 ¿Qué es el Ultrasonido?',
            contenido: `<p>El ultrasonido es un <strong>sonido que los humanos no podemos escuchar</strong> (frecuencia mayor a 20,000 Hz). Los murciélagos, delfines y algunos perros sí lo escuchan.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Aplicaciones médicas:</strong> Ecografías para ver bebés en el vientre.</li>
                <li><strong>Aplicaciones industriales:</strong> Detectar grietas en metales.</li>
                <li><strong>Aplicaciones robóticas:</strong> Medir distancias, evitar obstáculos.</li>
              </ul>`
          },
          {
            titulo: '4.2 Sensor Ultrasónico HC-SR04',
            contenido: `<p>Es el sensor más usado en robótica educativa. Tiene 2 "ojos":</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Emisor:</strong> Envía un sonido ultrasónico.</li>
                <li><strong>Receptor:</strong> Escucha el eco (rebote).</li>
              </ul>
              <p><strong>Fórmula:</strong> Distancia = (Tiempo × Velocidad del sonido) ÷ 2</p>`
          },
          {
            titulo: '4.3 Medidor de Distancia Casero',
            contenido: `<p>Podemos simular un sensor ultrasónico con un cronómetro y una pared:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Para frente a una pared a 2 metros.</li>
                <li>Da una palmada fuerte y cronometra el eco.</li>
                <li>El sonido viaja a 343 m/s. Calcula: distancia = (tiempo × 343) ÷ 2.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'No invasivo', explicacion: 'No necesita tocar el objeto para medir.' },
        { titulo: 'Preciso', explicacion: 'Mide con error de ±3 mm.' },
        { titulo: 'Rango limitado', explicacion: 'Funciona entre 2 cm y 4 metros.' },
        { titulo: 'Afectado por temperatura', explicacion: 'El sonido viaja más rápido en aire caliente.' },
        { titulo: 'No funciona en vacío', explicacion: 'El sonido necesita un medio (aire, agua).' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Sin contacto físico', explicacion: 'No daña el objeto medido.' },
          { titulo: 'Funciona en oscuridad', explicacion: 'No necesita luz.' },
          { titulo: 'Económico', explicacion: 'El sensor HC-SR04 cuesta menos de $2.' },
          { titulo: 'Fácil de usar', explicacion: 'Solo 4 pines: VCC, GND, Trigger, Echo.' }
        ],
        desventajas: [
          { titulo: 'Rango limitado', explicacion: 'No mide más de 4 metros.' },
          { titulo: 'Afectado por superficies blandas', explicacion: 'La tela absorbe el sonido.' },
          { titulo: 'Interferencias', explicacion: 'Otros ultrasonidos pueden confundirlo.' },
          { titulo: 'Ángulo estrecho', explicacion: 'Solo mide en línea recta (15°).' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Sensores de Distancia',
        columnas: ['Sensor', 'Rango', 'Precisión', 'Uso Común'],
        filas: [
          ['Ultrasónico', '2 cm - 4 m', '±3 mm', 'Robots, autos'],
          ['Infrarrojo', '10 cm - 80 cm', '±1 cm', 'Detectar obstáculos'],
          ['Láser', 'Hasta 100 m', '±1 mm', 'Topografía, construcción'],
          ['Radar', 'Hasta km', 'Variable', 'Aviones, barcos']
        ]
      },
      videos: [
        { titulo: 'Cómo Funciona el Sensor Ultrasónico', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Medir Distancia con Ultrasonido', url: 'https://www.youtube.com/watch?v=rw41W8crZ_Y', duracion: '10:18' },
        { titulo: 'Murciélagos y Ecolocalización', url: 'https://www.youtube.com/watch?v=6DcGWI7Z3XE', duracion: '07:12' },
        { titulo: 'Sensores en Autos: Estacionamiento', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 sensor ultrasónico HC-SR04 (opcional)', '1 Arduino Nano o micro:bit (opcional)', 'Cables jumper', 'Cronómetro (celular)', 'Cinta métrica', 'Pared o superficie plana'],
      diseno: 'assets/img/robotica/bas-04/p4-sensor-ultrasonico.png',
      vistaDocente: {
        preparacion: [
          'Tener 2-3 sensores ultrasónicos HC-SR04 para demostración.',
          'Pre-cargar código de prueba en Arduino/micro:bit.',
          'Preparar cinta métrica y cronómetro para actividad sin sensor.',
          'Imprimir tabla de cálculo de distancia.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra un murciélago (video). Pregunta: ¿cómo "ve" en la oscuridad?',
          '⏱️ 10 min · Explica: emite sonido → rebota → mide tiempo → calcula distancia.',
          '⏱️ 15 min · Actividad sin sensor: palmada + cronómetro + cálculo.',
          '⏱️ 15 min · Demostración con sensor real: mide distancia a diferentes objetos.'
        ],
        erroresComunes: [
          '❌ Sensor mal conectado: los 4 pines tienen orden específico.',
          '❌ Superficie blanda (tela, espuma): absorbe el sonido, no hay eco.',
          '❌ Medir en ángulo: el sensor debe apuntar directo al objeto.'
        ],
        evaluacion: 'Rúbrica: explica cómo funciona (3 pts), realiza medición correcta (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Sensor ultrasónico: mido distancias como un murciélago.',
        diseno: 'assets/img/robotica/bas-04/p4-sensor-ultrasonico.png',
        materiales: ['Sensor ultrasónico (demo)', 'Cronómetro', 'Cinta métrica', 'Pared'],
        pasos: [
          'Para frente a la pared a 2 metros.',
          'Da una palmada fuerte y activa el cronómetro.',
          'Escucha el eco y detén el cronómetro.',
          'Calcula: distancia = (tiempo × 343) ÷ 2.'
        ],
        mision: 'Mide la distancia a 3 objetos diferentes usando el método del eco. ¡Compara con la cinta métrica!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas04-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 3 ====================
    {
      id: 'rob-bas04-t3-p5',
      titulo: 'Robot seguidor de línea',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.4.3.1',
      tiempoMin: 45,
      objetivo: 'Construir y programar un robot que siga una línea negra en el piso usando sensores de luz.',

      introduccion: `Los robots seguidores de línea se usan en fábricas para transportar materiales sin choques. Hoy construirás uno con cartón, motores y sensores de luz que seguirá una pista negra.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Los robots seguidores de línea compiten en torneos mundiales. ¡El récord de velocidad es de 3.5 metros por segundo (12.6 km/h)!'
      },
      paraQueSirve: `• Integrar sensores, actuadores y programación.
• Construir un robot funcional completo.
• Participar en competencias de robótica.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 ¿Cómo Funciona un Seguidor de Línea?',
            contenido: `<p>El robot tiene 2 sensores de luz en la parte frontal:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Superficie blanca:</strong> Refleja mucha luz → sensor detecta "blanco".</li>
                <li><strong>Línea negra:</strong> Absorbe luz → sensor detecta "negro".</li>
              </ul>
              <p><strong>Lógica:</strong> Si sensor izquierdo ve negro → gira derecha. Si sensor derecho ve negro → gira izquierda. Si ambos ven blanco → avanza recto.</p>`
          },
          {
            titulo: '5.2 Construcción del Chasis',
            contenido: `<p>Materiales del chasis:</p>
              <ul style="padding-left: 1.5rem;">
                <li>Base de cartón (15x10 cm).</li>
                <li>2 motores DC con ruedas.</li>
                <li>1 rueda loca frontal (para equilibrio).</li>
                <li>Portapilas y batería 9V.</li>
              </ul>`
          },
          {
            titulo: '5.3 Programación',
            contenido: `<p>Algoritmo básico:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Leer sensor izquierdo y derecho.</li>
                <li>Si ambos ven blanco → avanzar.</li>
                <li>Si izquierdo ve negro → girar derecha.</li>
                <li>Si derecho ve negro → girar izquierda.</li>
                <li>Repetir desde paso 1.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Autónomo', explicacion: 'No necesita control remoto.' },
        { titulo: 'Preciso', explicacion: 'Sigue la línea con error de ±1 cm.' },
        { titulo: 'Rápido', explicacion: 'Puede alcanzar 12 km/h en competencias.' },
        { titulo: 'Simple', explicacion: 'Solo 2 sensores y 2 motores.' },
        { titulo: 'Económico', explicacion: 'Costo total menos de $20.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'No necesita GPS', explicacion: 'Funciona en interiores sin señal.' },
          { titulo: 'Bajo costo', explicacion: 'Materiales accesibles.' },
          { titulo: 'Fácil de programar', explicacion: 'Algoritmo simple.' },
          { titulo: 'Aplicaciones reales', explicacion: 'Fábricas, almacenes, hospitales.' }
        ],
        desventajas: [
          { titulo: 'Requiere línea visible', explicacion: 'No funciona en superficies irregulares.' },
          { titulo: 'Velocidad limitada', explicacion: 'Muy rápido = se sale de la línea.' },
          { titulo: 'No evita obstáculos', explicacion: 'Necesita sensores adicionales.' },
          { titulo: 'Calibración necesaria', explicacion: 'Los sensores deben ajustarse.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Navegación Robótica',
        columnas: ['Método', 'Ventaja', 'Desventaja', 'Uso'],
        filas: [
          ['Seguidor de línea', 'Simple, barato', 'Requiere pista', 'Fábricas'],
          ['GPS', 'Global, preciso', 'No funciona en interiores', 'Autos, drones'],
          ['Visión artificial', 'Flexible, inteligente', 'Costoso, complejo', 'Robots avanzados'],
          ['Láser (LIDAR)', 'Muy preciso', 'Muy costoso', 'Aspiradoras robot']
        ]
      },
      videos: [
        { titulo: 'Robot Seguidor de Línea: Construcción', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Programación de Seguidor de Línea', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Competencias de Robótica Seguidor', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Sensores de Luz en Robótica', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 chasis de cartón (15x10 cm)', '2 motores DC con ruedas', '1 rueda loca frontal', '2 sensores de luz (LDR)', '1 Arduino Nano o micro:bit', 'Pila 9V con conector', 'Cables jumper', 'Cinta negra aislante', 'Cinta adhesiva'],
      diseno: 'assets/img/robotica/bas-04/p5-robot-seguidor.png',
      vistaDocente: {
        preparacion: [
          'Armar un robot modelo funcional para demostrar.',
          'Crear pista de cinta negra en el piso (círculo de 2 metros de diámetro).',
          'Pre-cargar código base en Arduino/micro:bit.',
          'Tener sensores LDR de repuesto y pilas extra.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra el robot modelo siguiendo la pista. Pregunta: ¿cómo sabe dónde está la línea?',
          '⏱️ 10 min · Explica: sensores de luz detectan blanco (refleja) vs negro (absorbe).',
          '⏱️ 20 min · Construcción: arman chasis, instalan motores, conectan sensores en la parte frontal.',
          '⏱️ 10 min · Prueba en la pista: ajustan sensibilidad de sensores hasta que siga bien.'
        ],
        erroresComunes: [
          '❌ Sensores muy altos: no detectan la línea. Poner a 1 cm del piso.',
          '❌ Pista muy delgada: los sensores no la ven. Cinta de mínimo 3 cm.',
          '❌ Motores con distinta velocidad: el robot se desvía. Ajustar en código.',
          '❌ Luz ambiental muy fuerte: afecta los sensores. Usar en interior.'
        ],
        evaluacion: 'Rúbrica: el robot sigue la línea (3 pts), completa una vuelta (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Robot seguidor de línea: mi robot sigue una pista negra solo.',
        diseno: 'assets/img/robotica/bas-04/p5-robot-seguidor.png',
        materiales: ['Chasis cartón', '2 motores', 'Rueda loca', '2 sensores LDR', 'Arduino', 'Pila 9V', 'Cinta negra'],
        pasos: [
          'Arma el chasis con cartón y pega los motores.',
          'Instala los sensores LDR en la parte frontal (apuntando al piso).',
          'Conecta todo al Arduino y carga el código.',
          'Pon el robot en la pista y ¡que siga la línea!'
        ],
        mision: 'Haz que tu robot complete una vuelta entera sin salirse de la línea. ¡Ajusta los sensores si se pierde!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas04-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas04-t3-p6',
      titulo: 'Proyecto integrador: robot que limpia',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.4.3.2',
      tiempoMin: 45,
      objetivo: 'Diseñar y construir un robot simulado que "limpie" un área usando los conocimientos del año.',

      introduccion: `Las aspiradoras robot (como Roomba) usan sensores, motores y programación para limpiar casas solas. Hoy diseñarás tu propio robot limpiador usando todo lo aprendido.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'La primera aspiradora robot se inventó en 1996 (Electrolux Trilobite). Hoy, más de 30 millones de hogares tienen una.'
      },
      paraQueSirve: `• Integrar todos los conocimientos del año.
• Diseñar un robot con propósito real.
• Trabajar en equipo resolviendo problemas.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 Diseño del Robot',
            contenido: `<p>Tu robot debe:</p>
              <ul style="padding-left: 1.5rem;">
                <li>Moverse por un área (motores + ruedas).</li>
                <li>Detectar obstáculos (sensor ultrasónico o de tacto).</li>
                <li>"Limpiar" (cepillo o mecanismo simulado).</li>
                <li>No caerse de la mesa (sensor de borde).</li>
              </ul>`
          },
          {
            titulo: '6.2 Componentes Necesarios',
            contenido: `<p>Lista de componentes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Chasis:</strong> Cartón o plástico reciclado.</li>
                <li><strong>Motores:</strong> 2 motores DC para ruedas.</li>
                <li><strong>Sensor frontal:</strong> Ultrasónico o botón de tacto.</li>
                <li><strong>Sensor de borde:</strong> Infrarrojo apuntando al piso.</li>
                <li><strong>Cepillo:</strong> Escobilla pequeña giratoria.</li>
                <li><strong>Batería:</strong> Pila 9V.</li>
              </ul>`
          },
          {
            titulo: '6.3 Programación',
            contenido: `<p>Algoritmo del robot limpiador:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Avanzar en línea recta.</li>
                <li>Si sensor frontal detecta obstáculo → girar 90°.</li>
                <li>Si sensor de borde detecta vacío → retroceder y girar.</li>
                <li>Repetir durante 5 minutos.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Autónomo', explicacion: 'Funciona sin control humano.' },
        { titulo: 'Inteligente', explicacion: 'Toma decisiones basado en sensores.' },
        { titulo: 'Seguro', explicacion: 'No se cae de la mesa.' },
        { titulo: 'Eficiente', explicacion: 'Cubre toda el área.' },
        { titulo: 'Reciclable', explicacion: 'Usa materiales reutilizados.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Ahorra tiempo', explicacion: 'Limpia mientras haces otras cosas.' },
          { titulo: 'Llega a lugares difíciles', explicacion: 'Debajo de camas, sofás.' },
          { titulo: 'Programable', explicacion: 'Puedes schedulear la limpieza.' },
          { titulo: 'Ecológico', explicacion: 'Usa materiales reciclados.' }
        ],
        desventajas: [
          { titulo: 'Complejo de construir', explicacion: 'Requiere varios componentes.' },
          { titulo: 'Costo moderado', explicacion: 'Motores y sensores cuestan dinero.' },
          { titulo: 'Mantenimiento', explicacion: 'Cepillos se desgastan.' },
          { titulo: 'Limitado', explicacion: 'No limpia como una aspiradora real.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Mi Robot vs Roomba Comercial',
        columnas: ['Característica', 'Mi Robot', 'Roomba'],
        filas: [
          ['Costo', '$10-20 (reciclado)', '$300-800'],
          ['Sensores', '1-2 básicos', '10+ avanzados'],
          ['Programación', 'Bloques visuales', 'App inteligente'],
          ['Autonomía', '5 minutos', '2 horas'],
          ['Función', 'Simula limpiar', 'Limpia de verdad']
        ]
      },
      videos: [
        { titulo: 'Cómo Funciona una Aspiradora Robot', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Construye Tu Propio Robot Limpiador', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Sensores para Robots: Guía Completa', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Programación de Robots Autónomos', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['Cartón reciclado (chasis)', '2 motores DC con ruedas', '1 sensor ultrasónico o de tacto', '1 sensor infrarrojo (borde)', '1 cepillo pequeño', 'Pila 9V con conector', 'Cables jumper', 'Cinta adhesiva', 'Tijeras'],
      diseno: 'assets/img/robotica/bas-04/p6-robot-limpiador.png',
      vistaDocente: {
        preparacion: [
          'Armar un robot limpiador modelo para demostrar.',
          'Preparar "área de limpieza" (mesa con obstáculos y bordes).',
          'Tener componentes de repuesto (motores, sensores, pilas).',
          'Pre-cargar código base en Arduino/micro:bit.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra una aspiradora robot real (video). Pregunta: ¿cómo sabe dónde limpiar?',
          '⏱️ 10 min · Explica el diseño: necesita moverse, detectar obstáculos, no caerse.',
          '⏱️ 20 min · Los niños arman su robot: chasis, motores, sensores, cepillo.',
          '⏱️ 10 min · Prueba en el área: ¿limpia bien? ¿evita obstáculos? ¿no se cae?'
        ],
        erroresComunes: [
          '❌ Sensor de borde muy alto: no detecta el vacío. Poner a 1 cm del piso.',
          '❌ Cepillo muy grande: frena el robot. Usar escobilla pequeña.',
          '❌ Peso desbalanceado: el robot gira en círculo. Distribuir componentes.',
          '❌ Cables sueltos: se desconectan al moverse. Asegurar con cinta.'
        ],
        evaluacion: 'Rúbrica: el robot se mueve (2 pts), detecta obstáculos (2 pts), no se cae (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Robot limpiador: diseño mi propio robot que limpia solo.',
        diseno: 'assets/img/robotica/bas-04/p6-robot-limpiador.png',
        materiales: ['Cartón', '2 motores', 'Sensor ultrasónico', 'Sensor infrarrojo', 'Cepillo', 'Pila 9V', 'Cables'],
        pasos: [
          'Diseña tu robot en papel: dibuja chasis, ubicación de sensores.',
          'Arma el chasis con cartón y pega los motores.',
          'Instala sensor frontal (obstáculos) y sensor de borde (no caer).',
          'Agrega el cepillo y conecta todo al Arduino.',
          'Prueba en el área: ¿limpia? ¿evita obstáculos? ¿no se cae?'
        ],
        mision: 'Construye un robot que limpie un área de 1 metro cuadrado sin caerse de la mesa. ¡Usa todo lo aprendido!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas04-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_04 = robotica_bas_04;