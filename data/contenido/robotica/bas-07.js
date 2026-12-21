// ============================================================
// 🤖 ROBÓTICA — 7mo EGB (bas-07) — Formato MIXTO
// Teoría académica + Proyecto práctico
// 2 proyectos por trimestre (6 al año)
// Edad: 12-13 años — Nivel intermedio-avanzado
// ============================================================

export const robotica_bas_07 = {
  nivel: 'bas-07',
  modulo: 'robotica',
  etiqueta: '7mo EGB',
  proyectos: [

    // ==================== TRIMESTRE 1 ====================
    {
      id: 'rob-bas07-t1-p1',
      titulo: 'Motores paso a paso y control preciso',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.7.1.1',
      tiempoMin: 45,
      objetivo: 'Comprender el funcionamiento de los motores paso a paso y construir un brazo robótico con control angular preciso.',

      introduccion: `A diferencia de los motores DC que giran sin parar, los motores paso a paso giran en "pasos" exactos (1.8°, 0.9°, etc.). Esto los hace perfectos para robots que necesitan precisión: impresoras 3D, CNC, telescopios y brazos robóticos industriales. Hoy construirás un brazo con 2 grados de libertad.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El rover Curiosity en Marte usa 42 motores paso a paso para mover sus cámaras, antenas y el brazo que perfora rocas. Cada paso mide exactamente 0.9°.'
      },
      paraQueSirve: `• Controlar movimientos con precisión milimétrica.
• Construir brazos robóticos articulados.
• Entender cómo funcionan impresoras 3D y CNC.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 ¿Qué es un Motor Paso a Paso?',
            contenido: `<p>Es un motor que gira en <strong>pasos discretos</strong> en lugar de rotación continua. Cada pulso eléctrico lo mueve un ángulo fijo.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Paso típico:</strong> 1.8° (200 pasos = 1 vuelta completa).</li>
                <li><strong>Tipos:</strong> Unipolar (5-6 cables) y Bipolar (4 cables).</li>
                <li><strong>Driver común:</strong> A4988 o ULN2003.</li>
              </ul>`
          },
          {
            titulo: '1.2 Diferencias con Motor DC',
            contenido: `<table style="width:100%; border-collapse:collapse; margin-top:0.5rem;">
              <tr style="background:#1e293b;"><th style="padding:0.5rem;">Característica</th><th style="padding:0.5rem;">Motor DC</th><th style="padding:0.5rem;">Paso a Paso</th></tr>
              <tr><td style="padding:0.5rem; border:1px solid #334155;">Rotación</td><td style="padding:0.5rem; border:1px solid #334155;">Continua</td><td style="padding:0.5rem; border:1px solid #334155;">Por pasos</td></tr>
              <tr><td style="padding:0.5rem; border:1px solid #334155;">Precisión</td><td style="padding:0.5rem; border:1px solid #334155;">Baja</td><td style="padding:0.5rem; border:1px solid #334155;">Alta (±0.1°)</td></tr>
              <tr><td style="padding:0.5rem; border:1px solid #334155;">Control de posición</td><td style="padding:0.5rem; border:1px solid #334155;">No</td><td style="padding:0.5rem; border:1px solid #334155;">Sí</td></tr>
              <tr><td style="padding:0.5rem; border:1px solid #334155;">Uso típico</td><td style="padding:0.5rem; border:1px solid #334155;">Ruedas, ventiladores</td><td style="padding:0.5rem; border:1px solid #334155;">Impresoras 3D, CNC</td></tr>
            </table>`
          },
          {
            titulo: '1.3 Brazo Robótico con 2 Servos',
            contenido: `<p>Construiremos un brazo con 2 grados de libertad:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Servo base:</strong> Gira izquierda-derecha (0°-180°).</li>
                <li><strong>Servo codo:</strong> Sube-baja el antebrazo (0°-90°).</li>
                <li><strong>Pinza (opcional):</strong> Abre/cierra con un tercer servo.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Precisión angular', explicacion: 'Cada paso es un ángulo exacto (1.8° típico).' },
        { titulo: 'Mantiene posición', explicacion: 'No se mueve si no recibe pulsos.' },
        { titulo: 'Alto torque a bajas RPM', explicacion: 'Ideal para levantar peso.' },
        { titulo: 'Control digital', explicacion: 'Se maneja con pulsos eléctricos.' },
        { titulo: 'Sin escobillas', explicacion: 'Menos mantenimiento que un DC.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Posicionamiento exacto', explicacion: 'Ideal para CNC, impresoras 3D.' },
          { titulo: 'Repetible', explicacion: 'Siempre vuelve al mismo ángulo.' },
          { titulo: 'Control de velocidad', explicacion: 'Variando la frecuencia de pulsos.' },
          { titulo: 'Sin retroalimentación', explicacion: 'No necesita encoder (es "abierto").' }
        ],
        desventajas: [
          { titulo: 'Pierde pasos si se fuerza', explicacion: 'Si hay mucha carga, se salta pasos.' },
          { titulo: 'Vibra a ciertas velocidades', explicacion: 'Resonancia mecánica.' },
          { titulo: 'Consume energía en reposo', explicacion: 'Mantiene posición gastando corriente.' },
          { titulo: 'Más complejo de controlar', explicacion: 'Requiere driver especializado.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Motores en Robótica',
        columnas: ['Tipo', 'Precisión', 'Velocidad', 'Costo', 'Uso'],
        filas: [
          ['DC', 'Baja', 'Alta', '$', 'Ruedas, ventiladores'],
          ['Servo', 'Media (180°)', 'Media', '$$', 'Brazos, timones'],
          ['Paso a paso', 'Muy alta', 'Baja-Media', '$$$', 'CNC, impresoras 3D'],
          ['Brushless', 'Alta (con encoder)', 'Muy alta', '$$$$', 'Drones, autos RC']
        ]
      },
      videos: [
        { titulo: 'Motor Paso a Paso Explicado', url: 'https://www.youtube.com/watch?v=rw41W8crZ_Y', duracion: '10:18' },
        { titulo: 'Brazo Robótico con Arduino y Servos', url: 'https://www.youtube.com/watch?v=6DcGWI7Z3XE', duracion: '07:12' },
        { titulo: 'Driver A4988: Configuración', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' },
        { titulo: 'Impresora 3D: Cómo Funciona', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' }
      ],

      materiales: ['2 servomotores SG90 (180°)', '1 Arduino Nano', '1 shield de servos (opcional)', 'Palitos de helado (estructura)', 'Tornillos M3 y tuercas', 'Cables jumper', 'Pila 9V con conector', 'Protoboard'],
      diseno: 'assets/img/robotica/bas-07/p1-brazo-servos.png',
      vistaDocente: {
        preparacion: [
          'Probar cada servo antes de clase (algunos vienen con tope mecánico dañado).',
          'Pre-cargar código de prueba que mueve los servos a 0°, 90°, 180°.',
          'Tornillos y tuercas en recipientes separados (se pierden fácil).',
          'Imprimir plantilla de piezas de cartón para el brazo.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra un video de una impresora 3D funcionando. Pregunta: ¿qué motores usa?',
          '⏱️ 10 min · Explica la diferencia entre motor DC (gira libre) y paso a paso/servo (ángulo exacto).',
          '⏱️ 20 min · Los niños arman el brazo: base fija + servo base + brazo inferior + servo codo + brazo superior.',
          '⏱️ 10 min · Cargan el código: servo base sigue un potenciómetro, servo codo sigue otro. Prueban el control.'
        ],
        erroresComunes: [
          '❌ Servo forzado más allá de 180°: se daña el tope interno. Limitar en código.',
          '❌ Alimentar servos desde el pin 5V del Arduino: el USB no da suficiente corriente. Usar pila externa.',
          '❌ Tornillos muy apretados: el servo no puede moverse. Dejar holgura de 1 mm.',
          '❌ Cables de señal intercambiados: el servo tiembla o no responde.'
        ],
        evaluacion: 'Rúbrica: el brazo tiene 2 grados de libertad funcionales (3 pts), controla ángulos con precisión (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Brazo robótico con servos: control preciso de movimientos angulares.',
        diseno: 'assets/img/robotica/bas-07/p1-brazo-servos.png',
        materiales: ['2 servos SG90', 'Arduino Nano', 'Palitos de helado', 'Tornillos M3', 'Pila 9V'],
        pasos: [
          'Arma la base fija con palitos de helado.',
          'Monta el primer servo en la base (controla giro horizontal).',
          'Conecta el segundo servo al extremo del brazo (controla elevación).',
          'Carga el código y mueve los potenciómetros para controlar el brazo.'
        ],
        mision: 'Programa una secuencia: el brazo debe recoger un objeto de la posición A y llevarlo a la posición B automáticamente.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas07-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas07-t1-p2',
      titulo: 'Internet de las Cosas (IoT) con ESP32',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.7.1.2',
      tiempoMin: 45,
      objetivo: 'Conectar un ESP32 a WiFi y enviar datos de sensores a una plataforma en la nube (IoT básico).',

      introduccion: `El Internet de las Cosas (IoT) conecta objetos cotidianos a internet: tu refrigerador, tu reloj, las luces de tu casa. El ESP32 es un microcontrolador con WiFi y Bluetooth integrado, perfecto para proyectos IoT. Hoy enviarás datos de temperatura a la nube.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'En 2025 hay más de 15 mil millones de dispositivos IoT en el mundo. Se estima que para 2030 serán 50 mil millones.'
      },
      paraQueSirve: `• Conectar dispositivos a internet sin cables.
• Enviar datos de sensores a la nube.
• Controlar dispositivos remotamente desde el celular.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 ¿Qué es el IoT?',
            contenido: `<p><strong>Internet of Things (IoT)</strong> = objetos físicos conectados a internet que recopilan y comparten datos.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Ejemplos:</strong> Termostato Nest, Alexa, cerraduras inteligentes, wearables.</li>
                <li><strong>Componentes:</strong> Sensor → Microcontrolador → WiFi → Nube → App.</li>
              </ul>`
          },
          {
            titulo: '2.2 El ESP32',
            contenido: `<p>El ESP32 es un chip de Espressif con:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>WiFi 802.11 b/g/n</strong> (2.4 GHz).</li>
                <li><strong>Bluetooth 4.2 + BLE</strong>.</li>
                <li><strong>34 pines GPIO</strong> (entrada/salida).</li>
                <li><strong>Dual-core</strong> a 240 MHz.</li>
                <li><strong>Bajo consumo</strong>: ideal para baterías.</li>
              </ul>`
          },
          {
            titulo: '2.3 Plataformas IoT Gratuitas',
            contenido: `<p>Para recibir datos en la nube usamos:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>ThingSpeak:</strong> Gratis, gráficos en tiempo real.</li>
                <li><strong>Blynk:</strong> App para celular, muy visual.</li>
                <li><strong>Adafruit IO:</strong> Fácil de usar, dashboard personalizado.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Conectividad inalámbrica', explicacion: 'WiFi + Bluetooth integrados.' },
        { titulo: 'Bajo consumo', explicacion: 'Funciona con baterías por meses.' },
        { titulo: 'Open source', explicacion: 'Se programa con Arduino IDE.' },
        { titulo: 'Económico', explicacion: 'Un ESP32 cuesta ~$5.' },
        { titulo: 'Multi-protocolo', explicacion: 'HTTP, MQTT, WebSocket.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Monitoreo remoto', explicacion: 'Ves los datos desde cualquier lugar.' },
          { titulo: 'Automatización', explicacion: 'Puedes controlar dispositivos a distancia.' },
          { titulo: 'Histórico de datos', explicacion: 'La nube guarda todo para analizar.' },
          { titulo: 'Alertas', explicacion: 'Notificaciones cuando algo cambia.' }
        ],
        desventajas: [
          { titulo: 'Depende de internet', explicacion: 'Sin WiFi no funciona.' },
          { titulo: 'Seguridad', explicacion: 'Dispositivos IoT son vulnerables a hackers.' },
          { titulo: 'Privacidad', explicacion: 'Tus datos están en servidores de terceros.' },
          { titulo: 'Consumo de datos', explicacion: 'Envío constante gasta ancho de banda.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'ESP32 vs Arduino Uno vs Raspberry Pi',
        columnas: ['Característica', 'ESP32', 'Arduino Uno', 'Raspberry Pi'],
        filas: [
          ['WiFi', 'Sí (integrado)', 'No', 'Sí'],
          ['Precio', '$5', '$25', '$60'],
          ['Consumo', 'Muy bajo', 'Bajo', 'Alto'],
          ['Programación', 'Arduino IDE / MicroPython', 'Arduino IDE', 'Python / Linux'],
          ['Uso ideal', 'IoT, wearables', 'Robótica educativa', 'Servidor, IA']
        ]
      },
      videos: [
        { titulo: 'ESP32: Primeros Pasos con IoT', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'ThingSpeak: Dashboard en la Nube', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'MQTT Explicado para Principiantes', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Casa Inteligente con ESP32', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 ESP32 DevKit v1', '1 sensor DHT11 (temperatura/humedad)', 'Cables jumper', 'Protoboard', 'Cable USB micro', 'Computadora con Arduino IDE', 'Cuenta gratuita en ThingSpeak'],
      diseno: 'assets/img/robotica/bas-07/p2-esp32-iot.png',
      vistaDocente: {
        preparacion: [
          'Instalar el board "ESP32" en Arduino IDE (desde Gestor de Placas).',
          'Crear cuenta ThingSpeak para cada estudiante (o una compartida).',
          'Pre-cargar código base que envía datos cada 15 segundos.',
          'Verificar que el WiFi del aula permita conexiones salientes.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra un video de una casa inteligente. Pregunta: ¿cómo se comunican los dispositivos?',
          '⏱️ 10 min · Explica IoT: sensor → ESP32 → WiFi → nube → app. Dibuja el diagrama en la pizarra.',
          '⏱️ 20 min · Los niños conectan el DHT11 al ESP32 (pin DATA → GPIO4) y cargan el código.',
          '⏱️ 10 min · Abren ThingSpeak en el navegador: ven la gráfica de temperatura en tiempo real.'
        ],
        erroresComunes: [
          '❌ SSID o password mal escritos: el ESP32 no se conecta al WiFi.',
          '❌ API Key de ThingSpeak incorrecta: los datos no llegan.',
          '❌ Sensor DHT11 sin resistencia pull-up: lecturas erráticas.',
          '❌ Firewall del colegio bloquea ThingSpeak: usar red móvil de respaldo.'
        ],
        evaluacion: 'Rúbrica: el ESP32 envía datos a la nube (3 pts), la gráfica se actualiza en tiempo real (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'IoT con ESP32: envío datos de temperatura a la nube en tiempo real.',
        diseno: 'assets/img/robotica/bas-07/p2-esp32-iot.png',
        materiales: ['ESP32', 'DHT11', 'Cables', 'Protoboard', 'USB', 'Cuenta ThingSpeak'],
        pasos: [
          'Conecta el DHT11 al ESP32: VCC→3.3V, GND→GND, DATA→GPIO4.',
          'Configura el código con tu SSID, password y API Key.',
          'Carga el código y abre el Monitor Serial.',
          'Ve a ThingSpeak: ¡tu gráfica se actualiza cada 15 segundos!'
        ],
        mision: 'Agrega un LED que se encienda automáticamente cuando la temperatura supere los 30°C (alerta IoT).',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas07-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 2 ====================
    {
      id: 'rob-bas07-t2-p3',
      titulo: 'Drones: vuelo autónomo y programación',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.7.2.1',
      tiempoMin: 45,
      objetivo: 'Entender los principios de vuelo de un drone cuadricóptero y programar una ruta autónoma en simulador.',

      introduccion: `Los drones (VANT: Vehículos Aéreos No Tripulados) usan 4 motores que giran en direcciones opuestas para mantenerse estables. Hoy aprenderás cómo vuelan y programarás una ruta autónoma en un simulador web.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Amazon Prime Air usa drones para entregar paquetes en menos de 30 minutos. El récord de distancia en drone es de 1,200 km (logrado en 2024).'
      },
      paraQueSirve: `• Comprender aerodinámica básica (sustentación, empuje).
• Programar rutas autónomas con waypoints.
• Conocer aplicaciones: agricultura, rescate, fotografía.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Cómo Vuela un Drone?',
            contenido: `<p>Un cuadricóptero tiene <strong>4 motores</strong> en cruz. 2 giran en sentido horario y 2 en antihorario para cancelar el torque.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Despegar:</strong> Los 4 motores aceleran igual → sustentación > peso.</li>
                <li><strong>Avanzar:</strong> Motores traseros aceleran más → drone se inclina hacia adelante.</li>
                <li><strong>Girar:</strong> Motores diagonales aceleran más → rotación sobre eje vertical.</li>
              </ul>`
          },
          {
            titulo: '3.2 Componentes de un Drone',
            contenido: `<p>Partes esenciales:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Frame:</strong> Estructura de carbono o plástico.</li>
                <li><strong>Motores brushless:</strong> Sin escobillas, más eficientes.</li>
                <li><strong>ESCs:</strong> Controladores de velocidad electrónicos.</li>
                <li><strong>Flight Controller:</strong> "Cerebro" con giroscopio y acelerómetro.</li>
                <li><strong>Batería LiPo:</strong> Alta descarga (20C-50C).</li>
                <li><strong>Radioreceptor:</strong> Recibe señales del control remoto (2.4 GHz).</li>
              </ul>`
          },
          {
            titulo: '3.3 Programación de Rutas (Waypoints)',
            contenido: `<p>Los drones autónomos siguen <strong>puntos de ruta (waypoints)</strong>:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Despegar desde punto A (lat, lon, alt).</li>
                <li>Volar a punto B a 50 m de altura.</li>
                <li>Tomar foto/girar cámara.</li>
                <li>Volar a punto C.</li>
                <li>Aterrizar automáticamente.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: '4 rotores', explicacion: 'Configuración en cruz o en X.' },
        { titulo: 'Estabilización automática', explicacion: 'Giroscopio + acelerómetro mantienen nivel.' },
        { titulo: 'GPS integrado', explicacion: 'Para navegación autónoma.' },
        { titulo: 'Retorno automático', explicacion: 'Vuelve solo si pierde señal o batería baja.' },
        { titulo: 'Cámara estabilizada', explicacion: 'Gimbal de 3 ejes para video suave.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Acceso a zonas difíciles', explicacion: 'Volcanes, puentes, techos.' },
          { titulo: 'Vista aérea', explicacion: 'Fotogrametría, inspección.' },
          { titulo: 'Entrega rápida', explicacion: 'Paquetes en minutos.' },
          { titulo: 'Monitoreo ambiental', explicacion: 'Incendios, fauna, cultivos.' }
        ],
        desventajas: [
          { titulo: 'Autonomía limitada', explicacion: '20-40 minutos de vuelo típico.' },
          { titulo: 'Regulación estricta', explicacion: 'No volar cerca de aeropuertos.' },
          { titulo: 'Vulnerable al viento', explicacion: 'Vientos >30 km/h lo desestabilizan.' },
          { titulo: 'Riesgo de caída', explicacion: 'Puede lesionar personas.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Drones',
        columnas: ['Tipo', 'Rotores', 'Autonomía', 'Uso'],
        filas: [
          ['Quadcopter', '4', '20-30 min', 'Fotografía, recreación'],
          ['Hexacopter', '6', '25-35 min', 'Cine profesional'],
          ['Octocopter', '8', '30-40 min', 'Cargas pesadas'],
          ['Ala fija', '1 (hélice) + alas', '1-3 horas', 'Mapeo, agricultura'],
          ['Híbrido VTOL', '4 + alas', '1-2 horas', 'Vigilancia larga']
        ]
      },
      videos: [
        { titulo: 'Cómo Funciona un Drone Quadcopter', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Programación de Drones con Python', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Drones en Agricultura de Precisión', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Simulador de Vuelo: Tutorial', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a simulador web de drones', 'Proyector', 'Impresión de mapa de waypoints', 'Guía de comandos de vuelo'],
      diseno: 'assets/img/robotica/bas-07/p3-drone.png',
      simuladorExterno: 'https://tellopilots.com/wiki/simulator/',
      vistaDocente: {
        preparacion: [
          'Crear cuenta en simulador web de drones (ej: AirSim o Tello Simulator).',
          'Preparar mapa con 5 waypoints marcados.',
          'Imprimir guía de comandos: despegar, aterrizar, mover X/Y/Z, girar.',
          'Verificar que las tablets tengan buena conexión a internet.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra video de drone de Amazon entregando paquete. Pregunta: ¿cómo sabe a dónde ir?',
          '⏱️ 10 min · Explica los 4 motores y cómo se controla el vuelo (pitch, roll, yaw, throttle).',
          '⏱️ 20 min · Los niños programan una ruta de 5 waypoints en el simulador.',
          '⏱️ 10 min · Ejecutan la ruta: el drone despega, visita los puntos y aterriza solo.'
        ],
        erroresComunes: [
          '❌ Waypoints muy juntos: el drone no tiene tiempo de estabilizarse.',
          '❌ Altitud incorrecta: el drone choca con obstáculos virtuales.',
          '❌ Olvidar comando de aterrizaje: el drone se queda volando hasta agotar batería.',
          '❌ Coordenadas invertidas (lat/lon): el drone vuela al lugar equivocado.'
        ],
        evaluacion: 'Rúbrica: la ruta tiene 5 waypoints válidos (2 pts), el drone completa el circuito sin chocar (3 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Drones autónomos: programo una ruta de vuelo con waypoints.',
        diseno: 'assets/img/robotica/bas-07/p3-drone.png',
        materiales: ['Tablet/PC', 'Simulador web', 'Mapa de waypoints', 'Guía de comandos'],
        pasos: [
          'Abre el simulador de drones en el navegador.',
          'Define 5 waypoints con coordenadas (X, Y, altitud).',
          'Programa la secuencia: despegar → visitar puntos → aterrizar.',
          'Ejecuta y observa el vuelo autónomo.'
        ],
        mision: 'Diseña una ruta de inspección: el drone debe revisar 4 esquinas de un campo y volver a la base.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas07-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas07-t2-p4',
      titulo: 'Visión artificial: detección de colores',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.7.2.2',
      tiempoMin: 45,
      objetivo: 'Usar un sensor de color (TCS3200) o cámara web para detectar y clasificar objetos por color.',

      introduccion: `La visión artificial permite a los robots "ver" como nosotros. Usando cámaras y algoritmos, pueden detectar colores, formas, rostros e incluso leer texto. Hoy usarás un sensor de color para clasificar objetos.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Los autos autónomos usan hasta 12 cámaras para "ver" el camino. Tesla procesa 2,300 imágenes por segundo con su chip FSD.'
      },
      paraQueSirve: `• Clasificar objetos por color automáticamente.
• Entender cómo las máquinas "ven" el mundo.
• Aplicar visión artificial en proyectos reales.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 ¿Cómo "Ve" una Máquina?',
            contenido: `<p>Las cámaras digitales convierten la luz en <strong>píxeles</strong> (puntos de color). Cada píxel tiene 3 valores:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>R (Rojo):</strong> 0-255</li>
                <li><strong>G (Verde):</strong> 0-255</li>
                <li><strong>B (Azul):</strong> 0-255</li>
              </ul>
              <p>Un píxel rojo puro es (255, 0, 0). Blanco es (255, 255, 255). Negro es (0, 0, 0).</p>`
          },
          {
            titulo: '4.2 Sensor de Color TCS3200',
            contenido: `<p>El TCS3200 tiene un array de fotodiodos con filtros de color:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Filtros rojos:</strong> Miden intensidad de rojo.</li>
                <li><strong>Filtros verdes:</strong> Miden intensidad de verde.</li>
                <li><strong>Filtros azules:</strong> Miden intensidad de azul.</li>
                <li><strong>Sin filtro:</strong> Miden luz total.</li>
              </ul>
              <p>El sensor emite una frecuencia (Hz) proporcional a la intensidad de cada color.</p>`
          },
          {
            titulo: '4.3 Clasificación por Color',
            contenido: `<p>Algoritmo simple:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Leer valores R, G, B del sensor.</li>
                <li>Normalizar (dividir por el máximo).</li>
                <li>Comparar: si R > G y R > B → es rojo.</li>
                <li>Si G > R y G > B → es verde, etc.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Detección en tiempo real', explicacion: 'Procesa imágenes a 30+ fps.' },
        { titulo: 'Espacio de color RGB', explicacion: '3 canales (Rojo, Verde, Azul).' },
        { titulo: 'Sensible a iluminación', explicacion: 'Requiere calibración con luz constante.' },
        { titulo: 'Resolución variable', explicacion: 'Desde VGA (640x480) hasta 4K.' },
        { titulo: 'Procesamiento local o en nube', explicacion: 'Puede correr en el dispositivo o en servidor.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'No contacto físico', explicacion: 'Detecta sin tocar el objeto.' },
          { titulo: 'Rápido', explicacion: 'Clasifica en milisegundos.' },
          { titulo: 'Versátil', explicacion: 'Sirve para colores, formas, texto.' },
          { titulo: 'Automatizable', explicacion: 'Ideal para líneas de producción.' }
        ],
        desventajas: [
          { titulo: 'Depende de la luz', explicacion: 'Cambios de iluminación afectan lecturas.' },
          { titulo: 'Colores similares', explicacion: 'Difícil distinguir rojo de naranja.' },
          { titulo: 'Requiere calibración', explicacion: 'Cada sensor tiene variaciones.' },
          { titulo: 'Costo de cámaras buenas', explicacion: 'Las de alta resolución son caras.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Sensores de Visión',
        columnas: ['Sensor', 'Resolución', 'Velocidad', 'Costo', 'Uso'],
        filas: [
          ['TCS3200', '1 píxel (promedio)', 'Alta', '$5', 'Clasificar colores simples'],
          ['Cámara web', '640x480 a 4K', 'Media', '$20', 'Detección de objetos'],
          ['Kinect', '512x424 + profundidad', '30 fps', '$150', 'Reconocimiento gestual'],
          ['LiDAR', 'Nubes de puntos 3D', 'Alta', '$500+', 'Mapeo, autos autónomos']
        ]
      },
      videos: [
        { titulo: 'Visión Artificial con OpenCV', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Sensor TCS3200 con Arduino', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Detección de Colores en Python', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Cámaras en Autos Autónomos', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 sensor TCS3200 (o cámara web USB)', '1 Arduino Nano', 'Cables jumper', 'Objetos de colores (rojo, verde, azul, amarillo)', 'Protoboard', 'Computadora con Processing o Python'],
      diseno: 'assets/img/robotica/bas-07/p4-vision-color.png',
      vistaDocente: {
        preparacion: [
          'Calibrar el sensor TCS3200 con una tarjeta blanca bajo luz constante.',
          'Instalar librería TCS3200 en Arduino IDE.',
          'Preparar 4 objetos de colores distintos (tarjetas de cartulina).',
          'Tener Processing o Python instalado en las computadoras.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra cómo un auto autónomo detecta semáforos. Pregunta: ¿cómo "ve" los colores?',
          '⏱️ 10 min · Explica el modelo RGB: cada color es una mezcla de rojo, verde y azul.',
          '⏱️ 20 min · Los niños conectan el TCS3200 al Arduino y leen valores R, G, B de cada objeto.',
          '⏱️ 10 min · Programan el clasificador: si R > G y R > B → "Rojo". Prueban con los 4 objetos.'
        ],
        erroresComunes: [
          '❌ Luz ambiental variable: calibrar siempre bajo la misma iluminación.',
          '❌ Sensor muy lejos del objeto: la lectura se vuelve imprecisa. Distancia ideal: 1 cm.',
          '❌ Objetos brillantes: reflejan luz y falsean la lectura. Usar colores mate.',
          '❌ No normalizar valores: los números crudos varían con la distancia.'
        ],
        evaluacion: 'Rúbrica: el sensor clasifica 3+ colores correctamente (3 pts), explica el modelo RGB (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Visión artificial: mi robot detecta colores como un humano.',
        diseno: 'assets/img/robotica/bas-07/p4-vision-color.png',
        materiales: ['Sensor TCS3200', 'Arduino', 'Cables', 'Objetos de colores', 'Protoboard'],
        pasos: [
          'Conecta el TCS3200 al Arduino (S0-S3 a pines digitales, OUT a pin 2).',
          'Carga el código de lectura RGB.',
          'Acerca un objeto rojo: anota los valores R, G, B.',
          'Repite con verde, azul, amarillo. Crea tu clasificador.'
        ],
        mision: 'Construye un "semáforo inteligente" que encienda el LED del color detectado.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas07-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    // ==================== TRIMESTRE 3 ====================
    {
      id: 'rob-bas07-t3-p5',
      titulo: 'Impresión 3D: diseño y fabricación',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.7.3.1',
      tiempoMin: 45,
      objetivo: 'Diseñar una pieza simple en Tinkercad y comprender el proceso de impresión 3D FDM.',

      introduccion: `La impresión 3D crea objetos físicos capa por capa a partir de un diseño digital. Se usa en medicina (prótesis), arquitectura (maquetas), aeroespacial (piezas de cohetes) y hasta en comida (chocolate impreso). Hoy diseñarás tu propia pieza.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'La primera casa impresa en 3D se construyó en 2018 en Francia: 95 m² en solo 54 horas. Hoy hay empresas que imprimen casas enteras en 24 horas.'
      },
      paraQueSirve: `• Crear prototipos rápidos de piezas.
• Personalizar objetos (llaveros, fundas, juguetes).
• Entender manufactura aditiva vs sustractiva.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 Tipos de Impresión 3D',
            contenido: `<p>Las tecnologías más comunes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>FDM (Modelado por Deposición Fundida):</strong> Plástico derretido capa por capa. La más común y económica.</li>
                <li><strong>SLA (Estereolitografía):</strong> Resina líquida curada con láser. Alta precisión.</li>
                <li><strong>SLS (Sinterizado Selectivo por Láser):</strong> Polvo de nylon fusionado. Piezas industriales.</li>
              </ul>`
          },
          {
            titulo: '5.2 Flujo de Trabajo',
            contenido: `<p>De la idea al objeto físico:</p>
              <ol style="padding-left: 1.5rem;">
                <li><strong>Diseño CAD:</strong> Crear el modelo 3D en software (Tinkercad, Fusion 360, Blender).</li>
                <li><strong>Exportar STL:</strong> Formato estándar de malla 3D.</li>
                <li><strong>Slicing:</strong> Software (Cura, PrusaSlicer) convierte STL en instrucciones de capas (G-code).</li>
                <li><strong>Impresión:</strong> La impresora deposita material capa por capa.</li>
                <li><strong>Post-procesado:</strong> Lijar, pintar, ensamblar.</li>
              </ol>`
          },
          {
            titulo: '5.3 Diseño en Tinkercad',
            contenido: `<p>Tinkercad es gratuito y online:</p>
              <ul style="padding-left: 1.5rem;">
                <li>Arrastrar formas básicas (cubos, cilindros, esferas).</li>
                <li>Combinar con operaciones booleanas (unir, restar).</li>
                <li>Exportar a STL para imprimir.</li>
              </ul>
              <p><strong>Proyecto:</strong> Diseñar un llavero personalizado con tu nombre.</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Manufactura aditiva', explicacion: 'Agrega material, no lo quita (como el tallado).' },
        { titulo: 'Personalización total', explicacion: 'Cada pieza puede ser única.' },
        { titulo: 'Prototipado rápido', explicacion: 'De diseño a objeto en horas.' },
        { titulo: 'Materiales variados', explicacion: 'PLA, ABS, PETG, resina, metal, nylon.' },
        { titulo: 'Bajo desperdicio', explicacion: 'Solo usa el material necesario.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Libertad de diseño', explicacion: 'Formas imposibles con métodos tradicionales.' },
          { titulo: 'Bajo costo para prototipos', explicacion: 'Una pieza cuesta centavos.' },
          { titulo: 'Producción bajo demanda', explicacion: 'No necesitas inventario.' },
          { titulo: 'Educación', explicacion: 'Enseña diseño, geometría, ingeniería.' }
        ],
        desventajas: [
          { titulo: 'Lento para producción masiva', explicacion: 'Una pieza tarda horas.' },
          { titulo: 'Resistencia limitada', explicacion: 'Las capas son puntos débiles.' },
          { titulo: 'Acabado rugoso', explicacion: 'Requiere post-procesado.' },
          { titulo: 'Tamaño limitado', explicacion: 'Depende del volumen de la impresora.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Impresión 3D vs Manufactura Tradicional',
        columnas: ['Aspecto', 'Impresión 3D', 'Moldeo por Inyección'],
        filas: [
          ['Costo inicial', 'Bajo ($200)', 'Alto ($50,000+)'],
          ['Tiempo por pieza', 'Horas', 'Segundos'],
          ['Personalización', 'Total', 'Limitada (molde fijo)'],
          ['Cantidad ideal', '1-100 piezas', '10,000+ piezas'],
          ['Materiales', 'Plásticos, resinas', 'Plásticos, metales']
        ]
      },
      videos: [
        { titulo: 'Cómo Funciona una Impresora 3D FDM', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Tinkercad para Principiantes', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'De STL a G-Code: El Slicing', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'Casos Reales: Impresión 3D en Medicina', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a tinkercad.com', 'Cuenta gratuita en Autodesk', 'Proyector', 'Ejemplos de piezas impresas (llaveros, figuras)'],
      diseno: 'assets/img/robotica/bas-07/p5-impresion-3d.png',
      simuladorExterno: 'https://www.tinkercad.com/',
      vistaDocente: {
        preparacion: [
          'Crear cuenta docente en Tinkercad y preparar clase virtual.',
          'Imprimir 3-4 ejemplos de piezas simples (llavero, cubo, engranaje).',
          'Preparar tutorial paso a paso de Tinkercad (PDF o video).',
          'Verificar que todas las tablets/PC tengan internet.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra piezas impresas en 3D. Pasa de mano en mano. Pregunta: ¿cómo creen que se hicieron?',
          '⏱️ 10 min · Explica el flujo: diseño CAD → STL → slicing → impresión capa por capa.',
          '⏱️ 20 min · Los niños crean su cuenta en Tinkercad y diseñan un llavero con su nombre.',
          '⏱️ 10 min · Exportan el STL y lo abren en Cura (simulador de slicing). Ven las capas.'
        ],
        erroresComunes: [
          '❌ Piezas con partes flotantes: necesitan soportes. Explicar "overhang".',
          '❌ Texto muy pequeño: no se imprime bien. Tamaño mínimo: 3 mm de altura.',
          '❌ Olvidar el agujero del llavero: agregar un cilindro "hueco" (hole) en Tinkercad.',
          '❌ Exportar en formato incorrecto: debe ser STL, no OBJ ni 3MF.'
        ],
        evaluacion: 'Rúbrica: el diseño es imprimible (sin partes flotantes) (2 pts), tiene nombre personalizado (1 pt), exporta STL correcto (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Impresión 3D: diseño mi propia pieza en Tinkercad.',
        diseno: 'assets/img/robotica/bas-07/p5-impresion-3d.png',
        materiales: ['Tablet/PC', 'tinkercad.com', 'Cuenta Autodesk'],
        pasos: [
          'Crea tu cuenta en tinkercad.com.',
          'Arrastra un cubo y un cilindro al plano de trabajo.',
          'Usa "Hole" para hacer el agujero del llavero.',
          'Agrega texto con tu nombre.',
          'Exporta como STL.'
        ],
        mision: 'Diseña un llavero con tu nombre y una forma geométrica creativa. ¡Debe ser imprimible!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas07-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    },

    {
      id: 'rob-bas07-t3-p6',
      titulo: 'Inteligencia Artificial: entrenar un clasificador',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.7.3.2',
      tiempoMin: 45,
      objetivo: 'Entrenar un modelo de IA simple para clasificar imágenes usando Teachable Machine de Google.',

      introduccion: `La Inteligencia Artificial permite a las máquinas "aprender" de ejemplos. Hoy usarás Teachable Machine (gratis, de Google) para entrenar un modelo que clasifique imágenes: ¿es un gato o un perro? ¿Está la persona usando mascarilla o no?`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'ChatGPT fue entrenado con 300 mil millones de palabras. Tu modelo de hoy se entrenará con 30-50 imágenes. ¡La diferencia es la escala, no el concepto!'
      },
      paraQueSirve: `• Entender cómo aprenden las máquinas.
• Crear clasificadores de imágenes sin programar.
• Conocer aplicaciones: diagnóstico médico, autos autónomos, asistentes de voz.`
      ,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 ¿Qué es el Machine Learning?',
            contenido: `<p><strong>Aprendizaje automático:</strong> en lugar de programar reglas ("si tiene orejas puntiagudas → es gato"), le damos ejemplos a la máquina y ella encuentra los patrones.</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Supervisado:</strong> Le damos ejemplos etiquetados (esto es un gato, esto es un perro).</li>
                <li><strong>No supervisado:</strong> La máquina encuentra patrones sola (clustering).</li>
                <li><strong>Por refuerzo:</strong> Aprende por ensayo y error (como un videojuego).</li>
              </ul>`
          },
          {
            titulo: '6.2 Redes Neuronales (Concepto Simple)',
            contenido: `<p>Inspiradas en el cerebro humano:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Neuronas:</strong> Nodos que procesan información.</li>
                <li><strong>Capas:</strong> Entrada → Oculta(s) → Salida.</li>
                <li><strong>Pesos:</strong> Conexiones que se ajustan durante el entrenamiento.</li>
                <li><strong>Entrenamiento:</strong> Mostrar miles de ejemplos para ajustar pesos.</li>
              </ul>`
          },
          {
            titulo: '6.3 Teachable Machine',
            contenido: `<p>Plataforma gratuita de Google para crear modelos de IA sin código:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Crear clases (ej: "Mascarilla", "Sin Mascarilla").</li>
                <li>Subir imágenes o usar la webcam para cada clase (30-50 por clase).</li>
                <li>Entrenar el modelo (1-2 minutos).</li>
                <li>Probar con nuevas imágenes.</li>
                <li>Exportar para usar en web, apps, etc.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Aprende de ejemplos', explicacion: 'No necesita reglas programadas.' },
        { titulo: 'Mejora con más datos', explicacion: 'Más ejemplos = mejor precisión.' },
        { titulo: 'Puede generalizar', explicacion: 'Reconoce objetos nunca vistos.' },
        { titulo: 'Requiere entrenamiento', explicacion: 'No funciona "de fábrica".' },
        { titulo: 'Caja negra', explicacion: 'A veces no sabemos por qué decide algo.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Automatiza tareas complejas', explicacion: 'Reconocer rostros, voz, texto.' },
          { titulo: 'Escalable', explicacion: 'Funciona con millones de datos.' },
          { titulo: 'Sin programación manual', explicacion: 'Teachable Machine no requiere código.' },
          { titulo: 'Aplicaciones infinitas', explicacion: 'Medicina, agricultura, seguridad.' }
        ],
        desventajas: [
          { titulo: 'Sesgo en los datos', explicacion: 'Si entrenas solo con gatos negros, no reconocerá blancos.' },
          { titulo: 'Requiere muchos datos', explicacion: 'Miles de ejemplos para buena precisión.' },
          { titulo: 'Consumo energético', explicacion: 'Entrenar modelos grandes gasta mucha electricidad.' },
          { titulo: 'Ética', explicacion: 'Uso responsable: privacidad, deepfakes, vigilancia.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'IA Clásica vs Machine Learning',
        columnas: ['Aspecto', 'Programación Tradicional', 'Machine Learning'],
        filas: [
          ['Enfoque', 'Reglas explícitas', 'Aprende de datos'],
          ['Ejemplo', 'Si X > 10 entonces Y', 'Muestra 1000 ejemplos de X→Y'],
          ['Flexibilidad', 'Rígida', 'Adaptable'],
          ['Mantenimiento', 'Actualizar código', 'Re-entrenar con nuevos datos'],
          ['Uso ideal', 'Tareas definidas', 'Patrones complejos']
        ]
      },
      videos: [
        { titulo: 'Inteligencia Artificial Explicada para Niños', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Teachable Machine: Tutorial Completo', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '04:24' },
        { titulo: 'Cómo Entrena una Red Neuronal', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:12' },
        { titulo: 'IA en la Vida Cotidiana', url: 'https://www.youtube.com/watch?v=sUtBxWy5-eY', duracion: '06:44' }
      ],

      materiales: ['1 tablet/PC por estudiante', 'Acceso a teachablemachine.withgoogle.com', 'Webcam (integrada o USB)', 'Imágenes de ejemplo (gatos, perros, frutas)', 'Proyector'],
      diseno: 'assets/img/robotica/bas-07/p6-ia-clasificador.png',
      simuladorExterno: 'https://teachablemachine.withgoogle.com/',
      vistaDocente: {
        preparacion: [
          'Crear proyecto de ejemplo en Teachable Machine (clasificador de frutas).',
          'Preparar carpeta con 50 imágenes de gatos y 50 de perros.',
          'Verificar que todas las tablets/PC tengan webcam y internet.',
          'Imprimir guía paso a paso de Teachable Machine.'
        ],
        pasos: [
          '⏱️ 5 min · Muestra cómo Siri o Alexa reconocen tu voz. Pregunta: ¿cómo aprenden?',
          '⏱️ 10 min · Explica Machine Learning: en lugar de reglas, la máquina aprende de ejemplos.',
          '⏱️ 20 min · Los niños crean su clasificador en Teachable Machine: 2 clases, 30 imágenes cada una.',
          '⏱️ 10 min · Entrenan el modelo y prueban con imágenes nuevas. ¿Qué precisión logra?'
        ],
        erroresComunes: [
          '❌ Pocas imágenes por clase: el modelo no generaliza bien. Mínimo 30 por clase.',
          '❌ Imágenes muy similares: el modelo se confunde. Usar variedad (ángulos, fondos).',
          '❌ No probar con datos nuevos: el modelo puede "memorizar" en vez de "aprender".',
          '❌ Sesgo: si todas las fotos de gatos son negras, no reconocerá gatos blancos.'
        ],
        evaluacion: 'Rúbrica: el modelo clasifica correctamente 8/10 imágenes nuevas (3 pts), explica el concepto de entrenamiento (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Inteligencia Artificial: entreno mi propio clasificador de imágenes.',
        diseno: 'assets/img/robotica/bas-07/p6-ia-clasificador.png',
        materiales: ['Tablet/PC', 'teachablemachine.withgoogle.com', 'Webcam', 'Imágenes de ejemplo'],
        pasos: [
          'Abre teachablemachine.withgoogle.com.',
          'Crea 2 clases: "Clase A" y "Clase B".',
          'Sube 30 imágenes a cada clase (o usa la webcam).',
          'Presiona "Entrenar modelo" y espera 1-2 minutos.',
          'Prueba con una imagen nueva: ¿la clasifica bien?'
        ],
        mision: 'Crea un clasificador que distinga entre 3 tipos de frutas (manzana, banana, naranja). ¡Logra 90% de precisión!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas07-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_07 = robotica_bas_07;