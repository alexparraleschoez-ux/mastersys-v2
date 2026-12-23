// ============================================================
// 🤖 ROBÓTICA — 10mo EGB (bas-10) — Formato MIXTO REALIZABLE
// Robótica avanzada: visión artificial, cinemática inversa,
// navegación autónoma, estabilización PID, redes mesh, sumo
// Materiales accesibles - Presupuesto < $20 - Edad: 15-16 años
// CON CÓDIGOS ARDUINO/ESP32 INTEGRADOS
// ============================================================

export const robotica_bas_10 = {
  nivel: 'bas-10',
  modulo: 'robotica',
  etiqueta: '10mo EGB',
  proyectos: [

    // ═══════════════════════════════════════════════════════
    // T1 - P1: Robot navegante con waypoints
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas10-t1-p1',
      titulo: 'Robot navegante con waypoints y brújula digital',
      trimestre: 1, unidad: 1, codigoCurricular: 'R.10.1.1',
      tiempoMin: 45, presupuestoEstimado: '$20',
      objetivo: 'Construir un robot autónomo que navegue entre puntos (waypoints) usando un magnetómetro HMC5883L como brújula digital y odometría por encoders.',

      introduccion: `Los robots de reparto y los vehículos autónomos navegan siguiendo rutas de puntos definidos. Necesitan saber hacia dónde apuntan (brújula) y cuánto avanzaron (odometría). Hoy construirás un robot que visita waypoints en orden y regresa al inicio.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los rovers de Marte navegan con odometría visual: comparan fotos sucesivas para calcular cuánto se movieron, porque Marte no tiene campo magnético global utilizable.' },
      paraQueSirve: `• Aprender navegación autónoma por waypoints.\n• Usar magnetómetros para obtener rumbo.\n• Aplicar trigonometría en robótica real.`,
      desarrollo: {
        subtemas: [
          { titulo: '1.1 Magnetómetro HMC5883L', contenido: '<p>Mide el campo magnético terrestre en 3 ejes. Con <code>atan2(Y, X)</code> obtenemos el rumbo en grados (0-360°). Se conecta por I2C (SDA/SCL).</p>' },
          { titulo: '1.2 Odometría por encoders', contenido: '<p>Un encoder cuenta pulsos por vuelta de rueda. Conociendo el diámetro, calculamos distancia: <code>distancia = pulsos × (π × diámetro / pulsosPorVuelta)</code>.</p>' },
          { titulo: '1.3 Navegación por waypoints', contenido: '<p>Cada waypoint tiene rumbo y distancia. El robot gira hasta el rumbo objetivo (control P), avanza la distancia, y pasa al siguiente punto.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Navegación autónoma', explicacion: 'Visita puntos sin control remoto.' },
        { titulo: 'Brújula digital', explicacion: 'Rumbo absoluto respecto al norte.' },
        { titulo: 'Odometría', explicacion: 'Mide distancia recorrida.' },
        { titulo: 'Ruta programable', explicacion: 'Waypoints editables en código.' },
        { titulo: 'Retorno al inicio', explicacion: 'Cierra el circuito.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Rumbo absoluto', explicacion: 'No acumula error de giro.' }, { titulo: 'Ruta repetible', explicacion: 'Misma ruta cada vez.' }],
        desventajas: [{ titulo: 'Interferencia magnética', explicacion: 'Motores y metal desvían la brújula.' }, { titulo: 'Deriva de odometría', explicacion: 'Las ruedas patinan y acumulan error.' }]
      },
      cuadroComparativo: {
        titulo: 'Métodos de navegación',
        columnas: ['Método', 'Precisión', 'Costo', 'Uso'],
        filas: [['Brújula + encoder', '±10 cm', '$20', 'Educativo'], ['GPS', '±3 m', '$15', 'Exterior'], ['LIDAR SLAM', '±2 cm', '$100+', 'Industrial'], ['Visión', '±5 cm', '$25', 'Interior']]
      },
      videos: [{ titulo: 'Navegación por Waypoints', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '13:20' }],

      materiales: ['1 Arduino Uno', '1 magnetómetro HMC5883L (GY-271)', '2 encoders de rueda', '2 motores DC con reductora', '2 ruedas', '1 rueda loca', '1 driver L298N', '1 chasis', '1 batería 7.4V', '20 cables jumper', 'Cable USB', 'Cinta métrica'],
      diseno: 'assets/img/robotica/bas-10/p1-robot-waypoints.png',
      vistaDocente: {
        preparacion: ['Calibrar magnetómetro lejos de metal', 'Probar robot modelo con ruta de 4 puntos', 'Marcar waypoints en el piso con cinta', 'Instalar librería HMC5883L', 'Tener kits completos'],
        pasos: ['Video de robot de reparto', 'Explicar magnetómetro y atan2', 'Montar chasis y encoders', 'Conectar HMC5883L por I2C', 'Calibrar brújula', 'Programar waypoints', 'Prueba de ruta', 'Competencia de precisión'],
        erroresComunes: ['Brújula desviada: alejar de motores y metal', 'Encoder no cuenta: revisar pin de interrupción', 'Robot no gira al rumbo: verificar signo del error', 'Distancia incorrecta: medir diámetro real de rueda', 'I2C no responde: escanear dirección (0x1E)'],
        evaluacion: 'Rúbrica (5 pts): visita 4 waypoints (3), error < 20 cm (1), explica navegación (1).'
      },
      vistaEstudiante: {
        tema: 'Robot navegante: mi robot visita puntos y regresa solo.',
        diseno: 'assets/img/robotica/bas-10/p1-robot-waypoints.png',
        materiales: ['Arduino', 'HMC5883L', '2 encoders', '2 motores', 'L298N', 'Chasis'],
        pasos: ['Arma el chasis con encoders', 'Conecta el magnetómetro por I2C', 'Calibra la brújula', 'Carga el código de waypoints', 'Define tu ruta', 'Prueba y mide el error'],
        mision: 'Tu robot debe recorrer un cuadrado de 1 m por lado y volver al inicio con error menor a 20 cm.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas10-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$20', tiempoEstimado: '45 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '1 magnetómetro HMC5883L (GY-271)', '2 encoders de rueda (disco + sensor)', '2 motores DC con reductora', '2 ruedas (diámetro 65 mm)', '1 rueda loca', '1 driver L298N', '1 chasis 15x10 cm', '1 batería LiPo 7.4V', '20 cables jumper', 'Cable USB', 'Cinta métrica y cinta de marcar'],
          herramientas: ['Arduino IDE', 'Librería HMC5883L (Adafruit o similar)', 'Destornillador', 'Transportador (para verificar rumbo)']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Arma el chasis con encoders', descripcion: 'Monta los 2 motores en los lados, la rueda loca al frente, y un disco encoder en cada eje de rueda.', icono: '🛠️', tipoAccion: 'pegar', componentes: ['Motores', 'Encoders', 'Chasis'], detalle: 'El disco encoder debe girar solidario con la rueda, sin rozar el sensor.' },
          { numero: 2, titulo: 'Conecta los encoders', descripcion: 'Encoder izquierdo → pin 2 (INT0), encoder derecho → pin 3 (INT1). VCC → 5V, GND → GND.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Encoders', 'Pines 2 y 3'], detalle: 'Los pines 2 y 3 tienen interrupciones externas, ideales para contar pulsos sin perder ninguno.' },
          { numero: 3, titulo: 'Conecta el magnetómetro', descripcion: 'HMC5883L: VCC → 3.3V, GND → GND, SDA → A4, SCL → A5. Móntalo en un mástil de 10 cm sobre los motores.', icono: '🧭', tipoAccion: 'conectar', componentes: ['HMC5883L', 'I2C A4/A5'], detalle: 'Alejar el magnetómetro de los motores es crítico: el campo de los imanes desvía la lectura.' },
          { numero: 4, titulo: 'Conecta el driver de motores', descripcion: 'L298N: IN1 → 5, IN2 → 6, IN3 → 9, IN4 → 10 (pines PWM). Motores a OUT1-OUT4. Batería a 12V del L298N, GND común.', icono: '⚡', tipoAccion: 'conectar', componentes: ['L298N', 'Motores', 'Batería'], detalle: 'Usa pines PWM para controlar velocidad y hacer giros suaves.' },
          { numero: 5, titulo: 'Calibra la brújula', descripcion: 'Sube un código de lectura. Gira el robot 360° sobre su eje y anota el rumbo cada 45°. Verifica que sea lineal.', icono: '🎯', tipoAccion: 'probar', componentes: ['Brújula', 'Transportador'], detalle: 'Si los saltos no son uniformes, hay interferencia: sube más el mástil del magnetómetro.' },
          { numero: 6, titulo: 'Mide la constante de odometría', descripcion: 'Marca 1 m en el piso. Haz que el robot avance y lee los pulsos. Calcula cm por pulso.', icono: '📏', tipoAccion: 'probar', componentes: ['Encoders', 'Cinta métrica'], detalle: 'cmPorPulso = 100 / pulsosEn1Metro. Anota este valor para el código.' },
          { numero: 7, titulo: 'Carga el código de navegación', descripcion: 'Copia el código (abajo). Ajusta cmPorPulso y la lista de waypoints (rumbo, distancia).', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Waypoints'], detalle: 'Ruta de ejemplo: cuadrado de 1 m (0°, 90°, 180°, 270°).' },
          { numero: 8, titulo: 'Prueba la ruta completa', descripcion: 'Coloca el robot en el punto de inicio. Debe recorrer el cuadrado y volver. Mide el error final.', icono: '🤖', tipoAccion: 'probar', componentes: ['Robot', 'Pista'], detalle: 'Si el error es grande, ajusta la constante de odometría o el Kp del rumbo.' }
        ],
        guiaMontaje: { titulo: 'Consejos para navegación precisa', pasos: ['Monta el magnetómetro lo más lejos posible de motores y cables de potencia.', 'Calibra la brújula en el mismo lugar donde harás la prueba.', 'Usa ruedas con buena tracción para evitar patinaje.', 'Reduce la velocidad al girar para mayor precisión de rumbo.', 'Repite la ruta 3 veces y promedia el error.'] },
        sugerencias: 'Agrega un sensor ultrasónico para detenerse ante obstáculos imprevistos, o un módulo GPS para navegación en exteriores. Puedes guardar la ruta en EEPROM para cambiarla sin reprogramar.',
        codigoArduino: {
          titulo: 'Código del Robot Navegante por Waypoints',
          descripcion: 'Navega una ruta de puntos usando brújula y encoders.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ROBOT NAVEGANTE CON WAYPOINTS
// ============================================
// HMC5883L: SDA=A4, SCL=A5 (I2C, dir 0x1E)
// Encoders: izq=2 (INT0), der=3 (INT1)
// L298N: IN1=5, IN2=6, IN3=9, IN4=10

#include <Wire.h>

#define DIR_HMC 0x1E

const int encIzq = 2;
const int encDer = 3;
const int mIzq1 = 5, mIzq2 = 6;
const int mDer1 = 9, mDer2 = 10;

volatile long pulsosIzq = 0;
volatile long pulsosDer = 0;

// Calibración (ajusta con tu medición)
float cmPorPulso = 1.02;
float KpRumbo = 4.0;
int velBase = 140;

// Ruta: {rumbo en grados, distancia en cm}
float waypoints[][2] = {
  {0,   100},
  {90,  100},
  {180, 100},
  {270, 100}
};
const int numWaypoints = 4;

void contarIzq() { pulsosIzq++; }
void contarDer() { pulsosDer++; }

void setup() {
  Serial.begin(9600);
  Wire.begin();
  
  // Iniciar HMC5883L en modo continuo
  Wire.beginTransmission(DIR_HMC);
  Wire.write(0x02);
  Wire.write(0x00);
  Wire.endTransmission();
  
  pinMode(encIzq, INPUT_PULLUP);
  pinMode(encDer, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(encIzq), contarIzq, RISING);
  attachInterrupt(digitalPinToInterrupt(encDer), contarDer, RISING);
  
  pinMode(mIzq1, OUTPUT); pinMode(mIzq2, OUTPUT);
  pinMode(mDer1, OUTPUT); pinMode(mDer2, OUTPUT);
  
  Serial.println("Robot navegante listo.");
  delay(2000);
}

float leerRumbo() {
  Wire.beginTransmission(DIR_HMC);
  Wire.write(0x03);
  Wire.endTransmission();
  Wire.requestFrom(DIR_HMC, 6);
  int16_t x = (Wire.read() << 8) | Wire.read();
  Wire.read(); Wire.read();  // z
  int16_t y = (Wire.read() << 8) | Wire.read();
  
  float rumbo = atan2((float)y, (float)x) * 180.0 / PI;
  if (rumbo < 0) rumbo += 360.0;
  return rumbo;
}

float errorAngular(float objetivo, float actual) {
  float e = objetivo - actual;
  while (e > 180) e -= 360;
  while (e < -180) e += 360;
  return e;
}

void motores(int vIzq, int vDer) {
  vIzq = constrain(vIzq, -255, 255);
  vDer = constrain(vDer, -255, 255);
  analogWrite(mIzq1, vIzq > 0 ? vIzq : 0);
  analogWrite(mIzq2, vIzq < 0 ? -vIzq : 0);
  analogWrite(mDer1, vDer > 0 ? vDer : 0);
  analogWrite(mDer2, vDer < 0 ? -vDer : 0);
}

void girarA(float rumboObjetivo) {
  Serial.print("Girando a rumbo ");
  Serial.println(rumboObjetivo);
  while (true) {
    float e = errorAngular(rumboObjetivo, leerRumbo());
    if (abs(e) < 4) break;
    int giro = constrain(KpRumbo * abs(e), 70, 180);
    if (e > 0) motores(-giro, giro);
    else motores(giro, -giro);
    delay(20);
  }
  motores(0, 0);
  delay(300);
}

void avanzar(float cm, float rumboObjetivo) {
  pulsosIzq = 0; pulsosDer = 0;
  long objetivo = (long)(cm / cmPorPulso);
  Serial.print("Avanzando "); Serial.print(cm); Serial.println(" cm");
  
  while ((pulsosIzq + pulsosDer) / 2 < objetivo) {
    float e = errorAngular(rumboObjetivo, leerRumbo());
    int corr = constrain(KpRumbo * e, -60, 60);
    motores(velBase + corr, velBase - corr);
    delay(20);
  }
  motores(0, 0);
  delay(400);
}

void loop() {
  for (int i = 0; i < numWaypoints; i++) {
    Serial.print("Waypoint "); Serial.println(i + 1);
    girarA(waypoints[i][0]);
    avanzar(waypoints[i][1], waypoints[i][0]);
  }
  Serial.println("Ruta completada. Reiniciando en 10 s.");
  motores(0, 0);
  delay(10000);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T1 - P2: Visión artificial con ESP32-CAM
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas10-t1-p2',
      titulo: 'Visión artificial: detector de color con ESP32-CAM',
      trimestre: 1, unidad: 1, codigoCurricular: 'R.10.1.2',
      tiempoMin: 45, presupuestoEstimado: '$14',
      objetivo: 'Construir un sistema de visión artificial que detecte objetos por color usando una ESP32-CAM, clasificando y contando piezas en tiempo real.',

      introduccion: `Las fábricas usan visión artificial para clasificar productos por color, forma o defectos. Con una ESP32-CAM de $8 puedes procesar imágenes y detectar colores sin computadora: todo ocurre en el chip.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'La ESP32-CAM tiene una cámara OV2640 de 2 MP y procesa imágenes a 240 MHz. Puede detectar colores a 15 cuadros por segundo sin conexión a internet.' },
      paraQueSirve: `• Aprender procesamiento digital de imágenes.\n• Detectar y clasificar objetos por color.\n• Construir un sistema de inspección automatizada.`,
      desarrollo: {
        subtemas: [
          { titulo: '2.1 Espacios de color RGB y HSV', contenido: '<p><strong>RGB</strong> mezcla rojo, verde y azul, pero es sensible a la luz. <strong>HSV</strong> separa tono (H), saturación (S) y valor (V): el tono identifica el color aunque cambie la iluminación.</p>' },
          { titulo: '2.2 Segmentación por umbral', contenido: '<p>Recorremos los píxeles y marcamos los que caen en el rango de tono del color buscado. El conjunto de píxeles marcados forma una "mancha" (blob).</p>' },
          { titulo: '2.3 Centroide y área', contenido: '<p>El centroide (promedio de X e Y de los píxeles marcados) indica dónde está el objeto. El área (cantidad de píxeles) indica su tamaño y filtra el ruido.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Procesamiento local', explicacion: 'Todo en el chip, sin PC.' },
        { titulo: 'Tiempo real', explicacion: '~15 cuadros por segundo.' },
        { titulo: 'Robusto a la luz', explicacion: 'Usa HSV, no RGB.' },
        { titulo: 'Da posición', explicacion: 'Centroide del objeto.' },
        { titulo: 'Muy económico', explicacion: 'ESP32-CAM cuesta $8.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Sin computadora', explicacion: 'Sistema embebido completo.' }, { titulo: 'Bajo costo', explicacion: 'Menos de $15 total.' }],
        desventajas: [{ titulo: 'Resolución limitada', explicacion: 'QQVGA para velocidad.' }, { titulo: 'Requiere buena luz', explicacion: 'Poca luz degrada la detección.' }]
      },
      cuadroComparativo: {
        titulo: 'Plataformas de visión',
        columnas: ['Plataforma', 'FPS', 'Costo', 'Complejidad'],
        filas: [['ESP32-CAM', '15', '$8', 'Media'], ['Raspberry Pi + OpenCV', '30', '$60', 'Alta'], ['Pixy2', '60', '$60', 'Baja'], ['Jetson Nano', '60', '$100', 'Muy alta']]
      },
      videos: [{ titulo: 'Visión con ESP32-CAM', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '14:10' }],

      materiales: ['1 ESP32-CAM (OV2640)', '1 programador FTDI USB-TTL', '1 protoboard', 'Cables jumper', '3 LEDs (rojo, verde, azul)', '3 resistencias 220Ω', '1 buzzer', 'Objetos de colores (tarjetas)', 'Fuente 5V 1A', 'Soporte de cartón para la cámara'],
      diseno: 'assets/img/robotica/bas-10/p2-vision-esp32cam.png',
      vistaDocente: {
        preparacion: ['Instalar soporte ESP32 en Arduino IDE', 'Probar detección con tarjetas de colores', 'Preparar iluminación uniforme', 'Tener programadores FTDI', 'Imprimir tabla de rangos HSV'],
        pasos: ['Video de inspección industrial', 'Explicar RGB vs HSV', 'Conectar ESP32-CAM al FTDI', 'Cargar código de detección', 'Calibrar rangos de color', 'Probar con tarjetas', 'Competencia de clasificación'],
        erroresComunes: ['No sube el código: GPIO0 a GND para modo flash', 'Imagen oscura: aumentar exposición', 'Detecta mal: recalibrar rangos HSV', 'Reinicia solo: fuente insuficiente (usar 5V 1A)', 'FTDI no reconocido: instalar driver CH340/CP2102'],
        evaluacion: 'Rúbrica (5 pts): detecta 3 colores (3), da centroide (1), explica HSV (1).'
      },
      vistaEstudiante: {
        tema: 'Visión artificial: mi cámara detecta y clasifica colores.',
        diseno: 'assets/img/robotica/bas-10/p2-vision-esp32cam.png',
        materiales: ['ESP32-CAM', 'FTDI', 'LEDs', 'Tarjetas de colores'],
        pasos: ['Conecta la ESP32-CAM al FTDI', 'Carga el código de visión', 'Calibra los rangos HSV', 'Muestra una tarjeta roja', 'Observa el LED y el centroide', 'Prueba otros colores'],
        mision: 'Tu sistema debe distinguir rojo, verde y azul con más del 90% de acierto y reportar la posición del objeto.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas10-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$14', tiempoEstimado: '40 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 ESP32-CAM con OV2640', '1 programador FTDI USB-TTL (5V)', '1 protoboard', '12 cables jumper', '3 LEDs (rojo, verde, azul)', '3 resistencias 220Ω', '1 buzzer activo', 'Tarjetas de cartulina roja, verde y azul', 'Fuente 5V 1A', 'Soporte de cartón para cámara'],
          herramientas: ['Arduino IDE con soporte ESP32', 'Driver CH340 o CP2102', 'Monitor Serial', 'Lámpara de luz blanca uniforme']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Prepara el modo programación', descripcion: 'Conecta GPIO0 de la ESP32-CAM a GND con un jumper. Esto la pone en modo flash para poder subir código.', icono: '🔧', tipoAccion: 'conectar', componentes: ['GPIO0', 'GND'], detalle: 'Sin este puente, el código no se sube. Debes retirarlo y reiniciar después de programar.' },
          { numero: 2, titulo: 'Conecta el FTDI', descripcion: 'FTDI TX → U0R (GPIO3), FTDI RX → U0T (GPIO1), 5V → 5V, GND → GND.', icono: '🔌', tipoAccion: 'conectar', componentes: ['FTDI', 'ESP32-CAM'], detalle: 'Los pines seriales van cruzados: TX del FTDI al RX de la cámara.' },
          { numero: 3, titulo: 'Monta la cámara en el soporte', descripcion: 'Fija la ESP32-CAM en el soporte de cartón apuntando hacia abajo, a 20 cm de la superficie de trabajo.', icono: '📷', tipoAccion: 'pegar', componentes: ['ESP32-CAM', 'Soporte'], detalle: 'La distancia fija facilita la calibración y hace el área del objeto comparable.' },
          { numero: 4, titulo: 'Conecta LEDs indicadores', descripcion: 'LED rojo → GPIO12, verde → GPIO13, azul → GPIO14, cada uno con resistencia de 220Ω a GND. Buzzer → GPIO15.', icono: '💡', tipoAccion: 'conectar', componentes: ['LEDs', 'Buzzer'], detalle: 'GPIO12 debe estar libre al arrancar; si causa problemas de arranque, usa GPIO16.' },
          { numero: 5, titulo: 'Carga el código de visión', descripcion: 'Selecciona placa "AI Thinker ESP32-CAM". Copia el código (abajo) y súbelo. Retira el puente GPIO0-GND y reinicia.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Arduino IDE'], detalle: 'Partition Scheme: "Huge APP". Flash Frequency: 40 MHz.' },
          { numero: 6, titulo: 'Calibra los rangos HSV', descripcion: 'Abre Monitor Serial (115200). Coloca cada tarjeta y anota el tono (H) reportado. Ajusta los rangos en el código.', icono: '🎯', tipoAccion: 'probar', componentes: ['Tarjetas', 'Rangos HSV'], detalle: 'Rojo ≈ 0-15 y 165-180, verde ≈ 45-85, azul ≈ 95-135 (escala 0-180).' },
          { numero: 7, titulo: 'Prueba la clasificación', descripcion: 'Muestra cada tarjeta. El LED del color correspondiente debe encender y el Serial debe reportar centroide y área.', icono: '🧪', tipoAccion: 'probar', componentes: ['Tarjeta', 'LEDs'], detalle: 'Si el área es menor al umbral, se ignora (filtra ruido).' },
          { numero: 8, titulo: 'Mide la tasa de acierto', descripcion: 'Haz 30 pruebas (10 por color). Cuenta aciertos. Debe superar el 90%.', icono: '📊', tipoAccion: 'probar', componentes: ['Registro', 'Aciertos'], detalle: 'Si falla, mejora la iluminación o amplía ligeramente los rangos de saturación.' }
        ],
        guiaMontaje: { titulo: 'Consejos para visión confiable', pasos: ['Usa iluminación blanca uniforme, sin sombras duras.', 'Fija la distancia cámara-objeto (20 cm).', 'Trabaja en resolución QQVGA (160x120) para velocidad.', 'Filtra por área mínima para descartar ruido.', 'Recalibra si cambias la iluminación del aula.'] },
        sugerencias: 'Agrega un servo para desviar objetos según su color (clasificador físico). Puedes enviar los conteos a ThingSpeak por WiFi para llevar estadísticas de producción.',
        codigoArduino: {
          titulo: 'Código del Detector de Color (ESP32-CAM)',
          descripcion: 'Captura imágenes, convierte a HSV y detecta el color dominante con centroide.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// VISIÓN ARTIFICIAL: DETECTOR DE COLOR
// ESP32-CAM (AI Thinker) + OV2640
// ============================================
// LEDs: rojo=12, verde=13, azul=14
// Buzzer=15

#include "esp_camera.h"

// Pines AI Thinker ESP32-CAM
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

const int ledRojo = 12;
const int ledVerde = 13;
const int ledAzul = 14;
const int buzzer = 15;

const int AREA_MINIMA = 120;  // filtra ruido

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
  config.pixel_format = PIXFORMAT_RGB565;
  config.frame_size = FRAMESIZE_QQVGA;  // 160x120
  config.fb_count = 1;
  esp_camera_init(&config);
}

// RGB888 -> HSV (H en 0-180, S y V en 0-255)
void rgbAhsv(int r, int g, int b, int &h, int &s, int &v) {
  int mx = max(r, max(g, b));
  int mn = min(r, min(g, b));
  int d = mx - mn;
  v = mx;
  s = (mx == 0) ? 0 : (255 * d / mx);
  if (d == 0) { h = 0; return; }
  float hh;
  if (mx == r) hh = 60.0 * ((float)(g - b) / d);
  else if (mx == g) hh = 60.0 * (2.0 + (float)(b - r) / d);
  else hh = 60.0 * (4.0 + (float)(r - g) / d);
  if (hh < 0) hh += 360.0;
  h = (int)(hh / 2.0);  // escala 0-180
}

void setup() {
  Serial.begin(115200);
  pinMode(ledRojo, OUTPUT);
  pinMode(ledVerde, OUTPUT);
  pinMode(ledAzul, OUTPUT);
  pinMode(buzzer, OUTPUT);
  iniciarCamara();
  Serial.println("Visión artificial lista.");
}

void loop() {
  camera_fb_t *fb = esp_camera_fb_get();
  if (!fb) { delay(50); return; }
  
  int ancho = fb->width;
  int alto = fb->height;
  uint16_t *pix = (uint16_t *)fb->buf;
  
  long sumaXr = 0, sumaYr = 0, areaR = 0;
  long sumaXv = 0, sumaYv = 0, areaV = 0;
  long sumaXa = 0, sumaYa = 0, areaA = 0;
  
  for (int y = 0; y < alto; y += 2) {
    for (int x = 0; x < ancho; x += 2) {
      uint16_t p = pix[y * ancho + x];
      // RGB565 -> RGB888
      int r = ((p >> 11) & 0x1F) << 3;
      int g = ((p >> 5) & 0x3F) << 2;
      int b = (p & 0x1F) << 3;
      
      int h, s, v;
      rgbAhsv(r, g, b, h, s, v);
      if (s < 70 || v < 60) continue;  // poco saturado u oscuro
      
      if (h < 15 || h > 165) { areaR++; sumaXr += x; sumaYr += y; }
      else if (h >= 45 && h <= 85) { areaV++; sumaXv += x; sumaYv += y; }
      else if (h >= 95 && h <= 135) { areaA++; sumaXa += x; sumaYa += y; }
    }
  }
  esp_camera_fb_return(fb);
  
  digitalWrite(ledRojo, LOW);
  digitalWrite(ledVerde, LOW);
  digitalWrite(ledAzul, LOW);
  noTone(buzzer);
  
  if (areaR > AREA_MINIMA && areaR >= areaV && areaR >= areaA) {
    digitalWrite(ledRojo, HIGH);
    tone(buzzer, 800, 80);
    Serial.print("ROJO  centroide=(");
    Serial.print(sumaXr / areaR); Serial.print(",");
    Serial.print(sumaYr / areaR); Serial.print(") area=");
    Serial.println(areaR);
  } else if (areaV > AREA_MINIMA && areaV >= areaA) {
    digitalWrite(ledVerde, HIGH);
    tone(buzzer, 1000, 80);
    Serial.print("VERDE centroide=(");
    Serial.print(sumaXv / areaV); Serial.print(",");
    Serial.print(sumaYv / areaV); Serial.print(") area=");
    Serial.println(areaV);
  } else if (areaA > AREA_MINIMA) {
    digitalWrite(ledAzul, HIGH);
    tone(buzzer, 1200, 80);
    Serial.print("AZUL  centroide=(");
    Serial.print(sumaXa / areaA); Serial.print(",");
    Serial.print(sumaYa / areaA); Serial.print(") area=");
    Serial.println(areaA);
  }
  
  delay(60);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T2 - P3: Brazo con cinemática inversa
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas10-t2-p3',
      titulo: 'Brazo robótico con cinemática inversa',
      trimestre: 2, unidad: 2, codigoCurricular: 'R.10.2.1',
      tiempoMin: 45, presupuestoEstimado: '$16',
      objetivo: 'Construir un brazo de 2 grados de libertad que alcance cualquier coordenada (X, Y) calculando automáticamente los ángulos de sus articulaciones mediante cinemática inversa.',

      introduccion: `Cuando un robot industrial debe soldar un punto exacto, no le dicen "gira el codo 37°": le dicen "ve a la coordenada (250, 180)". El robot calcula solo los ángulos. Eso es cinemática inversa, y hoy la programarás.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Un brazo de 6 ejes puede tener hasta 8 soluciones de cinemática inversa para el mismo punto. Los robots industriales eligen la que evita obstáculos y consume menos energía.' },
      paraQueSirve: `• Aplicar trigonometría a robótica real.\n• Programar movimiento por coordenadas.\n• Entender el espacio de trabajo de un robot.`,
      desarrollo: {
        subtemas: [
          { titulo: '3.1 Cinemática directa vs inversa', contenido: '<p><strong>Directa:</strong> dados los ángulos, calcula dónde queda la punta. <strong>Inversa:</strong> dado el punto (X, Y), calcula los ángulos necesarios. La inversa es la útil en la práctica.</p>' },
          { titulo: '3.2 Ley de cosenos', contenido: '<p>Para 2 eslabones L1 y L2: <code>cos(q2) = (X² + Y² − L1² − L2²) / (2·L1·L2)</code>. Luego <code>q1 = atan2(Y, X) − atan2(L2·sin(q2), L1 + L2·cos(q2))</code>.</p>' },
          { titulo: '3.3 Espacio de trabajo y límites', contenido: '<p>El brazo solo alcanza puntos entre |L1−L2| y L1+L2 desde la base. Fuera de ese anillo no hay solución: el código debe detectarlo y rechazar el punto.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Movimiento por coordenadas', explicacion: 'Indicas (X, Y), no ángulos.' },
        { titulo: 'Cálculo automático', explicacion: 'Resuelve los ángulos solo.' },
        { titulo: 'Valida alcanzabilidad', explicacion: 'Rechaza puntos imposibles.' },
        { titulo: 'Trayectorias suaves', explicacion: 'Interpola entre puntos.' },
        { titulo: 'Matemática aplicada', explicacion: 'Trigonometría en acción.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Intuitivo', explicacion: 'Piensas en posiciones, no en motores.' }, { titulo: 'Preciso', explicacion: 'Cálculo exacto.' }],
        desventajas: [{ titulo: 'Singularidades', explicacion: 'En el borde del alcance pierde precisión.' }, { titulo: 'Requiere medir bien', explicacion: 'L1 y L2 deben ser exactos.' }]
      },
      cuadroComparativo: {
        titulo: 'Control de brazo',
        columnas: ['Método', 'Entrada', 'Dificultad', 'Uso'],
        filas: [['Manual (potenciómetro)', 'Ángulo', 'Baja', 'Aprendizaje'], ['Cinemática inversa', 'Coordenada', 'Media', 'Industrial'], ['Enseñanza por puntos', 'Poses grabadas', 'Baja', 'Producción'], ['Planificación de ruta', 'Trayectoria', 'Alta', 'Avanzado']]
      },
      videos: [{ titulo: 'Cinemática Inversa Explicada', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '15:30' }],

      materiales: ['1 Arduino Uno', '2 servomotores MG996R (o SG90 para cargas ligeras)', '2 eslabones de acrílico/cartón rígido (12 cm y 10 cm)', '1 base firme', 'Tornillos M3 y tuercas', '1 potenciómetro 10kΩ (modo manual)', 'Fuente 5V 3A', 'Protoboard', 'Cables jumper', 'Cable USB', 'Regla y transportador'],
      diseno: 'assets/img/robotica/bas-10/p3-brazo-cinematica.png',
      vistaDocente: {
        preparacion: ['Armar brazo modelo y medir L1 y L2 con regla', 'Probar cinemática inversa con puntos conocidos', 'Dibujar el anillo de alcance en cartulina', 'Tener fuente 5V 3A', 'Imprimir fórmulas'],
        pasos: ['Video de robot soldando', 'Explicar directa vs inversa', 'Armar eslabones y medir', 'Montar servos', 'Dibujar espacio de trabajo', 'Cargar código', 'Verificar puntos con regla', 'Reto de trayectoria'],
        erroresComunes: ['No alcanza el punto: fuera del anillo de alcance', 'Ángulos erróneos: L1/L2 mal medidos', 'Servo tiembla: fuente insuficiente', 'Punta no coincide: offset de montaje del servo', 'NaN en el cálculo: acos fuera de [-1,1]'],
        evaluacion: 'Rúbrica (5 pts): alcanza 5 puntos con error < 1 cm (3), rechaza puntos imposibles (1), explica la fórmula (1).'
      },
      vistaEstudiante: {
        tema: 'Cinemática inversa: le digo una coordenada y mi brazo va.',
        diseno: 'assets/img/robotica/bas-10/p3-brazo-cinematica.png',
        materiales: ['Arduino', '2 servos', '2 eslabones', 'Base', 'Fuente 5V'],
        pasos: ['Arma los 2 eslabones y mide L1 y L2', 'Monta los servos en base y codo', 'Carga el código con tus medidas', 'Envía coordenadas por Monitor Serial', 'Verifica con regla', 'Dibuja una figura con trayectorias'],
        mision: 'Tu brazo debe dibujar un cuadrado de 6 cm enviando solo las 4 coordenadas de las esquinas.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas10-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$16', tiempoEstimado: '45 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '2 servomotores MG996R', '1 eslabón de 12 cm (acrílico 3 mm o cartón triple)', '1 eslabón de 10 cm', '1 base rígida de 15x15 cm', 'Tornillos M3 + tuercas', '1 potenciómetro 10kΩ', 'Fuente 5V 3A', '1 protoboard', '12 cables jumper', 'Cable USB', 'Regla, transportador, lápiz'],
          herramientas: ['Arduino IDE', 'Librería Servo', 'Destornillador', 'Silicón o pegamento rígido']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Fabrica y mide los eslabones', descripcion: 'Corta dos tiras rígidas. Mide la distancia entre centros de agujero: L1 = 12 cm (hombro-codo), L2 = 10 cm (codo-punta).', icono: '📏', tipoAccion: 'cortar', componentes: ['Eslabones', 'Regla'], detalle: 'La medida debe ser entre ejes de giro, no el largo total de la pieza. Un error de 2 mm arruina la precisión.' },
          { numero: 2, titulo: 'Monta el servo del hombro', descripcion: 'Fija el servo 1 en la base con tornillos. Su eje será el origen (0,0) del sistema de coordenadas.', icono: '🔩', tipoAccion: 'pegar', componentes: ['Servo 1', 'Base'], detalle: 'La base debe ser pesada o estar fijada a la mesa para no volcarse.' },
          { numero: 3, titulo: 'Monta el servo del codo', descripcion: 'Fija el servo 2 al final del eslabón 1. Une su eje al inicio del eslabón 2.', icono: '💪', tipoAccion: 'pegar', componentes: ['Servo 2', 'Eslabones'], detalle: 'Usa el brazo (horn) del servo como acople rígido al siguiente eslabón.' },
          { numero: 4, titulo: 'Instala la punta marcador', descripcion: 'Coloca un lápiz o punta fina al final del eslabón 2, perpendicular al plano de trabajo.', icono: '✏️', tipoAccion: 'pegar', componentes: ['Punta', 'Eslabón 2'], detalle: 'La punta define el punto final que la cinemática calcula.' },
          { numero: 5, titulo: 'Conecta servos y alimentación', descripcion: 'Señal servo1 → pin 9, servo2 → pin 10. VCC de ambos a fuente 5V externa. GND de la fuente al GND del Arduino.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Servos', 'Fuente', 'GND común'], detalle: 'NUNCA alimentes MG996R desde el pin 5V del Arduino: consumen hasta 2.5 A en pico.' },
          { numero: 6, titulo: 'Determina los offsets de montaje', descripcion: 'Envía q1=90 y q2=90. Observa la posición real. Anota cuántos grados hay que sumar a cada servo para que el modelo coincida.', icono: '🎯', tipoAccion: 'probar', componentes: ['Offsets', 'Transportador'], detalle: 'Los offsets compensan cómo quedó montado el horn del servo.' },
          { numero: 7, titulo: 'Carga el código de cinemática', descripcion: 'Copia el código (abajo). Ajusta L1, L2 y los offsets medidos.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'L1', 'L2'], detalle: 'El código valida alcanzabilidad antes de mover, evitando NaN.' },
          { numero: 8, titulo: 'Verifica y dibuja el cuadrado', descripcion: 'Envía por Serial: "15,8", "21,8", "21,14", "15,14". Mide con regla. Debe dibujar un cuadrado de 6 cm.', icono: '📐', tipoAccion: 'probar', componentes: ['Coordenadas', 'Regla'], detalle: 'Formato de entrada: X,Y en centímetros, Enter para enviar.' }
        ],
        guiaMontaje: { titulo: 'Consejos para precisión milimétrica', pasos: ['Mide L1 y L2 entre ejes de giro con regla metálica.', 'Determina los offsets con transportador antes de operar.', 'Trabaja en el centro del anillo de alcance, lejos de los bordes.', 'Usa fuente de 5V 3A con GND común.', 'Interpola trayectorias en pasos de 2 mm para líneas rectas.'] },
        sugerencias: 'Agrega un tercer servo para levantar el lápiz (eje Z) y dibujar figuras sin líneas de unión. Puedes guardar trayectorias en EEPROM y repetirlas automáticamente.',
        codigoArduino: {
          titulo: 'Código del Brazo con Cinemática Inversa',
          descripcion: 'Recibe coordenadas X,Y por Serial y calcula los ángulos de los 2 servos.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// BRAZO 2 DOF CON CINEMÁTICA INVERSA
// ============================================
// Servo hombro = pin 9, servo codo = pin 10
// Entrada Serial: "X,Y" en centímetros (ej: 15,8)

#include <Servo.h>
#include <math.h>

Servo servoHombro;
Servo servoCodo;

// --- MEDIDAS REALES DE TU BRAZO (cm) ---
const float L1 = 12.0;
const float L2 = 10.0;

// --- OFFSETS DE MONTAJE (grados) ---
const float offsetHombro = 90.0;
const float offsetCodo   = 90.0;

// Límites mecánicos de cada servo
const float minHombro = 0, maxHombro = 180;
const float minCodo = 0, maxCodo = 180;

float q1Actual = 90, q2Actual = 90;

// Cinemática inversa: devuelve true si el punto es alcanzable
bool cinematicaInversa(float x, float y, float &q1, float &q2) {
  float r2 = x * x + y * y;
  float r = sqrt(r2);
  
  // Verificar anillo de alcance
  if (r > (L1 + L2) || r < fabs(L1 - L2)) return false;
  
  float cosQ2 = (r2 - L1 * L1 - L2 * L2) / (2.0 * L1 * L2);
  if (cosQ2 < -1.0 || cosQ2 > 1.0) return false;  // evita NaN
  
  q2 = acos(cosQ2);                       // radianes
  q1 = atan2(y, x) - atan2(L2 * sin(q2), L1 + L2 * cos(q2));
  
  q1 = q1 * 180.0 / PI;
  q2 = q2 * 180.0 / PI;
  return true;
}

void moverSuave(float q1Obj, float q2Obj) {
  // Interpolación en 40 pasos para movimiento suave
  const int pasos = 40;
  float q1Ini = q1Actual, q2Ini = q2Actual;
  for (int i = 1; i <= pasos; i++) {
    float t = (float)i / pasos;
    float a1 = q1Ini + (q1Obj - q1Ini) * t;
    float a2 = q2Ini + (q2Obj - q2Ini) * t;
    servoHombro.write(constrain(a1 + offsetHombro, minHombro, maxHombro));
    servoCodo.write(constrain(a2 + offsetCodo, minCodo, maxCodo));
    delay(15);
  }
  q1Actual = q1Obj;
  q2Actual = q2Obj;
}

void setup() {
  Serial.begin(9600);
  servoHombro.attach(9);
  servoCodo.attach(10);
  moverSuave(90, 90);
  Serial.println("Brazo listo. Envia coordenadas X,Y en cm (ej: 15,8)");
  Serial.print("Alcance: ");
  Serial.print(fabs(L1 - L2)); Serial.print(" a ");
  Serial.print(L1 + L2); Serial.println(" cm");
}

void loop() {
  if (!Serial.available()) return;
  
  String entrada = Serial.readStringUntil('\\n');
  entrada.trim();
  int coma = entrada.indexOf(',');
  if (coma < 0) {
    Serial.println("Formato invalido. Usa X,Y");
    return;
  }
  
  float x = entrada.substring(0, coma).toFloat();
  float y = entrada.substring(coma + 1).toFloat();
  
  float q1, q2;
  if (!cinematicaInversa(x, y, q1, q2)) {
    Serial.print("PUNTO INALCANZABLE: (");
    Serial.print(x); Serial.print(",");
    Serial.print(y); Serial.println(")");
    return;
  }
  
  if (q1 + offsetHombro < minHombro || q1 + offsetHombro > maxHombro ||
      q2 + offsetCodo < minCodo || q2 + offsetCodo > maxCodo) {
    Serial.println("Fuera de limite mecanico del servo.");
    return;
  }
  
  moverSuave(q1, q2);
  
  Serial.print("Objetivo ("); Serial.print(x); Serial.print(",");
  Serial.print(y); Serial.print(") -> q1=");
  Serial.print(q1, 1); Serial.print(" q2=");
  Serial.println(q2, 1);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T2 - P4: Cuadricóptero con estabilización PID
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas10-t2-p4',
      titulo: 'Estabilizador de vuelo con MPU6050 y PID',
      trimestre: 2, unidad: 2, codigoCurricular: 'R.10.2.2',
      tiempoMin: 45, presupuestoEstimado: '$18',
      objetivo: 'Construir una plataforma de 1 eje que se autoestabiliza usando un acelerómetro/giróscopo MPU6050 y control PID, comprendiendo el principio de estabilización de un cuadricóptero.',

      introduccion: `Un dron se cae sin estabilización: necesita corregir su inclinación cientos de veces por segundo. Construiremos una plataforma de un eje que se mantiene horizontal sola, el mismo principio que usa un cuadricóptero en cada uno de sus ejes.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Un controlador de vuelo comercial corre el lazo PID a 1000 Hz (mil veces por segundo). El MPU6050 combina acelerómetro y giróscopo para dar un ángulo estable mediante filtro complementario.' },
      paraQueSirve: `• Entender fusión de sensores (acelerómetro + giróscopo).\n• Implementar control PID de alta frecuencia.\n• Comprender la estabilización de aeronaves.`,
      desarrollo: {
        subtemas: [
          { titulo: '4.1 MPU6050: 6 grados de libertad', contenido: '<p>Mide aceleración en 3 ejes y velocidad angular en 3 ejes. El acelerómetro da ángulo absoluto pero ruidoso; el giróscopo es suave pero deriva.</p>' },
          { titulo: '4.2 Filtro complementario', contenido: '<p>Combina ambos: <code>ángulo = 0.98 × (ángulo + gyro·dt) + 0.02 × ángulo_acel</code>. El 98% confía en el giróscopo a corto plazo y el 2% corrige la deriva con el acelerómetro.</p>' },
          { titulo: '4.3 Lazo PID de estabilización', contenido: '<p>El objetivo es 0° (horizontal). El PID calcula la corrección y ajusta la velocidad de los motores para eliminar la inclinación.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Autoestabilización', explicacion: 'Se mantiene horizontal sola.' },
        { titulo: 'Fusión de sensores', explicacion: 'Filtro complementario.' },
        { titulo: 'Lazo rápido', explicacion: 'Corrección cada 10 ms.' },
        { titulo: 'Reacciona a perturbaciones', explicacion: 'Recupera el nivel al empujarla.' },
        { titulo: 'Base para drones', explicacion: 'Mismo principio, 1 eje.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Seguro', explicacion: 'Un solo eje, sin hélices libres.' }, { titulo: 'Didáctico', explicacion: 'Se ve el PID funcionando.' }],
        desventajas: [{ titulo: 'Requiere ajuste fino', explicacion: 'Kp, Ki, Kd sensibles.' }, { titulo: 'Vibración', explicacion: 'Los motores ensucian la lectura del sensor.' }]
      },
      cuadroComparativo: {
        titulo: 'Métodos de estimación de ángulo',
        columnas: ['Método', 'Ruido', 'Deriva', 'Complejidad'],
        filas: [['Solo acelerómetro', 'Alto', 'Ninguna', 'Baja'], ['Solo giróscopo', 'Bajo', 'Alta', 'Baja'], ['Filtro complementario', 'Bajo', 'Ninguna', 'Media'], ['Kalman', 'Muy bajo', 'Ninguna', 'Alta']]
      },
      videos: [{ titulo: 'PID y MPU6050 para Drones', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '16:45' }],

      materiales: ['1 Arduino Uno', '1 MPU6050 (GY-521)', '2 motores brushless pequeños o 2 motores DC con hélice', '2 hélices de 5 pulgadas', '1 driver L298N o 2 ESC', '1 brazo de balance de 30 cm', '1 eje/pivote central', '1 base firme', 'Batería 7.4V', 'Cables jumper', 'Cable USB', 'Tornillos y contratuerca'],
      diseno: 'assets/img/robotica/bas-10/p4-estabilizador-pid.png',
      vistaDocente: {
        preparacion: ['Armar plataforma modelo y equilibrar el pivote', 'Calibrar offsets del MPU6050', 'Probar PID con Kp bajo primero', 'Asegurar hélices protegidas', 'Imprimir diagrama y guía de ajuste'],
        pasos: ['Video de dron estabilizándose', 'Explicar acelerómetro vs giróscopo', 'Armar brazo y pivote', 'Conectar MPU6050', 'Calibrar offsets', 'Programar filtro y PID', 'Ajustar constantes', 'Prueba de perturbación'],
        erroresComunes: ['Ángulo deriva: falta calibrar offsets', 'Oscila fuerte: Kp muy alto', 'No corrige: signo del PID invertido', 'Lectura ruidosa: separar sensor de motores', 'Motores no arrancan: verificar alimentación'],
        evaluacion: 'Rúbrica (5 pts): se estabiliza sola (3), recupera tras empujón (1), explica filtro complementario (1).'
      },
      vistaEstudiante: {
        tema: 'Estabilizador: mi plataforma se mantiene horizontal sola.',
        diseno: 'assets/img/robotica/bas-10/p4-estabilizador-pid.png',
        materiales: ['Arduino', 'MPU6050', '2 motores', 'Brazo', 'Pivote'],
        pasos: ['Arma el brazo con pivote central', 'Monta el MPU6050 en el centro', 'Calibra los offsets', 'Carga el código PID', 'Ajusta Kp, Ki, Kd', 'Empuja el brazo y observa la recuperación'],
        mision: 'Tu plataforma debe volver a horizontal en menos de 1 segundo después de inclinarla 30°.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas10-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$18', tiempoEstimado: '50 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '1 MPU6050 (GY-521)', '2 motores DC con hélice de 5"', '1 driver L298N', '1 brazo rígido de 30 cm (madera o acrílico)', '1 eje/pivote con rodamiento o tornillo pasante', '1 base firme', '1 batería LiPo 7.4V', '20 cables jumper', 'Cable USB', 'Tornillos, tuercas y arandelas', 'Contrapeso (monedas)'],
          herramientas: ['Arduino IDE', 'Librería MPU6050 (Wire)', 'Destornillador', 'Nivel de burbuja o app de nivel']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Construye el brazo de balance', descripcion: 'Corta un brazo rígido de 30 cm. Perfora el centro exacto y móntalo sobre el pivote de la base para que bascule libremente.', icono: '⚖️', tipoAccion: 'pegar', componentes: ['Brazo', 'Pivote', 'Base'], detalle: 'El pivote debe tener muy poca fricción. Un rodamiento pequeño mejora mucho el resultado.' },
          { numero: 2, titulo: 'Equilibra el brazo', descripcion: 'Sin motores encendidos, el brazo debe quedar horizontal. Agrega contrapeso en el extremo más liviano.', icono: '🎯', tipoAccion: 'probar', componentes: ['Contrapeso'], detalle: 'Un brazo desequilibrado obliga al PID a compensar gravedad constantemente, dificultando el ajuste.' },
          { numero: 3, titulo: 'Monta motores y hélices', descripcion: 'Fija un motor en cada extremo del brazo, con las hélices apuntando hacia arriba. Asegura con tornillos.', icono: '🌀', tipoAccion: 'pegar', componentes: ['Motores', 'Hélices'], detalle: 'Una hélice debe girar en sentido horario y la otra antihorario para que ambos empujes sumen.' },
          { numero: 4, titulo: 'Monta el MPU6050', descripcion: 'Fija el sensor en el centro del brazo, lo más cerca posible del pivote, con el eje X alineado al brazo.', icono: '📐', tipoAccion: 'pegar', componentes: ['MPU6050', 'Centro del brazo'], detalle: 'Cerca del pivote hay menos vibración y aceleración lineal, dando lecturas más limpias.' },
          { numero: 5, titulo: 'Conecta el MPU6050 y el driver', descripcion: 'MPU6050: VCC → 5V, GND → GND, SDA → A4, SCL → A5. L298N: IN1 → 5, IN2 → 6, IN3 → 9, IN4 → 10.', icono: '🔌', tipoAccion: 'conectar', componentes: ['MPU6050', 'L298N'], detalle: 'Cables I2C cortos (< 20 cm) para evitar ruido en la comunicación.' },
          { numero: 6, titulo: 'Calibra los offsets del sensor', descripcion: 'Con el brazo horizontal y quieto, sube un código de lectura cruda. Anota los valores medios de accel y gyro: son tus offsets.', icono: '🔧', tipoAccion: 'probar', componentes: ['Offsets', 'Monitor Serial'], detalle: 'Resta estos offsets en el código principal. Sin calibración el ángulo deriva varios grados por minuto.' },
          { numero: 7, titulo: 'Carga el código de estabilización', descripcion: 'Copia el código (abajo). Empieza con Kp=1.2, Ki=0.02, Kd=0.8. Sube y observa.', icono: '💻', tipoAccion: 'generico', componentes: ['Código PID'], detalle: 'Si el brazo se acelera hacia el lado inclinado, invierte el signo de la corrección.' },
          { numero: 8, titulo: 'Ajusta y prueba perturbación', descripcion: 'Inclina el brazo 30° y suéltalo. Debe volver a horizontal en menos de 1 s. Ajusta Kd si oscila.', icono: '🧪', tipoAccion: 'probar', componentes: ['Kp', 'Ki', 'Kd'], detalle: 'Sube Kp hasta que responda rápido, luego Kd para amortiguar, y Ki mínimo para eliminar error residual.' }
        ],
        guiaMontaje: { titulo: 'Guía de ajuste del PID de vuelo', pasos: ['Equilibra mecánicamente antes de tocar el PID.', 'Empieza con Kp=1.2, Ki=0, Kd=0.', 'Sube Kp hasta que recupere rápido pero oscile levemente.', 'Agrega Kd (0.5-1.5) para amortiguar la oscilación.', 'Agrega Ki muy pequeño (0.01-0.05) solo si queda error fijo.', 'Limita la salida del PID para no saturar los motores.'] },
        sugerencias: 'Extiende a 2 ejes con un cardán y 4 motores para un cuadricóptero real de pruebas. Agrega un receptor RC para control manual con estabilización asistida.',
        codigoArduino: {
          titulo: 'Código del Estabilizador PID (MPU6050)',
          descripcion: 'Filtro complementario + PID para mantener el brazo horizontal.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ESTABILIZADOR 1 EJE CON MPU6050 + PID
// ============================================
// MPU6050: SDA=A4, SCL=A5 (dir 0x68)
// L298N: IN1=5, IN2=6, IN3=9, IN4=10

#include <Wire.h>

#define DIR_MPU 0x68

const int mIzq1 = 5, mIzq2 = 6;
const int mDer1 = 9, mDer2 = 10;

// --- OFFSETS DE CALIBRACIÓN (ajusta los tuyos) ---
float offsetAx = 0, offsetAy = 0, offsetGz = 0;

// --- CONSTANTES PID (ajusta) ---
float Kp = 1.2;
float Ki = 0.02;
float Kd = 0.8;

float angulo = 0;
float setpoint = 0;      // horizontal
float integral = 0;
float errorAnterior = 0;

unsigned long tPrev = 0;
const float dt = 0.01;   // 10 ms = 100 Hz

void escribirMPU(uint8_t reg, uint8_t val) {
  Wire.beginTransmission(DIR_MPU);
  Wire.write(reg);
  Wire.write(val);
  Wire.endTransmission();
}

void leerSensores(float &ax, float &ay, float &az, float &gz) {
  Wire.beginTransmission(DIR_MPU);
  Wire.write(0x3B);
  Wire.endTransmission();
  Wire.requestFrom(DIR_MPU, 14);
  
  int16_t rax = (Wire.read() << 8) | Wire.read();
  int16_t ray = (Wire.read() << 8) | Wire.read();
  int16_t raz = (Wire.read() << 8) | Wire.read();
  Wire.read(); Wire.read();  // temperatura
  Wire.read(); Wire.read();  // gx
  Wire.read(); Wire.read();  // gy
  int16_t rgz = (Wire.read() << 8) | Wire.read();
  
  ax = rax / 16384.0 - offsetAx;
  ay = ray / 16384.0 - offsetAy;
  az = raz / 16384.0;
  gz = rgz / 131.0 - offsetGz;   // grados/segundo
}

void motores(float salida) {
  // salida > 0: subir lado izquierdo; < 0: subir derecho
  int base = 120;
  int vIzq = constrain(base + salida, 0, 255);
  int vDer = constrain(base - salida, 0, 255);
  analogWrite(mIzq1, vIzq);
  analogWrite(mIzq2, 0);
  analogWrite(mDer1, vDer);
  analogWrite(mDer2, 0);
}

void setup() {
  Serial.begin(9600);
  Wire.begin();
  escribirMPU(0x6B, 0x00);  // despertar MPU6050
  escribirMPU(0x1B, 0x00);  // gyro ±250 °/s
  escribirMPU(0x1C, 0x00);  // accel ±2g
  
  pinMode(mIzq1, OUTPUT); pinMode(mIzq2, OUTPUT);
  pinMode(mDer1, OUTPUT); pinMode(mDer2, OUTPUT);
  
  // Ángulo inicial desde acelerómetro
  float ax, ay, az, gz;
  leerSensores(ax, ay, az, gz);
  angulo = atan2(ay, az) * 180.0 / PI;
  
  tPrev = micros();
  Serial.println("Estabilizador iniciado.");
}

void loop() {
  // Lazo a 100 Hz
  while (micros() - tPrev < (unsigned long)(dt * 1000000.0));
  tPrev = micros();
  
  float ax, ay, az, gz;
  leerSensores(ax, ay, az, gz);
  
  // Ángulo por acelerómetro
  float angAcel = atan2(ay, az) * 180.0 / PI;
  
  // Filtro complementario: 98% gyro, 2% accel
  angulo = 0.98 * (angulo + gz * dt) + 0.02 * angAcel;
  
  // PID
  float error = setpoint - angulo;
  integral += error * dt;
  integral = constrain(integral, -50, 50);   // anti-windup
  float derivada = (error - errorAnterior) / dt;
  errorAnterior = error;
  
  float salida = Kp * error + Ki * integral + Kd * derivada;
  salida = constrain(salida, -100, 100);
  
  motores(salida);
  
  static int contador = 0;
  if (++contador >= 20) {
    contador = 0;
    Serial.print("Angulo: "); Serial.print(angulo, 2);
    Serial.print(" | Salida: "); Serial.println(salida, 1);
  }
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T3 - P5: Red mesh de sensores con LoRa
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas10-t3-p5',
      titulo: 'Red mesh de sensores con LoRa',
      trimestre: 3, unidad: 3, codigoCurricular: 'R.10.3.1',
      tiempoMin: 45, presupuestoEstimado: '$20',
      objetivo: 'Construir una red de 3 nodos sensores que se comunican por radio LoRa de largo alcance y reenvían mensajes entre sí (mesh) hasta una estación base.',

      introduccion: `En agricultura y ciudades inteligentes, cientos de sensores se reparten en kilómetros sin WiFi ni cables. LoRa alcanza 2 km con muy poca energía, y en modo mesh cada nodo puede reenviar el mensaje de otro para extender la cobertura.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'LoRa puede transmitir a más de 10 km en campo abierto con solo 20 mW de potencia — menos que un LED. Un nodo puede durar años con una batería de botón.' },
      paraQueSirve: `• Aprender comunicación inalámbrica de largo alcance.\n• Implementar enrutamiento mesh multi-salto.\n• Construir redes de monitoreo distribuido.`,
      desarrollo: {
        subtemas: [
          { titulo: '5.1 LoRa vs WiFi vs Bluetooth', contenido: '<p><strong>LoRa:</strong> 2-10 km, muy bajo consumo, pocos datos. <strong>WiFi:</strong> 50 m, alto consumo, muchos datos. <strong>Bluetooth:</strong> 10 m, consumo medio.</p>' },
          { titulo: '5.2 Topología mesh y saltos', contenido: '<p>En mesh, cada nodo reenvía mensajes que no son para él. Un nodo lejano alcanza la base a través de nodos intermedios. Cada reenvío es un "salto" (hop).</p>' },
          { titulo: '5.3 TTL y control de inundación', contenido: '<p>Para que un mensaje no circule infinitamente, lleva un TTL (time to live) que se decrementa en cada salto. Al llegar a 0, se descarta. Además se recuerda el ID del mensaje para no reenviarlo dos veces.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Largo alcance', explicacion: '2 km urbano, 10 km rural.' },
        { titulo: 'Multi-salto', explicacion: 'Los nodos se reenvían mensajes.' },
        { titulo: 'Bajo consumo', explicacion: 'Años con batería.' },
        { titulo: 'Sin infraestructura', explicacion: 'No necesita router ni internet.' },
        { titulo: 'Escalable', explicacion: 'Agrega nodos sin reconfigurar.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Cobertura amplia', explicacion: 'Kilómetros sin cables.' }, { titulo: 'Tolerante a fallos', explicacion: 'Si un nodo cae, otro reenvía.' }],
        desventajas: [{ titulo: 'Poco ancho de banda', explicacion: 'Solo mensajes cortos.' }, { titulo: 'Latencia', explicacion: 'Cada salto agrega retardo.' }]
      },
      cuadroComparativo: {
        titulo: 'Tecnologías de red para sensores',
        columnas: ['Tecnología', 'Alcance', 'Consumo', 'Datos'],
        filas: [['LoRa', '2-10 km', 'Muy bajo', 'Bytes'], ['WiFi', '50 m', 'Alto', 'Mbps'], ['Bluetooth', '10 m', 'Medio', 'Kbps'], ['Zigbee', '100 m', 'Bajo', 'Kbps']]
      },
      videos: [{ titulo: 'Red Mesh con LoRa', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '17:20' }],

      materiales: ['3 módulos LoRa SX1278 (Ra-02, 433 MHz)', '3 Arduino Pro Mini 3.3V (o Nano con level shifter)', '3 sensores DHT11', '3 adaptadores USB-TTL para programar', 'Antenas de 17 cm (cable)', 'Protoboards', 'Cables jumper', '3 baterías 3.7V', 'Caja para cada nodo'],
      diseno: 'assets/img/robotica/bas-10/p5-red-mesh-lora.png',
      vistaDocente: {
        preparacion: ['Probar 3 nodos con reenvío', 'Verificar nivel lógico 3.3V (SX1278 NO tolera 5V)', 'Soldar antenas de 17 cm', 'Instalar librería LoRa', 'Mapear cobertura del aula/patio'],
        pasos: ['Video de agricultura inteligente', 'Explicar LoRa y mesh', 'Conectar SX1278 (3.3V)', 'Cargar firmware de nodo', 'Probar enlace punto a punto', 'Activar reenvío mesh', 'Prueba de 2 saltos', 'Mapa de cobertura'],
        erroresComunes: ['Módulo quemado: se conectó a 5V', 'No transmite: falta antena', 'SPI mal: verificar NSS/SCK/MISO/MOSI', 'Mensaje infinito: TTL no decrementa', 'Reenvío duplicado: falta tabla de IDs vistos'],
        evaluacion: 'Rúbrica (5 pts): 3 nodos reportan (2), reenvío a 2 saltos (2), explica TTL (1).'
      },
      vistaEstudiante: {
        tema: 'Red mesh: mis sensores se pasan mensajes a kilómetros.',
        diseno: 'assets/img/robotica/bas-10/p5-red-mesh-lora.png',
        materiales: ['3 LoRa SX1278', '3 Arduino 3.3V', '3 DHT11', 'Antenas'],
        pasos: ['Conecta cada SX1278 a 3.3V', 'Carga el firmware con ID único', 'Coloca los nodos separados', 'Observa el reenvío en la base', 'Aléjate hasta perder enlace', 'Verifica que el nodo intermedio reenvíe'],
        mision: 'Tu red debe entregar el dato del nodo más lejano a la base a través de un nodo intermedio (2 saltos).',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas10-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$20', tiempoEstimado: '50 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['3 módulos LoRa SX1278 (Ra-02, 433 MHz)', '3 Arduino Pro Mini 3.3V 8 MHz', '3 sensores DHT11', '3 adaptadores USB-TTL (3.3V)', '3 antenas de cable de 17.3 cm', '3 protoboards', '30 cables jumper', '3 baterías LiPo 3.7V', '3 cajas de cartón'],
          herramientas: ['Arduino IDE', 'Librería LoRa (Sandeep Mistry)', 'Librería DHT', 'Soldador (para antenas)', 'Multímetro']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Verifica el nivel lógico', descripcion: 'Confirma con multímetro que tu Arduino Pro Mini es de 3.3V. El SX1278 se daña con 5V.', icono: '⚠️', tipoAccion: 'probar', componentes: ['Pro Mini', 'Multímetro'], detalle: 'Si usas Arduino Nano de 5V, necesitas un level shifter en las 6 líneas SPI.' },
          { numero: 2, titulo: 'Suelda las antenas', descripcion: 'Suelda un cable rígido de 17.3 cm al pad ANT de cada módulo. Esa es la longitud de onda/4 para 433 MHz.', icono: '📡', tipoAccion: 'pegar', componentes: ['Antena', 'SX1278'], detalle: 'Sin antena el alcance cae a pocos metros y puedes dañar el amplificador de salida.' },
          { numero: 3, titulo: 'Conecta el SX1278 por SPI', descripcion: 'NSS → D10, SCK → D13, MOSI → D11, MISO → D12, RST → D9, DIO0 → D2, 3.3V → VCC, GND → GND.', icono: '🔌', tipoAccion: 'conectar', componentes: ['SX1278', 'SPI'], detalle: 'Cables cortos y firmes: SPI es sensible a conexiones flojas.' },
          { numero: 4, titulo: 'Conecta el sensor DHT11', descripcion: 'DHT11: VCC → 3.3V, DATA → D4, GND → GND. Resistencia de 10kΩ entre VCC y DATA.', icono: '🌡️', tipoAccion: 'conectar', componentes: ['DHT11', 'D4'], detalle: 'Cada nodo mide su propio microclima.' },
          { numero: 5, titulo: 'Asigna IDs únicos', descripcion: 'Carga el firmware en cada nodo cambiando MI_ID: 1, 2 y 3. El nodo 1 será la estación base.', icono: '🔢', tipoAccion: 'generico', componentes: ['MI_ID', 'Firmware'], detalle: 'El ID identifica el origen del mensaje y evita reenvíos duplicados.' },
          { numero: 6, titulo: 'Prueba enlace directo', descripcion: 'Coloca nodo 2 cerca del nodo 1. Verifica en el Serial del nodo 1 que llega el mensaje con RSSI.', icono: '📶', tipoAccion: 'probar', componentes: ['Nodo 1', 'Nodo 2', 'RSSI'], detalle: 'RSSI más cercano a 0 es mejor señal. Menos de -120 dBm es enlace perdido.' },
          { numero: 7, titulo: 'Prueba el reenvío mesh', descripcion: 'Aleja el nodo 3 hasta que no llegue directo al nodo 1. El nodo 2 debe reenviar y el mensaje llegar con hops=2.', icono: '🔀', tipoAccion: 'probar', componentes: ['Nodo 3', 'Nodo 2', 'TTL'], detalle: 'Observa el campo TTL decrementarse: evita que el mensaje circule para siempre.' },
          { numero: 8, titulo: 'Mapea la cobertura', descripcion: 'Registra RSSI a distintas distancias. Dibuja el mapa de alcance de tu red.', icono: '🗺️', tipoAccion: 'probar', componentes: ['RSSI', 'Distancias'], detalle: 'En patio abierto LoRa alcanza cientos de metros; en aula con paredes, decenas.' }
        ],
        guiaMontaje: { titulo: 'Consejos para una red mesh estable', pasos: ['Usa exclusivamente 3.3V en el SX1278.', 'Suelda antenas de 17.3 cm para 433 MHz.', 'Coloca los nodos intermedios en altura y sin obstáculos metálicos.', 'Mantén el TTL en 3 para redes pequeñas.', 'Espacia los envíos (cada 10 s) para evitar colisiones.'] },
        sugerencias: 'Agrega un cuarto nodo con pantalla OLED como base visual. Puedes conectar la base a un ESP32 para subir todos los datos a la nube y tener monitoreo remoto global.',
        codigoArduino: {
          titulo: 'Código del Nodo Mesh LoRa',
          descripcion: 'Envía datos propios y reenvía mensajes de otros nodos con control de TTL.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// NODO MESH LORA (SX1278 433 MHz)
// ============================================
// SPI: NSS=10, SCK=13, MOSI=11, MISO=12
// RST=9, DIO0=2
// DHT11 DATA=4

#include <SPI.h>
#include <LoRa.h>
#include <DHT.h>

// --- CAMBIA ESTE VALOR EN CADA NODO: 1, 2 o 3 ---
const int MI_ID = 1;
const int ID_BASE = 1;

#define PIN_DHT 4
DHT dht(PIN_DHT, DHT11);

const int TTL_INICIAL = 3;
const unsigned long INTERVALO_ENVIO = 10000;  // 10 s
unsigned long ultimoEnvio = 0;
unsigned int contadorMsg = 0;

// Tabla de mensajes ya reenviados (evita duplicados)
struct Visto { unsigned int origen; unsigned int num; };
Visto vistos[20];
int numVistos = 0;

bool yaVisto(unsigned int origen, unsigned int num) {
  for (int i = 0; i < numVistos; i++) {
    if (vistos[i].origen == origen && vistos[i].num == num) return true;
  }
  return false;
}

void marcarVisto(unsigned int origen, unsigned int num) {
  if (numVistos < 20) {
    vistos[numVistos].origen = origen;
    vistos[numVistos].num = num;
    numVistos++;
  } else {
    // buffer circular simple
    for (int i = 0; i < 19; i++) vistos[i] = vistos[i + 1];
    vistos[19].origen = origen;
    vistos[19].num = num;
  }
}

void enviarPaquete(unsigned int origen, unsigned int num, int ttl, float temp, float hum) {
  LoRa.beginPacket();
  LoRa.print(origen); LoRa.print(",");
  LoRa.print(num);    LoRa.print(",");
  LoRa.print(ttl);    LoRa.print(",");
  LoRa.print(temp, 1); LoRa.print(",");
  LoRa.print(hum, 1);
  LoRa.endPacket();
}

void setup() {
  Serial.begin(9600);
  dht.begin();
  
  LoRa.setPins(10, 9, 2);
  if (!LoRa.begin(433E6)) {
    Serial.println("ERROR: LoRa no inicio. Revisa cableado SPI.");
    while (true) delay(1000);
  }
  LoRa.setSpreadingFactor(9);      // más alcance, menos velocidad
  LoRa.setSignalBandwidth(125E3);
  LoRa.setTxPower(17);
  
  Serial.print("Nodo "); Serial.print(MI_ID); Serial.println(" listo.");
}

void loop() {
  // --- Enviar dato propio periódicamente ---
  if (millis() - ultimoEnvio > INTERVALO_ENVIO) {
    ultimoEnvio = millis();
    float t = dht.readTemperature();
    float h = dht.readHumidity();
    if (!isnan(t) && !isnan(h)) {
      contadorMsg++;
      marcarVisto(MI_ID, contadorMsg);
      enviarPaquete(MI_ID, contadorMsg, TTL_INICIAL, t, h);
      Serial.print("Enviado: T="); Serial.print(t);
      Serial.print(" H="); Serial.println(h);
    }
  }
  
  // --- Recibir y procesar ---
  int tam = LoRa.parsePacket();
  if (tam == 0) return;
  
  String datos = "";
  while (LoRa.available()) datos += (char)LoRa.read();
  int rssi = LoRa.packetRssi();
  
  // Parsear: origen,num,ttl,temp,hum
  int c1 = datos.indexOf(',');
  int c2 = datos.indexOf(',', c1 + 1);
  int c3 = datos.indexOf(',', c2 + 1);
  int c4 = datos.indexOf(',', c3 + 1);
  if (c1 < 0 || c2 < 0 || c3 < 0 || c4 < 0) return;
  
  unsigned int origen = datos.substring(0, c1).toInt();
  unsigned int num    = datos.substring(c1 + 1, c2).toInt();
  int ttl             = datos.substring(c2 + 1, c3).toInt();
  float temp          = datos.substring(c3 + 1, c4).toFloat();
  float hum           = datos.substring(c4 + 1).toFloat();
  
  if (yaVisto(origen, num)) return;   // ya lo procesamos
  marcarVisto(origen, num);
  
  Serial.print("RX de nodo "); Serial.print(origen);
  Serial.print(" msg#"); Serial.print(num);
  Serial.print(" TTL="); Serial.print(ttl);
  Serial.print(" T="); Serial.print(temp);
  Serial.print(" H="); Serial.print(hum);
  Serial.print(" RSSI="); Serial.println(rssi);
  
  // Si soy la base, no reenvío (destino final)
  if (MI_ID == ID_BASE) return;
  
  // Reenviar con TTL decrementado
  if (ttl > 1) {
    delay(random(200, 800));   // anti-colisión
    enviarPaquete(origen, num, ttl - 1, temp, hum);
    Serial.println("  -> Reenviado (mesh)");
  }
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T3 - P6: Robot sumo autónomo con estrategia
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bas10-t3-p6',
      titulo: 'Robot sumo autónomo con estrategia adaptativa',
      trimestre: 3, unidad: 3, codigoCurricular: 'R.10.3.2',
      tiempoMin: 45, presupuestoEstimado: '$20',
      objetivo: 'Construir un robot de sumo que detecte al oponente, evite el borde del ring y adapte su estrategia entre búsqueda, ataque y retirada según la situación.',

      introduccion: `El sumo robótico es una competencia mundial: dos robots autónomos deben empujarse fuera de un ring circular. Ganar requiere sensores rápidos, tracción y una máquina de estados que decida cuándo atacar y cuándo retirarse.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'En la categoría Mini Sumo los robots pesan máximo 500 g y miden 10x10 cm. Los mejores alcanzan 3 m/s y detectan al rival en menos de 10 milisegundos.' },
      paraQueSirve: `• Diseñar máquinas de estados finitos.\n• Integrar múltiples sensores en decisiones rápidas.\n• Optimizar mecánica y estrategia competitiva.`,
      desarrollo: {
        subtemas: [
          { titulo: '6.1 Sensores del sumo', contenido: '<p><strong>Borde:</strong> sensores IR apuntando al piso detectan la línea blanca. <strong>Oponente:</strong> sensores de distancia (ultrasónico o IR Sharp) detectan al rival.</p>' },
          { titulo: '6.2 Máquina de estados', contenido: '<p><strong>BUSCAR:</strong> gira escaneando. <strong>ATACAR:</strong> avanza a máxima velocidad hacia el rival. <strong>RETIRAR:</strong> retrocede y gira al detectar el borde. <strong>ESQUIVAR:</strong> giro lateral si el rival está muy cerca de frente.</p>' },
          { titulo: '6.3 Estrategia adaptativa', contenido: '<p>Si el ataque falla repetidamente, cambia a ataque lateral. Si detecta el borde con frecuencia, reduce velocidad de giro. El robot aprende de sus fallos en tiempo de combate.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Totalmente autónomo', explicacion: 'Sin control humano.' },
        { titulo: 'Máquina de estados', explicacion: '4 comportamientos definidos.' },
        { titulo: 'Anti-borde', explicacion: 'Nunca sale del ring solo.' },
        { titulo: 'Estrategia adaptativa', explicacion: 'Cambia táctica si falla.' },
        { titulo: 'Competitivo', explicacion: 'Torneo real en clase.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Muy motivador', explicacion: 'Competencia directa.' }, { titulo: 'Integra todo', explicacion: 'Sensores, control, mecánica, estrategia.' }],
        desventajas: [{ titulo: 'Requiere potencia', explicacion: 'Motores con buena tracción.' }, { titulo: 'Desgaste', explicacion: 'Los choques dañan la estructura.' }]
      },
      cuadroComparativo: {
        titulo: 'Estrategias de sumo',
        columnas: ['Estrategia', 'Ventaja', 'Riesgo', 'Uso'],
        filas: [['Ataque frontal', 'Máximo empuje', 'Choque de frente', 'Robot pesado'], ['Ataque lateral', 'Desestabiliza', 'Requiere posicionarse', 'Robot ágil'], ['Defensiva', 'Espera error rival', 'Puede perder por puntos', 'Contra agresivos'], ['Adaptativa', 'Impredecible', 'Más código', 'Torneo']]
      },
      videos: [{ titulo: 'Mini Sumo Robot Competition', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:00' }],

      materiales: ['1 Arduino Nano', '2 sensores IR de piso (TCRT5000)', '2 sensores de distancia Sharp GP2Y0A21 o 1 ultrasónico', '2 motores DC de alta velocidad con reductora', '2 ruedas de silicona (alta tracción)', '1 driver TB6612FNG o L298N', '1 chasis compacto 10x10 cm', '1 batería LiPo 7.4V 1000 mAh', 'Rampa frontal de acrílico', 'Cables jumper', 'Cable USB', 'Cinta blanca y cartulina negra (ring)'],
      diseno: 'assets/img/robotica/bas-10/p6-robot-sumo.png',
      vistaDocente: {
        preparacion: ['Construir ring de 77 cm con borde blanco', 'Armar 2 robots modelo', 'Probar máquina de estados', 'Verificar peso < 500 g', 'Preparar llaves del torneo'],
        pasos: ['Video de torneo de sumo', 'Explicar máquina de estados', 'Armar chasis y rampa', 'Conectar sensores de borde y distancia', 'Cargar firmware', 'Calibrar umbrales', 'Combates de prueba', 'Torneo final'],
        erroresComunes: ['Sale del ring: umbral de borde mal calibrado', 'No ve al rival: sensor muy alto o mal ángulo', 'Poco empuje: ruedas sin tracción', 'Gira sin avanzar: motores desiguales', 'Se queda quieto: estado sin salida'],
        evaluacion: 'Rúbrica (5 pts): no sale del ring solo (2), gana un combate (2), explica la máquina de estados (1).'
      },
      vistaEstudiante: {
        tema: 'Robot sumo: mi robot busca, ataca y nunca sale del ring.',
        diseno: 'assets/img/robotica/bas-10/p6-robot-sumo.png',
        materiales: ['Arduino Nano', '2 IR de piso', 'Sensor distancia', '2 motores', 'Chasis', 'Rampa'],
        pasos: ['Arma el chasis compacto con rampa', 'Monta sensores de borde al frente-abajo', 'Monta el sensor de distancia al frente', 'Carga la máquina de estados', 'Calibra el umbral del borde', 'Combate contra otro robot'],
        mision: 'Tu robot debe ganar al menos un combate y nunca salir del ring por sí mismo.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bas10-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$20', tiempoEstimado: '50 minutos', nivel: 'Avanzado',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Nano', '2 sensores IR TCRT5000 (borde)', '1 sensor Sharp GP2Y0A21 (oponente)', '2 motores DC con reductora de alta velocidad', '2 ruedas de silicona 40 mm', '1 driver TB6612FNG', '1 chasis 10x10 cm', '1 batería LiPo 7.4V 1000 mAh', '1 rampa frontal de acrílico 1 mm', '15 cables jumper', 'Cable USB', 'Tornillos M2/M3', 'Cinta blanca aislante', 'Cartulina negra (ring de 77 cm)'],
          herramientas: ['Arduino IDE', 'Destornillador de precisión', 'Silicón caliente', 'Balanza (verificar < 500 g)', 'Multímetro']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Construye el ring de prueba', descripcion: 'Recorta un círculo de cartulina negra de 77 cm de diámetro y pega cinta blanca de 2.5 cm en el borde.', icono: '⭕', tipoAccion: 'cortar', componentes: ['Cartulina negra', 'Cinta blanca'], detalle: 'El contraste negro/blanco es lo que detectan los sensores de piso.' },
          { numero: 2, titulo: 'Arma el chasis compacto', descripcion: 'Monta los 2 motores con ruedas de silicona en un chasis de máximo 10x10 cm. Batería lo más bajo posible.', icono: '🛠️', tipoAccion: 'pegar', componentes: ['Chasis', 'Motores', 'Ruedas'], detalle: 'Centro de gravedad bajo = más difícil de volcar. Pesa el robot: debe ser < 500 g.' },
          { numero: 3, titulo: 'Instala la rampa frontal', descripcion: 'Fija una rampa de acrílico inclinada en el frente, casi tocando el piso (2 mm de altura).', icono: '📐', tipoAccion: 'pegar', componentes: ['Rampa', 'Acrílico'], detalle: 'La rampa se mete bajo el rival y lo levanta, quitándole tracción.' },
          { numero: 4, titulo: 'Monta los sensores de borde', descripcion: 'Coloca los 2 TCRT5000 en el frente, apuntando al piso a 5 mm de altura, uno a cada lado.', icono: '👁️', tipoAccion: 'pegar', componentes: ['TCRT5000 x2', 'Piso'], detalle: 'Deben estar muy cerca del piso: a más de 1 cm no distinguen blanco de negro.' },
          { numero: 5, titulo: 'Monta el sensor de oponente', descripcion: 'Fija el Sharp GP2Y0A21 al frente, a la altura media del rival (5 cm), apuntando horizontal.', icono: '🎯', tipoAccion: 'pegar', componentes: ['Sharp', 'Altura'], detalle: 'Si apunta muy alto o bajo, no verá al oponente.' },
          { numero: 6, titulo: 'Conecta la electrónica', descripcion: 'IR borde izq → A0, der → A1. Sharp → A2. TB6612: AIN1 → 5, AIN2 → 6, BIN1 → 9, BIN2 → 10, PWMA → 3, PWMB → 11, STBY → 5V.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Sensores', 'TB6612'], detalle: 'TB6612 es más eficiente que L298N: menos pérdida de voltaje, más empuje.' },
          { numero: 7, titulo: 'Calibra umbrales y carga el código', descripcion: 'Lee los IR sobre negro y sobre blanco. Define el umbral intermedio. Copia el código (abajo) con tus valores.', icono: '💻', tipoAccion: 'probar', componentes: ['Umbrales', 'Código'], detalle: 'Negro típico < 200, blanco > 700. Umbral ≈ 450.' },
          { numero: 8, titulo: 'Combate y ajusta estrategia', descripcion: 'Enfrenta tu robot a otro. Observa qué estado falla y ajusta tiempos y velocidades.', icono: '🥋', tipoAccion: 'probar', componentes: ['Combate', 'Estados'], detalle: 'Si pierde por salir del ring, aumenta el tiempo de retirada. Si no ataca, baja el umbral de detección.' }
        ],
        guiaMontaje: { titulo: 'Claves para ganar combates', pasos: ['Ruedas de silicona: la tracción decide el combate.', 'Batería lo más bajo posible para no volcar.', 'Rampa a 2 mm del piso para levantar al rival.', 'Sensores de borde a 5 mm del piso.', 'Velocidad máxima en ataque, media en búsqueda.', 'Tiempo de retirada suficiente para salir del borde.'] },
        sugerencias: 'Agrega un tercer sensor de distancia lateral para ataques por el costado. Puedes registrar los combates en EEPROM y ajustar la agresividad automáticamente según el historial de victorias.',
        codigoArduino: {
          titulo: 'Código del Robot Sumo Autónomo',
          descripcion: 'Máquina de estados: buscar, atacar, retirar y esquivar con estrategia adaptativa.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ROBOT SUMO AUTÓNOMO CON ESTRATEGIA
// ============================================
// IR borde: izq=A0, der=A1
// Sharp oponente: A2
// TB6612: AIN1=5, AIN2=6, BIN1=9, BIN2=10
//         PWMA=3, PWMB=11

const int irIzq = A0;
const int irDer = A1;
const int sharp = A2;

const int AIN1 = 5, AIN2 = 6;
const int BIN1 = 9, BIN2 = 10;
const int PWMA = 3, PWMB = 11;

// --- CALIBRACIÓN ---
const int UMBRAL_BORDE = 450;   // > esto = blanco (borde)
const int UMBRAL_RIVAL = 300;   // Sharp: mayor = más cerca

// Velocidades
const int VEL_BUSCAR = 150;
const int VEL_ATACAR = 255;
const int VEL_RETIRAR = 200;

// Estados
enum Estado { BUSCAR, ATACAR, RETIRAR, ESQUIVAR };
Estado estado = BUSCAR;

unsigned long tEstado = 0;
int ataquesFallidos = 0;
bool giroDerecha = true;

void motores(int vIzq, int vDer) {
  vIzq = constrain(vIzq, -255, 255);
  vDer = constrain(vDer, -255, 255);
  digitalWrite(AIN1, vIzq > 0 ? HIGH : LOW);
  digitalWrite(AIN2, vIzq < 0 ? HIGH : LOW);
  analogWrite(PWMA, abs(vIzq));
  digitalWrite(BIN1, vDer > 0 ? HIGH : LOW);
  digitalWrite(BIN2, vDer < 0 ? HIGH : LOW);
  analogWrite(PWMB, abs(vDer));
}

bool bordeDetectado() {
  return analogRead(irIzq) > UMBRAL_BORDE || analogRead(irDer) > UMBRAL_BORDE;
}

bool rivalDetectado() {
  return analogRead(sharp) > UMBRAL_RIVAL;
}

void cambiarEstado(Estado nuevo) {
  estado = nuevo;
  tEstado = millis();
}

void setup() {
  Serial.begin(9600);
  pinMode(AIN1, OUTPUT); pinMode(AIN2, OUTPUT);
  pinMode(BIN1, OUTPUT); pinMode(BIN2, OUTPUT);
  pinMode(PWMA, OUTPUT); pinMode(PWMB, OUTPUT);
  
  Serial.println("Sumo listo. Inicio en 5 s (reglamento).");
  delay(5000);   // espera obligatoria de 5 s
  cambiarEstado(BUSCAR);
}

void loop() {
  unsigned long ahora = millis();
  unsigned long enEstado = ahora - tEstado;
  
  // PRIORIDAD ABSOLUTA: el borde manda sobre todo
  if (bordeDetectado() && estado != RETIRAR) {
    cambiarEstado(RETIRAR);
    Serial.println("-> RETIRAR (borde)");
  }
  
  switch (estado) {
    
    case BUSCAR:
      // Girar escaneando el ring
      if (giroDerecha) motores(VEL_BUSCAR, -VEL_BUSCAR);
      else motores(-VEL_BUSCAR, VEL_BUSCAR);
      
      if (rivalDetectado()) {
        cambiarEstado(ATACAR);
        Serial.println("-> ATACAR (rival visto)");
      } else if (enEstado > 2500) {
        // Cambiar sentido de giro para cubrir más área
        giroDerecha = !giroDerecha;
        tEstado = ahora;
      }
      break;
      
    case ATACAR:
      motores(VEL_ATACAR, VEL_ATACAR);
      if (!rivalDetectado()) {
        ataquesFallidos++;
        cambiarEstado(BUSCAR);
        Serial.println("-> BUSCAR (rival perdido)");
        // Estrategia adaptativa: tras 3 fallos, invertir giro
        if (ataquesFallidos >= 3) {
          giroDerecha = !giroDerecha;
          ataquesFallidos = 0;
          Serial.println("   Estrategia: giro invertido");
        }
      } else if (enEstado > 3000) {
        // Ataque prolongado sin resultado: esquivar y reposicionar
        cambiarEstado(ESQUIVAR);
        Serial.println("-> ESQUIVAR (reposicionar)");
      }
      break;
      
    case RETIRAR:
      // Retroceder y girar lejos del borde
      if (enEstado < 350) {
        motores(-VEL_RETIRAR, -VEL_RETIRAR);
      } else if (enEstado < 750) {
        if (analogRead(irIzq) > UMBRAL_BORDE) motores(VEL_RETIRAR, -VEL_RETIRAR);
        else motores(-VEL_RETIRAR, VEL_RETIRAR);
      } else {
        cambiarEstado(BUSCAR);
        Serial.println("-> BUSCAR (borde superado)");
      }
      break;
      
    case ESQUIVAR:
      // Giro lateral rápido para atacar por el costado
      if (enEstado < 300) motores(VEL_ATACAR, -VEL_ATACAR / 2);
      else {
        ataquesFallidos = 0;
        cambiarEstado(BUSCAR);
        Serial.println("-> BUSCAR (lateral listo)");
      }
      break;
  }
  
  delay(5);   // lazo a ~200 Hz
}`
        }
      }
    }
  ]
};

if (typeof window !== 'undefined') window.ROBOTICA_BAS_10 = robotica_bas_10;