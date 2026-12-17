/**
 * ☁️ SYNC.JS — Puente entre localStorage y Google Sheets
 * Todo se guarda LOCAL (instantáneo) + NUBE (asíncrono).
 * Si no hay internet, la app sigue funcionando con el último estado local.
 *
 * 🔒 v2 — Bloqueo por nivel del estudiante:
 *   - Si el usuario tiene perfil de estudiante (perfil_estudiante.nivel),
 *     solo ve temas y tareas de SU nivel.
 *   - El docente (sin perfil) ve todo sin filtro.
 */
export const SYNC_URL = 'https://script.google.com/macros/s/AKfycbyHqAjNBRR7tTAD0u9S2cEOfCZE72T-dc3ExhzbLspfWtwI2pDkFI9J8hEYs6dSi00hFQ/exec';

// Claves locales (deben coincidir con config.js y tareas.js)
const KEY_TEMAS = 'temas_activos_docente';
const KEY_TAREAS = 'tareas_asignadas';

// ============================================================
// 🔒 HELPERS DE BLOQUEO POR NIVEL
// ============================================================

/**
 * Devuelve el nivel canónico del estudiante (ej. 'bas-02', 'bgu-01').
 * Si no hay perfil, devuelve null → es docente → no se filtra nada.
 */
function getNivelEstudiante() {
  try {
    const perfil = JSON.parse(localStorage.getItem('perfil_estudiante') || '{}');
    return perfil.nivel || null;
  } catch {
    return null;
  }
}

/**
 * Extrae el nivel de una clave de tema.
 * Formato clave: "gen-001-t1-t1" → nivel = "gen-001"
 * Formato clave: "bas-02-t1-t1" → nivel = "bas-02"
 * Si no se puede extraer, devuelve null (no se filtra).
 */
function extraerNivelDeClave(clave) {
  if (!clave) return null;
  const partes = String(clave).split('-');
  // Patrón: xxx-NNN-...  →  tomamos las 2 primeras partes
  if (partes.length >= 2) {
    return `${partes[0]}-${partes[1]}`;
  }
  return null;
}

/**
 * Filtra un objeto de temas por nivel del estudiante.
 * - Si no hay nivel (docente) → devuelve el objeto tal cual.
 * - Si hay nivel → solo conserva temas cuyo nivel coincida.
 */
function filtrarTemasPorNivel(temas) {
  const nivel = getNivelEstudiante();
  if (!nivel) return temas; // docente → sin filtro

  const filtrados = {};
  Object.entries(temas).forEach(([clave, valor]) => {
    const nivelTema = extraerNivelDeClave(clave);
    // Si el nivel del tema coincide con el del estudiante, lo incluimos
    if (nivelTema === nivel || clave.startsWith(nivel)) {
      filtrados[clave] = valor;
    }
  });
  return filtrados;
}

/**
 * Filtra un objeto de tareas por nivel del estudiante.
 * Las tareas tienen campo 'nivel' explícito (ej. 'bgu-01', 'bas-02').
 */
function filtrarTareasPorNivel(tareas) {
  const nivel = getNivelEstudiante();
  if (!nivel) return tareas; // docente → sin filtro

  const filtradas = {};
  Object.entries(tareas).forEach(([id, t]) => {
    // Coincidencia directa o por alias legacy ('1ero' → 'bgu-01')
    const nivelTarea = t.nivel || '';
    const coincide =
      nivelTarea === nivel ||
      (nivel === 'bgu-01' && nivelTarea === '1ero') ||
      (nivel === 'bgu-02' && nivelTarea === '2do') ||
      (nivel === 'bgu-03' && nivelTarea === '3ro');
    if (coincide) filtradas[id] = t;
  });
  return filtradas;
}

// ============================================================
// COMUNICACIÓN CON GOOGLE
// ============================================================
async function get_(action) {
  try {
    const r = await fetch(SYNC_URL + '?action=' + action, { redirect: 'follow' });
    return await r.json();
  } catch (e) {
    console.warn('☁️ [sync] Offline en GET ' + action + ':', e.message);
    return { success: false, offline: true };
  }
}

async function post_(payload) {
  try {
    // Content-Type text/plain evita el preflight CORS con Apps Script
    const r = await fetch(SYNC_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow'
    });
    return await r.json();
  } catch (e) {
    console.warn('☁️ [sync] Offline en POST ' + payload.action + ':', e.message);
    return { success: false, offline: true };
  }
}

// ============================================================
// API PÚBLICA
// ============================================================
export const Sync = {

  // ---------- TEMAS ACTIVOS ----------
  async guardarTema(clave, activo) {
    // 1) Local inmediato
    const temas = JSON.parse(localStorage.getItem(KEY_TEMAS) || '{}');
    temas[clave] = activo;
    localStorage.setItem(KEY_TEMAS, JSON.stringify(temas));
    // 2) Nube asíncrono (no bloquea la UI)
    return post_({ action: 'guardarTema', clave, activo });
  },

  // 🔒 MODIFICADO: ahora filtra por nivel del estudiante
  async cargarTemas() {
    const res = await get_('temas');
    if (res.success && res.temas) {
      // 🔒 Filtrar antes de guardar en localStorage
      const filtrados = filtrarTemasPorNivel(res.temas);
      localStorage.setItem(KEY_TEMAS, JSON.stringify(filtrados));
      return filtrados;
    }
    // Si falla la nube, leer local y filtrar también
    const local = JSON.parse(localStorage.getItem(KEY_TEMAS) || '{}');
    return filtrarTemasPorNivel(local);
  },

  // ---------- TAREAS ----------
  async asignarTarea(id, datos) {
    // datos = { nivel, modulo, titulo, fechaLimite, duracion, docente }
    const tareas = JSON.parse(localStorage.getItem(KEY_TAREAS) || '{}');
    tareas[id] = { ...datos, asignada: true };
    localStorage.setItem(KEY_TAREAS, JSON.stringify(tareas));
    return post_({
      action: 'guardarTarea',
      id,
      nivel: datos.nivel,
      modulo: datos.modulo,
      titulo: datos.titulo,
      fechaLimite: datos.fechaLimite,
      duracion: datos.duracion,
      asignada: true,
      docente: datos.docente || 'admin'
    });
  },

  async desasignarTarea(id, datos) {
    const tareas = JSON.parse(localStorage.getItem(KEY_TAREAS) || '{}');
    delete tareas[id];
    localStorage.setItem(KEY_TAREAS, JSON.stringify(tareas));
    return post_({
      action: 'guardarTarea',
      id,
      nivel: datos.nivel || '',
      modulo: datos.modulo || '',
      titulo: datos.titulo || '',
      fechaLimite: '',
      duracion: '',
      asignada: false,
      docente: datos.docente || 'admin'
    });
  },

  // 🔒 MODIFICADO: ahora filtra por nivel del estudiante
  async cargarTareas() {
    const res = await get_('tareas');
    if (res.success && res.tareas) {
      const activas = {};
      Object.entries(res.tareas).forEach(([id, t]) => {
        const on = t.asignada === true || t.asignada === 'TRUE' || t.asignada === 'true';
        if (on) activas[id] = t;
      });
      // 🔒 Filtrar por nivel antes de guardar
      const filtradas = filtrarTareasPorNivel(activas);
      localStorage.setItem(KEY_TAREAS, JSON.stringify(filtradas));
      return filtradas;
    }
    // Si falla la nube, leer local y filtrar
    const local = JSON.parse(localStorage.getItem(KEY_TAREAS) || '{}');
    return filtrarTareasPorNivel(local);
  },

  // ---------- ENTREGAS / CALIFICACIONES ----------
  async marcarEntrega(tareaId, estudianteCodigo, estado, nota, comentario) {
    return post_({
      action: 'guardarEntrega',
      tareaId, estudianteCodigo,
      estado, nota: nota || '', comentario: comentario || ''
    });
  },

  async cargarEntregas() {
    const res = await get_('entregas');
    if (res.success && res.entregas) {
      localStorage.setItem('entregas_tareas', JSON.stringify(res.entregas));
      return res.entregas;
    }
    return JSON.parse(localStorage.getItem('entregas_tareas') || '[]');
  },

  // ---------- NOTAS DE QUIZ ----------
  async guardarNota(estudianteCodigo, modulo, trimestre, tipo, nota) {
    return post_({
      action: 'guardarNota',
      estudianteCodigo, modulo, trimestre, tipo, nota
    });
  },

  // ---------- LECTURA SIN DESTRUIR LOCAL (para migración / docente) ----------
  // 🔒 NO se filtran: son herramientas del docente
  async leerTemas() {
    const res = await get_('temas');
    return (res.success && res.temas) ? res.temas : null;
  },

  async leerTareas() {
    const res = await get_('tareas');
    if (res.success && res.tareas) {
      const activas = {};
      Object.entries(res.tareas).forEach(([id, t]) => {
        const on = t.asignada === true || t.asignada === 'TRUE' || t.asignada === 'true';
        if (on) activas[id] = t;
      });
      return activas;
    }
    return null;
  },

  // ---------- ELIMINAR ESTUDIANTE ----------
  async eliminarEstudiante(cedula) {
    return post_({
      action: 'eliminarEstudiante',
      cedula: cedula
    });
  },

  // 🔒 MODIFICADO: polling con filtro por nivel
  iniciarPolling(callback, intervaloMs = 5000) {
    let activo = true;
    const poll = async () => {
      if (!activo) return;
      const [temasRes, tareasRes] = await Promise.all([get_('temas'), get_('tareas')]);
      let changed = false;

      if (temasRes.success && temasRes.temas) {
        // 🔒 Filtrar temas por nivel del estudiante
        const filtrados = filtrarTemasPorNivel(temasRes.temas);
        const nuevo = JSON.stringify(filtrados);
        if (nuevo !== (localStorage.getItem(KEY_TEMAS) || '{}')) {
          localStorage.setItem(KEY_TEMAS, nuevo);
          changed = true;
        }
      }
      if (tareasRes.success && tareasRes.tareas) {
        const activas = {};
        Object.entries(tareasRes.tareas).forEach(([id, t]) => {
          const on = t.asignada === true || t.asignada === 'TRUE' || t.asignada === 'true';
          if (on) activas[id] = t;
        });
        // 🔒 Filtrar tareas por nivel del estudiante
        const filtradas = filtrarTareasPorNivel(activas);
        const nuevo = JSON.stringify(filtradas);
        if (nuevo !== (localStorage.getItem(KEY_TAREAS) || '{}')) {
          localStorage.setItem(KEY_TAREAS, nuevo);
          changed = true;
        }
      }
      if (changed && typeof callback === 'function') callback();
    };
    poll(); // primera carga inmediata
    const id = setInterval(poll, intervaloMs);
    return () => { activo = false; clearInterval(id); };
  }
};

// Exponer globalmente (por si algún módulo lo usa sin import)
if (typeof window !== 'undefined') window.Sync = Sync;