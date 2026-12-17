/**
 * MAIN.JS - ORQUESTADOR PRINCIPAL DE LA PLATAFORMA
 * Gestiona inicialización, validación de sesión y carga dinámica de módulos.
 *
 * 🔒 v2 — Bloqueo por nivel del estudiante:
 *   - El estudiante queda FIJADO a su nivel (no puede cambiarlo).
 *   - El selector "Nivel:" se oculta para estudiantes.
 *   - Los módulos se filtran con la matriz MINEDUC (incluye Robótica).
 *   - getResourcePath() soporta el nuevo formato de Robótica.
 */

import { CONFIG } from './config.js';

// 🔒 Importar helpers de bloqueo (definidos en datos-niveles-mined...js)
// Estos helpers se exponen globalmente con window.* al cargar ese archivo.
// Si tu HTML los carga como <script type="module">, usa import en su lugar.
const {
  modulosParaNivel,
  normalizarNivel,
  catalogoNiveles
} = window; // Se asignan globalmente en datos-niveles-mined...js

class AppInitializer {
  constructor() {
    this.currentUser = null;
    this.currentRole = null;
    this.activeModules = [];
    this.nivelEstudiante = null; // 🔒 ID canónico del nivel (ej. 'bas-02', 'bgu-01')
    
    // Inicializar al cargar el DOM
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.init());
    } else {
      this.init();
    }
  }

  /**
   * Punto de entrada principal
   */
  async init() {
    try {
      console.log(`🚀 Iniciando ${CONFIG.APP_NAME} v${CONFIG.VERSION}...`);
      
      // 1. Validar y cargar sesión
      this.loadSession();
      
      // 2. Configurar listeners globales
      this.setupGlobalListeners();
      
      // 3. Cargar módulos según rol activo
      if (this.currentRole) {
        await this.loadActiveModules();
        console.log(`✅ Plataforma lista. Rol: ${this.currentRole.toUpperCase()} | Nivel: ${this.nivelEstudiante || 'N/A'}`);
        
        // 🔒 Aplicar bloqueo UI si es estudiante
        if (this.isStudent()) {
          this.applyUIBlockForStudent();
        }
      } else {
        console.log('ℹ️ Sin sesión activa. Redirigiendo a login...');
        // Solo redirigir si NO estamos en index.html
        if (!window.location.pathname.includes('index.html')) {
          window.location.href = 'index.html';
        }
      }
      
    } catch (error) {
      console.error('❌ Error crítico al iniciar la plataforma:', error);
      alert('Ocurrió un error al cargar la plataforma. Por favor recarga la página.');
    }
  }

  /**
   * Carga y valida la sesión desde LocalStorage
   * 🔒 MODIFICADO: normaliza el nivel del estudiante a ID canónico
   */
  loadSession() {
    const role = localStorage.getItem(CONFIG.STORAGE_KEYS.ROL_ACTUAL);
    const userRaw = localStorage.getItem(CONFIG.STORAGE_KEYS.USUARIO_ACTUAL);
    
    if (role && Object.values(CONFIG.ROLES).includes(role)) {
      this.currentRole = role;
      try {
        this.currentUser = JSON.parse(userRaw || '{}');
        
        // 🔒 Normalizar nivel del estudiante (si existe)
        // El perfil puede tener: nivel: '2do', '2do EGB', 'bas-02', etc.
        if (this.currentUser.nivel) {
          this.nivelEstudiante = normalizarNivel(this.currentUser.nivel);
          if (!this.nivelEstudiante) {
            console.warn(`⚠️ Nivel no reconocido: "${this.currentUser.nivel}". Se mostrarán todos los módulos.`);
          }
          // Guardar el nivel normalizado en el perfil para uso en sync.js
          this.currentUser.nivel = this.nivelEstudiante;
          localStorage.setItem(CONFIG.STORAGE_KEYS.USUARIO_ACTUAL, JSON.stringify(this.currentUser));
          // También exponerlo para sync.js (que lo lee como 'perfil_estudiante')
          localStorage.setItem('perfil_estudiante', JSON.stringify(this.currentUser));
        }
        
      } catch (e) {
        console.warn('⚠️ Datos de usuario corruptos, reiniciando sesión');
        this.clearSession();
      }
    }
  }

  /**
   * Limpia toda la sesión activa
   * 🔒 MODIFICADO: también limpia el perfil de estudiante
   */
  clearSession() {
    localStorage.removeItem(CONFIG.STORAGE_KEYS.ROL_ACTUAL);
    localStorage.removeItem(CONFIG.STORAGE_KEYS.USUARIO_ACTUAL);
    localStorage.removeItem('perfil_estudiante'); // 🔒
    this.currentRole = null;
    this.currentUser = null;
    this.nivelEstudiante = null;
  }

  /**
   * 🔒 Verifica si el usuario actual es un estudiante (no docente/admin)
   */
  isStudent() {
    return this.currentRole === CONFIG.ROLES.ESTUDIANTE || 
           this.currentRole === 'estudiante';
  }

  /**
   * 🔒 Verifica si el usuario puede cambiar de nivel (solo docentes)
   */
  canChangeLevel() {
    return !this.isStudent() && this.nivelEstudiante === null;
  }

  /**
   * 🔒 Aplica el bloqueo UI para estudiantes:
   *   - Oculta el selector de nivel
   *   - Fija el label "Nivel: X" sin dropdown
   *   - Deshabilita cualquier botón de cambio de nivel
   */
  applyUIBlockForStudent() {
    // 1. Ocultar el selector de nivel (el <select> que usa el docente)
    const selectorNivel = document.getElementById('selector-nivel') || 
                          document.querySelector('[data-role="nivel-selector"]');
    if (selectorNivel) {
      selectorNivel.style.display = 'none';
      selectorNivel.disabled = true;
    }

    // 2. Mostrar un label fijo con el nivel del estudiante
    const labelNivel = document.getElementById('label-nivel-fijo') || 
                       document.querySelector('[data-role="nivel-label"]');
    if (labelNivel && this.nivelEstudiante) {
      const info = catalogoNiveles[this.nivelEstudiante];
      labelNivel.textContent = info ? info.etiqueta : this.nivelEstudiante;
      labelNivel.style.display = 'inline-block';
    }

    // 3. Deshabilitar cualquier botón de cambio de nivel
    document.querySelectorAll('[data-action="cambiar-nivel"]').forEach(btn => {
      btn.disabled = true;
      btn.style.opacity = '0.3';
      btn.title = 'No disponible para estudiantes';
    });

    console.log(`🔒 UI bloqueada para estudiante de nivel: ${this.nivelEstudiante}`);
  }

  /**
   * Configura eventos globales (teclado, resize, etc.)
   */
  setupGlobalListeners() {
    // Prevenir pérdida de datos accidental al cerrar pestaña durante quiz
    window.addEventListener('beforeunload', (e) => {
      const activeQuiz = document.querySelector('.quiz-container:not(.hidden)');
      if (activeQuiz) {
        e.preventDefault();
        e.returnValue = '';
      }
    });

    // Manejo global de errores no capturados
    window.onerror = (msg, url, lineNo, columnNo, error) => {
      console.error(`🔥 Error Global: ${msg} en línea ${lineNo}`);
      return false;
    };
  }

  /**
   * Carga los módulos activos según configuración del docente y nivel del estudiante
   * 🔒 MODIFICADO: usa modulosParaNivel() para filtrar correctamente
   */
  async loadActiveModules() {
    // 🔒 Si es estudiante y tiene nivel definido, filtrar con la matriz MINEDUC
    if (this.isStudent() && this.nivelEstudiante) {
      // modulosParaNivel() devuelve los IDs de módulos disponibles para ese nivel
      const idsDisponibles = modulosParaNivel(this.nivelEstudiante);
      
      // Construir la lista de módulos activos desde CONFIG
      const allModules = [
        ...CONFIG.MODULOS_GENERICOS, 
        ...CONFIG.MODULOS_ESPECIALIZACION
      ];
      
      this.activeModules = allModules.filter(mod => idsDisponibles.includes(mod.id));
      
      console.log(`🔒 Estudiante de ${this.nivelEstudiante}: ${this.activeModules.length} módulos disponibles`);
    } else {
      // Docente o estudiante sin nivel → mostrar todos (modo desarrollo)
      this.activeModules = [
        ...CONFIG.MODULOS_GENERICOS, 
        ...CONFIG.MODULOS_ESPECIALIZACION
      ];
      console.log(`📦 Modo docente/desarrollo: ${this.activeModules.length} módulos cargados`);
    }

    // Verificar qué temas están activados por el docente
    const temasActivosDocente = JSON.parse(
      localStorage.getItem(CONFIG.STORAGE_KEYS.TEMAS_ACTIVOS_DOCENTE) || '{}'
    );

    // Exponer datos globales para uso en otras vistas
    window.PLATFORM_STATE = {
      currentUser: this.currentUser,
      currentRole: this.currentRole,
      activeModules: this.activeModules,
      nivelEstudiante: this.nivelEstudiante, // 🔒 Nuevo
      temasActivos: temasActivosDocente,
      config: CONFIG
    };

    console.log(`📦 Módulos cargados: ${this.activeModules.length}`);
  }

  /**
   * Utilidad: Obtener ruta completa de un recurso
   * 🔧 FIX: soporta el nuevo formato de Robótica (IDs canónicos)
   * @param {string} moduloId 
   * @param {string} tipo - 'contenido' | 'evaluacion' | 'simulador'
   * @param {string} nivel - ID canónico (ej. 'bgu-01', 'bas-02') o legacy ('1ero')
   * @param {number} trimestre 
   */
  static getResourcePath(moduloId, tipo, nivel, trimestre) {
    const mod = [...CONFIG.MODULOS_GENERICOS, ...CONFIG.MODULOS_ESPECIALIZACION]
      .find(m => m.id === moduloId);
    
    if (!mod) throw new Error(`Módulo ${moduloId} no encontrado`);

    // 🔧 Detectar si es Robótica (usa formato diferente)
    const esRobotica = moduloId === 'robotica';
    
    switch(tipo) {
      case 'contenido':
        if (esRobotica) {
          // Robótica: data/contenido/robotica/bas-02.js, bgu-01.js, etc.
          return `${mod.rutaContenido}${nivel}.js`;
        }
        // Legacy: data/contenido/gen-001/1ero-bti.js
        return `${mod.rutaContenido}${nivel}-bti.js`;
        
      case 'evaluacion':
        if (esRobotica) {
          return `${mod.rutaEvaluaciones}${nivel}-trimestre-${trimestre}.js`;
        }
        return `${mod.rutaEvaluaciones}${nivel}-trimestre-${trimestre}.js`;
        
      case 'simulador':
        return mod.rutaSimuladores || null;
        
      default:
        throw new Error(`Tipo de recurso desconocido: ${tipo}`);
    }
  }

  /**
   * Utilidad: Formatear fecha para display
   */
  static formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('es-EC', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  /**
   * Utilidad: Calcular porcentaje de progreso
   */
  static calculateProgress(completado, total) {
    if (total === 0) return 0;
    return Math.round((completado / total) * 100);
  }
}

// Exportar clase e instancia global
export default AppInitializer;
window.App = new AppInitializer();