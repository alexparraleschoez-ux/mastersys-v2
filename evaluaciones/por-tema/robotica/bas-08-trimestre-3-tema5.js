export const banco = {
  preguntas: [
    { pregunta: "¿Qué sensor usa el robot esquivador?", opciones: ["DHT11", "PIR", "HC-SR04 (ultrasónico)", "LDR"], respuestaCorrecta: 2 },
    { pregunta: "¿Qué componente controla los 2 motores DC?", opciones: ["Arduino directamente", "Driver L298N", "Sensor PIR", "Resistencia"], respuestaCorrecta: 1 },
    { pregunta: "¿Cuántos pines de control necesita el L298N para 2 motores?", opciones: ["2", "4", "6", "8"], respuestaCorrecta: 1 },
    { pregunta: "¿Qué hace el robot cuando detecta un obstáculo a menos de 30 cm?", opciones: ["Se detiene permanentemente", "Gira hacia el lado con más espacio", "Retrocede 1 metro", "Se apaga"], respuestaCorrecta: 1 },
    { pregunta: "¿Qué tipo de batería es recomendable para el robot?", opciones: ["Pila AA", "Pila de 9V", "LiPo 7.4V", "Batería de celular"], respuestaCorrecta: 2 }
  ]
};
