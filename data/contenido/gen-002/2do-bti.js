/**
 * CONTENIDO: GEN-002 | 1ERO BTI | TRIMESTRE 2
 * Módulo: Pensamiento Computacional y Resolución de Problemas
 * Total: 10 Temas - Programación Estructurada
 */

// ═══════════════════════════════════════════════════════
// TEMA 1: Funciones y Procedimientos
// ═══════════════════════════════════════════════════════
const tema1 = {
  id: "gen-002-t2-t1",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Funciones y Procedimientos: Modularidad en Algoritmos",
  introduccion: `Las funciones y procedimientos permiten dividir un programa grande en bloques pequeños, reutilizables y fáciles de mantener. Es el principio fundamental de la programación modular.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El concepto de 'subrutina' fue introducido por Grace Hopper en 1944. Ella también popularizó el término 'debugging' cuando encontró una polilla en un relay."
  },
  paraQueSirve: `• Evitar repetir código (principio DRY: Don't Repeat Yourself)
• Organizar programas complejos en partes manejables
• Facilitar el trabajo en equipo
• Reutilizar código en diferentes proyectos`,
  desarrollo: {
    subtemas: [
      {
        titulo: "1.1 ¿Qué es una Función?",
        contenido: `<p>Una función es un bloque de código que:</p>
          <ul style="padding-left: 1.5rem;">
            <li>Tiene un nombre único</li>
            <li>Recibe parámetros de entrada (opcional)</li>
            <li>Realiza una tarea específica</li>
            <li>Retorna un valor de salida</li>
          </ul>`
      },
      {
        titulo: "1.2 ¿Qué es un Procedimiento?",
        contenido: `<p>Similar a una función, pero <strong>NO retorna valor</strong>. Solo ejecuta acciones.</p>
          <ul style="padding-left: 1.5rem;">
            <li>Ejemplo: <code>mostrarMensaje("Hola")</code></li>
            <li>Ejemplo: <code>limpiarPantalla()</code></li>
          </ul>`
      },
      {
        titulo: "1.3 Ejemplo en Pseudocódigo",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
Proceso CalcularPromedio
    Definir nota1, nota2, promedio Como Real;
    Escribir "Ingrese nota 1:";
    Leer nota1;
    Escribir "Ingrese nota 2:";
    Leer nota2;
    promedio <- (nota1 + nota2) / 2;
    Escribir "El promedio es: ", promedio;
FinProceso</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Reutilizables", explicacion: "Se pueden llamar múltiples veces desde diferentes partes del programa." },
    { titulo: "Independientes", explicacion: "Cada función tiene su propio ámbito de variables." },
    { titulo: "Con parámetros", explicacion: "Reciben datos de entrada para ser flexibles." },
    { titulo: "Retornan valores", explicacion: "Las funciones devuelven resultados; los procedimientos no." },
    { titulo: "Anidables", explicacion: "Una función puede llamar a otra función." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Código más limpio", explicacion: "Programas organizados y legibles." },
      { titulo: "Facilita debugging", explicacion: "Errores se aíslan en funciones específicas." },
      { titulo: "Trabajo en equipo", explicacion: "Diferentes personas pueden desarrollar funciones separadas." },
      { titulo: "Mantenimiento sencillo", explicacion: "Cambios en una función no afectan el resto." }
    ],
    desventajas: [
      { titulo: "Curva de aprendizaje", explicacion: "Requiere pensar de forma modular." },
      { titulo: "Overhead de llamadas", explicacion: "Llamar funciones tiene un pequeño costo de rendimiento." },
      { titulo: "Puede complicar programas simples", explicacion: "Para tareas muy básicas, modularizar puede ser excesivo." },
      { titulo: "Gestión de parámetros", explicacion: "Errores al pasar argumentos incorrectos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Función vs. Procedimiento",
    columnas: ["Característica", "Función", "Procedimiento"],
    filas: [
      ["Retorna valor", "Sí", "No"],
      ["Uso típico", "Cálculos, transformaciones", "Acciones, mostrar datos"],
      ["Ejemplo", "calcularArea(radio)", "mostrarMensaje('Hola')"],
      ["Se usa en expresiones", "Sí (x = funcion())", "No"]
    ]
  },
  videos: [
    { titulo: "Funciones en Programación Explicadas", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v1", duracion: "12:30" },
    { titulo: "Funciones vs Procedimientos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v2", duracion: "09:15" },
    { titulo: "Modularidad en PSeInt", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v3", duracion: "14:20" },
    { titulo: "Primeros Pasos con Funciones", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v4", duracion: "11:45" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 2: Arreglos Unidimensionales (Vectores)
// ═══════════════════════════════════════════════════════
const tema2 = {
  id: "gen-002-t2-t2",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Arreglos Unidimensionales: Vectores y Arrays",
  introduccion: `Un arreglo unidimensional (vector o array) es una estructura de datos que almacena múltiples valores del mismo tipo en una secuencia ordenada, accesibles mediante un índice numérico.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Los arreglos son la estructura de datos más antigua en programación. Fueron implementados por primera vez en el lenguaje FORTRAN en 1957."
  },
  paraQueSirve: `• Almacenar listas de datos (notas de estudiantes, precios de productos)
• Procesar múltiples valores con bucles
• Implementar algoritmos de búsqueda y ordenamiento
• Base para estructuras de datos más complejas`,
  desarrollo: {
    subtemas: [
      {
        titulo: "2.1 ¿Qué es un Vector?",
        contenido: `<p>Imagina una fila de casilleros numerados:</p>
          <ul style="padding-left: 1.5rem;">
            <li>Cada casillero tiene un <strong>índice</strong> (posición)</li>
            <li>Cada casillero guarda un <strong>valor</strong></li>
            <li>Todos los valores son del <strong>mismo tipo</strong></li>
          </ul>`
      },
      {
        titulo: "2.2 Declaración y Acceso",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
// Declarar vector de 5 elementos
Definir notas[5] Como Real;

// Asignar valores
notas[0] <- 8.5;  // Primer elemento (índice 0)
notas[1] <- 9.0;
notas[2] <- 7.5;

// Leer valor
Escribir "La segunda nota es: ", notas[1];</pre>`
      },
      {
        titulo: "2.3 Recorrer un Vector con Bucle",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
// Calcular promedio de notas
suma <- 0;
Para i <- 0 Hasta 4 Hacer
    suma <- suma + notas[i];
FinPara
promedio <- suma / 5;
Escribir "Promedio: ", promedio;</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Tamaño fijo", explicacion: "Una vez declarado, no puede cambiar de tamaño (en la mayoría de lenguajes)." },
    { titulo: "Índice base 0", explicacion: "El primer elemento está en la posición 0, no en 1." },
    { titulo: "Acceso directo", explicacion: "Cualquier elemento se accede en tiempo constante O(1)." },
    { titulo: "Memoria contigua", explicacion: "Los elementos se almacenan en posiciones consecutivas de memoria." },
    { titulo: "Homogéneo", explicacion: "Todos los elementos deben ser del mismo tipo de dato." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Acceso rápido", explicacion: "Acceder a cualquier elemento es instantáneo." },
      { titulo: "Fácil de iterar", explicacion: "Bucles For recorren el arreglo eficientemente." },
      { titulo: "Base de algoritmos", explicacion: "Búsqueda y ordenamiento operan sobre arreglos." },
      { titulo: "Simple de entender", explicacion: "Concepto intuitivo: lista de elementos." }
    ],
    desventajas: [
      { titulo: "Tamaño fijo", explicacion: "No puede crecer dinámicamente." },
      { titulo: "Inserción costosa", explicacion: "Insertar en medio requiere desplazar elementos." },
      { titulo: "Búsqueda lineal lenta", explicacion: "Buscar un valor requiere revisar todos los elementos." },
      { titulo: "Desperdicio de memoria", explicacion: "Si se declara muy grande y se usa poco." }
    ]
  },
  cuadroComparativo: {
    titulo: "Vector vs. Variables Individuales",
    columnas: ["Aspecto", "Variables Individuales", "Vector"],
    filas: [
      ["5 notas", "nota1, nota2, nota3, nota4, nota5", "notas[5]"],
      ["Acceso", "nombre específico", "índice numérico"],
      ["Recorrer", "5 líneas de código", "Bucle de 5 iteraciones"],
      ["Escalar", "Agregar más variables", "Cambiar tamaño del vector"]
    ]
  },
  videos: [
    { titulo: "Arreglos Unidimensionales Explicados", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v5", duracion: "15:20" },
    { titulo: "Vectores en PSeInt", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v6", duracion: "12:45" },
    { titulo: "Ejercicios con Arreglos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v7", duracion: "18:30" },
    { titulo: "Arrays en Programación", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v8", duracion: "10:15" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 3: Arreglos Bidimensionales (Matrices)
// ═══════════════════════════════════════════════════════
const tema3 = {
  id: "gen-002-t2-t3",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Arreglos Bidimensionales: Matrices",
  introduccion: `Una matriz es un arreglo de dos dimensiones (filas y columnas) que permite organizar datos en forma de tabla. Es fundamental para representar datos tabulares, imágenes y resolver problemas matemáticos.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Las matrices se usan en gráficos por computadora. Cada píxel de una imagen es un elemento en una matriz de colores."
  },
  paraQueSirve: `• Representar tablas de datos (calificaciones por estudiante y materia)
• Operaciones matemáticas (multiplicación de matrices)
• Procesamiento de imágenes
• Juegos (tableros de ajedrez, tic-tac-toe)`,
  desarrollo: {
    subtemas: [
      {
        titulo: "3.1 Estructura de una Matriz",
        contenido: `<p>Una matriz de 3x4 tiene 3 filas y 4 columnas:</p>
          <pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
[1, 2, 3, 4]
[5, 6, 7, 8]
[9, 10, 11, 12]</pre>
          <p>Acceso: <code>matriz[1][2]</code> = 7 (fila 1, columna 2)</p>`
      },
      {
        titulo: "3.2 Declaración en Pseudocódigo",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
// Matriz de 3 filas x 4 columnas
Definir matriz[3,4] Como Entero;

// Asignar valor
matriz[0,0] <- 1;  // Primera fila, primera columna
matriz[2,3] <- 12; // Última fila, última columna</pre>`
      },
      {
        titulo: "3.3 Recorrer una Matriz",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
// Mostrar todos los elementos
Para i <- 0 Hasta 2 Hacer
    Para j <- 0 Hasta 3 Hacer
        Escribir matriz[i,j];
    FinPara
FinPara</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Dos dimensiones", explicacion: "Requiere dos índices: fila y columna." },
    { titulo: "Forma rectangular", explicacion: "Todas las filas tienen el mismo número de columnas." },
    { titulo: "Acceso por coordenadas", explicacion: "Se accede con [fila][columna]." },
    { titulo: "Anidamiento de bucles", explicacion: "Se recorren con dos bucles For anidados." },
    { titulo: "Base de datos tabulares", explicacion: "Representa naturalmente tablas y grids." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Organización natural", explicacion: "Ideal para datos en filas y columnas." },
      { titulo: "Operaciones matemáticas", explicacion: "Suma, multiplicación de matrices." },
      { titulo: "Representación de imágenes", explicacion: "Cada píxel es un elemento." },
      { titulo: "Juegos y tableros", explicacion: "Ajedrez, sudoku, etc." }
    ],
    desventajas: [
      { titulo: "Complejidad", explicacion: "Más difícil de entender que vectores." },
      { titulo: "Memoria", explicacion: "Consume más espacio (filas × columnas)." },
      { titulo: "Acceso menos intuitivo", explicacion: "Requiere pensar en 2D." },
      { titulo: "Tamaño fijo", explicacion: "No crece dinámicamente." }
    ]
  },
  cuadroComparativo: {
    titulo: "Vector vs. Matriz",
    columnas: ["Característica", "Vector (1D)", "Matriz (2D)"],
    filas: [
      ["Dimensiones", "1 (solo índice)", "2 (fila y columna)"],
      ["Estructura", "Lista lineal", "Tabla rectangular"],
      ["Acceso", "arr[i]", "mat[i][j]"],
      ["Bucles para recorrer", "1 bucle For", "2 bucles For anidados"],
      ["Uso típico", "Lista de notas", "Calificaciones por materia"]
    ]
  },
  videos: [
    { titulo: "Matrices en Programación", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v9", duracion: "14:30" },
    { titulo: "Arreglos Bidimensionales Explicados", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v10", duracion: "11:20" },
    { titulo: "Ejercicios con Matrices", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v11", duracion: "16:45" },
    { titulo: "Matrices en PSeInt", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v12", duracion: "13:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 4: Cadenas de Texto (Strings)
// ═══════════════════════════════════════════════════════
const tema4 = {
  id: "gen-002-t2-t4",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Cadenas de Texto: Manipulación de Strings",
  introduccion: `Las cadenas de texto (strings) son secuencias de caracteres usadas para representar texto. Manipular strings es esencial para procesar nombres, mensajes, archivos y datos de usuario.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "En muchos lenguajes, los strings son inmutables: una vez creados, no se pueden modificar. 'Cambiar' un string crea uno nuevo en memoria."
  },
  paraQueSirve: `• Procesar entrada de usuario (nombres, emails)
• Manipular archivos y rutas
• Validar datos (verificar formato de email)
• Generar reportes y mensajes dinámicos`,
  desarrollo: {
    subtemas: [
      {
        titulo: "4.1 Operaciones Básicas con Strings",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Concatenación:</strong> Unir dos strings ("Hola" + " " + "Mundo" = "Hola Mundo")</li>
            <li><strong>Longitud:</strong> Cantidad de caracteres (len("Hola") = 4)</li>
            <li><strong>Acceso por índice:</strong> "Hola"[0] = 'H'</li>
            <li><strong>Subcadena:</strong> Extraer parte ("Hola Mundo"[0:4] = "Hola")</li>
          </ul>`
      },
      {
        titulo: "4.2 Funciones Comunes",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Mayúsculas/Minúsculas:</strong> toUpperCase(), toLowerCase()</li>
            <li><strong>Buscar:</strong> indexOf("Mundo") retorna posición</li>
            <li><strong>Reemplazar:</strong> replace("Hola", "Adiós")</li>
            <li><strong>Dividir:</strong> split(",") convierte string en array</li>
          </ul>`
      },
      {
        titulo: "4.3 Ejemplo: Validar Email",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
Proceso ValidarEmail
    Definir email Como Caracter;
    Escribir "Ingrese email:";
    Leer email;
    
    Si email contiene "@" Y email contiene "." Entonces
        Escribir "Email válido";
    Sino
        Escribir "Email inválido";
    FinSi
FinProceso</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Secuencia de caracteres", explicacion: "Cada carácter tiene una posición (índice)." },
    { titulo: "Inmutables", explicacion: "No se modifican, se crean nuevos." },
    { titulo: "Indexables", explicacion: "Se accede por posición: string[0]." },
    { titulo: "Concatenables", explicacion: "Se unen con + o funciones específicas." },
    { titulo: "Comparables", explicacion: "Se comparan lexicográficamente (orden alfabético)." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Flexibilidad", explicacion: "Manejan cualquier texto." },
      { titulo: "Funciones ricas", explicacion: "Muchas operaciones disponibles." },
      { titulo: "Interfaz con usuario", explicacion: "Esencial para entrada/salida de texto." },
      { titulo: "Procesamiento de datos", explicacion: "Clave para analizar información." }
    ],
    desventajas: [
      { titulo: "Consumo de memoria", explicacion: "Strings largos usan mucha RAM." },
      { titulo: "Inmutabilidad", explicacion: "Modificar crea copias, menos eficiente." },
      { titulo: "Codificación", explicacion: "Problemas con caracteres especiales (ñ, tildes)." },
      { titulo: "Comparaciones lentas", explicacion: "Comparar strings largos es costoso." }
    ]
  },
  cuadroComparativo: {
    titulo: "Operaciones con Strings",
    columnas: ["Operación", "Ejemplo", "Resultado"],
    filas: [
      ["Concatenar", "'Hola' + ' ' + 'Mundo'", "'Hola Mundo'"],
      ["Longitud", "len('Hola')", "4"],
      ["Mayúsculas", "'hola'.toUpperCase()", "'HOLA'"],
      ["Buscar", "'Hola Mundo'.indexOf('Mundo')", "5"],
      ["Reemplazar", "'Hola'.replace('H', 'A')", "'Aola'"]
    ]
  },
  videos: [
    { titulo: "Strings en Programación", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v13", duracion: "10:30" },
    { titulo: "Manipulación de Cadenas", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v14", duracion: "13:15" },
    { titulo: "Funciones de Texto", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v15", duracion: "11:40" },
    { titulo: "Ejercicios con Strings", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v16", duracion: "15:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 5: Registros y Tipos Compuestos
// ═══════════════════════════════════════════════════════
const tema5 = {
  id: "gen-002-t2-t5",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Registros y Tipos de Datos Compuestos",
  introduccion: `Los registros (structs o records) permiten agrupar diferentes tipos de datos bajo un mismo nombre. Son esenciales para representar entidades del mundo real como estudiantes, productos o libros.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Los registros son la base de las bases de datos. Cada fila en una tabla es esencialmente un registro."
  },
  paraQueSirve: `• Representar entidades complejas (estudiante, producto)
• Organizar datos relacionados
• Pasar múltiples valores a funciones
• Base para programación orientada a objetos`,
  desarrollo: {
    subtemas: [
      {
        titulo: "5.1 ¿Qué es un Registro?",
        contenido: `<p>Un registro agrupa campos de diferentes tipos:</p>
          <pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
Tipo Estudiante
    nombre: Caracter
    edad: Entero
    promedio: Real
FinTipo

// Declarar variable
Definir est Como Estudiante;
est.nombre <- "Juan";
est.edad <- 20;
est.promedio <- 8.5;</pre>`
      },
      {
        titulo: "5.2 Arreglo de Registros",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
// Vector de 30 estudiantes
Definir clase[30] Como Estudiante;

// Acceder al segundo estudiante
Escribir clase[1].nombre;
Escribir clase[1].promedio;</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Heterogéneo", explicacion: "Campos de diferentes tipos (texto, número, etc.)." },
    { titulo: "Nombrado", explicacion: "Cada campo tiene un nombre descriptivo." },
    { titulo: "Agrupador", explicacion: "Representa una entidad completa." },
    { titulo: "Anidable", explicacion: "Un registro puede contener otro registro." },
    { titulo: "Base de OOP", explicacion: "Los objetos son registros con funciones." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Organización", explicacion: "Datos relacionados juntos." },
      { titulo: "Legibilidad", explicacion: "Código más claro y auto-documentado." },
      { titulo: "Reutilización", explicacion: "El tipo se usa múltiples veces." },
      { titulo: "Escalabilidad", explicacion: "Fácil agregar nuevos campos." }
    ],
    desventajas: [
      { titulo: "Complejidad", explicacion: "Más complejo que variables simples." },
      { titulo: "Memoria", explicacion: "Cada registro ocupa espacio para todos los campos." },
      { titulo: "Acceso por nombre", explicacion: "Más lento que acceso por índice." },
      { titulo: "Definición previa", explicacion: "Requiere definir el tipo antes de usar." }
    ]
  },
  cuadroComparativo: {
    titulo: "Variables Simples vs. Registros",
    columnas: ["Aspecto", "Variables Simples", "Registros"],
    filas: [
      ["Datos relacionados", "Separados (nombre, edad, nota)", "Agrupados (estudiante)"],
      ["Acceso", "Por nombre de variable", "Por campo (est.nombre)"],
      ["Pasar a función", "Múltiples parámetros", "Un solo parámetro"],
      ["Escalabilidad", "Agregar más variables", "Agregar más campos"]
    ]
  },
  videos: [
    { titulo: "Registros en Programación", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v17", duracion: "12:00" },
    { titulo: "Structs y Records", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v18", duracion: "10:30" },
    { titulo: "Tipos de Datos Compuestos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v19", duracion: "14:15" },
    { titulo: "Ejercicios con Registros", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v20", duracion: "16:40" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 6: Algoritmos de Búsqueda
// ═══════════════════════════════════════════════════════
const tema6 = {
  id: "gen-002-t2-t6",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Algoritmos de Búsqueda: Lineal y Binaria",
  introduccion: `Buscar un dato en un conjunto es una operación fundamental. Los algoritmos de búsqueda determinan cómo encontrar eficientemente un valor específico dentro de un arreglo o lista.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Google realiza más de 8.5 billones de búsquedas por día. Detrás de cada búsqueda hay algoritmos optimizados que encuentran resultados en milisegundos."
  },
  paraQueSirve: `• Encontrar datos en bases de datos
• Validar existencia de elementos
• Implementar funcionalidades de búsqueda en aplicaciones
• Optimizar el acceso a información`,
  desarrollo: {
    subtemas: [
      {
        titulo: "6.1 Búsqueda Lineal",
        contenido: `<p>Revisa cada elemento uno por uno hasta encontrar el valor:</p>
          <pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
Proceso BusquedaLineal
    Definir vector[5], i, buscado Como Entero;
    vector <- [10, 25, 30, 45, 50];
    buscado <- 30;
    
    Para i <- 0 Hasta 4 Hacer
        Si vector[i] = buscado Entonces
            Escribir "Encontrado en posición: ", i;
            FinProceso;
        FinSi
    FinPara
    Escribir "No encontrado";
FinProceso</pre>`
      },
      {
        titulo: "6.2 Búsqueda Binaria",
        contenido: `<p>Requiere arreglo <strong>ordenado</strong>. Divide el espacio de búsqueda a la mitad:</p>
          <ol style="padding-left: 1.5rem;">
            <li>Comparar con el elemento del medio</li>
            <li>Si es igual, encontrado</li>
            <li>Si es menor, buscar en mitad izquierda</li>
            <li>Si es mayor, buscar en mitad derecha</li>
            <li>Repetir hasta encontrar o agotar espacio</li>
          </ol>`
      },
      {
        titulo: "6.3 Complejidad",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Lineal:</strong> O(n) - En peor caso revisa todos los elementos</li>
            <li><strong>Binaria:</strong> O(log n) - Mucho más rápida para grandes conjuntos</li>
          </ul>
          <p>Ejemplo: Para 1,000,000 elementos:</p>
          <ul style="padding-left: 1.5rem;">
            <li>Lineal: hasta 1,000,000 comparaciones</li>
            <li>Binaria: máximo 20 comparaciones</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Lineal: Simple", explicacion: "Fácil de implementar, no requiere orden." },
    { titulo: "Binaria: Eficiente", explicacion: "Mucho más rápida para grandes datos." },
    { titulo: "Binaria: Requiere orden", explicacion: "Solo funciona con datos ordenados." },
    { titulo: "Retorna posición", explicacion: "Indica dónde está el elemento." },
    { titulo: "Caso negativo", explicacion: "Debe manejar cuando no encuentra." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Lineal: Universal", explicacion: "Funciona con cualquier arreglo." },
      { titulo: "Binaria: Velocidad", explicacion: "Extremadamente rápida." },
      { titulo: "Binaria: Escalable", explicacion: "Rendimiento crece logarítmicamente." },
      { titulo: "Base de algoritmos", explicacion: "Fundamento para estructuras avanzadas." }
    ],
    desventajas: [
      { titulo: "Lineal: Lenta", explicacion: "O(n) para grandes conjuntos." },
      { titulo: "Binaria: Requiere orden", explicacion: "Necesita arreglo previamente ordenado." },
      { titulo: "Binaria: Compleja", explicacion: "Más difícil de implementar." },
      { titulo: "Memoria", explicacion: "Algunas versiones usan recursión (stack)." }
    ]
  },
  cuadroComparativo: {
    titulo: "Búsqueda Lineal vs. Binaria",
    columnas: ["Característica", "Lineal", "Binaria"],
    filas: [
      ["Requiere orden", "No", "Sí"],
      ["Complejidad", "O(n)", "O(log n)"],
      ["1,000,000 elementos", "1,000,000 ops", "20 ops"],
      ["Implementación", "Simple", "Moderada"],
      ["Uso ideal", "Datos pequeños/no ordenados", "Datos grandes/ordenados"]
    ]
  },
  videos: [
    { titulo: "Búsqueda Lineal Explicada", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v21", duracion: "08:30" },
    { titulo: "Búsqueda Binaria Paso a Paso", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v22", duracion: "12:15" },
    { titulo: "Comparación de Algoritmos de Búsqueda", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v23", duracion: "10:45" },
    { titulo: "Ejercicios de Búsqueda", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v24", duracion: "14:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 7: Algoritmos de Ordenamiento
// ═══════════════════════════════════════════════════════
const tema7 = {
  id: "gen-002-t2-t7",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Algoritmos de Ordenamiento: Burbuja, Selección, Inserción",
  introduccion: `Ordenar datos es una operación fundamental en programación. Los algoritmos de ordenamiento organizan elementos en un orden específico (ascendente o descendente) para facilitar búsquedas y análisis.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El algoritmo de ordenamiento más rápido conocido (Timsort, usado en Python y Java) puede ordenar 1 millón de números en menos de 0.1 segundos."
  },
  paraQueSirve: `• Organizar listas para búsqueda eficiente
• Presentar datos ordenados al usuario
• Preparar datos para algoritmos que requieren orden
• Fundamento de estructuras de datos avanzadas`,
  desarrollo: {
    subtemas: [
      {
        titulo: "7.1 Ordenamiento Burbuja (Bubble Sort)",
        contenido: `<p>Compara pares adyacentes y los intercambia si están en orden incorrecto:</p>
          <pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
// Ordenar [5, 3, 8, 1, 2]
Paso 1: [3, 5, 1, 2, 8]  (8 'burbujea' al final)
Paso 2: [3, 1, 2, 5, 8]
Paso 3: [1, 2, 3, 5, 8]  ✓ Ordenado</pre>`
      },
      {
        titulo: "7.2 Ordenamiento por Selección",
        contenido: `<p>Encuentra el mínimo y lo coloca al inicio:</p>
          <ol style="padding-left: 1.5rem;">
            <li>Buscar el menor en todo el arreglo</li>
            <li>Intercambiar con la primera posición</li>
            <li>Repetir con el resto del arreglo</li>
          </ol>`
      },
      {
        titulo: "7.3 Ordenamiento por Inserción",
        contenido: `<p>Construye el arreglo ordenado insertando elementos:</p>
          <ul style="padding-left: 1.5rem;">
            <li>Similar a ordenar cartas en la mano</li>
            <li>Toma un elemento y lo inserta en posición correcta</li>
            <li>Eficiente para datos casi ordenados</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Burbuja: Simple", explicacion: "Fácil de entender e implementar." },
    { titulo: "Selección: Mínimos intercambios", explicacion: "Solo n-1 intercambios." },
    { titulo: "Inserción: Adaptativo", explicacion: "Rápido para datos casi ordenados." },
    { titulo: "Estabilidad", explicacion: "Mantienen orden relativo de elementos iguales." },
    { titulo: "In-place", explicacion: "No requieren memoria adicional." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Burbuja: Didáctico", explicacion: "Perfecto para aprender." },
      { titulo: "Selección: Predecible", explicacion: "Siempre hace n² comparaciones." },
      { titulo: "Inserción: Eficiente en casi-ordenados", explicacion: "O(n) si ya está ordenado." },
      { titulo: "Sin memoria extra", explicacion: "Todos son in-place." }
    ],
    desventajas: [
      { titulo: "Burbuja: Muy lento", explicacion: "O(n²) siempre." },
      { titulo: "Selección: No adaptativo", explicacion: "No mejora con datos ordenados." },
      { titulo: "Inserción: Lento en promedio", explicacion: "O(n²) caso promedio." },
      { titulo: "No escalables", explicacion: "Mal rendimiento para grandes datos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Algoritmos de Ordenamiento Básicos",
    columnas: ["Algoritmo", "Mejor Caso", "Promedio", "Peor Caso", "Estable"],
    filas: [
      ["Burbuja", "O(n)", "O(n²)", "O(n²)", "Sí"],
      ["Selección", "O(n²)", "O(n²)", "O(n²)", "No"],
      ["Inserción", "O(n)", "O(n²)", "O(n²)", "Sí"]
    ]
  },
  videos: [
    { titulo: "Bubble Sort Visualizado", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v25", duracion: "07:30" },
    { titulo: "Selection Sort Explicado", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v26", duracion: "09:15" },
    { titulo: "Insertion Sort Paso a Paso", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v27", duracion: "10:40" },
    { titulo: "Comparación de Algoritmos de Ordenamiento", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v28", duracion: "13:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 8: Recursividad
// ═══════════════════════════════════════════════════════
const tema8 = {
  id: "gen-002-t2-t8",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Recursividad: Funciones que se Llaman a Sí Mismas",
  introduccion: `La recursividad es una técnica donde una función se llama a sí misma para resolver problemas dividiéndolos en subproblemas más pequeños. Es fundamental en matemáticas y ciencias de la computación.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El factorial de 0 es 1 por definición. Esto es crucial en recursividad porque actúa como el 'caso base' que detiene las llamadas recursivas."
  },
  paraQueSirve: `• Resolver problemas matemáticos (factorial, Fibonacci)
• Recorrer estructuras de datos (árboles, grafos)
• Implementar algoritmos de divide y vencerás
• Simplificar código para problemas complejos`,
  desarrollo: {
    subtemas: [
      {
        titulo: "8.1 Concepto de Recursividad",
        contenido: `<p>Una función recursiva tiene dos partes:</p>
          <ol style="padding-left: 1.5rem;">
            <li><strong>Caso base:</strong> Condición que detiene la recursión</li>
            <li><strong>Caso recursivo:</strong> La función se llama a sí misma con un problema más pequeño</li>
          </ol>`
      },
      {
        titulo: "8.2 Ejemplo: Factorial",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
// 5! = 5 × 4 × 3 × 2 × 1 = 120
Funcion factorial(n)
    Si n = 0 Entonces
        Retornar 1;  // Caso base
    Sino
        Retornar n * factorial(n-1);  // Caso recursivo
    FinSi
FinFuncion

// factorial(5) = 5 * factorial(4)
//              = 5 * 4 * factorial(3)
//              = 5 * 4 * 3 * factorial(2)
//              = 5 * 4 * 3 * 2 * factorial(1)
//              = 5 * 4 * 3 * 2 * 1 * 1 = 120</pre>`
      },
      {
        titulo: "8.3 Secuencia de Fibonacci",
        contenido: `<p>Cada número es la suma de los dos anteriores:</p>
          <pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
0, 1, 1, 2, 3, 5, 8, 13, 21, 34...

Funcion fibonacci(n)
    Si n <= 1 Entonces
        Retornar n;
    Sino
        Retornar fibonacci(n-1) + fibonacci(n-2);
    FinSi
FinFuncion</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Auto-referencia", explicacion: "La función se llama a sí misma." },
    { titulo: "Caso base obligatorio", explicacion: "Sin él, recursión infinita." },
    { titulo: "Divide y vencerás", explicacion: "Divide problema en subproblemas." },
    { titulo: "Stack de llamadas", explicacion: "Cada llamada se apila en memoria." },
    { titulo: "Elegante pero costoso", explicacion: "Código limpio pero puede ser ineficiente." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Código elegante", explicacion: "Soluciones concisas y claras." },
      { titulo: "Natural para ciertos problemas", explicacion: "Árboles, fractales, Fibonacci." },
      { titulo: "Divide y vencerás", explicacion: "Resuelve problemas complejos." },
      { titulo: "Fundamento teórico", explicacion: "Base de algoritmos avanzados." }
    ],
    desventajas: [
      { titulo: "Consumo de memoria", explicacion: "Cada llamada usa stack." },
      { titulo: "Riesgo de desbordamiento", explicacion: "Stack overflow si recursión muy profunda." },
      { titulo: "Menos eficiente", explicacion: "Iteración suele ser más rápida." },
      { titulo: "Difícil de depurar", explicacion: "Seguir llamadas recursivas es complejo." }
    ]
  },
  cuadroComparativo: {
    titulo: "Recursivo vs. Iterativo",
    columnas: ["Aspecto", "Recursivo", "Iterativo (Bucle)"],
    filas: [
      ["Legibilidad", "Más claro para problemas recursivos", "Más directo"],
      ["Memoria", "Usa stack (más consumo)", "Constante"],
      ["Velocidad", "Generalmente más lento", "Generalmente más rápido"],
      ["Riesgo", "Stack overflow", "Bucle infinito"],
      ["Uso ideal", "Árboles, divide y vencerás", "Procesamiento lineal"]
    ]
  },
  videos: [
    { titulo: "Recursividad Explicada Fácil", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v29", duracion: "11:30" },
    { titulo: "Factorial Recursivo", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v30", duracion: "08:45" },
    { titulo: "Fibonacci con Recursión", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v31", duracion: "10:20" },
    { titulo: "Recursión vs Iteración", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v32", duracion: "12:15" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 9: Manejo de Errores y Validación
// ═══════════════════════════════════════════════════════
const tema9 = {
  id: "gen-002-t2-t9",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Manejo de Errores y Validación de Datos",
  introduccion: `Los programas deben ser robustos: capaces de manejar entradas incorrectas y situaciones inesperadas sin fallar catastróficamente. La validación y el manejo de errores son esenciales para software de calidad.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El error más costoso de la historia fue un bug de redondeo en 1996 que causó la explosión del cohete Ariane 5 de la ESA, con pérdidas de $370 millones."
  },
  paraQueSirve: `• Prevenir fallos del programa
• Mejorar la experiencia del usuario
• Proteger datos y seguridad
• Crear software profesional y confiable`,
  desarrollo: {
    subtemas: [
      {
        titulo: "9.1 Tipos de Errores",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Sintaxis:</strong> Error de escritura (detectado al compilar)</li>
            <li><strong>Ejecución:</strong> Error en tiempo de ejecución (división por cero)</li>
            <li><strong>Lógicos:</strong> Programa funciona pero da resultado incorrecto</li>
          </ul>`
      },
      {
        titulo: "9.2 Validación de Entrada",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
// Validar que edad sea positiva
Proceso ValidarEdad
    Definir edad Como Entero;
    Repetir
        Escribir "Ingrese edad (0-120):";
        Leer edad;
        Si edad < 0 O edad > 120 Entonces
            Escribir "Edad inválida. Intente de nuevo.";
        FinSi
    Hasta Que edad >= 0 Y edad <= 120;
    Escribir "Edad válida: ", edad;
FinProceso</pre>`
      },
      {
        titulo: "9.3 Manejo de Excepciones",
        contenido: `<p>En lenguajes modernos se usa try-catch:</p>
          <pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
// Pseudocódigo de manejo de errores
Intentar
    resultado <- 10 / 0;  // Error: división por cero
Capturar error
    Escribir "Error: ", error.mensaje;
    resultado <- 0;  // Valor por defecto
FinIntentar</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Prevención", explicacion: "Validar antes de procesar." },
    { titulo: "Detección", explicacion: "Identificar errores cuando ocurren." },
    { titulo: "Recuperación", explicacion: "Manejar errores sin fallar." },
    { titulo: "Mensajes claros", explicacion: "Informar al usuario qué salió mal." },
    { titulo: "Valores por defecto", explicacion: "Usar valores seguros ante errores." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Robustez", explicacion: "Programa no falla fácilmente." },
      { titulo: "Experiencia de usuario", explicacion: "Mensajes claros ayudan al usuario." },
      { titulo: "Seguridad", explicacion: "Previene inyecciones y ataques." },
      { titulo: "Debugging", explicacion: "Errores detectados temprano son fáciles de corregir." }
    ],
    desventajas: [
      { titulo: "Código más largo", explicacion: "Validación añade líneas." },
      { titulo: "Complejidad", explicacion: "Manejar todos los casos es difícil." },
      { titulo: "Rendimiento", explicacion: "Validaciones consumen tiempo." },
      { titulo: "Falsa seguridad", explicacion: "No captura todos los errores posibles." }
    ]
  },
  cuadroComparativo: {
    titulo: "Programa Sin vs. Con Validación",
    columnas: ["Escenario", "Sin Validación", "Con Validación"],
    filas: [
      ["Edad = -5", "Acepta (error lógico)", "Rechaza y pide reingresar"],
      ["Edad = 'abc'", "Falla (error ejecución)", "Mensaje claro"],
      ["División por 0", "Programa colapsa", "Maneja error gracefully"],
      ["Archivo no existe", "Error fatal", "Mensaje y alternativa"]
    ]
  },
  videos: [
    { titulo: "Validación de Datos en Programación", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v33", duracion: "10:30" },
    { titulo: "Manejo de Errores y Excepciones", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v34", duracion: "13:15" },
    { titulo: "Programación Defensiva", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v35", duracion: "11:40" },
    { titulo: "Errores Comunes en Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v36", duracion: "09:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 10: Introducción a Python
// ═══════════════════════════════════════════════════════
const tema10 = {
  id: "gen-002-t2-t10",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 2,
  unidad: 2,
  titulo: "Introducción a Python: Primeros Pasos en Programación Real",
  introduccion: `Python es uno de los lenguajes de programación más populares del mundo. Su sintaxis clara y legible lo hace ideal para principiantes, mientras que su potencia lo usa en IA, web, datos y más.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Python fue creado por Guido van Rossum en 1991. Su nombre viene del grupo de comedia Monty Python, no de la serpiente."
  },
  paraQueSirve: `• Transicionar de pseudocódigo a programación real
• Desarrollar aplicaciones web, móviles y de escritorio
• Analizar datos y crear inteligencia artificial
• Automatizar tareas repetitivas`,
  desarrollo: {
    subtemas: [
      {
        titulo: "10.1 ¿Por qué Python?",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Sintaxis limpia:</strong> Se lee casi como inglés</li>
            <li><strong>Multiplataforma:</strong> Funciona en Windows, Mac, Linux</li>
            <li><strong>Comunidad gigante:</strong> Millones de desarrolladores</li>
            <li><strong>Versátil:</strong> Web, datos, IA, automatización, juegos</li>
          </ul>`
      },
      {
        titulo: "10.2 De PSeInt a Python",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
# PSeInt                    # Python
Proceso Hola                # (no necesita declaración)
    Escribir "Hola Mundo"   print("Hola Mundo")
FinProceso                  # (indentación define bloques)

# Variables
Definir edad Como Entero    edad = 25  # No se declara tipo
edad <- 25                  # (asignación directa)

# Condicionales
Si edad >= 18 Entonces      if edad >= 18:
    Escribir "Mayor"            print("Mayor")
Sino                        else:
    Escribir "Menor"            print("Menor")
FinSi                       # (sin FinSi)</pre>`
      },
      {
        titulo: "10.3 Tu Primer Programa en Python",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
# Calculadora de promedio
print("=== Calculadora de Promedio ===")

# Entrada de datos
nota1 = float(input("Ingrese nota 1: "))
nota2 = float(input("Ingrese nota 2: "))
nota3 = float(input("Ingrese nota 3: "))

# Proceso
promedio = (nota1 + nota2 + nota3) / 3

# Salida
print(f"El promedio es: {promedio:.2f}")

if promedio >= 7:
    print("¡Aprobado! 🎉")
else:
    print("Reprobado 😔")</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Interpretado", explicacion: "No necesita compilación, se ejecuta línea por línea." },
    { titulo: "Tipado dinámico", explicacion: "No se declara tipo de variable." },
    { titulo: "Indentación obligatoria", explicacion: "Los bloques se definen con espacios, no llaves." },
    { titulo: "Multi-paradigma", explicacion: "Soporta programación procedural, OOP y funcional." },
    { titulo: "Baterías incluidas", explicacion: "Librería estándar muy completa." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Fácil de aprender", explicacion: "Sintaxis intuitiva y legible." },
      { titulo: "Versátil", explicacion: "Sirve para web, datos, IA, automatización." },
      { titulo: "Comunidad activa", explicacion: "Muchos recursos y soporte." },
      { titulo: "Empleabilidad", explicacion: "Uno de los lenguajes más demandados." }
    ],
    desventajas: [
      { titulo: "Velocidad", explicacion: "Más lento que C++ o Java." },
      { titulo: "Consumo de memoria", explicacion: "Usa más RAM que lenguajes compilados." },
      { titulo: "Mobile limitado", explicacion: "No es ideal para apps móviles nativas." },
      { titulo: "GIL (Global Interpreter Lock)", explicacion: "Limita paralelismo real." }
    ]
  },
  cuadroComparativo: {
    titulo: "Python vs. Otros Lenguajes",
    columnas: ["Lenguaje", "Velocidad", "Facilidad", "Uso Principal"],
    filas: [
      ["Python", "Media", "Muy alta", "Datos, IA, Web"],
      ["JavaScript", "Alta", "Alta", "Web, Frontend"],
      ["Java", "Alta", "Media", "Enterprise, Android"],
      ["C++", "Muy alta", "Baja", "Sistemas, Juegos"],
      ["Ruby", "Media", "Alta", "Web (Rails)"]
    ]
  },
  videos: [
    { titulo: "Python para Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v37", duracion: "20:00" },
    { titulo: "De PSeInt a Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v38", duracion: "15:30" },
    { titulo: "Tu Primer Programa en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v39", duracion: "12:45" },
    { titulo: "Instalación y Configuración de Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t2_v40", duracion: "10:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// ✅ EXPORTAR TODOS LOS TEMAS DEL TRIMESTRE 2
// ═══════════════════════════════════════════════════════
export const temasGen002_1ero_T2 = [
  tema1, tema2, tema3, tema4, tema5,
  tema6, tema7, tema8, tema9, tema10
];