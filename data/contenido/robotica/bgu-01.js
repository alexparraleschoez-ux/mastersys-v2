// ============================================================
// 🤖 ROBÓTICA — 1ero Bachillerato (bgu-01) — Formato MIXTO
// IoT, automatización, robótica móvil avanzada
// Materiales reciclados - Presupuesto < $20 - Edad: 16-17 años
// CON CÓDIGOS ARDUINO/ESP32 INTEGRADOS
// ============================================================

export const robotica_bgu_01 = {
  nivel: 'bgu-01',
  modulo: 'robotica',
  etiqueta: '1ero BTI',
  proyectos: [

    // ═══════════════════════════════════════════════════════
    // T1 - P1: Sistema de riego inteligente con WiFi
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu01-t1-p1',
      titulo: 'Sistema de riego inteligente con WiFi',
      trimestre: 1, unidad: 1, codigoCurricular: 'R.1.1.1',
      tiempoMin: 45, presupuestoEstimado: '$18',
      objetivo: 'Construir un sistema de riego automático controlado por WiFi que monitoree la humedad del suelo y permita riego remoto desde el celular.',

      introduccion: `La agricultura de precisión usa IoT para optimizar el riego. Con un ESP32 (microcontrolador con WiFi) puedes crear un sistema que riegue solo cuando la planta lo necesita y controlarlo desde cualquier lugar con internet.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El riego inteligente puede ahorrar hasta 70% de agua comparado con el riego por tiempo fijo. Los sensores de humedad cuestan menos de $2 y duran años.' },
      paraQueSirve: `• Aprender IoT aplicado a agricultura.\n• Controlar dispositivos por WiFi.\n• Monitorear variables ambientales en tiempo real.`,
      desarrollo: {
        subtemas: [
          { titulo: '1.1 ESP32 y WiFi', contenido: '<p>El ESP32 tiene WiFi y Bluetooth integrados. Puede conectarse a tu red doméstica y enviar datos a servidores en la nube.</p>' },
          { titulo: '1.2 Sensor de humedad de suelo capacitivo', contenido: '<p>A diferencia del resistivo, el capacitivo no se oxida. Mide la constante dieléctrica del suelo: más agua = mayor capacitancia.</p>' },
          { titulo: '1.3 Control por relé', contenido: '<p>El ESP32 no puede alimentar una bomba directamente. Usamos un módulo relé como interrupt controlado por señal digital.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Control remoto', explicacion: 'Riega desde el celular.' },
        { titulo: 'Automático', explicacion: 'Sensor decide cuándo regar.' },
        { titulo: 'Eficiente', explicacion: 'Ahorra 70% de agua.' },
        { titulo: 'Monitoreo', explicacion: 'Datos en tiempo real.' },
        { titulo: 'Escalable', explicacion: 'Agrega más zonas de riego.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Ahorro de agua', explicacion: 'Solo riega cuando es necesario.' }, { titulo: 'Control remoto', explicacion: 'Desde cualquier lugar.' }],
        desventajas: [{ titulo: 'Requiere WiFi', explicacion: 'Sin internet no funciona remoto.' }, { titulo: 'Consumo eléctrico', explicacion: 'ESP32 consume ~80mA.' }]
      },
      cuadroComparativo: {
        titulo: 'Tipos de riego',
        columnas: ['Tipo', 'Automatización', 'Eficiencia', 'Costo'],
        filas: [['Manual', 'Ninguna', '50%', '$5'], ['Por tiempo', 'Baja', '65%', '$30'], ['Por sensor local', 'Media', '80%', '$15'], ['IoT WiFi (tuyo)', 'Completa', '95%', '$18']]
      },
      videos: [{ titulo: 'Riego IoT con ESP32', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '14:20' }],

      materiales: ['1 ESP32 DevKit', '1 sensor humedad capacitivo', '1 módulo relé 5V', '1 bomba de agua 5V', '1 tubo de silicona 1m', '1 recipiente para agua', '1 maceta con planta', 'Cables jumper', 'Cable USB', 'Fuente 5V 2A'],
      diseno: 'assets/img/robotica/bgu-01/p1-riego-wifi.png',
      vistaDocente: {
        preparacion: ['Probar sistema modelo', 'Configurar red WiFi', 'Instalar librerías ESP32', 'Crear cuenta Blynk/ThingSpeak', 'Tener kits completos'],
        pasos: ['Video de agricultura IoT', 'Explicar ESP32 y WiFi', 'Conectar sensor y relé', 'Configurar plataforma IoT', 'Programar control', 'Probar riego automático', 'Control remoto desde celular'],
        erroresComunes: ['ESP32 no conecta: verificar WiFi 2.4GHz', 'Sensor no lee: revisar conexión analógica', 'Relé no activa: verificar pin y voltaje', 'Bomba no funciona: revisar alimentación'],
        evaluacion: 'Rúbrica (5 pts): riega automáticamente (2), control remoto funciona (2), explica IoT (1).'
      },
      vistaEstudiante: {
        tema: 'Riego IoT: controlo el riego desde mi celular.',
        diseno: 'assets/img/robotica/bgu-01/p1-riego-wifi.png',
        materiales: ['ESP32', 'Sensor humedad', 'Relé', 'Bomba', 'Tubo'],
        pasos: ['Conecta sensor humedad a GPIO34', 'Conecta relé a GPIO26', 'Conecta bomba al relé', 'Configura WiFi en el código', 'Crea proyecto en Blynk', 'Sube el código', 'Controla desde el celular'],
        mision: 'Tu sistema debe regar automáticamente cuando la humedad baje de 40% y permitir control manual desde el celular.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu01-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$18', tiempoEstimado: '40 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 ESP32 DevKit v1', '1 sensor de humedad capacitivo (no resistivo)', '1 módulo relé 5V 1 canal', '1 bomba de agua sumergible 5V', '1 tubo de silicona 1 metro', '1 recipiente plástico 5L', '1 maceta con planta', '10 cables jumper', '1 cable USB micro', 'Fuente 5V 2A'],
          herramientas: ['Arduino IDE con soporte ESP32', 'Cuenta gratuita en Blynk o ThingSpeak', 'Red WiFi 2.4GHz', 'Destornillador pequeño']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el sensor de humedad', descripcion: 'Sensor: VCC → 3.3V, GND → GND, SIG → GPIO34 (pin analógico).', icono: '🌱', tipoAccion: 'conectar', componentes: ['Sensor', 'GPIO34'], detalle: 'El sensor capacitivo no se oxida. Inserta las puntas en la tierra a 5 cm de profundidad.' },
          { numero: 2, titulo: 'Conecta el módulo relé', descripcion: 'Relé: VCC → 5V, GND → GND, IN → GPIO26.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Relé', 'GPIO26'], detalle: 'El relé actúa como interruptor. Cuando GPIO26 es HIGH, el relé cierra el circuito de la bomba.' },
          { numero: 3, titulo: 'Conecta la bomba al relé', descripcion: 'Bomba: positivo → terminal COM del relé, negativo → GND. Terminal NO del relé → 5V de la fuente.', icono: '💧', tipoAccion: 'conectar', componentes: ['Bomba', 'Relé'], detalle: 'NUNCA conectes la bomba directo al ESP32. El relé aísla la carga de alta corriente.' },
          { numero: 4, titulo: 'Prepara el sistema de agua', descripcion: 'Llena el recipiente con agua. Conecta el tubo de silicona a la salida de la bomba. Coloca el otro extremo en la maceta.', icono: '🚰', tipoAccion: 'generico', componentes: ['Recipiente', 'Tubo', 'Bomba'], detalle: 'Asegúrate de que el tubo no tenga dobleces que bloqueen el flujo.' },
          { numero: 5, titulo: 'Configura la plataforma IoT', descripcion: 'Crea cuenta en Blynk (blynk.io) o ThingSpeak. Crea un proyecto con 2 widgets: Slider (control manual) y Value Display (lectura de humedad).', icono: '☁️', tipoAccion: 'generico', componentes: ['Blynk', 'WiFi'], detalle: 'Copia el Auth Token que te da la plataforma.' },
          { numero: 6, titulo: 'Carga el código con tus credenciales', descripcion: 'Copia el código (abajo). Reemplaza WIFI_SSID, WIFI_PASS y AUTH_TOKEN con tus datos. Selecciona placa "ESP32 Dev Module" y sube.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Credenciales'], detalle: 'Si no sube, mantén presionado BOOT en el ESP32 mientras subes.' },
          { numero: 7, titulo: 'Calibra el sensor de humedad', descripcion: 'Lee valores en aire seco (~3000) y en agua (~1500). Ajusta los umbrales en el código: seco > 2500, húmedo < 2000.', icono: '🎯', tipoAccion: 'probar', componentes: ['Sensor', 'Calibración'], detalle: 'Los valores varían según el tipo de tierra. Calibra con tu sustrato.' },
          { numero: 8, titulo: 'Prueba el control remoto', descripcion: 'Abre la app Blynk. Mueve el slider: ¿la bomba se activa? Espera a que la tierra se seque: ¿riega automáticamente?', icono: '📱', tipoAccion: 'probar', componentes: ['App', 'Bomba'], detalle: 'El modo automático riega 5 segundos cada vez que la humedad baja del umbral.' }
        ],
        guiaMontaje: { titulo: 'Consejos para un sistema confiable', pasos: ['Usa sensor capacitivo, no resistivo (se oxida).', 'Alimenta la bomba con fuente externa, no del ESP32.', 'Coloca el sensor a 5-10 cm de profundidad.', 'Programa un tiempo máximo de riego (10 s) para evitar inundar.', 'Usa tubos transparentes para ver el flujo.'] },
        sugerencias: 'Agrega un sensor de lluvia para no regar cuando llueve. Puedes conectar múltiples zonas de riego con más relés. Usa un panel solar pequeño para hacerlo autónomo energéticamente.',
        codigoArduino: {
          titulo: 'Código del Riego Inteligente con WiFi',
          descripcion: 'Control automático y remoto vía Blynk.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// RIEGO INTELIGENTE CON ESP32 Y WIFI
// ============================================
// Sensor humedad: GPIO34 (analógico)
// Relé bomba: GPIO26
// Blynk: control remoto

#define BLYNK_PRINT Serial
#include <BlynkSimpleEsp32.h>
#include <WiFi.h>

// --- CONFIGURA TUS DATOS ---
char auth[] = "TU_AUTH_TOKEN_BLYNK";
char ssid[] = "TU_WIFI";
char pass[] = "TU_PASSWORD";

const int pinSensor = 34;
const int pinRele = 26;

// Umbrales de humedad (calibrar)
const int UMBRAL_SECO = 2500;
const int UMBRAL_HUMEDO = 2000;
const int TIEMPO_RIEGO = 5000;  // 5 segundos

int modoAutomatico = 1;  // 1 = auto, 0 = manual
BlynkTimer timer;

void leerSensor() {
  int humedad = analogRead(pinSensor);
  Serial.print("Humedad: ");
  Serial.println(humedad);
  
  // Enviar a Blynk (virtual pin V1)
  Blynk.virtualWrite(V1, humedad);
  
  // Riego automático
  if (modoAutomatico && humedad > UMBRAL_SECO) {
    Serial.println("Tierra seca - Regando...");
    digitalWrite(pinRele, HIGH);
    delay(TIEMPO_RIEGO);
    digitalWrite(pinRele, LOW);
  }
}

BLYNK_WRITE(V2) {
  modoAutomatico = param.asInt();
  Serial.print("Modo automático: ");
  Serial.println(modoAutomatico);
}

BLYNK_WRITE(V3) {
  int valor = param.asInt();
  digitalWrite(pinRele, valor);
  Serial.print("Control manual: ");
  Serial.println(valor ? "ON" : "OFF");
}

void setup() {
  Serial.begin(115200);
  pinMode(pinSensor, INPUT);
  pinMode(pinRele, OUTPUT);
  digitalWrite(pinRele, LOW);
  
  Blynk.begin(auth, ssid, pass);
  timer.setInterval(5000L, leerSensor);
  
  Serial.println("Sistema de riego IoT iniciado.");
}

void loop() {
  Blynk.run();
  timer.run();
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T1 - P2: Estación de monitoreo ambiental IoT
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu01-t1-p2',
      titulo: 'Estación de monitoreo ambiental IoT',
      trimestre: 1, unidad: 1, codigoCurricular: 'R.1.1.2',
      tiempoMin: 45, presupuestoEstimado: '$16',
      objetivo: 'Construir una estación que mida temperatura, humedad, presión y calidad de aire, enviando datos a la nube cada minuto.',

      introduccion: `Las ciudades inteligentes monitorean la calidad del aire en tiempo real. Con sensores económicos y un ESP32 puedes crear tu propia estación y contribuir a datos ambientales abiertos.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'La OMS recomienda menos de 25 μg/m³ de PM2.5. Los sensores MQ-135 detectan CO2, amoníaco y compuestos orgánicos volátiles.' },
      paraQueSirve: `• Monitorear calidad del aire en tu aula.\n• Aprender sobre contaminación ambiental.\n• Contribuir a ciencia ciudadana con datos abiertos.`,
      desarrollo: {
        subtemas: [
          { titulo: '2.1 Sensores ambientales', contenido: '<p><strong>DHT22:</strong> temperatura y humedad (±0.5°C). <strong>BMP280:</strong> presión atmosférica. <strong>MQ-135:</strong> calidad de aire (CO2, humo).</p>' },
          { titulo: '2.2 Display OLED', contenido: '<p>El SSD1306 muestra datos localmente sin necesidad de computadora. Se conecta por I2C (SDA/SCL).</p>' },
          { titulo: '2.3 Plataforma ThingSpeak', contenido: '<p>ThingSpeak (MATLAB) recibe datos cada 15 segundos y genera gráficas históricas gratuitas. Ideal para proyectos educativos.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Multi-sensor', explicacion: '4 variables ambientales.' },
        { titulo: 'Display local', explicacion: 'OLED para lectura inmediata.' },
        { titulo: 'Datos en la nube', explicacion: 'ThingSpeak gratuito.' },
        { titulo: 'Histórico', explicacion: 'Gráficas de tendencias.' },
        { titulo: 'Código abierto', explicacion: 'Comparte tus datos.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Datos en tiempo real', explicacion: 'Actualización cada minuto.' }, { titulo: 'Acceso remoto', explicacion: 'Desde cualquier navegador.' }],
        desventajas: [{ titulo: 'Calibración necesaria', explicacion: 'MQ-135 requiere precalentamiento.' }, { titulo: 'Depende de internet', explicacion: 'Sin WiFi no envía a la nube.' }]
      },
      cuadroComparativo: {
        titulo: 'Plataformas IoT gratuitas',
        columnas: ['Plataforma', 'Límite', 'Gráficas', 'API'],
        filas: [['ThingSpeak', '3M mensajes/día', 'MATLAB', 'REST'], ['Blynk', '10 widgets', 'Básicas', 'REST'], ['Adafruit IO', '30 datos/min', 'Buenas', 'MQTT'], ['Firebase', 'Ilimitado', 'Personalizadas', 'Realtime']]
      },
      videos: [{ titulo: 'Estación Ambiental con ESP32', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '16:30' }],

      materiales: ['1 ESP32', '1 DHT22', '1 BMP280', '1 MQ-135', '1 display OLED SSD1306 0.96"', 'Protoboard', 'Cables jumper', 'Cable USB', 'Fuente 5V', 'Caja ventilada'],
      diseno: 'assets/img/robotica/bgu-01/p2-estacion-ambiental.png',
      vistaDocente: {
        preparacion: ['Probar estación modelo', 'Crear canal ThingSpeak', 'Instalar librerías', 'Precalentar MQ-135 24h', 'Tener kits'],
        pasos: ['Video de contaminación', 'Explicar sensores', 'Conectar hardware', 'Configurar ThingSpeak', 'Programar envío', 'Calibrar MQ-135', 'Ver gráficas'],
        erroresComunes: ['DHT22 da NaN: revisar conexión', 'MQ-135 valores raros: falta precalentamiento', 'OLED no enciende: verificar I2C address', 'ThingSpeak no actualiza: revisar API Key'],
        evaluacion: 'Rúbrica (5 pts): 4 sensores funcionan (2), datos en la nube (2), explica contaminación (1).'
      },
      vistaEstudiante: {
        tema: 'Estación ambiental: mido la calidad del aire de mi aula.',
        diseno: 'assets/img/robotica/bgu-01/p2-estacion-ambiental.png',
        materiales: ['ESP32', 'DHT22', 'BMP280', 'MQ-135', 'OLED'],
        pasos: ['Conecta los 4 sensores', 'Conecta el OLED por I2C', 'Crea canal en ThingSpeak', 'Carga el código', 'Calibra el MQ-135', 'Observa las gráficas'],
        mision: 'Tu estación debe enviar datos cada minuto y mostrar alertas cuando la calidad del aire sea mala.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu01-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$16', tiempoEstimado: '45 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 ESP32 DevKit', '1 sensor DHT22', '1 sensor BMP280', '1 sensor MQ-135', '1 display OLED SSD1306 0.96" (I2C)', '1 protoboard', '15 cables jumper', '1 cable USB', 'Fuente 5V 2A', 'Caja plástica ventilada'],
          herramientas: ['Arduino IDE con soporte ESP32', 'Librerías: DHT, Adafruit BMP280, Adafruit SSD1306, WiFi, HTTPClient', 'Cuenta ThingSpeak gratuita']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el DHT22', descripcion: 'DHT22: VCC → 3.3V, GND → GND, DATA → GPIO4. Agrega resistencia 10kΩ entre VCC y DATA.', icono: '🌡️', tipoAccion: 'conectar', componentes: ['DHT22', 'GPIO4'], detalle: 'El DHT22 es más preciso que el DHT11 (±0.5°C vs ±2°C).' },
          { numero: 2, titulo: 'Conecta el BMP280', descripcion: 'BMP280: VCC → 3.3V, GND → GND, SCL → GPIO22, SDA → GPIO21 (I2C).', icono: '📊', tipoAccion: 'conectar', componentes: ['BMP280', 'I2C'], detalle: 'El BMP280 mide presión y puede estimar altitud con ±1m de precisión.' },
          { numero: 3, titulo: 'Conecta el MQ-135', descripcion: 'MQ-135: VCC → 5V, GND → GND, AOUT → GPIO34 (analógico).', icono: '💨', tipoAccion: 'conectar', componentes: ['MQ-135', 'GPIO34'], detalle: 'El MQ-135 necesita precalentamiento de 24-48h la primera vez.' },
          { numero: 4, titulo: 'Conecta el OLED', descripcion: 'OLED: VCC → 3.3V, GND → GND, SCL → GPIO22, SDA → GPIO21 (compartido con BMP280).', icono: '📺', tipoAccion: 'conectar', componentes: ['OLED', 'I2C'], detalle: 'I2C permite múltiples dispositivos en los mismos pines SDA/SCL.' },
          { numero: 5, titulo: 'Crea canal en ThingSpeak', descripcion: 'Ve a thingspeak.com, crea cuenta, nuevo canal con 4 campos: Temperatura, Humedad, Presión, Calidad Aire. Copia la Write API Key.', icono: '☁️', tipoAccion: 'generico', componentes: ['ThingSpeak', 'API Key'], detalle: 'ThingSpeak acepta datos cada 15 segundos en cuenta gratuita.' },
          { numero: 6, titulo: 'Carga el código de monitoreo', descripcion: 'Copia el código (abajo). Reemplaza SSID, PASSWORD y API_KEY. Sube al ESP32.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Credenciales'], detalle: 'El código lee sensores cada 10s y envía a ThingSpeak cada 60s.' },
          { numero: 7, titulo: 'Calibra el MQ-135', descripcion: 'Deja el sensor 24h en aire limpio. Lee el valor base en Serial. Ajusta el umbral de "aire bueno" en el código.', icono: '🎯', tipoAccion: 'probar', componentes: ['MQ-135', 'Calibración'], detalle: 'Valores típicos en aire limpio: 300-400. Contaminado: >600.' },
          { numero: 8, titulo: 'Monitorea desde el celular', descripcion: 'Abre ThingSpeak en tu celular. Verás las 4 gráficas actualizándose. Configura alertas si la calidad del aire es mala.', icono: '📱', tipoAccion: 'probar', componentes: ['ThingSpeak', 'Alertas'], detalle: 'ThingSpeak tiene app móvil para iOS y Android.' }
        ],
        guiaMontaje: { titulo: 'Consejos para mediciones precisas', pasos: ['Coloca la estación a 1.5m de altura, lejos de ventanas.', 'Precalienta el MQ-135 24h antes de calibrar.', 'Usa caja ventilada para proteger de lluvia pero permitir flujo de aire.', 'Actualiza firmware cada 6 meses para mejorar precisión.', 'Comparte tus datos en plataformas de ciencia ciudadana.'] },
        sugerencias: 'Agrega un sensor de partículas PM2.5 (PMS5003) para medir contaminación fina. Puedes publicar tus datos en OpenAQ para contribuir a mapas globales de calidad de aire.',
        codigoArduino: {
          titulo: 'Código de la Estación Ambiental IoT',
          descripcion: 'Lee 4 sensores y envía datos a ThingSpeak cada minuto.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ESTACIÓN AMBIENTAL IoT CON ESP32
// ============================================
// DHT22: GPIO4
// BMP280: I2C (21, 22)
// MQ-135: GPIO34
// OLED: I2C (21, 22) - mismo bus

#include <WiFi.h>
#include <HTTPClient.h>
#include <DHT.h>
#include <Adafruit_BMP280.h>
#include <Adafruit_SSD1306.h>

// --- CONFIGURA TUS DATOS ---
const char* ssid = "TU_WIFI";
const char* password = "TU_PASSWORD";
const char* thingSpeakURL = "http://api.thingspeak.com/update?api_key=TU_API_KEY";

#define PIN_DHT 4
#define PIN_MQ 34
#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64

DHT dht(PIN_DHT, DHT22);
Adafruit_BMP280 bmp;
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, -1);

unsigned long lastSend = 0;
const unsigned long SEND_INTERVAL = 60000;  // 60 segundos

void setup() {
  Serial.begin(115200);
  dht.begin();
  bmp.begin(0x76);
  
  display.begin(SSD1306_SWITCHCAPVCC, 0x3C);
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(0, 0);
  display.println("Iniciando...");
  display.display();
  
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\\nWiFi conectado!");
}

void loop() {
  float temp = dht.readTemperature();
  float hum = dht.readHumidity();
  float presion = bmp.readPressure() / 100.0;
  int calidad = analogRead(PIN_MQ);
  
  Serial.print("T:"); Serial.print(temp);
  Serial.print(" H:"); Serial.print(hum);
  Serial.print(" P:"); Serial.print(presion);
  Serial.print(" Q:"); Serial.println(calidad);
  
  // Mostrar en OLED
  display.clearDisplay();
  display.setCursor(0, 0);
  display.print("T:"); display.print(temp, 1); display.println("C");
  display.print("H:"); display.print(hum, 0); display.println("%");
  display.print("P:"); display.print(presion, 0); display.println("hPa");
  display.print("AQI:"); display.println(calidad);
  display.display();
  
  // Enviar a ThingSpeak cada 60s
  if (millis() - lastSend > SEND_INTERVAL) {
    if (WiFi.status() == WL_CONNECTED) {
      HTTPClient http;
      String url = thingSpeakURL;
      url += "&field1=" + String(temp);
      url += "&field2=" + String(hum);
      url += "&field3=" + String(presion);
      url += "&field4=" + String(calidad);
      
      http.begin(url);
      int httpCode = http.GET();
      if (httpCode > 0) {
        Serial.println("Datos enviados a ThingSpeak");
      }
      http.end();
      lastSend = millis();
    }
  }
  
  delay(10000);  // Leer cada 10 segundos
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T2 - P3: Brazo robótico controlado por app Bluetooth
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu01-t2-p3',
      titulo: 'Brazo robótico controlado por app Bluetooth',
      trimestre: 2, unidad: 2, codigoCurricular: 'R.1.2.1',
      tiempoMin: 45, presupuestoEstimado: '$20',
      objetivo: 'Construir un brazo robótico de 4 grados de libertad controlado desde una app de celular vía Bluetooth.',

      introduccion: `Los brazos industriales se controlan desde paneles remotos. Con un módulo Bluetooth HC-05 y MIT App Inventor puedes crear tu propia app para controlar un brazo robótico desde el celular.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'MIT App Inventor permite crear apps Android sin programar, usando bloques visuales. Es usado por millones de estudiantes en todo el mundo.' },
      paraQueSirve: `• Aprender control remoto por Bluetooth.\n• Desarrollar apps móviles con MIT App Inventor.\n• Construir robots manipuladores.`,
      desarrollo: {
        subtemas: [
          { titulo: '3.1 Módulo HC-05', contenido: '<p>El HC-05 permite comunicación serial inalámbrica hasta 10m. Se configura con comandos AT y se empareja como cualquier dispositivo Bluetooth.</p>' },
          { titulo: '3.2 MIT App Inventor', contenido: '<p>Plataforma web gratuita para crear apps Android. Usa bloques visuales (como Scratch) para programar la lógica de la app.</p>' },
          { titulo: '3.3 Cinemática del brazo', contenido: '<p>Con 4 servos (base, hombro, codo, pinza) puedes alcanzar cualquier punto en un espacio 3D limitado. Cada servo tiene un rango de 0-180°.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Control por app', explicacion: 'Desde el celular.' },
        { titulo: '4 grados de libertad', explicacion: 'Base, hombro, codo, pinza.' },
        { titulo: 'Inalámbrico', explicacion: 'Bluetooth hasta 10m.' },
        { titulo: 'Programable', explicacion: 'Secuencias automáticas.' },
        { titulo: 'Funcional', explicacion: 'Levanta objetos reales.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Interfaz intuitiva', explicacion: 'Sliders en el celular.' }, { titulo: 'Sin cables', explicacion: 'Libertad de movimiento.' }],
        desventajas: [{ titulo: 'Alcance limitado', explicacion: '10 metros máximo.' }, { titulo: 'Requiere app', explicacion: 'Hay que desarrollarla.' }]
      },
      cuadroComparativo: {
        titulo: 'Métodos de control de robots',
        columnas: ['Método', 'Alcance', 'Latencia', 'Complejidad'],
        filas: [['Cable directo', '1m', '0ms', 'Baja'], ['Bluetooth', '10m', '20ms', 'Media'], ['WiFi', '100m', '50ms', 'Alta'], ['Radio 2.4GHz', '1km', '10ms', 'Muy alta']]
      },
      videos: [{ titulo: 'Brazo Robótico con App', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '18:40' }],

      materiales: ['1 Arduino Uno', '4 servos MG996R', '1 módulo HC-05', 'Estructura de acrílico/cartón', 'Tornillos M3', 'Fuente 5V 3A', 'Protoboard', 'Cables jumper', 'Celular Android', 'Cable USB'],
      diseno: 'assets/img/robotica/bgu-01/p3-brazo-bluetooth.png',
      vistaDocente: {
        preparacion: ['Armar brazo modelo', 'Crear app en MIT App Inventor', 'Emparejar HC-05', 'Tener kits', 'Imprimir estructura'],
        pasos: ['Video de brazo industrial', 'Explicar HC-05', 'Armar estructura', 'Montar servos', 'Conectar Bluetooth', 'Crear app', 'Probar control', 'Competencia de precisión'],
        erroresComunes: ['HC-05 no empareja: verificar clave 1234', 'Servos tiemblan: fuente insuficiente', 'App no conecta: revisar permisos Bluetooth', 'Brazo no se mueve: verificar pines de señal'],
        evaluacion: 'Rúbrica (5 pts): brazo se mueve desde app (3), app funcional (1), explica Bluetooth (1).'
      },
      vistaEstudiante: {
        tema: 'Brazo Bluetooth: controlo un robot desde mi celular.',
        diseno: 'assets/img/robotica/bgu-01/p3-brazo-bluetooth.png',
        materiales: ['Arduino', '4 servos', 'HC-05', 'Estructura'],
        pasos: ['Arma la estructura del brazo', 'Monta los 4 servos', 'Conecta HC-05', 'Crea la app en MIT App Inventor', 'Empareja el celular', 'Controla el brazo'],
        mision: 'Tu brazo debe agarrar un objeto y moverlo a otro lugar usando solo la app del celular.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu01-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$20', tiempoEstimado: '50 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '4 servomotores MG996R', '1 módulo Bluetooth HC-05', 'Estructura de acrílico 3mm o cartón grueso', 'Tornillos M3 y tuercas', '1 fuente 5V 3A', '1 protoboard', '20 cables jumper', 'Cable USB', 'Celular Android con MIT App Inventor'],
          herramientas: ['Arduino IDE', 'Librería Servo', 'MIT App Inventor (web)', 'Destornillador', 'Silicón caliente']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Corta y arma la estructura', descripcion: 'Corta las piezas del brazo: base, brazo, antebrazo, pinza. Ensambla con tornillos M3.', icono: '🔧', tipoAccion: 'cortar', componentes: ['Acrílico', 'Tornillos'], detalle: 'La base debe ser pesada para no volcarse. Usa 2 capas de acrílico.' },
          { numero: 2, titulo: 'Monta el servo de la base', descripcion: 'Fija el servo 1 en la base. Este hará girar todo el brazo horizontalmente (0-180°).', icono: '🔄', tipoAccion: 'pegar', componentes: ['Servo 1', 'Base'], detalle: 'Centra el servo en 90° antes de montar para tener rango completo.' },
          { numero: 3, titulo: 'Monta el servo del hombro', descripcion: 'Fija el servo 2 en la unión base-brazo. Este sube/baja el brazo completo.', icono: '💪', tipoAccion: 'pegar', componentes: ['Servo 2', 'Brazo'], detalle: 'El servo 2 debe soportar el peso del brazo + antebrazo + pinza.' },
          { numero: 4, titulo: 'Monta el servo del codo', descripcion: 'Fija el servo 3 en la unión brazo-antebrazo. Este mueve el antebrazo.', icono: '🦾', tipoAccion: 'pegar', componentes: ['Servo 3', 'Antebrazo'], detalle: 'Limita el rango a 30-150° para no forzar la estructura.' },
          { numero: 5, titulo: 'Monta el servo de la pinza', descripcion: 'Fija el servo 4 al final del antebrazo. Este abre/cierra la pinza.', icono: '🤏', tipoAccion: 'pegar', componentes: ['Servo 4', 'Pinza'], detalle: 'La pinza debe poder abrirse 3-4 cm para agarrar objetos pequeños.' },
          { numero: 6, titulo: 'Conecta los servos', descripcion: 'Señales: servo1→pin 9, servo2→10, servo3→11, servo4→6. VCC a fuente 5V externa, GND común.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Servos', 'Pines'], detalle: 'IMPORTANTE: alimenta servos con fuente externa, no del Arduino.' },
          { numero: 7, titulo: 'Conecta el HC-05', descripcion: 'HC-05: VCC→5V, GND→GND, TX→pin 2 (RX software), RX→pin 3 (TX software).', icono: '📡', tipoAccion: 'conectar', componentes: ['HC-05', 'Pines 2-3'], detalle: 'Usa SoftwareSerial para no interferir con el USB de programación.' },
          { numero: 8, titulo: 'Crea la app en MIT App Inventor', descripcion: 'Ve a appinventor.mit.edu. Crea proyecto con 4 sliders (0-180) y 1 botón de conexión Bluetooth. Programa el envío de caracteres.', icono: '📱', tipoAccion: 'generico', componentes: ['MIT App Inventor', 'Bluetooth'], detalle: 'Cada slider envía: "B" + ángulo (ej: "B90" para base en 90°).' },
          { numero: 9, titulo: 'Carga el código del brazo', descripcion: 'Copia el código (abajo). Recibe comandos por Bluetooth y mueve servos.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Bluetooth'], detalle: 'El código parsea "B90" → mueve servo base a 90°.' },
          { numero: 10, titulo: 'Empareja y prueba', descripcion: 'Empareja el celular con HC-05 (clave 1234). Abre la app, conecta y mueve los sliders.', icono: '🎮', tipoAccion: 'probar', componentes: ['Celular', 'HC-05'], detalle: 'Si no conecta, verifica que el HC-05 esté en modo datos (LED parpadeando rápido).' }
        ],
        guiaMontaje: { titulo: 'Consejos para un brazo preciso', pasos: ['Centra todos los servos en 90° antes de montar.', 'Usa fuente de 5V 3A para los servos.', 'Limita los ángulos en código para no forzar la estructura.', 'Agrega topes físicos en las articulaciones.', 'Calibra la app con los rangos reales del brazo.'] },
        sugerencias: 'Agrega un quinto servo para rotar la pinza. Puedes grabar secuencias de movimientos y reproducirlas automáticamente. Integra un sensor de fuerza en la pinza para agarrar sin aplastar.',
        codigoArduino: {
          titulo: 'Código del Brazo Controlado por Bluetooth',
          descripcion: 'Recibe comandos de la app y mueve 4 servos.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// BRAZO ROBÓTICO CON CONTROL BLUETOOTH
// ============================================
// Servos: base=9, hombro=10, codo=11, pinza=6
// HC-05: TX=2, RX=3 (SoftwareSerial)

#include <Servo.h>
#include <SoftwareSerial.h>

Servo servoBase, servoHombro, servoCodo, servoPinza;
SoftwareSerial BT(2, 3);  // RX, TX

String comando = "";

void setup() {
  Serial.begin(9600);
  BT.begin(9600);
  
  servoBase.attach(9);
  servoHombro.attach(10);
  servoCodo.attach(11);
  servoPinza.attach(6);
  
  // Posición inicial
  servoBase.write(90);
  servoHombro.write(90);
  servoCodo.write(90);
  servoPinza.write(0);
  
  BT.println("Brazo listo. Envía comandos.");
}

void loop() {
  if (BT.available()) {
    char c = BT.read();
    if (c == '\\n') {
      procesarComando(comando);
      comando = "";
    } else {
      comando += c;
    }
  }
}

void procesarComando(String cmd) {
  // Formato: "B90" = Base a 90°
  //          "H45" = Hombro a 45°
  //          "C120" = Codo a 120°
  //          "P1" = Pinza abrir, "P0" = cerrar
  
  char tipo = cmd.charAt(0);
  int valor = cmd.substring(1).toInt();
  
  switch (tipo) {
    case 'B':
      servoBase.write(constrain(valor, 0, 180));
      BT.print("Base: "); BT.println(valor);
      break;
    case 'H':
      servoHombro.write(constrain(valor, 30, 150));
      BT.print("Hombro: "); BT.println(valor);
      break;
    case 'C':
      servoCodo.write(constrain(valor, 30, 150));
      BT.print("Codo: "); BT.println(valor);
      break;
    case 'P':
      servoPinza.write(valor == 1 ? 90 : 0);
      BT.print("Pinza: "); BT.println(valor ? "Abierta" : "Cerrada");
      break;
  }
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T2 - P4: Robot seguidor de línea con PID avanzado
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu01-t2-p4',
      titulo: 'Robot seguidor de línea con PID avanzado',
      trimestre: 2, unidad: 2, codigoCurricular: 'R.1.2.2',
      tiempoMin: 45, presupuestoEstimado: '$18',
      objetivo: 'Construir un robot seguidor de línea de alta velocidad usando 5 sensores IR y control PID con ajuste automático de constantes.',

      introduccion: `Los robots de competencia siguen líneas a más de 1 m/s usando PID avanzado. Con 5 sensores IR puedes detectar no solo si estás sobre la línea, sino cuánto te desviaste, permitiendo correcciones suaves y rápidas.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los robots seguidors de línea más rápidos del mundo alcanzan 4 m/s (14 km/h) usando PID y sensores de alta frecuencia de muestreo.' },
      paraQueSirve: `• Aprender control PID avanzado.\n• Optimizar velocidad y precisión.\n• Competir en torneos de robótica.`,
      desarrollo: {
        subtemas: [
          { titulo: '4.1 Array de 5 sensores IR', contenido: '<p>5 sensores permiten calcular el error de posición con mayor resolución. El sensor central da error 0, los laterales ±1, ±2.</p>' },
          { titulo: '4.2 PID con auto-tuning', contenido: '<p>El PID ajusta Kp, Ki, Kd automáticamente según el comportamiento del robot. Usa el método de Ziegler-Nichols simplificado.</p>' },
          { titulo: '4.3 Control de velocidad diferencial', contenido: '<p>Los motores giran a diferentes velocidades para corregir la trayectoria. Mayor error = mayor diferencia de velocidad.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Alta velocidad', explicacion: 'Hasta 1 m/s.' },
        { titulo: 'Precisión', explicacion: 'Error < 1 cm.' },
        { titulo: '5 sensores', explicacion: 'Mayor resolución.' },
        { titulo: 'PID auto-ajustable', explicacion: 'Se adapta a la pista.' },
        { titulo: 'Competitivo', explicacion: 'Listo para torneos.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Más rápido', explicacion: 'Correcciones suaves permiten mayor velocidad.' }, { titulo: 'Más preciso', explicacion: '5 sensores dan mejor resolución.' }],
        desventajas: [{ titulo: 'Complejo', explicacion: 'Requiere ajuste fino del PID.' }, { titulo: 'Costoso', explicacion: '5 sensores + driver bueno.' }]
      },
      cuadroComparativo: {
        titulo: 'Seguidores de línea',
        columnas: ['Tipo', 'Sensores', 'Velocidad', 'Precisión'],
        filas: [['Básico (3 sensores)', '3 IR', '0.3 m/s', '±5 cm'], ['Intermedio (5 sensores)', '5 IR', '0.7 m/s', '±2 cm'], ['Avanzado (PID)', '5 IR + PID', '1.0 m/s', '±1 cm'], ['Competición', '8+ IR + PID', '4.0 m/s', '±0.5 cm']]
      },
      videos: [{ titulo: 'Robot Seguidor PID', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '15:20' }],

      materiales: ['1 Arduino Nano', '5 sensores IR TCRT5000', '2 motores DC con reductora', '2 ruedas de silicona', '1 rueda loca', '1 driver TB6612FNG', '1 chasis compacto', '1 batería LiPo 7.4V 1300mAh', 'Cables jumper', 'Cinta negra', 'Cable USB'],
      diseno: 'assets/img/robotica/bgu-01/p4-seguidor-pid-avanzado.png',
      vistaDocente: {
        preparacion: ['Armar robot modelo y calibrar PID', 'Preparar pista con curvas', 'Instalar librería PID', 'Tener kits', 'Cronómetro para competencia'],
        pasos: ['Video de competencia', 'Explicar PID avanzado', 'Montar 5 sensores en línea', 'Conectar TB6612', 'Calibrar sensores', 'Programar PID', 'Ajustar constantes', 'Carrera contra reloj'],
        erroresComunes: ['Sensores muy altos: a 8mm del piso', 'PID oscila: bajar Kp', 'Robot lento: subir velocidad base', 'Se sale en curvas: aumentar Kd', 'Batería débil: usar LiPo cargada'],
        evaluacion: 'Rúbrica (5 pts): completa pista en <30s (3), PID ajustado (1), explica control (1).'
      },
      vistaEstudiante: {
        tema: 'Seguidor PID avanzado: mi robot corre a máxima velocidad.',
        diseno: 'assets/img/robotica/bgu-01/p4-seguidor-pid-avanzado.png',
        materiales: ['Arduino Nano', '5 sensores IR', '2 motores', 'TB6612', 'LiPo'],
        pasos: ['Monta los 5 sensores en línea', 'Conecta el driver TB6612', 'Calibra los sensores', 'Carga el código PID', 'Ajusta Kp, Ki, Kd', 'Prueba en la pista'],
        mision: 'Tu robot debe completar una pista con 3 curvas en menos de 25 segundos sin salirse.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu01-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$18', tiempoEstimado: '50 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Nano', '5 sensores IR TCRT5000', '2 motores DC con reductora 1:100', '2 ruedas de silicona 65mm', '1 rueda loca metálica', '1 driver TB6612FNG', '1 chasis de acrílico 3mm (15x10cm)', '1 batería LiPo 7.4V 1300mAh', '25 cables jumper', 'Cinta negra aislante (pista)', 'Cable USB'],
          herramientas: ['Arduino IDE', 'Librería PID', 'Pista de prueba (cartulina negra con línea blanca)', 'Cronómetro', 'Destornillador']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Monta los 5 sensores IR', descripcion: 'Fija los 5 sensores en línea recta en el frente del chasis, separados 1.5 cm, a 8mm del piso.', icono: '👁️', tipoAccion: 'pegar', componentes: ['5 sensores IR', 'Chasis'], detalle: 'Usa una placa de acrílico para mantenerlos alineados. La altura crítica es 8mm.' },
          { numero: 2, titulo: 'Conecta los sensores', descripcion: 'Sensores 1-5 a pines A0-A4. VCC → 5V, GND → GND.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Sensores', 'A0-A4'], detalle: 'Usa pines analógicos para leer valores graduales, no solo digital.' },
          { numero: 3, titulo: 'Conecta el driver TB6612', descripcion: 'Motor izq: AIN1→5, AIN2→6, PWMA→3. Motor der: BIN1→9, BIN2→10, PWMB→11. VMOT → batería, VCC → 5V.', icono: '⚡', tipoAccion: 'conectar', componentes: ['TB6612', 'Motores'], detalle: 'El TB6612 es más eficiente que el L298N: menos pérdida de voltaje.' },
          { numero: 4, titulo: 'Conecta la batería', descripcion: 'LiPo 7.4V → VMOT del TB6612. GND batería → GND Arduino. Usa un switch para encender/apagar.', icono: '🔋', tipoAccion: 'conectar', componentes: ['LiPo', 'TB6612'], detalle: 'Nunca conectes la LiPo al revés. Verifica polaridad con multímetro.' },
          { numero: 5, titulo: 'Calibra los sensores', descripcion: 'Sube un código de lectura. Mueve el robot sobre línea blanca y negra. Anota valores: blanco ~800, negro ~100.', icono: '🎯', tipoAccion: 'probar', componentes: ['Sensores', 'Pista'], detalle: 'El umbral típico es 400. Ajusta según tu pista.' },
          { numero: 6, titulo: 'Carga el código PID', descripcion: 'Copia el código (abajo). Empieza con Kp=25, Ki=0.5, Kd=10.', icono: '💻', tipoAccion: 'generico', componentes: ['Código PID'], detalle: 'El PID calcula corrección basada en error ponderado de los 5 sensores.' },
          { numero: 7, titulo: 'Ajusta el PID en la pista', descripcion: 'Prueba en recta: si oscila, baja Kp. Prueba en curvas: si se sale, sube Kd. Ajusta hasta que vaya suave y rápido.', icono: '🏁', tipoAccion: 'probar', componentes: ['Kp', 'Ki', 'Kd'], detalle: 'Método: sube Kp hasta que oscile, luego agrega Kd para amortiguar, finalmente Ki mínimo.' },
          { numero: 8, titulo: 'Compite contra el reloj', descripcion: 'Cronometra cuánto tarda en completar la pista. Ajusta velocidad base para optimizar tiempo sin salirse.', icono: '⏱️', tipoAccion: 'probar', componentes: ['Cronómetro', 'Pista'], detalle: 'Velocidad base típica: 180-220 (de 255 máximo).' }
        ],
        guiaMontaje: { titulo: 'Consejos para máxima velocidad', pasos: ['Centra los sensores exactamente sobre la línea.', 'Usa ruedas de silicona para máxima tracción.', 'Baja el centro de gravedad (batería abajo).', 'Ajusta PID para cada pista (diferente reflectancia).', 'Prueba con diferentes velocidades base.'] },
        sugerencias: 'Agrega un encoder en las ruedas para control de velocidad constante. Usa un giroscopio MPU6050 para mantener dirección en rectas largas. Implementa un modo "boost" en rectas y "caution" en curvas.',
        codigoArduino: {
          titulo: 'Código del Seguidor de Línea PID Avanzado',
          descripcion: 'Control PID con 5 sensores IR para máxima velocidad y precisión.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ROBOT SEGUIDOR DE LÍNEA PID AVANZADO
// ============================================
// 5 sensores IR: A0, A1, A2, A3, A4
// TB6612: AIN1=5, AIN2=6, PWMA=3
//         BIN1=9, BIN2=10, PWMB=11

const int sensores[5] = {A0, A1, A2, A3, A4};
const int AIN1 = 5, AIN2 = 6, PWMA = 3;
const int BIN1 = 9, BIN2 = 10, PWMB = 11;

// Constantes PID (ajustar)
float Kp = 25, Ki = 0.5, Kd = 10;

// Velocidad base
int velocidadBase = 200;

// Variables PID
float error = 0, errorAnterior = 0, integral = 0;

// Pesos de sensores (izq a der)
const int pesos[5] = {-2, -1, 0, 1, 2};

void setup() {
  pinMode(AIN1, OUTPUT); pinMode(AIN2, OUTPUT);
  pinMode(BIN1, OUTPUT); pinMode(BIN2, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // Leer sensores y calcular error ponderado
  int suma = 0, total = 0;
  for (int i = 0; i < 5; i++) {
    int valor = analogRead(sensores[i]);
    if (valor < 400) {  // sobre línea negra
      suma += pesos[i] * valor;
      total += valor;
    }
  }
  
  if (total > 0) {
    error = (float)suma / total;
  }
  
  // Calcular PID
  integral += error;
  integral = constrain(integral, -50, 50);  // anti-windup
  float derivada = error - errorAnterior;
  float correccion = Kp * error + Ki * integral + Kd * derivada;
  errorAnterior = error;
  
  // Aplicar a motores
  int velIzq = constrain(velocidadBase + correccion, 0, 255);
  int velDer = constrain(velocidadBase - correccion, 0, 255);
  
  // Mover motores
  digitalWrite(AIN1, HIGH); digitalWrite(AIN2, LOW);
  digitalWrite(BIN1, HIGH); digitalWrite(BIN2, LOW);
  analogWrite(PWMA, velIzq);
  analogWrite(PWMB, velDer);
  
  delay(10);  // ~100 Hz
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T3 - P5: Sistema de seguridad con cámara ESP32-CAM
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu01-t3-p5',
      titulo: 'Sistema de seguridad con cámara ESP32-CAM',
      trimestre: 3, unidad: 3, codigoCurricular: 'R.1.3.1',
      tiempoMin: 45, presupuestoEstimado: '$14',
      objetivo: 'Construir un sistema de seguridad que detecte movimiento con PIR, tome fotos con ESP32-CAM y envíe alertas por email.',

      introduccion: `Las cámaras de seguridad modernas detectan movimiento y envían alertas al celular. Con una ESP32-CAM de $8 y un sensor PIR puedes construir tu propio sistema de vigilancia con notificaciones por email.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'La ESP32-CAM tiene cámara OV2640 de 2MP, WiFi y puede tomar fotos en JPEG. Es usada en proyectos de vigilancia, timbres inteligentes y monitoreo de mascotas.' },
      paraQueSirve: `• Aprender procesamiento de imágenes embebido.\n• Construir sistemas de seguridad caseros.\n• Enviar alertas automáticas por email.`,
      desarrollo: {
        subtemas: [
          { titulo: '5.1 ESP32-CAM', contenido: '<p>Módulo con cámara OV2640, WiFi y microSD. Puede tomar fotos, streaming de video y procesar imágenes básico.</p>' },
          { titulo: '5.2 Sensor PIR para detección', contenido: '<p>El PIR detecta movimiento de personas (calor corporal). Cuando detecta, activa la cámara para tomar foto.</p>' },
          { titulo: '5.3 Envío de email con IFTTT', contenido: '<p>IFTTT (If This Then That) es un servicio gratuito que conecta dispositivos. Cuando la ESP32 envía una señal, IFTTT manda un email con la foto.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Detección automática', explicacion: 'PIR activa la cámara.' },
        { titulo: 'Fotos en JPEG', explicacion: '2MP de resolución.' },
        { titulo: 'Alertas por email', explicacion: 'Notificación inmediata.' },
        { titulo: 'Almacenamiento', explicacion: 'MicroSD para respaldo.' },
        { titulo: 'Streaming', explicacion: 'Video en vivo por WiFi.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Bajo costo', explicacion: '$14 vs $100+ de cámaras comerciales.' }, { titulo: 'Personalizable', explicacion: 'Código abierto.' }],
        desventajas: [{ titulo: 'Requiere WiFi', explicacion: 'Sin internet no envía alertas.' }, { titulo: 'Configuración compleja', explicacion: 'IFTTT y email.' }]
      },
      cuadroComparativo: {
        titulo: 'Sistemas de seguridad',
        columnas: ['Tipo', 'Costo', 'Alertas', 'Almacenamiento'],
        filas: [['Cámara comercial', '$100+', 'App', 'Nube'], ['ESP32-CAM (tuyo)', '$14', 'Email', 'SD + Nube'], ['Raspberry Pi + cámara', '$60', 'Email + App', 'Local + Nube'], ['Alarma profesional', '$500+', 'Central', 'Nube']]
      },
      videos: [{ titulo: 'ESP32-CAM Seguridad', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '17:50' }],

      materiales: ['1 ESP32-CAM con OV2640', '1 programador FTDI', '1 sensor PIR HC-SR501', '1 microSD 8GB', '1 LED rojo', '1 buzzer', 'Cables jumper', 'Fuente 5V 2A', 'Caja para montar', 'Cable USB'],
      diseno: 'assets/img/robotica/bgu-01/p5-seguridad-camara.png',
      vistaDocente: {
        preparacion: ['Probar ESP32-CAM con streaming', 'Configurar cuenta IFTTT', 'Preparar FTDI', 'Tener kits', 'Imprimir guía de configuración'],
        pasos: ['Video de seguridad inteligente', 'Explicar ESP32-CAM', 'Conectar PIR y LED', 'Configurar IFTTT', 'Programar detección', 'Probar envío de email', 'Montar en caja'],
        erroresComunes: ['ESP32-CAM no sube código: GPIO0 a GND', 'No toma fotos: verificar alimentación 5V 2A', 'IFTTT no envía: revisar webhook', 'PIR no detecta: ajustar sensibilidad', 'microSD no lee: formatear FAT32'],
        evaluacion: 'Rúbrica (5 pts): detecta movimiento (2), envía foto por email (2), explica sistema (1).'
      },
      vistaEstudiante: {
        tema: 'Seguridad IoT: mi cámara detecta intrusos y me avisa.',
        diseno: 'assets/img/robotica/bgu-01/p5-seguridad-camara.png',
        materiales: ['ESP32-CAM', 'PIR', 'microSD', 'LED', 'Buzzer'],
        pasos: ['Conecta PIR a GPIO13', 'Conecta LED y buzzer', 'Inserta microSD', 'Configura IFTTT', 'Carga el código', 'Prueba detección', 'Recibe email de alerta'],
        mision: 'Tu sistema debe detectar movimiento y enviarte una foto por email en menos de 10 segundos.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu01-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$14', tiempoEstimado: '45 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 ESP32-CAM con módulo OV2640', '1 programador FTDI USB-TTL (3.3V)', '1 sensor PIR HC-SR501', '1 tarjeta microSD 8GB (clase 10)', '1 LED rojo', '1 buzzer activo', '1 resistencia 220Ω', '10 cables jumper', 'Fuente 5V 2A', 'Caja plástica para montar', 'Cable USB'],
          herramientas: ['Arduino IDE con soporte ESP32', 'Librerías: ESP32-CAM, WiFi, HTTPClient', 'Cuenta IFTTT gratuita', 'Cuenta de email para recibir alertas']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Prepara el modo programación', descripcion: 'Conecta GPIO0 a GND con un jumper. Conecta el FTDI: TX→U0R, RX→U0T, 5V→5V, GND→GND.', icono: '🔧', tipoAccion: 'conectar', componentes: ['GPIO0', 'FTDI'], detalle: 'Sin el puente GPIO0-GND, el código no se sube. Retíralo después de programar.' },
          { numero: 2, titulo: 'Conecta el sensor PIR', descripcion: 'PIR: VCC → 5V, GND → GND, OUT → GPIO13.', icono: '👁️', tipoAccion: 'conectar', componentes: ['PIR', 'GPIO13'], detalle: 'El PIR tiene 2 potenciómetros: sensibilidad (alcance) y tiempo (duración de señal).' },
          { numero: 3, titulo: 'Conecta LED y buzzer', descripcion: 'LED rojo → GPIO4 con resistencia 220Ω. Buzzer → GPIO15.', icono: '💡', tipoAccion: 'conectar', componentes: ['LED', 'Buzzer'], detalle: 'LED indica estado (encendido = detectando). Buzzer suena alarma local.' },
          { numero: 4, titulo: 'Inserta la microSD', descripcion: 'Inserta la microSD formateada en FAT32 en el slot de la ESP32-CAM.', icono: '💾', tipoAccion: 'insertar', componentes: ['microSD'], detalle: 'La microSD almacena fotos localmente como respaldo.' },
          { numero: 5, titulo: 'Configura IFTTT', descripcion: 'Crea cuenta en ifttt.com. Crea applet: Webhook (recepción) → Email (envío). Copia tu Webhook Key.', icono: '🔔', tipoAccion: 'generico', componentes: ['IFTTT', 'Webhook'], detalle: 'IFTTT conecta la ESP32 con tu email. El Webhook es la URL que la ESP32 llama.' },
          { numero: 6, titulo: 'Carga el código de seguridad', descripcion: 'Copia el código (abajo). Reemplaza WIFI_SSID, WIFI_PASS, IFTTT_KEY y EMAIL_DESTINO. Sube al ESP32-CAM.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Credenciales'], detalle: 'Retira el puente GPIO0-GND y presiona RESET para ejecutar.' },
          { numero: 7, titulo: 'Prueba la detección', descripcion: 'Pasa frente al PIR. El LED debe encender, el buzzer sonar, y debes recibir un email con foto en menos de 10 segundos.', icono: '🚨', tipoAccion: 'probar', componentes: ['PIR', 'Email'], detalle: 'La primera foto puede tardar 30s. Las siguientes son más rápidas.' },
          { numero: 8, titulo: 'Monta en la caja', descripcion: 'Fija la ESP32-CAM en la caja con el lente apuntando hacia afuera. Deja el PIR expuesto. Haz agujeros para el LED y buzzer.', icono: '📦', tipoAccion: 'pegar', componentes: ['Caja', 'ESP32-CAM'], detalle: 'Coloca la caja a 2-2.5m de altura para mejor cobertura.' }
        ],
        guiaMontaje: { titulo: 'Consejos para un sistema confiable', pasos: ['Usa fuente de 5V 2A (la cámara consume picos de 500mA).', 'Coloca el PIR lejos de fuentes de calor (radiadores, sol directo).', 'Configura el PIR en modo "repeatable" para detección continua.', 'Usa microSD clase 10 para escritura rápida.', 'Prueba el sistema de noche (el PIR funciona mejor en oscuridad).'] },
        sugerencias: 'Agrega un segundo PIR para cubrir más área. Implementa streaming de video en vivo accesible desde el celular. Usa un panel solar pequeño para hacerlo autónomo energéticamente.',
        codigoArduino: {
          titulo: 'Código del Sistema de Seguridad con ESP32-CAM',
          descripcion: 'Detecta movimiento, toma foto y envía alerta por email vía IFTTT.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// SISTEMA DE SEGURIDAD CON ESP32-CAM
// ============================================
// PIR: GPIO13
// LED: GPIO4
// Buzzer: GPIO15
// IFTTT Webhook para email

#include "esp_camera.h"
#include <WiFi.h>
#include <HTTPClient.h>

// --- CONFIGURA TUS DATOS ---
const char* ssid = "TU_WIFI";
const char* password = "TU_PASSWORD";
const char* iftttKey = "TU_IFTTT_WEBHOOK_KEY";
const char* iftttEvent = "movimiento_detectado";

// Pines
const int pinPIR = 13;
const int pinLED = 4;
const int pinBuzzer = 15;

// Configuración cámara AI Thinker
#define PWDN_GPIO_NUM     32
#define RESET_GPIO_NUM    -1
#define XCLK_GPIO_NUM      0
#define SIOD_GPIO_NUM     26
#define SIOC_GPIO_NUM     27
#define Y9_GPIO_NUM       35
#define Y8_GPIO_NUM       34
#define Y7_GPIO_NUM       39
#define Y6_GPIO_NUM       36
#define Y5_GPIO_NUM       21
#define Y4_GPIO_NUM       19
#define Y3_GPIO_NUM       18
#define Y2_GPIO_NUM        5
#define VSYNC_GPIO_NUM    25
#define HREF_GPIO_NUM     23
#define PCLK_GPIO_NUM     22

void iniciarCamara() {
  camera_config_t config;
  config.ledc_channel = LEDC_CHANNEL_0;
  config.ledc_timer = LEDC_TIMER_0;
  config.pin_d0 = Y2_GPIO_NUM;
  config.pin_d1 = Y3_GPIO_NUM;
  config.pin_d2 = Y4_GPIO_NUM;
  config.pin_d3 = Y5_GPIO_NUM;
  config.pin_d4 = Y6_GPIO_NUM;
  config.pin_d5 = Y7_GPIO_NUM;
  config.pin_d6 = Y8_GPIO_NUM;
  config.pin_d7 = Y9_GPIO_NUM;
  config.pin_xclk = XCLK_GPIO_NUM;
  config.pin_pclk = PCLK_GPIO_NUM;
  config.pin_vsync = VSYNC_GPIO_NUM;
  config.pin_href = HREF_GPIO_NUM;
  config.pin_sscb_sda = SIOD_GPIO_NUM;
  config.pin_sscb_scl = SIOC_GPIO_NUM;
  config.pin_pwdn = PWDN_GPIO_NUM;
  config.pin_reset = RESET_GPIO_NUM;
  config.xclk_freq_hz = 20000000;
  config.pixel_format = PIXFORMAT_JPEG;
  config.frame_size = FRAMESIZE_SVGA;  // 800x600
  config.jpeg_quality = 10;
  config.fb_count = 1;
  
  esp_camera_init(&config);
}

void enviarAlerta() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    String url = "https://maker.ifttt.com/trigger/";
    url += iftttEvent;
    url += "/with/key/";
    url += iftttKey;
    
    http.begin(url);
    http.addHeader("Content-Type", "application/json");
    
    String payload = "{\\"value1\\":\\"Movimiento detectado!\\"}";
    int httpCode = http.POST(payload);
    
    if (httpCode > 0) {
      Serial.println("Alerta enviada por email");
    }
    http.end();
  }
}

void setup() {
  Serial.begin(115200);
  pinMode(pinPIR, INPUT);
  pinMode(pinLED, OUTPUT);
  pinMode(pinBuzzer, OUTPUT);
  
  iniciarCamara();
  
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\\nWiFi conectado!");
  Serial.println("Sistema de seguridad activo.");
}

void loop() {
  if (digitalRead(pinPIR) == HIGH) {
    Serial.println("¡Movimiento detectado!");
    digitalWrite(pinLED, HIGH);
    tone(pinBuzzer, 1000, 500);
    
    // Tomar foto
    camera_fb_t *fb = esp_camera_fb_get();
    if (fb) {
      Serial.print("Foto tomada: ");
      Serial.print(fb->len);
      Serial.println(" bytes");
      
      // Aquí podrías guardar en SD o enviar por email
      esp_camera_fb_return(fb);
    }
    
    // Enviar alerta
    enviarAlerta();
    
    delay(10000);  // Esperar 10s antes de otra detección
    digitalWrite(pinLED, LOW);
  }
  
  delay(100);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T3 - P6: Drone terrestre 4WD con control por ultrasonido
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu01-t3-p6',
      titulo: 'Drone terrestre 4WD con control por ultrasonido',
      trimestre: 3, unidad: 3, codigoCurricular: 'R.1.3.2',
      tiempoMin: 45, presupuestoEstimado: '$20',
      objetivo: 'Construir un robot 4WD (4 ruedas motrices) que evite obstáculos de forma autónoma usando 3 sensores ultrasónicos.',

      introduccion: `Los robots exploradores de Marte usan tracción en las 4 ruedas para terrenos difíciles. Hoy construirás un robot 4WD que navega solo esquivando obstáculos con 3 sensores ultrasónicos (frente, izquierda, derecha).`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El rover Perseverance de la NASA tiene 6 ruedas motrices y usa sensores de navegación para evitar obstáculos autónomamente en Marte.' },
      paraQueSirve: `• Aprender tracción 4WD y torque.\n• Implementar navegación autónoma multi-sensor.\n• Construir robots todo-terreno.`,
      desarrollo: {
        subtemas: [
          { titulo: '6.1 Tracción 4WD', contenido: '<p>4 ruedas motrices dan mayor tracción y torque. Ideal para terrenos irregulares. Requiere driver de motores potente.</p>' },
          { titulo: '6.2 Triple sensor ultrasónico', contenido: '<p>3 HC-SR04 cubren 180°: frente (0°), izquierda (-45°), derecha (+45°). El robot decide girar hacia el lado con más espacio.</p>' },
          { titulo: '6.3 Algoritmo de navegación', contenido: '<p>Si frente libre: avanza. Si obstáculo frente: para, mide izq y der, gira hacia el lado con más espacio. Si ambos bloqueados: retrocede y gira.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: '4 ruedas motrices', explicacion: 'Mayor tracción.' },
        { titulo: 'Triple sensor', explicacion: 'Cobertura 180°.' },
        { titulo: 'Navegación autónoma', explicacion: 'Decide solo.' },
        { titulo: 'Todo-terreno', explicacion: 'Supera obstáculos pequeños.' },
        { titulo: 'Robusto', explicacion: 'Chasis resistente.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Mayor tracción', explicacion: '4 ruedas vs 2.' }, { titulo: 'Cobertura amplia', explicacion: '3 sensores ven más.' }],
        desventajas: [{ titulo: 'Más consumo', explicacion: '4 motores gastan más batería.' }, { titulo: 'Más complejo', explicacion: 'Más cableado y código.' }]
      },
      cuadroComparativo: {
        titulo: 'Configuraciones de robots móviles',
        columnas: ['Tipo', 'Ruedas', 'Sensores', 'Uso'],
        filas: [['2WD básico', '2 motrices + 1 loca', '1 frontal', 'Aprendizaje'], ['4WD (tuyo)', '4 motrices', '3 (180°)', 'Todo-terreno'], ['6WD rover', '6 motrices', '5 (360°)', 'Exploración'], ['Orugas', '2 orugas', 'Múltiples', 'Militar']]
      },
      videos: [{ titulo: 'Robot 4WD con Ultrasonido', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '19:10' }],

      materiales: ['1 Arduino Mega', '3 sensores HC-SR04', '4 motores DC con reductora', '4 ruedas', '1 chasis 4WD', '1 driver L298N doble', '1 batería LiPo 11.1V', 'Cables jumper', 'Soportes para sensores', 'Cable USB', 'Tornillos M3'],
      diseno: 'assets/img/robotica/bgu-01/p6-drone-terrestre-4wd.png',
      vistaDocente: {
        preparacion: ['Armar robot 4WD modelo', 'Probar 3 sensores simultáneos', 'Preparar pista con obstáculos', 'Tener kits', 'Imprimir diagrama'],
        pasos: ['Video de rover marciano', 'Explicar 4WD y torque', 'Montar chasis y 4 motores', 'Conectar L298N doble', 'Montar 3 sensores', 'Programar navegación', 'Prueba en pista', 'Competencia de obstáculos'],
        erroresComunes: ['Motores no giran: verificar alimentación 11.1V', 'Sensores interfieren: separar lecturas 50ms', 'Robot gira en círculos: calibrar motores', 'Batería se agota rápido: usar LiPo 1300mAh+', 'L298N se calienta: agregar disipador'],
        evaluacion: 'Rúbrica (5 pts): esquiva obstáculos (3), usa 3 sensores (1), explica 4WD (1).'
      },
      vistaEstudiante: {
        tema: 'Drone terrestre 4WD: robot todo-terreno autónomo.',
        diseno: 'assets/img/robotica/bgu-01/p6-drone-terrestre-4wd.png',
        materiales: ['Arduino Mega', '3 HC-SR04', '4 motores', 'L298N doble', 'LiPo 11.1V'],
        pasos: ['Arma el chasis 4WD', 'Monta los 3 sensores (frente, izq, der)', 'Conecta el L298N doble', 'Conecta la batería LiPo', 'Carga el código de navegación', 'Prueba en pista con obstáculos'],
        mision: 'Tu robot debe recorrer una pista con 5 obstáculos sin chocar ninguno.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu01-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$20', tiempoEstimado: '55 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Mega 2560', '3 sensores ultrasónicos HC-SR04', '4 motores DC con reductora 1:48', '4 ruedas 65mm', '1 chasis 4WD de acrílico', '1 driver L298N doble (4 motores)', '1 batería LiPo 11.1V 1300mAh', '1 cargador LiPo', '30 cables jumper', '3 soportes para sensores', 'Cable USB', 'Tornillos M3'],
          herramientas: ['Arduino IDE', 'Destornillador', 'Multímetro', 'Pista con obstáculos', 'Cronómetro']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Arma el chasis 4WD', descripcion: 'Monta los 4 motores en las esquinas del chasis. Instala las ruedas. Agrega la rueda loca central si es necesario.', icono: '🛠️', tipoAccion: 'pegar', componentes: ['Chasis', '4 motores', 'Ruedas'], detalle: 'Alinea los motores perfectamente para que el robot vaya recto.' },
          { numero: 2, titulo: 'Conecta el L298N doble', descripcion: 'L298N tiene 2 canales. Canal A: motores 1 y 2 (izquierda). Canal B: motores 3 y 4 (derecha). IN1-IN4 a pines 5,6,7,8. ENA/ENB a pines PWM 9,10.', icono: '🔌', tipoAccion: 'conectar', componentes: ['L298N', '4 motores'], detalle: 'El L298N doble controla 4 motores independientes. Conecta batería 11.1V a VMOT.' },
          { numero: 3, titulo: 'Monta el sensor frontal', descripcion: 'Fija el HC-SR04 #1 en el frente del robot, a 10cm del piso, apuntando hacia adelante.', icono: '👁️', tipoAccion: 'pegar', componentes: ['HC-SR04 frontal'], detalle: 'El sensor frontal detecta obstáculos directos. Trig→pin 9, Echo→pin 10.' },
          { numero: 4, titulo: 'Monta los sensores laterales', descripcion: 'Fija HC-SR04 #2 a 45° izquierda y #3 a 45° derecha, en las esquinas frontales.', icono: '👀', tipoAccion: 'pegar', componentes: ['HC-SR04 izq', 'HC-SR04 der'], detalle: 'Sensores laterales: izq Trig→11/Echo→12, der Trig→13/Echo→A0.' },
          { numero: 5, titulo: 'Conecta la batería LiPo', descripcion: 'Conecta LiPo 11.1V al L298N (VMOT). Conecta GND de batería a GND de Arduino. Usa un switch para encender/apagar.', icono: '🔋', tipoAccion: 'conectar', componentes: ['LiPo', 'L298N', 'Arduino'], detalle: 'Nunca conectes LiPo al revés. Verifica polaridad con multímetro.' },
          { numero: 6, titulo: 'Carga el código de navegación', descripcion: 'Copia el código (abajo). Define distancias de seguridad: frente < 30cm, lados < 20cm.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Distancias'], detalle: 'El código lee los 3 sensores en secuencia (evitar interferencia) y decide dirección.' },
          { numero: 7, titulo: 'Calibra los sensores', descripcion: 'Mide distancias reales con regla. Ajusta los umbrales en el código si las lecturas no coinciden.', icono: '🎯', tipoAccion: 'probar', componentes: ['Sensores', 'Regla'], detalle: 'Los HC-SR04 tienen ±3mm de precisión. Calibra en tu ambiente.' },
          { numero: 8, titulo: 'Prueba en pista de obstáculos', descripcion: 'Coloca 5 obstáculos en la pista. El robot debe esquivarlos todos sin chocar. Cronometra el tiempo.', icono: '🏁', tipoAccion: 'probar', componentes: ['Pista', 'Obstáculos'], detalle: 'Si choca, ajusta las distancias de seguridad o la velocidad de giro.' }
        ],
        guiaMontaje: { titulo: 'Consejos para navegación robusta', pasos: ['Separa las lecturas de sensores 50ms para evitar interferencia.', 'Usa baterías LiPo con alta tasa de descarga (20C+).', 'Agrega disipadores de calor al L298N.', 'Calibra los motores para que giren a la misma velocidad.', 'Usa ruedas de silicona para máxima tracción.'] },
        sugerencias: 'Agrega un cuarto sensor ultrasónico trasero para retroceder con seguridad. Implementa un giroscopio MPU6050 para mantener dirección recta. Usa un módulo GPS para navegación por waypoints en exteriores.',
        codigoArduino: {
          titulo: 'Código del Robot 4WD con Triple Ultrasónico',
          descripcion: 'Navegación autónoma esquivando obstáculos con 3 sensores.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ROBOT 4WD CON TRIPLE SENSOR ULTRASÓNICO
// ============================================
// Sensores: frontal(9,10), izq(11,12), der(13,A0)
// L298N: IN1=5, IN2=6, IN3=7, IN4=8, ENA=9, ENB=10

const int trigF = 9, echoF = 10;
const int trigI = 11, echoI = 12;
const int trigD = 13, echoD = A0;

const int IN1 = 5, IN2 = 6, IN3 = 7, IN4 = 8;
const int ENA = 9, ENB = 10;

const int DIST_SEGURA_F = 30;  // cm
const int DIST_SEGURA_L = 20;  // cm

long leerDistancia(int trig, int echo) {
  digitalWrite(trig, LOW);
  delayMicroseconds(2);
  digitalWrite(trig, HIGH);
  delayMicroseconds(10);
  digitalWrite(trig, LOW);
  return pulseIn(echo, HIGH) / 58.0;
}

void motores(int vIzq, int vDer) {
  vIzq = constrain(vIzq, -255, 255);
  vDer = constrain(vDer, -255, 255);
  
  digitalWrite(IN1, vIzq > 0 ? HIGH : LOW);
  digitalWrite(IN2, vIzq < 0 ? HIGH : LOW);
  digitalWrite(IN3, vDer > 0 ? HIGH : LOW);
  digitalWrite(IN4, vDer < 0 ? HIGH : LOW);
  
  analogWrite(ENA, abs(vIzq));
  analogWrite(ENB, abs(vDer));
}

void avanzar(int vel) { motores(vel, vel); }
void retroceder(int vel) { motores(-vel, -vel); }
void girarIzq(int vel) { motores(-vel, vel); }
void girarDer(int vel) { motores(vel, -vel); }
void detener() { motores(0, 0); }

void setup() {
  pinMode(trigF, OUTPUT); pinMode(echoF, INPUT);
  pinMode(trigI, OUTPUT); pinMode(echoI, INPUT);
  pinMode(trigD, OUTPUT); pinMode(echoD, INPUT);
  
  pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  pinMode(ENA, OUTPUT); pinMode(ENB, OUTPUT);
  
  Serial.begin(9600);
  Serial.println("Robot 4WD iniciado.");
  delay(2000);
}

void loop() {
  // Leer 3 sensores con delay para evitar interferencia
  long distF = leerDistancia(trigF, echoF);
  delay(50);
  long distI = leerDistancia(trigI, echoI);
  delay(50);
  long distD = leerDistancia(trigD, echoD);
  
  Serial.print("F:"); Serial.print(distF);
  Serial.print(" I:"); Serial.print(distI);
  Serial.print(" D:"); Serial.println(distD);
  
  // Decisión de navegación
  if (distF > DIST_SEGURA_F) {
    // Frente libre: avanzar
    avanzar(180);
  } else if (distI > distD) {
    // Izquierda más libre: girar izquierda
    girarIzq(150);
    delay(500);
  } else if (distD > DIST_SEGURA_L) {
    // Derecha más libre: girar derecha
    girarDer(150);
    delay(500);
  } else {
    // Ambos lados bloqueados: retroceder y girar
    retroceder(150);
    delay(800);
    girarIzq(150);
    delay(600);
  }
  
  delay(100);
}`
        }
      }
    }
  ]
};

if (typeof window !== 'undefined') window.ROBOTICA_BGU_01 = robotica_bgu_01;