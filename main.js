/**
 * MAIN.JS - ORQUESTADOR PRINCIPAL DE LA PLATAFORMA
 * Gestiona inicialización, validación de sesión y carga dinámica de módulos.
 */

import { CONFIG } from './config.js';

class AppInitializer {
  constructor() {
    this.currentUser = null;
    this.currentRole = null;
    this.activeModules = [];
    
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
        console.log(`✅ Plataforma lista. Rol: ${this.currentRole.toUpperCase()}`);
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
   */
  loadSession() {
    const role = localStorage.getItem(CONFIG.STORAGE_KEYS.ROL_ACTUAL);
    const userRaw = localStorage.getItem(CONFIG.STORAGE_KEYS.USUARIO_ACTUAL);
    
    if (role && Object.values(CONFIG.ROLES).includes(role)) {
      this.currentRole = role;
      try {
        this.currentUser = JSON.parse(userRaw || '{}');
      } catch (e) {
        console.warn('⚠️ Datos de usuario corruptos, reiniciando sesión');
        this.clearSession();
      }
    }
  }

  /**
   * Limpia toda la sesión activa
   */
  clearSession() {
    localStorage.removeItem(CONFIG.STORAGE_KEYS.ROL_ACTUAL);
    localStorage.removeItem(CONFIG.STORAGE_KEYS.USUARIO_ACTUAL);
    this.currentRole = null;
    this.currentUser = null;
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
   */
  async loadActiveModules() {
    const allModules = [
      ...CONFIG.MODULOS_GENERICOS, 
      ...CONFIG.MODULOS_ESPECIALIZACION
    ];

    // Filtrar módulos por nivel del estudiante (si aplica)
    // Nota: En esta fase inicial mostramos todos, luego filtraremos por año
    this.activeModules = allModules.filter(mod => {
      // Si el estudiante tiene un nivel definido, filtrar
      if (this.currentUser?.nivel) {
        return mod.niveles.includes(this.currentUser.nivel);
      }
      return true; // Mostrar todos si no hay nivel definido (modo desarrollo)
    });

    // Verificar qué temas están activados por el docente
    const temasActivosDocente = JSON.parse(
      localStorage.getItem(CONFIG.STORAGE_KEYS.TEMAS_ACTIVOS_DOCENTE) || '{}'
    );

    // Exponer datos globales para uso en otras vistas
    window.PLATFORM_STATE = {
      currentUser: this.currentUser,
      currentRole: this.currentRole,
      activeModules: this.activeModules,
      temasActivos: temasActivosDocente,
      config: CONFIG
    };

    console.log(`📦 Módulos cargados: ${this.activeModules.length}`);
  }

  /**
   * Utilidad: Obtener ruta completa de un recurso
   * @param {string} moduloId 
   * @param {string} tipo - 'contenido' | 'evaluacion' | 'simulador'
   * @param {string} nivel 
   * @param {number} trimestre 
   */
  static getResourcePath(moduloId, tipo, nivel, trimestre) {
    const mod = [...CONFIG.MODULOS_GENERICOS, ...CONFIG.MODULOS_ESPECIALIZACION]
      .find(m => m.id === moduloId);
    
    if (!mod) throw new Error(`Módulo ${moduloId} no encontrado`);

    switch(tipo) {
      case 'contenido':
        return `${mod.rutaContenido}${nivel}-bti.js`;
      case 'evaluacion':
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