import { CONFIG } from './config.js';
import { TopicCard } from './components/topicCard.js';
import { getTopics, getAvailableTrimesters } from './data/registry.js';
import { Sync } from './sync.js';
import { TAREAS_PREDEFINIDAS, obtenerTareasAsignadas } from './tareas.js';
import { guardarResultadoQuiz } from './core/quiz-results.js';
let quizContextoActual = null;
window.getTopics = getTopics;
window.getAvailableTrimesters = getAvailableTrimesters;

// ============================================================
// 🏷️ MAPAS DE NIVEL (K-12) — alineados con docente.js y registry.js
// ============================================================
const ETIQUETAS_NIVEL = {
    'bas-02': '2do EGB', 'bas-03': '3ro EGB', 'bas-04': '4to EGB', 'bas-05': '5to EGB',
    'bas-06': '6to EGB', 'bas-07': '7mo EGB', 'bas-08': '8vo EGB', 'bas-09': '9no EGB',
    'bas-10': '10mo EGB', 'bgu-01': '1ero BTI', 'bgu-02': '2do BTI', 'bgu-03': '3ro BTI',
    '1ero': '1ero BTI', '2do': '2do BTI', '3ro': '3ro BTI'
};
const CANON_TO_LEGACY = { 'bgu-01': '1ero', 'bgu-02': '2do', 'bgu-03': '3ro' };
const LEGACY_TO_CANON = { '1ero': 'bgu-01', '2do': 'bgu-02', '3ro': 'bgu-03' };

function etiquetaNivel(n) { return ETIQUETAS_NIVEL[n] || n; }

// 🧷 NORMALIZADOR K-12
function normalizarNivel(n) {
    if (!n) return 'bgu-01';
    const s = String(n).trim().toLowerCase();
    const mapa = {
        'bas-02':'bas-02','2do egb':'bas-02',
        'bas-03':'bas-03','3ro egb':'bas-03',
        'bas-04':'bas-04','4to egb':'bas-04',
        'bas-05':'bas-05','5to egb':'bas-05',
        'bas-06':'bas-06','6to egb':'bas-06',
        'bas-07':'bas-07','7mo egb':'bas-07',
        'bas-08':'bas-08','8vo egb':'bas-08',
        'bas-09':'bas-09','9no egb':'bas-09',
        'bas-10':'bas-10','10mo egb':'bas-10',
        'bgu-01':'bgu-01','1ero bti':'bgu-01','1ero':'bgu-01',
        'bgu-02':'bgu-02','2do bti':'bgu-02',
        'bgu-03':'bgu-03','3ro bti':'bgu-03','3ro':'bgu-03'
    };
    return mapa[s] || 'bgu-01';
}

function nivelTrabajo(n) {
    const can = normalizarNivel(n);
    return CANON_TO_LEGACY[can] || can;
}

function nivelRutaEvaluacion(moduloId, nivelTrab) {
    if (moduloId === 'robotica') {
        return LEGACY_TO_CANON[nivelTrab] || nivelTrab;
    }
    return nivelTrab;
}

// ============================================================
// 🔒 BLOQUEO DE SEGURIDAD
// ============================================================
const storedUser = localStorage.getItem(CONFIG.STORAGE_KEYS.USUARIO_ACTUAL);
const rolActual = localStorage.getItem(CONFIG.STORAGE_KEYS.ROL_ACTUAL);

if (!storedUser || !rolActual) {
    alert('🚫 Debes iniciar sesión primero.');
    window.location.href = 'index.html';
} else {
    const userDataParsed = JSON.parse(storedUser);
    if (userDataParsed.tipoReal !== 'estudiante' && userDataParsed.tipoReal !== 'docente') {
        alert('🚫 Acceso denegado.');
        window.location.href = 'index.html';
    }
}

const userData = JSON.parse(storedUser || '{}');
const nombreEl = document.getElementById('estudiante-nombre');
if (nombreEl) nombreEl.textContent = userData.nombre || 'Estudiante';

// ============================================================
// 🔐 CANDADO DE NIVEL
// ============================================================
const esDocente = (userData.tipoReal === 'docente');
const nivelRealEstudiante = nivelTrabajo(userData.nivel);
let currentModuleLevel = esDocente
    ? nivelTrabajo(localStorage.getItem('nivelActual') || '1ero')
    : nivelRealEstudiante;

let currentModuleId = null;
let quizPreguntasMostradasEst = null;
let timerInterval = null;
let tiempoRestante = 0;
let totalTiempoQuiz = 0;
let currentSimuladorFilter = 'todos';

// ============================================================
// 🎮 SIMULADORES DISPONIBLES — FILTRADOS POR EDAD
// ============================================================
const SIMULADORES_DISPONIBLES = [
    // ============================================================
    // 🖥️ CISCO IT — Solo BTI (1ero, 2do, 3ro)
    // ============================================================
    { id: 'cisco-it', modulo: 'esp-003', moduloNombre: 'Redes y Conectividad', niveles: ['1ero','2do','3ro'], trimestre: 1, titulo: 'Cisco IT Essentials Virtual Desktop', descripcion: 'Ensambla computadoras paso a paso.', icono: '🖥️', color: 'linear-gradient(135deg, #1E3A8A, #0EA5E9)', tipo: 'descarga', url: 'simuladores/esp-003-redes/index.html', recurso: 'simuladores/esp-003-redes/recursos/cisco-it-essentials.zip' },

    // ============================================================
    // ⚡ ESP-005: Electricidad y Electrónica — Solo BTI
    // ============================================================
    { id: 'esp005-1ro-t1-1', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 1, titulo: 'El Átomo y el Flujo de Electrones', descripcion: 'Visualiza el movimiento de electrones.', icono: '⚛️', color: 'linear-gradient(135deg, #667eea, #764ba2)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema1-atomo.html' },
    { id: 'esp005-1ro-t1-2', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 2, titulo: 'Multímetro Virtual', descripcion: 'Mide voltaje, corriente y resistencia.', icono: '🔌', color: 'linear-gradient(135deg, #2c3e50, #3498db)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema2-multimetro.html' },
    { id: 'esp005-1ro-t1-3', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 3, titulo: 'Calculadora de Ley de Ohm', descripcion: 'Resuelve circuitos con V = I × R.', icono: '📐', color: 'linear-gradient(135deg, #e74c3c, #c0392b)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema3-ley-ohm.html' },
    { id: 'esp005-1ro-t1-4', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 4, titulo: 'Identificación de Riesgos Eléctricos', descripcion: 'Encuentra peligros en un taller.', icono: '⚠️', color: 'linear-gradient(135deg, #f39c12, #e67e22)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema4-seguridad.html' },
    { id: 'esp005-1ro-t1-5', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 5, titulo: 'Herramientas del Taller', descripcion: 'Explora cada herramienta.', icono: '🔧', color: 'linear-gradient(135deg, #9b59b6, #8e44ad)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema5-herramientas.html' },
    { id: 'esp005-1ro-t1-6', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 6, titulo: 'Constructor de Circuitos', descripcion: 'Arma circuitos básicos.', icono: '💡', color: 'linear-gradient(135deg, #1abc9c, #16a085)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema6-circuitos.html' },
    { id: 'esp005-1ro-t1-7', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 7, titulo: 'Práctica de Mediciones', descripcion: 'Ejercicios guiados de medición.', icono: '📊', color: 'linear-gradient(135deg, #34495e, #2c3e50)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema7-multimetro-practica.html' },
    { id: 'esp005-1ro-t1-8', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 8, titulo: 'Código de Colores de Resistencias', descripcion: 'Lee resistencias por bandas.', icono: '🎨', color: 'linear-gradient(135deg, #e67e22, #d35400)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema8-resistencias.html' },
    { id: 'esp005-1ro-t1-9', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 9, titulo: 'Duración de Batería', descripcion: 'Calcula horas de autonomía.', icono: '🔋', color: 'linear-gradient(135deg, #27ae60, #229954)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema9-baterias.html' },
    { id: 'esp005-1ro-t1-10', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 10, titulo: 'Circuito LED Interactivo', descripcion: 'Arma tu primer circuito con LED.', icono: '✨', color: 'linear-gradient(135deg, #c0392b, #922b21)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema10-led.html' },
    { id: 'esp005-2do-t1-1', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 1, titulo: 'Transistor BJT como Interruptor', descripcion: 'Controla un LED con transistor NPN.', icono: '🔌', color: 'linear-gradient(135deg, #667eea, #764ba2)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema1-transistor-switch.html' },
    { id: 'esp005-2do-t1-2', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 2, titulo: 'Amplificador de Emisor Común', descripcion: 'Observa la amplificación en un BJT.', icono: '📈', color: 'linear-gradient(135deg, #1e3c72, #2a5298)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema2-amplificador.html' },
    { id: 'esp005-2do-t1-3', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 3, titulo: 'Fuente Variable con LM317', descripcion: 'Ajusta R1 y R2 para el voltaje.', icono: '⚡', color: 'linear-gradient(135deg, #27ae60, #229954)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema3-lm317.html' },
    { id: 'esp005-2do-t1-4', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 4, titulo: 'Configuraciones de Op-Amp', descripcion: 'Compara inversor, seguidor y sumador.', icono: '🔬', color: 'linear-gradient(135deg, #8e44ad, #9b59b6)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema4-opamp.html' },
    { id: 'esp005-2do-t1-5', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 5, titulo: 'Disparador de Schmitt', descripcion: 'Histéresis contra ruido.', icono: '⚡', color: 'linear-gradient(135deg, #f39c12, #e67e22)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema5-schmitt.html' },
    { id: 'esp005-2do-t1-6', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 6, titulo: 'Estabilidad de Osciladores', descripcion: 'RC vs cristal.', icono: '⏱️', color: 'linear-gradient(135deg, #2c3e50, #4ca1af)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema6-oscilador.html' },
    { id: 'esp005-2do-t1-7', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 7, titulo: 'Temporizador 555', descripcion: 'Astable y monoestable.', icono: '⏲️', color: 'linear-gradient(135deg, #f1c40f, #f39c12)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema7-555.html' },
    { id: 'esp005-2do-t1-8', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 8, titulo: 'Filtros Electrónicos (Bode)', descripcion: 'Respuesta en frecuencia.', icono: '📉', color: 'linear-gradient(135deg, #16a085, #27ae60)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema8-filtros.html' },
    { id: 'esp005-2do-t1-9', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 9, titulo: 'Dimmer con TRIAC', descripcion: 'Control de fase.', icono: '💡', color: 'linear-gradient(135deg, #c0392b, #e74c3c)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema9-triac.html' },
    { id: 'esp005-2do-t1-10', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 10, titulo: 'Depuración de Circuito', descripcion: 'Encuentra la falla.', icono: '🔍', color: 'linear-gradient(135deg, #34495e, #2c3e50)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema10-debug.html' },
    { id: 'esp005-3ro-t1-1', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 1, tema: 1, titulo: 'Curvas Características MOSFET', descripcion: 'Curvas ID vs VGS.', icono: '⚡', color: 'linear-gradient(135deg, #e74c3c, #c0392b)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema1-mosfet.html' },
    { id: 'esp005-3ro-t1-2', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 1, tema: 2, titulo: 'Fuente Buck Conmutada', descripcion: 'Conversión DC-DC.', icono: '🔌', color: 'linear-gradient(135deg, #3498db, #2980b9)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema2-buck.html' },
    { id: 'esp005-3ro-t1-3', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 1, tema: 3, titulo: 'Tipos de Onda de Inversor', descripcion: 'Cuadrada, modificada, senoidal.', icono: '🌊', color: 'linear-gradient(135deg, #9b59b6, #8e44ad)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema3-inversor.html' },
    { id: 'esp005-3ro-t1-4', modulo: 'esp-005', moduloNombre: 'Sistemas Embebidos', niveles: ['3ro'], trimestre: 1, tema: 4, titulo: 'Interrupciones y Timers', descripcion: 'Respuesta del sistema.', icono: '⏱️', color: 'linear-gradient(135deg, #1abc9c, #16a085)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema4-interrupciones.html' },
    { id: 'esp005-3ro-t1-5', modulo: 'esp-005', moduloNombre: 'Sistemas Embebidos', niveles: ['3ro'], trimestre: 1, tema: 5, titulo: 'Visualizador de Protocolos', descripcion: 'I2C, SPI y CAN.', icono: '📡', color: 'linear-gradient(135deg, #f39c12, #e67e22)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema5-protocolos.html' },
    { id: 'esp005-3ro-t1-6', modulo: 'esp-005', moduloNombre: 'Sistemas Embebidos', niveles: ['3ro'], trimestre: 1, tema: 6, titulo: 'ESP32 Dual-Core FreeRTOS', descripcion: 'Multitarea en paralelo.', icono: '⚡', color: 'linear-gradient(135deg, #27ae60, #229954)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema6-esp32.html' },
    { id: 'esp005-3ro-t1-7', modulo: 'esp-005', moduloNombre: 'Control Avanzado', niveles: ['3ro'], trimestre: 1, tema: 7, titulo: 'Control PID de Temperatura', descripcion: 'Ajusta Kp, Ki, Kd.', icono: '🌡️', color: 'linear-gradient(135deg, #e74c3c, #c0392b)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema7-pid.html' },
    { id: 'esp005-3ro-t1-8', modulo: 'esp-005', moduloNombre: 'Robótica', niveles: ['3ro'], trimestre: 1, tema: 8, titulo: 'Robot Diferencial Virtual', descripcion: 'Cinemática de 2 ruedas.', icono: '🤖', color: 'linear-gradient(135deg, #3498db, #2980b9)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema8-robotica.html' },
    { id: 'esp005-3ro-t1-9', modulo: 'esp-005', moduloNombre: 'Diseño de PCBs', niveles: ['3ro'], trimestre: 1, tema: 9, titulo: 'Editor de PCB Virtual', descripcion: 'Trazado de pistas y DRC.', icono: '🔧', color: 'linear-gradient(135deg, #16a085, #27ae60)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema9-pcb.html' },
    { id: 'esp005-3ro-t1-10', modulo: 'esp-005', moduloNombre: 'Proyecto Integrador', niveles: ['3ro'], trimestre: 1, tema: 10, titulo: 'Planificador de Proyecto', descripcion: 'Genera BOM automático.', icono: '📋', color: 'linear-gradient(135deg, #8e44ad, #9b59b6)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema10-proyecto.html' },
    { id: 'esp005-1ro-t2-1', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 2, tema: 1, titulo: 'Circuitos de Corriente Alterna', descripcion: 'Visualiza ondas senoidales en tiempo real.', icono: '⚡', color: 'linear-gradient(135deg, #f093fb, #f5576c)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t2-tema1-circuitos-ac.html' },
    { id: 'esp005-1ro-t2-2', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 2, tema: 2, titulo: 'Magnetismo y Electromagnetismo', descripcion: 'Campos magnéticos e inducción.', icono: '🧲', color: 'linear-gradient(135deg, #4facfe, #00f2fe)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t2-tema2-magnetismo.html' },
    { id: 'esp005-1ro-t2-3', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 2, tema: 3, titulo: 'Transformadores Básicos', descripcion: 'Relación de transformación.', icono: '🔄', color: 'linear-gradient(135deg, #43e97b, #38f9d7)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t2-tema3-transformadores.html' },
    { id: 'esp005-1ro-t2-4', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 2, tema: 4, titulo: 'Motores Eléctricos', descripcion: 'Tipos y operación de motores.', icono: '⚙️', color: 'linear-gradient(135deg, #fa709a, #fee140)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t2-tema4-motores.html' },
    { id: 'esp005-1ro-t2-5', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 2, tema: 5, titulo: 'Generadores Eléctricos', descripcion: 'Generación de energía eléctrica.', icono: '🔋', color: 'linear-gradient(135deg, #a8edea, #fed6e3)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t2-tema5-generadores.html' },
    { id: 'esp005-1ro-t2-6', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 2, tema: 6, titulo: 'Potencia y Energía Eléctrica', descripcion: 'Cálculo de potencia y consumo.', icono: '💡', color: 'linear-gradient(135deg, #ff9a9e, #fad0c4)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t2-tema6-potencia-electrica.html' },
    { id: 'esp005-1ro-t2-7', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 2, tema: 7, titulo: 'Instalaciones Eléctricas Domiciliarias', descripcion: 'Diseño de instalaciones residenciales.', icono: '🏠', color: 'linear-gradient(135deg, #a18cd1, #fbc2eb)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t2-tema7-instalaciones.html' },
    { id: 'esp005-1ro-t2-8', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 2, tema: 8, titulo: 'Dispositivos de Protección', descripcion: 'Breakers, fusibles y disyuntores.', icono: '🛡️', color: 'linear-gradient(135deg, #84fab0, #8fd3f4)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t2-tema8-protecciones.html' },
    { id: 'esp005-1ro-t2-9', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 2, tema: 9, titulo: 'Sistema de Puesta a Tierra', descripcion: 'Medición de resistencia de tierra.', icono: '⚡', color: 'linear-gradient(135deg, #cfd9df, #e2ebf0)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t2-tema9-puesta-tierra.html' },
    { id: 'esp005-1ro-t2-10', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 2, tema: 10, titulo: 'Sistemas de Iluminación', descripcion: 'Tipos de lámparas y cálculo.', icono: '💡', color: 'linear-gradient(135deg, #ffecd2, #fcb69f)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t2-tema10-iluminacion.html' },
    { id: 'esp005-1ro-t3-1', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 3, tema: 1, titulo: 'Introducción a Electrónica Digital', descripcion: 'Sistemas binarios y lógica.', icono: '🔢', color: 'linear-gradient(135deg, #667eea, #764ba2)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t3-tema1-electronica-digital.html' },
    { id: 'esp005-1ro-t3-2', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 3, tema: 2, titulo: 'Compuertas Lógicas Básicas', descripcion: 'AND, OR, NOT, NAND, NOR.', icono: '🔀', color: 'linear-gradient(135deg, #f093fb, #f5576c)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t3-tema2-compuertas.html' },
    { id: 'esp005-1ro-t3-3', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 3, tema: 3, titulo: 'Tablas de Verdad', descripcion: 'Construcción y análisis.', icono: '📊', color: 'linear-gradient(135deg, #4facfe, #00f2fe)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t3-tema3-tablas-verdad.html' },
    { id: 'esp005-1ro-t3-4', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 3, tema: 4, titulo: 'Circuitos Combinacionales', descripcion: 'Sumadores y multiplexores.', icono: '🔧', color: 'linear-gradient(135deg, #43e97b, #38f9d7)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t3-tema4-circuitos-combinacionales.html' },
    { id: 'esp005-1ro-t3-5', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 3, tema: 5, titulo: 'Circuitos Secuenciales', descripcion: 'Flip-flops y registros.', icono: '🔄', color: 'linear-gradient(135deg, #fa709a, #fee140)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t3-tema5-circuitos-secuenciales.html' },
    { id: 'esp005-1ro-t3-6', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 3, tema: 6, titulo: 'Introducción a Microcontroladores', descripcion: 'Arquitectura básica.', icono: '🤖', color: 'linear-gradient(135deg, #a8edea, #fed6e3)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t3-tema6-microcontroladores.html' },
    { id: 'esp005-1ro-t3-7', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 3, tema: 7, titulo: 'Sensores Electrónicos', descripcion: 'Tipos e interfaz.', icono: '📡', color: 'linear-gradient(135deg, #ff9a9e, #fad0c4)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t3-tema7-sensores.html' },
    { id: 'esp005-1ro-t3-8', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 3, tema: 8, titulo: 'Actuadores y Control', descripcion: 'Motores y relés.', icono: '⚙️', color: 'linear-gradient(135deg, #a18cd1, #fbc2eb)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t3-tema8-actuadores.html' },
    { id: 'esp005-1ro-t3-9', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 3, tema: 9, titulo: 'Automatización Básica', descripcion: 'Conceptos industriales.', icono: '🏭', color: 'linear-gradient(135deg, #84fab0, #8fd3f4)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t3-tema9-automatizacion.html' },
    { id: 'esp005-1ro-t3-10', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 3, tema: 10, titulo: 'Proyecto Integrador 1ero', descripcion: 'Sistema electrónico completo.', icono: '🎓', color: 'linear-gradient(135deg, #cfd9df, #e2ebf0)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t3-tema10-proyecto.html' },
    { id: 'esp005-2do-t2-1', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 2, tema: 1, titulo: 'Amplificadores Operacionales', descripcion: 'Configuraciones básicas de Op-Amp.', icono: '📈', color: 'linear-gradient(135deg, #667eea, #764ba2)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t2-tema1-amplificadores-operacionales.html' },
    { id: 'esp005-2do-t2-2', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 2, tema: 2, titulo: 'Filtros Activos', descripcion: 'Pasa-bajo, pasa-alto y pasa-banda.', icono: '🎛️', color: 'linear-gradient(135deg, #f093fb, #f5576c)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t2-tema2-filtros-activos.html' },
    { id: 'esp005-2do-t2-3', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 2, tema: 3, titulo: 'Osciladores y Generadores', descripcion: 'RC, LC y de cristal.', icono: '〰️', color: 'linear-gradient(135deg, #4facfe, #00f2fe)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t2-tema3-osciladores.html' },
    { id: 'esp005-2do-t2-4', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 2, tema: 4, titulo: 'Fuentes de Poder Reguladas', descripcion: 'Diseño con regulación.', icono: '🔌', color: 'linear-gradient(135deg, #43e97b, #38f9d7)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t2-tema4-fuentes-reguladas.html' },
    { id: 'esp005-2do-t2-5', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 2, tema: 5, titulo: 'Circuitos Integrados Analógicos', descripcion: 'Timer 555 y reguladores.', icono: '🔲', color: 'linear-gradient(135deg, #fa709a, #fee140)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t2-tema5-circuitos-integrados.html' },
    { id: 'esp005-2do-t2-6', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 2, tema: 6, titulo: 'Amplificadores de Potencia', descripcion: 'Clases A, B, AB y D.', icono: '🔊', color: 'linear-gradient(135deg, #a8edea, #fed6e3)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t2-tema6-amplificadores-potencia.html' },
    { id: 'esp005-2do-t2-7', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 2, tema: 7, titulo: 'Modulación de Señales', descripcion: 'AM, FM y comunicaciones.', icono: '📻', color: 'linear-gradient(135deg, #ff9a9e, #fad0c4)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t2-tema7-modulacion.html' },
    { id: 'esp005-2do-t2-8', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 2, tema: 8, titulo: 'Diseño de Circuitos Impresos', descripcion: 'Layout de PCBs.', icono: '🖨️', color: 'linear-gradient(135deg, #a18cd1, #fbc2eb)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t2-tema8-circuitos-impresos.html' },
    { id: 'esp005-2do-t2-9', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 2, tema: 9, titulo: 'Técnicas de Soldadura Avanzada', descripcion: 'SMD y retrabajo.', icono: '🔥', color: 'linear-gradient(135deg, #84fab0, #8fd3f4)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t2-tema9-soldadura-avanzada.html' },
    { id: 'esp005-2do-t2-10', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 2, tema: 10, titulo: 'Diagnóstico de Circuitos', descripcion: 'Osciloscopio y troubleshooting.', icono: '🔍', color: 'linear-gradient(135deg, #cfd9df, #e2ebf0)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t2-tema10-diagnostico.html' },
    { id: 'esp005-2do-t3-1', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 3, tema: 1, titulo: 'Microcontroladores Avanzados', descripcion: 'PIC y Arduino.', icono: '🤖', color: 'linear-gradient(135deg, #667eea, #764ba2)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t3-tema1-microcontroladores-avanzados.html' },
    { id: 'esp005-2do-t3-2', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 3, tema: 2, titulo: 'Sistemas Embebidos', descripcion: 'Diseño de sistemas.', icono: '💻', color: 'linear-gradient(135deg, #f093fb, #f5576c)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t3-tema2-sistemas-embebidos.html' },
    { id: 'esp005-2do-t3-3', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 3, tema: 3, titulo: 'Comunicación Serial', descripcion: 'UART, SPI, I2C.', icono: '📡', color: 'linear-gradient(135deg, #4facfe, #00f2fe)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t3-tema3-comunicacion-serial.html' },
    { id: 'esp005-2do-t3-4', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 3, tema: 4, titulo: 'Conversión A/D y D/A', descripcion: 'Interfaces analógico-digitales.', icono: '🔄', color: 'linear-gradient(135deg, #43e97b, #38f9d7)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t3-tema4-adc-dac.html' },
    { id: 'esp005-2do-t3-5', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 3, tema: 5, titulo: 'Control PWM y Motores', descripcion: 'Velocidad y posición.', icono: '⚙️', color: 'linear-gradient(135deg, #fa709a, #fee140)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t3-tema5-pwm-control.html' },
    { id: 'esp005-2do-t3-6', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 3, tema: 6, titulo: 'Displays e Interfaces', descripcion: 'LCD y LED 7 segmentos.', icono: '📟', color: 'linear-gradient(135deg, #a8edea, #fed6e3)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t3-tema6-display-interfaz.html' },
    { id: 'esp005-2do-t3-7', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 3, tema: 7, titulo: 'Internet de las Cosas (IoT)', descripcion: 'Conectividad y protocolos.', icono: '🌐', color: 'linear-gradient(135deg, #ff9a9e, #fad0c4)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t3-tema7-iot-basico.html' },
    { id: 'esp005-2do-t3-8', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 3, tema: 8, titulo: 'Robótica Básica', descripcion: 'Sensores y control.', icono: '🦾', color: 'linear-gradient(135deg, #a18cd1, #fbc2eb)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t3-tema8-robotica.html' },
    { id: 'esp005-2do-t3-9', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 3, tema: 9, titulo: 'Automatización Avanzada', descripcion: 'PLCs y control.', icono: '🏭', color: 'linear-gradient(135deg, #84fab0, #8fd3f4)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t3-tema9-automatizacion-avanzada.html' },
    { id: 'esp005-2do-t3-10', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 3, tema: 10, titulo: 'Proyecto Integrador 2do', descripcion: 'Sistema embebido completo.', icono: '🎓', color: 'linear-gradient(135deg, #cfd9df, #e2ebf0)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t3-tema10-proyecto.html' },
    { id: 'esp005-3ro-t2-1', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 2, tema: 1, titulo: 'Electrónica de Potencia', descripcion: 'Tiristores y TRIACs.', icono: '⚡', color: 'linear-gradient(135deg, #667eea, #764ba2)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t2-tema1-electronica-potencia.html' },
    { id: 'esp005-3ro-t2-2', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 2, tema: 2, titulo: 'Inversores y Convertidores', descripcion: 'DC-AC, DC-DC, AC-DC.', icono: '🔄', color: 'linear-gradient(135deg, #f093fb, #f5576c)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t2-tema2-inversores.html' },
    { id: 'esp005-3ro-t2-3', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 2, tema: 3, titulo: 'Fuentes Conmutadas', descripcion: 'Flyback, forward, buck, boost.', icono: '🔌', color: 'linear-gradient(135deg, #4facfe, #00f2fe)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t2-tema3-fuentes-conmutadas.html' },
    { id: 'esp005-3ro-t2-4', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 2, tema: 4, titulo: 'Control de Motores Industriales', descripcion: 'Variadores y servos.', icono: '⚙️', color: 'linear-gradient(135deg, #43e97b, #38f9d7)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t2-tema4-motores-industriales.html' },
    { id: 'esp005-3ro-t2-5', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 2, tema: 5, titulo: 'Sistemas UPS', descripcion: 'Respaldo de energía.', icono: '🔋', color: 'linear-gradient(135deg, #fa709a, #fee140)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t2-tema5-sistemas-alimentacion.html' },
    { id: 'esp005-3ro-t2-6', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 2, tema: 6, titulo: 'Energías Renovables', descripcion: 'Solar y eólica.', icono: '☀️', color: 'linear-gradient(135deg, #a8edea, #fed6e3)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t2-tema6-energia-renovable.html' },
    { id: 'esp005-3ro-t2-7', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 2, tema: 7, titulo: 'Eficiencia Energética', descripcion: 'Optimización de consumo.', icono: '🌱', color: 'linear-gradient(135deg, #ff9a9e, #fad0c4)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t2-tema7-eficiencia-energetica.html' },
    { id: 'esp005-3ro-t2-8', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 2, tema: 8, titulo: 'Instalaciones Industriales', descripcion: 'Sistemas industriales.', icono: '🏭', color: 'linear-gradient(135deg, #a18cd1, #fbc2eb)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t2-tema8-instalaciones-industriales.html' },
    { id: 'esp005-3ro-t2-9', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 2, tema: 9, titulo: 'Normativas y Seguridad', descripcion: 'NEC, IEC y normas.', icono: '🛡️', color: 'linear-gradient(135deg, #84fab0, #8fd3f4)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t2-tema9-normativas.html' },
    { id: 'esp005-3ro-t2-10', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 2, tema: 10, titulo: 'Mantenimiento de Sistemas', descripcion: 'Diagnóstico preventivo.', icono: '🔧', color: 'linear-gradient(135deg, #cfd9df, #e2ebf0)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t2-tema10-mantenimiento.html' },
    { id: 'esp005-3ro-t3-1', modulo: 'esp-005', moduloNombre: 'Proyecto Integrador', niveles: ['3ro'], trimestre: 3, tema: 1, titulo: 'Diseño de PCBs Avanzado', descripcion: 'Multicapa y EMI.', icono: '🖨️', color: 'linear-gradient(135deg, #667eea, #764ba2)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t3-tema1-diseno-pcb-avanzado.html' },
    { id: 'esp005-3ro-t3-2', modulo: 'esp-005', moduloNombre: 'Proyecto Integrador', niveles: ['3ro'], trimestre: 3, tema: 2, titulo: 'Sistemas de Control', descripcion: 'PID y estabilidad.', icono: '🎛️', color: 'linear-gradient(135deg, #f093fb, #f5576c)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t3-tema2-sistemas-control.html' },
    { id: 'esp005-3ro-t3-3', modulo: 'esp-005', moduloNombre: 'Proyecto Integrador', niveles: ['3ro'], trimestre: 3, tema: 3, titulo: 'Instrumentación Electrónica', descripcion: 'Sensores industriales.', icono: '📡', color: 'linear-gradient(135deg, #4facfe, #00f2fe)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t3-tema3-instrumentacion.html' },
    { id: 'esp005-3ro-t3-4', modulo: 'esp-005', moduloNombre: 'Proyecto Integrador', niveles: ['3ro'], trimestre: 3, tema: 4, titulo: 'Comunicaciones Digitales', descripcion: 'Modulación y protocolos.', icono: '📶', color: 'linear-gradient(135deg, #43e97b, #38f9d7)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t3-tema4-comunicaciones-digitales.html' },
    { id: 'esp005-3ro-t3-5', modulo: 'esp-005', moduloNombre: 'Proyecto Integrador', niveles: ['3ro'], trimestre: 3, tema: 5, titulo: 'Procesamiento de Señales', descripcion: 'Filtros digitales y FFT.', icono: '📊', color: 'linear-gradient(135deg, #fa709a, #fee140)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t3-tema5-procesamiento-senales.html' },
    { id: 'esp005-3ro-t3-6', modulo: 'esp-005', moduloNombre: 'Proyecto Integrador', niveles: ['3ro'], trimestre: 3, tema: 6, titulo: 'Sistemas Embebidos Avanzados', descripcion: 'RTOS y tiempo real.', icono: '⏱️', color: 'linear-gradient(135deg, #a8edea, #fed6e3)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t3-tema6-sistemas-embebidos-avanzados.html' },
    { id: 'esp005-3ro-t3-7', modulo: 'esp-005', moduloNombre: 'Proyecto Integrador', niveles: ['3ro'], trimestre: 3, tema: 7, titulo: 'IoT Avanzado', descripcion: 'Cloud y MQTT.', icono: '☁️', color: 'linear-gradient(135deg, #ff9a9e, #fad0c4)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t3-tema7-iot-avanzado.html' },
    { id: 'esp005-3ro-t3-8', modulo: 'esp-005', moduloNombre: 'Proyecto Integrador', niveles: ['3ro'], trimestre: 3, tema: 8, titulo: 'Robótica Avanzada', descripcion: 'Cinemática y control.', icono: '🤖', color: 'linear-gradient(135deg, #a18cd1, #fbc2eb)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t3-tema8-robotica-avanzada.html' },
    { id: 'esp005-3ro-t3-9', modulo: 'esp-005', moduloNombre: 'Proyecto Integrador', niveles: ['3ro'], trimestre: 3, tema: 9, titulo: 'IA en Sistemas Embebidos', descripcion: 'Machine learning en edge.', icono: '🧠', color: 'linear-gradient(135deg, #84fab0, #8fd3f4)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t3-tema9-inteligencia-artificial.html' },
    { id: 'esp005-3ro-t3-10', modulo: 'esp-005', moduloNombre: 'Proyecto Integrador', niveles: ['3ro'], trimestre: 3, tema: 10, titulo: 'Proyecto Final de Grado', descripcion: 'Sistema completo e innovador.', icono: '🏆', color: 'linear-gradient(135deg, #cfd9df, #e2ebf0)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t3-tema10-proyecto-final.html' },

    // ============================================================
    // 🤖 SIMULADORES DE ROBÓTICA — FILTRADOS POR EDAD
    // ============================================================

    // 🟢 TRANSVERSALES (bas-08 en adelante — NO para 2do/3ro EGB)
    {
        id: 'rob-tinkercad',
        modulo: 'robotica',
        moduloNombre: 'Robótica',
        niveles: ['bas-08','bas-09','bas-10','1ero','2do','3ro'],
        trimestre: 1,
        titulo: 'Tinkercad Circuits',
        descripcion: 'Simula circuitos y Arduino en el navegador.',
        icono: '🤖',
        color: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
        tipo: 'interactivo',
        url: 'simuladores/robotica/tinkercad.html'
    },
    {
        id: 'rob-wokwi',
        modulo: 'robotica',
        moduloNombre: 'Robótica',
        niveles: ['bas-08','bas-09','bas-10','1ero','2do','3ro'],
        trimestre: 1,
        titulo: 'Wokwi (Arduino/ESP32)',
        descripcion: 'Simula microcontroladores en tiempo real.',
        icono: '⚡',
        color: 'linear-gradient(135deg, #f59e0b, #ef4444)',
        tipo: 'interactivo',
        url: 'simuladores/robotica/wokwi.html'
    },

    // 🎈 3RO EGB — Simuladores acordes a 8-9 años (manuales/mecánicos)
    {
      id: 'rob-carrera-globo',
      modulo: 'robotica',
      moduloNombre: 'Robótica',
      niveles: ['bas-03'],
      trimestre: 2,
      titulo: 'Carrera de Carros con Globo',
      descripcion: 'Infla un globo y lanza tu carro. ¡Aprende sobre acción y reacción!',
      icono: '🎈',
      color: 'linear-gradient(135deg, #ef4444, #f59e0b)',
      tipo: 'interactivo',
      url: 'simuladores/robotica/carrera-globo.html'
    },
    {
      id: 'rob-catapulta-virtual',
      modulo: 'robotica',
      moduloNombre: 'Robótica',
      niveles: ['bas-03'],
      trimestre: 3,
      titulo: 'Catapulta Virtual',
      descripcion: 'Ajusta ángulo y fuerza para lanzar pelotas al objetivo. ¡Aprende sobre energía!',
      icono: '🎯',
      color: 'linear-gradient(135deg, #f59e0b, #ef4444)',
      tipo: 'interactivo',
      url: 'simuladores/robotica/catapulta-virtual.html'
    },
    {
      id: 'rob-marioneta-virtual',
      modulo: 'robotica',
      moduloNombre: 'Robótica',
      niveles: ['bas-03'],
      trimestre: 2,
      titulo: 'Marioneta Robot',
      descripcion: 'Mueve los hilos con sliders y haz bailar tu marioneta robot. ¡Aprende sobre cables de control!',
      icono: '🎭',
      color: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
      tipo: 'interactivo',
      url: 'simuladores/robotica/marioneta-virtual.html'
    },
    {
      id: 'rob-bristlebot-virtual',
      modulo: 'robotica',
      moduloNombre: 'Robótica',
      niveles: ['bas-03'],
      trimestre: 3,
      titulo: 'Bristlebot Virtual',
      descripcion: 'Ajusta motor, peso y cerdas. ¡Descubre cómo la vibración mueve un robot!',
      icono: '🪥',
      color: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
      tipo: 'interactivo',
      url: 'simuladores/robotica/bristlebot-virtual.html'
    },

    // ============================================================
    // 🎮 SIMULADORES ESPECÍFICOS PARA 4TO EGB (bas-04) — REESTRUCTURADOS
    // ============================================================
    {
    id: 'rob-circuito-electrico',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-04'],
    trimestre: 1,
    titulo: 'Simulador de Circuito Eléctrico',
    descripcion: 'Arma un circuito con pila, LED, resistencia e interruptor. ¡Haz que la luz se encienda!',
    icono: '💡',
    color: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/circuito-electrico.html'
    },
    {
    id: 'rob-motor-generador',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-04'],
    trimestre: 2,
    titulo: 'Simulador de Motor y Generador',
    descripcion: 'Construye un motor eléctrico y un generador. ¡Descubre el electromagnetismo!',
    icono: '⚡',
    color: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/motor-generador.html'
    },
    {
    id: 'rob-maquinas-simples',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-04'],
    trimestre: 3,
    titulo: 'Simulador de Máquinas Simples',
    descripcion: 'Experimenta con engranajes, poleas y palancas. ¡Construye un puente levadizo!',
    icono: '⚙️',
    color: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/maquinas-simples.html'
    },
    // ============================================================
    // 🎮 SIMULADORES ESPECÍFICOS PARA 5TO EGB (bas-05)
    // ============================================================
    {
    id: 'rob-brujula',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-05'],
    trimestre: 1,
    titulo: 'Simulador de Brújula Magnética',
    descripcion: 'Imanta una aguja y observa cómo apunta al norte. ¡Aprende sobre el campo magnético terrestre!',
    icono: '🧭',
    color: 'linear-gradient(135deg, #10b981, #059669)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/brujula-magnetica.html'
    },
    {
    id: 'rob-morse',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-05'],
    trimestre: 2,
    titulo: 'Simulador de Código Morse',
    descripcion: 'Escribe mensajes y escúchalos en código Morse. ¡Comunícate como en 1836!',
    icono: '📡',
    color: 'linear-gradient(135deg, #f59e0b, #d97706)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/codigo-morse.html'
    },
    {
    id: 'rob-homopolar',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-05'],
    trimestre: 3,
    titulo: 'Simulador de Motor Homopolar',
    descripcion: 'Construye el motor más simple del mundo. ¡Gira solo con pila, imán y alambre!',
    icono: '🔄',
    color: 'linear-gradient(135deg, #ec4899, #db2777)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/motor-homopolar.html'
    },
    // ============================================================
    // 🎮 SIMULADORES ESPECÍFICOS PARA 6TO EGB (bas-06)
    // ============================================================
    {
    id: 'rob-detector-metales',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-06'],
    trimestre: 1,
    titulo: 'Simulador de Detector de Metales',
    descripcion: 'Detecta objetos metálicos con una bobina electromagnética. ¡Encuentra monedas escondidas!',
    icono: '🔍',
    color: 'linear-gradient(135deg, #6366f1, #4f46e5)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/detector-metales.html'
    },
    {
    id: 'rob-juego-habilidad',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-06'],
    trimestre: 2,
    titulo: 'Juego de Habilidad Eléctrica',
    descripcion: 'Pasa el aro por el alambre sin tocarlo. ¡Si tocas, suena el buzzer!',
    icono: '🎮',
    color: 'linear-gradient(135deg, #f97316, #ea580c)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/juego-habilidad.html'
    },
    {
    id: 'rob-piano-vasos',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-06'],
    trimestre: 3,
    titulo: 'Piano de Vasos de Agua',
    descripcion: 'Toca música con vasos de agua. ¡Cada nivel produce una nota diferente!',
    icono: '🎹',
    color: 'linear-gradient(135deg, #10b981, #059669)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/piano-vasos.html'
    },
    // ============================================================
    // 🎮 SIMULADORES ESPECÍFICOS PARA 7MO EGB (bas-07)
    // ============================================================
    {
    id: 'rob-alarma-ldr',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-07'],
    trimestre: 1,
    titulo: 'Simulador de Alarma con LDR',
    descripcion: 'Construye una alarma que se activa con la oscuridad usando un sensor LDR y transistor.',
    icono: '🔔',
    color: 'linear-gradient(135deg, #f59e0b, #d97706)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/alarma-ldr.html'
    },
    {
    id: 'rob-motor-stirling',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-07'],
    trimestre: 1,
    titulo: 'Simulador de Motor Stirling',
    descripcion: 'Construye un motor que funciona con calor de vela. ¡Energía térmica en movimiento!',
    icono: '🔥',
    color: 'linear-gradient(135deg, #ef4444, #dc2626)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/motor-stirling.html'
    },
    {
    id: 'rob-telefono-vasos',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-07'],
    trimestre: 2,
    titulo: 'Simulador de Teléfono de Vasos',
    descripcion: 'Comunícate a distancia con vasos e hilo. ¡Descubre cómo viaja el sonido!',
    icono: '📞',
    color: 'linear-gradient(135deg, #3b82f6, #2563eb)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/telefono-vasos.html'
    },
    {
    id: 'rob-generador-eolico',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-07'],
    trimestre: 2,
    titulo: 'Simulador de Generador Eólico',
    descripcion: 'Convierte viento en electricidad con aspas de botella. ¡Energía renovable!',
    icono: '💨',
    color: 'linear-gradient(135deg, #10b981, #059669)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/generador-eolico.html'
    },
    {
    id: 'rob-semaforo-555',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-07'],
    trimestre: 3,
    titulo: 'Simulador de Semáforo con CI 555',
    descripcion: 'Construye un semáforo automático con circuito integrado. ¡Tiempos precisos!',
    icono: '🚦',
    color: 'linear-gradient(135deg, #10b981, #059669)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/semaforo-555.html'
    },
    {
    id: 'rob-seguidor-luz',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-07'],
    trimestre: 3,
    titulo: 'Simulador de Robot Seguidor de Luz',
    descripcion: 'Construye un robot que sigue la luz usando LDRs. ¡Fototropismo electrónico!',
    icono: '🤖',
    color: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/robot-seguidor-luz.html'
    },
    // ============================================================
    // 🎮 SIMULADORES ESPECÍFICOS PARA 8VO EGB (bas-08)
    // ============================================================
    {
    id: 'rob-semaforo-arduino',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-08'],
    trimestre: 1,
    titulo: 'Simulador de Semáforo Arduino',
    descripcion: 'Programa un semáforo peatonal con botón. ¡Aprende lógica de Arduino!',
    icono: '🚦',
    color: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/semaforo-arduino.html'
    },
    {
    id: 'rob-esquivador',
    modulo: 'robotica',
    moduloNombre: 'Robótica',
    niveles: ['bas-08'],
    trimestre: 3,
    titulo: 'Simulador de Robot Esquivador',
    descripcion: 'Observa cómo un robot esquiva obstáculos con sensor ultrasónico.',
    icono: '🤖',
    color: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    tipo: 'interactivo',
    url: 'simuladores/robotica/robot-esquivador.html'
    },

// 🧬 9n0 EGB — Simuladores 
    { id: 'rob-seguidor-pid', 
    modulo: 'robotica', 
    moduloNombre: 'Robótica', 
    niveles: ['bas-09'], 
    trimestre: 1, 
    titulo: 'Seguidor de Línea PID', 
    descripcion: 'Ajusta Kp, Ki, Kd y observa cómo el robot sigue la línea.', 
    icono: '🤖', 
    color: 'linear-gradient(135deg,#10b981,#059669)', 
    tipo: 'interactivo', 
    url: 'simuladores/robotica/seguidor-pid.html'
    },

    { id: 'rob-brazo-servos', 
    modulo: 'robotica', 
    moduloNombre: 'Robótica', 
    niveles: ['bas-09'], 
    trimestre: 2, 
    titulo: 'Brazo Robótico con Servos', 
    descripcion: 'Controla 3 servos con sliders y mira el brazo moverse.', 
    icono: '🦾', 
    color: 'linear-gradient(135deg,#8b5cf6,#7c3aed)', 
    tipo: 'interactivo', 
    url: 'simuladores/robotica/brazo-servos.html' 
    },

    // 🧬 10MO EGB — Simuladores acordes a 15-16 años
    {
  id: 'rob-brazo-cinematica',
  modulo: 'robotica',
  moduloNombre: 'Robótica',
  niveles: ['bas-10'],
  trimestre: 2,
  titulo: 'Cinemática Inversa — Brazo 2 DOF',
  descripcion: 'Fija coordenadas y observa cómo el brazo calcula sus ángulos. Dibuja cuadrados y círculos.',
  icono: '🦾',
  color: 'linear-gradient(135deg, #8b5cf6, #22d3ee)',
  tipo: 'interactivo',
  url: 'simuladores/robotica/brazo-cinematica.html'
},
{
  id: 'rob-sumo-arena',
  modulo: 'robotica',
  moduloNombre: 'Robótica',
  niveles: ['bas-10'],
  trimestre: 3,
  titulo: 'Arena de Robot Sumo Autónomo',
  descripcion: 'Torneo de 5 rondas con máquina de estados. Ajusta agresividad, tracción y táctica en vivo.',
  icono: '🥋',
  color: 'linear-gradient(135deg, #f43f5e, #fbbf24)',
  tipo: 'interactivo',
  url: 'simuladores/robotica/robot-sumo.html'
},

// ============================================================
// 🎮 SIMULADORES ESPECÍFICOS PARA 1ERO BACHILLERATO (bgu-01)
// ============================================================
{
  id: 'rob-riego-iot',
  modulo: 'robotica',
  moduloNombre: 'Robótica',
  niveles: ['bgu-01', '1ero'],
  trimestre: 1,
  titulo: 'Simulador de Riego IoT',
  descripcion: 'Controla el riego de una planta desde el celular. ¡Aprende IoT agrícola!',
  icono: '💧',
  color: 'linear-gradient(135deg, #10b981, #059669)',
  tipo: 'interactivo',
  url: 'simuladores/robotica/riego-iot.html'
},
{
  id: 'rob-brazo-bt',
  modulo: 'robotica',
  moduloNombre: 'Robótica',
  niveles: ['bgu-01', '1ero'],
  trimestre: 2,
  titulo: 'Simulador de Brazo Bluetooth',
  descripcion: 'Controla un brazo de 4 servos desde una app. ¡Cinemática en acción!',
  icono: '🦾',
  color: 'linear-gradient(135deg, #f59e0b, #d97706)',
  tipo: 'interactivo',
  url: 'simuladores/robotica/brazo-bluetooth.html'
},

// ============================================================
// 🎮 SIMULADORES ESPECÍFICOS PARA 2DO BTI (bgu-02)
// ============================================================
{
  id: 'rob-semaforo-pir',
  modulo: 'robotica',
  moduloNombre: 'Robótica',
  niveles: ['bgu-02', '2do'],
  trimestre: 1,
  titulo: 'Semáforo Inteligente con PIR',
  descripcion: 'Simula un semáforo que detecta vehículos y cambia solo. ¡Ahorra energía!',
  icono: '🚦',
  color: 'linear-gradient(135deg, #10b981, #059669)',
  tipo: 'interactivo',
  url: 'simuladores/robotica/semaforo-pir.html'
},
{
  id: 'rob-contador-personas',
  modulo: 'robotica',
  moduloNombre: 'Robótica',
  niveles: ['bgu-02', '2do'],
  trimestre: 3,
  titulo: 'Contador de Personas con IR',
  descripcion: 'Cuenta entradas y salidas con 2 sensores IR. ¡Control de aforo en tiempo real!',
  icono: '👥',
  color: 'linear-gradient(135deg, #f59e0b, #d97706)',
  tipo: 'interactivo',
  url: 'simuladores/robotica/contador-personas.html'
},

// ============================================================
// 🎮 SIMULADORES ESPECÍFICOS PARA 3RO BTI (bgu-03)
// ============================================================
{
  id: 'rob-estacionamiento',
  modulo: 'robotica',
  moduloNombre: 'Robótica',
  niveles: ['bgu-03', '3ro'],
  trimestre: 1,
  titulo: 'Estacionamiento Inteligente',
  descripcion: 'Detecta vehículos con sensor ultrasónico y muestra estado con LEDs.',
  icono: '🅿️',
  color: 'linear-gradient(135deg, #10b981, #059669)',
  tipo: 'interactivo',
  url: 'simuladores/robotica/estacionamiento-inteligente.html'
},
{
  id: 'rob-control-acceso',
  modulo: 'robotica',
  moduloNombre: 'Robótica',
  niveles: ['bgu-03', '3ro'],
  trimestre: 1,
  titulo: 'Control de Acceso con Teclado',
  descripcion: 'Ingresa código secreto para abrir la puerta con servo.',
  icono: '🔐',
  color: 'linear-gradient(135deg, #f59e0b, #d97706)',
  tipo: 'interactivo',
  url: 'simuladores/robotica/control-acceso.html'
}
];

window.SIMULADORES_DISPONIBLES = SIMULADORES_DISPONIBLES;

// ============================================================
// 📡 COMUNICACIÓN CON DOCENTE
// ============================================================
const bc = new BroadcastChannel('temas_activos');
bc.onmessage = (e) => {
    console.log('📡 Recibido del docente:', e.data);
    const sync = document.getElementById('sync-status');
    if (sync) {
        sync.textContent = 'Actualizado';
        setTimeout(() => sync.textContent = 'En vivo', 2000);
    }
    window.actualizarVistaEstudiante();
};

window.actualizarVistaEstudiante = function() {
    if (currentModuleId) {
        const mod = [...CONFIG.MODULOS_GENERICOS, ...CONFIG.MODULOS_ESPECIALIZACION].find(m => m.id === currentModuleId);
        if (mod) verDetalleModulo(currentModuleId, mod.nombre);
    } else {
        renderizarModulos();
    }
};

document.addEventListener('visibilitychange', () => {
    if (!document.hidden) window.actualizarVistaEstudiante();
});

window.addEventListener('storage', (e) => {
    if (e.key === CONFIG.STORAGE_KEYS.TEMAS_ACTIVOS_DOCENTE) window.actualizarVistaEstudiante();
});

// ============================================================
// ☁️ POLLING CON GOOGLE SHEETS (cada 5 segundos)
// ============================================================
Sync.iniciarPolling(() => {
    const sync = document.getElementById('sync-status');
    if (sync) {
        sync.textContent = 'Actualizado';
        setTimeout(() => sync.textContent = 'En vivo', 2000);
    }
    const viewModulos = document.getElementById('view-modulos');
    if (currentModuleId && viewModulos && !viewModulos.classList.contains('hidden')) {
        window.actualizarVistaEstudiante();
    }
    const viewTareas = document.getElementById('view-tareas');
    if (viewTareas && !viewTareas.classList.contains('hidden')) {
        if (typeof window.renderizarTareasEst === 'function') {
            window.renderizarTareasEst();
        }
    }
    const viewEval = document.getElementById('view-evaluaciones');
    if (viewEval && !viewEval.classList.contains('hidden')) {
        if (typeof window.renderizarEvaluacionesEst === 'function') {
            window.renderizarEvaluacionesEst();
        }
    }
}, 5000);

// ============================================================
// 🧭 NAVEGACIÓN (con candado de nivel)
// ============================================================
window.cambiarNivel = function(nivel) {
    if (!esDocente) {
        nivel = nivelRealEstudiante;
    }
    currentModuleLevel = nivelTrabajo(nivel);
    localStorage.setItem('nivelActual', currentModuleLevel);
    const nivelInfoEl = document.getElementById('nivel-info');
    if (nivelInfoEl) nivelInfoEl.textContent = 'Mostrando ' + etiquetaNivel(currentModuleLevel);
    generarSidebar();
    const viewModulos = document.getElementById('view-modulos');
    const viewSimuladores = document.getElementById('view-simuladores');
    const viewEvaluaciones = document.getElementById('view-evaluaciones');
    if (viewModulos && !viewModulos.classList.contains('hidden')) volverAModulos();
    if (viewSimuladores && !viewSimuladores.classList.contains('hidden')) renderizarSimuladores();
    if (viewEvaluaciones && !viewEvaluaciones.classList.contains('hidden')) poblarSelectsEval();
};

function generarSidebar() {
    const sidebar = document.getElementById('sidebar-student');
    if (!sidebar) return;
    let html = `
        <div class="sidebar-section">
            <div class="sidebar-title">Navegación Rápida</div>
            <a href="#" class="sidebar-item active" onclick="cambiarVista('dashboard', this)"><span class="sidebar-icon">🏠</span> Dashboard</a>
            <a href="#" class="sidebar-item" onclick="cambiarVista('modulos', this)"><span class="sidebar-icon">📚</span> Mis Módulos</a>
            <a href="#" class="sidebar-item" onclick="cambiarVista('simuladores', this)"><span class="sidebar-icon">🎮</span> Simuladores</a>
            <a href="#" class="sidebar-item" onclick="cambiarVista('evaluaciones', this)"><span class="sidebar-icon">📝</span> Evaluaciones</a>
            <a href="#" class="sidebar-item" onclick="cambiarVista('tareas', this)"><span class="sidebar-icon">📝</span> Tareas</a>
        </div>
        <div class="sidebar-section">
            <div class="sidebar-title">Módulos Genéricos</div>`;
    CONFIG.MODULOS_GENERICOS.forEach(mod => {
        if (mod.niveles && mod.niveles.includes(currentModuleLevel))
            html += `<a href="#" class="sidebar-item" onclick="verDetalleModulo('${mod.id}', '${mod.nombre}')"><span class="sidebar-icon">📘</span> ${mod.nombre}</a>`;
    });
    html += `<div class="sidebar-title" style="margin-top: 1rem;">Especialización</div>`;
    CONFIG.MODULOS_ESPECIALIZACION.forEach(mod => {
        if (mod.niveles && mod.niveles.includes(currentModuleLevel))
            html += `<a href="#" class="sidebar-item" onclick="verDetalleModulo('${mod.id}', '${mod.nombre}')"><span class="sidebar-icon">🔧</span> ${mod.nombre}</a>`;
    });
    html += `</div>`;
    sidebar.innerHTML = html;

    const modulosVisibles = [...CONFIG.MODULOS_GENERICOS, ...CONFIG.MODULOS_ESPECIALIZACION].filter(m => m.niveles && m.niveles.includes(currentModuleLevel));
    const countModulos = document.getElementById('count-modulos');
    if (countModulos) countModulos.textContent = modulosVisibles.length;
    const simuladoresNivel = SIMULADORES_DISPONIBLES.filter(s => s.niveles.includes(currentModuleLevel)).length;
    const countSimuladores = document.getElementById('count-simuladores');
    if (countSimuladores) countSimuladores.textContent = simuladoresNivel;

    // 🔒 Badge del navbar con la etiqueta del nivel
    const badgeNav = document.querySelector('.badge-student');
    if (badgeNav) badgeNav.textContent = etiquetaNivel(currentModuleLevel);

    const sel = document.getElementById('nivel-select');
    if (sel) {
        if (!esDocente) {
            sel.innerHTML = '<option value="' + nivelRealEstudiante + '">' + etiquetaNivel(nivelRealEstudiante) + '</option>';
            sel.value = nivelRealEstudiante;
            sel.disabled = true;
            sel.style.cursor = 'not-allowed';
            sel.style.opacity = '0.85';
            sel.title = 'Tu nivel es ' + etiquetaNivel(nivelRealEstudiante);
        } else {
            sel.disabled = false;
            sel.style.cursor = 'pointer';
            sel.style.opacity = '1';
            sel.value = currentModuleLevel;
        }
    }
    // 🔒 Etiqueta fija (si existe el span del parche de estudiante.html)
    const fijo = document.getElementById('nivel-fijo');
    if (fijo) fijo.textContent = 'Mostrando ' + etiquetaNivel(currentModuleLevel);
}

window.cambiarVista = function(vistaId, elementoMenu) {
    document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
    const vista = document.getElementById('view-' + vistaId);
    if (vista) vista.classList.remove('hidden');
    document.querySelectorAll('.sidebar-item').forEach(el => el.classList.remove('active'));
    if(elementoMenu) elementoMenu.classList.add('active');

    if(vistaId === 'dashboard' || vistaId === 'modulos') volverAModulos();
    if(vistaId === 'simuladores') renderizarSimuladores();
    if(vistaId === 'evaluaciones') {
        poblarSelectsEval();
        renderizarEvaluacionesEst();
    }
    if(vistaId === 'tareas') {
        renderizarTareasEst();
    }
};

// ============================================================
// 📚 MÓDULOS
// ============================================================
window.renderizarModulos = function() {
    const container = document.getElementById('modules-container');
    if (!container) return;
    const todosModulos = [...CONFIG.MODULOS_GENERICOS, ...CONFIG.MODULOS_ESPECIALIZACION];
    const modulosNivel = todosModulos.filter(mod => mod.niveles && mod.niveles.includes(currentModuleLevel));
    if (modulosNivel.length === 0) {
        container.innerHTML = `<div class="card" style="text-align: center; grid-column: 1/-1;"><h3>⏳ Contenido en desarrollo</h3><p>No hay módulos registrados para ${etiquetaNivel(currentModuleLevel)}.</p></div>`;
        return;
    }
    container.innerHTML = modulosNivel.map(mod => `
        <div class="card topic-card" onclick="verDetalleModulo('${mod.id}', '${mod.nombre}')">
            <div class="topic-header" style="flex-direction: column; align-items: flex-start;">
                <span class="badge badge-primary" style="margin-bottom: 0.5rem;">${mod.id.toUpperCase()}</span>
                <h3 class="topic-title">${mod.nombre}</h3>
            </div>
            <div style="padding-top: 0.75rem;">
                <p style="font-size: 0.9rem; color: #64748b;">Haz clic para explorar las unidades y temas.</p>
                <button class="btn btn-primary" style="width: 100%; margin-top: 0.75rem;">Explorar Módulo →</button>
            </div>
        </div>
    `).join('');
};

window.volverAModulos = function() {
    const titulo = document.getElementById('modulo-titulo-vista');
    if (titulo) titulo.textContent = 'Mis Módulos de Estudio 📚';
    const desc = document.getElementById('modulo-desc-vista');
    if (desc) desc.textContent = `Selecciona un módulo para ver sus unidades y temas (${etiquetaNivel(currentModuleLevel)}).`;
    const btnVolver = document.getElementById('btn-volver-modulos');
    if (btnVolver) btnVolver.style.display = 'none';
    const btnActualizar = document.getElementById('btn-actualizar');
    if (btnActualizar) btnActualizar.style.display = 'none';
    currentModuleId = null;
    renderizarModulos();
};

window.verDetalleModulo = function(moduloId, nombreModulo) {
    currentModuleId = moduloId;
    document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
    const viewModulos = document.getElementById('view-modulos');
    if (viewModulos) viewModulos.classList.remove('hidden');
    document.querySelectorAll('.sidebar-item').forEach(el => el.classList.remove('active'));
    const container = document.getElementById('modules-container');
    const titulo = document.getElementById('modulo-titulo-vista');
    if (titulo) titulo.textContent = nombreModulo;
    const desc = document.getElementById('modulo-desc-vista');
    if (desc) desc.textContent = 'Cargando...';
    const btnVolver = document.getElementById('btn-volver-modulos');
    if (btnVolver) btnVolver.style.display = 'block';
    const btnActualizar = document.getElementById('btn-actualizar');
    if (btnActualizar) btnActualizar.style.display = 'inline-block';
    const trimestresDisponibles = getAvailableTrimesters(moduloId, currentModuleLevel);
    if (trimestresDisponibles.length === 0) {
        if (desc) desc.textContent = `No hay contenido para ${etiquetaNivel(currentModuleLevel)}.`;
        container.innerHTML = `<div class="card" style="text-align: center; grid-column: 1/-1;"><h3>⏳ Contenido en desarrollo</h3></div>`;
        return;
    }
    const primerTrimestre = trimestresDisponibles[0];
    if (desc) desc.textContent = `Temas del Trimestre ${primerTrimestre} - Nivel ${etiquetaNivel(currentModuleLevel)}`;
    const tabsHTML = `
        <div class="trimester-tabs">
            ${trimestresDisponibles.map(t => `
                <button onclick="cambiarTrimestre(${t})" id="tab-trimestre-${t}" class="trimester-tab"
                    style="background: ${t === primerTrimestre ? '#1e40af' : '#f1f5f9'}; color: ${t === primerTrimestre ? 'white' : '#1e293b'};">
                    Trimestre ${t}
                </button>
            `).join('')}
        </div>
    `;
    const temas = getTopics(moduloId, currentModuleLevel, primerTrimestre);
    const temasHTML = temas.map(temaData => new TopicCard(temaData, moduloId, currentModuleLevel).render()).join('');
    container.innerHTML = tabsHTML + temasHTML;
};

window.cambiarTrimestre = function(trimestre) {
    if (!currentModuleId) return;
    const trimestresDisponibles = getAvailableTrimesters(currentModuleId, currentModuleLevel);
    trimestresDisponibles.forEach(t => {
        const tab = document.getElementById('tab-trimestre-' + t);
        if (tab) {
            tab.style.background = t === trimestre ? '#1e40af' : '#f1f5f9';
            tab.style.color = t === trimestre ? 'white' : '#1e293b';
        }
    });
    const desc = document.getElementById('modulo-desc-vista');
    if (desc) desc.textContent = `Temas del Trimestre ${trimestre} - Nivel ${etiquetaNivel(currentModuleLevel)}`;
    const container = document.getElementById('modules-container');
    const temas = getTopics(currentModuleId, currentModuleLevel, trimestre);
    const tabsEl = container.querySelector('.trimester-tabs');
    const tabsHTML = tabsEl ? tabsEl.outerHTML : '';
    const temasHTML = temas.map(temaData => new TopicCard(temaData, currentModuleId, currentModuleLevel).render()).join('');
    container.innerHTML = tabsHTML + temasHTML;
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// ============================================================
// 🎮 SIMULADORES
// ============================================================
window.renderizarSimuladores = function() {
    const simuladoresNivel = SIMULADORES_DISPONIBLES.filter(s => s.niveles.includes(currentModuleLevel));
    const modulosConSimuladores = [...new Set(simuladoresNivel.map(s => s.modulo))];
    const filtrosContainer = document.getElementById('simulador-filtros');
    if (filtrosContainer) {
        filtrosContainer.innerHTML = `
            <button onclick="filtrarSimuladores('todos')" class="btn ${currentSimuladorFilter === 'todos' ? 'btn-primary' : 'btn-secondary'}">📋 Todos</button>
            ${modulosConSimuladores.map(modId => {
                const mod = simuladoresNivel.find(s => s.modulo === modId);
                return `<button onclick="filtrarSimuladores('${modId}')" class="btn ${currentSimuladorFilter === modId ? 'btn-primary' : 'btn-secondary'}">${mod.moduloNombre}</button>`;
            }).join('')}
        `;
    }

    const container = document.getElementById('simulators-container');
    if (!container) return;
    let simuladores = simuladoresNivel;
    if (currentSimuladorFilter !== 'todos') simuladores = simuladores.filter(s => s.modulo === currentSimuladorFilter);

    if (simuladores.length === 0) {
        container.innerHTML = `<div class="card" style="text-align: center; grid-column: 1/-1;"><h3>🔧 Sin simuladores</h3></div>`;
        return;
    }

    container.innerHTML = simuladores.map(sim => `
        <div class="simulator-card">
            <div class="simulator-preview">
                <div style="width:100%; height:100%; background: ${sim.color}; display:flex; align-items:center; justify-content:center; color:white; font-size:2.5rem;">${sim.icono}</div>
                <span class="simulator-type-badge ${sim.tipo === 'descarga' ? 'badge-download' : 'badge-launch'}">${sim.tipo === 'descarga' ? 'Descarga' : 'INTERACTIVO'}</span>
            </div>
            <div class="simulator-info">
                <h3 class="simulator-name">${sim.titulo}</h3>
                <p class="simulator-desc">${sim.descripcion}</p>
                <div style="font-size: 0.7rem; color: #64748b; margin-bottom: 0.5rem;">📦 ${sim.modulo.toUpperCase()} · T${sim.trimestre}${sim.tema ? ' · Tema ' + sim.tema : ''}</div>
                <div class="simulator-actions">
                    <button class="btn-sim-action btn-launch" onclick="abrirSimulador('${sim.id}')">Abrir</button>
                    ${sim.recurso ? `<button class="btn-sim-action btn-guide" onclick="descargarRecurso('${sim.recurso}')">📥</button>` : ''}
                </div>
            </div>
        </div>
    `).join('');
};

window.filtrarSimuladores = function(moduloId) {
    currentSimuladorFilter = moduloId;
    renderizarSimuladores();
};

window.abrirSimulador = function(simId) {
    const sim = SIMULADORES_DISPONIBLES.find(s => s.id === simId);
    if (!sim) { alert('⚠️ Simulador no encontrado'); return; }
    window.open(sim.url, '_blank');
};

window.descargarRecurso = function(archivo) {
    const link = document.createElement('a');
    link.href = 'simuladores/esp-003-redes/recursos/' + archivo;
    link.download = archivo;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

// ============================================================
// 📝 EVALUACIONES DEL ESTUDIANTE
// ============================================================
function poblarSelectsEval() {
    const modulosParaEval = [...CONFIG.MODULOS_GENERICOS, ...CONFIG.MODULOS_ESPECIALIZACION]
        .filter(m => m.niveles && m.niveles.includes(currentModuleLevel));
    const evalModEst = document.getElementById('eval-modulo-est');
    if (evalModEst) {
        evalModEst.innerHTML = modulosParaEval.map(m => `<option value="${m.id}">${m.nombre}</option>`).join('');
    }
}

window.renderizarEvaluacionesEst = function() {
    const evalMod = document.getElementById('eval-modulo-est');
    const evalTrim = document.getElementById('eval-trimestre-est');
    const container = document.getElementById('lista-evaluaciones-est');
    if (!evalMod || !evalTrim || !container) return;
    const moduloId = evalMod.value;
    if (!moduloId) { container.innerHTML = '<p class="text-muted">Selecciona un módulo.</p>'; return; }

    const trimSel = parseInt(evalTrim.value) || null;
    const trimestres = getAvailableTrimesters(moduloId, currentModuleLevel);
    evalTrim.innerHTML = trimestres.map(t => `<option value="${t}">Trimestre ${t}</option>`).join('');
    if (trimSel && trimestres.includes(trimSel)) evalTrim.value = trimSel;

    const trimestre = parseInt(evalTrim.value) || trimestres[0];
    if (!trimestre) { container.innerHTML = '<p class="text-muted">No hay trimestres disponibles.</p>'; return; }

    const temas = getTopics(moduloId, currentModuleLevel, trimestre);
    if (temas.length === 0) { container.innerHTML = '<p class="text-muted">No hay temas en este trimestre.</p>'; return; }

    const temasActivos = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.TEMAS_ACTIVOS_DOCENTE) || '{}');
    const temasActivosFiltrados = temas.filter(tema => {
        const match = tema.id.match(/(\d+)$/);
        const numTema = match ? match[1] : '1';
        const keyLegacy = `${moduloId}-${currentModuleLevel}-t${trimestre}-tema${numTema}`.toLowerCase();
        const keyDirecta = String(tema.id).toLowerCase();
        return temasActivos[keyLegacy] === true || temasActivos[keyDirecta] === true;
    });

    if (temasActivosFiltrados.length === 0) {
        container.innerHTML = '<div class="card" style="text-align: center; padding: 2rem;"><h3>⚠️ Sin evaluaciones disponibles</h3><p class="text-muted">Tu docente aún no ha activado los temas de este trimestre.</p></div>';
        return;
    }

    let html = temasActivosFiltrados.map((tema, idx) => `
        <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 200px;">
                <div style="font-weight: 700; color: #1e293b;">TEMA ${idx + 1}: ${tema.titulo}</div>
                <div style="font-size: 0.8rem; color: #64748b;">${tema.evaluacion.preguntasAMostrar} preguntas · ${tema.evaluacion.tiempoPorPregunta}s c/u · ${tema.evaluacion.puntajeTotal} pts · Unidad ${tema.unidad}</div>
            </div>
            <button class="btn btn-primary" onclick="abrirQuizEst('${tema.id}', '${moduloId}', ${trimestre})">🎯 Iniciar Evaluación</button>
        </div>
    `).join('');

    const unidades = [...new Set(temasActivosFiltrados.map(t => t.unidad))];
    unidades.forEach(unidad => {
        const temasUnidad = temasActivosFiltrados.filter(t => t.unidad === unidad);
        const totalPreguntas = temasUnidad.length * 5;
        html += `
            <div class="eval-unidad-banner">
                <div class="eval-unidad-inner">
                    <div>
                        <h3>🎓 Evaluación General de Unidad ${unidad}</h3>
                        <p>${temasUnidad.length} temas · ${totalPreguntas} preguntas aleatorias · Necesitas 7/10 para aprobar</p>
                    </div>
                    <button class="btn-eval-unidad" onclick="iniciarEvaluacionUnidad('${moduloId}', ${trimestre}, ${unidad})">🚀 Iniciar Evaluación de Unidad</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
};

window.abrirQuizEst = async function(temaId, moduloId, trimestre) {
    const tema = getTopics(moduloId, currentModuleLevel, trimestre).find(t => t.id === temaId);
    if (!tema) { alert('Tema no encontrado'); return; }

    const modInfo = [...CONFIG.MODULOS_GENERICOS, ...CONFIG.MODULOS_ESPECIALIZACION].find(m => m.id === moduloId);
    quizContextoActual = {
        tipo: 'mini',
        moduloId: moduloId,
        moduloNombre: modInfo ? modInfo.nombre : moduloId,
        temaId: temaId,
        temaTitulo: tema.titulo,
        trimestre: trimestre,
        unidad: tema.unidad,
        nivel: currentModuleLevel
    };

    const match = temaId.match(/(\d+)$/);
    const numTema = match ? match[1] : '1';
    const nivelRuta = nivelRutaEvaluacion(moduloId, currentModuleLevel);
    const ruta = `./evaluaciones/por-tema/${moduloId}/${nivelRuta}-trimestre-${trimestre}-tema${numTema}.js`;

    console.log('🔍 Buscando banco en:', ruta);

    const modalAnterior = document.getElementById('quizOverlayEst');
    if (modalAnterior) modalAnterior.remove();

    const modalHTML = `
        <div class="quiz-modal-overlay" id="quizOverlayEst">
            <div class="quiz-modal">
                <button class="btn-close-modal" onclick="cerrarQuizEst()">✕ Cerrar</button>
                <h2>📝 ${tema.titulo}</h2>
                <p id="quizInfoEst" style="color: #64748b; margin-bottom: 1rem;">Cargando preguntas...</p>
                <div id="quizContenidoEst"></div>
                <div style="text-align: center; margin-top: 1.5rem;">
                    <button class="btn-check-quiz" id="btnCalificarEst" onclick="calificarQuizEst()">✅ Calificar Respuestas</button>
                </div>
                <div id="quizResultadoEst"></div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    setTimeout(() => {
        document.getElementById('quizOverlayEst').classList.add('open');
    }, 50);

    try {
        const mod = await import(ruta);
        const banco = Object.values(mod)[0];
        if (!banco.preguntas || banco.preguntas.length === 0) {
            document.getElementById('quizInfoEst').innerHTML = '<div style="background:#fef3c7; border:1px solid #f59e0b; border-radius:8px; padding:1rem; color:#92400e;"><strong>⚠️ Banco vacío</strong><br>Este tema aún no tiene preguntas cargadas.</div>';
            document.getElementById('btnCalificarEst').style.display = 'none';
            return;
        }
        window.quizBancoActualEst = banco;

        const preguntas = banco.preguntas.slice(0, tema.evaluacion.preguntasAMostrar);
        quizPreguntasMostradasEst = preguntas;
        document.getElementById('quizInfoEst').textContent =
            `${preguntas.length} preguntas · 110s por pregunta · Puntaje máximo: ${tema.evaluacion.puntajeTotal} pts`;

        const tiempoTotal = preguntas.length * 110;
        setTimeout(() => window.iniciarTemporizador(tiempoTotal), 100);

        document.getElementById('quizContenidoEst').innerHTML = preguntas.map((p, i) => `
            <div class="quiz-question" data-index="${i}">
                <p>${i + 1}. ${p.pregunta}</p>
                <div class="quiz-options">
                    ${p.opciones.map((op, j) => `
                        <label class="quiz-option" data-q="${i}" data-opt="${j}">
                            <input type="radio" name="qest${i}" value="${j}">
                            <span class="option-text">${op}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `).join('');

        document.querySelectorAll('#quizContenidoEst .quiz-option').forEach(opt => {
            opt.addEventListener('click', () => {
                const qIdx = opt.dataset.q;
                document.querySelectorAll(`#quizContenidoEst .quiz-option[data-q="${qIdx}"]`).forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
            });
        });

    } catch (error) {
        console.error('❌ Error cargando banco:', error);
        document.getElementById('quizInfoEst').innerHTML = `
            <div style="background: #fee2e2; border: 1px solid #ef4444; border-radius: 8px; padding: 1rem; color: #991b1b;">
                <strong>⚠️ Evaluación no disponible</strong><br>
                Ruta buscada: <code>${ruta}</code><br>
                Contacta a tu docente.
            </div>
        `;
        document.getElementById('btnCalificarEst').style.display = 'none';
    }
};

window.calificarQuizEst = function() {
    window.detenerTemporizador();
    if (!window.quizBancoActualEst) return;

    const preguntas = quizPreguntasMostradasEst || window.quizBancoActualEst.preguntas;
    const esMiniQuiz = preguntas.length === 5;
    const puntosPorPregunta = esMiniQuiz ? 2 : 1;
    const puntajeMaximo = preguntas.length * puntosPorPregunta;

    let correctas = 0;
    const detalle = [];

    preguntas.forEach((p, i) => {
        const sel = document.querySelector(`input[name="qest${i}"]:checked`);
        if (!sel) {
            detalle.push(`<span style="color:#dc2626;">❌ P${i+1}: Sin responder (Correcta: ${p.opciones[p.respuestaCorrecta]})</span>`);
        } else if (parseInt(sel.value) === p.respuestaCorrecta) {
            correctas++;
            detalle.push(`<span style="color:#059669;">✅ P${i+1}: Correcta (+${puntosPorPregunta} pts)</span>`);
        } else {
            detalle.push(`<span style="color:#dc2626;">❌ P${i+1}: Incorrecta (Correcta: ${p.opciones[p.respuestaCorrecta]})</span>`);
        }
    });

    const puntajeObtenido = correctas * puntosPorPregunta;
    const nota = (puntajeObtenido / puntajeMaximo) * 10;
    const umbral = 7;
    const aprob = nota >= umbral;

    document.getElementById('quizResultadoEst').innerHTML = `
        <div class="quiz-result ${aprob ? 'pass' : 'fail'}" style="font-size: 1.1rem; padding: 1.5rem;">
            <div style="font-size: 2rem; margin-bottom: 0.5rem;">${aprob ? '🎉' : '😔'}</div>
            ${aprob ? '✅ ¡APROBADO!' : '❌ NO APROBADO'}<br>
            <span style="font-size: 1.5rem; font-weight: 800;">${puntajeObtenido.toFixed(1)}/${puntajeMaximo} pts</span><br>
            <span style="font-size: 0.9rem;">${correctas} de ${preguntas.length} correctas · Nota: ${nota.toFixed(1)}/10</span>
        </div>
        <div style="margin-top: 1rem; padding: 1rem; background: #f8fafc; border-radius: 8px; font-size: 0.85rem;">
            <strong>📋 Detalle por pregunta:</strong><br><br>
            ${detalle.join('<br>')}
        </div>
        ${aprob ? '<div style="margin-top: 1rem; padding: 1rem; background: #d1fae5; border-radius: 8px; color: #065f46; text-align: center; font-weight: 700;">🏆 ¡Felicidades! Has aprobado.</div>' : '<div style="margin-top: 1rem; padding: 1rem; background: #fee2e2; border-radius: 8px; color: #991b1b; text-align: center; font-weight: 700;">📚 Necesitas repasar y volver a intentar.</div>'}
    `;
    document.getElementById('btnCalificarEst').style.display = 'none';

    if (quizContextoActual) {
        guardarResultadoQuiz({
            ...quizContextoActual,
            codigo: userData.codigo,
            nombre: userData.nombre,
            preguntas: preguntas.length,
            correctas: correctas,
            puntaje: puntajeObtenido,
            puntajeMaximo: puntajeMaximo,
            nota: nota,
            aprobado: aprob
        });
    }
};

// ============================================================
// ⏱️ TEMPORIZADOR REAL CON CUENTA REGRESIVA
// ============================================================
window.iniciarTemporizador = function(segundosTotales) {
    window.detenerTemporizador();

    tiempoRestante = segundosTotales;
    totalTiempoQuiz = segundosTotales;

    let timerEl = document.getElementById('quiz-timer-bar');
    if (!timerEl) {
        timerEl = document.createElement('div');
        timerEl.id = 'quiz-timer-bar';
        timerEl.style.cssText = 'position:sticky; top:0; left:0; right:0; padding:0.75rem 1.25rem; border-radius:10px; margin-bottom:1rem; display:flex; align-items:center; justify-content:space-between; font-weight:700; font-size:1.05rem; z-index:10; box-shadow:0 2px 8px rgba(0,0,0,0.1); transition:all 0.3s;';

        const quizOverlay = document.getElementById('quizOverlayEst');
        const quizModal = quizOverlay ? quizOverlay.querySelector('.quiz-modal') : null;
        if (quizModal) {
            const h2 = quizModal.querySelector('h2');
            if (h2) h2.insertAdjacentElement('afterend', timerEl);
        }
    }

    timerInterval = setInterval(() => {
        tiempoRestante--;
        actualizarDisplayTimer(timerEl);

        if (tiempoRestante <= 0) {
            window.detenerTemporizador();
            const btnCalificar = document.getElementById('btnCalificarEst');
            if (btnCalificar && btnCalificar.style.display !== 'none') {
                alert('⏰ ¡Se acabó el tiempo! Tu evaluación se enviará automáticamente.');
                window.calificarQuizEst();
            }
        }
    }, 1000);

    actualizarDisplayTimer(timerEl);
};

function actualizarDisplayTimer(timerEl) {
    if (!timerEl) return;

    const minutos = Math.floor(tiempoRestante / 60);
    const segundos = tiempoRestante % 60;
    const texto = `${String(minutos).padStart(2,'0')}:${String(segundos).padStart(2,'0')}`;
    const porcentaje = (tiempoRestante / totalTiempoQuiz) * 100;

    let bg, color, borderColor;
    if (tiempoRestante > 120) {
        bg = '#d1fae5'; color = '#065f46'; borderColor = '#10b981';
    } else if (tiempoRestante > 30) {
        bg = '#fef3c7'; color = '#92400e'; borderColor = '#f59e0b';
        timerEl.style.animation = 'pulse 1.5s ease-in-out infinite';
    } else {
        bg = '#fee2e2'; color = '#991b1b'; borderColor = '#ef4444';
        timerEl.style.animation = 'pulse 0.5s ease-in-out infinite';
    }

    timerEl.style.background = bg;
    timerEl.style.color = color;
    timerEl.style.border = `2px solid ${borderColor}`;
    timerEl.innerHTML = `
        <div style="display:flex; align-items:center; gap:0.5rem;">
            <span style="font-size:1.3rem;">⏱️</span>
            <span>Tiempo restante:</span>
        </div>
        <div style="display:flex; align-items:center; gap:1rem;">
            <div style="background:white; padding:0.3rem 0.8rem; border-radius:6px; font-size:1.3rem; font-weight:800; font-family:monospace; border:2px solid ${borderColor};">${texto}</div>
            <div style="width:120px; height:8px; background:rgba(255,255,255,0.5); border-radius:4px; overflow:hidden;">
                <div style="width:${porcentaje}%; height:100%; background:${borderColor}; transition:width 1s linear;"></div>
            </div>
        </div>
    `;
}

window.detenerTemporizador = function() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    const timerEl = document.getElementById('quiz-timer-bar');
    if (timerEl) timerEl.remove();
};

window.cerrarQuizEst = function() {
    const modal = document.getElementById('quizOverlayEst');
    if (modal) modal.remove();
    window.quizBancoActualEst = null;
    window.esEvaluacionUnidad = false;
    quizPreguntasMostradasEst = null;
    window.detenerTemporizador();
};

// ============================================================
// 🎓 EVALUACIÓN GENERAL DE UNIDAD (10 preguntas garantizadas)
// ============================================================
window.iniciarEvaluacionUnidad = async function(moduloId, trimestre, unidad) {
    const temas = getTopics(moduloId, currentModuleLevel, trimestre);
    const temasUnidad = temas.filter(t => t.unidad === unidad);

    if (temasUnidad.length === 0) {
        alert('No hay temas disponibles para esta unidad.');
        return;
    }

    const preguntasPorTema = [];
    const nivelRuta = nivelRutaEvaluacion(moduloId, currentModuleLevel);

    for (const tema of temasUnidad) {
        const match = tema.id.match(/(\d+)$/);
        const numTema = match ? match[1] : '1';
        const ruta = `./evaluaciones/por-tema/${moduloId}/${nivelRuta}-trimestre-${trimestre}-tema${numTema}.js`;

        try {
            const mod = await import(ruta);
            const banco = Object.values(mod)[0];
            const preguntasTema = (banco.preguntas || []).map(p => ({
                ...p,
                temaOrigen: tema.titulo,
                numTema: numTema
            }));
            if (preguntasTema.length > 0) {
                preguntasPorTema.push({
                    tema: tema.titulo,
                    numTema: numTema,
                    preguntas: preguntasTema
                });
            }
        } catch (error) {
            console.warn(`⚠️ No se pudo cargar banco del Tema ${numTema}`);
        }
    }

    if (preguntasPorTema.length === 0) {
        alert('❌ No se pudieron cargar las preguntas de esta unidad.');
        return;
    }

    let preguntasSeleccionadas = [];
    let poolRestante = [];

    preguntasPorTema.forEach(item => {
        const copia = [...item.preguntas].sort(() => Math.random() - 0.5);
        preguntasSeleccionadas.push(copia[0]);
        poolRestante.push(...copia.slice(1));
    });

    poolRestante.sort(() => Math.random() - 0.5);
    while (preguntasSeleccionadas.length < 10 && poolRestante.length > 0) {
        preguntasSeleccionadas.push(poolRestante.shift());
    }

    if (preguntasSeleccionadas.length < 10) {
        const faltan = 10 - preguntasSeleccionadas.length;
        for (let i = 0; i < faltan; i++) {
            const original = preguntasSeleccionadas[i % preguntasSeleccionadas.length];
            const opcionesMezcladas = [...original.opciones].sort(() => Math.random() - 0.5);
            const nuevaPosCorrecta = opcionesMezcladas.indexOf(original.opciones[original.respuestaCorrecta]);
            preguntasSeleccionadas.push({
                ...original,
                opciones: opcionesMezcladas,
                respuestaCorrecta: nuevaPosCorrecta,
                temaOrigen: original.temaOrigen + ' (variante)'
            });
        }
    }

    if (preguntasSeleccionadas.length > 10) {
        preguntasSeleccionadas = preguntasSeleccionadas.slice(0, 10);
    }

    preguntasSeleccionadas.sort(() => Math.random() - 0.5);

    const modInfo = [...CONFIG.MODULOS_GENERICOS, ...CONFIG.MODULOS_ESPECIALIZACION].find(m => m.id === moduloId);
    quizContextoActual = {
        tipo: 'unidad',
        moduloId: moduloId,
        moduloNombre: modInfo ? modInfo.nombre : moduloId,
        temaId: 'unidad-' + unidad,
        temaTitulo: 'Evaluación General de Unidad ' + unidad,
        trimestre: trimestre,
        unidad: unidad,
        nivel: currentModuleLevel
    };

    const modalAnterior = document.getElementById('quizOverlayEst');
    if (modalAnterior) modalAnterior.remove();

    const modalHTML = `
        <div class="quiz-modal-overlay" id="quizOverlayEst">
            <div class="quiz-modal" style="max-width: 850px;">
                <button class="btn-close-modal" onclick="cerrarQuizEst()">✕ Cerrar</button>
                <h2>🎓 Evaluación General - Unidad ${unidad}</h2>
                <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 1rem; margin-bottom: 1rem;">
                    <p style="margin: 0; color: #1e40af; font-weight: 600; font-size: 0.9rem;">
                        📋 <strong>10 preguntas</strong> · 1 punto cada una · Total: 10 puntos ·
                        ⏱️ 18 minutos (110s por pregunta) · ⭐ Necesitas <strong>7/10</strong> para aprobar
                    </p>
                </div>
                <div id="quizContenidoEst"></div>
                <div style="text-align: center; margin-top: 1.5rem;">
                    <button class="btn-check-quiz" id="btnCalificarEst" onclick="calificarQuizEst()">✅ Calificar Evaluación</button>
                </div>
                <div id="quizResultadoEst"></div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    setTimeout(() => {
        document.getElementById('quizOverlayEst').classList.add('open');
    }, 50);

    document.getElementById('quizContenidoEst').innerHTML = preguntasSeleccionadas.map((p, i) => `
        <div class="quiz-question" data-index="${i}">
            <p>${i + 1}. ${p.pregunta}</p>
            ${p.temaOrigen ? `<div style="font-size: 0.75rem; color: #64748b; margin-bottom: 0.5rem; font-style: italic;">📚 ${p.temaOrigen}</div>` : ''}
            <div class="quiz-options">
                ${p.opciones.map((op, j) => `
                    <label class="quiz-option" data-q="${i}" data-opt="${j}">
                        <input type="radio" name="qest${i}" value="${j}">
                        <span class="option-text">${op}</span>
                    </label>
                `).join('')}
            </div>
        </div>
    `).join('');

    window.quizBancoActualEst = { preguntas: preguntasSeleccionadas };
    quizPreguntasMostradasEst = preguntasSeleccionadas;
    window.esEvaluacionUnidad = true;

    const tiempoTotalUnidad = preguntasSeleccionadas.length * 110;
    setTimeout(() => window.iniciarTemporizador(tiempoTotalUnidad), 100);

    document.querySelectorAll('#quizContenidoEst .quiz-option').forEach(opt => {
        opt.addEventListener('click', () => {
            const qIdx = opt.dataset.q;
            document.querySelectorAll(`#quizContenidoEst .quiz-option[data-q="${qIdx}"]`).forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
        });
    });
};

// ============================================================
// 📝 GESTIÓN DE TAREAS (ESTUDIANTE)
// ============================================================
window.renderizarTareasEst = function() {
    const container = document.getElementById('tareas-est-container');
    if (!container) return;
    const tareasAsignadas = JSON.parse(localStorage.getItem('tareas_asignadas') || '{}');
    const tareasNivel = TAREAS_PREDEFINIDAS.filter(t => t.nivel === currentModuleLevel);

    const tareasActivas = tareasNivel.filter(t => tareasAsignadas[t.id]);

    if (tareasActivas.length === 0) {
        container.innerHTML = '<div class="card" style="text-align: center; padding: 2rem;"><h3>📭 No hay tareas asignadas</h3><p class="text-muted">Tu docente aún no ha asignado tareas para tu nivel.</p></div>';
        return;
    }

    let html = '<div style="display: grid; gap: 1rem;">';
    tareasActivas.forEach(tarea => {
        const asignacion = tareasAsignadas[tarea.id];
        const diasRestantes = Math.ceil((new Date(asignacion.fechaLimite) - new Date()) / (1000 * 60 * 60 * 24));
        const urgente = diasRestantes <= 2;

        html += `
            <div class="card" style="border-left: 4px solid ${urgente ? '#ef4444' : '#10b981'};">
                <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; gap: 1rem;">
                    <div style="flex: 1; min-width: 300px;">
                        <h3 style="margin-bottom: 0.5rem;">${tarea.titulo}</h3>
                        <p style="font-size: 0.85rem; color: #64748b; margin-bottom: 0.5rem;">
                            <strong>Módulo:</strong> ${tarea.moduloNombre} · <strong>Tema:</strong> ${tarea.temaTitulo}
                        </p>
                        <p style="font-size: 0.85rem; margin-bottom: 0.5rem;"><strong>🎯 Objetivo:</strong> ${tarea.objetivo}</p>
                        <div style="font-size: 0.8rem; color: #64748b; margin-bottom: 0.5rem;">
                            <strong>📋 Indicaciones:</strong>
                            <ol style="margin: 0.5rem 0; padding-left: 1.5rem;">
                                ${tarea.indicaciones.map(ind => `<li>${ind}</li>`).join('')}
                            </ol>
                        </div>
                        <div style="font-size: 0.8rem; color: #64748b;">
                            <strong>📊 Rúbrica:</strong> ${tarea.rubrica.puntajeTotal} pts<br>
                            <strong>📄 Formato:</strong> ${tarea.formatoEntrega}<br>
                            <strong>⏱️ Entrega:</strong> ${asignacion.fechaLimite} (${diasRestantes} días)
                        </div>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        <span style="background: ${urgente ? '#fee2e2' : '#d1fae5'}; color: ${urgente ? '#991b1b' : '#065f46'}; padding: 0.3rem 0.8rem; border-radius: 12px; font-size: 0.75rem; font-weight: 600; text-align: center;">
                            ${urgente ? '⚠️ URGENTE' : '📅 Pendiente'}
                        </span>
                        <button class="btn btn-primary" onclick="verRubricaTarea('${tarea.id}')">📊 Ver Rúbrica</button>
                    </div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    container.innerHTML = html;
};

window.verRubricaTarea = function(tareaId) {
    const tarea = TAREAS_PREDEFINIDAS.find(t => t.id === tareaId);
    if (!tarea) return;
    const anterior = document.getElementById('rubricaModal');
    if (anterior) anterior.remove();
    const filas = tarea.rubrica.criterios.map((c, i) => `
        <tr>
            <td style="padding:0.75rem; border-bottom:1px solid #e2e8f0; font-weight:600; color:#1e293b;">${i + 1}. ${c.nombre}</td>
            <td style="padding:0.75rem; border-bottom:1px solid #e2e8f0; color:#475569; font-size:0.85rem;">${c.descripcion}</td>
            <td style="padding:0.75rem; border-bottom:1px solid #e2e8f0; text-align:center; font-weight:700; color:#1e40af;">${c.puntos} pts</td>
        </tr>
    `).join('');
    const html = `
        <div id="rubricaModal" style="position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(15,23,42,0.85); display:flex; align-items:center; justify-content:center; z-index:99999; padding:1rem;">
            <div style="background:white; border-radius:16px; max-width:780px; width:100%; max-height:90vh; overflow-y:auto; padding:2rem; box-shadow:0 25px 80px rgba(0,0,0,0.5); position:relative;">
                <button onclick="document.getElementById('rubricaModal').remove()" style="position:absolute; top:1rem; right:1rem; background:#ef4444; color:white; border:none; padding:0.5rem 1rem; border-radius:8px; cursor:pointer; font-weight:700;">✕ Cerrar</button>
                <h2 style="color:#1e40af; margin-bottom:0.5rem; padding-right:90px;">📊 Rúbrica: ${tarea.titulo}</h2>
                <p style="color:#64748b; font-size:0.9rem; margin-bottom:1rem;"><strong>Tema:</strong> ${tarea.temaTitulo}</p>
                <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px; padding:1rem; margin-bottom:1rem;">
                    <p style="margin:0; color:#1e40af; font-size:0.9rem;"><strong>🎯 Objetivo:</strong> ${tarea.objetivo}</p>
                </div>
                <table style="width:100%; border-collapse:collapse; margin-bottom:1rem;">
                    <thead>
                        <tr style="background:#1e40af; color:white;">
                            <th style="padding:0.75rem; text-align:left;">Criterio</th>
                            <th style="padding:0.75rem; text-align:left;">Descripción</th>
                            <th style="padding:0.75rem; text-align:center;">Puntos</th>
                        </tr>
                    </thead>
                    <tbody>${filas}</tbody>
                    <tfoot>
                        <tr style="background:#dbeafe; font-weight:700;">
                            <td colspan="2" style="padding:0.75rem; text-align:right;">TOTAL:</td>
                            <td style="padding:0.75rem; text-align:center; color:#1e40af;">${tarea.rubrica.puntajeTotal} pts</td>
                        </tr>
                    </tfoot>
                </table>
                <div style="background:#f8fafc; border-radius:8px; padding:1rem; font-size:0.85rem; color:#475569;">
                    <strong>📄 Formato:</strong> ${tarea.formatoEntrega}<br>
                    <strong>⏱️ Entrega:</strong> ${tarea.duracion}<br>
                    <strong>✅ Mínimo aprobación:</strong> ${Math.round(tarea.rubrica.puntajeTotal * 0.7)}/${tarea.rubrica.puntajeTotal} pts
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
};

// ==========================================
// PUENTE: Iniciar Quiz desde la Tarjeta de Tema
// ==========================================
window.iniciarQuizDesdeTema = async function(temaId, moduloId, trimestre) {
    await window.abrirQuizEst(temaId, moduloId, trimestre);
};

// ============================================================
// 🔒 CERRAR SESIÓN
// ============================================================
window.cerrarSesion = function() {
    localStorage.removeItem(CONFIG.STORAGE_KEYS.ROL_ACTUAL);
    localStorage.removeItem(CONFIG.STORAGE_KEYS.USUARIO_ACTUAL);
    window.location.href = 'index.html';
};

// ============================================================
// 🚀 INICIALIZACIÓN (con carga desde la nube)
// ============================================================
const nivelInfoInit = document.getElementById('nivel-info');
if (nivelInfoInit) nivelInfoInit.textContent = 'Mostrando ' + etiquetaNivel(currentModuleLevel);
generarSidebar();
renderizarModulos();
poblarSelectsEval();

(async function() {
    try {
        const [temasNube, tareasNube] = await Promise.all([
            Sync.cargarTemas(),
            Sync.cargarTareas()
        ]);
        console.log('☁️ Nube conectada. Temas:', Object.keys(temasNube).length, '| Tareas:', Object.keys(tareasNube).length);

        if (currentModuleId) {
            window.actualizarVistaEstudiante();
        }
        if (typeof window.renderizarTareasEst === 'function') {
            window.renderizarTareasEst();
        }
    } catch (e) {
        console.warn('☁️ No se pudo cargar desde la nube al iniciar:', e);
    }
})();