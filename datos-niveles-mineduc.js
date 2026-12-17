// ============================================================
// 🏛️ MATRIZ OFICIAL DE NIVELES POR MÓDULO — MINEDUC
// Fuente: PDFs "Módulos Formativos FIP Soporte Informático"
// + Catálogo K-12 (2do EGB → 3ro BGU) para ROBÓTICA
// + IDs canónicos para BLOQUEO por nivel del estudiante
// ============================================================

// ---- 1) CATÁLOGO CANÓNICO DE NIVELES (sin colisiones) ----
// id único, etiqueta visible, bloque y orden de aparición
const catalogoNiveles = {
    'bas-02': { etiqueta: '2do EGB', bloque: 'básica',  orden: 1 },
    'bas-03': { etiqueta: '3ro EGB', bloque: 'básica',  orden: 2 },
    'bas-04': { etiqueta: '4to EGB', bloque: 'básica',  orden: 3 },
    'bas-05': { etiqueta: '5to EGB', bloque: 'básica',  orden: 4 },
    'bas-06': { etiqueta: '6to EGB', bloque: 'básica',  orden: 5 },
    'bas-07': { etiqueta: '7mo EGB', bloque: 'básica',  orden: 6 },
    'bas-08': { etiqueta: '8vo EGB', bloque: 'básica',  orden: 7 },
    'bas-09': { etiqueta: '9no EGB', bloque: 'básica',  orden: 8 },
    'bas-10': { etiqueta: '10mo EGB', bloque: 'básica', orden: 9 },
    'bgu-01': { etiqueta: '1ero BTI', bloque: 'bachillerato', orden: 10 },
    'bgu-02': { etiqueta: '2do BTI',  bloque: 'bachillerato', orden: 11 },
    'bgu-03': { etiqueta: '3ro BTI',  bloque: 'bachillerato', orden: 12 },
};

// ---- 2) ALIAS: cadenas LEGACY ↔ IDs canónicos ----
// Tus módulos viejos usan '1ero/2do/3ro' = BTI. Se traducen así.
const LEGACY_TO_CANON = { '1ero': 'bgu-01', '2do': 'bgu-02', '3ro': 'bgu-03' };
const CANON_TO_LEGACY = { 'bgu-01': '1ero', 'bgu-02': '2do', 'bgu-03': '3ro' };

// ---- 3) MATRIZ LEGACY (NO se toca: compatibilidad total) ----
const nivelesMINEDUC = {
    'fundamentos-tic':           ['1ero', '2do'],
    'pensamiento-computacional': ['1ero', '2do'],
    'etica-digital':             ['1ero'],
    'sistemas-operativos':       ['1ero', '2do', '3ro'],
    'mantenimiento':             ['2do', '3ro'],
    'redes':                     ['2do', '3ro'],
    'soporte-tecnico':           ['1ero', '2do', '3ro'],
    'electricidad':              ['1ero', '2do', '3ro'],
    // ---- NUEVO: Robótica en TODOS los niveles (2do EGB → 3ro BGU) ----
    'robotica': Object.keys(catalogoNiveles), // ['bas-02',...,'bgu-03']
};

const ordenModulos = [
    'fundamentos-tic', 'pensamiento-computacional', 'etica-digital',
    'sistemas-operativos', 'mantenimiento', 'redes',
    'soporte-tecnico', 'electricidad',
    'robotica', // NUEVO
];

// ============================================================
// 🔧 HELPERS DE BLOQUEO (los usará main.js y sync.js)
// ============================================================

// ¿Este módulo está disponible para el nivel CANÓNICO del estudiante?
function moduloDisponibleEnNivel(moduloId, nivelCanal) {
    const arr = nivelesMINEDUC[moduloId];
    if (!arr) return false;
    // Robótica ya usa IDs canónicos → comparación directa
    if (moduloId === 'robotica') return arr.includes(nivelCanal);
    // Módulos legacy → traducir el nivel del estudiante a su alias
    const legacy = CANON_TO_LEGACY[nivelCanal];
    return legacy ? arr.includes(legacy) : arr.includes(nivelCanal);
}

// Lista de módulos visibles para un nivel dado (para el menú del estudiante)
function modulosParaNivel(nivelCanal) {
    return ordenModulos.filter(m => moduloDisponibleEnNivel(m, nivelCanal));
}

// Normaliza un nivel escrito por el usuario ('2do', '2do EGB', 'bas-02') → id canónico
function normalizarNivel(texto) {
    if (!texto) return null;
    const t = String(texto).trim().toLowerCase();
    if (catalogoNiveles[t]) return t;                 // ya es id
    if (LEGACY_TO_CANON[t]) return LEGACY_TO_CANON[t]; // '1ero'→'bgu-01'
    for (const id in catalogoNiveles) {               // '2do egb'→'bas-02'
        if (catalogoNiveles[id].etiqueta.toLowerCase() === t) return id;
    }
    return null;
}

// Niveles ordenados para llenar el <select> del DOCENTE
function nivelesOrdenados() {
    return Object.entries(catalogoNiveles)
        .sort((a, b) => a[1].orden - b[1].orden)
        .map(([id, n]) => ({ id, etiqueta: n.etiqueta, bloque: n.bloque }));
}

// ---- exports ----
window.nivelesMINEDUC = nivelesMINEDUC;
window.ordenModulos = ordenModulos;
window.catalogoNiveles = catalogoNiveles;
window.moduloDisponibleEnNivel = moduloDisponibleEnNivel;
window.modulosParaNivel = modulosParaNivel;
window.normalizarNivel = normalizarNivel;
window.nivelesOrdenados = nivelesOrdenados;