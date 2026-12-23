/**
 * COMPONENTE TARJETA DE TEMA - VERSIÓN MODAL
 * El contenido se abre en un modal, no inline.
 * 🤖 v7 — Robótica con formato MIXTO + MANUAL/GUÍA estilo infografía
 *    con activación docente para estudiantes + tabla dinámica por grado
 */
import { getTopics } from '../data/registry.js';

// ============================================================
// 📊 GENERADOR DE TABLA RESUMEN DINÁMICA POR GRADO
// ============================================================
function generarTablaResumen(moduloId, level) {
  const todosProyectos = [];
  for (let t = 1; t <= 3; t++) {
    try {
      const temas = getTopics(moduloId, level, t);
      if (temas && temas.length) {
        temas.forEach(tema => {
          if (tema.manualGuia) {
            todosProyectos.push({
              titulo: tema.titulo,
              materiales: (tema.manualGuia.preparacion?.materiales || tema.materiales || []).slice(0, 4).join(', '),
              presupuesto: tema.manualGuia.presupuesto || tema.presupuestoEstimado || '$10',
              concepto: (tema.objetivo || '').substring(0, 60)
            });
          }
        });
      }
    } catch (e) { /* trimestre sin datos */ }
  }

  if (todosProyectos.length === 0) return '';

  let total = 0;
  todosProyectos.forEach(p => {
    const num = parseFloat(p.presupuesto.replace('$', '').replace(',', '.'));
    if (!isNaN(num)) total += num;
  });

  const etiquetas = {
    'bas-02': '2do EGB', 'bas-03': '3ro EGB', 'bas-04': '4to EGB',
    'bas-05': '5to EGB', 'bas-06': '6to EGB', 'bas-07': '7mo EGB',
    'bas-08': '8vo EGB', 'bas-09': '9no EGB', 'bas-10': '10mo EGB'
  };
  const etiquetaNivel = etiquetas[level] || level;

  const filas = todosProyectos.map((p, i) => `
    <tr style="background:${i % 2 === 0 ? '#f0fdf4' : 'white'};">
      <td style="padding:0.8rem; border:1px solid #e2e8f0; font-weight:700;">${i + 1}</td>
      <td style="padding:0.8rem; border:1px solid #e2e8f0;"><strong>${p.titulo}</strong></td>
      <td style="padding:0.8rem; border:1px solid #e2e8f0; font-size:0.85rem;">${p.materiales}</td>
      <td style="padding:0.8rem; border:1px solid #e2e8f0; text-align:center; font-weight:700; color:#059669;">${p.presupuesto}</td>
      <td style="padding:0.8rem; border:1px solid #e2e8f0; font-size:0.85rem;">${p.concepto}</td>
    </tr>
  `).join('');

  return `
    <div style="margin-bottom:2rem;">
      <h3 style="color:#1e293b; font-size:1.3rem; margin:0 0 1rem 0; padding-bottom:0.5rem; border-bottom:3px solid #10b981;">📊 Resumen de Proyectos - ${etiquetaNivel}</h3>
      <div style="overflow-x:auto;">
        <table style="width:100%; border-collapse:collapse; font-size:0.9rem;">
          <thead>
            <tr style="background:#10b981; color:white;">
              <th style="padding:0.8rem; text-align:left; border:1px solid #059669;">#</th>
              <th style="padding:0.8rem; text-align:left; border:1px solid #059669;">Proyecto</th>
              <th style="padding:0.8rem; text-align:left; border:1px solid #059669;">Materiales clave</th>
              <th style="padding:0.8rem; text-align:center; border:1px solid #059669;">Presupuesto</th>
              <th style="padding:0.8rem; text-align:left; border:1px solid #059669;">Concepto</th>
            </tr>
          </thead>
          <tbody>${filas}</tbody>
          <tfoot>
            <tr style="background:#1e293b; color:white; font-weight:700;">
              <td colspan="3" style="padding:0.8rem; border:1px solid #0f172a; text-align:right;">TOTAL APROXIMADO (${todosProyectos.length} proyectos):</td>
              <td style="padding:0.8rem; border:1px solid #0f172a; text-align:center; font-size:1.1rem;">$${total.toFixed(0)}</td>
              <td style="padding:0.8rem; border:1px solid #0f172a; font-size:0.85rem;">Muchos materiales se reutilizan entre proyectos</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p style="margin-top:0.8rem; font-size:0.85rem; color:#64748b; font-style:italic;">
        💡 <strong>Nota:</strong> El presupuesto es aproximado. Muchos materiales (cables, cinta, tijeras) se reutilizan entre proyectos, reduciendo el costo real.
      </p>
    </div>
  `;
}

// ============================================================
// 💻 RENDERIZADOR DE CÓDIGO ARDUINO
// ============================================================
function renderCodigoArduino(codigoInfo) {
  if (!codigoInfo || !codigoInfo.codigo) return '';
  
  // Escapar caracteres especiales para HTML
  const codigoEscapado = codigoInfo.codigo
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  
  return `
    <div style="margin-bottom:2rem;">
      <h3 style="color:#1e293b; font-size:1.3rem; margin:0 0 0.5rem 0; padding-bottom:0.5rem; border-bottom:3px solid #f59e0b;">💻 Código Arduino</h3>
      <p style="color:#64748b; font-size:0.9rem; margin-bottom:1rem;">${codigoInfo.descripcion || ''}</p>
      
      <div style="position:relative; background:#1e293b; border-radius:12px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.2);">
        <!-- Barra superior estilo editor -->
        <div style="background:#0f172a; padding:0.6rem 1rem; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155;">
          <div style="display:flex; gap:0.4rem;">
            <span style="width:12px; height:12px; border-radius:50%; background:#ef4444;"></span>
            <span style="width:12px; height:12px; border-radius:50%; background:#f59e0b;"></span>
            <span style="width:12px; height:12px; border-radius:50%; background:#10b981;"></span>
          </div>
          <span style="color:#94a3b8; font-size:0.8rem; font-family:monospace;">${codigoInfo.titulo || 'codigo.ino'}</span>
          <button onclick="copiarCodigo(this)" style="background:#3b82f6; color:white; border:none; padding:0.3rem 0.8rem; border-radius:6px; cursor:pointer; font-size:0.8rem; font-weight:600;">📋 Copiar</button>
        </div>
        
        <!-- Bloque de código -->
        <pre style="margin:0; padding:1.2rem; overflow-x:auto; font-family:'Courier New', monospace; font-size:0.85rem; line-height:1.6; color:#e2e8f0;"><code class="codigo-arduino">${codigoEscapado}</code></pre>
      </div>
      
      <div style="background:#fef3c7; border-left:4px solid #f59e0b; padding:0.8rem 1rem; border-radius:0 8px 8px 0; margin-top:1rem; font-size:0.85rem; color:#92400e;">
        <strong>📋 Cómo usar este código:</strong><br>
        1. Abre Arduino IDE en tu computadora.<br>
        2. Crea un nuevo sketch (Archivo > Nuevo).<br>
        3. Selecciona todo el código de arriba y cópialo (Ctrl+C).<br>
        4. Pégalo en Arduino IDE (Ctrl+V), reemplazando todo.<br>
        5. Conecta tu Arduino por USB.<br>
        6. Selecciona el puerto correcto en Herramientas > Puerto.<br>
        7. Presiona el botón "Subir" (→) para cargar el código.<br>
        8. ¡Listo! El Arduino ejecutará el código automáticamente.
      </div>
    </div>
  `;
}

// Función global para copiar código
window.copiarCodigo = function(boton) {
  const bloqueCodigo = boton.closest('div[style*="background:#1e293b"]').querySelector('code');
  const textoCodigo = bloqueCodigo.textContent;
  
  navigator.clipboard.writeText(textoCodigo).then(() => {
    const textoOriginal = boton.textContent;
    boton.textContent = '✅ ¡Copiado!';
    boton.style.background = '#10b981';
    setTimeout(() => {
      boton.textContent = textoOriginal;
      boton.style.background = '#3b82f6';
    }, 2000);
  }).catch(err => {
    // Fallback para navegadores antiguos
    const textarea = document.createElement('textarea');
    textarea.value = textoCodigo;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    boton.textContent = '✅ ¡Copiado!';
    setTimeout(() => { boton.textContent = '📋 Copiar'; }, 2000);
  });
};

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

  claveManual() {
    return `${this.moduleId}-${this.level}-t${this.trimestre}-MANUAL`.toLowerCase();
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

  manualActivadoParaEstudiante() {
    const temasActivos = JSON.parse(localStorage.getItem('temas_activos_docente') || '{}');
    return temasActivos[this.claveManual()] === true;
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

    secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f8fafc; border-radius:8px; border-left:3px solid #06b6d4;">
      <h4 style="color:#0e7490; margin:0 0 0.5rem 0; font-size:1rem;">🤖 ${ve.tema || tema.titulo}</h4>
      ${tema.objetivo ? `<p style="margin:0; color:#334155; line-height:1.6; font-size:0.9rem;"><strong>🎯 Objetivo:</strong> ${tema.objetivo}</p>` : ''}
    </div>`;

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
    secciones += renderDisenoRob(tema.diseno || ve.diseno);

    // 📖 BOTÓN MANUAL/GUÍA (aparece después de la imagen)
    if (tema.manualGuia) {
      secciones += `<div style="margin-bottom:1.25rem; text-align:center;">
        <button style="background:linear-gradient(135deg,#8b5cf6,#7c3aed); color:white; border:none; padding:0.9rem 2rem; border-radius:12px; cursor:pointer; font-weight:800; font-size:1.05rem; box-shadow:0 4px 12px rgba(139,92,246,0.4); transition:transform 0.2s;"
          onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform=''"
          onclick="abrirManualGuia('${temaId}', '${moduloId}', '${level}', ${trimestre})">
          📖 Ver MANUAL / GUÍA del proyecto
        </button>
        <p style="font-size:0.8rem; color:#64748b; margin-top:0.4rem;">Instrucciones de armado paso a paso</p>
      </div>`;
    }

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

        // Botón para activar/ocultar el MANUAL para estudiantes (solo docente)
        if (tema.manualGuia) {
          const manualActivo = tc.manualActivadoParaEstudiante();
          secciones += `
            <div style="margin-bottom:1.25rem; padding:1rem; background:#fef3c7; border:2px solid #f59e0b; border-radius:10px; text-align:center;">
              <p style="margin:0 0 0.75rem 0; color:#92400e; font-weight:600; font-size:0.9rem;">
                ${manualActivo ? '✅ El MANUAL/GUÍA de armado YA está visible para los estudiantes.' : '🔒 El MANUAL/GUÍA de armado NO está visible para los estudiantes todavía.'}
              </p>
              <button class="btn" style="padding:0.6rem 1.5rem; font-weight:700; color:white; border:none; border-radius:8px; cursor:pointer; background:${manualActivo ? '#f59e0b' : '#8b5cf6'};"
                onclick="toggleManualEstudiante('${temaId}', '${moduloId}', '${level}', ${trimestre}, ${!manualActivo})">
                ${manualActivo ? '🔒 Ocultar manual al estudiante' : '🔓 Activar manual para estudiantes'}
              </button>
            </div>`;
        }
      }
    }

    if (tema.conclusion) {
      secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#f0fdfa; border:1px solid #99f6e4; border-radius:8px;">
        <h4 style="color:#115e59; margin:0 0 0.5rem 0; font-size:1rem;">🧠 Cierre de la clase</h4>
        <p style="margin:0; color:#334155; font-size:0.9rem; line-height:1.6;">${tema.conclusion}</p>
      </div>`;
    }

    if (tema.simuladorExterno) {
      secciones += `<div style="margin-bottom:1.25rem; padding:1rem; background:#ecfeff; border:1px solid #a5f3fc; border-radius:8px; text-align:center;">
        <h4 style="color:#0e7490; margin:0 0 0.5rem 0; font-size:1rem;">🕹️ Simulador interactivo</h4>
        <button class="btn btn-primary" style="padding:0.6rem 1.5rem;" onclick="window.open('${tema.simuladorExterno}','_blank')">🚀 Abrir simulador</button>
      </div>`;
    }

  } else {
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

// ============================================================
// 🔓 Activar/ocultar el MANUAL/GUÍA para el estudiante
// ============================================================
window.toggleManualEstudiante = function(temaId, moduloId, level, trimestre, activar) {
  const claveManual = `${moduloId}-${level}-t${trimestre}-MANUAL`.toLowerCase();
  const temasActivos = JSON.parse(localStorage.getItem('temas_activos_docente') || '{}');
  temasActivos[claveManual] = activar;
  localStorage.setItem('temas_activos_docente', JSON.stringify(temasActivos));
  if (window.Sync) Sync.guardarTema(claveManual, activar);
  const bc = new BroadcastChannel('temas_activos');
  bc.postMessage({ tipo: 'ACTUALIZACION', key: claveManual, value: activar, ts: Date.now() });
  const overlay = document.getElementById('modalTemaOverlay');
  if (overlay) overlay.remove();
  document.body.style.overflow = '';
  setTimeout(() => abrirModalTema(temaId, moduloId, level, trimestre), 100);
};

window.cerrarModalTema = function() {
  const m = document.getElementById('modalTemaOverlay');
  if (m) m.remove();
  document.body.style.overflow = '';
};

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') window.cerrarModalTema();
});

// ============================================================
// 📖 MODAL DE MANUAL/GUÍA ESTILO INFOGRAFÍA (sin SVG)
// ============================================================
window.cerrarManualGuia = function() {
  const mm = document.getElementById('modalManualGuia');
  if (mm) mm.remove();
};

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

  // Verificar si el docente activó el manual para estudiantes
  const temasActivos = JSON.parse(localStorage.getItem('temas_activos_docente') || '{}');
  const claveManual = `${moduloId}-${level}-t${trimestre}-MANUAL`.toLowerCase();
  const manualActivado = temasActivos[claveManual] === true;
  const esEstudiante = (typeof window.abrirQuizEst === 'function');

  // Si es estudiante y el manual NO está activado → mostrar bloqueo
  if (esEstudiante && !manualActivado) {
    const html = `
    <div id="modalManualGuia" style="position:fixed; inset:0; background:rgba(15,23,42,0.9); backdrop-filter:blur(6px); display:flex; align-items:center; justify-content:center; z-index:2147483647; padding:1rem;">
      <div style="background:white; border-radius:16px; max-width:500px; width:100%; padding:2rem; box-shadow:0 25px 80px rgba(0,0,0,0.5); position:relative; text-align:center;">
        <button id="btnCerrarManual" style="position:absolute; top:1rem; right:1rem; background:#ef4444; border:none; color:white; width:36px; height:36px; border-radius:50%; cursor:pointer; font-size:1.2rem; font-weight:700;">✕</button>
        <div style="font-size:4rem; margin-bottom:1rem;">🔒</div>
        <h2 style="color:#1e293b; margin-bottom:1rem;">Manual no disponible</h2>
        <p style="color:#64748b; font-size:1rem; line-height:1.6;">El docente aún no ha activado el manual de armado para este proyecto. Revisa más tarde.</p>
      </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', html);
    const btn = document.getElementById('btnCerrarManual');
    if (btn) btn.addEventListener('click', window.cerrarManualGuia);
    return;
  }

  // ✅ TABLA DINÁMICA según el grado actual
  const tablaResumen = generarTablaResumen(moduloId, level);

  // Renderizar pasos de armado (diseño limpio, sin SVG)
  const pasosHTML = (m.pasosArmado || []).map(paso => `
    <div style="display:flex; gap:1.25rem; margin-bottom:1.75rem; align-items:flex-start; padding-bottom:1.75rem; border-bottom:1px dashed #e2e8f0;">
      <div style="flex-shrink:0; width:56px; height:56px; background:linear-gradient(135deg,#8b5cf6,#7c3aed); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:1.4rem; color:white; font-weight:800; box-shadow:0 4px 12px rgba(139,92,246,0.35); position:relative;">
        ${paso.numero}
        ${paso.icono ? `<span style="position:absolute; bottom:-6px; right:-6px; background:white; border-radius:50%; width:26px; height:26px; display:flex; align-items:center; justify-content:center; font-size:0.95rem; box-shadow:0 2px 6px rgba(0,0,0,0.15); border:2px solid #8b5cf6;">${paso.icono}</span>` : ''}
      </div>
      <div style="flex:1; min-width:0;">
        <h4 style="color:#1e293b; margin:0 0 0.4rem 0; font-size:1.08rem; font-weight:700;">Paso ${paso.numero}: ${paso.titulo}</h4>
        <p style="color:#475569; margin:0 0 0.6rem 0; font-size:0.95rem; line-height:1.65;">${paso.descripcion}</p>
        ${paso.detalle ? `<div style="background:#f8fafc; padding:0.75rem 0.9rem; border-radius:8px; border-left:3px solid #8b5cf6; font-size:0.85rem; color:#64748b; line-height:1.55;"><strong style="color:#8b5cf6;">💡 Detalle:</strong> ${paso.detalle}</div>` : ''}
      </div>
    </div>
  `).join('');

  // Renderizar materiales
  const materialesHTML = (m.preparacion && m.preparacion.materiales ? m.preparacion.materiales : []).map(mat => `
    <li style="margin-bottom:0.5rem; color:#334155; font-size:0.9rem;">🧩 ${mat}</li>
  `).join('');

  // Renderizar herramientas
  const herramientasHTML = m.preparacion && m.preparacion.herramientas ? m.preparacion.herramientas.map(h => `
    <li style="margin-bottom:0.5rem; color:#334155; font-size:0.9rem;">🔧 ${h}</li>
  `).join('') : '';

  // Renderizar guía de montaje
  const montajeHTML = m.guiaMontaje && m.guiaMontaje.pasos ? m.guiaMontaje.pasos.map((p, i) => `
    <li style="margin-bottom:0.6rem; color:#064e3b; font-size:0.9rem;">${p}</li>
  `).join('') : '';

  const html = `
  <div id="modalManualGuia" style="position:fixed; inset:0; background:rgba(15,23,42,0.9); backdrop-filter:blur(6px); display:flex; align-items:center; justify-content:center; z-index:2147483647; padding:1rem; overflow-y:auto;">
    <div style="background:white; border-radius:16px; max-width:900px; width:100%; max-height:92vh; overflow-y:auto; box-shadow:0 25px 80px rgba(0,0,0,0.5); position:relative;">

      <!-- Header estilo infografía -->
      <div style="background:linear-gradient(135deg,#1e293b 0%,#334155 100%); padding:2rem; border-radius:13px 13px 0 0; color:white; position:relative;">
        <button id="btnCerrarManualX" style="position:absolute; top:1rem; right:1rem; background:rgba(255,255,255,0.2); border:none; color:white; width:36px; height:36px; border-radius:50%; cursor:pointer; font-size:1.2rem; font-weight:700;">✕</button>
        <div style="font-size:0.85rem; opacity:0.9; margin-bottom:0.5rem; text-transform:uppercase; letter-spacing:1px;">📋 Instrucciones de Armado</div>
        <h2 style="font-size:2rem; margin:0 0 1rem 0; padding-right:40px; color:white; font-weight:800;">${tema.titulo}</h2>
        <div style="display:flex; gap:1rem; flex-wrap:wrap;">
          <span style="background:rgba(139,92,246,0.3); padding:0.5rem 1rem; border-radius:20px; font-size:0.85rem; font-weight:600;">⏱️ ${m.tiempoEstimado || '15 min'}</span>
          <span style="background:rgba(16,185,129,0.3); padding:0.5rem 1rem; border-radius:20px; font-size:0.85rem; font-weight:600;">💰 Presupuesto: ${m.presupuesto || '$10'}</span>
          <span style="background:rgba(245,158,11,0.3); padding:0.5rem 1rem; border-radius:20px; font-size:0.85rem; font-weight:600;">📊 Nivel: ${m.nivel || 'Medio'}</span>
        </div>
      </div>

      <div style="padding:2rem;">

        <!-- ✅ Tabla resumen DINÁMICA del grado actual -->
        ${tablaResumen}

        <!-- Diseño del proyecto (imagen) -->
        ${tema.diseno ? `
        <div style="margin-bottom:2rem;">
          <h3 style="color:#1e293b; font-size:1.3rem; margin:0 0 1rem 0; padding-bottom:0.5rem; border-bottom:3px solid #06b6d4;">🎨 Diseño del proyecto</h3>
          <div style="background:#f8fafc; border:2px solid #e2e8f0; border-radius:12px; padding:1.5rem; text-align:center;">
            <img src="${tema.diseno}" alt="Diseño del proyecto ${tema.titulo}" 
                 style="max-width:100%; height:auto; border-radius:8px; box-shadow:0 4px 12px rgba(0,0,0,0.1);"
                 onerror="this.style.display='none'; this.parentElement.innerHTML='<p style=\\'color:#94a3b8; padding:2rem;\\'>🖼️ Imagen no disponible para este proyecto</p>'">
            <p style="margin-top:0.8rem; font-size:0.85rem; color:#64748b; font-style:italic;">
              💡 Esta imagen muestra cómo debe verse tu proyecto terminado. Úsala como referencia durante el armado.
            </p>
          </div>
        </div>
        ` : ''}

        <!-- Sección: Preparación -->
        <div style="margin-bottom:2rem;">
          <h3 style="color:#1e293b; font-size:1.3rem; margin:0 0 1rem 0; padding-bottom:0.5rem; border-bottom:3px solid #8b5cf6;">🛠️ Preparación</h3>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1.5rem;">
            <div style="background:#fef3c7; padding:1rem; border-radius:8px; border-left:4px solid #f59e0b;">
              <h4 style="color:#92400e; margin:0 0 0.75rem 0; font-size:1rem;">📦 Materiales</h4>
              <ul style="margin:0; padding-left:1.25rem; color:#78350f;">${materialesHTML}</ul>
            </div>
            ${herramientasHTML ? `<div style="background:#dbeafe; padding:1rem; border-radius:8px; border-left:4px solid #3b82f6;">
              <h4 style="color:#1e40af; margin:0 0 0.75rem 0; font-size:1rem;">🔧 Herramientas</h4>
              <ul style="margin:0; padding-left:1.25rem; color:#1e3a8a;">${herramientasHTML}</ul>
            </div>` : ''}
          </div>
        </div>

        <!-- Sección: Pasos de Armado -->
        <div style="margin-bottom:2rem;">
          <h3 style="color:#1e293b; font-size:1.3rem; margin:0 0 1.5rem 0; padding-bottom:0.5rem; border-bottom:3px solid #8b5cf6;">🔧 Cómo Armar el Proyecto</h3>
          ${pasosHTML}
        </div>

        <!-- Sección: Guía de Montaje -->
        ${m.guiaMontaje ? `<div style="margin-bottom:2rem;">
          <h3 style="color:#1e293b; font-size:1.3rem; margin:0 0 1rem 0; padding-bottom:0.5rem; border-bottom:3px solid #10b981;">📐 ${m.guiaMontaje.titulo}</h3>
          <div style="background:#d1fae5; padding:1rem; border-radius:8px; border-left:4px solid #10b981;">
            <ol style="margin:0; padding-left:1.5rem; color:#064e3b;">${montajeHTML}</ol>
          </div>
        </div>` : ''}


        <!-- ✅ Sección: Código Arduino -->
        ${m.codigoArduino ? renderCodigoArduino(m.codigoArduino) : ''}

        <!-- Sección: Sugerencias -->
        ${m.sugerencias ? `<div style="background:#f3e8ff; padding:1rem; border-radius:8px; border-left:4px solid #8b5cf6;">
          <h4 style="color:#6b21a8; margin:0 0 0.5rem 0;">💡 Sugerencias</h4>
          <p style="color:#581c87; margin:0; font-size:0.95rem; line-height:1.6;">${m.sugerencias}</p>
        </div>` : ''}

      </div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML('beforeend', html);

  // Cierre robusto por eventos
  const overlay = document.getElementById('modalManualGuia');
  const btnX = document.getElementById('btnCerrarManualX');
  const btnX2 = document.getElementById('btnCerrarManual');
  if (btnX) btnX.addEventListener('click', window.cerrarManualGuia);
  if (btnX2) btnX2.addEventListener('click', window.cerrarManualGuia);
  if (overlay) overlay.addEventListener('click', (e) => {
    if (e.target === overlay) window.cerrarManualGuia();
  });
};

// Cerrar manual con Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const mm = document.getElementById('modalManualGuia');
    if (mm) mm.remove();
  }
});