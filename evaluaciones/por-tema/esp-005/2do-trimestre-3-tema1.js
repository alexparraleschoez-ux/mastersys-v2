export const bancoPreguntasEsp005_2do_T3T1 = {
  moduloId: "esp-005",
  nivel: "2do",
  trimestre: 3,
  temaRelacionado: "esp-005-2do-t3-1",
  preguntas: [
    {
      id: 1,
      pregunta: "¿Qué es un microcontrolador?",
      opciones: [
        "Un tipo de sensor",
        "Una computadora completa en un solo chip con CPU, memoria y periféricos",
        "Un componente de potencia",
        "Un tipo de display"
      ],
      respuestaCorrecta: 1,
      explicacion: "Un microcontrolador integra procesador, memoria RAM, memoria de programa y periféricos de E/S en un único circuito integrado."
    },
    {
      id: 2,
      pregunta: "¿Cuál es la principal diferencia entre un microcontrolador y un microprocesador?",
      opciones: [
        "El microcontrolador es más grande",
        "El microprocesador tiene memoria integrada",
        "El microcontrolador tiene CPU, memoria y periféricos en un solo chip",
        "No hay diferencia"
      ],
      respuestaCorrecta: 2,
      explicacion: "El microcontrolador es un sistema completo en un chip, mientras que el microprocesador requiere componentes externos de memoria y periféricos."
    },
    {
      id: 3,
      pregunta: "¿Qué familia de microcontroladores usa el Arduino Uno?",
      opciones: [
        "PIC",
        "ARM Cortex",
        "AVR (ATmega328P)",
        "ESP32"
      ],
      respuestaCorrecta: 2,
      explicacion: "El Arduino Uno utiliza el microcontrolador ATmega328P de la familia AVR de Microchip (antes Atmel)."
    },
    {
      id: 4,
      pregunta: "¿Qué tipo de memoria almacena el programa en un microcontrolador?",
      opciones: [
        "RAM",
        "Flash (no volátil)",
        "EEPROM",
        "Cache"
      ],
      respuestaCorrecta: 1,
      explicacion: "La memoria Flash es no volátil y almacena el programa que se ejecuta al encender el microcontrolador."
    },
    {
      id: 5,
      pregunta: "¿Para qué se usa la memoria RAM en un microcontrolador?",
      opciones: [
        "Almacenar el programa permanentemente",
        "Guardar variables y datos temporales durante la ejecución",
        "Almacenar configuraciones de fábrica",
        "Guardar el sistema operativo"
      ],
      respuestaCorrecta: 1,
      explicacion: "La RAM es volátil y se usa para almacenar variables, buffers y datos temporales mientras el programa está en ejecución."
    },
    {
      id: 6,
      pregunta: "¿Qué significa que un microcontrolador sea de 8 bits?",
      opciones: [
        "Tiene 8 pines",
        "Procesa datos de 8 bits a la vez en su CPU",
        "Tiene 8 KB de memoria",
        "Funciona a 8 MHz"
      ],
      respuestaCorrecta: 1,
      explicacion: "Un microcontrolador de 8 bits tiene una CPU que procesa datos en palabras de 8 bits (1 byte) por operación."
    },
    {
      id: 7,
      pregunta: "¿Qué periférico permite leer señales analógicas en un microcontrolador?",
      opciones: [
        "PWM",
        "UART",
        "ADC (Convertidor Analógico-Digital)",
        "SPI"
      ],
      respuestaCorrecta: 2,
      explicacion: "El ADC convierte señales analógicas (voltaje variable) en valores digitales que el microcontrolador puede procesar."
    },
    {
      id: 8,
      pregunta: "¿Qué es el PWM en un microcontrolador?",
      opciones: [
        "Un tipo de memoria",
        "Modulación por Ancho de Pulso para simular salida analógica",
        "Un protocolo de comunicación",
        "Un sensor integrado"
      ],
      respuestaCorrecta: 1,
      explicacion: "PWM (Pulse Width Modulation) genera una señal digital con ciclo de trabajo variable para controlar brillo, velocidad, etc."
    },
    {
      id: 9,
      pregunta: "¿Cuál de estos microcontroladores tiene WiFi integrado?",
      opciones: [
        "ATmega328P",
        "PIC16F877A",
        "ESP32",
        "ATtiny85"
      ],
      respuestaCorrecta: 2,
      explicacion: "El ESP32 de Espressif incluye WiFi y Bluetooth integrados, ideal para aplicaciones IoT."
    },
    {
      id: 10,
      pregunta: "¿Qué significa IoT en el contexto de microcontroladores?",
      opciones: [
        "Internet of Things (Internet de las Cosas)",
        "Input Output Technology",
        "Integrated Operating System",
        "Internal Operation Timer"
      ],
      respuestaCorrecta: 0,
      explicacion: "IoT (Internet of Things) se refiere a la conexión de dispositivos físicos a internet para intercambiar datos."
    },
    {
      id: 11,
      pregunta: "¿Qué protocolo de comunicación serial usa solo 2 cables para datos?",
      opciones: [
        "SPI (4 cables)",
        "I2C (SDA y SCL)",
        "UART (TX y RX)",
        "USB"
      ],
      respuestaCorrecta: 2,
      explicacion: "UART usa TX (transmisión) y RX (recepción) para comunicación serial asíncrona punto a punto."
    },
    {
      id: 12,
      pregunta: "¿Qué ventaja tiene un microcontrolador de 32 bits sobre uno de 8 bits?",
      opciones: [
        "Consume menos energía",
        "Es más barato",
        "Puede procesar datos más grandes y rápido",
        "Tiene más pines"
      ],
      respuestaCorrecta: 2,
      explicacion: "Los microcontroladores de 32 bits pueden procesar palabras más grandes, tener más memoria y ejecutar operaciones más complejas."
    },
    {
      id: 13,
      pregunta: "¿Qué es el clock o reloj en un microcontrolador?",
      opciones: [
        "Una pantalla que muestra la hora",
        "La señal que sincroniza las operaciones del CPU",
        "Un temporizador para alarmas",
        "Un sensor de tiempo"
      ],
      respuestaCorrecta: 1,
      explicacion: "El clock es una señal oscilante que marca el ritmo de ejecución de instrucciones del microcontrolador."
    },
    {
      id: 14,
      pregunta: "¿Qué familia de microcontroladores es conocida por su bajo consumo y se usa en wearables?",
      opciones: [
        "Intel x86",
        "ARM Cortex-M",
        "AMD Ryzen",
        "PowerPC"
      ],
      respuestaCorrecta: 1,
      explicacion: "ARM Cortex-M está diseñado para aplicaciones embebidas de bajo consumo como wearables y IoT."
    },
    {
      id: 15,
      pregunta: "¿Qué es un pin GPIO en un microcontrolador?",
      opciones: [
        "General Purpose Input/Output (Entrada/Salida de Propósito General)",
        "Global Power Input",
        "Ground Pin Only",
        "General Programming Interface"
      ],
      respuestaCorrecta: 0,
      explicacion: "Los pines GPIO pueden configurarse como entrada o salida digital para interactuar con el mundo exterior."
    },
    {
      id: 16,
      pregunta: "¿Qué microcontrolador se considera el estándar educativo por su simplicidad?",
      opciones: [
        "Intel Core i7",
        "ATmega328P (Arduino Uno)",
        "Qualcomm Snapdragon",
        "Apple M1"
      ],
      respuestaCorrecta: 1,
      explicacion: "El ATmega328P del Arduino Uno es ampliamente usado en educación por su facilidad de programación y ecosistema."
    },
    {
      id: 17,
      pregunta: "¿Qué es el watchdog timer en un microcontrolador?",
      opciones: [
        "Un reloj para mostrar hora",
        "Un temporizador que reinicia el sistema si el programa se cuelga",
        "Un sensor de movimiento",
        "Un tipo de memoria"
      ],
      respuestaCorrecta: 1,
      explicacion: "El watchdog timer reinicia automáticamente el microcontrolador si el programa no lo 'alimenta' periódicamente, previniendo bloqueos."
    },
    {
      id: 18,
      pregunta: "¿Qué tipo de encapsulado es común en microcontroladores para prototipos?",
      opciones: [
        "BGA (Ball Grid Array)",
        "DIP (Dual In-line Package)",
        "QFN (Quad Flat No-leads)",
        "SOP (Small Outline Package)"
      ],
      respuestaCorrecta: 1,
      explicacion: "El encapsulado DIP es fácil de usar en protoboards y soldar a mano, ideal para prototipos."
    },
    {
      id: 19,
      pregunta: "¿Qué lenguaje se usa típicamente para programar microcontroladores?",
      opciones: [
        "Python puro",
        "C/C++",
        "HTML",
        "SQL"
      ],
      respuestaCorrecta: 1,
      explicacion: "C y C++ son los lenguajes predominantes para microcontroladores por su eficiencia y control de hardware."
    },
    {
      id: 20,
      pregunta: "¿Qué es un bootloader en un microcontrolador?",
      opciones: [
        "Un tipo de sensor",
        "Un programa que permite cargar código sin programador externo",
        "Un sistema operativo",
        "Un driver de dispositivo"
      ],
      respuestaCorrecta: 1,
      explicacion: "El bootloader permite programar el microcontrolador a través de interfaces simples como UART o USB."
    },
    {
      id: 21,
      pregunta: "¿Qué microcontrolador es popular en proyectos de domótica por su WiFi?",
      opciones: [
        "ATmega328P",
        "ESP8266",
        "PIC16F877A",
        "8051"
      ],
      respuestaCorrecta: 1,
      explicacion: "El ESP8266 es económico y tiene WiFi integrado, muy usado en proyectos IoT y domótica."
    },
    {
      id: 22,
      pregunta: "¿Qué es la arquitectura Harvard en microcontroladores?",
      opciones: [
        "Un tipo de encapsulado",
        "Memorias separadas para programa y datos",
        "Un protocolo de comunicación",
        "Un tipo de sensor"
      ],
      respuestaCorrecta: 1,
      explicacion: "La arquitectura Harvard tiene buses separados para memoria de programa y memoria de datos, permitiendo acceso simultáneo."
    },
    {
      id: 23,
      pregunta: "¿Qué ventaja tiene la arquitectura von Neumann?",
      opciones: [
        "Es más rápida",
        "Usa una sola memoria para programa y datos, más simple",
        "Consume menos energía",
        "Tiene más pines"
      ],
      respuestaCorrecta: 1,
      explicacion: "La arquitectura von Neumann usa una memoria unificada, simplificando el diseño aunque puede ser más lenta."
    },
    {
      id: 24,
      pregunta: "¿Qué es un timer/counter en un microcontrolador?",
      opciones: [
        "Un display de tiempo",
        "Un periférico que cuenta eventos o genera retardos precisos",
        "Un tipo de memoria",
        "Un sensor de temperatura"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los timers/counters permiten medir tiempo, generar retardos precisos, crear PWM y contar eventos externos."
    },
    {
      id: 25,
      pregunta: "¿Qué protocolo usa 4 cables (MOSI, MISO, SCK, SS)?",
      opciones: [
        "I2C",
        "UART",
        "SPI",
        "USB"
      ],
      respuestaCorrecta: 2,
      explicacion: "SPI (Serial Peripheral Interface) usa 4 cables para comunicación síncrona full-duplex."
    },
    {
      id: 26,
      pregunta: "¿Qué es el sleep mode en un microcontrolador?",
      opciones: [
        "Un modo de error",
        "Un estado de bajo consumo donde se detienen partes del sistema",
        "Un tipo de reset",
        "Un modo de programación"
      ],
      respuestaCorrecta: 1,
      explicacion: "El sleep mode reduce el consumo de energía apagando periféricos no usados, ideal para dispositivos a batería."
    },
    {
      id: 27,
      pregunta: "¿Qué microcontrolador se usa en el Arduino Mega?",
      opciones: [
        "ATmega328P",
        "ATmega2560",
        "ATtiny85",
        "ESP32"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Arduino Mega usa el ATmega2560 con más memoria y pines que el Uno."
    },
    {
      id: 28,
      pregunta: "¿Qué es un ADC de 10 bits?",
      opciones: [
        "Tiene 10 pines",
        "Puede distinguir 1024 niveles de voltaje (2^10)",
        "Funciona a 10 MHz",
        "Tiene 10 canales"
      ],
      respuestaCorrecta: 1,
      explicacion: "Un ADC de 10 bits tiene resolución de 2^10 = 1024 niveles, de 0 a 1023."
    },
    {
      id: 29,
      pregunta: "¿Qué familia de microcontroladores de Microchip es muy popular en industria?",
      opciones: [
        "AVR",
        "PIC",
        "ARM",
        "x86"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los microcontroladores PIC de Microchip son ampliamente usados en aplicaciones industriales y embebidas."
    },
    {
      id: 30,
      pregunta: "¿Por qué los microcontroladores son fundamentales en la electrónica moderna?",
      opciones: [
        "Solo se usan en computadoras",
        "Permiten crear dispositivos inteligentes, automatizados y conectados",
        "Son muy caros",
        "Solo sirven para jugar"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los microcontroladores están en todo: electrodomésticos, autos, medicina, IoT, robótica, haciendo posible la electrónica inteligente."
    }
  ]
};