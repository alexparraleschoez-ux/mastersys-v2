/**
 * COMPONENTE TARJETA DE TEMA - VERSIÓN MODAL
 * El contenido se abre en un modal, no inline.
 * 🤖 v2 — Soporte para Robótica con doble vista docente/estudiante
 *         y activación granular del "proceso" para el estudiante.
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

  // 🔑 Extrae el número de tema del id (ej. 'robotica-bas-02-t3-5' → '5')
  extraerNumTema() {
    const match = String(this.data.id).match(/(\d+)$/);
    return match ? match[1] : '1';
  }

  // 🔑 Extrae el trimestre: prefiere data.trimestre, si no lo saca del id
  extraerTrimestre() {
    if (this.data.trimestre) return this.data.trimestre;
    const m = String(this.data.id).match(/-t(\d+)-/);
    return m ? m[1] : 1;
  }

  // 🔑 Genera TODAS las variantes posibles de la clave de activación
  variantesDeClave() {
    const { moduleId, level, trimestre, numTema, data } = this;
    return [
      `${moduleId}-${level}-t${trimestre}-tema${numTema}`,
      `${moduleId}-${level}-t${trimestre}-${numTema}`,
      `${moduleId}-${level}-trimestre-${trimestre}-tema${numTema}`,
      data.id
    ].map(k => String(k).toLowerCase());
  }

  // 🔑 Clave especial para activar el PROCESO al estudiante (solo Robótica)
  claveProceso() {
    return `${this.moduleId}-${this.level}-t${this.trimestre}-${this.numTema}-PROCESO`.toLowerCase();
  }

  checkIfActive() {
    const temasActivos = JSON.parse(localStorage.getItem('temas_activos_docente') || '{}');
    return this.variantesDeClave().some(k => temasActivos[k] === true);
  }

  // ¿El docente ya activó el proceso (pasos) para los estudiantes?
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
// 🤖 BLOQUE ROBÓTICA: render de materiales + diseño + pasos
// ============================================================
function renderMaterialesRob(materiales) {
  if (!materiales || !materiales.length) return '';
  const items = materiales.map(m => `
    <li style="margin-bottom:0.4rem; color:#334155; font-size:0.9rem;">🧩 ${m}</li>
  `).join('');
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

// Pasos DETALLADOS (solo docente)
function renderPasosDocenteRob(vd) {
  if (!vd || !vd.pasos) return '';
  const pasos = vd.pasos.map((p, i) => `
    <div style="display:flex; gap:0.75rem; margin-bottom:0.75rem; align-items:flex-start;">
      <span style="background:#06b6d4; color:white; min-width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:0.85rem; font-weight:700; flex-shrink:0;">${i + 1}</span>
      <div style="color:#334155; font-size:0.9rem; line-height:1.5;">${p}</div>
    </div>
  `).join('');
  const errores = (vd.erroresComunes || []).map(e => `
    <li style="margin-bottom:0.4rem; color:#991b1b; font-size:0.85rem;">${e}</li>
  `).join('');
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

// Pasos SIMPLIFICADOS (para el estudiante, solo si el docente los activó)
function renderPasosEstudianteRob(ve) {
  if (!ve) return '';
  const pasos = (ve.pasos || []).map((p, i) => `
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
  const esProyectoSimple = tema.vistaDocente && tema.vistaEstudiante; // bas-02

  let secciones = '';

  if (esRobotica && esProyectoSimple) {
    // 🤖 Formato PROYECTO SIMPLE (bas-02)
    const ve = tema.vistaEstudiante || {};
    const vd = tema.vistaDocente || {};

    secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; border-left:3px solid #06b6d4;">
      <h4 style="color:#0e7490; margin:0 0 0.5rem 0; font-size:1rem;">🤖 ${ve.tema || tema.titulo}</h4>
      ${tema.objetivo ? `<p style="margin:0; color:#334155; line-height:1.6; font-size:0.9rem;"><strong>🎯 Objetivo:</strong> ${tema.objetivo}</p>` : ''}
    </div>`;

    if (tema.introduccion) {
      secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; border-left:3px solid #1e40af;">
        <h4 style="color:#1e40af; margin:0 0 0.5rem 0; font-size:1rem;">📖 Introducción</h4>
        <p style="margin:0; color:#334155; line-height:1.6; font-size:0.9rem;">${tema.introduccion}</p>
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

    secciones += renderDisenoRob(tema.diseno || ve.diseno);
    secciones += renderMaterialesRob(tema.materiales || ve.materiales);

    if (esEstudiante) {
      const tc = new TopicCard(tema, moduloId, level);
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
      const tc = new TopicCard(tema, moduloId, level);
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

    if (tema.conclusion) {
      secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f0fdfa; border:1px solid #99f6e4; border-radius:8px;">
        <h4 style="color:#115e59; margin:0 0 0.5rem 0; font-size:1rem;">🧠 Cierre de la clase</h4>
        <p style="margin:0; color:#334155; font-size:0.9rem; line-height:1.6;">${tema.conclusion}</p>
      </div>`;
    }

  } else if (esRobotica && !esProyectoSimple) {
    // 🤖 Formato TEMA COMPLETO (bas-03+)
    secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; border-left:3px solid #06b6d4;">
      <h4 style="color:#0e7490; margin:0 0 0.5rem 0; font-size:1rem;">🤖 ${tema.titulo}</h4>
    </div>`;

    if (tema.introduccion) {
      secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; border-left:3px solid #1e40af;">
        <h4 style="color:#1e40af; margin:0 0 0.5rem 0; font-size:1rem;">📖 Introducción</h4>
        <p style="margin:0; color:#334155; line-height:1.6; font-size:0.9rem;">${tema.introduccion}</p>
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

  } else {
    // 📚 Formato NORMAL (gen-001, esp-001, etc.)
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
// 🔓 Activar/ocultar el PROCESO del proyecto al estudiante (Robótica)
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
  // Reabrir el modal para reflejar el cambio
  cerrarModalTema();
  abrirModalTema(temaId, moduloId, level, trimestre);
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