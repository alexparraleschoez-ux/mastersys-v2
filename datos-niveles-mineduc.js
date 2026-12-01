// ============================================================
// 🏛️ MATRIZ OFICIAL DE NIVELES POR MÓDULO — MINEDUC
// Fuente: PDFs "Módulos Formativos FIP Soporte Informático"
// (ficha individual de cada módulo, campo "Nivel")
// ============================================================

const nivelesMINEDUC = {
    // ---- MÓDULOS GENÉRICOS ----
    'fundamentos-tic':            ['1ero', '2do'],
    'pensamiento-computacional':  ['1ero', '2do'],
    'etica-digital':              ['1ero'],

    // ---- MÓDULOS DE ESPECIALIZACIÓN ----
    'sistemas-operativos':        ['1ero', '2do', '3ro'],
    'mantenimiento':              ['2do', '3ro'],
    'redes':                      ['2do', '3ro'],
    'soporte-tecnico':            ['1ero', '2do', '3ro'],
    'electricidad':               ['1ero', '2do', '3ro']
};

// Orden de visualización en el select de módulos
const ordenModulos = [
    'fundamentos-tic',
    'pensamiento-computacional',
    'etica-digital',
    'sistemas-operativos',
    'mantenimiento',
    'redes',
    'soporte-tecnico',
    'electricidad'
];

window.nivelesMINEDUC = nivelesMINEDUC;
window.ordenModulos = ordenModulos;