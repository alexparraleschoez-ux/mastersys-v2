/**
 * CONFIGURACIÓN GLOBAL DEL SISTEMA
 * Centraliza rutas, metadatos, parámetros y usuarios de la plataforma.
 *
 * 🤖 v2 — Agregado módulo de Robótica (2do EGB → 3ro BGU)
 * 🔒 v2 — Niveles canónicos para bloqueo por estudiante
 */

export const CONFIG = {
  // Información general
  APP_NAME: "Soporte Informático BTI",
  VERSION: "1.2.0", // 🤖 Actualizado para incluir Robótica

  // Configuración de evaluaciones
  EVALUACIONES: {
    TIEMPO_POR_PREGUNTA_SEGUNDOS: 110,
    PUNTOS_POR_PREGUNTA: 1,
    MINIMO_APROBACION: 7,
    BANCO_PREGUNTAS_TOTAL: 30,
    PREGUNTAS_MINI_QUIZ: 5,
    PREGUNTAS_UNIDAD_QUIZ: 10
  },

  // ============================================================
  // 🤖 DEFINICIÓN DE MÓDULOS GENÉRICOS
  // Incluye Robótica como módulo transversal (2do EGB → 3ro BGU)
  // ============================================================
  MODULOS_GENERICOS: [
    {
      id: "gen-001",
      nombre: "Fundamentos de las TIC",
      niveles: ["1ero", "2do"], // Legacy BTI
      rutaContenido: "./data/contenido/gen-001/",
      rutaEvaluaciones: "./evaluaciones/por-tema/gen-001/",
      rutaQuizUnidad: "./evaluaciones/por-unidad/gen-001/"
    },
    {
      id: "gen-002",
      nombre: "Pensamiento Computacional",
      niveles: ["1ero", "2do"],
      rutaContenido: "./data/contenido/gen-002/",
      rutaEvaluaciones: "./evaluaciones/por-tema/gen-002/",
      rutaQuizUnidad: "./evaluaciones/por-unidad/gen-002/"
    },
    {
      id: "gen-003",
      nombre: "Ética, Legislación y Ciudadanía Digital",
      niveles: ["1ero"],
      rutaContenido: "./data/contenido/gen-003/",
      rutaEvaluaciones: "./evaluaciones/por-tema/gen-003/",
      rutaQuizUnidad: "./evaluaciones/por-unidad/gen-003/"
    },
    // 🤖 NUEVO: Robótica (transversal a todos los niveles K-12)
    {
      id: "robotica",
      nombre: "Robótica",
      // 🔒 IDs canónicos: 2do EGB → 3ro BGU
      niveles: [
        "bas-02", "bas-03", "bas-04", "bas-05", "bas-06",
        "bas-07", "bas-08", "bas-09", "bas-10",
        "bgu-01", "bgu-02", "bgu-03"
      ],
      rutaContenido: "./data/contenido/robotica/",
      rutaEvaluaciones: "./evaluaciones/por-tema/robotica/",
      rutaQuizUnidad: "./evaluaciones/por-unidad/robotica/",
      rutaSimuladores: "./simuladores/robotica/"
    }
  ],

  // Definición de Módulos de Especialización (BTI)
  MODULOS_ESPECIALIZACION: [
    {
      id: "esp-001",
      nombre: "Sistemas Operativos y Aplicaciones",
      niveles: ["1ero", "2do", "3ro"],
      rutaContenido: "./data/contenido/esp-001/",
      rutaEvaluaciones: "./evaluaciones/por-tema/esp-001/",
      rutaQuizUnidad: "./evaluaciones/por-unidad/esp-001/",
      rutaSimuladores: "./simuladores/esp-001-sistemas-operativos/"
    },
    {
      id: "esp-002",
      nombre: "Mantenimiento Preventivo y Correctivo",
      niveles: ["2do", "3ro"],
      rutaContenido: "./data/contenido/esp-002/",
      rutaEvaluaciones: "./evaluaciones/por-tema/esp-002/",
      rutaQuizUnidad: "./evaluaciones/por-unidad/esp-002/",
      rutaSimuladores: "./simuladores/esp-002-mantenimiento/"
    },
    {
      id: "esp-003",
      nombre: "Redes y Conectividad",
      niveles: ["2do", "3ro"],
      rutaContenido: "./data/contenido/esp-003/",
      rutaEvaluaciones: "./evaluaciones/por-tema/esp-003/",
      rutaQuizUnidad: "./evaluaciones/por-unidad/esp-003/",
      rutaSimuladores: "./simuladores/esp-003-redes/"
    },
    {
      id: "esp-004",
      nombre: "Soporte Técnico Informático",
      niveles: ["1ero", "2do", "3ro"],
      rutaContenido: "./data/contenido/esp-004/",
      rutaEvaluaciones: "./evaluaciones/por-tema/esp-004/",
      rutaQuizUnidad: "./evaluaciones/por-unidad/esp-004/",
      rutaSimuladores: "./simuladores/esp-004-soporte-tecnico/"
    },
    {
      id: "esp-005",
      nombre: "Fundamentos de Electricidad y Electrónica",
      niveles: ["1ero", "2do", "3ro"],
      rutaContenido: "./data/contenido/esp-005/",
      rutaEvaluaciones: "./evaluaciones/por-tema/esp-005/",
      rutaQuizUnidad: "./evaluaciones/por-unidad/esp-005/",
      rutaSimuladores: "./simuladores/esp-005-electricidad/"
    }
  ],

  // Roles de usuario
  ROLES: {
    DOCENTE: "docente",
    ESTUDIANTE: "estudiante"
  },

  // ============================================================
  // 🔑 USUARIOS AUTORIZADOS
  // ============================================================
  // ⚠️ IMPORTANTE: Tu cédula es tu código maestro.
  // NUNCA la compartas con estudiantes.
  // Los códigos de estudiantes se los entregas individualmente.
  // 🔒 Cada estudiante debe tener un campo 'nivel' con ID canónico
  //    (ej. 'bas-02', 'bgu-01') para el bloqueo por nivel.
  // ============================================================
  USUARIOS_AUTORIZADOS: {
    docentes: [
      { codigo: '0926710922', nombre: 'Administrador General' },
      { codigo: 'msys-doc-2024', nombre: 'Profesor Colaborador' }
    ],
    estudiantes: [
      // 🔒 Ejemplo: agregar campo 'nivel' a cada estudiante
      { codigo: 'estudiante',   nombre: 'Juan Pérez',       nivel: 'bgu-01' },
      { codigo: 'est-maria-2024',  nombre: 'María García',  nivel: 'bgu-01' },
      { codigo: 'est-carlos-2024', nombre: 'Carlos Rodríguez', nivel: 'bgu-02' },
      { codigo: 'est-ana-2024',    nombre: 'Ana López',     nivel: 'bas-02' },
      { codigo: 'est-luis-2024',   nombre: 'Luis Martínez', nivel: 'bas-05' }
    ]
  },

  // Claves de LocalStorage
  STORAGE_KEYS: {
    USUARIO_ACTUAL: "usuario_actual",
    ROL_ACTUAL: "rol_actual",
    RESULTADOS_QUIZZES: "resultados_quizzes",
    PROGRESO_ESTUDIANTE: "progreso_estudiante",
    DESCARGAS_SIMULADORES: "descargas_simuladores",
    TEMAS_ACTIVOS_DOCENTE: "temas_activos_docente"
  }
};

if (typeof window !== 'undefined') {
  window.APP_CONFIG = CONFIG;
}