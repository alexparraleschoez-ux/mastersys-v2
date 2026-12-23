import { CONFIG } from './config.js';
import { Sync, SYNC_URL } from './sync.js';
import { TopicCard } from './components/topicCard.js';
import { getTopics, getAvailableTrimesters } from './data/registry.js';
import { TAREAS_PREDEFINIDAS, obtenerTareasAsignadas, asignarTarea, crearTareaPersonalizada } from './tareas.js';
import { obtenerTodosLosResultados, filtrarResultados, generarExcelHTML, descargarExcel, limpiarResultados, calcularEstadisticas } from './core/quiz-results.js';

// ============================================================
// 🔒 BLOQUEO DE SEGURIDAD
// ============================================================
const storedUser = localStorage.getItem(CONFIG.STORAGE_KEYS.USUARIO_ACTUAL);
const rolActual = localStorage.getItem(CONFIG.STORAGE_KEYS.ROL_ACTUAL);

if (!storedUser || !rolActual) {
    alert('Debes iniciar sesion primero.');
    window.location.href = 'index.html';
} else {
    const userDataParsed = JSON.parse(storedUser);
    if (userDataParsed.tipoReal !== 'docente') {
        alert('Acceso denegado. Esta area es exclusiva para docentes.');
        window.location.href = 'index.html';
    }
}

const userData = JSON.parse(storedUser || '{}');

const nombreDisplay = document.getElementById('docente-nombre');
if (nombreDisplay) nombreDisplay.textContent = userData.nombre || 'Profesor/a';
const welcomeName = document.getElementById('docente-welcome-name');
if (welcomeName) welcomeName.textContent = userData.nombre || 'Profesor/a';

const bc = new BroadcastChannel('temas_activos');
let currentDocenteLevel = localStorage.getItem('nivelActual') || '1ero';
let currentModuloDoc = null;
let currentSimuladorFilterDoc = 'todos';
let quizBancoActual = null;
let quizPreguntasMostradas = null;
let quizTipo = 'mini';
let evaluacionTrimData = null;
let filasGeneradas = [];

// ============================================================
// 🏷️ HELPER: etiqueta legible del nivel
// ============================================================
const ETIQUETAS_NIVEL = {
    'bas-02': '2do EGB', 'bas-03': '3ro EGB', 'bas-04': '4to EGB',
    'bas-05': '5to EGB', 'bas-06': '6to EGB', 'bas-07': '7mo EGB',
    'bas-08': '8vo EGB', 'bas-09': '9no EGB', 'bas-10': '10mo EGB',
    '1ero': '1ero BTI', '2do': '2do BTI', '3ro': '3ro BTI'
};
function etiquetaNivel(nivel) {
    return ETIQUETAS_NIVEL[nivel] || nivel;
}

// ============================================================
// 🎮 SIMULADORES DISPONIBLES — FILTRADOS POR EDAD
// ============================================================
const SIMULADORES_DISPONIBLES = [
    // 🖥️ CISCO IT — Solo BTI
    { id: 'cisco-it', modulo: 'esp-003', moduloNombre: 'Redes y Conectividad', niveles: ['1ero','2do','3ro'], trimestre: 1, titulo: 'Cisco IT Essentials Virtual Desktop', descripcion: 'Ensambla computadoras paso a paso.', icono: '🖥️', color: 'linear-gradient(135deg, #1E3A8A, #0EA5E9)', tipo: 'descarga', url: 'simuladores/esp-003-redes/index.html', recurso: 'cisco-packet-tracer.zip' },
    
    // ⚡ ESP-005: Electricidad y Electrónica — Solo BTI
    { id: 'esp005-1ro-t1-1', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 1, titulo: 'El Atomo y el Flujo de Electrones', descripcion: 'Visualiza el movimiento de electrones.', icono: '⚛️', color: 'linear-gradient(135deg, #667eea, #764ba2)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema1-atomo.html' },
    { id: 'esp005-1ro-t1-2', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 2, titulo: 'Multimetro Virtual', descripcion: 'Mide voltaje, corriente y resistencia.', icono: '🔌', color: 'linear-gradient(135deg, #2c3e50, #3498db)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema2-multimetro.html' },
    { id: 'esp005-1ro-t1-3', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 3, titulo: 'Calculadora de Ley de Ohm', descripcion: 'Resuelve circuitos con V = I x R.', icono: '📐', color: 'linear-gradient(135deg, #e74c3c, #c0392b)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema3-ley-ohm.html' },
    { id: 'esp005-1ro-t1-4', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 4, titulo: 'Identificacion de Riesgos Electricos', descripcion: 'Encuentra peligros en un taller.', icono: '⚠️', color: 'linear-gradient(135deg, #f39c12, #e67e22)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema4-seguridad.html' },
    { id: 'esp005-1ro-t1-5', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 5, titulo: 'Herramientas del Taller', descripcion: 'Explora cada herramienta.', icono: '🔧', color: 'linear-gradient(135deg, #9b59b6, #8e44ad)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema5-herramientas.html' },
    { id: 'esp005-1ro-t1-6', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 6, titulo: 'Constructor de Circuitos', descripcion: 'Arma circuitos basicos.', icono: '💡', color: 'linear-gradient(135deg, #1abc9c, #16a085)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema6-circuitos.html' },
    { id: 'esp005-1ro-t1-7', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 7, titulo: 'Practica de Mediciones', descripcion: 'Ejercicios guiados de medicion.', icono: '📊', color: 'linear-gradient(135deg, #34495e, #2c3e50)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema7-multimetro-practica.html' },
    { id: 'esp005-1ro-t1-8', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 8, titulo: 'Codigo de Colores de Resistencias', descripcion: 'Lee resistencias por bandas.', icono: '🎨', color: 'linear-gradient(135deg, #e67e22, #d35400)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema8-resistencias.html' },
    { id: 'esp005-1ro-t1-9', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 9, titulo: 'Duracion de Bateria', descripcion: 'Calcula horas de autonomia.', icono: '🔋', color: 'linear-gradient(135deg, #27ae60, #229954)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema9-baterias.html' },
    { id: 'esp005-1ro-t1-10', modulo: 'esp-005', moduloNombre: 'Fundamentos de Electricidad', niveles: ['1ero'], trimestre: 1, tema: 10, titulo: 'Circuito LED Interactivo', descripcion: 'Arma tu primer circuito con LED.', icono: '✨', color: 'linear-gradient(135deg, #c0392b, #922b21)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/1ro-t1-tema10-led.html' },
    { id: 'esp005-2do-t1-1', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 1, titulo: 'Transistor BJT como Interruptor', descripcion: 'Controla un LED con transistor NPN.', icono: '🔌', color: 'linear-gradient(135deg, #667eea, #764ba2)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema1-transistor-switch.html' },
    { id: 'esp005-2do-t1-2', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 2, titulo: 'Amplificador de Emisor Comun', descripcion: 'Observa la amplificacion en un BJT.', icono: '📈', color: 'linear-gradient(135deg, #1e3c72, #2a5298)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema2-amplificador.html' },
    { id: 'esp005-2do-t1-3', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 3, titulo: 'Fuente Variable con LM317', descripcion: 'Ajusta R1 y R2 para el voltaje.', icono: '⚡', color: 'linear-gradient(135deg, #27ae60, #229954)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema3-lm317.html' },
    { id: 'esp005-2do-t1-4', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 4, titulo: 'Configuraciones de Op-Amp', descripcion: 'Compara inversor, seguidor y sumador.', icono: '🔬', color: 'linear-gradient(135deg, #8e44ad, #9b59b6)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema4-opamp.html' },
    { id: 'esp005-2do-t1-5', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 5, titulo: 'Disparador de Schmitt', descripcion: 'Histeresis contra ruido.', icono: '⚡', color: 'linear-gradient(135deg, #f39c12, #e67e22)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema5-schmitt.html' },
    { id: 'esp005-2do-t1-6', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 6, titulo: 'Estabilidad de Osciladores', descripcion: 'RC vs cristal.', icono: '⏱️', color: 'linear-gradient(135deg, #2c3e50, #4ca1af)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema6-oscilador.html' },
    { id: 'esp005-2do-t1-7', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 7, titulo: 'Temporizador 555', descripcion: 'Astable y monoestable.', icono: '⏲️', color: 'linear-gradient(135deg, #f1c40f, #f39c12)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema7-555.html' },
    { id: 'esp005-2do-t1-8', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 8, titulo: 'Filtros Electronicos (Bode)', descripcion: 'Respuesta en frecuencia.', icono: '📉', color: 'linear-gradient(135deg, #16a085, #27ae60)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema8-filtros.html' },
    { id: 'esp005-2do-t1-9', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 9, titulo: 'Dimmer con TRIAC', descripcion: 'Control de fase.', icono: '💡', color: 'linear-gradient(135deg, #c0392b, #e74c3c)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema9-triac.html' },
    { id: 'esp005-2do-t1-10', modulo: 'esp-005', moduloNombre: 'Electronica Analogica', niveles: ['2do'], trimestre: 1, tema: 10, titulo: 'Depuracion de Circuito', descripcion: 'Encuentra la falla.', icono: '🔍', color: 'linear-gradient(135deg, #34495e, #2c3e50)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/2do-t1-tema10-debug.html' },
    { id: 'esp005-3ro-t1-1', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 1, tema: 1, titulo: 'Curvas Caracteristicas MOSFET', descripcion: 'Curvas ID vs VGS.', icono: '⚡', color: 'linear-gradient(135deg, #e74c3c, #c0392b)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema1-mosfet.html' },
    { id: 'esp005-3ro-t1-2', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 1, tema: 2, titulo: 'Fuente Buck Conmutada', descripcion: 'Conversion DC-DC.', icono: '🔌', color: 'linear-gradient(135deg, #3498db, #2980b9)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema2-buck.html' },
    { id: 'esp005-3ro-t1-3', modulo: 'esp-005', moduloNombre: 'Electronica de Potencia', niveles: ['3ro'], trimestre: 1, tema: 3, titulo: 'Tipos de Onda de Inversor', descripcion: 'Cuadrada, modificada, senoidal.', icono: '🌊', color: 'linear-gradient(135deg, #9b59b6, #8e44ad)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema3-inversor.html' },
    { id: 'esp005-3ro-t1-4', modulo: 'esp-005', moduloNombre: 'Sistemas Embebidos', niveles: ['3ro'], trimestre: 1, tema: 4, titulo: 'Interrupciones y Timers', descripcion: 'Respuesta del sistema.', icono: '⏱️', color: 'linear-gradient(135deg, #1abc9c, #16a085)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema4-interrupciones.html' },
    { id: 'esp005-3ro-t1-5', modulo: 'esp-005', moduloNombre: 'Sistemas Embebidos', niveles: ['3ro'], trimestre: 1, tema: 5, titulo: 'Visualizador de Protocolos', descripcion: 'I2C, SPI y CAN.', icono: '📡', color: 'linear-gradient(135deg, #f39c12, #e67e22)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema5-protocolos.html' },
    { id: 'esp005-3ro-t1-6', modulo: 'esp-005', moduloNombre: 'Sistemas Embebidos', niveles: ['3ro'], trimestre: 1, tema: 6, titulo: 'ESP32 Dual-Core FreeRTOS', descripcion: 'Multitarea en paralelo.', icono: '⚡', color: 'linear-gradient(135deg, #27ae60, #229954)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema6-esp32.html' },
    { id: 'esp005-3ro-t1-7', modulo: 'esp-005', moduloNombre: 'Control Avanzado', niveles: ['3ro'], trimestre: 1, tema: 7, titulo: 'Control PID de Temperatura', descripcion: 'Ajusta Kp, Ki, Kd.', icono: '🌡️', color: 'linear-gradient(135deg, #e74c3c, #c0392b)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema7-pid.html' },
    { id: 'esp005-3ro-t1-8', modulo: 'esp-005', moduloNombre: 'Robotica', niveles: ['3ro'], trimestre: 1, tema: 8, titulo: 'Robot Diferencial Virtual', descripcion: 'Cinematica de 2 ruedas.', icono: '🤖', color: 'linear-gradient(135deg, #3498db, #2980b9)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema8-robotica.html' },
    { id: 'esp005-3ro-t1-9', modulo: 'esp-005', moduloNombre: 'Diseno de PCBs', niveles: ['3ro'], trimestre: 1, tema: 9, titulo: 'Editor de PCB Virtual', descripcion: 'Trazado de pistas y DRC.', icono: '🔧', color: 'linear-gradient(135deg, #16a085, #27ae60)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema9-pcb.html' },
    { id: 'esp005-3ro-t1-10', modulo: 'esp-005', moduloNombre: 'Proyecto Integrador', niveles: ['3ro'], trimestre: 1, tema: 10, titulo: 'Planificador de Proyecto', descripcion: 'Genera BOM automatico.', icono: '📋', color: 'linear-gradient(135deg, #8e44ad, #9b59b6)', tipo: 'interactivo', url: 'simuladores/esp-005-electricidad/3ro-t1-tema10-proyecto.html' },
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

    // 🟢 TRANSVERSALES (bas-04 en adelante — NO para 2do/3ro EGB)
    {
        id: 'rob-tinkercad',
        modulo: 'robotica',
        moduloNombre: 'Robótica',
        niveles: ['bas-04','bas-05','bas-06','bas-07','bas-08','bas-09','bas-10','1ero','2do','3ro'],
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
        niveles: ['bas-04','bas-05','bas-06','bas-07','bas-08','bas-09','bas-10','1ero','2do','3ro'],
        trimestre: 1,
        titulo: 'Wokwi (Arduino/ESP32)',
        descripcion: 'Simula microcontroladores en tiempo real.',
        icono: '⚡',
        color: 'linear-gradient(135deg, #f59e0b, #ef4444)',
        tipo: 'interactivo',
        url: 'simuladores/robotica/wokwi.html'
    },

    // 🎈 3RO EGB — Simuladores acordes a 8-9 años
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

    // 🧬 10MO EGB — Simuladores acordes a 15-16 añ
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
// 🧭 NAVEGACIÓN
// ============================================================
window.cambiarVistaDoc = function(vistaId, elementoMenu) {
    document.querySelectorAll('.view-section').forEach(el => el.classList.add('hidden'));
    const vista = document.getElementById('view-' + vistaId);
    if (vista) vista.classList.remove('hidden');
    document.querySelectorAll('.sidebar-item').forEach(el => el.classList.remove('active'));
    if (elementoMenu) elementoMenu.classList.add('active');

    if (vistaId === 'modulos-doc') volverAModulosDoc();
    if (vistaId === 'simuladores-doc') renderizarSimuladoresDoc();
    if (vistaId === 'evaluaciones-doc') renderizarEvaluacionesDoc();
    if (vistaId === 'eval-trimestre-doc') renderizarEvalTrimestre();
    if (vistaId === 'tareas-doc') mostrarTareasPredefinidas();
    if (vistaId === 'gestion-estudiantes') cargarEstudiantes();
};

window.cambiarNivelDocente = function(nivel) {
    currentDocenteLevel = nivel;
    localStorage.setItem('nivelActual', nivel);
    const nivelInfo = document.getElementById('nivel-info-doc');
    if (nivelInfo) nivelInfo.textContent = 'Gestionando ' + etiquetaNivel(nivel);
    const modulosLabel = document.getElementById('modulos-nivel-label');
    if (modulosLabel) modulosLabel.textContent = 'En ' + etiquetaNivel(nivel);

    generarSidebarDocente();

    var modSel = document.getElementById('filtro-modulo');
    if (modSel && modSel.options.length > 0) {
        modSel.selectedIndex = 0;
        var trimSel = document.getElementById('filtro-trimestre');
        if (trimSel) trimSel.value = '';
    }

    var evalTrimMod = document.getElementById('eval-trim-modulo');
    if (evalTrimMod && evalTrimMod.options.length > 0) {
        evalTrimMod.selectedIndex = 0;
        var evalTrimTrim = document.getElementById('eval-trim-trimestre');
        if (evalTrimTrim) evalTrimTrim.value = '';
    }

    var evalModDoc = document.getElementById('eval-modulo');
    if (evalModDoc && evalModDoc.options.length > 0) {
        evalModDoc.selectedIndex = 0;
        var evalTrimDoc = document.getElementById('eval-trimestre');
        if (evalTrimDoc) evalTrimDoc.value = '';
    }

    renderizarGestionPorTema();
    renderizarGestionTrimestres();
    actualizarContadores();

    var vistaActiva = document.querySelector('.view-section:not(.hidden)');
    if (vistaActiva) {
        var idVista = vistaActiva.id.replace('view-', '');
        if (idVista === 'simuladores-doc') renderizarSimuladoresDoc();
        else if (idVista === 'modulos-doc') volverAModulosDoc();
        else if (idVista === 'evaluaciones-doc') renderizarEvaluacionesDoc();
        else if (idVista === 'eval-trimestre-doc') renderizarEvalTrimestre();
        else if (idVista === 'tareas-doc') mostrarTareasPredefinidas();
    }
};

function generarSidebarDocente() {
    const container = document.getElementById('docente-modules-list');
    if (!container) return;
    const modulosNivel = getModulosNivel();
    container.innerHTML = modulosNivel.map(mod =>
        '<a href="#" class="sidebar-item" onclick="seleccionarModulo(\'' + mod.id + '\')"><span class="sidebar-icon">📘</span> ' + mod.nombre + '</a>'
    ).join('');

    const filtroMod = document.getElementById('filtro-modulo');
    if (filtroMod) filtroMod.innerHTML = modulosNivel.map(m => '<option value="' + m.id + '">' + m.nombre + '</option>').join('');

    const evalMod = document.getElementById('eval-modulo');
    if (evalMod) evalMod.innerHTML = modulosNivel.map(m => '<option value="' + m.id + '">' + m.nombre + '</option>').join('');

    const evalTrimMod = document.getElementById('eval-trim-modulo');
    if (evalTrimMod) evalTrimMod.innerHTML = modulosNivel.map(m => '<option value="' + m.id + '">' + m.nombre + '</option>').join('');

    actualizarContadores();
}

function getModulosNivel() {
    const todosModulos = [...CONFIG.MODULOS_GENERICOS, ...CONFIG.MODULOS_ESPECIALIZACION];
    return todosModulos.filter(m => m.niveles && m.niveles.includes(currentDocenteLevel));
}

window.seleccionarModulo = function(id) {
    cambiarVistaDoc('gestion-temas');
    const filtroMod = document.getElementById('filtro-modulo');
    if (filtroMod) filtroMod.value = id;
    renderizarGestionPorTema();
};

// ============================================================
// 🎯 GESTIÓN POR TEMA
// ============================================================
window.renderizarGestionPorTema = function() {
    var filtroMod = document.getElementById('filtro-modulo');
    var filtroTrim = document.getElementById('filtro-trimestre');
    var container = document.getElementById('lista-temas-doc');
    if (!filtroMod || !filtroTrim || !container) return;

    var moduloId = filtroMod.value;
    if (!moduloId) { container.innerHTML = '<p class="text-muted">Selecciona un modulo.</p>'; return; }

    var trimestreSeleccionado = parseInt(filtroTrim.value) || null;
    var trimestres = getAvailableTrimesters(moduloId, currentDocenteLevel);
    if (trimestres.length === 0) {
        filtroTrim.innerHTML = '<option value="">— Sin temas registrados —</option>';
        container.innerHTML = '<div class="card" style="text-align:center; padding:2rem;"><h3>⚠️ Sin temas registrados</h3><p class="text-muted">No hay temas para <strong>' + moduloId + '</strong> en nivel <strong>' + currentDocenteLevel + '</strong>.</p></div>';
        return;
    }
    filtroTrim.innerHTML = trimestres.map(function(t) {
        return '<option value="' + t + '">Trimestre ' + t + '</option>';
    }).join('');
    if (trimestreSeleccionado && trimestres.indexOf(trimestreSeleccionado) !== -1) {
        filtroTrim.value = trimestreSeleccionado;
    }

    var trimestre = parseInt(filtroTrim.value) || trimestres[0];
    if (!trimestre) { container.innerHTML = '<p class="text-muted">No hay trimestres disponibles.</p>'; return; }

    var nivelSelector = document.getElementById('nivel-select-doc');
    if (nivelSelector && nivelSelector.value && nivelSelector.value !== currentDocenteLevel) {
        currentDocenteLevel = nivelSelector.value;
    }

    var temas = getTopics(moduloId, currentDocenteLevel, trimestre);
    if (temas.length === 0) { container.innerHTML = '<p class="text-muted">No hay temas registrados en este trimestre.</p>'; return; }

    var temasActivos = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.TEMAS_ACTIVOS_DOCENTE) || '{}');
    
    function estaActivoCualquierVariante(temaId, numTema) {
        const niv = currentDocenteLevel;
        const tr = trimestre;
        const tm = numTema;
        const variantes = [
            `${moduloId}-${niv}-t${tr}-tema${tm}`,
            `${moduloId}-${niv}-t${tr}-${tm}`,
            `${moduloId}-${niv}-trimestre-${tr}-tema${tm}`,
            `${moduloId}-${niv}-trimestre-${tr}-${tm}`,
            `${moduloId}-${niv}-t${tr}-tema-${tm}`,
            `${moduloId}-${niv}-t${tr}-p${tm}`,
            `${moduloId}-${niv}-${tr}-${tm}`,
            `${moduloId}-${niv}-${tr}-tema${tm}`,
            `${niv}-t${tr}-${tm}`,
            `${niv}-t${tr}-tema${tm}`,
            `${moduloId}-t${tr}-${tm}`,
            `${moduloId}-t${tr}-tema${tm}`,
            temaId.toLowerCase()
        ];
        return variantes.some(v => temasActivos[v] === true);
    }
    
    container.innerHTML = temas.map(function(tema, idx) {
        var match = tema.id.match(/(\d+)$/);
        var numTema = match ? match[1] : '1';
        var keyLegacy = (moduloId + '-' + currentDocenteLevel + '-t' + trimestre + '-tema' + numTema).toLowerCase();
        var keyDirecta = tema.id.toLowerCase();
        var estaActivo = estaActivoCualquierVariante(tema.id, numTema);
        return '<label style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: ' + (estaActivo ? '#f0fdf4' : '#fef2f2') + '; border: 2px solid ' + (estaActivo ? '#bbf7d0' : '#fecaca') + '; border-radius: 8px; cursor: pointer;">' +
            '<input type="checkbox" class="check-tema" data-key="' + keyLegacy + '" data-key-directa="' + keyDirecta + '" ' + (estaActivo ? 'checked' : '') + ' onchange="cambiarEstadoTema(this)" style="width: 22px; height: 22px; accent-color: #1e40af; cursor: pointer; flex-shrink: 0;">' +
            '<div style="flex: 1; min-width: 0;"><div style="font-weight: 700; color: #1e293b; font-size: 1rem;">TEMA ' + (idx + 1) + ': ' + tema.titulo + '</div><div style="font-size: 0.85rem; color: #64748b; margin-top: 0.25rem;">' + tema.id + ' · Unidad ' + tema.unidad + ' · ~45 min</div></div>' +
            '<span style="padding: 0.3rem 0.8rem; background: ' + (estaActivo ? '#10b981' : '#ef4444') + '; color: white; border-radius: 20px; font-size: 0.75rem; font-weight: 700; white-space: nowrap; flex-shrink: 0;">' + (estaActivo ? 'ACTIVO' : 'BLOQUEADO') + '</span></label>';
    }).join('');
};

window.cambiarEstadoTema = function(checkbox) {
    const keyLegacy = checkbox.dataset.key.toLowerCase();
    const keyDirecta = (checkbox.dataset.keyDirecta || '').toLowerCase();
    const temasActivos = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.TEMAS_ACTIVOS_DOCENTE) || '{}');
    
    const match = keyLegacy.match(/^(.+)-([a-z0-9-]+)-t(\d+)-tema(\d+)$/i);
    const variantes = new Set();
    if (match) {
        const mod = match[1];
        const niv = match[2];
        const tr  = match[3];
        const tm  = match[4];
        variantes.add(`${mod}-${niv}-t${tr}-tema${tm}`);
        variantes.add(`${mod}-${niv}-t${tr}-${tm}`);
        variantes.add(`${mod}-${niv}-trimestre-${tr}-tema${tm}`);
        variantes.add(`${mod}-${niv}-trimestre-${tr}-${tm}`);
        variantes.add(`${mod}-${niv}-t${tr}-tema-${tm}`);
        variantes.add(`${mod}-${niv}-t${tr}-p${tm}`);
        variantes.add(`${mod}-${niv}-${tr}-${tm}`);
        variantes.add(`${mod}-${niv}-${tr}-tema${tm}`);
        variantes.add(`${niv}-t${tr}-${tm}`);
        variantes.add(`${niv}-t${tr}-tema${tm}`);
        variantes.add(`${mod}-t${tr}-${tm}`);
        variantes.add(`${mod}-t${tr}-tema${tm}`);
    }
    variantes.add(keyLegacy);
    if (keyDirecta) variantes.add(keyDirecta);
    
    variantes.forEach(v => {
        temasActivos[v] = checkbox.checked;
        Sync.guardarTema(v, checkbox.checked);
    });
    
    localStorage.setItem(CONFIG.STORAGE_KEYS.TEMAS_ACTIVOS_DOCENTE, JSON.stringify(temasActivos));
    bc.postMessage({ tipo: 'ACTUALIZACION', key: keyLegacy, value: checkbox.checked, ts: Date.now() });
    
    const label = checkbox.closest('label');
    if (label) {
        label.style.background = checkbox.checked ? '#f0fdf4' : '#fef2f2';
        label.style.borderColor = checkbox.checked ? '#bbf7d0' : '#fecaca';
        const badge = label.querySelector('span:last-child');
        if (badge) {
            badge.style.background = checkbox.checked ? '#10b981' : '#ef4444';
            badge.textContent = checkbox.checked ? 'ACTIVO' : 'BLOQUEADO';
        }
    }
    actualizarContadores();
};

window.activarTodos = function() { document.querySelectorAll('.check-tema').forEach(cb => { if (!cb.checked) cb.click(); }); };
window.desactivarTodos = function() { document.querySelectorAll('.check-tema').forEach(cb => { if (cb.checked) cb.click(); }); };

window.guardarCambiosTemas = function() {
    const checkboxes = document.querySelectorAll('.check-tema');
    let activos = 0, bloqueados = 0;
    checkboxes.forEach(cb => cb.checked ? activos++ : bloqueados++);
    const estado = document.getElementById('estado-cambios');
    if (estado) {
        estado.style.display = 'block';
        estado.innerHTML = '<p style="color: #0369a1; font-weight: 600;">✅ Cambios guardados: <strong>' + activos + ' activos</strong> y <strong>' + bloqueados + ' bloqueados</strong>.</p>';
        setTimeout(() => { estado.style.display = 'none'; }, 4000);
    }
};

window.resetTotal = function() {
    if (confirm('Esto borrara TODOS los estados de temas activos.')) {
        localStorage.removeItem(CONFIG.STORAGE_KEYS.TEMAS_ACTIVOS_DOCENTE);
        bc.postMessage({ tipo: 'RESET', ts: Date.now() });
        renderizarGestionPorTema();
        actualizarContadores();
    }
};

function renderizarGestionTrimestres() {
    const container = document.getElementById('gestion-trimestres-container');
    if (!container) return;
    const modulosNivel = getModulosNivel();
    const temasActivos = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.TEMAS_ACTIVOS_DOCENTE) || '{}');
    container.innerHTML = modulosNivel.map(mod =>
        '<div style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #E2E8F0;">' +
        '<h3 style="color: #1e40af; margin-bottom: 0.75rem;">' + mod.nombre + '</h3>' +
        '<div style="display: flex; gap: 1rem; flex-wrap: wrap;">' +
        [1,2,3].map(t => {
            const key = (mod.id + '-' + currentDocenteLevel + '-t' + t).toLowerCase();
            const activo = temasActivos[key] !== false;
            return '<label style="display: flex; align-items: center; gap: 0.5rem; padding: 0.5rem 1rem; background: ' + (activo ? '#f0fdf4' : '#fef2f2') + '; border-radius: 6px; cursor: pointer;">' +
                '<input type="checkbox" data-key="' + key + '" ' + (activo ? 'checked' : '') + ' onchange="toggleTrimestre(this)" style="width: 18px; height: 18px; accent-color: #1e40af;">T' + t + '</label>';
        }).join('') +
        '</div></div>'
    ).join('');
}

window.toggleTrimestre = function(checkbox) {
    const key = checkbox.dataset.key.toLowerCase();
    const temasActivos = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.TEMAS_ACTIVOS_DOCENTE) || '{}');
    temasActivos[key] = checkbox.checked;
    localStorage.setItem(CONFIG.STORAGE_KEYS.TEMAS_ACTIVOS_DOCENTE, JSON.stringify(temasActivos));
    bc.postMessage({ tipo: 'ACTUALIZACION', key: key, value: checkbox.checked, ts: Date.now() });
    Sync.guardarTema(key, checkbox.checked);
};

function actualizarContadores() {
    const temasActivos = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.TEMAS_ACTIVOS_DOCENTE) || '{}');
    const keys = Object.keys(temasActivos);
    const countActivos = document.getElementById('count-activos');
    if (countActivos) countActivos.textContent = keys.filter(k => temasActivos[k] === true).length;
    const countBloqueados = document.getElementById('count-bloqueados');
    if (countBloqueados) countBloqueados.textContent = keys.filter(k => temasActivos[k] === false).length;
    const countModulos = document.getElementById('count-modulos-nivel');
    if (countModulos) countModulos.textContent = getModulosNivel().length;
    const countSimuladores = document.getElementById('count-simuladores-doc');
    if (countSimuladores) countSimuladores.textContent = SIMULADORES_DISPONIBLES.filter(s => s.niveles.includes(currentDocenteLevel)).length;
}

// ============================================================
// 📖 VISTA MÓDULOS
// ============================================================
window.volverAModulosDoc = function() {
    const titulo = document.getElementById('modulo-titulo-vista-doc');
    if (titulo) titulo.textContent = 'Modulos de Estudio 📚';
    const desc = document.getElementById('modulo-desc-vista-doc');
    if (desc) desc.textContent = 'Asi ven los estudiantes los modulos (' + currentDocenteLevel + ' BTI).';
    const btnVolver = document.getElementById('btn-volver-modulos-doc');
    if (btnVolver) btnVolver.style.display = 'none';
    currentModuloDoc = null;
    renderizarModulosDoc();
};

window.renderizarModulosDoc = function() {
    const container = document.getElementById('modules-container-doc');
    if (!container) return;
    const modulosNivel = getModulosNivel();
    if (modulosNivel.length === 0) {
        container.innerHTML = '<div class="card" style="text-align: center; grid-column: 1/-1;"><h3>Sin modulos</h3></div>';
        return;
    }
    container.innerHTML = modulosNivel.map(mod =>
        '<div class="card topic-card" onclick="verDetalleModuloDoc(\'' + mod.id + '\', \'' + mod.nombre + '\')">' +
        '<div class="topic-header" style="flex-direction: column; align-items: flex-start;">' +
        '<span class="badge badge-primary" style="margin-bottom: 0.5rem;">' + mod.id.toUpperCase() + '</span>' +
        '<h3 class="topic-title">' + mod.nombre + '</h3>' +
        '<div class="topic-meta"><span>📅 Niveles: ' + mod.niveles.join(', ') + '</span></div></div>' +
        '<div style="padding-top: 0.75rem;"><p style="font-size: 0.9rem; color: #64748b;">Haz clic para explorar las unidades y temas.</p>' +
        '<button class="btn btn-primary" style="width: 100%; margin-top: 0.75rem;">Explorar Modulo →</button></div></div>'
    ).join('');
};

window.verDetalleModuloDoc = function(moduloId, nombreModulo) {
    currentModuloDoc = moduloId;
    const container = document.getElementById('modules-container-doc');
    if (!container) return;
    const titulo = document.getElementById('modulo-titulo-vista-doc');
    if (titulo) titulo.textContent = nombreModulo;
    const desc = document.getElementById('modulo-desc-vista-doc');
    if (desc) desc.textContent = 'Cargando...';
    const btnVolver = document.getElementById('btn-volver-modulos-doc');
    if (btnVolver) btnVolver.style.display = 'block';
    const trimestresDisponibles = getAvailableTrimesters(moduloId, currentDocenteLevel);
    if (trimestresDisponibles.length === 0) {
        if (desc) desc.textContent = 'No hay contenido para ' + currentDocenteLevel + ' BTI.';
        container.innerHTML = '<div class="card" style="text-align: center; grid-column: 1/-1;"><h3>Contenido en desarrollo</h3></div>';
        return;
    }
    const primerTrimestre = trimestresDisponibles[0];
    if (desc) desc.textContent = 'Temas del Trimestre ' + primerTrimestre + ' - Nivel ' + etiquetaNivel(currentDocenteLevel);
    const tabsHTML = '<div class="trimester-tabs">' +
        trimestresDisponibles.map(t =>
            '<button onclick="cambiarTrimestreDoc(' + t + ')" id="tab-trimestre-doc-' + t + '" class="trimester-tab" style="background: ' + (t === primerTrimestre ? '#1e40af' : '#f1f5f9') + '; color: ' + (t === primerTrimestre ? 'white' : '#1e293b') + ';">Trimestre ' + t + '</button>'
        ).join('') + '</div>';
    const temas = getTopics(moduloId, currentDocenteLevel, primerTrimestre);
    const temasHTML = temas.map(temaData => new TopicCard(temaData, moduloId, currentDocenteLevel).render()).join('');
    container.innerHTML = tabsHTML + temasHTML;
};

window.cambiarTrimestreDoc = function(trimestre) {
    if (!currentModuloDoc) return;
    const trimestresDisponibles = getAvailableTrimesters(currentModuloDoc, currentDocenteLevel);
    trimestresDisponibles.forEach(t => {
        const tab = document.getElementById('tab-trimestre-doc-' + t);
        if (tab) {
            tab.style.background = t === trimestre ? '#1e40af' : '#f1f5f9';
            tab.style.color = t === trimestre ? 'white' : '#1e293b';
        }
    });
    const desc = document.getElementById('modulo-desc-vista-doc');
    if (desc) desc.textContent = 'Temas del Trimestre ' + trimestre + ' - Nivel ' + etiquetaNivel(currentDocenteLevel);
    const container = document.getElementById('modules-container-doc');
    if (!container) return;
    const temas = getTopics(currentModuloDoc, currentDocenteLevel, trimestre);
    const tabsEl = container.querySelector('.trimester-tabs');
    const tabsHTML = tabsEl ? tabsEl.outerHTML : '';
    const temasHTML = temas.map(temaData => new TopicCard(temaData, currentModuloDoc, currentDocenteLevel).render()).join('');
    container.innerHTML = tabsHTML + temasHTML;
};

// ============================================================
// 🎮 VISTA SIMULADORES
// ============================================================
window.renderizarSimuladoresDoc = function() {
    const simuladoresNivel = SIMULADORES_DISPONIBLES.filter(s => s.niveles.includes(currentDocenteLevel));
    const modulosConSimuladores = [...new Set(simuladoresNivel.map(s => s.modulo))];
    const filtrosContainer = document.getElementById('simulador-filtros-doc');
    if (filtrosContainer) {
        filtrosContainer.innerHTML =
            '<button onclick="filtrarSimuladoresDoc(\'todos\')" class="btn ' + (currentSimuladorFilterDoc === 'todos' ? 'btn-primary' : 'btn-secondary') + '">📋 Todos</button>' +
            modulosConSimuladores.map(modId => {
                const mod = simuladoresNivel.find(s => s.modulo === modId);
                return '<button onclick="filtrarSimuladoresDoc(\'' + modId + '\')" class="btn ' + (currentSimuladorFilterDoc === modId ? 'btn-primary' : 'btn-secondary') + '">' + mod.moduloNombre + '</button>';
            }).join('');
    }
    const container = document.getElementById('simulators-container-doc');
    if (!container) return;
    let simuladores = simuladoresNivel;
    if (currentSimuladorFilterDoc !== 'todos') simuladores = simuladores.filter(s => s.modulo === currentSimuladorFilterDoc);
    if (simuladores.length === 0) {
        container.innerHTML = '<div class="card" style="text-align: center; grid-column: 1/-1;"><h3>🔧 Sin simuladores</h3></div>';
        return;
    }
    container.innerHTML = simuladores.map(sim =>
        '<div class="simulator-card"><div class="simulator-preview"><div style="width:100%; height:100%; background: ' + sim.color + '; display:flex; align-items:center; justify-content:center; color:white; font-size:2.5rem;">' + sim.icono + '</div>' +
        '<span class="simulator-type-badge ' + (sim.tipo === 'descarga' ? 'badge-download' : 'badge-launch') + '">' + (sim.tipo === 'descarga' ? 'Descarga' : 'INTERACTIVO') + '</span></div>' +
        '<div class="simulator-info"><h3 class="simulator-name">' + sim.titulo + '</h3><p class="simulator-desc">' + sim.descripcion + '</p>' +
        '<div style="font-size: 0.7rem; color: #64748b; margin-bottom: 0.5rem;">📦 ' + sim.modulo.toUpperCase() + ' · T' + sim.trimestre + (sim.tema ? ' · Tema ' + sim.tema : '') + '</div>' +
        '<div class="simulator-actions"><button class="btn-sim-action btn-launch" onclick="abrirSimulador(\'' + sim.id + '\')">Abrir</button>' +
        (sim.recurso ? '<button class="btn-sim-action btn-guide" onclick="descargarRecurso(\'' + sim.recurso + '\')">📥</button>' : '') +
        '</div></div></div>'
    ).join('');
};

window.filtrarSimuladoresDoc = function(moduloId) {
    currentSimuladorFilterDoc = moduloId;
    renderizarSimuladoresDoc();
};

window.abrirSimulador = function(simId) {
    const sim = SIMULADORES_DISPONIBLES.find(s => s.id === simId);
    if (!sim) { alert('Simulador no encontrado'); return; }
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
// 📝 VISTA EVALUACIONES
// ============================================================
window.renderizarEvaluacionesDoc = function() {
    const evalMod = document.getElementById('eval-modulo');
    const evalTrim = document.getElementById('eval-trimestre');
    const container = document.getElementById('lista-evaluaciones-doc');
    if (!evalMod || !evalTrim || !container) return;
    const moduloId = evalMod.value;
    if (!moduloId) { container.innerHTML = '<p class="text-muted">Selecciona un módulo.</p>'; return; }

    const trimestres = getAvailableTrimesters(moduloId, currentDocenteLevel);
    if (trimestres.length === 0) {
        evalTrim.innerHTML = '<option value="">— Sin temas —</option>';
        container.innerHTML = '<div class="card" style="text-align:center; padding:2rem;"><h3>⚠️ Sin evaluaciones disponibles</h3><p class="text-muted">No hay temas con banco de preguntas para <strong>' + moduloId + '</strong> en nivel <strong>' + currentDocenteLevel + ' BTI</strong>.</p></div>';
        return;
    }
    const trimSel = parseInt(evalTrim.value) || null;
    evalTrim.innerHTML = trimestres.map(t => '<option value="' + t + '">Trimestre ' + t + '</option>').join('');
    if (trimSel && trimestres.includes(trimSel)) evalTrim.value = trimSel;
    const trimestre = parseInt(evalTrim.value) || trimestres[0];
    if (!trimestre) { container.innerHTML = '<p class="text-muted">No hay trimestres disponibles.</p>'; return; }

    const temas = getTopics(moduloId, currentDocenteLevel, trimestre);
    if (temas.length === 0) { container.innerHTML = '<p class="text-muted">No hay temas en este trimestre.</p>'; return; }

    let html = temas.map((tema, idx) =>
        '<div style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: #f8fafc; border: 2px solid #e2e8f0; border-radius: 8px; flex-wrap: wrap;">' +
        '<div style="flex: 1; min-width: 200px;"><div style="font-weight: 700; color: #1e293b;">TEMA ' + (idx + 1) + ': ' + tema.titulo + '</div>' +
        '<div style="font-size: 0.8rem; color: #64748b;">' + tema.evaluacion.preguntasAMostrar + ' preguntas · ' + tema.evaluacion.tiempoPorPregunta + 's c/u · ' + tema.evaluacion.puntajeTotal + ' pts</div></div>' +
        '<button class="btn btn-primary" onclick="abrirQuiz(\'' + tema.id + '\', \'' + moduloId + '\', ' + trimestre + ')">🎯 Probar Quiz</button></div>'
    ).join('');

    const unidades = [...new Set(temas.map(t => t.unidad))];
    unidades.forEach(unidad => {
        const temasUnidad = temas.filter(t => t.unidad === unidad);
        const totalPreguntas = temasUnidad.length * 5;
        html += `
            <div style="margin-top:1.5rem; padding:1.5rem; background:linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); border-radius:12px; color:white; box-shadow:0 4px 15px rgba(30,64,175,0.3);">
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:1rem;">
                    <div>
                        <h3 style="color:white; margin:0 0 0.5rem 0; font-size:1.15rem;">🎓 Evaluación General de Unidad ${unidad}</h3>
                        <p style="color:#dbeafe; margin:0; font-size:0.9rem;">${temasUnidad.length} temas · ${totalPreguntas} preguntas aleatorias · Necesitas 7/10 para aprobar</p>
                    </div>
                    <button class="btn" style="background:white; color:#1e40af; padding:0.75rem 1.5rem; font-weight:700; font-size:0.95rem; border:none; border-radius:8px; cursor:pointer;" onclick="iniciarEvaluacionUnidadDoc('${moduloId}', ${trimestre}, ${unidad})">🚀 Probar Evaluación de Unidad</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
};

window.abrirQuiz = async function(temaId, moduloId, trimestre) {
    const tema = getTopics(moduloId, currentDocenteLevel, trimestre).find(t => t.id === temaId);
    if (!tema) { alert('Tema no encontrado'); return; }
    const match = temaId.match(/(\d+)$/);
    const numTema = match ? match[1] : '1';
    const ruta = './evaluaciones/por-tema/' + moduloId + '/' + currentDocenteLevel + '-trimestre-' + trimestre + '-tema' + numTema + '.js';
    console.log('Buscando banco en:', ruta);

    const quizTitulo = document.getElementById('quizTitulo');
    const quizInfo = document.getElementById('quizInfo');
    const quizContenido = document.getElementById('quizContenido');
    const quizResultado = document.getElementById('quizResultado');
    const btnCalificar = document.getElementById('btnCalificar');
    const quizOverlay = document.getElementById('quizOverlay');

    if (quizTitulo) quizTitulo.textContent = '📝 ' + tema.titulo;
    if (quizInfo) quizInfo.textContent = 'Cargando preguntas del banco...';
    if (quizContenido) quizContenido.innerHTML = '';
    if (quizResultado) quizResultado.innerHTML = '';
    if (btnCalificar) btnCalificar.style.display = 'inline-block';
    if (quizOverlay) quizOverlay.classList.add('open');

    try {
        const mod = await import(ruta);
        const banco = Object.values(mod)[0];
        if (!banco.preguntas || banco.preguntas.length === 0) {
            if (quizInfo) quizInfo.innerHTML = '<div style="background:#fef3c7; border:1px solid #f59e0b; border-radius:8px; padding:1rem; color:#92400e;"><strong>⚠️ Banco vacío</strong><br>Este tema aún no tiene preguntas cargadas.</div>';
            if (btnCalificar) btnCalificar.style.display = 'none';
            return;
        }
        quizBancoActual = banco;
        const preguntas = banco.preguntas.slice(0, tema.evaluacion.preguntasAMostrar);
        quizPreguntasMostradas = preguntas;
        if (quizInfo) quizInfo.textContent = preguntas.length + ' preguntas · ' + tema.evaluacion.tiempoPorPregunta + 's por pregunta · Puntaje maximo: ' + tema.evaluacion.puntajeTotal + ' pts';
        if (quizContenido) {
            quizContenido.innerHTML = preguntas.map((p, i) =>
                '<div class="quiz-question" data-index="' + i + '"><p>' + (i + 1) + '. ' + p.pregunta + '</p><div class="quiz-options">' +
                p.opciones.map((op, j) => '<label class="quiz-option" data-q="' + i + '" data-opt="' + j + '"><input type="radio" name="q' + i + '" value="' + j + '"><span class="option-text">' + op + '</span></label>').join('') +
                '</div></div>'
            ).join('');
        }
        document.querySelectorAll('.quiz-option').forEach(opt => {
            opt.addEventListener('click', () => {
                const qIdx = opt.dataset.q;
                document.querySelectorAll('.quiz-option[data-q="' + qIdx + '"]').forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
            });
        });
    } catch (error) {
        console.error('Error cargando banco:', error);
        if (quizInfo) quizInfo.innerHTML = '<div style="background: #fee2e2; border: 1px solid #ef4444; border-radius: 8px; padding: 1rem; color: #991b1b;"><strong>⚠️ Banco de preguntas no encontrado</strong><br>Ruta buscada: <code>' + ruta + '</code></div>';
        if (btnCalificar) btnCalificar.style.display = 'none';
    }
};

// ============================================================
// 🎓 EVALUACIÓN GENERAL DE UNIDAD (DOCENTE)
// ============================================================
window.iniciarEvaluacionUnidadDoc = async function(moduloId, trimestre, unidad) {
    const temas = getTopics(moduloId, currentDocenteLevel, trimestre);
    const temasUnidad = temas.filter(t => t.unidad === unidad);

    if (temasUnidad.length === 0) {
        alert('No hay temas disponibles para esta unidad.');
        return;
    }

    const preguntasPorTema = [];
    for (const tema of temasUnidad) {
        const match = tema.id.match(/(\d+)$/);
        const numTema = match ? match[1] : '1';
        const ruta = './evaluaciones/por-tema/' + moduloId + '/' + currentDocenteLevel + '-trimestre-' + trimestre + '-tema' + numTema + '.js';
        try {
            const mod = await import(ruta);
            const banco = Object.values(mod)[0];
            const preguntasTema = (banco.preguntas || []).map(p => ({
                ...p,
                temaOrigen: tema.titulo,
                numTema: numTema
            }));
            if (preguntasTema.length > 0) {
                preguntasPorTema.push({ tema: tema.titulo, numTema: numTema, preguntas: preguntasTema });
            }
        } catch (error) {
            console.warn('⚠️ No se pudo cargar banco del Tema ' + numTema);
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

    if (preguntasSeleccionadas.length > 10) preguntasSeleccionadas = preguntasSeleccionadas.slice(0, 10);
    preguntasSeleccionadas.sort(() => Math.random() - 0.5);

    const quizTitulo = document.getElementById('quizTitulo');
    const quizInfo = document.getElementById('quizInfo');
    const quizContenido = document.getElementById('quizContenido');
    const quizResultado = document.getElementById('quizResultado');
    const btnCalificar = document.getElementById('btnCalificar');
    const quizOverlay = document.getElementById('quizOverlay');

    if (quizTitulo) quizTitulo.textContent = '🎓 Evaluación General - Unidad ' + unidad;
    if (quizInfo) quizInfo.innerHTML = '<div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px; padding:1rem; margin-bottom:1rem;"><p style="margin:0; color:#1e40af; font-weight:600; font-size:0.9rem;">📋 <strong>10 preguntas</strong> · 1 punto cada una · Total: 10 puntos · ⏱️ 15 minutos · ⭐ Necesitas <strong>7/10</strong> para aprobar</p></div>';
    if (quizResultado) quizResultado.innerHTML = '';
    if (btnCalificar) btnCalificar.style.display = 'inline-block';
    if (quizOverlay) quizOverlay.classList.add('open');

    if (quizContenido) {
        quizContenido.innerHTML = preguntasSeleccionadas.map((p, i) =>
            '<div class="quiz-question" data-index="' + i + '"><p>' + (i + 1) + '. ' + p.pregunta + '</p>' +
            (p.temaOrigen ? '<div style="font-size:0.75rem; color:#64748b; margin-bottom:0.5rem; font-style:italic;">📚 ' + p.temaOrigen + '</div>' : '') +
            '<div class="quiz-options">' +
            p.opciones.map((op, j) => '<label class="quiz-option" data-q="' + i + '" data-opt="' + j + '"><input type="radio" name="q' + i + '" value="' + j + '"><span class="option-text">' + op + '</span></label>').join('') +
            '</div></div>'
        ).join('');
    }

    quizBancoActual = { preguntas: preguntasSeleccionadas };
    quizPreguntasMostradas = preguntasSeleccionadas;

    setTimeout(() => {
        document.querySelectorAll('#quizContenido .quiz-option').forEach(opt => {
            opt.addEventListener('click', () => {
                const qIdx = opt.dataset.q;
                document.querySelectorAll('#quizContenido .quiz-option[data-q="' + qIdx + '"]').forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
            });
        });
    }, 100);
};

window.calificarQuiz = function() {
    if (!quizPreguntasMostradas) return;
    const preguntas = quizPreguntasMostradas;
    const esEvaluacionUnidad = preguntas.length === 10;
    const puntosPorPregunta = esEvaluacionUnidad ? 1 : 2;
    const puntajeMaximo = preguntas.length * puntosPorPregunta;

    let correctas = 0;
    const detalle = [];

    preguntas.forEach((p, i) => {
        const sel = document.querySelector('input[name="q' + i + '"]:checked');
        if (!sel) {
            detalle.push('<span style="color:#dc2626;">❌ P' + (i+1) + ': Sin responder (Correcta: ' + p.opciones[p.respuestaCorrecta] + ')</span>');
        } else if (parseInt(sel.value) === p.respuestaCorrecta) {
            correctas++;
            detalle.push('<span style="color:#059669;">✅ P' + (i+1) + ': Correcta</span>');
        } else {
            detalle.push('<span style="color:#dc2626;">❌ P' + (i+1) + ': Incorrecta (Correcta: ' + p.opciones[p.respuestaCorrecta] + ')</span>');
        }
    });

    const total = preguntas.length;
    const puntajeObtenido = correctas * puntosPorPregunta;
    const nota = (puntajeObtenido / puntajeMaximo) * 10;
    const aprob = nota >= CONFIG.EVALUACIONES.MINIMO_APROBACION;

    const quizResultado = document.getElementById('quizResultado');
    if (quizResultado) {
        quizResultado.innerHTML =
            '<div class="quiz-result ' + (aprob ? 'pass' : 'fail') + '" style="font-size:1.1rem; padding:1.5rem;">' +
            '<div style="font-size:2rem; margin-bottom:0.5rem;">' + (aprob ? '🎉' : '😔') + '</div>' +
            (aprob ? '✅ ¡APROBADO!' : '❌ NO APROBADO') + '<br>' +
            '<span style="font-size:1.5rem; font-weight:800;">' + puntajeObtenido.toFixed(1) + '/' + puntajeMaximo + ' pts</span><br>' +
            '<span style="font-size:0.9rem;">' + correctas + ' de ' + total + ' correctas · Nota: ' + nota.toFixed(1) + '/10</span></div>' +
            '<div style="margin-top: 1rem; padding: 1rem; background: #f8fafc; border-radius: 8px; font-size: 0.85rem;"><strong>📋 Detalle:</strong><br>' + detalle.join('<br>') + '</div>';
    }
    const btnCalificar = document.getElementById('btnCalificar');
    if (btnCalificar) btnCalificar.style.display = 'none';
};

window.cerrarQuiz = function() {
    const quizOverlay = document.getElementById('quizOverlay');
    if (quizOverlay) quizOverlay.classList.remove('open');
    quizBancoActual = null;
    quizPreguntasMostradas = null;
};

// ============================================================
// 📥 FUNCIONES WORD
// ============================================================
function construir10Preguntas(preguntasPorTema) {
    var sel = [];
    var pool = [];
    preguntasPorTema.forEach(function(item) {
        var copia = item.preguntas.slice().sort(function() { return Math.random() - 0.5; });
        sel.push(copia[0]);
        pool = pool.concat(copia.slice(1));
    });
    pool.sort(function() { return Math.random() - 0.5; });
    while (sel.length < 10 && pool.length > 0) { sel.push(pool.shift()); }
    if (sel.length < 10) {
        var faltan = 10 - sel.length;
        for (var i = 0; i < faltan; i++) {
            var orig = sel[i % sel.length];
            var mezclado = orig.opciones.slice().sort(function() { return Math.random() - 0.5; });
            var nuevaPos = mezclado.indexOf(orig.opciones[orig.respuestaCorrecta]);
            var copia2 = Object.assign({}, orig);
            copia2.opciones = mezclado;
            copia2.respuestaCorrecta = nuevaPos;
            copia2.temaOrigen = orig.temaOrigen + ' (variante)';
            sel.push(copia2);
        }
    }
    if (sel.length > 10) sel = sel.slice(0, 10);
    sel.sort(function() { return Math.random() - 0.5; });
    return sel;
}

function generarHTMLWordFilaInterno(fila) {
    var html = '<h2 style="color:#1e40af;">FILA ' + fila.fila + '</h2>';
    fila.preguntas.forEach(function(p, i) {
        html += '<div style="margin-bottom:1.5rem;">';
        html += '<p style="font-weight:bold;margin-bottom:0.5rem;">' + (i + 1) + '. ' + p.pregunta + '</p>';
        html += '<div style="margin-left:1.5rem;">';
        p.opciones.forEach(function(op, j) {
            html += '<p style="margin:0.25rem 0;">' + String.fromCharCode(97 + j) + ') ' + op + '</p>';
        });
        html += '</div></div>';
    });
    return html;
}

function descargarWord(contenido, nombreArchivo) {
    var blob = new Blob(['\ufeff', contenido], { type: 'application/msword' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = nombreArchivo;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function generarHTMLWordFila(fila) {
    var html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">';
    html += '<head><meta charset="utf-8"><title>Evaluacion Fila ' + fila.fila + '</title></head>';
    html += '<body style="font-family:Arial,sans-serif;">';
    html += '<h1 style="text-align:center;color:#1e40af;">EVALUACION DE TRIMESTRE ' + evaluacionTrimData.trimestre + ' - FILA ' + fila.fila + '</h1>';
    html += '<p style="text-align:center;"><strong>Nivel:</strong> ' + evaluacionTrimData.nivel + ' BTI - <strong>Modulo:</strong> ' + evaluacionTrimData.moduloId.toUpperCase() + '</p>';
    html += '<p style="text-align:center;"><strong>Nombre:</strong> _________________________ <strong>Curso:</strong> _________ <strong>Fecha:</strong> ___________</p><hr>';
    html += '<p><strong>Instrucciones:</strong> Lee cada pregunta y encierra la respuesta correcta.</p>';
    html += '<p><strong>Puntaje:</strong> 10 preguntas x 1 punto = 10 puntos - <strong>Minimo para aprobar:</strong> 7/10 - <strong>Tiempo:</strong> 15 minutos</p><hr>';
    html += generarHTMLWordFilaInterno(fila);
    html += '<hr><p style="text-align:center;"><strong>Nota:</strong> _______ / 10</p>';
    html += '<p style="text-align:center;"><strong>Firma del Docente:</strong> _________________________</p>';
    html += '</body></html>';
    return html;
}

window.descargarFilaWord = function(letraFila) {
    if (!evaluacionTrimData) { alert('Primero genera una evaluacion.'); return; }
    var fila = filasGeneradas.find(function(f) { return f.fila === letraFila; });
    if (!fila) return;
    var contenido = generarHTMLWordFila(fila);
    descargarWord(contenido, 'Evaluacion_Trimestre_' + evaluacionTrimData.trimestre + '_Fila' + fila.fila + '.doc');
};

window.descargarTodasFilasWord = function() {
    if (!evaluacionTrimData || filasGeneradas.length === 0) { alert('Primero genera una evaluacion.'); return; }
    var contenido = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">';
    contenido += '<head><meta charset="utf-8"><title>Evaluaciones de Trimestre</title></head>';
    contenido += '<body style="font-family:Arial,sans-serif;">';
    contenido += '<h1 style="text-align:center;color:#1e40af;">EVALUACION DE TRIMESTRE ' + evaluacionTrimData.trimestre + '</h1>';
    contenido += '<p style="text-align:center;"><strong>Nivel:</strong> ' + evaluacionTrimData.nivel + ' BTI - <strong>Modulo:</strong> ' + evaluacionTrimData.moduloId.toUpperCase() + '</p>';
    contenido += '<p style="text-align:center;"><strong>Temas impartidos:</strong> ' + evaluacionTrimData.temas + ' - <strong>Filas:</strong> ' + filasGeneradas.length + '</p><hr>';
    filasGeneradas.forEach(function(fila) {
        contenido += generarHTMLWordFilaInterno(fila) + '<div style="page-break-after:always;"></div>';
    });
    contenido += '</body></html>';
    descargarWord(contenido, 'Evaluacion_Trimestre_' + evaluacionTrimData.trimestre + '_Todas_Filas.doc');
};

// ============================================================
// 📊 SISTEMA DE REPORTES
// ============================================================
let reporteFiltrado = [];

window.exportarExcel = function() {
    abrirModalReportes();
};

window.abrirModalReportes = function() {
    poblarFiltroModulos();
    aplicarFiltrosReporte();
    const modal = document.getElementById('modalReportes');
    if (modal) modal.classList.add('open');
};

window.cerrarModalReportes = function() {
    const modal = document.getElementById('modalReportes');
    if (modal) modal.classList.remove('open');
};

function poblarFiltroModulos() {
    const sel = document.getElementById('rep-filtro-modulo');
    if (!sel) return;
    const todos = [...CONFIG.MODULOS_GENERICOS, ...CONFIG.MODULOS_ESPECIALIZACION];
    sel.innerHTML = '<option value="">Todos</option>' +
        todos.map(m => `<option value="${m.id}">${m.nombre}</option>`).join('');
}

window.aplicarFiltrosReporte = function() {
    const nivel = document.getElementById('rep-filtro-nivel')?.value || '';
    const moduloId = document.getElementById('rep-filtro-modulo')?.value || '';
    const trimestre = document.getElementById('rep-filtro-trimestre')?.value || '';
    const tipo = document.getElementById('rep-filtro-tipo')?.value || '';
    const estado = document.getElementById('rep-filtro-estado')?.value || '';

    reporteFiltrado = filtrarResultados({ nivel, moduloId, trimestre, tipo, estado });
    renderizarPreviewReporte();
};

window.limpiarFiltrosReporte = function() {
    ['rep-filtro-nivel','rep-filtro-modulo','rep-filtro-trimestre','rep-filtro-tipo','rep-filtro-estado'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    aplicarFiltrosReporte();
};

function renderizarPreviewReporte() {
    const tbody = document.getElementById('rep-tbody');
    const contador = document.getElementById('rep-contador');
    const stats = document.getElementById('rep-stats');
    if (!tbody || !contador) return;

    const total = reporteFiltrado.length;
    contador.textContent = `Mostrando ${total} resultado(s)` + (total > 20 ? ' · Vista previa: primeros 20' : '');

    if (stats) {
        const s = calcularEstadisticas(reporteFiltrado);
        if (s) {
            stats.innerHTML = `
                <div style="background:#dbeafe; color:#1e40af; padding:0.5rem 0.8rem; border-radius:6px; font-size:0.8rem; font-weight:600;">📊 Total: ${s.total}</div>
                <div style="background:#d1fae5; color:#065f46; padding:0.5rem 0.8rem; border-radius:6px; font-size:0.8rem; font-weight:600;">✅ Aprobados: ${s.aprobados}</div>
                <div style="background:#fee2e2; color:#991b1b; padding:0.5rem 0.8rem; border-radius:6px; font-size:0.8rem; font-weight:600;">❌ No aprobados: ${s.noAprobados}</div>
                <div style="background:#fef3c7; color:#92400e; padding:0.5rem 0.8rem; border-radius:6px; font-size:0.8rem; font-weight:600;">📈 Promedio: ${s.promedio.toFixed(1)}/10</div>
                <div style="background:#e0e7ff; color:#3730a3; padding:0.5rem 0.8rem; border-radius:6px; font-size:0.8rem; font-weight:600;">🏆 Máx: ${s.maximo.toFixed(1)} · Mín: ${s.minimo.toFixed(1)}</div>
            `;
        } else {
            stats.innerHTML = '<span class="text-muted" style="font-size:0.8rem;">Sin datos para estadísticas</span>';
        }
    }

    if (total === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="padding:2rem; text-align:center; color:#64748b;"><div style="font-size:2.5rem; margin-bottom:0.5rem;">📭</div>Sin resultados. Los datos aparecerán cuando los estudiantes realicen evaluaciones.</td></tr>';
        return;
    }

    const vista = reporteFiltrado.slice(0, 20);
    tbody.innerHTML = vista.map(r => {
        const fecha = r.fecha ? new Date(r.fecha).toLocaleString('es-EC', { day:'2-digit', month:'2-digit', year:'2-digit', hour:'2-digit', minute:'2-digit' }) : '-';
        const notaColor = r.aprobado ? '#059669' : '#dc2626';
        const estadoBg = r.aprobado ? '#d1fae5' : '#fee2e2';
        const estadoColor = r.aprobado ? '#065f46' : '#991b1b';
        const estadoTexto = r.aprobado ? '✅ Aprobado' : '❌ No aprobado';
        const tipoBadge = r.tipo === 'unidad'
            ? '<span style="background:#dbeafe; color:#1e40af; padding:0.15rem 0.5rem; border-radius:10px; font-size:0.7rem; font-weight:700;">UNIDAD</span>'
            : '<span style="background:#fef3c7; color:#92400e; padding:0.15rem 0.5rem; border-radius:10px; font-size:0.7rem; font-weight:700;">MINI</span>';
        return `<tr style="border-bottom:1px solid #e2e8f0;">
            <td style="padding:0.5rem; font-size:0.75rem;">${fecha}</td>
            <td style="padding:0.5rem;"><strong>${r.nombre || '-'}</strong><br><span style="font-size:0.7rem; color:#64748b;">${r.codigo || ''} · ${r.nivel || ''}</span></td>
            <td style="padding:0.5rem; font-size:0.78rem;">${r.moduloNombre || r.moduloId || '-'}</td>
            <td style="padding:0.5rem; max-width:220px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${r.temaTitulo || ''}">${r.temaTitulo || '-'}</td>
            <td style="padding:0.5rem; text-align:center;">${tipoBadge}</td>
            <td style="padding:0.5rem; text-align:center; font-weight:800; color:${notaColor}; font-size:0.9rem;">${r.nota != null ? r.nota.toFixed(1) : '-'}</td>
            <td style="padding:0.5rem; text-align:center;"><span style="background:${estadoBg}; color:${estadoColor}; padding:0.2rem 0.5rem; border-radius:10px; font-size:0.7rem; font-weight:700;">${estadoTexto}</span></td>
        </tr>`;
    }).join('');
}

window.descargarReporteCSV = function() {
    if (reporteFiltrado.length === 0) {
        mostrarToast('⚠️ No hay resultados para exportar', 'error');
        return;
    }
    
    const filtros = {
        nivel: document.getElementById('rep-filtro-nivel')?.value || '',
        moduloId: document.getElementById('rep-filtro-modulo')?.value || '',
        trimestre: document.getElementById('rep-filtro-trimestre')?.value || '',
        tipo: document.getElementById('rep-filtro-tipo')?.value || '',
        estado: document.getElementById('rep-filtro-estado')?.value || ''
    };
    
    const excelHTML = generarExcelHTML(reporteFiltrado, filtros);
    const fecha = new Date().toISOString().slice(0, 10);
    const nivelSel = filtros.nivel || 'todos';
    descargarExcel(excelHTML, `MasterSys_Reportes_${nivelSel}_${fecha}.xls`);
    mostrarToast(`✅ ${reporteFiltrado.length} resultado(s) exportado(s) a Excel`, 'success');
};

window.copiarReportePortapapeles = async function() {
    if (reporteFiltrado.length === 0) {
        mostrarToast('⚠️ No hay datos para copiar', 'error');
        return;
    }
    try {
        const csv = generarCSV(reporteFiltrado);
        await navigator.clipboard.writeText(csv);
        mostrarToast('📋 Tabla copiada al portapapeles', 'success');
    } catch (e) {
        mostrarToast('❌ No se pudo copiar: ' + e.message, 'error');
    }
};

window.confirmarLimpiarReportes = function() {
    if (!confirm('⚠️ Esto BORRARÁ todo el historial de resultados en este navegador.\n\n¿Estás seguro? Esta acción NO se puede deshacer.')) return;
    limpiarResultados();
    aplicarFiltrosReporte();
    mostrarToast('🗑️ Historial borrado', 'success');
};

function mostrarToast(mensaje, tipo) {
    const toast = document.createElement('div');
    const bg = tipo === 'success' ? '#10b981' : tipo === 'error' ? '#ef4444' : '#3b82f6';
    toast.style.cssText = `position:fixed; top:80px; right:20px; background:${bg}; color:white; padding:0.85rem 1.25rem; border-radius:8px; font-weight:600; z-index:999999; box-shadow:0 4px 12px rgba(0,0,0,0.2); animation:fadeIn 0.3s;`;
    toast.textContent = mensaje;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ============================================================
// 🎓 EVALUACION DE TRIMESTRE
// ============================================================
window.renderizarEvalTrimestre = function() {
    var evalMod = document.getElementById('eval-trim-modulo');
    var evalTrim = document.getElementById('eval-trim-trimestre');
    var cont = document.getElementById('lista-temas-eval-trim');
    if (!evalMod || !evalTrim || !cont) return;
    var moduloId = evalMod.value;
    if (!moduloId) { cont.innerHTML = '<p class="text-muted">Selecciona un modulo.</p>'; return; }

    var trimestreSeleccionado = parseInt(evalTrim.value) || null;
    var trimestres = getAvailableTrimesters(moduloId, currentDocenteLevel);
    if (trimestres.length === 0) {
        evalTrim.innerHTML = '<option value="">— Sin temas —</option>';
        cont.innerHTML = '<div class="card" style="text-align:center; padding:2rem;"><h3>⚠️ Sin temas registrados</h3><p class="text-muted">No hay temas en <code>data/modules/</code> para <strong>' + moduloId + '</strong> en nivel <strong>' + currentDocenteLevel + ' BTI</strong>.</p></div>';
        return;
    }
    evalTrim.innerHTML = trimestres.map(function(t) {
        return '<option value="' + t + '">Trimestre ' + t + '</option>';
    }).join('');
    if (trimestreSeleccionado && trimestres.indexOf(trimestreSeleccionado) !== -1) {
        evalTrim.value = trimestreSeleccionado;
    }

    var trimestre = parseInt(evalTrim.value) || trimestres[0];
    if (!trimestre) { cont.innerHTML = '<p class="text-muted">No hay trimestres disponibles.</p>'; return; }

    var temas = getTopics(moduloId, currentDocenteLevel, trimestre);
    if (temas.length === 0) { cont.innerHTML = '<p class="text-muted">No hay temas en este trimestre.</p>'; return; }

    cont.innerHTML = temas.map(function(tema, idx) {
        return '<label style="display:flex;align-items:center;gap:0.75rem;padding:0.75rem;background:white;border:1px solid #e2e8f0;border-radius:6px;cursor:pointer;">' +
        '<input type="checkbox" class="check-tema-eval" data-tema-id="' + tema.id + '" data-tema-idx="' + idx + '" style="width:18px;height:18px;accent-color:#1e40af;">' +
        '<div style="flex:1;"><div style="font-weight:600;color:#1e293b;font-size:0.9rem;">Tema ' + (idx + 1) + ': ' + tema.titulo + '</div>' +
        '<div style="font-size:0.75rem;color:#64748b;">Unidad ' + tema.unidad + '</div></div></label>';
    }).join('');
};

window.seleccionarTodosTemasEval = function() { document.querySelectorAll('.check-tema-eval').forEach(function(cb) { cb.checked = true; }); };
window.deseleccionarTodosTemasEval = function() { document.querySelectorAll('.check-tema-eval').forEach(function(cb) { cb.checked = false; }); };

window.generarEvaluacionTrimestre = async function() {
    var evalMod = document.getElementById('eval-trim-modulo');
    var evalTrim = document.getElementById('eval-trim-trimestre');
    var evalFilas = document.getElementById('eval-trim-filas');
    if (!evalMod || !evalTrim || !evalFilas) return;

    var moduloId = evalMod.value;
    var trimestre = parseInt(evalTrim.value);
    var numFilas = parseInt(evalFilas.value);
    var temasSel = Array.from(document.querySelectorAll('.check-tema-eval:checked')).map(function(cb) {
        return { id: cb.dataset.temaId, idx: parseInt(cb.dataset.temaIdx) };
    });
    if (temasSel.length === 0) { alert('Debes seleccionar al menos 1 tema impartido.'); return; }

    var resultadoDiv = document.getElementById('resultado-eval-trim');
    if (resultadoDiv) resultadoDiv.innerHTML = '<p style="color:#1e40af;font-weight:600;">⏳ Generando evaluacion...</p>';

    var temas = getTopics(moduloId, currentDocenteLevel, trimestre);
    var preguntasPorTema = [];
    for (var i = 0; i < temasSel.length; i++) {
        var tema = temas[temasSel[i].idx];
        var match = tema.id.match(/(\d+)$/);
        var numTema = match ? match[1] : '1';
        var ruta = './evaluaciones/por-tema/' + moduloId + '/' + currentDocenteLevel + '-trimestre-' + trimestre + '-tema' + numTema + '.js';
        try {
            var mod = await import(ruta);
            var banco = Object.values(mod)[0];
            var lista = (banco.preguntas || []).map(function(p) {
                var copia = Object.assign({}, p);
                copia.temaOrigen = tema.titulo;
                return copia;
            });
            if (lista.length > 0) preguntasPorTema.push({ tema: tema.titulo, preguntas: lista });
        } catch (e) { console.warn('No se pudo cargar banco del Tema ' + numTema); }
    }

    if (preguntasPorTema.length === 0) {
        if (resultadoDiv) resultadoDiv.innerHTML = '<p style="color:#dc2626;">❌ No se pudieron cargar las preguntas de los temas seleccionados.</p>';
        return;
    }

    filasGeneradas = [];
    var letras = ['A', 'B', 'C', 'D', 'E'];
    for (var f = 0; f < numFilas; f++) {
        filasGeneradas.push({ fila: letras[f], preguntas: construir10Preguntas(preguntasPorTema) });
    }

    var totalBanco = preguntasPorTema.reduce(function(s, t) { return s + t.preguntas.length; }, 0);
    evaluacionTrimData = { moduloId: moduloId, trimestre: trimestre, nivel: currentDocenteLevel, temas: temasSel.length, totalBanco: totalBanco, filas: filasGeneradas };

    var html = '<div style="background:#d1fae5;border:1px solid #10b981;border-radius:8px;padding:1rem;margin-bottom:1.5rem;">';
    html += '<p style="margin:0;color:#065f46;font-weight:600;">✅ Evaluacion generada: ' + filasGeneradas.length + ' fila(s) · 10 preguntas x 1 pt = 10 pts · ';
    html += temasSel.length + ' temas impartidos · ' + totalBanco + ' preguntas disponibles en el banco</p></div>';

    filasGeneradas.forEach(function(fila) {
        html += '<div class="fila-card"><h3>📋 FILA ' + fila.fila + ' (10 preguntas x 1 pt = 10 pts)</h3>';
        html += '<div style="margin-bottom:1rem;"><button class="btn btn-success" style="padding:0.4rem 0.8rem;font-size:0.8rem;" onclick="descargarFilaWord(\'' + fila.fila + '\')">📥 Descargar Fila ' + fila.fila + '</button></div>';
        fila.preguntas.forEach(function(p, i) {
            html += '<div class="fila-pregunta"><p>' + (i + 1) + '. ' + p.pregunta + '</p>';
            if (p.temaOrigen) html += '<div class="tema-info">📚 ' + p.temaOrigen + '</div>';
            html += '<div class="fila-opciones">';
            p.opciones.forEach(function(op, j) {
                html += '<div class="' + (j === p.respuestaCorrecta ? 'correcta' : '') + '">' + String.fromCharCode(97 + j) + ') ' + op + (j === p.respuestaCorrecta ? ' ✓' : '') + '</div>';
            });
            html += '</div></div>';
        });
        html += '</div>';
    });
    if (resultadoDiv) resultadoDiv.innerHTML = html;
};

// ============================================================
// 📝 GESTIÓN DE TAREAS
// ============================================================
let filtroTareasActual = 'todos';

window.mostrarTareasPredefinidas = function() {
  const form = document.getElementById('formulario-tarea');
  if (form) form.style.display = 'none';

  const container = document.getElementById('tareas-doc-container');
  if (!container) return;

  const tareasNivel = TAREAS_PREDEFINIDAS.filter(t => t.nivel === currentDocenteLevel);
  const tareasAsignadas = obtenerTareasAsignadas();

  const tareasPorModulo = {};
  tareasNivel.forEach(t => {
    if (!tareasPorModulo[t.moduloId]) {
      tareasPorModulo[t.moduloId] = { nombre: t.moduloNombre, tareas: [] };
    }
    tareasPorModulo[t.moduloId].tareas.push(t);
  });

  const modulosUnicos = [...new Set(tareasNivel.map(t => t.moduloId))];
  const filtrosHTML = `
    <div style="display:flex; gap:0.5rem; margin-bottom:1.5rem; flex-wrap:wrap; padding-bottom:1rem; border-bottom:2px solid #e2e8f0;">
      <button class="btn ${filtroTareasActual === 'todos' ? 'btn-primary' : 'btn-secondary'}" onclick="filtrarTareas('todos')">📋 Todas (${tareasNivel.length})</button>
      ${modulosUnicos.map(modId => {
        const mod = tareasPorModulo[modId];
        return `<button class="btn ${filtroTareasActual === modId ? 'btn-primary' : 'btn-secondary'}" onclick="filtrarTareas('${modId}')">${mod.nombre} (${mod.tareas.length})</button>`;
      }).join('')}
    </div>
  `;

  const tareasFiltradas = filtroTareasActual === 'todos' ? tareasNivel : tareasNivel.filter(t => t.moduloId === filtroTareasActual);

  let html = filtrosHTML;
  let moduloActual = null;

  tareasFiltradas.forEach(tarea => {
    if (tarea.moduloId !== moduloActual) {
      moduloActual = tarea.moduloId;
      const mod = tareasPorModulo[moduloActual];
      html += `
        <div style="margin-top:1.5rem; margin-bottom:1rem; padding:0.75rem 1rem; background:linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); border-radius:8px; color:white;">
          <h3 style="margin:0; font-size:1.05rem; font-weight:700;">📘 ${mod.nombre}</h3>
          <p style="margin:0.25rem 0 0 0; font-size:0.8rem; opacity:0.9;">${mod.tareas.length} tareas disponibles</p>
        </div>
      `;
    }

    const asignada = tareasAsignadas[tarea.id];
    html += `
      <div class="card" style="border-left: 4px solid ${tarea.esPersonalizada ? '#f59e0b' : '#1e40af'}; margin-bottom:1rem;">
        <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; gap: 1rem;">
          <div style="flex: 1; min-width: 300px;">
            <h3 style="margin-bottom: 0.5rem; font-size:1.05rem;">${tarea.titulo}</h3>
            <p style="font-size: 0.85rem; color: #64748b; margin-bottom: 0.5rem;">
              <strong>Módulo:</strong> ${tarea.moduloNombre} · <strong>Tema:</strong> ${tarea.temaTitulo}
            </p>
            <p style="font-size: 0.85rem; margin-bottom: 0.5rem;"><strong>Objetivo:</strong> ${tarea.objetivo}</p>
            <div style="font-size: 0.8rem; color: #64748b;">
              <strong>Indicaciones:</strong>
              <ul style="margin: 0.5rem 0; padding-left: 1.5rem;">
                ${tarea.indicaciones.map(ind => `<li>${ind}</li>`).join('')}
              </ul>
              <strong>Rúbrica:</strong> ${tarea.rubrica.puntajeTotal} pts | <strong>Formato:</strong> ${tarea.formatoEntrega}
            </div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.5rem;">
            ${asignada
              ? `<span style="background: #d1fae5; color: #065f46; padding: 0.3rem 0.8rem; border-radius: 12px; font-size: 0.75rem; font-weight: 600; text-align:center;">✅ Asignada</span>`
              : `<button class="btn btn-primary" onclick="asignarTareaDocente('${tarea.id}')">📤 Asignar</button>`
            }
            <button class="btn btn-secondary" onclick="verDetalleTarea('${tarea.id}')">👁️ Ver detalle</button>
          </div>
        </div>
      </div>
    `;
  });

  if (tareasFiltradas.length === 0) {
    html += '<div class="card" style="text-align:center; padding:2rem;"><h3>📭 No hay tareas para este filtro</h3></div>';
  }

  container.innerHTML = html;
};

window.filtrarTareas = function(moduloId) {
  filtroTareasActual = moduloId;
  mostrarTareasPredefinidas();
};

let tareaPendienteAsignar = null;

window.asignarTareaDocente = function(tareaId) {
  tareaPendienteAsignar = tareaId;
  const tarea = TAREAS_PREDEFINIDAS.find(t => t.id === tareaId);
  if (!tarea) return;

  const modalTitulo = document.getElementById('modalAsignarTitulo');
  if (modalTitulo) modalTitulo.textContent = 'Asignar: ' + tarea.titulo;

  const hoy = new Date();
  hoy.setDate(hoy.getDate() + 7);
  const fechaDefault = hoy.toISOString().split('T')[0];
  const modalFecha = document.getElementById('modalFechaLimite');
  if (modalFecha) modalFecha.value = fechaDefault;
  const modalDuracion = document.getElementById('modalDuracion');
  if (modalDuracion) modalDuracion.value = 'proxima_clase';

  const modal = document.getElementById('modalAsignarTarea');
  if (modal) modal.classList.add('open');
};

window.cerrarModalAsignar = function() {
  const modal = document.getElementById('modalAsignarTarea');
  if (modal) modal.classList.remove('open');
  tareaPendienteAsignar = null;
};

window.confirmarAsignacion = function() {
  if (!tareaPendienteAsignar) return;

  const modalFecha = document.getElementById('modalFechaLimite');
  const modalDuracion = document.getElementById('modalDuracion');
  if (!modalFecha || !modalDuracion) return;

  const fechaLimite = modalFecha.value;
  const duracion = modalDuracion.value;

  if (!fechaLimite) { alert('⚠️ Debes seleccionar una fecha límite.'); return; }

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const fechaSel = new Date(fechaLimite);
  if (fechaSel < hoy) { alert('⚠️ La fecha límite no puede ser anterior a hoy.'); return; }

  asignarTarea(tareaPendienteAsignar, fechaLimite, duracion);

  const tareaNube = TAREAS_PREDEFINIDAS.find(t => t.id === tareaPendienteAsignar);
  if (tareaNube) {
      Sync.asignarTarea(tareaPendienteAsignar, {
          nivel: tareaNube.nivel,
          modulo: tareaNube.moduloId,
          titulo: tareaNube.titulo,
          fechaLimite: fechaLimite,
          duracion: duracion,
          docente: userData.codigo || 'admin'
      });
  }

  const tarea = TAREAS_PREDEFINIDAS.find(t => t.id === tareaPendienteAsignar);
  const msg = document.createElement('div');
  msg.style.cssText = 'position:fixed;top:80px;right:20px;background:#10b981;color:white;padding:1rem 1.5rem;border-radius:8px;font-weight:600;z-index:999999;box-shadow:0 4px 12px rgba(0,0,0,0.15);animation:fadeIn 0.3s;';
  msg.textContent = '✅ Tarea "' + (tarea ? tarea.titulo : '') + '" asignada correctamente';
  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), 3000);

  cerrarModalAsignar();
  mostrarTareasPredefinidas();
};

let tareaPendienteDesasignar = null;

window.desasignarTareaDocente = function(tareaId) {
  const tarea = TAREAS_PREDEFINIDAS.find(t => t.id === tareaId);
  if (!tarea) return;

  tareaPendienteDesasignar = tareaId;
  const modalNombre = document.getElementById('modalDesasignarNombre');
  if (modalNombre) modalNombre.textContent = tarea.titulo;
  const modal = document.getElementById('modalDesasignarTarea');
  if (modal) modal.classList.add('open');
};

window.cerrarModalDesasignar = function() {
  const modal = document.getElementById('modalDesasignarTarea');
  if (modal) modal.classList.remove('open');
  tareaPendienteDesasignar = null;
};

window.confirmarDesasignacion = function() {
  if (!tareaPendienteDesasignar) return;

  const tareasAsignadas = obtenerTareasAsignadas();
  delete tareasAsignadas[tareaPendienteDesasignar];
  localStorage.setItem('tareas_asignadas', JSON.stringify(tareasAsignadas));

  const tarea = TAREAS_PREDEFINIDAS.find(t => t.id === tareaPendienteDesasignar);

  const msg = document.createElement('div');
  msg.style.cssText = 'position:fixed;top:80px;right:20px;background:#f59e0b;color:white;padding:1rem 1.5rem;border-radius:8px;font-weight:600;z-index:999999;box-shadow:0 4px 12px rgba(0,0,0,0.15);animation:fadeIn 0.3s;';
  msg.textContent = '↩️ Tarea "' + (tarea ? tarea.titulo : '') + '" retirada. El estudiante ya no la ve.';
  document.body.appendChild(msg);
  setTimeout(() => msg.remove(), 3000);

  const tareaRetirada = TAREAS_PREDEFINIDAS.find(t => t.id === tareaPendienteDesasignar);
  if (tareaRetirada) {
      Sync.desasignarTarea(tareaRetirada.id, {
          nivel: tareaRetirada.nivel,
          modulo: tareaRetirada.moduloId,
          titulo: tareaRetirada.titulo,
          docente: userData.codigo || 'admin'
      });
  }

  cerrarModalDesasignar();
  mostrarTareasPredefinidas();
};

window.verDetalleTarea = function(tareaId) {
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
    const indicaciones = tarea.indicaciones.map((ind, i) => `<li style="margin-bottom:0.4rem;">${ind}</li>`).join('');
    const html = `
        <div id="rubricaModal" style="position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(15,23,42,0.85); display:flex; align-items:center; justify-content:center; z-index:99999; padding:1rem;">
            <div style="background:white; border-radius:16px; max-width:820px; width:100%; max-height:90vh; overflow-y:auto; padding:2rem; box-shadow:0 25px 80px rgba(0,0,0,0.5); position:relative;">
                <button onclick="document.getElementById('rubricaModal').remove()" style="position:absolute; top:1rem; right:1rem; background:#ef4444; color:white; border:none; padding:0.5rem 1rem; border-radius:8px; cursor:pointer; font-weight:700;">✕ Cerrar</button>
                <h2 style="color:#1e40af; margin-bottom:0.5rem; padding-right:90px;">📝 ${tarea.titulo}</h2>
                <p style="color:#64748b; font-size:0.9rem; margin-bottom:1rem;"><strong>Módulo:</strong> ${tarea.moduloNombre} · <strong>Tema:</strong> ${tarea.temaTitulo}</p>
                <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:8px; padding:1rem; margin-bottom:1rem;">
                    <p style="margin:0; color:#1e40af; font-size:0.9rem;"><strong>🎯 Objetivo:</strong> ${tarea.objetivo}</p>
                </div>
                <div style="margin-bottom:1rem;">
                    <h3 style="color:#1e293b; margin-bottom:0.5rem;">📋 Indicaciones:</h3>
                    <ol style="padding-left:1.5rem; color:#475569; font-size:0.85rem;">${indicaciones}</ol>
                </div>
                <h3 style="color:#1e293b; margin-bottom:0.5rem;">📊 Rúbrica de Evaluación:</h3>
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
                    <strong>📄 Formato:</strong> ${tarea.formatoEntrega} · <strong>⏱️ Duración:</strong> ${tarea.duracion}
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
};

window.mostrarFormularioTarea = function() {
    const container = document.getElementById('tareas-doc-container');
    if (container) container.innerHTML = '';
    const form = document.getElementById('formulario-tarea');
    if (form) form.style.display = 'block';
};

window.cancelarFormularioTarea = function() {
    const form = document.getElementById('formulario-tarea');
    if (form) form.style.display = 'none';
    mostrarTareasPredefinidas();
};

window.guardarTareaPersonalizada = function() {
    const titulo = document.getElementById('tarea-titulo').value.trim();
    const objetivo = document.getElementById('tarea-objetivo').value.trim();
    const indicaciones = document.getElementById('tarea-indicaciones').value.trim().split('\n').filter(i => i.trim());
    const formato = document.getElementById('tarea-formato').value;
    const puntos = parseInt(document.getElementById('tarea-puntos').value);
    const rubricaTexto = document.getElementById('tarea-rubrica').value.trim();

    if (!titulo || !objetivo || indicaciones.length === 0) {
        alert('⚠️ Completa título, objetivo e indicaciones');
        return;
    }

    const criterios = rubricaTexto.split('\n').filter(l => l.trim()).map(linea => {
        const partes = linea.split('|').map(p => p.trim());
        return { nombre: partes[0] || 'Criterio', puntos: parseInt(partes[1]) || 1, descripcion: partes[2] || '' };
    });

    const nuevaTarea = crearTareaPersonalizada({
        moduloId: 'gen-001',
        moduloNombre: 'Tarea Personalizada',
        nivel: currentDocenteLevel,
        trimestre: 1,
        unidad: 1,
        temaId: 'personalizada',
        temaTitulo: 'Tema personalizado',
        titulo: titulo,
        objetivo: objetivo,
        indicaciones: indicaciones,
        rubrica: { criterios: criterios, puntajeTotal: puntos },
        formatoEntrega: formato,
        duracion: 'proxima_clase',
        puntos: puntos
    });

    alert('✅ Tarea personalizada creada: ' + nuevaTarea.id);
    cancelarFormularioTarea();
};

// ============================================================
// 🔐 SESIÓN
// ============================================================
window.cerrarSesion = function() {
    localStorage.removeItem(CONFIG.STORAGE_KEYS.ROL_ACTUAL);
    localStorage.removeItem(CONFIG.STORAGE_KEYS.USUARIO_ACTUAL);
    window.location.href = 'index.html';
};

// ============================================================
// 👥 GESTIÓN DE ESTUDIANTES
// ============================================================
window.cargarEstudiantes = async function() {
  const tbody = document.getElementById('tbody-estudiantes');
  const mensaje = document.getElementById('mensaje-gestion');
  if (mensaje) mensaje.style.display = 'none';
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="7" style="padding: 1rem; text-align: center; color: #64748b;">Cargando estudiantes...</td></tr>';

  try {
    const res = await fetch(SYNC_URL + '?action=estudiantes', { redirect: 'follow' });
    const data = await res.json();

    if (!data.success) {
      tbody.innerHTML = '<tr><td colspan="7" style="padding: 1rem; text-align: center; color: #ef4444;">❌ Error del servidor: ' + (data.error || 'respuesta inválida') + '</td></tr>';
      return;
    }

    if (data.estudiantes && data.estudiantes.length > 0) {
      let html = '';
      data.estudiantes.forEach((est) => {
        const cedula = String(est.cedula || '').replace("'", "").trim();
        const nivel = est.nivel || '-';
        html += `
          <tr style="border-bottom: 1px solid #e2e8f0;">
            <td style="padding: 0.5rem;">${cedula}</td>
            <td style="padding: 0.5rem;">${est.apellidos || '-'}</td>
            <td style="padding: 0.5rem;">${est.nombres || '-'}</td>
            <td style="padding: 0.5rem;">${est.sexo || '-'}</td>
            <td style="padding: 0.5rem;">${est.email || '-'}</td>
            <td style="padding: 0.5rem;"><span class="badge ${nivel === '1ero' ? 'badge-primary' : nivel === '2do' ? 'badge-warning' : 'badge-success'}" style="font-size: 0.7rem;">${nivel}</span></td>
            <td style="padding: 0.5rem; text-align: center;">
              <button class="btn" style="background: #ef4444; color: white; padding: 0.3rem 0.6rem; font-size: 0.75rem;"
                onclick="eliminarEstudiante('${cedula}', '${est.apellidos || ''} ${est.nombres || ''}')">🗑️ Eliminar</button>
            </td>
          </tr>
        `;
      });
      tbody.innerHTML = html;
    } else {
      tbody.innerHTML = '<tr><td colspan="7" style="padding: 1rem; text-align: center; color: #64748b;">No hay estudiantes registrados (la hoja RegistroEstudiantes está vacía)</td></tr>';
    }
  } catch (e) {
    tbody.innerHTML = '<tr><td colspan="7" style="padding: 1rem; text-align: center; color: #ef4444;">Error de conexión: ' + e.message + '</td></tr>';
  }
};

let estudiantePendienteEliminar = null;

window.eliminarEstudiante = function(cedula, nombreCompleto) {
  estudiantePendienteEliminar = { cedula, nombreCompleto };
  const cedulaEl = document.getElementById('modalEliminarCedula');
  const nombreEl = document.getElementById('modalEliminarNombre');
  if (cedulaEl) cedulaEl.textContent = cedula;
  if (nombreEl) nombreEl.textContent = nombreCompleto;
  const modal = document.getElementById('modalEliminarEstudiante');
  if (modal) modal.classList.add('open');
};

window.cerrarModalEliminar = function() {
  const modal = document.getElementById('modalEliminarEstudiante');
  if (modal) modal.classList.remove('open');
  estudiantePendienteEliminar = null;
};

window.confirmarEliminacion = async function() {
  if (!estudiantePendienteEliminar) return;
  const { cedula, nombreCompleto } = estudiantePendienteEliminar;
  cerrarModalEliminar();

  const mensaje = document.getElementById('mensaje-gestion');
  if (mensaje) {
    mensaje.style.display = 'block';
    mensaje.style.background = '#fef3c7';
    mensaje.style.color = '#92400e';
    mensaje.textContent = '⏳ Eliminando registro...';
  }

  try {
    const res = await Sync.eliminarEstudiante(cedula);
    if (res && res.success) {
      if (mensaje) {
        mensaje.style.background = '#d1fae5';
        mensaje.style.color = '#065f46';
        mensaje.textContent = `✅ Estudiante ${nombreCompleto} eliminado correctamente.`;
      }
      setTimeout(cargarEstudiantes, 1000);
    } else {
      if (mensaje) {
        mensaje.style.background = '#fee2e2';
        mensaje.style.color = '#991b1b';
        mensaje.textContent = '❌ Error: ' + (res?.error || 'No se pudo eliminar');
      }
    }
  } catch (e) {
    if (mensaje) {
      mensaje.style.background = '#fee2e2';
      mensaje.style.color = '#991b1b';
      mensaje.textContent = '❌ Error de conexión: ' + e.message;
    }
  }
};

// ============================================================
// 🚀 INICIALIZACIÓN
// ============================================================
const nivelSelectDoc = document.getElementById('nivel-select-doc');
if (nivelSelectDoc) nivelSelectDoc.value = currentDocenteLevel;
const nivelInfoDoc = document.getElementById('nivel-info-doc');
if (nivelInfoDoc) nivelInfoDoc.textContent = 'Gestionando ' + etiquetaNivel(currentDocenteLevel);
const modulosNivelLabel = document.getElementById('modulos-nivel-label');
if (modulosNivelLabel) modulosNivelLabel.textContent = 'En ' + etiquetaNivel(currentDocenteLevel);

generarSidebarDocente();
renderizarGestionPorTema();
renderizarGestionTrimestres();
actualizarContadores();

// ============================================================
// ☁️ SINCRONIZACIÓN INICIAL
// ============================================================
(async function() {
    try {
        const temasNube = await Sync.leerTemas();
        if (temasNube && Object.keys(temasNube).length > 0) {
            console.log('☁️ Nube conectada. Temas en nube:', Object.keys(temasNube).length);
        }
    } catch (e) {
        console.warn('☁️ No se pudo conectar a la nube al iniciar:', e);
    }
})();