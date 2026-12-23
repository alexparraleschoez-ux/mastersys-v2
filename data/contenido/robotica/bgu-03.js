// ============================================================
// 🤖 ROBÓTICA — 3ro BTI (bgu-03) — Proyectos SENCILLOS Y ÚNICOS
// Arduino + sensores + actuadores básicos
// Materiales reciclados - Presupuesto < $20 - Edad: 18-19 años
// SIN repetición con grados anteriores
// ============================================================

export const robotica_bgu_03 = {
  nivel: 'bgu-03',
  modulo: 'robotica',
  etiqueta: '3ro BTI',
  proyectos: [

    // ═══════════════════════════════════════════════════════
    // T1 - P1: Sistema de estacionamiento inteligente
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu03-t1-p1',
      titulo: 'Sistema de estacionamiento inteligente con ultrasónico',
      trimestre: 1, unidad: 1, codigoCurricular: 'R.3.1.1',
      tiempoMin: 45, presupuestoEstimado: '$10',
      objetivo: 'Construir un sistema que detecte la distancia de un vehículo con sensor ultrasónico y muestre el estado del parqueadero (libre/ocupado) con LEDs y buzzer.',

      introduccion: `Los parqueaderos inteligentes usan sensores para indicar si hay espacios disponibles. Con un sensor ultrasónico HC-SR04 puedes medir la distancia de un vehículo y mostrar si el espacio está libre o ocupado con LEDs de colores.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los parqueaderos inteligentes reducen el tiempo de búsqueda de espacio en un 43% y disminuyen las emisiones de CO2 de los vehículos que dan vueltas buscando.' },
      paraQueSirve: `• Aprender a usar sensores ultrasónicos en aplicaciones reales.\n• Construir sistemas de indicación visual.\n• Optimizar el uso de espacios de estacionamiento.`,
      desarrollo: {
        subtemas: [
          { titulo: '1.1 Sensor ultrasónico HC-SR04', contenido: '<p>Mide distancia emitiendo ondas de 40 kHz y calculando el tiempo del eco. Rango: 2-400 cm, precisión ±3 mm.</p>' },
          { titulo: '1.2 Lógica de estados', contenido: '<p>Distancia > 100 cm: ESPACIO LIBRE (LED verde). Distancia 30-100 cm: PRECAUCIÓN (LED amarillo). Distancia < 30 cm: OCUPADO (LED rojo + buzzer).</p>' },
          { titulo: '1.3 Display de estado', contenido: '<p>Un display LCD 16x2 muestra "ESPACIO LIBRE" o "OCUPADO" según la lectura del sensor.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Detección automática', explicacion: 'Sin intervención humana.' },
        { titulo: 'Indicación visual', explicacion: 'LEDs de colores.' },
        { titulo: 'Alerta sonora', explicacion: 'Buzzer cuando está ocupado.' },
        { titulo: 'Display informativo', explicacion: 'LCD con mensaje claro.' },
        { titulo: 'Económico', explicacion: 'Menos de $10.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Reduce tiempo de búsqueda', explicacion: 'Indicación inmediata.' }, { titulo: 'Bajo costo', explicacion: 'Sensor + LEDs + LCD.' }],
        desventajas: [{ titulo: 'Un solo espacio', explicacion: 'Necesita un sensor por espacio.' }, { titulo: 'Interferencias', explicacion: 'Objetos pequeños pueden activarlo.' }]
      },
      cuadroComparativo: {
        titulo: 'Sistemas de parqueadero',
        columnas: ['Tipo', 'Costo por espacio', 'Precisión', 'Mantenimiento'],
        filas: [['Manual (guardia)', '$500/mes', 'Media', 'Alto'], ['Ultrasónico (tuyo)', '$10', 'Alta', 'Bajo'], ['Cámara con IA', '$200', 'Muy alta', 'Medio'], ['Sensor magnético', '$50', 'Alta', 'Bajo']]
      },
      videos: [{ titulo: 'Parqueadero Inteligente', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '09:20' }],

      materiales: ['1 Arduino Uno', '1 sensor HC-SR04', '3 LEDs (rojo, amarillo, verde)', '3 resistencias 220Ω', '1 buzzer activo', '1 display LCD 16x2 con I2C', 'Protoboard', 'Cables jumper', 'Cable USB', 'Caja para montar'],
      diseno: 'assets/img/robotica/bgu-03/p1-estacionamiento.png',
      vistaDocente: {
        preparacion: ['Probar sistema modelo', 'Armar 5 kits', 'Calibrar distancias', 'Tener HC-SR04 de repuesto'],
        pasos: ['Video de parqueadero inteligente', 'Explicar HC-SR04', 'Conectar hardware', 'Programar lógica de estados', 'Calibrar distancias', 'Probar con objetos', 'Competencia de precisión'],
        erroresComunes: ['Sensor no mide: verificar Trig/Echo', 'LEDs no encienden: revisar polaridad', 'LCD no muestra: ajustar contraste', 'Buzzer no suena: verificar pin'],
        evaluacion: 'Rúbrica (5 pts): detecta distancia (2), cambia LEDs correctamente (2), explica sistema (1).'
      },
      vistaEstudiante: {
        tema: 'Estacionamiento inteligente: detecto vehículos con ultrasonido.',
        diseno: 'assets/img/robotica/bgu-03/p1-estacionamiento.png',
        materiales: ['Arduino', 'HC-SR04', '3 LEDs', 'Buzzer', 'LCD'],
        pasos: ['Conecta HC-SR04 a pines 9 y 10', 'Conecta LEDs a pines 13, 12, 11', 'Conecta LCD por I2C', 'Carga el código', 'Prueba con objetos a diferentes distancias', 'Observa los cambios de estado'],
        mision: 'Tu sistema debe cambiar de verde a amarillo a rojo según la distancia del objeto.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu03-trimestre-1-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$10', tiempoEstimado: '25 minutos', nivel: 'Fácil',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '1 sensor HC-SR04', '3 LEDs (rojo, amarillo, verde)', '3 resistencias 220Ω', '1 buzzer activo 5V', '1 display LCD 16x2 con módulo I2C', '1 protoboard', '12 cables jumper', 'Cable USB', 'Caja plástica para montar'],
          herramientas: ['Arduino IDE', 'Librería LiquidCrystal_I2C', 'Regla para calibrar distancias', 'Objetos de prueba (cajas, libros)']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el sensor ultrasónico', descripcion: 'HC-SR04: VCC → 5V, GND → GND, Trig → pin 9, Echo → pin 10.', icono: '📡', tipoAccion: 'conectar', componentes: ['HC-SR04', 'Pines 9-10'], detalle: 'Trig envía la onda, Echo recibe el eco. No invertir.' },
          { numero: 2, titulo: 'Conecta los LEDs de estado', descripcion: 'LED verde → pin 13 (libre), LED amarillo → pin 12 (precaución), LED rojo → pin 11 (ocupado). Cada uno con resistencia 220Ω.', icono: '💡', tipoAccion: 'conectar', componentes: ['LEDs', 'Pines 11-13'], detalle: 'La resistencia protege el LED. Sin ella se quema.' },
          { numero: 3, titulo: 'Conecta el buzzer', descripcion: 'Buzzer activo: positivo → pin 8, negativo → GND.', icono: '🔊', tipoAccion: 'conectar', componentes: ['Buzzer', 'Pin 8'], detalle: 'El buzzer activo tiene polaridad. Suena cuando recibe voltaje.' },
          { numero: 4, titulo: 'Conecta el display LCD', descripcion: 'LCD I2C: VCC → 5V, GND → GND, SDA → A4, SCL → A5.', icono: '📺', tipoAccion: 'conectar', componentes: ['LCD', 'I2C'], detalle: 'I2C usa solo 2 cables para datos. Dirección típica: 0x27.' },
          { numero: 5, titulo: 'Carga el código del estacionamiento', descripcion: 'Copia el código (abajo). Define umbrales: >100cm libre, 30-100cm precaución, <30cm ocupado.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Umbrales'], detalle: 'Los umbrales se ajustan según el tamaño de tu espacio de prueba.' },
          { numero: 6, titulo: 'Calibra las distancias', descripcion: 'Coloca objetos a 20 cm, 50 cm, 150 cm. Verifica que los LEDs cambien correctamente.', icono: '🎯', tipoAccion: 'probar', componentes: ['Objetos', 'Regla'], detalle: 'Si no cambia en el punto correcto, ajusta los valores en el código.' },
          { numero: 7, titulo: 'Prueba el sistema completo', descripcion: 'Acerca y aleja un objeto. ¿Los LEDs cambian? ¿El buzzer suena cuando está ocupado? ¿El LCD muestra el mensaje correcto?', icono: '🚗', tipoAccion: 'probar', componentes: ['Sistema completo'], detalle: 'El buzzer debe sonar solo cuando el LED rojo está encendido.' },
          { numero: 8, titulo: 'Monta en la caja', descripcion: 'Fija todo en la caja plástica. Deja el sensor apuntando hacia afuera. Haz agujeros para los LEDs y el buzzer.', icono: '📦', tipoAccion: 'pegar', componentes: ['Caja', 'Circuito'], detalle: 'El sensor debe quedar a la altura de un vehículo (50-100 cm del piso).' }
        ],
        guiaMontaje: { titulo: 'Consejos para detección confiable', pasos: ['Coloca el sensor a 50-100 cm de altura.', 'Evita obstáculos laterales que reflejen el sonido.', 'Usa objetos grandes para probar (cajas, no papeles).', 'Ajusta los umbrales según el tamaño real del espacio.', 'Prueba en diferentes condiciones de luz (el LCD debe ser legible).'] },
        sugerencias: 'Agrega un segundo sensor para monitorear 2 espacios. Puedes conectar un módulo WiFi ESP8266 para enviar el estado a una app móvil.',
        codigoArduino: {
          titulo: 'Código del Estacionamiento Inteligente',
          descripcion: 'Mide distancia y cambia LEDs según el estado del espacio.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ESTACIONAMIENTO INTELIGENTE
// ============================================
// HC-SR04: Trig=9, Echo=10
// LED verde=13, amarillo=12, rojo=11
// Buzzer=8
// LCD I2C: SDA=A4, SCL=A5

#include <Wire.h>
#include <LiquidCrystal_I2C.h>

const int trigPin = 9;
const int echoPin = 10;
const int ledVerde = 13;
const int ledAmarillo = 12;
const int ledRojo = 11;
const int buzzer = 8;

LiquidCrystal_I2C lcd(0x27, 16, 2);

// Umbrales (ajustar según espacio)
const int DIST_LIBRE = 100;    // cm
const int DIST_PRECAUCION = 30; // cm

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(ledVerde, OUTPUT);
  pinMode(ledAmarillo, OUTPUT);
  pinMode(ledRojo, OUTPUT);
  pinMode(buzzer, OUTPUT);
  
  lcd.init();
  lcd.backlight();
  lcd.setCursor(0, 0);
  lcd.print("Estacionamiento");
  lcd.setCursor(0, 1);
  lcd.print("Inteligente");
  delay(2000);
  
  Serial.begin(9600);
}

long medirDistancia() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  
  long duracion = pulseIn(echoPin, HIGH);
  return duracion / 58.0;  // convertir a cm
}

void loop() {
  long distancia = medirDistancia();
  Serial.print("Distancia: ");
  Serial.print(distancia);
  Serial.println(" cm");
  
  // Apagar todos los LEDs primero
  digitalWrite(ledVerde, LOW);
  digitalWrite(ledAmarillo, LOW);
  digitalWrite(ledRojo, LOW);
  noTone(buzzer);
  
  if (distancia > DIST_LIBRE) {
    // ESPACIO LIBRE
    digitalWrite(ledVerde, HIGH);
    lcd.clear();
    lcd.setCursor(0, 0);
    lcd.print("ESPACIO LIBRE");
    lcd.setCursor(0, 1);
    lcd.print("Dist: ");
    lcd.print(distancia);
    lcd.print(" cm");
  } else if (distancia > DIST_PRECAUCION) {
    // PRECAUCIÓN
    digitalWrite(ledAmarillo, HIGH);
    lcd.clear();
    lcd.setCursor(0, 0);
    lcd.print("PRECAUCION");
    lcd.setCursor(0, 1);
    lcd.print("Dist: ");
    lcd.print(distancia);
    lcd.print(" cm");
  } else {
    // OCUPADO
    digitalWrite(ledRojo, HIGH);
    tone(buzzer, 1000, 200);
    lcd.clear();
    lcd.setCursor(0, 0);
    lcd.print("OCUPADO");
    lcd.setCursor(0, 1);
    lcd.print("Dist: ");
    lcd.print(distancia);
    lcd.print(" cm");
  }
  
  delay(500);  // Medir cada medio segundo
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T1 - P2: Control de acceso con teclado matricial
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu03-t1-p2',
      titulo: 'Control de acceso con teclado matricial y servo',
      trimestre: 1, unidad: 1, codigoCurricular: 'R.3.1.2',
      tiempoMin: 45, presupuestoEstimado: '$14',
      objetivo: 'Construir un sistema de control de acceso que abra una puerta (servo) solo cuando se ingresa el código correcto en un teclado matricial 4x4.',

      introduccion: `Las oficinas y laboratorios usan teclados para controlar el acceso. Con un teclado matricial 4x4 y un servo puedes construir tu propio sistema de seguridad con código personalizado.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los teclados matriciales usan solo 8 pines para controlar 16 teclas (4 filas × 4 columnas). Esto ahorra pines del microcontrolador.' },
      paraQueSirve: `• Aprender a usar teclados matriciales.\n• Construir sistemas de seguridad con código.\n• Controlar actuadores (servo) según entrada de usuario.`,
      desarrollo: {
        subtemas: [
          { titulo: '2.1 Teclado matricial 4x4', contenido: '<p>Tiene 4 filas y 4 columnas. Al presionar una tecla, se conecta una fila con una columna. El Arduino escanea para detectar cuál.</p>' },
          { titulo: '2.2 Librería Keypad', contenido: '<p>La librería Keypad simplifica la lectura del teclado. Solo defines las filas, columnas y el mapa de teclas.</p>' },
          { titulo: '2.3 Lógica de acceso', contenido: '<p>El usuario ingresa 4 dígitos. Si coinciden con el código guardado, el servo gira 90° (abre) por 3 segundos y vuelve a 0° (cierra).</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Código personalizable', explicacion: 'Cambia la contraseña fácilmente.' },
        { titulo: 'Feedback visual', explicacion: 'LED verde/rojo según acceso.' },
        { titulo: 'Control de servo', explicacion: 'Abre/cierra puerta.' },
        { titulo: 'Seguro', explicacion: 'Solo quien sabe el código entra.' },
        { titulo: 'Económico', explicacion: 'Menos de $14.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Sin llaves físicas', explicacion: 'No se pierden.' }, { titulo: 'Código cambiable', explicacion: 'Actualiza la seguridad.' }],
        desventajas: [{ titulo: 'Requiere memorizar código', explicacion: 'Si lo olvidas, no entras.' }, { titulo: 'Un solo usuario', explicacion: 'Sin múltiples códigos.' }]
      },
      cuadroComparativo: {
        titulo: 'Métodos de control de acceso',
        columnas: ['Método', 'Seguridad', 'Costo', 'Comodidad'],
        filas: [['Llave física', 'Media', '$5', 'Baja'], ['Teclado (tuyo)', 'Alta', '$14', 'Media'], ['Tarjeta RFID', 'Alta', '$20', 'Alta'], ['Huella digital', 'Muy alta', '$50', 'Muy alta']]
      },
      videos: [{ titulo: 'Control de Acceso con Keypad', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '11:30' }],

      materiales: ['1 Arduino Uno', '1 teclado matricial 4x4', '1 servo SG90', '2 LEDs (verde, rojo)', '2 resistencias 220Ω', '1 buzzer', 'Protoboard', 'Cables jumper', 'Cable USB', 'Caja para montar'],
      diseno: 'assets/img/robotica/bgu-03/p2-control-acceso.png',
      vistaDocente: {
        preparacion: ['Probar sistema modelo', 'Armar 5 kits', 'Instalar librería Keypad', 'Definir código maestro (ej: 1234)'],
        pasos: ['Video de control de acceso', 'Explicar teclado matricial', 'Conectar hardware', 'Programar lectura de teclas', 'Implementar lógica de código', 'Probar acceso correcto/incorrecto', 'Competencia de seguridad'],
        erroresComunes: ['Teclado no lee: verificar conexión de 8 pines', 'Servo no gira: revisar alimentación', 'Código no coincide: verificar array de contraseña', 'LEDs no encienden: revisar polaridad'],
        evaluacion: 'Rúbrica (5 pts): abre con código correcto (3), niega acceso incorrecto (1), explica teclado matricial (1).'
      },
      vistaEstudiante: {
        tema: 'Control de acceso: abro la puerta con código secreto.',
        diseno: 'assets/img/robotica/bgu-03/p2-control-acceso.png',
        materiales: ['Arduino', 'Teclado 4x4', 'Servo', 'LEDs', 'Buzzer'],
        pasos: ['Conecta teclado matricial a pines 2-9', 'Conecta servo a pin 10', 'Conecta LEDs y buzzer', 'Carga el código', 'Ingresa código 1234', 'Observa cómo abre la puerta'],
        mision: 'Tu sistema debe abrir la puerta (servo) solo con el código correcto y negar el acceso con código incorrecto.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu03-trimestre-1-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$14', tiempoEstimado: '30 minutos', nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '1 teclado matricial 4x4', '1 servo SG90', '1 LED verde', '1 LED rojo', '2 resistencias 220Ω', '1 buzzer activo', '1 protoboard', '15 cables jumper', 'Cable USB', 'Caja para montar'],
          herramientas: ['Arduino IDE', 'Librería Keypad', 'Librería Servo', 'Destornillador pequeño']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el teclado matricial', descripcion: '8 pines del teclado a pines 2-9 del Arduino (filas: 2,3,4,5; columnas: 6,7,8,9).', icono: '⌨️', tipoAccion: 'conectar', componentes: ['Teclado', 'Pines 2-9'], detalle: 'El orden es crítico: filas primero, luego columnas.' },
          { numero: 2, titulo: 'Conecta el servo', descripcion: 'Servo: señal → pin 10, VCC → 5V, GND → GND.', icono: '⚙️', tipoAccion: 'conectar', componentes: ['Servo', 'Pin 10'], detalle: 'El servo representa la cerradura de la puerta.' },
          { numero: 3, titulo: 'Conecta los LEDs', descripcion: 'LED verde → pin 11 (acceso permitido), LED rojo → pin 12 (acceso denegado). Cada uno con resistencia 220Ω.', icono: '💡', tipoAccion: 'conectar', componentes: ['LEDs', 'Pines 11-12'], detalle: 'Verde = código correcto, rojo = código incorrecto.' },
          { numero: 4, titulo: 'Conecta el buzzer', descripcion: 'Buzzer: positivo → pin 13, negativo → GND.', icono: '🔊', tipoAccion: 'conectar', componentes: ['Buzzer', 'Pin 13'], detalle: 'Suena diferente para acceso permitido vs denegado.' },
          { numero: 5, titulo: 'Instala la librería Keypad', descripcion: 'En Arduino IDE: Sketch > Include Library > Manage Libraries > busca "Keypad" > Install.', icono: '📚', tipoAccion: 'generico', componentes: ['Librería'], detalle: 'Sin esta librería, el código no compila.' },
          { numero: 6, titulo: 'Carga el código de acceso', descripcion: 'Copia el código (abajo). El código maestro es 1234. Cámbialo en la variable password[].', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Contraseña'], detalle: 'Puedes cambiar el código a cualquier combinación de 4 dígitos.' },
          { numero: 7, titulo: 'Prueba el acceso correcto', descripcion: 'Ingresa 1-2-3-4 en el teclado. ¿El LED verde enciende? ¿El servo gira? ¿Suena el buzzer de éxito?', icono: '✅', tipoAccion: 'probar', componentes: ['Teclado', 'Servo'], detalle: 'El servo debe girar 90° y volver después de 3 segundos.' },
          { numero: 8, titulo: 'Prueba el acceso incorrecto', descripcion: 'Ingresa cualquier otro código (ej: 0000). ¿El LED rojo enciende? ¿Suena el buzzer de error?', icono: '❌', tipoAccion: 'probar', componentes: ['Teclado', 'LEDs'], detalle: 'El servo NO debe moverse con código incorrecto.' }
        ],
        guiaMontaje: { titulo: 'Consejos para un sistema seguro', pasos: ['Cambia el código maestro antes de usar.', 'No compartas el código con personas no autorizadas.', 'Coloca el teclado en lugar accesible pero no visible desde afuera.', 'Usa una caja resistente para proteger la electrónica.', 'Agrega un botón de emergencia que abra la puerta sin código.'] },
        sugerencias: 'Agrega un display LCD para mostrar "Ingrese código" y "Acceso permitido/denegado". Puedes guardar múltiples códigos para diferentes usuarios.',
        codigoArduino: {
          titulo: 'Código del Control de Acceso',
          descripcion: 'Lee teclado matricial y abre servo solo con código correcto.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// CONTROL DE ACCESO CON TECLADO MATRICIAL
// ============================================
// Teclado 4x4: filas 2,3,4,5 - columnas 6,7,8,9
// Servo: pin 10
// LED verde: pin 11, LED rojo: pin 12
// Buzzer: pin 13

#include <Keypad.h>
#include <Servo.h>

const byte FILAS = 4;
const byte COLUMNAS = 4;

char teclas[FILAS][COLUMNAS] = {
  {'1','2','3','A'},
  {'4','5','6','B'},
  {'7','8','9','C'},
  {'*','0','#','D'}
};

byte pinesFilas[FILAS] = {2, 3, 4, 5};
byte pinesColumnas[COLUMNAS] = {6, 7, 8, 9};

Keypad teclado = Keypad(makeKeymap(teclas), pinesFilas, pinesColumnas, FILAS, COLUMNAS);
Servo servo;

const int ledVerde = 11;
const int ledRojo = 12;
const int buzzer = 13;

// Código maestro (cambiar según necesidad)
char password[] = "1234";
char input[4];
int index = 0;

void setup() {
  servo.attach(10);
  pinMode(ledVerde, OUTPUT);
  pinMode(ledRojo, OUTPUT);
  pinMode(buzzer, OUTPUT);
  
  servo.write(0);  // Puerta cerrada
  Serial.begin(9600);
  Serial.println("Sistema de acceso listo. Ingrese código de 4 dígitos.");
}

void loop() {
  char tecla = teclado.getKey();
  
  if (tecla) {
    Serial.print("Tecla: ");
    Serial.println(tecla);
    
    input[index] = tecla;
    index++;
    
    // Cuando se ingresan 4 dígitos
    if (index == 4) {
      input[4] = '\\0';  // Terminar string
      
      if (strcmp(input, password) == 0) {
        // Código correcto
        Serial.println("ACCESO PERMITIDO");
        digitalWrite(ledVerde, HIGH);
        tone(buzzer, 1000, 200);
        servo.write(90);  // Abrir puerta
        delay(3000);       // Esperar 3 segundos
        servo.write(0);   // Cerrar puerta
        digitalWrite(ledVerde, LOW);
      } else {
        // Código incorrecto
        Serial.println("ACCESO DENEGADO");
        digitalWrite(ledRojo, HIGH);
        tone(buzzer, 300, 500);
        delay(1000);
        digitalWrite(ledRojo, LOW);
      }
      
      index = 0;  // Resetear índice
    }
  }
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T2 - P3: Estación meteorológica con anemómetro casero
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu03-t2-p3',
      titulo: 'Estación meteorológica con anemómetro casero',
      trimestre: 2, unidad: 2, codigoCurricular: 'R.3.2.1',
      tiempoMin: 45, presupuestoEstimado: '$12',
      objetivo: 'Construir una estación meteorológica que mida velocidad del viento con un anemómetro casero, temperatura con DHT11 y muestre todo en display LCD.',

      introduccion: `Las estaciones meteorológicas profesionales cuestan miles de dólares. Con materiales reciclados (vasos de yogurt) y un sensor DHT11 puedes construir la tuya por menos de $12.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El anemómetro fue inventado en 1450 por Leon Battista Alberti. Los modernos usan 3 copas que giran con el viento, igual que el que construirás.' },
      paraQueSirve: `• Aprender a construir instrumentos de medición.\n• Monitorear condiciones climáticas locales.\n• Reciclar materiales para proyectos técnicos.`,
      desarrollo: {
        subtemas: [
          { titulo: '3.1 Anemómetro de 3 copas', contenido: '<p>3 vasos de yogurt montados en cruz giran con el viento. Un sensor Hall (o imán + reed switch) cuenta las vueltas por minuto.</p>' },
          { titulo: '3.2 Cálculo de velocidad', contenido: '<p>Cada vuelta = cierta distancia recorrida. Velocidad (km/h) = (RPM × circunferencia × 60) / 100000.</p>' },
          { titulo: '3.3 Integración con DHT11', contenido: '<p>El DHT11 mide temperatura y humedad. Combinado con el anemómetro, tienes una estación completa.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Mide viento', explicacion: 'Anemómetro casero.' },
        { titulo: 'Mide temperatura', explicacion: 'Sensor DHT11.' },
        { titulo: 'Mide humedad', explicacion: 'Sensor DHT11.' },
        { titulo: 'Display local', explicacion: 'LCD 16x2.' },
        { titulo: 'Reciclado', explicacion: 'Vasos de yogurt.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Bajo costo', explicacion: 'Materiales reciclados.' }, { titulo: 'Educativo', explicacion: 'Construcción manual.' }],
        desventajas: [{ titulo: 'Precisión media', explicacion: 'No es instrumento profesional.' }, { titulo: 'Requiere calibración', explicacion: 'Ajustar fórmula de velocidad.' }]
      },
      cuadroComparativo: {
        titulo: 'Estaciones meteorológicas',
        columnas: ['Tipo', 'Costo', 'Precisión', 'Mantenimiento'],
        filas: [['Casera (tuya)', '$12', 'Media', 'Bajo'], ['Profesional básica', '$200', 'Alta', 'Medio'], ['Profesional avanzada', '$2000', 'Muy alta', 'Alto'], ['Satelital', 'N/A', 'Muy alta', 'Ninguno']]
      },
      videos: [{ titulo: 'Anemómetro Casero', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '08:45' }],

      materiales: ['1 Arduino Uno', '1 sensor DHT11', '1 sensor Hall A3144 (o reed switch)', '1 imán pequeño', '3 vasos de yogurt vacíos', '1 palito de brocheta', '1 base de cartón', '1 display LCD 16x2 con I2C', 'Cables jumper', 'Cinta adhesiva', 'Silicón'],
      diseno: 'assets/img/robotica/bgu-03/p3-estacion-meteorologica.png',
      vistaDocente: {
        preparacion: ['Armar anemómetro modelo', 'Calibrar con ventilador', 'Instalar librerías', 'Tener kits'],
        pasos: ['Video de estación meteorológica', 'Explicar anemómetro', 'Construir copas con vasos', 'Montar sensor Hall', 'Conectar DHT11 y LCD', 'Programar cálculos', 'Probar con ventilador', 'Competencia de precisión'],
        erroresComunes: ['Anemómetro no gira: verificar equilibrio', 'Sensor Hall no detecta: acercar imán', 'DHT11 da NaN: revisar conexión', 'LCD no muestra: ajustar contraste'],
        evaluacion: 'Rúbrica (5 pts): anemómetro gira (2), mide temperatura (2), explica funcionamiento (1).'
      },
      vistaEstudiante: {
        tema: 'Estación meteorológica: mido viento, temperatura y humedad.',
        diseno: 'assets/img/robotica/bgu-03/p3-estacion-meteorologica.png',
        materiales: ['Arduino', 'DHT11', 'Sensor Hall', 'Vasos', 'LCD'],
        pasos: ['Construye el anemómetro con 3 vasos', 'Monta el imán en una copa', 'Conecta sensor Hall a Arduino', 'Conecta DHT11 y LCD', 'Carga el código', 'Prueba con ventilador'],
        mision: 'Tu estación debe medir velocidad del viento, temperatura y humedad, mostrándolo todo en el LCD.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu03-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$12', tiempoEstimado: '35 minutos', nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '1 sensor DHT11', '1 sensor Hall A3144', '1 imán pequeño de neodimio', '3 vasos de yogurt vacíos', '1 palito de brocheta largo', '1 base de cartón rígido 20x20 cm', '1 display LCD 16x2 con I2C', '10 cables jumper', 'Cinta adhesiva', 'Silicón caliente', 'Cable USB'],
          herramientas: ['Arduino IDE', 'Librería DHT', 'Librería LiquidCrystal_I2C', 'Tijeras', 'Regla', 'Ventilador (para probar)']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Construye las copas del anemómetro', descripcion: 'Corta 3 vasos de yogurt por la mitad. Pégalos en forma de cruz en el palito de brocheta, todos mirando en la misma dirección.', icono: '🥤', tipoAccion: 'pegar', componentes: ['Vasos', 'Palito'], detalle: 'Las copas deben estar equilibradas para girar suavemente.' },
          { numero: 2, titulo: 'Monta el imán', descripcion: 'Pega el imán en una de las copas con silicón. Este activará el sensor Hall cada vuelta.', icono: '🧲', tipoAccion: 'pegar', componentes: ['Imán', 'Copa'], detalle: 'El imán debe quedar cerca del sensor Hall cuando gira.' },
          { numero: 3, titulo: 'Instala el sensor Hall', descripcion: 'Fija el sensor Hall en la base, a 5 mm del imán cuando pasa. Conecta: VCC → 5V, GND → GND, OUT → pin 2.', icono: '📡', tipoAccion: 'conectar', componentes: ['Sensor Hall', 'Pin 2'], detalle: 'El sensor Hall detecta el campo magnético del imán.' },
          { numero: 4, titulo: 'Conecta el DHT11', descripcion: 'DHT11: VCC → 5V, GND → GND, DATA → pin 4.', icono: '🌡️', tipoAccion: 'conectar', componentes: ['DHT11', 'Pin 4'], detalle: 'El DHT11 mide temperatura y humedad ambiente.' },
          { numero: 5, titulo: 'Conecta el LCD', descripcion: 'LCD I2C: VCC → 5V, GND → GND, SDA → A4, SCL → A5.', icono: '📺', tipoAccion: 'conectar', componentes: ['LCD', 'I2C'], detalle: 'I2C usa solo 2 cables para datos.' },
          { numero: 6, titulo: 'Carga el código meteorológico', descripcion: 'Copia el código (abajo). Calcula RPM del anemómetro y convierte a km/h.', icono: '💻', tipoAccion: 'generico', componentes: ['Código'], detalle: 'La fórmula: velocidad = (RPM × 0.15) km/h (ajustar según tamaño de copas).' },
          { numero: 7, titulo: 'Calibra con ventilador', descripcion: 'Coloca el anemómetro frente a un ventilador a velocidad conocida. Ajusta la fórmula hasta que coincida.', icono: '🎯', tipoAccion: 'probar', componentes: ['Ventilador', 'Fórmula'], detalle: 'Usa un anemómetro comercial como referencia si tienes uno.' },
          { numero: 8, titulo: 'Instala en exterior', descripcion: 'Coloca la estación en un lugar alto y abierto. Protege la electrónica de la lluvia con una caja.', icono: '🏠', tipoAccion: 'pegar', componentes: ['Base', 'Exterior'], detalle: 'El anemómetro debe estar a 2 metros de altura mínimo.' }
        ],
        guiaMontaje: { titulo: 'Consejos para mediciones precisas', pasos: ['Equilibra bien las copas para que giren suavemente.', 'Coloca el sensor Hall lo más cerca posible del imán.', 'Protege el DHT11 de la lluvia directa.', 'Calibra la fórmula con diferentes velocidades de ventilador.', 'Usa caja estanca para la electrónica.'] },
        sugerencias: 'Agrega un sensor de lluvia (pluviómetro) para medir precipitaciones. Puedes conectar un módulo SD para registrar datos históricos.',
        codigoArduino: {
          titulo: 'Código de la Estación Meteorológica',
          descripcion: 'Mide velocidad del viento, temperatura y humedad.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ESTACIÓN METEOROLÓGICA CON ANEMÓMETRO
// ============================================
// Sensor Hall: pin 2 (interrupción)
// DHT11: pin 4
// LCD I2C: SDA=A4, SCL=A5

#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>

#define PIN_HALL 2
#define PIN_DHT 4
#define TIPO_DHT DHT11

LiquidCrystal_I2C lcd(0x27, 16, 2);
DHT dht(PIN_DHT, TIPO_DHT);

volatile int vueltas = 0;
unsigned long ultimoTiempo = 0;
float velocidadViento = 0;

void contarVuelta() {
  vueltas++;
}

void setup() {
  pinMode(PIN_HALL, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(PIN_HALL), contarVuelta, FALLING);
  
  dht.begin();
  lcd.init();
  lcd.backlight();
  
  Serial.begin(9600);
  Serial.println("Estación meteorológica iniciada.");
}

void loop() {
  // Calcular velocidad cada segundo
  unsigned long ahora = millis();
  if (ahora - ultimoTiempo >= 1000) {
    float rpm = (vueltas * 60.0) / ((ahora - ultimoTiempo) / 1000.0);
    velocidadViento = rpm * 0.15;  // Fórmula calibrada (ajustar)
    vueltas = 0;
    ultimoTiempo = ahora;
  }
  
  // Leer DHT11
  float humedad = dht.readHumidity();
  float temperatura = dht.readTemperature();
  
  // Mostrar en LCD
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("V:");
  lcd.print(velocidadViento, 1);
  lcd.print("km/h ");
  lcd.print(temperatura, 0);
  lcd.print((char)223);
  lcd.print("C");
  
  lcd.setCursor(0, 1);
  lcd.print("Hum:");
  lcd.print(humedad, 0);
  lcd.print("%");
  
  // Mostrar en Serial
  Serial.print("Viento: ");
  Serial.print(velocidadViento, 1);
  Serial.print(" km/h | Temp: ");
  Serial.print(temperatura, 1);
  Serial.print(" C | Hum: ");
  Serial.print(humedad, 1);
  Serial.println(" %");
  
  delay(1000);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T2 - P4: Robot seguidor de línea básico
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu03-t2-p4',
      titulo: 'Robot seguidor de línea con 3 sensores IR',
      trimestre: 2, unidad: 2, codigoCurricular: 'R.3.2.2',
      tiempoMin: 45, presupuestoEstimado: '$16',
      objetivo: 'Construir un robot que siga una línea negra sobre fondo blanco usando 3 sensores infrarrojos y 2 motores.',

      introduccion: `Los robots industriales siguen líneas en fábricas para transportar materiales. Con 3 sensores IR puedes construir un robot que sigue una pista negra de forma autónoma.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los robots seguidores de línea compiten en torneos mundiales. Los más rápidos alcanzan 4 m/s usando control PID avanzado.' },
      paraQueSirve: `• Aprender robótica móvil autónoma.\n• Usar sensores infrarrojos para detección.\n• Construir robots que siguen rutas predefinidas.`,
      desarrollo: {
        subtemas: [
          { titulo: '4.1 Sensores IR TCRT5000', contenido: '<p>Emite luz infrarroja y detecta el reflejo. Superficie blanca refleja mucho (valor alto), negra absorbe (valor bajo).</p>' },
          { titulo: '4.2 Lógica de seguimiento', contenido: '<p>Si sensor central detecta negro: avanza recto. Si sensor izquierdo detecta negro: gira izquierda. Si sensor derecho detecta negro: gira derecha.</p>' },
          { titulo: '4.3 Control diferencial', contenido: '<p>Dos motores independientes permiten girar variando la velocidad de cada uno. Más velocidad en un lado = giro al lado opuesto.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Autónomo', explicacion: 'Sigue la línea solo.' },
        { titulo: '3 sensores', explicacion: 'Mayor precisión que 1.' },
        { titulo: 'Control diferencial', explicacion: '2 motores independientes.' },
        { titulo: 'Económico', explicacion: 'Menos de $16.' },
        { titulo: 'Educativo', explicacion: 'Base para robots complejos.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Simple de programar', explicacion: 'Lógica básica.' }, { titulo: 'Funcional', explicacion: 'Sigue líneas reales.' }],
        desventajas: [{ titulo: 'Se pierde en curvas cerradas', explicacion: 'Necesita PID para eso.' }, { titulo: 'Depende del contraste', explicacion: 'Línea muy clara no detecta.' }]
      },
      cuadroComparativo: {
        titulo: 'Métodos de seguimiento',
        columnas: ['Método', 'Sensores', 'Velocidad', 'Precisión'],
        filas: [['1 sensor', '1 IR', 'Lenta', 'Baja'], ['3 sensores (tuyo)', '3 IR', 'Media', 'Media'], ['5 sensores + PID', '5 IR', 'Alta', 'Alta'], ['Cámara', '1 cámara', 'Muy alta', 'Muy alta']]
      },
      videos: [{ titulo: 'Robot Seguidor de Línea', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '10:20' }],

      materiales: ['1 Arduino Uno', '3 sensores IR TCRT5000', '2 motores DC con reductora', '2 ruedas', '1 rueda loca', '1 driver L298N', '1 chasis', '1 batería 9V', 'Cables jumper', 'Cinta negra aislante', 'Cartulina blanca (pista)'],
      diseno: 'assets/img/robotica/bgu-03/p4-seguidor-linea.png',
      vistaDocente: {
        preparacion: ['Armar robot modelo', 'Preparar pista con cinta negra', 'Calibrar sensores', 'Tener kits'],
        pasos: ['Video de robots seguidores', 'Explicar sensores IR', 'Montar chasis y motores', 'Conectar 3 sensores', 'Programar lógica', 'Calibrar umbrales', 'Carrera en pista'],
        erroresComunes: ['Sensores muy altos: a 8mm del piso', 'Robot no gira: verificar conexión de motores', 'Se sale de la línea: ajustar umbrales', 'Motores desiguales: calibrar PWM'],
        evaluacion: 'Rúbrica (5 pts): sigue línea recta (2), toma curvas suaves (2), explica sensores IR (1).'
      },
      vistaEstudiante: {
        tema: 'Seguidor de línea: mi robot sigue una pista negra.',
        diseno: 'assets/img/robotica/bgu-03/p4-seguidor-linea.png',
        materiales: ['Arduino', '3 sensores IR', '2 motores', 'L298N', 'Chasis'],
        pasos: ['Monta los 3 sensores en el frente', 'Conecta los motores al L298N', 'Carga el código', 'Calibra los sensores', 'Prueba en la pista', 'Ajusta velocidad'],
        mision: 'Tu robot debe completar una pista con curvas suaves sin salirse de la línea.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu03-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$16', tiempoEstimado: '40 minutos', nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '3 sensores IR TCRT5000', '2 motores DC con reductora', '2 ruedas 65mm', '1 rueda loca', '1 driver L298N', '1 chasis 15x10 cm', '1 batería 9V con conector', '15 cables jumper', 'Cinta negra aislante (pista)', 'Cartulina blanca A3'],
          herramientas: ['Arduino IDE', 'Destornillador', 'Cinta doble cara', 'Tijeras', 'Regla']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Arma el chasis', descripcion: 'Monta los 2 motores en los lados del chasis y la rueda loca al frente.', icono: '🛠️', tipoAccion: 'pegar', componentes: ['Motores', 'Chasis'], detalle: 'Los motores deben estar alineados para avanzar recto.' },
          { numero: 2, titulo: 'Monta los 3 sensores IR', descripcion: 'Fija los 3 sensores en línea en el frente, separados 1.5 cm, a 8mm del piso.', icono: '👁️', tipoAccion: 'pegar', componentes: ['3 sensores IR'], detalle: 'Altura crítica: 8mm. Más alto no detecta bien.' },
          { numero: 3, titulo: 'Conecta los sensores', descripcion: 'Sensor izquierdo → A0, central → A1, derecho → A2. VCC → 5V, GND → GND.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Sensores', 'A0-A2'], detalle: 'Usa pines analógicos para leer valores graduales.' },
          { numero: 4, titulo: 'Conecta el driver L298N', descripcion: 'Motores a OUT1-OUT4. IN1-IN4 a pines 5,6,9,10. ENA/ENB a pines PWM 3,11.', icono: '⚡', tipoAccion: 'conectar', componentes: ['L298N', 'Motores'], detalle: 'Los pines PWM controlan la velocidad.' },
          { numero: 5, titulo: 'Conecta la batería', descripcion: 'Batería 9V → L298N (12V). GND batería → GND Arduino.', icono: '🔋', tipoAccion: 'conectar', componentes: ['Batería', 'L298N'], detalle: 'Nunca conectes al revés. Verifica polaridad.' },
          { numero: 6, titulo: 'Prepara la pista', descripcion: 'Pega cinta negra de 2 cm de ancho sobre cartulina blanca. Haz curvas suaves.', icono: '🛣️', tipoAccion: 'pegar', componentes: ['Cinta negra', 'Cartulina'], detalle: 'El contraste negro/blanco es esencial para los sensores.' },
          { numero: 7, titulo: 'Calibra los sensores', descripcion: 'Sube un código de lectura. Mide valores sobre blanco (~800) y negro (~100). Define umbral ~400.', icono: '🎯', tipoAccion: 'probar', componentes: ['Sensores', 'Pista'], detalle: 'Los valores varían según la luz ambiente.' },
          { numero: 8, titulo: 'Carga el código seguidor', descripcion: 'Copia el código (abajo). Ajusta velocidad base según tracción de ruedas.', icono: '💻', tipoAccion: 'generico', componentes: ['Código'], detalle: 'Velocidad típica: 150-200 (de 255 máximo).' }
        ],
        guiaMontaje: { titulo: 'Consejos para seguimiento preciso', pasos: ['Mantén los sensores a 8mm del piso.', 'Limpia los sensores regularmente.', 'Usa cinta negra mate (no brillante).', 'Ajusta la velocidad para curvas cerradas.', 'Prueba en diferentes condiciones de luz.'] },
        sugerencias: 'Agrega 2 sensores más (5 en total) para mejor precisión. Implementa control PID para curvas cerradas. Usa ruedas de silicona para máxima tracción.',
        codigoArduino: {
          titulo: 'Código del Robot Seguidor de Línea',
          descripcion: 'Sigue línea negra con 3 sensores IR.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ROBOT SEGUIDOR DE LÍNEA CON 3 SENSORES IR
// ============================================
// Sensores: izq=A0, centro=A1, der=A2
// L298N: IN1=5, IN2=6, IN3=9, IN4=10
// ENA=3, ENB=11 (PWM)

const int sensorIzq = A0;
const int sensorCentro = A1;
const int sensorDer = A2;

const int IN1 = 5, IN2 = 6;
const int IN3 = 9, IN4 = 10;
const int ENA = 3, ENB = 11;

const int UMBRAL = 400;  // Ajustar según calibración
const int VELOCIDAD = 180;

void setup() {
  pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  pinMode(ENA, OUTPUT); pinMode(ENB, OUTPUT);
  Serial.begin(9600);
}

void avanzar() {
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  analogWrite(ENA, VELOCIDAD);
  analogWrite(ENB, VELOCIDAD);
}

void girarIzquierda() {
  digitalWrite(IN1, LOW); digitalWrite(IN2, HIGH);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  analogWrite(ENA, VELOCIDAD);
  analogWrite(ENB, VELOCIDAD);
}

void girarDerecha() {
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW); digitalWrite(IN4, HIGH);
  analogWrite(ENA, VELOCIDAD);
  analogWrite(ENB, VELOCIDAD);
}

void detener() {
  digitalWrite(IN1, LOW); digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW); digitalWrite(IN4, LOW);
  analogWrite(ENA, 0);
  analogWrite(ENB, 0);
}

void loop() {
  int izq = analogRead(sensorIzq);
  int centro = analogRead(sensorCentro);
  int der = analogRead(sensorDer);
  
  bool negroIzq = izq < UMBRAL;
  bool negroCentro = centro < UMBRAL;
  bool negroDer = der < UMBRAL;
  
  if (negroCentro) {
    avanzar();
  } else if (negroIzq) {
    girarIzquierda();
  } else if (negroDer) {
    girarDerecha();
  } else {
    detener();  // Perdió la línea
  }
  
  delay(10);
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T3 - P5: Alarma de inundación con sensor de agua
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu03-t3-p5',
      titulo: 'Alarma de inundación con sensor de agua',
      trimestre: 3, unidad: 3, codigoCurricular: 'R.3.3.1',
      tiempoMin: 45, presupuestoEstimado: '$8',
      objetivo: 'Construir una alarma que detecte presencia de agua en el piso y active buzzer y LED para alertar sobre inundaciones.',

      introduccion: `Las inundaciones causan millones en daños. Un sensor de agua simple puede detectar fugas o inundaciones tempranas y alertar antes de que el daño sea grave.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los sensores de agua cuestan menos de $1 y pueden detectar una capa de agua de solo 1 mm de espesor. Se usan en lavadoras, lavavajillas y sistemas de riego.' },
      paraQueSirve: `• Aprender a detectar líquidos con sensores.\n• Construir sistemas de alerta temprana.\n• Prevenir daños por inundaciones.`,
      desarrollo: {
        subtemas: [
          { titulo: '5.1 Sensor de agua YL-69', contenido: '<p>Tiene electrodos expuestos. Cuando el agua los conecta, cambia la resistencia. Salida analógica (0-1023) y digital (HIGH/LOW).</p>' },
          { titulo: '5.2 Lógica de alarma', contenido: '<p>Si el sensor detecta agua (valor analógico < 500), activa buzzer y LED rojo. Si no hay agua, LED verde indica normalidad.</p>' },
          { titulo: '5.3 Sensibilidad ajustable', contenido: '<p>El módulo tiene un potenciómetro para ajustar el umbral de detección. Girando el potenciómetro cambias la sensibilidad.' },
        ]
      },
      caracteristicas: [
        { titulo: 'Detección temprana', explicacion: 'Alerta antes de daño grave.' },
        { titulo: 'Bajo costo', explicacion: 'Sensor < $1.' },
        { titulo: 'Simple', explicacion: 'Fácil de instalar.' },
        { titulo: 'Confiable', explicacion: 'Sin falsas alarmas.' },
        { titulo: 'Útil', explicacion: 'Protege hogares.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'Previene daños', explicacion: 'Alerta temprana.' }, { titulo: 'Económico', explicacion: 'Menos de $8.' }],
        desventajas: [{ titulo: 'Requiere contacto', explicacion: 'El agua debe tocar el sensor.' }, { titulo: 'Se oxida', explicacion: 'Limpiar regularmente.' }]
      },
      cuadroComparativo: {
        titulo: 'Sensores de agua',
        columnas: ['Tipo', 'Detección', 'Costo', 'Durabilidad'],
        filas: [['YL-69 (tuyo)', 'Contacto', '$1', 'Media'], ['Flotador', 'Nivel', '$3', 'Alta'], ['Ultrasónico', 'Nivel', '$15', 'Alta'], ['Presión', 'Nivel', '$30', 'Muy alta']]
      },
      videos: [{ titulo: 'Sensor de Agua con Arduino', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '07:30' }],

      materiales: ['1 Arduino Nano', '1 sensor de agua YL-69', '1 buzzer activo', '2 LEDs (rojo, verde)', '2 resistencias 220Ω', 'Protoboard', 'Cables jumper', 'Cable USB', 'Caja estanca'],
      diseno: 'assets/img/robotica/bgu-03/p5-alarma-inundacion.png',
      vistaDocente: {
        preparacion: ['Probar alarma modelo', 'Armar 5 kits', 'Tener sensores de repuesto', 'Preparar recipiente con agua'],
        pasos: ['Video de inundaciones', 'Explicar sensor de agua', 'Conectar hardware', 'Programar alarma', 'Probar con agua', 'Ajustar sensibilidad', 'Instalación real'],
        erroresComunes: ['Sensor no detecta: limpiar electrodos', 'Alarma siempre activa: ajustar potenciómetro', 'LEDs no encienden: revisar polaridad', 'Buzzer no suena: verificar pin'],
        evaluacion: 'Rúbrica (5 pts): detecta agua (3), alerta correctamente (1), explica sensor (1).'
      },
      vistaEstudiante: {
        tema: 'Alarma de inundación: detecto agua en el piso.',
        diseno: 'assets/img/robotica/bgu-03/p5-alarma-inundacion.png',
        materiales: ['Arduino', 'Sensor agua', 'Buzzer', 'LEDs'],
        pasos: ['Conecta sensor de agua a A0', 'Conecta buzzer y LEDs', 'Carga el código', 'Ajusta sensibilidad', 'Prueba con agua', 'Instala en lugar estratégico'],
        mision: 'Tu alarma debe sonar cuando detecte agua y silenciarse cuando se seque.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu03-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$8', tiempoEstimado: '20 minutos', nivel: 'Fácil',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Nano', '1 sensor de agua YL-69', '1 buzzer activo 5V', '1 LED rojo', '1 LED verde', '2 resistencias 220Ω', '1 protoboard', '8 cables jumper', 'Cable USB', 'Caja estanca pequeña'],
          herramientas: ['Arduino IDE', 'Destornillador pequeño', 'Recipiente con agua (para probar)', 'Toalla (para secar)']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Conecta el sensor de agua', descripcion: 'YL-69: VCC → 5V, GND → GND, A0 (analógico) → pin A0 del Arduino.', icono: '💧', tipoAccion: 'conectar', componentes: ['Sensor', 'A0'], detalle: 'El sensor tiene electrodos expuestos. No sumergir completamente.' },
          { numero: 2, titulo: 'Conecta el LED rojo (alarma)', descripcion: 'LED rojo → pin 13 con resistencia 220Ω.', icono: '🔴', tipoAccion: 'conectar', componentes: ['LED rojo', 'Pin 13'], detalle: 'Se enciende cuando hay agua.' },
          { numero: 3, titulo: 'Conecta el LED verde (normal)', descripcion: 'LED verde → pin 12 con resistencia 220Ω.', icono: '🟢', tipoAccion: 'conectar', componentes: ['LED verde', 'Pin 12'], detalle: 'Se enciende cuando no hay agua.' },
          { numero: 4, titulo: 'Conecta el buzzer', descripcion: 'Buzzer: positivo → pin 11, negativo → GND.', icono: '🔊', tipoAccion: 'conectar', componentes: ['Buzzer', 'Pin 11'], detalle: 'Suena cuando se detecta agua.' },
          { numero: 5, titulo: 'Ajusta la sensibilidad', descripcion: 'Gira el potenciómetro azul del sensor hasta que el LED digital se encienda solo con agua.', icono: '🔧', tipoAccion: 'probar', componentes: ['Potenciómetro'], detalle: 'Muy sensible: detecta humedad. Poco sensible: solo detecta agua acumulada.' },
          { numero: 6, titulo: 'Carga el código de alarma', descripcion: 'Copia el código (abajo). Define umbral de detección (típico: 500).', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Umbral'], detalle: 'Valores analógicos: seco ~1000, mojado ~300.' },
          { numero: 7, titulo: 'Prueba con agua', descripcion: 'Coloca el sensor en un recipiente seco. Agrega agua gradualmente. ¿Se activa la alarma?', icono: '🧪', tipoAccion: 'probar', componentes: ['Agua', 'Sensor'], detalle: 'El LED rojo debe encender y el buzzer sonar.' },
          { numero: 8, titulo: 'Instala en lugar estratégico', descripcion: 'Coloca el sensor en el piso cerca de lavadoras, fregaderos o sótanos. Protege la electrónica en caja estanca.', icono: '🏠', tipoAccion: 'pegar', componentes: ['Sensor', 'Ubicación'], detalle: 'El sensor debe estar en el punto más bajo donde se acumularía el agua.' }
        ],
        guiaMontaje: { titulo: 'Consejos para detección confiable', pasos: ['Limpia los electrodos del sensor regularmente.', 'No sumerjas el sensor completamente.', 'Coloca en lugar donde el agua se acumule naturalmente.', 'Usa caja estanca para proteger la electrónica.', 'Prueba mensualmente vertiendo un poco de agua.'] },
        sugerencias: 'Agrega un módulo GSM para enviar SMS cuando detecte agua. Puedes conectar una electroválvula para cerrar el suministro automáticamente.',
        codigoArduino: {
          titulo: 'Código de la Alarma de Inundación',
          descripcion: 'Detecta agua y activa alerta visual y sonora.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ALARMA DE INUNDACIÓN CON SENSOR DE AGUA
// ============================================
// Sensor YL-69: A0 → pin A0
// LED rojo: pin 13
// LED verde: pin 12
// Buzzer: pin 11

const int pinSensor = A0;
const int ledRojo = 13;
const int ledVerde = 12;
const int buzzer = 11;

const int UMBRAL = 500;  // Ajustar según sensor

void setup() {
  pinMode(pinSensor, INPUT);
  pinMode(ledRojo, OUTPUT);
  pinMode(ledVerde, OUTPUT);
  pinMode(buzzer, OUTPUT);
  
  Serial.begin(9600);
  Serial.println("Alarma de inundación lista.");
}

void loop() {
  int valor = analogRead(pinSensor);
  Serial.print("Valor sensor: ");
  Serial.println(valor);
  
  if (valor < UMBRAL) {
    // Agua detectada
    digitalWrite(ledRojo, HIGH);
    digitalWrite(ledVerde, LOW);
    tone(buzzer, 1000);
    Serial.println("¡ALERTA: Agua detectada!");
  } else {
    // Sin agua
    digitalWrite(ledRojo, LOW);
    digitalWrite(ledVerde, HIGH);
    noTone(buzzer);
  }
  
  delay(500);  // Leer cada medio segundo
}`
        }
      }
    },

    // ═══════════════════════════════════════════════════════
    // T3 - P6: Robot que evita obstáculos con 3 sensores IR
    // ═══════════════════════════════════════════════════════
    {
      id: 'rob-bgu03-t3-p6',
      titulo: 'Robot que evita obstáculos con 3 sensores IR',
      trimestre: 3, unidad: 3, codigoCurricular: 'R.3.3.2',
      tiempoMin: 45, presupuestoEstimado: '$18',
      objetivo: 'Construir un robot móvil que detecte obstáculos con 3 sensores IR (frente, izquierda, derecha) y los evite automáticamente.',

      introduccion: `Los robots aspiradora usan sensores para no chocar con muebles. Con 3 sensores IR puedes construir un robot que detecte obstáculos en 3 direcciones y los evite.`,
      sabiasQue: { titulo: '¿Sabías que...?', contenido: 'La Roomba tiene más de 20 sensores para navegar. Los robots industriales usan LIDAR (láser) para mapear el ambiente en 3D.' },
      paraQueSirve: `• Aprender navegación autónoma básica.\n• Usar múltiples sensores para detección 360°.\n• Construir robots que se mueven solos.`,
      desarrollo: {
        subtemas: [
          { titulo: '6.1 Sensores IR de distancia', contenido: '<p>Los sensores IR Sharp GP2Y0A21 miden distancia de 10-80 cm. Salida analógica: más cerca = voltaje más alto.</p>' },
          { titulo: '6.2 Lógica de evasión', contenido: '<p>Si hay obstáculo al frente: para, mide izquierda y derecha, gira hacia el lado con más espacio. Si ambos lados bloqueados: retrocede.</p>' },
          { titulo: '6.3 Control de motores', contenido: '<p>Driver L298N controla 2 motores. PWM permite variar velocidad. Giros suaves requieren control diferencial.</p>' }
        ]
      },
      caracteristicas: [
        { titulo: 'Detección 360°', explicacion: '3 sensores cubren frente y lados.' },
        { titulo: 'Navegación autónoma', explicacion: 'Decide solo.' },
        { titulo: 'Evasión inteligente', explicacion: 'Elige el mejor camino.' },
        { titulo: 'Control diferencial', explicacion: 'Giros suaves.' },
        { titulo: 'Económico', explicacion: 'Menos de $18.' }
      ],
      ventajasDesventajas: {
        ventajas: [{ titulo: 'No choca', explicacion: 'Detecta obstáculos.' }, { titulo: 'Autónomo', explicacion: 'Se mueve solo.' }],
        desventajas: [{ titulo: 'No mapea', explicacion: 'No recuerda el ambiente.' }, { titulo: 'Alcance limitado', explicacion: '80 cm máximo.' }]
      },
      cuadroComparativo: {
        titulo: 'Sensores de obstáculos',
        columnas: ['Sensor', 'Alcance', 'Precisión', 'Costo'],
        filas: [['IR Sharp', '10-80 cm', 'Media', '$5'], ['Ultrasónico', '2-400 cm', 'Alta', '$3'], ['LIDAR', '0.1-30 m', 'Muy alta', '$100'], ['Cámara', 'Variable', 'Muy alta', '$30']]
      },
      videos: [{ titulo: 'Robot que Evita Obstáculos', url: 'https://www.youtube.com/watch?v=26rLHJ24E_M', duracion: '12:40' }],

      materiales: ['1 Arduino Uno', '3 sensores IR Sharp GP2Y0A21', '2 motores DC con reductora', '2 ruedas', '1 rueda loca', '1 driver L298N', '1 chasis', '1 batería 9V', 'Cables jumper', 'Soportes para sensores'],
      diseno: 'assets/img/robotica/bgu-03/p6-robot-evita-obstaculos.png',
      vistaDocente: {
        preparacion: ['Armar robot modelo', 'Calibrar sensores IR', 'Preparar área con obstáculos', 'Tener kits'],
        pasos: ['Video de robot aspiradora', 'Explicar sensores IR', 'Montar chasis y sensores', 'Conectar L298N', 'Programar lógica de evasión', 'Probar en área con obstáculos', 'Competencia'],
        erroresComunes: ['Sensores mal calibrados: ajustar voltaje', 'Robot gira en círculos: verificar lógica', 'Motores no giran: revisar L298N', 'Sensor no detecta: limpiar lente'],
        evaluacion: 'Rúbrica (5 pts): esquiva obstáculos (3), navegación fluida (1), explica sensores (1).'
      },
      vistaEstudiante: {
        tema: 'Robot evasor: mi robot esquiva obstáculos solo.',
        diseno: 'assets/img/robotica/bgu-03/p6-robot-evita-obstaculos.png',
        materiales: ['Arduino', '3 sensores IR', '2 motores', 'L298N', 'Chasis'],
        pasos: ['Monta los 3 sensores (frente, izq, der)', 'Conecta motores al L298N', 'Carga el código de evasión', 'Prueba en área con obstáculos', 'Ajusta distancias de detección', 'Optimiza la navegación'],
        mision: 'Tu robot debe recorrer un área con 5 obstáculos sin chocar ninguno.',
        requiereActivacion: true
      },
      evaluacion: { bancoPreguntasId: 'rob-bgu03-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 10 },

      manualGuia: {
        presupuesto: '$18', tiempoEstimado: '45 minutos', nivel: 'Medio',
        preparacion: {
          titulo: 'Preparación',
          materiales: ['1 Arduino Uno', '3 sensores IR Sharp GP2Y0A21', '2 motores DC con reductora', '2 ruedas 65mm', '1 rueda loca', '1 driver L298N', '1 chasis 15x10 cm', '1 batería 9V con conector', '20 cables jumper', '3 soportes para sensores', 'Cinta adhesiva'],
          herramientas: ['Arduino IDE', 'Destornillador', 'Multímetro (para calibrar sensores)', 'Área con obstáculos']
        },
        pasosArmado: [
          { numero: 1, titulo: 'Arma el chasis', descripcion: 'Monta los 2 motores en los lados y la rueda loca al frente.', icono: '🛠️', tipoAccion: 'pegar', componentes: ['Motores', 'Chasis'], detalle: 'Alinea los motores para avanzar recto.' },
          { numero: 2, titulo: 'Monta el sensor frontal', descripcion: 'Fija el sensor IR #1 en el frente del robot, apuntando hacia adelante.', icono: '👁️', tipoAccion: 'pegar', componentes: ['Sensor frontal'], detalle: 'Altura: 5-10 cm del piso para detectar obstáculos.' },
          { numero: 3, titulo: 'Monta los sensores laterales', descripcion: 'Fija sensor #2 a 45° izquierda y sensor #3 a 45° derecha.', icono: '👀', tipoAccion: 'pegar', componentes: ['Sensores laterales'], detalle: 'Ángulo de 45° para detectar obstáculos en curvas.' },
          { numero: 4, titulo: 'Conecta los sensores', descripcion: 'Sensor frontal → A0, izquierdo → A1, derecho → A2. VCC → 5V, GND → GND.', icono: '🔌', tipoAccion: 'conectar', componentes: ['Sensores', 'A0-A2'], detalle: 'Los sensores IR Sharp dan salida analógica (0-5V).' },
          { numero: 5, titulo: 'Conecta el L298N', descripcion: 'Motores a OUT1-OUT4. IN1-IN4 a pines 5,6,9,10. ENA/ENB a PWM 3,11.', icono: '⚡', tipoAccion: 'conectar', componentes: ['L298N', 'Motores'], detalle: 'PWM controla la velocidad de cada motor.' },
          { numero: 6, titulo: 'Conecta la batería', descripcion: 'Batería 9V → L298N (12V). GND batería → GND Arduino.', icono: '🔋', tipoAccion: 'conectar', componentes: ['Batería', 'L298N'], detalle: 'Verifica polaridad antes de conectar.' },
          { numero: 7, titulo: 'Calibra los sensores IR', descripcion: 'Mide voltaje de cada sensor a diferentes distancias (10, 20, 40, 60, 80 cm). Anota los valores.', icono: '🎯', tipoAccion: 'probar', componentes: ['Sensores', 'Regla'], detalle: 'Crea una tabla de referencia distancia-voltaje.' },
          { numero: 8, titulo: 'Carga el código de evasión', descripcion: 'Copia el código (abajo). Ajusta umbrales según tu calibración.', icono: '💻', tipoAccion: 'generico', componentes: ['Código', 'Umbrales'], detalle: 'Distancia segura típica: 30 cm.' },
          { numero: 9, titulo: 'Prueba en área con obstáculos', descripcion: 'Coloca 5 obstáculos en el área. El robot debe esquivarlos todos sin chocar.', icono: '🤖', tipoAccion: 'probar', componentes: ['Robot', 'Obstáculos'], detalle: 'Si choca, ajusta las distancias de detección.' },
          { numero: 10, titulo: 'Optimiza la navegación', descripcion: 'Ajusta velocidades de giro y tiempos de decisión para que el robot sea más fluido.', icono: '⚙️', tipoAccion: 'probar', componentes: ['Velocidades', 'Tiempos'], detalle: 'Giros muy bruscos = robot inestable. Giros muy suaves = lento.' }
        ],
        guiaMontaje: { titulo: 'Consejos para navegación fluida', pasos: ['Calibra los sensores antes de programar.', 'Usa ruedas con buena tracción.', 'Mantén los sensores limpios.', 'Ajusta la velocidad según el tamaño del área.', 'Prueba en diferentes condiciones de luz.'] },
        sugerencias: 'Agrega un cuarto sensor trasero para retroceder con seguridad. Implementa un giroscopio MPU6050 para mantener dirección recta. Usa un módulo Bluetooth para control remoto manual.',
        codigoArduino: {
          titulo: 'Código del Robot que Evita Obstáculos',
          descripcion: 'Usa 3 sensores IR para detectar y esquivar obstáculos.',
          lenguaje: 'cpp',
          codigo: `// ============================================
// ROBOT QUE EVITA OBSTÁCULOS CON 3 SENSORES IR
// ============================================
// Sensores IR: frontal=A0, izquierdo=A1, derecho=A2
// L298N: IN1=5, IN2=6, IN3=9, IN4=10
// ENA=3, ENB=11 (PWM)

const int sensorFrontal = A0;
const int sensorIzquierdo = A1;
const int sensorDerecho = A2;

const int IN1 = 5, IN2 = 6;
const int IN3 = 9, IN4 = 10;
const int ENA = 3, ENB = 11;

const int DISTANCIA_SEGURA = 30;  // cm (ajustar según calibración)
const int VELOCIDAD = 180;

void setup() {
  pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  pinMode(ENA, OUTPUT); pinMode(ENB, OUTPUT);
  Serial.begin(9600);
}

int leerDistancia(int pin) {
  int valor = analogRead(pin);
  // Fórmula aproximada para Sharp GP2Y0A21
  // Valor 0-1023 → distancia cm
  float voltaje = valor * (5.0 / 1023.0);
  int distancia = 27.0 / (voltaje - 0.1);  // Ajustar según calibración
  return constrain(distancia, 10, 80);
}

void avanzar() {
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  analogWrite(ENA, VELOCIDAD);
  analogWrite(ENB, VELOCIDAD);
}

void retroceder() {
  digitalWrite(IN1, LOW); digitalWrite(IN2, HIGH);
  digitalWrite(IN3, LOW); digitalWrite(IN4, HIGH);
  analogWrite(ENA, VELOCIDAD);
  analogWrite(ENB, VELOCIDAD);
}

void girarIzquierda() {
  digitalWrite(IN1, LOW); digitalWrite(IN2, HIGH);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  analogWrite(ENA, VELOCIDAD);
  analogWrite(ENB, VELOCIDAD);
}

void girarDerecha() {
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW); digitalWrite(IN4, HIGH);
  analogWrite(ENA, VELOCIDAD);
  analogWrite(ENB, VELOCIDAD);
}

void detener() {
  digitalWrite(IN1, LOW); digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW); digitalWrite(IN4, LOW);
  analogWrite(ENA, 0);
  analogWrite(ENB, 0);
}

void loop() {
  int distF = leerDistancia(sensorFrontal);
  int distI = leerDistancia(sensorIzquierdo);
  int distD = leerDistancia(sensorDerecho);
  
  Serial.print("F:"); Serial.print(distF);
  Serial.print(" I:"); Serial.print(distI);
  Serial.print(" D:"); Serial.println(distD);
  
  if (distF > DISTANCIA_SEGURA) {
    // Frente libre: avanzar
    avanzar();
  } else if (distI > distD) {
    // Izquierda más libre: girar izquierda
    girarIzquierda();
    delay(500);
  } else if (distD > DISTANCIA_SEGURA) {
    // Derecha libre: girar derecha
    girarDerecha();
    delay(500);
  } else {
    // Ambos lados bloqueados: retroceder
    retroceder();
    delay(800);
    girarIzquierda();
    delay(600);
  }
  
  delay(100);
}`
        }
      }
    }
  ]
};

if (typeof window !== 'undefined') window.ROBOTICA_BGU_03 = robotica_bgu_03;