/**
 * CONTENIDO: GEN-002 | 2DO AÑO | TRIMESTRE 3
 * Módulo: Pensamiento Computacional y Resolución de Problemas
 * Enfoque: Desarrollo Backend, APIs y Buenas Prácticas
 */

const tema1 = {
  id: "gen-002-2do-t3-1", modulo: "gen-002", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Introducción al Desarrollo Backend (Arquitectura Cliente-Servidor)",
  introduccion: "El backend es la parte del software que no ve el usuario pero hace que todo funcione: lógica de negocio, bases de datos, autenticación. Entender la arquitectura cliente-servidor es fundamental para cualquier desarrollador.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cuando abres Google, tu navegador (cliente) envía una petición a los servidores de Google (backend), que procesan la búsqueda en miles de máquinas y devuelven los resultados en milisegundos." },
  paraQueSirve: "• Comprender cómo funciona internet por dentro\n• Diferenciar frontend de backend\n• Entender peticiones HTTP (GET, POST, PUT, DELETE)\n• Prepararse para crear tu propio servidor",
  desarrollo: {
    subtemas: [
      { titulo: "1.1 Arquitectura Cliente-Servidor", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Cliente:</strong> Aplicación que solicita servicios (navegador, app móvil).</li><li><strong>Servidor:</strong> Computadora que procesa peticiones y devuelve respuestas.</li><li><strong>Protocolo HTTP:</strong> Lenguaje común entre cliente y servidor.</li><li><strong>API:</strong> Interfaz que define cómo se comunican.</li></ul>" },
      { titulo: "1.2 Métodos HTTP", contenido: "<ul style='padding-left:1.5rem;'><li><strong>GET:</strong> Obtener datos (leer).</li><li><strong>POST:</strong> Crear nuevos datos.</li><li><strong>PUT/PATCH:</strong> Actualizar datos existentes.</li><li><strong>DELETE:</strong> Eliminar datos.</li><li><strong>CRUD:</strong> Create, Read, Update, Delete - las 4 operaciones básicas.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Separación de responsabilidades", explicacion: "Frontend y backend son independientes." },
    { titulo: "Escalable", explicacion: "Se puede escalar cada parte por separado." },
    { titulo: "Stateless", explicacion: "Cada petición HTTP es independiente." },
    { titulo: "Basado en peticiones", explicacion: "Cliente pide, servidor responde." },
    { titulo: "Multiplataforma", explicacion: "Mismo backend sirve a web, móvil, desktop." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Organización", explicacion: "Código separado por responsabilidades." },
      { titulo: "Seguridad", explicacion: "Lógica sensible no se expone al cliente." },
      { titulo: "Reutilización", explicacion: "Mismo backend para múltiples clientes." },
      { titulo: "Mantenimiento", explicacion: "Se puede actualizar cada parte independientemente." }
    ],
    desventajas: [
      { titulo: "Complejidad", explicacion: "Más componentes que mantener." },
      { titulo: "Latencia", explicacion: "Comunicación por red añade retraso." },
      { titulo: "Dependencia de red", explicacion: "Sin internet, no funciona." },
      { titulo: "Costo de servidor", explicacion: "Requiere infraestructura para hostear." }
    ]
  },
  cuadroComparativo: {
    titulo: "Frontend vs. Backend",
    columnas: ["Aspecto", "Frontend", "Backend"],
    filas: [
      ["Tecnologías", "HTML, CSS, JavaScript", "Python, Node.js, Java, PHP"],
      ["Función", "Lo que ve el usuario", "Lógica y datos"],
      ["Ejemplo", "Botón de login", "Verificar contraseña en BD"],
      ["Frameworks", "React, Vue", "Django, Express, Flask"],
      ["Ejecución", "En navegador", "En servidor"]
    ]
  },
  videos: [
    { titulo: "Arquitectura Cliente-Servidor Explicada", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v1", duracion: "14:30" },
    { titulo: "Frontend vs Backend: Diferencias", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v2", duracion: "11:45" },
    { titulo: "Métodos HTTP: GET, POST, PUT, DELETE", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v3", duracion: "12:20" },
    { titulo: "¿Cómo Funciona Internet por Dentro?", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v4", duracion: "16:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema2 = {
  id: "gen-002-2do-t3-2", modulo: "gen-002", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Creación de APIs RESTful con Python (Flask)",
  introduccion: "Flask es un microframework de Python para crear APIs web. REST (Representational State Transfer) es el estilo arquitectónico más usado para APIs modernas.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Twitter, Netflix y Spotify usan APIs REST. Cada vez que tu app del clima muestra la temperatura, está consumiendo una API REST en segundo plano." },
  paraQueSirve: "• Crear tu propio servidor web en Python\n• Diseñar APIs RESTful\n• Entender rutas, peticiones y respuestas\n• Construir el backend de aplicaciones reales",
  desarrollo: {
    subtemas: [
      { titulo: "2.1 Principios REST", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Recursos:</strong> Todo es un recurso identificado por URL (ej. /usuarios/1).</li><li><strong>Métodos HTTP:</strong> GET, POST, PUT, DELETE para operaciones CRUD.</li><li><strong>Stateless:</strong> Cada petición contiene toda la información necesaria.</li><li><strong>Formato JSON:</strong> Datos se intercambian en JSON.</li></ul>" },
      { titulo: "2.2 Primer API con Flask", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>from flask import Flask, jsonify\n\napp = Flask(__name__)\n\n@app.route('/saludo', methods=['GET'])\ndef saludo():\n    return jsonify({'mensaje': '¡Hola Mundo!'})\n\n@app.route('/usuarios', methods=['GET'])\ndef usuarios():\n    return jsonify([{'id': 1, 'nombre': 'Ana'}])\n\nif __name__ == '__main__':\n    app.run(debug=True)</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Ligero", explicacion: "Flask es minimalista, solo lo necesario." },
    { titulo: "Flexible", explicacion: "Tú eliges qué extensiones usar." },
    { titulo: "Pythonico", explicacion: "Sintaxis clara y legible." },
    { titulo: "Escalable", explicacion: "Desde APIs simples hasta complejas." },
    { titulo: "Comunidad", explicacion: "Miles de extensiones disponibles." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Rápido desarrollo", explicacion: "API funcional en pocas líneas." },
      { titulo: "Fácil aprendizaje", explicacion: "Ideal para principiantes." },
      { titulo: "Documentación", explicacion: "Excelente documentación oficial." },
      { titulo: "JSON nativo", explicacion: " jsonify() convierte dicts a JSON." }
    ],
    desventajas: [
      { titulo: "Menos opiniones", explicacion: "Tú decides la estructura (puede ser abrumador)." },
      { titulo: "No incluye ORM", explicacion: "Necesitas SQLAlchemy aparte." },
      { titulo: "Rendimiento", explicacion: "Más lento que FastAPI en alta concurrencia." },
      { titulo: "Seguridad", explicacion: "Requiere configuración manual." }
    ]
  },
  cuadroComparativo: {
    titulo: "Flask vs. Django vs. FastAPI",
    columnas: ["Framework", "Tipo", "Mejor para", "Curva"],
    filas: [
      ["Flask", "Microframework", "APIs simples y aprendizaje", "Baja"],
      ["Django", "Full-stack", "Aplicaciones completas con admin", "Alta"],
      ["FastAPI", "Moderno", "APIs rápidas con async", "Media"],
      ["Express", "Node.js", "APIs en JavaScript", "Media"]
    ]
  },
  videos: [
    { titulo: "Flask desde Cero: Tu Primera API", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v5", duracion: "22:30" },
    { titulo: "REST API Explicada con Ejemplos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v6", duracion: "18:45" },
    { titulo: "CRUD Completo con Flask", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v7", duracion: "28:20" },
    { titulo: "Probar APIs con Postman", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v8", duracion: "14:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema3 = {
  id: "gen-002-2do-t3-3", modulo: "gen-002", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Consumo de APIs Externas con Python (Requests, JSON)",
  introduccion: "Consumir APIs externas permite integrar servicios de terceros (clima, mapas, pagos) en tus aplicaciones. La librería requests de Python hace esto muy sencillo.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "La API pública de GitHub permite obtener información de cualquier usuario. Por ejemplo, https://api.github.com/users/octocat retorna datos en JSON sobre ese usuario." },
  paraQueSirve: "• Integrar servicios externos en tus aplicaciones\n• Obtener datos en tiempo real (clima, noticias, precios)\n• Automatizar tareas con APIs\n• Construir aplicaciones más potentes",
  desarrollo: {
    subtemas: [
      { titulo: "3.1 Librería Requests", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>import requests\n\n# Petición GET\nrespuesta = requests.get('https://api.github.com/users/octocat')\n\n# Verificar éxito\nif respuesta.status_code == 200:\n    datos = respuesta.json()  # Convertir a dict\n    print(f\"Usuario: {datos['login']}\")\n    print(f\"Repos: {datos['public_repos']}\")\nelse:\n    print(f\"Error: {respuesta.status_code}\")</pre>" },
      { titulo: "3.2 Códigos de Estado HTTP", contenido: "<ul style='padding-left:1.5rem;'><li><strong>2xx (Éxito):</strong> 200 OK, 201 Created.</li><li><strong>3xx (Redirección):</strong> 301 Moved, 302 Found.</li><li><strong>4xx (Error cliente):</strong> 400 Bad Request, 401 Unauthorized, 404 Not Found.</li><li><strong>5xx (Error servidor):</strong> 500 Internal Server Error, 503 Service Unavailable.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Simplicidad", explicacion: "Requests es muy fácil de usar." },
    { titulo: "JSON nativo", explicacion: ".json() convierte respuesta a dict." },
    { titulo: "Manejo de errores", explicacion: "Códigos de estado claros." },
    { titulo: "Autenticación", explicacion: "Soporta API keys, OAuth, tokens." },
    { titulo: "Timeouts", explicacion: "Control de tiempo de espera." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Integración rápida", explicacion: "Pocas líneas para consumir APIs." },
      { titulo: "Datos en tiempo real", explicacion: "Información actualizada siempre." },
      { titulo: "Sin reinventar", explicacion: "Usa servicios ya existentes." },
      { titulo: "Escalabilidad", explicacion: "Accede a infraestructura de terceros." }
    ],
    desventajas: [
      { titulo: "Dependencia", explicacion: "Si la API cae, tu app falla." },
      { titulo: "Rate limiting", explicacion: "Límites de peticiones por minuto." },
      { titulo: "Costos", explicacion: "Algunas APIs son de pago." },
      { titulo: "Cambios", explicacion: "APIs pueden cambiar sin aviso." }
    ]
  },
  cuadroComparativo: {
    titulo: "Códigos HTTP Comunes",
    columnas: ["Código", "Significado", "Cuándo aparece"],
    filas: [
      ["200", "OK", "Petición exitosa"],
      ["201", "Created", "Recurso creado (POST)"],
      ["400", "Bad Request", "Datos inválidos enviados"],
      ["401", "Unauthorized", "Sin autenticación"],
      ["403", "Forbidden", "Sin permisos"],
      ["404", "Not Found", "Recurso no existe"],
      ["500", "Internal Server Error", "Error del servidor"]
    ]
  },
  videos: [
    { titulo: "Consumir APIs con Python Requests", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v9", duracion: "18:30" },
    { titulo: "Códigos de Estado HTTP Explicados", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v10", duracion: "12:45" },
    { titulo: "API del Clima con Python", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v11", duracion: "20:20" },
    { titulo: "Autenticación con API Keys", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v12", duracion: "14:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema4 = {
  id: "gen-002-2do-t3-4", modulo: "gen-002", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Control de Versiones con Git y GitHub (Flujos de Trabajo)",
  introduccion: "Git es esencial para cualquier desarrollador profesional. Permite rastrear cambios, colaborar en equipo y revertir errores. GitHub es la plataforma más popular para alojar repositorios Git.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Git fue creado por Linus Torvalds (creador de Linux) en 2005 en solo 10 días. Hoy, más del 90% de los desarrolladores lo usan diariamente." },
  paraQueSirve: "• Rastrear cambios en tu código\n• Colaborar en equipo sin conflictos\n• Revertir errores fácilmente\n• Construir portafolio profesional en GitHub",
  desarrollo: {
    subtemas: [
      { titulo: "4.1 Comandos Esenciales", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'># Inicializar repositorio\ngit init\n\n# Ver estado\ngit status\n\n# Agregar cambios\ngit add .\n\n# Commit con mensaje\ngit commit -m 'Mi primer commit'\n\n# Ver historial\ngit log --oneline</pre>" },
      { titulo: "4.2 Ramas y Merges", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'># Crear rama\ngit branch nueva-feature\n\n# Cambiar a rama\ngit checkout nueva-feature\n# o git switch nueva-feature\n\n# Fusionar con main\ngit checkout main\ngit merge nueva-feature\n\n# Subir a GitHub\ngit push origin main</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Distribuido", explicacion: "Cada desarrollador tiene copia completa." },
    { titulo: "Rápido", explicacion: "Operaciones locales, muy veloces." },
    { titulo: "Seguro", explicacion: "SHA-1 para integridad de commits." },
    { titulo: "Ramas", explicacion: "Trabajo paralelo sin conflictos." },
    { titulo: "Open Source", explicacion: "Gratis y comunitario." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Historial completo", explicacion: "Cada cambio está registrado." },
      { titulo: "Colaboración", explicacion: "Múltiples desarrolladores simultáneos." },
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
    { titulo: "Git desde Cero: Comandos Esenciales", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v13", duracion: "22:30" },
    { titulo: "Ramas y Merges en Git", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v14", duracion: "18:45" },
    { titulo: "Flujo de Trabajo con GitHub", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v15", duracion: "20:20" },
    { titulo: "Resolver Conflictos de Merge", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v16", duracion: "14:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema5 = {
  id: "gen-002-2do-t3-5", modulo: "gen-002", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Metodologías Ágiles de Desarrollo (Scrum, Kanban, User Stories)",
  introduccion: "Las metodologías ágiles revolucionaron el desarrollo de software. En lugar de planificar todo al inicio, se trabaja en iteraciones cortas adaptándose a cambios.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El Manifiesto Ágil fue firmado en 2001 por 17 desarrolladores. Hoy, el 71% de las organizaciones usan metodologías ágiles según el State of Agile Report." },
  paraQueSirve: "• Trabajar en equipo de forma eficiente\n• Entregar valor al cliente rápidamente\n• Adaptarse a cambios de requisitos\n• Prepararte para el mundo laboral real",
  desarrollo: {
    subtemas: [
      { titulo: "5.1 Valores del Manifiesto Ágil", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Individuos e interacciones</strong> sobre procesos y herramientas.</li><li><strong>Software funcionando</strong> sobre documentación extensiva.</li><li><strong>Colaboración con cliente</strong> sobre negociación contractual.</li><li><strong>Responder al cambio</strong> sobre seguir un plan.</li></ul>" },
      { titulo: "5.2 Scrum y Kanban", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Scrum:</strong> Iteraciones fijas (sprints de 1-4 semanas), roles (Product Owner, Scrum Master, Dev Team), ceremonias (daily, planning, review, retrospective).</li><li><strong>Kanban:</strong> Flujo continuo, tablero visual (To Do, In Progress, Done), sin sprints fijos.</li><li><strong>User Stories:</strong> 'Como [usuario], quiero [acción] para [beneficio]'.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Iterativo", explicacion: "Trabajo en ciclos cortos." },
    { titulo: "Incremental", explicacion: "Entregas parciales funcionales." },
    { titulo: "Adaptativo", explicacion: "Se ajusta a cambios." },
    { titulo: "Colaborativo", explicacion: "Equipo auto-organizado." },
    { titulo: "Centrado en valor", explicacion: "Prioriza lo más importante." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Flexibilidad", explicacion: "Adaptación a cambios rápidos." },
      { titulo: "Entregas tempranas", explicacion: "Valor al cliente desde el inicio." },
      { titulo: "Transparencia", explicacion: "Todos ven el progreso." },
      { titulo: "Mejora continua", explicacion: "Retrospectivas regulares." }
    ],
    desventajas: [
      { titulo: "Requiere disciplina", explicacion: "Sin compromiso, falla." },
      { titulo: "Documentación mínima", explicacion: "Puede ser insuficiente." },
      { titulo: "Difícil estimar", explicacion: "Proyectos grandes son complejos." },
      { titulo: "Depende del equipo", explicacion: "Requiere comunicación constante." }
    ]
  },
  cuadroComparativo: {
    titulo: "Scrum vs. Kanban",
    columnas: ["Aspecto", "Scrum", "Kanban"],
    filas: [
      ["Iteraciones", "Sprints fijos (1-4 sem)", "Flujo continuo"],
      ["Roles", "PO, Scrum Master, Team", "Sin roles definidos"],
      ["Ceremonias", "Daily, planning, review, retro", "Opcionales"],
      ["Cambios", "No durante sprint", "En cualquier momento"],
      ["Métricas", "Velocity", "Lead time, cycle time"]
    ]
  },
  videos: [
    { titulo: "Metodologías Ágiles Explicadas", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v17", duracion: "16:30" },
    { titulo: "Scrum en 15 Minutos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v18", duracion: "15:45" },
    { titulo: "Kanban para Principiantes", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v19", duracion: "12:20" },
    { titulo: "User Stories: Cómo Escribirlas", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v20", duracion: "10:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema6 = {
  id: "gen-002-2do-t3-6", modulo: "gen-002", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Pruebas de Software (Testing) y Depuración (Debugging)",
  introduccion: "El testing asegura que el código funcione correctamente. El debugging encuentra y corrige errores. Juntos son esenciales para software de calidad.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El bug más caro de la historia fue un error de redondeo en 1996 que causó la explosión del cohete Ariane 5 de la ESA, con pérdidas de $370 millones. Un buen testing lo habría prevenido." },
  paraQueSirve: "• Detectar errores antes de que lleguen al usuario\n• Asegurar que el código funcione como se espera\n• Facilitar mantenimiento y cambios futuros\n• Ganar confianza en tu código",
  desarrollo: {
    subtemas: [
      { titulo: "6.1 Tipos de Testing", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Unitarias:</strong> Prueban funciones/métodos individuales.</li><li><strong>Integración:</strong> Prueban cómo interactúan módulos.</li><li><strong>Sistema:</strong> Prueban la aplicación completa.</li><li><strong>Aceptación:</strong> El cliente verifica que cumple requisitos.</li></ul>" },
      { titulo: "6.2 Testing con pytest", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'># archivo test_math.py\ndef sumar(a, b):\n    return a + b\n\n# archivo test_math_test.py\ndef test_sumar():\n    assert sumar(2, 3) == 5\n    assert sumar(-1, 1) == 0\n    assert sumar(0, 0) == 0\n\n# Ejecutar: pytest test_math_test.py</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Automatizable", explicacion: "Tests se ejecutan automáticamente." },
    { titulo: "Repetible", explicacion: "Mismo resultado cada vez." },
    { titulo: "Aislado", explicacion: "Cada test es independiente." },
    { titulo: "Rápido", explicacion: "Tests unitarios deben ser veloces." },
    { titulo: "Legible", explicacion: "Nombre del test describe qué prueba." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Confianza", explicacion: "Cambios sin miedo a romper nada." },
      { titulo: "Documentación", explicacion: "Tests describen comportamiento esperado." },
      { titulo: "Detección temprana", explicacion: "Errores encontrados rápido." },
      { titulo: "Refactorización", explicacion: "Mejorar código con seguridad." }
    ],
    desventajas: [
      { titulo: "Tiempo", explicacion: "Escribir tests toma tiempo." },
      { titulo: "Mantenimiento", explicacion: "Tests también se rompen." },
      { titulo: "Falsa seguridad", explicacion: "100% coverage ≠ 0 bugs." },
      { titulo: "Complejidad", explicacion: "Algunos casos son difíciles de testear." }
    ]
  },
  cuadroComparativo: {
    titulo: "Testing vs. Debugging",
    columnas: ["Aspecto", "Testing", "Debugging"],
    filas: [
      ["Objetivo", "Encontrar errores", "Corregir errores"],
      ["Cuándo", "Antes y después de cambios", "Cuando hay error"],
      ["Automático", "Sí (tests automatizados)", "Manual (generalmente)"],
      ["Herramientas", "pytest, unittest", "Debugger, print, logs"],
      ["Resultado", "Pasa/Falla", "Error corregido"]
    ]
  },
  videos: [
    { titulo: "Testing en Python con pytest", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v21", duracion: "18:30" },
    { titulo: "Debugging con VS Code", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v22", duracion: "14:45" },
    { titulo: "Test-Driven Development (TDD)", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v23", duracion: "16:20" },
    { titulo: "Cobertura de Código con Coverage", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v24", duracion: "12:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema7 = {
  id: "gen-002-2do-t3-7", modulo: "gen-002", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Introducción a Inteligencia Artificial y Machine Learning",
  introduccion: "La IA y el Machine Learning están transformando todas las industrias. Entender sus conceptos básicos te preparará para el futuro tecnológico, incluso si no te especializas en IA.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "El término 'Machine Learning' fue acuñado por Arthur Samuel en 1959. Hoy, ML está en tu teléfono (reconocimiento facial), Netflix (recomendaciones) y Spotify (descubrimiento semanal)." },
  paraQueSirve: "• Comprender cómo funciona la IA que usas diariamente\n• Identificar oportunidades de aplicar ML\n• Prepararte para especializarte en IA/ML\n• Tomar decisiones informadas sobre tecnología",
  desarrollo: {
    subtemas: [
      { titulo: "7.1 Tipos de Aprendizaje", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Supervisado:</strong> Modelo aprende de datos etiquetados (ej. clasificar spam).</li><li><strong>No supervisado:</strong> Modelo encuentra patrones en datos sin etiquetar (ej. agrupar clientes).</li><li><strong>Por refuerzo:</strong> Modelo aprende por ensayo y error con recompensas (ej. juegos, robots).</li></ul>" },
      { titulo: "7.2 scikit-learn en Python", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\n\n# Cargar datos\ndatos = load_iris()\nX_train, X_test, y_train, y_test = train_test_split(\n    datos.data, datos.target, test_size=0.2\n)\n\n# Entrenar modelo\nmodelo = KNeighborsClassifier(n_neighbors=3)\nmodelo.fit(X_train, y_train)\n\n# Predecir\nprecision = modelo.score(X_test, y_test)\nprint(f'Precisión: {precision:.2%}')</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Basado en datos", explicacion: "Aprende de ejemplos, no de reglas." },
    { titulo: "Predictivo", explicacion: "Hace predicciones sobre datos nuevos." },
    { titulo: "Iterativo", explicacion: "Mejora con más datos y entrenamiento." },
    { titulo: "Automático", explicacion: "Encuentra patrones sin programación explícita." },
    { titulo: "Probabilístico", explicacion: "Da predicciones con cierto grado de confianza." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Automatización", explicacion: "Tareas complejas sin programación manual." },
      { titulo: "Escalabilidad", explicacion: "Maneja millones de datos." },
      { titulo: "Precisión", explicacion: "Mejora con más datos." },
      { titulo: "Innovación", explicacion: "Habilita aplicaciones imposibles antes." }
    ],
    desventajas: [
      { titulo: "Datos necesarios", explicacion: "Requiere muchos datos de calidad." },
      { titulo: "Caja negra", explicacion: "Difícil explicar decisiones." },
      { titulo: "Sesgo", explicacion: "Puede perpetuar sesgos de datos." },
      { titulo: "Recursos", explicacion: "Entrenamiento consume mucha CPU/GPU." }
    ]
  },
  cuadroComparativo: {
    titulo: "IA vs. ML vs. Deep Learning",
    columnas: ["Concepto", "Definición", "Ejemplo"],
    filas: [
      ["IA", "Campo amplio de máquinas inteligentes", "Asistentes de voz"],
      ["ML", "Subconjunto de IA que aprende de datos", "Filtro de spam"],
      ["Deep Learning", "ML con redes neuronales profundas", "Reconocimiento facial"],
      ["Reglas tradicionales", "Programación explícita", "Calculadora"]
    ]
  },
  videos: [
    { titulo: "IA y Machine Learning Explicados", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v25", duracion: "16:30" },
    { titulo: "scikit-learn desde Cero", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v26", duracion: "22:45" },
    { titulo: "Tu Primer Modelo de ML", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v27", duracion: "18:20" },
    { titulo: "Ética en Inteligencia Artificial", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v28", duracion: "14:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema8 = {
  id: "gen-002-2do-t3-8", modulo: "gen-002", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Ética en el Desarrollo de Software (Licencias, Código Abierto, Privacidad)",
  introduccion: "Como desarrolladores, tenemos responsabilidad ética sobre el código que escribimos. Desde licencias hasta privacidad de datos, nuestras decisiones afectan a millones de usuarios.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "En 2018, un algoritmo de reclutamiento de Amazon fue descontinuado porque discriminaba contra mujeres. El sesgo estaba en los datos de entrenamiento históricos." },
  paraQueSirve: "• Tomar decisiones responsables como desarrollador\n• Elegir licencias apropiadas para tus proyectos\n• Proteger la privacidad de usuarios\n• Construir tecnología para el bien social",
  desarrollo: {
    subtemas: [
      { titulo: "8.1 Licencias de Software", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Privativas:</strong> Código cerrado, uso restringido (Windows, Photoshop).</li><li><strong>Open Source:</strong> Código visible y modificable (Linux, Firefox).</li><li><strong>Permisivas:</strong> MIT, Apache - uso libre con atribución.</li><li><strong>Copyleft:</strong> GPL - derivados deben ser también open source.</li><li><strong>Creative Commons:</strong> Para contenido (BY, NC, ND, SA).</li></ul>" },
      { titulo: "8.2 Principios Éticos", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Privacidad:</strong> Proteger datos de usuarios (GDPR, LOPDP).</li><li><strong>Transparencia:</strong> Explicar cómo funcionan los algoritmos.</li><li><strong>Inclusión:</strong> Diseñar para todos los usuarios.</li><li><strong>Sostenibilidad:</strong> Código eficiente energéticamente.</li><li><strong>Responsabilidad:</strong> Asumir consecuencias del código.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Responsabilidad", explicacion: "El código afecta vidas reales." },
    { titulo: "Transparencia", explicacion: "Explicar decisiones algorítmicas." },
    { titulo: "Inclusión", explicacion: "Diseñar para todos." },
    { titulo: "Sostenibilidad", explicacion: "Código eficiente." },
    { titulo: "Legalidad", explicacion: "Cumplir leyes de datos." }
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
    { titulo: "Ética en Programación", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v29", duracion: "16:30" },
    { titulo: "Licencias de Software Explicadas", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v30", duracion: "14:45" },
    { titulo: "Privacidad y Protección de Datos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v31", duracion: "18:20" },
    { titulo: "Sesgos Algorítmicos: El Problema Invisible", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v32", duracion: "15:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema9 = {
  id: "gen-002-2do-t3-9", modulo: "gen-002", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Despliegue de Aplicaciones (Hosting, Dominios, CI/CD)",
  introduccion: "Desplegar una aplicación es llevarla de tu computadora a internet para que otros la usen. Desde hosting básico hasta CI/CD profesional, hay muchas opciones.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "GitHub Pages permite hostear sitios web estáticos gratis directamente desde tu repositorio. Miles de portafolios personales están hosteados ahí." },
  paraQueSirve: "• Publicar tus proyectos en internet\n• Elegir el hosting adecuado según necesidad\n• Automatizar despliegues con CI/CD\n• Entender el ciclo completo de desarrollo",
  desarrollo: {
    subtemas: [
      { titulo: "9.1 Opciones de Hosting", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Estático (GitHub Pages, Netlify, Vercel):</strong> Para HTML/CSS/JS. Gratis y rápido.</li><li><strong>Backend (Heroku, Render, Railway):</strong> Para Python, Node.js. Freemium.</li><li><strong>VPS (DigitalOcean, Linode):</strong> Servidor virtual completo. Más control.</li><li><strong>Cloud (AWS, Azure, GCP):</strong> Escalable, profesional. Pay-as-you-go.</li></ul>" },
      { titulo: "9.2 CI/CD Básico", contenido: "<ul style='padding-left:1.5rem;'><li><strong>CI (Integración Continua):</strong> Tests automáticos al hacer push.</li><li><strong>CD (Despliegue Continuo):</strong> Deploy automático si tests pasan.</li><li><strong>GitHub Actions:</strong> CI/CD integrado en GitHub.</li><li><strong>Archivo .github/workflows/deploy.yml:</strong> Define el pipeline.</li></ul>" }
    ]
  },
  caracteristicas: [
    { titulo: "Automatizado", explicacion: "Despliegue sin intervención manual." },
    { titulo: "Reproducible", explicacion: "Mismo resultado cada vez." },
    { titulo: "Rápido", explicacion: "Minutos en vez de horas." },
    { titulo: "Seguro", explicacion: "Tests antes de deploy." },
    { titulo: "Escalable", explicacion: "De 1 a 1000 usuarios sin cambios." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Velocidad", explicacion: "Entregas rápidas al usuario." },
      { titulo: "Confianza", explicacion: "Tests automáticos previenen bugs." },
      { titulo: "Colaboración", explicacion: "Múltiples devs deployan sin conflictos." },
      { titulo: "Rollback", explicacion: "Volver a versión anterior si algo falla." }
    ],
    desventajas: [
      { titulo: "Configuración", explicacion: "Setup inicial complejo." },
      { titulo: "Costo", explicacion: "Servicios profesionales son pagos." },
      { titulo: "Curva", explicacion: "Aprender CI/CD toma tiempo." },
      { titulo: "Dependencia", explicacion: "Si el servicio cae, no hay deploy." }
    ]
  },
  cuadroComparativo: {
    titulo: "Opciones de Hosting",
    columnas: ["Servicio", "Tipo", "Costo", "Mejor para"],
    filas: [
      ["GitHub Pages", "Estático", "Gratis", "Portafolios, docs"],
      ["Netlify", "Estático/Serverless", "Freemium", "Sitios modernos"],
      ["Vercel", "Frontend/Full-stack", "Freemium", "Next.js, React"],
      ["Heroku", "Backend", "Freemium", "Apps Python/Node"],
      ["AWS", "Cloud completo", "Pay-as-you-go", "Empresas grandes"]
    ]
  },
  videos: [
    { titulo: "Deploy en GitHub Pages", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v33", duracion: "14:30" },
    { titulo: "Desplegar en Netlify o Vercel", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v34", duracion: "16:45" },
    { titulo: "CI/CD con GitHub Actions", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v35", duracion: "20:20" },
    { titulo: "Dominios y DNS Explicados", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v36", duracion: "12:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

const tema10 = {
  id: "gen-002-2do-t3-10", modulo: "gen-002", nivel: "2do", trimestre: 3, unidad: 3,
  titulo: "Proyecto Final: Aplicación Web Completa (Frontend + Backend + BD)",
  introduccion: "Es momento de integrar todo lo aprendido en 2do año: Python, bases de datos, frontend, APIs y buenas prácticas en un proyecto completo y funcional.",
  sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los proyectos de portafolio son la forma #1 en que los reclutadores evalúan candidatos junior. Un buen proyecto full-stack vale más que 10 certificados." },
  paraQueSirve: "• Consolidar todos los conocimientos del año\n• Crear un proyecto impresionante para tu portafolio\n• Practicar el ciclo completo de desarrollo\n• Prepararte para el mundo laboral o 3er año",
  desarrollo: {
    subtemas: [
      { titulo: "10.1 Ideas de Proyectos Full-Stack", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Blog personal:</strong> Flask + SQLite + HTML/CSS/JS.</li><li><strong>Lista de tareas con usuarios:</strong> Login, CRUD, persistencia.</li><li><strong>App del clima:</strong> Consumir API externa + guardar favoritos en BD.</li><li><strong>E-commerce básico:</strong> Productos, carrito, checkout simulado.</li><li><strong>Chat en tiempo real:</strong> WebSockets con Flask-SocketIO.</li></ul>" },
      { titulo: "10.2 Estructura del Proyecto", contenido: "<pre style='background:#f4f4f4; padding:1rem; border-radius:5px;'>mi-app-fullstack/\n├── backend/\n│   ├── app.py          # Flask app\n│   ├── models.py       # Modelos de BD\n│   ├── routes.py       # Rutas API\n│   └── requirements.txt\n├── frontend/\n│   ├── index.html\n│   ├── css/style.css\n│   └── js/app.js\n├── database/\n│   └── app.db\n├── tests/\n│   └── test_app.py\n└── README.md</pre>" }
    ]
  },
  caracteristicas: [
    { titulo: "Full-stack", explicacion: "Frontend + Backend + BD." },
    { titulo: "Funcional", explicacion: "Funciona de principio a fin." },
    { titulo: "Desplegado", explicacion: "Accesible en internet." },
    { titulo: "Documentado", explicacion: "README claro y completo." },
    { titulo: "Testeado", explicacion: "Tests básicos incluidos." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Aprendizaje profundo", explicacion: "Integra todos los conocimientos." },
      { titulo: "Portafolio", explicacion: "Demuestra habilidades completas." },
      { titulo: "Confianza", explicacion: "Completar proyecto real." },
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
      ["Tecnologías", "Flask + SQLite + HTML/CSS/JS", "Stack completo + cloud"],
      ["Testing", "Manual", "Automatizado"],
      ["Deploy", "GitHub Pages o Heroku", "Producción con CI/CD"],
      ["Documentación", "Básica", "Completa con diagrams"]
    ]
  },
  videos: [
    { titulo: "Proyecto Full-Stack desde Cero", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v37", duracion: "45:30" },
    { titulo: "Flask + SQLite + Frontend", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v38", duracion: "38:15" },
    { titulo: "Deploy de App Full-Stack", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v39", duracion: "25:40" },
    { titulo: "Presentación Efectiva de Proyectos", url: "https://www.youtube.com/watch?v=ejemplo_gen002_2do_t3_v40", duracion: "14:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-002-2do-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

export const temasGen002_2do_T3 = [
  tema1, tema2, tema3, tema4, tema5,
  tema6, tema7, tema8, tema9, tema10
];