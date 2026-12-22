// ============================================================
// 🤖 ROBÓTICA — 5to EGB (bas-05) — Formato MIXTO REALIZABLE
// Proyectos únicos (no repetidos con 3ro ni 4to EGB)
// Materiales reciclados - Presupuesto máximo $20
// Edad: 10-11 años — Magnetismo, comunicación y energía
// ============================================================

export const robotica_bas_05 = {
  nivel: 'bas-05',
  modulo: 'robotica',
  etiqueta: '5to EGB',
  proyectos: [

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 1 - PROYECTO 1
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas05-t1-p1',
      titulo: 'Brújula magnética casera',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.5.1.1',
      tiempoMin: 45,
      presupuestoEstimado: '$2 (100% reciclado)',
      objetivo: 'Construir una brújula funcional usando una aguja imantada, comprendiendo el campo magnético terrestre y cómo los imanes orientan objetos metálicos.',

      introduccion: `Desde hace más de 2,000 años, los marineros usan brújulas para no perderse en el mar. Una brújula es simplemente una aguja imantada que siempre apunta al norte. Hoy construirás tu propia brújula con materiales que tienes en casa y descubrirás el poder invisible del magnetismo terrestre.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Los chinos inventaron la brújula hace más de 2,000 años. Al principio la usaban para Feng Shui (adivinar el futuro), ¡no para navegar! Los árabes fueron los primeros en usarla para orientarse en el mar.'
      },
      paraQueSirve: `• Entender cómo funciona el campo magnético de la Tierra.
• Aprender a imantar objetos metálicos.
• Orientarse en la naturaleza sin GPS.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 ¿Qué es un Imán?',
            contenido: `<p>Un imán es un objeto que <strong>atrae metales</strong> como hierro, níquel y cobalto:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Polos:</strong> Todo imán tiene polo Norte (N) y polo Sur (S).</li>
                <li><strong>Atracción:</strong> Polos opuestos se atraen (N con S).</li>
                <li><strong>Repulsión:</strong> Polos iguales se repelen (N con N, S con S).</li>
                <li><strong>Campo magnético:</strong> Fuerza invisible que rodea al imán.</li>
              </ul>`
          },
          {
            titulo: '1.2 Cómo Imantar una Aguja',
            contenido: `<p>Puedes convertir una aguja de coser en un imán temporal:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Toma una aguja de acero (no de aluminio).</li>
                <li>Frota un imán sobre la aguja <strong>siempre en la misma dirección</strong> (50 veces).</li>
                <li>¡Listo! La aguja ahora es un imán débil.</li>
              </ol>
              <p><strong>¿Por qué funciona?</strong> Al frotar, alineas los "dominios magnéticos" dentro del metal.</p>`
          },
          {
            titulo: '1.3 El Campo Magnético Terrestre',
            contenido: `<p>La Tierra es como un imán gigante:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Núcleo de hierro:</strong> El centro de la Tierra es hierro líquido en movimiento.</li>
                <li><strong>Genera campo magnético:</strong> Como un imán, pero enorme.</li>
                <li><strong>Polos magnéticos:</strong> Cerca de los polos geográficos (Norte y Sur).</li>
                <li><strong>Protege la Tierra:</strong> El campo magnético nos protege de la radiación solar.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Apunta al norte', explicacion: 'La aguja imantada se alinea con el campo magnético terrestre.' },
        { titulo: 'Flotante', explicacion: 'La aguja flota sobre el agua para reducir fricción.' },
        { titulo: 'Temporal', explicacion: 'La aguja pierde el magnetismo con el tiempo.' },
        { titulo: 'Sensible', explicacion: 'Se afecta por metales cercanos o imanes.' },
        { titulo: 'Económica', explicacion: 'Se hace con materiales de casa.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'No necesita batería', explicacion: 'Funciona con el campo magnético terrestre.' },
          { titulo: 'Simple de construir', explicacion: 'Materiales caseros.' },
          { titulo: 'Educativa', explicacion: 'Enseña magnetismo de forma práctica.' },
          { titulo: 'Útil en emergencias', explicacion: 'Sirve si no hay GPS.' }
        ],
        desventajas: [
          { titulo: 'Poco precisa', explicacion: 'No es tan exacta como una brújula profesional.' },
          { titulo: 'Se desimanta', explicacion: 'Pierde fuerza con el tiempo.' },
          { titulo: 'Sensible a interferencias', explicacion: 'Metales cercanos la afectan.' },
          { titulo: 'Requiere agua quieta', explicacion: 'No funciona con viento o movimiento.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Brújula Casera vs Brújula Profesional',
        columnas: ['Característica', 'Mi Brújula', 'Brújula Profesional'],
        filas: [
          ['Costo', '$0 (reciclado)', '$5-50'],
          ['Precisión', 'Baja (±10°)', 'Alta (±1°)'],
          ['Duración del magnetismo', 'Días/semanas', 'Años'],
          ['Resistencia al agua', 'Baja (se moja)', 'Alta (sellada)'],
          ['Uso', 'Educativo', 'Navegación real']
        ]
      },
      videos: [
        { titulo: 'Cómo Hacer una Brújula Casera', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:30' },
        { titulo: 'El Campo Magnético de la Tierra', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:45' },
        { titulo: 'Imanes y Magnetismo para Niños', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:20' }
      ],

      materiales: [
        '1 aguja de coser de acero (NO de aluminio)',
        '1 imán pequeño (de nevera o de juguete)',
        '1 corcho de botella (o pedazo de icopor/tecnopor)',
        '1 plato hondo con agua',
        '1 marcador permanente',
        '1 brújula real (para verificar, del docente)',
        'Tijeras (uso del docente)',
        'Toalla de papel (para secar)'
      ],
      diseno: 'assets/img/robotica/bas-05/p1-brujula-magnetica.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el experimento completo para verificar que funcione.',
          '📦 PREPARAR KITS: Armar 5 kits con aguja, imán, corcho cortado en rodajas finas.',
          '✂️ PRE-CORTE: Cortar los corchos en rodajas de 5 mm de espesor (1 por estudiante).',
          '🧭 VERIFICAR: Tener una brújula real para que los estudiantes comparen.',
          '💧 AGUA: Preparar platos hondos con agua (que esté quieta, sin corrientes de aire).',
          '⚠️ SEGURIDAD: Las agujas son puntiagudas. Supervisar su uso. Tener curitas disponibles.',
          '📋 IMPRIMIR: Diagrama de polos magnéticos y campo terrestre.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra una brújula real. Gírala y observa cómo la aguja siempre vuelve al norte. Pregunta: "¿Cómo sabe dónde está el norte? ¿Tiene GPS?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra la Tierra como un imán gigante con polos N y S. Explica que el campo magnético terrestre orienta las agujas imantadas.',
          '⏱️ 10 min · PASO 1 - IMANTAR LA AGUJA: Cada estudiante toma su aguja y el imán. Frota el imán sobre la aguja SIEMPRE EN LA MISMA DIRECCIÓN (50 veces). IMPORTANTE: no frotar de ida y vuelta, solo en una dirección.',
          '⏱️ 5 min · PASO 2 - PREPARAR FLOTADOR: Inserta la aguja imantada horizontalmente en la rodaja de corcho. Debe quedar bien centrada y equilibrada.',
          '⏱️ 10 min · PASO 3 - FLOTAR EN AGUA: Coloca el corcho con la aguja en el plato con agua. Espera 30 segundos a que se detenga. La aguja apuntará al norte-sur.',
          '⏱️ 5 min · PASO 4 - VERIFICAR: Compara con la brújula real. Marca el norte en el plato con el marcador. Preguntas: "¿Qué pasa si acercas un imán?" "¿Y si pones la aguja cerca de metal?"',
          '⏱️ 5 min · CIERRE: Reflexión: "¿Por qué es importante una brújula para los marineros?" "¿Qué pasaría si no existiera el campo magnético terrestre?"'
        ],
        erroresComunes: [
          '❌ Aguja de aluminio: No se imanta. Solución: usar aguja de ACERO (prueba con imán antes).',
          '❌ Frotar en ambas direcciones: Los dominios magnéticos no se alinean. Solución: frotar SIEMPRE en la misma dirección.',
          '❌ Pocas frotadas: La aguja no se imanta bien. Solución: mínimo 50 frotadas fuertes.',
          '❌ Corcho muy grueso: La aguja no flota bien. Solución: rodaja de 3-5 mm.',
          '❌ Agua con corriente: La aguja no se estabiliza. Solución: esperar a que el agua esté quieta.',
          '❌ Metales cerca: La aguja se desvía. Solución: alejar llaves, monedas, celulares.',
          '❌ Aguja mal equilibrada: Se hunde de un lado. Solución: centrar bien en el corcho.'
        ],
        evaluacion: 'Rúbrica (5 puntos): La brújula apunta al norte (verificado con brújula real) (2 pts), el estudiante explica el campo magnético terrestre (2 pts), la aguja está bien imantada (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Brújula magnética: construyo una brújula que apunta al norte.',
        diseno: 'assets/img/robotica/bas-05/p1-brujula-magnetica.png',
        materiales: ['Aguja de acero', 'Imán', 'Corcho', 'Plato con agua', 'Marcador'],
        pasos: [
          'Frota el imán sobre la aguja 50 veces, SIEMPRE en la misma dirección.',
          'Inserta la aguja en la rodaja de corcho (que quede equilibrada).',
          'Coloca el corcho con la aguja en el plato con agua.',
          'Espera 30 segundos a que el agua se calme.',
          'Observa: ¡la aguja apunta al norte-sur!',
          'Verifica con la brújula del profe y marca el norte.'
        ],
        mision: 'Tu brújula debe apuntar al norte como una brújula real. ¡Acerca un imán y observa qué pasa! ¿Por qué se mueve la aguja?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas05-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 1 - PROYECTO 2
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas05-t1-p2',
      titulo: 'Electroimán: imán que se enciende y apaga',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.5.1.2',
      tiempoMin: 45,
      presupuestoEstimado: '$4 (clavo + cable + pila)',
      objetivo: 'Construir un electroimán enrollando cable de cobre alrededor de un clavo, comprendiendo cómo la electricidad genera magnetismo.',

      introduccion: `¿Sabías que puedes crear un imán usando solo electricidad? Un electroimán es un imán que solo funciona cuando pasa corriente eléctrica. Se usa en grúas de chatarra, timbres de puertas, y hasta en los altavoces de tu celular. Hoy construirás el tuyo.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El electroimán más grande del mundo está en el CERN (Suiza) y pesa 10,000 toneladas. Se usa para acelerar partículas a la velocidad de la luz en el Gran Colisionador de Hadrones.'
      },
      paraQueSirve: `• Entender la relación entre electricidad y magnetismo.
• Construir un dispositivo que levante objetos metálicos.
• Aprender cómo funcionan grúas de chatarra y timbres.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 Electricidad + Magnetismo = Electroimán',
            contenido: `<p>Cuando la electricidad pasa por un cable, crea un <strong>campo magnético</strong> alrededor:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Cable recto:</strong> Campo magnético débil.</li>
                <li><strong>Cable enrollado (bobina):</strong> Campo magnético fuerte.</li>
                <li><strong>Cable enrollado + núcleo de hierro:</strong> ¡Electroimán potente!</li>
              </ul>
              <p><strong>Descubrimiento:</strong> Hans Christian Ørsted lo descubrió en 1820, cuando vio que una brújula se movía cerca de un cable con corriente.</p>`
          },
          {
            titulo: '2.2 Partes del Electroimán',
            contenido: `<p>Tu electroimán tendrá:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Núcleo:</strong> Un clavo de hierro (el hierro se imanta fácilmente).</li>
                <li><strong>Bobina:</strong> Cable de cobre enrollado muchas vueltas (100+).</li>
                <li><strong>Fuente:</strong> Una pila AA o D que da la corriente.</li>
              </ul>
              <p><strong>Regla:</strong> Más vueltas de cable = imán más fuerte. Más voltaje = imán más fuerte.</p>`
          },
          {
            titulo: '2.3 Aplicaciones Reales',
            contenido: `<p>Los electroimanes están en todas partes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Grúas de chatarra:</strong> Levantan autos y los sueltan al cortar la corriente.</li>
                <li><strong>Timbres:</strong> El electroimán golpea la campana.</li>
                <li><strong>Altavoces:</strong> Convierten electricidad en sonido.</li>
                <li><strong>Motores eléctricos:</strong> Usan electroimanes para girar.</li>
                <li><strong>Trenes bala:</strong> Flotan sobre rieles magnéticos (levitación).</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Controlable', explicacion: 'Se enciende y apaga con la corriente.' },
        { titulo: 'Potente', explicacion: 'Puede levantar mucho peso.' },
        { titulo: 'Temporal', explicacion: 'Solo es imán mientras pasa corriente.' },
        { titulo: 'Ajustable', explicacion: 'Más vueltas = más fuerza.' },
        { titulo: 'Reversible', explicacion: 'Cambiar polaridad invierte los polos.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Se puede apagar', explicacion: 'A diferencia de un imán permanente.' },
          { titulo: 'Fuerza variable', explicacion: 'Ajustas con voltaje o vueltas.' },
          { titulo: 'Aplicaciones industriales', explicacion: 'Grúas, motores, generadores.' },
          { titulo: 'Fácil de construir', explicacion: 'Clavo + cable + pila.' }
        ],
        desventajas: [
          { titulo: 'Requiere energía', explicacion: 'Necesita pila o fuente eléctrica.' },
          { titulo: 'Se calienta', explicacion: 'Uso prolongado calienta el cable.' },
          { titulo: 'Fuerza limitada', explicacion: 'No levanta objetos muy pesados.' },
          { titulo: 'Depende del núcleo', explicacion: 'Solo funciona con materiales ferromagnéticos.' }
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
        { titulo: 'Cómo Hacer un Electroimán Casero', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:45' },
        { titulo: 'Electromagnetismo Explicado', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:50' },
        { titulo: 'Grúas de Chatarra con Electroimán', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:10' }
      ],

      materiales: [
        '1 clavo de hierro grande (10 cm, NO de aluminio)',
        '1 metro de cable de cobre delgado con aislante (calibre 22-26)',
        '1 pila D (1.5V) con portapilas',
        '1 interruptor simple (opcional)',
        'Cinta aislante',
        'Lija o cuchillo (para pelar cable, uso del docente)',
        'Clips, alfileres o tuercas pequeñas (para probar)',
        'Guantes (opcional, el cable se calienta)'
      ],
      diseno: 'assets/img/robotica/bas-05/p2-electroiman-clavo.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el electroimán antes (debe levantar 5+ clips).',
          '📦 PREPARAR KITS: Armar 5 kits con clavo, cable enrollado parcialmente (dejar que los niños terminen), pila, clips.',
          '✂️ PRE-PELAR: Pelar 3 cm de aislante en cada extremo del cable (los niños NO deben usar cuchillo).',
          '🧲 CLAVOS: Verificar que sean de HIERRO (prueba con imán: si se pega, es hierro).',
          '📋 IMPRIMIR: Diagrama de conexión y tabla para registrar cuántos clips levanta con diferentes vueltas.',
          '⚠️ SEGURIDAD: El cable se CALIENTA con uso prolongado. Enseñar a desconectar después de 30 segundos.',
          '🔧 REPUESTOS: Tener clavos y cables de repuesto (algunos se queman).'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra video de grúa de chatarra levantando autos. Pregunta: "¿Cómo hace para soltar los autos? ¿Tiene manos?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra: pila → cable enrollado en clavo → campo magnético. Explica que la electricidad convierte el clavo en imán temporal.',
          '⏱️ 15 min · PASO 1 - ENROLLAR EL CABLE: Cada estudiante enrolla el cable alrededor del clavo (mínimo 50 vueltas, ideal 100). IMPORTANTE: todas las vueltas en la misma dirección, bien juntas, sin superponerse.',
          '⏱️ 5 min · PASO 2 - PELAR EXTREMOS: El docente ayuda a pelar 2 cm de aislante en cada extremo del cable (usar lija o cuchillo con cuidado).',
          '⏱️ 10 min · PASO 3 - CONECTAR LA PILA: Conecta un extremo del cable al polo (+) de la pila y el otro al polo (-). Acerca clips al clavo. ¡Deben pegarse!',
          '⏱️ 5 min · PASO 4 - EXPERIMENTAR: Desconecta la pila: ¿los clips se caen? (Sí, porque el electroimán se apagó). Prueba con diferentes números de vueltas: ¿cuál levanta más clips?',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué electroimán levanta más clips? Reflexión: "¿Por qué las grúas de chatarra usan electroimanes y no imanes permanentes?"'
        ],
        erroresComunes: [
          '❌ Clavo de aluminio o acero inoxidable: No se imanta bien. Solución: usar clavo de HIERRO (prueba con imán antes).',
          '❌ Cable sin pelar en los extremos: No hay contacto eléctrico. Solución: pelar 2 cm de aislante.',
          '❌ Vueltas en direcciones opuestas: Los campos magnéticos se cancelan. Solución: enrollar SIEMPRE en la misma dirección.',
          '❌ Pocas vueltas (menos de 30): El imán es muy débil. Solución: mínimo 50 vueltas, ideal 100.',
          '❌ Cable muy grueso: No caben muchas vueltas. Solución: usar cable delgado (calibre 22-26).',
          '❌ Pila agotada: El imán no tiene fuerza. Solución: usar pila nueva.',
          '❌ Cable se calienta mucho: Normal, pero desconectar después de 30 segundos. Solución: usar guantes o esperar.',
          '❌ Cortocircuito: Los extremos pelados se tocan. Solución: separar los cables.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El electroimán levanta al menos 3 clips (2 pts), el estudiante explica cómo funciona (2 pts), registra resultados de diferentes vueltas (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Electroimán: convierto un clavo en imán usando electricidad.',
        diseno: 'assets/img/robotica/bas-05/p2-electroiman-clavo.png',
        materiales: ['Clavo de hierro', 'Cable de cobre', 'Pila D', 'Cinta aislante', 'Clips'],
        pasos: [
          'Enrolla el cable alrededor del clavo (mínimo 50 vueltas, en la misma dirección).',
          'Pela 2 cm de aislante en cada extremo del cable (pide ayuda al profe).',
          'Conecta un extremo al polo (+) de la pila y el otro al (-).',
          'Acerca clips al clavo: ¡se pegan como por magia!',
          'Desconecta la pila: ¿qué pasa con los clips?',
          'Experimenta: ¿cuántos clips levanta con 50 vueltas? ¿Y con 100?'
        ],
        mision: 'Tu electroimán debe levantar al menos 5 clips. ¡Intenta batir el récord de la clase! ¿Cuántas vueltas necesitas?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas05-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 2 - PROYECTO 3
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas05-t2-p3',
      titulo: 'Telégrafo con código Morse',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.5.2.1',
      tiempoMin: 45,
      presupuestoEstimado: '$6 (buzzer + materiales)',
      objetivo: 'Construir un telégrafo simple que envíe mensajes en código Morse usando un buzzer, comprendiendo la comunicación eléctrica a distancia.',

      introduccion: `Antes de los celulares y el internet, las personas se comunicaban a distancia usando telégrafos. Samuel Morse inventó el código Morse en 1836: puntos y rayas que representan letras. Hoy construirás tu propio telégrafo y enviarás mensajes secretos a tus compañeros.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El primer mensaje telegráfico fue enviado en 1844 desde Washington a Baltimore. Decía: "¿Qué ha hecho Dios?" (What hath God wrought). ¡Tenía 4 palabras y tardó minutos en enviarse!'
      },
      paraQueSirve: `• Aprender un sistema de comunicación histórico.
• Construir un circuito con interruptor y buzzer.
• Entender cómo la electricidad transmite información.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Qué es el Código Morse?',
            contenido: `<p>El código Morse usa <strong>puntos (.)</strong> y <strong>rayas (-)</strong> para representar letras:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Punto:</strong> Señal corta (1 unidad de tiempo).</li>
                <li><strong>Raya:</strong> Señal larga (3 unidades de tiempo).</li>
                <li><strong>Ejemplos:</strong> A = .- / B = -... / C = -.-. / S = ... / O = ---</li>
                <li><strong>SOS:</strong> ... --- ... (señal de auxilio universal).</li>
              </ul>
              <p>Cada letra tiene su propio patrón único de puntos y rayas.</p>`
          },
          {
            titulo: '3.2 El Telégrafo',
            contenido: `<p>Un telégrafo tiene 3 partes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Transmisor:</strong> Interruptor que abre/cierra el circuito (tu dedo).</li>
                <li><strong>Receptor:</strong> Buzzer o LED que produce sonido/luz.</li>
                <li><strong>Cable:</strong> Conecta transmisor y receptor (puede ser largo).</li>
              </ul>
              <p><strong>Funcionamiento:</strong> Presionas corto = punto, presionas largo = raya. El receptor suena.</p>`
          },
          {
            titulo: '3.3 Comunicación a Distancia',
            contenido: `<p>Antes del telégrafo, los mensajes tardaban días o semanas. Con el telégrafo:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Velocidad:</strong> Minutos en vez de días.</li>
                <li><strong>Distancia:</strong> Cientos de kilómetros con cables.</li>
                <li><strong>Revolución:</strong> Cambió el periodismo, los negocios y la guerra.</li>
              </ul>
              <p>Hoy usamos principios similares en internet (0s y 1s = puntos y rayas digitales).</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Comunicación a distancia', explicacion: 'Envía mensajes sin estar cerca.' },
        { titulo: 'Código binario simple', explicacion: 'Solo 2 señales: punto y raya.' },
        { titulo: 'Eléctrico', explicacion: 'Usa corriente para transmitir.' },
        { titulo: 'Histórico', explicacion: 'Revolucionó las comunicaciones.' },
        { titulo: 'Educativo', explicacion: 'Enseña codificación de información.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Simple', explicacion: 'Solo necesita interruptor y buzzer.' },
          { titulo: 'Larga distancia', explicacion: 'Con cables largos, comunica lejos.' },
          { titulo: 'Secreto', explicacion: 'Solo quien sabe Morse entiende.' },
          { titulo: 'Histórico', explicacion: 'Base de las telecomunicaciones modernas.' }
        ],
        desventajas: [
          { titulo: 'Lento', explicacion: 'Enviar un mensaje toma tiempo.' },
          { titulo: 'Requiere aprendizaje', explicacion: 'Hay que memorizar el código.' },
          { titulo: 'Un solo mensaje a la vez', explicacion: 'No es como el teléfono.' },
          { titulo: 'Necesita cables', explicacion: 'Hoy usamos wireless.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Evolución de las Comunicaciones',
        columnas: ['Época', 'Tecnología', 'Velocidad', 'Distancia'],
        filas: [
          ['Antiguo', 'Mensajeros a caballo', 'Días', 'Cientos de km'],
          ['1836', 'Telégrafo Morse', 'Minutos', 'Miles de km'],
          ['1876', 'Teléfono', 'Tiempo real', 'Miles de km'],
          ['1990s', 'Internet', 'Instantáneo', 'Global'],
          ['Hoy', 'Celular 5G', 'Instantáneo', 'Global + móvil']
        ]
      },
      videos: [
        { titulo: 'Código Morse Explicado', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:20' },
        { titulo: 'Cómo Funcionaba el Telégrafo', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '06:45' },
        { titulo: 'Envía tu Nombre en Morse', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '04:30' }
      ],

      materiales: [
        '1 buzzer activo 3-5V (suena al conectar electricidad)',
        '1 pila AA con portapilas',
        '1 clip de papel grande (para interruptor)',
        '2 tachuelas o chinches metálicos',
        '3 cables con cocodrilo (rojo, negro, amarillo)',
        '1 base de cartón (15x10 cm)',
        'Cinta adhesiva',
        'Tabla de código Morse impresa (para cada estudiante)',
        'Tijeras'
      ],
      diseno: 'assets/img/robotica/bas-05/p3-telegrafo-morse.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar cada buzzer con pila para verificar que suenen.',
          '📦 PREPARAR KITS: Armar 5 kits con buzzer, pila, clip, tachuelas, cables.',
          '📋 IMPRIMIR: Tabla de código Morse (A-Z, 0-9) para cada estudiante.',
          '✂️ PRE-CORTE: Cortar bases de cartón de 15x10 cm.',
          '📝 PREPARAR: 5-10 mensajes secretos en Morse para que los estudiantes descifren.',
          '⚠️ SEGURIDAD: Los buzzers pueden sonar fuerte. Avisar a estudiantes sensibles al ruido.',
          '🔧 REPUESTOS: Tener buzzers y pilas de repuesto.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Envía un mensaje en Morse con el buzzer (ej: SOS = ... --- ...). Pregunta: "¿Qué creen que significa este código?"',
          '⏱️ 10 min · EXPLICACIÓN: Muestra la tabla de código Morse. Explica puntos (corto) y rayas (largo). Practica con el grupo: "¿Cómo se escribe HOLA en Morse?"',
          '⏱️ 10 min · PASO 1 - ARMAR INTERRUPTOR: Clava 2 tachuelas en el cartón (separadas 2 cm). Dobla el clip en forma de "L" y clávalo en una tachuela. Al bajar el clip, toca la otra tachuela y cierra el circuito.',
          '⏱️ 10 min · PASO 2 - CONECTAR CIRCUITO: Conecta cable rojo del (+) de la pila a una tachuela. Conecta cable negro del (-) de la pila a un terminal del buzzer. Conecta cable amarillo del otro terminal del buzzer a la otra tachuela.',
          '⏱️ 5 min · PASO 3 - PROBAR: Presiona el clip: ¿suena el buzzer? Suelta: ¿se calla? ¡Funciona! Practica hacer puntos (toque corto) y rayas (toque largo).',
          '⏱️ 5 min · PASO 4 - COMUNICAR: En parejas, un estudiante envía un mensaje en Morse y el otro lo descifra usando la tabla. ¡Compite: qué pareja envía más rápido "HOLA"!',
          '⏱️ 5 min · CIERRE: Reflexión: "¿Por qué el telégrafo revolucionó las comunicaciones?" "¿Qué tecnología usamos hoy que funciona con 0s y 1s como el Morse?"'
        ],
        erroresComunes: [
          '❌ Buzzer conectado al revés: No suena. Solución: invertir los cables del buzzer (tiene polaridad).',
          '❌ Clip no hace contacto: El buzzer no suena. Solución: asegurar que el clip toque bien la segunda tachuela.',
          '❌ Cables sueltos: Circuito intermitente. Solución: enrollar bien los cocodrilos.',
          '❌ Pila agotada: Buzzer suena débil. Solución: usar pila nueva.',
          '❌ Confundir punto con raya: Mensaje incorrecto. Solución: practicar ritmo (punto = "ta", raya = "taa").',
          '❌ Interruptor muy duro: Difícil de presionar. Solución: usar clip más flexible.',
          '❌ Buzzer muy fuerte: Molesta. Solución: envolver en tela o usar buzzer de menor volumen.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El telégrafo funciona (buzzer suena al presionar) (2 pts), el estudiante envía un mensaje de 3 letras en Morse (2 pts), descifra un mensaje recibido (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Telégrafo con código Morse: envío mensajes secretos con electricidad.',
        diseno: 'assets/img/robotica/bas-05/p3-telegrafo-morse.png',
        materiales: ['Buzzer', 'Pila AA', 'Clip', '2 tachuelas', '3 cables', 'Cartón', 'Tabla Morse'],
        pasos: [
          'Clava 2 tachuelas en el cartón (separadas 2 cm).',
          'Dobla el clip en "L" y clávalo en una tachuela (interruptor).',
          'Conecta: pila (+) → tachuela libre → clip → buzzer → pila (-).',
          'Presiona el clip: ¿suena el buzzer?',
          'Practica: toque corto = punto (.), toque largo = raya (-).',
          'Envía tu nombre en Morse a un compañero. ¡Que lo descifre!'
        ],
        mision: 'Envía el mensaje "SOS" (... --- ...) a tu compañero. Luego descifra el mensaje que él te envíe. ¿Puedes enviar "HOLA" en menos de 30 segundos?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas05-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 2 - PROYECTO 4
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas05-t2-p4',
      titulo: 'Alarma de puerta con circuito de presión',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.5.2.2',
      tiempoMin: 45,
      presupuestoEstimado: '$5 (buzzer + foil)',
      objetivo: 'Construir una alarma casera que suene cuando alguien abra una puerta, usando foil de aluminio como interruptor de presión.',

      introduccion: `Las casas y tiendas tienen alarmas que suenan cuando alguien entra sin permiso. Estas alarmas usan interruptores que se activan cuando la puerta se abre. Hoy construirás tu propia alarma de puerta con materiales caseros: foil de aluminio como interruptor y un buzzer como sirena.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'La primera alarma de seguridad eléctrica fue inventada en 1853 por Augustus Russell Pope. Usaba un circuito magnético que se rompía cuando abrían la puerta. ¡Funcionaba igual que la que tú construirás!'
      },
      paraQueSirve: `• Aprender sobre circuitos de seguridad.
• Construir un interruptor de presión casero.
• Entender cómo funcionan las alarmas reales.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 Interruptores de Presión',
            contenido: `<p>Un interruptor de presión se activa cuando algo lo presiona o deja de presionar:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Normalmente cerrado (NC):</strong> El circuito está cerrado (corriente pasa). Al abrir la puerta, se abre y suena la alarma.</li>
                <li><strong>Normalmente abierto (NO):</strong> El circuito está abierto. Al presionar, se cierra y suena.</li>
              </ul>
              <p><strong>Nuestra alarma usa NC:</strong> La puerta cerrada mantiene el circuito abierto (silencio). Al abrir la puerta, el circuito se cierra y ¡suena el buzzer!</p>`
          },
          {
            titulo: '4.2 Foil de Aluminio como Conductor',
            contenido: `<p>El foil de aluminio es metal y conduce electricidad:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Tiras de foil:</strong> Actúan como cables flexibles.</li>
                <li><strong>Contacto:</strong> Cuando 2 tiras se tocan, cierran el circuito.</li>
                <li><strong>Ventaja:</strong> Barato, flexible, fácil de cortar.</li>
              </ul>
              <p><strong>En nuestra alarma:</strong> 2 tiras de foil en la puerta y el marco. Cuando la puerta se abre, las tiras se separan o tocan (según diseño) y activan el buzzer.</p>`
          },
          {
            titulo: '4.3 Diseño de la Alarma',
            contenido: `<p>Vamos a construir una alarma simple:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Pega una tira de foil en el marco de la puerta.</li>
                <li>Pega otra tira en la puerta (que toque la primera cuando está cerrada).</li>
                <li>Conecta el circuito: pila → buzzer → tira 1 → tira 2 → pila.</li>
                <li>Cuando la puerta se abre, las tiras se separan... ¡o se tocan! (según diseño).</li>
                <li>El buzzer suena: ¡alarma activada!</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Automática', explicacion: 'Suena sola cuando abren la puerta.' },
        { titulo: 'Disuasiva', explicacion: 'El sonido asusta a intrusos.' },
        { titulo: 'Casera', explicacion: 'Materiales de cocina y taller.' },
        { titulo: 'Ajustable', explicacion: 'Puedes cambiar la sensibilidad.' },
        { titulo: 'Educativa', explicacion: 'Enseña circuitos de seguridad.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Protege tu cuarto', explicacion: 'Suena si alguien entra.' },
          { titulo: 'Barata', explicacion: 'Menos de $5 en materiales.' },
          { titulo: 'Fácil de instalar', explicacion: 'Solo cinta adhesiva.' },
          { titulo: 'No necesita internet', explicacion: 'Funciona con pila.' }
        ],
        desventajas: [
          { titulo: 'Solo local', explicacion: 'No avisa a distancia (como alarmas profesionales).' },
          { titulo: 'Foil se desgasta', explicacion: 'Hay que cambiarlo cada cierto tiempo.' },
          { titulo: 'Falsas alarmas', explicacion: 'Viento o mascotas pueden activarla.' },
          { titulo: 'Batería se agota', explicacion: 'Hay que cambiar la pila.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Mi Alarma vs Alarma Profesional',
        columnas: ['Característica', 'Mi Alarma Casera', 'Alarma Profesional'],
        filas: [
          ['Costo', '$5', '$500-2000'],
          ['Instalación', 'Cinta adhesiva', 'Técnico especializado'],
          ['Notificación', 'Solo sonido local', 'Llama a policía/celular'],
          ['Sensores', '1 (presión)', 'Múltiples (movimiento, vidrio, humo)'],
          ['Batería', 'Pila AA (semanas)', 'Batería respaldada (años)']
        ]
      },
      videos: [
        { titulo: 'Cómo Funcionan las Alarmas de Seguridad', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '06:30' },
        { titulo: 'Alarma Casera con Foil', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '05:15' },
        { titulo: 'Circuitos de Seguridad Explicados', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '04:40' }
      ],

      materiales: [
        '1 buzzer activo 3-5V',
        '1 pila AA con portapilas',
        'Foil de aluminio (de cocina)',
        'Cinta adhesiva',
        '2 cables con cocodrilo',
        '1 cartulina o cartón (para base)',
        'Tijeras',
        'Marcador',
        'Puerta de armario o caja pequeña (para probar)'
      ],
      diseno: 'assets/img/robotica/bas-05/p4-alarma-puerta.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar la alarma modelo en una puerta de armario del aula.',
          '📦 PREPARAR KITS: Armar 5 kits con buzzer, pila, foil, cables, cinta.',
          '✂️ PRE-CORTE: Cortar tiras de foil de 10 cm x 1 cm (4 por estudiante).',
          '📋 IMPRIMIR: Diagrama de circuito de alarma con interruptor de foil.',
          '🚪 PRUEBA: Identificar puertas de armarios o cajones en el aula para instalar alarmas.',
          '⚠️ SEGURIDAD: El foil tiene bordes filosos. Enseñar a manipular con cuidado.',
          '🔧 REPUESTOS: Tener buzzers y pilas de repuesto.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra video de ladrón siendo detectado por alarma. Pregunta: "¿Cómo sabe la alarma que alguien entró?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra el circuito: pila → buzzer → tira de foil en puerta → tira de foil en marco → pila. Cuando la puerta se abre, las tiras se tocan (o separan) y suena el buzzer.',
          '⏱️ 10 min · PASO 1 - PREPARAR TIRAS: Cada estudiante corta 2 tiras de foil de 10 cm. Pega una tira en el marco de la puerta (o caja) y otra en la puerta misma, de forma que se TOQUEN cuando la puerta está cerrada.',
          '⏱️ 10 min · PASO 2 - CONECTAR CIRCUITO: Conecta cable rojo del (+) de la pila a una tira de foil. Conecta cable negro del (-) de la pila a un terminal del buzzer. Conecta cable del otro terminal del buzzer a la otra tira de foil.',
          '⏱️ 10 min · PASO 3 - PROBAR: Cierra la puerta: ¿suena el buzzer? (No debería, porque las tiras están en contacto y el circuito está "corto-circuitado" o abierto según diseño). Abre la puerta: ¿suena? ¡Sí! Ajusta las tiras hasta que funcione.',
          '⏱️ 5 min · PASO 4 - INSTALAR: Cada grupo instala su alarma en una puerta de armario del aula. Prueban abriendo y cerrando.',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué alarma suena más fuerte? Reflexión: "¿Qué otras aplicaciones tiene este circuito? (caja fuerte, cajón de secretos, etc.)"'
        ],
        erroresComunes: [
          '❌ Foil mal pegado: Se despega y no hace contacto. Solución: usar cinta adhesiva fuerte.',
          '❌ Circuito siempre cerrado: El buzzer suena todo el tiempo. Solución: ajustar posición de las tiras.',
          '❌ Circuito siempre abierto: El buzzer nunca suena. Solución: verificar que las tiras se toquen/separen correctamente.',
          '❌ Buzzer al revés: No suena. Solución: invertir polaridad del buzzer.',
          '❌ Foil muy delgado: Se rompe al manipular. Solución: usar doble capa de foil.',
          '❌ Cables sueltos: Circuito intermitente. Solución: asegurar cocodrilos.',
          '❌ Puerta no alinea bien: Las tiras no se tocan. Solución: ajustar posición de las tiras.'
        ],
        evaluacion: 'Rúbrica (5 puntos): La alarma suena al abrir la puerta (3 pts), el circuito está bien conectado (1 pt), el estudiante explica cómo funciona (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Alarma de puerta: construyo una alarma que suena cuando abren la puerta.',
        diseno: 'assets/img/robotica/bas-05/p4-alarma-puerta.png',
        materiales: ['Buzzer', 'Pila AA', 'Foil de aluminio', 'Cables', 'Cinta adhesiva'],
        pasos: [
          'Pega una tira de foil en el marco de la puerta.',
          'Pega otra tira en la puerta (que toque la primera cuando está cerrada).',
          'Conecta: pila (+) → tira 1 → tira 2 → buzzer → pila (-).',
          'Prueba: cierra la puerta (silencio), abre la puerta (¡suena!).',
          'Ajusta las tiras hasta que funcione bien.',
          'Instala tu alarma en un armario o caja.'
        ],
        mision: 'Tu alarma debe sonar cuando alguien abra la puerta. ¡Protege tu caja de secretos! ¿Puedes hacer que suene más fuerte?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas05-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 3 - PROYECTO 5
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas05-t3-p5',
      titulo: 'Motor homopolar: el motor más simple del mundo',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.5.3.1',
      tiempoMin: 45,
      presupuestoEstimado: '$3 (pila botón + imán)',
      objetivo: 'Construir un motor homopolar usando una pila botón, un imán de neodimio y alambre, comprendiendo la fuerza de Lorentz.',

      introduccion: `El motor homopolar es el motor eléctrico más simple que existe: solo necesita 3 componentes (pila, imán y alambre) y ¡gira solo! Fue inventado por Michael Faraday en 1821. Hoy construirás el tuyo y lo verás girar como magia.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Michael Faraday construyó el primer motor homopolar en 1821, ¡hace más de 200 años! Solo usó una pila, un imán y alambre. El mismo experimento que tú harás hoy.'
      },
      paraQueSirve: `• Entender la fuerza de Lorentz (electricidad + magnetismo = movimiento).
• Construir el motor más simple del mundo.
• Aprender sobre motores eléctricos básicos.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 ¿Qué es un Motor Homopolar?',
            contenido: `<p>Un motor homopolar tiene <strong>un solo polo magnético</strong> (de ahí "homo-polar"):</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Componentes:</strong> Pila (energía), imán (campo magnético), alambre (conductor).</li>
                <li><strong>Funcionamiento:</strong> La corriente del alambre interactúa con el campo del imán, creando fuerza que hace girar el alambre.</li>
                <li><strong>Sin engranajes:</strong> Gira directamente, sin partes móviles complejas.</li>
              </ul>`
          },
          {
            titulo: '5.2 La Fuerza de Lorentz',
            contenido: `<p>Cuando un cable con corriente está en un campo magnético, experimenta una fuerza:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Corriente (I):</strong> Electrones moviéndose por el cable.</li>
                <li><strong>Campo magnético (B):</strong> Del imán.</li>
                <li><strong>Fuerza (F):</strong> Empuja el cable perpendicular a ambos.</li>
              </ul>
              <p><strong>Fórmula simple:</strong> F = I × B (más corriente o imán más fuerte = más fuerza).</p>`
          },
          {
            titulo: '5.3 Construcción del Motor',
            contenido: `<p>Pasos para armar tu motor homopolar:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Pega el imán de neodimio en el polo negativo (-) de la pila botón.</li>
                <li>Dobla el alambre en forma de corazón o espiral.</li>
                <li>Coloca el alambre de forma que toque el polo positivo (+) arriba y el imán abajo.</li>
                <li>¡El alambre empieza a girar solo!</li>
              </ol>
              <p><strong>Secreto:</strong> El alambre debe estar balanceado para girar suavemente.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Ultra simple', explicacion: 'Solo 3 componentes.' },
        { titulo: 'Gira solo', explicacion: 'Sin necesidad de encender/apagar.' },
        { titulo: 'Sin engranajes', explicacion: 'Movimiento directo.' },
        { titulo: 'Económico', explicacion: 'Menos de $3 en materiales.' },
        { titulo: 'Educativo', explicacion: 'Demuestra fuerza de Lorentz.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Fácil de construir', explicacion: '5 minutos de armado.' },
          { titulo: 'Visual', explicacion: 'Ves el movimiento claramente.' },
          { titulo: 'Económico', explicacion: 'Materiales baratos.' },
          { titulo: 'Educativo', explicacion: 'Enseña electromagnetismo.' }
        ],
        desventajas: [
          { titulo: 'Gira lento', explicacion: 'No es muy rápido.' },
          { titulo: 'Se calienta', explicacion: 'La pila se calienta rápido.' },
          { titulo: 'Pila se agota', explicacion: 'Dura pocos minutos.' },
          { titulo: 'Requiere balance', explicacion: 'El alambre debe estar centrado.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Motor Homopolar vs Motor de Juguete',
        columnas: ['Característica', 'Motor Homopolar', 'Motor de Juguete'],
        filas: [
          ['Componentes', '3 (pila, imán, alambre)', 'Muchos (bobina, escobillas, imanes)'],
          ['Velocidad', 'Lenta', 'Rápida'],
          ['Fuerza', 'Muy débil', 'Fuerte'],
          ['Duración', 'Minutos', 'Horas'],
          ['Costo', '$3', '$5-20']
        ]
      },
      videos: [
        { titulo: 'Motor Homopolar Casero', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '04:30' },
        { titulo: 'Fuerza de Lorentz Explicada', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '05:45' },
        { titulo: 'Michael Faraday y el Primer Motor', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:20' }
      ],

      materiales: [
        '1 pila botón CR2032 (3V)',
        '1 imán de neodimio pequeño (10 mm de diámetro)',
        '15 cm de alambre de cobre delgado (calibre 22-24, sin aislante)',
        'Alicate de punta (para doblar alambre, uso del docente)',
        'Lija (para pelar alambre si tiene aislante)',
        'Base de cartón (opcional, para estabilidad)',
        'Cinta adhesiva'
      ],
      diseno: 'assets/img/robotica/bas-05/p5-motor-homopolar.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el motor homopolar modelo para verificar que funcione.',
          '📦 PREPARAR KITS: Armar 5 kits con pila botón, imán, alambre ya pelado y pre-doblado en forma de corazón.',
          '🧲 IMANES: Los imanes de neodimio son MUY fuertes. Mantener alejados de celulares, tarjetas de crédito y marcapasos.',
          '⚠️ SEGURIDAD: La pila botón es PELIGROSA si se traga (niños pequeños). Supervisar siempre. La pila se CALIENTA: máximo 30 segundos de uso.',
          '🔧 REPUESTOS: Tener pilas botón e imanes de repuesto.',
          '📋 IMPRIMIR: Diagrama de motor homopolar con forma del alambre.',
          '💡 TIP: Preparar alambre pre-doblado en forma de corazón para ahorrar tiempo.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra el motor homopolar funcionando. El alambre gira solo "como magia". Pregunta: "¿Qué hace que gire? ¿Hay motor adentro?"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra: pila (+) → alambre → imán → pila (-). Explica la fuerza de Lorentz: corriente + campo magnético = fuerza que hace girar.',
          '⏱️ 5 min · PASO 1 - PREPARAR IMÁN: Pega el imán de neodimio en el polo NEGATIVO (-) de la pila botón (el lado plano). El imán debe quedar bien centrado.',
          '⏱️ 10 min · PASO 2 - DOBLAR ALAMBRE: Cada estudiante dobla el alambre en forma de corazón o espiral (el docente ayuda con alicate). El alambre debe tener un punto de apoyo en el centro (polo +) y tocar el imán en la base.',
          '⏱️ 10 min · PASO 3 - MONTAR MOTOR: Coloca el alambre de forma que la punta superior toque el polo positivo (+) de la pila (la parte con el botón) y la base toque el imán. ¡El alambre debe empezar a girar!',
          '⏱️ 5 min · PASO 4 - AJUSTAR: Si no gira, ajusta el balance del alambre. Debe tocar ligeramente el imán, no muy fuerte ni muy débil.',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué motor gira más rápido? Experimenta: ¿qué pasa si inviertes el imán? ¿Y si usas 2 pilas? Reflexión: "¿Dónde usamos motores en la vida diaria?"'
        ],
        erroresComunes: [
          '❌ Alambre muy pesado: No gira. Solución: usar alambre delgado (calibre 24).',
          '❌ Alambre mal balanceado: Se cae o no gira. Solución: centrar bien el punto de apoyo.',
          '❌ Contacto muy fuerte con imán: Frena el giro. Solución: alambre debe tocar LIGERAMENTE.',
          '❌ Contacto muy débil: No hay corriente. Solución: ajustar para que toque bien.',
          '❌ Imán al revés: El motor gira al otro lado (no está mal, pero confunde). Solución: voltear imán.',
          '❌ Pila se calienta: Normal, pero desconectar después de 30 segundos.',
          '❌ Alambre con aislante: No conduce. Solución: lijar bien los extremos.',
          '❌ Imanes de neodimio muy fuertes: Se pegan entre sí o a metales. Solución: manipular con cuidado.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El motor gira continuamente (3 pts), el estudiante explica la fuerza de Lorentz (1 pt), el alambre está bien balanceado (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Motor homopolar: construyo el motor más simple del mundo.',
        diseno: 'assets/img/robotica/bas-05/p5-motor-homopolar.png',
        materiales: ['Pila botón', 'Imán de neodimio', 'Alambre de cobre', 'Alicate (profe)'],
        pasos: [
          'Pega el imán en el polo negativo (-) de la pila botón.',
          'Dobla el alambre en forma de corazón (el profe te ayuda).',
          'Coloca el alambre: punta arriba toca el polo (+), base abajo toca el imán.',
          '¡Observa: el alambre gira solo!',
          'Ajusta el balance si no gira bien.',
          'Experimenta: ¿qué pasa si inviertes el imán?'
        ],
        mision: 'Tu motor debe girar al menos 10 segundos seguidos. ¡Haz una carrera: qué motor gira más rápido! ¿Puedes hacer que gire al revés?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas05-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 3 - PROYECTO 6
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas05-t3-p6',
      titulo: 'Lámpara de mano con dinamo de bicicleta',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.5.3.2',
      tiempoMin: 45,
      presupuestoEstimado: '$8 (dinamo reciclado + LED)',
      objetivo: 'Construir una lámpara de mano usando un dinamo de bicicleta reciclado que genera electricidad al girar una manivela.',

      introduccion: `¿Alguna vez se fue la luz en tu casa y no tenías linterna? Los dinamos de bicicleta generan electricidad cuando giras las ruedas. Hoy reutilizarás un dinamo viejo para crear una lámpara de mano que nunca necesita pilas: ¡tú generas la energía!`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Las bicicletas con dinamo pueden generar hasta 3 vatios de potencia. ¡Suficiente para cargar un celular en 5 horas de pedaleo! Algunos ciclistas usan esto para cargar sus teléfonos en viajes largos.'
      },
      paraQueSirve: `• Aprender sobre generación de energía mecánica.
• Reciclar partes de bicicletas viejas.
• Construir una lámpara útil y ecológica.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 ¿Qué es un Dinamo?',
            contenido: `<p>Un dinamo es un <strong>generador eléctrico</strong> que convierte movimiento en electricidad:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>En bicicletas:</strong> Una ruedita frota contra la llanta y genera electricidad para la luz.</li>
                <li><strong>Principio:</strong> Mismo que el generador manual de 4to EGB, pero más eficiente.</li>
                <li><strong>Ventaja:</strong> No necesita pilas, solo tu fuerza.</li>
              </ul>`
          },
          {
            titulo: '6.2 Partes del Dinamo',
            contenido: `<p>Un dinamo de bicicleta tiene:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Rueda de fricción:</strong> Toca la llanta de la bicicleta.</li>
                <li><strong>Imán interno:</strong> Gira dentro de bobinas de cobre.</li>
                <li><strong>Bobinas:</strong> Generan electricidad cuando el imán gira.</li>
                <li><strong>Salida:</strong> 2 cables que llevan la electricidad a la luz.</li>
              </ul>`
          },
          {
            titulo: '6.3 Construcción de la Lámpara',
            contenido: `<p>Vamos a hacer una lámpara de mano:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Consigue un dinamo de bicicleta viejo (pide en talleres de bicicletas).</li>
                <li>Conecta un LED de alta luminosidad a los cables del dinamo.</li>
                <li>Agrega una manivela (puede ser de madera o plástico).</li>
                <li>Monta todo en una base de cartón o botella plástica.</li>
                <li>¡Gira la manivela y la luz se enciende!</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Ecológica', explicacion: 'No usa pilas, genera su propia energía.' },
        { titulo: 'Manual', explicacion: 'Tú giras la manivela.' },
        { titulo: 'Reciclada', explicacion: 'Usa partes de bicicleta vieja.' },
        { titulo: 'Útil', explicacion: 'Sirve en emergencias.' },
        { titulo: 'Educativa', explicacion: 'Enseña generación de energía.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Sin pilas', explicacion: 'Nunca se queda sin energía.' },
          { titulo: 'Ecológica', explicacion: 'No contamina.' },
          { titulo: 'Económica', explicacion: 'Materiales reciclados.' },
          { titulo: 'Útil en emergencias', explicacion: 'Funciona cuando no hay luz.' }
        ],
        desventajas: [
          { titulo: 'Requiere esfuerzo', explicacion: 'Tienes que girar la manivela.' },
          { titulo: 'Luz variable', explicacion: 'Brilla más si giras rápido.' },
          { titulo: 'No es muy brillante', explicacion: 'Solo un LED pequeño.' },
          { titulo: 'Se cansa la mano', explicacion: 'Después de 1-2 minutos.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Linternas',
        columnas: ['Tipo', 'Fuente de Energía', 'Duración', 'Costo'],
        filas: [
          ['De pilas', 'Baterías', 'Horas', '$5-20'],
          ['Recargable', 'Batería recargable', 'Horas', '$10-50'],
          ['Solar', 'Panel solar', 'Días', '$15-40'],
          ['Dinamo (tu proyecto)', 'Tu fuerza', 'Mientras gires', '$8 (reciclado)'],
          ['De manivela comercial', 'Tu fuerza', 'Mientras gires', '$20-50']
        ]
      },
      videos: [
        { titulo: 'Dinamo de Bicicleta Explicado', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '05:50' },
        { titulo: 'Linterna con Dinamo Casero', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '06:30' },
        { titulo: 'Energía Mecánica a Eléctrica', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '04:45' }
      ],

      materiales: [
        '1 dinamo de bicicleta viejo (pedir en taller de bicicletas)',
        '1 LED blanco de alta luminosidad (5mm)',
        '1 resistencia de 100Ω (para proteger el LED)',
        '1 botella plástica pequeña (de 500 ml, para carcasa)',
        '1 palito de madera largo (20 cm, para manivela)',
        '1 tapa de botella (para volante de la manivela)',
        'Cables delgados (10 cm)',
        'Cinta adhesiva fuerte o silicón',
        'Tijeras o cúter (uso del docente)',
        'Taladro pequeño (uso del docente, para hacer hueco en botella)'
      ],
      diseno: 'assets/img/robotica/bas-05/p6-lampara-dinamo.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Conseguir 5-10 dinamos de bicicletas viejas (pedir a padres o talleres de bicicletas).',
          '📦 PREPARAR KITS: Armar 5 kits con dinamo, LED, resistencia, botella, palito, tapa.',
          '🔧 PRUEBA: Verificar que cada dinamo genere electricidad al girar (conectar LED y girar).',
          '✂️ PRE-CORTE: Hacer hueco en las botellas para insertar el eje del dinamo (uso del docente con taladro).',
          '📋 IMPRIMIR: Diagrama de lámpara con dinamo.',
          '⚠️ SEGURIDAD: El cúter y taladro son solo para el docente. Los dinamos pueden tener bordes filosos.',
          '💡 TIP: Tener LEDs de repuesto (se queman si conectan al revés).'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra una linterna de manivela comercial. Gira y se enciende. Pregunta: "¿De dónde saca la energía? ¡No tiene pilas!"',
          '⏱️ 5 min · EXPLICACIÓN: Dibuja en pizarra: manivela → dinamo (generador) → LED. Explica que el dinamo convierte tu fuerza en electricidad.',
          '⏱️ 10 min · PASO 1 - PREPARAR CARCASA: Cada estudiante toma su botella plástica. El docente ya hizo un hueco en el fondo. Inserta el dinamo por el hueco y asegura con cinta.',
          '⏱️ 10 min · PASO 2 - CONECTAR LED: Conecta el LED a los cables del dinamo (con resistencia de 100Ω en serie para proteger). Prueba: gira el eje del dinamo con el dedo, ¿el LED parpadea?',
          '⏱️ 10 min · PASO 3 - HACER MANIVELA: Pega la tapa de botella en el eje del dinamo con silicón. Inserta el palito de madera en la tapa (como manivela). Asegura con cinta.',
          '⏱️ 5 min · PASO 4 - PROBAR: Gira la manivela. ¿El LED se enciende? ¿Qué pasa si giras más rápido? ¿Y si giras al revés?',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué lámpara brilla más? Reflexión: "¿Por qué es importante tener energía sin depender de pilas?" "¿Qué otras cosas podrías alimentar con un dinamo?"'
        ],
        erroresComunes: [
          '❌ Dinamo no genera: Puede estar dañado. Solución: probar con otro dinamo.',
          '❌ LED al revés: No enciende. Solución: invertir los cables del LED.',
          '❌ Manivela floja: Se sale al girar. Solución: pegar bien con silicón.',
          '❌ Eje del dinamo difícil de girar: Dinamo viejo o sucio. Solución: limpiar o lubricar.',
          '❌ LED se quema: Girar muy rápido sin resistencia. Solución: SIEMPRE usar resistencia de 100Ω.',
          '❌ Botella inestable: Se cae al girar. Solución: agregar base de cartón pesado.',
          '❌ Cables sueltos: No hay contacto. Solución: asegurar con cinta o soldar (docente).'
        ],
        evaluacion: 'Rúbrica (5 puntos): La lámpara se enciende al girar la manivela (3 pts), el estudiante explica cómo el dinamo genera electricidad (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Lámpara con dinamo: genero mi propia electricidad con una manivela.',
        diseno: 'assets/img/robotica/bas-05/p6-lampara-dinamo.png',
        materiales: ['Dinamo de bicicleta', 'LED', 'Resistencia', 'Botella plástica', 'Palito', 'Tapa'],
        pasos: [
          'Inserta el dinamo en la botella (el profe ya hizo el hueco).',
          'Conecta el LED al dinamo con la resistencia.',
          'Pega la tapa en el eje del dinamo (volante).',
          'Inserta el palito en la tapa (manivela).',
          'Gira la manivela: ¡el LED se enciende!',
          'Decora tu lámpara con marcadores.'
        ],
        mision: 'Tu lámpara debe brillar al girar la manivela. ¿Qué tan rápido tienes que girar para que brille mucho? ¿Puedes leer un libro con tu lámpara?',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas05-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_05 = robotica_bas_05;