// ============================================================
// 🤖 ROBÓTICA — 9no EGB (bas-09) — Formato MIXTO
// Teoría académica + Proyecto práctico
// 2 proyectos por trimestre (6 al año)
// Edad: 14-15 años — Nivel avanzado
// ============================================================

export const robotica_bas_09 = {
  nivel: 'bas-09',
  modulo: 'robotica',
  etiqueta: '9no EGB',
  proyectos: [

    // ==================== TRIMESTRE 1 ====================
    {
      id: 'rob-bas09-t1-p1',
      titulo: 'Robots colaborativos (Cobots) en la industria',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.9.1.1',
      tiempoMin: 45,
      objetivo: 'Comprender la diferencia entre robots industriales tradicionales y cobots, y programar un cobot simulado para trabajar junto a humanos.',

      introduccion: `Los Cobots (robots colaborativos) son robots diseñados para trabajar **junto a humanos** de forma segura, sin jaulas de protección. A diferencia de los robots industriales tradicionales que son peligrosos, los cobots tienen sensores de fuerza que los detienen si tocan a una persona. Marcas como Universal Robots, KUKA y ABB lideran esta revolución.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El mercado de cobots crecerá de $1.2 mil millones (2023) a $8.5 mil millones (2030). Se usan en ensamblaje de autos, empaque de alimentos, y hasta en cirugías médicas.'
      },
      paraQueSirve: `• Diferenciar robots industriales de cobots.
• Programar movimientos seguros para colaboración humano-robot.
• Entender sensores de fuerza y parada de emergencia.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 ¿Qué es un Cobot?',
            contenido: `<p><strong>Cobot = Robot Colaborativo</strong>. Diseñado para:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Trabajar junto a humanos</strong> sin barreras físicas.</li>
                <li><strong>Sentir fuerza</strong>: se detiene si toca algo inesperado.</li>
                <li><strong>Fácil programación</strong>: se enseña moviéndolo con la mano (lead-through).</li>
                <li><strong>Versátil</strong>: puede hacer múltiples tareas cambiando el "end-effector" (herramienta final).</li>
              </ul>`
          },
          {
            titulo: '1.2 Diferencias: Robot Industrial vs Cobot',
            contenido: `<table style="width:100%; border-collapse:collapse; margin-top:0.5rem;">
              <tr style="background:#1e293b;"><th style="padding:0.5rem;">Característica</th><th style="padding:0.5rem;">Robot Industrial</th><th style="padding:0.5rem;">Cobot</th></tr>
              <tr><td style="padding:0.5rem; border:1px solid #334155;">Seguridad</td><td style="padding:0.5rem; border:1px solid #334155;">Requiere jaula</td><td style="padding:0.5rem; border:1px solid #334155;">Trabaja junto a humanos</td></tr>
              <tr><td style="padding:0.5rem; border:1px solid #334155;">Peso</td><td style="padding:0.5rem; border:1px solid #334155;">100-1000 kg</td><td style="padding:0.5rem; border:1px solid #334155;">10-50 kg</td></tr>
              <tr><td style="padding:0.5rem; border:1px solid #334155;">Programación</td><td style="padding:0.5rem; border:1px solid #334155;">Código complejo</td><td style="padding:0.5rem; border:1px solid #334155;">Lead-through (guiado manual)</td></tr>
              <tr><td style="padding:0.5rem; border:1px solid #334155;">Costo</td><td style="padding:0.5rem; border:1px solid #334155;">$50,000-500,000</td><td style="padding:0.5rem; border:1px solid #334155;">$20,000-50,000</td></tr>
              <tr><td style="padding:0.5rem; border:1px solid #334155;">Flexibilidad</td><td style="padding:0.5rem; border:1px solid #334155;">Tarea fija</td><td style="padding:0.5rem; border:1px solid #334155;">Múltiples tareas</td></tr>
            </table>`
          },
          {
            titulo: '1.3 Sensores de Seguridad en Cobots',
            contenido: `<p>Los cobots usan múltiples sensores para proteger a los humanos:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Sensor de fuerza/torque:</strong> Detecta colisiones y se detiene en milisegundos.</li>
                <li><strong>Cámara 3D:</strong> Ve la presencia humana y reduce velocidad.</li>
                <li><strong>Láser de seguridad:</strong> Crea una "burbuja" virtual alrededor del robot.</li>
                <li><strong>Parada de emergencia:</strong> Botón rojo que detiene todo inmediatamente.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Seguridad intrínseca', explicacion: 'Diseñado para no lastimar humanos.' },
        { titulo: 'Fácil reprogramación', explicacion: 'Se enseña moviéndolo con la mano.' },
        { titulo: 'Ligero y portable', explicacion: 'Se puede mover entre tareas.' },
        { titulo: 'Sensores avanzados', explicacion: 'Fuerza, visión, láser.' },
        { titulo: 'Colaborativo', explicacion: 'Trabaja CON humanos, no en vez de ellos.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'No requiere jaula', explicacion: 'Ahorra espacio en la fábrica.' },
          { titulo: 'Fácil de usar', explicacion: 'Operarios sin programación pueden usarlo.' },
          { titulo: 'Flexible', explicacion: 'Cambia de tarea rápidamente.' },
          { titulo: 'Menor costo', explicacion: 'Más accesible para PYMES.' }
        ],
        desventajas: [
          { titulo: 'Menor carga útil', explicacion: 'Máximo 10-20 kg (vs 100+ kg industrial).' },
          { titulo: 'Menor velocidad', explicacion: 'Más lento por seguridad.' },
          { titulo: 'Alcance limitado', explicacion: 'Brazo más corto.' },
          { titulo: 'Precisión menor', explicacion: '±0.1mm vs ±0.01mm industrial.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Marcas de Cobots Populares',
        columnas: ['Marca', 'Modelo', 'Carga', 'Alcance', 'Precio'],
        filas: [
          ['Universal Robots', 'UR5e', '5 kg', '850 mm', '$35,000'],
          ['KUKA', 'LBR iiwa', '7 kg', '800 mm', '$45,000'],
          ['ABB', 'YuMi', '0.5 kg (cada brazo)', '559 mm', '$50,000'],
          ['Techman', 'TM5-900', '6 kg', '900 mm', '$30,000'],
          ['Franka Emika', 'Panda', '3 kg', '855 mm', '$40,000']
        ]
      },
      videos: [
        { titulo: 'Cobots: El Futuro de la Manufactura', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Universal Robots UR5 en Acción', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Programación Lead-Through de Cobots', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Seguridad en Robots Colaborativos', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a simulador web de cobots', 'Proyector', 'Guía de programación de cobots', 'Diagramas de zonas de seguridad'],
      diseno: 'assets/img/robotica/bas-09/p1-cobot.png',
      simuladorExterno: 'https://www.universal-robots.com/simulator/',
      vistaDocente: {
        preparacion: [
          'Crear cuenta en simulador web de cobots (Universal Robots o similar).',
          'Preparar escenario de fábrica simulada con "trabajador humano" (avatar).',
          'Imprimir guía de comandos: mover, agarrar, soltar, detectar fuerza.',
          'Verificar que todas las tablets/PC tengan internet.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de cobot trabajando junto a humano. Pregunta: ¿por qué no tiene jaula?',
          '⏱️ 10 min · Explica diferencias: robot industrial (rápido, peligroso, jaula) vs cobot (lento, seguro, colaborativo).',
          '⏱️ 20 min · Los niños programan el cobot en el simulador: tarea de ensamblaje con "trabajador humano" cerca.',
          '⏱️ 10 min · Prueban sensores de fuerza: el cobot se detiene al "tocar" al humano. Ajustan velocidad.'
        ],
        erroresComunes: [
          '❌ Velocidad muy alta: el cobot es peligroso. Máximo 250 mm/s cerca de humanos.',
          '❌ Zona de trabajo muy grande: el cobot puede golpear al humano. Limitar alcance.',
          '❌ Sensor de fuerza desactivado: el cobot no se detiene al tocar. Siempre activado.',
          '❌ Programación compleja: los cobots deben ser simples. Usar lead-through.'
        ],
        evaluacion: 'Rúbrica: el cobot completa la tarea sin "lastimar" al humano (3 pts), usa sensores de fuerza correctamente (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Cobots: programo un robot colaborativo que trabaja seguro junto a humanos.',
        diseno: 'assets/img/robotica/bas-09/p1-cobot.png',
        materiales: ['Tablet/PC', 'Simulador web de cobots', 'Guía de comandos'],
        pasos: [
          'Abre el simulador de cobots en el navegador.',
          'Programa la tarea: mover pieza de A a B.',
          'Agrega "trabajador humano" en la zona de trabajo.',
          'Configura sensores de fuerza: si toca humano → detener.',
          'Prueba: el cobot debe trabajar sin lastimar al humano.'
        ],
        mision: 'Programa un cobot que ensamble 3 piezas mientras un "humano" trabaja al lado. ¡El cobot debe detenerse si se acerca demasiado!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas09-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas09-t1-p2',
      titulo: 'Hidrógeno verde: energía del futuro',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.9.1.2',
      tiempoMin: 45,
      objetivo: 'Comprender cómo se produce hidrógeno verde mediante electrólisis y construir una celda de combustible simple.',

      introduccion: `El hidrógeno verde se produce usando electricidad renovable (solar, eólica) para separar el agua en hidrógeno y oxígeno (electrólisis). Luego, el hidrógeno se usa en celdas de combustible para generar electricidad limpia. Es el "combustible del futuro" para autos, aviones y fábricas.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El primer auto de hidrógeno, el Toyota Mirai, recorre 650 km con un tanque lleno y solo emite vapor de agua. ¡No contamina nada!'
      },
      paraQueSirve: `• Entender energías limpias y sostenibilidad.
• Construir una celda de combustible simple.
• Conocer aplicaciones del hidrógeno en transporte.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 ¿Qué es el Hidrógeno Verde?',
            contenido: `<p>El hidrógeno (H₂) es el elemento más abundante del universo, pero en la Tierra está combinado con oxígeno (agua, H₂O). Para obtenerlo:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Electrólisis:</strong> Pasamos electricidad por agua → se separa en H₂ y O₂.</li>
                <li><strong>Si la electricidad es renovable</strong> (solar, eólica) → "hidrógeno verde".</li>
                <li><strong>Si es de gas natural</strong> → "hidrógeno gris" (contamina).</li>
              </ul>`
          },
          {
            titulo: '2.2 Celdas de Combustible',
            contenido: `<p>Una celda de combustible hace el proceso inverso: combina H₂ + O₂ → genera electricidad + agua:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ánodo:</strong> El hidrógeno entra y se separa en protones y electrones.</li>
                <li><strong>Membrana:</strong> Solo deja pasar protones, no electrones.</li>
                <li><strong>Cátodo:</strong> Los electrones viajan por un cable (¡electricidad!) y se recombinan con oxígeno → agua.</li>
              </ul>
              <p><strong>Ecuación:</strong> 2H₂ + O₂ → 2H₂O + electricidad</p>`
          },
          {
            titulo: '2.3 Aplicaciones del Hidrógeno',
            contenido: `<p>El hidrógeno verde se usa en:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Transporte:</strong> Autos (Toyota Mirai), buses, trenes, aviones.</li>
                <li><strong>Industria:</strong> Producción de acero, químicos, fertilizantes.</li>
                <li><strong>Almacenamiento:</strong> Guarda energía solar/eólica para cuando no hay sol/viento.</li>
                <li><strong>Edificios:</strong> Calefacción y electricidad para hogares.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Cero emisiones', explicacion: 'Solo produce agua como subproducto.' },
        { titulo: 'Alta densidad energética', explicacion: '1 kg de H₂ = 33 kWh (vs 12 kWh de gasolina).' },
        { titulo: 'Renovable', explicacion: 'Se produce con energía solar/eólica.' },
        { titulo: 'Almacenable', explicacion: 'Se guarda en tanques para usar después.' },
        { titulo: 'Versátil', explicacion: 'Sirve para transporte, industria, edificios.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'No contamina', explicacion: 'Solo emite vapor de agua.' },
          { titulo: 'Abundante', explicacion: 'El agua es la fuente (70% del planeta).' },
          { titulo: 'Rápido repostaje', explicacion: '5 minutos vs 30 min de cargar batería eléctrica.' },
          { titulo: 'Largo alcance', explicacion: '600-800 km por tanque.' }
        ],
        desventajas: [
          { titulo: 'Costo alto', explicacion: 'Producción y almacenamiento caros.' },
          { titulo: 'Infraestructura limitada', explicacion: 'Pocas estaciones de hidrógeno.' },
          { titulo: 'Almacenamiento difícil', explicacion: 'Requiere tanques a alta presión (700 bar).' },
          { titulo: 'Eficiencia menor', explicacion: '30-40% vs 80-90% de baterías eléctricas.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Hidrógeno Verde vs Gris vs Azul',
        columnas: ['Tipo', 'Fuente', 'Emisiones CO2', 'Costo', 'Futuro'],
        filas: [
          ['Verde', 'Electrólisis con renovables', '0', 'Alto ($5-8/kg)', 'Ideal'],
          ['Gris', 'Gas natural', 'Alto (10 kg CO2/kg H2)', 'Bajo ($1-2/kg)', 'A eliminar'],
          ['Azul', 'Gas natural + captura CO2', 'Medio (1-2 kg CO2/kg H2)', 'Medio ($2-4/kg)', 'Transición'],
          ['Rosa', 'Nuclear + electrólisis', '0', 'Medio', 'Prometedor']
        ]
      },
      videos: [
        { titulo: 'Hidrógeno Verde Explicado', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Electrólisis del Agua en Casa', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Toyota Mirai: Auto de Hidrógeno', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Celdas de Combustible Funcionando', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['2 lápices (electrodos de grafito)', '1 vaso con agua', 'Sal (electrolito)', '1 batería 9V', 'Cables con cocodrilo', '2 tubos de ensayo pequeños', 'Soporte para tubos'],
      diseno: 'assets/img/robotica/bas-09/p2-hidrogeno-verde.png',
      vistaDocente: {
        preparacion: [
          'Armar un equipo de electrólisis de demostración.',
          'Verificar que los lápices tengan grafito (no madera).',
          'Preparar sal y agua en recipientes separados.',
          'Tener tubos de ensayo limpios y secos.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de auto de hidrógeno. Pregunta: ¿qué sale del tubo de escape? (Respuesta: vapor de agua)',
          '⏱️ 10 min · Explica electrólisis: electricidad + agua → hidrógeno + oxígeno.',
          '⏱️ 20 min · Los niños arman el equipo: lápices en agua con sal, conectados a batería 9V. Tubos de ensayo sobre los lápices para capturar gases.',
          '⏱️ 10 min · Observan burbujas: más en el cátodo (H₂) que en el ánodo (O₂). Prueba del hidrógeno: acercar fósforo (¡pop!).'
        ],
        erroresComunes: [
          '❌ Agua sin sal: no conduce electricidad. Agregar 1 cucharada de sal.',
          '❌ Lápices con madera: el grafito debe estar expuesto. Pelar 2 cm.',
          '❌ Cables mal conectados: no hay corriente. Verificar polaridad.',
          '❌ Tubos de ensayo llenos de aire: no capturan gas. Llenar con agua antes.'
        ],
        evaluacion: 'Rúbrica: el equipo produce burbujas (2 pts), identifica H₂ y O₂ (2 pts), explica electrólisis (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Hidrógeno verde: produzco combustible limpio con electrólisis.',
        diseno: 'assets/img/robotica/bas-09/p2-hidrogeno-verde.png',
        materiales: ['2 lápices', 'Vaso con agua', 'Sal', 'Batería 9V', 'Cables', 'Tubos de ensayo'],
        pasos: [
          'Llena el vaso con agua y agrega 1 cucharada de sal.',
          'Pela 2 cm de madera de cada lápiz (expón el grafito).',
          'Conecta los lápices a la batería 9V con cables.',
          'Coloca tubos de ensayo sobre los lápices para capturar gases.',
          'Observa: ¿dónde hay más burbujas? Ese es el hidrógeno.'
        ],
        mision: 'Demuestra que el gas del cátodo es hidrógeno: acerca un fósforo encendido (con ayuda del profesor). ¡Debe hacer "pop"!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas09-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 2 ====================
    {
      id: 'rob-bas09-t2-p3',
      titulo: 'Realidad Virtual (VR) y robótica',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.9.2.1',
      tiempoMin: 45,
      objetivo: 'Crear un entorno de realidad virtual simple y controlar un robot virtual con comandos de voz o gestos.',

      introduccion: `La Realidad Virtual (VR) te sumerge en un mundo 100% digital usando un casco especial. Se usa en videojuegos, entrenamiento médico, diseño arquitectónico y... ¡robótica! Hoy controlarás un robot virtual en un entorno VR usando tu celular.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Los cirujanos usan VR para practicar operaciones complejas antes de hacerlas en pacientes reales. El error quirúrgico se reduce en 40%.'
      },
      paraQueSirve: `• Entender la diferencia entre VR, AR y MR.
• Crear un entorno VR simple con A-Frame.
• Controlar un robot virtual con comandos.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Qué es la Realidad Virtual?',
            contenido: `<p>La VR te sumerge en un <strong>mundo digital completo</strong>:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Casco VR:</strong> Oculus Quest, HTC Vive, PlayStation VR.</li>
                <li><strong>Aislamiento:</strong> No ves el mundo real, solo el virtual.</li>
                <li><strong>Interacción:</strong> Controladores de mano, seguimiento ocular.</li>
                <li><strong>Aplicaciones:</strong> Juegos, entrenamiento, terapia, educación.</li>
              </ul>`
          },
          {
            titulo: '3.2 VR vs AR vs MR',
            contenido: `<p>Tres tecnologías diferentes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>VR (Virtual):</strong> 100% digital. Ej: Oculus Quest, videojuegos inmersivos.</li>
                <li><strong>AR (Aumentada):</strong> Digital sobre real. Ej: Pokémon GO, filtros de Instagram.</li>
                <li><strong>MR (Mixta):</strong> Digital interactúa con real. Ej: Microsoft HoloLens, Apple Vision Pro.</li>
              </ul>`
          },
          {
            titulo: '3.3 A-Frame: VR para Web',
            contenido: `<p>A-Frame es un framework gratuito para crear VR en el navegador:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Sin instalar nada:</strong> Funciona en cualquier navegador.</li>
                <li><strong>HTML simple:</strong> Usas etiquetas como &lt;a-box&gt;, &lt;a-sphere&gt;.</li>
                <li><strong>Compatible con cascos VR:</strong> Oculus, HTC, etc.</li>
                <li><strong>Gratis y open source:</strong> Mantenido por Mozilla.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Inmersión total', explicacion: 'Te sientes dentro del mundo virtual.' },
        { titulo: 'Interacción 3D', explicacion: 'Puedes moverte y tocar objetos.' },
        { titulo: 'Aislamiento sensorial', explicacion: 'No ves el mundo real.' },
        { titulo: 'Seguimiento de movimiento', explicacion: '6 grados de libertad (6DOF).' },
        { titulo: 'Aplicaciones educativas', explicacion: 'Entrenamiento médico, simulaciones.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Entrenamiento seguro', explicacion: 'Practicas sin riesgos (cirugía, vuelo).' },
          { titulo: 'Experiencias inmersivas', explicacion: 'Viajes virtuales a Marte, fondo del mar.' },
          { titulo: 'Terapia', explicacion: 'Tratamiento de fobias, PTSD.' },
          { titulo: 'Colaboración remota', explicacion: 'Reuniones en VR con avatares.' }
        ],
        desventajas: [
          { titulo: 'Mareo por movimiento', explicacion: 'Algunos usuarios se marean.' },
          { titulo: 'Costo de equipos', explicacion: 'Cascos VR cuestan $300-1000.' },
          { titulo: 'Aislamiento social', explicacion: 'No ves a las personas reales.' },
          { titulo: 'Contenido limitado', explicacion: 'Menos apps que en celular/PC.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'VR vs AR vs MR',
        columnas: ['Característica', 'VR', 'AR', 'MR'],
        filas: [
          ['Mundo real visible', 'No', 'Sí', 'Sí'],
          ['Objetos virtuales', '100%', 'Superpuestos', 'Interactúan con real'],
          ['Equipo', 'Casco VR', 'Celular/tablet', 'Casco MR'],
          ['Ejemplo', 'Oculus Quest', 'Pokémon GO', 'HoloLens'],
          ['Uso principal', 'Juegos, entrenamiento', 'Marketing, educación', 'Industria, medicina']
        ]
      },
      videos: [
        { titulo: 'Realidad Virtual Explicada', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'A-Frame: Crea tu Primer Mundo VR', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'VR en la Educación y Medicina', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Oculus Quest vs HTC Vive', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/celular por estudiante', 'Acceso a internet', 'Cuenta gratuita en A-Frame (aframe.io)', 'Proyector para demostración', 'Guía de comandos VR'],
      diseno: 'assets/img/robotica/bas-09/p3-realidad-virtual.png',
      simuladorExterno: 'https://aframe.io/',
      vistaDocente: {
        preparacion: [
          'Crear proyecto de ejemplo en A-Frame (entorno VR simple con robot).',
          'Verificar que todas las tablets/celulares tengan internet.',
          'Preparar guía de etiquetas A-Frame: &lt;a-box&gt;, &lt;a-sphere&gt;, &lt;a-cylinder&gt;.',
          'Tener cascos VR de cartón (Google Cardboard) opcionales para experiencia inmersiva.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de alguien usando VR. Pregunta: ¿qué ves? ¿qué sientes?',
          '⏱️ 10 min · Explica VR vs AR vs MR con ejemplos cotidianos.',
          '⏱️ 20 min · Los niños crean su entorno VR en A-Frame: suelo, paredes, robot virtual.',
          '⏱️ 10 min · Prueban en el celular: mueven el teléfono para mirar alrededor. ¡Están dentro del mundo VR!'
        ],
        erroresComunes: [
          '❌ Etiquetas mal escritas: A-Frame es sensible a mayúsculas. Usar &lt;a-box&gt; no &lt;a-Box&gt;.',
          '❌ Sin internet: A-Frame necesita cargar librerías. Verificar conexión.',
          '❌ Objetos muy grandes: el mundo VR se ve raro. Usar escala 1-2 metros.',
          '❌ No probar en celular: algunos navegadores de PC no soportan VR. Usar Chrome en Android.'
        ],
        evaluacion: 'Rúbrica: el entorno VR tiene 3+ objetos (2 pts), el robot es visible y movible (3 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Realidad Virtual: creo un mundo VR y controlo un robot virtual.',
        diseno: 'assets/img/robotica/bas-09/p3-realidad-virtual.png',
        materiales: ['Tablet/celular', 'aframe.io', 'Guía de comandos'],
        pasos: [
          'Abre aframe.io en tu navegador.',
          'Crea un entorno: suelo (&lt;a-plane&gt;), paredes (&lt;a-box&gt;).',
          'Agrega un robot virtual (&lt;a-box&gt; con textura).',
          'Prueba en el celular: mueve el teléfono para mirar alrededor.',
          'Agrega comandos: toca el robot para que se mueva.'
        ],
        mision: 'Crea un entorno VR de una fábrica con un robot que se mueve cuando lo tocas. ¡Usa colores y texturas!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas09-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas09-t2-p4',
      titulo: 'Vehículos eléctricos y robótica',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.9.2.2',
      tiempoMin: 45,
      objetivo: 'Construir un vehículo eléctrico simple con motor DC y comprender la diferencia entre autos eléctricos y de combustión.',

      introduccion: `Los vehículos eléctricos (EVs) usan baterías y motores eléctricos en vez de gasolina y motor de combustión. Tesla, BYD y Nissan lideran esta revolución. Hoy construirás un mini-EV con motor DC y entenderás por qué son el futuro del transporte.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El Tesla Model S puede acelerar de 0 a 100 km/h en 2.1 segundos, más rápido que un Ferrari. ¡Los autos eléctricos son más rápidos que los deportivos!'
      },
      paraQueSirve: `• Diferenciar vehículos eléctricos de combustión.
• Construir un mini-EV con motor DC.
• Entender baterías y autonomía.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 ¿Cómo Funciona un Auto Eléctrico?',
            contenido: `<p>Componentes principales:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Batería (pack de litio):</strong> Almacena energía eléctrica. Típico: 60-100 kWh.</li>
                <li><strong>Motor eléctrico:</strong> Convierte electricidad en movimiento. Eficiencia: 90%.</li>
                <li><strong>Inversor:</strong> Convierte DC (batería) a AC (motor).</li>
                <li><strong>Sistema de recuperación:</strong> Al frenar, el motor genera electricidad y recarga la batería.</li>
              </ul>
              <p><strong>Ventaja vs combustión:</strong> Motor eléctrico tiene 90% eficiencia vs 30% de gasolina.</p>`
          },
          {
            titulo: '4.2 Baterías de Litio',
            contenido: `<p>Las baterías de los EVs son de iones de litio:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Alta densidad:</strong> Mucha energía en poco peso.</li>
                <li><strong>Recargables:</strong> 1000-2000 ciclos de carga.</li>
                <li><strong>Sin efecto memoria:</strong> Puedes cargarlas en cualquier momento.</li>
                <li><strong>Costo:</strong> $150-200 por kWh (bajando cada año).</li>
              </ul>
              <p><strong>Autonomía típica:</strong> 300-500 km por carga completa.</p>`
          },
          {
            titulo: '4.3 Construcción de Mini-EV',
            contenido: `<p>Vamos a construir un vehículo eléctrico simple:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Chasis:</strong> Cartón o plástico reciclado.</li>
                <li><strong>Motor:</strong> DC 3-6V (de juguete).</li>
                <li><strong>Batería:</strong> 2 pilas AA (3V) o 4 pilas AA (6V).</li>
                <li><strong>Ruedas:</strong> Tapas de botella o ruedas de juguete.</li>
                <li><strong>Control:</strong> Interruptor simple o potenciómetro para velocidad.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Cero emisiones', explicacion: 'No produce CO2 al conducir.' },
        { titulo: 'Silencioso', explicacion: 'Motor eléctrico casi no hace ruido.' },
        { titulo: 'Aceleración instantánea', explicacion: 'Torque máximo desde 0 RPM.' },
        { titulo: 'Bajo mantenimiento', explicacion: 'Menos piezas móviles que combustión.' },
        { titulo: 'Recarga en casa', explicacion: 'No necesitas gasolinera.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Ecológico', explicacion: 'No contamina el aire.' },
          { titulo: 'Económico', explicacion: 'Electricidad más barata que gasolina.' },
          { titulo: 'Eficiente', explicacion: '90% vs 30% de combustión.' },
          { titulo: 'Tecnológico', explicacion: 'Autopiloto, actualizaciones OTA.' }
        ],
        desventajas: [
          { titulo: 'Autonomía limitada', explicacion: '300-500 km vs 800 km de gasolina.' },
          { titulo: 'Tiempo de recarga', explicacion: '30 min (rápido) vs 5 min (gasolina).' },
          { titulo: 'Costo inicial alto', explicacion: '$30,000-100,000.' },
          { titulo: 'Infraestructura', explicacion: 'Pocas estaciones de carga en algunas zonas.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Eléctrico vs Combustión vs Híbrido',
        columnas: ['Característica', 'Eléctrico (EV)', 'Combustión', 'Híbrido'],
        filas: [
          ['Combustible', 'Electricidad', 'Gasolina/Diésel', 'Ambos'],
          ['Emisiones', '0 (local)', 'Alto', 'Medio'],
          ['Autonomía', '300-500 km', '600-800 km', '500-700 km'],
          ['Tiempo "repostaje"', '30 min (carga rápida)', '5 min', '5 min (gas)'],
          ['Costo por km', '$0.03-0.05', '$0.10-0.15', '$0.07-0.10']
        ]
      },
      videos: [
        { titulo: 'Cómo Funciona un Auto Eléctrico', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Tesla vs Gasolina: Comparación', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Construye tu Propio Auto Eléctrico', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Baterías de Litio Explicadas', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 motor DC 3-6V', '2-4 pilas AA con portapilas', 'Cartón o plástico para chasis', '4 ruedas (tapas de botella o de juguete)', '2 ejes (palitos de brocheta)', 'Interruptor simple', 'Cables con cocodrilo', 'Cinta adhesiva'],
      diseno: 'assets/img/robotica/bas-09/p4-vehiculo-electrico.png',
      vistaDocente: {
        preparacion: [
          'Armar un mini-EV modelo funcional para demostrar.',
          'Verificar que todos los motores DC funcionen.',
          'Tener pilas de repuesto (se agotan rápido).',
          'Preparar pista de prueba (mesa larga o piso).',
          'Imprimir diagrama de conexiones eléctricas.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de Tesla acelerando. Pregunta: ¿por qué es tan rápido?',
          '⏱️ 10 min · Explica: motor eléctrico (90% eficiencia) vs combustión (30%). Baterías de litio.',
          '⏱️ 20 min · Los niños arman su mini-EV: chasis, motor, ruedas, batería, interruptor.',
          '⏱️ 10 min · Prueba en la pista: ¿cuánto corre con 2 pilas? ¿Y con 4 pilas? Miden distancia.'
        ],
        erroresComunes: [
          '❌ Motor mal conectado: no gira. Verificar polaridad (+ y -).',
          '❌ Ruedas pegadas al chasis: no giran. Las ruedas deben girar LIBRES en los ejes.',
          '❌ Batería débil: el auto no se mueve. Usar pilas nuevas.',
          '❌ Ejes torcidos: el auto va en curva. Alinear bien las ruedas.',
          '❌ Interruptor mal conectado: no enciende. Verificar circuito cerrado.'
        ],
        evaluacion: 'Rúbrica: el vehículo se mueve (3 pts), explica diferencia EV vs combustión (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Vehículo eléctrico: construyo un mini-EV con motor DC y baterías.',
        diseno: 'assets/img/robotica/bas-09/p4-vehiculo-electrico.png',
        materiales: ['Motor DC', 'Pilas AA', 'Cartón', 'Ruedas', 'Ejes', 'Interruptor', 'Cables'],
        pasos: [
          'Arma el chasis con cartón (rectángulo 15x10 cm).',
          'Conecta el motor DC al centro del chasis.',
          'Instala las 4 ruedas en los ejes (palitos de brocheta).',
          'Conecta las pilas al motor con interruptor.',
          'Prueba: ¿cuánto corre tu mini-EV?'
        ],
        mision: 'Haz que tu mini-EV recorra 2 metros en línea recta. ¡Prueba con 2 pilas y luego con 4 pilas! ¿Cuál va más rápido?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas09-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 3 ====================
    {
      id: 'rob-bas09-t3-p5',
      titulo: 'Robótica espacial: rovers en Marte',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.9.3.1',
      tiempoMin: 45,
      objetivo: 'Diseñar y simular un rover marciano que explore terreno difícil y envíe datos a la Tierra.',

      introduccion: `Los rovers marcianos como Perseverance, Curiosity y Zhurong son robots autónomos que exploran Marte. Tienen cámaras, brazos robóticos, taladros y laboratorios químicos. Hoy diseñarás tu propio rover y simularás una misión de exploración.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El rover Perseverance tardó 7 meses en llegar a Marte (225 millones de km). La señal de radio tarda 11 minutos en llegar a la Tierra, ¡no se puede controlar en tiempo real!'
      },
      paraQueSirve: `• Entender los desafíos de la robótica espacial.
• Diseñar un rover para terreno difícil.
• Simular una misión de exploración autónoma.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 Desafíos de la Robótica Espacial',
            contenido: `<p>Los robots en el espacio enfrentan:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Gravedad:</strong> Marte tiene 38% de la gravedad terrestre. Los rovers deben ser ligeros pero estables.</li>
                <li><strong>Temperatura:</strong> De -125°C (noche) a 20°C (día). Los componentes deben soportar extremos.</li>
                <li><strong>Radiación:</strong> Sin atmósfera protectora, la electrónica se daña. Se usa blindaje especial.</li>
                <li><strong>Polvo:</strong> El polvo marciano se mete en todas partes. Se usan sellos especiales.</li>
                <li><strong>Comunicación:</strong> 11 minutos de retraso. El rover debe ser autónomo.</li>
              </ul>`
          },
          {
            titulo: '5.2 Rovers Marcianos Famosos',
            contenido: `<p>Misión tras misión:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Sojourner (1997):</strong> Primer rover en Marte. Tamaño de un horno microondas.</li>
                <li><strong>Spirit y Opportunity (2004):</strong> Gemelos. Opportunity funcionó 15 años (esperaban 90 días).</li>
                <li><strong>Curiosity (2012):</strong> Tamaño de un auto pequeño. Laboratorio químico completo.</li>
                <li><strong>Perseverance (2021):</strong> Busca signos de vida antigua. Tiene un helicóptero (Ingenuity).</li>
                <li><strong>Zhurong (2021):</strong> Primer rover chino en Marte.</li>
              </ul>`
          },
          {
            titulo: '5.3 Diseño de un Rover',
            contenido: `<p>Componentes esenciales:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Chasis:</strong> Resistente, ligero (aluminio, titanio).</li>
                <li><strong>Ruedas:</strong> Grandes, con tracción, independientes (6 ruedas típico).</li>
                <li><strong>Cámaras:</strong> Navegación (2) + científica (1) + panorámica (1).</li>
                <li><strong>Brazo robótico:</strong> Para tomar muestras de rocas.</li>
                <li><strong>Generador:</strong> RTG (generador termoeléctrico de radioisótopos) o paneles solares.</li>
                <li><strong>Computadora:</strong> Procesa datos y toma decisiones autónomas.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Autonomía total', explicacion: 'No se puede controlar en tiempo real (11 min de retraso).' },
        { titulo: 'Resistencia extrema', explicacion: 'Soporta -125°C a +20°C, radiación, polvo.' },
        { titulo: 'Larga duración', explicacion: 'Diseñado para años de operación.' },
        { titulo: 'Instrumentos científicos', explicacion: 'Cámaras, espectrómetros, taladros.' },
        { titulo: 'Comunicación satelital', explicacion: 'Envía datos a orbitadores, luego a Tierra.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Exploración sin riesgo humano', explicacion: 'No se ponen vidas en peligro.' },
          { titulo: 'Operación continua', explicacion: '24/7, años sin descanso.' },
          { titulo: 'Datos científicos', explicacion: 'Analiza rocas, atmósfera, busca vida.' },
          { titulo: 'Prepara misiones humanas', explicacion: 'Encuentra agua, recursos para futuros astronautas.' }
        ],
        desventajas: [
          { titulo: 'Costo elevadísimo', explicacion: '$2,700 millones (Perseverance).' },
          { titulo: 'Tiempo de viaje', explicacion: '7 meses solo para llegar.' },
          { titulo: 'Comunicación limitada', explicacion: '11 minutos de retraso, ancho de banda bajo.' },
          { titulo: 'Reparación imposible', explicacion: 'Si algo falla, no se puede arreglar.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Rovers Marcianos',
        columnas: ['Rover', 'Año', 'Peso', 'Duración Esperada', 'Duración Real'],
        filas: [
          ['Sojourner', '1997', '11.5 kg', '7 días', '83 días'],
          ['Spirit', '2004', '185 kg', '90 días', '6 años'],
          ['Opportunity', '2004', '185 kg', '90 días', '15 años'],
          ['Curiosity', '2012', '899 kg', '2 años', '12+ años (activo)'],
          ['Perseverance', '2021', '1,025 kg', '2 años', '3+ años (activo)']
        ]
      },
      videos: [
        { titulo: 'Perseverance: Misión en Marte', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Cómo Funciona un Rover Marciano', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Ingenuity: Helicóptero en Marte', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Futuro: Humanos en Marte', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a simulador web de Marte', 'Proyector', 'Guía de diseño de rovers', 'Mapa topográfico de Marte impreso'],
      diseno: 'assets/img/robotica/bas-09/p5-rover-marciano.png',
      simuladorExterno: 'https://mars.nasa.gov/participate/send-your-name/future',
      vistaDocente: {
        preparacion: [
          'Crear cuenta en simulador web de Marte (NASA o similar).',
          'Preparar mapa topográfico de Marte con cráteres, montañas, valles.',
          'Imprimir guía de diseño de rovers (componentes, peso, energía).',
          'Verificar que todas las tablets/PC tengan internet.',
          'Preparar video de Perseverance aterrizando en Marte.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de aterrizaje de Perseverance. Pregunta: ¿por qué tarda 7 minutos en aterrizar?',
          '⏱️ 10 min · Explica desafíos: gravedad, temperatura, radiación, comunicación.',
          '⏱️ 20 min · Los niños diseñan su rover en papel: 6 ruedas, cámaras, brazo, generador.',
          '⏱️ 10 min · Simulan la misión en el simulador web: el rover debe llegar a un cráter específico.'
        ],
        erroresComunes: [
          '❌ Rover muy pesado: se hunde en arena marciana. Máximo 1000 kg.',
          '❌ Pocas ruedas: se voltea en terreno irregular. Usar 6 ruedas independientes.',
          '❌ Sin autonomía: no puede esperar 11 minutos por comandos. Debe decidir solo.',
          '❌ Energía insuficiente: paneles solares se cubren de polvo. Usar RTG (nuclear).',
          '❌ Comunicación débil: no envía datos a la Tierra. Usar orbitadores como relay.'
        ],
        evaluacion: 'Rúbrica: el diseño tiene todos los componentes (3 pts), la simulación completa la misión (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Rover marciano: diseño un robot para explorar Marte.',
        diseno: 'assets/img/robotica/bas-09/p5-rover-marciano.png',
        materiales: ['Tablet/PC', 'Simulador web de Marte', 'Guía de diseño', 'Mapa topográfico'],
        pasos: [
          'Diseña tu rover: 6 ruedas, 2 cámaras navegación, 1 cámara científica, brazo robótico.',
          'Elige energía: paneles solares o RTG (nuclear).',
          'Abre el simulador web de Marte.',
          'Programa la misión: llegar al cráter Jezero en 30 días.',
          'Ejecuta la simulación: ¿tu rover completa la misión?'
        ],
        mision: 'Diseña un rover que pueda explorar el cráter Jezero (donde Perseverance está) y encontrar signos de vida antigua.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas09-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas09-t3-p6',
      titulo: 'Smart Cities: ciudades inteligentes con IoT',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.9.3.2',
      tiempoMin: 45,
      objetivo: 'Diseñar un sistema de ciudad inteligente con sensores IoT para tráfico, contaminación y seguridad.',

      introduccion: `Las Smart Cities (ciudades inteligentes) usan tecnología IoT (Internet de las Cosas) para mejorar la vida urbana: semáforos que se adaptan al tráfico, sensores de contaminación, iluminación eficiente, seguridad con cámaras inteligentes. Hoy diseñarás tu propia smart city.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Singapur es la ciudad más inteligente del mundo (2024). Tiene 110,000 cámaras IoT, semáforos adaptativos y sensores de calidad del aire en cada esquina.'
      },
      paraQueSirve: `• Entender el concepto de Smart City.
• Diseñar sistemas IoT para problemas urbanos.
• Conocer aplicaciones reales de tecnología en ciudades.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 ¿Qué es una Smart City?',
            contenido: `<p>Una <strong>ciudad inteligente</strong> usa tecnología para:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Movilidad:</strong> Semáforos adaptativos, transporte público en tiempo real, bicicletas compartidas.</li>
                <li><strong>Medio ambiente:</strong> Sensores de calidad del aire, gestión de residuos, energía renovable.</li>
                <li><strong>Seguridad:</strong> Cámaras inteligentes, iluminación adaptativa, respuesta rápida de emergencias.</li>
                <li><strong>Servicios:</strong> Gobierno digital, salud conectada, educación en línea.</li>
              </ul>`
          },
          {
            titulo: '6.2 Sensores IoT en la Ciudad',
            contenido: `<p>Dispositivos conectados que recopilan datos:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Semáforos inteligentes:</strong> Cámaras detectan tráfico y ajustan tiempos de luz.</li>
                <li><strong>Sensores de aire:</strong> Miden CO2, PM2.5, ozono en tiempo real.</li>
                <li><strong>Contenedores de basura:</strong> Sensores de llenado optimizan rutas de recolección.</li>
                <li><strong>Iluminación:</strong> Se enciende solo cuando hay personas (ahorro 60% energía).</li>
                <li><strong>Estacionamiento:</strong> Sensores en cada puesto indican disponibilidad.</li>
              </ul>`
          },
          {
            titulo: '6.3 Diseño de tu Smart City',
            contenido: `<p>Vamos a diseñar una ciudad inteligente:</p>
              <ol style="padding-left: 1.5rem;">
                <li><strong>Identifica problemas:</strong> Tráfico, contaminación, seguridad, residuos.</li>
                <li><strong>Propón soluciones IoT:</strong> Sensores, cámaras, actuadores.</li>
                <li><strong>Conecta todo:</strong> Datos van a una plataforma central (dashboard).</li>
                <li><strong>Automatiza:</strong> El sistema toma decisiones (semáforos, iluminación).</li>
                <li><strong>Mide resultados:</strong> ¿Mejoró el tráfico? ¿Bajó la contaminación?</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Conectada', explicacion: 'Miles de sensores IoT recopilan datos 24/7.' },
        { titulo: 'Eficiente', explicacion: 'Optimiza recursos (energía, agua, transporte).' },
        { titulo: 'Sostenible', explicacion: 'Reduce emisiones y residuos.' },
        { titulo: 'Segura', explicacion: 'Monitoreo constante de emergencias.' },
        { titulo: 'Inclusiva', explicacion: 'Servicios para todos los ciudadanos.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Mejor calidad de vida', explicacion: 'Menos tráfico, aire limpio, seguridad.' },
          { titulo: 'Eficiencia energética', explicacion: 'Ahorro 30-40% en electricidad.' },
          { titulo: 'Respuesta rápida', explicacion: 'Emergencias atendidas en minutos.' },
          { titulo: 'Datos para decisiones', explicacion: 'Gobierno basado en evidencia.' }
        ],
        desventajas: [
          { titulo: 'Costo elevado', explicacion: 'Infraestructura IoT cuesta millones.' },
          { titulo: 'Privacidad', explicacion: 'Cámaras y sensores recopilan datos personales.' },
          { titulo: 'Ciberseguridad', explicacion: 'Hackers pueden atacar sistemas críticos.' },
          { titulo: 'Brecha digital', explicacion: 'No todos tienen acceso a tecnología.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Ciudad Tradicional vs Smart City',
        columnas: ['Aspecto', 'Ciudad Tradicional', 'Smart City'],
        filas: [
          ['Semáforos', 'Tiempo fijo', 'Adaptativos al tráfico'],
          ['Basura', 'Recolección fija', 'Sensores de llenado'],
          ['Iluminación', 'Encendida toda la noche', 'Solo cuando hay personas'],
          ['Tráfico', 'Sin monitoreo', 'Cámaras + apps en tiempo real'],
          ['Emergencias', 'Llamada manual', 'Detección automática']
        ]
      },
      videos: [
        { titulo: 'Smart Cities: El Futuro Urbano', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Singapur: Ciudad Más Inteligente', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'IoT en Ciudades Inteligentes', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Sensores Urbanos Explicados', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a simulador web de Smart City', 'Proyector', 'Mapa de ciudad para diseñar', 'Guía de sensores IoT'],
      diseno: 'assets/img/robotica/bas-09/p6-smart-city.png',
      simuladorExterno: 'https://www.cityzenith.com/smart-city-platform/',
      vistaDocente: {
        preparacion: [
          'Crear cuenta en simulador web de Smart City (CityZenith o similar).',
          'Preparar mapa de ciudad con problemas: tráfico, contaminación, seguridad.',
          'Imprimir guía de sensores IoT (tipos, funciones, costos).',
          'Verificar que todas las tablets/PC tengan internet.',
          'Preparar video de Singapur como smart city.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de Singapur. Pregunta: ¿qué tecnologías ves?',
          '⏱️ 10 min · Explica Smart City: IoT + datos + automatización = ciudad eficiente.',
          '⏱️ 20 min · Los niños diseñan su smart city en el simulador: agregan sensores, semáforos, cámaras.',
          '⏱️ 10 min · Prueban: ¿mejoró el tráfico? ¿Bajó la contaminación? Ajustan y optimizan.'
        ],
        erroresComunes: [
          '❌ Pocos sensores: no hay suficientes datos. Agregar más en zonas críticas.',
          '❌ Sensores mal ubicados: no detectan problemas. Usar mapa de calor.',
          '❌ Sin automatización: los datos no se usan. Conectar a actuadores (semáforos, luces).',
          '❌ Ignorar privacidad: cámaras en todas partes. Zonas sensibles sin vigilancia.',
          '❌ Costo ignorado: sensores caros en todas partes. Priorizar zonas críticas.'
        ],
        evaluacion: 'Rúbrica: la ciudad tiene 5+ sensores IoT (2 pts), los problemas mejoran (3 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Smart City: diseño una ciudad inteligente con sensores IoT.',
        diseno: 'assets/img/robotica/bas-09/p6-smart-city.png',
        materiales: ['Tablet/PC', 'Simulador web', 'Mapa de ciudad', 'Guía de sensores'],
        pasos: [
          'Abre el simulador de Smart City.',
          'Identifica problemas: tráfico, contaminación, seguridad.',
          'Agrega sensores IoT: semáforos adaptativos, sensores de aire, cámaras.',
          'Conecta todo a un dashboard central.',
          'Prueba: ¿mejoró la ciudad? Ajusta y optimiza.'
        ],
        mision: 'Diseña una smart city que reduzca el tráfico en 30% y la contaminación en 20%. ¡Usa sensores IoT!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas09-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_09 = robotica_bas_09;