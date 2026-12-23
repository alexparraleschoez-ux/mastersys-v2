// ============================================================
// 🤖 ROBÓTICA — 9no EGB (bas-09) — Formato MIXTO REALIZABLE
// IoT, ESP32, control PID, servos, RFID
// Materiales accesibles - Presupuesto < $20 - Edad: 14-15 años
// CON CÓDIGOS ARDUINO/ESP32 INTEGRADOS
// ============================================================

export const robotica_bas_09 = {
  nivel: 'bas-09',
  modulo: 'robotica',
  etiqueta: '9no EGB',
  proyectos: [

    // ═══════════════════════════════════════════════════════
    // T1 - P1: Estación meteorológica IoT con ESP32
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas09-t1-p1',
      titulo: 'Estación meteorológica IoT con ESP32',
      trimestre: 1, unidad: 1, codigoCurricular: 'R.9.1.1',
      tiempoMin: 45, presupuestoEstimado: '$18',
      objetivo: 'Construir una estación meteorológica que mida temperatura, humedad y presión, y envíe los datos a la nube usando un ESP32 con WiFi.',

      introduccion: `Las estaciones meteorológicas profesionales envían datos a internet cada minuto. Con un ESP32 (un microcontrolador con WiFi) y sensores, puedes construir la tuya y ver los datos desde cualquier celular.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El ESP32 tiene WiFi y Bluetooth integrados, procesador dual-core a 240 MHz, y cuesta solo $5. Es 10 veces más potente que el Arduino Uno.' },
      paraQueSirve: `• Aprender IoT (Internet de las Cosas).\n• Enviar datos de sensores a la nube.\n• Visualizar información en tiempo real desde cualquier lugar.`,
      desarrollo: {
        subtemas: [
          { titulo: '1.1 ¿Qué es el ESP32?', contenido: '<p>El ESP32 es un microcontrolador con <strong>WiFi y Bluetooth</strong> integrados. Puede conectarse a internet y enviar datos a servidores en la nube.</p>' },
          { titulo: '1.2 Sensores de la estación', contenido: '<p><strong>DHT22:</strong> temperatura y humedad. <strong>BMP280:</strong> presión atmosférica. <strong>LDR:</strong> intensidad de luz.</p>' },
          { titulo: '1.3 Plataforma IoT (ThingSpeak)', contenido: '<p>ThingSpeak es un servicio gratuito que recibe datos de sensores y los muestra en gráficas. El ESP32 envía los datos por WiFi cada 15 segundos.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Conectada a internet', explicacion: 'Envía datos por WiFi.' },
        { titulo: 'Tiempo real', explicacion: 'Datos actualizados cada 15 s.' },
        { titulo: 'Acceso remoto', explicacion: 'Ve los datos desde cualquier celular.' },
        { titulo: 'Histórico', explicacion: 'ThingSpeak guarda los datos.' },
        { titulo: 'Bajo costo', explicacion: 'ESP32 + sensores ~$18.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Monitoreo remoto', explicacion: 'Desde cualquier lugar.' }, { titulo: 'Datos históricos', explicacion: 'Análisis de tendencias.' }],
        desventajas: [{ titulo: 'Requiere WiFi', explicacion: 'Sin internet no envía.' }, { titulo: 'Configuración', explicacion: 'Hay que crear cuenta en ThingSpeak.' }]
      },
      cuadroComparativo: {
        titulo: 'Arduino Uno vs ESP32',
        columnas: ['Característica', 'Arduino Uno', 'ESP32'],
        filas: [['WiFi', 'No (necesita módulo)', 'Integrado'], ['Velocidad', '16 MHz', '240 MHz'], ['Núcleos', '1', '2'], ['Costo', '$10', '$5']]
      },
      videos: [{ titulo: 'ESP32 + ThingSpeak', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:30' }],

      materiales: ['1 ESP32 DevKit', '1 sensor DHT22', '1 sensor BMP280', '1 LDR', '1 resistencia 10kΩ', 'Protoboard', 'Cables jumper', 'Cable USB', 'Computadora con Arduino IDE', 'Cuenta gratuita en ThingSpeak'],
      diseno: 'assets/img/robotica/bas-09/p1-estacion-iot.png',
      vistaDocente: {
        preparacion: ['Crear cuenta ThingSpeak y canal por grupo', 'Instalar librerías DHT, BMP280, WiFi', 'Probar estación modelo', 'Imprimir diagrama', 'Verificar WiFi del aula'],
        pasos: ['Motivación con estación real', 'Explicar ESP32 y WiFi', 'Conectar sensores', 'Configurar ThingSpeak', 'Programar envío', 'Probar y ver gráficas', 'Competencia'],
        erroresComunes: ['ESP32 no conecta al WiFi: verificar SSID/password', 'DHT22 da -999: revisar conexión', 'ThingSpeak no actualiza: revisar API Key', 'LDR valores raros: revisar resistencia'],
        evaluacion: 'Rúbrica (5 pts): sensores funcionan (2), datos llegan a la nube (2), gráficas correctas (1).'
      },
      vistaEstudiante: {
        tema: 'Estación IoT: mido el clima y lo envío a internet.',
        diseno: 'assets/img/robotica/bas-09/p1-estacion-iot.png',
        materiales: ['ESP32', 'DHT22', 'BMP280', 'LDR', 'Protoboard'],
        pasos: ['Conecta DHT22, BMP280 y LDR al ESP32', 'Crea canal en ThingSpeak', 'Copia el código con tu API Key', 'Sube el código', 'Abre ThingSpeak y ve las gráficas'],
        mision: 'Tu estación debe enviar datos a la nube cada 15 segundos. ¡Ve los datos desde tu celular!',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas09-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$18', tiempoEstimado: '35 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 ESP32 DevKit v1', '1 sensor DHT22', '1 sensor BMP280', '1 LDR', '1 resistencia 10kΩ', '1 protoboard', '10 cables jumper', '1 cable USB micro', 'Computadora con Arduino IDE', 'Cuenta ThingSpeak (gratis)'],
          herramientas: ['Arduino IDE con soporte ESP32', 'Librerías: DHT, Adafruit BMP280, WiFi', 'WiFi del aula']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Instala soporte ESP32', descripcion: 'En Arduino IDE: Archivo > Preferencias > URLs adicionales, agrega la URL de ESP32. Luego Herramientas > Placa > Gestor de tarjetas > busca "esp32" e instala.', icono: '💻', tipoAccion: 'generico', componentes: ['Arduino IDE', 'ESP32'], detalle: 'URL: https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json' },
          { numero: 2, titulo: 'Conecta el DHT22', descripcion: 'VCC→3.3V, DATA→GPIO4, GND→GND. Agrega resistencia de 10kΩ entre VCC y DATA.', icono: '🌡️', tipoAccion: 'conectar', componentes: ['DHT22', 'GPIO4'], detalle: 'El DHT22 es más preciso que el DHT11 (±0.5°C).' },
          { numero: 3, titulo: 'Conecta el BMP280', descripcion: 'VCC→3.3V, GND→GND, SCL→GPIO22, SDA→GPIO21 (I2C).', icono: '📊', tipoAccion: 'conectar', componentes: ['BMP280', 'I2C'], detalle: 'El BMP280 mide presión atmosférica y puede estimar altitud.' },
          { numero: 4, titulo: 'Conecta el LDR', descripcion: 'Un extremo del LDR a 3.3V, el otro a GPIO34 y a GND con resistencia de 10kΩ (divisor).', icono: '💡', tipoAccion: 'conectar', componentes: ['LDR', 'GPIO34'], detalle: 'GPIO34 es solo entrada (analógico).' },
          { numero: 5, titulo: 'Crea canal en ThingSpeak', descripcion: 'Ve a thingspeak.com, crea cuenta, crea un canal con 3 campos (temp, humedad, presión). Copia la API Key de escritura.', icono: '☁️', tipoAccion: 'generico', componentes: ['ThingSpeak', 'API Key'], detalle: 'La API Key es como una contraseña para enviar datos.' },
          { numero: 6, titulo: 'Carga el código IoT', descripcion: 'Copia el código (abajo). Reemplaza ssid, password y apiKey con tus datos. Sube al ESP32.', icono: '📝', tipoAccion: 'generico', componentes: ['Código', 'WiFi'], detalle: 'Selecciona placa "ESP32 Dev Module" en Herramientas.' },
          { numero: 7, titulo: 'Verifica en Monitor Serial', descripcion: 'Abre Monitor Serial (115200 baud). Verás "Conectado a WiFi" y los valores enviados.', icono: '📊', tipoAccion: 'probar', componentes: ['Monitor Serial'], detalle: 'Si no conecta, revisa ssid y password.' },
          { numero: 8, titulo: 'Ve las gráficas en ThingSpeak', descripcion: 'Abre tu canal en ThingSpeak. Verás las gráficas de temperatura, humedad y presión actualizándose.', icono: '📈', tipoAccion: 'probar', componentes: ['ThingSpeak'], detalle: 'ThingSpeak acepta datos cada 15 segundos (límite gratuito).' }
        ],
        guiaMontaje: { titulo: 'Consejos para una estación confiable', pasos: ['Coloca la estación en lugar ventilado, sin sol directo.', 'Protege los sensores de la lluvia.', 'Usa una caja con agujeros para ventilación.', 'Alimenta con batería o power bank para portabilidad.', 'Calibra el BMP280 con la presión local known.'] },
        sugerencias: 'Agrega un sensor de lluvia o un anemómetro (viento) para una estación más completa. También puedes enviar alertas por Telegram cuando la temperatura sea extrema.',
        codigoArduino: {
          titulo: 'Código de la Estación IoT (ESP32)',
          descripcion: 'Lee sensores y envía datos a ThingSpeak por WiFi.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ESTACIÓN METEOROLÓGICA IoT CON ESP32
// ============================================
// Librerías necesarias: DHT, Adafruit BMP280, WiFi

#include <WiFi.h>
#include <DHT.h>
#include <Adafruit_BMP280.h>

// --- CONFIGURA TUS DATOS ---
const char* ssid = "TU_WIFI";
const char* password = "TU_PASSWORD";
const char* apiKey = "TU_API_KEY_THINGSPEAK";
const char* servidor = "api.thingspeak.com";

// Pines
#define PIN_DHT 4
#define TIPO_DHT DHT22
#define PIN_LDR 34

DHT dht(PIN_DHT, TIPO_DHT);
Adafruit_BMP280 bmp;
WiFiClient cliente;

void setup() {
  Serial.begin(115200);
  dht.begin();
  bmp.begin(0x76);  // Dirección I2C del BMP280
  
  // Conectar a WiFi
  Serial.print("Conectando a WiFi");
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\\n¡Conectado a WiFi!");
}

void loop() {
  // Leer sensores
  float temp = dht.readTemperature();
  float hum = dht.readHumidity();
  float presion = bmp.readPressure() / 100.0;  // hPa
  int luz = analogRead(PIN_LDR);
  
  // Verificar lecturas válidas
  if (isnan(temp) || isnan(hum)) {
    Serial.println("Error leyendo DHT22");
    delay(15000);
    return;
  }
  
  Serial.print("Temp: "); Serial.print(temp);
  Serial.print(" C | Hum: "); Serial.print(hum);
  Serial.print(" % | Pres: "); Serial.print(presion);
  Serial.println(" hPa");
  
  // Enviar a ThingSpeak
  if (cliente.connect(servidor, 80)) {
    String url = "/update?api_key=";
    url += apiKey;
    url += "&field1=" + String(temp);
    url += "&field2=" + String(hum);
    url += "&field3=" + String(presion);
    
    cliente.print(String("GET ") + url + " HTTP/1.1\\r\\n" +
                  "Host: " + servidor + "\\r\\n" +
                  "Connection: close\\r\\n\\r\\n");
    Serial.println("Datos enviados a ThingSpeak");
  }
  
  delay(15000);  // ThingSpeak: mínimo 15 segundos
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T1 - P2: Robot seguidor de línea con PID
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas09-t1-p2',
      titulo: 'Robot seguidor de línea con control PID',
      trimestre: 1, unidad: 1, codigoCurricular: 'R.9.1.2',
      tiempoMin: 45, presupuestoEstimado: '$20',
      objetivo: 'Construir un robot que siga una línea negra con precisión usando control PID (Proporcional-Integral-Derivativo) y sensores infrarrojos.',

      introduccion: `Los robots industriales siguen líneas con gran precisión usando control PID. A diferencia del seguidor simple (que zigzaguea), el PID calcula el error y corrige suavemente, como un conductor experto.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El control PID se usa en el 95% de los sistemas de control industrial: desde hornos hasta cohetes espaciales. Fue inventado en 1911 para controlar barcos.' },
      paraQueSirve: `• Aprender control automático avanzado (PID).\n• Construir robots precisos y estables.\n• Aplicar matemáticas en proyectos reales.`,
      desarrollo: {
        subtemas: [
          { titulo: '2.1 ¿Qué es el control PID?', contenido: '<p><strong>P:</strong> corrige según el error actual. <strong>I:</strong> corrige errores acumulados. <strong>D:</strong> anticipa el futuro. Juntos hacen un movimiento suave.</p>' },
          { titulo: '2.2 Sensores de línea', contenido: '<p>Usamos 3-5 sensores IR (TCRT5000) que detectan blanco/negro. El error se calcula según qué sensor ve la línea.</p>' },
          { titulo: '2.3 Ajuste de constantes', contenido: '<p>Kp, Ki, Kd se ajustan por prueba. Empieza con Kp=15, Ki=0, Kd=5 y ajusta hasta que el robot vaya suave.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Alta precisión', explicacion: 'Sigue la línea sin zigzaguear.' },
        { titulo: 'Movimiento suave', explicacion: 'Correcciones graduales.' },
        { titulo: 'Rápido', explicacion: 'Puede ir a mayor velocidad.' },
        { titulo: 'Matemático', explicacion: 'Aplica cálculo en tiempo real.' },
        { titulo: 'Profesional', explicacion: 'Mismo algoritmo que la industria.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Más estable', explicacion: 'No oscila en curvas.' }, { titulo: 'Más rápido', explicacion: 'Mayor velocidad sin salirse.' }],
        desventajas: [{ titulo: 'Calibración tediosa', explicacion: 'Ajustar Kp, Ki, Kd toma tiempo.' }, { titulo: 'Complejo', explicacion: 'Requiere entender PID.' }]
      },
      cuadroComparativo: {
        titulo: 'Seguidor simple vs PID',
        columnas: ['Característica', 'Simple', 'PID'],
        filas: [['Lógica', 'Si negro gira', 'Calcula error y corrige'], ['Velocidad', 'Lento', 'Rápido'], ['Precisión', '±5 cm', '±1 cm'], ['Curvas', 'Se pierde', 'Las sigue']]
      },
      videos: [{ titulo: 'Control PID Explicado', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '10:15' }],

      materiales: ['1 Arduino Uno', '3 sensores IR TCRT5000', '2 motores DC con reductora', '2 ruedas', '1 rueda loca', '1 driver L298N', '1 chasis', '1 batería 7.4V', 'Cables jumper', 'Cinta negra aislante (pista)', 'Cable USB'],
      diseno: 'assets/img/robotica/bas-09/p2-seguidor-pid.png',
      vistaDocente: {
        preparacion: ['Armar robot modelo y probar PID', 'Preparar pista con cinta negra', 'Instalar librería PID', 'Tener kits', 'Imprimir guía de ajuste PID'],
        pasos: ['Comparar simple vs PID', 'Explicar P, I, D', 'Montar chasis y sensores', 'Conectar L298N', 'Programar PID', 'Ajustar constantes', 'Carrera'],
        erroresComunes: ['Sensores muy altos: a 1 cm del piso', 'Kp muy alto: oscila', 'Kd muy alto: se frena', 'Motores desiguales: calibrar PWM', 'Batería débil: usar LiPo'],
        evaluacion: 'Rúbrica (5 pts): completa la pista (3), tiempo < 30s (1), explica PID (1).'
      },
      vistaEstudiante: {
        tema: 'Seguidor PID: mi robot sigue la línea con precisión profesional.',
        diseno: 'assets/img/robotica/bas-09/p2-seguidor-pid.png',
        materiales: ['Arduino', '3 sensores IR', '2 motores', 'L298N', 'Chasis'],
        pasos: ['Calibra los sensores IR', 'Arma el chasis', 'Conecta motores y sensores', 'Carga el código PID', 'Ajusta Kp, Ki, Kd', 'Prueba en la pista'],
        mision: 'Tu robot debe completar una pista con 2 curvas en menos de 20 segundos sin salirse.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas09-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$20', tiempoEstimado: '40 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '3 sensores IR TCRT5000', '2 motores DC con reductora', '2 ruedas', '1 rueda loca', '1 driver L298N', '1 chasis (15x10 cm)', '1 batería LiPo 7.4V', '20 cables jumper', 'Cinta negra aislante', 'Cable USB'],
          herramientas: ['Arduino IDE', 'Librería PID (opcional)', 'Pista con cinta negra', 'Destornillador']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Arma el chasis', descripcion: 'Pega los 2 motores en los lados y la rueda loca al frente. Instala las ruedas.', icono: '🛠️', tipoAccion: 'pegar', componentes: ['Motores', 'Chasis'], detalle: 'Los motores deben estar alineados para avanzar recto.' },
          { numero: 2, titulo: 'Monta los sensores IR', descripcion: 'Coloca los 3 sensores IR en la parte frontal, a 1 cm del piso, separados 1.5 cm.', icono: '👁️', tipoAccion: 'pegar', componentes: ['Sensores IR'], detalle: 'Izquierdo, centro, derecho. A 1 cm del piso para detectar bien.' },
          { numero: 3, titulo: 'Conecta los sensores', descripcion: 'Sensor izq→A0, centro→A1, der→A2. VCC→5V, GND→GND.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Sensores', 'Pines A0-A2'], detalle: 'Usa pines analógicos para leer valores graduales.' },
          { numero: 4, titulo: 'Conecta el L298N', descripcion: 'Motores a OUT1-OUT4. IN1-IN4 a pines 5,6,9,10 (PWM). ENA/ENB a pines PWM.', icono: '⚡', tipoAccion: 'conectar', componentes: ['L298N', 'Motores'], detalle: 'Usa pines PWM (5,6,9,10) para controlar velocidad.' },
          { numero: 5, titulo: 'Calibra los sensores', descripcion: 'Sube un código de prueba. Lee valores sobre blanco y negro. Ajusta el umbral.', icono: '🎯', tipoAccion: 'probar', componentes: ['Sensores', 'Código'], detalle: 'Blanco ~0-300, negro ~700-1023 (depende del sensor).' },
          { numero: 6, titulo: 'Carga el código PID', descripcion: 'Copia el código PID (abajo). Empieza con Kp=15, Ki=0, Kd=5.', icono: '💻', tipoAccion: 'generico', componentes: ['Código PID'], detalle: 'El PID calcula la corrección según el error de posición.' },
          { numero: 7, titulo: 'Prueba en recta', descripcion: 'Coloca el robot en una recta. ¿Avanza suave? Si oscila, baja Kp.', icono: '📏', tipoAccion: 'probar', componentes: ['Robot', 'Pista'], detalle: 'Ajusta Kp primero hasta que vaya estable en recta.' },
          { numero: 8, titulo: 'Prueba en curvas y ajusta', descripcion: 'Prueba en curvas. Si se sale, sube Kp o Kd. Ajusta hasta que vaya rápido y suave.', icono: '🔄', tipoAccion: 'probar', componentes: ['Kp', 'Ki', 'Kd'], detalle: 'Kd ayuda a suavizar las correcciones en curvas.' }
        ],
        guiaMontaje: { titulo: 'Guía de ajuste PID', pasos: ['Empieza con Kp=15, Ki=0, Kd=5.', 'Si oscila mucho: baja Kp.', 'Si se sale en curvas: sube Kd.', 'Si tiene error constante: agrega un poco de Ki (0.1).', 'Aumenta la velocidad base gradualmente.'] },
        sugerencias: 'Usa 5 sensores en vez de 3 para mayor precisión. Agrega un encoder en las ruedas para medir velocidad real y mejorar el PID.',
        codigoArduino: {
          titulo: 'Código del Seguidor de Línea PID',
          descripcion: 'Control PID para seguir línea negra con suavidad.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ROBOT SEGUIDOR DE LÍNEA CON PID
// ============================================
// Sensores IR: A0 (izq), A1 (centro), A2 (der)
// L298N: IN1=5, IN2=6, IN3=9, IN4=10 (PWM)

// Pines de motores (PWM)
const int motorIzq1 = 5;
const int motorIzq2 = 6;
const int motorDer1 = 9;
const int motorDer2 = 10;

// Pines de sensores
const int sensorIzq = A0;
const int sensorCentro = A1;
const int sensorDer = A2;

// Constantes PID (ajustables)
float Kp = 15;
float Ki = 0;
float Kd = 5;

// Velocidad base
int velocidadBase = 150;

// Variables PID
float error = 0;
float errorAnterior = 0;
float integral = 0;
float derivada = 0;
float correccion = 0;

void setup() {
  pinMode(motorIzq1, OUTPUT);
  pinMode(motorIzq2, OUTPUT);
  pinMode(motorDer1, OUTPUT);
  pinMode(motorDer2, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // Leer sensores
  int izq = analogRead(sensorIzq);
  int centro = analogRead(sensorCentro);
  int der = analogRead(sensorDer);
  
  // Calcular error de posición
  // Si la línea está a la izquierda, error negativo; derecha, positivo
  if (izq > 500 && der < 500) error = -2;
  else if (der > 500 && izq < 500) error = 2;
  else if (centro > 500) error = 0;
  else error = errorAnterior;  // mantiene último error
  
  // Calcular PID
  integral += error;
  derivada = error - errorAnterior;
  correccion = Kp * error + Ki * integral + Kd * derivada;
  errorAnterior = error;
  
  // Aplicar corrección a motores
  int velIzq = constrain(velocidadBase + correccion, 0, 255);
  int velDer = constrain(velocidadBase - correccion, 0, 255);
  
  // Mover motores
  analogWrite(motorIzq1, velIzq);
  analogWrite(motorIzq2, 0);
  analogWrite(motorDer1, velDer);
  analogWrite(motorDer2, 0);
  
  delay(10);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T2 - P3: Brazo robótico con servomotores
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas09-t2-p3',
      titulo: 'Brazo robótico con servomotores',
      trimestre: 2, unidad: 2, codigoCurricular: 'R.9.2.1',
      tiempoMin: 45, presupuestoEstimado: '$18',
      objetivo: 'Construir un brazo robótico de 3 grados de libertad con servomotores SG90, controlado por potenciómetros o por código.',

      introduccion: `Los brazos robóticos industriales usan motores para mover articulaciones con precisión. Con servomotores SG90 (que giran a un ángulo exacto) puedes construir un brazo que agarra y mueve objetos.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Un servomotor SG90 puede girar de 0° a 180° con precisión de 1°. Los brazos industriales usan servos similares pero más potentes.' },
      paraQueSirve: `• Aprender a controlar servomotores.\n• Construir un brazo articulado funcional.\n• Entender grados de libertad en robótica.`,
      desarrollo: {
        subtemas: [
          { titulo: '3.1 ¿Qué es un servomotor?', contenido: '<p>Un servo gira a un <strong>ángulo exacto</strong> (0-180°) que le indicas por código. A diferencia de un motor DC, el servo sabe su posición.</p>' },
          { titulo: '3.2 Grados de libertad', contenido: '<p>Nuestro brazo tiene 3: base (gira), hombro (sube/baja), pinza (abre/cierra). Cada uno con un servo.</p>' },
          { titulo: '3.3 Control con potenciómetros', contenido: '<p>Cada potenciómetro controla un servo. Al girar la perilla, el servo gira proporcionalmente. Control manual intuitivo.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: '3 grados de libertad', explicacion: 'Base, hombro, pinza.' },
        { titulo: 'Preciso', explicacion: 'Servos con precisión de 1°.' },
        { titulo: 'Control manual', explicacion: 'Potenciómetros intuitivos.' },
        { titulo: 'Programable', explicacion: 'Secuencias automáticas.' },
        { titulo: 'Funcional', explicacion: 'Agarra objetos reales.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Fácil de controlar', explicacion: 'Librería Servo de Arduino.' }, { titulo: 'Preciso', explicacion: 'Ángulos exactos.' }],
        desventajas: [{ titulo: 'Fuerza limitada', explicacion: 'SG90 levanta ~200 g.' }, { titulo: 'Requiere alimentación', explicacion: 'Varios servos consumen mucha corriente.' }]
      },
      cuadroComparativo: {
        titulo: 'Motor DC vs Servo vs Paso a paso',
        columnas: ['Tipo', 'Control', 'Precisión', 'Uso'],
        filas: [['DC', 'Velocidad', 'Baja', 'Ruedas'], ['Servo', 'Ángulo', '1°', 'Brazos, dirección'], ['Paso a paso', 'Pasos', '0.9°', 'Impresoras 3D']]
      },
      videos: [{ titulo: 'Brazo Robótico con Servos', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '11:20' }],

      materiales: ['1 Arduino Uno', '3 servomotores SG90', '3 potenciómetros 10kΩ', 'Cartón grueso o acrílico (estructura)', 'Tornillos M3', 'Protoboard', 'Cables jumper', 'Fuente 5V 2A (para servos)', 'Cable USB'],
      diseno: 'assets/img/robotica/bas-09/p3-brazo-servos.png',
      vistaDocente: {
        preparacion: ['Armar brazo modelo', 'Pre-cortar piezas de estructura', 'Tener servos de repuesto', 'Fuente 5V externa', 'Imprimir diagrama'],
        pasos: ['Video de brazo industrial', 'Explicar servos', 'Armar estructura', 'Montar servos', 'Conectar potenciómetros', 'Programar', 'Prueba de agarre'],
        erroresComunes: ['Servos tiemblan: alimentación insuficiente', 'Servo no gira: revisar pin de señal', 'Estructura débil: reforzar', 'Potenciómetro mal conectado: revisar pines'],
        evaluacion: 'Rúbrica (5 pts): brazo se mueve (2), agarra objeto (2), explica servos (1).'
      },
      vistaEstudiante: {
        tema: 'Brazo robótico: construyo un brazo que agarra objetos.',
        diseno: 'assets/img/robotica/bas-09/p3-brazo-servos.png',
        materiales: ['Arduino', '3 servos SG90', '3 potenciómetros', 'Estructura'],
        pasos: ['Arma la estructura del brazo', 'Monta los 3 servos', 'Conecta potenciómetros', 'Carga el código', 'Gira las perillas para mover el brazo', 'Agarra un objeto'],
        mision: 'Tu brazo debe agarrar una pelota de papel y moverla a otro lugar sin soltarla.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas09-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$18', tiempoEstimado: '40 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '3 servomotores SG90', '3 potenciómetros 10kΩ', 'Cartón grueso o acrílico 3mm', 'Tornillos M3 + tuercas', '1 protoboard', '15 cables jumper', 'Fuente 5V 2A', 'Cable USB'],
          herramientas: ['Arduino IDE', 'Librería Servo', 'Tijeras/cúter', 'Destornillador', 'Silicón']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Corta las piezas del brazo', descripcion: 'Corta base, brazo, antebrazo y pinza del cartón/acrílico según plantilla.', icono: '✂️', tipoAccion: 'cortar', componentes: ['Cartón', 'Plantilla'], detalle: 'Refuerza con 2 capas de cartón pegadas para mayor rigidez.' },
          { numero: 2, titulo: 'Monta el servo de la base', descripcion: 'Fija el primer servo en la base. Este hará girar todo el brazo horizontalmente.', icono: '🔄', tipoAccion: 'pegar', componentes: ['Servo 1', 'Base'], detalle: 'Usa tornillos M3 para fijar el servo firmemente.' },
          { numero: 3, titulo: 'Monta el servo del hombro', descripcion: 'Fija el segundo servo en la unión base-brazo. Este sube/baja el brazo.', icono: '💪', tipoAccion: 'pegar', componentes: ['Servo 2', 'Brazo'], detalle: 'El servo debe soportar el peso del brazo.' },
          { numero: 4, titulo: 'Monta el servo de la pinza', descripcion: 'Fija el tercer servo al final del antebrazo. Este abre/cierra la pinza.', icono: '🤏', tipoAccion: 'pegar', componentes: ['Servo 3', 'Pinza'], detalle: 'La pinza debe poder abrirse y cerrarse suavemente.' },
          { numero: 5, titulo: 'Conecta los servos', descripcion: 'Señal servo1→pin 9, servo2→pin 10, servo3→pin 11. VCC a fuente 5V externa, GND común.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Servos', 'Pines 9-11'], detalle: 'IMPORTANTE: alimenta servos con fuente externa, no del Arduino.' },
          { numero: 6, titulo: 'Conecta los potenciómetros', descripcion: 'Cada potenciómetro: extremos a 5V y GND, centro a A0, A1, A2.', icono: '🎛️', tipoAccion: 'conectar', componentes: ['Potenciómetros', 'A0-A2'], detalle: 'El pin central da el valor variable (0-1023).' },
          { numero: 7, titulo: 'Carga el código del brazo', descripcion: 'Copia el código (abajo). Usa la librería Servo. Mapea potenciómetros a ángulos.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Librería Servo'], detalle: 'map(valor, 0, 1023, 0, 180) convierte a ángulo.' },
          { numero: 8, titulo: 'Prueba el agarre', descripcion: 'Gira las perillas para mover el brazo. Intenta agarrar una pelota de papel.', icono: '🎯', tipoAccion: 'probar', componentes: ['Brazo', 'Objeto'], detalle: 'Ajusta los límites de la pinza para que agarre sin aplastar.' }
        ],
        guiaMontaje: { titulo: 'Consejos para un brazo fuerte', pasos: ['Refuerza las uniones con tornillos y tuercas.', 'Usa fuente de 5V 2A para los servos (no del Arduino).', 'Conecta GND de la fuente al GND del Arduino.', 'Limita los ángulos en código para no forzar la estructura.', 'Agrega topes de goma en la pinza para mejor agarre.'] },
        sugerencias: 'Agrega un cuarto servo para girar la pinza. Puedes grabar secuencias de movimientos y repetirlas automáticamente (modo autónomo).',
        codigoArduino: {
          titulo: 'Código del Brazo Robótico',
          descripcion: 'Controla 3 servos con 3 potenciómetros.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// BRAZO ROBÓTICO CON 3 SERVOS
// ============================================
// Servos: base=9, hombro=10, pinza=11
// Potenciómetros: A0, A1, A2

#include <Servo.h>

Servo servoBase;
Servo servoHombro;
Servo servoPinza;

const int potBase = A0;
const int potHombro = A1;
const int potPinza = A2;

void setup() {
  servoBase.attach(9);
  servoHombro.attach(10);
  servoPinza.attach(11);
  Serial.begin(9600);
}

void loop() {
  // Leer potenciómetros
  int valBase = analogRead(potBase);
  int valHombro = analogRead(potHombro);
  int valPinza = analogRead(potPinza);
  
  // Mapear a ángulos (0-180)
  int angBase = map(valBase, 0, 1023, 0, 180);
  int angHombro = map(valHombro, 0, 1023, 0, 180);
  int angPinza = map(valPinza, 0, 1023, 0, 90);  // pinza: 0-90
  
  // Mover servos
  servoBase.write(angBase);
  servoHombro.write(angHombro);
  servoPinza.write(angPinza);
  
  delay(15);  // pequeña pausa para estabilidad
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T2 - P4: Candado inteligente con RFID
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas09-t2-p4',
      titulo: 'Candado inteligente con RFID',
      trimestre: 2, unidad: 2, codigoCurricular: 'R.9.2.2',
      tiempoMin: 45, presupuestoEstimado: '$15',
      objetivo: 'Construir un candado electrónico que se abre solo con una tarjeta RFID autorizada, usando un lector RC522 y un servo.',

      introduccion: `Los hoteles y oficinas usan tarjetas RFID para abrir puertas. Cada tarjeta tiene un código único. Hoy construirás un candado que solo se abre con tu tarjeta autorizada.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'RFID significa Radio Frequency Identification. Las tarjetas RFID no tienen batería: se alimentan de la energía del lector por inducción.' },
      paraQueSirve: `• Aprender identificación por radiofrecuencia.\n• Construir un sistema de acceso seguro.\n• Entender autenticación por código único.`,
      desarrollo: {
        subtemas: [
          { titulo: '4.1 ¿Qué es RFID?', contenido: '<p>RFID identifica objetos por ondas de radio. El lector RC522 lee el código único (UID) de cada tarjeta a pocos cm.</p>' },
          { titulo: '4.2 Módulo RC522', contenido: '<p>Se conecta por SPI: SDA→10, SCK→13, MOSI→11, MISO→12, RST→9, 3.3V, GND. Usa 3.3V (no 5V).</p>' },
          { titulo: '4.3 Lógica de acceso', contenido: '<p>El código compara el UID leído con una lista de UIDs autorizados. Si coincide, activa el servo (abre). Si no, deniega.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Sin contacto', explicacion: 'Acerca la tarjeta y listo.' },
        { titulo: 'Seguro', explicacion: 'Solo tarjetas autorizadas.' },
        { titulo: 'Rápido', explicacion: 'Lee en menos de 1 s.' },
        { titulo: 'Único por tarjeta', explicacion: 'Cada UID es diferente.' },
        { titulo: 'Económico', explicacion: 'RC522 cuesta $3.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Fácil de usar', explicacion: 'Solo acercar tarjeta.' }, { titulo: 'Reprogramable', explicacion: 'Agrega/quita tarjetas.' }],
        desventajas: [{ titulo: 'Alcance corto', explicacion: '2-5 cm.' }, { titulo: 'Clonable', explicacion: 'UID se puede copiar (básico).' }]
      },
      cuadroComparativo: {
        titulo: 'Métodos de acceso',
        columnas: ['Método', 'Seguridad', 'Costo', 'Comodidad'],
        filas: [['Llave', 'Media', '$2', 'Baja'], ['RFID', 'Media', '$15', 'Alta'], ['Huella', 'Alta', '$20', 'Alta'], ['Contraseña', 'Media', '$5', 'Media']]
      },
      videos: [{ titulo: 'Candado RFID con Arduino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '09:40' }],

      materiales: ['1 Arduino Uno', '1 lector RFID RC522', '2 tarjetas/llaveros RFID', '1 servo SG90', '1 LED verde', '1 LED rojo', '1 buzzer', '2 resistencias 220Ω', 'Protoboard', 'Cables jumper', 'Cable USB', 'Caja (carcasa)'],
      diseno: 'assets/img/robotica/bas-09/p4-candado-rfid.png',
      vistaDocente: {
        preparacion: ['Probar candado modelo', 'Leer UIDs de tarjetas', 'Instalar librería MFRC522', 'Tener kits', 'Imprimir diagrama SPI'],
        pasos: ['Video de hotel con RFID', 'Explicar RFID y UID', 'Conectar RC522 (SPI)', 'Conectar servo y LEDs', 'Leer UIDs', 'Programar acceso', 'Probar'],
        erroresComunes: ['RC522 no lee: usar 3.3V no 5V', 'SPI mal conectado: revisar pines', 'Servo no abre: revisar alimentación', 'UID no coincide: copiar bien el código'],
        evaluacion: 'Rúbrica (5 pts): abre con tarjeta autorizada (3), deniega no autorizada (1), explica RFID (1).'
      },
      vistaEstudiante: {
        tema: 'Candado RFID: solo mi tarjeta abre el candado.',
        diseno: 'assets/img/robotica/bas-09/p4-candado-rfid.png',
        materiales: ['Arduino', 'RC522', 'Tarjetas', 'Servo', 'LEDs'],
        pasos: ['Conecta RC522 por SPI', 'Conecta servo y LEDs', 'Lee el UID de tu tarjeta', 'Carga el código con tu UID', 'Acerca la tarjeta: abre', 'Otra tarjeta: deniega'],
        mision: 'Tu candado debe abrir solo con tu tarjeta y denegar las demás.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas09-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$15', tiempoEstimado: '30 minutos', nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '1 lector RFID RC522', '2 tarjetas RFID', '1 servo SG90', '1 LED verde', '1 LED rojo', '1 buzzer', '2 resistencias 220Ω', '1 protoboard', '15 cables jumper', 'Cable USB', 'Caja'],
          herramientas: ['Arduino IDE', 'Librería MFRC522', 'Librería Servo']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el RC522 (SPI)', descripcion: 'SDA→10, SCK→13, MOSI→11, MISO→12, RST→9, 3.3V→3.3V, GND→GND.', icono: '🔌', tipoAccion: 'conectar', componentes: ['RC522', 'SPI'], detalle: 'IMPORTANTE: el RC522 usa 3.3V. Con 5V se daña.' },
          { numero: 2, titulo: 'Conecta el servo', descripcion: 'Señal del servo al pin 6. VCC a 5V, GND a GND.', icono: '⚙️', tipoAccion: 'conectar', componentes: ['Servo', 'Pin 6'], detalle: 'El servo hará de "pestillo" del candado.' },
          { numero: 3, titulo: 'Conecta LEDs y buzzer', descripcion: 'LED verde→pin 4, LED rojo→pin 5 (con resistencias 220Ω). Buzzer→pin 7.', icono: '💡', tipoAccion: 'conectar', componentes: ['LEDs', 'Buzzer'], detalle: 'Verde = acceso, rojo = denegado.' },
          { numero: 4, titulo: 'Lee el UID de tu tarjeta', descripcion: 'Sube un código de lectura RFID. Acerca tu tarjeta y copia el UID del Monitor Serial.', icono: '📖', tipoAccion: 'probar', componentes: ['Tarjeta', 'UID'], detalle: 'El UID es algo como "A3 4F 2B 1C". Anótalo.' },
          { numero: 5, titulo: 'Carga el código del candado', descripcion: 'Copia el código (abajo). Reemplaza el UID autorizado con el tuyo.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'UID'], detalle: 'Puedes agregar varios UIDs autorizados.' },
          { numero: 6, titulo: 'Prueba con tu tarjeta', descripcion: 'Acerca tu tarjeta autorizada. El LED verde enciende y el servo abre.', icono: '✅', tipoAccion: 'probar', componentes: ['Tarjeta', 'Servo'], detalle: 'El servo gira a 90° (abierto) por 3 segundos.' },
          { numero: 7, titulo: 'Prueba con otra tarjeta', descripcion: 'Acerca una tarjeta NO autorizada. LED rojo enciende y buzzer suena (denegado).', icono: '❌', tipoAccion: 'probar', componentes: ['Tarjeta', 'Buzzer'], detalle: 'El servo NO se mueve con tarjeta no autorizada.' },
          { numero: 8, titulo: 'Monta en la caja', descripcion: 'Coloca todo en la caja. Deja el RC522 accesible y el servo como pestillo.', icono: '📦', tipoAccion: 'pegar', componentes: ['Caja', 'Circuito'], detalle: 'Haz una ranura para acercar la tarjeta.' }
        ],
        guiaMontaje: { titulo: 'Consejos para un candado confiable', pasos: ['Alimenta el RC522 con 3.3V (no 5V).', 'Conecta GND común entre Arduino y servo.', 'Guarda los UIDs autorizados en el código.', 'Agrega un botón para "cerrar" manualmente.', 'Usa una caja resistente para proteger el circuito.'] },
        sugerencias: 'Agrega un teclado para código de respaldo, o un módulo Bluetooth para abrir desde el celular. Puedes registrar los intentos de acceso en una memoria SD.',
        codigoArduino: {
          titulo: 'Código del Candado RFID',
          descripcion: 'Abre el servo solo con tarjeta autorizada.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// CANDADO INTELIGENTE CON RFID
// ============================================
// RC522: SDA=10, SCK=13, MOSI=11, MISO=12, RST=9
// Servo=6, LED verde=4, LED rojo=5, buzzer=7

#include <SPI.h>
#include <MFRC522.h>
#include <Servo.h>

#define PIN_SS 10
#define PIN_RST 9

MFRC522 rfid(PIN_SS, PIN_RST);
Servo pestillo;

const int ledVerde = 4;
const int ledRojo = 5;
const int buzzer = 7;

// UID AUTORIZADO (reemplaza con el tuyo)
byte uidAutorizado[4] = {0xA3, 0x4F, 0x2B, 0x1C};

void setup() {
  Serial.begin(9600);
  SPI.begin();
  rfid.PCD_Init();
  pestillo.attach(6);
  pinMode(ledVerde, OUTPUT);
  pinMode(ledRojo, OUTPUT);
  pinMode(buzzer, OUTPUT);
  pestillo.write(0);  // cerrado
  Serial.println("Candado RFID listo. Acerca tu tarjeta.");
}

void loop() {
  // Esperar tarjeta
  if (!rfid.PICC_IsNewCardPresent()) return;
  if (!rfid.PICC_ReadCardSerial()) return;
  
  // Comparar UID
  bool autorizado = true;
  for (byte i = 0; i < 4; i++) {
    if (rfid.uid.uidByte[i] != uidAutorizado[i]) autorizado = false;
  }
  
  if (autorizado) {
    Serial.println("ACCESO PERMITIDO");
    digitalWrite(ledVerde, HIGH);
    pestillo.write(90);  // abrir
    delay(3000);
    pestillo.write(0);   // cerrar
    digitalWrite(ledVerde, LOW);
  } else {
    Serial.println("ACCESO DENEGADO");
    digitalWrite(ledRojo, HIGH);
    tone(buzzer, 500, 500);
    delay(1000);
    digitalWrite(ledRojo, LOW);
  }
  
  rfid.PICC_HaltA();
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T3 - P5: Medidor de calidad de aire (MQ-135)
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas09-t3-p5',
      titulo: 'Medidor de calidad de aire con MQ-135',
      trimestre: 3, unidad: 3, codigoCurricular: 'R.9.3.1',
      tiempoMin: 45, presupuestoEstimado: '$12',
      objetivo: 'Construir un medidor que detecte gases y mida la calidad del aire con un sensor MQ-135, mostrando niveles con LEDs de colores.',

      introduccion: `La contaminación del aire es un problema de salud. Los sensores MQ detectan gases como CO2, humo y alcohol. Hoy construirás un medidor que te avisa cuando el aire está contaminado.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El MQ-135 detecta CO2, NH3, benceno y humo. Se usa en detectores de calidad de aire y alarmas de gas industriales.' },
      paraQueSirve: `• Aprender a usar sensores de gas.\n• Monitorear la calidad del aire.\n• Construir un sistema de alerta ambiental.`,
      desarrollo: {
        subtemas: [
          { titulo: '5.1 Sensor MQ-135', contenido: '<p>El MQ-135 tiene un elemento calentador y un sensor que cambia su resistencia según los gases presentes. Salida analógica (0-1023).</p>' },
          { titulo: '5.2 Calibración', contenido: '<p>El sensor necesita "precalentarse" 24-48 h la primera vez. Luego se calibra en aire limpio para definir el valor base.</p>' },
          { titulo: '5.3 Niveles de alerta', contenido: '<p>Verde = aire limpio, amarillo = moderado, rojo = contaminado. Se definen umbrales según el valor base.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Detecta varios gases', explicacion: 'CO2, humo, alcohol.' },
        { titulo: 'Salida analógica', explicacion: 'Valores graduales.' },
        { titulo: 'Alerta visual', explicacion: 'LEDs de colores.' },
        { titulo: 'Económico', explicacion: 'MQ-135 cuesta $3.' },
        { titulo: 'Útil', explicacion: 'Monitorea tu ambiente.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Multi-gas', explicacion: 'Detecta varios contaminantes.' }, { titulo: 'Barato', explicacion: 'Menos de $3.' }],
        desventajas: [{ titulo: 'Requiere calentamiento', explicacion: '24-48 h primera vez.' }, { titulo: 'No específico', explicacion: 'No distingue qué gas es.' }]
      },
      cuadroComparativo: {
        titulo: 'Sensores de gas',
        columnas: ['Sensor', 'Detecta', 'Uso'],
        filas: [['MQ-135', 'CO2, humo, aire', 'Calidad de aire'], ['MQ-2', 'Humo, GLP', 'Alarmas incendio'], ['MQ-7', 'CO', 'Monóxido'], ['MQ-3', 'Alcohol', 'Alcoholímetro']]
      },
      videos: [{ titulo: 'Sensor MQ-135 con Arduino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '08:50' }],

      materiales: ['1 Arduino Uno', '1 sensor MQ-135', '3 LEDs (verde, amarillo, rojo)', '3 resistencias 220Ω', '1 buzzer', 'Protoboard', 'Cables jumper', 'Cable USB', 'Caja con ventilación'],
      diseno: 'assets/img/robotica/bas-09/p5-calidad-aire.png',
      vistaDocente: {
        preparacion: ['Precalentar sensor 24h antes', 'Probar medidor', 'Calibrar en aire limpio', 'Tener kits', 'Imprimir diagrama'],
        pasos: ['Video de contaminación', 'Explicar MQ-135', 'Conectar sensor y LEDs', 'Programar umbrales', 'Calibrar', 'Probar con humo/alcohol', 'Competencia'],
        erroresComunes: ['Sensor no lee: revisar A0', 'Valores raros: falta calentamiento', 'LEDs no encienden: revisar resistencias', 'Umbral mal ajustado: recalibrar'],
        evaluacion: 'Rúbrica (5 pts): detecta gas (3), LEDs correctos (1), explica sensor (1).'
      },
      vistaEstudiante: {
        tema: 'Calidad de aire: mido la contaminación y alerto.',
        diseno: 'assets/img/robotica/bas-09/p5-calidad-aire.png',
        materiales: ['Arduino', 'MQ-135', '3 LEDs', 'Buzzer'],
        pasos: ['Conecta MQ-135 a A0', 'Conecta LEDs y buzzer', 'Carga el código', 'Calibra en aire limpio', 'Prueba con un poco de humo', 'Observa los LEDs'],
        mision: 'Tu medidor debe cambiar de verde a rojo cuando detecte aire contaminado.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas09-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$12', tiempoEstimado: '25 minutos', nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '1 sensor MQ-135', '3 LEDs (verde, amarillo, rojo)', '3 resistencias 220Ω', '1 buzzer', '1 protoboard', '10 cables jumper', 'Cable USB', 'Caja ventilada'],
          herramientas: ['Arduino IDE', 'Monitor Serial', 'Fuente de humo/alcohol para prueba (con cuidado)']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Precalienta el sensor', descripcion: 'Conecta el MQ-135 a 5V y GND y déjalo 24-48 h (primera vez) para estabilizar el elemento calentador.', icono: '🔥', tipoAccion: 'generico', componentes: ['MQ-135'], detalle: 'El sensor se calienta un poco. Es normal.' },
          { numero: 2, titulo: 'Conecta el MQ-135', descripcion: 'VCC→5V, GND→GND, A0 (salida analógica)→A0 del Arduino.', icono: '🔌', tipoAccion: 'conectar', componentes: ['MQ-135', 'A0'], detalle: 'Usa la salida analógica (AO), no la digital (DO).' },
          { numero: 3, titulo: 'Conecta los LEDs', descripcion: 'Verde→pin 2, amarillo→pin 3, rojo→pin 4, cada uno con resistencia 220Ω.', icono: '💡', tipoAccion: 'conectar', componentes: ['LEDs', 'Pines 2-4'], detalle: 'Verde=limpio, amarillo=moderado, rojo=contaminado.' },
          { numero: 4, titulo: 'Conecta el buzzer', descripcion: 'Buzzer al pin 5. Suena cuando el aire es peligroso (rojo).', icono: '🔊', tipoAccion: 'conectar', componentes: ['Buzzer', 'Pin 5'], detalle: 'Alerta sonora para nivel peligroso.' },
          { numero: 5, titulo: 'Calibra en aire limpio', descripcion: 'Sube el código de lectura. En aire limpio, anota el valor base (ej. 150).', icono: '🎯', tipoAccion: 'probar', componentes: ['Código', 'Valor base'], detalle: 'El valor base varía según el ambiente.' },
          { numero: 6, titulo: 'Carga el código con umbrales', descripcion: 'Copia el código (abajo). Ajusta umbrales: base+100=amarillo, base+250=rojo.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Umbrales'], detalle: 'Ajusta según tu valor base de calibración.' },
          { numero: 7, titulo: 'Prueba con gas', descripcion: 'Acerca (con cuidado) un poco de humo o alcohol. El valor sube y los LEDs cambian.', icono: '🧪', tipoAccion: 'probar', componentes: ['Sensor', 'Gas'], detalle: 'No inhales el gas. Hazlo en lugar ventilado.' },
          { numero: 8, titulo: 'Monta en caja ventilada', descripcion: 'Coloca el circuito en la caja con agujeros para que el aire circule al sensor.', icono: '📦', tipoAccion: 'pegar', componentes: ['Caja', 'Circuito'], detalle: 'El sensor necesita contacto con el aire.' }
        ],
        guiaMontaje: { titulo: 'Consejos para mediciones confiables', pasos: ['Precalienta el sensor 24-48 h la primera vez.', 'Calibra en aire limpio antes de usar.', 'No toques el sensor caliente.', 'Coloca en lugar ventilado.', 'Recalibra periódicamente.'] },
        sugerencias: 'Agrega un display OLED para ver el valor exacto, o un ESP32 para enviar alertas al celular cuando el aire sea peligroso.',
        codigoArduino: {
          titulo: 'Código del Medidor de Calidad de Aire',
          descripcion: 'Lee el MQ-135 y muestra niveles con LEDs y buzzer.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// MEDIDOR DE CALIDAD DE AIRE (MQ-135)
// ============================================
// MQ-135: A0->A0
// LEDs: verde=2, amarillo=3, rojo=4
// Buzzer=5

const int pinSensor = A0;
const int ledVerde = 2;
const int ledAmarillo = 3;
const int ledRojo = 4;
const int buzzer = 5;

// Umbrales (ajusta tras calibrar)
const int valorBase = 150;      // aire limpio
const int umbralAmarillo = valorBase + 100;
const int umbralRojo = valorBase + 250;

void setup() {
  pinMode(ledVerde, OUTPUT);
  pinMode(ledAmarillo, OUTPUT);
  pinMode(ledRojo, OUTPUT);
  pinMode(buzzer, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int valor = analogRead(pinSensor);
  Serial.print("Calidad de aire: ");
  Serial.println(valor);
  
  // Apagar todos
  digitalWrite(ledVerde, LOW);
  digitalWrite(ledAmarillo, LOW);
  digitalWrite(ledRojo, LOW);
  noTone(buzzer);
  
  if (valor < umbralAmarillo) {
    digitalWrite(ledVerde, HIGH);   // aire limpio
  } else if (valor < umbralRojo) {
    digitalWrite(ledAmarillo, HIGH); // moderado
  } else {
    digitalWrite(ledRojo, HIGH);     // contaminado
    tone(buzzer, 1000);              // alerta
  }
  
  delay(1000);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T3 - P6: Domótica con Bluetooth
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas09-t3-p6',
      titulo: 'Sistema de domótica con Bluetooth',
      trimestre: 3, unidad: 3, codigoCurricular: 'R.9.3.2',
      tiempoMin: 45, presupuestoEstimado: '$14',
      objetivo: 'Construir un sistema de casa inteligente que controle luces y un ventilador desde el celular por Bluetooth usando un módulo HC-05.',

      introduccion: `Las casas inteligentes controlan luces y aparatos desde el celular. Con un módulo Bluetooth HC-05 y Arduino, puedes encender y apagar dispositivos de tu casa desde una app.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El módulo HC-05 permite comunicación serial por Bluetooth hasta 10 metros. Se usa en domótica, robots y controles remotos.' },
      paraQueSirve: `• Aprender comunicación Bluetooth.\n• Construir un sistema de domótica.\n• Controlar dispositivos desde el celular.`,
      desarrollo: {
        subtemas: [
          { titulo: '6.1 Módulo HC-05', contenido: '<p>El HC-05 convierte la comunicación serial del Arduino en Bluetooth. Se conecta a TX/RX y permite enviar comandos desde el celular.</p>' },
          { titulo: '6.2 App de control', contenido: '<p>Usa una app gratuita como "Arduino Bluetooth Controller". Envía caracteres (1, 2, 3...) que el Arduino interpreta como comandos.</p>' },
          { titulo: '6.3 Relés para dispositivos', contenido: '<p>Para controlar luces/ventilador reales usa relés. Para la demo escolar, usa LEDs y un motor pequeño como simulación.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Control por celular', explicacion: 'App Bluetooth.' },
        { titulo: 'Inalámbrico', explicacion: 'Sin cables al celular.' },
        { titulo: 'Varios dispositivos', explicacion: 'Luces, ventilador, etc.' },
        { titulo: 'Fácil', explicacion: 'Comandos simples.' },
        { titulo: 'Económico', explicacion: 'HC-05 cuesta $4.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Cómodo', explicacion: 'Desde el celular.' }, { titulo: 'Sin internet', explicacion: 'Bluetooth no necesita WiFi.' }],
        desventajas: [{ titulo: 'Alcance limitado', explicacion: '~10 m.' }, { titulo: 'Un dispositivo a la vez', explicacion: 'Bluetooth clásico.' }]
      },
      cuadroComparativo: {
        titulo: 'Tecnologías de domótica',
        columnas: ['Tecnología', 'Alcance', 'Internet', 'Costo'],
        filas: [['Bluetooth', '10 m', 'No', '$4'], ['WiFi', '50 m', 'Sí', '$5'], ['Zigbee', '100 m', 'No', '$10'], ['RF 433', '30 m', 'No', '$2']]
      },
      videos: [{ titulo: 'Domótica Bluetooth Arduino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '10:10' }],

      materiales: ['1 Arduino Uno', '1 módulo Bluetooth HC-05', '2 relés 5V', '2 LEDs (simulan luces)', '1 motor DC (simula ventilador)', '1 driver L298N o transistor', 'Protoboard', 'Cables jumper', 'Cable USB', 'Celular con app Bluetooth'],
      diseno: 'assets/img/robotica/bas-09/p6-domotica-bluetooth.png',
      vistaDocente: {
        preparacion: ['Probar domótica modelo', 'Instalar app en celulares', 'Emparejar HC-05', 'Tener kits', 'Imprimir diagrama'],
        pasos: ['Video de casa inteligente', 'Explicar HC-05', 'Conectar HC-05', 'Conectar relés/LEDs', 'Programar comandos', 'Emparejar celular', 'Probar'],
        erroresComunes: ['HC-05 no empareja: verificar voltaje', 'TX/RX cruzados: invertir', 'App no conecta: revisar baudios', 'Relé no activa: revisar pin'],
        evaluacion: 'Rúbrica (5 pts): controla desde celular (3), varios dispositivos (1), explica Bluetooth (1).'
      },
      vistaEstudiante: {
        tema: 'Domótica: controlo mi casa desde el celular.',
        diseno: 'assets/img/robotica/bas-09/p6-domotica-bluetooth.png',
        materiales: ['Arduino', 'HC-05', 'Relés', 'LEDs', 'Motor'],
        pasos: ['Conecta HC-05 a TX/RX', 'Conecta LEDs y motor', 'Carga el código', 'Empareja el celular', 'Abre la app', 'Envía comandos'],
        mision: 'Tu sistema debe encender/apagar luces y ventilador desde el celular.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas09-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$14', tiempoEstimado: '30 minutos', nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '1 módulo HC-05', '2 relés 5V', '2 LEDs', '1 motor DC', '1 transistor/driver', '1 protoboard', '15 cables jumper', 'Cable USB', 'Celular con app Bluetooth'],
          herramientas: ['Arduino IDE', 'App "Arduino Bluetooth Controller"', 'Resistencias 220Ω']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el HC-05', descripcion: 'VCC→5V, GND→GND, TX→RX del Arduino, RX→TX del Arduino (cruzados).', icono: '🔌', tipoAccion: 'conectar', componentes: ['HC-05', 'TX/RX'], detalle: 'TX del HC-05 va al RX del Arduino y viceversa.' },
          { numero: 2, titulo: 'Conecta los LEDs (luces)', descripcion: 'LED1→pin 2, LED2→pin 3, con resistencias 220Ω.', icono: '💡', tipoAccion: 'conectar', componentes: ['LEDs', 'Pines 2-3'], detalle: 'Simulan las luces de la casa.' },
          { numero: 3, titulo: 'Conecta el motor (ventilador)', descripcion: 'Motor a través de transistor/driver al pin 4. No directo al Arduino.', icono: '🌀', tipoAccion: 'conectar', componentes: ['Motor', 'Pin 4'], detalle: 'El motor consume más corriente; usa transistor.' },
          { numero: 4, titulo: 'Carga el código domótica', descripcion: 'Copia el código (abajo). Lee comandos por Serial (Bluetooth).', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Serial'], detalle: 'Comandos: 1=LED1, 2=LED2, 3=ventilador, etc.' },
          { numero: 5, titulo: 'Empareja el celular', descripcion: 'En el celular, Bluetooth, busca "HC-05", empareja con clave 1234 o 0000.', icono: '📱', tipoAccion: 'probar', componentes: ['Celular', 'HC-05'], detalle: 'La clave por defecto es 1234.' },
          { numero: 6, titulo: 'Abre la app y conecta', descripcion: 'Abre la app Bluetooth, selecciona HC-05 y conecta.', icono: '📲', tipoAccion: 'probar', componentes: ['App', 'HC-05'], detalle: 'La app envía caracteres al Arduino.' },
          { numero: 7, titulo: 'Envía comandos', descripcion: 'Presiona botones en la app. Los LEDs y motor responden.', icono: '🎮', tipoAccion: 'probar', componentes: ['App', 'Dispositivos'], detalle: '1 enciende LED1, 2 apaga, etc.' },
          { numero: 8, titulo: 'Prueba el alcance', descripcion: 'Aléjate hasta 10 m. Verifica que siga funcionando.', icono: '📏', tipoAccion: 'probar', componentes: ['Bluetooth'], detalle: 'Bluetooth clásico llega ~10 m.' }
        ],
        guiaMontaje: { titulo: 'Consejos para domótica confiable', pasos: ['Cruza TX/RX correctamente.', 'Usa relés para dispositivos reales (no LEDs).', 'No conectes motores directo al Arduino.', 'Empareja con clave 1234.', 'Mantén el celular a menos de 10 m.'] },
        sugerencias: 'Cambia a ESP32 para control por WiFi (sin límite de alcance). Agrega sensores de temperatura para automatizar el ventilador.',
        codigoArduino: {
          titulo: 'Código de Domótica Bluetooth',
          descripcion: 'Recibe comandos del celular y controla dispositivos.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// DOMÓTICA CON BLUETOOTH (HC-05)
// ============================================
// HC-05: TX->RX, RX->TX
// LED1=2, LED2=3, ventilador=4

const int led1 = 2;
const int led2 = 3;
const int ventilador = 4;

char comando;

void setup() {
  pinMode(led1, OUTPUT);
  pinMode(led2, OUTPUT);
  pinMode(ventilador, OUTPUT);
  Serial.begin(9600);  // baudios del HC-05
  Serial.println("Domótica lista. Envía comandos.");
}

void loop() {
  if (Serial.available()) {
    comando = Serial.read();
    
    switch (comando) {
      case '1': digitalWrite(led1, HIGH); Serial.println("Luz 1 ON"); break;
      case '2': digitalWrite(led1, LOW);  Serial.println("Luz 1 OFF"); break;
      case '3': digitalWrite(led2, HIGH); Serial.println("Luz 2 ON"); break;
      case '4': digitalWrite(led2, LOW);  Serial.println("Luz 2 OFF"); break;
      case '5': digitalWrite(ventilador, HIGH); Serial.println("Ventilador ON"); break;
      case '6': digitalWrite(ventilador, LOW);  Serial.println("Ventilador OFF"); break;
      case '7': // todo ON
        digitalWrite(led1, HIGH); digitalWrite(led2, HIGH); digitalWrite(ventilador, HIGH);
        Serial.println("Todo ON"); break;
      case '8': // todo OFF
        digitalWrite(led1, LOW); digitalWrite(led2, LOW); digitalWrite(ventilador, LOW);
        Serial.println("Todo OFF"); break;
    }
  }
}`
        }
      }
    }
  ]
};

if (typeof window !== 'undefined') window.ROBOTICA_BAS_09 = robotica_bas_09;