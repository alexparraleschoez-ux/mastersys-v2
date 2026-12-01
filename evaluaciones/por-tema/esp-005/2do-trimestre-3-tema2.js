export const bancoPreguntasEsp005_2do_T3T2 = {
  moduloId: "esp-005",
  nivel: "2do",
  trimestre: 3,
  temaRelacionado: "esp-005-2do-t3-2",
  preguntas: [
    {
      id: 1,
      pregunta: "¿Qué es Arduino?",
      opciones: [
        "Solo un tipo de microcontrolador",
        "Una plataforma de prototipado electrónico con hardware y software open-source",
        "Un lenguaje de programación",
        "Un tipo de sensor"
      ],
      respuestaCorrecta: 1,
      explicacion: "Arduino es una plataforma completa que incluye placas de hardware, IDE de programación y una gran comunidad."
    },
    {
      id: 2,
      pregunta: "¿En qué año se creó Arduino?",
      opciones: [
        "1995",
        "2005",
        "2010",
        "2015"
      ],
      respuestaCorrecta: 1,
      explicacion: "Arduino nació en 2005 en el Instituto de Diseño Interactivo de Ivrea, Italia."
    },
    {
      id: 3,
      pregunta: "¿Qué microcontrolador usa el Arduino Uno?",
      opciones: [
        "ESP32",
        "ATmega328P",
        "PIC16F877A",
        "ARM Cortex-M4"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Arduino Uno está basado en el microcontrolador ATmega328P de Microchip (Atmel)."
    },
    {
      id: 4,
      pregunta: "¿Cuántos pines digitales tiene el Arduino Uno?",
      opciones: [
        "8",
        "14",
        "20",
        "54"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Arduino Uno tiene 14 pines digitales (0-13), de los cuales 6 pueden usarse como PWM."
    },
    {
      id: 5,
      pregunta: "¿Cuántos pines analógicos tiene el Arduino Uno?",
      opciones: [
        "4",
        "6",
        "8",
        "16"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Arduino Uno tiene 6 pines de entrada analógica (A0-A5)."
    },
    {
      id: 6,
      pregunta: "¿Qué pines del Arduino Uno soportan PWM?",
      opciones: [
        "0, 1, 2, 3",
        "3, 5, 6, 9, 10, 11",
        "A0, A1, A2",
        "13, 12, 11"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los pines 3, 5, 6, 9, 10 y 11 tienen capacidad PWM (marcados con ~)."
    },
    {
      id: 7,
      pregunta: "¿Qué voltaje de operación tiene el Arduino Uno?",
      opciones: [
        "3.3V",
        "5V",
        "9V",
        "12V"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Arduino Uno opera a 5V en sus pines digitales y analógicos."
    },
    {
      id: 8,
      pregunta: "¿Qué es el Arduino IDE?",
      opciones: [
        "Un tipo de placa",
        "El entorno de desarrollo integrado para programar Arduino",
        "Un sensor",
        "Un motor"
      ],
      respuestaCorrecta: 1,
      explicacion: "Arduino IDE es el software donde se escribe, compila y carga el código en las placas Arduino."
    },
    {
      id: 9,
      pregunta: "¿En qué lenguaje se programa Arduino?",
      opciones: [
        "Python",
        "Java",
        "C/C++ simplificado",
        "JavaScript"
      ],
      respuestaCorrecta: 2,
      explicacion: "Arduino usa una versión simplificada de C/C++ con funciones especiales como setup() y loop()."
    },
    {
      id: 10,
      pregunta: "¿Qué función se ejecuta una sola vez al iniciar Arduino?",
      opciones: [
        "loop()",
        "setup()",
        "main()",
        "init()"
      ],
      respuestaCorrecta: 1,
      explicacion: "setup() se ejecuta una vez al encender o resetear, usada para configuraciones iniciales."
    },
    {
      id: 11,
      pregunta: "¿Qué función se ejecuta repetidamente en Arduino?",
      opciones: [
        "setup()",
        "loop()",
        "run()",
        "execute()"
      ],
      respuestaCorrecta: 1,
      explicacion: "loop() se ejecuta continuamente después de setup(), conteniendo la lógica principal del programa."
    },
    {
      id: 12,
      pregunta: "¿Qué placa Arduino es más pequeña y compacta?",
      opciones: [
        "Arduino Mega",
        "Arduino Uno",
        "Arduino Nano",
        "Arduino Due"
      ],
      respuestaCorrecta: 2,
      explicacion: "El Arduino Nano es una versión miniaturizada del Uno, ideal para proyectos compactos."
    },
    {
      id: 13,
      pregunta: "¿Qué placa Arduino tiene más pines y memoria?",
      opciones: [
        "Arduino Uno",
        "Arduino Nano",
        "Arduino Mega",
        "Arduino Micro"
      ],
      respuestaCorrecta: 2,
      explicacion: "El Arduino Mega tiene 54 pines digitales, 16 analógicos y 256 KB de Flash."
    },
    {
      id: 14,
      pregunta: "¿Qué es un shield de Arduino?",
      opciones: [
        "Un tipo de cable",
        "Una placa que se conecta sobre Arduino para agregar funcionalidad",
        "Un sensor",
        "Un motor"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los shields son placas complementarias que se apilan sobre Arduino para agregar funciones como Ethernet, GPS, etc."
    },
    {
      id: 15,
      pregunta: "¿Qué puerto usa el Arduino Uno para programarse?",
      opciones: [
        "USB tipo C",
        "USB tipo B",
        "Micro USB",
        "Serial DB9"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Arduino Uno original usa USB tipo B para conexión y programación."
    },
    {
      id: 16,
      pregunta: "¿Qué chip convierte USB a serial en el Arduino Uno original?",
      opciones: [
        "ATmega328P",
        "ATmega16U2",
        "CH340",
        "FTDI"
      ],
      respuestaCorrecta: 1,
      explicacion: "El ATmega16U2 actúa como convertidor USB a serial en el Arduino Uno original."
    },
    {
      id: 17,
      pregunta: "¿Qué chip usan los clones chinos de Arduino Uno?",
      opciones: [
        "ATmega16U2",
        "CH340",
        "FT232",
        "CP2102"
      ],
      respuestaCorrecta: 1,
      explicacion: "Los clones económicos suelen usar el chip CH340 como convertidor USB-serial."
    },
    {
      id: 18,
      pregunta: "¿Qué es el botón RESET en Arduino?",
      opciones: [
        "Un botón de encendido",
        "Reinicia el programa desde el inicio",
        "Un botón de pánico",
        "Apaga la placa"
      ],
      respuestaCorrecta: 1,
      explicacion: "El botón RESET reinicia el microcontrolador, ejecutando setup() nuevamente."
    },
    {
      id: 19,
      pregunta: "¿Qué LED está integrado en el pin 13 del Arduino Uno?",
      opciones: [
        "LED de power",
        "LED L (para pruebas)",
        "LED de error",
        "LED de WiFi"
      ],
      respuestaCorrecta: 1,
      explicacion: "El LED L está conectado al pin 13 y es útil para pruebas rápidas sin componentes externos."
    },
    {
      id: 20,
      pregunta: "¿Qué voltaje puede proporcionar el pin 5V del Arduino?",
      opciones: [
        "100 mA",
        "500 mA",
        "Hasta 800 mA desde USB",
        "2 Amperios"
      ],
      respuestaCorrecta: 2,
      explicacion: "El pin 5V puede proporcionar hasta ~800 mA cuando se alimenta por USB, suficiente para muchos componentes."
    },
    {
      id: 21,
      pregunta: "¿Qué es el pin VIN en Arduino?",
      opciones: [
        "Entrada de voltaje externo (7-12V)",
        "Salida de 5V",
        "Pin de tierra",
        "Pin de reset"
      ],
      respuestaCorrecta: 0,
      explicacion: "VIN permite alimentar el Arduino con una fuente externa de 7 a 12 voltios."
    },
    {
      id: 22,
      pregunta: "¿Qué resolución tiene el ADC del Arduino Uno?",
      opciones: [
        "8 bits (0-255)",
        "10 bits (0-1023)",
        "12 bits (0-4095)",
        "16 bits (0-65535)"
      ],
      respuestaCorrecta: 1,
      explicacion: "El ADC del ATmega328P es de 10 bits, retornando valores de 0 a 1023."
    },
    {
      id: 23,
      pregunta: "¿Qué librería se incluye automáticamente en Arduino IDE?",
      opciones: [
        "WiFi.h",
        "Servo.h",
        "Arduino.h (con funciones básicas)",
        "Ethernet.h"
      ],
      respuestaCorrecta: 2,
      explicacion: "Arduino.h se incluye automáticamente y proporciona funciones como pinMode, digitalWrite, etc."
    },
    {
      id: 24,
      pregunta: "¿Qué es el Monitor Serial en Arduino IDE?",
      opciones: [
        "Una pantalla física",
        "Una herramienta para ver datos enviados por Serial.print()",
        "Un tipo de sensor",
        "Un motor"
      ],
      respuestaCorrecta: 1,
      explicacion: "El Monitor Serial muestra datos enviados desde Arduino y permite enviar comandos de vuelta."
    },
    {
      id: 25,
      pregunta: "¿Qué velocidad de baudios es común en Arduino?",
      opciones: [
        "1200",
        "9600",
        "115200",
        "Todas son válidas"
      ],
      respuestaCorrecta: 3,
      explicacion: "9600 es la más común para debugging, pero 115200 se usa para comunicaciones rápidas."
    },
    {
      id: 26,
      pregunta: "¿Qué es un sketch en Arduino?",
      opciones: [
        "Un dibujo",
        "Un programa o código fuente de Arduino",
        "Un tipo de placa",
        "Un sensor"
      ],
      respuestaCorrecta: 1,
      explicacion: "Un sketch es el término usado para referirse al código fuente de un programa Arduino."
    },
    {
      id: 27,
      pregunta: "¿Qué extensión tienen los archivos de sketch de Arduino?",
      opciones: [
        ".py",
        ".java",
        ".ino",
        ".cpp"
      ],
      respuestaCorrecta: 2,
      explicacion: "Los sketches de Arduino tienen extensión .ino (derivado de Arduino)."
    },
    {
      id: 28,
      pregunta: "¿Qué placa Arduino es compatible con WiFi nativo?",
      opciones: [
        "Arduino Uno",
        "Arduino Nano",
        "Arduino MKR WiFi 1010",
        "Arduino Mega"
      ],
      respuestaCorrecta: 2,
      explicacion: "La familia MKR de Arduino incluye modelos con WiFi integrado."
    },
    {
      id: 29,
      pregunta: "¿Qué es Arduino Cloud?",
      opciones: [
        "Un tipo de nube meteorológica",
        "Plataforma IoT de Arduino para conectar dispositivos a internet",
        "Un servicio de almacenamiento",
        "Un tipo de sensor"
      ],
      respuestaCorrecta: 1,
      explicacion: "Arduino Cloud permite conectar placas Arduino a internet para monitoreo y control remoto."
    },
    {
      id: 30,
      pregunta: "¿Por qué Arduino es tan popular en educación y prototipado?",
      opciones: [
        "Es muy caro",
        "Es difícil de usar",
        "Es económico, fácil de aprender y tiene gran comunidad",
        "Solo funciona en Windows"
      ],
      respuestaCorrecta: 2,
      explicacion: "Arduino democratizó la electrónica programable con su facilidad, bajo costo y ecosistema abierto."
    }
  ]
};