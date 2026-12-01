/**
 * MOTOR DE EVALUACIÓN (QUIZ ENGINE) - VERSIÓN CORREGIDA
 * Compatible con la estructura real de config.js
 */

import { CONFIG } from '../config.js';

export class QuizEngine {
  /**
   * @param {Object} bancoPreguntas - Objeto con propiedad .preguntas (array)
   * @param {string} tipoQuiz - 'tema' (mini quiz) o 'unidad' (quiz general)
   */
  constructor(bancoPreguntas, tipoQuiz = 'tema') {
    // Normalizar entrada
    this.bancoOriginal = Array.isArray(bancoPreguntas) 
      ? bancoPreguntas 
      : (bancoPreguntas?.preguntas || []);
      
    this.tipoQuiz = tipoQuiz; 
    
    // ✅ CORRECCIÓN: Usar las claves REALES de config.js
    this.totalPreguntas = tipoQuiz === 'unidad' 
      ? CONFIG.EVALUACIONES.PREGUNTAS_UNIDAD_QUIZ   // 10
      : CONFIG.EVALUACIONES.PREGUNTAS_MINI_QUIZ;     // 5
      
    this.tiempoPorPregunta = CONFIG.EVALUACIONES.TIEMPO_POR_PREGUNTA_SEGUNDOS; // 110
    this.puntosPorPregunta = CONFIG.EVALUACIONES.PUNTOS_POR_PREGUNTA; // 1
    
    // Estado interno
    this.preguntasSeleccionadas = [];
    this.indiceActual = 0;
    this.respuestasUsuario = [];
    this.timer = null;
    this.tiempoRestante = this.tiempoPorPregunta;
    this.inicioQuiz = null;
  }

  /**
   * Inicia el quiz seleccionando preguntas al azar
   */
  iniciar() {
    try {
      if (this.bancoOriginal.length < this.totalPreguntas) {
        throw new Error(`El banco solo tiene ${this.bancoOriginal.length} preguntas. Se necesitan ${this.totalPreguntas}.`);
      }

      // Mezclar banco y seleccionar N preguntas únicas
      const bancoMezclado = [...this.bancoOriginal].sort(() => Math.random() - 0.5);
      this.preguntasSeleccionadas = bancoMezclado.slice(0, this.totalPreguntas);

      // Resetear estado
      this.indiceActual = 0;
      this.respuestasUsuario = [];
      this.inicioQuiz = Date.now();
      this.tiempoRestante = this.tiempoPorPregunta;

      console.log(`✅ Quiz iniciado: ${this.tipoQuiz.toUpperCase()} | ${this.totalPreguntas} preguntas`);
      return true;
    } catch (error) {
      console.error('❌ Error al iniciar quiz:', error);
      alert('Error crítico al cargar la evaluación: ' + error.message);
      return false;
    }
  }

  /**
   * Obtiene los datos de la pregunta actual
   */
  obtenerPreguntaActual() {
    if (this.indiceActual >= this.preguntasSeleccionadas.length) return null;
    
    const pregunta = this.preguntasSeleccionadas[this.indiceActual];
    return {
      ...pregunta,
      numero: this.indiceActual + 1,
      total: this.totalPreguntas,
      tiempoRestante: this.tiempoRestante
    };
  }

  /**
   * Inicia o reinicia el temporizador
   */
  iniciarTemporizador(onTimeUp) {
    clearInterval(this.timer);
    this.tiempoRestante = this.tiempoPorPregunta;
    
    this.timer = setInterval(() => {
      this.tiempoRestante--;
      
      if (typeof window.actualizarTimerUI === 'function') {
        window.actualizarTimerUI(this.tiempoRestante);
      }

      if (this.tiempoRestante <= 0) {
        clearInterval(this.timer);
        onTimeUp();
      }
    }, 1000);
  }

  /**
   * Registra la respuesta del usuario y avanza
   */
  registrarRespuesta(indiceRespuesta) {
    const preguntaActual = this.preguntasSeleccionadas[this.indiceActual];
    const esCorrecta = indiceRespuesta === preguntaActual.respuestaCorrecta;
    
    this.respuestasUsuario.push({
      preguntaId: preguntaActual.id,
      respuestaUsuario: indiceRespuesta,
      respuestaCorrecta: preguntaActual.respuestaCorrecta,
      esCorrecta: esCorrecta,
      tiempoUsado: this.tiempoPorPregunta - this.tiempoRestante,
      explicacion: preguntaActual.explicacion || ''
    });

    this.indiceActual++;
    return this.indiceActual < this.totalPreguntas;
  }

  /**
   * Finaliza el quiz, calcula nota y guarda resultados
   */
  finalizar() {
    clearInterval(this.timer);
    
    const aciertos = this.respuestasUsuario.filter(r => r.esCorrecta).length;
    const puntajeObtenido = aciertos * this.puntosPorPregunta;
    const puntajeMaximo = this.totalPreguntas * this.puntosPorPregunta;
    const porcentaje = (aciertos / this.totalPreguntas) * 100;
    
    // ✅ CORRECCIÓN: Usar la clave real de config.js
    const minimoAprobacion = CONFIG.EVALUACIONES.MINIMO_APROBACION; // 7
    const aprobado = porcentaje >= (minimoAprobacion * 10); // 70%
    
    const resultado = {
      id: Date.now().toString(),
      moduloId: this.bancoOriginal.moduloId || 'desconocido',
      nivel: this.bancoOriginal.nivel || 'desconocido',
      trimestre: this.bancoOriginal.trimestre || 0,
      temaRelacionado: this.bancoOriginal.temaRelacionado || 'quiz-unidad',
      tipo: this.tipoQuiz,
      fecha: new Date().toISOString(),
      estudianteId: localStorage.getItem(CONFIG.STORAGE_KEYS.USUARIO_ACTUAL) || 'anonimo',
      puntaje: puntajeObtenido,
      puntajeMaximo: puntajeMaximo,
      porcentaje: parseFloat(porcentaje.toFixed(1)),
      aprobado: aprobado,
      respuestas: this.respuestasUsuario,
      tiempoTotalSegundos: Math.floor((Date.now() - this.inicioQuiz) / 1000)
    };

    this.guardarResultado(resultado);
    
    console.log(`🏁 Quiz finalizado. Nota: ${puntajeObtenido}/${puntajeMaximo} (${porcentaje.toFixed(1)}%)`);
    return resultado;
  }

  /**
   * Guarda el resultado en LocalStorage
   */
  guardarResultado(resultado) {
    try {
      const key = CONFIG.STORAGE_KEYS.RESULTADOS_QUIZZES;
      const historial = JSON.parse(localStorage.getItem(key) || '[]');
      historial.push(resultado);
      localStorage.setItem(key, JSON.stringify(historial));
    } catch (e) {
      console.warn('⚠️ No se pudo guardar el resultado:', e);
    }
  }

  /**
   * Detiene el timer manualmente
   */
  detener() {
    clearInterval(this.timer);
  }
}

// Exportar para uso global
window.QuizEngine = QuizEngine;