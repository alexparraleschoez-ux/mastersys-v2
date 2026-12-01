// ============================================================
// 📊 SISTEMA DE REPORTES DE EVALUACIONES
// Guarda, filtra, exporta y limpia los resultados de quizzes
// ============================================================

const STORAGE_KEY = 'resultados_quizzes';
const MAX_RESULTADOS = 1000;

// ------------------------------------------------------------
// 💾 GUARDAR UN RESULTADO
// ------------------------------------------------------------
export function guardarResultadoQuiz(resultado) {
    try {
        const lista = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        lista.push({
            ...resultado,
            id: Date.now() + '-' + Math.random().toString(36).slice(2, 8),
            fecha: new Date().toISOString()
        });
        // Limitar historial para no saturar localStorage
        const recortada = lista.slice(-MAX_RESULTADOS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(recortada));
        console.log('📊 Resultado guardado:', resultado.tipo, '-', resultado.nota?.toFixed(1));
        return true;
    } catch (e) {
        console.error('❌ Error guardando resultado:', e);
        return false;
    }
}

// ------------------------------------------------------------
// 📋 OBTENER TODOS LOS RESULTADOS
// ------------------------------------------------------------
export function obtenerTodosLosResultados() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (e) {
        return [];
    }
}

// ------------------------------------------------------------
// 🔍 FILTRAR RESULTADOS
// ------------------------------------------------------------
export function filtrarResultados({ nivel, moduloId, trimestre, tipo, estado }) {
    let lista = obtenerTodosLosResultados();
    if (nivel) lista = lista.filter(r => r.nivel === nivel);
    if (moduloId) lista = lista.filter(r => r.moduloId === moduloId);
    if (trimestre) lista = lista.filter(r => r.trimestre === parseInt(trimestre));
    if (tipo) lista = lista.filter(r => r.tipo === tipo);
    if (estado === 'aprobado') lista = lista.filter(r => r.aprobado === true);
    if (estado === 'no_aprobado') lista = lista.filter(r => r.aprobado === false);
    return lista.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
}

export function generarExcelHTML(resultados, filtros) {
    const fechaReporte = new Date().toLocaleString('es-EC', {
        year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });
    
    const total = resultados.length;
    const aprobados = resultados.filter(r => r.aprobado).length;
    const noAprobados = total - aprobados;
    const notas = resultados.map(r => r.nota).filter(n => n != null);
    const promedio = notas.length ? (notas.reduce((a, b) => a + b, 0) / notas.length).toFixed(1) : '0.0';
    const maximo = notas.length ? Math.max(...notas).toFixed(1) : '0.0';
    const minimo = notas.length ? Math.min(...notas).toFixed(1) : '0.0';
    
    const filtrosTexto = [];
    if (filtros.nivel) filtrosTexto.push(`Nivel: ${filtros.nivel} BTI`);
    if (filtros.moduloId) filtrosTexto.push(`Módulo: ${filtros.moduloId}`);
    if (filtros.trimestre) filtrosTexto.push(`Trimestre: ${filtros.trimestre}`);
    if (filtros.tipo) filtrosTexto.push(`Tipo: ${filtros.tipo === 'unidad' ? 'Evaluación de Unidad' : 'Mini Quiz'}`);
    if (filtros.estado) filtrosTexto.push(`Estado: ${filtros.estado === 'aprobado' ? 'Aprobados' : 'No aprobados'}`);
    
    // 🔧 HTML compatible con Excel (tablas puras, sin flexbox ni gradients)
    const html = `
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
    <meta charset="utf-8">
    <meta name="ProgId" content="Excel.Sheet">
    <meta name="Generator" content="Microsoft Excel 15">
    <!--[if gte mso 9]>
    <xml>
        <x:ExcelWorkbook>
            <x:ExcelWorksheets>
                <x:ExcelWorksheet>
                    <x:Name>Reporte MasterSys</x:Name>
                    <x:WorksheetOptions>
                        <x:DisplayGridlines/>
                    </x:WorksheetOptions>
                </x:ExcelWorksheet>
            </x:ExcelWorksheets>
        </x:ExcelWorkbook>
    </xml>
    <![endif]-->
    <style>
        body { font-family: Calibri, Arial, sans-serif; margin: 15px; }
        .titulo { background-color: #1e40af; color: white; padding: 12px; font-size: 18px; font-weight: bold; border-radius: 4px; }
        .subtitulo { background-color: #3b82f6; color: white; padding: 8px 12px; font-size: 13px; }
        .stats-table { width: 100%; margin: 15px 0; border-collapse: collapse; }
        .stats-table td { padding: 10px; border: 1px solid #e2e8f0; text-align: center; }
        .stat-label { font-size: 11px; color: #64748b; font-weight: bold; text-transform: uppercase; }
        .stat-value { font-size: 22px; font-weight: bold; }
        .stat-total { background-color: #dbeafe; color: #1e40af; }
        .stat-aprobados { background-color: #d1fae5; color: #065f46; }
        .stat-no-aprobados { background-color: #fee2e2; color: #991b1b; }
        .stat-promedio { background-color: #fef3c7; color: #92400e; }
        .stat-rango { background-color: #ede9fe; color: #5b21b6; }
        .filters-table { width: 100%; margin: 10px 0; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 4px; }
        .filters-table td { padding: 8px 12px; font-size: 12px; color: #475569; }
        .filters-table .filter-title { font-weight: bold; background-color: #e2e8f0; }
        .data-table { width: 100%; border-collapse: collapse; margin: 15px 0; font-size: 12px; }
        .data-table thead th { background-color: #1e40af; color: white; padding: 10px 8px; text-align: left; font-weight: bold; border: 1px solid #1e3a8a; font-size: 11px; text-transform: uppercase; }
        .data-table tbody td { padding: 8px; border: 1px solid #e2e8f0; vertical-align: middle; }
        .data-table tbody tr:nth-child(even) { background-color: #f8fafc; }
        .data-table tbody tr:hover { background-color: #eff6ff; }
        .nota-alta { color: #059669; font-weight: bold; font-size: 14px; }
        .nota-baja { color: #dc2626; font-weight: bold; font-size: 14px; }
        .estado-aprobado { background-color: #d1fae5; color: #065f46; padding: 4px 10px; border-radius: 12px; font-weight: bold; font-size: 11px; text-align: center; }
        .estado-no-aprobado { background-color: #fee2e2; color: #991b1b; padding: 4px 10px; border-radius: 12px; font-weight: bold; font-size: 11px; text-align: center; }
        .tipo-mini { background-color: #fef3c7; color: #92400e; padding: 3px 8px; border-radius: 10px; font-weight: bold; font-size: 10px; text-align: center; }
        .tipo-unidad { background-color: #dbeafe; color: #1e40af; padding: 3px 8px; border-radius: 10px; font-weight: bold; font-size: 10px; text-align: center; }
        .footer { margin-top: 20px; padding: 12px; background-color: #f8fafc; border: 1px solid #e2e8f0; font-size: 11px; color: #64748b; text-align: center; }
        .footer strong { color: #1e40af; }
        .celda-centro { text-align: center; }
        .celda-nombre { font-weight: bold; }
    </style>
</head>
<body>
    <!-- ENCABEZADO -->
    <table width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr><td class="titulo">📊 Reporte de Evaluaciones - MasterSys</td></tr>
        <tr><td class="subtitulo"><strong>Fecha de generación:</strong> ${fechaReporte} &nbsp;&nbsp;|&nbsp;&nbsp; <strong>Total de registros:</strong> ${total} resultado(s)</td></tr>
    </table>
    
    <!-- ESTADÍSTICAS -->
    <table class="stats-table">
        <tr>
            <td class="stat-total">
                <div class="stat-label">Total</div>
                <div class="stat-value">${total}</div>
            </td>
            <td class="stat-aprobados">
                <div class="stat-label">✅ Aprobados</div>
                <div class="stat-value">${aprobados}</div>
            </td>
            <td class="stat-no-aprobados">
                <div class="stat-label">❌ No Aprobados</div>
                <div class="stat-value">${noAprobados}</div>
            </td>
            <td class="stat-promedio">
                <div class="stat-label">📈 Promedio</div>
                <div class="stat-value">${promedio}/10</div>
            </td>
            <td class="stat-rango">
                <div class="stat-label">🏆 Rango</div>
                <div class="stat-value" style="font-size:16px;">${minimo} - ${maximo}</div>
            </td>
        </tr>
    </table>
    
    <!-- FILTROS -->
    ${filtrosTexto.length > 0 ? `
    <table class="filters-table">
        <tr><td class="filter-title" colspan="2">🔍 Filtros aplicados:</td></tr>
        ${filtrosTexto.map(f => `<tr><td>•</td><td>${f}</td></tr>`).join('')}
    </table>
    ` : ''}
    
    <!-- TABLA DE DATOS -->
    <table class="data-table">
        <thead>
            <tr>
                <th class="celda-centro">#</th>
                <th>Fecha</th>
                <th>Cédula</th>
                <th>Nombre del Estudiante</th>
                <th class="celda-centro">Nivel</th>
                <th>Módulo</th>
                <th class="celda-centro">Trimestre</th>
                <th class="celda-centro">Unidad</th>
                <th>Tema</th>
                <th class="celda-centro">Tipo</th>
                <th class="celda-centro">Preguntas</th>
                <th class="celda-centro">Correctas</th>
                <th class="celda-centro">Puntaje</th>
                <th class="celda-centro">Nota</th>
                <th class="celda-centro">Estado</th>
            </tr>
        </thead>
        <tbody>
            ${resultados.map((r, i) => {
                const fecha = r.fecha ? new Date(r.fecha).toLocaleString('es-EC', {
                    year: 'numeric', month: '2-digit', day: '2-digit',
                    hour: '2-digit', minute: '2-digit'
                }) : '-';
                const notaClass = r.nota >= 7 ? 'nota-alta' : 'nota-baja';
                const estadoClass = r.aprobado ? 'estado-aprobado' : 'estado-no-aprobado';
                const estadoTexto = r.aprobado ? '✓ Aprobado' : '✗ No Aprobado';
                const tipoClass = r.tipo === 'unidad' ? 'tipo-unidad' : 'tipo-mini';
                const tipoTexto = r.tipo === 'unidad' ? 'UNIDAD' : 'MINI';
                
                return `
                <tr>
                    <td class="celda-centro" style="font-weight:bold; color:#64748b;">${i + 1}</td>
                    <td>${fecha}</td>
                    <td style="font-weight:600;">${r.codigo || '-'}</td>
                    <td class="celda-nombre">${r.nombre || '-'}</td>
                    <td class="celda-centro">${r.nivel || '-'}</td>
                    <td>${r.moduloNombre || r.moduloId || '-'}</td>
                    <td class="celda-centro">${r.trimestre || '-'}</td>
                    <td class="celda-centro">${r.unidad || '-'}</td>
                    <td title="${r.temaTitulo || ''}">${r.temaTitulo || '-'}</td>
                    <td class="celda-centro"><span class="${tipoClass}">${tipoTexto}</span></td>
                    <td class="celda-centro">${r.preguntas || '-'}</td>
                    <td class="celda-centro" style="font-weight:bold;">${r.correctas || '-'}</td>
                    <td class="celda-centro">${r.puntaje || '-'}/${r.puntajeMaximo || '-'}</td>
                    <td class="celda-centro"><span class="${notaClass}">${r.nota != null ? r.nota.toFixed(1) : '-'}</span></td>
                    <td class="celda-centro"><span class="${estadoClass}">${estadoTexto}</span></td>
                </tr>
                `;
            }).join('')}
        </tbody>
    </table>
    
    <!-- FOOTER -->
    <div class="footer">
        <strong>MasterSys - Sistema de Gestión Educativa</strong> | Bachillerato Técnico en Informática<br>
        Reporte generado automáticamente el ${fechaReporte}
    </div>
</body>
</html>`;
    
    return html;
}

function escaparCSV(valor) {
    const s = String(valor ?? '');
    if (s.includes(',') || s.includes('"') || s.includes('\n') || s.includes('\r')) {
        return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
}

function formatearFecha(iso) {
    if (!iso) return '';
    try {
        const d = new Date(iso);
        return d.toLocaleString('es-EC', {
            year: 'numeric', month: '2-digit', day: '2-digit',
            hour: '2-digit', minute: '2-digit'
        });
    } catch (e) {
        return iso;
    }
}

// ------------------------------------------------------------
// 📥 DESCARGAR EXCEL (HTML con extensión .xls)
// ------------------------------------------------------------
export function descargarExcel(contenido, nombre) {
    const blob = new Blob([contenido], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = nombre;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// ------------------------------------------------------------
// 🗑️ LIMPIAR TODO EL HISTORIAL
// ------------------------------------------------------------
export function limpiarResultados() {
    localStorage.removeItem(STORAGE_KEY);
}

// ------------------------------------------------------------
// 📈 ESTADÍSTICAS RÁPIDAS
// ------------------------------------------------------------
export function calcularEstadisticas(resultados) {
    if (resultados.length === 0) return null;
    const notas = resultados.map(r => r.nota).filter(n => n != null);
    const aprobados = resultados.filter(r => r.aprobado).length;
    return {
        total: resultados.length,
        aprobados: aprobados,
        noAprobados: resultados.length - aprobados,
        promedio: notas.length ? (notas.reduce((a, b) => a + b, 0) / notas.length) : 0,
        maximo: notas.length ? Math.max(...notas) : 0,
        minimo: notas.length ? Math.min(...notas) : 0
    };
}