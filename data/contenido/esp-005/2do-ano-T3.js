/**
 * ESP-005: Fundamentos de Electricidad y Electrónica
 * Nivel: 2do BTI | Trimestre 3
 * 10 temas de Microcontroladores, Arduino, Sensores e IoT
 */

export const temasEsp005_2do_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-005-2do-t3-1", modulo: "esp-005", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Introducción a los Microcontroladores",
    introduccion: "Un microcontrolador es una computadora completa en un solo chip: tiene procesador, memoria y periféricos integrados. Son el cerebro de miles de millones de dispositivos: desde tu lavadora hasta los autos modernos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un automóvil moderno tiene más de 100 microcontroladores trabajando juntos: controlan el motor, los frenos ABS, el aire acondicionado, las bolsas de aire y el sistema de entretenimiento." },
    paraQueSirve: "• Comprender qué es un microcontrolador y cómo difiere de un microprocesador\n• Identificar las familias principales (AVR, PIC, ARM, ESP)\n• Reconocer los bloques internos: CPU, RAM, Flash, periféricos\n• Entender por qué los microcontroladores dominan la electrónica moderna",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 ¿Qué es un Microcontrolador?", contenido: "<p>Una computadora en un chip:</p><ul style='padding-left:1.5rem;'><li><strong>Definición:</strong> Circuito integrado que contiene CPU, memoria (RAM y Flash) y periféricos de E/S en un solo encapsulado.</li><li><strong>Diferencia con microprocesador:</strong> El microprocesador (como el de tu PC) necesita chips externos de memoria y periféricos. El microcontrolador lo tiene todo integrado.</li><li><strong>Aplicaciones:</strong> Electrodomésticos, juguetes, autos, medicina, industria, IoT.</li></ul>" },
        { titulo: "1.2 Arquitectura Interna", contenido: "<p>Los bloques fundamentales:</p><ul style='padding-left:1.5rem;'><li><strong>CPU (Unidad Central de Proceso):</strong> Ejecuta las instrucciones del programa.</li><li><strong>Memoria Flash:</strong> Almacena el programa (no volátil, como el disco duro).</li><li><strong>Memoria RAM:</strong> Almacena variables durante la ejecución (volátil).</li><li><strong>Memoria EEPROM:</strong> Almacena datos que persisten al apagar (configuraciones).</li><li><strong>Periféricos:</strong> Temporizadores, ADC, PWM, UART, SPI, I2C, etc.</li></ul>" },
        { titulo: "1.3 Familias de Microcontroladores", contenido: "<p>Los principales fabricantes:</p><ul style='padding-left:1.5rem;'><li><strong>AVR (Atmel/Microchip):</strong> Familia del Arduino Uno (ATmega328P). 8 bits, fácil de usar.</li><li><strong>PIC (Microchip):</strong> Muy populares en industria. Amplia gama de modelos.</li><li><strong>ARM Cortex (varios fabricantes):</strong> 32 bits, potentes. Usados en Arduino Due, Teensy, STM32.</li><li><strong>ESP8266/ESP32 (Espressif):</strong> Con WiFi y Bluetooth integrados. Ideales para IoT.</li></ul>" },
        { titulo: "1.4 Especificaciones Clave", contenido: "<p>Qué mirar al elegir un microcontrolador:</p><ul style='padding-left:1.5rem;'><li><strong>Bits:</strong> 8, 16 o 32 bits (ancho del procesador).</li><li><strong>Frecuencia de reloj:</strong> Velocidad de operación (MHz).</li><li><strong>Flash:</strong> Tamaño del programa (KB o MB).</li><li><strong>RAM:</strong> Espacio para variables.</li><li><strong>Pines de E/S:</strong> Cantidad de entradas/salidas disponibles.</li><li><strong>Periféricos:</strong> ADC, PWM, UART, SPI, I2C, USB, etc.</li><li><strong>Consumo:</strong> Importante para dispositivos a batería.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrado", explicacion: "Todo en un solo chip: CPU, memoria y periféricos." },
      { titulo: "Programable", explicacion: "Su comportamiento se define por software." },
      { titulo: "Eficiente", explicacion: "Bajo consumo, ideal para dispositivos embebidos." },
      { titulo: "Versátil", explicacion: "Se adapta a miles de aplicaciones diferentes." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Costo", explicacion: "Muy económicos (desde $0.50 hasta $10)." },
        { titulo: "Tamaño", explicacion: "Permiten dispositivos compactos." },
        { titulo: "Confiabilidad", explicacion: "Sin partes móviles, larga vida útil." }
      ],
      desventajas: [
        { titulo: "Recursos limitados", explicacion: "Menos memoria y velocidad que una PC." },
        { titulo: "Curva de aprendizaje", explicacion: "Requiere saber programar en C/C++." }
      ]
    },
    simulador: {
      titulo: "Simulador: Arquitectura de un Microcontrolador",
      descripcion: "Explora los bloques internos de un microcontrolador",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t3-tema1-microcontrolador.html",
      instrucciones: "Haz clic en cada bloque (CPU, RAM, Flash, periféricos) para ver su función y especificaciones típicas."
    },
    cuadroComparativo: {
      titulo: "Microcontrolador vs Microprocesador",
      columnas: ["Característica", "Microcontrolador", "Microprocesador"],
      filas: [
        ["Integración", "CPU + RAM + Flash + E/S en un chip", "Solo CPU, necesita chips externos"],
        ["Costo", "Bajo ($0.50 - $10)", "Alto ($50 - $1000+)"],
        ["Consumo", "Muy bajo (mW)", "Alto (W o decenas de W)"],
        ["Aplicación", "Dispositivos embebidos", "PCs, servidores, smartphones"]
      ]
    },
    videos: [
      { titulo: "¿Qué es un microcontrolador? Explicación completa", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v1_1", duracion: "16:30" },
      { titulo: "Arquitectura interna de un microcontrolador", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v1_2", duracion: "14:45" },
      { titulo: "Familias de microcontroladores: AVR, PIC, ARM, ESP", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v1_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-005-2do-t3-2", modulo: "esp-005", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "La Plataforma Arduino: Hardware y Ecosistema",
    introduccion: "Arduino es una plataforma de prototipado electrónico de código abierto que democratizó la electrónica programable. Con una placa de ~$25 y software gratuito, cualquiera puede crear dispositivos interactivos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Arduino nació en 2005 en el Instituto de Diseño Interactivo de Ivrea, Italia, como una herramienta para estudiantes sin formación en electrónica. ¡Hoy hay millones de placas Arduino en todo el mundo!" },
    paraQueSirve: "• Identificar las diferentes placas Arduino (Uno, Nano, Mega, etc.)\n• Conocer los pines y sus funciones (digitales, analógicos, alimentación)\n• Instalar y configurar el Arduino IDE\n• Comprender el ecosistema de shields y librerías",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 ¿Qué es Arduino?", contenido: "<p>Más que una placa, un ecosistema:</p><ul style='padding-left:1.5rem;'><li><strong>Hardware:</strong> Placas con microcontrolador AVR (principalmente ATmega328P en el Uno).</li><li><strong>Software:</strong> Arduino IDE para programar en C/C++ simplificado.</li><li><strong>Comunidad:</strong> Millones de usuarios, tutoriales, librerías y proyectos compartidos.</li><li><strong>Open Source:</strong> Los diseños de hardware y software son libres.</li></ul>" },
        { titulo: "2.2 Placas Arduino Principales", contenido: "<p>La familia Arduino:</p><ul style='padding-left:1.5rem;'><li><strong>Arduino Uno:</strong> La más popular. ATmega328P, 14 pines digitales, 6 analógicos, USB-B.</li><li><strong>Arduino Nano:</strong> Versión mini del Uno, ideal para prototipos compactos.</li><li><strong>Arduino Mega:</strong> 54 pines digitales, 16 analógicos, más memoria. Para proyectos grandes.</li><li><strong>Arduino Micro/Leonardo:</strong> Con USB nativo, puede simular teclado/mouse.</li><li><strong>Clones:</strong> Placas compatibles más baratas (CH340 en lugar de ATmega16U2).</li></ul>" },
        { titulo: "2.3 Anatomía del Arduino Uno", contenido: "<p>Conoce tu placa:</p><ul style='padding-left:1.5rem;'><li><strong>Microcontrolador:</strong> ATmega328P (el cerebro).</li><li><strong>USB-B:</strong> Para programación y comunicación serial.</li><li><strong>Jack de alimentación:</strong> 7-12V externos.</li><li><strong>Pines digitales (0-13):</strong> Entrada/salida binaria. Los pines 3, 5, 6, 9, 10, 11 tienen PWM (~).</li><li><strong>Pines analógicos (A0-A5):</strong> Solo entrada, 10 bits de resolución (0-1023).</li><li><strong>Pines de alimentación:</strong> 5V, 3.3V, GND, VIN.</li><li><strong>LED integrado:</strong> En el pin 13, útil para pruebas.</li><li><strong>Botón RESET:</strong> Reinicia el programa.</li></ul>" },
        { titulo: "2.4 Arduino IDE y Primer Programa", contenido: "<p>Tu entorno de desarrollo:</p><ul style='padding-left:1.5rem;'><li><strong>Instalación:</strong> Descarga desde arduino.cc (Windows, Mac, Linux).</li><li><strong>Estructura de un sketch:</strong> <code>setup()</code> (se ejecuta una vez) y <code>loop()</code> (se repite infinitamente).</li><li><strong>Selección de placa y puerto:</strong> Herramientas → Placa/Puerto.</li><li><strong>Primer programa:</strong> 'Blink' - hace parpadear el LED del pin 13.</li><li><strong>Compilación y carga:</strong> Botón 'Subir' (→) compila y envía el programa al Arduino.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Abierto", explicacion: "Hardware y software libres." },
      { titulo: "Accesible", explicacion: "Fácil de aprender para principiantes." },
      { titulo: "Multiplataforma", explicacion: "Funciona en Windows, Mac y Linux." },
      { titulo: "Comunitario", explicacion: "Enorme comunidad de soporte." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rapidez", explicacion: "De la idea al prototipo en horas." },
        { titulo: "Documentación", explicacion: "Miles de tutoriales y ejemplos." },
        { titulo: "Económico", explicacion: "Placas y clones muy accesibles." }
      ],
      desventajas: [
        { titulo: "Recursos limitados", explicacion: "Poca RAM y Flash comparado con PCs." },
        { titulo: "Velocidad", explicacion: "16 MHz es lento para aplicaciones intensivas." }
      ]
    },
    simulador: {
      titulo: "Simulador: Explorador de Placas Arduino",
      descripcion: "Conoce las diferentes placas Arduino y sus especificaciones",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t3-tema2-arduino.html",
      instrucciones: "Selecciona diferentes placas (Uno, Nano, Mega) y explora sus pines, especificaciones y aplicaciones típicas."
    },
    cuadroComparativo: {
      titulo: "Comparación de Placas Arduino",
      columnas: ["Placa", "Microcontrolador", "Pines Digitales", "Pines Analógicos", "Flash"],
      filas: [
        ["Uno", "ATmega328P", "14", "6", "32 KB"],
        ["Nano", "ATmega328P", "14", "8", "32 KB"],
        ["Mega", "ATmega2560", "54", "16", "256 KB"],
        ["Leonardo", "ATmega32U4", "20", "12", "32 KB"]
      ]
    },
    videos: [
      { titulo: "Introducción a Arduino para principiantes", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v2_1", duracion: "18:30" },
      { titulo: "Anatomía del Arduino Uno: todos sus pines", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v2_2", duracion: "14:45" },
      { titulo: "Instalación del Arduino IDE y primer programa Blink", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v2_3", duracion: "16:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-005-2do-t3-3", modulo: "esp-005", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Programación Básica en Arduino (C/C++)",
    introduccion: "Arduino se programa en una versión simplificada de C/C++. En este tema aprenderás la estructura básica de un programa, variables, tipos de datos, estructuras de control y funciones esenciales.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El lenguaje de Arduino es realmente C/C++. La función 'setup()' y 'loop()' que usas son en realidad llamadas a funciones dentro de un 'main()' oculto que el IDE genera automáticamente." },
    paraQueSirve: "• Escribir programas (sketches) básicos en Arduino\n• Usar variables, constantes y tipos de datos apropiados\n• Aplicar estructuras de control: if, for, while, switch\n• Crear y usar funciones propias",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Estructura de un Sketch", contenido: "<p>Las dos funciones obligatorias:</p><ul style='padding-left:1.5rem;'><li><strong>setup():</strong> Se ejecuta UNA vez al encender o resetear. Aquí se configuran pines, se inician comunicaciones, etc.</li><li><strong>loop():</strong> Se ejecuta INFINITAMENTE después de setup(). Aquí va la lógica principal.</li><li><strong>Ejemplo mínimo:</strong> <pre>void setup() { pinMode(13, OUTPUT); }\nvoid loop() { digitalWrite(13, HIGH); delay(1000); digitalWrite(13, LOW); delay(1000); }</pre></li></ul>" },
        { titulo: "3.2 Variables y Tipos de Datos", contenido: "<p>Los tipos más usados en Arduino:</p><ul style='padding-left:1.5rem;'><li><strong>int:</strong> Entero de 16 bits (-32,768 a 32,767).</li><li><strong>long:</strong> Entero de 32 bits.</li><li><strong>float:</strong> Número decimal (6-7 dígitos de precisión).</li><li><strong>double:</strong> En Arduino es igual a float (a diferencia de PCs).</li><li><strong>bool / boolean:</strong> true o false (1 bit).</li><li><strong>char:</strong> Un carácter ASCII.</li><li><strong>String:</strong> Cadena de texto.</li><li><strong>const:</strong> Para valores que no cambian (ej. pines).</li><li><strong>#define:</strong> Macro de preprocesador para constantes.</li></ul>" },
        { titulo: "3.3 Estructuras de Control", contenido: "<p>Control del flujo del programa:</p><ul style='padding-left:1.5rem;'><li><strong>if / else:</strong> Condicionales. <code>if (temperatura > 30) { encenderVentilador(); }</code></li><li><strong>for:</strong> Bucles con contador. <code>for (int i=0; i<10; i++) { ... }</code></li><li><strong>while:</strong> Bucle mientras condición sea verdadera.</li><li><strong>do...while:</strong> Ejecuta al menos una vez antes de verificar.</li><li><strong>switch/case:</strong> Múltiples opciones basadas en un valor.</li><li><strong>break / continue:</strong> Control dentro de bucles.</li></ul>" },
        { titulo: "3.4 Funciones Propias", contenido: "<p>Organiza tu código:</p><ul style='padding-left:1.5rem;'><li><strong>Declaración:</strong> <code>tipo nombreFuncion(parametros) { cuerpo }</code></li><li><strong>Ejemplo:</strong> <pre>int sumar(int a, int b) {\n  return a + b;\n}</pre></li><li><strong>Void:</strong> Funciones que no retornan valor.</li><li><strong>Ámbito:</strong> Variables locales (dentro de función) vs globales (fuera).</li><li><strong>Buenas prácticas:</strong> Funciones cortas, con nombres descriptivos, que hagan una sola cosa.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estructurado", explicacion: "setup() + loop() como esqueleto." },
      { titulo: "Tipado", explicacion: "Variables con tipos específicos." },
      { titulo: "Imperativo", explicacion: "Secuencia de instrucciones." },
      { titulo: "Basado en C/C++", explicacion: "Sintaxis familiar para programadores." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad", explicacion: "Menos complejo que C/C++ puro." },
        { titulo: "Documentación", explicacion: "Miles de ejemplos y referencias." }
      ],
      desventajas: [
        { titulo: "Limitaciones", explicacion: "No tiene todas las características de C++ moderno." },
        { titulo: "Depuración", explicacion: "Limitada sin herramientas avanzadas." }
      ]
    },
    simulador: {
      titulo: "Simulador: Editor de Código Arduino",
      descripcion: "Escribe y ejecuta código Arduino básico en el navegador",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t3-tema3-programacion.html",
      instrucciones: "Escribe código Arduino simple (ej. parpadeo de LED, lectura de botón) y observa la simulación en tiempo real."
    },
    cuadroComparativo: {
      titulo: "Tipos de Datos en Arduino",
      columnas: ["Tipo", "Tamaño", "Rango", "Uso típico"],
      filas: [
        ["int", "2 bytes", "-32768 a 32767", "Contadores, índices"],
        ["long", "4 bytes", "-2×10⁹ a 2×10⁹", "Tiempos largos (millis)"],
        ["float", "4 bytes", "±3.4×10³⁸", "Mediciones decimales"],
        ["bool", "1 byte", "true/false", "Estados, banderas"],
        ["char", "1 byte", "ASCII", "Caracteres, textos"]
      ]
    },
    videos: [
      { titulo: "Programación en Arduino desde cero", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v3_1", duracion: "22:30" },
      { titulo: "Variables, tipos de datos y estructuras de control", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v3_2", duracion: "18:45" },
      { titulo: "Funciones en Arduino: cómo organizar tu código", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v3_3", duracion: "16:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-005-2do-t3-4", modulo: "esp-005", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Entradas y Salidas Digitales",
    introduccion: "Las E/S digitales son la forma más básica de interactuar con el mundo: leer botones (0 o 1) y controlar LEDs, relés o buzzers (encendido o apagado). Dominarlas es el primer paso para cualquier proyecto con Arduino.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El Arduino Uno puede entregar hasta 40 mA por pin (20 mA recomendado). Si necesitas controlar un motor o una carga grande, NUNCA la conectes directamente: usa un transistor o relé." },
    paraQueSirve: "• Configurar pines como entrada o salida con pinMode()\n• Leer estados digitales con digitalRead()\n• Escribir estados digitales con digitalWrite()\n• Implementar debounce para botones y controlar relés",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Configuración de Pines", contenido: "<p>pinMode() es la primera función que usas:</p><ul style='padding-left:1.5rem;'><li><strong>Sintaxis:</strong> <code>pinMode(pin, modo);</code></li><li><strong>Modos:</strong> <code>INPUT</code> (entrada), <code>OUTPUT</code> (salida), <code>INPUT_PULLUP</code> (entrada con resistencia interna activada).</li><li><strong>Ejemplo:</strong> <code>pinMode(13, OUTPUT);</code> configura el pin 13 como salida.</li><li><strong>Buenas prácticas:</strong> Usar constantes con <code>const int LED = 13;</code> para claridad.</li></ul>" },
        { titulo: "4.2 Salidas Digitales", contenido: "<p>Controlando el mundo exterior:</p><ul style='padding-left:1.5rem;'><li><strong>digitalWrite(pin, valor):</strong> Escribe HIGH (5V) o LOW (0V).</li><li><strong>Aplicaciones:</strong> LEDs, buzzers, relés, optoacopladores.</li><li><strong>Resistencia limitadora:</strong> Siempre usar con LEDs (típicamente 220Ω-330Ω).</li><li><strong>Control de cargas grandes:</strong> Usar transistor (ej. 2N2222) o relé entre el pin y la carga.</li><li><strong>Ejemplo LED:</strong> <code>digitalWrite(LED, HIGH); delay(1000); digitalWrite(LED, LOW);</code></li></ul>" },
        { titulo: "4.3 Entradas Digitales y Botones", contenido: "<p>Leyendo el mundo exterior:</p><ul style='padding-left:1.5rem;'><li><strong>digitalRead(pin):</strong> Retorna HIGH o LOW.</li><li><strong>Resistencia pull-up/pull-down:</strong> Necesaria para evitar 'flotación' (lecturas aleatorias).</li><li><strong>INPUT_PULLUP:</strong> Activa la resistencia interna de ~20kΩ (el botón conecta a GND).</li><li><strong>Circuito típico:</strong> Botón entre pin y GND, con pull-up interno o externo a 5V.</li></ul>" },
        { titulo: "4.4 El Problema del Rebote (Debounce)", contenido: "<p>Los botones no son perfectos:</p><ul style='padding-left:1.5rem;'><li><strong>Problema:</strong> Al presionar un botón mecánico, los contactos 'rebotan' generando múltiples pulsos en milisegundos.</li><li><strong>Solución por hardware:</strong> Capacitor de 100nF en paralelo con el botón.</li><li><strong>Solución por software:</strong> Esperar 20-50ms después de detectar un cambio y volver a leer.</li><li><strong>Librería:</strong> <code>Bounce2</code> facilita el debounce en software.</li><li><strong>Ejemplo:</strong> <pre>if (digitalRead(BOTON) == LOW) {\n  delay(50);  // Esperar rebote\n  if (digitalRead(BOTON) == LOW) {\n    // Acción confirmada\n  }\n}</pre></li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Binaria", explicacion: "Solo dos estados: HIGH (5V) o LOW (0V)." },
      { titulo: "Rápida", explicacion: "Lecturas/escrituras en microsegundos." },
      { titulo: "Limitada", explicacion: "Máximo 40 mA por pin, 200 mA total." },
      { titulo: "Versátil", explicacion: "Sirve para LEDs, botones, relés, buzzers." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad", explicacion: "Fácil de entender y usar." },
        { titulo: "Inmediatez", explicacion: "Respuesta instantánea." }
      ],
      desventajas: [
        { titulo: "Solo 2 estados", explicacion: "No puede leer valores intermedios." },
        { titulo: "Corriente limitada", explicacion: "No puede manejar cargas grandes directamente." }
      ]
    },
    simulador: {
      titulo: "Simulador: LED y Botón con Arduino",
      descripcion: "Practica entradas y salidas digitales con debounce",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t3-tema4-io-digital.html",
      instrucciones: "Conecta un LED y un botón virtual. Implementa debounce y observa la diferencia con y sin él."
    },
    cuadroComparativo: {
      titulo: "Pull-up vs Pull-down",
      columnas: ["Configuración", "Estado en reposo", "Al presionar botón", "Uso típico"],
      filas: [
        ["Pull-up (interno)", "HIGH", "LOW", "Más común en Arduino"],
        ["Pull-down (externo)", "LOW", "HIGH", "Cuando se necesita lógica positiva"]
      ]
    },
    videos: [
      { titulo: "Entradas y salidas digitales en Arduino", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v4_1", duracion: "16:30" },
      { titulo: "Cómo usar botones con debounce", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v4_2", duracion: "14:45" },
      { titulo: "Controlando relés con Arduino de forma segura", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v4_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-005-2do-t3-5", modulo: "esp-005", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Entradas Analógicas y PWM",
    introduccion: "El mundo real no es binario: la temperatura, la luz y el sonido varían continuamente. Las entradas analógicas permiten leer estos valores, y el PWM permite simular salidas analógicas (como controlar el brillo de un LED o la velocidad de un motor).",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El Arduino Uno tiene un ADC (Convertidor Analógico-Digital) de 10 bits, lo que significa que puede distinguir 1024 niveles diferentes (0 a 1023) en sus entradas analógicas." },
    paraQueSirve: "• Leer sensores analógicos con analogRead()\n• Comprender el funcionamiento del ADC interno\n• Generar señales PWM con analogWrite()\n• Controlar brillo de LEDs y velocidad de motores",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Entradas Analógicas (ADC)", contenido: "<p>Convirtiendo el mundo real a números:</p><ul style='padding-left:1.5rem;'><li><strong>analogRead(pin):</strong> Lee un valor entre 0 y 1023 (10 bits) correspondiente a 0-5V.</li><li><strong>Pines disponibles:</strong> A0 a A5 en Arduino Uno.</li><li><strong>Resolución:</strong> 5V / 1024 = ~4.9 mV por paso.</li><li><strong>Ejemplo:</strong> <code>int valor = analogRead(A0);</code> lee el pin A0.</li><li><strong>Conversión a voltaje:</strong> <code>float voltaje = valor * (5.0 / 1023.0);</code></li></ul>" },
        { titulo: "5.2 Sensores Analógicos Comunes", contenido: "<p>Dispositivos que varían su resistencia o voltaje:</p><ul style='padding-left:1.5rem;'><li><strong>Potenciómetro:</strong> Resistor variable. Se conecta a 5V, GND y pin analógico.</li><li><strong>LDR (fotoresistencia):</strong> Requiere divisor de voltaje con una resistencia fija.</li><li><strong>Termistor NTC:</strong> Similar al LDR, para medir temperatura.</li><li><strong>LM35:</strong> Sensor de temperatura con salida lineal (10 mV/°C).</li><li><strong>Joystick:</strong> Dos potenciómetros (X e Y) más un botón.</li></ul>" },
        { titulo: "5.3 PWM (Pulse Width Modulation)", contenido: "<p>Simulando salidas analógicas:</p><ul style='padding-left:1.5rem;'><li><strong>Concepto:</strong> Encender y apagar rápidamente un pin digital. El 'ciclo de trabajo' (duty cycle) determina el promedio.</li><li><strong>analogWrite(pin, valor):</strong> Escribe un valor entre 0 (0%) y 255 (100%).</li><li><strong>Pines PWM en Uno:</strong> 3, 5, 6, 9, 10, 11 (marcados con ~).</li><li><strong>Frecuencia:</strong> ~490 Hz (pines 3, 9, 10, 11) o ~980 Hz (pines 5, 6).</li><li><strong>Ejemplo:</strong> <code>analogWrite(9, 128);</code> → 50% de brillo en un LED.</li></ul>" },
        { titulo: "5.4 Aplicaciones de PWM", contenido: "<p>Usos comunes del PWM:</p><ul style='padding-left:1.5rem;'><li><strong>Brillo de LEDs:</strong> De apagado (0) a máximo brillo (255).</li><li><strong>Velocidad de motores DC:</strong> Con un transistor o driver (L298N).</li><li><strong>Servomotores:</strong> PWM de 50 Hz con pulsos de 1-2 ms controla el ángulo (0-180°).</li><li><strong>Generación de tonos:</strong> Con <code>tone(pin, frecuencia)</code> para buzzers.</li><li><strong>Fade in/out:</strong> <pre>for (int i=0; i<=255; i++) {\n  analogWrite(LED, i);\n  delay(10);\n}</pre></li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Continua", explicacion: "Lee valores en un rango, no solo 0 o 1." },
      { titulo: "Precisa", explicacion: "10 bits de resolución en ADC." },
      { titulo: "Simulada", explicacion: "PWM simula analógico con digital rápido." },
      { titulo: "Versátil", explicacion: "Sirve para sensores, motores, LEDs." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Interacción real", explicacion: "Permite leer el mundo analógico." },
        { titulo: "Control fino", explicacion: "PWM da control proporcional." }
      ],
      desventajas: [
        { titulo: "Ruido", explicacion: "Las lecturas analógicas pueden tener ruido." },
        { titulo: "Limitación", explicacion: "Solo 6 pines analógicos en Uno." }
      ]
    },
    simulador: {
      titulo: "Simulador: Potenciómetro y LED con PWM",
      descripcion: "Controla el brillo de un LED con un potenciómetro virtual",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t3-tema5-analogico-pwm.html",
      instrucciones: "Gira el potenciómetro virtual y observa cómo cambia la lectura analógica y el brillo del LED por PWM."
    },
    cuadroComparativo: {
      titulo: "Digital vs Analógico en Arduino",
      columnas: ["Característica", "Digital", "Analógico"],
      filas: [
        ["Valores", "0 o 1 (LOW/HIGH)", "0 a 1023 (ADC) / 0 a 255 (PWM)"],
        ["Funciones", "digitalRead/Write", "analogRead/Write"],
        ["Pines Uno", "0-13", "A0-A5 (entrada), 3,5,6,9,10,11 (PWM)"],
        ["Aplicación", "Botones, LEDs on/off", "Sensores, brillo, velocidad"]
      ]
    },
    videos: [
      { titulo: "Lectura de sensores analógicos con Arduino", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v5_1", duracion: "16:30" },
      { titulo: "PWM explicado: control de brillo y velocidad", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v5_2", duracion: "14:45" },
      { titulo: "Usando potenciómetros y LDRs con Arduino", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v5_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-005-2do-t3-6", modulo: "esp-005", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Comunicación Serial (UART)",
    introduccion: "La comunicación serial permite al Arduino 'hablar' con la computadora u otros dispositivos. Es la herramienta más importante para depurar programas y enviar/recibir datos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El Monitor Serial del Arduino IDE usa el mismo puerto USB por el que programas la placa. El chip ATmega16U2 (o CH340 en clones) convierte USB a serial (TTL) automáticamente." },
    paraQueSirve: "• Usar Serial.begin(), Serial.print() y Serial.read()\n• Depurar programas mostrando variables en el Monitor Serial\n• Recibir comandos desde la computadora\n• Comunicar dos Arduinos entre sí",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Fundamentos de Comunicación Serial", contenido: "<p>Conceptos clave:</p><ul style='padding-left:1.5rem;'><li><strong>UART:</strong> Universal Asynchronous Receiver-Transmitter. Comunicación asíncrona (sin reloj compartido).</li><li><strong>Baudios:</strong> Velocidad de comunicación (bits por segundo). Típicos: 9600, 115200.</li><li><strong>Pines:</strong> Pin 0 (RX, recibir) y Pin 1 (TX, transmitir) en Arduino Uno.</li><li><strong>Niveles TTL:</strong> 0V = 0 lógico, 5V = 1 lógico (NO es RS-232 de PC antiguo).</li><li><strong>Full duplex:</strong> Puede enviar y recibir simultáneamente.</li></ul>" },
        { titulo: "6.2 Funciones Serial en Arduino", contenido: "<p>Las más importantes:</p><ul style='padding-left:1.5rem;'><li><strong>Serial.begin(velocidad):</strong> Inicia la comunicación. Ej: <code>Serial.begin(9600);</code></li><li><strong>Serial.print(dato):</strong> Envía dato sin salto de línea.</li><li><strong>Serial.println(dato):</strong> Envía dato con salto de línea.</li><li><strong>Serial.read():</strong> Lee un byte recibido (-1 si no hay datos).</li><li><strong>Serial.available():</strong> Retorna cantidad de bytes disponibles para leer.</li><li><strong>Serial.write(byte):</strong> Envía un byte crudo (no ASCII).</li></ul>" },
        { titulo: "6.3 Monitor Serial y Depuración", contenido: "<p>Tu mejor amigo para debuggear:</p><ul style='padding-left:1.5rem;'><li><strong>Acceso:</strong> Herramientas → Monitor Serial (o Ctrl+Shift+M).</li><li><strong>Configuración:</strong> Debe coincidir la velocidad con Serial.begin().</li><li><strong>Uso típico:</strong> <pre>void setup() {\n  Serial.begin(9600);\n}\nvoid loop() {\n  int valor = analogRead(A0);\n  Serial.println(valor);\n  delay(100);\n}</pre></li><li><strong>Consejo:</strong> No abuses de Serial.print() en loops rápidos: ralentiza el programa.</li></ul>" },
        { titulo: "6.4 Comunicación entre Dispositivos", contenido: "<p>Más allá del Monitor Serial:</p><ul style='padding-left:1.5rem;'><li><strong>Arduino ↔ Arduino:</strong> Conectar TX de uno a RX del otro (y viceversa), compartir GND.</li><li><strong>Arduino ↔ PC (Python, Processing):</strong> Usar librerías serial en el PC.</li><li><strong>Arduino ↔ Módulos:</strong> GPS, Bluetooth (HC-05), WiFi (ESP8266) usan serial.</li><li><strong>SoftwareSerial:</strong> Librería para crear puertos seriales en otros pines digitales.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Asíncrona", explicacion: "No necesita reloj compartido." },
      { titulo: "Punto a punto", explicacion: "Comunicación entre 2 dispositivos." },
      { titulo: "Full duplex", explicacion: "Envío y recepción simultáneos." },
      { titulo: "Simple", explicacion: "Solo 2 cables (TX, RX) más GND." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Depuración", explicacion: "Esencial para encontrar errores." },
        { titulo: "Universal", explicacion: "Compatible con miles de dispositivos." }
      ],
      desventajas: [
        { titulo: "Velocidad", explicacion: "Más lenta que SPI o I2C." },
        { titulo: "Pines dedicados", explicacion: "Usa los pines 0 y 1, limitando su uso." }
      ]
    },
    simulador: {
      titulo: "Simulador: Monitor Serial Virtual",
      descripcion: "Envía y recibe datos por comunicación serial",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t3-tema6-serial.html",
      instrucciones: "Escribe código que use Serial.print() y observa la salida en el monitor serial virtual. Envía comandos al Arduino simulado."
    },
    cuadroComparativo: {
      titulo: "Funciones Serial Más Usadas",
      columnas: ["Función", "Qué hace", "Ejemplo"],
      filas: [
        ["Serial.begin(9600)", "Inicia comunicación a 9600 baudios", "En setup()"],
        ["Serial.println('Hola')", "Envía texto con salto de línea", "Muestra 'Hola' en monitor"],
        ["Serial.print(x)", "Envía valor de x sin salto", "Muestra número"],
        ["Serial.read()", "Lee 1 byte recibido", "Recibe comando"],
        ["Serial.available()", "Bytes disponibles para leer", "Verifica si hay datos"]
      ]
    },
    videos: [
      { titulo: "Comunicación serial con Arduino explicada", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v6_1", duracion: "16:30" },
      { titulo: "Usando el Monitor Serial para depurar", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v6_2", duracion: "14:45" },
      { titulo: "Comunicación entre dos Arduinos por serial", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v6_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-005-2do-t3-7", modulo: "esp-005", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Pantallas LCD y OLED con Arduino",
    introduccion: "Las pantallas permiten mostrar información al usuario sin necesidad de una computadora. Desde un simple mensaje de 'Hola Mundo' hasta menús complejos, las LCD y OLED son esenciales en proyectos profesionales.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La pantalla LCD 16x2 (16 caracteres, 2 líneas) usa el controlador HD44780 de Hitachi, diseñado en 1987. ¡Tiene más de 35 años y sigue siendo el estándar en proyectos Arduino!" },
    paraQueSirve: "• Conectar y programar una pantalla LCD 16x2 con Arduino\n• Usar la librería LiquidCrystal\n• Conectar pantallas OLED por I2C\n• Mostrar texto, números y caracteres personalizados",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Pantalla LCD 16x2", contenido: "<p>La más popular en proyectos básicos:</p><ul style='padding-left:1.5rem;'><li><strong>Características:</strong> 16 columnas × 2 filas, retroiluminación LED.</li><li><strong>Controlador:</strong> HD44780 (compatible con librería LiquidCrystal).</li><li><strong>Conexión directa:</strong> 6 pines de datos + RS + EN + contraste (14 cables en total).</li><li><strong>Conexión I2C:</strong> Módulo PCF8574 reduce a 4 cables (VCC, GND, SDA, SCL).</li><li><strong>Librería:</strong> <code>#include <LiquidCrystal.h></code> o <code>LiquidCrystal_I2C.h</code>.</li></ul>" },
        { titulo: "7.2 Programación de LCD con LiquidCrystal", contenido: "<p>Código esencial:</p><ul style='padding-left:1.5rem;'><li><strong>Inicialización:</strong> <code>LiquidCrystal lcd(12, 11, 5, 4, 3, 2);</code> (pines RS, EN, D4-D7).</li><li><strong>Inicio:</strong> <code>lcd.begin(16, 2);</code></li><li><strong>Posicionar cursor:</strong> <code>lcd.setCursor(columna, fila);</code> (0-15, 0-1).</li><li><strong>Escribir texto:</strong> <code>lcd.print('Hola Mundo');</code></li><li><strong>Limpiar:</strong> <code>lcd.clear();</code></li><li><strong>Ejemplo completo:</strong> <pre>lcd.setCursor(0,0);\nlcd.print('Temp: ');\nlcd.setCursor(6,0);\nlcd.print(temperatura);</pre></li></ul>" },
        { titulo: "7.3 Caracteres Personalizados", contenido: "<p>Crea tus propios íconos:</p><ul style='padding-left:1.5rem;'><li><strong>Tamaño:</strong> 5×8 píxeles por carácter.</li><li><strong>Definición:</strong> Array de 8 bytes (cada bit es un píxel).</li><li><strong>Ejemplo corazón:</strong> <pre>byte corazon[8] = {\n  0b00000,\n  0b01010,\n  0b11111,\n  0b11111,\n  0b01110,\n  0b00100,\n  0b00000,\n  0b00000\n};\nlcd.createChar(0, corazon);\nlcd.write(0);</pre></li><li><strong>Límite:</strong> 8 caracteres personalizados simultáneos.</li></ul>" },
        { titulo: "7.4 Pantallas OLED (SSD1306)", contenido: "<p>La evolución moderna:</p><ul style='padding-left:1.5rem;'><li><strong>Tecnología:</strong> OLED = diodos emisores de luz, no necesita retroiluminación.</li><li><strong>Resolución típica:</strong> 128×64 píxeles.</li><li><strong>Conexión:</strong> I2C (4 cables: VCC, GND, SDA, SCL).</li><li><strong>Ventajas:</strong> Mejor contraste, más resolución, bajo consumo.</li><li><strong>Librerías:</strong> Adafruit_SSD1306 + Adafruit_GFX.</li><li><strong>Uso:</strong> <pre>display.begin(SSD1306_SWITCHCAPVCC, 0x3C);\ndisplay.clearDisplay();\ndisplay.setTextSize(1);\ndisplay.setCursor(0,0);\ndisplay.print('Hola!');\ndisplay.display();</pre></li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Visual", explicacion: "Muestra información al usuario." },
      { titulo: "Interactiva", explicacion: "Puede combinarse con botones para menús." },
      { titulo: "Eficiente", explicacion: "OLED consume muy poca energía." },
      { titulo: "Flexible", explicacion: "Texto, números, gráficos simples." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Claridad", explicacion: "Información visible sin PC." },
        { titulo: "Profesionalismo", explicacion: "Da aspecto acabado al proyecto." }
      ],
      desventajas: [
        { titulo: "Consumo de pines", explicacion: "LCD directo usa muchos pines (solución: I2C)." },
        { titulo: "Resolución limitada", explicacion: "No apta para gráficos complejos." }
      ]
    },
    simulador: {
      titulo: "Simulador: LCD 16x2 Virtual",
      descripcion: "Programa una pantalla LCD virtual y observa el resultado",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t3-tema7-lcd.html",
      instrucciones: "Escribe código para mostrar texto en la LCD y observa el resultado en la pantalla virtual. Prueba caracteres personalizados."
    },
    cuadroComparativo: {
      titulo: "LCD vs OLED",
      columnas: ["Característica", "LCD 16x2", "OLED 128x64"],
      filas: [
        ["Tecnología", "Cristal líquido con retroiluminación", "Diodos emisores de luz"],
        ["Resolución", "16×2 caracteres", "128×64 píxeles"],
        ["Consumo", "Moderado (retroiluminación)", "Muy bajo"],
        ["Conexión", "6-14 cables o I2C", "I2C o SPI (4 cables)"],
        ["Precio", "$2-5", "$5-15"],
        ["Visibilidad", "Buena con luz", "Excelente en cualquier condición"]
      ]
    },
    videos: [
      { titulo: "Conectando LCD 16x2 a Arduino", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v7_1", duracion: "18:30" },
      { titulo: "Usando LCD con módulo I2C (4 cables)", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v7_2", duracion: "14:45" },
      { titulo: "Pantallas OLED SSD1306 con Arduino", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v7_3", duracion: "16:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-005-2do-t3-8", modulo: "esp-005", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Sensores y Actuadores Intermedios",
    introduccion: "Con los conocimientos de E/S digitales, analógicas y comunicación, ya puedes integrar sensores y actuadores reales: desde medir temperatura hasta mover motores. Este tema une el mundo físico con el digital.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El sensor ultrasónico HC-SR04, muy usado en robots, funciona emitiendo un pulso de ultrasonido (40 kHz) y midiendo el tiempo que tarda el eco en regresar. ¡Es el mismo principio que usan los murciélagos!" },
    paraQueSirve: "• Usar sensores de temperatura (DHT11), distancia (HC-SR04) y luz\n• Controlar servomotores y motores DC\n• Integrar múltiples sensores en un solo proyecto\n• Aplicar librerías externas en Arduino",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Sensor de Temperatura y Humedad DHT11", contenido: "<p>El sensor más popular para principiantes:</p><ul style='padding-left:1.5rem;'><li><strong>Especificaciones:</strong> Temperatura 0-50°C (±2°C), Humedad 20-90% (±5%).</li><li><strong>Comunicación:</strong> Digital, protocolo propio (1 cable de datos).</li><li><strong>Librería:</strong> <code>#include <DHT.h></code> (Adafruit).</li><li><strong>Uso:</strong> <pre>DHT dht(PIN, DHT11);\ndht.begin();\nfloat t = dht.readTemperature();\nfloat h = dht.readHumidity();</pre></li><li><strong>Limitación:</strong> Lectura máxima 1 vez por segundo.</li></ul>" },
        { titulo: "8.2 Sensor Ultrasónico HC-SR04", contenido: "<p>Mide distancia por ultrasonido:</p><ul style='padding-left:1.5rem;'><li><strong>Rango:</strong> 2 cm a 400 cm.</li><li><strong>Precisión:</strong> ~3 mm.</li><li><strong>Pines:</strong> VCC, GND, Trig (dispara pulso), Echo (recibe eco).</li><li><strong>Funcionamiento:</strong> Enviar pulso de 10μs en Trig, medir duración en Echo.</li><li><strong>Fórmula:</strong> <code>distancia = (duración × 0.034) / 2;</code> (velocidad del sonido / 2).</li><li><strong>Librería:</strong> NewPing (opcional, simplifica el código).</li></ul>" },
        { titulo: "8.3 Servomotores", contenido: "<p>Motores de posición controlada:</p><ul style='padding-left:1.5rem;'><li><strong>Rango:</strong> Típicamente 0-180°.</li><li><strong>Control:</strong> PWM de 50 Hz con pulsos de 1-2 ms.</li><li><strong>Librería:</strong> <code>#include <Servo.h></code> (incluida en Arduino IDE).</li><li><strong>Uso:</strong> <pre>Servo miServo;\nmiServo.attach(9);\nmiServo.write(90);  // Mueve a 90 grados</pre></li><li><strong>Alimentación:</strong> Para servos grandes, usar fuente externa (no solo 5V del Arduino).</li><li><strong>Aplicaciones:</strong> Brazos robóticos, barreras, cámaras.</li></ul>" },
        { titulo: "8.4 Motores DC y Driver L298N", contenido: "<p>Control de motores de corriente directa:</p><ul style='padding-left:1.5rem;'><li><strong>Problema:</strong> Los pines del Arduino no pueden entregar la corriente que necesita un motor (cientos de mA).</li><li><strong>Solución:</strong> Driver L298N (puente H dual).</li><li><strong>Control:</strong> 2 pines digitales para dirección, 1 PWM para velocidad.</li><li><strong>Librería:</strong> No necesaria, control directo con digitalWrite/analogWrite.</li><li><strong>Precaución:</strong> Usar diodos flyback o el L298N ya los incluye.</li><li><strong>Aplicaciones:</strong> Robots, autos a control remoto, ventiladores.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Combina todos los conocimientos previos." },
      { titulo: "Práctico", explicacion: "Componentes reales de uso común." },
      { titulo: "Librerías", explicacion: "Facilita el uso con código pre-escrito." },
      { titulo: "Interdisciplinario", explicacion: "Electrónica + programación + mecánica." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Interacción real", explicacion: "El proyecto responde al entorno." },
        { titulo: "Versatilidad", explicacion: "Miles de sensores disponibles." }
      ],
      desventajas: [
        { titulo: "Consumo", explicacion: "Algunos sensores/actuadores consumen mucha corriente." },
        { titulo: "Calibración", explicacion: "Requieren ajuste para mediciones precisas." }
      ]
    },
    simulador: {
      titulo: "Simulador: Sensores y Actuadores Virtuales",
      descripcion: "Conecta sensores y actuadores virtuales al Arduino",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t3-tema8-sensores.html",
      instrucciones: "Conecta un DHT11, HC-SR04 y un servo virtuales. Lee sus valores y controla el servo con código Arduino simulado."
    },
    cuadroComparativo: {
      titulo: "Sensores Comunes en Arduino",
      columnas: ["Sensor", "Mide", "Salida", "Rango típico"],
      filas: [
        ["DHT11", "Temp + Humedad", "Digital", "0-50°C, 20-90% HR"],
        ["HC-SR04", "Distancia", "Digital (pulso)", "2-400 cm"],
        ["LDR", "Luz", "Analógica", "0-1023"],
        ["LM35", "Temperatura", "Analógica (10mV/°C)", "0-100°C"],
        ["PIR", "Movimiento", "Digital", "Detección binaria"],
        ["Potenciómetro", "Posición", "Analógica", "0-1023"]
      ]
    },
    videos: [
      { titulo: "Usando el sensor DHT11 con Arduino", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v8_1", duracion: "16:30" },
      { titulo: "Sensor ultrasónico HC-SR04: medición de distancia", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v8_2", duracion: "14:45" },
      { titulo: "Control de servomotores con Arduino", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v8_3", duracion: "18:20" },
      { titulo: "Motores DC con driver L298N", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v8_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-005-2do-t3-9", modulo: "esp-005", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Introducción al Internet de las Cosas (IoT)",
    introduccion: "El IoT conecta dispositivos físicos a Internet para que puedan enviar y recibir datos. Con módulos como el ESP8266 o ESP32, tu Arduino puede publicar datos en la nube y ser controlado desde cualquier parte del mundo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Se estima que para 2025 habrá más de 75 mil millones de dispositivos IoT conectados en el mundo. Desde bombillas inteligentes hasta tractores agrícolas, todo está becoming 'smart'." },
    paraQueSirve: "• Comprender el concepto de IoT y su arquitectura\n• Conocer el ESP8266 y ESP32 como alternativas WiFi a Arduino\n• Publicar datos en plataformas IoT (ThingSpeak, Blynk)\n• Controlar dispositivos remotamente desde el celular",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 ¿Qué es el IoT?", contenido: "<p>Internet de las Cosas:</p><ul style='padding-left:1.5rem;'><li><strong>Definición:</strong> Red de objetos físicos ('cosas') con sensores, software y conectividad para intercambiar datos.</li><li><strong>Arquitectura básica:</strong> Dispositivo → Gateway/Internet → Nube → Aplicación (celular/web).</li><li><strong>Ejemplos cotidianos:</strong> Termostatos inteligentes (Nest), relojes (Apple Watch), asistentes de voz (Alexa), cámaras de seguridad.</li><li><strong>Protocolos:</strong> HTTP, MQTT (más eficiente para IoT), WebSocket.</li></ul>" },
        { titulo: "9.2 El ESP8266 y ESP32", contenido: "<p>Microcontroladores con WiFi integrado:</p><ul style='padding-left:1.5rem;'><li><strong>ESP8266 (NodeMCU, Wemos D1):</strong> WiFi, 80 MHz, 4 MB Flash, barato ($3-5). Programable con Arduino IDE.</li><li><strong>ESP32:</strong> WiFi + Bluetooth, 240 MHz dual-core, más pines, más potente ($5-10).</li><li><strong>Ventaja sobre Arduino:</strong> Conectividad inalámbrica nativa.</li><li><strong>Programación:</strong> Se usa el Arduino IDE agregando las URLs de placas ESP en Preferencias.</li><li><strong>Librería WiFi:</strong> <code>#include <WiFi.h></code> (ESP32) o <code>#include <ESP8266WiFi.h></code>.</li></ul>" },
        { titulo: "9.3 Conexión WiFi Básica", contenido: "<p>Primer paso en IoT:</p><ul style='padding-left:1.5rem;'><li><strong>Código típico:</strong> <pre>#include <WiFi.h>\nconst char* ssid = 'TuRed';\nconst char* password = 'TuPassword';\n\nvoid setup() {\n  WiFi.begin(ssid, password);\n  while (WiFi.status() != WL_CONNECTED) {\n    delay(500);\n  }\n  Serial.println('Conectado!');\n}</pre></li><li><strong>Consideraciones:</strong> Solo redes 2.4 GHz (ESP8266/ESP32 no soportan 5 GHz).</li><li><strong>Seguridad:</strong> NUNCA subir credenciales a GitHub público.</li></ul>" },
        { titulo: "9.4 Plataformas IoT: ThingSpeak y Blynk", contenido: "<p>Dónde enviar y visualizar datos:</p><ul style='padding-left:1.5rem;'><li><strong>ThingSpeak:</strong> Plataforma gratuita de MathWorks. Almacena datos en canales, genera gráficos. Ideal para datalogging.</li><li><strong>Blynk:</strong> App móvil para crear interfaces de control (botones, sliders, gráficos) sin programar la app.</li><li><strong>MQTT:</strong> Protocolo ligero pub/sub. Broker como Mosquitto o HiveMQ. Más eficiente que HTTP.</li><li><strong>Ejemplo ThingSpeak:</strong> <pre>HTTP.get('https://api.thingspeak.com/update?api_key=XXX&field1=' + temperatura);</pre></li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Conectado", explicacion: "Dispositivos en red, accesibles remotamente." },
      { titulo: "Autónomo", explicacion: "Opera sin intervención humana constante." },
      { titulo: "Escalable", explicacion: "De 1 a millones de dispositivos." },
      { titulo: "Datos", explicacion: "Genera información valiosa para análisis." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control remoto", explicacion: "Accede a tus dispositivos desde cualquier lugar." },
        { titulo: "Automatización", explicacion: "Reglas y alertas automáticas." },
        { titulo: "Datos históricos", explicacion: "Registro y análisis de mediciones." }
      ],
      desventajas: [
        { titulo: "Seguridad", explicacion: "Dispositivos conectados son vulnerables a ataques." },
        { titulo: "Dependencia de Internet", explicacion: "Sin conexión, muchas funciones fallan." },
        { titulo: "Privacidad", explicacion: "Los datos viajan por servidores de terceros." }
      ]
    },
    simulador: {
      titulo: "Simulador: Dashboard IoT Virtual",
      descripcion: "Visualiza datos de sensores en un dashboard estilo IoT",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t3-tema9-iot.html",
      instrucciones: "Simula el envío de datos de temperatura y humedad a un dashboard. Observa cómo se grafican en tiempo real."
    },
    cuadroComparativo: {
      titulo: "Arduino Uno vs ESP32",
      columnas: ["Característica", "Arduino Uno", "ESP32"],
      filas: [
        ["Microcontrolador", "ATmega328P (8-bit)", "Xtensa LX6 (32-bit dual-core)"],
        ["Velocidad", "16 MHz", "240 MHz"],
        ["WiFi/Bluetooth", "No", "Sí (ambos)"],
        ["Flash", "32 KB", "4 MB"],
        ["RAM", "2 KB", "520 KB"],
        ["Precio", "$25", "$5-10"],
        ["Consumo", "Bajo", "Moderado-alto"]
      ]
    },
    videos: [
      { titulo: "Introducción al IoT con Arduino y ESP8266", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v9_1", duracion: "20:30" },
      { titulo: "Conectando el ESP32 a WiFi", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v9_2", duracion: "16:45" },
      { titulo: "Publicando datos en ThingSpeak", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v9_3", duracion: "18:20" },
      { titulo: "Controlando dispositivos con Blynk", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v9_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-005-2do-t3-10", modulo: "esp-005", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Proyecto Final 2do Año: Estación Meteorológica o Domótica Básica",
    introduccion: "Es el momento de integrar TODO lo aprendido en el 2do año: electrónica analógica, digital y microcontroladores. Construirás un proyecto funcional que combine sensores, actuadores, pantalla y (opcionalmente) conectividad IoT.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los proyectos de estación meteorológica y domótica son los más populares en ferias de ciencia y tecnología a nivel mundial. ¡Un buen proyecto bien documentado puede abrirte puertas en universidades y empresas!" },
    paraQueSirve: "• Integrar conocimientos de los 3 trimestres en un proyecto real\n• Aplicar metodología de proyectos: diseño, implementación, pruebas\n• Documentar técnicamente un proyecto de electrónica\n• Presentar y defender un proyecto ante un panel",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Opción A: Estación Meteorológica Digital", contenido: "<p>Mide y muestra condiciones ambientales:</p><ul style='padding-left:1.5rem;'><li><strong>Sensores:</strong> DHT11 (temperatura y humedad), BMP180 (presión atmosférica), LDR (luz), pluviómetro (opcional).</li><li><strong>Salida:</strong> LCD 16x2 o OLED para mostrar datos en tiempo real.</li><li><strong>Almacenamiento:</strong> SD card o envío a ThingSpeak cada 15 minutos.</li><li><strong>Alertas:</strong> Buzzer o LED cuando temperatura/humedad excedan umbrales.</li><li><strong>Carcasa:</strong> Caja plástica con protección contra lluvia (para sensor exterior).</li></ul>" },
        { titulo: "10.2 Opción B: Sistema de Domótica Básica", contenido: "<p>Controla dispositivos del hogar:</p><ul style='padding-left:1.5rem;'><li><strong>Entradas:</strong> Botones físicos, sensor PIR (movimiento), LDR (luz ambiental), control remoto IR o app móvil (ESP32).</li><li><strong>Salidas:</strong> Relés para controlar luces, ventiladores, cerraduras eléctricas.</li><li><strong>Interfaz:</strong> LCD para mostrar estado, app Blynk para control remoto.</li><li><strong>Automatización:</strong> Encender luz cuando hay movimiento Y es de noche (LDR).</li><li><strong>Seguridad:</strong> Alarma con buzzer si se detecta intruso.</li></ul>" },
        { titulo: "10.3 Metodología del Proyecto", contenido: "<p>Pasos profesionales:</p><ol style='padding-left:1.5rem;'><li><strong>Definición:</strong> Objetivo, alcance, requisitos funcionales.</li><li><strong>Diseño:</strong> Diagrama de bloques, esquemático, lista de materiales, presupuesto.</li><li><strong>Implementación:</strong> Prototipo en protoboard, luego PCB o caja permanente.</li><li><strong>Programación:</strong> Código modular con comentarios, uso de librerías.</li><li><strong>Pruebas:</strong> Verificar cada módulo por separado, luego integración.</li><li><strong>Documentación:</strong> Manual de usuario, código fuente, diagramas.</li><li><strong>Presentación:</strong> Demostración funcional + defensa oral.</li></ol>" },
        { titulo: "10.4 Criterios de Evaluación", contenido: "<p>Qué se evaluará:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionalidad (30%):</strong> El proyecto hace lo que promete.</li><li><strong>Complejidad técnica (25%):</strong> Uso adecuado de sensores, actuadores, programación.</li><li><strong>Documentación (20%):</strong> Diagramas, código comentado, manual.</li><li><strong>Presentación (15%):</strong> Claridad al explicar, respuesta a preguntas.</li><li><strong>Innovación (10%):</strong> Aportes originales o mejoras.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Une electrónica analógica, digital y programación." },
      { titulo: "Práctico", explicacion: "Proyecto real con aplicación en el mundo." },
      { titulo: "Documentado", explicacion: "Requiere informe técnico completo." },
      { titulo: "Presentable", explicacion: "Apto para ferias de ciencia y portafolio." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Portafolio", explicacion: "Proyecto demostrable para empleos o universidad." },
        { titulo: "Aprendizaje", explicacion: "Consolida todo el año en una experiencia." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Requiere varias semanas de trabajo." },
        { titulo: "Costo", explicacion: "Componentes pueden sumar $30-80." }
      ]
    },
    simulador: {
      titulo: "Simulador: Planificador de Proyecto",
      descripcion: "Diseña tu proyecto final paso a paso",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t3-tema10-proyecto.html",
      instrucciones: "Selecciona componentes, define requisitos y genera automáticamente un diagrama de bloques y lista de materiales para tu proyecto."
    },
    cuadroComparativo: {
      titulo: "Estación Meteorológica vs Domótica",
      columnas: ["Aspecto", "Estación Meteorológica", "Domótica Básica"],
      filas: [
        ["Enfoque", "Medición y registro", "Control y automatización"],
        ["Sensores principales", "DHT11, BMP180, LDR", "PIR, LDR, botones"],
        ["Actuadores", "Buzzer (alertas)", "Relés (luces, motores)"],
        ["Conectividad", "ThingSpeak (datalogging)", "Blynk (control remoto)"],
        ["Complejidad", "Media", "Media-alta"],
        ["Utilidad", "Monitoreo ambiental", "Confort y seguridad"]
      ]
    },
    videos: [
      { titulo: "Cómo planificar un proyecto de electrónica", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v10_1", duracion: "16:30" },
      { titulo: "Estación meteorológica con Arduino paso a paso", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v10_2", duracion: "28:45" },
      { titulo: "Sistema de domótica básico con ESP32", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v10_3", duracion: "24:20" },
      { titulo: "Cómo presentar y defender un proyecto técnico", url: "https://www.youtube.com/watch?v=esp005_2do_t3_v10_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];