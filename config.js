/**
 * CONFIGURACIÓN GLOBAL DEL SISTEMA
 * Centraliza rutas, metadatos, parámetros y usuarios de la plataforma.
 */

export const CONFIG = {
  // Información general
  APP_NAME: "Soporte Informático BTI",
  VERSION: "1.1.2",

  // Configuración de evaluaciones
  EVALUACIONES: {
    TIEMPO_POR_PREGUNTA_SEGUNDOS: 110,
    PUNTOS_POR_PREGUNTA: 1,
    MINIMO_APROBACION: 7,
    BANCO_PREGUNTAS_TOTAL: 30,
    PREGUNTAS_MINI_QUIZ: 5,
    PREGUNTAS_UNIDAD_QUIZ: 10
  },

  // Definición de Módulos Genéricos
  MODULOS_GENERICOS: [
    {
      id: "gen-001",
      nombre: "Fundamentos de las TIC",
      niveles: ["1ero", "2do"],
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
    }
  ],

  // Definición de Módulos de Especialización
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
  // ============================================================
  USUARIOS_AUTORIZADOS: {
    docentes: [
      { codigo: '0926710922', nombre: 'Administrador General' },
      { codigo: 'msys-doc-2024', nombre: 'Profesor Colaborador' }
    ],
    estudiantes: [
      { codigo: 'estudiante',   nombre: 'Juan Pérez' },
      { codigo: 'est-maria-2024',  nombre: 'María García' },
      { codigo: 'est-carlos-2024', nombre: 'Carlos Rodríguez' },
      { codigo: 'est-ana-2024',    nombre: 'Ana López' },
      { codigo: 'est-luis-2024',   nombre: 'Luis Martínez' }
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