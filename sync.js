/**
 * ☁️ SYNC.JS — Puente entre localStorage y Google Sheets
 * Todo se guarda LOCAL (instantáneo) + NUBE (asíncrono).
 * Si no hay internet, la app sigue funcionando con el último estado local.
 */
export const SYNC_URL = 'https://script.google.com/macros/s/AKfycbyHqAjNBRR7tTAD0u9S2cEOfCZE72T-dc3ExhzbLspfWtwI2pDkFI9J8hEYs6dSi00hFQ/exec';

// Claves locales (deben coincidir con config.js y tareas.js)
const KEY_TEMAS = 'temas_activos_docente';
const KEY_TAREAS = 'tareas_asignadas';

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

  async cargarTemas() {
    const res = await get_('temas');
    if (res.success && res.temas) {
      localStorage.setItem(KEY_TEMAS, JSON.stringify(res.temas));
      return res.temas;
    }
    return JSON.parse(localStorage.getItem(KEY_TEMAS) || '{}');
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

  async cargarTareas() {
    const res = await get_('tareas');
    if (res.success && res.tareas) {
      const activas = {};
      Object.entries(res.tareas).forEach(([id, t]) => {
        const on = t.asignada === true || t.asignada === 'TRUE' || t.asignada === 'true';
        if (on) activas[id] = t;
      });
      localStorage.setItem(KEY_TAREAS, JSON.stringify(activas));
      return activas;
    }
    return JSON.parse(localStorage.getItem(KEY_TAREAS) || '{}');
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

    // ---------- LECTURA SIN DESTRUIR LOCAL (para migración) ----------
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

  // ---------- POLLING (solo lo usa el estudiante) ----------
  iniciarPolling(callback, intervaloMs = 5000) {
    let activo = true;
    const poll = async () => {
      if (!activo) return;
      const [temasRes, tareasRes] = await Promise.all([get_('temas'), get_('tareas')]);
      let changed = false;

      if (temasRes.success && temasRes.temas) {
        const nuevo = JSON.stringify(temasRes.temas);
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
        const nuevo = JSON.stringify(activas);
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