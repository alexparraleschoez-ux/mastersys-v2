export const bancoPreguntasEsp005_2do_T3T3 = {
  moduloId: "esp-005",
  nivel: "2do",
  trimestre: 3,
  temaRelacionado: "esp-005-2do-t3-3",
  preguntas: [
    {
      id: 1,
      pregunta: "¿Qué función se ejecuta una sola vez al inicio en Arduino?",
      opciones: ["loop()", "setup()", "main()", "init()"],
      respuestaCorrecta: 1,
      explicacion: "setup() se usa para configuraciones iniciales."
    },
    {
      id: 2,
      pregunta: "¿Qué función se repite infinitamente en Arduino?",
      opciones: ["setup()", "loop()", "run()", "repeat()"],
      respuestaCorrecta: 1,
      explicacion: "loop() contiene la lógica principal del programa."
    },
    {
      id: 3,
      pregunta: "¿Qué tipo de dato se usa para números enteros en Arduino?",
      opciones: ["float", "int", "char", "bool"],
      respuestaCorrecta: 1,
      explicacion: "int almacena números enteros de 16 bits (-32,768 a 32,767)."
    },
    {
      id: 4,
      pregunta: "¿Qué tipo de dato se usa para números con decimales?",
      opciones: ["int", "float", "boolean", "byte"],
      respuestaCorrecta: 1,
      explicacion: "float almacena números de punto flotante (decimales)."
    },
    {
      id: 5,
      pregunta: "¿Qué tipo de dato solo puede ser true o false?",
      opciones: ["int", "char", "boolean", "float"],
      respuestaCorrecta: 2,
      explicacion: "boolean (o bool) almacena valores lógicos."
    },
    {
      id: 6,
      pregunta: "¿Cómo se declara una constante en Arduino?",
      opciones: ["var x = 5;", "const int x = 5;", "constant x = 5;", "int const = 5;"],
      respuestaCorrecta: 1,
      explicacion: "La palabra clave 'const' define un valor que no cambia."
    },
    {
      id: 7,
      pregunta: "¿Qué estructura se usa para tomar decisiones?",
      opciones: ["for", "while", "if", "switch"],
      respuestaCorrecta: 2,
      explicacion: "if evalúa una condición y ejecuta código si es verdadera."
    },
    {
      id: 8,
      pregunta: "¿Qué bucle se usa cuando se conoce la cantidad de repeticiones?",
      opciones: ["while", "do-while", "for", "if"],
      respuestaCorrecta: 2,
      explicacion: "for (int i=0; i<10; i++) es ideal para conteos."
    },
    {
      id: 9,
      pregunta: "¿Qué hace la función delay(1000)?",
      opciones: ["Espera 1000 segundos", "Espera 1000 milisegundos (1 segundo)", "Repite 1000 veces", "Detiene el programa para siempre"],
      respuestaCorrecta: 1,
      explicacion: "delay() pausa la ejecución en milisegundos."
    },
    {
      id: 10,
      pregunta: "¿Cómo se escribe un comentario de una línea en C++?",
      opciones: ["/* comentario */", "// comentario", "# comentario", "-- comentario"],
      respuestaCorrecta: 1,
      explicacion: "// indica un comentario de una línea."
    },
    {
      id: 11,
      pregunta: "¿Qué operador se usa para comparar igualdad?",
      opciones: ["=", "==", "===", "!="],
      respuestaCorrecta: 1,
      explicacion: "== compara valores, = asigna valores."
    },
    {
      id: 12,
      pregunta: "¿Qué significa el operador &&?",
      opciones: ["OR lógico", "AND lógico", "NOT lógico", "XOR lógico"],
      respuestaCorrecta: 1,
      explicacion: "&& devuelve true si ambas condiciones son verdaderas."
    },
    {
      id: 13,
      pregunta: "¿Qué estructura permite múltiples casos basados en una variable?",
      opciones: ["if-else", "for", "switch-case", "while"],
      respuestaCorrecta: 2,
      explicacion: "switch evalúa una variable contra múltiples casos."
    },
    {
      id: 14,
      pregunta: "¿Cómo se define una función que no retorna valor?",
      opciones: ["int miFuncion()", "void miFuncion()", "return miFuncion()", "func miFuncion()"],
      respuestaCorrecta: 1,
      explicacion: "void indica que la función no devuelve ningún dato."
    },
    {
      id: 15,
      pregunta: "¿Qué palabra clave se usa para devolver un valor en una función?",
      opciones: ["break", "continue", "return", "exit"],
      respuestaCorrecta: 2,
      explicacion: "return finaliza la función y envía un valor."
    },
    {
      id: 16,
      pregunta: "¿Qué es una variable global?",
      opciones: ["Declarada dentro de una función", "Declarada fuera de setup() y loop(), accesible en todo el código", "Una constante", "Un tipo de dato"],
      respuestaCorrecta: 1,
      explicacion: "Las variables globales se declaran al inicio del sketch."
    },
    {
      id: 17,
      pregunta: "¿Qué es una variable local?",
      opciones: ["Declarada dentro de una función o bloque", "Accesible en todo el programa", "Una variable de sistema", "Un puntero"],
      respuestaCorrecta: 0,
      explicacion: "Solo existe dentro del bloque donde fue declarada."
    },
    {
      id: 18,
      pregunta: "¿Qué hace el operador++?",
      opciones: ["Resta 1", "Suma 1", "Multiplica por 2", "Divide por 2"],
      respuestaCorrecta: 1,
      explicacion: "i++ es equivalente a i = i + 1."
    },
    {
      id: 19,
      pregunta: "¿Qué estructura se ejecuta al menos una vez antes de verificar la condición?",
      opciones: ["while", "for", "do-while", "if"],
      respuestaCorrecta: 2,
      explicacion: "do { ... } while(condicion); ejecuta el bloque primero."
    },
    {
      id: 20,
      pregunta: "¿Cómo se concatena texto en Serial.print()?",
      opciones: ["Serial.print('A' + 'B')", "Serial.print('A'); Serial.print('B')", "Serial.print('A' & 'B')", "No se puede"],
      respuestaCorrecta: 1,
      explicacion: "Se usan múltiples llamadas o se convierte a String."
    },
    {
      id: 21,
      pregunta: "¿Qué librería se incluye para usar funciones matemáticas como sin() o cos()?",
      opciones: ["<Math.h>", "<Arduino.h>", "Se incluye automáticamente", "<Trig.h>"],
      respuestaCorrecta: 2,
      explicacion: "Arduino.h incluye funciones matemáticas básicas."
    },
    {
      id: 22,
      pregunta: "¿Qué función convierte un número a texto?",
      opciones: ["toString()", "itoa()", "String()", "Todas son válidas en distintos contextos"],
      respuestaCorrecta: 3,
      explicacion: "Se puede usar la clase String o funciones C como itoa()."
    },
    {
      id: 23,
      pregunta: "¿Qué es un array?",
      opciones: ["Una variable simple", "Una colección de variables del mismo tipo", "Una función", "Un bucle"],
      respuestaCorrecta: 1,
      explicacion: "int valores[5] = {1,2,3,4,5};"
    },
    {
      id: 24,
      pregunta: "¿Cómo se accede al primer elemento de un array?",
      opciones: ["array[1]", "array[0]", "array(first)", "array{0}"],
      respuestaCorrecta: 1,
      explicacion: "Los arrays en C++ empiezan en el índice 0."
    },
    {
      id: 25,
      pregunta: "¿Qué hace la función map()?",
      opciones: ["Crea un mapa geográfico", "Reescala un número de un rango a otro", "Asigna memoria", "Dibuja en pantalla"],
      respuestaCorrecta: 1,
      explicacion: "map(valor, 0, 1023, 0, 255) convierte rangos."
    },
    {
      id: 26,
      pregunta: "¿Qué función genera un número aleatorio?",
      opciones: ["random()", "rand()", "aleatorio()", "rng()"],
      respuestaCorrecta: 0,
      explicacion: "random(min, max) genera números pseudoaleatorios."
    },
    {
      id: 27,
      pregunta: "¿Qué es el scope o ámbito de una variable?",
      opciones: ["Su tipo de dato", "La región del código donde es visible", "Su valor máximo", "Su dirección de memoria"],
      respuestaCorrecta: 1,
      explicacion: "Determina dónde se puede usar la variable."
    },
    {
      id: 28,
      pregunta: "¿Qué palabra clave detiene un bucle inmediatamente?",
      opciones: ["stop", "break", "exit", "end"],
      respuestaCorrecta: 1,
      explicacion: "break sale del bucle for, while o switch."
    },
    {
      id: 29,
      pregunta: "¿Qué palabra clave salta a la siguiente iteración de un bucle?",
      opciones: ["skip", "next", "continue", "jump"],
      respuestaCorrecta: 2,
      explicacion: "continue omite el resto del código en la iteración actual."
    },
    {
      id: 30,
      pregunta: "¿Por qué es importante comentar el código?",
      opciones: ["Para que se vea bonito", "Para explicar la lógica y facilitar el mantenimiento", "Para que el compilador lo lea", "No es importante"],
      respuestaCorrecta: 1,
      explicacion: "Los comentarios ayudan a otros (y a ti mismo) a entender el código."
    }
  ]
};