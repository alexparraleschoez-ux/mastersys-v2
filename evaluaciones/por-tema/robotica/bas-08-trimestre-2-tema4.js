export const banco = {
  preguntas: [
    { pregunta: "¿Qué mide el sensor DHT11?", opciones: ["Solo temperatura", "Solo humedad", "Temperatura y humedad", "Presión atmosférica"], respuestaCorrecta: 2 },
    { pregunta: "¿Cuál es el rango de temperatura del DHT11?", opciones: ["-40 a 80°C", "0 a 50°C", "0 a 100°C", "-20 a 60°C"], respuestaCorrecta: 1 },
    { pregunta: "¿Qué librería se usa en Arduino para el DHT11?", opciones: ["Wire.h", "DHT.h", "Servo.h", "LiquidCrystal.h"], respuestaCorrecta: 1 },
    { pregunta: "¿Cada cuánto tiempo se puede leer el DHT11?", opciones: ["Cada 100 ms", "Cada 1 segundo", "Cada 2 segundos", "Cada 10 segundos"], respuestaCorrecta: 2 },
    { pregunta: "¿Qué valor devuelve dht.readTemperature()?", opciones: ["Un entero", "Un float (decimal)", "Un string", "Un booleano"], respuestaCorrecta: 1 }
  ]
};
