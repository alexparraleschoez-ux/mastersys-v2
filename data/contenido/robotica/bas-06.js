// ============================================================
// 🤖 ROBÓTICA — 6to EGB (bas-06) — Formato MIXTO
// Teoría académica + Proyecto práctico
// 2 proyectos por trimestre (6 al año)
// Edad: 11-12 años
// ============================================================

export const robotica_bas_06 = {
  nivel: 'bas-06',
  modulo: 'robotica',
  etiqueta: '6to EGB',
  proyectos: [

    // ==================== TRIMESTRE 1 ====================
    {
      id: 'rob-bas06-t1-p1',
      titulo: 'Transistores: el interruptor electrónico',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.6.1.1',
      tiempoMin: 45,
      objetivo: 'Comprender el funcionamiento del transistor como interruptor y amplificador, y construir un circuito con transistor NPN.',

      introduccion: `El transistor es el componente más importante de la electrónica moderna. Inventado en 1947, reemplazó a las grandes válvulas de vacío y permitió crear computadoras pequeñas. Hoy hay más de 100 mil millones de transistores en un solo chip de celular. Aprenderás cómo funciona y lo usarás para encender un LED con una señal pequeña.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El procesador de tu celular tiene más de 15 mil millones de transistores, cada uno más pequeño que un virus. Si los alinearas, formarían una línea de apenas 2 cm.'
      },
      paraQueSirve: `• Entender cómo funcionan los componentes electrónicos modernos.
• Construir circuitos que amplifiquen señales.
• Usar transistores como interruptores controlados.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 ¿Qué es un Transistor?',
            contenido: `<p>Un transistor es un componente semiconductor con <strong>3 patas</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Base (B):</strong> La "puerta" que controla el transistor. Una señal pequeña aquí controla una corriente grande.</li>
                <li><strong>Colector (C):</strong> Por donde entra la corriente principal.</li>
                <li><strong>Emisor (E):</strong> Por donde sale la corriente.</li>
              </ul>
              <p>Tipos principales: <strong>NPN</strong> (el más común) y <strong>PNP</strong> (inverso).</p>`
          },
          {
            titulo: '1.2 Transistor como Interruptor',
            contenido: `<p>Cuando aplicas un voltaje pequeño a la Base, el transistor "se abre" y deja pasar corriente grande del Colector al Emisor. Es como un grifo de agua: una pequeña fuerza en la manija controla un gran flujo.</p>
              <p><strong>Aplicación:</strong> Encender un LED grande con una señal pequeña de un sensor.</p>`
          },
          {
            titulo: '1.3 Transistor como Amplificador',
            contenido: `<p>El transistor puede <strong>amplificar señales débiles</strong>. Una señal de 0.1V en la base puede controlar 5V en el colector. Por eso se usa en:</p>
              <ul style="padding-left: 1.5rem;">
                <li>Amplificadores de audio (parlantes)</li>
                <li>Receptores de radio</li>
                <li>Sensores de luz y temperatura</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: '3 terminales', explicacion: 'Base, Colector y Emisor (B, C, E).' },
        { titulo: 'Control por corriente', explicacion: 'Una corriente pequeña en la base controla una grande.' },
        { titulo: 'Semiconductor', explicacion: 'Hecho de silicio o germanio.' },
        { titulo: 'Rápido', explicacion: 'Puede encenderse y apagarse millones de veces por segundo.' },
        { titulo: 'Pequeño', explicacion: 'Los modernos miden nanómetros (millonésimas de milímetro).' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Amplifica señales', explicacion: 'Convierte señales débiles en fuertes.' },
          { titulo: 'Interruptor rápido', explicacion: 'Más rápido que cualquier interruptor mecánico.' },
          { titulo: 'Bajo consumo', explicacion: 'Usa muy poca energía en la base.' },
          { titulo: 'Duradero', explicacion: 'No tiene partes móviles, no se desgasta.' }
        ],
        desventajas: [
          { titulo: 'Sensible al calor', explicacion: 'Se daña con temperaturas altas.' },
          { titulo: 'Polaridad estricta', explicacion: 'Si conectas mal las patas, se quema.' },
          { titulo: 'Voltaje limitado', explicacion: 'Cada transistor soporta un voltaje máximo.' },
          { titulo: 'Requiere resistencia en base', explicacion: 'Sin resistencia, se quema la base.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Transistor NPN vs PNP',
        columnas: ['Característica', 'NPN', 'PNP'],
        filas: [
          ['Símbolo', 'Flecha hacia afuera', 'Flecha hacia adentro'],
          ['Corriente de base', 'Positiva (+)', 'Negativa (-)'],
          ['Uso más común', 'Sí (90% de circuitos)', 'Menos común'],
          ['Encendido', 'Base alta (1)', 'Base baja (0)'],
          ['Ejemplo', '2N2222, BC547', '2N2907, BC557']
        ]
      },
      videos: [
        { titulo: '¿Cómo Funciona un Transistor?', url: 'https://www.youtube.com/watch?v=rw41W8crZ_Y', duracion: '10:18' },
        { titulo: 'Transistor como Interruptor', url: 'https://www.youtube.com/watch?v=6DcGWI7Z3XE', duracion: '07:12' },
        { titulo: 'Amplificador con Transistor', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' },
        { titulo: 'Historia del Transistor', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' }
      ],

      materiales: ['1 transistor NPN (2N2222 o BC547)', '1 LED rojo', '1 resistencia 1kΩ (base)', '1 resistencia 220Ω (LED)', '1 pila 9V con conector', '1 protoboard', 'Cables jumper', '1 pulsador (botón)'],
      diseno: 'assets/img/robotica/bas-06/p1-transistor.png',
      vistaDocente: {
        preparacion: [
          'Probar cada transistor antes de clase (algunos vienen defectuosos).',
          'Imprimir diagrama de pines (Base, Colector, Emisor) para cada mesa.',
          'Tener resistencias de repuesto (se queman con polaridad invertida).',
          'Preparar video corto de cómo se fabrican los transistores.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra un chip de computadora. Pregunta: ¿cuántos transistores crees que tiene? (Respuesta: miles de millones)',
          '⏱️ 10 min · Explica las 3 patas del transistor con analogía del grifo de agua.',
          '⏱️ 20 min · Los niños arman el circuito: pila → resistencia 1kΩ → base del transistor; colector → resistencia 220Ω → LED; emisor → negativo.',
          '⏱️ 10 min · Prueban: al presionar el pulsador (conectado a la base), el LED se enciende. Explican por qué.'
        ],
        erroresComunes: [
          '❌ Transistor al revés: las patas B, C, E tienen orden específico. Verificar con el diagrama.',
          '❌ Sin resistencia en la base: el transistor se quema al instante.',
          '❌ LED sin resistencia: se quema. Siempre usar 220Ω en serie.',
          '❌ Confundir NPN con PNP: los PNP funcionan al revés (base baja = encendido).'
        ],
        evaluacion: 'Rúbrica: el circuito funciona con el pulsador (3 pts), identifica las 3 patas del transistor (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Transistores: el interruptor electrónico que controla grandes corrientes.',
        diseno: 'assets/img/robotica/bas-06/p1-transistor.png',
        materiales: ['Transistor NPN', 'LED', '2 resistencias', 'Pila 9V', 'Protoboard', 'Pulsador'],
        pasos: [
          'Identifica las 3 patas del transistor: Base, Colector, Emisor.',
          'Conecta la pila a la base con resistencia de 1kΩ.',
          'Conecta el LED al colector con resistencia de 220Ω.',
          'Presiona el pulsador: ¡el LED se enciende!'
        ],
        mision: 'Haz que tu transistor funcione como interruptor. ¡Explica a tu compañero cómo una señal pequeña controla una grande!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas06-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas06-t1-p2',
      titulo: 'Energía solar: panel fotovoltaico',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.6.1.2',
      tiempoMin: 45,
      objetivo: 'Construir un pequeño circuito alimentado por energía solar y comprender cómo los paneles fotovoltaicos convierten luz en electricidad.',

      introduccion: `El Sol envía a la Tierra suficiente energía en 1 hora para cubrir las necesidades de todo el planeta durante un año. Los paneles solares capturan esta energía y la convierten en electricidad. Hoy construirás un circuito alimentado por un pequeño panel solar.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'La Estación Espacial Internacional tiene paneles solares de 73 metros de ancho que generan 120 kW de energía, suficiente para 40 casas.'
      },
      paraQueSirve: `• Entender la energía renovable y su importancia.
• Construir circuitos alimentados por energía solar.
• Calcular la eficiencia de un panel solar.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 ¿Qué es la Energía Solar Fotovoltaica?',
            contenido: `<p>La energía solar fotovoltaica convierte <strong>luz del sol directamente en electricidad</strong> usando celdas de silicio.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Foto:</strong> Luz.</li>
                <li><strong>Voltaico:</strong> Electricidad (por Alessandro Volta, inventor de la pila).</li>
              </ul>
              <p>Cuando la luz golpea el silicio, libera electrones que fluyen como corriente eléctrica.</p>`
          },
          {
            titulo: '2.2 Partes de un Panel Solar',
            contenido: `<p>Un panel solar tiene:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Celdas fotovoltaicas:</strong> Pequeños cuadrados de silicio (cada una genera ~0.5V).</li>
                <li><strong>Vidrio protector:</strong> Protege las celdas del clima.</li>
                <li><strong>Marco de aluminio:</strong> Da estructura y rigidez.</li>
                <li><strong>Caja de conexiones:</strong> Donde se conectan los cables.</li>
              </ul>`
          },
          {
            titulo: '2.3 Aplicaciones de la Energía Solar',
            contenido: `<p>La energía solar se usa en:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Casas:</strong> Paneles en el techo para electricidad.</li>
                <li><strong>Calculadoras:</strong> Pequeña celda solar en la parte superior.</li>
                <li><strong>Satélites:</strong> Paneles grandes en el espacio.</li>
                <li><strong>Coches solares:</strong> Vehículos que corren solo con sol.</li>
                <li><strong>Cargadores portátiles:</strong> Para cargar celulares en la montaña.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Renovable', explicacion: 'El sol no se agota (por miles de millones de años).' },
        { titulo: 'Limpia', explicacion: 'No produce contaminación ni CO2.' },
        { titulo: 'Silenciosa', explicacion: 'No hace ruido al funcionar.' },
        { titulo: 'Modular', explicacion: 'Puedes poner 1 panel o 1000.' },
        { titulo: 'Bajo mantenimiento', explicacion: 'Solo limpiar el polvo ocasionalmente.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Energía gratuita', explicacion: 'El sol no cobra factura.' },
          { titulo: 'No contamina', explicacion: 'Ayuda a combatir el cambio climático.' },
          { titulo: 'Funciona en lugares remotos', explicacion: 'Donde no llega la red eléctrica.' },
          { titulo: 'Larga vida útil', explicacion: 'Los paneles duran 25-30 años.' }
        ],
        desventajas: [
          { titulo: 'Depende del clima', explicacion: 'No funciona de noche ni con nubes densas.' },
          { titulo: 'Costo inicial alto', explicacion: 'Los paneles son caros de comprar.' },
          { titulo: 'Ocupa espacio', explicacion: 'Necesitas área grande para muchos paneles.' },
          { titulo: 'Eficiencia limitada', explicacion: 'Solo convierte 15-22% de la luz en electricidad.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Energía Solar vs Energía de Pila',
        columnas: ['Característica', 'Energía Solar', 'Pila/Batería'],
        filas: [
          ['Fuente', 'Sol (renovable)', 'Química (agotable)'],
          ['Costo operativo', 'Gratis', 'Comprar pilas'],
          ['Contaminación', 'Ninguna', 'Residuos tóxicos'],
          ['Disponibilidad', 'Solo de día', 'Siempre'],
          ['Duración', '25-30 años', 'Horas a años']
        ]
      },
      videos: [
        { titulo: 'Cómo Funciona un Panel Solar', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Energía Solar para Niños', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Construye tu Circuito Solar', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'El Futuro de la Energía Solar', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 panel solar pequeño (3V, 100mA)', '1 motor DC pequeño', '1 hélice de plástico', '1 LED', 'Cables con cocodrilo', 'Cartón para base', 'Cinta adhesiva', 'Multímetro (opcional)'],
      diseno: 'assets/img/robotica/bas-06/p2-panel-solar.png',
      vistaDocente: {
        preparacion: [
          'Probar cada panel solar con multímetro antes de clase (debe dar ~3V bajo luz directa).',
          'Tener lámparas potentes como respaldo si está nublado.',
          'Preparar video de centrales solares grandes.',
          'Imprimir diagrama de conexión para cada mesa.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra foto de una central solar gigante. Pregunta: ¿cómo convierte luz en electricidad?',
          '⏱️ 10 min · Explica el efecto fotovoltaico: luz → electrones → corriente.',
          '⏱️ 20 min · Los niños conectan el panel solar al motor con hélice. Prueban bajo luz directa.',
          '⏱️ 10 min · Experimento: ¿qué pasa si cubres el panel con la mano? ¿Y con papel transparente?'
        ],
        erroresComunes: [
          '❌ Panel en sombra: no genera suficiente energía. Usar luz directa.',
          '❌ Polaridad invertida: el motor gira al revés. Intercambiar cables.',
          '❌ Motor muy grande para el panel: no tiene fuerza. Usar motor pequeño.',
          '❌ Cables flojos: no hacen contacto. Usar cocodrilos o soldar.'
        ],
        evaluacion: 'Rúbrica: el motor gira con luz solar (3 pts), explica el efecto fotovoltaico (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Energía solar: convierto luz del sol en electricidad para mover un motor.',
        diseno: 'assets/img/robotica/bas-06/p2-panel-solar.png',
        materiales: ['Panel solar 3V', 'Motor DC', 'Hélice', 'LED', 'Cables', 'Cartón'],
        pasos: [
          'Conecta el panel solar al motor con los cables.',
          'Pega la hélice al eje del motor.',
          'Coloca el panel bajo luz directa del sol (o lámpara potente).',
          '¡Observa cómo gira la hélice solo con luz!'
        ],
        mision: 'Haz que tu motor solar gire lo más rápido posible. ¡Prueba con diferentes ángulos de luz!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas06-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 2 ====================
    {
      id: 'rob-bas06-t2-p3',
      titulo: 'Programación con funciones y listas',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.6.2.1',
      tiempoMin: 45,
      objetivo: 'Usar funciones (bloques personalizados) y listas (arrays) en Scratch para crear un juego más complejo.',

      introduccion: `Las funciones son como "recetas" que puedes reutilizar: las escribes una vez y las usas muchas veces. Las listas son como "cajas" que guardan varios datos juntos (nombres, puntajes, inventario). Combinando ambos, puedes crear juegos mucho más complejos. Hoy harás un juego de memoria con listas.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El concepto de "función" en programación viene de las matemáticas. Ada Lovelace, la primera programadora de la historia (1843), ya usaba funciones en sus algoritmos.'
      },
      paraQueSirve: `• Organizar código en bloques reutilizables.
• Manejar múltiples datos con listas.
• Crear juegos más complejos en Scratch.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Qué es una Función?',
            contenido: `<p>Una función es un <strong>bloque de código con nombre</strong> que realiza una tarea específica. En Scratch se llaman "bloques personalizados".</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ventaja:</strong> Escribes el código una vez, lo usas muchas veces.</li>
                <li><strong>Ejemplo:</strong> Función "saltar" que hace que el personaje salte. La usas cada vez que presionas espacio.</li>
                <li><strong>Parámetros:</strong> Datos que le das a la función. Ej: "saltar(altura)" donde altura = 50.</li>
              </ul>`
          },
          {
            titulo: '3.2 ¿Qué es una Lista (Array)?',
            contenido: `<p>Una lista es un <strong>conjunto ordenado de datos</strong>. En Scratch se llama "lista" y se ve como una tabla.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ejemplo:</strong> lista "frutas" = [manzana, banana, cereza].</li>
                <li><strong>Operaciones:</strong> agregar, eliminar, buscar, contar elementos.</li>
                <li><strong>Índice:</strong> La posición de cada elemento (1, 2, 3...).</li>
              </ul>`
          },
          {
            titulo: '3.3 Juego de Memoria',
            contenido: `<p>Vamos a crear un juego donde:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Una lista guarda los nombres de 6 animales.</li>
                <li>El programa muestra un animal al azar.</li>
                <li>El jugador debe recordarlo y escribirlo.</li>
                <li>Una función "verificar" compara la respuesta con la lista.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Reutilizable', explicacion: 'Las funciones se usan muchas veces sin reescribir código.' },
        { titulo: 'Organizado', explicacion: 'El código queda limpio y fácil de entender.' },
        { titulo: 'Modular', explicacion: 'Puedes cambiar una función sin afectar el resto.' },
        { titulo: 'Con parámetros', explicacion: 'Las funciones pueden recibir datos diferentes cada vez.' },
        { titulo: 'Almacena múltiples datos', explicacion: 'Las listas guardan muchos valores juntos.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Código más corto', explicacion: 'No repites el mismo código muchas veces.' },
          { titulo: 'Fácil de mantener', explicacion: 'Cambias la función y se actualiza en todos lados.' },
          { titulo: 'Menos errores', explicacion: 'Si funciona una vez, funciona siempre.' },
          { titulo: 'Organización', explicacion: 'Cada función hace una cosa específica.' }
        ],
        desventajas: [
          { titulo: 'Curva de aprendizaje', explicacion: 'Al principio es confuso entender funciones.' },
          { titulo: 'Depuración compleja', explicacion: 'Si una función falla, afecta todo el programa.' },
          { titulo: 'Memoria', explicacion: 'Las listas grandes consumen más memoria.' },
          { titulo: 'Over-engineering', explicacion: 'A veces usas funciones cuando no las necesitas.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Variable vs Lista vs Función',
        columnas: ['Concepto', 'Guarda', 'Ejemplo en Scratch'],
        filas: [
          ['Variable', 'Un solo valor', 'puntos = 5'],
          ['Lista', 'Múltiples valores', 'frutas = [manzana, banana]'],
          ['Función', 'Código reutilizable', 'definir saltar(altura)'],
          ['Constante', 'Valor que no cambia', 'PI = 3.1416'],
          ['Objeto', 'Datos + funciones', 'personaje (x, y, saltar)']
        ]
      },
      videos: [
        { titulo: 'Funciones en Scratch Explicadas', url: 'https://www.youtube.com/watch?v=fsuroRYmagw', duracion: '08:37' },
        { titulo: 'Listas y Arrays en Scratch', url: 'https://www.youtube.com/watch?v=GlneC5eA-ZA', duracion: '06:01' },
        { titulo: 'Crear un Juego de Memoria', url: 'https://www.youtube.com/watch?v=4fvxluVqmMw', duracion: '10:20' },
        { titulo: 'Funciones con Parámetros', url: 'https://www.youtube.com/watch?v=eVxFqq_3IQg', duracion: '09:42' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a scratch.mit.edu', 'Proyector para demostración', 'Cuenta gratuita en Scratch', 'Guía impresa de funciones y listas'],
      diseno: 'assets/img/robotica/bas-06/p3-scratch-funciones.png',
      simuladorExterno: 'https://scratch.mit.edu/projects/editor/',
      vistaDocente: {
        preparacion: [
          'Crear proyecto ejemplo "Juego de memoria" en scratch.mit.edu.',
          'Verificar que todas las tablets/PC tengan internet.',
          'Imprimir guía de bloques de Funciones (Mis Bloques) y Listas.',
          'Preparar lista de 6 animales para el juego.'
        ],
        pasos: [
          '⏱️ 5 min · Abre tu proyecto ejemplo. Muestra cómo una función "mostrar animal" se usa varias veces.',
          '⏱️ 10 min · Explica: funciones = recetas reutilizables, listas = cajas con varios datos.',
          '⏱️ 20 min · Los niños crean su juego: lista "animales", función "mostrar al azar", función "verificar respuesta".',
          '⏱️ 10 min · Prueban el juego: ¿funciona? ¿La lista se actualiza? ¿Las funciones se reutilizan?'
        ],
        erroresComunes: [
          '❌ Lista vacía: no agregaron elementos. Usar bloque "agregar [x] a [lista]".',
          '❌ Función sin parámetros: no puede recibir datos diferentes.',
          '❌ Índice fuera de rango: pedir elemento 7 de una lista de 6.',
          '❌ Nombre de función confuso: usar nombres claros como "saltar" no "bloque1".'
        ],
        evaluacion: 'Rúbrica: el juego funciona (2 pts), usa al menos 1 función (1 pt), usa lista (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Funciones y listas: creo un juego de memoria en Scratch.',
        diseno: 'assets/img/robotica/bas-06/p3-scratch-funciones.png',
        materiales: ['Tablet/PC', 'scratch.mit.edu', 'Guía de bloques'],
        pasos: [
          'Crea una lista llamada "animales" con 6 nombres.',
          'Crea una función "mostrar al azar" que elija un animal de la lista.',
          'Crea una función "verificar" que compare la respuesta del jugador.',
          'Prueba tu juego: ¿funciona correctamente?'
        ],
        mision: 'Haz que tu juego de memoria tenga 3 niveles de dificultad (lista de 6, 10 y 15 animales).',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas06-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas06-t2-p4',
      titulo: 'Sensores avanzados: acelerómetro y giroscopio',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.6.2.2',
      tiempoMin: 45,
      objetivo: 'Conocer los sensores acelerómetro y giroscopio, y construir un proyecto que detecte movimiento e inclinación.',

      introduccion: `Tu celular sabe cuándo lo giras, cuándo caminas y cuándo lo agitas. Eso lo logra con 2 sensores: el acelerómetro (mide aceleración) y el giroscopio (mide rotación). Hoy aprenderás cómo funcionan y construirás un "nivel digital" que detecta inclinación.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El giroscopio fue inventado en 1852 por Léon Foucault para demostrar que la Tierra gira. Hoy está en tu celular, en aviones y en la Estación Espacial Internacional.'
      },
      paraQueSirve: `• Entender cómo los dispositivos detectan movimiento.
• Construir un nivel digital con Arduino.
• Conocer aplicaciones en celulares, drones y autos.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 Acelerómetro',
            contenido: `<p>El acelerómetro mide la <strong>aceleración</strong> (cambio de velocidad) en 3 ejes: X (izquierda-derecha), Y (arriba-abajo), Z (adelante-atrás).</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Aplicaciones:</strong> Contar pasos (podómetro), detectar caídas, controlar juegos moviendo el celular.</li>
                <li><strong>Sensor común:</strong> MPU6050 (incluye acelerómetro + giroscopio).</li>
              </ul>`
          },
          {
            titulo: '4.2 Giroscopio',
            contenido: `<p>El giroscopio mide la <strong>velocidad de rotación</strong> en 3 ejes. Detecta cuánto y qué tan rápido giras.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Aplicaciones:</strong> Estabilizar drones, navegación de aviones, realidad virtual.</li>
                <li><strong>Combinación:</strong> Acelerómetro + Giroscopio = IMU (Unidad de Medición Inercial).</li>
              </ul>`
          },
          {
            titulo: '4.3 Nivel Digital con Arduino',
            contenido: `<p>Vamos a construir un nivel que detecte inclinación:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Conectar el sensor MPU6050 al Arduino (4 cables: VCC, GND, SDA, SCL).</li>
                <li>Leer los datos de aceleración en el eje X.</li>
                <li>Si inclinación > 10° → LED rojo (¡inclinado!).</li>
                <li>Si inclinación < 10° → LED verde (¡nivelado!).</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: '3 ejes de medición', explicacion: 'X, Y, Z para movimiento completo.' },
        { titulo: 'Alta precisión', explicacion: 'Detecta cambios de 0.01°.' },
        { titulo: 'Respuesta rápida', explicacion: 'Mide 1000 veces por segundo.' },
        { titulo: 'Bajo consumo', explicacion: 'Funciona con 3.3V o 5V.' },
        { titulo: 'Digital', explicacion: 'Envía datos por I2C (2 cables).' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Detecta movimiento', explicacion: 'Sabe cuándo te mueves o giras.' },
          { titulo: 'Preciso', explicacion: 'Mide ángulos con exactitud.' },
          { titulo: 'Compacto', explicacion: 'Cabe en un chip pequeño.' },
          { titulo: 'Versátil', explicacion: 'Sirve para celulares, drones, robots.' }
        ],
        desventajas: [
          { titulo: 'Deriva', explicacion: 'El giroscopio acumula error con el tiempo.' },
          { titulo: 'Ruido', explicacion: 'Las vibraciones afectan las mediciones.' },
          { titulo: 'Calibración necesaria', explicacion: 'Debe calibrarse antes de usar.' },
          { titulo: 'Consumo moderado', explicacion: 'Más que un sensor simple.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Acelerómetro vs Giroscopio',
        columnas: ['Característica', 'Acelerómetro', 'Giroscopio'],
        filas: [
          ['Mide', 'Aceleración lineal', 'Velocidad de rotación'],
          ['Ejes', 'X, Y, Z', 'X, Y, Z (rotación)'],
          ['Aplicación', 'Contar pasos, detectar caídas', 'Estabilizar drones, VR'],
          ['Precisión largo plazo', 'Buena', 'Se desvía (drift)'],
          ['Respuesta rápida', 'Sí', 'Muy rápida']
        ]
      },
      videos: [
        { titulo: 'Acelerómetro y Giroscopio Explicados', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Sensor MPU6050 con Arduino', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Cómo Funciona el Giroscopio', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Aplicaciones del Acelerómetro', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 Arduino Nano', '1 sensor MPU6050 (acelerómetro + giroscopio)', '2 LEDs (rojo y verde)', '2 resistencias 220Ω', 'Cables jumper', 'Protoboard', 'Cable USB para Arduino', 'Computadora con Arduino IDE'],
      diseno: 'assets/img/robotica/bas-06/p4-sensor-mpu6050.png',
      vistaDocente: {
        preparacion: [
          'Instalar librería MPU6050 en Arduino IDE.',
          'Pre-cargar código de prueba en cada Arduino.',
          'Verificar que todos los sensores MPU6050 funcionen.',
          'Tener Arduino IDE abierto en el proyector.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra cómo tu celular detecta inclinación (pantalla gira). Pregunta: ¿cómo lo hace?',
          '⏱️ 10 min · Explica acelerómetro (movimiento) y giroscopio (rotación).',
          '⏱️ 20 min · Los niños conectan el MPU6050 al Arduino (4 cables I2C) y los 2 LEDs.',
          '⏱️ 10 min · Prueban: inclinan el sensor. LED verde = nivelado, LED rojo = inclinado.'
        ],
        erroresComunes: [
          '❌ MPU6050 mal conectado: los pines I2C (SDA, SCL) tienen posición específica.',
          '❌ Librería no instalada: el código no compila. Instalar MPU6050.h.',
          '❌ LEDs sin resistencia: se queman. Siempre usar 220Ω.',
          '❌ Sensor no calibrado: da lecturas falsas. Calibrar al inicio.'
        ],
        evaluacion: 'Rúbrica: el nivel detecta inclinación (3 pts), explica diferencia entre acelerómetro y giroscopio (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Acelerómetro y giroscopio: construyo un nivel digital con Arduino.',
        diseno: 'assets/img/robotica/bas-06/p4-sensor-mpu6050.png',
        materiales: ['Arduino Nano', 'MPU6050', '2 LEDs', '2 resistencias', 'Cables', 'Protoboard'],
        pasos: [
          'Conecta el MPU6050 al Arduino (VCC, GND, SDA, SCL).',
          'Conecta LED verde al pin 8 y LED rojo al pin 9.',
          'Carga el código que lee la inclinación.',
          'Inclina el sensor: ¿cambian los LEDs?'
        ],
        mision: 'Haz que tu nivel digital detecte 3 estados: nivelado (verde), poco inclinado (amarillo), muy inclinado (rojo).',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas06-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 3 ====================
    {
      id: 'rob-bas06-t3-p5',
      titulo: 'Robot con control Bluetooth',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.6.3.1',
      tiempoMin: 45,
      objetivo: 'Construir un robot controlado por Bluetooth desde un celular usando Arduino y módulo HC-05.',

      introduccion: `El Bluetooth es una tecnología inalámbrica que permite comunicar dispositivos a corta distancia (10 metros). Hoy construirás un robot que controle desde tu celular usando Bluetooth, como los carros a control remoto pero sin cables ni infrarrojos.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El nombre "Bluetooth" viene del rey vikingo Harald Blåtand (Diente Azul) que unificó Dinamarca y Noruega en el siglo X. La tecnología "unifica" dispositivos como el rey unificó reinos.'
      },
      paraQueSirve: `• Entender la comunicación inalámbrica Bluetooth.
• Construir un robot controlado por celular.
• Aprender a usar módulos HC-05 con Arduino.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 ¿Qué es el Bluetooth?',
            contenido: `<p>El Bluetooth es una tecnología de <strong>comunicación inalámbrica de corto alcance</strong> (10 metros) que usa ondas de radio en la frecuencia 2.4 GHz.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ventajas:</strong> No necesita línea de vista (a diferencia del IR), bajo consumo, fácil de usar.</li>
                <li><strong>Desventajas:</strong> Alcance corto, velocidad limitada.</li>
                <li><strong>Aplicaciones:</strong> Audífonos, teclados, celulares, robots.</li>
              </ul>`
          },
          {
            titulo: '5.2 Módulo HC-05',
            contenido: `<p>El HC-05 es un módulo Bluetooth para Arduino:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>4 pines:</strong> VCC (5V), GND, TX (transmite), RX (recibe).</li>
                <li><strong>Comunicación:</strong> Serial (como el monitor serial de Arduino).</li>
                <li><strong>Configuración:</strong> Se puede cambiar el nombre y PIN con comandos AT.</li>
              </ul>
              <p><strong>Conexión:</strong> TX del HC-05 va al RX del Arduino, y viceversa.</p>`
          },
          {
            titulo: '5.3 App de Control',
            contenido: `<p>Usaremos una app gratuita como "Arduino Bluetooth Controller" para enviar comandos:</p>
              <ul style="padding-left: 1.5rem;">
                <li>Botón "Adelante" → envía carácter 'F' (Forward)</li>
                <li>Botón "Atrás" → envía 'B' (Backward)</li>
                <li>Botón "Izquierda" → envía 'L' (Left)</li>
                <li>Botón "Derecha" → envía 'R' (Right)</li>
                <li>Botón "Detener" → envía 'S' (Stop)</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Inínambrico', explicacion: 'No necesita cables entre celular y robot.' },
        { titulo: 'Alcance 10m', explicacion: 'Suficiente para controlar en una habitación.' },
        { titulo: 'Bajo consumo', explicacion: 'La batería del celular dura horas.' },
        { titulo: 'Bidireccional', explicacion: 'Puede enviar y recibir datos.' },
        { titulo: 'Estándar universal', explicacion: 'Funciona con cualquier celular Bluetooth.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Control remoto fácil', explicacion: 'Usas tu celular como control.' },
          { titulo: 'No necesita línea de vista', explicacion: 'Funciona detrás de paredes delgadas.' },
          { titulo: 'Bajo costo', explicacion: 'Módulo HC-05 cuesta ~$5.' },
          { titulo: 'Fácil de programar', explicacion: 'Comunicación serial simple.' }
        ],
        desventajas: [
          { titulo: 'Alcance limitado', explicacion: 'Solo 10 metros.' },
          { titulo: 'Interferencias', explicacion: 'Otros dispositivos Bluetooth pueden interferir.' },
          { titulo: 'Requiere emparejamiento', explicacion: 'Primera vez hay que vincular.' },
          { titulo: 'Velocidad limitada', explicacion: 'No sirve para video en tiempo real.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Control Inalámbrico',
        columnas: ['Tecnología', 'Alcance', 'Velocidad', 'Uso Común'],
        filas: [
          ['Infrarrojo (IR)', '10 m', 'Baja', 'Controles remotos TV'],
          ['Bluetooth', '10 m', 'Media', 'Audífonos, robots'],
          ['WiFi', '100 m', 'Alta', 'Internet, cámaras'],
          ['Radiofrecuencia (RF)', '1 km', 'Media', 'Autos RC, drones'],
          ['Zigbee', '100 m', 'Baja', 'Domótica, IoT']
        ]
      },
      videos: [
        { titulo: 'Robot Controlado por Bluetooth con Arduino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Módulo HC-05 Explicado', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'App Arduino Bluetooth Controller', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Comunicación Serial con Bluetooth', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 chasis de robot con 2 motores DC', '1 Arduino Nano', '1 módulo Bluetooth HC-05', '1 driver de motores L298N', 'Pila 9V con conector', 'Cables jumper', 'Celular con app "Arduino Bluetooth Controller"', 'Destornillador pequeño'],
      diseno: 'assets/img/robotica/bas-06/p5-robot-bluetooth.png',
      vistaDocente: {
        preparacion: [
          'Armar un robot modelo funcional para demostrar.',
          'Pre-instalar app "Arduino Bluetooth Controller" en celulares de prueba.',
          'Pre-cargar código base en cada Arduino.',
          'Verificar que todos los módulos HC-05 funcionen (LED parpadea).',
          'Tener diagrama de conexiones impreso.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra un carro a control remoto Bluetooth. Pregunta: ¿cómo se comunica con el celular?',
          '⏱️ 10 min · Explica Bluetooth: ondas de radio, emparejamiento, comandos seriales.',
          '⏱️ 20 min · Los niños arman el robot: chasis, motores, L298N, Arduino, HC-05.',
          '⏱️ 10 min · Emparejan el celular con el HC-05 (PIN: 1234) y prueban los botones.'
        ],
        erroresComunes: [
          '❌ HC-05 mal conectado: TX va a RX y RX va a TX (cruzado).',
          '❌ Bluetooth no emparejado: verificar PIN 1234 y que el LED parpadee.',
          '❌ Driver L298N sin alimentación externa: los motores no giran.',
          '❌ App no envía caracteres correctos: verificar que envíe F, B, L, R, S.'
        ],
        evaluacion: 'Rúbrica: el robot responde a 4+ comandos del celular (3 pts), explica cómo funciona el Bluetooth (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Robot Bluetooth: controlo mi robot desde el celular.',
        diseno: 'assets/img/robotica/bas-06/p5-robot-bluetooth.png',
        materiales: ['Chasis con motores', 'Arduino Nano', 'HC-05', 'L298N', 'Pila 9V', 'Celular con app'],
        pasos: [
          'Arma el chasis con los 2 motores y el driver L298N.',
          'Conecta el HC-05 al Arduino (TX→RX, RX→TX).',
          'Carga el código que lee comandos Bluetooth.',
          'Empareja tu celular (PIN: 1234) y usa la app para controlar.'
        ],
        mision: 'Haz que tu robot avance, retroceda, gire y se detenga con el celular. ¡Agrega un botón de "velocidad turbo"!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas06-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas06-t3-p6',
      titulo: 'Proyecto integrador: robot explorador',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.6.3.2',
      tiempoMin: 45,
      objetivo: 'Diseñar, construir y programar un robot explorador autónomo que mapee un área usando múltiples sensores.',

      introduccion: `Los robots exploradores se usan en Marte (rover Perseverance), en el fondo del mar y en zonas de desastre. Hoy integrarás todo lo aprendido: sensores, motores, programación, Bluetooth, para crear un robot que explore un área y mapee obstáculos.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El rover Perseverance en Marte cuesta $2,700 millones de dólares, pesa 1,025 kg y ha recorrido más de 20 km desde 2021. ¡Tu robot explorador es su primo pequeño!'
      },
      paraQueSirve: `• Integrar todos los conocimientos del año.
• Diseñar un robot autónomo complejo.
• Trabajar en equipo en un proyecto de ingeniería.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 Diseño del Robot Explorador',
            contenido: `<p>Tu robot debe:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Moverse autónomamente:</strong> Sin control remoto.</li>
                <li><strong>Detectar obstáculos:</strong> Sensor ultrasónico frontal.</li>
                <li><strong>No caerse:</strong> Sensores de borde en la base.</li>
                <li><strong>Mapear:</strong> Enviar datos por Bluetooth al celular.</li>
                <li><strong>Explorar:</strong> Cubrir toda el área en 5 minutos.</li>
              </ul>`
          },
          {
            titulo: '6.2 Componentes Necesarios',
            contenido: `<p>Lista completa:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Chasis:</strong> Base resistente con 4 ruedas.</li>
                <li><strong>Motores:</strong> 2 motores DC con encoder (para medir distancia).</li>
                <li><strong>Cerebro:</strong> Arduino Nano o ESP32.</li>
                <li><strong>Sensor frontal:</strong> Ultrasónico HC-SR04.</li>
                <li><strong>Sensores de borde:</strong> 2 infrarrojos IR.</li>
                <li><strong>Comunicación:</strong> Módulo Bluetooth HC-05.</li>
                <li><strong>Energía:</strong> Batería LiPo 7.4V.</li>
              </ul>`
          },
          {
            titulo: '6.3 Algoritmo de Exploración',
            contenido: `<p>Lógica del robot:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Avanzar en línea recta.</li>
                <li>Si sensor frontal detecta obstáculo a <20 cm → girar 90°.</li>
                <li>Si sensor de borde detecta vacío → retroceder y girar.</li>
                <li>Enviar posición por Bluetooth cada 5 segundos.</li>
                <li>Repetir durante 5 minutos.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Autónomo', explicacion: 'Funciona sin control humano.' },
        { titulo: 'Inteligente', explicacion: 'Toma decisiones basadas en sensores.' },
        { titulo: 'Conectado', explicacion: 'Envía datos por Bluetooth.' },
        { titulo: 'Robusto', explicacion: 'Resiste impactos y caídas.' },
        { titulo: 'Eficiente', explicacion: 'Cubre toda el área sin repetir.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Explora zonas peligrosas', explicacion: 'Donde humanos no pueden entrar.' },
          { titulo: 'Mapea automáticamente', explicacion: 'Crea mapa del área.' },
          { titulo: 'Trabajo en equipo', explicacion: 'Integra múltiples habilidades.' },
          { titulo: 'Aplicaciones reales', explicacion: 'Rescate, exploración espacial.' }
        ],
        desventajas: [
          { titulo: 'Complejo de construir', explicacion: 'Muchos componentes y conexiones.' },
          { titulo: 'Costo elevado', explicacion: '$50-100 en materiales.' },
          { titulo: 'Tiempo de desarrollo', explicacion: 'Semanas de trabajo.' },
          { titulo: 'Depuración difícil', explicacion: 'Muchos puntos de falla.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Mi Robot Explorador vs Rover Marciano',
        columnas: ['Característica', 'Mi Robot', 'Rover Perseverance'],
        filas: [
          ['Costo', '$50-100', '$2,700 millones'],
          ['Peso', '500g', '1,025 kg'],
          ['Sensores', '3-4 básicos', '23 avanzados'],
          ['Autonomía', '5 minutos', 'Años'],
          ['Comunicación', 'Bluetooth 10m', 'Radio a la Tierra (225M km)']
        ]
      },
      videos: [
        { titulo: 'Rover Perseverance en Marte', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Cómo Construir un Robot Explorador', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Sensores para Robots Autónomos', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Mapeo con Robot Móvil', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 chasis de robot con 4 ruedas', '2 motores DC con encoder', '1 Arduino Nano o ESP32', '1 sensor ultrasónico HC-SR04', '2 sensores IR de borde', '1 módulo Bluetooth HC-05', '1 batería LiPo 7.4V', 'Cables jumper', 'Destornillador', 'Cinta adhesiva fuerte'],
      diseno: 'assets/img/robotica/bas-06/p6-robot-explorador.png',
      vistaDocente: {
        preparacion: [
          'Armar un robot explorador modelo funcional para demostrar.',
          'Preparar área de exploración (1m x 1m con obstáculos y bordes).',
          'Pre-cargar código base en cada Arduino/ESP32.',
          'Tener componentes de repuesto (motores, sensores, baterías).',
          'Instalar app de mapeo en celulares de prueba.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video del rover Perseverance en Marte. Pregunta: ¿qué sensores necesita?',
          '⏱️ 10 min · Explica el diseño: autónomo, detecta obstáculos, no se cae, mapea.',
          '⏱️ 20 min · Los niños arman su robot: chasis, motores, sensores, Arduino, Bluetooth.',
          '⏱️ 10 min · Prueba en el área: ¿explora bien? ¿detecta obstáculos? ¿envía datos?'
        ],
        erroresComunes: [
          '❌ Sensor ultrasónico muy alto: no detecta obstáculos bajos.',
          '❌ Sensores de borde mal calibrados: el robot se cae.',
          '❌ Bluetooth no emparejado: no envía datos al celular.',
          '❌ Batería débil: el robot se detiene a mitad de exploración.',
          '❌ Código sin lógica de exploración: el robot deambula sin sentido.'
        ],
        evaluacion: 'Rúbrica: el robot explora autónomamente (2 pts), detecta obstáculos (1 pt), no se cae (1 pt), envía datos por Bluetooth (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Robot explorador: diseño mi robot autónomo que mapea un área.',
        diseno: 'assets/img/robotica/bas-06/p6-robot-explorador.png',
        materiales: ['Chasis 4 ruedas', '2 motores con encoder', 'Arduino/ESP32', 'Sensor ultrasónico', '2 sensores IR', 'HC-05', 'Batería LiPo'],
        pasos: [
          'Diseña tu robot en papel: dibuja chasis, ubicación de sensores.',
          'Arma el chasis con los 4 motores y ruedas.',
          'Conecta sensores (ultrasónico frontal, IR en bordes).',
          'Conecta el Bluetooth y la batería.',
          'Carga el código de exploración autónoma.',
          'Prueba en el área: ¿explora bien? ¿mapea obstáculos?'
        ],
        mision: 'Construye un robot que explore un área de 1m x 1m en 5 minutos sin caerse ni chocar. ¡Envía el mapa a tu celular!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas06-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_06 = robotica_bas_06;