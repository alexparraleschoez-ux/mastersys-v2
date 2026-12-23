// ============================================================
// 🤖 ROBÓTICA — 2do BTI (bgu-02) — Proyectos SENCILLOS
// Arduino + sensores básicos + actuadores
// Materiales reciclados - Presupuesto < $20 - Edad: 17-18 años
// SIN WiFi complejo, SIN visión, SIN cinemática
// ============================================================

export const robotica_bgu_02 = {
  nivel: 'bgu-02',
  modulo: 'robotica',
  etiqueta: '2do BTI',
  proyectos: [

    // ═══════════════════════════════════════════════════════
    // T1 - P1: Semáforo inteligente con sensor de presencia
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu02-t1-p1',
      titulo: 'Semáforo inteligente con sensor PIR',
      trimestre: 1, unidad: 1, codigoCurricular: 'R.2.1.1',
      tiempoMin: 45, presupuestoEstimado: '$12',
      objetivo: 'Construir un semáforo que detecte vehículos con sensor PIR y cambie de color automáticamente, ahorrando energía en calles poco transitadas.',

      introduccion: `Los semáforos tradicionales cambian en tiempos fijos, aunque no haya autos. Con un sensor PIR (detección de movimiento) el semáforo solo cambia cuando hay vehículos, ahorrando energía y reduciendo esperas innecesarias.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los semáforos inteligentes con sensores pueden reducir el tiempo de espera en un 40% y ahorrar hasta 30% de energía eléctrica.' },
      paraQueSirve: `• Aprender a usar sensores PIR en aplicaciones reales.\n• Construir sistemas de transporte inteligentes.\n• Optimizar el uso de energía eléctrica.`,
      desarrollo: {
        subtemas: [
          { titulo: '1.1 Sensor PIR para vehículos', contenido: '<p>El PIR detecta el calor del motor y los ocupantes del vehículo. Alcance: 7 metros, ángulo: 120°.</p>' },
          { titulo: '1.2 Lógica del semáforo inteligente', contenido: '<p>Sin vehículos: se queda en verde para la vía principal. Con vehículo detectado: cambia a amarillo y luego rojo para dar paso.</p>' },
          { titulo: '1.3 Secuencia de colores', contenido: '<p>Verde (default) → PIR detecta → Amarillo (3s) → Rojo (10s) → Verde. Si no hay vehículos, permanece en verde.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Detecta vehículos', explicacion: 'Sensor PIR de movimiento.' },
        { titulo: 'Ahorra energía', explicacion: 'Solo cambia cuando es necesario.' },
        { titulo: 'Reduce esperas', explicacion: '40% menos tiempo en rojo.' },
        { titulo: 'Automático', explicacion: 'Sin intervención humana.' },
        { titulo: 'Económico', explicacion: 'Menos de $12 en componentes.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Eficiente', explicacion: 'Solo usa energía cuando hay tráfico.' }, { titulo: 'Simple', explicacion: 'Un solo sensor PIR.' }],
        desventajas: [{ titulo: 'No detecta bicicletas', explicacion: 'Poco calor corporal.' }, { titulo: 'Falsos positivos', explicacion: 'Animales grandes pueden activarlo.' }]
      },
      cuadroComparativo: {
        titulo: 'Semáforo tradicional vs inteligente',
        columnas: ['Característica', 'Tradicional', 'Inteligente (PIR)'],
        filas: [['Cambio de color', 'Tiempo fijo', 'Según demanda'], ['Consumo', 'Constante', 'Variable'], ['Espera promedio', '45s', '27s'], ['Costo', '$200', '$220']]
      },
      videos: [{ titulo: 'Semáforo Inteligente con PIR', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '08:30' }],

      materiales: ['1 Arduino Uno', '1 sensor PIR HC-SR501', '3 LEDs (rojo, amarillo, verde)', '3 resistencias 220Ω', 'Protoboard', 'Cables jumper', 'Cable USB', 'Caja de cartón (carcasa)'],
      diseno: 'assets/img/robotica/bgu-02/p1-semaforo-pir.png',
      vistaDocente: {
        preparacion: ['Probar semáforo modelo', 'Armar 5 kits', 'Imprimir diagrama', 'Tener PIRs de repuesto'],
        pasos: ['Motivación con semáforo real', 'Explicar PIR', 'Conectar hardware', 'Programar lógica', 'Probar detección', 'Competencia de eficiencia'],
        erroresComunes: ['PIR no detecta: esperar 30s de calentamiento', 'LEDs no encienden: revisar polaridad', 'Secuencia incorrecta: revisar delays'],
        evaluacion: 'Rúbrica (5 pts): detecta vehículos (3), secuencia correcta (2).'
      },
      vistaEstudiante: {
        tema: 'Semáforo inteligente: detecta vehículos y cambia solo.',
        diseno: 'assets/img/robotica/bgu-02/p1-semaforo-pir.png',
        materiales: ['Arduino', 'PIR', '3 LEDs', 'Resistencias'],
        pasos: ['Conecta PIR a pin 2', 'Conecta LEDs a pines 13, 12, 11', 'Carga el código', 'Prueba pasando la mano', 'Observa la secuencia'],
        mision: 'Tu semáforo debe quedarse en verde hasta detectar un "vehículo" (tu mano).',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu02-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$12', tiempoEstimado: '25 minutos', nivel: 'Fácil',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '1 sensor PIR HC-SR501', '3 LEDs (rojo, amarillo, verde)', '3 resistencias 220Ω', '1 protoboard', '10 cables jumper', 'Cable USB', 'Caja de cartón'],
          herramientas: ['Arduino IDE', 'Cinta adhesiva', 'Tijeras']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el sensor PIR', descripcion: 'PIR: VCC → 5V, GND → GND, OUT → pin 2 del Arduino.', icono: '👁️', tipoAccion: 'conectar', componentes: ['PIR', 'Pin 2'], detalle: 'Espera 30 segundos para que el PIR se calibre.' },
          { numero: 2, titulo: 'Conecta el LED verde', descripcion: 'LED verde → pin 13 con resistencia 220Ω. Cátodo (pata corta) a GND.', icono: '🟢', tipoAccion: 'conectar', componentes: ['LED verde', 'Pin 13'], detalle: 'El verde es el color default (sin vehículos).' },
          { numero: 3, titulo: 'Conecta el LED amarillo', descripcion: 'LED amarillo → pin 12 con resistencia 220Ω.', icono: '🟡', tipoAccion: 'conectar', componentes: ['LED amarillo', 'Pin 12'], detalle: 'El amarillo dura 3 segundos como precaución.' },
          { numero: 4, titulo: 'Conecta el LED rojo', descripcion: 'LED rojo → pin 11 con resistencia 220Ω.', icono: '🔴', tipoAccion: 'conectar', componentes: ['LED rojo', 'Pin 11'], detalle: 'El rojo dura 10 segundos para dar paso al vehículo detectado.' },
          { numero: 5, titulo: 'Carga el código inteligente', descripcion: 'Copia el código (abajo). El semáforo se queda en verde hasta que el PIR detecta movimiento.', icono: '💻', tipoAccion: 'generico', componentes: ['Código'], detalle: 'La lógica es: si PIR==HIGH, ejecutar secuencia amarillo→rojo→verde.' },
          { numero: 6, titulo: 'Prueba la detección', descripcion: 'Pasa la mano frente al PIR (a 30-50 cm). ¿El semáforo cambia a amarillo y luego rojo?', icono: '🚦', tipoAccion: 'probar', componentes: ['PIR', 'Mano'], detalle: 'Si no detecta, ajusta el potenciómetro de sensibilidad del PIR.' },
          { numero: 7, titulo: 'Monta en la caja', descripcion: 'Coloca todo en la caja de cartón. Deja el PIR expuesto y los LEDs visibles.', icono: '📦', tipoAccion: 'pegar', componentes: ['Caja', 'Circuito'], detalle: 'Pinta la caja de negro para que parezca un semáforo real.' }
        ],
        guiaMontaje: { titulo: 'Consejos para detección confiable', pasos: ['Coloca el PIR a 1 metro de altura.', 'Apunta el PIR hacia la vía, no al cielo.', 'Ajusta el tiempo del PIR al mínimo (3 segundos).', 'Usa resistencias de 220Ω para proteger los LEDs.', 'Prueba de noche para mejor sensibilidad.'] },
        sugerencias: 'Agrega un segundo PIR para detectar vehículos en ambas direcciones. Puedes usar un buzzer para alerta sonora para peatones ciegos.',
        codigoArduino: {
          titulo: 'Código del Semáforo Inteligente con PIR',
          descripcion: 'Se queda en verde hasta detectar movimiento, luego ejecuta secuencia completa.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// SEMÁFORO INTELIGENTE CON SENSOR PIR
// ============================================
// PIR: pin 2
// LED verde: pin 13
// LED amarillo: pin 12
// LED rojo: pin 11

const int pinPIR = 2;
const int ledVerde = 13;
const int ledAmarillo = 12;
const int ledRojo = 11;

bool vehiculoDetectado = false;

void setup() {
  pinMode(pinPIR, INPUT);
  pinMode(ledVerde, OUTPUT);
  pinMode(ledAmarillo, OUTPUT);
  pinMode(ledRojo, OUTPUT);
  
  // Estado inicial: verde
  digitalWrite(ledVerde, HIGH);
  Serial.begin(9600);
  Serial.println("Semáforo inteligente listo.");
}

void loop() {
  // Leer sensor PIR
  int estadoPIR = digitalRead(pinPIR);
  
  if (estadoPIR == HIGH && !vehiculoDetectado) {
    vehiculoDetectado = true;
    Serial.println("Vehículo detectado - Iniciando secuencia");
    
    // Amarillo (precaución) - 3 segundos
    digitalWrite(ledVerde, LOW);
    digitalWrite(ledAmarillo, HIGH);
    delay(3000);
    
    // Rojo (detener) - 10 segundos
    digitalWrite(ledAmarillo, LOW);
    digitalWrite(ledRojo, HIGH);
    delay(10000);
    
    // Volver a verde
    digitalWrite(ledRojo, LOW);
    digitalWrite(ledVerde, HIGH);
    vehiculoDetectado = false;
    Serial.println("Vuelta a verde");
  }
  
  delay(100);  // Evitar lecturas múltiples
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T1 - P2: Termómetro digital con display LCD
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu02-t1-p2',
      titulo: 'Termómetro digital con display LCD',
      trimestre: 1, unidad: 1, codigoCurricular: 'R.2.1.2',
      tiempoMin: 45, presupuestoEstimado: '$10',
      objetivo: 'Construir un termómetro que muestre temperatura y humedad en un display LCD 16x2, sin necesidad de computadora.',

      introduccion: `Los termómetros digitales de pared usan displays LCD para mostrar la temperatura. Con un sensor DHT11 y un LCD 16x2 puedes construir el tuyo, que funciona sin computadora y muestra datos en tiempo real.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El display LCD 16x2 puede mostrar 32 caracteres (16 columnas × 2 filas). Se usa en cajeros automáticos, impresoras y equipos médicos.' },
      paraQueSirve: `• Aprender a usar displays LCD.\n• Construir instrumentos de medición independientes.\n• Mostrar datos sin necesidad de computadora.`,
      desarrollo: {
        subtemas: [
          { titulo: '2.1 Display LCD 16x2', contenido: '<p>Tiene 16 pines. Los importantes: VSS (GND), VDD (5V), V0 (contraste), RS, E, D4-D7 (datos). Se controla con la librería LiquidCrystal.</p>' },
          { titulo: '2.2 Sensor DHT11', contenido: '<p>Mide temperatura (0-50°C, ±2°C) y humedad (20-90%, ±5%). Salida digital, un solo pin de datos.</p>' },
          { titulo: '2.3 Librería LiquidCrystal', contenido: '<p>Incluida en Arduino IDE. Permite escribir texto en el LCD con comandos simples: lcd.print(), lcd.setCursor().</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Independiente', explicacion: 'Funciona sin PC.' },
        { titulo: 'Lectura clara', explicacion: 'LCD retroiluminado.' },
        { titulo: 'Doble medición', explicacion: 'Temperatura y humedad.' },
        { titulo: 'Actualización', explicacion: 'Cada 2 segundos.' },
        { titulo: 'Económico', explicacion: 'LCD cuesta $3.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'No necesita PC', explicacion: 'Funciona solo.' }, { titulo: 'Bajo consumo', explicacion: 'LCD usa 20mA.' }],
        desventajas: [{ titulo: 'Precisión media', explicacion: 'DHT11 ±2°C.' }, { titulo: 'Lento', explicacion: 'DHT11 mide cada 2s.' }]
      },
      cuadroComparativo: {
        titulo: 'Tipos de display',
        columnas: ['Tipo', 'Caracteres', 'Costo', 'Uso'],
        filas: [['LCD 16x2', '32', '$3', 'Instrumentos'], ['OLED 0.96"', '128x64 px', '$5', 'Wearables'], ['TFT 2.4"', '320x240 px', '$15', 'Interfaz gráfica'], ['LED 7 seg', '4 dígitos', '$2', 'Relojes']]
      },
      videos: [{ titulo: 'LCD 16x2 con Arduino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '10:15' }],

      materiales: ['1 Arduino Uno', '1 sensor DHT11', '1 display LCD 16x2 con módulo I2C', '1 resistencia 10kΩ', 'Protoboard', 'Cables jumper', 'Cable USB', 'Caja plástica'],
      diseno: 'assets/img/robotica/bgu-02/p2-termometro-lcd.png',
      vistaDocente: {
        preparacion: ['Probar termómetro modelo', 'Armar 5 kits', 'Instalar librería LiquidCrystal_I2C', 'Tener DHT11 de repuesto'],
        pasos: ['Motivación con termómetro de pared', 'Explicar LCD y DHT11', 'Conectar hardware', 'Programar lectura', 'Mostrar en LCD', 'Calibrar', 'Competencia de precisión'],
        erroresComunes: ['LCD no enciende: ajustar potenciómetro de contraste', 'DHT11 da NaN: verificar conexión de datos', 'Texto borroso: revisar dirección I2C (0x27 o 0x3F)'],
        evaluacion: 'Rúbrica (5 pts): muestra temperatura (2), muestra humedad (2), explica LCD (1).'
      },
      vistaEstudiante: {
        tema: 'Termómetro LCD: mido temperatura sin computadora.',
        diseno: 'assets/img/robotica/bgu-02/p2-termometro-lcd.png',
        materiales: ['Arduino', 'DHT11', 'LCD 16x2', 'Resistencia'],
        pasos: ['Conecta LCD por I2C (SDA=A4, SCL=A5)', 'Conecta DHT11 a pin 4', 'Carga el código', 'Ajusta el contraste del LCD', 'Observa temperatura y humedad'],
        mision: 'Tu termómetro debe mostrar temperatura y humedad actualizadas cada 2 segundos.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu02-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$10', tiempoEstimado: '20 minutos', nivel: 'Fácil',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '1 sensor DHT11', '1 display LCD 16x2 con módulo I2C', '1 resistencia 10kΩ', '1 protoboard', '8 cables jumper', 'Cable USB', 'Caja plástica pequeña'],
          herramientas: ['Arduino IDE', 'Librería LiquidCrystal_I2C', 'Librería DHT', 'Destornillador pequeño (para ajustar contraste)']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el LCD por I2C', descripcion: 'LCD I2C: GND → GND, VCC → 5V, SDA → A4, SCL → A5.', icono: '📺', tipoAccion: 'conectar', componentes: ['LCD', 'I2C'], detalle: 'I2C usa solo 2 cables para datos. Dirección típica: 0x27.' },
          { numero: 2, titulo: 'Conecta el DHT11', descripcion: 'DHT11: VCC → 5V, GND → GND, DATA → pin 4. Agrega resistencia 10kΩ entre VCC y DATA.', icono: '🌡️', tipoAccion: 'conectar', componentes: ['DHT11', 'Pin 4'], detalle: 'La resistencia pull-up asegura señal estable.' },
          { numero: 3, titulo: 'Ajusta el contraste del LCD', descripcion: 'Gira el potenciómetro azul en el módulo I2C hasta que veas los caracteres claramente.', icono: '🔧', tipoAccion: 'probar', componentes: ['Potenciómetro', 'LCD'], detalle: 'Si no ves nada, el contraste está muy bajo o muy alto.' },
          { numero: 4, titulo: 'Carga el código del termómetro', descripcion: 'Copia el código (abajo). Incluye librerías LiquidCrystal_I2C y DHT. Sube al Arduino.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Librerías'], detalle: 'Si el LCD no muestra texto, verifica la dirección I2C (0x27 o 0x3F).' },
          { numero: 5, titulo: 'Observa las lecturas', descripcion: 'El LCD muestra temperatura en la fila 1 y humedad en la fila 2. Se actualiza cada 2 segundos.', icono: '📊', tipoAccion: 'probar', componentes: ['LCD', 'DHT11'], detalle: 'Compara con un termómetro real para verificar precisión.' },
          { numero: 6, titulo: 'Monta en la caja', descripcion: 'Coloca todo en la caja plástica. Deja el LCD y el DHT11 visibles. Haz agujeros para ventilación.', icono: '📦', tipoAccion: 'pegar', componentes: ['Caja', 'Circuito'], detalle: 'El DHT11 necesita contacto con el aire para medir bien.' }
        ],
        guiaMontaje: { titulo: 'Consejos para lecturas precisas', pasos: ['No coloques el DHT11 cerca de fuentes de calor.', 'Espera 2 segundos entre mediciones.', 'Ajusta el contraste del LCD en buena iluminación.', 'Usa caja ventilada para evitar condensación.', 'Calibra comparando con termómetro certificado.'] },
        sugerencias: 'Agrega un buzzer que suene si la temperatura supera 30°C. Puedes agregar un botón para cambiar entre °C y °F.',
        codigoArduino: {
          titulo: 'Código del Termómetro con LCD',
          descripcion: 'Muestra temperatura y humedad en display LCD 16x2.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// TERMÓMETRO DIGITAL CON LCD 16x2
// ============================================
// DHT11: DATA → pin 4
// LCD I2C: SDA → A4, SCL → A5 (dirección 0x27)

#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>

#define PIN_DHT 4
#define TIPO_DHT DHT11

LiquidCrystal_I2C lcd(0x27, 16, 2);  // dirección, columnas, filas
DHT dht(PIN_DHT, TIPO_DHT);

void setup() {
  lcd.init();
  lcd.backlight();
  dht.begin();
  
  lcd.setCursor(0, 0);
  lcd.print("Termómetro LCD");
  lcd.setCursor(0, 1);
  lcd.print("Iniciando...");
  delay(2000);
}

void loop() {
  float humedad = dht.readHumidity();
  float temperatura = dht.readTemperature();
  
  if (isnan(temperatura) || isnan(humedad)) {
    lcd.clear();
    lcd.setCursor(0, 0);
    lcd.print("Error sensor!");
    delay(2000);
    return;
  }
  
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Temp: ");
  lcd.print(temperatura, 1);
  lcd.print((char)223);  // símbolo °
  lcd.print("C");
  
  lcd.setCursor(0, 1);
  lcd.print("Hum: ");
  lcd.print(humedad, 0);
  lcd.print("%");
  
  delay(2000);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T2 - P3: Alarma de apertura de puerta con magneto
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu02-t2-p3',
      titulo: 'Alarma de apertura de puerta con sensor magnético',
      trimestre: 2, unidad: 2, codigoCurricular: 'R.2.2.1',
      tiempoMin: 45, presupuestoEstimado: '$8',
      objetivo: 'Construir una alarma que suene cuando se abre una puerta o ventana, usando un sensor magnético (reed switch) y un buzzer.',

      introduccion: `Las alarmas de casas y tiendas usan sensores magnéticos para detectar aperturas no autorizadas. Un imán en la puerta y un sensor en el marco: cuando se separan, suena la alarma.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El sensor reed switch fue inventado en 1936. Se usa en alarmas, contadores de agua y hasta en laptops para detectar cuando se cierra la tapa.' },
      paraQueSirve: `• Aprender a usar sensores magnéticos.\n• Construir sistemas de seguridad simples.\n• Proteger puertas y ventanas.`,
      desarrollo: {
        subtemas: [
          { titulo: '3.1 Sensor Reed Switch', contenido: '<p>Es un interruptor que se cierra (conduce) cuando hay un imán cerca. Sin imán, está abierto. Muy simple y confiable.</p>' },
          { titulo: '3.2 Circuito de alarma', contenido: '<p>Cuando el sensor se abre (puerta abierta), el Arduino detecta el cambio y activa el buzzer. Se puede agregar un botón para desactivar.</p>' },
          { titulo: '3.3 Modos de operación', contenido: '<p>Modo armado: la alarma está activa. Modo desarmado: la alarma está silenciosa. Se cambia con un botón o código.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Detección magnética', explicacion: 'Sin contacto físico.' },
        { titulo: 'Bajo consumo', explicacion: 'Solo activa al abrir.' },
        { titulo: 'Confiable', explicacion: 'Sin falsas alarmas.' },
        { titulo: 'Fácil instalación', explicacion: 'Solo 2 piezas.' },
        { titulo: 'Económico', explicacion: 'Sensor cuesta $1.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Simple', explicacion: 'Solo 2 componentes.' }, { titulo: 'Barato', explicacion: 'Menos de $8.' }],
        desventajas: [{ titulo: 'Solo detecta apertura', explicacion: 'No detecta rotura de vidrio.' }, { titulo: 'Requiere imán', explicacion: 'Debe estar alineado.' }]
      },
      cuadroComparativo: {
        titulo: 'Tipos de sensores de seguridad',
        columnas: ['Sensor', 'Detecta', 'Costo', 'Alcance'],
        filas: [['Reed switch', 'Apertura', '$1', '1 cm'], ['PIR', 'Movimiento', '$3', '7 m'], ['Ultrasónico', 'Presencia', '$3', '4 m'], ['Vibración', 'Impacto', '$2', 'Contacto']]
      },
      videos: [{ titulo: 'Alarma con Reed Switch', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '07:20' }],

      materiales: ['1 Arduino Nano', '1 sensor reed switch', '1 imán pequeño', '1 buzzer activo 5V', '1 LED rojo', '1 botón pulsador', '2 resistencias 220Ω', '1 resistencia 10kΩ', 'Protoboard', 'Cables jumper', 'Cinta adhesiva de doble cara'],
      diseno: 'assets/img/robotica/bgu-02/p3-alarma-puerta.png',
      vistaDocente: {
        preparacion: ['Probar alarma modelo', 'Armar 5 kits', 'Tener reed switches de repuesto', 'Imprimir diagrama'],
        pasos: ['Video de alarma real', 'Explicar reed switch', 'Conectar hardware', 'Programar alarma', 'Probar apertura', 'Agregar botón desactivar', 'Instalación en puerta'],
        erroresComunes: ['Imán muy lejos: acercar a 1 cm', 'Buzzer no suena: verificar polaridad', 'Alarma siempre activa: revisar botón'],
        evaluacion: 'Rúbrica (5 pts): detecta apertura (3), botón desactiva (1), explica reed switch (1).'
      },
      vistaEstudiante: {
        tema: 'Alarma de puerta: suena cuando abren sin permiso.',
        diseno: 'assets/img/robotica/bgu-02/p3-alarma-puerta.png',
        materiales: ['Arduino', 'Reed switch', 'Imán', 'Buzzer', 'Botón'],
        pasos: ['Conecta reed switch a pin 2', 'Conecta buzzer a pin 8', 'Conecta botón a pin 7', 'Carga el código', 'Pega imán en puerta', 'Prueba abriendo'],
        mision: 'Tu alarma debe sonar cuando abras la puerta y silenciarse con el botón.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu02-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$8', tiempoEstimado: '20 minutos', nivel: 'Fácil',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Nano', '1 sensor reed switch', '1 imán pequeño de neodimio', '1 buzzer activo 5V', '1 LED rojo', '1 botón pulsador', '2 resistencias 220Ω', '1 resistencia 10kΩ', '1 protoboard', '10 cables jumper', 'Cinta adhesiva de doble cara'],
          herramientas: ['Arduino IDE', 'Cinta doble cara', 'Tijeras']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el reed switch', descripcion: 'Un terminal del reed switch a pin 2, el otro a GND con resistencia 10kΩ (pull-up interna activada).', icono: '🧲', tipoAccion: 'conectar', componentes: ['Reed switch', 'Pin 2'], detalle: 'El reed switch no tiene polaridad. Se puede conectar en cualquier dirección.' },
          { numero: 2, titulo: 'Conecta el buzzer', descripcion: 'Buzzer: positivo → pin 8, negativo → GND.', icono: '🔊', tipoAccion: 'conectar', componentes: ['Buzzer', 'Pin 8'], detalle: 'El buzzer activo tiene polaridad. El cable largo es positivo.' },
          { numero: 3, titulo: 'Conecta el LED', descripcion: 'LED rojo → pin 13 con resistencia 220Ω. Cátodo a GND.', icono: '💡', tipoAccion: 'conectar', componentes: ['LED', 'Pin 13'], detalle: 'El LED indica visualmente que la alarma está armada.' },
          { numero: 4, titulo: 'Conecta el botón desactivar', descripcion: 'Botón: una pata a pin 7, otra a GND.', icono: '🔘', tipoAccion: 'conectar', componentes: ['Botón', 'Pin 7'], detalle: 'Al presionar el botón, la alarma se desarma por 30 segundos.' },
          { numero: 5, titulo: 'Carga el código de alarma', descripcion: 'Copia el código (abajo). Define el estado inicial como "armado".', icono: '💻', tipoAccion: 'generico', componentes: ['Código'], detalle: 'El código usa interrupciones para detectar cambios rápidos.' },
          { numero: 6, titulo: 'Pega el imán en la puerta', descripcion: 'Usa cinta doble cara para fijar el imán en la puerta. El reed switch va en el marco, a 1 cm del imán.', icono: '🚪', tipoAccion: 'pegar', componentes: ['Imán', 'Puerta', 'Marco'], detalle: 'La distancia máxima entre imán y sensor es 1-2 cm.' },
          { numero: 7, titulo: 'Prueba la alarma', descripcion: 'Cierra la puerta: silencio. Abre la puerta: ¡suena el buzzer y parpadea el LED! Presiona el botón para desactivar.', icono: '🚨', tipoAccion: 'probar', componentes: ['Puerta', 'Buzzer'], detalle: 'Si no suena, verifica que el imán esté cerca del sensor cuando la puerta está cerrada.' }
        ],
        guiaMontaje: { titulo: 'Consejos para instalación confiable', pasos: ['Alinea perfectamente el imán con el sensor.', 'Usa cinta doble cara fuerte para que no se caiga.', 'Prueba varias veces antes de fijar definitivamente.', 'Coloca el botón desactivar en lugar accesible.', 'Agrega un delay de 10s al armar para salir sin activar.'] },
        sugerencias: 'Agrega un módulo GSM para que envíe un SMS cuando se active la alarma. Puedes conectar múltiples reed switches para varias puertas.',
        codigoArduino: {
          titulo: 'Código de la Alarma de Puerta',
          descripcion: 'Detecta apertura de puerta y suena alarma. Botón desactiva por 30 segundos.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ALARMA DE APERTURA DE PUERTA
// ============================================
// Reed switch: pin 2
// Buzzer: pin 8
// LED: pin 13
// Botón desactivar: pin 7

const int pinReed = 2;
const int pinBuzzer = 8;
const int pinLED = 13;
const int pinBoton = 7;

bool alarmaArmada = true;
bool puertaAbierta = false;
unsigned long tiempoDesarmado = 0;
const unsigned long TIEMPO_DESARMADO = 30000;  // 30 segundos

void setup() {
  pinMode(pinReed, INPUT_PULLUP);
  pinMode(pinBuzzer, OUTPUT);
  pinMode(pinLED, OUTPUT);
  pinMode(pinBoton, INPUT_PULLUP);
  
  Serial.begin(9600);
  Serial.println("Alarma armada. Puerta cerrada = seguro.");
  
  // Delay de 10s para salir
  for (int i = 10; i > 0; i--) {
    Serial.print("Sal en "); Serial.print(i); Serial.println("s");
    delay(1000);
  }
}

void loop() {
  // Verificar botón de desactivar
  if (digitalRead(pinBoton) == LOW) {
    alarmaArmada = false;
    tiempoDesarmado = millis();
    digitalWrite(pinLED, LOW);
    noTone(pinBuzzer);
    Serial.println("Alarma DESARMADA por 30 segundos");
    delay(500);  // antirebote
  }
  
  // Re-armar después de 30 segundos
  if (!alarmaArmada && millis() - tiempoDesarmado > TIEMPO_DESARMADO) {
    alarmaArmada = true;
    digitalWrite(pinLED, HIGH);
    Serial.println("Alarma ARMADA nuevamente");
  }
  
  // Detectar apertura de puerta
  if (alarmaArmada && digitalRead(pinReed) == HIGH) {
    if (!puertaAbierta) {
      puertaAbierta = true;
      Serial.println("¡PUERTA ABIERTA! Alarma activada");
    }
    // Sonar alarma
    digitalWrite(pinLED, HIGH);
    tone(pinBuzzer, 1000);
    delay(200);
    noTone(pinBuzzer);
    delay(200);
  } else {
    puertaAbierta = false;
    if (alarmaArmada) digitalWrite(pinLED, LOW);
    noTone(pinBuzzer);
  }
  
  delay(50);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T2 - P4: Control de luces con palmadas (clap switch)
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu02-t2-p4',
      titulo: 'Control de luces con palmadas (clap switch)',
      trimestre: 2, unidad: 2, codigoCurricular: 'R.2.2.2',
      tiempoMin: 45, presupuestoEstimado: '$7',
      objetivo: 'Construir un sistema que encienda y apague una luz al detectar dos palmadas, usando un sensor de sonido y un relé.',

      introduccion: `Los sistemas de domótica permiten controlar luces con la voz o sonidos. Con un sensor de sonido (micrófono) y un relé, puedes encender y apagar una lámpara con dos palmadas.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El clap switch fue inventado en 1980 y se volvió famoso por el comercial "Clap on, clap off". Hoy se usa en domótica básica.' },
      paraQueSirve: `• Aprender a procesar señales de audio.\n• Construir controles de domótica por sonido.\n• Automatizar luces sin interruptores.`,
      desarrollo: {
        subtemas: [
          { titulo: '4.1 Sensor de sonido KY-038', contenido: '<p>Tiene un micrófono electret y un comparador LM393. Salida digital: HIGH cuando detecta sonido fuerte (palmada).</p>' },
          { titulo: '4.2 Detección de doble palmada', contenido: '<p>El código cuenta palmadas en una ventana de tiempo (1 segundo). Si detecta 2, cambia el estado de la luz.</p>' },
          { titulo: '4.3 Relé para controlar lámpara', contenido: '<p>El Arduino no puede controlar 110V/220V directamente. El relé actúa como interruptor controlado por señal de 5V.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Control por sonido', explicacion: 'Sin tocar interruptores.' },
        { titulo: 'Doble palmada', explicacion: 'Evita activaciones accidentales.' },
        { titulo: 'Domótica básica', explicacion: 'Controla lámparas reales.' },
        { titulo: 'Económico', explicacion: 'Menos de $7.' },
        { titulo: 'Divertido', explicacion: 'Efecto "magia".' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Manos libres', explicacion: 'Útil con manos ocupadas.' }, { titulo: 'Simple', explicacion: 'Pocos componentes.' }],
        desventajas: [{ titulo: 'Falsos positivos', explicacion: 'Ruidos fuertes pueden activar.' }, { titulo: 'No muy preciso', explicacion: 'Difícil en ambientes ruidosos.' }]
      },
      cuadroComparativo: {
        titulo: 'Métodos de control de luces',
        columnas: ['Método', 'Comodidad', 'Costo', 'Confiabilidad'],
        filas: [['Interruptor manual', 'Baja', '$2', 'Alta'], ['Clap switch', 'Media', '$7', 'Media'], ['Control por voz', 'Alta', '$30', 'Alta'], ['App celular', 'Alta', '$15', 'Alta']]
      },
      videos: [{ titulo: 'Clap Switch con Arduino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '06:40' }],

      materiales: ['1 Arduino Nano', '1 sensor de sonido KY-038', '1 módulo relé 5V', '1 LED (simula lámpara)', '1 resistencia 220Ω', 'Protoboard', 'Cables jumper', 'Cable USB'],
      diseno: 'assets/img/robotica/bgu-02/p4-clap-switch.png',
      vistaDocente: {
        preparacion: ['Probar clap switch modelo', 'Armar 5 kits', 'Calibrar sensibilidad del sensor', 'Tener relés de repuesto'],
        pasos: ['Video de domótica', 'Explicar sensor de sonido', 'Conectar hardware', 'Programar detección de palmadas', 'Calibrar sensibilidad', 'Probar con palmadas reales'],
        erroresComunes: ['Sensor muy sensible: ajustar potenciómetro', 'No detecta palmadas: hablar más fuerte', 'Relé no activa: verificar pin de control'],
        evaluacion: 'Rúbrica (5 pts): detecta doble palmada (3), enciende/apaga luz (1), explica relé (1).'
      },
      vistaEstudiante: {
        tema: 'Clap switch: enciendo luces con palmadas.',
        diseno: 'assets/img/robotica/bgu-02/p4-clap-switch.png',
        materiales: ['Arduino', 'Sensor sonido', 'Relé', 'LED'],
        pasos: ['Conecta sensor de sonido a pin A0', 'Conecta relé a pin 8', 'Conecta LED al relé', 'Carga el código', 'Ajusta sensibilidad', 'Da 2 palmadas: ¡la luz cambia!'],
        mision: 'Tu sistema debe encender y apagar la luz con 2 palmadas claras.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu02-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$7', tiempoEstimado: '20 minutos', nivel: 'Fácil',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Nano', '1 sensor de sonido KY-038', '1 módulo relé 5V 1 canal', '1 LED blanco (simula lámpara)', '1 resistencia 220Ω', '1 protoboard', '8 cables jumper', 'Cable USB'],
          herramientas: ['Arduino IDE', 'Destornillador pequeño (para ajustar sensibilidad del sensor)']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el sensor de sonido', descripcion: 'KY-038: VCC → 5V, GND → GND, DO (digital out) → pin 7, AO (analógico) → pin A0.', icono: '🎤', tipoAccion: 'conectar', componentes: ['KY-038', 'Pines 7 y A0'], detalle: 'Usa DO para detección simple (HIGH/LOW). AO da valor graduado (0-1023).' },
          { numero: 2, titulo: 'Ajusta la sensibilidad', descripcion: 'Gira el potenciómetro azul del KY-038 hasta que el LED rojo del módulo se encienda solo con palmadas fuertes.', icono: '🔧', tipoAccion: 'probar', componentes: ['Potenciómetro', 'Sensor'], detalle: 'Muy sensible: se activa con ruidos. Poco sensible: no detecta palmadas.' },
          { numero: 3, titulo: 'Conecta el relé', descripcion: 'Relé: VCC → 5V, GND → GND, IN → pin 8.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Relé', 'Pin 8'], detalle: 'El relé tiene 3 terminales: COM (común), NO (normalmente abierto), NC (normalmente cerrado).' },
          { numero: 4, titulo: 'Conecta el LED (lámpara)', descripcion: 'LED → terminal COM del relé. Terminal NO → 5V con resistencia 220Ω.', icono: '💡', tipoAccion: 'conectar', componentes: ['LED', 'Relé'], detalle: 'En un proyecto real, el relé controlaría una lámpara de 110V (¡con precaución!).' },
          { numero: 5, titulo: 'Carga el código clap switch', descripcion: 'Copia el código (abajo). Cuenta palmadas en ventana de 1 segundo. Si detecta 2, cambia estado.', icono: '💻', tipoAccion: 'generico', componentes: ['Código'], detalle: 'La ventana de tiempo evita que ruidos aislados activen el sistema.' },
          { numero: 6, titulo: 'Prueba con palmadas', descripcion: 'Da 2 palmadas fuertes y juntas. ¿El LED cambia de estado? Prueba varias veces.', icono: '👏', tipoAccion: 'probar', componentes: ['Palmadas', 'LED'], detalle: 'Las palmadas deben ser en menos de 1 segundo entre sí.' },
          { numero: 7, titulo: 'Ajusta el umbral si es necesario', descripcion: 'Si se activa con ruidos, sube el umbral en el código (de 500 a 700). Si no detecta, bájalo.', icono: '🎯', tipoAccion: 'probar', componentes: ['Umbral', 'Código'], detalle: 'El valor típico es 500-600 en lectura analógica.' }
        ],
        guiaMontaje: { titulo: 'Consejos para detección confiable', pasos: ['Coloca el sensor lejos de fuentes de ruido constante.', 'Usa palmadas secas y fuertes, no aplausos largos.', 'Ajusta la sensibilidad hasta que solo detecte palmadas.', 'Prueba en diferentes ambientes (silencioso vs ruidoso).', 'Para lámparas reales, usa relé de 10A y cable calibre 14.'] },
        sugerencias: 'Agrega un tercer modo: 3 palmadas = modo fiesta (parpadeo). Puedes conectar un módulo Bluetooth para control dual (palmadas + celular).',
        codigoArduino: {
          titulo: 'Código del Clap Switch',
          descripcion: 'Detecta doble palmada y cambia el estado de la luz.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// CLAP SWITCH - CONTROL POR PALMADAS
// ============================================
// Sensor sonido: DO → pin 7, AO → pin A0
// Relé (luz): pin 8

const int pinSonidoDigital = 7;
const int pinSonidoAnalog = A0;
const int pinRele = 8;

const int UMBRAL = 500;        // Ajustar según ambiente
const int VENTANA_TIEMPO = 1000;  // 1 segundo para contar 2 palmadas

int estadoLuz = LOW;
int contadorPalmadas = 0;
unsigned long ultimaPalmada = 0;

void setup() {
  pinMode(pinSonidoDigital, INPUT);
  pinMode(pinRele, OUTPUT);
  Serial.begin(9600);
  digitalWrite(pinRele, estadoLuz);
  Serial.println("Clap switch listo. Da 2 palmadas.");
}

void loop() {
  int valorAnalog = analogRead(pinSonidoAnalog);
  
  // Detectar palmada (valor alto = sonido fuerte)
  if (valorAnalog > UMBRAL) {
    unsigned long ahora = millis();
    
    // Si es la primera palmada o dentro de la ventana
    if (contadorPalmadas == 0 || ahora - ultimaPalmada < VENTANA_TIEMPO) {
      contadorPalmadas++;
      ultimaPalmada = ahora;
      Serial.print("Palmada "); Serial.println(contadorPalmadas);
      
      // Si detectó 2 palmadas, cambiar estado
      if (contadorPalmadas >= 2) {
        estadoLuz = !estadoLuz;
        digitalWrite(pinRele, estadoLuz);
        Serial.println(estadoLuz ? "LUZ ENCENDIDA" : "LUZ APAGADA");
        contadorPalmadas = 0;  // Resetear contador
        delay(500);  // Evitar detección múltiple
      }
    } else {
      // Fuera de ventana, resetear
      contadorPalmadas = 1;
      ultimaPalmada = ahora;
    }
  }
  
  // Resetear contador si pasó mucho tiempo
  if (contadorPalmadas > 0 && millis() - ultimaPalmada > VENTANA_TIEMPO) {
    contadorPalmadas = 0;
  }
  
  delay(10);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T3 - P5: Contador de personas con barrera IR
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu02-t3-p5',
      titulo: 'Contador de personas con barrera infrarroja',
      trimestre: 3, unidad: 3, codigoCurricular: 'R.2.3.1',
      tiempoMin: 45, presupuestoEstimado: '$9',
      objetivo: 'Construir un sistema que cuente personas que entran y salen de un lugar usando 2 sensores infrarrojos, mostrando el total en display de 7 segmentos.',

      introduccion: `Los centros comerciales y estadios necesitan saber cuántas personas hay adentro. Con 2 sensores IR en la entrada se puede detectar la dirección del movimiento y contar entradas y salidas.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los contadores de personas modernos usan cámaras con IA, pero el método de barrera IR sigue siendo el más económico y confiable para puertas estrechas.' },
      paraQueSirve: `• Aprender detección de dirección con múltiples sensores.\n• Construir sistemas de conteo para eventos.\n• Controlar aforo de lugares.`,
      desarrollo: {
        subtemas: [
          { titulo: '5.1 Barrera infrarroja', contenido: '<p>Un sensor IR emite luz infrarroja invisible. Cuando algo la interrumpe, el receptor detecta el cambio. Usamos 2 sensores separados 10 cm.</p>' },
          { titulo: '5.2 Detección de dirección', contenido: '<p>Si el sensor 1 se activa antes que el 2: persona entrando. Si el 2 antes que el 1: persona saliendo. La secuencia determina la dirección.</p>' },
          { titulo: '5.3 Display de 7 segmentos', contenido: '<p>Muestra números del 0 al 9 con 7 LEDs organizados en forma de "8". Se controla con 7 pines del Arduino (o con driver TM1637 para simplificar).</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Conteo bidireccional', explicacion: 'Detecta entrada y salida.' },
        { titulo: 'Preciso', explicacion: 'Cuenta personas reales.' },
        { titulo: 'Display local', explicacion: 'Muestra el total.' },
        { titulo: 'Económico', explicacion: 'Menos de $9.' },
        { titulo: 'Útil', explicacion: 'Control de aforo.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Bajo costo', explicacion: 'Sensores IR cuestan $1 c/u.' }, { titulo: 'Simple', explicacion: 'Fácil de instalar.' }],
        desventajas: [{ titulo: 'Una persona a la vez', explicacion: 'Si pasan juntas, cuenta mal.' }, { titulo: 'Altura fija', explicacion: 'Debe estar a altura de cintura.' }]
      },
      cuadroComparativo: {
        titulo: 'Métodos de conteo de personas',
        columnas: ['Método', 'Precisión', 'Costo', 'Complejidad'],
        filas: [['Barrera IR (tuyo)', '90%', '$9', 'Baja'], ['Cámara con IA', '98%', '$100', 'Alta'], ['Sensor térmico', '85%', '$50', 'Media'], ['WiFi/Bluetooth', '80%', '$30', 'Media']]
      },
      videos: [{ titulo: 'Contador de Personas con IR', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '09:30' }],

      materiales: ['1 Arduino Uno', '2 sensores IR TCRT5000', '1 display de 7 segmentos (cátodo común)', '8 resistencias 220Ω', 'Protoboard', 'Cables jumper', 'Cable USB', 'Cinta adhesiva'],
      diseno: 'assets/img/robotica/bgu-02/p5-contador-personas.png',
      vistaDocente: {
        preparacion: ['Probar contador modelo', 'Armar 5 kits', 'Calibrar sensores IR', 'Tener displays de repuesto'],
        pasos: ['Video de control de aforo', 'Explicar barrera IR', 'Conectar 2 sensores', 'Conectar display 7 segmentos', 'Programar lógica de dirección', 'Probar conteo', 'Instalar en puerta'],
        erroresComunes: ['Sensores muy juntos: separar 10 cm', 'Cuenta doble: agregar debounce', 'Display no muestra: revisar resistencias', 'Dirección incorrecta: invertir orden de sensores'],
        evaluacion: 'Rúbrica (5 pts): cuenta correctamente (3), detecta dirección (1), explica sistema (1).'
      },
      vistaEstudiante: {
        tema: 'Contador de personas: cuento quién entra y sale.',
        diseno: 'assets/img/robotica/bgu-02/p5-contador-personas.png',
        materiales: ['Arduino', '2 sensores IR', 'Display 7 segmentos', 'Resistencias'],
        pasos: ['Conecta sensor 1 a pin 2, sensor 2 a pin 3', 'Conecta display 7 segmentos', 'Carga el código', 'Pasa la mano en un sentido: cuenta +1', 'Pasa en otro sentido: cuenta -1', 'Observa el display'],
        mision: 'Tu contador debe sumar cuando alguien entra y restar cuando sale, mostrando el total en el display.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu02-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$9', tiempoEstimado: '30 minutos', nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '2 sensores IR TCRT5000', '1 display de 7 segmentos (cátodo común)', '8 resistencias 220Ω', '1 protoboard', '15 cables jumper', 'Cable USB', 'Cinta adhesiva'],
          herramientas: ['Arduino IDE', 'Diagrama de pines del display 7 segmentos', 'Cinta métrica (para separar sensores 10 cm)']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el sensor IR 1 (entrada)', descripcion: 'TCRT5000 #1: VCC → 5V, GND → GND, DO → pin 2.', icono: '👁️', tipoAccion: 'conectar', componentes: ['Sensor 1', 'Pin 2'], detalle: 'Este sensor detecta primero a quien entra.' },
          { numero: 2, titulo: 'Conecta el sensor IR 2 (salida)', descripcion: 'TCRT5000 #2: VCC → 5V, GND → GND, DO → pin 3.', icono: '👁️', tipoAccion: 'conectar', componentes: ['Sensor 2', 'Pin 3'], detalle: 'Colócalo 10 cm después del sensor 1, en dirección de salida.' },
          { numero: 3, titulo: 'Conecta el display 7 segmentos', descripcion: 'Segmentos a, b, c, d, e, f, g → pines 4, 5, 6, 7, 8, 9, 10. Cada uno con resistencia 220Ω.', icono: '🔢', tipoAccion: 'conectar', componentes: ['Display', 'Pines 4-10'], detalle: 'El punto decimal (dp) no se usa. Conecta el pin común a GND.' },
          { numero: 4, titulo: 'Separa los sensores 10 cm', descripcion: 'Fija los 2 sensores IR en una base, separados exactamente 10 cm en línea recta.', icono: '📏', tipoAccion: 'pegar', componentes: ['Sensores', 'Base'], detalle: 'La distancia es crítica: muy juntos = no detecta dirección, muy separados = pierde personas.' },
          { numero: 5, titulo: 'Carga el código contador', descripcion: 'Copia el código (abajo). Detecta secuencia de activación para determinar dirección.', icono: '💻', tipoAccion: 'generico', componentes: ['Código'], detalle: 'El código usa debounce de 200ms para evitar conteos dobles.' },
          { numero: 6, titulo: 'Prueba el conteo de entrada', descripcion: 'Pasa la mano primero por sensor 1, luego por sensor 2. ¿El display suma 1?', icono: '➕', tipoAccion: 'probar', componentes: ['Mano', 'Sensores'], detalle: 'Debes pasar en menos de 2 segundos entre sensores.' },
          { numero: 7, titulo: 'Prueba el conteo de salida', descripcion: 'Pasa la mano primero por sensor 2, luego por sensor 1. ¿El display resta 1?', icono: '➖', tipoAccion: 'probar', componentes: ['Mano', 'Sensores'], detalle: 'El contador no debe bajar de 0 (no hay personas negativas).' },
          { numero: 8, titulo: 'Instala en la puerta', descripcion: 'Fija los sensores a la altura de la cintura (1 metro) en el marco de la puerta.', icono: '🚪', tipoAccion: 'pegar', componentes: ['Sensores', 'Puerta'], detalle: 'Asegúrate de que las personas pasen entre los sensores, no por los lados.' }
        ],
        guiaMontaje: { titulo: 'Consejos para conteo preciso', pasos: ['Separa los sensores exactamente 10 cm.', 'Alinea los sensores a la misma altura.', 'Usa debounce de 200ms para evitar rebotes.', 'No cuentes si el valor es 0 (no hay personas negativas).', 'Prueba con varias personas pasando rápido.'] },
        sugerencias: 'Agrega un buzzer que suene cuando se alcance el aforo máximo. Puedes conectar un módulo Bluetooth para enviar el conteo al celular del encargado.',
        codigoArduino: {
          titulo: 'Código del Contador de Personas',
          descripcion: 'Cuenta entradas y salidas con 2 sensores IR y muestra en display 7 segmentos.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// CONTADOR DE PERSONAS CON BARRERA IR
// ============================================
// Sensor 1 (entrada): pin 2
// Sensor 2 (salida): pin 3
// Display 7 segmentos: pines 4-10 (a,b,c,d,e,f,g)

const int sensor1 = 2;
const int sensor2 = 3;

// Pines del display 7 segmentos (a,b,c,d,e,f,g)
const int segPins[7] = {4, 5, 6, 7, 8, 9, 10};

// Patrones para dígitos 0-9 (segmentos a-g)
const byte digitos[10][7] = {
  {1,1,1,1,1,1,0},  // 0
  {0,1,1,0,0,0,0},  // 1
  {1,1,0,1,1,0,1},  // 2
  {1,1,1,1,0,0,1},  // 3
  {0,1,1,0,0,1,1},  // 4
  {1,0,1,1,0,1,1},  // 5
  {1,0,1,1,1,1,1},  // 6
  {1,1,1,0,0,0,0},  // 7
  {1,1,1,1,1,1,1},  // 8
  {1,1,1,1,0,1,1}   // 9
};

int contador = 0;
bool sensor1Activo = false;
bool sensor2Activo = false;
unsigned long tiempoSensor1 = 0;
unsigned long tiempoSensor2 = 0;

void mostrarDigito(int num) {
  num = constrain(num, 0, 9);
  for (int i = 0; i < 7; i++) {
    digitalWrite(segPins[i], digitos[num][i]);
  }
}

void setup() {
  pinMode(sensor1, INPUT);
  pinMode(sensor2, INPUT);
  for (int i = 0; i < 7; i++) pinMode(segPins[i], OUTPUT);
  Serial.begin(9600);
  mostrarDigito(0);
  Serial.println("Contador de personas iniciado.");
}

void loop() {
  bool s1 = digitalRead(sensor1) == LOW;  // LOW = detecta
  bool s2 = digitalRead(sensor2) == LOW;
  
  // Detectar activación del sensor 1
  if (s1 && !sensor1Activo) {
    sensor1Activo = true;
    tiempoSensor1 = millis();
  }
  if (!s1) sensor1Activo = false;
  
  // Detectar activación del sensor 2
  if (s2 && !sensor2Activo) {
    sensor2Activo = true;
    tiempoSensor2 = millis();
  }
  if (!s2) sensor2Activo = false;
  
  // Persona entrando: sensor 1 primero, luego sensor 2
  if (sensor1Activo && sensor2Activo) {
    if (tiempoSensor1 < tiempoSensor2 && millis() - tiempoSensor2 < 2000) {
      contador++;
      Serial.print("Entrada. Total: "); Serial.println(contador);
      mostrarDigito(contador % 10);
      sensor1Activo = false;
      sensor2Activo = false;
      delay(500);  // debounce
    }
    // Persona saliendo: sensor 2 primero, luego sensor 1
    else if (tiempoSensor2 < tiempoSensor1 && millis() - tiempoSensor1 < 2000) {
      if (contador > 0) contador--;
      Serial.print("Salida. Total: "); Serial.println(contador);
      mostrarDigito(contador % 10);
      sensor1Activo = false;
      sensor2Activo = false;
      delay(500);
    }
  }
  
  delay(10);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T3 - P6: Robot que dibuja (plotter XY simple)
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu02-t3-p6',
      titulo: 'Plotter XY: robot que dibuja figuras',
      trimestre: 3, unidad: 3, codigoCurricular: 'R.2.3.2',
      tiempoMin: 45, presupuestoEstimado: '$18',
      objetivo: 'Construir un plotter de 2 ejes con 2 servos que dibuje figuras geométricas moviendo un marcador sobre papel.',

      introduccion: `Los plotters son robots que dibujan con precisión. Usan 2 motores para mover un lápiz en los ejes X e Y. Con 2 servos y palancas puedes construir uno que dibuje cuadrados, círculos y tu nombre.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El primer plotter fue inventado en 1953 por Remington Rand. Hoy los plotters de inyección de tinta pueden imprimir en formatos de hasta 1.5 metros de ancho.' },
      paraQueSirve: `• Aprender cinemática de 2 ejes.\n• Construir máquinas de dibujo automático.\n• Entender coordenadas cartesianas en robótica.`,
      desarrollo: {
        subtemas: [
          { titulo: '6.1 Mecanismo de 2 ejes', contenido: '<p>Un servo controla el movimiento horizontal (eje X) y otro el vertical (eje Y). El lápiz se mueve en un plano cartesiano.</p>' },
          { titulo: '6.2 Coordenadas cartesianas', contenido: '<p>Cada punto del dibujo tiene coordenadas (X, Y). El plotter convierte estas coordenadas en ángulos de los servos.</p>' },
          { titulo: '6.3 Figuras geométricas', contenido: '<p>Un cuadrado son 4 líneas rectas. Un círculo son muchos puntos pequeños. El código calcula las coordenadas y mueve los servos.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Dibuja figuras', explicacion: 'Cuadrados, círculos, letras.' },
        { titulo: '2 ejes', explicacion: 'Movimiento X e Y.' },
        { titulo: 'Preciso', explicacion: 'Repite el mismo dibujo.' },
        { titulo: 'Programable', explicacion: 'Cambia las figuras.' },
        { titulo: 'Educativo', explicacion: 'Geometría en acción.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Creativo', explicacion: 'Dibuja lo que programes.' }, { titulo: 'Bajo costo', explicacion: 'Solo 2 servos.' }],
        desventajas: [{ titulo: 'Área pequeña', explicacion: 'Limitado por longitud de palancas.' }, { titulo: 'Lento', explicacion: 'Los servos no son rápidos.' }]
      },
      cuadroComparativo: {
        titulo: 'Tipos de plotters',
        columnas: ['Tipo', 'Ejes', 'Precisión', 'Costo'],
        filas: [['Plotter servo (tuyo)', '2', '±5 mm', '$18'], ['Plotter CNC', '3', '±0.1 mm', '$500'], ['Plotter de inyección', '2', '±0.01 mm', '$200'], ['Plotter de gran formato', '2', '±0.5 mm', '$5000']]
      },
      videos: [{ titulo: 'Plotter XY con Servos', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '11:40' }],

      materiales: ['1 Arduino Uno', '2 servos SG90', '2 palancas de cartón rígido (15 cm)', '1 marcador delgado', '1 pinza para marcador', '1 base de cartón 30x30 cm', 'Tornillos M3', 'Cables jumper', 'Fuente 5V 2A', 'Cable USB', 'Hojas de papel'],
      diseno: 'assets/img/robotica/bgu-02/p6-plotter-xy.png',
      vistaDocente: {
        preparacion: ['Armar plotter modelo', 'Cortar palancas de cartón', 'Probar figuras básicas', 'Tener servos de repuesto', 'Preparar papel'],
        pasos: ['Video de plotter industrial', 'Explicar coordenadas XY', 'Armar estructura de palancas', 'Montar servos', 'Conectar al Arduino', 'Programar figuras', 'Probar dibujo', 'Competencia de precisión'],
        erroresComunes: ['Servos no sincronizados: calibrar ángulos', 'Lápiz no toca el papel: ajustar altura', 'Dibujo deformado: palancas muy largas', 'Servos tiemblan: fuente insuficiente'],
        evaluacion: 'Rúbrica (5 pts): dibuja cuadrado (2), dibuja círculo (2), explica coordenadas (1).'
      },
      vistaEstudiante: {
        tema: 'Plotter XY: mi robot dibuja figuras geométricas.',
        diseno: 'assets/img/robotica/bgu-02/p6-plotter-xy.png',
        materiales: ['Arduino', '2 servos', 'Palancas', 'Marcador', 'Base'],
        pasos: ['Arma las 2 palancas en cruz', 'Monta un servo en cada eje', 'Fija el marcador en la punta', 'Conecta los servos al Arduino', 'Carga el código de figuras', 'Observa el dibujo'],
        mision: 'Tu plotter debe dibujar un cuadrado de 5 cm de lado con precisión.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu02-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$18', tiempoEstimado: '40 minutos', nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '2 servomotores SG90', '2 palancas de cartón rígido de 15 cm', '1 marcador delgado', '1 pinza pequeña para marcador', '1 base de cartón 30x30 cm', 'Tornillos M3 y tuercas', '15 cables jumper', 'Fuente 5V 2A', 'Cable USB', 'Hojas de papel blanco'],
          herramientas: ['Arduino IDE', 'Librería Servo', 'Tijeras', 'Silicón caliente', 'Regla', 'Transportador']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Corta las palancas', descripcion: 'Corta 2 tiras de cartón rígido de 15 cm de largo y 2 cm de ancho. Haz un agujero en un extremo de cada una.', icono: '✂️', tipoAccion: 'cortar', componentes: ['Cartón', 'Palancas'], detalle: 'Las palancas deben ser rígidas. Usa 2 capas de cartón pegadas si es necesario.' },
          { numero: 2, titulo: 'Monta el servo del eje X', descripcion: 'Fija el servo 1 en la base. Conecta la palanca 1 al eje del servo con un tornillo.', icono: '🔩', tipoAccion: 'pegar', componentes: ['Servo X', 'Palanca 1', 'Base'], detalle: 'El servo X mueve todo el brazo horizontalmente.' },
          { numero: 3, titulo: 'Monta el servo del eje Y', descripcion: 'Fija el servo 2 al extremo libre de la palanca 1. Conecta la palanca 2 al servo 2.', icono: '🔩', tipoAccion: 'pegar', componentes: ['Servo Y', 'Palanca 2'], detalle: 'El servo Y mueve la punta verticalmente. Forma una estructura en "L".' },
          { numero: 4, titulo: 'Instala el marcador', descripcion: 'Fija la pinza al extremo de la palanca 2. Coloca el marcador en la pinza, apuntando hacia abajo.', icono: '✏️', tipoAccion: 'pegar', componentes: ['Pinza', 'Marcador'], detalle: 'El marcador debe tocar el papel cuando los servos están en posición de dibujo.' },
          { numero: 5, titulo: 'Conecta los servos', descripcion: 'Servo X → pin 9, Servo Y → pin 10. VCC a fuente 5V externa, GND común.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Servos', 'Pines 9-10'], detalle: 'Usa fuente externa para los servos. El Arduino no da suficiente corriente.' },
          { numero: 6, titulo: 'Coloca el papel', descripcion: 'Pega una hoja de papel en la base, debajo del marcador. Asegúrate de que el marcador pueda llegar a toda la hoja.', icono: '📄', tipoAccion: 'pegar', componentes: ['Papel', 'Base'], detalle: 'Usa cinta adhesiva en las 4 esquinas del papel.' },
          { numero: 7, titulo: 'Carga el código del plotter', descripcion: 'Copia el código (abajo). Define las coordenadas de las figuras a dibujar.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Coordenadas'], detalle: 'El código convierte coordenadas (X,Y) en ángulos de servos.' },
          { numero: 8, titulo: 'Prueba el dibujo', descripcion: 'Ejecuta el código. El plotter debe dibujar un cuadrado. Ajusta los ángulos si el dibujo está deformado.', icono: '🎨', tipoAccion: 'probar', componentes: ['Plotter', 'Papel'], detalle: 'Si el cuadrado no cierra, ajusta los límites de los servos en el código.' }
        ],
        guiaMontaje: { titulo: 'Consejos para dibujos precisos', pasos: ['Usa cartón rígido para las palancas (no se doblen).', 'Fija bien los servos a la base (no se muevan).', 'Calibra los ángulos mínimo y máximo de cada servo.', 'Usa marcador de punta fina para mejor definición.', 'Dibuja figuras simples primero (líneas, luego cuadrado, luego círculo).'] },
        sugerencias: 'Agrega un tercer servo para levantar/bajar el lápiz (eje Z). Puedes programar que dibuje tu nombre letra por letra. Usa papel cuadriculado para verificar precisión.',
        codigoArduino: {
          titulo: 'Código del Plotter XY',
          descripcion: 'Dibuja figuras geométricas moviendo 2 servos en coordenadas cartesianas.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// PLOTTER XY CON 2 SERVOS
// ============================================
// Servo X (horizontal): pin 9
// Servo Y (vertical): pin 10

#include <Servo.h>

Servo servoX, servoY;

// Límites de los servos (ajustar según tu mecánica)
const int X_MIN = 30, X_MAX = 150;
const int Y_MIN = 30, Y_MAX = 150;

// Punto actual
int xActual = 90, yActual = 90;

void setup() {
  servoX.attach(9);
  servoY.attach(10);
  Serial.begin(9600);
  
  // Posición inicial (centro)
  moverA(90, 90);
  delay(1000);
  
  Serial.println("Plotter listo. Dibujando cuadrado...");
  dibujarCuadrado(60, 60, 40);  // centro (60,60), lado 40
}

void moverA(int x, int y) {
  x = constrain(x, X_MIN, X_MAX);
  y = constrain(y, Y_MIN, Y_MAX);
  
  // Interpolación suave
  while (xActual != x || yActual != y) {
    if (xActual < x) xActual++;
    else if (xActual > x) xActual--;
    if (yActual < y) yActual++;
    else if (yActual > y) yActual--;
    
    servoX.write(xActual);
    servoY.write(yActual);
    delay(15);  // velocidad de movimiento
  }
}

void dibujarLinea(int x1, int y1, int x2, int y2) {
  int pasos = max(abs(x2-x1), abs(y2-y1));
  for (int i = 0; i <= pasos; i++) {
    float t = (float)i / pasos;
    int x = x1 + (x2 - x1) * t;
    int y = y1 + (y2 - y1) * t;
    moverA(x, y);
  }
}

void dibujarCuadrado(int cx, int cy, int lado) {
  int mitad = lado / 2;
  dibujarLinea(cx-mitad, cy-mitad, cx+mitad, cy-mitad);  // arriba
  dibujarLinea(cx+mitad, cy-mitad, cx+mitad, cy+mitad);  // derecha
  dibujarLinea(cx+mitad, cy+mitad, cx-mitad, cy+mitad);  // abajo
  dibujarLinea(cx-mitad, cy+mitad, cx-mitad, cy-mitad);  // izquierda
  Serial.println("Cuadrado dibujado.");
}

void loop() {
  // Después de dibujar, el plotter se detiene
  // Para dibujar otra figura, reinicia el Arduino
}`
        }
      }
    }
  ]
};

if (typeof window !== 'undefined') window.ROBOTICA_BGU_02 = robotica_bgu_02;