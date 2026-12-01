/**
 * CONTENIDO: GEN-002 | 1ERO BTI | TRIMESTRE 3
 * Módulo: Pensamiento Computacional y Resolución de Problemas
 * Total: 10 Temas - Programación Avanzada y Proyectos
 */

// ═══════════════════════════════════════════════════════
// TEMA 1: Programación Orientada a Objetos (POO)
// ═══════════════════════════════════════════════════════
const tema1 = {
  id: "gen-002-t3-t1",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Programación Orientada a Objetos: Conceptos Fundamentales",
  introduccion: `La Programación Orientada a Objetos (POO) es un paradigma que organiza el software en "objetos" que combinan datos y comportamiento. Es el modelo más usado en desarrollo moderno.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El concepto de POO fue introducido en los años 60 con el lenguaje Simula, pero se popularizó en los 80 con C++ y Java. Hoy, Python, JavaScript y C# usan POO."
  },
  paraQueSirve: `• Organizar código complejo de forma modular
• Reutilizar código mediante herencia
• Modelar entidades del mundo real
• Trabajar en equipo de forma eficiente`,
  desarrollo: {
    subtemas: [
      {
        titulo: "1.1 Los 4 Pilares de la POO",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Abstracción:</strong> Ocultar detalles complejos y mostrar solo lo esencial.</li>
            <li><strong>Encapsulamiento:</strong> Proteger los datos internos de un objeto.</li>
            <li><strong>Herencia:</strong> Crear nuevas clases basadas en existentes.</li>
            <li><strong>Polimorfismo:</strong> Un mismo método se comporta diferente según el objeto.</li>
          </ol>`
      },
      {
        titulo: "1.2 ¿Qué es un Objeto?",
        contenido: `<p>Un objeto es una instancia de una clase. Tiene:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Atributos:</strong> Datos (ej: nombre, edad, color)</li>
            <li><strong>Métodos:</strong> Funciones/acciones (ej: correr(), hablar())</li>
          </ul>
          <p>Ejemplo: Un objeto "Carro" tiene atributos (marca, modelo) y métodos (arrancar(), frenar()).</p>`
      },
      {
        titulo: "1.3 ¿Qué es una Clase?",
        contenido: `<p>Una clase es el "molde" o "plano" para crear objetos. Define qué atributos y métodos tendrán los objetos.</p>
          <pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
# Ejemplo en Python
class Carro:
    def __init__(self, marca, modelo):
        self.marca = marca
        self.modelo = modelo
    
    def arrancar(self):
        print(f"{self.marca} {self.modelo} arrancó")

# Crear objeto
mi_carro = Carro("Toyota", "Corolla")
mi_carro.arrancar()</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Modular", explicacion: "Cada objeto es independiente y autocontenido." },
    { titulo: "Reutilizable", explicacion: "Las clases se pueden usar múltiples veces." },
    { titulo: "Extensible", explicacion: "Se puede heredar y modificar comportamiento." },
    { titulo: "Realista", explicacion: "Modela entidades del mundo real." },
    { titulo: "Organizado", explicacion: "Código más limpio y mantenible." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Organización", explicacion: "Código estructurado en objetos lógicos." },
      { titulo: "Reutilización", explicacion: "Herencia evita duplicar código." },
      { titulo: "Mantenimiento", explicacion: "Cambios localizados en clases específicas." },
      { titulo: "Escalabilidad", explicacion: "Fácil agregar nuevas funcionalidades." }
    ],
    desventajas: [
      { titulo: "Curva de aprendizaje", explicacion: "Conceptos abstractos al inicio." },
      { titulo: "Complejidad", explicacion: "Overhead para problemas simples." },
      { titulo: "Rendimiento", explicacion: "Más consumo de memoria que procedural." },
      { titulo: "Diseño previo", explicacion: "Requiere planificación cuidadosa." }
    ]
  },
  cuadroComparativo: {
    titulo: "Programación Procedural vs. POO",
    columnas: ["Aspecto", "Procedural", "POO"],
    filas: [
      ["Enfoque", "Funciones y procedimientos", "Objetos y clases"],
      ["Datos", "Separados de funciones", "Juntos en objetos"],
      ["Reutilización", "Funciones", "Herencia y composición"],
      ["Ejemplo", "C, Pascal", "Java, Python, C#"],
      ["Ideal para", "Scripts simples", "Sistemas complejos"]
    ]
  },
  videos: [
    { titulo: "POO Explicada Fácil", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v1", duracion: "15:30" },
    { titulo: "Clases y Objetos en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v2", duracion: "18:45" },
    { titulo: "Los 4 Pilares de la POO", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v3", duracion: "20:10" },
    { titulo: "POO vs Programación Procedural", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v4", duracion: "12:25" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 2: Clases y Objetos en Python
// ═══════════════════════════════════════════════════════
const tema2 = {
  id: "gen-002-t3-t2",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Clases y Objetos en Python: Implementación Práctica",
  introduccion: `Python es un lenguaje que soporta POO de forma elegante y sencilla. Aprender a crear clases y objetos en Python es fundamental para desarrollar aplicaciones reales.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "En Python, TODO es un objeto: los números, las listas, las funciones e incluso las clases mismas son objetos."
  },
  paraQueSirve: `• Crear estructuras de datos personalizadas
• Organizar código en módulos reutilizables
• Desarrollar aplicaciones complejas
• Trabajar con frameworks como Django o Flask`,
  desarrollo: {
    subtemas: [
      {
        titulo: "2.1 Crear una Clase en Python",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
class Estudiante:
    # Constructor
    def __init__(self, nombre, edad):
        self.nombre = nombre  # Atributo
        self.edad = edad      # Atributo
    
    # Método
    def presentarse(self):
        print(f"Hola, soy {self.nombre} y tengo {self.edad} años")

# Crear objeto
est1 = Estudiante("Ana", 20)
est1.presentarse()</pre>`
      },
      {
        titulo: "2.2 El Constructor __init__",
        contenido: `<p>El método <code>__init__</code> se ejecuta automáticamente al crear un objeto. Se usa para inicializar atributos.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>self:</strong> Referencia al objeto actual (como "this" en otros lenguajes)</li>
            <li><strong>Parámetros:</strong> Valores que se pasan al crear el objeto</li>
          </ul>`
      },
      {
        titulo: "2.3 Atributos y Métodos",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Atributos de instancia:</strong> Pertenecen a cada objeto (self.nombre)</li>
            <li><strong>Atributos de clase:</strong> Compartidos por todos los objetos</li>
            <li><strong>Métodos de instancia:</strong> Funciones que operan sobre el objeto</li>
            <li><strong>Métodos estáticos:</strong> No necesitan self, son funciones auxiliares</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Sintaxis limpia", explicacion: "Python hace que la POO sea legible." },
    { titulo: "Dinámica", explicacion: "Se pueden agregar atributos en tiempo de ejecución." },
    { titulo: "Múltiple herencia", explicacion: "Una clase puede heredar de varias." },
    { titulo: "Duck typing", explicacion: "Si camina como pato, es un pato." },
    { titulo: "Decoradores", explicacion: "@property, @staticmethod, etc." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Fácil de aprender", explicacion: "Sintaxis intuitiva para POO." },
      { titulo: "Versátil", explicacion: "Sirve para web, datos, IA, etc." },
      { titulo: "Comunidad grande", explicacion: "Muchos recursos y librerías." },
      { titulo: "Rápido desarrollo", explicacion: "Menos código que Java o C++." }
    ],
    desventajas: [
      { titulo: "Velocidad", explicacion: "Más lento que lenguajes compilados." },
      { titulo: "Tipado dinámico", explicacion: "Errores de tipo se detectan en ejecución." },
      { titulo: "GIL", explicacion: "Limita paralelismo real." },
      { titulo: "Consumo de memoria", explicacion: "Objetos Python usan más RAM." }
    ]
  },
  cuadroComparativo: {
    titulo: "Atributos de Instancia vs. Clase",
    columnas: ["Característica", "Instancia (self.x)", "Clase (Clase.x)"],
    filas: [
      ["Pertenencia", "Cada objeto tiene el suyo", "Compartido por todos"],
      ["Modificación", "Afecta solo a ese objeto", "Afecta a todos"],
      ["Uso típico", "Datos únicos (nombre, edad)", "Constantes o contadores"],
      ["Acceso", "self.nombre", "Clase.contador"]
    ]
  },
  videos: [
    { titulo: "Clases en Python desde Cero", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v5", duracion: "22:15" },
    { titulo: "Objetos y Constructores", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v6", duracion: "16:40" },
    { titulo: "Atributos y Métodos en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v7", duracion: "14:20" },
    { titulo: "Proyecto: Sistema de Biblioteca en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v8", duracion: "35:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 3: Herencia y Polimorfismo
// ═══════════════════════════════════════════════════════
const tema3 = {
  id: "gen-002-t3-t3",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Herencia y Polimorfismo: Reutilización de Código",
  introduccion: `La herencia permite crear nuevas clases basadas en existentes, reutilizando código. El polimorfismo permite que un mismo método se comporte diferente según el objeto.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Python soporta herencia múltiple: una clase puede heredar de varias clases padre simultáneamente, algo que Java no permite."
  },
  paraQueSirve: `• Evitar duplicar código
• Crear jerarquías de clases lógicas
• Extender funcionalidad existente
• Implementar interfaces comunes`,
  desarrollo: {
    subtemas: [
      {
        titulo: "3.1 Herencia en Python",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
# Clase padre
class Animal:
    def __init__(self, nombre):
        self.nombre = nombre
    
    def hablar(self):
        print("...")

# Clase hija (hereda de Animal)
class Perro(Animal):
    def hablar(self):
        print(f"{self.nombre} dice: ¡Guau!")

class Gato(Animal):
    def hablar(self):
        print(f"{self.nombre} dice: ¡Miau!")

# Uso
perro = Perro("Rex")
perro.hablar()  # ¡Guau!</pre>`
      },
      {
        titulo: "3.2 Polimorfismo",
        contenido: `<p>El mismo método <code>hablar()</code> se comporta diferente según el objeto:</p>
          <pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
animales = [Perro("Rex"), Gato("Mimi")]

for animal in animales:
    animal.hablar()  # Cada uno habla diferente</pre>`
      },
      {
        titulo: "3.3 super() y Método Padre",
        contenido: `<p>Usar <code>super()</code> para llamar al método de la clase padre:</p>
          <pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
class Estudiante(Persona):
    def __init__(self, nombre, edad, carrera):
        super().__init__(nombre, edad)  # Llama al padre
        self.carrera = carrera</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Reutilización", explicacion: "Código padre se usa en hijos." },
    { titulo: "Extensibilidad", explicacion: "Se puede modificar comportamiento." },
    { titulo: "Jerarquía", explicacion: "Organización lógica de clases." },
    { titulo: "Sobrescritura", explicacion: "Hijos pueden redefinir métodos." },
    { titulo: "Abstracción", explicacion: "Interfaces comunes." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "DRY (Don't Repeat Yourself)", explicacion: "No duplicar código." },
      { titulo: "Organización", explicacion: "Jerarquías claras." },
      { titulo: "Mantenimiento", explicacion: "Cambios en padre afectan hijos." },
      { titulo: "Flexibilidad", explicacion: "Polimorfismo permite código genérico." }
    ],
    desventajas: [
      { titulo: "Acoplamiento", explicacion: "Hijos dependen del padre." },
      { titulo: "Complejidad", explicacion: "Jerarquías muy profundas son confusas." },
      { titulo: "Fragilidad", explicacion: "Cambios en padre pueden romper hijos." },
      { titulo: "Herencia múltiple", explicacion: "Puede causar conflictos (Diamond Problem)." }
    ]
  },
  cuadroComparativo: {
    titulo: "Herencia vs. Composición",
    columnas: ["Aspecto", "Herencia (ES-UN)", "Composición (TIENE-UN)"],
    filas: [
      ["Relación", "Perro ES-UN Animal", "Carro TIENE-UN Motor"],
      ["Acoplamiento", "Alto", "Bajo"],
      ["Flexibilidad", "Menor", "Mayor"],
      ["Recomendación", "Para jerarquías claras", "Para reutilización flexible"]
    ]
  },
  videos: [
    { titulo: "Herencia en Python Explicada", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v9", duracion: "18:30" },
    { titulo: "Polimorfismo con Ejemplos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v10", duracion: "14:45" },
    { titulo: "super() y Método Padre", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v11", duracion: "11:20" },
    { titulo: "Herencia Múltiple en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v12", duracion: "16:15" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 4: Manejo de Archivos
// ═══════════════════════════════════════════════════════
const tema4 = {
  id: "gen-002-t3-t4",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Manejo de Archivos: Lectura y Escritura en Python",
  introduccion: `Los programas reales necesitan persistir datos. El manejo de archivos permite leer y escribir información en disco, desde archivos de texto simples hasta CSV y JSON.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El formato JSON (JavaScript Object Notation) se ha convertido en el estándar para intercambio de datos, reemplazando a XML en la mayoría de aplicaciones modernas."
  },
  paraQueSirve: `• Guardar datos de forma permanente
• Leer configuraciones y archivos de entrada
• Procesar datos en formato CSV o JSON
• Generar reportes y logs`,
  desarrollo: {
    subtemas: [
      {
        titulo: "4.1 Abrir y Cerrar Archivos",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
# Modo tradicional
archivo = open("datos.txt", "r")
contenido = archivo.read()
archivo.close()

# Modo recomendado (with)
with open("datos.txt", "r") as archivo:
    contenido = archivo.read()
# Se cierra automáticamente</pre>`
      },
      {
        titulo: "4.2 Modos de Apertura",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>"r"</strong> (read): Solo lectura (default)</li>
            <li><strong>"w"</strong> (write): Escritura (sobrescribe)</li>
            <li><strong>"a"</strong> (append): Agregar al final</li>
            <li><strong>"x"</strong> (create): Crear (falla si existe)</li>
            <li><strong>"b"</strong> (binary): Modo binario</li>
          </ul>`
      },
      {
        titulo: "4.3 Trabajar con CSV y JSON",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
import csv
import json

# Leer CSV
with open("datos.csv") as f:
    lector = csv.reader(f)
    for fila in lector:
        print(fila)

# Leer JSON
with open("datos.json") as f:
    datos = json.load(f)
    print(datos["nombre"])</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Persistencia", explicacion: "Los datos sobreviven al cierre del programa." },
    { titulo: "Formatos variados", explicacion: "Texto, CSV, JSON, XML, binario." },
    { titulo: "Context managers", explicacion: "with asegura cierre correcto." },
    { titulo: "Excepciones", explicacion: "Manejar FileNotFoundError, etc." },
    { titulo: "Rutas", explicacion: "Relativas vs. absolutas." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Simple en Python", explicacion: "Sintaxis clara con with." },
      { titulo: "Múltiples formatos", explicacion: "CSV, JSON, XML nativos." },
      { titulo: "Automatización", explicacion: "Procesar miles de archivos." },
      { titulo: "Portabilidad", explicacion: "Funciona en cualquier SO." }
    ],
    desventajas: [
      { titulo: "Errores de ruta", explicacion: "FileNotFound es común." },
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
    { titulo: "Archivos en Python desde Cero", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v13", duracion: "16:30" },
    { titulo: "CSV y JSON en Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v14", duracion: "19:45" },
    { titulo: "Manejo de Errores con Archivos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v15", duracion: "12:20" },
    { titulo: "Proyecto: Analizador de CSV", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v16", duracion: "25:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 5: Bases de Datos Básicas
// ═══════════════════════════════════════════════════════
const tema5 = {
  id: "gen-002-t3-t5",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Bases de Datos: Fundamentos y SQL Básico",
  introduccion: `Las bases de datos permiten almacenar, organizar y consultar grandes volúmenes de información de forma eficiente. SQL es el lenguaje estándar para interactuar con ellas.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "SQL fue desarrollado por IBM en los años 70. Hoy, más de 40 años después, sigue siendo el lenguaje más usado para bases de datos relacionales."
  },
  paraQueSirve: `• Almacenar datos de forma estructurada
• Consultar información rápidamente
• Mantener integridad de datos
• Soportar aplicaciones multiusuario`,
  desarrollo: {
    subtemas: [
      {
        titulo: "5.1 ¿Qué es una Base de Datos Relacional?",
        contenido: `<p>Organiza datos en <strong>tablas</strong> (como Excel) con:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Filas:</strong> Registros individuales</li>
            <li><strong>Columnas:</strong> Campos o atributos</li>
            <li><strong>Clave primaria:</strong> Identificador único</li>
            <li><strong>Relaciones:</strong> Conexiones entre tablas</li>
          </ul>`
      },
      {
        titulo: "5.2 Comandos SQL Básicos (CRUD)",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
-- CREATE: Crear tabla
CREATE TABLE estudiantes (
    id INTEGER PRIMARY KEY,
    nombre TEXT,
    edad INTEGER
);

-- INSERT: Agregar dato
INSERT INTO estudiantes VALUES (1, 'Ana', 20);

-- SELECT: Consultar
SELECT * FROM estudiantes WHERE edad > 18;

-- UPDATE: Actualizar
UPDATE estudiantes SET edad = 21 WHERE id = 1;

-- DELETE: Eliminar
DELETE FROM estudiantes WHERE id = 1;</pre>`
      },
      {
        titulo: "5.3 SQLite en Python",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
import sqlite3

# Conectar (crea el archivo si no existe)
conn = sqlite3.connect('mi_base.db')
cursor = conn.cursor()

# Crear tabla
cursor.execute('''
    CREATE TABLE IF NOT EXISTS productos (
        id INTEGER PRIMARY KEY,
        nombre TEXT,
        precio REAL
    )
''')

# Insertar
cursor.execute("INSERT INTO productos VALUES (1, 'Laptop', 999.99)")
conn.commit()
conn.close()</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Estructurada", explicacion: "Datos organizados en tablas." },
    { titulo: "Relacional", explicacion: "Tablas conectadas por claves." },
    { titulo: "ACID", explicacion: "Atomicidad, Consistencia, Aislamiento, Durabilidad." },
    { titulo: "Escalable", explicacion: "Maneja millones de registros." },
    { titulo: "Multiusuario", explicacion: "Varios usuarios simultáneos." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Integridad", explicacion: "Reglas y restricciones automáticas." },
      { titulo: "Consultas potentes", explicacion: "SQL permite filtros complejos." },
      { titulo: "Seguridad", explicacion: "Permisos y autenticación." },
      { titulo: "Respaldo", explicacion: "Backups y recuperación." }
    ],
    desventajas: [
      { titulo: "Complejidad", explicacion: "Curva de aprendizaje de SQL." },
      { titulo: "Rigidez", explicacion: "Esquema fijo, difícil de cambiar." },
      { titulo: "Escalabilidad horizontal", explicacion: "Difícil distribuir en múltiples servidores." },
      { titulo: "Costo", explicacion: "Algunas BD comerciales son caras." }
    ]
  },
  cuadroComparativo: {
    titulo: "SQL vs. NoSQL",
    columnas: ["Característica", "SQL (MySQL, PostgreSQL)", "NoSQL (MongoDB)"],
    filas: [
      ["Estructura", "Tablas fijas", "Documentos flexibles"],
      ["Esquema", "Rígido", "Dinámico"],
      ["Escalabilidad", "Vertical", "Horizontal"],
      ["Consultas", "SQL estándar", "Varía por BD"],
      ["Uso típico", "Datos estructurados", "Datos no estructurados"]
    ]
  },
  videos: [
    { titulo: "Bases de Datos desde Cero", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v17", duracion: "25:30" },
    { titulo: "SQL Básico en 30 Minutos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v18", duracion: "32:15" },
    { titulo: "SQLite con Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v19", duracion: "20:40" },
    { titulo: "Diseño de Bases de Datos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v20", duracion: "28:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 6: APIs y Servicios Web
// ═══════════════════════════════════════════════════════
const tema6 = {
  id: "gen-002-t3-t6",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "APIs y Consumo de Servicios Web",
  introduccion: `Las APIs (Application Programming Interfaces) permiten que diferentes aplicaciones se comuniquen entre sí. Consumir APIs es esencial para integrar servicios como mapas, clima, pagos y más.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Cuando usas una app del clima, probablemente está consumiendo una API como OpenWeatherMap. Tu app no mide el clima, solo pide los datos a un servicio especializado."
  },
  paraQueSirve: `• Integrar servicios externos (mapas, pagos, clima)
• Obtener datos en tiempo real
• Conectar frontend con backend
• Automatizar tareas entre sistemas`,
  desarrollo: {
    subtemas: [
      {
        titulo: "6.1 ¿Qué es una API?",
        contenido: `<p>Una API es un conjunto de reglas que permite que dos aplicaciones se comuniquen.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Ejemplo cotidiano:</strong> El mesero es la API entre tú (cliente) y la cocina (servidor)</li>
            <li><strong>APIs web:</strong> Usan HTTP y retornan JSON</li>
            <li><strong>REST:</strong> El estilo más popular de API web</li>
          </ul>`
      },
      {
        titulo: "6.2 Métodos HTTP",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>GET:</strong> Obtener datos (como leer una página)</li>
            <li><strong>POST:</strong> Crear nuevos datos (como enviar un formulario)</li>
            <li><strong>PUT:</strong> Actualizar datos existentes</li>
            <li><strong>DELETE:</strong> Eliminar datos</li>
          </ul>`
      },
      {
        titulo: "6.3 Consumir una API en Python",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
import requests

# Hacer petición GET
respuesta = requests.get("https://api.github.com/users/octocat")

# Verificar éxito
if respuesta.status_code == 200:
    datos = respuesta.json()  # Convertir a diccionario
    print(f"Usuario: {datos['login']}")
    print(f"Repos: {datos['public_repos']}")
else:
    print(f"Error: {respuesta.status_code}")</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "RESTful", explicacion: "Usa verbos HTTP y URLs claras." },
    { titulo: "JSON", explicacion: "Formato de datos estándar." },
    { titulo: "Stateless", explicacion: "Cada petición es independiente." },
    { titulo: "Autenticación", explicacion: "API keys, OAuth, JWT." },
    { titulo: "Documentación", explicacion: "Swagger, Postman." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Integración", explicacion: "Conectar servicios fácilmente." },
      { titulo: "Escalabilidad", explicacion: "Servicios distribuidos." },
      { titulo: "Reutilización", explicacion: "Una API sirve a múltiples clientes." },
      { titulo: "Actualización", explicacion: "Mejoras sin afectar clientes." }
    ],
    desventajas: [
      { titulo: "Dependencia", explicacion: "Si la API cae, tu app falla." },
      { titulo: "Seguridad", explicacion: "Exponer datos sensibles." },
      { titulo: "Rate limiting", explicacion: "Límites de peticiones." },
      { titulo: "Versiones", explicacion: "Cambios pueden romper clientes." }
    ]
  },
  cuadroComparativo: {
    titulo: "Códigos de Estado HTTP",
    columnas: ["Código", "Significado", "Ejemplo"],
    filas: [
      ["200", "OK", "Petición exitosa"],
      ["201", "Created", "Recurso creado"],
      ["400", "Bad Request", "Datos inválidos"],
      ["401", "Unauthorized", "Sin autenticación"],
      ["404", "Not Found", "Recurso no existe"],
      ["500", "Internal Server Error", "Error del servidor"]
    ]
  },
  videos: [
    { titulo: "¿Qué es una API?", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v21", duracion: "12:30" },
    { titulo: "REST APIs Explicadas", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v22", duracion: "18:45" },
    { titulo: "Consumir APIs con Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v23", duracion: "22:10" },
    { titulo: "Postman para Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v24", duracion: "15:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 7: Control de Versiones (Git/GitHub)
// ═══════════════════════════════════════════════════════
const tema7 = {
  id: "gen-002-t3-t7",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Control de Versiones con Git y GitHub",
  introduccion: `Git es el sistema de control de versiones más usado en el mundo. GitHub es la plataforma para almacenar repositorios Git en la nube. Juntos son esenciales para cualquier desarrollador.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Git fue creado por Linus Torvalds (el creador de Linux) en 2005 en solo 10 días. Hoy, más del 90% de los desarrolladores lo usan."
  },
  paraQueSirve: `• Guardar historial de cambios en el código
• Trabajar en equipo sin conflictos
• Revertir errores fácilmente
• Colaborar en proyectos open source`,
  desarrollo: {
    subtemas: [
      {
        titulo: "7.1 Comandos Básicos de Git",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
# Inicializar repositorio
git init

# Ver estado
git status

# Agregar cambios
git add .

# Guardar cambios (commit)
git commit -m "Mi primer commit"

# Ver historial
git log</pre>`
      },
      {
        titulo: "7.2 Trabajar con GitHub",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li>Crear cuenta en github.com</li>
            <li>Crear nuevo repositorio</li>
            <li>Conectar local con remoto:
              <pre style="background:#f4f4f4; padding:0.5rem; margin:0.5rem 0;">git remote add origin URL</pre>
            </li>
            <li>Subir cambios:
              <pre style="background:#f4f4f4; padding:0.5rem; margin:0.5rem 0;">git push -u origin main</pre>
            </li>
          </ol>`
      },
      {
        titulo: "7.3 Ramas (Branches)",
        contenido: `<p>Las ramas permiten trabajar en características sin afectar el código principal:</p>
          <pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
# Crear rama
git branch nueva-feature

# Cambiar a rama
git checkout nueva-feature

# Fusionar con main
git checkout main
git merge nueva-feature</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Distribuido", explicacion: "Cada desarrollador tiene copia completa." },
    { titulo: "Rápido", explicacion: "Operaciones locales, muy veloces." },
    { titulo: "Seguro", explicacion: "SHA-1 para integridad." },
    { titulo: "Ramas", explicacion: "Trabajo paralelo sin conflictos." },
    { titulo: "Open Source", explicacion: "Gratis y comunitario." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Historial completo", explicacion: "Cada cambio está registrado." },
      { titulo: "Trabajo en equipo", explicacion: "Múltiples desarrolladores simultáneos." },
      { titulo: "Revertir cambios", explicacion: "Volver a versiones anteriores." },
      { titulo: "Backup", explicacion: "GitHub sirve como respaldo." }
    ],
    desventajas: [
      { titulo: "Curva de aprendizaje", explicacion: "Comandos pueden confundir al inicio." },
      { titulo: "Conflictos", explicacion: "Merge conflicts requieren resolución manual." },
      { titulo: "Complejidad", explicacion: "Rebase, cherry-pick son avanzados." },
      { titulo: "Tamaño", explicacion: "Repositorios muy grandes son lentos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Git vs. GitHub",
    columnas: ["Característica", "Git", "GitHub"],
    filas: [
      ["Tipo", "Herramienta local", "Plataforma en la nube"],
      ["Función", "Control de versiones", "Alojamiento y colaboración"],
      ["Requiere internet", "No", "Sí"],
      ["Costo", "Gratis", "Gratis (público) / Pago (privado)"],
      ["Alternativas", "Mercurial, SVN", "GitLab, Bitbucket"]
    ]
  },
  videos: [
    { titulo: "Git desde Cero", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v25", duracion: "28:30" },
    { titulo: "GitHub para Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v26", duracion: "22:15" },
    { titulo: "Flujo de Trabajo con Ramas", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v27", duracion: "18:40" },
    { titulo: "Resolver Conflictos de Merge", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v28", duracion: "15:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 8: Desarrollo Web Básico
// ═══════════════════════════════════════════════════════
const tema8 = {
  id: "gen-002-t3-t8",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Desarrollo Web Básico: HTML, CSS y JavaScript",
  introduccion: `El desarrollo web es una de las áreas más demandadas en tecnología. HTML estructura el contenido, CSS lo estiliza y JavaScript le da interactividad.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "La primera página web fue creada por Tim Berners-Lee en 1991. Aún está disponible en: http://info.cern.ch"
  },
  paraQueSirve: `• Crear sitios web y aplicaciones
• Desarrollar frontend de sistemas
• Construir portafolios personales
• Entender cómo funciona internet`,
  desarrollo: {
    subtemas: [
      {
        titulo: "8.1 HTML: La Estructura",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
<!DOCTYPE html>
<html>
<head>
    <title>Mi Página</title>
</head>
<body>
    <h1>Hola Mundo</h1>
    <p>Este es mi primer sitio web.</p>
    <a href="https://google.com">Ir a Google</a>
</body>
</html></pre>`
      },
      {
        titulo: "8.2 CSS: El Estilo",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
/* Seleccionar por etiqueta */
h1 {
    color: blue;
    font-size: 24px;
}

/* Seleccionar por clase */
.boton {
    background: green;
    padding: 10px;
}

/* Seleccionar por ID */
#principal {
    width: 100%;
}</pre>`
      },
      {
        titulo: "8.3 JavaScript: La Interactividad",
        contenido: `<pre style="background:#f4f4f4; padding:1rem; border-radius:5px;">
// Seleccionar elemento
const boton = document.getElementById('miBoton');

// Agregar evento
boton.addEventListener('click', function() {
    alert('¡Hola!');
});

// Modificar contenido
document.getElementById('titulo').textContent = 'Nuevo título';</pre>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "HTML semántico", explicacion: "Etiquetas con significado (header, nav, article)." },
    { titulo: "CSS responsive", explicacion: "Adaptable a móviles y desktop." },
    { titulo: "JS dinámico", explicacion: "Cambia contenido sin recargar." },
    { titulo: "Frameworks", explicacion: "React, Vue, Angular." },
    { titulo: "Full-stack", explicacion: "Frontend + Backend." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Universal", explicacion: "Funciona en cualquier navegador." },
      { titulo: "Demanda laboral", explicacion: "Alta demanda de desarrolladores web." },
      { titulo: "Creativo", explicacion: "Combinar diseño y código." },
      { titulo: "Accesible", explicacion: "Gratis y abierto." }
    ],
    desventajas: [
      { titulo: "Fragmentación", explicacion: "Diferentes navegadores, diferentes comportamientos." },
      { titulo: "Seguridad", explicacion: "Vulnerable a ataques (XSS, CSRF)." },
      { titulo: "Rendimiento", explicacion: "Más lento que apps nativas." },
      { titulo: "Complejidad", explicacion: "Muchos frameworks y herramientas." }
    ]
  },
  cuadroComparativo: {
    titulo: "Frontend vs. Backend",
    columnas: ["Aspecto", "Frontend", "Backend"],
    filas: [
      ["Tecnologías", "HTML, CSS, JS", "Python, Java, Node.js"],
      ["Función", "Lo que ve el usuario", "Lógica y datos"],
      ["Ejemplo", "Botón de login", "Verificar contraseña en BD"],
      ["Frameworks", "React, Vue", "Django, Express"]
    ]
  },
  videos: [
    { titulo: "HTML y CSS desde Cero", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v29", duracion: "45:30" },
    { titulo: "JavaScript para Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v30", duracion: "38:15" },
    { titulo: "Tu Primera Página Web", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v31", duracion: "25:40" },
    { titulo: "Responsive Design con CSS", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v32", duracion: "20:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 9: Proyecto Final Integrador
// ═══════════════════════════════════════════════════════
const tema9 = {
  id: "gen-002-t3-t9",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Proyecto Final: Integrando Todo lo Aprendido",
  introduccion: `Es momento de aplicar todo el conocimiento adquirido en un proyecto real. Este tema te guía en la planificación, desarrollo y presentación de un proyecto integrador.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Los proyectos de portafolio son la forma #1 en que los reclutadores evalúan candidatos junior. Un buen proyecto vale más que 10 certificados."
  },
  paraQueSirve: `• Consolidar conocimientos
• Crear un proyecto para tu portafolio
• Practicar trabajo en equipo
• Prepararte para el mundo laboral`,
  desarrollo: {
    subtemas: [
      {
        titulo: "9.1 Fases del Proyecto",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Análisis:</strong> ¿Qué problema resuelve?</li>
            <li><strong>Diseño:</strong> Diagramas, mockups, arquitectura</li>
            <li><strong>Desarrollo:</strong> Codificación con Git</li>
            <li><strong>Pruebas:</strong> Testing y debugging</li>
            <li><strong>Despliegue:</strong> Publicar en GitHub/Heroku</li>
            <li><strong>Documentación:</strong> README y manual</li>
          </ol>`
      },
      {
        titulo: "9.2 Ideas de Proyectos",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Sistema de biblioteca:</strong> CRUD de libros con Python + SQLite</li>
            <li><strong>App del clima:</strong> Consumir API de OpenWeather</li>
            <li><strong>Portafolio web:</strong> HTML/CSS/JS con tus proyectos</li>
            <li><strong>Calculadora avanzada:</strong> POO con Python</li>
            <li><strong>Chatbot simple:</strong> Procesamiento de texto</li>
          </ul>`
      },
      {
        titulo: "9.3 Buenas Prácticas",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li>Usar Git desde el día 1</li>
            <li>Escribir código limpio y comentado</li>
            <li>Documentar en README.md</li>
            <li>Hacer pruebas unitarias</li>
            <li>Deploy en GitHub Pages o Heroku</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Integrador", explicacion: "Usa múltiples tecnologías." },
    { titulo: "Real", explicacion: "Resuelve un problema real." },
    { titulo: "Documentado", explicacion: "README claro y completo." },
    { titulo: "Versionado", explicacion: "Git con commits significativos." },
    { titulo: "Desplegado", explicacion: "Accesible en internet." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Aprendizaje profundo", explicacion: "Aplicar teoría en práctica." },
      { titulo: "Portafolio", explicacion: "Demostrar habilidades a empleadores." },
      { titulo: "Confianza", explicacion: "Completar un proyecto real." },
      { titulo: "Networking", explicacion: "Compartir en GitHub atrae contactos." }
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
      ["Tecnologías", "1-2 lenguajes", "Stack completo"],
      ["Testing", "Manual", "Automatizado"],
      ["Deploy", "Local", "Producción con CI/CD"],
      ["Documentación", "Básica", "Completa con diagrams"]
    ]
  },
  videos: [
    { titulo: "Cómo Planificar un Proyecto", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v33", duracion: "18:30" },
    { titulo: "De la Idea al Código", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v34", duracion: "25:15" },
    { titulo: "Deploy en GitHub Pages", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v35", duracion: "14:40" },
    { titulo: "Presentación de Proyectos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v36", duracion: "12:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 10: Ética en el Desarrollo de Software
// ═══════════════════════════════════════════════════════
const tema10 = {
  id: "gen-002-t3-t10",
  modulo: "gen-002",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Ética Profesional en el Desarrollo de Software",
  introduccion: `Como desarrolladores, tenemos responsabilidad ética sobre el código que escribimos. Desde privacidad de datos hasta sesgos en IA, nuestras decisiones afectan a millones de personas.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "En 2018, un algoritmo de reclutamiento de Amazon fue descontinuado porque discriminaba contra mujeres. El sesgo estaba en los datos de entrenamiento."
  },
  paraQueSirve: `• Tomar decisiones responsables como desarrollador
• Proteger la privacidad de usuarios
• Evitar sesgos en algoritmos
• Construir tecnología para el bien social`,
  desarrollo: {
    subtemas: [
      {
        titulo: "10.1 Principios Éticos del Desarrollador",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Privacidad:</strong> Proteger datos de usuarios</li>
            <li><strong>Seguridad:</strong> No crear vulnerabilidades intencionales</li>
            <li><strong>Transparencia:</strong> Código abierto cuando sea posible</li>
            <li><strong>Accesibilidad:</strong> Software usable por todos</li>
            <li><strong>Sostenibilidad:</strong> Código eficiente energéticamente</li>
          </ul>`
      },
      {
        titulo: "10.2 Sesgos en Algoritmos",
        contenido: `<p>Los algoritmos pueden perpetuar discriminación:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Sesgo de datos:</strong> Si entrenas con datos sesgados, el modelo será sesgado</li>
            <li><strong>Sesgo de diseño:</strong> Quién diseña el algoritmo influye en sus decisiones</li>
            <li><strong>Ejemplos:</strong> Reconocimiento facial que falla con personas de color</li>
          </ul>`
      },
      {
        titulo: "10.3 Código Abierto vs. Privativo",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Open Source:</strong> Código visible, modificable, distribuible</li>
            <li><strong>Privativo:</strong> Código cerrado, controlado por empresa</li>
            <li><strong>Ética:</strong> ¿Debería el software público ser abierto?</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Responsabilidad", explicacion: "El código afecta vidas reales." },
    { titulo: "Transparencia", explicacion: "Explicar cómo funcionan los algoritmos." },
    { titulo: "Inclusión", explicacion: "Diseñar para todos los usuarios." },
    { titulo: "Sostenibilidad", explicacion: "Código eficiente y mantenible." },
    { titulo: "Legalidad", explicacion: "Cumplir leyes de datos y privacidad." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Confianza", explicacion: "Usuarios confían en software ético." },
      { titulo: "Reputación", explicacion: "Desarrolladores éticos son más contratados." },
      { titulo: "Impacto positivo", explicacion: "Tecnología que mejora el mundo." },
      { titulo: "Cumplimiento legal", explicacion: "Evitar multas y demandas." }
    ],
    desventajas: [
      { titulo: "Costo", explicacion: "Desarrollo ético puede ser más caro." },
      { titulo: "Tiempo", explicacion: "Auditorías y pruebas toman tiempo." },
      { titulo: "Complejidad", explicacion: "Balancear ética con funcionalidad." },
      { titulo: "Subjetividad", explicacion: "No siempre hay respuestas claras." }
    ]
  },
  cuadroComparativo: {
    titulo: "Decisiones Éticas en Desarrollo",
    columnas: ["Situación", "Opción Ética", "Opción No Ética"],
    filas: [
      ["Datos de usuarios", "Encriptar y proteger", "Vender a terceros"],
      ["Algoritmo de IA", "Auditar sesgos", "Ignorar discriminación"],
      ["Bug de seguridad", "Reportar y parchar", "Ocultar para no perder clientes"],
      ["Código de competencia", "Desarrollar desde cero", "Copiar y plagiar"],
      ["Accesibilidad", "Diseñar para todos", "Solo para usuarios 'normales'"]
    ]
  },
  videos: [
    { titulo: "Ética en la Programación", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v37", duracion: "16:30" },
    { titulo: "Sesgos en Algoritmos de IA", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v38", duracion: "22:15" },
    { titulo: "Privacidad y Protección de Datos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v39", duracion: "18:40" },
    { titulo: "Código Abierto: Filosofía y Práctica", url: "https://www.youtube.com/watch?v=ejemplo_gen002_t3_v40", duracion: "20:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-1ero-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// ✅ EXPORTAR TODOS LOS TEMAS DEL TRIMESTRE 3
// ═══════════════════════════════════════════════════════
export const temasGen002_1ero_T3 = [
  tema1, tema2, tema3, tema4, tema5,
  tema6, tema7, tema8, tema9, tema10
];