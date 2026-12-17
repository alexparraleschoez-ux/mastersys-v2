// ============================================================
// REGISTRY.JS — Registro central de contenido
// Incluye módulos legacy (BTI) + Robótica (bas-02, bas-03, ...)
// ============================================================

// ---------- IMPORTS LEGACY (BTI) ----------
import { temasGen001_1ero_T1 } from './contenido/gen-001/1ero-bti.js';
import { temasGen001_1ero_T2 } from './contenido/gen-001/2do-bti.js';
import { temasGen001_1ero_T3 } from './contenido/gen-001/3ro-bti.js';
import { temasGen001_2do_T1 } from './contenido/gen-001/2do-ano-T1.js';
import { temasGen001_2do_T2 } from './contenido/gen-001/2do-ano-T2.js';
import { temasGen001_2do_T3 } from './contenido/gen-001/2do-ano-T3.js';
import { temasGen002_1ero_T1 } from './contenido/gen-002/1ero-bti.js';
import { temasGen002_1ero_T2 } from './contenido/gen-002/2do-bti.js';
import { temasGen002_1ero_T3 } from './contenido/gen-002/3ro-bti.js';
import { temasGen002_2do_T1 } from './contenido/gen-002/2do-ano-T1.js';
import { temasGen002_2do_T2 } from './contenido/gen-002/2do-ano-T2.js';
import { temasGen002_2do_T3 } from './contenido/gen-002/2do-ano-T3.js';
import { temasGen003_1ero_T1 } from './contenido/gen-003/1ero-bti.js';
import { temasGen003_1ero_T2 } from './contenido/gen-003/2do-bti.js';
import { temasGen003_1ero_T3 } from './contenido/gen-003/3ro-bti.js';
import { temasEsp001_1ero_T1 } from './contenido/esp-001/1ero-ano-T1.js';
import { temasEsp001_1ero_T2 } from './contenido/esp-001/1ero-ano-T2.js';
import { temasEsp001_1ero_T3 } from './contenido/esp-001/1ero-ano-T3.js';
import { temasEsp001_2do_T1 } from './contenido/esp-001/2do-ano-T1.js';
import { temasEsp001_2do_T2 } from './contenido/esp-001/2do-ano-T2.js';
import { temasEsp001_2do_T3 } from './contenido/esp-001/2do-ano-T3.js';
import { temasEsp001_3ro_T1 } from './contenido/esp-001/3ro-ano-T1.js';
import { temasEsp001_3ro_T2 } from './contenido/esp-001/3ro-ano-T2.js';
import { temasEsp001_3ro_T3 } from './contenido/esp-001/3ro-ano-T3.js';
import { temasEsp002_2do_T1 } from './contenido/esp-002/2do-ano-T1.js';
import { temasEsp002_2do_T2 } from './contenido/esp-002/2do-ano-T2.js';
import { temasEsp002_2do_T3 } from './contenido/esp-002/2do-ano-T3.js';
import { temasEsp002_3ro_T1 } from './contenido/esp-002/3ro-ano-T1.js';
import { temasEsp002_3ro_T2 } from './contenido/esp-002/3ro-ano-T2.js';
import { temasEsp002_3ro_T3 } from './contenido/esp-002/3ro-ano-T3.js';
import { temasEsp003_2do_T1 } from './contenido/esp-003/2do-ano-T1.js';
import { temasEsp003_2do_T2 } from './contenido/esp-003/2do-ano-T2.js';
import { temasEsp003_2do_T3 } from './contenido/esp-003/2do-ano-T3.js';
import { temasEsp003_3ro_T1 } from './contenido/esp-003/3ro-ano-T1.js';
import { temasEsp003_3ro_T2 } from './contenido/esp-003/3ro-ano-T2.js';
import { temasEsp003_3ro_T3 } from './contenido/esp-003/3ro-ano-T3.js';
import { temasEsp004_1ro_T1 } from './contenido/esp-004/1ero-ano-T1.js';
import { temasEsp004_1ro_T2 } from './contenido/esp-004/1ero-ano-T2.js';
import { temasEsp004_1ro_T3 } from './contenido/esp-004/1ero-ano-T3.js';
import { temasEsp004_2do_T1 } from './contenido/esp-004/2do-ano-T1.js';
import { temasEsp004_2do_T2 } from './contenido/esp-004/2do-ano-T2.js';
import { temasEsp004_2do_T3 } from './contenido/esp-004/2do-ano-T3.js';
import { temasEsp004_3ro_T1 } from './contenido/esp-004/3ro-ano-T1.js';
import { temasEsp004_3ro_T2 } from './contenido/esp-004/3ro-ano-T2.js';
import { temasEsp004_3ro_T3 } from './contenido/esp-004/3ro-ano-T3.js';
import { temasEsp005_1ro_T1 } from './contenido/esp-005/1ero-ano-T1.js';
import { temasEsp005_1ro_T2 } from './contenido/esp-005/1ero-ano-T2.js';
import { temasEsp005_1ro_T3 } from './contenido/esp-005/1ero-ano-T3.js';
import { temasEsp005_2do_T1 } from './contenido/esp-005/2do-ano-T1.js';
import { temasEsp005_2do_T2 } from './contenido/esp-005/2do-ano-T2.js';
import { temasEsp005_2do_T3 } from './contenido/esp-005/2do-ano-T3.js';
import { temasEsp005_3ro_T1 } from './contenido/esp-005/3ro-ano-T1.js';
import { temasEsp005_3ro_T2 } from './contenido/esp-005/3ro-ano-T2.js';
import { temasEsp005_3ro_T3 } from './contenido/esp-005/3ro-ano-T3.js';

// ---------- IMPORTS ROBÓTICA ----------
import { robotica_bas_02 } from './contenido/robotica/bas-02.js';
import { robotica_bas_03 } from './contenido/robotica/bas-03.js';

// ============================================================
// 🔄 NORMALIZADORES DE CONTENIDO
// ============================================================

/**
 * Normaliza un proyecto de Robótica bas-02 (formato "proyecto")
 * al formato "tema" que usa TopicCard y el resto del sistema.
 */
function normalizarProyectoRobotica(proyecto, nivel, trimestre) {
  const matchNum = String(proyecto.id).match(/p(\d+)$/);
  const numTema = matchNum ? parseInt(matchNum[1]) : 1;

  return {
    id: `robotica-${nivel}-t${trimestre}-${numTema}`,
    titulo: proyecto.titulo,
    unidad: proyecto.unidad || 1,
    trimestre: trimestre,
    tiempo: proyecto.tiempoMin || 45,
    duracion: '~' + (proyecto.tiempoMin || 45) + ' min',
    objetivo: proyecto.objetivo || '',
    materiales: proyecto.materiales || [],
    diseno: proyecto.diseno || '',
    codigoCurricular: proyecto.codigoCurricular || '',
    // Campos académicos (nuevos)
    introduccion: proyecto.introduccion || '',
    sabiasQue: proyecto.sabiasQue || null,
    paraQueSirve: proyecto.paraQueSirve || '',
    desarrollo: proyecto.desarrollo || null,
    caracteristicas: proyecto.caracteristicas || [],
    ventajasDesventajas: proyecto.ventajasDesventajas || null,
    cuadroComparativo: proyecto.cuadroComparativo || null,
    videos: proyecto.videos || [],
    // Campos de proyecto práctico
    vistaDocente: proyecto.vistaDocente || null,
    vistaEstudiante: proyecto.vistaEstudiante || null,
    simuladorExterno: proyecto.simuladorExterno || '',
    evaluacion: proyecto.evaluacion || {
      preguntasAMostrar: 5,
      tiempoPorPregunta: 110,
      puntajeTotal: 10
    }
  };
}

/**
 * Agrupa proyectos de un nivel por trimestre y los normaliza.
 */
function agruparRoboticaPorTrimestre(data, nivel) {
  const res = {};
  const proyectos = (data && data.proyectos) ? data.proyectos : [];
  proyectos.forEach(p => {
    const t = p.trimestre || 1;
    const key = `trimestre-${t}`;
    if (!res[key]) res[key] = [];
    res[key].push(normalizarProyectoRobotica(p, nivel, t));
  });
  return res;
}

/**
 * Normaliza un tema de Robótica bas-03+ (formato "tema académico completo").
 * Solo agrega los campos faltantes para compatibilidad con TopicCard.
 */
function normalizarTemaRobotica(tema) {
  return {
    ...tema,
    tiempo: 45,
    duracion: '~45 min',
    materiales: tema.materiales || [],
    diseno: tema.diseno || '',
    vistaDocente: tema.vistaDocente || null,
    vistaEstudiante: tema.vistaEstudiante || null,
    evaluacion: tema.evaluacion || {
      preguntasAMostrar: 5,
      tiempoPorPregunta: 110,
      puntajeTotal: 10
    }
  };
}

/**
 * Agrupa temas de bas-03+ por trimestre.
 */
function agruparTemasRobotica(data, nivel) {
  const res = {};
  const temas = (data && data.temas) ? data.temas : [];
  temas.forEach(t => {
    const tr = t.trimestre || 1;
    const key = `trimestre-${tr}`;
    if (!res[key]) res[key] = [];
    res[key].push(normalizarTemaRobotica(t));
  });
  return res;
}

// ============================================================
// 📚 REGISTRO DE CONTENIDO
// ============================================================
export const CONTENT_REGISTRY = {
  // ---------- MÓDULOS LEGACY (BTI) ----------
  "gen-001": {
    "1ero": {
      "trimestre-1": temasGen001_1ero_T1,
      "trimestre-2": temasGen001_1ero_T2,
      "trimestre-3": temasGen001_1ero_T3
    },
    "2do": {
      "trimestre-1": temasGen001_2do_T1,
      "trimestre-2": temasGen001_2do_T2,
      "trimestre-3": temasGen001_2do_T3
    }
  },
  "gen-002": {
    "1ero": {
      "trimestre-1": temasGen002_1ero_T1,
      "trimestre-2": temasGen002_1ero_T2,
      "trimestre-3": temasGen002_1ero_T3
    },
    "2do": {
      "trimestre-1": temasGen002_2do_T1,
      "trimestre-2": temasGen002_2do_T2,
      "trimestre-3": temasGen002_2do_T3
    }
  },
  "gen-003": {
    "1ero": {
      "trimestre-1": temasGen003_1ero_T1,
      "trimestre-2": temasGen003_1ero_T2,
      "trimestre-3": temasGen003_1ero_T3
    }
  },
  "esp-001": {
    "1ero": {
      "trimestre-1": temasEsp001_1ero_T1,
      "trimestre-2": temasEsp001_1ero_T2,
      "trimestre-3": temasEsp001_1ero_T3
    },
    "2do": {
      "trimestre-1": temasEsp001_2do_T1,
      "trimestre-2": temasEsp001_2do_T2,
      "trimestre-3": temasEsp001_2do_T3
    },
    "3ro": {
      "trimestre-1": temasEsp001_3ro_T1,
      "trimestre-2": temasEsp001_3ro_T2,
      "trimestre-3": temasEsp001_3ro_T3
    }
  },
  "esp-002": {
    "2do": {
      "trimestre-1": temasEsp002_2do_T1,
      "trimestre-2": temasEsp002_2do_T2,
      "trimestre-3": temasEsp002_2do_T3
    },
    "3ro": {
      "trimestre-1": temasEsp002_3ro_T1,
      "trimestre-2": temasEsp002_3ro_T2,
      "trimestre-3": temasEsp002_3ro_T3
    }
  },
  "esp-003": {
    "2do": {
      "trimestre-1": temasEsp003_2do_T1,
      "trimestre-2": temasEsp003_2do_T2,
      "trimestre-3": temasEsp003_2do_T3
    },
    "3ro": {
      "trimestre-1": temasEsp003_3ro_T1,
      "trimestre-2": temasEsp003_3ro_T2,
      "trimestre-3": temasEsp003_3ro_T3
    }
  },
  "esp-004": {
    "1ero": {
      "trimestre-1": temasEsp004_1ro_T1,
      "trimestre-2": temasEsp004_1ro_T2,
      "trimestre-3": temasEsp004_1ro_T3
    },
    "2do": {
      "trimestre-1": temasEsp004_2do_T1,
      "trimestre-2": temasEsp004_2do_T2,
      "trimestre-3": temasEsp004_2do_T3
    },
    "3ro": {
      "trimestre-1": temasEsp004_3ro_T1,
      "trimestre-2": temasEsp004_3ro_T2,
      "trimestre-3": temasEsp004_3ro_T3
    }
  },
  "esp-005": {
    "1ero": {
      "trimestre-1": temasEsp005_1ro_T1,
      "trimestre-2": temasEsp005_1ro_T2,
      "trimestre-3": temasEsp005_1ro_T3
    },
    "2do": {
      "trimestre-1": temasEsp005_2do_T1,
      "trimestre-2": temasEsp005_2do_T2,
      "trimestre-3": temasEsp005_2do_T3
    },
    "3ro": {
      "trimestre-1": temasEsp005_3ro_T1,
      "trimestre-2": temasEsp005_3ro_T2,
      "trimestre-3": temasEsp005_3ro_T3
    }
  },

  // ============================================================
  // 🤖 ROBÓTICA — 12 niveles K-12
  // bas-02: formato "proyectos" (proyectos prácticos)
  // bas-03+: formato "temas" (estructura académica completa)
  // BTI (1ero/2do/3ro): se mapean a bgu-01/02/03 cuando existan
  // ============================================================
  "robotica": {
    // Básica Elemental
    "bas-02": agruparRoboticaPorTrimestre(robotica_bas_02, 'bas-02'),
    "bas-03": agruparTemasRobotica(robotica_bas_03, 'bas-03'),
    // Básica Media (placeholders — crear cuando haya contenido)
    "bas-04": {},
    "bas-05": {},
    "bas-06": {},
    // Básica Superior (placeholders)
    "bas-07": {},
    "bas-08": {},
    "bas-09": {},
    "bas-10": {},
    // Bachillerato (legacy keys para compatibilidad con docente.js)
    "1ero": {},
    "2do": {},
    "3ro": {}
  }
};

// ============================================================
// 🔍 API DE CONSULTA
// ============================================================
export function getTopics(moduleId, level, trimester) {
  const key = `trimestre-${trimester}`;
  const temas = CONTENT_REGISTRY[moduleId]?.[level]?.[key];
  if (!Array.isArray(temas) || temas.length === 0) {
    console.warn(`⚠️ Sin contenido: ${moduleId}/${level}/${key}`);
    return [];
  }
  return temas;
}

export function getAvailableTrimesters(moduleId, level) {
  const moduleData = CONTENT_REGISTRY[moduleId]?.[level];
  if (!moduleData) return [];
  return Object.keys(moduleData)
    .filter(key => Array.isArray(moduleData[key]) && moduleData[key].length > 0)
    .map(key => parseInt(key.split('-')[1]))
    .sort((a, b) => a - b);
}

// ============================================================
// 🛠️ DIAGNÓSTICO
// ============================================================
window.verificarEstadoRegistro = function() {
  console.log('📊 ═══════════════════════════════════');
  console.log('   ESTADO DEL REGISTRO');
  console.log('📊 ═══════════════════════════════════');
  Object.keys(CONTENT_REGISTRY).forEach(modulo => {
    Object.keys(CONTENT_REGISTRY[modulo]).forEach(nivel => {
      Object.keys(CONTENT_REGISTRY[modulo][nivel]).forEach(trimestre => {
        const temas = CONTENT_REGISTRY[modulo][nivel][trimestre];
        const estado = Array.isArray(temas) && temas.length > 0
          ? `✅ ${temas.length} temas`
          : '❌ VACÍO';
        console.log(`${modulo} / ${nivel} / ${trimestre}: ${estado}`);
      });
    });
  });
  console.log('📊 ═══════════════════════════════════');
};