/**
 * CONTENIDO: GEN-002 | 2DO AÑO | TRIMESTRE 1
 * Módulo: Pensamiento Computacional y Resolución de Problemas
 * Enfoque: Programación Intermedia en Python
 */

const tema1 = {
  id: "gen-002-2do-t1-1", modulo: "gen-002", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Repaso y Profundización en Python",
  introduccion: "Python es el lenguaje ideal para continuar aprendiendo programación. En este tema consolidamos bases y avanzamos a tipos de datos complejos y comprensión de listas.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Python fue creado por Guido van Rossum en 1991. Su nombre viene del grupo de comedia Monty Python, no de la serpiente." },
  paraQueSirve: "• Consolidar fundamentos de Python\n• Dominar tipos de datos avanzados\n• Usar comprensión de listas para código más limpio\n• Prepararse para temas más complejos",
  desarrollo: {
    subtemas: [
      { titulo: "1.1 Tipos de Datos Avanzados", contenido: "<ul style='padding-left:1.5rem;'><li><strong>list:</strong> Colección ordenada y mutable [1, 2, 3].</li><li><strong>tuple:</strong> Colección ordenada e inmutable (1, 2, 3).</li><li><strong>set:</strong> Colección no ordenada de elementos únicos {1, 2, 3}.</li><li><strong>dict:</strong> Pares clave-valor {'nombre': 'Ana'}.</li></ul>" },
      { titulo: "1.2 Comprensión de Listas", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'># Forma tradicional\npares = []\nfor x in range(10):\n    if x % 2 == 0:\n        pares.append(x)\n\n# Con comprensión de listas\npares = [x for x in range(10) if x % 2 == 0]</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Tipado dinámico", explicacion: "No se declaran tipos de variables." },
    { titulo: "Indentación obligatoria", explicacion: "Los bloques se definen con espacios." },
    { titulo: "Interpretado", explicacion: "Se ejecuta línea por línea." },
    { titulo: "Multi-paradigma", explicacion: "Soporta POO, funcional y procedural." },
    { titulo: "Legible", explicacion: "Sintaxis clara, casi como inglés." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Curva suave", explicacion: "Fácil de aprender para principiantes." },
      { titulo: "Versátil", explicacion: "Sirve para web, datos, IA, automatización." },
      { titulo: "Comunidad enorme", explicacion: "Miles de librerías y soporte." },
      { titulo: "Multiplataforma", explicacion: "Funciona en Windows, Mac, Linux." }
    ],
    desventajas: [
      { titulo: "Velocidad", explicacion: "Más lento que C++ o Java." },
      { titulo: "Consumo de memoria", explicacion: "Usa más RAM que lenguajes compilados." },
      { titulo: "Mobile limitado", explicacion: "No es ideal para apps móviles nativas." },
      { titulo: "GIL", explicacion: "Limita paralelismo real en hilos." }
    ]
  },
  cuadroComparativo: {
    titulo: "List vs. Tuple vs. Set",
    columnas: ["Tipo", "Ordenado", "Mutable", "Duplicados"],
    filas: [
      ["list []", "Sí", "Sí", "Sí"],
      ["tuple ()", "Sí", "No", "Sí"],
      ["set {}", "No", "Sí", "No"],
      ["dict {}", "Sí (desde 3.7)", "Sí", "Claves únicas"]
    ]
  },
  videos: [
    { titulo: "Python desde Cero: Tipos de Datos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v1", duracion: "18:30" },
    { titulo: "Comprensión de Listas Explicada", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v2", duracion: "12:45" },
    { titulo: "Tuplas, Sets y Diccionarios", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v3", duracion: "15:20" },
    { titulo: "Buenas Prácticas en Python (PEP 8)", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v4", duracion: "14:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema2 = {
  id: "gen-002-2do-t1-2", modulo: "gen-002", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Funciones y Módulos en Python",
  introduccion: "Las funciones permiten reutilizar código y los módulos organizarlo en archivos separados. Son fundamentales para escribir programas mantenibles.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El principio DRY (Don't Repeat Yourself) dice que cada pieza de conocimiento debe tener una representación única en el sistema. Las funciones son la herramienta principal para lograrlo." },
  paraQueSirve: "• Crear funciones reutilizables\n• Organizar código en módulos\n• Importar librerías estándar y de terceros\n• Escribir código limpio y mantenible",
  desarrollo: {
    subtemas: [
      { titulo: "2.1 Definición de Funciones", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>def saludar(nombre, saludo='Hola'):\n    return f'{saludo}, {nombre}!'\n\n# Llamar la función\nmensaje = saludar('Ana')\nprint(mensaje)  # Hola, Ana!</pre>" },
      { titulo: "2.2 Módulos e Importaciones", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'># Importar módulo completo\nimport math\nprint(math.sqrt(16))  # 4.0\n\n# Importar función específica\nfrom random import randint\nprint(randint(1, 10))\n\n# Crear tu propio módulo: archivo mi_modulo.py\n# y usarlo: import mi_modulo</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Reutilizables", explicacion: "Se pueden llamar múltiples veces." },
    { titulo: "Con parámetros", explicacion: "Reciben datos de entrada." },
    { titulo: "Retornan valores", explicacion: "Pueden devolver resultados." },
    { titulo: "Ámbito local", explicacion: "Variables internas no afectan fuera." },
    { titulo: "Anidables", explicacion: "Una función puede llamar a otra." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Organización", explicacion: "Código modular y legible." },
      { titulo: "Reutilización", explicacion: "No repetir código." },
      { titulo: "Testing", explicacion: "Fácil probar funciones aisladas." },
      { titulo: "Colaboración", explicacion: "Diferentes personas trabajan en módulos." }
    ],
    desventajas: [
      { titulo: "Overhead", explicacion: "Llamar funciones tiene pequeño costo." },
      { titulo: "Complejidad", explicacion: "Demasiadas funciones confunden." },
      { titulo: "Dependencias", explicacion: "Módulos mal diseñados se acoplan." },
      { titulo: "Curva", explicacion: "Pensar en módulos requiere práctica." }
    ]
  },
  cuadroComparativo: {
    titulo: "Función vs. Método",
    columnas: ["Característica", "Función", "Método"],
    filas: [
      ["Definición", "def nombre():", "def nombre(self):"],
      ["Ubicación", "Independiente", "Dentro de una clase"],
      ["Llamada", "nombre()", "objeto.nombre()"],
      ["Acceso a self", "No", "Sí"]
    ]
  },
  videos: [
    { titulo: "Funciones en Python Explicadas", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v5", duracion: "16:30" },
    { titulo: "Parámetros y Argumentos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v6", duracion: "12:45" },
    { titulo: "Módulos e Importaciones", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v7", duracion: "14:20" },
    { titulo: "Funciones Lambda en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v8", duracion: "10:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema3 = {
  id: "gen-002-2do-t1-3", modulo: "gen-002", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Manejo de Excepciones y Errores",
  introduccion: "Los programas robustos manejan errores gracefully. Python ofrece try/except/finally para capturar y responder a excepciones sin que el programa colapse.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El error más costoso de la historia fue un bug de redondeo en 1996 que causó la explosión del cohete Ariane 5 de la ESA, con pérdidas de $370 millones. Un buen manejo de errores lo habría prevenido." },
  paraQueSirve: "• Prevenir fallos catastróficos del programa\n• Mejorar la experiencia del usuario\n• Proteger datos y seguridad\n• Crear software profesional y confiable",
  desarrollo: {
    subtemas: [
      { titulo: "3.1 Try / Except / Finally", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>try:\n    numero = int(input('Ingresa un número: '))\n    resultado = 10 / numero\n    print(f'Resultado: {resultado}')\nexcept ValueError:\n    print('Error: No es un número válido')\nexcept ZeroDivisionError:\n    print('Error: No se puede dividir por cero')\nfinally:\n    print('Esto siempre se ejecuta')</pre>" },
      { titulo: "3.2 Lanzar Excepciones Propias", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>def verificar_edad(edad):\n    if edad < 0:\n        raise ValueError('La edad no puede ser negativa')\n    if edad < 18:\n        raise PermissionError('Debes ser mayor de edad')\n    return 'Acceso permitido'\n\ntry:\n    verificar_edad(-5)\nexcept Exception as e:\n    print(f'Error: {e}')</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Jerárquico", explicacion: "Excepciones específicas antes que generales." },
    { titulo: "Propagación", explicacion: "Si no se captura, sube en la pila de llamadas." },
    { titulo: "Información", explicacion: "Cada excepción lleva mensaje y traceback." },
    { titulo: "Personalizable", explicacion: "Se pueden crear excepciones propias." },
    { titulo: "Limpio", explicacion: "finally se ejecuta siempre." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Robustez", explicacion: "Programa no falla fácilmente." },
      { titulo: "UX", explicacion: "Mensajes claros al usuario." },
      { titulo: "Debugging", explicacion: "Traceback ayuda a encontrar errores." },
      { titulo: "Seguridad", explicacion: "Previene comportamientos inesperados." }
    ],
    desventajas: [
      { titulo: "Código más largo", explicacion: "Bloques try/except añaden líneas." },
      { titulo: "Rendimiento", explicacion: "try tiene pequeño overhead." },
      { titulo: "Enmascaramiento", explicacion: "Capturar Exception genérico oculta bugs." },
      { titulo: "Complejidad", explicacion: "Manejar todos los casos es difícil." }
    ]
  },
  cuadroComparativo: {
    titulo: "Errores Comunes en Python",
    columnas: ["Excepción", "Causa", "Ejemplo"],
    filas: [
      ["ValueError", "Valor incorrecto", "int('hola')"],
      ["TypeError", "Tipo incorrecto", "'2' + 2"],
      ["ZeroDivisionError", "División por cero", "10 / 0"],
      ["IndexError", "Índice fuera de rango", "lista[100]"],
      ["KeyError", "Clave no existe en dict", "dic['no_existe']"],
      ["FileNotFoundError", "Archivo no existe", "open('no.txt')"]
    ]
  },
  videos: [
    { titulo: "Manejo de Excepciones en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v9", duracion: "14:30" },
    { titulo: "Try / Except / Finally Explicado", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v10", duracion: "11:45" },
    { titulo: "Crear Excepciones Personalizadas", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v11", duracion: "09:20" },
    { titulo: "Errores Comunes en Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v12", duracion: "12:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema4 = {
  id: "gen-002-2do-t1-4", modulo: "gen-002", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "POO I: Clases, Objetos y Atributos",
  introduccion: "La Programación Orientada a Objetos organiza el código en clases y objetos. Python soporta POO de forma elegante y es fundamental para desarrollar aplicaciones reales.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "En Python, TODO es un objeto: los números, las listas, las funciones e incluso las clases mismas son objetos." },
  paraQueSirve: "• Crear estructuras de datos personalizadas\n• Organizar código en módulos reutilizables\n• Modelar entidades del mundo real\n• Prepararse para frameworks como Django",
  desarrollo: {
    subtemas: [
      { titulo: "4.1 Crear una Clase", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>class Estudiante:\n    # Constructor\n    def __init__(self, nombre, edad):\n        self.nombre = nombre  # Atributo de instancia\n        self.edad = edad\n        self.notas = []       # Lista vacía\n    \n    # Método\n    def agregar_nota(self, nota):\n        self.notas.append(nota)\n    \n    def promedio(self):\n        if not self.notas:\n            return 0\n        return sum(self.notas) / len(self.notas)\n\n# Crear objeto\nana = Estudiante('Ana', 20)\nana.agregar_nota(9.5)\nprint(ana.promedio())  # 9.5</pre>" },
      { titulo: "4.2 Atributos de Clase vs. Instancia", contenido: "<ul style='padding-left:1.5rem;'><li><strong>De instancia (self.x):</strong> Pertenecen a cada objeto individual.</li><li><strong>De clase:</strong> Compartidos por todas las instancias.</li><li><strong>Privados:</strong> Empiezan con __ (doble guion bajo).</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Encapsulamiento", explicacion: "Atributos y métodos juntos." },
    { titulo: "self", explicacion: "Referencia al objeto actual." },
    { titulo: "__init__", explicacion: "Constructor que inicializa el objeto." },
    { titulo: "Instancia", explicacion: "Objeto creado a partir de una clase." },
    { titulo: "Atributos", explicacion: "Datos que describen el objeto." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Organización", explicacion: "Código estructurado en objetos." },
      { titulo: "Reutilización", explicacion: "Clases se usan múltiples veces." },
      { titulo: "Modelado real", explicacion: "Representa entidades del mundo real." },
      { titulo: "Mantenimiento", explicacion: "Cambios localizados en clases." }
    ],
    desventajas: [
      { titulo: "Curva", explicacion: "Conceptos abstractos al inicio." },
      { titulo: "Overhead", explicacion: "Más código para problemas simples." },
      { titulo: "Memoria", explicacion: "Objetos consumen más RAM." },
      { titulo: "Diseño", explicacion: "Requiere planificación previa." }
    ]
  },
  cuadroComparativo: {
    titulo: "Programación Procedural vs. POO",
    columnas: ["Aspecto", "Procedural", "POO"],
    filas: [
      ["Enfoque", "Funciones y procedimientos", "Objetos y clases"],
      ["Datos", "Separados de funciones", "Juntos en objetos"],
      ["Reutilización", "Funciones", "Herencia y composición"],
      ["Ejemplo", "C, Pascal", "Python, Java, C#"]
    ]
  },
  videos: [
    { titulo: "POO en Python desde Cero", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v13", duracion: "22:30" },
    { titulo: "Clases y Objetos Explicados", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v14", duracion: "18:45" },
    { titulo: "Atributos y Métodos en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v15", duracion: "14:20" },
    { titulo: "Constructor __init__ en Detalle", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v16", duracion: "12:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema5 = {
  id: "gen-002-2do-t1-5", modulo: "gen-002", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "POO II: Herencia, Polimorfismo y Encapsulamiento",
  introduccion: "Los tres pilares restantes de la POO permiten crear jerarquías de clases, reutilizar código y hacer que un mismo método se comporte diferente según el objeto.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Python soporta herencia múltiple: una clase puede heredar de varias clases padre simultáneamente, algo que Java no permite." },
  paraQueSirve: "• Evitar duplicar código con herencia\n• Crear jerarquías de clases lógicas\n• Implementar interfaces comunes\n• Proteger datos con encapsulamiento",
  desarrollo: {
    subtemas: [
      { titulo: "5.1 Herencia en Python", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>class Animal:\n    def __init__(self, nombre):\n        self.nombre = nombre\n    def hablar(self):\n        return '...'\n\nclass Perro(Animal):\n    def hablar(self):\n        return f'{self.nombre} dice: ¡Guau!'\n\nclass Gato(Animal):\n    def hablar(self):\n        return f'{self.nombre} dice: ¡Miau!'\n\n# Polimorfismo\nanimales = [Perro('Rex'), Gato('Mimi')]\nfor a in animales:\n    print(a.hablar())</pre>" },
      { titulo: "5.2 Encapsulamiento", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Público:</strong> atributo (acceso libre).</li><li><strong>Protegido:</strong> _atributo (convención, no forzado).</li><li><strong>Privado:</strong> __atributo (name mangling).</li><li><strong>@property:</strong> Getter elegante en Python.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Herencia", explicacion: "Clases hijas heredan de padres." },
    { titulo: "Polimorfismo", explicacion: "Mismo método, diferente comportamiento." },
    { titulo: "Encapsulamiento", explicacion: "Protección de datos internos." },
    { titulo: "super()", explicacion: "Llama al método de la clase padre." },
    { titulo: "MRO", explicacion: "Method Resolution Order en herencia múltiple." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "DRY", explicacion: "No duplicar código." },
      { titulo: "Organización", explicacion: "Jerarquías claras." },
      { titulo: "Flexibilidad", explicacion: "Polimorfismo permite código genérico." },
      { titulo: "Protección", explicacion: "Encapsulamiento oculta detalles." }
    ],
    desventajas: [
      { titulo: "Acoplamiento", explicacion: "Hijos dependen del padre." },
      { titulo: "Complejidad", explicacion: "Jerarquías profundas confunden." },
      { titulo: "Fragilidad", explicacion: "Cambios en padre rompen hijos." },
      { titulo: "Diamond problem", explicacion: "Conflicto en herencia múltiple." }
    ]
  },
  cuadroComparativo: {
    titulo: "Herencia vs. Composición",
    columnas: ["Aspecto", "Herencia (ES-UN)", "Composición (TIENE-UN)"],
    filas: [
      ["Relación", "Perro ES-UN Animal", "Carro TIENE-UN Motor"],
      ["Acoplamiento", "Alto", "Bajo"],
      ["Flexibilidad", "Menor", "Mayor"],
      ["Recomendación", "Jerarquías claras", "Reutilización flexible"]
    ]
  },
  videos: [
    { titulo: "Herencia en Python Explicada", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v17", duracion: "18:30" },
    { titulo: "Polimorfismo con Ejemplos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v18", duracion: "14:45" },
    { titulo: "Encapsulamiento y @property", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v19", duracion: "12:20" },
    { titulo: "Herencia Múltiple y MRO", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v20", duracion: "16:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema6 = {
  id: "gen-002-2do-t1-6", modulo: "gen-002", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Estructuras de Datos I: Listas, Tuplas y Conjuntos",
  introduccion: "Las estructuras de datos son formas de organizar información. Dominar listas, tuplas y conjuntos es esencial para escribir código Python eficiente.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Buscar un elemento en una lista toma O(n), pero en un set toma O(1) en promedio. Por eso los sets son ideales para verificar pertenencia." },
  paraQueSirve: "• Elegir la estructura correcta para cada problema\n• Manipular colecciones de datos eficientemente\n• Entender complejidad de operaciones\n• Prepararse para algoritmos más avanzados",
  desarrollo: {
    subtemas: [
      { titulo: "6.1 Listas", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>frutas = ['manzana', 'banana', 'cereza']\nfrutas.append('durazno')      # Agregar al final\nfrutas.insert(1, 'kiwi')      # Insertar en posición\nfrutas.remove('banana')       # Eliminar por valor\nultima = frutas.pop()         # Sacar el último\nprint(frutas[0])              # Primer elemento\nprint(frutas[-1])             # Último elemento\nprint(frutas[1:3])            # Slice (sublista)</pre>" },
      { titulo: "6.2 Tuplas y Conjuntos", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'># Tupla (inmutable)\ncoordenadas = (10, 20)\nx, y = coordenadas  # Desempaquetado\n\n# Conjunto (únicos, no ordenado)\nnumeros = {1, 2, 3, 2, 1}\nprint(numeros)  # {1, 2, 3}\n\n# Operaciones de conjuntos\na = {1, 2, 3}\nb = {3, 4, 5}\nprint(a | b)  # Unión: {1, 2, 3, 4, 5}\nprint(a & b)  # Intersección: {3}\nprint(a - b)  # Diferencia: {1, 2}</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Listas: mutables", explicacion: "Se pueden modificar después de crear." },
    { titulo: "Tuplas: inmutables", explicacion: "No se pueden modificar, más rápidas." },
    { titulo: "Sets: únicos", explicacion: "No permiten duplicados." },
    { titulo: "Orden", explicacion: "Listas y tuplas mantienen orden." },
    { titulo: "Acceso por índice", explicacion: "Listas y tuplas son indexables." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Listas: versátiles", explicacion: "Sirven para casi todo." },
      { titulo: "Tuplas: seguras", explicacion: "Inmutabilidad previene errores." },
      { titulo: "Sets: rápidos", explicacion: "Búsqueda O(1) en promedio." },
      { titulo: "Operaciones", explicacion: "Unión, intersección, diferencia." }
    ],
    desventajas: [
      { titulo: "Listas: lentas búsqueda", explicacion: "O(n) para buscar." },
      { titulo: "Tuplas: no modificables", explicacion: "Limitan ciertos usos." },
      { titulo: "Sets: no ordenados", explicacion: "No mantienen posición." },
      { titulo: "Memoria", explicacion: "Sets consumen más RAM." }
    ]
  },
  cuadroComparativo: {
    titulo: "Complejidad de Operaciones",
    columnas: ["Operación", "Lista", "Tupla", "Set"],
    filas: [
      ["Acceso por índice", "O(1)", "O(1)", "N/A"],
      ["Búsqueda", "O(n)", "O(n)", "O(1)"],
      ["Inserción al final", "O(1)", "No permite", "O(1)"],
      ["Eliminar", "O(n)", "No permite", "O(1)"],
      ["Memoria", "Media", "Baja", "Alta"]
    ]
  },
  videos: [
    { titulo: "Listas en Python a Fondo", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v21", duracion: "16:30" },
    { titulo: "Tuplas vs. Listas: Cuándo Usar Cada Una", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v22", duracion: "11:45" },
    { titulo: "Sets y Operaciones de Conjuntos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v23", duracion: "13:20" },
    { titulo: "Métodos de Listas en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v24", duracion: "14:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema7 = {
  id: "gen-002-2do-t1-7", modulo: "gen-002", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Estructuras de Datos II: Diccionarios",
  introduccion: "Los diccionarios son la estructura más poderosa de Python: pares clave-valor que permiten acceso rápido a datos. Son la base de JSON y muchas APIs.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Desde Python 3.7, los diccionarios mantienen el orden de inserción. Antes, el orden era arbitrario." },
  paraQueSirve: "• Almacenar datos con claves significativas\n• Procesar JSON y APIs web\n• Contar frecuencias y agrupar datos\n• Construir aplicaciones reales",
  desarrollo: {
    subtemas: [
      { titulo: "7.1 Operaciones con Diccionarios", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>estudiante = {\n    'nombre': 'Ana',\n    'edad': 20,\n    'carrera': 'Informática'\n}\n\n# Acceso\nprint(estudiante['nombre'])       # Ana\nprint(estudiante.get('nota', 0))  # 0 (valor por defecto)\n\n# Modificar\nestudiante['edad'] = 21\nestudiante['nota'] = 9.5\n\n# Eliminar\ndel estudiante['carrera']\nnota = estudiante.pop('nota')\n\n# Iterar\nfor clave, valor in estudiante.items():\n    print(f'{clave}: {valor}')</pre>" },
      { titulo: "7.2 Casos de Uso Comunes", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Contar frecuencias:</strong> <code>collections.Counter</code></li><li><strong>Cache:</strong> Memorizar resultados de funciones.</li><li><strong>Configuración:</strong> Parámetros de aplicación.</li><li><strong>JSON:</strong> <code>json.loads()</code> retorna diccionario.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Claves únicas", explicacion: "No puede haber dos claves iguales." },
    { titulo: "Acceso O(1)", explicacion: "Búsqueda instantánea por clave." },
    { titulo: "Mutables", explicacion: "Se pueden modificar." },
    { titulo: "Ordenadas (3.7+)", explicacion: "Mantienen orden de inserción." },
    { titulo: "Anidables", explicacion: "Diccionarios dentro de diccionarios." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Acceso rápido", explicacion: "O(1) por clave." },
      { titulo: "Legibilidad", explicacion: "Código auto-documentado con claves." },
      { titulo: "Flexibilidad", explicacion: "Valores de cualquier tipo." },
      { titulo: "JSON nativo", explicacion: "Conversión directa a/desde JSON." }
    ],
    desventajas: [
      { titulo: "Memoria", explicacion: "Consumen más que listas." },
      { titulo: "Claves inmutables", explicacion: "No se pueden usar listas como claves." },
      { titulo: "Orden limitado", explicacion: "Antes de 3.7 no había orden." },
      { titulo: "Búsqueda por valor", explicacion: "O(n), no eficiente." }
    ]
  },
  cuadroComparativo: {
    titulo: "Diccionario vs. Lista",
    columnas: ["Característica", "Diccionario", "Lista"],
    filas: [
      ["Acceso", "Por clave (O(1))", "Por índice (O(1))"],
      ["Búsqueda", "Por clave (O(1))", "Por valor (O(n))"],
      ["Orden", "Por inserción (3.7+)", "Por posición"],
      ["Uso ideal", "Datos con etiquetas", "Secuencias ordenadas"],
      ["JSON", "Objeto {}", "Array []"]
    ]
  },
  videos: [
    { titulo: "Diccionarios en Python a Fondo", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v25", duracion: "15:30" },
    { titulo: "Métodos de Diccionarios", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v26", duracion: "12:45" },
    { titulo: "Diccionarios y JSON", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v27", duracion: "14:20" },
    { titulo: "collections: Counter, defaultdict", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v28", duracion: "11:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema8 = {
  id: "gen-002-2do-t1-8", modulo: "gen-002", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Estructuras de Datos III: Pilas y Colas",
  introduccion: "Pilas (LIFO) y colas (FIFO) son estructuras fundamentales en ciencias de la computación. Se usan en navegación web, impresión de documentos, BFS/DFS y más.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El botón 'Atrás' de tu navegador usa una pila. Cada página visitada se apila, y al presionar Atrás se desapila la última." },
  paraQueSirve: "• Implementar algoritmos clásicos (DFS, BFS)\n• Entender cómo funcionan sistemas reales\n• Resolver problemas de programación\n• Prepararse para entrevistas técnicas",
  desarrollo: {
    subtemas: [
      { titulo: "8.1 Pilas (Stack - LIFO)", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'># Last In, First Out\npila = []\n\n# Apilar (push)\npila.append('plato1')\npila.append('plato2')\npila.append('plato3')\n\n# Desapilar (pop)\nultimo = pila.pop()  # 'plato3'\nprint(pila)  # ['plato1', 'plato2']\n\n# Ver cima\nprint(pila[-1])  # 'plato2'</pre>" },
      { titulo: "8.2 Colas (Queue - FIFO)", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>from collections import deque\n\n# First In, First Out\ncola = deque()\n\n# Encolar\ncola.append('cliente1')\ncola.append('cliente2')\ncola.append('cliente3')\n\n# Desencolar\nprimero = cola.popleft()  # 'cliente1'\nprint(cola)  # deque(['cliente2', 'cliente3'])</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Pila: LIFO", explicacion: "El último en entrar es el primero en salir." },
    { titulo: "Cola: FIFO", explicacion: "El primero en entrar es el primero en salir." },
    { titulo: "Operaciones básicas", explicacion: "push/pop para pilas, enqueue/dequeue para colas." },
    { titulo: "Tamaño dinámico", explicacion: "Crece según necesidad." },
    { titulo: "Restricción de acceso", explicacion: "Solo se accede por un extremo (o dos en colas)." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Simplicidad", explicacion: "Fáciles de implementar." },
      { titulo: "Eficiencia", explicacion: "Operaciones O(1)." },
      { titulo: "Algoritmos", explicacion: "Base de DFS, BFS, etc." },
      { titulo: "Sistemas reales", explicacion: "Navegadores, impresoras, call centers." }
    ],
    desventajas: [
      { titulo: "Acceso limitado", explicacion: "No se puede acceder al medio." },
      { titulo: "Tamaño fijo (arrays)", explicacion: "Implementación con array tiene límite." },
      { titulo: "Overflow", explicacion: "Pila llena causa error." },
      { titulo: "Underflow", explicacion: "Sacar de pila/cola vacía causa error." }
    ]
  },
  cuadroComparativo: {
    titulo: "Pila vs. Cola",
    columnas: ["Característica", "Pila (Stack)", "Cola (Queue)"],
    filas: [
      ["Orden", "LIFO (Last In First Out)", "FIFO (First In First Out)"],
      ["Operaciones", "push/pop (mismo extremo)", "enqueue/dequeue (extremos opuestos)"],
      ["Ejemplo real", "Historial del navegador", "Fila del supermercado"],
      ["Algoritmo", "DFS (búsqueda en profundidad)", "BFS (búsqueda en amplitud)"],
      ["Implementación Python", "list.append/pop", "collections.deque"]
    ]
  },
  videos: [
    { titulo: "Pilas y Colas Explicadas", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v29", duracion: "14:30" },
    { titulo: "Implementar Pila en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v30", duracion: "11:45" },
    { titulo: "Implementar Cola con deque", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v31", duracion: "10:20" },
    { titulo: "DFS y BFS con Pilas y Colas", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v32", duracion: "18:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema9 = {
  id: "gen-002-2do-t1-9", modulo: "gen-002", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Manejo de Archivos en Python",
  introduccion: "Los programas reales necesitan persistir datos. Python ofrece herramientas simples pero poderosas para leer y escribir archivos de texto, CSV y JSON.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El formato JSON (JavaScript Object Notation) se ha convertido en el estándar para intercambio de datos, reemplazando a XML en la mayoría de aplicaciones modernas." },
  paraQueSirve: "• Guardar datos de forma permanente\n• Leer configuraciones y archivos de entrada\n• Procesar datos en formato CSV o JSON\n• Generar reportes y logs",
  desarrollo: {
    subtemas: [
      { titulo: "9.1 Archivos de Texto", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'># Escribir archivo\nwith open('datos.txt', 'w', encoding='utf-8') as f:\n    f.write('Hola mundo\\n')\n    f.write('Segunda línea\\n')\n\n# Leer archivo completo\nwith open('datos.txt', 'r', encoding='utf-8') as f:\n    contenido = f.read()\n    print(contenido)\n\n# Leer línea por línea\nwith open('datos.txt', 'r') as f:\n    for linea in f:\n        print(linea.strip())</pre>" },
      { titulo: "9.2 CSV y JSON", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>import csv\nimport json\n\n# CSV\nwith open('datos.csv', 'w', newline='') as f:\n    writer = csv.writer(f)\n    writer.writerow(['nombre', 'edad'])\n    writer.writerow(['Ana', 20])\n\n# JSON\ndatos = {'nombre': 'Ana', 'edad': 20}\nwith open('datos.json', 'w') as f:\n    json.dump(datos, f, indent=2)</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Context manager", explicacion: "with cierra el archivo automáticamente." },
    { titulo: "Modos", explicacion: "r (leer), w (escribir), a (añadir), b (binario)." },
    { titulo: "Codificación", explicacion: "Siempre especificar encoding='utf-8'." },
    { titulo: "Iteración", explicacion: "Se puede iterar línea por línea." },
    { titulo: "Rutas", explicacion: "Relativas o absolutas." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Simple", explicacion: "Sintaxis clara con with." },
      { titulo: "Múltiples formatos", explicacion: "TXT, CSV, JSON nativos." },
      { titulo: "Automatización", explicacion: "Procesar miles de archivos." },
      { titulo: "Portabilidad", explicacion: "Funciona en cualquier SO." }
    ],
    desventajas: [
      { titulo: "FileNotFound", explicacion: "Error común si el archivo no existe." },
      { titulo: "Codificación", explicacion: "UTF-8 vs Latin-1 puede causar problemas." },
      { titulo: "Tamaño", explicacion: "Archivos grandes consumen memoria." },
      { titulo: "Seguridad", explicacion: "Leer archivos de usuarios es riesgoso." }
    ]
  },
  cuadroComparativo: {
    titulo: "Formatos de Archivo",
    columnas: ["Formato", "Uso", "Ventaja", "Desventaja"],
    filas: [
      ["TXT", "Texto simple", "Universal", "Sin estructura"],
      ["CSV", "Datos tabulares", "Excel compatible", "Sin tipos"],
      ["JSON", "Datos estructurados", "Web estándar", "Verboso"],
      ["XML", "Datos complejos", "Validación", "Muy verboso"],
      ["Binario", "Imágenes, etc.", "Eficiente", "No legible"]
    ]
  },
  videos: [
    { titulo: "Archivos en Python desde Cero", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v33", duracion: "16:30" },
    { titulo: "CSV y JSON en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v34", duracion: "19:45" },
    { titulo: "Manejo de Errores con Archivos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v35", duracion: "12:20" },
    { titulo: "Rutas y Directorios con pathlib", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v36", duracion: "14:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema10 = {
  id: "gen-002-2do-t1-10", modulo: "gen-002", nivel: "2do", trimestre: 1, unidad: 1,
  titulo: "Proyecto Intermedio: Sistema de Gestión con POO y Archivos",
  introduccion: "Es momento de integrar todo lo aprendido: funciones, POO, manejo de archivos y estructuras de datos en un proyecto real: un sistema de gestión de estudiantes.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los proyectos de portafolio son la forma #1 en que los reclutadores evalúan candidatos junior. Un buen proyecto vale más que 10 certificados." },
  paraQueSirve: "• Consolidar conocimientos del trimestre\n• Crear un proyecto para tu portafolio\n• Practicar trabajo con archivos y POO\n• Prepararte para proyectos más grandes",
  desarrollo: {
    subtemas: [
      { titulo: "10.1 Diseño del Sistema", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Clase Estudiante:</strong> nombre, edad, notas, métodos para calcular promedio.</li><li><strong>Clase SistemaGestion:</strong> agregar, eliminar, buscar, listar estudiantes.</li><li><strong>Persistencia:</strong> Guardar y cargar datos desde JSON.</li><li><strong>Menú:</strong> Interfaz de línea de comandos.</li></ul>" },
      { titulo: "10.2 Estructura del Proyecto", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>sistema_gestion/\n├── estudiante.py      # Clase Estudiante\n├── sistema.py         # Clase SistemaGestion\n├── main.py            # Menú principal\n├── datos.json         # Persistencia\n└── README.md          # Documentación</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Integrador", explicacion: "Usa múltiples conceptos aprendidos." },
    { titulo: "Real", explicacion: "Simula un sistema real de gestión." },
    { titulo: "Documentado", explicacion: "README claro y completo." },
    { titulo: "Modular", explicacion: "Código separado en archivos." },
    { titulo: "Persistente", explicacion: "Datos se guardan en JSON." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Aprendizaje profundo", explicacion: "Aplicar teoría en práctica." },
      { titulo: "Portafolio", explicacion: "Demostrar habilidades a empleadores." },
      { titulo: "Confianza", explicacion: "Completar un proyecto real." },
      { titulo: "Base", explicacion: "Prepara para proyectos más grandes." }
    ],
    desventajas: [
      { titulo: "Tiempo", explicacion: "Proyectos completos toman semanas." },
      { titulo: "Frustración", explicacion: "Bugs y problemas inesperados." },
      { titulo: "Alcance", explicacion: "Fácil querer hacer demasiado." },
      { titulo: "Perfeccionismo", explicacion: "Nunca está 'terminado'." }
    ]
  },
  cuadroComparativo: {
    titulo: "Proyecto Junior vs. Senior",
    columnas: ["Aspecto", "Junior", "Senior"],
    filas: [
      ["Alcance", "1-2 funcionalidades", "Sistema completo"],
      ["Tecnologías", "Python básico", "Stack completo"],
      ["Testing", "Manual", "Automatizado"],
      ["Documentación", "Básica", "Completa con diagrams"]
    ]
  },
  videos: [
    { titulo: "Proyecto: Sistema de Gestión en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v37", duracion: "35:30" },
    { titulo: "POO Aplicada: Proyecto Real", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v38", duracion: "28:45" },
    { titulo: "Persistencia con JSON en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v39", duracion: "16:20" },
    { titulo: "Cómo Documentar tu Proyecto", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_v40", duracion: "12:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

export const temasGen002_2do_T1 = [
  tema1, tema2, tema3, tema4, tema5,
  tema6, tema7, tema8, tema9, tema10
];