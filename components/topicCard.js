/**
 * COMPONENTE TARJETA DE TEMA - VERSIÓN MODAL
 * El contenido se abre en un modal, no inline.
 * 🤖 v4 — Robótica con formato MIXTO completo + MANUAL/GUÍA
 */
import { getTopics } from '../data/registry.js';

export class TopicCard {
  constructor(topicData, moduleId, level) {
    this.data = topicData;
    this.moduleId = moduleId;
    this.level = level;
    this.isRobotica = moduleId === 'robotica';
    this.numTema = this.extraerNumTema();
    this.trimestre = this.extraerTrimestre();
    this.isActive = this.checkIfActive();
  }

  extraerNumTema() {
    const match = String(this.data.id).match(/(\d+)$/);
    return match ? match[1] : '1';
  }

  extraerTrimestre() {
    if (this.data.trimestre) return this.data.trimestre;
    const m = String(this.data.id).match(/-t(\d+)-/);
    return m ? m[1] : 1;
  }

  variantesDeClave() {
    const { moduleId, level, trimestre, numTema, data } = this;
    return [
      `${moduleId}-${level}-t${trimestre}-tema${numTema}`,
      `${moduleId}-${level}-t${trimestre}-${numTema}`,
      `${moduleId}-${level}-trimestre-${trimestre}-tema${numTema}`,
      data.id
    ].map(k => String(k).toLowerCase());
  }

  claveProceso() {
    return `${this.moduleId}-${this.level}-t${this.trimestre}-${this.numTema}-PROCESO`.toLowerCase();
  }

  checkIfActive() {
    const temasActivos = JSON.parse(localStorage.getItem('temas_activos_docente') || '{}');
    const match = this.data.id.match(/(\d+)$/);
    const numTema = match ? match[1] : '1';
    const variantes = [
      `${this.moduleId}-${this.level}-t${this.data.trimestre}-tema${numTema}`,
      `${this.moduleId}-${this.level}-t${this.data.trimestre}-${numTema}`,
      `${this.moduleId}-${this.level}-trimestre-${this.data.trimestre}-tema${numTema}`,
      this.data.id
    ].map(k => String(k).toLowerCase());
    return variantes.some(k => temasActivos[k] === true);
  }

  procesoActivadoParaEstudiante() {
    const temasActivos = JSON.parse(localStorage.getItem('temas_activos_docente') || '{}');
    return temasActivos[this.claveProceso()] === true;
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
            <div style="font-size:0.85rem; color:#64748b;">Unidad ${this.data.unidad} · Trimestre ${this.trimestre}</div>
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
    const iconoModulo = this.isRobotica ? '🤖' : '📖';
    const etiquetaExtra = this.isRobotica && this.procesoActivadoParaEstudiante()
      ? `<span style="background:#10b981; color:white; padding:0.2rem 0.6rem; border-radius:12px; font-size:0.7rem; font-weight:700;">PROCESO ACTIVO</span>`
      : '';
    return `
      <div style="background:white; border:1px solid #e2e8f0; border-left:4px solid ${this.isRobotica ? '#06b6d4' : '#1e40af'}; border-radius:10px; padding:1.25rem; margin-bottom:1rem; transition:all 0.2s; cursor:pointer;"
           onclick="abrirModalTema('${this.data.id}', '${this.moduleId}', '${this.level}', ${this.trimestre})"
           onmouseover="this.style.boxShadow='0 6px 16px rgba(0,0,0,0.1)'; this.style.transform='translateY(-2px)'"
           onmouseout="this.style.boxShadow=''; this.style.transform=''">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem;">
          <div style="flex:1; min-width:0;">
            <h3 style="color:#1e293b; margin:0 0 0.5rem 0; font-size:1rem; line-height:1.3;">${this.data.titulo}</h3>
            <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center; font-size:0.78rem; color:#64748b;">
              <span style="background:${this.isRobotica ? '#06b6d4' : '#1e40af'}; color:white; padding:0.2rem 0.6rem; border-radius:12px; font-size:0.7rem; font-weight:700;">UNIDAD ${this.data.unidad}</span>
              ${etiquetaExtra}
              <span>📅 Trimestre ${this.trimestre}</span>
              <span>⏱️ ~45 min</span>
              <span>📝 ${preguntas} preg · ${tiempo}s c/u</span>
            </div>
          </div>
          <div style="flex-shrink:0; text-align:center;">
            <div style="width:44px; height:44px; border-radius:50%; background:#eff6ff; display:flex; align-items:center; justify-content:center; font-size:1.3rem; color:#1e40af;">${iconoModulo}</div>
            <div style="font-size:0.7rem; color:#1e40af; font-weight:700; margin-top:0.3rem;">VER</div>
          </div>
        </div>
      </div>
    `;
  }
}

// ============================================================
// 🤖 HELPERS ROBÓTICA
// ============================================================
function renderMaterialesRob(materiales) {
  if (!materiales || !materiales.length) return '';
  const items = materiales.map(m => `<li style="margin-bottom:0.4rem; color:#334155; font-size:0.9rem;">🧩 ${m}</li>`).join('');
  return `<div style="margin-bottom:1.25rem; padding:1rem; background:#fffbeb; border:1px solid #fde68a; border-radius:8px;">
    <h4 style="color:#92400e; margin:0 0 0.5rem 0; font-size:1rem;">🧰 Materiales</h4>
    <ul style="margin:0; padding-left:1.25rem;">${items}</ul>
  </div>`;
}

function renderDisenoRob(diseno) {
  if (!diseno) return '';
  return `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; text-align:center;">
    <h4 style="color:#1e40af; margin:0 0 0.5rem 0; font-size:1rem;">🎨 Diseño del proyecto</h4>
    <img src="${diseno}" alt="Diseño" style="max-width:100%; border-radius:8px; border:1px solid #e2e8f0;" onerror="this.style.display='none'; this.insertAdjacentHTML('afterend','<p style=\\'color:#94a3b8;\\'>Imagen no disponible</p>')">
  </div>`;
}

function renderPasosDocenteRob(vd) {
  if (!vd || !vd.pasos) return '';
  const pasos = vd.pasos.map((p, i) => `
    <div style="display:flex; gap:0.75rem; margin-bottom:0.75rem; align-items:flex-start;">
      <span style="background:#06b6d4; color:white; min-width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:0.85rem; font-weight:700; flex-shrink:0;">${i + 1}</span>
      <div style="color:#334155; font-size:0.9rem; line-height:1.5;">${p}</div>
    </div>
  `).join('');
  const errores = (vd.erroresComunes || []).map(e => `<li style="margin-bottom:0.4rem; color:#991b1b; font-size:0.85rem;">${e}</li>`).join('');
  return `
    <div style="margin-bottom:1.25rem; padding:1rem; background:#ecfeff; border:1px solid #a5f3fc; border-radius:8px;">
      <h4 style="color:#0e7490; margin:0 0 0.75rem 0; font-size:1rem;">👨‍🏫 Procedimiento paso a paso (DOCENTE)</h4>
      ${pasos}
    </div>
    ${errores ? `<div style="margin-bottom:1.25rem; padding:1rem; background:#fef2f2; border:1px solid #fecaca; border-radius:8px;">
      <h4 style="color:#991b1b; margin:0 0 0.5rem 0; font-size:1rem;">⚠️ Errores comunes a evitar</h4>
      <ul style="margin:0; padding-left:1.25rem;">${errores}</ul>
    </div>` : ''}
    ${vd.evaluacion ? `<div style="margin-bottom:1.25rem; padding:1rem; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px;">
      <h4 style="color:#166534; margin:0 0 0.5rem 0; font-size:1rem;">📊 Criterios de evaluación</h4>
      <p style="margin:0; color:#334155; font-size:0.9rem;">${vd.evaluacion}</p>
    </div>` : ''}
  `;
}

function renderPasosEstudianteRob(ve) {
  if (!ve || !ve.pasos) return '';
  const pasos = ve.pasos.map((p, i) => `
    <div style="display:flex; gap:0.6rem; margin-bottom:0.5rem; align-items:flex-start;">
      <span style="background:#10b981; color:white; min-width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:0.8rem; font-weight:700; flex-shrink:0;">${i + 1}</span>
      <div style="color:#334155; font-size:0.9rem; line-height:1.5;">${p}</div>
    </div>
  `).join('');
  return `<div style="margin-bottom:1.25rem; padding:1rem; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px;">
    <h4 style="color:#166534; margin:0 0 0.75rem 0; font-size:1rem;">🛠️ Vamos a construirlo</h4>
    ${pasos}
  </div>`;
}

// ============================================================
// 🎥 HELPERS COMPARTIDOS
// ============================================================
function renderVideos(videos) {
  if (!videos || !videos.length) return '';
  const vids = videos.map(v => {
    const id = (v.url || '').match(/(?:youtu\.be\/|v=|embed\/)([^#\&\?]{11})/);
    const embed = id ? `https://www.youtube.com/embed/${id[1]}` : '';
    return `<div style="margin-bottom:1rem;">
      <p style="font-weight:600; margin:0 0 0.4rem 0; color:#1e293b; font-size:0.9rem;">${v.titulo || 'Video'} <span style="color:#64748b; font-weight:400;">⏱️ ${v.duracion || ''}</span></p>
      <div style="position:relative; padding-bottom:56.25%; height:0; border-radius:8px; overflow:hidden; background:#000;">
        <iframe src="${embed}" style="position:absolute; top:0; left:0; width:100%; height:100%; border:0;" allowfullscreen></iframe>
      </div>
      <a href="${v.url}" target="_blank" rel="noopener" style="display:inline-block; margin-top:0.4rem; font-size:0.8rem; color:#1e40af; font-weight:600; text-decoration:none;">▶ Ver en YouTube (si no carga arriba)</a>
    </div>`;
  }).join('');
  return `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px;">
    <h4 style="color:#1e40af; margin:0 0 0.75rem 0; font-size:1rem;">🎥 Videos Complementarios</h4>${vids}
  </div>`;
}

// ============================================================
// 📚 HELPERS ACADÉMICOS
// ============================================================
function renderDesarrollo(tema) {
  if (!tema.desarrollo || !tema.desarrollo.subtemas) return '';
  const subs = tema.desarrollo.subtemas.map(sub => `
    <div style="margin-bottom:1rem; padding-bottom:1rem; border-bottom:1px solid #f1f5f9;">
      <h5 style="color:#1e40af; margin:0 0 0.5rem 0; font-size:0.95rem;">${sub.titulo}</h5>
      <div style="color:#475569; line-height:1.6; font-size:0.88rem;">${sub.contenido}</div>
    </div>
  `).join('');
  return `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; border-left:3px solid #1e40af;">
    <h4 style="color:#1e40af; margin:0 0 0.75rem 0; font-size:1rem;">📚 Desarrollo del Tema</h4>
    ${subs}
  </div>`;
}

function renderCaracteristicas(tema) {
  if (!tema.caracteristicas || !tema.caracteristicas.length) return '';
  const items = tema.caracteristicas.map((c, i) => `
    <div style="display:flex; gap:0.75rem; margin-bottom:0.75rem; align-items:flex-start;">
      <span style="background:#1e40af; color:white; min-width:26px; height:26px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:0.8rem; font-weight:700; flex-shrink:0;">${i + 1}</span>
      <div><strong style="color:#1e293b; font-size:0.9rem;">${c.titulo}</strong><p style="margin:0.2rem 0 0 0; color:#475569; font-size:0.85rem; line-height:1.5;">${c.explicacion || ''}</p></div>
    </div>
  `).join('');
  return `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; border-left:3px solid #14b8a6;">
    <h4 style="color:#14b8a6; margin:0 0 0.75rem 0; font-size:1rem;">✨ Características Principales</h4>
    ${items}
  </div>`;
}

function renderVentajasDesventajas(tema) {
  if (!tema.ventajasDesventajas) return '';
  const vant = (tema.ventajasDesventajas.ventajas || []).map(v => `<li style="margin-bottom:0.4rem; color:#065f46; font-size:0.85rem;"><strong>${v.titulo}:</strong> ${v.explicacion || ''}</li>`).join('');
  const desv = (tema.ventajasDesventajas.desventajas || []).map(d => `<li style="margin-bottom:0.4rem; color:#991b1b; font-size:0.85rem;"><strong>${d.titulo}:</strong> ${d.explicacion || ''}</li>`).join('');
  return `<div style="margin-bottom:1.25rem; display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
    <div style="padding:1rem; background:#f0fdf4; border-radius:8px;"><h5 style="color:#065f46; margin:0 0 0.5rem 0;">✅ Ventajas</h5><ul style="margin:0; padding-left:1.25rem;">${vant}</ul></div>
    <div style="padding:1rem; background:#fef2f2; border-radius:8px;"><h5 style="color:#991b1b; margin:0 0 0.5rem 0;">❌ Desventajas</h5><ul style="margin:0; padding-left:1.25rem;">${desv}</ul></div>
  </div>`;
}

function renderCuadroComparativo(tema) {
  if (!tema.cuadroComparativo) return '';
  const cc = tema.cuadroComparativo;
  const thead = `<tr>${(cc.columnas || []).map(col => `<th style="padding:0.6rem; background:#1e40af; color:white; text-align:left; font-size:0.85rem;">${col}</th>`).join('')}</tr>`;
  const tbody = (cc.filas || []).map(fila => `<tr>${fila.map(celda => `<td style="padding:0.6rem; border-bottom:1px solid #e2e8f0; font-size:0.85rem; color:#334155;">${celda}</td>`).join('')}</tr>`).join('');
  return `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; overflow-x:auto;">
    <h4 style="color:#1e40af; margin:0 0 0.75rem 0; font-size:1rem;">📊 ${cc.titulo || 'Cuadro Comparativo'}</h4>
    <table style="width:100%; border-collapse:collapse;"><thead>${thead}</thead><tbody>${tbody}</tbody></table>
  </div>`;
}

// ============================================================
// MODAL DE TEMA (global)
// ============================================================
window.abrirModalTema = function(temaId, moduloId, level, trimestre) {
  let tema = null;
  try {
    const temas = getTopics(moduloId, level, trimestre);
    tema = temas.find(t => t.id === temaId);
  } catch (e) { console.error('Error buscando tema:', e); }
  if (!tema) { alert('⚠️ Tema no encontrado: ' + temaId); return; }

  const anterior = document.getElementById('modalTemaOverlay');
  if (anterior) anterior.remove();

  const esEstudiante = (typeof window.abrirQuizEst === 'function');
  const esRobotica = moduloId === 'robotica';

  let secciones = '';

  if (esRobotica) {
    const ve = tema.vistaEstudiante || {};
    const vd = tema.vistaDocente || {};
    const tieneProyecto = !!(tema.vistaDocente || tema.vistaEstudiante);

    // 1) Tema + objetivo
    secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; border-left:3px solid #06b6d4;">
      <h4 style="color:#0e7490; margin:0 0 0.5rem 0; font-size:1rem;">🤖 ${ve.tema || tema.titulo}</h4>
      ${tema.objetivo ? `<p style="margin:0; color:#334155; line-height:1.6; font-size:0.9rem;"><strong>🎯 Objetivo:</strong> ${tema.objetivo}</p>` : ''}
    </div>`;

    // 2) Introducción
    if (tema.introduccion) {
      secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; border-left:3px solid #1e40af;">
        <h4 style="color:#1e40af; margin:0 0 0.5rem 0; font-size:1rem;">📖 Introducción</h4>
        <p style="margin:0; color:#334155; line-height:1.6; font-size:0.9rem; white-space:pre-line;">${tema.introduccion}</p>
      </div>`;
    }

    // 3) ¿Sabías que...?
    if (tema.sabiasQue) {
      secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px;">
        <h4 style="color:#1e40af; margin:0 0 0.5rem 0; font-size:1rem;">💡 ${tema.sabiasQue.titulo || '¿Sabías que...?'}</h4>
        <p style="margin:0; color:#334155; line-height:1.6; font-size:0.9rem;">${tema.sabiasQue.contenido || ''}</p>
      </div>`;
    }

    // 4) ¿Para qué te va a servir?
    if (tema.paraQueSirve) {
      secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px;">
        <h4 style="color:#166534; margin:0 0 0.5rem 0; font-size:1rem;">🎯 ¿Para qué te va a servir?</h4>
        <p style="margin:0; color:#334155; line-height:1.6; font-size:0.9rem; white-space:pre-line;">${tema.paraQueSirve}</p>
      </div>`;
    }

    // 5) Desarrollo
    secciones += renderDesarrollo(tema);

    // 6) Características
    secciones += renderCaracteristicas(tema);

    // 7) Ventajas/Desventajas
    secciones += renderVentajasDesventajas(tema);

    // 8) Cuadro Comparativo
    secciones += renderCuadroComparativo(tema);

    // 9) Videos
    secciones += renderVideos(tema.videos);

    // 10) Diseño del proyecto
    secciones += renderDisenoRob(tema.diseno || ve.diseno);

    // 10.5) 📖 BOTÓN MANUAL/GUÍA (aparece después de la imagen)
    if (tema.manualGuia) {
      secciones += `<div style="margin-bottom:1.25rem; text-align:center;">
        <button style="background:linear-gradient(135deg,#8b5cf6,#7c3aed); color:white; border:none; padding:0.9rem 2rem; border-radius:12px; cursor:pointer; font-weight:800; font-size:1.05rem; box-shadow:0 4px 12px rgba(139,92,246,0.4); transition:transform 0.2s;"
          onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform=''"
          onclick="abrirManualGuia('${temaId}', '${moduloId}', '${level}', ${trimestre})">
          📖 Ver MANUAL / GUÍA del proyecto
        </button>
        <p style="font-size:0.8rem; color:#64748b; margin-top:0.4rem;">Pasos detallados de armado para docente y estudiante</p>
      </div>`;
    }

    // 11) Materiales
    secciones += renderMaterialesRob(tema.materiales || ve.materiales);

    // 12) Vista diferenciada
    if (tieneProyecto) {
      const tc = new TopicCard(tema, moduloId, level);

      if (esEstudiante) {
        if (tc.procesoActivadoParaEstudiante()) {
          secciones += renderPasosEstudianteRob(ve);
          if (ve.mision) {
            secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#fef3c7; border:1px solid #fde68a; border-radius:8px;">
              <h4 style="color:#92400e; margin:0 0 0.5rem 0; font-size:1rem;">🏆 Tu misión</h4>
              <p style="margin:0; color:#334155; font-size:0.9rem; line-height:1.6;">${ve.mision}</p>
            </div>`;
          }
        } else {
          secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#fef3c7; border:1px solid #fde68a; border-radius:8px; text-align:center;">
            <p style="margin:0; color:#92400e; font-weight:600; font-size:0.95rem;">⏳ El docente aún no ha activado el proceso de este proyecto. Revisa más tarde.</p>
          </div>`;
        }
        if (tema.datosCuriosos && tema.datosCuriosos.length) {
          secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#fdf4ff; border:1px solid #f5d0fe; border-radius:8px;">
            <h4 style="color:#a21caf; margin:0 0 0.5rem 0; font-size:1rem;">🌟 Datos curiosos</h4>
            <ul style="margin:0; padding-left:1.25rem; color:#334155; font-size:0.9rem; line-height:1.7;">
              ${tema.datosCuriosos.map(d => `<li>${d}</li>`).join('')}
            </ul>
          </div>`;
        }
      } else {
        if (vd.preparacion && vd.preparacion.length) {
          secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#faf5ff; border:1px solid #e9d5ff; border-radius:8px;">
            <h4 style="color:#7e22ce; margin:0 0 0.5rem 0; font-size:1rem;">📋 Preparación previa (antes de clase)</h4>
            <ul style="margin:0; padding-left:1.25rem; color:#334155; font-size:0.9rem; line-height:1.7;">
              ${vd.preparacion.map(p => `<li>${p}</li>`).join('')}
            </ul>
          </div>`;
        }
        secciones += renderPasosDocenteRob(vd);
        if (tema.preguntasGuia && tema.preguntasGuia.length) {
          secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#ecfeff; border:1px solid #a5f3fc; border-radius:8px;">
            <h4 style="color:#0e7490; margin:0 0 0.5rem 0; font-size:1rem;">❓ Preguntas para la clase</h4>
            <ul style="margin:0; padding-left:1.25rem; color:#334155; font-size:0.9rem; line-height:1.7;">
              ${tema.preguntasGuia.map(q => `<li>${q}</li>`).join('')}
            </ul>
          </div>`;
        }
        if (tema.glosario && tema.glosario.length) {
          secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px;">
            <h4 style="color:#1e293b; margin:0 0 0.5rem 0; font-size:1rem;">📚 Glosario para explicar</h4>
            ${tema.glosario.map(g => `<p style="margin:0 0 0.4rem 0; font-size:0.88rem; color:#334155;"><strong>${g.termino}:</strong> ${g.definicion}</p>`).join('')}
          </div>`;
        }
        const yaActivo = tc.procesoActivadoParaEstudiante();
        secciones += `
          <div style="margin-bottom:1.25rem; padding:1rem; background:#eff6ff; border:2px solid #1e40af; border-radius:10px; text-align:center;">
            <p style="margin:0 0 0.75rem 0; color:#1e40af; font-weight:600; font-size:0.9rem;">
              ${yaActivo ? '✅ El proceso YA está visible para los estudiantes (versión simplificada).' : '🔒 El proceso NO está visible para los estudiantes todavía.'}
            </p>
            <button class="btn" style="padding:0.6rem 1.5rem; font-weight:700; color:white; border:none; border-radius:8px; cursor:pointer; background:${yaActivo ? '#f59e0b' : '#10b981'};"
              onclick="toggleProcesoEstudiante('${temaId}', '${moduloId}', '${level}', ${trimestre}, ${!yaActivo})">
              ${yaActivo ? '🔒 Ocultar proceso al estudiante' : '🔓 Activar proceso para estudiantes'}
            </button>
          </div>`;
      }
    }

    // 13) Conclusión
    if (tema.conclusion) {
      secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f0fdfa; border:1px solid #99f6e4; border-radius:8px;">
        <h4 style="color:#115e59; margin:0 0 0.5rem 0; font-size:1rem;">🧠 Cierre de la clase</h4>
        <p style="margin:0; color:#334155; font-size:0.9rem; line-height:1.6;">${tema.conclusion}</p>
      </div>`;
    }

    // 14) Simulador externo
    if (tema.simuladorExterno) {
      secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#ecfeff; border:1px solid #a5f3fc; border-radius:8px; text-align:center;">
        <h4 style="color:#0e7490; margin:0 0 0.5rem 0; font-size:1rem;">🕹️ Simulador interactivo</h4>
        <button class="btn btn-primary" style="padding:0.6rem 1.5rem;" onclick="window.open('${tema.simuladorExterno}','_blank')">🚀 Abrir simulador</button>
      </div>`;
    }

  } else {
    // 📚 FORMATO NORMAL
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
    secciones += renderDesarrollo(tema);
    secciones += renderCaracteristicas(tema);
    secciones += renderVentajasDesventajas(tema);
    secciones += renderCuadroComparativo(tema);
    secciones += renderVideos(tema.videos);
  }

  // Botón de evaluación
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
            <span style="background:${esRobotica ? '#06b6d4' : '#1e40af'}; color:white; padding:0.2rem 0.6rem; border-radius:12px; font-size:0.7rem; font-weight:700;">${esRobotica ? '🤖 ROBÓTICA' : 'UNIDAD ' + tema.unidad}</span>
            <span style="background:#10b981; color:white; padding:0.2rem 0.6rem; border-radius:12px; font-size:0.7rem; font-weight:700;">TRIMESTRE ${trimestre}</span>
            ${tema.codigoCurricular ? `<span style="background:#f1f5f9; color:#475569; padding:0.2rem 0.6rem; border-radius:12px; font-size:0.7rem; font-weight:600;">MINEDUC ${tema.codigoCurricular}</span>` : ''}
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

// ============================================================
// 🔓 Activar/ocultar el PROCESO
// ============================================================
window.toggleProcesoEstudiante = function(temaId, moduloId, level, trimestre, activar) {
  const numMatch = String(temaId).match(/(\d+)$/);
  const numTema = numMatch ? numMatch[1] : '1';
  const claveProceso = `${moduloId}-${level}-t${trimestre}-${numTema}-PROCESO`.toLowerCase();
  const temasActivos = JSON.parse(localStorage.getItem('temas_activos_docente') || '{}');
  temasActivos[claveProceso] = activar;
  localStorage.setItem('temas_activos_docente', JSON.stringify(temasActivos));
  if (window.Sync) Sync.guardarTema(claveProceso, activar);
  const bc = new BroadcastChannel('temas_activos');
  bc.postMessage({ tipo: 'ACTUALIZACION', key: claveProceso, value: activar, ts: Date.now() });
  cerrarModalTema();
  abrirModalTema(temaId, moduloId, level, trimestre);
};

window.cerrarModalTema = function() {
  const m = document.getElementById('modalTemaOverlay');
  if (m) m.remove();
  document.body.style.overflow = '';
};

// Cerrar modal de tema con Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') window.cerrarModalTema();
});

// ============================================================
// 📖 MODAL DE MANUAL/GUÍA DEL PROYECTO
// ============================================================
window.abrirManualGuia = function(temaId, moduloId, level, trimestre) {
  let tema = null;
  try {
    const temas = getTopics(moduloId, level, trimestre);
    tema = temas.find(t => t.id === temaId);
  } catch (e) { console.error('Error buscando tema:', e); }
  if (!tema) { alert('⚠️ Proyecto no encontrado'); return; }
  if (!tema.manualGuia) { alert('⚠️ Este proyecto aún no tiene manual/guía'); return; }

  const m = tema.manualGuia;
  const anterior = document.getElementById('modalManualGuia');
  if (anterior) anterior.remove();

  const li = (arr, cls) => (arr || []).map(x => `<li style="margin-bottom:0.45rem;${cls || ''}">${x}</li>`).join('');
  const ol = (arr) => (arr || []).map((p, i) => `<li style="margin-bottom:0.6rem;"><strong style="color:#059669;">Paso ${i + 1}:</strong> ${p}</li>`).join('');

  const html = `
  <div id="modalManualGuia" style="position:fixed; inset:0; background:rgba(15,23,42,0.9); backdrop-filter:blur(6px); display:flex; align-items:center; justify-content:center; z-index:99999; padding:1rem; overflow-y:auto;">
    <div style="background:white; border-radius:16px; max-width:900px; width:100%; max-height:92vh; overflow-y:auto; box-shadow:0 25px 80px rgba(0,0,0,0.5); position:relative; border:3px solid #8b5cf6;">
      <div style="background:linear-gradient(135deg,#8b5cf6 0%,#7c3aed 100%); padding:1.5rem; border-radius:13px 13px 0 0; color:white; position:sticky; top:0; z-index:5;">
        <button onclick="document.getElementById('modalManualGuia').remove()" style="position:absolute; top:1rem; right:1rem; background:rgba(255,255,255,0.2); border:none; color:white; width:36px; height:36px; border-radius:50%; cursor:pointer; font-size:1.2rem; font-weight:700;">✕</button>
        <div style="font-size:0.85rem; opacity:0.9; margin-bottom:0.4rem;">📖 MANUAL / GUÍA DE ARMADO</div>
        <h2 style="font-size:1.6rem; margin:0 0 0.6rem 0; padding-right:40px;">${tema.titulo}</h2>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap; font-size:0.82rem;">
          <span style="background:rgba(255,255,255,0.2); padding:0.3rem 0.8rem; border-radius:20px;">🎯 ${tema.objetivo || ''}</span>
          <span style="background:rgba(255,255,255,0.2); padding:0.3rem 0.8rem; border-radius:20px;">⏱️ ${tema.tiempo || 45} min</span>
          <span style="background:rgba(255,255,255,0.2); padding:0.3rem 0.8rem; border-radius:20px;">💰 ${m.presupuesto || '$10'}</span>
        </div>
      </div>

      <div style="padding:1.5rem;">
        <div style="display:flex; gap:0.5rem; margin-bottom:1.5rem; border-bottom:2px solid #e2e8f0;">
          <button id="tabDocente" onclick="mostrarSeccionManual('docente')" style="flex:1; padding:0.8rem; border:none; background:#8b5cf6; color:white; border-radius:8px 8px 0 0; cursor:pointer; font-weight:700; font-size:0.95rem;">👨‍🏫 Guía del Docente</button>
          <button id="tabEstudiante" onclick="mostrarSeccionManual('estudiante')" style="flex:1; padding:0.8rem; border:none; background:#f1f5f9; color:#64748b; border-radius:8px 8px 0 0; cursor:pointer; font-weight:700; font-size:0.95rem;">👨‍🎓 Guía del Estudiante</button>
        </div>

        <div id="seccion-docente">
          <div style="background:#fef3c7; border-left:4px solid #f59e0b; padding:1rem; border-radius:0 8px 8px 0; margin-bottom:1.5rem;">
            <h3 style="color:#92400e; margin:0 0 0.5rem 0;">⚠️ Preparación Previa del Docente</h3>
            <ul style="margin:0; padding-left:1.5rem; color:#78350f;">${li(m.preparacionDocente)}</ul>
          </div>
          <div style="background:#dbeafe; border-left:4px solid #3b82f6; padding:1rem; border-radius:0 8px 8px 0; margin-bottom:1.5rem;">
            <h3 style="color:#1e40af; margin:0 0 0.5rem 0;">📦 Lista de Materiales (por kit)</h3>
            <ul style="margin:0; padding-left:1.5rem; color:#1e3a8a;">${li(m.materiales)}</ul>
          </div>
          <div style="background:#d1fae5; border-left:4px solid #10b981; padding:1rem; border-radius:0 8px 8px 0; margin-bottom:1.5rem;">
            <h3 style="color:#065f46; margin:0 0 0.5rem 0;">🔧 Pasos de Montaje (Docente)</h3>
            <ol style="margin:0; padding-left:1.5rem; color:#064e3b;">${m.pasosDocente.map((p, i) => `<li style="margin-bottom:0.6rem;"><strong>Paso ${i + 1}:</strong> ${p}</li>`).join('')}</ol>
          </div>
          <div style="background:#fee2e2; border-left:4px solid #ef4444; padding:1rem; border-radius:0 8px 8px 0; margin-bottom:1.5rem;">
            <h3 style="color:#991b1b; margin:0 0 0.5rem 0;">⚠️ Seguridad y Errores Comunes</h3>
            <ul style="margin:0; padding-left:1.5rem; color:#7f1d1d;">${li(m.seguridad, 'color:#7f1d1d;')}</ul>
          </div>
          <div style="background:#f3e8ff; border-left:4px solid #8b5cf6; padding:1rem; border-radius:0 8px 8px 0;">
            <h3 style="color:#6b21a8; margin:0 0 0.5rem 0;">📊 Evaluación</h3>
            <p style="color:#581c87; margin:0;">${m.evaluacion}</p>
          </div>
        </div>

        <div id="seccion-estudiante" style="display:none;">
          <div style="background:#dbeafe; border-left:4px solid #3b82f6; padding:1rem; border-radius:0 8px 8px 0; margin-bottom:1.5rem;">
            <h3 style="color:#1e40af; margin:0 0 0.5rem 0;">🎯 Tu Misión</h3>
            <p style="color:#1e3a8a; margin:0; font-size:1.05rem; font-weight:600;">${m.misionEstudiante}</p>
          </div>
          <div style="background:#fef3c7; border-left:4px solid #f59e0b; padding:1rem; border-radius:0 8px 8px 0; margin-bottom:1.5rem;">
            <h3 style="color:#92400e; margin:0 0 0.5rem 0;">📦 Materiales que Necesitas</h3>
            <ul style="margin:0; padding-left:1.5rem; color:#78350f;">${li(m.materiales)}</ul>
          </div>
          <div style="background:#d1fae5; border-left:4px solid #10b981; padding:1rem; border-radius:0 8px 8px 0; margin-bottom:1.5rem;">
            <h3 style="color:#065f46; margin:0 0 0.5rem 0;">🔧 Pasos para Armar tu Proyecto</h3>
            <ol style="margin:0; padding-left:1.5rem; color:#064e3b;">${ol(m.pasosEstudiante)}</ol>
          </div>
          <div style="background:#fce7f3; border-left:4px solid #ec4899; padding:1rem; border-radius:0 8px 8px 0; margin-bottom:1.5rem;">
            <h3 style="color:#9d174d; margin:0 0 0.5rem 0;">💡 Tips y Trucos</h3>
            <ul style="margin:0; padding-left:1.5rem; color:#831843;">${li(m.tips)}</ul>
          </div>
          <div style="background:#f3e8ff; border-left:4px solid #8b5cf6; padding:1rem; border-radius:0 8px 8px 0;">
            <h3 style="color:#6b21a8; margin:0 0 0.5rem 0;">🏆 ¡Reto Final!</h3>
            <p style="color:#581c87; margin:0; font-size:1.05rem; font-weight:600;">${m.retoFinal}</p>
          </div>
        </div>
      </div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML('beforeend', html);
};

window.mostrarSeccionManual = function(seccion) {
  document.getElementById('seccion-docente').style.display = seccion === 'docente' ? 'block' : 'none';
  document.getElementById('seccion-estudiante').style.display = seccion === 'estudiante' ? 'block' : 'none';
  const td = document.getElementById('tabDocente'), te = document.getElementById('tabEstudiante');
  if (seccion === 'docente') { td.style.background = '#8b5cf6'; td.style.color = 'white'; te.style.background = '#f1f5f9'; te.style.color = '#64748b'; }
  else { te.style.background = '#8b5cf6'; te.style.color = 'white'; td.style.background = '#f1f5f9'; td.style.color = '#64748b'; }
};

// Cerrar modal de manual con Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const mm = document.getElementById('modalManualGuia');
    if (mm) mm.remove();
  }
});