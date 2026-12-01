/**
 * COMPONENTE TARJETA DE TEMA - VERSIÓN MODAL
 * El contenido se abre en un modal, no inline.
 */
import { getTopics } from '../data/registry.js';

export class TopicCard {
  constructor(topicData, moduleId, level) {
    this.data = topicData;
    this.moduleId = moduleId;
    this.level = level;
    this.isActive = this.checkIfActive();
  }

  checkIfActive() {
    const temasActivos = JSON.parse(localStorage.getItem('temas_activos_docente') || '{}');
    const match = this.data.id.match(/(\d+)$/);
    const numTema = match ? match[1] : '1';
    const key = `${this.moduleId}-${this.level}-t${this.data.trimestre}-tema${numTema}`.toLowerCase();
    return temasActivos[key] === true;
  }

  render() {
    if (!this.isActive) return this.renderLockedState();
    return this.renderActiveState();
  }

  renderLockedState() {
    return `
      <div style="background:#fef2f2; border:2px solid #fecaca; border-radius:12px; padding:1.25rem; margin-bottom:1rem; opacity:0.75;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem;">
          <div style="flex:1; min-width:0;">
            <h3 style="color:#991b1b; margin:0 0 0.5rem 0; font-size:1rem;">🔒 ${this.data.titulo}</h3>
            <div style="font-size:0.85rem; color:#64748b;">Unidad ${this.data.unidad} · Trimestre ${this.data.trimestre}</div>
          </div>
          <span style="background:#ef4444; color:white; padding:0.3rem 0.8rem; border-radius:20px; font-size:0.75rem; font-weight:700; white-space:nowrap;">BLOQUEADO</span>
        </div>
        <p style="color:#991b1b; margin:0.75rem 0 0 0; font-size:0.85rem;">⏸️ Este tema aún no ha sido habilitado por el docente.</p>
      </div>
    `;
  }

  renderActiveState() {
    const preguntas = this.data.evaluacion ? this.data.evaluacion.preguntasAMostrar : 5;
    const tiempo = this.data.evaluacion ? this.data.evaluacion.tiempoPorPregunta : 110;
    return `
      <div style="background:white; border:1px solid #e2e8f0; border-left:4px solid #1e40af; border-radius:10px; padding:1.25rem; margin-bottom:1rem; transition:all 0.2s; cursor:pointer;"
           onclick="abrirModalTema('${this.data.id}', '${this.moduleId}', '${this.level}', ${this.data.trimestre})"
           onmouseover="this.style.boxShadow='0 6px 16px rgba(0,0,0,0.1)'; this.style.transform='translateY(-2px)'"
           onmouseout="this.style.boxShadow=''; this.style.transform=''">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem;">
          <div style="flex:1; min-width:0;">
            <h3 style="color:#1e293b; margin:0 0 0.5rem 0; font-size:1rem; line-height:1.3;">${this.data.titulo}</h3>
            <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center; font-size:0.78rem; color:#64748b;">
              <span style="background:#1e40af; color:white; padding:0.2rem 0.6rem; border-radius:12px; font-size:0.7rem; font-weight:700;">UNIDAD ${this.data.unidad}</span>
              <span>📅 Trimestre ${this.data.trimestre}</span>
              <span>⏱️ ~45 min</span>
              <span>📝 ${preguntas} preg · ${tiempo}s c/u</span>
            </div>
          </div>
          <div style="flex-shrink:0; text-align:center;">
            <div style="width:44px; height:44px; border-radius:50%; background:#eff6ff; display:flex; align-items:center; justify-content:center; font-size:1.3rem; color:#1e40af;">📖</div>
            <div style="font-size:0.7rem; color:#1e40af; font-weight:700; margin-top:0.3rem;">VER</div>
          </div>
        </div>
      </div>
    `;
  }
}

// ============================================================
// MODAL DE TEMA (global)
// ============================================================
window.abrirModalTema = function(temaId, moduloId, level, trimestre) {
  // Buscar el tema real en el registry
  let tema = null;
  try {
    const temas = getTopics(moduloId, level, trimestre);
    tema = temas.find(t => t.id === temaId);
  } catch (e) { console.error('Error buscando tema:', e); }
  if (!tema) { alert('⚠️ Tema no encontrado: ' + temaId); return; }

  // Cerrar modal anterior
  const anterior = document.getElementById('modalTemaOverlay');
  if (anterior) anterior.remove();

  // ---- Construir secciones ----
  let secciones = '';

  if (tema.introduccion) {
    secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; border-left:3px solid #1e40af;">
      <h4 style="color:#1e40af; margin:0 0 0.5rem 0; font-size:1rem;">📖 Introducción</h4>
      <p style="margin:0; color:#334155; line-height:1.6; font-size:0.9rem; white-space:pre-line;">${tema.introduccion}</p>
    </div>`;
  }

  if (tema.sabiasQue) {
    secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px;">
      <h4 style="color:#1e40af; margin:0 0 0.5rem 0; font-size:1rem;">💡 ${tema.sabiasQue.titulo || '¿Sabías que...?'}</h4>
      <p style="margin:0; color:#334155; line-height:1.6; font-size:0.9rem;">${tema.sabiasQue.contenido || ''}</p>
    </div>`;
  }

  if (tema.paraQueSirve) {
    secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px;">
      <h4 style="color:#166534; margin:0 0 0.5rem 0; font-size:1rem;">🎯 ¿Para qué te va a servir?</h4>
      <p style="margin:0; color:#334155; line-height:1.6; font-size:0.9rem; white-space:pre-line;">${tema.paraQueSirve}</p>
    </div>`;
  }

  if (tema.desarrollo && tema.desarrollo.subtemas) {
    const subs = tema.desarrollo.subtemas.map(sub => `
      <div style="margin-bottom:1rem; padding-bottom:1rem; border-bottom:1px solid #f1f5f9;">
        <h5 style="color:#1e40af; margin:0 0 0.5rem 0; font-size:0.95rem;">${sub.titulo}</h5>
        <div style="color:#475569; line-height:1.6; font-size:0.88rem;">${sub.contenido}</div>
      </div>
    `).join('');
    secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; border-left:3px solid #1e40af;">
      <h4 style="color:#1e40af; margin:0 0 0.75rem 0; font-size:1rem;">📚 Desarrollo del Tema</h4>
      ${subs}
    </div>`;
  }

  if (tema.caracteristicas && tema.caracteristicas.length) {
    const items = tema.caracteristicas.map((c, i) => `
      <div style="display:flex; gap:0.75rem; margin-bottom:0.75rem; align-items:flex-start;">
        <span style="background:#1e40af; color:white; min-width:26px; height:26px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:0.8rem; font-weight:700; flex-shrink:0;">${i + 1}</span>
        <div><strong style="color:#1e293b; font-size:0.9rem;">${c.titulo}</strong><p style="margin:0.2rem 0 0 0; color:#475569; font-size:0.85rem; line-height:1.5;">${c.explicacion || ''}</p></div>
      </div>
    `).join('');
    secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; border-left:3px solid #14b8a6;">
      <h4 style="color:#14b8a6; margin:0 0 0.75rem 0; font-size:1rem;">✨ Características Principales</h4>
      ${items}
    </div>`;
  }

  if (tema.ventajasDesventajas) {
    const vant = (tema.ventajasDesventajas.ventajas || []).map(v => `<li style="margin-bottom:0.4rem; color:#065f46; font-size:0.85rem;"><strong>${v.titulo}:</strong> ${v.explicacion || ''}</li>`).join('');
    const desv = (tema.ventajasDesventajas.desventajas || []).map(d => `<li style="margin-bottom:0.4rem; color:#991b1b; font-size:0.85rem;"><strong>${d.titulo}:</strong> ${d.explicacion || ''}</li>`).join('');
    secciones += `<div style="margin-bottom:1.25rem; display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
      <div style="padding:1rem; background:#f0fdf4; border-radius:8px;"><h5 style="color:#065f46; margin:0 0 0.5rem 0;">✅ Ventajas</h5><ul style="margin:0; padding-left:1.25rem;">${vant}</ul></div>
      <div style="padding:1rem; background:#fef2f2; border-radius:8px;"><h5 style="color:#991b1b; margin:0 0 0.5rem 0;">❌ Desventajas</h5><ul style="margin:0; padding-left:1.25rem;">${desv}</ul></div>
    </div>`;
  }

  if (tema.cuadroComparativo) {
    const cc = tema.cuadroComparativo;
    const thead = `<tr>${(cc.columnas || []).map(col => `<th style="padding:0.6rem; background:#1e40af; color:white; text-align:left; font-size:0.85rem;">${col}</th>`).join('')}</tr>`;
    const tbody = (cc.filas || []).map(fila => `<tr>${fila.map(celda => `<td style="padding:0.6rem; border-bottom:1px solid #e2e8f0; font-size:0.85rem; color:#334155;">${celda}</td>`).join('')}</tr>`).join('');
    secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; overflow-x:auto;">
      <h4 style="color:#1e40af; margin:0 0 0.75rem 0; font-size:1rem;">📊 ${cc.titulo || 'Cuadro Comparativo'}</h4>
      <table style="width:100%; border-collapse:collapse;"><thead>${thead}</thead><tbody>${tbody}</tbody></table>
    </div>`;
  }

  if (tema.videos && tema.videos.length) {
    const vids = tema.videos.map(v => {
      const id = (v.url || '').match(/(?:youtu\.be\/|v=|embed\/)([^#\&\?]{11})/);
      const embed = id ? `https://www.youtube.com/embed/${id[1]}` : '';
      return `<div style="margin-bottom:1rem;">
        <p style="font-weight:600; margin:0 0 0.4rem 0; color:#1e293b; font-size:0.9rem;">${v.titulo || 'Video'} <span style="color:#64748b; font-weight:400;">⏱️ ${v.duracion || ''}</span></p>
        <div style="position:relative; padding-bottom:56.25%; height:0; border-radius:8px; overflow:hidden; background:#000;">
          <iframe src="${embed}" style="position:absolute; top:0; left:0; width:100%; height:100%; border:0;" allowfullscreen></iframe>
        </div>
      </div>`;
    }).join('');
    secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px;">
      <h4 style="color:#1e40af; margin:0 0 0.75rem 0; font-size:1rem;">🎥 Videos Complementarios</h4>${vids}
    </div>`;
  }

  // Botón de evaluación: detectar la PÁGINA actual (no el rol)
// - En docente.html existe abrirQuiz  → la usa
// - En estudiante.html existe abrirQuizEst → la usa (aunque el que mire sea un docente probando)
const fnQuiz = (typeof window.abrirQuizEst === 'function') ? 'abrirQuizEst' : 'abrirQuiz';
  const preg = tema.evaluacion ? tema.evaluacion.preguntasAMostrar : 5;
  const tpo = tema.evaluacion ? tema.evaluacion.tiempoPorPregunta : 110;
  const btnQuiz = `
    <div style="margin-top:1.5rem; padding:1rem; background:#eff6ff; border:2px solid #1e40af; border-radius:10px; text-align:center;">
      <p style="margin:0 0 0.75rem 0; color:#1e40af; font-weight:600; font-size:0.9rem;">📝 Mini Evaluación: ${preg} preguntas · ${tpo}s por pregunta</p>
      <button class="btn btn-primary" style="padding:0.75rem 2rem; font-size:1rem; font-weight:700;" onclick="cerrarModalTema(); window.${fnQuiz}('${temaId}', '${moduloId}', ${trimestre})">🚀 Iniciar Mini Quiz</button>
    </div>`;

  const html = `
    <div id="modalTemaOverlay" class="quiz-modal-overlay open" onclick="if(event.target===this) cerrarModalTema()">
      <div class="quiz-modal" style="max-width:820px;">
        <button class="btn-close-modal" onclick="cerrarModalTema()">✕ Cerrar</button>
        <div style="padding-right:90px; margin-bottom:1rem;">
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.5rem;">
            <span style="background:#1e40af; color:white; padding:0.2rem 0.6rem; border-radius:12px; font-size:0.7rem; font-weight:700;">UNIDAD ${tema.unidad}</span>
            <span style="background:#10b981; color:white; padding:0.2rem 0.6rem; border-radius:12px; font-size:0.7rem; font-weight:700;">TRIMESTRE ${tema.trimestre}</span>
            <span style="color:#64748b; font-size:0.8rem;">⏱️ ~45 min</span>
          </div>
          <h2 style="color:#1e40af; margin:0; font-size:1.4rem; line-height:1.3;">${tema.titulo}</h2>
        </div>
        <div style="border-top:2px solid #e2e8f0; padding-top:1.25rem;">${secciones}${btnQuiz}</div>
      </div>
    </div>`;

  document.body.insertAdjacentHTML('beforeend', html);
  document.body.style.overflow = 'hidden';
};

window.cerrarModalTema = function() {
  const m = document.getElementById('modalTemaOverlay');
  if (m) m.remove();
  document.body.style.overflow = '';
};

// Cerrar con Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') window.cerrarModalTema();
});