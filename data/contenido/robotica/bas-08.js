// ============================================================
// 🤖 ROBÓTICA — 8vo EGB (bas-08) — Formato MIXTO REALIZABLE
// Introducción a Arduino y microcontroladores
// Materiales económicos - Presupuesto < $20
// Edad: 13-14 años
// CON CÓDIGOS ARDUINO INTEGRADOS EN CADA MANUAL/GUÍA
// ============================================================

export const robotica_bas_08 = {
  nivel: 'bas-08',
  modulo: 'robotica',
  etiqueta: '8vo EGB',
  proyectos: [

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 1 - PROYECTO 1: Semáforo peatonal con Arduino
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas08-t1-p1',
      titulo: 'Semáforo peatonal con Arduino',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.8.1.1',
      tiempoMin: 45,
      presupuestoEstimado: '$15',
      objetivo: 'Programar un Arduino para controlar un semáforo peatonal con LEDs rojo, amarillo y verde, comprendiendo la lógica de programación básica.',

      introduccion: `Los semáforos de las calles son controlados por microcontroladores que ejecutan programas simples. Hoy usarás un Arduino (un microcontrolador programable) para crear tu propio semáforo peatonal con botones y LEDs. Aprenderás los fundamentos de la programación.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El primer semáforo eléctrico se instaló en Londres en 1868, ¡antes de que existieran los autos! Usaba gas y explotó después de 23 días. Los semáforos modernos usan microcontroladores como el Arduino.'
      },
      paraQueSirve: `• Aprender los fundamentos de programación con Arduino.
• Entender cómo funcionan los semáforos reales.
• Construir un sistema de control con botones y LEDs.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '1.1 ¿Qué es Arduino?',
            contenido: `<p>Arduino es una <strong>plataforma de microcontroladores</strong> que permite programar dispositivos electrónicos:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Microcontrolador:</strong> Una pequeña computadora en un chip.</li>
                <li><strong>Programable:</strong> Le das instrucciones con código.</li>
                <li><strong>Entradas/Salidas:</strong> Puede leer sensores (botones) y controlar actuadores (LEDs, motores).</li>
                <li><strong>Open source:</strong> Software y hardware libres.</li>
              </ul>
              <p><strong>Arduino Uno:</strong> El modelo más común, tiene 14 pines digitales y 6 analógicos.</p>`
          },
          {
            titulo: '1.2 Estructura de un Programa Arduino',
            contenido: `<p>Todo programa de Arduino tiene 2 partes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>setup():</strong> Se ejecuta UNA vez al inicio. Configura los pines.</li>
                <li><strong>loop():</strong> Se ejecuta INFINITAMENTE. Contiene la lógica principal.</li>
              </ul>
              <p><strong>Ejemplo:</strong></p>
              <code style="background:#f1f5f9; padding:0.5rem; border-radius:4px; display:block; margin:0.5rem 0;">
void setup() {<br>
&nbsp;&nbsp;pinMode(13, OUTPUT); // Configura pin 13 como salida<br>
}<br><br>
void loop() {<br>
&nbsp;&nbsp;digitalWrite(13, HIGH); // Enciende LED<br>
&nbsp;&nbsp;delay(1000); // Espera 1 segundo<br>
&nbsp;&nbsp;digitalWrite(13, LOW); // Apaga LED<br>
&nbsp;&nbsp;delay(1000); // Espera 1 segundo<br>
}
              </code>`
          },
          {
            titulo: '1.3 Lógica del Semáforo Peatonal',
            contenido: `<p>El semáforo peatonal tiene 2 modos:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Modo automático:</strong> Cambia de verde a amarillo a rojo cada cierto tiempo.</li>
                <li><strong>Modo peatonal:</strong> Cuando se presiona el botón, el semáforo de autos se pone en rojo y el peatonal en verde.</li>
              </ul>
              <p><strong>Secuencia:</strong> Verde (30s) → Amarillo (5s) → Rojo (30s) → Verde...</p>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Programable', explicacion: 'Puedes cambiar los tiempos y la lógica.' },
        { titulo: 'Interactivo', explicacion: 'Responde al botón del peatón.' },
        { titulo: 'Automático', explicacion: 'Funciona solo sin intervención.' },
        { titulo: 'Educativo', explicacion: 'Enseña programación básica.' },
        { titulo: 'Escalable', explicacion: 'Puedes agregar más funciones.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Aprende programación', explicacion: 'Fundamentos de código.' },
          { titulo: 'Control preciso', explicacion: 'Tiempos exactos con delay().' },
          { titulo: 'Reutilizable', explicacion: 'Puedes reprogramarlo para otros proyectos.' },
          { titulo: 'Comunidad grande', explicacion: 'Muchos tutoriales y ejemplos.' }
        ],
        desventajas: [
          { titulo: 'Requiere computadora', explicacion: 'Para programar el Arduino.' },
          { titulo: 'Curva de aprendizaje', explicacion: 'Hay que aprender sintaxis básica.' },
          { titulo: 'Costo inicial', explicacion: 'Arduino cuesta $10-15.' },
          { titulo: 'Depende de energía', explicacion: 'Necesita pila o USB.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Arduino vs Microcontroladores Industriales',
        columnas: ['Característica', 'Arduino Uno', 'PLC Industrial'],
        filas: [
          ['Costo', '$10-15', '$200-1000'],
          ['Facilidad', 'Fácil (principiantes)', 'Complejo (ingenieros)'],
          ['Aplicación', 'Educativo, prototipos', 'Fábricas, automatización'],
          ['Programación', 'C++ simplificado', 'Ladder, STL'],
          ['Comunidad', 'Enorme (open source)', 'Limitada (privativo)']
        ]
      },
      videos: [
        { titulo: 'Arduino para Principiantes', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '10:30' },
        { titulo: 'Semáforo con Arduino', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '08:45' },
        { titulo: 'Programación Básica Arduino', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '12:20' }
      ],

      materiales: ['1 Arduino Uno (o compatible)', '1 cable USB para programar', '3 LEDs (1 rojo, 1 amarillo, 1 verde)', '3 resistencias de 220Ω', '1 botón pulsador', '1 resistencia de 10kΩ (pull-down)', '1 protoboard mediana', 'Cables jumper (10 unidades)', '1 pila de 9V con conector (opcional)', 'Computadora con Arduino IDE instalado'],
      diseno: 'assets/img/robotica/bas-08/p1-semaforo-arduino.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Instalar Arduino IDE en todas las computadoras del laboratorio.',
          '📦 PREPARAR KITS: Armar 5 kits con Arduino, LEDs, resistencias, botón, protoboard.',
          '💻 CÓDIGO BASE: Tener el código del semáforo listo para copiar/pegar.',
          '📋 IMPRIMIR: Diagrama de conexión de pines y sintaxis básica de Arduino.',
          '⚠️ SEGURIDAD: Arduino usa 5V (seguro), pero explicar no tocar pines con manos mojadas.',
          '🔧 REPUESTOS: Tener 2-3 Arduinos de repuesto y LEDs extras.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra un semáforo real (foto/video). Pregunta: "¿Cómo sabe cuándo cambiar de color? ¿Hay una persona adentro?" Explica que usa un microcontrolador.',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra la estructura de Arduino: setup() y loop(). Explica pinMode(), digitalWrite(), delay().',
          '⏱️ 10 min · PASO 1 - CONEXIÓN HARDWARE: Cada estudiante conecta: LED rojo → pin 13, LED amarillo → pin 12, LED verde → pin 11, botón → pin 2. Todos con resistencias de 220Ω.',
          '⏱️ 15 min · PASO 2 - PROGRAMACIÓN BÁSICA: Abren Arduino IDE. Copian el código base del semáforo (verde 5s → amarillo 2s → rojo 5s). Suben el código al Arduino.',
          '⏱️ 10 min · PASO 3 - AGREGAR BOTÓN: Modifican el código para que al presionar el botón, el semáforo se ponga en rojo inmediatamente (modo peatonal).',
          '⏱️ 5 min · PRUEBA: Cada grupo prueba su semáforo. ¿Cambia automáticamente? ¿Responde al botón?',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué grupo tiene el semáforo más realista? Reflexión: "¿Qué otros dispositivos usan microcontroladores?"'
        ],
        erroresComunes: [
          '❌ Arduino no se conecta: Verificar puerto COM en Tools > Port.',
          '❌ LEDs no encienden: Revisar polaridad (pata larga = positivo).',
          '❌ Código no compila: Revisar sintaxis (punto y coma, llaves).',
          '❌ Botón no responde: Verificar resistencia pull-down de 10kΩ.',
          '❌ LEDs muy tenues: Usar resistencias de 220Ω, no de 1kΩ.',
          '❌ Secuencia incorrecta: Revisar orden en loop() y valores de delay().'
        ],
        evaluacion: 'Rúbrica (5 puntos): El semáforo cambia de color automáticamente (2 pts), el botón funciona para modo peatonal (2 pts), el código está bien comentado (1 pt). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Semáforo peatonal: programo un Arduino para controlar LEDs.',
        diseno: 'assets/img/robotica/bas-08/p1-semaforo-arduino.png',
        materiales: ['Arduino Uno', '3 LEDs', '3 resistencias 220Ω', '1 botón', '1 resistencia 10kΩ', 'Protoboard', 'Cables'],
        pasos: [
          'Conecta LED rojo al pin 13, amarillo al 12, verde al 11.',
          'Conecta el botón al pin 2 con resistencia pull-down.',
          'Abre Arduino IDE y copia el código base.',
          'Sube el código al Arduino (botón Upload).',
          'Observa: ¿los LEDs cambian automáticamente?',
          'Presiona el botón: ¿el semáforo se pone en rojo?'
        ],
        mision: 'Tu semáforo debe cambiar de verde a amarillo a rojo automáticamente. Al presionar el botón, debe ponerse en rojo inmediatamente. ¡Modifica los tiempos para que sea más realista!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas08-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$15',
        tiempoEstimado: '30 minutos',
        nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: [
            '1 Arduino Uno (o compatible)',
            '1 cable USB para programar',
            '3 LEDs (1 rojo, 1 amarillo, 1 verde)',
            '3 resistencias de 220Ω (para LEDs)',
            '1 botón pulsador',
            '1 resistencia de 10kΩ (pull-down para botón)',
            '1 protoboard mediana',
            '10 cables jumper',
            '1 pila de 9V con conector (opcional)',
            'Computadora con Arduino IDE instalado'
          ],
          herramientas: [
            'Arduino IDE (software gratuito)',
            'Cable USB tipo B (para programar)',
            'Diagrama de pines de Arduino'
          ]
        },
        pasosArmado: [
          { numero: 1, titulo: 'Instala Arduino IDE', descripcion: 'Descarga e instala Arduino IDE desde arduino.cc. Conecta el Arduino a la computadora con el cable USB.', icono: '💻', tipoAccion: 'generico', componentes: ['Arduino', 'Computadora'], detalle: 'Selecciona el puerto correcto en Tools > Port. En Windows suele ser COM3 o COM4.' },
          { numero: 2, titulo: 'Conecta el LED rojo', descripcion: 'Inserta el LED rojo en la protoboard. Conecta la pata larga (ánodo) al pin 13 del Arduino con una resistencia de 220Ω. Conecta la pata corta (cátodo) a GND.', icono: '🔴', tipoAccion: 'conectar', componentes: ['LED rojo', 'Resistencia 220Ω', 'Pin 13'], detalle: 'La resistencia protege el LED. Sin ella, se quema.' },
          { numero: 3, titulo: 'Conecta el LED amarillo', descripcion: 'Repite el proceso con el LED amarillo, conectándolo al pin 12.', icono: '🟡', tipoAccion: 'conectar', componentes: ['LED amarillo', 'Resistencia 220Ω', 'Pin 12'], detalle: 'Usa cables de diferentes colores para no confundirte.' },
          { numero: 4, titulo: 'Conecta el LED verde', descripcion: 'Repite el proceso con el LED verde, conectándolo al pin 11.', icono: '🟢', tipoAccion: 'conectar', componentes: ['LED verde', 'Resistencia 220Ω', 'Pin 11'], detalle: 'Ahora tienes 3 LEDs conectados a los pines 11, 12, 13.' },
          { numero: 5, titulo: 'Conecta el botón pulsador', descripcion: 'Inserta el botón en la protoboard. Conecta una pata al pin 2 del Arduino y la otra a GND con una resistencia de 10kΩ (pull-down).', icono: '🔘', tipoAccion: 'conectar', componentes: ['Botón', 'Resistencia 10kΩ', 'Pin 2'], detalle: 'La resistencia pull-down evita lecturas falsas cuando el botón no está presionado.' },
          { numero: 6, titulo: 'Carga el código del semáforo', descripcion: 'Abre Arduino IDE. Copia el código del semáforo peatonal (ver sección de código abajo). Presiona el botón "Subir" (→).', icono: '📝', tipoAccion: 'generico', componentes: ['Arduino IDE', 'Código'], detalle: 'Espera a que diga "Subido correctamente". Si hay error, revisa el puerto en Tools > Port.' },
          { numero: 7, titulo: 'Prueba el semáforo', descripcion: 'Observa: ¿los LEDs cambian de color automáticamente? Presiona el botón: ¿el semáforo se pone en rojo inmediatamente?', icono: '🚦', tipoAccion: 'probar', componentes: ['Semáforo', 'Botón'], detalle: 'Secuencia: Verde (5s) → Amarillo (2s) → Rojo (5s) → Verde...' },
          { numero: 8, titulo: 'Personaliza los tiempos', descripcion: 'Modifica los valores de delay() en el código para cambiar la duración de cada color. ¡Hazlo más realista!', icono: '⚙️', tipoAccion: 'generico', componentes: ['Código', 'delay()'], detalle: 'delay(5000) = 5 segundos. delay(2000) = 2 segundos.' }
        ],
        guiaMontaje: {
          titulo: 'Consejos para que funcione bien',
          pasos: [
            'Usa cables de diferentes colores: rojo para positivo, negro para GND.',
            'Organiza los componentes en la protoboard de forma ordenada.',
            'Comenta el código con // para explicar qué hace cada parte.',
            'Prueba cada LED individualmente antes de hacer la secuencia completa.',
            'Guarda el código con un nombre descriptivo (semaforo_peatonal.ino).'
          ]
        },
        sugerencias: 'Para hacer el semáforo más realista, agrega un buzzer que suene cuando el peatón puede cruzar. También puedes agregar un display de 7 segmentos para mostrar cuenta regresiva.',
        
        // ✅ CÓDIGO ARDUINO COMPLETO
        codigoArduino: {
          titulo: 'Código del Semáforo Peatonal',
          descripcion: 'Copia y pega este código en Arduino IDE. Controla 3 LEDs y un botón peatonal.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// SEMÁFORO PEATONAL CON ARDUINO
// ============================================
// Pines:
//   LED Rojo     -> Pin 13
//   LED Amarillo -> Pin 12
//   LED Verde    -> Pin 11
//   Botón        -> Pin 2

// Definir pines
const int ledRojo = 13;
const int ledAmarillo = 12;
const int ledVerde = 11;
const int botonPeaton = 2;

// Tiempos (en milisegundos)
const int tiempoVerde = 5000;    // 5 segundos
const int tiempoAmarillo = 2000; // 2 segundos
const int tiempoRojo = 5000;     // 5 segundos

void setup() {
  // Configurar pines de LEDs como SALIDA
  pinMode(ledRojo, OUTPUT);
  pinMode(ledAmarillo, OUTPUT);
  pinMode(ledVerde, OUTPUT);
  
  // Configurar pin del botón como ENTRADA
  pinMode(botonPeaton, INPUT);
  
  // Iniciar comunicación serial (para ver en Monitor)
  Serial.begin(9600);
  Serial.println("Semáforo iniciado...");
}

void loop() {
  // Leer el estado del botón
  int estadoBoton = digitalRead(botonPeaton);
  
  // Si se presiona el botón, ir directo a rojo
  if (estadoBoton == HIGH) {
    Serial.println("¡Botón presionado! Peatón cruza.");
    apagarTodos();
    digitalWrite(ledRojo, HIGH);
    delay(tiempoRojo);
  }
  
  // Secuencia normal del semáforo
  // VERDE: los autos pueden pasar
  apagarTodos();
  digitalWrite(ledVerde, HIGH);
  Serial.println("Verde - Autos avanzan");
  delay(tiempoVerde);
  
  // AMARILLO: precaución
  apagarTodos();
  digitalWrite(ledAmarillo, HIGH);
  Serial.println("Amarillo - Precaución");
  delay(tiempoAmarillo);
  
  // ROJO: los autos se detienen, peatones cruzan
  apagarTodos();
  digitalWrite(ledRojo, HIGH);
  Serial.println("Rojo - Peatones cruzan");
  delay(tiempoRojo);
}

// Función auxiliar para apagar todos los LEDs
void apagarTodos() {
  digitalWrite(ledRojo, LOW);
  digitalWrite(ledAmarillo, LOW);
  digitalWrite(ledVerde, LOW);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 1 - PROYECTO 2: Medidor de distancia ultrasónico
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas08-t1-p2',
      titulo: 'Medidor de distancia ultrasónico',
      trimestre: 1,
      unidad: 1,
      codigoCurricular: 'R.8.1.2',
      tiempoMin: 45,
      presupuestoEstimado: '$12',
      objetivo: 'Construir un medidor de distancia usando un sensor ultrasónico HC-SR04 y Arduino, comprendiendo cómo funcionan los sensores de distancia.',

      introduccion: `Los murciélagos y delfines usan ultrasonido para navegar y cazar. Los robots y autos autónomos usan sensores similares. Hoy construirás un medidor de distancia que usa ondas ultrasónicas para medir qué tan lejos está un objeto.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El sensor HC-SR04 puede medir distancias de 2 cm a 400 cm con una precisión de 3 mm. Los autos Tesla usan sensores similares para el estacionamiento automático.'
      },
      paraQueSirve: `• Aprender a usar sensores ultrasónicos.
• Construir un dispositivo de medición preciso.
• Entender cómo funcionan los robots que evitan obstáculos.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '2.1 ¿Cómo Funciona el Sensor Ultrasónico?',
            contenido: `<p>El sensor HC-SR04 funciona así:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Emisor:</strong> Envía una onda ultrasónica (40 kHz, no audible).</li>
                <li><strong>Receptor:</strong> Escucha el eco cuando la onda rebota en un objeto.</li>
                <li><strong>Cálculo:</strong> Distancia = (Tiempo × Velocidad del sonido) / 2.</li>
              </ul>
              <p><strong>Fórmula:</strong> Distancia (cm) = Tiempo (μs) / 58</p>`
          },
          {
            titulo: '2.2 Pines del HC-SR04',
            contenido: `<p>El sensor tiene 4 pines:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>VCC:</strong> Alimentación (5V del Arduino).</li>
                <li><strong>Trig:</strong> Trigger (dispara la onda ultrasónica).</li>
                <li><strong>Echo:</strong> Eco (recibe la señal de retorno).</li>
                <li><strong>GND:</strong> Tierra (negativo).</li>
              </ul>`
          },
          {
            titulo: '2.3 Código para Medir Distancia',
            contenido: `<p>El código hace esto:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Envía un pulso de 10μs al pin Trig.</li>
                <li>Espera la respuesta en el pin Echo.</li>
                <li>Mide el tiempo que tardó.</li>
                <li>Calcula la distancia con la fórmula.</li>
                <li>Muestra el resultado en el Monitor Serial.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Preciso', explicacion: 'Mide con precisión de 3 mm.' },
        { titulo: 'Rango amplio', explicacion: 'De 2 cm a 400 cm.' },
        { titulo: 'Rápido', explicacion: 'Mide en milisegundos.' },
        { titulo: 'No contacto', explicacion: 'No necesita tocar el objeto.' },
        { titulo: 'Económico', explicacion: 'Sensor cuesta $2-3.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Muy preciso', explicacion: 'Error menor a 1%.' },
          { titulo: 'Fácil de usar', explicacion: 'Solo 4 pines.' },
          { titulo: 'Barato', explicacion: 'Menos de $3 el sensor.' },
          { titulo: 'Versátil', explicacion: 'Sirve para muchos proyectos.' }
        ],
        desventajas: [
          { titulo: 'Afectado por temperatura', explicacion: 'La velocidad del sonido cambia.' },
          { titulo: 'No funciona en vacío', explicacion: 'Necesita aire para propagar ondas.' },
          { titulo: 'Objetos blandos absorben', explicacion: 'Tela, espuma no reflejan bien.' },
          { titulo: 'Ángulo limitado', explicacion: '15° de cono de detección.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Sensores de Distancia',
        columnas: ['Sensor', 'Rango', 'Precisión', 'Costo'],
        filas: [
          ['Ultrasónico HC-SR04', '2-400 cm', '±3 mm', '$2-3'],
          ['Infrarrojo Sharp', '10-80 cm', '±1 cm', '$5-8'],
          ['Láser VL53L0X', '2-200 cm', '±1 mm', '$8-12'],
          ['Radar', '1-100 m', '±10 cm', '$50+']
        ]
      },
      videos: [
        { titulo: 'Sensor Ultrasónico HC-SR04', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '07:30' },
        { titulo: 'Medidor de Distancia con Arduino', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '09:15' },
        { titulo: 'Cómo Funciona el Ultrasonido', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:40' }
      ],

      materiales: ['1 Arduino Uno', '1 sensor ultrasónico HC-SR04', '1 protoboard pequeña', 'Cables jumper (6 unidades)', '1 cable USB para programar', 'Computadora con Arduino IDE', 'Objetos para medir (libros, cajas, etc.)', 'Regla (para verificar mediciones)'],
      diseno: 'assets/img/robotica/bas-08/p2-medidor-ultrasonico.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el medidor modelo para verificar precisión.',
          '📦 PREPARAR KITS: Armar 5 kits con Arduino, HC-SR04, protoboard, cables.',
          '💻 CÓDIGO BASE: Tener el código del medidor listo para copiar/pegar.',
          '📋 IMPRIMIR: Diagrama de conexión del HC-SR04 y fórmula de distancia.',
          '📏 OBJETOS: Preparar objetos de diferentes tamaños para medir.',
          '⚠️ SEGURIDAD: El sensor usa 5V (seguro). No apuntar a los ojos.',
          '🔧 REPUESTOS: Tener 2-3 sensores HC-SR04 de repuesto.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra un murciélago (video). Pregunta: "¿Cómo navegan en la oscuridad?" Explica el ultrasonido.',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra cómo funciona el HC-SR04: emite onda → rebota → recibe eco → calcula distancia.',
          '⏱️ 10 min · PASO 1 - CONEXIÓN HARDWARE: Cada estudiante conecta: VCC→5V, Trig→pin 9, Echo→pin 10, GND→GND.',
          '⏱️ 15 min · PASO 2 - PROGRAMACIÓN: Abren Arduino IDE. Copian el código base que envía pulso, mide tiempo y calcula distancia.',
          '⏱️ 10 min · PASO 3 - PRUEBA: Abren Monitor Serial (9600 baud). Apuntan el sensor a diferentes objetos. ¿Las mediciones son correctas?',
          '⏱️ 5 min · PASO 4 - VERIFICACIÓN: Usan una regla para medir la distancia real. Comparan con la lectura del sensor. ¿Cuál es el error?',
          '⏱️ 5 min · CIERRE: Competencia: ¿quién mide con más precisión? Reflexión: "¿Dónde se usan sensores ultrasónicos en la vida real?"'
        ],
        erroresComunes: [
          '❌ Sensor no responde: Verificar conexiones VCC y GND.',
          '❌ Lecturas erráticas: Cable Echo muy largo. Usar cables cortos.',
          '❌ Distancia incorrecta: Revisar fórmula (tiempo/58 para cm).',
          '❌ Monitor Serial vacío: Verificar baud rate (9600).',
          '❌ Sensor mide mal: Apuntar bien al objeto, evitar ángulos.',
          '❌ Interferencias: Otros sensores ultrasónicos cerca pueden afectar.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El sensor mide correctamente (3 pts), el estudiante explica la fórmula (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Medidor de distancia: uso ultrasonido para medir objetos.',
        diseno: 'assets/img/robotica/bas-08/p2-medidor-ultrasonico.png',
        materiales: ['Arduino', 'HC-SR04', 'Protoboard', 'Cables', 'USB'],
        pasos: [
          'Conecta VCC del sensor a 5V del Arduino.',
          'Conecta Trig al pin 9, Echo al pin 10, GND a GND.',
          'Abre Arduino IDE y copia el código del medidor.',
          'Sube el código al Arduino.',
          'Abre Monitor Serial (9600 baud).',
          'Apunta el sensor a objetos y observa las mediciones.'
        ],
        mision: 'Tu medidor debe medir la distancia a 5 objetos diferentes con error menor a 2 cm. ¡Compara con una regla!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas08-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$12',
        tiempoEstimado: '25 minutos',
        nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: [
            '1 Arduino Uno',
            '1 sensor ultrasónico HC-SR04',
            '1 protoboard pequeña',
            '6 cables jumper',
            '1 cable USB para programar',
            'Computadora con Arduino IDE',
            'Objetos para medir (libros, cajas)',
            'Regla (para verificar)'
          ],
          herramientas: [
            'Arduino IDE (software gratuito)',
            'Monitor Serial (incluido en IDE)'
          ]
        },
        pasosArmado: [
          { numero: 1, titulo: 'Identifica los pines del HC-SR04', descripcion: 'El sensor tiene 4 pines: VCC, Trig, Echo, GND. Ubícalos mirando el sensor de frente.', icono: '🔍', tipoAccion: 'generico', componentes: ['HC-SR04'], detalle: 'VCC y GND están en los extremos. Trig y Echo están en el medio.' },
          { numero: 2, titulo: 'Conecta la alimentación', descripcion: 'Conecta VCC del sensor al pin 5V del Arduino. Conecta GND del sensor al pin GND.', icono: '🔌', tipoAccion: 'conectar', componentes: ['VCC', '5V', 'GND'], detalle: 'Usa cable rojo para VCC y negro para GND.' },
          { numero: 3, titulo: 'Conecta el pin Trig', descripcion: 'Conecta el pin Trig del sensor al pin 9 del Arduino.', icono: '📡', tipoAccion: 'conectar', componentes: ['Trig', 'Pin 9'], detalle: 'Trig es el que envía la onda ultrasónica.' },
          { numero: 4, titulo: 'Conecta el pin Echo', descripcion: 'Conecta el pin Echo del sensor al pin 10 del Arduino.', icono: '👂', tipoAccion: 'conectar', componentes: ['Echo', 'Pin 10'], detalle: 'Echo es el que recibe el eco. Usa cable diferente al de Trig.' },
          { numero: 5, titulo: 'Carga el código del medidor', descripcion: 'Abre Arduino IDE. Copia el código del medidor ultrasónico (ver sección de código abajo). Presiona Upload.', icono: '💻', tipoAccion: 'generico', componentes: ['Arduino IDE', 'Código'], detalle: 'Fórmula: distancia = duración / 58.0 (para cm).' },
          { numero: 6, titulo: 'Abre el Monitor Serial', descripcion: 'Presiona el ícono de lupa (Monitor Serial) en Arduino IDE. Configura 9600 baud.', icono: '📊', tipoAccion: 'probar', componentes: ['Monitor Serial'], detalle: 'Deberías ver lecturas de distancia cada segundo.' },
          { numero: 7, titulo: 'Prueba el medidor', descripcion: 'Apunta el sensor a diferentes objetos. Compara con una regla. ¿Las mediciones son precisas?', icono: '📏', tipoAccion: 'probar', componentes: ['Sensor', 'Objetos', 'Regla'], detalle: 'El sensor es preciso a ±3 mm. Errores mayores indican mala conexión.' },
          { numero: 8, titulo: 'Calibra si es necesario', descripcion: 'Si las mediciones no son precisas, verifica las conexiones y la fórmula en el código.', icono: '🎯', tipoAccion: 'probar', componentes: ['Código', 'Conexiones'], detalle: 'Asegúrate de que la fórmula sea: distancia = duracion / 58.0' }
        ],
        guiaMontaje: {
          titulo: 'Consejos para mediciones precisas',
          pasos: [
            'Apunta el sensor perpendicular al objeto (90°).',
            'Evita objetos muy blandos (tela, espuma) que absorben el sonido.',
            'No uses el sensor bajo la lluvia o humedad extrema.',
            'Mantén el sensor limpio de polvo y suciedad.',
            'Si las lecturas saltan, promedia 3-5 mediciones.'
          ]
        },
        sugerencias: 'Para mejorar la precisión, usa la librería NewPing en vez de código manual. También puedes agregar un display LCD para ver la distancia sin computadora.',
        
        // ✅ CÓDIGO ARDUINO
        codigoArduino: {
          titulo: 'Código del Medidor Ultrasónico',
          descripcion: 'Mide la distancia a un objeto y la muestra en el Monitor Serial.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// MEDIDOR DE DISTANCIA ULTRASÓNICO
// ============================================
// Pines del HC-SR04:
//   VCC  -> 5V
//   Trig -> Pin 9
//   Echo -> Pin 10
//   GND  -> GND

// Definir pines
const int pinTrig = 9;
const int pinEcho = 10;

// Variables para medir
long duracion;
float distancia;

void setup() {
  // Configurar pines
  pinMode(pinTrig, OUTPUT);  // Trig envía señal
  pinMode(pinEcho, INPUT);   // Echo recibe señal
  
  // Iniciar comunicación serial
  Serial.begin(9600);
  Serial.println("Medidor ultrasónico iniciado...");
  Serial.println("Apunta el sensor a un objeto.");
}

void loop() {
  // 1. Limpiar el pin Trig
  digitalWrite(pinTrig, LOW);
  delayMicroseconds(2);
  
  // 2. Enviar pulso ultrasónico de 10 microsegundos
  digitalWrite(pinTrig, HIGH);
  delayMicroseconds(10);
  digitalWrite(pinTrig, LOW);
  
  // 3. Medir el tiempo que tarda el eco en regresar
  duracion = pulseIn(pinEcho, HIGH);
  
  // 4. Calcular la distancia en centímetros
  // Fórmula: distancia = tiempo / 58
  distancia = duracion / 58.0;
  
  // 5. Mostrar en el Monitor Serial
  Serial.print("Distancia: ");
  Serial.print(distancia);
  Serial.println(" cm");
  
  // Esperar 1 segundo antes de la siguiente medición
  delay(1000);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 2 - PROYECTO 3: Alarma de presencia con PIR
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas08-t2-p3',
      titulo: 'Alarma de presencia con sensor PIR',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.8.2.1',
      tiempoMin: 45,
      presupuestoEstimado: '$10',
      objetivo: 'Construir una alarma que detecte movimiento usando un sensor PIR (infrarrojo pasivo) y Arduino, comprendiendo cómo funcionan los sistemas de seguridad.',

      introduccion: `Las alarmas de seguridad de casas y tiendas usan sensores PIR para detectar intrusos. Estos sensores detectan el calor corporal de las personas. Hoy construirás tu propia alarma que suena cuando alguien se mueve frente a ella.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'Los sensores PIR pueden detectar movimiento hasta 7 metros de distancia. Se usan en alarmas, luces automáticas y puertas que se abren solas en los centros comerciales.'
      },
      paraQueSirve: `• Aprender a usar sensores de movimiento.
• Construir un sistema de seguridad funcional.
• Entender cómo funciona la detección infrarroja.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '3.1 ¿Qué es un Sensor PIR?',
            contenido: `<p>PIR = <strong>Passive Infrared</strong> (Infrarrojo Pasivo):</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Detecta:</strong> Cambios en la radiación infrarroja (calor).</li>
                <li><strong>No emite:</strong> Solo recibe (por eso es "pasivo").</li>
                <li><strong>Funciona:</strong> Cuando una persona (37°C) entra en su campo de visión.</li>
                <li><strong>Salida:</strong> Pin HIGH (5V) cuando detecta movimiento, LOW (0V) cuando no.</li>
              </ul>`
          },
          {
            titulo: '3.2 Pines del PIR (HC-SR501)',
            contenido: `<p>El sensor tiene 3 pines y 2 potenciómetros:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>VCC:</strong> Alimentación (5V-12V).</li>
                <li><strong>OUT:</strong> Salida digital (HIGH/LOW).</li>
                <li><strong>GND:</strong> Tierra.</li>
                <li><strong>Potenciómetro 1:</strong> Sensibilidad (distancia de detección).</li>
                <li><strong>Potenciómetro 2:</strong> Tiempo (cuánto dura la señal HIGH).</li>
              </ul>`
          },
          {
            titulo: '3.3 Código de la Alarma',
            contenido: `<p>El código hace esto:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Lee el pin OUT del sensor.</li>
                <li>Si es HIGH (movimiento detectado): enciende LED y buzzer.</li>
                <li>Si es LOW (sin movimiento): apaga LED y buzzer.</li>
                <li>Repite continuamente.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Detección pasiva', explicacion: 'No emite señal, solo recibe.' },
        { titulo: 'Largo alcance', explicacion: 'Hasta 7 metros.' },
        { titulo: 'Bajo consumo', explicacion: 'Solo 50μA en reposo.' },
        { titulo: 'Ajustable', explicacion: 'Sensibilidad y tiempo configurables.' },
        { titulo: 'Económico', explicacion: 'Sensor cuesta $2-3.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Detecta personas', explicacion: 'No se activa con mascotas pequeñas.' },
          { titulo: 'No necesita línea de vista', explicacion: 'Detecta a través de vidrio.' },
          { titulo: 'Bajo costo', explicacion: 'Menos de $3 el sensor.' },
          { titulo: 'Fácil de usar', explicacion: 'Solo 3 pines.' }
        ],
        desventajas: [
          { titulo: 'No detecta objetos fríos', explicacion: 'Solo detecta calor corporal.' },
          { titulo: 'Falsas alarmas', explicacion: 'Corrientes de aire caliente pueden activarlo.' },
          { titulo: 'Ángulo limitado', explicacion: '120° de cobertura.' },
          { titulo: 'Retraso', explicacion: 'Tarda 1-2 segundos en detectar.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Sensores de Movimiento',
        columnas: ['Sensor', 'Detección', 'Alcance', 'Costo'],
        filas: [
          ['PIR (infrarrojo pasivo)', 'Calor corporal', '7 m', '$2-3'],
          ['Ultrasónico', 'Cualquier objeto', '4 m', '$2-3'],
          ['Microondas', 'Cualquier objeto', '10 m', '$5-8'],
          ['Cámara con IA', 'Personas/autos', 'Variable', '$50+']
        ]
      },
      videos: [
        { titulo: 'Sensor PIR Explicado', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '06:45' },
        { titulo: 'Alarma con Arduino y PIR', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '08:30' },
        { titulo: 'Sistemas de Seguridad Caseros', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '07:15' }
      ],

      materiales: ['1 Arduino Uno', '1 sensor PIR HC-SR501', '1 buzzer activo 5V', '1 LED rojo', '1 resistencia de 220Ω', '1 protoboard pequeña', 'Cables jumper (6 unidades)', '1 cable USB', 'Computadora con Arduino IDE', '1 caja de cartón (carcasa)', 'Pila de 9V (opcional)'],
      diseno: 'assets/img/robotica/bas-08/p3-alarma-pir.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar la alarma modelo para verificar detección.',
          '📦 PREPARAR KITS: Armar 5 kits con Arduino, PIR, buzzer, LED, protoboard.',
          '💻 CÓDIGO BASE: Tener el código de la alarma listo.',
          '📋 IMPRIMIR: Diagrama de conexión del PIR y código comentado.',
          '📦 CARCASA: Preparar cajas de cartón para montar la alarma.',
          '⚠️ SEGURIDAD: El buzzer puede sonar fuerte. Avisar a estudiantes sensibles.',
          '🔧 REPUESTOS: Tener 2-3 sensores PIR de repuesto.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra video de alarma de seguridad activándose. Pregunta: "¿Cómo sabe que hay un intruso?" Explica el sensor PIR.',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra cómo funciona el PIR: detecta calor corporal → envía señal HIGH → Arduino activa alarma.',
          '⏱️ 10 min · PASO 1 - CONEXIÓN HARDWARE: Cada estudiante conecta: PIR (VCC→5V, OUT→pin 2, GND→GND), LED (pin 13), buzzer (pin 8).',
          '⏱️ 15 min · PASO 2 - PROGRAMACIÓN: Abren Arduino IDE. Copian el código que lee el pin 2 y activa LED+buzzer cuando detecta movimiento.',
          '⏱️ 10 min · PASO 3 - PRUEBA: Suben el código. Pasan la mano frente al sensor. ¿Se activa la alarma? Ajustan sensibilidad con el potenciómetro.',
          '⏱️ 5 min · PASO 4 - MONTAJE: Colocan todo en la caja de cartón. Dejan el PIR expuesto. Hacen agujero para el buzzer.',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué alarma detecta más rápido? Reflexión: "¿Cómo mejorarías esta alarma para tu casa?"'
        ],
        erroresComunes: [
          '❌ PIR no detecta: Verificar VCC y GND. Esperar 30s de calentamiento.',
          '❌ Alarma siempre activa: Bajar sensibilidad con potenciómetro.',
          '❌ Buzzer no suena: Verificar polaridad y pin correcto.',
          '❌ LED no enciende: Revisar resistencia de 220Ω.',
          '❌ Falsas alarmas: Evitar corrientes de aire caliente.',
          '❌ Sensor muy sensible: Ajustar potenciómetro de sensibilidad.'
        ],
        evaluacion: 'Rúbrica (5 puntos): La alarma detecta movimiento (3 pts), el estudiante explica cómo funciona el PIR (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Alarma de presencia: detecto movimiento con sensor infrarrojo.',
        diseno: 'assets/img/robotica/bas-08/p3-alarma-pir.png',
        materiales: ['Arduino', 'Sensor PIR', 'Buzzer', 'LED', 'Resistencia', 'Protoboard'],
        pasos: [
          'Conecta el PIR: VCC→5V, OUT→pin 2, GND→GND.',
          'Conecta LED rojo al pin 13 con resistencia 220Ω.',
          'Conecta buzzer al pin 8.',
          'Copia el código de la alarma en Arduino IDE.',
          'Sube el código y espera 30 segundos.',
          'Pasa la mano frente al sensor: ¡debe sonar!'
        ],
        mision: 'Tu alarma debe detectar cuando alguien pasa frente a ella. Ajusta la sensibilidad para que no se active con falsas alarmas.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas08-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$10',
        tiempoEstimado: '20 minutos',
        nivel: 'Fácil',
        preparacion: {
          titulo: 'Preparación',
          materiales: [
            '1 Arduino Uno',
            '1 sensor PIR HC-SR501',
            '1 buzzer activo 5V',
            '1 LED rojo',
            '1 resistencia de 220Ω',
            '1 protoboard pequeña',
            '6 cables jumper',
            '1 cable USB',
            '1 caja de cartón (carcasa)'
          ],
          herramientas: [
            'Arduino IDE',
            'Destornillador pequeño (para ajustar potenciómetros)',
            'Cúter (para hacer agujeros en la caja)'
          ]
        },
        pasosArmado: [
          { numero: 1, titulo: 'Identifica los pines del PIR', descripcion: 'El sensor HC-SR501 tiene 3 pines: VCC (positivo), OUT (señal), GND (negativo). También tiene 2 potenciómetros.', icono: '🔍', tipoAccion: 'generico', componentes: ['Sensor PIR'], detalle: 'Los potenciómetros ajustan sensibilidad (izquierda) y tiempo (derecha).' },
          { numero: 2, titulo: 'Conecta la alimentación del PIR', descripcion: 'Conecta VCC del sensor al pin 5V del Arduino. Conecta GND del sensor al pin GND.', icono: '🔌', tipoAccion: 'conectar', componentes: ['VCC', '5V', 'GND'], detalle: 'Usa cable rojo para VCC, negro para GND.' },
          { numero: 3, titulo: 'Conecta la señal del PIR', descripcion: 'Conecta el pin OUT del sensor al pin 2 del Arduino.', icono: '📡', tipoAccion: 'conectar', componentes: ['OUT', 'Pin 2'], detalle: 'Este pin enviará HIGH cuando detecte movimiento.' },
          { numero: 4, titulo: 'Conecta el LED de alarma', descripcion: 'Conecta el LED rojo al pin 13 del Arduino con resistencia de 220Ω en serie.', icono: '💡', tipoAccion: 'conectar', componentes: ['LED', 'Resistencia 220Ω', 'Pin 13'], detalle: 'Pata larga del LED al pin 13, pata corta a GND con resistencia.' },
          { numero: 5, titulo: 'Conecta el buzzer', descripcion: 'Conecta el buzzer activo al pin 8 del Arduino. El cable rojo al pin 8, negro a GND.', icono: '🔊', tipoAccion: 'conectar', componentes: ['Buzzer', 'Pin 8'], detalle: 'El buzzer activo tiene polaridad. Rojo = positivo.' },
          { numero: 6, titulo: 'Carga el código de la alarma', descripcion: 'Abre Arduino IDE. Copia el código de la alarma (ver sección de código abajo). Sube al Arduino.', icono: '💻', tipoAccion: 'generico', componentes: ['Arduino IDE', 'Código'], detalle: 'Usa digitalRead(2) para leer el sensor.' },
          { numero: 7, titulo: 'Espera el calentamiento', descripcion: 'Conecta Arduino por USB. Espera 30-60 segundos (el PIR necesita calentarse).', icono: '⏳', tipoAccion: 'probar', componentes: ['USB', 'Arduino'], detalle: 'Durante el calentamiento, el LED parpadeará. Es normal.' },
          { numero: 8, titulo: 'Prueba la alarma', descripcion: 'Pasa la mano frente al sensor. ¿Se enciende el LED y suena el buzzer? Ajusta sensibilidad con el potenciómetro.', icono: '🚨', tipoAccion: 'probar', componentes: ['Sensor', 'Mano'], detalle: 'Gira el potenciómetro de sensibilidad para ajustar el alcance.' }
        ],
        guiaMontaje: {
          titulo: 'Consejos para una alarma efectiva',
          pasos: [
            'Coloca el sensor a 2-2.5 metros de altura para mejor cobertura.',
            'Evita apuntar el sensor hacia ventanas con sol directo.',
            'Ajusta el tiempo con el potenciómetro derecho (3-300 segundos).',
            'Usa una caja opaca para ocultar el circuito.',
            'Agrega un switch para activar/desactivar la alarma.'
          ]
        },
        sugerencias: 'Para hacer la alarma más profesional, agrega un módulo GSM para que envíe un SMS cuando detecte movimiento. También puedes usar un sensor PIR doble para cubrir más área.',
        
        // ✅ CÓDIGO ARDUINO
        codigoArduino: {
          titulo: 'Código de la Alarma PIR',
          descripcion: 'Detecta movimiento y activa LED + buzzer.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ALARMA DE PRESENCIA CON SENSOR PIR
// ============================================
// Conexiones:
//   PIR VCC  -> 5V
//   PIR OUT  -> Pin 2
//   PIR GND  -> GND
//   LED      -> Pin 13 (con resistencia 220Ω)
//   Buzzer   -> Pin 8

const int pinPIR = 2;      // Pin del sensor PIR
const int pinLED = 13;     // Pin del LED
const int pinBuzzer = 8;   // Pin del buzzer

int estadoPIR = LOW;       // Estado del sensor

void setup() {
  // Configurar pines
  pinMode(pinPIR, INPUT);
  pinMode(pinLED, OUTPUT);
  pinMode(pinBuzzer, OUTPUT);
  
  // Iniciar comunicación serial
  Serial.begin(9600);
  Serial.println("Alarma PIR iniciada...");
  Serial.println("Esperando 30 segundos de calentamiento...");
  
  // Esperar a que el PIR se caliente (30 segundos)
  delay(30000);
  Serial.println("¡Alarma lista!");
}

void loop() {
  // Leer el estado del sensor PIR
  estadoPIR = digitalRead(pinPIR);
  
  // Si detecta movimiento (HIGH)
  if (estadoPIR == HIGH) {
    Serial.println("¡MOVIMIENTO DETECTADO!");
    
    // Encender LED
    digitalWrite(pinLED, HIGH);
    
    // Hacer sonar el buzzer (tono de 1000 Hz)
    tone(pinBuzzer, 1000);
    
    delay(100);  // Pequeña pausa
    
    // Apagar buzzer
    noTone(pinBuzzer);
    
  } else {
    // No hay movimiento
    digitalWrite(pinLED, LOW);
    noTone(pinBuzzer);
  }
  
  delay(100);  // Esperar antes de la siguiente lectura
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 2 - PROYECTO 4: Termómetro digital con DHT11
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas08-t2-p4',
      titulo: 'Termómetro digital con sensor DHT11',
      trimestre: 2,
      unidad: 2,
      codigoCurricular: 'R.8.2.2',
      tiempoMin: 45,
      presupuestoEstimado: '$10',
      objetivo: 'Construir un termómetro digital que mida temperatura y humedad usando el sensor DHT11 y Arduino, mostrando los datos en el Monitor Serial.',

      introduccion: `Las estaciones meteorológicas modernas usan sensores digitales para medir temperatura y humedad. El sensor DHT11 es económico y preciso. Hoy construirás tu propia estación meteorológica que muestra los datos en tu computadora.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El DHT11 mide temperatura de 0-50°C (±2°C) y humedad de 20-90% (±5%). Es el mismo tipo de sensor que usan las estaciones meteorológicas automáticas.'
      },
      paraQueSirve: `• Aprender a usar sensores digitales.
• Construir una estación meteorológica simple.
• Entender cómo se miden temperatura y humedad.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '4.1 ¿Qué es el Sensor DHT11?',
            contenido: `<p>El DHT11 es un sensor digital que mide:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Temperatura:</strong> 0-50°C con precisión de ±2°C.</li>
                <li><strong>Humedad:</strong> 20-90% con precisión de ±5%.</li>
                <li><strong>Salida:</strong> Digital (solo 1 pin de datos).</li>
                <li><strong>Alimentación:</strong> 3.3V-5V.</li>
              </ul>`
          },
          {
            titulo: '4.2 Librería DHT para Arduino',
            contenido: `<p>Para usar el DHT11 necesitas una librería:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Instalación:</strong> Sketch > Include Library > Manage Libraries > buscar "DHT sensor library".</li>
                <li><strong>Funciones:</strong> dht.readTemperature() y dht.readHumidity().</li>
                <li><strong>Retorno:</strong> Valores en float (decimales).</li>
              </ul>`
          },
          {
            titulo: '4.3 Código del Termómetro',
            contenido: `<p>El código hace esto:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Inicializa el sensor DHT11 en el pin 4.</li>
                <li>Cada 2 segundos lee temperatura y humedad.</li>
                <li>Muestra los valores en el Monitor Serial.</li>
                <li>Repite continuamente.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Digital', explicacion: 'Salida digital, no analógica.' },
        { titulo: 'Doble medición', explicacion: 'Temperatura y humedad.' },
        { titulo: 'Económico', explicacion: 'Sensor cuesta $2-3.' },
        { titulo: 'Fácil de usar', explicacion: 'Solo 1 pin de datos.' },
        { titulo: 'Preciso', explicacion: '±2°C y ±5% humedad.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Mide 2 variables', explicacion: 'Temp y humedad juntas.' },
          { titulo: 'Bajo costo', explicacion: 'Menos de $3.' },
          { titulo: 'Fácil integración', explicacion: 'Librería disponible.' },
          { titulo: 'Bajo consumo', explicacion: '2.5mA máximo.' }
        ],
        desventajas: [
          { titulo: 'Lento', explicacion: 'Mide cada 2 segundos máximo.' },
          { titulo: 'Rango limitado', explicacion: '0-50°C, 20-90%.' },
          { titulo: 'Precisión media', explicacion: '±2°C no es profesional.' },
          { titulo: 'Sensible a condensación', explicacion: 'No usar en ambientes muy húmedos.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Sensores de Temperatura',
        columnas: ['Sensor', 'Rango', 'Precisión', 'Costo'],
        filas: [
          ['DHT11', '0-50°C', '±2°C', '$2-3'],
          ['DHT22', '-40-80°C', '±0.5°C', '$8-10'],
          ['LM35', '-55-150°C', '±0.5°C', '$3-5'],
          ['Termopar K', '-200-1350°C', '±2°C', '$10-20']
        ]
      },
      videos: [
        { titulo: 'Sensor DHT11 con Arduino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '08:20' },
        { titulo: 'Estación Meteorológica Casera', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '10:15' },
        { titulo: 'Cómo Funciona el DHT11', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '06:30' }
      ],

      materiales: ['1 Arduino Uno', '1 sensor DHT11', '1 protoboard pequeña', 'Cables jumper (4 unidades)', '1 cable USB', 'Computadora con Arduino IDE', 'Librería DHT instalada', '1 caja pequeña (carcasa)', 'Opcional: display LCD 16x2'],
      diseno: 'assets/img/robotica/bas-08/p4-termometro-dht11.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Instalar librería DHT en todas las computadoras.',
          '📦 PREPARAR KITS: Armar 5 kits con Arduino, DHT11, protoboard, cables.',
          '💻 CÓDIGO BASE: Tener el código del termómetro listo.',
          '📋 IMPRIMIR: Diagrama de conexión del DHT11 y código comentado.',
          '🌡️ TERMÓMETRO REAL: Tener 2-3 termómetros para comparar mediciones.',
          '⚠️ SEGURIDAD: DHT11 usa 5V (seguro). No sumergir en agua.',
          '🔧 REPUESTOS: Tener 2-3 sensores DHT11 de repuesto.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra una estación meteorológica (foto/video). Pregunta: "¿Cómo mide la temperatura y humedad automáticamente?"',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra el DHT11: 4 pines (VCC, DATA, NC, GND). Explica que mide temp y humedad.',
          '⏱️ 10 min · PASO 1 - CONEXIÓN HARDWARE: Cada estudiante conecta: VCC→5V, DATA→pin 4, GND→GND. Agrega resistencia de 10kΩ entre VCC y DATA (pull-up).',
          '⏱️ 15 min · PASO 2 - INSTALAR LIBRERÍA: En Arduino IDE: Sketch > Include Library > Manage Libraries > buscar "DHT sensor library" > Install.',
          '⏱️ 10 min · PASO 3 - PROGRAMACIÓN: Copian el código base que lee temperatura y humedad cada 2 segundos y muestra en Serial.',
          '⏱️ 5 min · PASO 4 - PRUEBA: Abren Monitor Serial (9600 baud). Ven las lecturas. Comparan con termómetro real.',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué termómetro es más preciso? Reflexión: "¿Cómo usarías esto para monitorear el clima de tu ciudad?"'
        ],
        erroresComunes: [
          '❌ Librería no instalada: Error de compilación. Instalar DHT library.',
          '❌ Lecturas erráticas: Falta resistencia pull-up de 10kΩ.',
          '❌ Sensor no responde: Verificar conexión de DATA al pin correcto.',
          '❌ Valores -999: Sensor desconectado o dañado.',
          '❌ Temperatura incorrecta: Sensor cerca de fuente de calor (Arduino, USB).',
          '❌ Humedad siempre 99%: Sensor expuesto a condensación.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El termómetro mide correctamente (3 pts), el estudiante explica cómo funciona el DHT11 (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Termómetro digital: mido temperatura y humedad con Arduino.',
        diseno: 'assets/img/robotica/bas-08/p4-termometro-dht11.png',
        materiales: ['Arduino', 'DHT11', 'Protoboard', 'Cables', 'Resistencia 10kΩ'],
        pasos: [
          'Conecta DHT11: VCC→5V, DATA→pin 4, GND→GND.',
          'Agrega resistencia de 10kΩ entre VCC y DATA.',
          'Instala librería DHT en Arduino IDE.',
          'Copia el código del termómetro.',
          'Sube el código y abre Monitor Serial.',
          'Observa: ¿la temperatura coincide con el ambiente?'
        ],
        mision: 'Tu termómetro debe medir la temperatura del aula con error menor a 2°C. Compara con un termómetro real.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas08-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$10',
        tiempoEstimado: '20 minutos',
        nivel: 'Fácil',
        preparacion: {
          titulo: 'Preparación',
          materiales: [
            '1 Arduino Uno',
            '1 sensor DHT11',
            '1 protoboard pequeña',
            '4 cables jumper',
            '1 resistencia de 10kΩ',
            '1 cable USB',
            'Computadora con Arduino IDE'
          ],
          herramientas: [
            'Arduino IDE',
            'Librería DHT sensor library',
            'Termómetro real (para comparar)'
          ]
        },
        pasosArmado: [
          { numero: 1, titulo: 'Identifica los pines del DHT11', descripcion: 'El sensor tiene 4 pines: VCC (positivo), DATA (señal), NC (no conectado), GND (negativo). Mira la etiqueta en el sensor.', icono: '🔍', tipoAccion: 'generico', componentes: ['DHT11'], detalle: 'NC significa "Not Connected". No lo uses.' },
          { numero: 2, titulo: 'Conecta la alimentación', descripcion: 'Conecta VCC del DHT11 al pin 5V del Arduino. Conecta GND del DHT11 al pin GND.', icono: '🔌', tipoAccion: 'conectar', componentes: ['VCC', '5V', 'GND'], detalle: 'Usa cable rojo para VCC, negro para GND.' },
          { numero: 3, titulo: 'Conecta el pin de datos', descripcion: 'Conecta el pin DATA del DHT11 al pin 4 del Arduino.', icono: '📡', tipoAccion: 'conectar', componentes: ['DATA', 'Pin 4'], detalle: 'Este pin enviará los datos de temperatura y humedad.' },
          { numero: 4, titulo: 'Agrega resistencia pull-up', descripcion: 'Conecta una resistencia de 10kΩ entre el pin VCC y el pin DATA del sensor.', icono: '⚡', tipoAccion: 'conectar', componentes: ['Resistencia 10kΩ', 'VCC', 'DATA'], detalle: 'La resistencia asegura que la señal sea estable.' },
          { numero: 5, titulo: 'Instala la librería DHT', descripcion: 'En Arduino IDE: Sketch > Include Library > Manage Libraries > busca "DHT sensor library" > Install.', icono: '📚', tipoAccion: 'generico', componentes: ['Arduino IDE', 'Librería'], detalle: 'También instala "Adafruit Unified Sensor" si lo pide.' },
          { numero: 6, titulo: 'Carga el código del termómetro', descripcion: 'Copia el código base (ver sección de código abajo). Incluye librería DHT, configura pin 4, lee temperatura y humedad cada 2 segundos.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'DHT11'], detalle: 'Usa dht.readTemperature() y dht.readHumidity().' },
          { numero: 7, titulo: 'Sube el código', descripcion: 'Conecta Arduino por USB. Selecciona puerto. Presiona Upload. Espera "Done uploading".', icono: '⬆️', tipoAccion: 'probar', componentes: ['USB', 'Arduino'], detalle: 'Si hay error, revisa que la librería esté instalada.' },
          { numero: 8, titulo: 'Observa las mediciones', descripcion: 'Abre Monitor Serial (9600 baud). Verás temperatura y humedad actualizándose cada 2 segundos.', icono: '📊', tipoAccion: 'probar', componentes: ['Monitor Serial'], detalle: 'Compara con un termómetro real. ¿Cuánto es el error?' }
        ],
        guiaMontaje: {
          titulo: 'Consejos para mediciones precisas',
          pasos: [
            'No coloques el sensor cerca de fuentes de calor (Arduino, USB, computadora).',
            'Espera 2 segundos entre mediciones (el DHT11 es lento).',
            'Usa la resistencia pull-up de 10kΩ para señales estables.',
            'Si las lecturas son -999, revisa las conexiones.',
            'Para mayor precisión, usa el sensor DHT22 (más caro pero mejor).'
          ]
        },
        sugerencias: 'Para hacer una estación meteorológica completa, agrega un sensor de presión (BMP280) y un display LCD para ver los datos sin computadora.',
        
        // ✅ CÓDIGO ARDUINO
        codigoArduino: {
          titulo: 'Código del Termómetro DHT11',
          descripcion: 'Lee temperatura y humedad cada 2 segundos.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// TERMÓMETRO DIGITAL CON DHT11
// ============================================
// IMPORTANTE: Primero instala la librería:
//   Sketch > Include Library > Manage Libraries
//   Busca "DHT sensor library" e instálala
//   También instala "Adafruit Unified Sensor"

// Incluir librerías
#include "DHT.h"

// Definir pin y tipo de sensor
#define PIN_DHT 4
#define TIPO_DHT DHT11

// Crear objeto DHT
DHT dht(PIN_DHT, TIPO_DHT);

void setup() {
  // Iniciar comunicación serial
  Serial.begin(9600);
  Serial.println("Termómetro DHT11 iniciado...");
  
  // Iniciar sensor DHT
  dht.begin();
}

void loop() {
  // Esperar 2 segundos entre mediciones
  delay(2000);
  
  // Leer humedad
  float humedad = dht.readHumidity();
  
  // Leer temperatura en Celsius
  float temperatura = dht.readTemperature();
  
  // Leer temperatura en Fahrenheit
  float temperaturaF = dht.readTemperature(true);
  
  // Verificar si las lecturas son válidas
  if (isnan(humedad) || isnan(temperatura) || isnan(temperaturaF)) {
    Serial.println("Error al leer del sensor DHT!");
    return;
  }
  
  // Calcular índice de calor (sensación térmica)
  float indiceCalor = dht.computeHeatIndex(temperaturaF, humedad, false);
  
  // Mostrar en Monitor Serial
  Serial.println("==============================");
  Serial.print("Humedad: ");
  Serial.print(humedad);
  Serial.println(" %");
  
  Serial.print("Temperatura: ");
  Serial.print(temperatura);
  Serial.println(" °C");
  
  Serial.print("Temperatura: ");
  Serial.print(temperaturaF);
  Serial.println(" °F");
  
  Serial.print("Sensación térmica: ");
  Serial.print(indiceCalor);
  Serial.println(" °C");
  Serial.println("==============================");
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 3 - PROYECTO 5: Robot esquivador de obstáculos
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas08-t3-p5',
      titulo: 'Robot esquivador de obstáculos',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.8.3.1',
      tiempoMin: 45,
      presupuestoEstimado: '$20',
      objetivo: 'Construir un robot móvil que detecte y esquive obstáculos usando un sensor ultrasónico HC-SR04, Arduino y 2 motores DC.',

      introduccion: `Los robots aspiradora y los autos autónomos usan sensores para detectar obstáculos y esquivarlos. Hoy construirás tu propio robot que se mueve solo y evita chocar con objetos usando ultrasonido.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'La Roomba (robot aspiradora) usa sensores ultrasónicos e infrarrojos para mapear tu casa y evitar muebles. Tu robot funcionará con el mismo principio.'
      },
      paraQueSirve: `• Aprender a integrar múltiples componentes (sensores, motores, Arduino).
• Construir un robot autónomo funcional.
• Entender la lógica de navegación de robots.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '5.1 Arquitectura del Robot',
            contenido: `<p>Tu robot tiene 3 partes:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Cerebro:</strong> Arduino Uno (procesa datos y decide).</li>
                <li><strong>Sentidos:</strong> Sensor ultrasónico HC-SR04 (detecta obstáculos).</li>
                <li><strong>Músculos:</strong> 2 motores DC con ruedas (se mueven).</li>
              </ul>`
          },
          {
            titulo: '5.2 Lógica de Esquiva',
            contenido: `<p>El robot decide así:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Si distancia > 30 cm:</strong> Avanza recto.</li>
                <li><strong>Si distancia < 30 cm:</strong> Detente, mira a la izquierda y derecha, gira hacia el lado con más espacio.</li>
              </ul>
              <p><strong>Algoritmo:</strong> Avanzar → Detectar → Decidir → Girar → Avanzar...</p>`
          },
          {
            titulo: '5.3 Control de Motores con L298N',
            contenido: `<p>El driver L298N controla 2 motores:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Entradas:</strong> IN1, IN2 (motor A), IN3, IN4 (motor B).</li>
                <li><strong>Salidas:</strong> OUT1, OUT2 (motor A), OUT3, OUT4 (motor B).</li>
                <li><strong>Alimentación:</strong> 12V para motores, 5V para Arduino.</li>
              </ul>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Autónomo', explicacion: 'Se mueve solo sin control remoto.' },
        { titulo: 'Inteligente', explicacion: 'Detecta y esquiva obstáculos.' },
        { titulo: 'Móvil', explicacion: '2 motores con ruedas.' },
        { titulo: 'Programable', explicacion: 'Puedes cambiar la lógica.' },
        { titulo: 'Educativo', explicacion: 'Integra múltiples componentes.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'No se traba', explicacion: 'Esquiva obstáculos automáticamente.' },
          { titulo: 'Divertido', explicacion: 'Se mueve solo.' },
          { titulo: 'Base para más proyectos', explicacion: 'Puedes agregar más sensores.' },
          { titulo: 'Aprende robótica real', explicacion: 'Como los robots industriales.' }
        ],
        desventajas: [
          { titulo: 'Complejo', explicacion: 'Muchas conexiones.' },
          { titulo: 'Costoso', explicacion: '$20 en componentes.' },
          { titulo: 'Requiere programación', explicacion: 'Hay que escribir código.' },
          { titulo: 'Batería limitada', explicacion: '30-60 minutos de uso.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Robots Móviles',
        columnas: ['Tipo', 'Control', 'Sensores', 'Costo'],
        filas: [
          ['Control remoto', 'Humano', 'Ninguno', '$15-30'],
          ['Seguidor de línea', 'Automático', 'Infrarrojo', '$20-40'],
          ['Esquivador (tuyo)', 'Automático', 'Ultrasónico', '$20-35'],
          ['Mapeador', 'Automático', 'LIDAR + Cámara', '$500+']
        ]
      },
      videos: [
        { titulo: 'Robot Esquivador con Arduino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' },
        { titulo: 'Sensor Ultrasónico para Robots', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '08:45' },
        { titulo: 'Control de Motores con L298N', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '10:20' }
      ],

      materiales: ['1 Arduino Uno', '1 sensor ultrasónico HC-SR04', '2 motores DC con caja reductora', '2 ruedas', '1 rueda loca (canica o rueda pequeña)', '1 driver de motores L298N', '1 chasis de acrílico o cartón grueso (15x10 cm)', '1 batería LiPo 7.4V o 6 pilas AA', 'Cables jumper (20 unidades)', '1 cable USB', 'Computadora con Arduino IDE', 'Tornillos y tuercas M3', 'Destornillador pequeño'],
      diseno: 'assets/img/robotica/bas-08/p5-robot-esquivador.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Armar 1 robot modelo funcional y probarlo.',
          '📦 PREPARAR KITS: Armar 5 kits con Arduino, HC-SR04, 2 motores, L298N, chasis.',
          '💻 CÓDIGO BASE: Tener el código del robot esquivador listo.',
          '📋 IMPRIMIR: Diagrama de conexión completo y código comentado.',
          '🔧 HERRAMIENTAS: Destornilladores, cinta adhesiva, silicón.',
          '⚠️ SEGURIDAD: Batería LiPo puede calentarse. Supervisar carga.',
          '🏁 PISTA: Preparar un área con obstáculos para probar los robots.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra video de Roomba esquivando muebles. Pregunta: "¿Cómo sabe que hay un obstáculo?"',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra la arquitectura: Arduino (cerebro) + HC-SR04 (ojos) + L298N + motores (piernas).',
          '⏱️ 15 min · PASO 1 - MONTAR CHASIS: Cada grupo arma el chasis con 2 motores en los lados y rueda loca al frente.',
          '⏱️ 10 min · PASO 2 - CONECTAR L298N: Conecta motores al driver (OUT1, OUT2 a motor izquierdo; OUT3, OUT4 a derecho). Conecta driver a Arduino (IN1-IN4 a pines 5, 6, 7, 8).',
          '⏱️ 10 min · PASO 3 - CONECTAR HC-SR04: Conecta sensor al frente del robot. VCC→5V, Trig→pin 9, Echo→pin 10, GND→GND.',
          '⏱️ 10 min · PASO 4 - PROGRAMAR: Copian el código base que lee distancia y decide: si >30cm avanza, si <30cm gira.',
          '⏱️ 10 min · PASO 5 - PROBAR: Colocan el robot en el área con obstáculos. ¿Esquiva bien? Ajustan código si es necesario.',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué robot esquiva más obstáculos sin trabarse? Reflexión: "¿Cómo mejorarías el robot?"'
        ],
        erroresComunes: [
          '❌ Motores no giran: Verificar alimentación del L298N (12V para motores).',
          '❌ Robot gira en círculos: Un motor está conectado al revés. Invertir cables.',
          '❌ Sensor no detecta: Verificar conexiones Trig y Echo.',
          '❌ Robot se traba: Ajustar distancia de detección en código (cambiar 30cm).',
          '❌ Batería se agota rápido: Usar batería LiPo o 6 pilas AA.',
          '❌ Código no compila: Revisar librerías y sintaxis.',
          '❌ Ruedas patinan: Agregar cinta adhesiva para tracción.',
          '❌ Sensor muy bajo: No detecta obstáculos. Subir a 5-10 cm del piso.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El robot se mueve y esquiva obstáculos (3 pts), el estudiante explica la lógica (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Robot esquivador: construyo un robot que evita obstáculos solo.',
        diseno: 'assets/img/robotica/bas-08/p5-robot-esquivador.png',
        materiales: ['Arduino', 'HC-SR04', '2 motores', 'L298N', 'Chasis', 'Ruedas', 'Batería'],
        pasos: [
          'Arma el chasis con 2 motores y rueda loca.',
          'Conecta los motores al driver L298N.',
          'Conecta el L298N al Arduino (pines 5-8).',
          'Conecta el sensor HC-SR04 al frente (pines 9-10).',
          'Copia el código del robot esquivador.',
          'Sube el código y prueba en el área con obstáculos.'
        ],
        mision: 'Tu robot debe esquivar al menos 5 obstáculos sin trabarse. ¡Ajusta el código para que sea más inteligente!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas08-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$20',
        tiempoEstimado: '45 minutos',
        nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: [
            '1 Arduino Uno',
            '1 sensor ultrasónico HC-SR04',
            '2 motores DC con caja reductora',
            '2 ruedas',
            '1 rueda loca',
            '1 driver de motores L298N',
            '1 chasis de acrílico o cartón grueso (15x10 cm)',
            '1 batería LiPo 7.4V o 6 pilas AA con portapilas',
            '20 cables jumper',
            '1 cable USB',
            'Tornillos y tuercas M3',
            'Cinta adhesiva fuerte',
            'Silicón frío'
          ],
          herramientas: [
            'Destornillador pequeño',
            'Arduino IDE',
            'Computadora',
            'Área con obstáculos para probar'
          ]
        },
        pasosArmado: [
          { numero: 1, titulo: 'Arma el chasis del robot', descripcion: 'Pega los 2 motores DC en los lados del chasis (uno a la izquierda, otro a la derecha). Agrega la rueda loca al frente.', icono: '🛠️', tipoAccion: 'pegar', componentes: ['Motores', 'Chasis', 'Rueda loca'], detalle: 'Los motores deben estar alineados. Usa silicón para pegarlos firmemente.' },
          { numero: 2, titulo: 'Instala las ruedas', descripcion: 'Conecta una rueda a cada motor. Asegúrate de que giren libremente.', icono: '🎡', tipoAccion: 'pegar', componentes: ['Ruedas', 'Motores'], detalle: 'Si las ruedas están muy apretadas, el robot no se moverá.' },
          { numero: 3, titulo: 'Conecta el driver L298N', descripcion: 'Conecta los motores al L298N: motor izquierdo a OUT1-OUT2, motor derecho a OUT3-OUT4.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Motores', 'L298N'], detalle: 'El L298N necesita alimentación externa (7.4V-12V) para los motores.' },
          { numero: 4, titulo: 'Conecta el L298N al Arduino', descripcion: 'Conecta IN1-IN4 del L298N a los pines 5-8 del Arduino. Conecta GND del L298N a GND del Arduino.', icono: '⚡', tipoAccion: 'conectar', componentes: ['L298N', 'Arduino'], detalle: 'IN1, IN2 controlan motor izquierdo. IN3, IN4 controlan motor derecho.' },
          { numero: 5, titulo: 'Monta el sensor ultrasónico', descripcion: 'Pega el HC-SR04 en la parte frontal del robot (a 5-10 cm del piso). Conecta: VCC→5V, Trig→pin 9, Echo→pin 10, GND→GND.', icono: '👁️', tipoAccion: 'pegar', componentes: ['HC-SR04', 'Chasis frontal'], detalle: 'El sensor debe mirar hacia adelante, no hacia el piso.' },
          { numero: 6, titulo: 'Conecta la batería', descripcion: 'Conecta la batería LiPo al L298N (12V) y al Arduino (5V). Usa un switch para encender/apagar.', icono: '🔋', tipoAccion: 'conectar', componentes: ['Batería', 'L298N', 'Arduino'], detalle: 'Nunca conectes la batería al revés. Verifica polaridad.' },
          { numero: 7, titulo: 'Carga el código del robot', descripcion: 'Copia el código base (ver sección de código abajo): lee distancia con HC-SR04, si >30cm avanza, si <30cm detente y gira.', icono: '💻', tipoAccion: 'generico', componentes: ['Arduino IDE', 'Código'], detalle: 'El código usa pulseIn() para medir el eco del ultrasónico.' },
          { numero: 8, titulo: 'Prueba el robot', descripcion: 'Coloca el robot en el área con obstáculos. Enciende la batería. ¿Esquiva los obstáculos?', icono: '🤖', tipoAccion: 'probar', componentes: ['Robot', 'Obstáculos'], detalle: 'Si se traba, ajusta la distancia de detección en el código (cambia 30cm por 25cm o 35cm).' }
        ],
        guiaMontaje: {
          titulo: 'Consejos para un robot funcional',
          pasos: [
            'Organiza los cables con cinta adhesiva para que no se enreden con las ruedas.',
            'Asegúrate de que el centro de gravedad esté bajo (batería en la base).',
            'Prueba cada componente por separado antes de integrar todo.',
            'Usa ruedas con buena tracción (cinta adhesiva en el borde).',
            'Ajusta la velocidad de los motores con PWM si uno gira más rápido que el otro.'
          ]
        },
        sugerencias: 'Para mejorar el robot, agrega un segundo sensor ultrasónico (izquierda y derecha) para decidir mejor hacia dónde girar. También puedes agregar un buzzer que suene cuando detecte un obstáculo.',
        
        // ✅ CÓDIGO ARDUINO
        codigoArduino: {
          titulo: 'Código del Robot Esquivador',
          descripcion: 'Controla 2 motores y un sensor ultrasónico para esquivar obstáculos.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ROBOT ESQUIVADOR DE OBSTÁCULOS
// ============================================
// Conexiones:
//   HC-SR04: Trig->9, Echo->10, VCC->5V, GND->GND
//   L298N: IN1->5, IN2->6, IN3->7, IN4->8
//   Motores: conectados a OUT1-OUT4 del L298N

// Pines del sensor ultrasónico
const int pinTrig = 9;
const int pinEcho = 10;

// Pines del driver L298N
const int motorIzq1 = 5;
const int motorIzq2 = 6;
const int motorDer1 = 7;
const int motorDer2 = 8;

// Distancia de detección (cm)
const int distanciaMinima = 30;

void setup() {
  // Configurar pines del sensor
  pinMode(pinTrig, OUTPUT);
  pinMode(pinEcho, INPUT);
  
  // Configurar pines de motores
  pinMode(motorIzq1, OUTPUT);
  pinMode(motorIzq2, OUTPUT);
  pinMode(motorDer1, OUTPUT);
  pinMode(motorDer2, OUTPUT);
  
  // Iniciar comunicación serial
  Serial.begin(9600);
  Serial.println("Robot esquivador iniciado...");
}

void loop() {
  // Medir distancia
  long distancia = medirDistancia();
  
  Serial.print("Distancia: ");
  Serial.print(distancia);
  Serial.println(" cm");
  
  // Tomar decisión
  if (distancia > distanciaMinima) {
    // No hay obstáculo: avanzar
    Serial.println("Avanzando...");
    avanzar();
  } else {
    // Hay obstáculo: detener y girar
    Serial.println("¡Obstáculo detectado! Girando...");
    detener();
    delay(500);
    
    // Girar a la derecha (puedes mejorar midiendo ambos lados)
    girarDerecha();
    delay(1000);
    detener();
  }
  
  delay(100);  // Pequeña pausa
}

// Función para medir distancia con HC-SR04
long medirDistancia() {
  digitalWrite(pinTrig, LOW);
  delayMicroseconds(2);
  digitalWrite(pinTrig, HIGH);
  delayMicroseconds(10);
  digitalWrite(pinTrig, LOW);
  
  long duracion = pulseIn(pinEcho, HIGH);
  return duracion / 58.0;  // Convertir a cm
}

// Funciones de movimiento
void avanzar() {
  // Motor izquierdo hacia adelante
  digitalWrite(motorIzq1, HIGH);
  digitalWrite(motorIzq2, LOW);
  
  // Motor derecho hacia adelante
  digitalWrite(motorDer1, HIGH);
  digitalWrite(motorDer2, LOW);
}

void detener() {
  digitalWrite(motorIzq1, LOW);
  digitalWrite(motorIzq2, LOW);
  digitalWrite(motorDer1, LOW);
  digitalWrite(motorDer2, LOW);
}

void girarDerecha() {
  // Motor izquierdo hacia adelante
  digitalWrite(motorIzq1, HIGH);
  digitalWrite(motorIzq2, LOW);
  
  // Motor derecho hacia atrás
  digitalWrite(motorDer1, LOW);
  digitalWrite(motorDer2, HIGH);
}

void girarIzquierda() {
  // Motor izquierdo hacia atrás
  digitalWrite(motorIzq1, LOW);
  digitalWrite(motorIzq2, HIGH);
  
  // Motor derecho hacia adelante
  digitalWrite(motorDer1, HIGH);
  digitalWrite(motorDer2, LOW);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // TRIMESTRE 3 - PROYECTO 6: Sistema de riego automático
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas08-t3-p6',
      titulo: 'Sistema de riego automático con Arduino',
      trimestre: 3,
      unidad: 3,
      codigoCurricular: 'R.8.3.2',
      tiempoMin: 45,
      presupuestoEstimado: '$18',
      objetivo: 'Construir un sistema de riego automático que mida la humedad del suelo con un sensor y active una bomba de agua cuando la planta lo necesite.',

      introduccion: `Los agricultores modernos usan sistemas de riego automático para ahorrar agua y tiempo. Hoy construirás tu propio sistema que mide la humedad del suelo y riega la planta automáticamente cuando lo necesita.`,
      sabiasQue: {
        titulo: '¿Sabías que...?',
        contenido: 'El riego automático puede ahorrar hasta 50% de agua comparado con el riego manual. Los sensores de humedad del suelo cuestan menos de $2 y duran años.'
      },
      paraQueSirve: `• Aprender a usar sensores analógicos.
• Construir un sistema automatizado útil.
• Entender cómo funciona el riego por goteo.`,
      desarrollo: {
        subtemas: [
          {
            titulo: '6.1 Sensor de Humedad de Suelo',
            contenido: `<p>El sensor mide la humedad del suelo:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Tipo:</strong> Analógico (salida 0-1023).</li>
                <li><strong>Funcionamiento:</strong> Mide la conductividad eléctrica del suelo.</li>
                <li><strong>Suelo seco:</strong> Valor alto (800-1023).</li>
                <li><strong>Suelo húmedo:</strong> Valor bajo (0-300).</li>
                <li><strong>Conexión:</strong> VCC→5V, GND→GND, A0→pin analógico A0.</li>
              </ul>`
          },
          {
            titulo: '6.2 Bomba de Agua Mini',
            contenido: `<p>Usaremos una bomba pequeña:</p>
              <ul style="padding-left: 1.5rem;">
                <li><strong>Voltaje:</strong> 3-6V DC.</li>
                <li><strong>Control:</strong> Con transistor o relé (Arduino no puede dar suficiente corriente).</li>
                <li><strong>Flujo:</strong> 1-2 litros por minuto.</li>
                <li><strong>Uso:</strong> Riego por goteo o aspersión.</li>
              </ul>`
          },
          {
            titulo: '6.3 Lógica del Riego Automático',
            contenido: `<p>El sistema funciona así:</p>
              <ol style="padding-left: 1.5rem;">
                <li>Lee el sensor de humedad cada 5 segundos.</li>
                <li>Si el valor es mayor a 700 (suelo seco): activa la bomba.</li>
                <li>Riega durante 3 segundos.</li>
                <li>Apaga la bomba y espera 1 minuto.</li>
                <li>Repite el ciclo.</li>
              </ol>`
          }
        ]
      },
      caracteristicas: [
        { titulo: 'Automático', explicacion: 'Riega solo cuando es necesario.' },
        { titulo: 'Eficiente', explicacion: 'Ahorra agua.' },
        { titulo: 'Programable', explicacion: 'Puedes ajustar los umbrales.' },
        { titulo: 'Útil', explicacion: 'Sirve para plantas reales.' },
        { titulo: 'Educativo', explicacion: 'Integra sensores y actuadores.' }
      ],
      ventajasDesventajas: {
        ventajas: [
          { titulo: 'Ahorra agua', explicacion: 'Solo riega cuando es necesario.' },
          { titulo: 'No requiere atención', explicacion: 'Funciona solo.' },
          { titulo: 'Barato', explicacion: 'Menos de $20 en componentes.' },
          { titulo: 'Escalable', explicacion: 'Puedes agregar más sensores.' }
        ],
        desventajas: [
          { titulo: 'Requiere energía', explicacion: 'Necesita batería o enchufe.' },
          { titulo: 'Mantenimiento', explicacion: 'Limpiar sensor de tierra.' },
          { titulo: 'Calibración', explicacion: 'Ajustar umbrales para cada planta.' },
          { titulo: 'Bomba limitada', explicacion: 'Solo riega pequeñas áreas.' }
        ]
      },
      cuadroComparativo: {
        titulo: 'Tipos de Riego',
        columnas: ['Tipo', 'Automatización', 'Eficiencia', 'Costo'],
        filas: [
          ['Manual (regadera)', 'Ninguna', 'Baja (50%)', '$5'],
          ['Por goteo manual', 'Ninguna', 'Media (70%)', '$20'],
          ['Automático (tuyo)', 'Completa', 'Alta (90%)', '$18'],
          ['Industrial con IoT', 'Completa + remoto', 'Muy alta (95%)', '$500+']
        ]
      },
      videos: [
        { titulo: 'Riego Automático con Arduino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '11:30' },
        { titulo: 'Sensor de Humedad de Suelo', url: 'https://www.youtube.com/watch?v=brb8zlxt_ng', duracion: '07:45' },
        { titulo: 'Bomba de Agua con Arduino', url: 'https://www.youtube.com/watch?v=_FLQBlCwaLU', duracion: '09:20' }
      ],

      materiales: ['1 Arduino Uno', '1 sensor de humedad de suelo', '1 bomba de agua mini 3-6V', '1 módulo relé 5V', '1 tubo de silicona (1 metro)', '1 recipiente para agua', '1 maceta con planta', 'Cables jumper (10 unidades)', '1 cable USB', 'Computadora con Arduino IDE', '1 batería 9V o fuente de poder', 'Tijeras', 'Cinta adhesiva'],
      diseno: 'assets/img/robotica/bas-08/p6-riego-automatico.png',
      vistaDocente: {
        preparacion: [
          '⚠️ ANTES DE CLASE: Probar el sistema de riego modelo con una planta real.',
          '📦 PREPARAR KITS: Armar 5 kits con Arduino, sensor humedad, bomba, relé, tubos.',
          '💻 CÓDIGO BASE: Tener el código del riego automático listo.',
          '📋 IMPRIMIR: Diagrama de conexión y código comentado.',
          '🌱 PLANTAS: Preparar 5 macetas pequeñas con plantas (o usar vasos con tierra).',
          '⚠️ SEGURIDAD: La bomba usa agua. Mantener alejada del Arduino y conexiones eléctricas.',
          '🔧 REPUESTOS: Tener 2-3 sensores de humedad y bombas de repuesto.'
        ],
        pasos: [
          '⏱️ 5 min · MOTIVACIÓN: Muestra una planta marchita vs una bien regada. Pregunta: "¿Cómo saber cuándo regar?" Explica el sensor de humedad.',
          '⏱️ 10 min · EXPLICACIÓN: Dibuja en pizarra el sistema: sensor mide humedad → Arduino decide → relé activa bomba → agua fluye.',
          '⏱️ 10 min · PASO 1 - CONECTAR SENSOR: Cada estudiante conecta el sensor de humedad: VCC→5V, GND→GND, A0→pin A0 del Arduino.',
          '⏱️ 10 min · PASO 2 - CONECTAR RELÉ Y BOMBA: Conecta el módulo relé: VCC→5V, GND→GND, IN→pin 7. Conecta la bomba al relé (NO al Arduino directamente).',
          '⏱️ 10 min · PASO 3 - PROGRAMAR: Copian el código que lee el sensor, compara con umbral (700), activa relé si está seco.',
          '⏱️ 10 min · PASO 4 - MONTAR SISTEMA: Colocan el sensor en la maceta. Conectan el tubo de la bomba al recipiente con agua.',
          '⏱️ 5 min · PASO 5 - PROBAR: Ejecutan el código. ¿La bomba se activa cuando el suelo está seco? Ajustan umbral si es necesario.',
          '⏱️ 5 min · CIERRE: Competencia: ¿qué sistema riega más eficientemente? Reflexión: "¿Cómo mejorarías este sistema para un jardín grande?"'
        ],
        erroresComunes: [
          '❌ Sensor no lee: Verificar conexión de A0 al pin analógico correcto.',
          '❌ Bomba no funciona: No conectar directo al Arduino. Usar relé.',
          '❌ Relé no activa: Verificar pin IN y código (HIGH/LOW).',
          '❌ Agua no fluye: Tubo doblado o bomba obstruida.',
          '❌ Riego constante: Umbral muy bajo. Subir a 700-800.',
          '❌ Nunca riega: Umbral muy alto. Bajar a 500-600.',
          '❌ Sensor se oxida: Limpiar con lija suave cada cierto tiempo.',
          '❌ Agua llega al Arduino: Mantener conexiones eléctricas lejos del agua.'
        ],
        evaluacion: 'Rúbrica (5 puntos): El sistema riega automáticamente cuando el suelo está seco (3 pts), el estudiante explica el funcionamiento (2 pts). Total: 5 pts.'
      },
      vistaEstudiante: {
        tema: 'Riego automático: construyo un sistema que riega plantas solo.',
        diseno: 'assets/img/robotica/bas-08/p6-riego-automatico.png',
        materiales: ['Arduino', 'Sensor humedad', 'Bomba', 'Relé', 'Tubo', 'Maceta'],
        pasos: [
          'Conecta el sensor de humedad al Arduino (pin A0).',
          'Conecta el módulo relé al Arduino (pin 7).',
          'Conecta la bomba al relé (NO directo al Arduino).',
          'Coloca el sensor en la maceta con tierra.',
          'Conecta el tubo de la bomba al recipiente con agua.',
          'Sube el código y observa: ¿riega cuando el suelo está seco?'
        ],
        mision: 'Tu sistema debe regar la planta automáticamente cuando el suelo esté seco. ¡Ajusta el umbral para que no riegue de más!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas08-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$18',
        tiempoEstimado: '35 minutos',
        nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: [
            '1 Arduino Uno',
            '1 sensor de humedad de suelo',
            '1 bomba de agua mini 3-6V',
            '1 módulo relé 5V',
            '1 tubo de silicona (1 metro)',
            '1 recipiente para agua',
            '1 maceta con planta',
            '10 cables jumper',
            '1 cable USB',
            '1 batería 9V o fuente de poder',
            'Tijeras',
            'Cinta adhesiva'
          ],
          herramientas: [
            'Arduino IDE',
            'Destornillador pequeño',
            'Recipiente con agua',
            'Toalla (para derrames)'
          ]
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el sensor de humedad', descripcion: 'Conecta el sensor: VCC al pin 5V del Arduino, GND a GND, pin A0 (señal) al pin analógico A0 del Arduino.', icono: '🌱', tipoAccion: 'conectar', componentes: ['Sensor humedad', 'Arduino', 'Pin A0'], detalle: 'El sensor tiene 3 pines. A0 es la señal analógica.' },
          { numero: 2, titulo: 'Conecta el módulo relé', descripcion: 'Conecta el relé: VCC a 5V, GND a GND, pin IN al pin digital 7 del Arduino.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Relé', 'Arduino', 'Pin 7'], detalle: 'El relé actúa como interruptor controlado por Arduino.' },
          { numero: 3, titulo: 'Conecta la bomba al relé', descripcion: 'Conecta los cables de la bomba a los terminales del relé (COM y NO). NO conectes la bomba directo al Arduino.', icono: '⚡', tipoAccion: 'conectar', componentes: ['Bomba', 'Relé'], detalle: 'La bomba consume mucha corriente. El relé la controla de forma segura.' },
          { numero: 4, titulo: 'Prepara el sistema de agua', descripcion: 'Llena el recipiente con agua. Conecta el tubo de silicona a la salida de la bomba. Coloca el otro extremo del tubo en la maceta.', icono: '💧', tipoAccion: 'generico', componentes: ['Recipiente', 'Tubo', 'Bomba', 'Maceta'], detalle: 'Asegúrate de que el tubo no esté doblado.' },
          { numero: 5, titulo: 'Inserta el sensor en la tierra', descripcion: 'Clava el sensor de humedad en la maceta, a 2-3 cm de profundidad. No lo sumerjas completamente.', icono: '🌿', tipoAccion: 'insertar', componentes: ['Sensor', 'Tierra'], detalle: 'El sensor debe estar en contacto con la tierra, no flotando.' },
          { numero: 6, titulo: 'Carga el código de riego', descripcion: 'Copia el código (ver sección de código abajo): lee el sensor cada 5 segundos, si valor > 700 (seco) activa relé por 3 segundos.', icono: '💻', tipoAccion: 'generico', componentes: ['Arduino IDE', 'Código'], detalle: 'Ajusta el umbral (700) según tu tipo de planta.' },
          { numero: 7, titulo: 'Sube el código y prueba', descripcion: 'Conecta Arduino por USB. Sube el código. Abre Monitor Serial para ver las lecturas de humedad.', icono: '⬆️', tipoAccion: 'probar', componentes: ['USB', 'Arduino', 'Monitor Serial'], detalle: 'Verás valores de 0-1023. Menor = más húmedo.' },
          { numero: 8, titulo: 'Ajusta el umbral', descripcion: 'Si riega mucho, sube el umbral a 800. Si no riega suficiente, bájalo a 600. Prueba con tierra seca y húmeda.', icono: '🎯', tipoAccion: 'probar', componentes: ['Código', 'Umbral'], detalle: 'Cada planta necesita diferente humedad. Investiga tu planta.' }
        ],
        guiaMontaje: {
          titulo: 'Consejos para un riego eficiente',
          pasos: [
            'Mantén las conexiones eléctricas lejos del agua.',
            'Usa tubos transparentes para ver si el agua fluye.',
            'Limpia el sensor de tierra cada semana.',
            'No riegues en exceso (pudrirá las raíces).',
            'Usa un temporizador para regar solo de día (las plantas no absorben agua de noche).'
          ]
        },
        sugerencias: 'Para mejorar el sistema, agrega un sensor de luz para regar solo de día, o un módulo WiFi para controlar el riego desde tu celular. También puedes usar una bomba más grande para jardines.',
        
        // ✅ CÓDIGO ARDUINO
        codigoArduino: {
          titulo: 'Código del Sistema de Riego Automático',
          descripcion: 'Lee la humedad del suelo y activa la bomba cuando está seco.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// SISTEMA DE RIEGO AUTOMÁTICO
// ============================================
// Conexiones:
//   Sensor humedad: VCC->5V, GND->GND, A0->A0
//   Relé: VCC->5V, GND->GND, IN->Pin 7
//   Bomba: conectada al relé (NO al Arduino)

const int pinSensor = A0;    // Pin analógico del sensor
const int pinRele = 7;       // Pin digital del relé

// Umbral de humedad (ajustable)
// Suelo seco: > 700
// Suelo húmedo: < 300
const int umbralSeco = 700;

// Tiempos (en milisegundos)
const int tiempoRiego = 3000;    // 3 segundos de riego
const int tiempoEspera = 60000;  // 1 minuto entre riegos

void setup() {
  // Configurar pines
  pinMode(pinSensor, INPUT);
  pinMode(pinRele, OUTPUT);
  
  // Asegurar que el relé esté apagado al inicio
  digitalWrite(pinRele, LOW);
  
  // Iniciar comunicación serial
  Serial.begin(9600);
  Serial.println("Sistema de riego automático iniciado...");
}

void loop() {
  // Leer valor del sensor (0-1023)
  int valorSensor = analogRead(pinSensor);
  
  // Mostrar en Monitor Serial
  Serial.print("Humedad del suelo: ");
  Serial.println(valorSensor);
  
  // Decidir si regar
  if (valorSensor > umbralSeco) {
    // Suelo seco: activar riego
    Serial.println("Suelo seco - Activando riego...");
    digitalWrite(pinRele, HIGH);  // Encender bomba
    delay(tiempoRiego);           // Regar por 3 segundos
    digitalWrite(pinRele, LOW);   // Apagar bomba
    Serial.println("Riego completado.");
  } else {
    // Suelo húmedo: no regar
    Serial.println("Suelo húmedo - No necesita riego.");
  }
  
  // Esperar antes de la siguiente lectura
  delay(tiempoEspera);
}`
        }
      }
    }
  ]
};

// Exponer globalmente
if (typeof window !== 'undefined') window.ROBOTICA_BAS_08 = robotica_bas_08;