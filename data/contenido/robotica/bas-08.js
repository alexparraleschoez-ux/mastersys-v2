// ============================================================
// 🤖 ROBÓTICA — 8vo EGB (bas-08) — Formato MIXTO
// Teoría académica + Proyecto práctico
// 2 proyectos por trimestre (6 al año)
// Edad: 13-14 años — Nivel ingeniería básica
// ============================================================

export const robotica_bas_08 = {
  nivel: 'bas-08',
  modulo: 'robotica',
  etiqueta: '8vo EGB',
  proyectos: [

    // ==================== TRIMESTRE 1 ====================
    {
      id: 'rob-bas08-t1-p1',
      titulo: 'Brazo robótico industrial con cinemática',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.8.1.1',
      tiempoMin: 45,
      objetivo: 'Comprender la cinemática de un brazo robótico de 3 grados de libertad y programar movimientos precisos con Arduino.',

      introduccion: `Los brazos robóticos industriales como los de KUKA, ABB y Fanuc ensamblan autos, sueldan piezas y empacan productos en fábricas de todo el mundo. Hoy construirás un mini-brazo de 3 articulaciones (base, hombro, codo) y aprenderás cómo se calculan los ángulos para llegar a una posición exacta.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El brazo robótico más grande del mundo mide 12 metros de altura y puede levantar 2,300 kg. Se usa para construir aviones Boeing y Airbus.'
      },
      paraQueSirve: `• Entender cinemática directa e inversa.
• Programar movimientos precisos con servomotores.
• Conocer aplicaciones industriales de la robótica.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 Grados de Libertad (DOF)',
            contenido: `<p>Cada articulación de un robot es un <strong>grado de libertad</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>1 DOF:</strong> Solo gira en un eje (como un servo).</li>
                <li><strong>3 DOF:</strong> Base + hombro + codo (como un brazo humano).</li>
                <li><strong>6 DOF:</strong> Brazos industriales completos (posición + orientación).</li>
              </ul>
              <p>Más DOF = más flexibilidad, pero más complejo de programar.</p>`
          },
          {
            titulo: '1.2 Cinemática Directa',
            contenido: `<p>Conoces los ángulos de cada articulación → calculas la posición final (X, Y, Z).</p>
              <p><strong>Ejemplo:</strong> Si base=45°, hombro=30°, codo=60° → ¿dónde está la pinza?</p>
              <p>Fórmula simplificada: X = L1·cos(θ1) + L2·cos(θ1+θ2)</p>`
          },
          {
            titulo: '1.3 Cinemática Inversa',
            contenido: `<p>Conoces la posición deseada (X, Y) → calculas los ángulos necesarios.</p>
              <p><strong>Ejemplo:</strong> Quiero que la pinza esté en (20cm, 15cm) → ¿qué ángulos uso?</p>
              <p>Esto es más complejo y requiere trigonometría (ley de cosenos).</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Precisión milimétrica', explicacion: 'Los brazos industriales tienen ±0.1mm de error.' },
        { titulo: 'Repetibilidad', explicacion: 'Pueden hacer el mismo movimiento miles de veces igual.' },
        { titulo: 'Carga útil', explicacion: 'Desde gramos (electrónica) hasta toneladas (autos).' },
        { titulo: 'Velocidad controlada', explicacion: 'Aceleración y desaceleración suaves.' },
        { titulo: 'Programable', explicacion: 'Secuencias de movimientos guardadas.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Automatización industrial', explicacion: 'Producen 24/7 sin cansarse.' },
          { titulo: 'Precisión superior', explicacion: 'Más exactos que un humano.' },
          { titulo: 'Seguridad', explicacion: 'Trabajan en entornos peligrosos.' },
          { titulo: 'Eficiencia', explicacion: 'Reducen costos de producción.' }
        ],
        desventajas: [
          { titulo: 'Costo elevado', explicacion: 'Un brazo industrial cuesta $20,000-$500,000.' },
          { titulo: 'Requiere programación', explicacion: 'Necesita ingenieros especializados.' },
          { titulo: 'Mantenimiento', explicacion: 'Piezas mecánicas se desgastan.' },
          { titulo: 'Rigidez', explicacion: 'Solo hace lo programado, no improvisa.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Brazos Robóticos',
        columnas: ['Tipo', 'DOF', 'Uso', 'Costo'],
        filas: [
          ['Cartesiano', '3 (X,Y,Z)', 'Impresoras 3D, CNC', '$500-$5,000'],
          ['Cilíndrico', '3 (R,θ,Z)', 'Ensamblaje', '$1,000-$10,000'],
          ['Articulado (tu proyecto)', '3-6', 'Soldadura, pintura', '$5,000-$100,000'],
          ['SCARA', '4', 'Electrónica, empaque', '$3,000-$30,000'],
          ['Delta (paralelo)', '3-4', 'Alimentos, farmacia', '$10,000-$50,000']
        ]
      },
      videos: [
        { titulo: 'Brazos Robóticos Industriales Explicados', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Cinemática Directa e Inversa', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Arduino + 3 Servos: Brazo Robótico', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Fábrica Automatizada con Robots', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['3 servomotores SG90 (180°)', '1 Arduino Nano', '1 shield de servos PCA9685 (opcional)', 'Palitos de helado o acrílico (estructura)', 'Tornillos M3 y tuercas', 'Cables jumper', 'Pila 9V con conector', 'Potenciómetros (3) para control manual'],
      diseno: 'assets/img/robotica/bas-08/p1-brazo-industrial.png',
      vistaDocente: {
        preparacion: [
          'Armar un brazo modelo de 3 DOF para demostrar.',
          'Pre-cargar código de cinemática directa en Arduino.',
          'Imprimir plantilla de piezas de acrílico/cartón.',
          'Tener potenciómetros calibrados (0-1023 → 0-180°).'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de fábrica con brazos KUKA. Pregunta: ¿cuántos grados de libertad tienen?',
          '⏱️ 10 min · Explica cinemática directa: ángulos → posición. Dibuja en pizarra.',
          '⏱️ 20 min · Los niños arman el brazo: base (servo 1), hombro (servo 2), codo (servo 3).',
          '⏱️ 10 min · Conectan potenciómetros: cada uno controla un servo. Mueven y observan.'
        ],
        erroresComunes: [
          '❌ Servos sin calibrar: el brazo se mueve raro. Calibrar en 90° antes de armar.',
          '❌ Estructura débil: los servos no tienen fuerza. Usar acrílico o cartón grueso.',
          '❌ Potenciómetros mal conectados: señal inestable. Usar pines analógicos A0-A2.',
          '❌ Alimentación insuficiente: los servos tiemblan. Usar fuente externa de 5V/2A.'
        ],
        evaluacion: 'Rúbrica: el brazo tiene 3 DOF funcionales (3 pts), responde a potenciómetros (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Brazo robótico industrial: programo movimientos precisos con cinemática.',
        diseno: 'assets/img/robotica/bas-08/p1-brazo-industrial.png',
        materiales: ['3 servos SG90', 'Arduino Nano', 'Palitos/acrílico', 'Tornillos M3', '3 potenciómetros'],
        pasos: [
          'Arma la base con el primer servo (gira horizontal).',
          'Monta el hombro (segundo servo) sobre la base.',
          'Conecta el codo (tercer servo) al hombro.',
          'Conecta los 3 potenciómetros a A0, A1, A2.',
          'Carga el código y mueve los potenciómetros.'
        ],
        mision: 'Programa una secuencia: el brazo debe recoger un objeto de la posición A y dejarlo en la posición B automáticamente.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas08-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas08-t1-p2',
      titulo: 'Energía eólica: turbina y generador',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.8.1.2',
      tiempoMin: 45,
      objetivo: 'Construir una turbina eólica que genere electricidad y medir su eficiencia con un multímetro.',

      introduccion: `La energía eólica convierte el viento en electricidad usando turbinas. Ecuador tiene parques eólicos en Villonaco (Loja) y Baltra (Galápagos) que generan energía limpia. Hoy construirás tu propia turbina y medirás cuánta electricidad produce.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'La turbina eólica más grande del mundo (Haliade-X de GE) tiene aspas de 107 metros de largo y genera 12 MW: suficiente para 16,000 hogares.'
      },
      paraQueSirve: `• Entender energías renovables y sostenibilidad.
• Construir un generador eléctrico simple.
• Medir voltaje y corriente con multímetro.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 ¿Cómo Funciona una Turbina Eólica?',
            contenido: `<p>El viento hace girar las aspas → rotación → generador → electricidad:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Aspas:</strong> Capturan la energía cinética del viento.</li>
                <li><strong>Rotor:</strong> Eje que gira con las aspas.</li>
                <li><strong>Generador:</strong> Convierte movimiento en electricidad (ley de Faraday).</li>
                <li><strong>Controlador:</strong> Regula el voltaje para baterías.</li>
              </ul>`
          },
          {
            titulo: '2.2 Ley de Faraday (Inducción Electromagnética)',
            contenido: `<p>Cuando un imán se mueve cerca de una bobina de cobre, genera electricidad. Esto es lo que pasa dentro del generador:</p>
              <ul style="padding-left: 1.5rem;">
                <li>Más vueltas de alambre = más voltaje.</li>
                <li>Imán más fuerte = más corriente.</li>
                <li>Giro más rápido = más potencia.</li>
              </ul>`
          },
          {
            titulo: '2.3 Eficiencia de la Turbina',
            contenido: `<p>No todo el viento se convierte en electricidad. La eficiencia típica es:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Límite de Betz:</strong> Máximo teórico 59.3%.</li>
                <li><strong>Turbinas reales:</strong> 35-45% de eficiencia.</li>
                <li><strong>Tu turbina escolar:</strong> 10-20% (normal).</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Energía limpia', explicacion: 'No produce CO2 ni contaminación.' },
        { titulo: 'Renovable', explicacion: 'El viento no se agota.' },
        { titulo: 'Variable', explicacion: 'Depende del clima (no siempre hay viento).' },
        { titulo: 'Escalable', explicacion: 'Desde turbinas pequeñas hasta parques gigantes.' },
        { titulo: 'Bajo mantenimiento', explicacion: 'Pocas piezas móviles.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Sostenible', explicacion: 'No agota recursos naturales.' },
          { titulo: 'Costo operativo bajo', explicacion: 'El viento es gratis.' },
          { titulo: 'Instalación modular', explicacion: 'Puedes agregar más turbinas.' },
          { titulo: 'Generación distribuida', explicacion: 'Cada casa puede tener la suya.' }
        ],
        desventajas: [
          { titulo: 'Intermitente', explicacion: 'No funciona sin viento.' },
          { titulo: 'Impacto visual', explicacion: 'Turbinas grandes afectan el paisaje.' },
          { titulo: 'Ruido', explicacion: 'Las aspas generan sonido.' },
          { titulo: 'Aves y murciélagos', explicacion: 'Pueden chocar con las aspas.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Energía Eólica vs Solar vs Fósil',
        columnas: ['Característica', 'Eólica', 'Solar', 'Petróleo/Gas'],
        filas: [
          ['Renovable', 'Sí', 'Sí', 'No'],
          ['Emisiones CO2', '0', '0', 'Alto'],
          ['Costo por kWh', '$0.05-0.10', '$0.03-0.08', '$0.10-0.30'],
          ['Disponibilidad', 'Variable (viento)', 'Diurna', '24/7'],
          ['Espacio necesario', 'Grande', 'Medio', 'Pequeño']
        ]
      },
      videos: [
        { titulo: 'Cómo Funciona una Turbina Eólica', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Construye tu Propio Generador Eólico', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Ley de Faraday Explicada', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Parques Eólicos en Ecuador', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 motor DC pequeño (como generador)', '3-4 aspas de plástico o cartón', '1 eje (palito de brocheta)', '1 base de madera o cartón', 'Cables con cocodrilo', '1 LED', '1 multímetro', 'Ventilador (para simular viento)'],
      diseno: 'assets/img/robotica/bas-08/p2-turbina-eolica.png',
      vistaDocente: {
        preparacion: [
          'Armar una turbina modelo funcional para demostrar.',
          'Calibrar multímetros antes de clase.',
          'Tener ventiladores potentes para simular viento.',
          'Imprimir tabla de registro de mediciones.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de parque eólico. Pregunta: ¿cómo convierte viento en electricidad?',
          '⏱️ 10 min · Explica la ley de Faraday: imán + bobina + movimiento = electricidad.',
          '⏱️ 20 min · Los niños arman la turbina: aspas + eje + motor (como generador).',
          '⏱️ 10 min · Prueban con ventilador: miden voltaje con multímetro. ¿Cuánto genera?'
        ],
        erroresComunes: [
          '❌ Aspas muy pesadas: el motor no gira. Usar cartón delgado o plástico.',
          '❌ Motor mal conectado: los cables deben ir al multímetro, no a una pila.',
          '❌ Ventilador muy lejos: poco viento = poco voltaje. Acercar a 30 cm.',
          '❌ Multímetro en escala incorrecta: usar DC 20V, no AC.'
        ],
        evaluacion: 'Rúbrica: la turbina genera voltaje medible (3 pts), explica la ley de Faraday (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Turbina eólica: genero electricidad con el viento.',
        diseno: 'assets/img/robotica/bas-08/p2-turbina-eolica.png',
        materiales: ['Motor DC', 'Aspas', 'Eje', 'Base', 'Cables', 'LED', 'Multímetro'],
        pasos: [
          'Conecta las aspas al eje del motor.',
          'Monta el motor en la base.',
          'Conecta los cables del motor al multímetro (escala DC 20V).',
          'Usa el ventilador: ¿cuántos voltios genera?'
        ],
        mision: 'Diseña aspas más eficientes: prueba con 3, 4 y 5 aspas. ¿Cuál genera más voltaje?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas08-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 2 ====================
    {
      id: 'rob-bas08-t2-p3',
      titulo: 'Realidad Aumentada con marcadores',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.8.2.1',
      tiempoMin: 45,
      objetivo: 'Crear una experiencia de realidad aumentada usando marcadores QR y la cámara del celular.',

      introduccion: `La Realidad Aumentada (AR) superpone objetos virtuales sobre el mundo real. La usas en filtros de Instagram, juegos como Pokémon GO, y en la industria para维修 (mantenimiento) de máquinas. Hoy crearás tu propia app AR con marcadores.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'La primera app de Realidad Aumentada fue "ARQuake" en 2000. Hoy, el mercado de AR vale $30 mil millones y crece 40% anual.'
      },
      paraQueSirve: `• Entender cómo funciona la realidad aumentada.
• Crear experiencias interactivas con marcadores.
• Conocer aplicaciones en educación, medicina y entretenimiento.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Qué es la Realidad Aumentada?',
            contenido: `<p>La AR combina el <strong>mundo real</strong> con <strong>objetos virtuales</strong> en tiempo real:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Realidad Virtual (VR):</strong> Mundo 100% virtual (Oculus, PlayStation VR).</li>
                <li><strong>Realidad Aumentada (AR):</strong> Mundo real + objetos virtuales (Pokémon GO).</li>
                <li><strong>Realidad Mixta (MR):</strong> Objetos virtuales interactúan con el mundo real (HoloLens).</li>
              </ul>`
          },
          {
            titulo: '3.2 Marcadores y Tracking',
            contenido: `<p>Los marcadores son patrones que la cámara reconoce para saber dónde colocar objetos virtuales:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>QR Codes:</strong> Patrones cuadrados con información.</li>
                <li><strong>Image Targets:</strong> Cualquier imagen con buen contraste.</li>
                <li><strong>Surface Detection:</strong> Detecta mesas, pisos, paredes (ARCore, ARKit).</li>
              </ul>`
          },
          {
            titulo: '3.3 Herramientas para Crear AR',
            contenido: `<p>Plataformas gratuitas para principiantes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Unity + Vuforia:</strong> Profesional, requiere programación.</li>
                <li><strong>Spark AR (Meta):</strong> Para filtros de Instagram/Facebook.</li>
                <li><strong>AR.js:</strong> Web-based, funciona en navegador.</li>
                <li><strong>CoSpaces Edu:</strong> Educativo, sin código.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Interactiva', explicacion: 'El usuario interactúa con objetos virtuales.' },
        { titulo: 'En tiempo real', explicacion: 'Los objetos se actualizan al mover la cámara.' },
        { titulo: 'Contextual', explicacion: 'Los objetos virtuales se adaptan al entorno real.' },
        { titulo: 'Inmersiva', explicacion: 'Combina lo real y lo virtual.' },
        { titulo: 'Accesible', explicacion: 'Funciona en celulares comunes.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Educación interactiva', explicacion: 'Libros, museos y clases cobran vida.' },
          { titulo: 'Entretenimiento', explicacion: 'Juegos como Pokémon GO.' },
          { titulo: 'Marketing', explicacion: 'Pruebas virtuales de productos.' },
          { titulo: 'Medicina', explicacion: 'Cirugías guiadas por AR.' }
        ],
        desventajas: [
          { titulo: 'Requiere cámara y procesador', explicacion: 'No funciona en celulares muy viejos.' },
          { titulo: 'Consumo de batería', explicacion: 'La AR gasta mucha energía.' },
          { titulo: 'Precisión limitada', explicacion: 'Los objetos virtuales pueden "flotar".' },
          { titulo: 'Privacidad', explicacion: 'La cámara ve todo tu entorno.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'VR vs AR vs MR',
        columnas: ['Tecnología', 'Mundo Real', 'Objetos Virtuales', 'Ejemplo'],
        filas: [
          ['Realidad Virtual (VR)', 'No', 'Sí (100%)', 'Oculus Quest'],
          ['Realidad Aumentada (AR)', 'Sí', 'Sí (superpuestos)', 'Pokémon GO'],
          ['Realidad Mixta (MR)', 'Sí', 'Sí (interactúan)', 'Microsoft HoloLens'],
          ['Realidad Extendida (XR)', 'Variable', 'Variable', 'Término general']
        ]
      },
      videos: [
        { titulo: 'Realidad Aumentada Explicada', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Crea tu Primera App AR con AR.js', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Pokémon GO: Cómo Funciona la AR', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'AR en la Educación', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/celular por estudiante', 'Acceso a internet', 'Cuenta gratuita en CoSpaces Edu o AR.js', 'Marcadores QR impresos', 'Proyector para demostración'],
      diseno: 'assets/img/robotica/bas-08/p3-realidad-aumentada.png',
      simuladorExterno: 'https://edu.cospaces.io/',
      vistaDocente: {
        preparacion: [
          'Crear cuenta docente en CoSpaces Edu.',
          'Preparar 5-6 marcadores QR impresos (diferentes diseños).',
          'Instalar app CoSpaces en tablets/celulares.',
          'Preparar proyecto AR de ejemplo (un cubo 3D que aparece al escanear).',
          'Verificar que todas las cámaras funcionen.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra Pokémon GO o un filtro de Instagram. Pregunta: ¿cómo superponen objetos virtuales?',
          '⏱️ 10 min · Explica AR: cámara detecta marcador → software coloca objeto 3D en esa posición.',
          '⏱️ 20 min · Los niños crean su proyecto en CoSpaces: suben un modelo 3D (o usan uno de la biblioteca) y lo asocian a un marcador QR.',
          '⏱️ 10 min · Prueban: escanean el marcador con la tablet → aparece el objeto 3D. ¡Toman fotos/videos!'
        ],
        erroresComunes: [
          '❌ Marcador muy pequeño: la cámara no lo detecta. Usar mínimo 10x10 cm.',
          '❌ Poca luz: la AR no funciona bien en oscuridad. Usar luz natural o lámpara.',
          '❌ Marcador arrugado o doblado: debe estar plano para que la cámara lo lea.',
          '❌ Objeto 3D muy pesado (muchos polígonos): la app se vuelve lenta. Usar modelos simples.'
        ],
        evaluacion: 'Rúbrica: el marcador detecta el objeto 3D (3 pts), el objeto se ve estable (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Realidad Aumentada: creo una experiencia AR con marcadores QR.',
        diseno: 'assets/img/robotica/bas-08/p3-realidad-aumentada.png',
        materiales: ['Tablet/celular', 'CoSpaces Edu', 'Marcadores QR impresos'],
        pasos: [
          'Abre CoSpaces Edu y crea un nuevo proyecto AR.',
          'Elige un objeto 3D de la biblioteca (animal, vehículo, etc.).',
          'Asocia el objeto a un marcador QR.',
          'Imprime el marcador y escanéalo con la tablet.',
          '¡El objeto 3D aparece en tu mesa!'
        ],
        mision: 'Crea una experiencia AR educativa: un marcador que muestre el sistema solar con los planetas girando.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas08-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas08-t2-p4',
      titulo: 'Vehículos autónomos: sensores LIDAR',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.8.2.2',
      tiempoMin: 45,
      objetivo: 'Simular un vehículo autónomo con sensor LIDAR que detecta obstáculos y evita colisiones.',

      introduccion: `Los autos autónomos como los de Tesla, Waymo y Cruise usan LIDAR (Light Detection and Ranging) para "ver" el entorno. Hoy simularás un vehículo que detecta obstáculos y frena automáticamente, igual que un auto de verdad.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El LIDAR del Waymo One emite 2.4 millones de pulsos láser por segundo y puede detectar objetos a 200 metros de distancia con precisión de 2 cm.'
      },
      paraQueSirve: `• Entender cómo los autos autónomos perciben el entorno.
• Simular detección de obstáculos con LIDAR.
• Programar lógica de evasión de colisiones.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 ¿Qué es el LIDAR?',
            contenido: `<p><strong>LIDAR</strong> = Light Detection and Ranging. Emite pulsos de luz láser y mide cuánto tardan en rebotar:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Emisor:</strong> Dispara un pulso láser.</li>
                <li><strong>Receptor:</strong> Detecta el eco (reflejo).</li>
                <li><strong>Cálculo:</strong> Distancia = (velocidad de luz × tiempo) / 2.</li>
              </ul>
              <p>Resultado: un "mapa 3D" del entorno llamado nube de puntos.</p>`
          },
          {
            titulo: '4.2 Niveles de Autonomía',
            contenido: `<p>La SAE define 6 niveles de conducción autónoma:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Nivel 0:</strong> Sin autonomía (tú conduces).</li>
                <li><strong>Nivel 1:</strong> Asistencia (crucero adaptativo).</li>
                <li><strong>Nivel 2:</strong> Autonomía parcial (Tesla Autopilot).</li>
                <li><strong>Nivel 3:</strong> Autonomía condicional (Waymo).</li>
                <li><strong>Nivel 4:</strong> Alta autonomía (en zonas específicas).</li>
                <li><strong>Nivel 5:</strong> Autonomía total (sin volante).</li>
              </ul>`
          },
          {
            titulo: '4.3 Simulación de Vehículo Autónomo',
            contenido: `<p>Vamos a simular un auto que:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Avanza en línea recta.</li>
                <li>El LIDAR escanea 360° cada 0.1 segundos.</li>
                <li>Si detecta obstáculo a <2 metros → frena.</li>
                <li>Si no hay obstáculo → acelera.</li>
                <li>Si el obstáculo está a la izquierda → gira derecha (y viceversa).</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Alta precisión', explicacion: 'Detecta objetos a 200m con ±2cm de error.' },
        { titulo: '360° de cobertura', explicacion: 'Escanea todo el entorno.' },
        { titulo: 'Funciona de noche', explicacion: 'No depende de luz visible.' },
        { titulo: 'Genera mapa 3D', explicacion: 'Nube de puntos para navegación.' },
        { titulo: 'Costo elevado', explicacion: 'Un LIDAR cuesta $1,000-$75,000.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Seguridad', explicacion: 'Reduce accidentes por error humano (94% de choques).' },
          { titulo: 'Eficiencia', explicacion: 'Optimiza rutas y reduce consumo de combustible.' },
          { titulo: 'Accesibilidad', explicacion: 'Personas con discapacidad pueden "conducir".' },
          { titulo: 'Menos tráfico', explicacion: 'Los autos autónomos se comunican entre sí.' }
        ],
        desventajas: [
          { titulo: 'Costo alto', explicacion: 'Sensores LIDAR son caros.' },
          { titulo: 'Clima adverso', explicacion: 'Lluvia, nieve y niebla afectan los sensores.' },
          { titulo: 'Regulación legal', explicacion: 'Leyes aún no claras en muchos países.' },
          { titulo: 'Ética', explicacion: '¿Qué hace el auto si debe elegir entre atropellar a 1 o 5 personas?' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Sensores de Vehículos Autónomos',
        columnas: ['Sensor', 'Alcance', 'Precisión', 'Clima', 'Costo'],
        filas: [
          ['LIDAR', '200 m', '±2 cm', 'Afectado por lluvia', '$1,000-75,000'],
          ['Cámara', '100 m', '±10 cm', 'Afectado por luz', '$100-500'],
          ['Radar', '250 m', '±30 cm', 'Funciona en lluvia', '$200-1,000'],
          ['Ultrasónico', '5 m', '±1 cm', 'Funciona en lluvia', '$10-50']
        ]
      },
      videos: [
        { titulo: 'Cómo Funciona el LIDAR en Autos Autónomos', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Waymo: Auto Autónomo Nivel 4', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Tesla Autopilot vs Waymo', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Ética de los Autos Autónomos', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a simulador web de vehículos autónomos', 'Proyector', 'Mapa impreso con obstáculos', 'Guía de programación de lógica de evasión'],
      diseno: 'assets/img/robotica/bas-08/p4-vehiculo-autonomo.png',
      simuladorExterno: 'https://self-driving-car-simulator.com/',
      vistaDocente: {
        preparacion: [
          'Crear cuenta en simulador web de vehículos autónomos.',
          'Preparar mapa con 5-6 obstáculos (conos, peatones, otros autos).',
          'Imprimir guía de lógica de evasión (if-else).',
          'Verificar que todas las tablets/PC tengan internet.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de Waymo conduciendo solo. Pregunta: ¿cómo "ve" el camino?',
          '⏱️ 10 min · Explica LIDAR: pulsos láser + tiempo de retorno = distancia.',
          '⏱️ 20 min · Los niños programan la lógica del auto en el simulador: si obstáculo <2m → frenar.',
          '⏱️ 10 min · Prueban el simulador: el auto debe evitar todos los obstáculos sin chocar.'
        ],
        erroresComunes: [
          '❌ Lógica de evasión incompleta: el auto frena pero no gira. Agregar dirección.',
          '❌ Umbral de distancia muy alto: el auto frena muy lejos. Usar 2 metros.',
          '❌ No considerar velocidad: el auto frena de golpe. Agregar desaceleración gradual.',
          '❌ Obstáculos muy juntos: el auto no tiene tiempo de reaccionar. Separar 3+ metros.'
        ],
        evaluacion: 'Rúbrica: el auto evita 4+ obstáculos (3 pts), la lógica de evasión es correcta (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Vehículo autónomo: programo un auto que detecta obstáculos con LIDAR.',
        diseno: 'assets/img/robotica/bas-08/p4-vehiculo-autonomo.png',
        materiales: ['Tablet/PC', 'Simulador web', 'Mapa de obstáculos', 'Guía de lógica'],
        pasos: [
          'Abre el simulador de vehículo autónomo.',
          'Programa la lógica: si distancia < 2m → frenar.',
          'Agrega dirección: si obstáculo a la izquierda → girar derecha.',
          'Prueba el simulador: ¿el auto evita todos los obstáculos?'
        ],
        mision: 'Programa un auto que complete un circuito de 1 km sin chocar. ¡Usa LIDAR, cámara y radar!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas08-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 3 ====================
    {
      id: 'rob-bas08-t3-p5',
      titulo: 'Robótica submarina: ROV (Vehículo Operado Remotamente)',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.8.3.1',
      tiempoMin: 45,
      objetivo: 'Diseñar un ROV (Remotely Operated Vehicle) que pueda explorar el fondo del mar y transmitir video.',

      introduccion: `Los ROV son robots submarinos controlados desde un barco. Se usan para explorar el fondo del mar, reparar tuberías de petróleo, rescatar objetos perdidos y estudiar vida marina. El ROV más famoso, "Jason", ha explorado el Titanic a 3,800 metros de profundidad.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El ROV "Nereus" exploró la Fosa de las Marianas (10,902 m de profundidad) en 2009. La presión allí es 1,000 veces mayor que en la superficie.'
      },
      paraQueSirve: `• Entender robótica en ambientes extremos.
• Diseñar un vehículo resistente al agua.
• Conocer aplicaciones en oceanografía y rescate.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 ¿Qué es un ROV?',
            contenido: `<p><strong>ROV</strong> = Remotely Operated Vehicle (Vehículo Operado Remotamente):</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Control:</strong> Operado por humanos desde un barco (no autónomo).</li>
                <li><strong>Energía:</strong> Cable umbilical que da energía y transmite datos.</li>
                <li><strong>Cámara:</strong> Transmite video en tiempo real.</li>
                <li><strong>Brazos:</strong> Algunos tienen manipuladores para agarrar objetos.</li>
              </ul>`
          },
          {
            titulo: '5.2 Desafíos del Ambiente Submarino',
            contenido: `<p>El mar es un ambiente hostil para los robots:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Presión:</strong> Aumenta 1 atmósfera cada 10 metros de profundidad.</li>
                <li><strong>Corrosión:</strong> El agua salada oxida los metales.</li>
                <li><strong>Visibilidad:</strong> La luz no penetra más de 200 metros.</li>
                <li><strong>Temperatura:</strong> Puede ser cercana a 0°C en el fondo.</li>
                <li><strong>Corrientes:</strong> Mueven el ROV y dificultan el control.</li>
              </ul>`
          },
          {
            titulo: '5.3 Diseño de un ROV Escolar',
            contenido: `<p>Vamos a diseñar un ROV simple:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Flotabilidad:</strong> Debe ser neutra (ni flota ni se hunde).</li>
                <li><strong>Propulsión:</strong> 2-4 motores con hélices (como drones pero bajo el agua).</li>
                <li><strong>Impermeabilización:</strong> Caja sellada con silicona para electrónica.</li>
                <li><strong>Cámara:</strong> Webcam USB dentro de la caja (transmite por cable).</li>
                <li><strong>Control:</strong> Joystick conectado por cable umbilical.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Resistente al agua', explicacion: 'Caja sellada con silicona y O-rings.' },
        { titulo: 'Flotabilidad neutra', explicacion: 'Ni flota ni se hunde (como un submarino).' },
        { titulo: 'Propulsión vectorial', explicacion: 'Motores en diferentes direcciones para maniobrar.' },
        { titulo: 'Cable umbilical', explicacion: 'Transmite energía y datos al mismo tiempo.' },
        { titulo: 'Cámara HD', explicacion: 'Transmite video en tiempo real.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Exploración profunda', explicacion: 'Llega donde los humanos no pueden.' },
          { titulo: 'Seguridad', explicacion: 'No arriesga vidas humanas.' },
          { titulo: 'Operación continua', explicacion: 'Puede trabajar 24/7.' },
          { titulo: 'Precisión', explicacion: 'Manipuladores para tareas delicadas.' }
        ],
        desventajas: [
          { titulo: 'Costo elevado', explicacion: 'ROVs profesionales cuestan $100,000+.' },
          { titulo: 'Cable limitante', explicacion: 'El umbilical puede enredarse.' },
          { titulo: 'Mantenimiento complejo', explicacion: 'Sellos y electrónica requieren cuidado.' },
          { titulo: 'Visibilidad limitada', explicacion: 'Agua turbia reduce la cámara.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'ROV vs AUV vs Submarino Tripulado',
        columnas: ['Tipo', 'Control', 'Profundidad', 'Costo', 'Uso'],
        filas: [
          ['ROV', 'Remoto (cable)', 'Hasta 6,000 m', '$50,000-5M', 'Inspección, rescate'],
          ['AUV', 'Autónomo', 'Hasta 4,000 m', '$100,000-10M', 'Mapeo, investigación'],
          ['Submarino tripulado', 'Humano', 'Hasta 11,000 m', '$1M-100M', 'Exploración, turismo'],
          ['ROV escolar (tu proyecto)', 'Remoto (cable)', 'Hasta 10 m', '$100-500', 'Educación']
        ]
      },
      videos: [
        { titulo: 'ROVs: Exploración del Fondo Marino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Jason ROV: Explorando el Titanic', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Construye tu Propio ROV Escolar', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Fosa de las Marianas: Nereus ROV', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 caja plástica sellada (para electrónica)', '2-4 motores DC pequeños con hélices', '1 webcam USB', 'Cable umbilical (10 m)', 'Joystick USB', 'Silicona impermeable', 'Pesos (tuercas) para flotabilidad', 'Batería recargable'],
      diseno: 'assets/img/robotica/bas-08/p5-rov-submarino.png',
      vistaDocente: {
        preparacion: [
          'Armar un ROV modelo funcional (caja sellada con motores).',
          'Preparar tanque de agua (piscina inflable pequeña) para pruebas.',
          'Verificar que la webcam funcione dentro de la caja sellada.',
          'Tener pesos de repuesto para ajustar flotabilidad.',
          'Preparar video de ROVs reales en acción.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video del ROV Jason explorando el Titanic. Pregunta: ¿cómo funciona bajo el agua?',
          '⏱️ 10 min · Explica los desafíos: presión, corrosión, visibilidad, flotabilidad.',
          '⏱️ 20 min · Los niños diseñan su ROV en papel: ubicación de motores, cámara, pesos.',
          '⏱️ 10 min · Prueba en el tanque: ¿flota? ¿se hunde? ¿se mueve? Ajustan pesos.'
        ],
        erroresComunes: [
          '❌ Caja mal sellada: entra agua y daña la electrónica. Usar silicona generosamente.',
          '❌ Flotabilidad incorrecta: el ROV se hunde o flota demasiado. Ajustar pesos.',
          '❌ Motores mal orientados: el ROV gira en círculos. Alinear hélices.',
          '❌ Cable umbilical muy corto: limita el movimiento. Usar 10+ metros.',
          '❌ Webcam sin iluminación: no se ve nada bajo el agua. Agregar LEDs.'
        ],
        evaluacion: 'Rúbrica: el ROV flota neutro (2 pts), se mueve con los motores (2 pts), la cámara transmite (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'ROV submarino: diseño un robot que explora el fondo del mar.',
        diseno: 'assets/img/robotica/bas-08/p5-rov-submarino.png',
        materiales: ['Caja plástica', 'Motores DC', 'Webcam', 'Cable umbilical', 'Joystick', 'Silicona', 'Pesos'],
        pasos: [
          'Diseña tu ROV en papel: dónde van los motores, cámara, pesos.',
          'Sella la caja con silicona (impermeabiliza la electrónica).',
          'Instala los motores y la webcam dentro.',
          'Conecta el cable umbilical al joystick.',
          'Prueba en el tanque: ajusta pesos hasta que flote neutro.'
        ],
        mision: 'Tu ROV debe sumergirse a 1 metro de profundidad, moverse en 4 direcciones y transmitir video claro.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas08-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas08-t3-p6',
      titulo: 'Domótica: casa inteligente con Arduino',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.8.3.2',
      tiempoMin: 45,
      objetivo: 'Automatizar funciones de una casa (luces, temperatura, seguridad) usando Arduino y sensores.',

      introduccion: `La domótica (del latín "domus" = casa) automatiza funciones del hogar: luces que se encienden solas, termostatos inteligentes, cerraduras con huella digital. Hoy construirás un sistema domótico simple con Arduino que controle luces y detecte intrusos.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El mercado de casas inteligentes crecerá de $80 mil millones (2023) a $174 mil millones (2025). Amazon Alexa, Google Home y Apple HomeKit son los líderes.'
      },
      paraQueSirve: `• Automatizar tareas del hogar.
• Ahorrar energía con sensores.
• Mejorar la seguridad con alarmas.
• Controlar dispositivos desde el celular.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 ¿Qué es la Domótica?',
            contenido: `<p><strong>Domótica</strong> = automatización del hogar usando tecnología:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Iluminación:</strong> Luces que se encienden con movimiento o voz.</li>
                <li><strong>Climatización:</strong> Termostatos que ajustan la temperatura solos.</li>
                <li><strong>Seguridad:</strong> Cámaras, sensores de movimiento, alarmas.</li>
                <li><strong>Entretenimiento:</strong> Cine en casa, música ambiente.</li>
                <li><strong>Electrodomésticos:</strong> Nevera que pide leche sola.</li>
              </ul>`
          },
          {
            titulo: '6.2 Protocolos de Comunicación',
            contenido: `<p>Los dispositivos domóticos se comunican entre sí:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>WiFi:</strong> Rápido, pero gasta mucha energía.</li>
                <li><strong>Bluetooth:</strong> Corto alcance, bajo consumo.</li>
                <li><strong>Zigbee:</strong> Bajo consumo, malla (mesh), ideal para sensores.</li>
                <li><strong>Z-Wave:</strong> Similar a Zigbee, más usado en EE.UU.</li>
                <li><strong>MQTT:</strong> Protocolo ligero para IoT (Internet de las Cosas).</li>
              </ul>`
          },
          {
            titulo: '6.3 Proyecto: Casa Inteligente con Arduino',
            contenido: `<p>Vamos a automatizar:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Luz automática:</strong> Sensor LDR enciende LED cuando hay oscuridad.</li>
                <li><strong>Alarma de intrusos:</strong> Sensor PIR detecta movimiento y activa buzzer.</li>
                <li><strong>Control de temperatura:</strong> DHT11 mide temp, ventilador se enciende si >25°C.</li>
                <li><strong>Control por voz (opcional):</strong> Módulo Bluetooth recibe comandos.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Automatización', explicacion: 'Dispositivos funcionan solos.' },
        { titulo: 'Control remoto', explicacion: 'Desde celular o voz.' },
        { titulo: 'Eficiencia energética', explicacion: 'Apaga luces y equipos no usados.' },
        { titulo: 'Seguridad', explicacion: 'Alarmas y cámaras 24/7.' },
        { titulo: 'Confort', explicacion: 'Temperatura y iluminación ideales.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Ahorro de energía', explicacion: 'Luces y equipos se apagan solos.' },
          { titulo: 'Seguridad mejorada', explicacion: 'Alarmas y cámaras disuaden ladrones.' },
          { titulo: 'Confort', explicacion: 'Temperatura y luz automáticas.' },
          { titulo: 'Accesibilidad', explicacion: 'Personas con discapacidad controlan todo por voz.' }
        ],
        desventajas: [
          { titulo: 'Costo inicial', explicacion: 'Dispositivos inteligentes son caros.' },
          { titulo: 'Complejidad', explicacion: 'Requiere configuración y mantenimiento.' },
          { titulo: 'Privacidad', explicacion: 'Datos personales en la nube.' },
          { titulo: 'Dependencia de internet', explicacion: 'Sin WiFi, algunos dispositivos no funcionan.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Sistemas Domóticos Populares',
        columnas: ['Sistema', 'Protocolo', 'Precio', 'Facilidad'],
        filas: [
          ['Amazon Alexa', 'WiFi + Zigbee', '$50-200', 'Muy fácil'],
          ['Google Home', 'WiFi + Thread', '$50-200', 'Muy fácil'],
          ['Apple HomeKit', 'WiFi + Thread', '$100-300', 'Fácil'],
          ['Home Assistant', 'WiFi + Zigbee + Z-Wave', '$0 (open source)', 'Complejo'],
          ['Arduino (tu proyecto)', 'WiFi + Bluetooth', '$50-100', 'Educativo']
        ]
      },
      videos: [
        { titulo: 'Casa Inteligente con Arduino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Domótica para Principiantes', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Alexa vs Google Home vs HomeKit', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Sensores PIR para Alarma', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 Arduino Nano', '1 sensor LDR (luz)', '1 sensor PIR (movimiento)', '1 sensor DHT11 (temperatura)', '1 LED', '1 buzzer', '1 ventilador DC pequeño', 'Cables jumper', 'Protoboard', 'Resistencias 220Ω y 10kΩ'],
      diseno: 'assets/img/robotica/bas-08/p6-casa-inteligente.png',
      vistaDocente: {
        preparacion: [
          'Armar un sistema domótico modelo funcional para demostrar.',
          'Pre-cargar código de ejemplo en Arduino (luz automática + alarma).',
          'Tener sensores de repuesto (PIR y LDR son delicados).',
          'Preparar escenario: cuarto oscuro para probar LDR, movimiento para PIR.',
          'Imprimir diagrama de conexiones para cada mesa.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de casa inteligente. Pregunta: ¿qué dispositivos ves?',
          '⏱️ 10 min · Explica domótica: automatización + control remoto + eficiencia.',
          '⏱️ 20 min · Los niños arman el sistema: LDR → LED (luz automática), PIR → buzzer (alarma).',
          '⏱️ 10 min · Prueban: oscurecen el cuarto (LED se enciende), se mueven (buzzer suena).'
        ],
        erroresComunes: [
          '❌ LDR sin resistencia: lectura inestable. Usar divisor de voltaje con 10kΩ.',
          '❌ PIR mal calibrado: detecta movimiento constante. Ajustar sensibilidad con potenciómetro.',
          '❌ LED sin resistencia: se quema. Siempre usar 220Ω en serie.',
          '❌ Buzzer conectado al revés: no suena. Verificar polaridad (+ y -).',
          '❌ Código sin delays: el Arduino se satura. Usar delays de 100-500ms.'
        ],
        evaluacion: 'Rúbrica: la luz se enciende en oscuridad (2 pts), la alarma detecta movimiento (2 pts), explicación de domótica (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Casa inteligente: automatizo luces y alarma con Arduino.',
        diseno: 'assets/img/robotica/bas-08/p6-casa-inteligente.png',
        materiales: ['Arduino Nano', 'Sensor LDR', 'Sensor PIR', 'LED', 'Buzzer', 'Cables', 'Protoboard'],
        pasos: [
          'Conecta el LDR al pin A0 (luz ambiental).',
          'Conecta el PIR al pin 2 (detección de movimiento).',
          'Conecta LED al pin 9 y buzzer al pin 10.',
          'Carga el código: si oscuro → LED on, si movimiento → buzzer on.',
          'Prueba: oscurece el cuarto y muévete frente al sensor.'
        ],
        mision: 'Agrega control de temperatura: si >25°C, enciende el ventilador automáticamente.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas08-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_08 = robotica_bas_08;