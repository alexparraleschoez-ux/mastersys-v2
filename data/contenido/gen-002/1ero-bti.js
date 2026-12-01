/**
 * CONTENIDO: GEN-002 | 1ERO BTI | TRIMESTRE 1
 * Módulo: Pensamiento Computacional y Resolución de Problemas
 * Total: 10 Temas
 */

// ═══════════════════════════════════════════════════════
// TEMA 1: ¿Qué es el Pensamiento Computacional?
// ═══════════════════════════════════════════════════════
const tema1 = {
  id: "gen-002-t1-t1",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "¿Qué es el Pensamiento Computacional?",
  introduccion: `El pensamiento computacional no es solo saber programar; es una habilidad fundamental para resolver problemas de manera eficiente. Consiste en abordar desafíos complejos de una forma que una computadora (o una persona) pueda ejecutar de manera efectiva.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El término 'Pensamiento Computacional' fue popularizado por la Dra. Jeannette Wing en 2006, quien lo definió como una habilidad básica para todos, no solo para los informáticos."
  },
  paraQueSirve: `• Descomponer problemas grandes en partes manejables.
• Identificar patrones para no reinventar la rueda.
• Abstraer la información relevante ignorando detalles innecesarios.
• Diseñar algoritmos paso a paso para cualquier tarea.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "1.1 Los 4 Pilares Fundamentales",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Descomposición:</strong> Dividir un problema complejo en partes más pequeñas y simples.</li>
            <li><strong>Reconocimiento de Patrones:</strong> Identificar similitudes o tendencias en los datos o problemas.</li>
            <li><strong>Abstracción:</strong> Centrarse en la información importante e ignorar los detalles irrelevantes.</li>
            <li><strong>Diseño de Algoritmos:</strong> Crear una serie de pasos ordenados para resolver el problema.</li>
          </ol>`
      },
      {
        titulo: "1.2 Aplicación en la Vida Diaria",
        contenido: `<p>No se necesita una computadora para aplicar esto. Ejemplo: Preparar el desayuno.</p>
          <ul style="padding-left: 1.5rem;">
            <li><em>Descomposición:</em> Preparar café, calentar pan, cortar fruta.</li>
            <li><em>Patrones:</em> Siempre uso la misma taza y el mismo proceso.</li>
            <li><em>Abstracción:</em> No importa el color de la taza, solo que contenga líquido.</li>
            <li><em>Algoritmo:</em> 1. Poner agua. 2. Encender fuego. 3. Servir.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Es una habilidad universal", explicacion: "Aplica a la ciencia, las artes, los negocios y la vida diaria." },
    { titulo: "No depende de la tecnología", explicacion: "Es una forma de pensar, no de usar herramientas." },
    { titulo: "Fomenta la lógica", explicacion: "Obliga a ordenar las ideas de manera secuencial." },
    { titulo: "Promueve la eficiencia", explicacion: "Busca la solución más óptima, no solo cualquier solución." },
    { titulo: "Es aprendible", explicacion: "Cualquier persona puede desarrollarlo con práctica." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Mejora la resolución de problemas", explicacion: "Abordas los desafíos con un método estructurado." },
      { titulo: "Facilita el aprendizaje de programación", explicacion: "Es la base lógica antes de escribir código." },
      { titulo: "Ahorra tiempo y recursos", explicacion: "Los algoritmos eficientes evitan retrabajos." },
      { titulo: "Desarrolla el pensamiento crítico", explicacion: "Te obliga a cuestionar y validar cada paso." }
    ],
    desventajas: [
      { titulo: "Curva de aprendizaje inicial", explicacion: "Al principio, pensar de forma algorítmica puede parecer antinatural." },
      { titulo: "Rigidez en problemas creativos", explicacion: "No todos los problemas humanos tienen una solución paso a paso." },
      { titulo: "Requiere práctica constante", explicacion: "Si no se ejercita, la habilidad se oxida." },
      { titulo: "Puede simplificar demasiado", explicacion: "La abstracción excesiva puede omitir detalles cruciales." }
    ]
  },
  cuadroComparativo: {
    titulo: "Pensamiento Tradicional vs. Computacional",
    columnas: ["Aspecto", "Pensamiento Tradicional", "Pensamiento Computacional"],
    filas: [
      ["Enfoque", "Intuitivo y holístico", "Estructurado y analítico"],
      ["Solución", "A menudo única o improvisada", "Reproducible y escalable"],
      ["Proceso", "Salto directo al resultado", "Descomposición en pasos"],
      ["Detalle", "Considera todo el contexto", "Abstrae lo irrelevante"],
      ["Error", "Se acepta como parte del proceso", "Se depura y corrige sistemáticamente"]
    ]
  },
  videos: [
    { titulo: "¿Qué es el Pensamiento Computacional?", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t1_v1", duracion: "05:30" },
    { titulo: "Los 4 Pilares Explicados", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t1_v2", duracion: "08:15" },
    { titulo: "Pensamiento Computacional sin Computadoras", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t1_v3", duracion: "10:00" },
    { titulo: "Ejemplos Cotidianos de Algoritmos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t1_v4", duracion: "07:45" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 2: Resolución de Problemas Cotidianos con Algoritmos
// ═══════════════════════════════════════════════════════
const tema2 = {
  id: "gen-002-t1-t2",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Resolución de Problemas Cotidianos con Algoritmos",
  introduccion: `Un algoritmo es una secuencia finita de pasos ordenados y no ambiguos para resolver un problema o realizar una tarea. Desde seguir una receta de cocina hasta cambiar una llanta, usamos algoritmos constantemente.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "La palabra 'algoritmo' proviene del nombre del matemático persa del siglo IX, Muhammad ibn Musa al-Jwarizmi, cuyo trabajo sentó las bases del álgebra y los métodos de cálculo paso a paso."
  },
  paraQueSirve: `• Traducir tareas humanas en instrucciones claras.
• Estandarizar procesos para que cualquiera pueda repetirlos.
• Preparar la mente para la lógica de programación.
• Detectar errores o pasos faltantes en un proceso.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "2.1 Características de un Buen Algoritmo",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Finito:</strong> Debe terminar en algún momento.</li>
            <li><strong>Preciso:</strong> Cada paso debe estar claramente definido, sin ambigüedades.</li>
            <li><strong>Ordenado:</strong> Los pasos deben seguir una secuencia lógica.</li>
            <li><strong>Eficiente:</strong> Debe resolver el problema usando la menor cantidad de recursos posibles.</li>
          </ul>`
      },
      {
        titulo: "2.2 Ejemplo Práctico: Algoritmo para Lavarse los Dientes",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li>Inicio.</li>
            <li>Tomar el cepillo de dientes.</li>
            <li>Aplicar pasta dental al cepillo.</li>
            <li>Abrir el grifo y mojar el cepillo.</li>
            <li>Cepillar los dientes durante 2 minutos.</li>
            <li>Enjuagar la boca con agua.</li>
            <li>Lavar el cepillo y guardarlo.</li>
            <li>Fin.</li>
          </ol>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Independiente del lenguaje", explicacion: "Un algoritmo se puede escribir en español, inglés o código." },
    { titulo: "Determinista", explicacion: "Dadas las mismas entradas, siempre produce las mismas salidas." },
    { titulo: "Legible", explicacion: "Debe ser entendido por la persona que lo ejecutará." },
    { titulo: "Modular", explicacion: "Puede dividirse en sub-algoritmos o funciones." },
    { titulo: "Verificable", explicacion: "Se puede probar paso a paso para asegurar que funciona." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Claridad en el proceso", explicacion: "Elimina la confusión sobre qué hacer a continuación." },
      { titulo: "Facilita la delegación", explicacion: "Cualquiera puede seguir las instrucciones." },
      { titulo: "Base para la automatización", explicacion: "Lo que está bien definido por escrito, se puede programar." },
      { titulo: "Mejora la comunicación", explicacion: "Estandariza cómo se explica una tarea." }
    ],
    desventajas: [
      { titulo: "Puede ser rígido", explicacion: "No maneja bien las excepciones no previstas." },
      { titulo: "Consumo de tiempo al diseñar", explicacion: "Escribir el algoritmo toma más tiempo que improvisar." },
      { titulo: "Sobre-ingeniería", explicacion: "A veces se crean algoritmos demasiado complejos para tareas simples." },
      { titulo: "Dependencia del creador", explicacion: "Si el algoritmo tiene un error lógico, todos lo replicarán." }
    ]
  },
  cuadroComparativo: {
    titulo: "Instrucción Ambigua vs. Instrucción Algorítmica",
    columnas: ["Tipo", "Ejemplo", "Resultado"],
    filas: [
      ["Ambigua", "Cocina los huevos", "¿Fritos, revueltos, duros?"],
      ["Algorítmica", "Fríe 2 huevos en aceite a fuego medio por 3 min", "Resultado predecible y exacto"],
      ["Ambigua", "Ve a la tienda", "¿A cuál? ¿A pie o en auto?"],
      ["Algorítmica", "Camina 200m al norte hasta la tienda 'El Sol'", "Ruta clara y destino específico"]
    ]
  },
  videos: [
    { titulo: "¿Qué es un Algoritmo?", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v1", duracion: "06:20" },
    { titulo: "Algoritmos en la Vida Diaria", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v2", duracion: "09:10" },
    { titulo: "Cómo Escribir un Algoritmo", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v3", duracion: "11:30" },
    { titulo: "Historia de la palabra Algoritmo", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v4", duracion: "05:45" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 3: Introducción a los Diagramas de Flujo
// ═══════════════════════════════════════════════════════
const tema3 = {
  id: "gen-002-t1-t3",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Introducción a los Diagramas de Flujo",
  introduccion: `Un diagrama de flujo es la representación gráfica de un algoritmo. Utiliza símbolos estandarizados conectados por flechas para mostrar la secuencia de pasos y la lógica de un proceso, haciéndolo visual y fácil de entender.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Los diagramas de flujo fueron introducidos por Frank Gilbreth en 1921 para mejorar los procesos industriales, mucho antes de que existieran las computadoras."
  },
  paraQueSirve: `• Visualizar la lógica de un proceso de un vistazo.
• Comunicar soluciones a personas no técnicas.
• Detectar cuellos de botella o pasos redundantes.
• Servir como plano antes de escribir código.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "3.1 Simbología Básica",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Óvalo (Terminal):</strong> Indica el Inicio o Fin del algoritmo.</li>
            <li><strong>Rectángulo (Proceso):</strong> Representa una acción, cálculo o asignación.</li>
            <li><strong>Rombo (Decisión):</strong> Plantea una pregunta (Sí/No) que bifurca el flujo.</li>
            <li><strong>Paralelogramo (Entrada/Salida):</strong> Representa la lectura de datos o la impresión de resultados.</li>
            <li><strong>Flechas (Líneas de flujo):</strong> Indican la dirección y el orden de ejecución.</li>
          </ul>`
      },
      {
        titulo: "3.2 Reglas para Dibujar Diagramas de Flujo",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li>Todo diagrama debe tener un único punto de Inicio y uno de Fin.</li>
            <li>Las líneas de flujo deben ir de arriba hacia abajo y de izquierda a derecha.</li>
            <li>Los símbolos deben estar conectados, no flotando.</li>
            <li>El texto dentro de los símbolos debe ser breve y claro.</li>
          </ol>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Universal", explicacion: "La simbología es estándar a nivel mundial (ISO 5807)." },
    { titulo: "Visual", explicacion: "Permite entender la lógica sin leer texto extenso." },
    { titulo: "Jerárquico", explicacion: "Se puede hacer un diagrama general y luego sub-diagramas." },
    { titulo: "Flexible", explicacion: "Se puede adaptar a procesos simples o muy complejos." },
    { titulo: "Herramienta de documentación", explicacion: "Sirve como manual de referencia del proceso." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Comprensión rápida", explicacion: "El cerebro procesa imágenes más rápido que texto." },
      { titulo: "Detección de errores", explicacion: "Es fácil ver bucles infinitos o caminos sin salida." },
      { titulo: "Comunicación efectiva", explicacion: "Sirve como lenguaje común entre desarrolladores y clientes." },
      { titulo: "Facilita el mantenimiento", explicacion: "Modificar un gráfico es más fácil que reescribir código." }
    ],
    desventajas: [
      { titulo: "Puede volverse complejo", explicacion: "Algoritmos muy largos generan diagramas ilegibles." },
      { titulo: "Tiempo de elaboración", explicacion: "Dibujar toma más tiempo que escribir pseudocódigo." },
      { titulo: "Modificaciones tediosas", explicacion: "Cambiar un paso puede requerir redibujar muchas flechas." },
      { titulo: "No es ejecutable", explicacion: "Es solo un dibujo, no se puede compilar ni probar automáticamente." }
    ]
  },
  cuadroComparativo: {
    titulo: "Símbolo vs. Significado",
    columnas: ["Símbolo", "Nombre", "Función Principal"],
    filas: [
      ["Óvalo", "Terminal", "Marcar Inicio o Fin"],
      ["Rectángulo", "Proceso", "Asignaciones o cálculos"],
      ["Rombo", "Decisión", "Evaluar una condición (Verdadero/Falso)"],
      ["Paralelogramo", "Entrada/Salida", "Leer datos o mostrar resultados"],
      ["Círculo", "Conector", "Unir partes del diagrama en la misma página"]
    ]
  },
  videos: [
    { titulo: "Simbología de Diagramas de Flujo", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v1", duracion: "08:00" },
    { titulo: "Cómo hacer un Diagrama de Flujo", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v2", duracion: "12:30" },
    { titulo: "Ejemplos Prácticos de Diagramas", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v3", duracion: "15:00" },
    { titulo: "Herramientas para Diagramar (Lucidchart, Draw.io)", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v4", duracion: "10:15" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 4: Estructuras Secuenciales en Algoritmos
// ═══════════════════════════════════════════════════════
const tema4 = {
  id: "gen-002-t1-t4",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Estructuras Secuenciales en Algoritmos",
  introduccion: `La estructura secuencial es la más básica en programación. Las instrucciones se ejecutan una tras otra, en el mismo orden en que están escritas, sin saltos ni bifurcaciones. Es la base sobre la que se construyen algoritmos más complejos.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Incluso los programas más avanzados de Inteligencia Artificial están compuestos, en su nivel más bajo, por millones de instrucciones secuenciales ejecutadas a velocidades increíbles."
  },
  paraQueSirve: `• Establecer el orden lógico de las operaciones.
• Realizar cálculos matemáticos paso a paso.
• Asignar valores a variables de forma ordenada.
• Comprender el flujo lineal de ejecución de un programa.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "4.1 Características de la Secuencia",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Linealidad:</strong> El paso 2 no puede ejecutarse antes que el paso 1.</li>
            <li><strong>Unicidad de camino:</strong> No hay decisiones (rombos) que desvíen el flujo.</li>
            <li><strong>Previsibilidad:</strong> Siempre se ejecutan todas las instrucciones.</li>
          </ul>`
      },
      {
        titulo: "4.2 Ejemplo: Calcular el Área de un Rectángulo",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li>Inicio.</li>
            <li>Leer el valor de la base (B).</li>
            <li>Leer el valor de la altura (H).</li>
            <li>Calcular el área: A = B * H.</li>
            <li>Mostrar el valor de A.</li>
            <li>Fin.</li>
          </ol>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Simplicidad", explicacion: "Es la estructura más fácil de entender y diseñar." },
    { titulo: "Determinismo", explicacion: "El resultado es siempre el mismo para las mismas entradas." },
    { titulo: "Base de todo", explicacion: "Todas las demás estructuras contienen bloques secuenciales." },
    { titulo: "Sin condiciones", explicacion: "No evalúa verdadero o falso, solo ejecuta." },
    { titulo: "Fácil de depurar", explicacion: "Si falla, el error está en una línea específica y visible." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Fácil de programar", explicacion: "No requiere lógica condicional compleja." },
      { titulo: "Rápida ejecución", explicacion: "La computadora la procesa de manera muy eficiente." },
      { titulo: "Ideal para procesos lineales", explicacion: "Perfecta para tareas como llenar un formulario." },
      { titulo: "Legibilidad", explicacion: "Cualquier persona puede seguir el flujo de arriba a abajo." }
    ],
    desventajas: [
      { titulo: "Poca flexibilidad", explicacion: "No puede tomar decisiones ni adaptarse a diferentes escenarios." },
      { titulo: "No maneja repeticiones", explicacion: "Para repetir una acción, hay que escribir el código varias veces." },
      { titulo: "Limitada para problemas reales", explicacion: "Pocos problemas del mundo real son puramente lineales." },
      { titulo: "Código redundante", explicacion: "Puede llevar a repetir las mismas instrucciones innecesariamente." }
    ]
  },
  cuadroComparativo: {
    titulo: "Secuencia vs. Estructuras Complejas",
    columnas: ["Característica", "Estructura Secuencial", "Estructuras de Control (Selección/Repetición)"],
    filas: [
      ["Flujo", "Lineal, de arriba a abajo", "Puede saltar, bifurcarse o repetir"],
      ["Toma de decisiones", "No", "Sí"],
      ["Complejidad", "Baja", "Media a Alta"],
      ["Uso típico", "Cálculos simples, asignaciones", "Validaciones, bucles, menús"]
    ]
  },
  videos: [
    { titulo: "Estructura Secuencial Explicada", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t4_v1", duracion: "07:15" },
    { titulo: "Ejemplos de Algoritmos Secuenciales", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t4_v2", duracion: "10:30" },
    { titulo: "Diagrama de Flujo Secuencial", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t4_v3", duracion: "09:00" },
    { titulo: "Primeros pasos en PSeInt (Secuencial)", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t4_v4", duracion: "12:45" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 5: Estructuras de Selección (Si-Entonces)
// ═══════════════════════════════════════════════════════
const tema5 = {
  id: "gen-002-t1-t5",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Estructuras de Selección (Si-Entonces / If-Else)",
  introduccion: `Las estructuras de selección permiten que un algoritmo tome decisiones. Evalúan una condición (que puede ser verdadera o falsa) y ejecutan un bloque de instrucciones u otro dependiendo del resultado.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "La estructura 'Si-Entonces' (If-Else) es tan fundamental que existe en prácticamente todos los lenguajes de programación, desde Python y Java hasta el código máquina de los procesadores."
  },
  paraQueSirve: `• Validar datos ingresados por el usuario.
• Ejecutar acciones diferentes según el estado del sistema.
• Controlar el flujo lógico de un programa.
• Resolver problemas que tienen múltiples escenarios.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "5.1 Tipos de Estructuras de Selección",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Simple (Si-Entonces):</strong> Si la condición es verdadera, ejecuta una acción. Si es falsa, no hace nada y continúa.</li>
            <li><strong>Doble (Si-Entonces-Sino):</strong> Si es verdadera, ejecuta un bloque. Si es falsa, ejecuta un bloque alternativo.</li>
            <li><strong>Múltiple (Según/Case):</strong> Evalúa una variable contra varios valores posibles y ejecuta el bloque correspondiente.</li>
          </ul>`
      },
      {
        titulo: "5.2 Ejemplo: Verificar si un alumno aprobó",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li>Inicio.</li>
            <li>Leer la nota del alumno.</li>
            <li>Si nota >= 7 Entonces</li>
            <li>&nbsp;&nbsp;&nbsp;&nbsp;Mostrar "Aprobado".</li>
            <li>Sino</li>
            <li>&nbsp;&nbsp;&nbsp;&nbsp;Mostrar "Reprobado".</li>
            <li>Fin Si.</li>
            <li>Fin.</li>
          </ol>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Evalúa condiciones booleanas", explicacion: "Siempre resulta en Verdadero (True) o Falso (False)." },
    { titulo: "Bifurca el flujo", explicacion: "Crea caminos alternativos en el diagrama de flujo (rombo)." },
    { titulo: "Anidable", explicacion: "Se puede poner un 'Si' dentro de otro 'Si' (anidación)." },
    { titulo: "Esencial para la inteligencia", explicacion: "Permite que el programa 'reaccione' a diferentes situaciones." },
    { titulo: "Uso de operadores relacionales", explicacion: "Utiliza >, <, >=, <=, ==, != para comparar valores." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Flexibilidad", explicacion: "El programa puede adaptarse a diferentes entradas." },
      { titulo: "Control de errores", explicacion: "Permite validar datos antes de procesarlos." },
      { titulo: "Lógica cercana al humano", explicacion: "Pensamos en términos de 'si pasa esto, hago aquello'." },
      { titulo: "Eficiencia", explicacion: "Evita ejecutar código innecesario si la condición no se cumple." }
    ],
    desventajas: [
      { titulo: "Complejidad creciente", explicacion: "Demasiados 'Si' anidados crean código 'espagueti' difícil de leer." },
      { titulo: "Errores lógicos", explicacion: "Olvidar un caso (como el 'Sino') puede causar comportamientos inesperados." },
      { titulo: "Difícil de probar", explicacion: "Hay que probar todas las ramas (verdadero y falso) para asegurar que funciona." },
      { titulo: "Rendimiento", explicacion: "Evaluar muchas condiciones consecutivas puede ser lento (se mejora con 'Case')." }
    ]
  },
  cuadroComparativo: {
    titulo: "Tipos de Selección",
    columnas: ["Tipo", "Cuándo usarlo", "Ejemplo en PSeInt"],
    filas: [
      ["Simple", "Solo hay acción si se cumple la condición", "Si x>0 Entonces ... FinSi"],
      ["Doble", "Hay una acción para verdadero y otra para falso", "Si x>0 Entonces ... Sino ... FinSi"],
      ["Múltiple", "Hay muchas opciones basadas en un mismo valor", "Segun x Hacer 1: ... 2: ... FinSegun"]
    ]
  },
  videos: [
    { titulo: "Estructura Si-Entonces Explicada", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t5_v1", duracion: "08:30" },
    { titulo: "Ejemplos de Si-Entonces-Sino", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t5_v2", duracion: "11:15" },
    { titulo: "Estructura Según (Case) en PSeInt", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t5_v3", duracion: "09:45" },
    { titulo: "Diagramas de Flujo con Decisiones", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t5_v4", duracion: "10:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 6: Estructuras de Repetición (Bucles)
// ═══════════════════════════════════════════════════════
const tema6 = {
  id: "gen-002-t1-t6",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Estructuras de Repetición (Mientras, Para)",
  introduccion: `Las estructuras de repetición, o bucles, permiten ejecutar un bloque de código múltiples veces mientras se cumpla una condición o hasta alcanzar un número determinado de iteraciones. Son esenciales para automatizar tareas repetitivas.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Un bucle mal diseñado puede crear un 'bucle infinito', haciendo que el programa se congele. El primer bug registrado (la polilla de Grace Hopper) no fue un bucle infinito, pero los bucles infinitos siguen siendo una de las causas más comunes de fallos en software."
  },
  paraQueSirve: `• Procesar listas o conjuntos de datos (como las notas de 30 alumnos).
• Repetir un menú de opciones hasta que el usuario decida salir.
• Realizar cálculos iterativos (como sumar números del 1 al 100).
• Evitar escribir el mismo código decenas de veces.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "6.1 Tipos de Bucles",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Mientras (While):</strong> Repite mientras una condición sea verdadera. Evalúa la condición antes de ejecutar (puede no ejecutarse nunca).</li>
            <li><strong>Repetir-Hasta Que (Do-While):</strong> Ejecuta el bloque al menos una vez y luego evalúa la condición para decidir si repite.</li>
            <li><strong>Para (For):</strong> Repite un número específico y conocido de veces, usando una variable contador.</li>
          </ul>`
      },
      {
        titulo: "6.2 Ejemplo: Imprimir números del 1 al 5 (Para)",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li>Inicio.</li>
            <li>Para i = 1 Hasta 5 Hacer</li>
            <li>&nbsp;&nbsp;&nbsp;&nbsp;Mostrar i.</li>
            <li>Fin Para.</li>
            <li>Fin.</li>
          </ol>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Variable de control", explicacion: "Usan una variable (contador o bandera) para decidir cuándo detenerse." },
    { titulo: "Condición de salida", explicacion: "Debe haber una forma clara de que el bucle termine." },
    { titulo: "Iteración", explicacion: "Cada ejecución del bloque se llama una iteración." },
    { titulo: "Acumuladores y contadores", explicacion: "Suelen usarse juntos para sumar valores o contar repeticiones." },
    { titulo: "Peligro de bucle infinito", explicacion: "Si la condición nunca se vuelve falsa, el programa no termina." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Ahorro de código", explicacion: "5 líneas pueden reemplazar a 100 líneas repetidas." },
      { titulo: "Escalabilidad", explicacion: "El mismo bucle sirve para 10 o para 10,000 elementos." },
      { titulo: "Automatización", explicacion: "Ideal para procesar archivos, bases de datos o listas." },
      { titulo: "Eficiencia", explicacion: "El procesador está optimizado para ejecutar bucles rápidamente." }
    ],
    desventajas: [
      { titulo: "Riesgo de bucles infinitos", explicacion: "Un error en la condición puede colgar el programa." },
      { titulo: "Complejidad de depuración", explicacion: "Es más difícil rastrear errores dentro de múltiples iteraciones." },
      { titulo: "Consumo de recursos", explicacion: "Bucles muy grandes o anidados pueden ralentizar el sistema." },
      { titulo: "Curva de aprendizaje", explicacion: "Entender la lógica del contador y la condición requiere práctica." }
    ]
  },
  cuadroComparativo: {
    titulo: "Mientras vs. Para",
    columnas: ["Característica", "Mientras (While)", "Para (For)"],
    filas: [
      ["Uso ideal", "Cuando no se sabe cuántas veces se repetirá", "Cuando se sabe exactamente cuántas veces"],
      ["Evaluación", "Al inicio de cada iteración", "Al inicio, controlando el contador automáticamente"],
      ["Variable de control", "Debe actualizarse manualmente dentro del bloque", "Se actualiza automáticamente"],
      ["Riesgo de infinito", "Alto (si se olvida actualizar la variable)", "Bajo (el límite está definido)"],
      ["Ejemplo", "Mientras usuario no escriba 'salir'", "Para i=1 hasta 10"]
    ]
  },
  videos: [
    { titulo: "Bucle Mientras (While) Explicado", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t6_v1", duracion: "09:00" },
    { titulo: "Bucle Para (For) en PSeInt", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t6_v2", duracion: "10:30" },
    { titulo: "¿Cómo evitar Bucles Infinitos?", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t6_v3", duracion: "07:15" },
    { titulo: "Ejercicios Resueltos de Repetición", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t6_v4", duracion: "15:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 7: Introducción al Pseudocódigo (PSeInt)
// ═══════════════════════════════════════════════════════
const tema7 = {
  id: "gen-002-t1-t7",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Introducción al Pseudocódigo y PSeInt",
  introduccion: `El pseudocódigo es una forma de escribir algoritmos usando un lenguaje intermedio entre el lenguaje humano y un lenguaje de programación. PSeInt es la herramienta educativa más popular en Latinoamérica para practicar pseudocódigo en español.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "PSeInt fue creado por el profesor argentino Pablo Novara en 2010 específicamente para ayudar a estudiantes de habla hispana a aprender lógica de programación sin la barrera del inglés."
  },
  paraQueSirve: `• Practicar lógica de programación sin preocuparse por la sintaxis estricta de un lenguaje real.
• Probar y depurar algoritmos de forma interactiva.
• Generar diagramas de flujo automáticamente a partir del código.
• Transicionar suavemente hacia lenguajes como Python, Java o C++.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "7.1 ¿Qué es el Pseudocódigo?",
        contenido: `<p>Es una descripción de alto nivel de un algoritmo, usando convenciones estructurales de un lenguaje de programación, pero diseñado para ser leído por humanos.</p>
          <ul style="padding-left: 1.5rem;">
            <li>No es ejecutable por una computadora real (sin un intérprete como PSeInt).</li>
            <li>No tiene reglas de sintaxis rígidas (puntos y comas, llaves).</li>
            <li>Se enfoca en la lógica, no en la gramática del código.</li>
          </ul>`
      },
      {
        titulo: "7.2 Estructura Básica en PSeInt",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px; font-family:monospace;">
Proceso MiPrimerAlgoritmo
    // Esto es un comentario
    Definir nombre Como Caracter;
    Escribir "Hola, ¿cuál es tu nombre?";
    Leer nombre;
    Escribir "Hola, ", nombre, ". ¡Bienvenido a PSeInt!";
FinProceso</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Legibilidad", explicacion: "Se lee casi como un texto en español." },
    { titulo: "Flexibilidad", explicacion: "PSeInt permite modo flexible (ignora mayúsculas y acentos)." },
    { titulo: "Interactividad", explicacion: "Permite ejecutar el algoritmo y ver los resultados al instante." },
    { titulo: "Didáctico", explicacion: "Muestra errores en español con explicaciones claras." },
    { titulo: "Exportable", explicacion: "Puede exportar el código a Python, Java, C++, etc." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Elimina la barrera del inglés", explicacion: "Comandos como 'Escribir' y 'Leer' son intuitivos." },
      { titulo: "Enfoque en la lógica", explicacion: "El estudiante no se frustra por olvidar un punto y coma." },
      { titulo: "Generación de diagramas", explicacion: "Crea el diagrama de flujo visual mientras escribes." },
      { titulo: "Gratuito y ligero", explicacion: "No requiere instalación compleja ni una computadora potente." }
    ],
    desventajas: [
      { titulo: "No es un lenguaje profesional", explicacion: "Ninguna empresa usa pseudocódigo en producción." },
      { titulo: "Puede crear malos hábitos", explicacion: "El modo 'flexible' de PSeInt no enseña la rigurosidad de la sintaxis real." },
      { titulo: "Limitado en funcionalidades", explicacion: "No permite crear interfaces gráficas o conectar a bases de datos reales." },
      { titulo: "Transición necesaria", explicacion: "El estudiante eventualmente debe dejar PSeInt y aprender un lenguaje real." }
    ]
  },
  cuadroComparativo: {
    titulo: "Pseudocódigo vs. Lenguaje de Programación (Python)",
    columnas: ["Aspecto", "Pseudocódigo (PSeInt)", "Python"],
    filas: [
      ["Idioma", "Español", "Inglés"],
      ["Sintaxis", "Flexible / Permisiva", "Estricta (indentación)"],
      ["Ejecución", "Solo en PSeInt", "En cualquier intérprete de Python"],
      ["Uso", "Educativo / Aprendizaje", "Profesional / Producción"],
      ["Declaración de variables", "Opcional (Definir x Como Entero)", "Dinámica (x = 5)"]
    ]
  },
  videos: [
    { titulo: "Descarga e Instalación de PSeInt", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t7_v1", duracion: "06:00" },
    { titulo: "Tu Primer Programa en PSeInt", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t7_v2", duracion: "10:15" },
    { titulo: "Configuración del Perfil Flexible vs Estricto", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t7_v3", duracion: "08:30" },
    { titulo: "Cómo Generar Diagramas en PSeInt", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t7_v4", duracion: "07:45" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 8: Variables y Tipos de Datos
// ═══════════════════════════════════════════════════════
const tema8 = {
  id: "gen-002-t1-t8",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Variables y Tipos de Datos",
  introduccion: `Una variable es un espacio en la memoria de la computadora destinado a almacenar un dato que puede cambiar durante la ejecución de un programa. Cada variable tiene un nombre, un tipo de dato y un valor.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El nombre 'variable' viene de que su valor puede 'variar'. En contraste, una 'constante' es un espacio de memoria cuyo valor se asigna una vez y nunca cambia (como el valor de Pi = 3.1416)."
  },
  paraQueSirve: `• Almacenar información temporalmente mientras el programa se ejecuta.
• Clasificar los datos para que la computadora sepa cómo operar con ellos.
• Evitar errores de tipo (como intentar sumar un texto con un número).
• Hacer el código reutilizable y dinámico.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "8.1 Tipos de Datos Básicos",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Entero (Int):</strong> Números sin decimales (ej: 5, -10, 2024).</li>
            <li><strong>Real (Float/Double):</strong> Números con decimales (ej: 3.14, -0.5, 9.99).</li>
            <li><strong>Carácter (Char/String):</strong> Texto o letras, siempre entre comillas (ej: "Hola", "A", "123").</li>
            <li><strong>Lógico (Boolean):</strong> Solo puede tener dos valores: Verdadero (True) o Falso (False).</li>
          </ul>`
      },
      {
        titulo: "8.2 Reglas para Nombrar Variables",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li>Debe comenzar con una letra o guion bajo (_), nunca con un número.</li>
            <li>No puede contener espacios ni caracteres especiales (ñ, tildes, @, #).</li>
            <li>No puede ser una palabra reservada del lenguaje (ej: 'Si', 'Mientras', 'Proceso').</li>
            <li>Debe ser descriptiva (ej: 'edadAlumno' es mejor que 'x').</li>
          </ol>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Memoria asignada", explicacion: "Cada tipo de dato ocupa una cantidad específica de bytes en la RAM." },
    { titulo: "Tipado estático vs dinámico", explicacion: "Algunos lenguajes exigen declarar el tipo (PSeInt estricto), otros lo inferen (Python)." },
    { titulo: "Ámbito (Scope)", explicacion: "Una variable puede ser local (solo dentro de un bloque) o global." },
    { titulo: "Asignación", explicacion: "Se usa el operador '=' para guardar un valor en la variable (ej: x = 5)." },
    { titulo: "Mutabilidad", explicacion: "El valor de una variable puede ser sobrescrito en cualquier momento." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Organización", explicacion: "Mantener los datos clasificados evita caos en el programa." },
      { titulo: "Prevención de errores", explicacion: "El sistema bloquea operaciones ilógicas (ej: Hola  5)." },
      { titulo: "Optimización de memoria", explicacion: "Un entero ocupa menos espacio que un número real de doble precisión." },
      { titulo: "Legibilidad", explicacion: "Nombres descriptivos hacen que el código se documente a sí mismo." }
    ],
    desventajas: [
      { titulo: "Rigidez", explicacion: "En lenguajes de tipado estático, cambiar el tipo de una variable genera error." },
      { titulo: "Consumo de memoria", explicacion: "Declarar variables que no se usan desperdicia recursos." },
      { titulo: "Conversión de tipos", explicacion: "A veces es necesario convertir (castear) datos, lo que añade complejidad." },
      { titulo: "Curva de aprendizaje", explicacion: "Entender la diferencia entre 5 (texto) y 5 (número) confunde a principiantes." }
    ]
  },
  cuadroComparativo: {
    titulo: "Ejemplos de Tipos de Datos",
    columnas: ["Tipo de Dato", "Ejemplo Válido", "Ejemplo Inválido", "Operaciones Típicas"],
    filas: [
      ["Entero", "25", "25.5", "Suma, Resta, Multiplicación"],
      ["Real", "3.1416", "Hola", "División, Raíz cuadrada"],
      ["Cadena (Texto)", "\"Calle 10\"", "Calle 10 (sin comillas)", "Concatenación (+)"],
      ["Lógico", "Verdadero", "Verdad", "AND, OR, NOT"]
    ]
  },
  videos: [
    { titulo: "Variables y Tipos de Datos Explicados", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t8_v1", duracion: "09:30" },
    { titulo: "¿Qué es una Variable en Programación?", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t8_v2", duracion: "07:15" },
    { titulo: "Errores Comunes con Tipos de Datos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t8_v3", duracion: "08:45" },
    { titulo: "Declaración de Variables en PSeInt", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t8_v4", duracion: "10:00" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 9: Operadores (Aritméticos, Relacionales, Lógicos)
// ═══════════════════════════════════════════════════════
const tema9 = {
  id: "gen-002-t1-t9",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Operadores: Aritméticos, Relacionales y Lógicos",
  introduccion: `Los operadores son símbolos especiales que le indican a la computadora que realice una operación específica sobre uno o más operandos (variables o valores). Son los verbos del lenguaje de programación.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El operador módulo (MOD o %) que calcula el residuo de una división es una de las herramientas más poderosas en programación, usado para todo, desde determinar si un número es par, hasta generar números aleatorios."
  },
  paraQueSirve: `• Realizar cálculos matemáticos (aritméticos).
• Comparar valores para tomar decisiones (relacionales).
• Combinar múltiples condiciones en una sola expresión (lógicos).
• Construir la lógica compleja de cualquier algoritmo.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "9.1 Operadores Aritméticos",
        contenido: `<p>Realizan operaciones matemáticas básicas.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>+</strong> (Suma), <strong>-</strong> (Resta), <strong>*</strong> (Multiplicación), <strong>/</strong> (División).</li>
            <li><strong>MOD o %</strong> (Módulo/Residuo): Ej. 10 MOD 3 = 1.</li>
            <li><strong>^</strong> (Potenciación): Ej. 2 ^ 3 = 8.</li>
          </ul>`
      },
      {
        titulo: "9.2 Operadores Relacionales",
        contenido: `<p>Comparan dos valores y devuelven un valor Lógico (Verdadero o Falso).</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>></strong> (Mayor que), <strong><</strong> (Menor que).</li>
            <li><strong>>=</strong> (Mayor o igual que), <strong><=</strong> (Menor o igual que).</li>
            <li><strong>==</strong> (Igual a), <strong>!=</strong> o <strong><></strong> (Diferente de).</li>
          </ul>`
      },
      {
        titulo: "9.3 Operadores Lógicos",
        contenido: `<p>Combinan expresiones relacionales.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Y (AND):</strong> Verdadero solo si AMBAS condiciones son verdaderas.</li>
            <li><strong>O (OR):</strong> Verdadero si AL MENOS UNA condición es verdadera.</li>
            <li><strong>NO (NOT):</strong> Invierte el valor de verdad (Verdadero pasa a Falso).</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Precedencia", explicacion: "Tienen un orden de evaluación: Paréntesis > Potencia > Mult/Div > Suma/Resta > Relacionales > Lógicos." },
    { titulo: "Aridad", explicacion: "Pueden ser unarios (un operando, como NOT) o binarios (dos operandos, como +)." },
    { titulo: "Asociatividad", explicacion: "Define el orden cuando hay operadores del mismo nivel (generalmente de izquierda a derecha)." },
    { titulo: "Sobrecarga", explicacion: "En algunos lenguajes, el operador '+' suma números pero también concatena textos." },
    { titulo: "Cortocircuito", explicacion: "En lógica 'Y', si la primera condición es falsa, no evalúa la segunda (ahorra tiempo)." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Expresividad", explicacion: "Permiten escribir condiciones complejas de forma concisa." },
      { titulo: "Eficiencia", explicacion: "Las operaciones a nivel de hardware son extremadamente rápidas." },
      { titulo: "Versatilidad", explicacion: "Con solo 3 operadores lógicos se puede construir cualquier condición." },
      { titulo: "Claridad", explicacion: "La precedencia estandarizada hace que el código sea predecible." }
    ],
    desventajas: [
      { titulo: "Errores de precedencia", explicacion: "Olvidar paréntesis puede cambiar completamente el resultado (ej: 2 + 3 * 4 = 14, no 20)." },
      { titulo: "Confusión entre = y ==", explicacion: "Asignar (=) en lugar de comparar (==) es un error muy común en principiantes." },
      { titulo: "Complejidad de lectura", explicacion: "Expresiones lógicas muy largas son difíciles de entender sin paréntesis." },
      { titulo: "Errores de punto flotante", explicacion: "Comparar números reales con '==' puede fallar por redondeo (ej: 0.1 + 0.2 != 0.3)." }
    ]
  },
  cuadroComparativo: {
    titulo: "Tablas de Verdad Básicas",
    columnas: ["A", "B", "A Y B (AND)", "A O B (OR)", "NO A (NOT)"],
    filas: [
      ["V", "V", "V", "V", "F"],
      ["V", "F", "F", "V", "F"],
      ["F", "V", "F", "V", "V"],
      ["F", "F", "F", "F", "V"]
    ]
  },
  videos: [
    { titulo: "Operadores en Programación Explicados", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t9_v1", duracion: "11:00" },
    { titulo: "Operador Módulo (MOD) y sus Trucos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t9_v2", duracion: "08:30" },
    { titulo: "Tablas de Verdad: AND, OR, NOT", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t9_v3", duracion: "09:15" },
    { titulo: "Precedencia de Operadores en PSeInt", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t9_v4", duracion: "07:45" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 10: Pruebas de Escritorio y Depuración Básica
// ═══════════════════════════════════════════════════════
const tema10 = {
  id: "gen-002-t1-t10",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Pruebas de Escritorio y Depuración Básica",
  introduccion: `Una vez diseñado un algoritmo, no se puede asumir que funciona perfectamente. La prueba de escritorio es una técnica manual para simular la ejecución del algoritmo paso a paso, verificando que los valores de las variables cambien como se espera antes de llevarlo a la computadora.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Ada Lovelace, considerada la primera programadora de la historia, realizó la primera 'prueba de escritorio' en 1843, trazando manualmente cómo la Máquina Analítica de Babbage calcularía los números de Bernoulli."
  },
  paraQueSirve: `• Detectar errores lógicos antes de escribir código.
• Entender profundamente cómo fluyen los datos en el algoritmo.
• Ahorrar tiempo de depuración en la computadora.
• Desarrollar la capacidad de rastrear el estado del programa.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "10.1 ¿Cómo hacer una Prueba de Escritorio?",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li>Dibuja una tabla con una columna para cada variable del algoritmo y una para la 'Salida'.</li>
            <li>Asigna valores de prueba a las variables de entrada.</li>
            <li>Sigue el algoritmo línea por línea.</li>
            <li>Cada vez que una variable cambie de valor, anota el nuevo valor en la fila correspondiente.</li>
            <li>Verifica si la 'Salida' final coincide con el resultado esperado.</li>
          </ol>`
      },
      {
        titulo: "10.2 Tipos de Errores en Programación",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Errores de Sintaxis:</strong> El programa no entiende la instrucción (ej: olvidar un punto y coma). La computadora los detecta al intentar ejecutar.</li>
            <li><strong>Errores de Ejecución:</strong> El programa se detiene abruptamente durante la ejecución (ej: dividir por cero).</li>
            <li><strong>Errores Lógicos:</strong> El programa se ejecuta y termina, pero da un resultado incorrecto. Son los más difíciles de encontrar y para eso sirve la prueba de escritorio.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Manual", explicacion: "Se hace con papel y lápiz, sin computadora." },
    { titulo: "Sistemática", explicacion: "Sigue el flujo del algoritmo sin saltarse ningún paso." },
    { titulo: "Preventiva", explicacion: "Atrapa errores en la fase de diseño, cuando son más baratos de corregir." },
    { titulo: "Educativa", explicacion: "Es la mejor forma de que un principiante entienda cómo 'piensa' la computadora." },
    { titulo: "Complementaria", explicacion: "No reemplaza las pruebas en la computadora, las prepara." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Detección temprana", explicacion: "Encuentra errores antes de invertir tiempo en programar." },
      { titulo: "No requiere software", explicacion: "Se puede hacer en cualquier lugar con un lápiz." },
      { titulo: "Fortalece la lógica", explicacion: "Obliga a entender cada asignación y condición." },
      { titulo: "Documentación", explicacion: "La tabla de prueba sirve como evidencia del funcionamiento." }
    ],
    desventajas: [
      { titulo: "Consumo de tiempo", explicacion: "Hacerlo para algoritmos muy largos es tedioso." },
      { titulo: "Error humano", explicacion: "La persona que hace la prueba puede cometer un error de cálculo." },
      { titulo: "Cobertura limitada", explicacion: "Es imposible probar todas las combinaciones de entrada manualmente." },
      { titulo: "No detecta errores de sintaxis", explicacion: "Solo sirve para la lógica, no para la gramática del lenguaje." }
    ]
  },
  cuadroComparativo: {
    titulo: "Tipos de Errores",
    columnas: ["Tipo de Error", "Cuándo se detecta", "Ejemplo"],
    filas: [
      ["Sintaxis", "Al compilar/ejecutar", "Escrivir en lugar de Escribir"],
      ["Ejecución", "Durante la ejecución", "Dividir una variable por cero"],
      ["Lógico", "Al verificar el resultado", "Sumar en lugar de multiplicar"]
    ]
  },
  videos: [
    { titulo: "Cómo hacer una Prueba de Escritorio", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t10_v1", duracion: "12:00" },
    { titulo: "Tabla de Variables Paso a Paso", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t10_v2", duracion: "10:30" },
    { titulo: "Errores de Sintaxis vs Lógicos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t10_v3", duracion: "08:15" },
    { titulo: "Depuración (Debugging) para Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t10_v4", duracion: "14:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// ✅ EXPORTAR TODOS LOS TEMAS DEL TRIMESTRE 1
// ═══════════════════════════════════════════════════════
export const temasGen002_1ero_T1 = [
  tema1, tema2, tema3, tema4, tema5,
  tema6, tema7, tema8, tema9, tema10
];