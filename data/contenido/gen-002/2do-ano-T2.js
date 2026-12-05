/**
 * CONTENIDO: GEN-002 | 2DO AÑO | TRIMESTRE 2
 * Módulo: Pensamiento Computacional y Resolución de Problemas
 * Enfoque: Bases de Datos y Desarrollo Web Frontend
 */

const tema1 = {
  id: "gen-002-2do-t2-1", modulo: "gen-002", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Introducción a las Bases de Datos Relacionales",
  introduccion: "Las bases de datos relacionales organizan la información en tablas conectadas entre sí mediante claves. Son el corazón de la mayoría de aplicaciones modernas.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El modelo relacional fue propuesto por Edgar F. Codd en 1970 en IBM. Hoy, más de 50 años después, sigue siendo la base de sistemas como MySQL, PostgreSQL y Oracle." },
  paraQueSirve: "• Comprender cómo se organiza la información en tablas\n• Diseñar esquemas de bases de datos simples\n• Entender conceptos como clave primaria y foránea\n• Prepararse para aprender SQL",
  desarrollo: {
    subtemas: [
      { titulo: "1.1 Conceptos Fundamentales", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Base de datos:</strong> Colección organizada de información.</li><li><strong>Tabla:</strong> Estructura de filas (registros) y columnas (campos).</li><li><strong>Fila (registro):</strong> Una entrada completa de datos.</li><li><strong>Columna (campo):</strong> Un atributo específico (ej. nombre, edad).</li><li><strong>Clave primaria (PK):</strong> Identificador único de cada fila.</li><li><strong>Clave foránea (FK):</strong> Campo que referencia la PK de otra tabla.</li></ul>" },
      { titulo: "1.2 Relaciones entre Tablas", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Uno a uno (1:1):</strong> Un registro se relaciona con uno solo.</li><li><strong>Uno a muchos (1:N):</strong> Un registro se relaciona con varios (ej. un autor tiene muchos libros).</li><li><strong>Muchos a muchos (N:M):</strong> Requiere tabla intermedia (ej. estudiantes y materias).</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Estructurada", explicacion: "Datos organizados en tablas con esquema fijo." },
    { titulo: "Relacional", explicacion: "Tablas conectadas mediante claves." },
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
    { titulo: "Bases de Datos Relacionales Explicadas", url: "https://www.youtube.com/watch?v=CBVp8sbo1w0", duracion: "04:12" },
    { titulo: "Diseño de Tablas y Relaciones", url: "https://www.youtube.com/watch?v=wMhuWX7WbPA", duracion: "19:02" },
    { titulo: "Claves Primarias y Foráneas", url: "https://www.youtube.com/watch?v=bXK4cjifJQ4", duracion: "02:47" },
    { titulo: "SQL vs NoSQL: ¿Cuál Elegir?", url: "https://www.youtube.com/watch?v=8K1PKSqHFRQ", duracion: "17:14" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema2 = {
  id: "gen-002-2do-t2-2", modulo: "gen-002", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Lenguaje SQL I: Consultas Básicas",
  introduccion: "SQL (Structured Query Language) es el lenguaje estándar para interactuar con bases de datos relacionales. Aprender SELECT, WHERE y ORDER BY es el primer paso.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "SQL fue desarrollado por IBM en los años 70. Hoy, más de 40 años después, sigue siendo el lenguaje más usado para bases de datos relacionales." },
  paraQueSirve: "• Consultar datos de una base de datos\n• Filtrar información con condiciones\n• Ordenar resultados\n• Prepararse para consultas más complejas",
  desarrollo: {
    subtemas: [
      { titulo: "2.1 SELECT: Consultar Datos", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>-- Seleccionar todas las columnas\nSELECT * FROM estudiantes;\n\n-- Seleccionar columnas específicas\nSELECT nombre, edad FROM estudiantes;\n\n-- Con alias\nSELECT nombre AS 'Nombre Completo' FROM estudiantes;</pre>" },
      { titulo: "2.2 WHERE: Filtrar Resultados", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>-- Condición simple\nSELECT * FROM estudiantes WHERE edad > 18;\n\n-- Múltiples condiciones (AND, OR)\nSELECT * FROM estudiantes WHERE edad >= 18 AND carrera = 'Informática';\n\n-- Operadores: =, <>, >, <, >=, <=, LIKE, IN, BETWEEN\nSELECT * FROM estudiantes WHERE nombre LIKE 'A%';</pre>" },
      { titulo: "2.3 ORDER BY: Ordenar", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>-- Orden ascendente (por defecto)\nSELECT * FROM estudiantes ORDER BY nombre;\n\n-- Orden descendente\nSELECT * FROM estudiantes ORDER BY edad DESC;\n\n-- Múltiples columnas\nSELECT * FROM estudiantes ORDER BY carrera ASC, nombre ASC;</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Declarativo", explicacion: "Dices qué quieres, no cómo obtenerlo." },
    { titulo: "Estandarizado", explicacion: "SQL es estándar en todas las BD relacionales." },
    { titulo: "Potente", explicacion: "Permite filtros y ordenamientos complejos." },
    { titulo: "Legible", explicacion: "Sintaxis cercana al lenguaje natural." },
    { titulo: "Case-insensitive", explicacion: "SELECT y select son equivalentes." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Universal", explicacion: "Funciona en MySQL, PostgreSQL, Oracle, etc." },
      { titulo: "Eficiente", explicacion: "Optimizado para grandes volúmenes." },
      { titulo: "Flexible", explicacion: "Combina filtros, ordenamientos y agrupaciones." },
      { titulo: "Integración", explicacion: "Se conecta con Python, Java, PHP, etc." }
    ],
    desventajas: [
      { titulo: "Curva de aprendizaje", explicacion: "Sintaxis puede ser compleja al inicio." },
      { titulo: "Verboso", explicacion: "Consultas largas para operaciones complejas." },
      { titulo: "Dialectos", explicacion: "Cada BD tiene pequeñas diferencias." },
      { titulo: "No para NoSQL", explicacion: "No aplica a bases de datos no relacionales." }
    ]
  },
  cuadroComparativo: {
    titulo: "Operadores SQL Comunes",
    columnas: ["Operador", "Descripción", "Ejemplo"],
    filas: [
      ["=", "Igual", "edad = 20"],
      ["<> o !=", "Diferente", "edad <> 20"],
      [">", "Mayor que", "edad > 18"],
      ["LIKE", "Patrón con % y _", "nombre LIKE 'A%'"],
      ["IN", "En una lista", "edad IN (18, 19, 20)"],
      ["BETWEEN", "En un rango", "edad BETWEEN 18 AND 25"]
    ]
  },
  videos: [
    { titulo: "SQL desde Cero: SELECT y WHERE", url: "https://www.youtube.com/watch?v=jzSXSgVXGMg", duracion: "07:00" },
    { titulo: "Filtros Avanzados con SQL", url: "https://www.youtube.com/watch?v=NIlg7du5ikI", duracion: "17:36" },
    { titulo: "ORDER BY y LIMIT", url: "https://www.youtube.com/watch?v=1Kt5HDyL8SY", duracion: "08:25" },
    { titulo: "Ejercicios Prácticos de SQL Básico", url: "https://www.youtube.com/watch?v=bECscwNLJp0&list=PL5-YFEhXnZhGiu2iOUOwcJsg24UmeC8H-", duracion: "11:39" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema3 = {
  id: "gen-002-2do-t2-3", modulo: "gen-002", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Lenguaje SQL II: Funciones de Agregación, JOINs y Subconsultas",
  introduccion: "SQL avanzado permite combinar datos de múltiples tablas (JOINs), calcular totales (COUNT, SUM, AVG) y hacer consultas dentro de consultas (subconsultas).",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El JOIN es la operación más poderosa de SQL. Permite combinar información de tablas separadas como si fueran una sola, manteniendo la integridad de los datos." },
  paraQueSirve: "• Combinar datos de múltiples tablas\n• Calcular totales, promedios y conteos\n• Hacer consultas anidadas\n• Resolver problemas reales de bases de datos",
  desarrollo: {
    subtemas: [
      { titulo: "3.1 Funciones de Agregación", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>-- Contar registros\nSELECT COUNT(*) FROM estudiantes;\n\n-- Promedio\nSELECT AVG(edad) FROM estudiantes;\n\n-- Suma\nSELECT SUM(nota) FROM calificaciones;\n\n-- Máximo y mínimo\nSELECT MAX(edad), MIN(edad) FROM estudiantes;\n\n-- GROUP BY: agrupar resultados\nSELECT carrera, COUNT(*) FROM estudiantes GROUP BY carrera;</pre>" },
      { titulo: "3.2 JOINs: Combinar Tablas", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>-- INNER JOIN: solo registros coincidentes\nSELECT e.nombre, c.nota\nFROM estudiantes e\nINNER JOIN calificaciones c ON e.id = c.estudiante_id;\n\n-- LEFT JOIN: todos de la izquierda + coincidentes\nSELECT e.nombre, c.nota\nFROM estudiantes e\nLEFT JOIN calificaciones c ON e.id = c.estudiante_id;</pre>" },
      { titulo: "3.3 Subconsultas", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>-- Subconsulta en WHERE\nSELECT nombre FROM estudiantes\nWHERE edad > (SELECT AVG(edad) FROM estudiantes);\n\n-- Subconsulta en FROM\nSELECT * FROM (SELECT nombre, edad FROM estudiantes) AS sub;</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Agregación", explicacion: "COUNT, SUM, AVG, MAX, MIN resumen datos." },
    { titulo: "Agrupación", explicacion: "GROUP BY organiza resultados por categoría." },
    { titulo: "Combinación", explicacion: "JOINs unen tablas relacionadas." },
    { titulo: "Anidamiento", explicacion: "Subconsultas dentro de consultas." },
    { titulo: "Filtrado agrupado", explicacion: "HAVING filtra después de GROUP BY." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Potencia analítica", explicacion: "Calcula totales y promedios al instante." },
      { titulo: "Relaciones", explicacion: "JOINs modelan relaciones del mundo real." },
      { titulo: "Flexibilidad", explicacion: "Subconsultas permiten lógica compleja." },
      { titulo: "Eficiencia", explicacion: "Una consulta reemplaza múltiples pasos." }
    ],
    desventajas: [
      { titulo: "Complejidad", explicacion: "JOINs y subconsultas pueden ser difíciles." },
      { titulo: "Rendimiento", explicacion: "Consultas mal diseñadas son lentas." },
      { titulo: "Legibilidad", explicacion: "Consultas largas son difíciles de mantener." },
      { titulo: "Dependencia de esquema", explicacion: "Cambios en tablas rompen consultas." }
    ]
  },
  cuadroComparativo: {
    titulo: "Tipos de JOIN",
    columnas: ["Tipo", "Resultado", "Uso"],
    filas: [
      ["INNER JOIN", "Solo coincidencias", "Datos relacionados en ambas tablas"],
      ["LEFT JOIN", "Todos de izquierda + coincidencias", "Incluir registros sin relación"],
      ["RIGHT JOIN", "Todos de derecha + coincidencias", "Incluir registros sin relación"],
      ["FULL OUTER JOIN", "Todos de ambas", "Unión completa"],
      ["CROSS JOIN", "Producto cartesiano", "Combinaciones de todas las filas"]
    ]
  },
  videos: [
    { titulo: "Funciones de Agregación en SQL", url: "https://www.youtube.com/watch?v=ZrYr78blpy8", duracion: "05:03" },
    { titulo: "JOINs Explicados con Ejemplos", url: "https://www.youtube.com/watch?v=0BstRqp6Svg", duracion: "07:59" },
    { titulo: "Subconsultas en SQL", url: "https://www.youtube.com/watch?v=xuASGBwNboU", duracion: "15:59" },
    { titulo: "GROUP BY y HAVING", url: "https://www.youtube.com/watch?v=LETxd6z_u50", duracion: "14:14" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema4 = {
  id: "gen-002-2do-t2-4", modulo: "gen-002", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Conexión de Python con Bases de Datos (SQLite)",
  introduccion: "SQLite es una base de datos ligera incluida en Python. Permite crear aplicaciones que almacenan datos de forma permanente sin necesidad de instalar un servidor.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "SQLite es la base de datos más desplegada del mundo. Está en tu teléfono, navegador, y millones de aplicaciones. ¡Más de 1 trillón de instancias activas!" },
  paraQueSirve: "• Crear bases de datos locales con Python\n• Ejecutar consultas SQL desde código\n• Construir aplicaciones con persistencia de datos\n• Prepararse para bases de datos más grandes (MySQL, PostgreSQL)",
  desarrollo: {
    subtemas: [
      { titulo: "4.1 Conexión y Creación de Tablas", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>import sqlite3\n\n# Conectar (crea el archivo si no existe)\nconn = sqlite3.connect('mi_base.db')\ncursor = conn.cursor()\n\n# Crear tabla\ncursor.execute('''\n    CREATE TABLE IF NOT EXISTS estudiantes (\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        nombre TEXT NOT NULL,\n        edad INTEGER,\n        carrera TEXT\n    )\n''')\n\nconn.commit()\nconn.close()</pre>" },
      { titulo: "4.2 Operaciones CRUD", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'># INSERT\ncursor.execute(\"INSERT INTO estudiantes (nombre, edad, carrera) VALUES (?, ?, ?)\", ('Ana', 20, 'Informática'))\n\n# SELECT\ncursor.execute(\"SELECT * FROM estudiantes WHERE carrera = ?\", ('Informática',))\nresultados = cursor.fetchall()\n\n# UPDATE\ncursor.execute(\"UPDATE estudiantes SET edad = ? WHERE nombre = ?\", (21, 'Ana'))\n\n# DELETE\ncursor.execute(\"DELETE FROM estudiantes WHERE id = ?\", (1,))\n\nconn.commit()</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Sin servidor", explicacion: "No requiere instalación de servidor." },
    { titulo: "Archivo único", explicacion: "Toda la BD está en un archivo .db." },
    { titulo: "Incluido en Python", explicacion: "Módulo sqlite3 viene por defecto." },
    { titulo: "SQL estándar", explicacion: "Soporta la mayoría de SQL." },
    { titulo: "Portátil", explicacion: "Funciona en cualquier plataforma." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Simplicidad", explicacion: "Fácil de usar y configurar." },
      { titulo: "Portabilidad", explicacion: "Un solo archivo se puede mover." },
      { titulo: "Rendimiento", explicacion: "Rápido para aplicaciones pequeñas/medianas." },
      { titulo: "Gratis", explicacion: "Open source y sin licencias." }
    ],
    desventajas: [
      { titulo: "Concurrencia limitada", explicacion: "No maneja bien muchos usuarios escribiendo." },
      { titulo: "Sin servidor", explicacion: "No es ideal para aplicaciones web grandes." },
      { titulo: "Tipos limitados", explicacion: "Menos tipos de datos que PostgreSQL." },
      { titulo: "Escalabilidad", explicacion: "No escala horizontalmente." }
    ]
  },
  cuadroComparativo: {
    titulo: "SQLite vs. MySQL vs. PostgreSQL",
    columnas: ["Característica", "SQLite", "MySQL", "PostgreSQL"],
    filas: [
      ["Servidor", "No (archivo)", "Sí", "Sí"],
      ["Uso típico", "Apps pequeñas/móviles", "Web, empresarial", "Empresarial, analítica"],
      ["Concurrencia", "Limitada", "Alta", "Muy alta"],
      ["Costo", "Gratis", "Gratis/Comercial", "Gratis"],
      ["Complejidad", "Muy simple", "Media", "Alta"]
    ]
  },
  videos: [
    { titulo: "SQLite con Python desde Cero", url: "https://www.youtube.com/watch?v=4FDVzF0Z9Yo", duracion: "06:31" },
    { titulo: "CRUD Completo con SQLite", url: "https://www.youtube.com/watch?v=LqApetk4YrU", duracion: "1:39:16" },
    { titulo: "Diseño de Base de Datos para App", url: "https://www.youtube.com/watch?v=0a7jqSCN1vw", duracion: "36:19" },
    { titulo: "SQLite vs MySQL: ¿Cuándo Usar Cada Una?", url: "https://www.youtube.com/watch?v=oiVaBTj6SFk&t=51s", duracion: "04:05" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema5 = {
  id: "gen-002-2do-t2-5", modulo: "gen-002", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Introducción al Desarrollo Web: HTML5 Semántico",
  introduccion: "HTML5 es el lenguaje de marcado que estructura el contenido web. La versión semántica usa etiquetas con significado (header, nav, article) para mejorar accesibilidad y SEO.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "La primera página web fue creada por Tim Berners-Lee en 1991. Aún está disponible en: http://info.cern.ch" },
  paraQueSirve: "• Crear la estructura de cualquier página web\n• Usar etiquetas semánticas para mejor SEO\n• Construir formularios interactivos\n• Prepararse para CSS y JavaScript",
  desarrollo: {
    subtemas: [
      { titulo: "5.1 Estructura Básica de HTML5", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>&lt;!DOCTYPE html&gt;\n&lt;html lang='es'&gt;\n&lt;head&gt;\n    &lt;meta charset='UTF-8'&gt;\n    &lt;meta name='viewport' content='width=device-width, initial-scale=1.0'&gt;\n    &lt;title&gt;Mi Página&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n    &lt;header&gt;Encabezado&lt;/header&gt;\n    &lt;nav&gt;Navegación&lt;/nav&gt;\n    &lt;main&gt;\n        &lt;article&gt;Contenido principal&lt;/article&gt;\n    &lt;/main&gt;\n    &lt;footer&gt;Pie de página&lt;/footer&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre>" },
      { titulo: "5.2 Etiquetas Semánticas", contenido: "<ul style='padding-left:1.5rem;'><li><strong>&lt;header&gt;:</strong> Encabezado de página o sección.</li><li><strong>&lt;nav&gt;:</strong> Menú de navegación.</li><li><strong>&lt;main&gt;:</strong> Contenido principal único.</li><li><strong>&lt;article&gt;:</strong> Contenido independiente (blog post, noticia).</li><li><strong>&lt;section&gt;:</strong> Sección temática.</li><li><strong>&lt;aside&gt;:</strong> Contenido relacionado (sidebar).</li><li><strong>&lt;footer&gt;:</strong> Pie de página o sección.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Semántico", explicacion: "Etiquetas con significado claro." },
    { titulo: "Accesible", explicacion: "Mejor para lectores de pantalla." },
    { titulo: "SEO-friendly", explicacion: "Los motores de búsqueda lo entienden mejor." },
    { titulo: "Multiplataforma", explicacion: "Funciona en todos los navegadores." },
    { titulo: "Extensible", explicacion: "Se combina con CSS y JS." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Legibilidad", explicacion: "Código fácil de entender." },
      { titulo: "SEO", explicacion: "Mejor posicionamiento en buscadores." },
      { titulo: "Accesibilidad", explicacion: "Inclusivo para personas con discapacidad." },
      { titulo: "Mantenimiento", explicacion: "Estructura clara facilita cambios." }
    ],
    desventajas: [
      { titulo: "Sin estilo propio", explicacion: "HTML solo estructura, no diseña." },
      { titulo: "Sin interactividad", explicacion: "Necesita JavaScript para dinamismo." },
      { titulo: "Curva de aprendizaje", explicacion: "Muchas etiquetas para memorizar." },
      { titulo: "Compatibilidad", explicacion: "Algunas etiquetas nuevas no funcionan en navegadores viejos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Etiquetas No Semánticas vs. Semánticas",
    columnas: ["No Semántica", "Semántica", "Uso"],
    filas: [
      ["<div>", "<header>", "Encabezado de página"],
      ["<div>", "<nav>", "Menú de navegación"],
      ["<div>", "<article>", "Contenido independiente"],
      ["<div>", "<footer>", "Pie de página"],
      ["<span>", "<em>", "Texto enfatizado"]
    ]
  },
  videos: [
    { titulo: "HTML5 Semántico Explicado", url: "https://www.youtube.com/watch?v=wx92etmlHtc", duracion: "22:16" },
    { titulo: "Estructura Básica de una Página Web", url: "https://www.youtube.com/watch?v=EvKm8yhM7V8", duracion: "06:22" },
    { titulo: "Formularios en HTML5", url: "https://www.youtube.com/watch?v=tpCOfg1FgPw", duracion: "10:45" },
    { titulo: "Accesibilidad Web con HTML Semántico", url: "https://www.youtube.com/watch?v=FeXpLU515AI", duracion: "04:48" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema6 = {
  id: "gen-002-2do-t2-6", modulo: "gen-002", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Estilos y Diseño Web: CSS3",
  introduccion: "CSS (Cascading Style Sheets) da estilo visual a las páginas HTML. Con CSS3 puedes crear diseños modernos con Flexbox, Grid, animaciones y más.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 94% de las primeras impresiones de un sitio web están relacionadas con el diseño. Un buen CSS puede hacer la diferencia entre que un usuario se quede o se vaya." },
  paraQueSirve: "• Dar estilo visual a páginas HTML\n• Crear diseños modernos con Flexbox y Grid\n• Animar elementos sin JavaScript\n• Construir interfaces atractivas y profesionales",
  desarrollo: {
    subtemas: [
      { titulo: "6.1 Selectores y Propiedades Básicas", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>/* Por etiqueta */\nh1 { color: blue; font-size: 24px; }\n\n/* Por clase */\n.boton { background: green; padding: 10px; }\n\n/* Por ID */\n#principal { width: 100%; }\n\n/* Combinados */\nnav ul li a { text-decoration: none; }</pre>" },
      { titulo: "6.2 Flexbox y Grid", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>/* Flexbox: una dimensión */\n.contenedor {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n}\n\n/* Grid: dos dimensiones */\n.grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 20px;\n}</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Cascada", explicacion: "Los estilos se aplican en orden de especificidad." },
    { titulo: "Herencia", explicacion: "Algunas propiedades se heredan de padres a hijos." },
    { titulo: "Selectores potentes", explicacion: "Clases, IDs, atributos, pseudo-clases." },
    { titulo: "Responsive", explicacion: "Media queries adaptan el diseño." },
    { titulo: "Animaciones", explicacion: "Transiciones y keyframes sin JS." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Separación de preocupaciones", explicacion: "HTML estructura, CSS diseña." },
      { titulo: "Reutilización", explicacion: "Clases se usan en múltiples elementos." },
      { titulo: "Mantenimiento", explicacion: "Cambios en un archivo afectan todo el sitio." },
      { titulo: "Rendimiento", explicacion: "CSS se cachea en el navegador." }
    ],
    desventajas: [
      { titulo: "Curva de aprendizaje", explicacion: "Flexbox y Grid requieren práctica." },
      { titulo: "Compatibilidad", explicacion: "Algunas propiedades no funcionan en navegadores viejos." },
      { titulo: "Especificidad", explicacion: "Reglas complejas pueden sobrescribirse." },
      { titulo: "Depuración", explicacion: "Encontrar qué regla aplica puede ser difícil." }
    ]
  },
  cuadroComparativo: {
    titulo: "Flexbox vs. Grid",
    columnas: ["Característica", "Flexbox", "Grid"],
    filas: [
      ["Dimensión", "Una (fila o columna)", "Dos (filas y columnas)"],
      ["Uso ideal", "Componentes lineales", "Layouts complejos"],
      ["Contenido", "Basado en contenido", "Basado en layout"],
      ["Alineación", "Un eje principal", "Dos ejes simultáneos"],
      ["Ejemplo", "Menú de navegación", "Galería de imágenes"]
    ]
  },
  videos: [
    { titulo: "CSS3 desde Cero", url: "https://www.youtube.com/watch?v=wZniZEbPAzk", duracion: "2:05:27" },
    { titulo: "Flexbox en 15 Minutos", url: "https://www.youtube.com/watch?v=QFXSgGg-HWo", duracion: "15:54" },
    { titulo: "CSS Grid Layout Completo", url: "https://www.youtube.com/watch?v=-kgGATnsPbs", duracion: "20:15" },
    { titulo: "Animaciones en CSS", url: "https://www.youtube.com/watch?v=8Jh2K3tq5n0", duracion: "20:25" },
    { titulo: "Transiciones en CSS", url: "https://www.youtube.com/watch?v=jdGpehoFoWA", duracion: "10:05" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema7 = {
  id: "gen-002-2do-t2-7", modulo: "gen-002", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Diseño Web Responsivo (Mobile First)",
  introduccion: "El diseño responsivo adapta la página a cualquier tamaño de pantalla. Mobile First diseña primero para móviles y luego escala a pantallas grandes.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más del 60% del tráfico web mundial proviene de dispositivos móviles. Un sitio no responsivo pierde más de la mitad de sus visitantes potenciales." },
  paraQueSirve: "• Crear sitios que se adapten a móviles, tablets y desktop\n• Aplicar la filosofía Mobile First\n• Usar Media Queries correctamente\n• Mejorar la experiencia de usuario en todos los dispositivos",
  desarrollo: {
    subtemas: [
      { titulo: "7.1 Viewport y Meta Tags", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>&lt;meta name='viewport' content='width=device-width, initial-scale=1.0'&gt;\n\n/* Esta etiqueta le dice al navegador que\n   use el ancho real del dispositivo */</pre>" },
      { titulo: "7.2 Media Queries", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>/* Mobile First: estilos base para móvil */\n.contenedor { width: 100%; padding: 10px; }\n\n/* Tablet: 768px en adelante */\n@media (min-width: 768px) {\n    .contenedor { width: 750px; padding: 20px; }\n}\n\n/* Desktop: 1024px en adelante */\n@media (min-width: 1024px) {\n    .contenedor { width: 960px; padding: 30px; }\n}</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Fluido", explicacion: "Elementos se adaptan al ancho disponible." },
    { titulo: "Flexible", explicacion: "Imágenes y videos escalan proporcionalmente." },
    { titulo: "Breakpoints", explicacion: "Puntos donde el diseño cambia." },
    { titulo: "Mobile First", explicacion: "Diseñar desde lo pequeño hacia lo grande." },
    { titulo: "Unitario", explicacion: "Un solo código para todos los dispositivos." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Un solo sitio", explicacion: "No necesitas versiones separadas." },
      { titulo: "SEO", explicacion: "Google prefiere sitios responsivos." },
      { titulo: "Mantenimiento", explicacion: "Un solo código que mantener." },
      { titulo: "Experiencia", explicacion: "Usuarios felices en cualquier dispositivo." }
    ],
    desventajas: [
      { titulo: "Complejidad", explicacion: "Diseñar para todos los tamaños es difícil." },
      { titulo: "Rendimiento", explicacion: "Cargar todo el CSS puede ser pesado." },
      { titulo: "Tiempo", explicacion: "Desarrollar responsivo toma más tiempo." },
      { titulo: "Limitaciones", explicacion: "Algunos diseños no escalan bien." }
    ]
  },
  cuadroComparativo: {
    titulo: "Mobile First vs. Desktop First",
    columnas: ["Aspecto", "Mobile First", "Desktop First"],
    filas: [
      ["Enfoque", "Diseñar para móvil primero", "Diseñar para desktop primero"],
      ["Media Queries", "min-width (creciente)", "max-width (decreciente)"],
      ["Rendimiento", "Carga solo lo necesario", "Puede cargar de más"],
      ["UX", "Prioriza contenido esencial", "Puede sobrecargar móvil"],
      ["Recomendación", "✅ Estándar actual", "❌ Obsoleto"]
    ]
  },
  videos: [
    { titulo: "Diseño Responsivo desde Cero", url: "https://www.youtube.com/watch?v=yneuaVjotO8", duracion: "14:12" },
    { titulo: "Mobile First Explicado", url: "https://www.youtube.com/watch?v=U5Ppor3Jpcs", duracion: "41:47" },
    { titulo: "Media Queries en la Práctica", url: "https://www.youtube.com/watch?v=yneuaVjotO8&t=3s", duracion: "14:12" },
    { titulo: "Frameworks CSS: Bootstrap vs. Tailwind", url: "https://www.youtube.com/watch?v=8qXpyKlMiPc", duracion: "12:31" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema8 = {
  id: "gen-002-2do-t2-8", modulo: "gen-002", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Introducción a JavaScript: Variables, Tipos y Operadores",
  introduccion: "JavaScript es el lenguaje de la web. Añade interactividad a las páginas HTML, permitiendo respuestas a eventos, validaciones y manipulación dinámica del contenido.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "JavaScript fue creado por Brendan Eich en solo 10 días en 1995. Hoy es el lenguaje de programación más usado en el mundo, según GitHub y Stack Overflow." },
  paraQueSirve: "• Añadir interactividad a páginas web\n• Validar formularios antes de enviar\n• Manipular el contenido dinámicamente\n• Prepararse para frameworks como React",
  desarrollo: {
    subtemas: [
      { titulo: "8.1 Variables y Tipos de Datos", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>// Declaración de variables\nlet nombre = 'Ana';        // Puede cambiar\nconst PI = 3.1416;         // No puede cambiar\nvar antiguo = 'evitar';    // Forma antigua\n\n// Tipos de datos\nlet numero = 42;           // number\nlet texto = 'Hola';        // string\nlet booleano = true;       // boolean\nlet lista = [1, 2, 3];     // array\nlet objeto = {x: 1};       // object\nlet nulo = null;           // null\nlet indefinido;            // undefined</pre>" },
      { titulo: "8.2 Operadores", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>// Aritméticos: +, -, *, /, %, **\nlet suma = 5 + 3;          // 8\n\n// Comparación: ==, ===, !=, !==, >, <\nconsole.log(5 === '5');    // false (tipo diferente)\nconsole.log(5 == '5');     // true (solo valor)\n\n// Lógicos: &&, ||, !\nlet adulto = edad >= 18 && tieneID;\n\n// Ternario\nlet mensaje = edad >= 18 ? 'Adulto' : 'Menor';</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Dinámico", explicacion: "Tipos se determinan en tiempo de ejecución." },
    { titulo: "Interpretado", explicacion: "Se ejecuta línea por línea en el navegador." },
    { titulo: "Basado en prototipos", explicacion: "Herencia por prototipos, no clases (hasta ES6)." },
    { titulo: "Multi-paradigma", explicacion: "Soporta POO, funcional e imperativo." },
    { titulo: "Asíncrono", explicacion: "Maneja operaciones sin bloquear (callbacks, promises)." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Universal", explicacion: "Funciona en todos los navegadores." },
      { titulo: "Versátil", explicacion: "Frontend, backend (Node.js), móvil." },
      { titulo: "Comunidad enorme", explicacion: "Millones de desarrolladores y librerías." },
      { titulo: "Demanda laboral", explicacion: "Uno de los lenguajes más solicitados." }
    ],
    desventajas: [
      { titulo: "Tipado débil", explicacion: "Errores de tipo se detectan en ejecución." },
      { titulo: "Quirks", explicacion: "Comportamientos extraños (== vs ===)." },
      { titulo: "Seguridad", explicacion: "Código visible en el navegador." },
      { titulo: "Rendimiento", explicacion: "Más lento que lenguajes compilados." }
    ]
  },
  cuadroComparativo: {
    titulo: "let vs. const vs. var",
    columnas: ["Característica", "let", "const", "var"],
    filas: [
      ["Ámbito", "Bloque {}", "Bloque {}", "Función"],
      ["Reasignable", "Sí", "No", "Sí"],
      ["Hoisting", "Sí (no inicializado)", "Sí (no inicializado)", "Sí (undefined)"],
      ["Recomendación", "✅ Usar", "✅ Usar para constantes", "❌ Evitar"]
    ]
  },
  videos: [
    { titulo: "JavaScript desde Cero", url: "https://www.youtube.com/watch?v=QoC4RxNIs5M", duracion: "3:58:55" },
    { titulo: "Variables y Tipos de Datos en JS", url: "https://www.youtube.com/watch?v=kXMpu07zjN4", duracion: "11:58" },
    { titulo: "Operadores en JavaScript", url: "https://www.youtube.com/watch?v=A9TBH7tKwVk", duracion: "18:14" },
    { titulo: "let vs. const vs. var Explicado", url: "https://www.youtube.com/watch?v=a8SJJPvkGIE", duracion: "10:44" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema9 = {
  id: "gen-002-2do-t2-9", modulo: "gen-002", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "JavaScript Intermedio: Funciones, DOM y Eventos",
  introduccion: "El DOM (Document Object Model) permite a JavaScript manipular el HTML dinámicamente. Combinado con eventos, crea páginas web interactivas y reactivas.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El DOM es tan importante que sin él, frameworks como React, Vue y Angular no existirían. Todos manipulan el DOM, solo que de forma más eficiente." },
  paraQueSirve: "• Manipular elementos HTML desde JavaScript\n• Responder a interacciones del usuario (clics, teclas)\n• Crear páginas dinámicas sin recargar\n• Prepararse para frameworks modernos",
  desarrollo: {
    subtemas: [
      { titulo: "9.1 Funciones en JavaScript", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>// Función tradicional\nfunction saludar(nombre) {\n    return 'Hola, ' + nombre;\n}\n\n// Función flecha (ES6)\nconst sumar = (a, b) => a + b;\n\n// Función anónima\nconst multiplicar = function(a, b) {\n    return a * b;\n};\n\n// Callback\nsetTimeout(() => console.log('¡Hola!'), 1000);</pre>" },
      { titulo: "9.2 Manipulación del DOM", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>// Seleccionar elementos\nconst titulo = document.getElementById('titulo');\nconst botones = document.querySelectorAll('.boton');\n\n// Modificar contenido\ntitulo.textContent = 'Nuevo título';\ntitulo.innerHTML = '<em>Nuevo título</em>';\n\n// Modificar estilos\ntitulo.style.color = 'blue';\ntitulo.classList.add('activo');\n\n// Crear elementos\nconst nuevo = document.createElement('p');\nnuevo.textContent = 'Párrafo nuevo';\ndocument.body.appendChild(nuevo);</pre>" },
      { titulo: "9.3 Eventos", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>// Escuchar eventos\nconst boton = document.getElementById('miBoton');\nboton.addEventListener('click', function(evento) {\n    console.log('¡Clic!', evento.target);\n});\n\n// Eventos comunes: click, submit, keydown, mouseover\n// Formulario\ndocument.getElementById('miForm').addEventListener('submit', (e) => {\n    e.preventDefault();  // Evita recarga\n    console.log('Formulario enviado');\n});</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Dinámico", explicacion: "Cambia el contenido sin recargar la página." },
    { titulo: "Interactivo", explicacion: "Responde a acciones del usuario." },
    { titulo: "Asíncrono", explicacion: "Maneja operaciones sin bloquear la UI." },
    { titulo: "Basado en eventos", explicacion: "Reacciona a clics, teclas, etc." },
    { titulo: "Manipulador", explicacion: "Puede cambiar cualquier parte del DOM." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Experiencia de usuario", explicacion: "Páginas rápidas y reactivas." },
      { titulo: "Validación", explicacion: "Validar formularios antes de enviar." },
      { titulo: "Interactividad", explicacion: "Animaciones, menús, modales." },
      { titulo: "SPA", explicacion: "Single Page Applications sin recargas." }
    ],
    desventajas: [
      { titulo: "Complejidad", explicacion: "DOM puede ser confuso al inicio." },
      { titulo: "Rendimiento", explicacion: "Muchas manipulaciones ralentizan." },
      { titulo: "Seguridad", explicacion: "XSS si no se sanitiza entrada." },
      { titulo: "Compatibilidad", explicacion: "Algunas APIs no funcionan en navegadores viejos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Métodos de Selección del DOM",
    columnas: ["Método", "Retorna", "Uso"],
    filas: [
      ["getElementById", "Un elemento", "Por ID único"],
      ["getElementsByClassName", "HTMLCollection", "Por clase (vivo)"],
      ["getElementsByTagName", "HTMLCollection", "Por etiqueta (vivo)"],
      ["querySelector", "Primer elemento", "Selector CSS (estático)"],
      ["querySelectorAll", "NodeList", "Todos los que coinciden (estático)"]
    ]
  },
  videos: [
    { titulo: "DOM y JavaScript desde Cero", url: "https://www.youtube.com/watch?v=4ILE0y58J00", duracion: "12:58" },
    { titulo: "Eventos en JavaScript", url: "https://www.youtube.com/watch?v=03eid8Lc8V8", duracion: "24:14" },
    { titulo: "Funciones Flecha (Arrow Functions)", url: "https://www.youtube.com/watch?v=HVEkbCZAuqA", duracion: "05:20" },
    { titulo: "Proyecto: Lista de Tareas con JS", url: "https://www.youtube.com/watch?v=6YMDmZwfaSc", duracion: "43:54" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema10 = {
  id: "gen-002-2do-t2-10", modulo: "gen-002", nivel: "2do", trimestre: 2, unidad: 2,
  titulo: "Proyecto Intermedio: Página Web Dinámica con JS y CSS",
  introduccion: "Integra HTML, CSS y JavaScript en un proyecto real: una página web dinámica con diseño responsivo, interactividad y manipulación del DOM.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los proyectos de portafolio son la forma #1 en que los reclutadores evalúan candidatos junior. Un buen proyecto web vale más que 10 certificados." },
  paraQueSirve: "• Consolidar conocimientos de HTML, CSS y JS\n• Crear un proyecto para tu portafolio\n• Practicar trabajo con DOM y eventos\n• Prepararte para frameworks modernos",
  desarrollo: {
    subtemas: [
      { titulo: "10.1 Ideas de Proyectos", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Lista de tareas:</strong> Agregar, completar y eliminar tareas.</li><li><strong>Calculadora:</strong> Operaciones básicas con diseño moderno.</li><li><strong>Clima app:</strong> Consumir API del clima (tema siguiente).</li><li><strong>Portafolio personal:</strong> Mostrar tus proyectos.</li><li><strong>Juego simple:</strong> Tic-tac-toe, memoria, adivinanza.</li></ul>" },
      { titulo: "10.2 Estructura del Proyecto", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>mi-proyecto/\n├── index.html         # Estructura\n├── css/\n│   └── styles.css     # Estilos\n├── js/\n│   └── app.js         # Lógica\n├── images/            # Recursos\n└── README.md          # Documentación</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Integrador", explicacion: "Usa HTML, CSS y JS juntos." },
    { titulo: "Responsivo", explicacion: "Se adapta a móviles y desktop." },
    { titulo: "Interactivo", explicacion: "Responde a acciones del usuario." },
    { titulo: "Modular", explicacion: "Código separado en archivos." },
    { titulo: "Documentado", explicacion: "README explica el proyecto." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Aprendizaje profundo", explicacion: "Aplicar teoría en práctica." },
      { titulo: "Portafolio", explicacion: "Demostrar habilidades a empleadores." },
      { titulo: "Confianza", explicacion: "Completar un proyecto real." },
      { titulo: "Base", explicacion: "Prepara para frameworks como React." }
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
      ["Tecnologías", "HTML/CSS/JS vanilla", "Frameworks + backend"],
      ["Testing", "Manual", "Automatizado"],
      ["Deploy", "GitHub Pages", "Producción con CI/CD"],
      ["Documentación", "Básica", "Completa con diagrams"]
    ]
  },
  videos: [
    { titulo: "Proyecto: Lista de Tareas con JS", url: "https://www.youtube.com/watch?v=P03OPwNmDKs", duracion: "17:30" },
    { titulo: "Calculadora con HTML, CSS y JS", url: "https://www.youtube.com/watch?v=hZFEgkrOwks", duracion: "24:48" },
    { titulo: "Portafolio Web desde Cero", url: "https://www.youtube.com/watch?v=dqZPS1Ztxb8", duracion: "1:06:44" },
    { titulo: "Deploy en GitHub Pages", url: "https://www.youtube.com/watch?v=e5AwNU3Y2es", duracion: "05:31" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

export const temasGen002_2do_T2 = [
  tema1, tema2, tema3, tema4, tema5,
  tema6, tema7, tema8, tema9, tema10
];