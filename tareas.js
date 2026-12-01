/**
 * ============================================================
 * 📝 BASE DE DATOS DE TAREAS PRE-CARGADAS
 * ============================================================
 */

// ============================================================
// 📘 MÓDULO: gen-001 (Fundamentos de las TIC) - 1ero BTI
// ============================================================
export const TAREAS_PREDEFINIDAS = [
  {
    id: 'gen-001-1ero-t1-tema1',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-001-t1-t1', temaTitulo: 'Evolución Histórica de las TIC y Generaciones de Computadoras',
    titulo: 'Línea de tiempo: generaciones de computadoras',
    objetivo: 'Identificar las 5 generaciones de computadoras y sus características tecnológicas fundamentales.',
    indicaciones: [
      'Investiga las 5 generaciones de computadoras en fuentes confiables.',
      'Elabora una línea de tiempo en tu cuaderno con fechas, inventos y características de cada generación.',
      'Incluye al menos 3 inventos o avances tecnológicos por generación.',
      'Usa colores diferentes para cada generación y agrega dibujos o recortes.',
      'Escribe una conclusión personal sobre cómo ha evolucionado la tecnología.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Contenido histórico', puntos: 3, descripcion: 'Incluye las 5 generaciones con datos correctos y completos' },
        { nombre: 'Organización visual', puntos: 2, descripcion: 'Línea de tiempo clara, secuencial y bien estructurada' },
        { nombre: 'Creatividad y presentación', puntos: 2, descripcion: 'Uso de colores, dibujos y limpieza en el trabajo' },
        { nombre: 'Conclusión personal', puntos: 2, descripcion: 'Reflexión coherente sobre la evolución tecnológica' },
        { nombre: 'Puntualidad', puntos: 1, descripcion: 'Entrega en la fecha indicada' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (hoja completa, trabajo a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-1ero-t1-tema2',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-001-t1-t2', temaTitulo: 'Conceptos Básicos de Hardware y Software',
    titulo: 'Inventario y clasificación de mi entorno digital',
    objetivo: 'Diferenciar entre hardware y software identificando componentes reales de su entorno.',
    indicaciones: [
      'Lista 10 componentes de hardware que encuentres en tu casa o institución.',
      'Lista 10 programas de software que uses diariamente.',
      'Clasifica el software en: Sistema, Aplicación y Utilitario.',
      'Explica la función de 3 componentes de hardware de tu lista.',
      'Dibuja un esquema mostrando cómo el software y el hardware interactúan.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Identificación de hardware', puntos: 3, descripcion: '10 componentes reales listados correctamente' },
        { nombre: 'Identificación de software', puntos: 3, descripcion: '10 programas clasificados en sus 3 tipos' },
        { nombre: 'Esquema de interacción', puntos: 2, descripcion: 'Dibujo claro que muestra la relación HW-SW' },
        { nombre: 'Funciones explicadas', puntos: 1, descripcion: '3 funciones de hardware descritas con sus palabras' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden, limpieza y ortografía' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas mínimo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-1ero-t1-tema3',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-001-t1-t3', temaTitulo: 'Componentes Internos de una Computadora',
    titulo: 'Diseño de mi PC ideal',
    objetivo: 'Conocer la función de los componentes internos (CPU, RAM, Disco, Placa madre) y su importancia.',
    indicaciones: [
      'Diseña en una hoja la configuración de una computadora ideal para un estudiante.',
      'Dibuja la placa madre y ubica: CPU, RAM, Disco Duro, Fuente de poder.',
      'Escribe al lado de cada componente su función principal.',
      'Justifica por qué elegiste esas características (ej: 8GB RAM para multitarea).',
      'Investiga y escribe el precio aproximado de cada componente en el mercado actual.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Ubicación de componentes', puntos: 3, descripcion: 'CPU, RAM, Disco y Fuente ubicados correctamente en el dibujo' },
        { nombre: 'Funciones descritas', puntos: 3, descripcion: 'Explicación clara y correcta de cada componente' },
        { nombre: 'Justificación técnica', puntos: 2, descripcion: 'Razones válidas para la elección de los componentes' },
        { nombre: 'Presupuesto', puntos: 1, descripcion: 'Precios aproximados y realistas investigados' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Dibujo ordenado, a color y legible' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (diseño a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-1ero-t1-tema4',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-001-t1-t4', temaTitulo: 'Periféricos y Dispositivos de Entrada/Salida',
    titulo: 'Mapa de conexiones de una computadora',
    objetivo: 'Identificar puertos y clasificar periféricos según su función (entrada, salida, mixtos).',
    indicaciones: [
      'Dibuja la parte trasera de un CPU o laptop con sus puertos (USB, HDMI, VGA, Audio, Ethernet).',
      'Clasifica 5 periféricos de Entrada, 5 de Salida y 2 Mixtos (Entrada/Salida).',
      'Indica en qué puerto se conecta cada periférico de tu lista.',
      'Explica la diferencia entre un periférico de entrada y uno de salida.',
      'Agrega una nota sobre la evolución de los puertos (ej: de VGA a HDMI).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Mapa de puertos', puntos: 3, descripcion: 'Dibujo con al menos 5 puertos identificados correctamente' },
        { nombre: 'Clasificación de periféricos', puntos: 3, descripcion: '12 periféricos clasificados correctamente en E, S y E/S' },
        { nombre: 'Conexiones', puntos: 2, descripcion: 'Relación correcta entre periférico y tipo de puerto' },
        { nombre: 'Explicación teórica', puntos: 1, descripcion: 'Diferencia entre entrada y salida bien explicada' },
        { nombre: 'Nota de evolución', puntos: 1, descripcion: 'Comparación válida entre puertos antiguos y modernos' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (hoja completa)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-1ero-t1-tema5',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-001-t1-t5', temaTitulo: 'Sistemas Operativos Básicos',
    titulo: 'Comparativa de Sistemas Operativos',
    objetivo: 'Conocer las características de Windows, Linux, macOS y Android, y sus diferencias.',
    indicaciones: [
      'Elabora un cuadro comparativo entre Windows, Linux, macOS y Android.',
      'Compara: Interfaz, costo, compatibilidad de software y tipo de usuario.',
      'Escribe 2 ventajas y 2 desventajas de cada sistema operativo.',
      'Indica cuál usarías para: una oficina, un servidor web y un teléfono.',
      'Concluye cuál es el más usado en el mundo y por qué.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Cuadro comparativo', puntos: 3, descripcion: '4 SO comparados en al menos 4 criterios' },
        { nombre: 'Ventajas y desventajas', puntos: 3, descripcion: '8 puntos en total (2 por SO) bien fundamentados' },
        { nombre: 'Casos de uso', puntos: 2, descripcion: 'Asignación correcta de SO según el escenario' },
        { nombre: 'Conclusión', puntos: 1, descripcion: 'Opinión fundamentada sobre el SO más usado' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Cuadro ordenado, limpio y con buena ortografía' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (cuadro a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-1ero-t1-tema6',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-001-t1-t6', temaTitulo: 'Herramientas Ofimáticas',
    titulo: 'Creación de un documento y hoja de cálculo',
    objetivo: 'Aplicar conocimientos básicos de procesador de texto y hoja de cálculo.',
    indicaciones: [
      'Escribe un documento de 1 página sobre "La importancia de la tecnología" con: título centrado, subtítulos en negrita y texto justificado.',
      'Crea una hoja de cálculo con 5 productos, su precio unitario y cantidad.',
      'Aplica una fórmula para calcular el subtotal y el total general.',
      'Imprime o dibuja en tu cuaderno cómo se vería el resultado final.',
      'Escribe 3 atajos de teclado útiles para Word y 3 para Excel.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Formato de texto', puntos: 3, descripcion: 'Documento con título, subtítulos y justificación correctos' },
        { nombre: 'Fórmulas en hoja de cálculo', puntos: 4, descripcion: 'Subtotal y total calculados correctamente' },
        { nombre: 'Atajos de teclado', puntos: 2, descripcion: '6 atajos válidos (3 Word, 3 Excel)' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden, limpieza y ortografía en el documento' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas mínimo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-1ero-t1-tema7',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-001-t1-t7', temaTitulo: 'Internet y Navegación Web',
    titulo: 'Investigación guiada en la web',
    objetivo: 'Usar buscadores de manera eficiente y evaluar la confiabilidad de las fuentes.',
    indicaciones: [
      'Elige un tema de tu interés y realiza una investigación en internet.',
      'Usa al menos 3 palabras clave diferentes en el buscador.',
      'Selecciona 3 fuentes de información y evalúa si son confiables (autor, fecha, dominio).',
      'Escribe un resumen de 10 líneas con tus propias palabras.',
      'Cita las 3 fuentes en formato: Nombre de la página, URL y fecha de consulta.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Uso de palabras clave', puntos: 2, descripcion: '3 palabras clave relevantes listadas' },
        { nombre: 'Evaluación de fuentes', puntos: 3, descripcion: 'Análisis de confiabilidad de las 3 fuentes' },
        { nombre: 'Resumen propio', puntos: 3, descripcion: '10 líneas con ideas propias, sin copiar y pegar' },
        { nombre: 'Citas bibliográficas', puntos: 1, descripcion: '3 fuentes citadas con URL y fecha' },
        { nombre: 'Ortografía', puntos: 1, descripcion: 'Texto sin errores ortográficos' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-1ero-t1-tema8',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-001-t1-t8', temaTitulo: 'Seguridad Informática Básica',
    titulo: 'Auditoría de contraseñas y antivirus',
    objetivo: 'Aplicar buenas prácticas de seguridad digital para proteger la información.',
    indicaciones: [
      'Crea 3 ejemplos de contraseñas débiles y explica por qué son malas.',
      'Crea 3 ejemplos de contraseñas fuertes y explica cómo las mejoraste.',
      'Investiga 3 tipos de amenazas informáticas (virus, phishing, ransomware).',
      'Escribe 2 medidas de prevención para cada amenaza.',
      'Diseña un "Plan de respaldo" para tus archivos personales (qué, dónde y cuándo).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Contraseñas', puntos: 3, descripcion: '3 débiles y 3 fuertes con explicación válida' },
        { nombre: 'Amenazas informáticas', puntos: 3, descripcion: '3 amenazas descritas correctamente' },
        { nombre: 'Medidas de prevención', puntos: 2, descripcion: '6 medidas (2 por amenaza) aplicables' },
        { nombre: 'Plan de respaldo', puntos: 1, descripcion: 'Plan claro con qué, dónde y cuándo' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden y limpieza en el trabajo' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-1ero-t1-tema9',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-001-t1-t9', temaTitulo: 'Mantenimiento Preventivo Básico',
    titulo: 'Plan de mantenimiento preventivo',
    objetivo: 'Establecer rutinas de cuidado físico y lógico para alargar la vida útil de los equipos.',
    indicaciones: [
      'Elabora una lista de 5 tareas de mantenimiento físico (limpieza, ventilación, etc.).',
      'Elabora una lista de 5 tareas de mantenimiento lógico (actualizaciones, antivirus, etc.).',
      'Crea un cronograma semanal o mensual para realizar estas tareas.',
      'Explica por qué es importante el mantenimiento preventivo.',
      'Dibuja las herramientas necesarias para la limpieza física de una PC.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Mantenimiento físico', puntos: 3, descripcion: '5 tareas reales y aplicables listadas' },
        { nombre: 'Mantenimiento lógico', puntos: 3, descripcion: '5 tareas reales y aplicables listadas' },
        { nombre: 'Cronograma', puntos: 2, descripcion: 'Plan de tiempo claro y realista' },
        { nombre: 'Herramientas dibujadas', puntos: 1, descripcion: 'Dibujo de al menos 4 herramientas correctas' },
        { nombre: 'Importancia explicada', puntos: 1, descripcion: 'Justificación clara del mantenimiento' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas mínimo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-1ero-t1-tema10',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-001-t1-t10', temaTitulo: 'Ética y Uso Responsable de la Tecnología',
    titulo: 'Decálogo de ciudadanía digital',
    objetivo: 'Promover el uso responsable, ético y seguro de la tecnología e internet.',
    indicaciones: [
      'Redacta 10 normas o consejos para ser un buen ciudadano digital.',
      'Cada norma debe tener un título corto y una explicación de 2 líneas.',
      'Incluye temas como: ciberbullying, derechos de autor, privacidad y huella digital.',
      'Diseña un cartel o infografía en tu cuaderno con las 10 normas.',
      'Escribe una reflexión personal sobre por qué es importante la ética digital.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Contenido del decálogo', puntos: 4, descripcion: '10 normas claras que cubren los 4 temas solicitados' },
        { nombre: 'Explicaciones', puntos: 2, descripcion: 'Cada norma tiene su justificación de 2 líneas' },
        { nombre: 'Diseño visual', puntos: 2, descripcion: 'Cartel/infografía creativa, a color y ordenada' },
        { nombre: 'Reflexión personal', puntos: 1, descripcion: 'Texto coherente sobre la ética digital' },
        { nombre: 'Ortografía', puntos: 1, descripcion: 'Trabajo sin errores ortográficos' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (trabajo a color)',
    duracion: 'proxima_clase', puntos: 10
  },

    // ============================================================
  // 🧠 MÓDULO: gen-002 (Pensamiento Computacional) - 1ero BTI
  // ============================================================
  {
    id: 'gen-002-1ero-t1-tema1',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-002-t1-t1', temaTitulo: '¿Qué es el Pensamiento Computacional?',
    titulo: 'Los 4 pilares del pensamiento computacional en mi vida diaria',
    objetivo: 'Definir el pensamiento computacional y aplicar sus 4 pilares a situaciones cotidianas.',
    indicaciones: [
      'Escribe con tus palabras qué es el pensamiento computacional.',
      'Explica cada uno de los 4 pilares: descomposición, patrones, abstracción y algoritmos.',
      'Da un ejemplo cotidiano de cada pilar (ej: cocinar, organizar tu mochila).',
      'Relaciona un pilar con una tarea de soporte informático (ej: diagnosticar una PC).',
      'Concluye por qué esta habilidad es útil para un técnico en informática.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Definición y pilares', puntos: 3, descripcion: 'Los 4 pilares explicados correctamente' },
        { nombre: 'Ejemplos cotidianos', puntos: 3, descripcion: '1 ejemplo válido por cada pilar' },
        { nombre: 'Aplicación al soporte informático', puntos: 2, descripcion: 'Relación clara con una tarea técnica' },
        { nombre: 'Conclusión personal', puntos: 1, descripcion: 'Reflexión coherente sobre la utilidad' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden, limpieza y ortografía' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (1 hoja)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-1ero-t1-tema2',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-002-t1-t2', temaTitulo: 'Algoritmos y Diagramas de Flujo',
    titulo: 'Del algoritmo al diagrama de flujo',
    objetivo: 'Elaborar algoritmos paso a paso y representarlos mediante diagramas de flujo.',
    indicaciones: [
      'Escribe un algoritmo de máximo 10 pasos para "preparar un sándwich".',
      'Convierte ese algoritmo en un diagrama de flujo usando la simbología oficial.',
      'Usa correctamente: óvalo (inicio/fin), rectángulo (proceso), rombo (decisión), flechas.',
      'Crea un segundo algoritmo con una decisión: "si la PC no enciende, revisar cable de poder".',
      'Dibuja el diagrama de flujo del segundo algoritmo.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Algoritmo del sándwich', puntos: 3, descripcion: 'Pasos ordenados, lógicos y completos' },
        { nombre: 'Diagrama de flujo 1', puntos: 3, descripcion: 'Simbología correcta y conexiones válidas' },
        { nombre: 'Algoritmo con decisión', puntos: 2, descripcion: 'Incluye condición si/no correctamente' },
        { nombre: 'Diagrama de flujo 2', puntos: 1, descripcion: 'Rombo de decisión bien representado' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Dibujo limpio y legible' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (diagramas a color o con regla)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-1ero-t1-tema3',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-002-t1-t3', temaTitulo: 'Descomposición de Problemas',
    titulo: 'Divide y vencerás: descompón un problema técnico',
    objetivo: 'Aplicar la descomposición para resolver problemas complejos dividiéndolos en partes.',
    indicaciones: [
      'Elige un problema: "La computadora de la biblioteca está lenta".',
      'Descompón el problema en al menos 5 subproblemas (hardware, software, red, usuario, mantenimiento).',
      'Para cada subproblema, escribe 2 preguntas de diagnóstico.',
      'Propón una posible causa y una solución para cada subproblema.',
      'Ordena los subproblemas de más fácil a más difícil de resolver.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Subproblemas identificados', puntos: 3, descripcion: 'Al menos 5 subproblemas válidos' },
        { nombre: 'Preguntas de diagnóstico', puntos: 3, descripcion: '2 preguntas pertinentes por subproblema' },
        { nombre: 'Causas y soluciones', puntos: 2, descripcion: 'Propuestas realistas y coherentes' },
        { nombre: 'Orden de dificultad', puntos: 1, descripcion: 'Jerarquía lógica justificada' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Estructura clara y ordenada' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-1ero-t1-tema4',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-002-t1-t4', temaTitulo: 'Reconocimiento de Patrones',
    titulo: 'Cazador de patrones: encuentra repeticiones',
    objetivo: 'Identificar patrones y regularidades para predecir y clasificar información.',
    indicaciones: [
      'Observe la secuencia: 2, 4, 8, 16, __, __. Encuentra el patrón y continúa.',
      'Analiza 5 fallas comunes de computadoras y agrúpalas por patrón (calentamiento, software, hardware, etc.).',
      'Crea una tabla con: síntoma → patrón → causa probable → solución.',
      'Da 2 ejemplos de patrones que usas en la vida diaria (rutinas, horarios, precios).',
      'Explica cómo reconocer patrones ayuda a diagnosticar más rápido.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Secuencia numérica', puntos: 2, descripcion: 'Patrón identificado y continuación correcta' },
        { nombre: 'Tabla de fallas', puntos: 4, descripcion: '5 fallas clasificadas con patrón y solución' },
        { nombre: 'Ejemplos cotidianos', puntos: 2, descripcion: '2 patrones de la vida diaria bien explicados' },
        { nombre: 'Conclusión', puntos: 1, descripcion: 'Relación patrón-diagnóstico coherente' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Tabla ordenada y legible' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (tabla con regla)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-1ero-t1-tema5',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-002-t1-t5', temaTitulo: 'Abstracción y Modelado',
    titulo: 'Modela una red de computadoras de tu institución',
    objetivo: 'Aplicar la abstracción para crear modelos simplificados de sistemas complejos.',
    indicaciones: [
      'Dibuja un mapa de tu institución mostrando SOLO: computadoras, switches y conexión a internet.',
      'Elimina los detalles irrelevantes (colores de cables, sillas, mesas).',
      'Usa símbolos simples: cuadrado = PC, círculo = switch, línea = conexión.',
      'Explica qué información decidiste ignorar y por qué.',
      'Compara tu modelo con un plano real: ¿qué ganamos al simplificar?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Modelo abstracto', puntos: 3, descripcion: 'Diagrama con símbolos consistentes' },
        { nombre: 'Elementos eliminados', puntos: 3, descripcion: 'Justificación clara de qué se ignoró' },
        { nombre: 'Comparación con plano real', puntos: 2, descripcion: 'Ventajas de la abstracción explicadas' },
        { nombre: 'Simbología', puntos: 1, descripcion: 'Leyenda de símbolos incluida' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Dibujo limpio y ordenado' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (diagrama a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-1ero-t1-tema6',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-002-t1-t6', temaTitulo: 'Lógica y Operadores Booleanos',
    titulo: 'Tablas de verdad y condiciones de diagnóstico',
    objetivo: 'Aplicar operadores booleanos (AND, OR, NOT) para construir condiciones lógicas.',
    indicaciones: [
      'Construye las tablas de verdad de AND, OR y NOT.',
      'Escribe una condición para diagnosticar una PC: "SI (no enciende) AND (el cable está conectado) ENTONCES revisar fuente de poder".',
      'Resuelve: ¿Es verdad o falso? (5 > 3) AND (2 + 2 = 5)',
      'Crea 3 condiciones propias usando AND, OR y NOT para fallas de computadoras.',
      'Explica con un ejemplo por qué OR es menos estricto que AND.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Tablas de verdad', puntos: 3, descripcion: 'Las 3 tablas completas y correctas' },
        { nombre: 'Ejercicios resueltos', puntos: 3, descripcion: 'Condiciones booleanas evaluadas correctamente' },
        { nombre: 'Condiciones propias', puntos: 2, descripcion: '3 condiciones aplicadas al diagnóstico' },
        { nombre: 'Explicación AND vs OR', puntos: 1, descripcion: 'Diferencia clara con ejemplo' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden y limpieza' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (tablas con regla)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-1ero-t1-tema7',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-002-t1-t7', temaTitulo: 'Estructuras de Control',
    titulo: 'Secuencia, selección y repetición en un proceso',
    objetivo: 'Diferenciar y aplicar las 3 estructuras básicas de control de programas.',
    indicaciones: [
      'Escribe un ejemplo de SECUENCIA: los pasos para encender una PC (uno tras otro).',
      'Escribe un ejemplo de SELECCIÓN: "SI el antivirus detecta una amenaza, ENTONCES cuarentena, SINO continúa".',
      'Escribe un ejemplo de REPETICIÓN: "MIENTRAS la PC no reinicie, esperar 10 segundos".',
      'Combina las 3 estructuras en un algoritmo para instalar un sistema operativo.',
      'Dibuja el diagrama de flujo del algoritmo combinado.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Ejemplo de secuencia', puntos: 2, descripcion: 'Pasos lineales correctos' },
        { nombre: 'Ejemplo de selección', puntos: 3, descripcion: 'Condición SI/ENTONCES/SINO válida' },
        { nombre: 'Ejemplo de repetición', puntos: 3, descripcion: 'Bucle MIENTRAS con condición de salida' },
        { nombre: 'Algoritmo combinado', puntos: 1, descripcion: 'Integra las 3 estructuras coherentes' },
        { nombre: 'Diagrama de flujo', puntos: 1, descripcion: 'Representación gráfica correcta' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-1ero-t1-tema8',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-002-t1-t8', temaTitulo: 'Introducción a la Programación con Pseudocódigo',
    titulo: 'Escribe tu primer pseudocódigo',
    objetivo: 'Traducir problemas reales a pseudocódigo estructurado y comprensible.',
    indicaciones: [
      'Escribe un pseudocódigo que calcule el promedio de 3 notas de un estudiante.',
      'Usa las palabras clave: INICIO, FIN, LEER, SI, ENTONCES, IMPRIMIR.',
      'Agrega una condición: si el promedio >= 7, imprimir "APROBADO", si no, "REPROBADO".',
      'Haz una prueba de escritorio con las notas: 8, 5, 9 y registra el resultado.',
      'Dibuja el diagrama de flujo equivalente al pseudocódigo.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Pseudocódigo correcto', puntos: 3, descripcion: 'Sintaxis y palabras clave bien usadas' },
        { nombre: 'Estructura lógica', puntos: 3, descripcion: 'Entrada → cálculo → decisión → salida' },
        { nombre: 'Prueba de escritorio', puntos: 2, descripcion: 'Ejecución manual paso a paso con resultado' },
        { nombre: 'Diagrama de flujo', puntos: 1, descripcion: 'Representación gráfica coherente' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden y limpieza' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-1ero-t1-tema9',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-002-t1-t9', temaTitulo: 'Depuración y Resolución de Errores (Debugging)',
    titulo: 'Cazador de bugs: encuentra y corrige errores',
    objetivo: 'Identificar, clasificar y corregir errores en algoritmos y sistemas.',
    indicaciones: [
      'Analiza este pseudocódigo con errores: "INICIO, LEER nota, SI nota >= 7 ENTONCES IMPRIMIR APROBADO" (falta FIN, falta SINO).',
      'Identifica los 2 errores y escribe la versión corregida.',
      'Clasifica 3 tipos de errores: de sintaxis, de lógica y de ejecución, con un ejemplo de cada uno.',
      'Describe una estrategia de depuración (prueba paso a paso, búsqueda binaria, etc.).',
      'Aplica tu estrategia al pseudocódigo corregido y demuestra que funciona.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Errores identificados', puntos: 3, descripcion: 'Los 2 errores detectados y corregidos' },
        { nombre: 'Clasificación de errores', puntos: 3, descripcion: '3 tipos con ejemplos válidos' },
        { nombre: 'Estrategia de depuración', puntos: 2, descripcion: 'Método claro y aplicable' },
        { nombre: 'Demostración', puntos: 1, descripcion: 'Prueba de que la corrección funciona' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden y limpieza' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-1ero-t1-tema10',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-002-t1-t10', temaTitulo: 'Proyecto Integrador: Resolución de un Problema Real',
    titulo: 'Proyecto integrador: resuelve un problema real con pensamiento computacional',
    objetivo: 'Aplicar los 4 pilares y las estructuras de control en la resolución integral de un problema.',
    indicaciones: [
      'Elige un problema real de tu entorno (ej: cola en la biblioteca, desorden de archivos, lentitud de una PC).',
      'Aplica DESCOMPOSICIÓN: divide el problema en al menos 4 partes.',
      'Aplica RECONOCIMIENTO DE PATRONES: identifica qué se repite.',
      'Aplica ABSTRACCIÓN: dibuja un modelo simplificado del problema.',
      'Aplica ALGORITMOS: escribe el pseudocódigo de la solución y su diagrama de flujo.',
      'Reflexiona: ¿qué pilar fue el más difícil y por qué?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Análisis del problema', puntos: 2, descripcion: 'Problema real bien definido' },
        { nombre: 'Descomposición', puntos: 2, descripcion: '4+ subproblemas identificados' },
        { nombre: 'Patrones y abstracción', puntos: 2, descripcion: 'Patrones reconocidos y modelo dibujado' },
        { nombre: 'Algoritmo y diagrama', puntos: 2, descripcion: 'Pseudocódigo y diagrama coherentes' },
        { nombre: 'Reflexión final', puntos: 1, descripcion: 'Análisis honesto del proceso' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Trabajo completo, limpio y ordenado' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (3 hojas mínimo)',
    duracion: '2_semanas', puntos: 10
  },

    // ============================================================
  // ⚖️ MÓDULO: gen-003 (Ética, Legislación y Ciudadanía Digital) - 1ero BTI
  // ============================================================
  {
    id: 'gen-003-1ero-t1-tema1',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-003-t1-t1', temaTitulo: 'Introducción a la Ética Digital',
    titulo: 'Dilemas éticos en el mundo digital',
    objetivo: 'Reflexionar sobre situaciones cotidianas donde la ética digital entra en juego.',
    indicaciones: [
      'Define con tus palabras qué es la ética digital.',
      'Describe 3 dilemas éticos que podrías enfrentar al usar internet (ej: encontrar una contraseña ajena, ver contenido inapropiado, etc.).',
      'Para cada dilema, escribe 2 posibles acciones: una ética y otra no ética.',
      'Explica las consecuencias de cada acción.',
      'Concluye con una reflexión personal sobre por qué es importante actuar éticamente en línea.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Definición de ética digital', puntos: 2, descripcion: 'Concepto claro y propio, no copiado' },
        { nombre: 'Dilemas identificados', puntos: 3, descripcion: '3 dilemas realistas y bien descritos' },
        { nombre: 'Análisis de acciones', puntos: 3, descripcion: 'Acciones éticas y no éticas con consecuencias' },
        { nombre: 'Reflexión personal', puntos: 1, descripcion: 'Conclusión coherente y fundamentada' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden, limpieza y ortografía' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-1ero-t1-tema2',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-003-t1-t2', temaTitulo: 'Ciudadanía Digital y sus Pilares',
    titulo: 'Los 9 pilares de la ciudadanía digital',
    objetivo: 'Conocer y aplicar los 9 pilares de la ciudadanía digital en la vida cotidiana.',
    indicaciones: [
      'Investiga los 9 pilares de la ciudadanía digital (Mike Ribble).',
      'Elabora un cuadro con: pilar, definición y un ejemplo de aplicación.',
      'Identifica cuál pilar crees que es el más importante y por qué.',
      'Describe una situación donde hayas aplicado (o debiste aplicar) uno de estos pilares.',
      'Diseña un afiche promocionando uno de los pilares en tu institución.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Los 9 pilares', puntos: 3, descripcion: 'Todos los pilares listados con definición correcta' },
        { nombre: 'Ejemplos de aplicación', puntos: 2, descripcion: 'Ejemplo válido por cada pilar' },
        { nombre: 'Análisis personal', puntos: 2, descripcion: 'Justificación del pilar más importante' },
        { nombre: 'Situación vivida', puntos: 2, descripcion: 'Experiencia real relacionada con un pilar' },
        { nombre: 'Afiche', puntos: 1, descripcion: 'Diseño creativo y mensaje claro' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (cuadro + afiche a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-1ero-t1-tema3',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-003-t1-t3', temaTitulo: 'Identidad Digital y Huella Digital',
    titulo: 'Auditoría de mi huella digital',
    objetivo: 'Comprender qué es la huella digital y cómo gestionarla responsablemente.',
    indicaciones: [
      'Busca tu nombre en Google y anota qué información aparece.',
      'Revisa tus redes sociales: ¿qué información pública tienes?',
      'Elabora una lista de 5 datos personales que NUNCA deberías compartir en línea.',
      'Diseña un "perfil digital ideal": qué te gustaría que apareciera de ti en internet.',
      'Escribe 5 acciones para mejorar tu huella digital a partir de hoy.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Búsqueda en Google', puntos: 2, descripcion: 'Resultados documentados con honestidad' },
        { nombre: 'Análisis de redes sociales', puntos: 2, descripcion: 'Información pública identificada' },
        { nombre: 'Datos sensibles', puntos: 2, descripcion: '5 datos personales bien identificados' },
        { nombre: 'Perfil ideal', puntos: 2, descripcion: 'Diseño coherente y positivo' },
        { nombre: 'Plan de acción', puntos: 2, descripcion: '5 acciones concretas y realizables' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (3 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-1ero-t1-tema4',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-003-t1-t4', temaTitulo: 'Privacidad y Protección de Datos',
    titulo: 'Configuración segura de cuentas digitales',
    objetivo: 'Aplicar buenas prácticas de privacidad en redes sociales y servicios en línea.',
    indicaciones: [
      'Elige 2 redes sociales que uses (ej: Instagram, TikTok, Facebook).',
      'Revisa la configuración de privacidad de cada una y documenta qué opciones tienes.',
      'Identifica 5 configuraciones que deberías cambiar para mayor seguridad.',
      'Explica qué es el "consentimiento informado" al aceptar términos y condiciones.',
      'Crea una guía rápida de 10 pasos para proteger la privacidad en línea.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Análisis de redes sociales', puntos: 3, descripcion: '2 redes analizadas con opciones documentadas' },
        { nombre: 'Configuraciones a cambiar', puntos: 2, descripcion: '5 cambios específicos y justificados' },
        { nombre: 'Consentimiento informado', puntos: 2, descripcion: 'Concepto explicado con claridad' },
        { nombre: 'Guía de 10 pasos', puntos: 2, descripcion: 'Pasos claros, ordenados y aplicables' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Guía visualmente atractiva' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (guía a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-1ero-t1-tema5',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-003-t1-t5', temaTitulo: 'Ciberbullying y Acoso en Línea',
    titulo: 'Campaña contra el ciberbullying',
    objetivo: 'Identificar, prevenir y actuar frente al ciberbullying.',
    indicaciones: [
      'Define ciberbullying y menciona 5 formas en que se manifiesta.',
      'Describe los roles: víctima, agresor y espectador.',
      'Investiga 3 casos reales de ciberbullying (sin nombres) y sus consecuencias.',
      'Diseña un tríptico informativo para estudiantes con: qué es, cómo identificarlo, cómo actuar y a quién reportar.',
      'Escribe un compromiso personal de 5 puntos para ser un espectador activo (no pasivo).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Definición y formas', puntos: 2, descripcion: 'Concepto claro y 5 formas identificadas' },
        { nombre: 'Roles identificados', puntos: 2, descripcion: '3 roles descritos con sus características' },
        { nombre: 'Casos reales', puntos: 2, descripcion: '3 casos documentados con consecuencias' },
        { nombre: 'Tríptico informativo', puntos: 3, descripcion: 'Diseño completo con los 4 puntos solicitados' },
        { nombre: 'Compromiso personal', puntos: 1, descripcion: '5 puntos concretos y realizables' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (tríptico a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-1ero-t1-tema6',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-003-t1-t6', temaTitulo: 'Derechos de Autor y Propiedad Intelectual',
    titulo: 'Uso responsable de contenido en internet',
    objetivo: 'Respetar los derechos de autor al usar contenido digital.',
    indicaciones: [
      'Explica qué son los derechos de autor y la propiedad intelectual.',
      'Investiga qué es Creative Commons y sus 6 tipos de licencias.',
      'Descarga 3 imágenes con licencia Creative Commons y cita correctamente su fuente.',
      'Escribe 5 reglas para usar contenido de internet sin violar derechos de autor.',
      'Analiza un caso de piratería digital y sus consecuencias legales.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Conceptos legales', puntos: 2, descripcion: 'Derechos de autor y propiedad intelectual bien explicados' },
        { nombre: 'Creative Commons', puntos: 3, descripcion: '6 licencias descritas correctamente' },
        { nombre: 'Imágenes con licencia', puntos: 2, descripcion: '3 imágenes descargadas con cita correcta' },
        { nombre: 'Reglas de uso', puntos: 2, descripcion: '5 reglas claras y aplicables' },
        { nombre: 'Caso de piratería', puntos: 1, descripcion: 'Análisis con consecuencias legales' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-1ero-t1-tema7',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-003-t1-t7', temaTitulo: 'Software Libre vs Software Propietario',
    titulo: 'Comparativa de modelos de software',
    objetivo: 'Diferenciar entre software libre y propietario, y sus implicaciones éticas.',
    indicaciones: [
      'Define software libre y software propietario.',
      'Elabora un cuadro comparativo con: costo, código fuente, libertad de uso, ejemplos.',
      'Investiga 3 ejemplos de software libre y 3 de software propietario.',
      'Explica las 4 libertades del software libre (FSF).',
      'Opina: ¿por qué el software libre es importante para la educación?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Definiciones', puntos: 2, descripcion: 'Ambos conceptos bien diferenciados' },
        { nombre: 'Cuadro comparativo', puntos: 3, descripcion: '4 criterios comparados correctamente' },
        { nombre: 'Ejemplos', puntos: 2, descripcion: '6 ejemplos válidos (3 de cada tipo)' },
        { nombre: '4 libertades FSF', puntos: 2, descripcion: 'Libertades descritas correctamente' },
        { nombre: 'Opinión fundamentada', puntos: 1, descripcion: 'Argumento coherente sobre educación' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (cuadro a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-1ero-t1-tema8',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-003-t1-t8', temaTitulo: 'Noticias Falsas (Fake News) y Desinformación',
    titulo: 'Detector de fake news',
    objetivo: 'Desarrollar pensamiento crítico para identificar noticias falsas.',
    indicaciones: [
      'Define qué es una fake news y cómo se difunde.',
      'Investiga 3 técnicas para verificar si una noticia es falsa (ej: reversa de imagen, verificación de fuentes).',
      'Busca 2 noticias falsas reales que hayan circulado en Ecuador y desmiente cada una.',
      'Crea un "checklist" de 7 preguntas para verificar cualquier noticia.',
      'Diseña un meme o infografía educativa sobre cómo no caer en fake news.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Definición y difusión', puntos: 2, descripcion: 'Concepto claro y mecanismos explicados' },
        { nombre: 'Técnicas de verificación', puntos: 2, descripcion: '3 técnicas válidas y aplicables' },
        { nombre: 'Casos ecuatorianos', puntos: 2, descripcion: '2 noticias desmentidas con evidencia' },
        { nombre: 'Checklist de 7 preguntas', puntos: 2, descripcion: 'Preguntas útiles y ordenadas' },
        { nombre: 'Meme/infografía', puntos: 2, descripcion: 'Diseño creativo y mensaje claro' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (checklist + diseño)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-1ero-t1-tema9',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-003-t1-t9', temaTitulo: 'Grooming y Sexting',
    titulo: 'Prevención de riesgos en línea',
    objetivo: 'Identificar y prevenir situaciones de grooming y sexting.',
    indicaciones: [
      'Define grooming y sexting con tus palabras.',
      'Describe 5 señales de alerta de grooming.',
      'Explica las consecuencias legales y emocionales del sexting.',
      'Crea un protocolo de actuación: qué hacer si tú o un amigo están en riesgo.',
      'Diseña un afiche de prevención para compartir en redes sociales.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Definiciones', puntos: 2, descripcion: 'Ambos conceptos bien explicados' },
        { nombre: 'Señales de alerta', puntos: 2, descripcion: '5 señales claras y realistas' },
        { nombre: 'Consecuencias', puntos: 2, descripcion: 'Legales y emocionales documentadas' },
        { nombre: 'Protocolo de actuación', puntos: 3, descripcion: 'Pasos claros, ordenados y aplicables' },
        { nombre: 'Afiche de prevención', puntos: 1, descripcion: 'Diseño impactante y mensaje claro' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (protocolo + afiche)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-1ero-t1-tema10',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'gen-003-t1-t10', temaTitulo: 'Proyecto Integrador: Ciudadano Digital Responsable',
    titulo: 'Proyecto: Mi plan de ciudadanía digital',
    objetivo: 'Integrar todos los conceptos aprendidos en un plan personal de ciudadanía digital.',
    indicaciones: [
      'Elabora un "Contrato de Ciudadanía Digital" personal con 10 compromisos.',
      'Cada compromiso debe incluir: qué harás, por qué es importante y cómo lo medirás.',
      'Diseña una presentación (cartel, video corto o infografía) para compartir tu plan.',
      'Incluye al menos 3 pilares de la ciudadanía digital en tu plan.',
      'Reflexiona: ¿cómo cambiará tu comportamiento digital después de este proyecto?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Contrato personal', puntos: 3, descripcion: '10 compromisos claros y medibles' },
        { nombre: 'Justificación', puntos: 2, descripcion: 'Cada compromiso tiene su "por qué"' },
        { nombre: 'Presentación visual', puntos: 2, descripcion: 'Cartel/video/infografía bien diseñado' },
        { nombre: 'Pilares integrados', puntos: 2, descripcion: 'Al menos 3 pilares de Ribble mencionados' },
        { nombre: 'Reflexión final', puntos: 1, descripcion: 'Análisis honesto del cambio personal' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (contrato + presentación)',
    duracion: '2_semanas', puntos: 10
  },

    // ============================================================
  // 💻 MÓDULO: esp-001 (Sistemas Operativos y Aplicaciones) - 1ero BTI
  // ============================================================
  {
    id: 'esp-001-1ero-t1-tema1',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-001-t1-t1', temaTitulo: 'Conceptos Básicos de Sistemas Operativos',
    titulo: 'Mapa mental: El cerebro de la computadora',
    objetivo: 'Comprender qué es un Sistema Operativo y sus funciones principales mediante un mapa mental.',
    indicaciones: [
      'Define con tus palabras qué es un Sistema Operativo (SO).',
      'Elabora un mapa mental centralizando "Sistema Operativo".',
      'Incluye al menos 5 ramas: Definición, Funciones, Ejemplos, Importancia y Componentes.',
      'Usa colores diferentes para cada rama y agrega dibujos o íconos.',
      'Escribe una conclusión de 3 líneas sobre por qué una PC no puede funcionar sin SO.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Definición propia', puntos: 2, descripcion: 'Concepto claro, no copiado de internet' },
        { nombre: 'Estructura del mapa', puntos: 3, descripcion: '5 ramas bien organizadas y conectadas' },
        { nombre: 'Creatividad visual', puntos: 2, descripcion: 'Uso de colores, íconos y diseño limpio' },
        { nombre: 'Conclusión', puntos: 2, descripcion: 'Reflexión coherente sobre la importancia del SO' },
        { nombre: 'Ortografía', puntos: 1, descripcion: 'Texto sin errores ortográficos' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (mapa mental a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-1ero-t1-tema2',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-001-t1-t2', temaTitulo: 'Historia y Evolución de los Sistemas Operativos',
    titulo: 'Línea de tiempo: La evolución del software',
    objetivo: 'Identificar los hitos históricos más importantes en la evolución de los Sistemas Operativos.',
    indicaciones: [
      'Investiga las 5 etapas clave en la historia de los SO (desde los años 50 hasta la actualidad).',
      'Dibuja una línea de tiempo horizontal en tu cuaderno.',
      'En cada etapa, incluye: año aproximado, nombre del SO o hito, y una característica principal.',
      'Agrega un dibujo o impresión pequeña representativa de cada época.',
      'Responde: ¿Cómo crees que serán los Sistemas Operativos en el año 2050?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Etapas históricas', puntos: 4, descripcion: '5 etapas correctas con años y nombres' },
        { nombre: 'Características', puntos: 2, descripcion: 'Descripción clara de cada hito' },
        { nombre: 'Elementos visuales', puntos: 2, descripcion: 'Dibujos o recortes que enriquecen la línea' },
        { nombre: 'Reflexión futura', puntos: 1, descripcion: 'Opinión creativa y fundamentada sobre el futuro' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden, limpieza y uso de regla' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas, trabajo a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-1ero-t1-tema3',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-001-t1-t3', temaTitulo: 'Tipos de Sistemas Operativos',
    titulo: 'Batalla de Sistemas Operativos: Cuadro comparativo',
    objetivo: 'Comparar las características de los principales Sistemas Operativos del mercado.',
    indicaciones: [
      'Elabora un cuadro comparativo entre Windows, macOS, Linux, Android e iOS.',
      'Compara los siguientes criterios: Desarrollador, Tipo de licencia (pago/libre), Dispositivos donde se usa, y Ventajas.',
      'Escribe 2 ventajas y 2 desventajas de cada uno.',
      'Indica cuál usarías para: una oficina, un teléfono y un servidor web.',
      'Concluye cuál es el más usado en el mundo y por qué.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Cuadro comparativo', puntos: 3, descripcion: '5 SO comparados en 4 criterios mínimos' },
        { nombre: 'Ventajas y desventajas', puntos: 3, descripcion: '10 puntos en total (2 por SO) bien fundamentados' },
        { nombre: 'Casos de uso', puntos: 2, descripcion: 'Asignación correcta de SO según el escenario' },
        { nombre: 'Conclusión', puntos: 1, descripcion: 'Opinión fundamentada sobre el SO más usado' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Cuadro ordenado, limpio y con buena ortografía' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (cuadro a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-1ero-t1-tema4',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-001-t1-t4', temaTitulo: 'Gestión de Archivos y Carpetas',
    titulo: 'Guía de organización de mi entorno digital',
    objetivo: 'Aplicar buenas prácticas para organizar archivos y carpetas de manera eficiente.',
    indicaciones: [
      'Diseña en papel una estructura de carpetas ideal para un estudiante de 1ero BTI (ej: "1ero_BTI > Tareas > Módulo_X").',
      'Dibuja el árbol de carpetas usando la simbología correcta.',
      'Explica 5 reglas de oro para nombrar archivos (ej: no usar espacios, usar fechas, etc.).',
      'Describe la diferencia entre "Copiar", "Cortar" y "Mover".',
      'Escribe cómo harías una copia de seguridad de tus tareas en una USB o la nube.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Árbol de carpetas', puntos: 3, descripcion: 'Estructura lógica, jerárquica y bien dibujada' },
        { nombre: 'Reglas de nombrado', puntos: 2, descripcion: '5 reglas claras y aplicables' },
        { nombre: 'Conceptos de gestión', puntos: 2, descripcion: 'Diferencia entre Copiar, Cortar y Mover' },
        { nombre: 'Copia de seguridad', puntos: 2, descripcion: 'Procedimiento claro para respaldar información' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Guía visualmente atractiva y ordenada' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-1ero-t1-tema5',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-001-t1-t5', temaTitulo: 'Panel de Control y Configuración',
    titulo: 'Personalizando y configurando mi PC',
    objetivo: 'Conocer las opciones de configuración del sistema para personalizar el entorno de trabajo.',
    indicaciones: [
      'Investiga 5 funciones principales del Panel de Control (o Configuración en Windows 10/11).',
      'Explica paso a paso cómo cambiar la resolución de pantalla.',
      'Explica paso a paso cómo agregar o quitar una cuenta de usuario.',
      'Describe cómo cambiar el fondo de pantalla y el protector de pantalla.',
      'Crea un "Tutorial rápido" de 1 página con capturas o dibujos para enseñar a un compañero.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Funciones del Panel', puntos: 2, descripcion: '5 funciones descritas correctamente' },
        { nombre: 'Tutorial de resolución', puntos: 2, descripcion: 'Pasos claros y en orden' },
        { nombre: 'Tutorial de usuarios', puntos: 2, descripcion: 'Pasos claros y en orden' },
        { nombre: 'Tutorial visual', puntos: 3, descripcion: 'Dibujos o capturas que facilitan la comprensión' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Tutorial limpio y fácil de seguir' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (tutorial a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-1ero-t1-tema6',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-001-t1-t6', temaTitulo: 'Instalación y Desinstalación de Software',
    titulo: 'Manual de instalación de programas',
    objetivo: 'Aprender el proceso correcto para instalar y desinstalar aplicaciones de forma segura.',
    indicaciones: [
      'Escribe los 3 riesgos de descargar software de páginas no oficiales.',
      'Describe paso a paso cómo instalar un programa desde su sitio oficial.',
      'Describe paso a paso cómo desinstalar un programa desde el Panel de Control.',
      'Explica qué es un "archivo ejecutable (.exe)" y por qué hay que tener cuidado con ellos.',
      'Crea una lista de 5 programas esenciales que todo estudiante de informática debe tener y por qué.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Riesgos de descarga', puntos: 2, descripcion: '3 riesgos bien explicados' },
        { nombre: 'Proceso de instalación', puntos: 3, descripcion: 'Pasos correctos y seguros' },
        { nombre: 'Proceso de desinstalación', puntos: 2, descripcion: 'Pasos correctos desde el sistema' },
        { nombre: 'Concepto de .exe', puntos: 1, descripcion: 'Explicación clara y precauciones' },
        { nombre: 'Lista de programas', puntos: 2, descripcion: '5 programas con justificación válida' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-1ero-t1-tema7',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-001-t1-t7', temaTitulo: 'Herramientas del Sistema',
    titulo: 'Descubriendo las herramientas ocultas de Windows',
    objetivo: 'Identificar y utilizar las herramientas nativas del sistema operativo para tareas cotidianas.',
    indicaciones: [
      'Investiga y describe la función de 5 herramientas nativas de Windows (ej: Recortes, Calculadora, Bloc de Notas, Paint, Visor de eventos).',
      'Para cada herramienta, escribe un caso de uso real (ej: "Usar Recortes para capturar una tarea").',
      'Aprende a usar la herramienta "Recortes" y dibuja en tu cuaderno cómo se ve la interfaz.',
      'Explica cómo abrir el "Administrador de Tareas" y para qué sirve.',
      'Concluye: ¿Por qué es útil conocer las herramientas que ya vienen instaladas?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Herramientas descritas', puntos: 3, descripcion: '5 herramientas con su función correcta' },
        { nombre: 'Casos de uso', puntos: 2, descripcion: 'Ejemplos reales y aplicables' },
        { nombre: 'Interfaz de Recortes', puntos: 2, descripcion: 'Dibujo o descripción precisa de la herramienta' },
        { nombre: 'Administrador de Tareas', puntos: 2, descripcion: 'Ruta de acceso y utilidad explicada' },
        { nombre: 'Conclusión', puntos: 1, descripcion: 'Reflexión sobre la utilidad de las herramientas nativas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-1ero-t1-tema8',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-001-t1-t8', temaTitulo: 'Seguridad y Mantenimiento Básico del SO',
    titulo: 'Plan de salud para mi computadora',
    objetivo: 'Aplicar prácticas de seguridad y mantenimiento para mantener el SO en óptimo estado.',
    indicaciones: [
      'Elabora una lista de 5 amenazas comunes para un Sistema Operativo (virus, malware, ransomware, etc.).',
      'Describe 3 medidas de seguridad para proteger tu PC (antivirus, firewall, actualizaciones).',
      'Explica qué es el "Liberador de espacio en disco" y cómo usarlo.',
      'Describe qué es la "Desfragmentación" (o TRIM en SSD) y por qué ya no es tan necesaria hoy en día.',
      'Crea un cronograma de mantenimiento mensual para tu computadora personal.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Amenazas comunes', puntos: 2, descripcion: '5 amenazas bien descritas' },
        { nombre: 'Medidas de seguridad', puntos: 3, descripcion: '3 medidas prácticas y explicadas' },
        { nombre: 'Liberador de espacio', puntos: 2, descripcion: 'Concepto y uso explicados correctamente' },
        { nombre: 'Desfragmentación vs SSD', puntos: 2, descripcion: 'Diferencia técnica bien comprendida' },
        { nombre: 'Cronograma', puntos: 1, descripcion: 'Plan de mantenimiento realista' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (cronograma a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-1ero-t1-tema9',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-001-t1-t9', temaTitulo: 'Aplicaciones Ofimáticas Básicas',
    titulo: 'Mi primer portafolio digital',
    objetivo: 'Utilizar aplicaciones ofimáticas básicas para crear documentos, hojas de cálculo y presentaciones.',
    indicaciones: [
      'Escribe un documento de 1 página en Word (o similar) sobre "Mi futuro como técnico en informática".',
      'Crea una hoja de cálculo en Excel con 5 gastos mensuales de un estudiante y calcula el total usando fórmulas.',
      'Diseña una presentación de 3 diapositivas en PowerPoint sobre "La importancia de los Sistemas Operativos".',
      'Imprime o dibuja en tu cuaderno cómo se vería cada uno de los 3 archivos.',
      'Escribe 3 atajos de teclado útiles para cada una de las 3 aplicaciones.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Documento de texto', puntos: 2, descripcion: 'Estructura y formato correctos' },
        { nombre: 'Hoja de cálculo', puntos: 3, descripcion: 'Datos organizados y fórmula de total correcta' },
        { nombre: 'Presentación', puntos: 2, descripcion: '3 diapositivas con contenido relevante' },
        { nombre: 'Atajos de teclado', puntos: 2, descripcion: '9 atajos válidos (3 por aplicación)' },
        { nombre: 'Presentación general', puntos: 1, descripcion: 'Orden, limpieza y ortografía' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (3 hojas mínimo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-1ero-t1-tema10',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-001-t1-t10', temaTitulo: 'Proyecto Integrador: Optimización del Entorno',
    titulo: 'Proyecto: Configuración ideal de mi estación de trabajo',
    objetivo: 'Integrar todos los conocimientos del módulo para diseñar y documentar un entorno de trabajo optimizado.',
    indicaciones: [
      'Diseña en papel la estructura de carpetas ideal para tu año escolar.',
      'Escribe un manual de 5 pasos para configurar la seguridad básica de una PC nueva.',
      'Crea una lista de los 5 programas esenciales que instalarías y por qué.',
      'Dibuja o describe cómo personalizarías el escritorio para ser más productivo.',
      'Reflexiona: ¿Cómo te ayuda un SO bien configurado a mejorar tu rendimiento académico?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Estructura de carpetas', puntos: 2, descripcion: 'Diseño lógico y jerárquico' },
        { nombre: 'Manual de seguridad', puntos: 3, descripcion: '5 pasos claros y aplicables' },
        { nombre: 'Lista de programas', puntos: 2, descripcion: '5 programas con justificación técnica' },
        { nombre: 'Personalización productiva', puntos: 2, descripcion: 'Ideas creativas para mejorar el flujo de trabajo' },
        { nombre: 'Reflexión final', puntos: 1, descripcion: 'Análisis coherente sobre el rendimiento' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (proyecto completo a color)',
    duracion: '2_semanas', puntos: 10
  },

    // ============================================================
  // 🔧 MÓDULO: esp-004 (Soporte Técnico Informático) - 1ero BTI
  // ============================================================
  {
    id: 'esp-004-1ero-t1-tema1',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-004-t1-t1', temaTitulo: 'Introducción al Soporte Técnico',
    titulo: 'El perfil del técnico en soporte informático',
    objetivo: 'Conocer el rol, las funciones y las habilidades necesarias de un técnico en soporte.',
    indicaciones: [
      'Define con tus palabras qué es el soporte técnico informático.',
      'Elabora un cuadro comparativo entre soporte preventivo, correctivo y predictivo.',
      'Enumera 5 habilidades técnicas y 5 habilidades blandas que debe tener un técnico.',
      'Describe 3 situaciones cotidianas donde un técnico en soporte es indispensable.',
      'Escribe una reflexión: ¿Por qué elegiste esta carrera técnica?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Definición de soporte', puntos: 2, descripcion: 'Concepto claro y propio' },
        { nombre: 'Cuadro comparativo', puntos: 3, descripcion: '3 tipos de soporte bien diferenciados' },
        { nombre: 'Habilidades listadas', puntos: 2, descripcion: '5 técnicas + 5 blandas correctamente identificadas' },
        { nombre: 'Situaciones cotidianas', puntos: 2, descripcion: '3 ejemplos realistas y bien descritos' },
        { nombre: 'Reflexión personal', puntos: 1, descripcion: 'Texto coherente y honesto' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-1ero-t1-tema2',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-004-t1-t2', temaTitulo: 'Herramientas del Técnico',
    titulo: 'Mi kit básico de herramientas de soporte',
    objetivo: 'Identificar y clasificar las herramientas físicas y lógicas que usa un técnico en soporte.',
    indicaciones: [
      'Dibuja en tu cuaderno un "kit de herramientas" con al menos 10 herramientas físicas (destornilladores, pinzas, multímetro, pulsera antiestática, etc.).',
      'Al lado de cada herramienta, escribe su nombre y su función específica.',
      'Enumera 5 herramientas lógicas/software (antivirus, CCleaner, CrystalDiskInfo, etc.) y su uso.',
      'Explica por qué es importante la pulsera antiestática y cómo se usa.',
      'Diseña una etiqueta para tu kit con tu nombre y el lema: "Técnico en formación".'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Herramientas físicas', puntos: 3, descripcion: '10 herramientas dibujadas con nombre y función' },
        { nombre: 'Herramientas lógicas', puntos: 2, descripcion: '5 programas con su uso explicado' },
        { nombre: 'Pulsera antiestática', puntos: 2, descripcion: 'Importancia y uso correctamente descritos' },
        { nombre: 'Etiqueta del kit', puntos: 2, descripcion: 'Diseño creativo con nombre y lema' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Dibujos claros y trabajo ordenado' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (dibujo a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-1ero-t1-tema3',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-004-t1-t3', temaTitulo: 'Diagnóstico de Fallas',
    titulo: 'Detective de fallas: método de diagnóstico',
    objetivo: 'Aplicar un método sistemático para diagnosticar fallas comunes en computadoras.',
    indicaciones: [
      'Escribe los 6 pasos del método de diagnóstico de fallas (identificar, analizar, planificar, ejecutar, verificar, documentar).',
      'Analiza 3 casos de fallas comunes: "La PC no enciende", "No hay internet", "La PC está muy lenta".',
      'Para cada caso, aplica los 6 pasos del método y escribe las posibles causas.',
      'Diseña un "Árbol de decisión" para diagnosticar: ¿La PC enciende? → ¿Da imagen? → ¿Carga el SO?',
      'Concluye: ¿Por qué es importante documentar cada diagnóstico?'
    ],
    rubrica: {
      criterios: [
        { nombre: '6 pasos del método', puntos: 2, descripcion: 'Pasos listados en orden correcto' },
        { nombre: 'Análisis de casos', puntos: 3, descripcion: '3 casos con causas posibles bien identificadas' },
        { nombre: 'Árbol de decisión', puntos: 3, descripcion: 'Diagrama lógico con preguntas y rutas claras' },
        { nombre: 'Conclusión', puntos: 1, descripcion: 'Reflexión sobre la importancia de documentar' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden, limpieza y uso de regla en el árbol' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-1ero-t1-tema4',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-004-t1-t4', temaTitulo: 'Mantenimiento Preventivo',
    titulo: 'Plan de mantenimiento preventivo para el laboratorio',
    objetivo: 'Diseñar un plan de mantenimiento preventivo aplicable a un entorno real.',
    indicaciones: [
      'Elabora una lista de 10 tareas de mantenimiento preventivo (5 de hardware y 5 de software).',
      'Para cada tarea, indica: frecuencia (diaria, semanal, mensual), responsable y materiales necesarios.',
      'Diseña un cronograma mensual en formato de tabla para el laboratorio de la institución.',
      'Explica por qué el mantenimiento preventivo ahorra dinero a largo plazo.',
      'Crea un "Checklist de mantenimiento" imprimible que pueda usarse cada semana.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Lista de tareas', puntos: 3, descripcion: '10 tareas (5 HW + 5 SW) bien descritas' },
        { nombre: 'Frecuencia y responsable', puntos: 2, descripcion: 'Cada tarea con frecuencia y responsable asignado' },
        { nombre: 'Cronograma mensual', puntos: 2, descripcion: 'Tabla clara y realista' },
        { nombre: 'Justificación económica', puntos: 2, descripcion: 'Explicación coherente del ahorro a largo plazo' },
        { nombre: 'Checklist', puntos: 1, descripcion: 'Formato útil y listo para usar' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (cronograma y checklist)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-1ero-t1-tema5',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-004-t1-t5', temaTitulo: 'Mantenimiento Correctivo',
    titulo: 'Reporte técnico de una falla corregida',
    objetivo: 'Documentar el proceso de reparación de una falla común siguiendo un formato técnico.',
    indicaciones: [
      'Investiga una falla real de computadora (puede ser un caso de internet o uno que hayas vivido).',
      'Elabora un "Reporte Técnico" con: Fecha, Técnico, Equipo, Falla reportada, Diagnóstico, Solución aplicada, Piezas reemplazadas (si aplica), Tiempo invertido y Costo estimado.',
      'Dibuja o pega una foto del componente que causó la falla (ej: RAM dañada, fuente quemada).',
      'Explica qué hubiera pasado si no se hubiera corregido a tiempo.',
      'Escribe 3 recomendaciones para evitar que esa falla se repita.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Reporte técnico', puntos: 4, descripcion: 'Todos los campos completados correctamente' },
        { nombre: 'Evidencia visual', puntos: 2, descripcion: 'Dibujo o foto del componente dañado' },
        { nombre: 'Consecuencias', puntos: 2, descripcion: 'Análisis de lo que hubiera pasado sin reparación' },
        { nombre: 'Recomendaciones', puntos: 1, descripcion: '3 consejos prácticos y aplicables' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Reporte profesional y ordenado' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (reporte formal)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-1ero-t1-tema6',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-004-t1-t6', temaTitulo: 'Ensamblaje de una Computadora',
    titulo: 'Guía paso a paso para armar una PC',
    objetivo: 'Conocer el proceso completo de ensamblaje de una computadora de escritorio.',
    indicaciones: [
      'Enumera los 10 componentes principales necesarios para armar una PC (CPU, motherboard, RAM, etc.).',
      'Describe el orden correcto de ensamblaje (del más delicado al más robusto).',
      'Explica por qué es importante la pasta térmica y cómo aplicarla correctamente.',
      'Dibuja el diagrama de conexión de cables internos (alimentación motherboard, CPU, SATA, etc.).',
      'Lista 5 precauciones de seguridad al armar una PC (pulsera antiestática, superficie limpia, etc.).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Componentes listados', puntos: 2, descripcion: '10 componentes correctos y nombrados' },
        { nombre: 'Orden de ensamblaje', puntos: 3, descripcion: 'Secuencia lógica y segura' },
        { nombre: 'Pasta térmica', puntos: 2, descripcion: 'Explicación técnica y método de aplicación' },
        { nombre: 'Diagrama de cables', puntos: 2, descripcion: 'Conexiones internas bien representadas' },
        { nombre: 'Precauciones de seguridad', puntos: 1, descripcion: '5 medidas preventivas claras' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (3 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-1ero-t1-tema7',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-004-t1-t7', temaTitulo: 'Instalación de Sistemas Operativos',
    titulo: 'Tutorial de instalación de Windows/Linux',
    objetivo: 'Documentar el proceso de instalación de un Sistema Operativo desde cero.',
    indicaciones: [
      'Elige un SO (Windows 10/11 o una distribución Linux como Ubuntu) y describe los requisitos mínimos de hardware.',
      'Explica cómo crear un USB booteable (menciona al menos 2 herramientas: Rufus, Media Creation Tool, etc.).',
      'Describe paso a paso el proceso de instalación (mínimo 8 pasos claros).',
      'Explica qué es la "partición del disco" y por qué es importante.',
      'Crea un "Tutorial visual" de 1 página con dibujos o capturas para enseñar a un compañero.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Requisitos de hardware', puntos: 2, descripcion: 'Especificaciones técnicas correctas' },
        { nombre: 'USB booteable', puntos: 2, descripcion: '2 herramientas mencionadas con su uso' },
        { nombre: 'Pasos de instalación', puntos: 3, descripcion: '8+ pasos claros y en orden' },
        { nombre: 'Concepto de partición', puntos: 2, descripcion: 'Explicación técnica clara' },
        { nombre: 'Tutorial visual', puntos: 1, descripcion: 'Guía didáctica y fácil de seguir' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (tutorial a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-1ero-t1-tema8',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-004-t1-t8', temaTitulo: 'Configuración de Drivers y Periféricos',
    titulo: 'Gestión de controladores en Windows',
    objetivo: 'Aprender a instalar, actualizar y solucionar problemas con los controladores de dispositivos.',
    indicaciones: [
      'Explica qué es un "driver" o controlador y por qué es necesario.',
      'Describe cómo abrir el "Administrador de Dispositivos" en Windows y qué información muestra.',
      'Enumera 3 métodos para actualizar un driver (Windows Update, sitio del fabricante, software especializado).',
      'Describe qué hacer cuando un dispositivo tiene un "triángulo amarillo" en el Administrador.',
      'Crea una guía rápida: "5 pasos para solucionar problemas de drivers".'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de driver', puntos: 2, descripcion: 'Definición clara y ejemplos' },
        { nombre: 'Administrador de Dispositivos', puntos: 2, descripcion: 'Ruta de acceso e información que muestra' },
        { nombre: 'Métodos de actualización', puntos: 2, descripcion: '3 métodos válidos descritos' },
        { nombre: 'Solución de errores', puntos: 3, descripcion: 'Procedimiento para el triángulo amarillo' },
        { nombre: 'Guía rápida', puntos: 1, descripcion: '5 pasos claros y aplicables' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-1ero-t1-tema9',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-004-t1-t9', temaTitulo: 'Redes Básicas para Soporte',
    titulo: 'Diagnóstico básico de conectividad',
    objetivo: 'Aplicar comandos y herramientas básicas para diagnosticar problemas de red.',
    indicaciones: [
      'Explica la diferencia entre IP, DNS y Gateway con tus palabras.',
      'Describe cómo usar los comandos: ipconfig, ping, tracert y nslookup (con un ejemplo de cada uno).',
      'Elabora un "Checklist de diagnóstico de red" con 8 pasos para resolver "No tengo internet".',
      'Dibuja un esquema básico de red doméstica (módem → router → PC/celular).',
      'Explica qué hacer cuando el problema es del proveedor vs cuando es local.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Conceptos de red', puntos: 2, descripcion: 'IP, DNS y Gateway bien explicados' },
        { nombre: 'Comandos básicos', puntos: 3, descripcion: '4 comandos con ejemplos de uso' },
        { nombre: 'Checklist de diagnóstico', puntos: 2, descripcion: '8 pasos ordenados y lógicos' },
        { nombre: 'Esquema de red', puntos: 2, descripcion: 'Dibujo claro con componentes identificados' },
        { nombre: 'Proveedor vs local', puntos: 1, descripcion: 'Diferenciación clara con ejemplos' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-1ero-t1-tema10',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-004-t1-t10', temaTitulo: 'Proyecto Integrador: Técnico en Acción',
    titulo: 'Proyecto: Servicio técnico completo simulado',
    objetivo: 'Integrar todos los conocimientos del módulo en un caso práctico de soporte técnico.',
    indicaciones: [
      'Simula que eres técnico en una empresa. Un cliente te reporta: "Mi computadora está lenta, no tiene internet y hace ruidos extraños".',
      'Elabora un "Reporte de Servicio Técnico" completo con: datos del cliente, equipo, fallas reportadas, diagnóstico, plan de acción, ejecución, resultados y recomendaciones.',
      'Incluye en tu plan: mantenimiento preventivo, correctivo y configuración de red.',
      'Diseña una "Factura de servicio" con los conceptos cobrados (mano de obra, repuestos, tiempo).',
      'Reflexiona: ¿Qué habilidades técnicas y blandas usaste en este caso?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Reporte de servicio', puntos: 3, descripcion: 'Documento completo con todos los campos' },
        { nombre: 'Diagnóstico integral', puntos: 2, descripcion: 'Las 3 fallas analizadas con causas posibles' },
        { nombre: 'Plan de acción', puntos: 2, descripcion: 'Incluye preventivo, correctivo y red' },
        { nombre: 'Factura de servicio', puntos: 2, descripcion: 'Conceptos claros y precios realistas' },
        { nombre: 'Reflexión final', puntos: 1, descripcion: 'Análisis honesto de habilidades usadas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (proyecto completo)',
    duracion: '2_semanas', puntos: 10
  },

    // ============================================================
  // ⚡ MÓDULO: esp-005 (Fundamentos de Electricidad y Electrónica) - 1ero BTI
  // ============================================================
  {
    id: 'esp-005-1ero-t1-tema1',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-005-t1-t1', temaTitulo: 'El Átomo y la Corriente Eléctrica',
    titulo: 'Modelo atómico y el flujo de electrones',
    objetivo: 'Comprender la estructura del átomo y cómo se genera la corriente eléctrica.',
    indicaciones: [
      'Dibuja el modelo atómico de Bohr (núcleo con protones/neutrones y electrones en órbitas).',
      'Explica con tus palabras qué es un electrón libre y cómo se mueve.',
      'Define corriente eléctrica, voltaje y resistencia usando la analogía del agua (tubería, bomba, estrechamiento).',
      'Diferencia entre materiales conductores, aislantes y semiconductores con 2 ejemplos de cada uno.',
      'Concluye: ¿Por qué el cobre es el material más usado en los cables eléctricos?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Modelo atómico', puntos: 2, descripcion: 'Dibujo correcto con partes identificadas' },
        { nombre: 'Electrón libre', puntos: 2, descripcion: 'Explicación clara de su movimiento' },
        { nombre: 'Analogía del agua', puntos: 3, descripcion: 'V, I y R bien relacionados con la analogía' },
        { nombre: 'Tipos de materiales', puntos: 2, descripcion: '3 categorías con 2 ejemplos cada una' },
        { nombre: 'Conclusión', puntos: 1, descripcion: 'Reflexión fundamentada sobre el cobre' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas, dibujos a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-1ero-t1-tema2',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-005-t1-t2', temaTitulo: 'Magnitudes Eléctricas Básicas',
    titulo: 'Unidades y magnitudes: el lenguaje de la electricidad',
    objetivo: 'Identificar y convertir las unidades básicas de las magnitudes eléctricas.',
    indicaciones: [
      'Crea una tabla con las 3 magnitudes básicas: Voltaje (V), Corriente (I), Resistencia (R). Incluye: Unidad, Símbolo, Instrumento de medición.',
      'Realiza 5 conversiones de unidades (ej: 2.5 kV a V, 300 mA a A, 4.7 MΩ a Ω).',
      'Explica la diferencia entre Corriente Continua (CC/DC) y Corriente Alterna (CA/AC).',
      'Dibuja la forma de onda de la CC y la CA.',
      'Menciona 3 dispositivos que usen CC y 3 que usen CA en tu casa.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Tabla de magnitudes', puntos: 2, descripcion: '3 magnitudes con unidad, símbolo e instrumento' },
        { nombre: 'Conversiones', puntos: 3, descripcion: '5 conversiones correctas con procedimiento' },
        { nombre: 'CC vs CA', puntos: 2, descripcion: 'Diferencias claras y bien explicadas' },
        { nombre: 'Formas de onda', puntos: 2, descripcion: 'Dibujos correctos de ambas ondas' },
        { nombre: 'Ejemplos cotidianos', puntos: 1, descripcion: '6 dispositivos clasificados correctamente' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (tabla y gráficos)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-1ero-t1-tema3',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-005-t1-t3', temaTitulo: 'Ley de Ohm',
    titulo: 'Ejercicios prácticos de la Ley de Ohm',
    objetivo: 'Aplicar la fórmula V = I × R para resolver circuitos eléctricos básicos.',
    indicaciones: [
      'Escribe la fórmula de la Ley de Ohm y sus 3 despejes (V, I, R).',
      'Resuelve 5 ejercicios: 2 para hallar Voltaje, 2 para hallar Corriente y 1 para hallar Resistencia.',
      'Cada ejercicio debe incluir: Datos, Fórmula, Sustitución y Resultado con unidades.',
      'Dibuja el circuito esquemático correspondiente a cada ejercicio.',
      'Verifica tus resultados usando la calculadora virtual de la plataforma.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Fórmulas', puntos: 2, descripcion: 'Fórmula principal y 3 despejes correctos' },
        { nombre: 'Ejercicios resueltos', puntos: 4, descripcion: '5 ejercicios con procedimiento completo y unidades' },
        { nombre: 'Circuitos esquemáticos', puntos: 2, descripcion: 'Dibujos con simbología correcta' },
        { nombre: 'Verificación', puntos: 1, descripcion: 'Resultados coinciden con la calculadora virtual' },
        { nombre: 'Orden y limpieza', puntos: 1, descripcion: 'Trabajo organizado y legible' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas mínimo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-1ero-t1-tema4',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-005-t1-t4', temaTitulo: 'El Multímetro Digital',
    titulo: 'Guía de uso del multímetro',
    objetivo: 'Aprender a usar el multímetro para medir voltaje, corriente y resistencia de forma segura.',
    indicaciones: [
      'Dibuja un multímetro digital e identifica sus partes principales (pantalla, perilla, bornes, puntas).',
      'Explica cómo medir Voltaje DC (en paralelo) y Voltaje AC.',
      'Explica cómo medir Resistencia (con el circuito apagado).',
      'Describe los pasos para medir Corriente (en serie) y por qué es la medición más delicada.',
      'Crea un "Checklist de seguridad" de 5 puntos antes de usar el multímetro.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Partes del multímetro', puntos: 2, descripcion: 'Dibujo con 4 partes identificadas' },
        { nombre: 'Medición de Voltaje', puntos: 2, descripcion: 'Procedimiento DC y AC correcto' },
        { nombre: 'Medición de Resistencia', puntos: 2, descripcion: 'Procedimiento seguro (circuito apagado)' },
        { nombre: 'Medición de Corriente', puntos: 3, descripcion: 'Conexión en serie y precauciones explicadas' },
        { nombre: 'Checklist de seguridad', puntos: 1, descripcion: '5 normas de seguridad claras' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (guía ilustrada)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-1ero-t1-tema5',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-005-t1-t5', temaTitulo: 'Circuitos en Serie y Paralelo',
    titulo: 'Diseño y cálculo de circuitos básicos',
    objetivo: 'Diferenciar, dibujar y calcular circuitos en serie, paralelo y mixtos.',
    indicaciones: [
      'Dibuja un circuito en serie con 3 resistencias y escribe la fórmula de la Resistencia Total (Rt).',
      'Dibuja un circuito en paralelo con 3 resistencias y escribe la fórmula de la Rt.',
      'Resuelve un ejercicio de circuito en serie: Calcula Rt, I total y voltaje en cada resistencia.',
      'Resuelve un ejercicio de circuito en paralelo: Calcula Rt e I total.',
      'Menciona 2 ejemplos reales de circuitos en serie (ej: luces navideñas antiguas) y 2 en paralelo (ej: instalación de una casa).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Circuitos dibujados', puntos: 2, descripcion: 'Serie y paralelo con simbología correcta' },
        { nombre: 'Fórmulas de Rt', puntos: 2, descripcion: 'Fórmulas escritas correctamente' },
        { nombre: 'Ejercicio en serie', puntos: 2, descripcion: 'Cálculos de Rt, I y V correctos' },
        { nombre: 'Ejercicio en paralelo', puntos: 2, descripcion: 'Cálculos de Rt e I correctos' },
        { nombre: 'Ejemplos reales', puntos: 2, descripcion: '4 ejemplos válidos y bien clasificados' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-1ero-t1-tema6',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-005-t1-t6', temaTitulo: 'Código de Colores de Resistencias',
    titulo: 'Decodificando resistencias',
    objetivo: 'Leer el valor óhmico de las resistencias usando el código de colores.',
    indicaciones: [
      'Dibuja la tabla del código de colores de 4 bandas (Negro a Blanco, multiplicadores y tolerancia).',
      'Decodifica 5 resistencias dadas por el docente (ej: Rojo-Rojo-Marrón-Dorado = 220Ω ±5%).',
      'Codifica 5 valores dados a resistencias (ej: 4.7 kΩ ±5% = Amarillo-Violeta-Rojo-Dorado).',
      'Explica qué significa la 4ta banda (tolerancia) y por qué es importante.',
      'Mide 3 resistencias reales con el multímetro y compara el valor medido con el teórico.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Tabla de colores', puntos: 2, descripcion: 'Tabla completa y correcta' },
        { nombre: 'Decodificación', puntos: 3, descripcion: '5 resistencias leídas correctamente' },
        { nombre: 'Codificación', puntos: 2, descripcion: '5 valores traducidos a colores correctamente' },
        { nombre: 'Concepto de tolerancia', puntos: 1, descripcion: 'Explicación clara de la 4ta banda' },
        { nombre: 'Medición práctica', puntos: 2, descripcion: '3 mediciones con comparación de valores' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (tabla y ejercicios)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-1ero-t1-tema7',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-005-t1-t7', temaTitulo: 'Seguridad en el Taller de Electrónica',
    titulo: 'Normas de seguridad y prevención de riesgos',
    objetivo: 'Identificar riesgos eléctricos y aplicar normas de seguridad en el taller.',
    indicaciones: [
      'Enumera 5 riesgos eléctricos comunes en un taller (cortocircuito, sobrecarga, humedad, etc.).',
      'Describe el Equipo de Protección Personal (EPP) necesario para trabajar con electricidad.',
      'Explica qué hacer en caso de que un compañero reciba una descarga eléctrica.',
      'Diseña 3 señales de seguridad (Peligro, Precaución, Obligación) para el taller.',
      'Crea un "Contrato de seguridad" personal con 5 compromisos para cuidar tu integridad en el taller.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Riesgos identificados', puntos: 2, descripcion: '5 riesgos reales y bien descritos' },
        { nombre: 'EPP', puntos: 2, descripcion: 'Equipo de protección listado correctamente' },
        { nombre: 'Primeros auxilios', puntos: 2, descripcion: 'Protocolo de actuación ante descarga' },
        { nombre: 'Señales de seguridad', puntos: 2, descripcion: '3 señales dibujadas con significado correcto' },
        { nombre: 'Contrato personal', puntos: 2, descripcion: '5 compromisos claros y realistas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (señales a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-1ero-t1-tema8',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-005-t1-t8', temaTitulo: 'Herramientas del Taller de Electrónica',
    titulo: 'Conociendo las herramientas del técnico',
    objetivo: 'Identificar y describir el uso correcto de las herramientas básicas de electrónica.',
    indicaciones: [
      'Dibuja y describe el uso de 5 herramientas manuales (pinzas de punta, corte, destornilladores, pelacables).',
      'Explica cómo usar correctamente el cautín (soldador) y la punta de estaño.',
      'Describe el proceso de soldadura en 5 pasos (limpiar, calentar, aplicar estaño, retirar, enfriar).',
      'Menciona 3 errores comunes al soldar y cómo evitarlos (soldadura fría, exceso de estaño, quemar componente).',
      'Crea un "Glosario ilustrado" de 10 herramientas con su nombre y función.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Herramientas manuales', puntos: 2, descripcion: '5 herramientas dibujadas y descritas' },
        { nombre: 'Uso del cautín', puntos: 2, descripcion: 'Técnica de soldadura explicada' },
        { nombre: 'Proceso de soldadura', puntos: 3, descripcion: '5 pasos en orden correcto' },
        { nombre: 'Errores comunes', puntos: 2, descripcion: '3 errores con su solución' },
        { nombre: 'Glosario ilustrado', puntos: 1, descripcion: '10 herramientas con dibujos y funciones' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (3 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-1ero-t1-tema9',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-005-t1-t9', temaTitulo: 'Componentes Electrónicos Básicos',
    titulo: 'Ficha técnica de componentes electrónicos',
    objetivo: 'Identificar los componentes electrónicos pasivos y activos más comunes.',
    indicaciones: [
      'Elabora una ficha técnica para 5 componentes: Resistencia, Capacitor, Diodo, LED y Transistor NPN.',
      'Para cada componente incluye: Símbolo esquemático, Foto/dibujo real, Función principal y Unidad de medida.',
      'Explica la diferencia entre un componente pasivo y uno activo.',
      'Dibuja el símbolo esquemático de cada uno y etiquétalo con sus terminales (Ánodo, Cátodo, Base, Colector, Emisor).',
      'Menciona un dispositivo cotidiano donde se encuentre cada componente.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Fichas técnicas', puntos: 4, descripcion: '5 componentes con símbolo, foto, función y unidad' },
        { nombre: 'Pasivos vs Activos', puntos: 2, descripcion: 'Diferencia clara y bien explicada' },
        { nombre: 'Terminales', puntos: 2, descripcion: 'Símbolos con terminales correctamente etiquetados' },
        { nombre: 'Dispositivos cotidianos', puntos: 1, descripcion: '5 ejemplos reales y válidos' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Fichas ordenadas y visuales' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (fichas a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-1ero-t1-tema10',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '1ero', trimestre: 1, unidad: 1,
    temaId: 'esp-005-t1-t10', temaTitulo: 'Proyecto Integrador: Mi Primer Circuito',
    titulo: 'Proyecto: Construcción de un circuito LED básico',
    objetivo: 'Diseñar, calcular y construir un circuito simple aplicando la Ley de Ohm.',
    indicaciones: [
      'Diseña un circuito con una fuente de 9V (batería), un interruptor, una resistencia y un LED rojo.',
      'Calcula el valor de la resistencia necesaria para que el LED no se queme (Usa: Vled=2V, Iled=20mA).',
      'Dibuja el diagrama esquemático y el diagrama de conexión real (protoboard).',
      'Elabora una lista de materiales con cantidades y costos estimados.',
      'Escribe un reporte final: ¿Funcionó? ¿Qué aprendiste? ¿Qué dificultades tuviste?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Cálculo de resistencia', puntos: 3, descripcion: 'Aplicación correcta de la Ley de Ohm (R = 350Ω)' },
        { nombre: 'Diagramas', puntos: 3, descripcion: 'Esquemático y protoboard correctos' },
        { nombre: 'Lista de materiales', puntos: 1, descripcion: 'Materiales completos con costos' },
        { nombre: 'Reporte final', puntos: 2, descripcion: 'Reflexión honesta sobre el proceso' },
        { nombre: 'Funcionamiento', puntos: 1, descripcion: 'El circuito enciende correctamente (si es práctico)' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (proyecto completo)',
    duracion: '2_semanas', puntos: 10
  },

    // ============================================================
  // 📘 MÓDULO: gen-001 (Fundamentos de las TIC) - 2do BTI
  // ============================================================
  {
    id: 'gen-001-2do-t1-tema1',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-001-2do-t1-tema1', temaTitulo: 'Redes de Computadoras e Internet',
    titulo: 'Diseño de una red local para una pequeña empresa',
    objetivo: 'Diseñar una red LAN básica aplicando conceptos de topología, dispositivos y direccionamiento IP.',
    indicaciones: [
      'Investiga las topologías de red (estrella, bus, anillo, malla) y sus ventajas/desventajas.',
      'Diseña una red para una empresa con 10 computadoras, 1 servidor, 1 impresora y acceso a internet.',
      'Dibuja el diagrama de red usando simbología estándar (switch, router, cable UTP, etc.).',
      'Asigna direcciones IP privadas a cada dispositivo (usa el rango 192.168.1.x).',
      'Explica qué es DHCP, DNS y cómo funcionan en tu red diseñada.',
      'Calcula el costo estimado de los equipos necesarios (switch, router, cables, tarjetas de red).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Topologías analizadas', puntos: 2, descripcion: '4 topologías con ventajas y desventajas' },
        { nombre: 'Diagrama de red', puntos: 3, descripcion: 'Diseño completo con simbología correcta' },
        { nombre: 'Direccionamiento IP', puntos: 2, descripcion: '13 dispositivos con IPs válidas y organizadas' },
        { nombre: 'DHCP y DNS', puntos: 2, descripcion: 'Explicación clara de ambos servicios' },
        { nombre: 'Presupuesto', puntos: 1, descripcion: 'Costos realistas y detallados' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (diagrama a color + presupuesto)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-2do-t1-tema2',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-001-2do-t1-tema2', temaTitulo: 'Bases de Datos Relacionales',
    titulo: 'Diseño de una base de datos para una biblioteca escolar',
    objetivo: 'Diseñar un modelo entidad-relación básico y crear tablas normalizadas.',
    indicaciones: [
      'Define qué es una base de datos relacional y menciona 3 ejemplos de SGBD (MySQL, PostgreSQL, etc.).',
      'Identifica las entidades necesarias para una biblioteca: Libros, Autores, Estudiantes, Préstamos.',
      'Dibuja el diagrama Entidad-Relación (ER) con atributos y relaciones.',
      'Crea las tablas en papel con: nombre de tabla, campos, tipo de dato y clave primaria.',
      'Normaliza las tablas hasta la 2ª Forma Normal (2FN).',
      'Escribe 5 consultas SQL básicas (SELECT, INSERT, UPDATE, DELETE, JOIN).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Conceptos de BD', puntos: 2, descripcion: 'Definición clara y 3 SGBD mencionados' },
        { nombre: 'Diagrama ER', puntos: 3, descripcion: '4 entidades con relaciones correctas' },
        { nombre: 'Tablas normalizadas', puntos: 2, descripcion: 'Tablas en 2FN con claves primarias' },
        { nombre: 'Consultas SQL', puntos: 2, descripcion: '5 consultas sintácticamente correctas' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Diagramas limpios y ordenados' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (3 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-2do-t1-tema3',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-001-2do-t1-tema3', temaTitulo: 'Introducción a la Programación',
    titulo: 'Mi primer programa en Python: Calculadora de notas',
    objetivo: 'Escribir un programa básico en Python que calcule el promedio de notas de un estudiante.',
    indicaciones: [
      'Instala Python en tu computadora (o usa un editor online como Replit).',
      'Escribe un programa que pida al usuario ingresar 5 notas (de 0 a 10).',
      'El programa debe calcular el promedio y mostrar si el estudiante aprobó (>=7) o reprobó.',
      'Agrega validación: si la nota es menor a 0 o mayor a 10, pedir que la ingrese de nuevo.',
      'Comenta cada línea del código explicando qué hace.',
      'Toma una captura de pantalla del programa ejecutándose y pégala en tu cuaderno.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Código funcional', puntos: 4, descripcion: 'Programa ejecuta sin errores y calcula promedio' },
        { nombre: 'Validación de entrada', puntos: 2, descripcion: 'Rechaza notas fuera de rango' },
        { nombre: 'Comentarios', puntos: 2, descripcion: 'Cada línea explicada correctamente' },
        { nombre: 'Captura de pantalla', puntos: 1, descripcion: 'Evidencia de ejecución exitosa' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Código ordenado y legible' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (código + captura)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-2do-t1-tema4',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-001-2do-t1-tema4', temaTitulo: 'Diseño Web con HTML y CSS',
    titulo: 'Creación de mi primera página web personal',
    objetivo: 'Diseñar una página web básica usando HTML5 y CSS3.',
    indicaciones: [
      'Crea un archivo HTML con estructura semántica (header, nav, main, section, footer).',
      'Incluye: título, menú de navegación con 3 enlaces, sección "Sobre mí", sección "Mis hobbies" y pie de página.',
      'Aplica CSS para: cambiar colores de fondo, fuentes, agregar bordes y centrar contenido.',
      'Agrega al menos 2 imágenes (pueden ser de internet con URL directa).',
      'Crea un enlace a otra página web externa.',
      'Valida tu código HTML en validator.w3.org y corrige errores si los hay.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Estructura HTML', puntos: 3, descripcion: 'Uso correcto de etiquetas semánticas' },
        { nombre: 'Estilos CSS', puntos: 3, descripcion: 'Colores, fuentes y布局 aplicados' },
        { nombre: 'Imágenes y enlaces', puntos: 2, descripcion: '2 imágenes y 1 enlace externo funcional' },
        { nombre: 'Validación W3C', puntos: 1, descripcion: 'Código validado sin errores críticos' },
        { nombre: 'Creatividad', puntos: 1, descripcion: 'Diseño original y atractivo' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Archivo HTML + CSS (entregar en USB o correo)',
    duracion: '2_semanas', puntos: 10
  },
  {
    id: 'gen-001-2do-t1-tema5',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-001-2do-t1-tema5', temaTitulo: 'Multimedia Digital',
    titulo: 'Edición de imagen y video básico',
    objetivo: 'Aplicar técnicas básicas de edición de imagen y video usando herramientas gratuitas.',
    indicaciones: [
      'Descarga e instala GIMP (imagen) y DaVinci Resolve o Shotcut (video).',
      'Edita una imagen: recorta, ajusta brillo/contraste, agrega texto y exporta en JPG y PNG.',
      'Crea un video de 30 segundos: importa 3 clips, agrega transiciones, música de fondo y exporta en MP4.',
      'Explica la diferencia entre imágenes rasterizadas (JPG, PNG) y vectoriales (SVG, AI).',
      'Describe los formatos de video más comunes (MP4, AVI, MOV) y sus usos.',
      'Entrega: 1 imagen editada + 1 video de 30 segundos + documento explicativo.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Edición de imagen', puntos: 3, descripcion: 'Imagen con 4 ediciones aplicadas' },
        { nombre: 'Edición de video', puntos: 3, descripcion: 'Video de 30s con transiciones y audio' },
        { nombre: 'Conceptos teóricos', puntos: 2, descripcion: 'Diferencias raster/vectorial y formatos explicados' },
        { nombre: 'Documentación', puntos: 1, descripcion: 'Explicación clara del proceso' },
        { nombre: 'Creatividad', puntos: 1, descripcion: 'Trabajo original y bien presentado' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Archivos digitales (JPG, MP4) + documento PDF',
    duracion: '2_semanas', puntos: 10
  },
  {
    id: 'gen-001-2do-t1-tema6',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-001-2do-t1-tema6', temaTitulo: 'Seguridad Informática Avanzada',
    titulo: 'Análisis de vulnerabilidades y plan de seguridad',
    objetivo: 'Identificar vulnerabilidades comunes y diseñar un plan de seguridad para una pequeña empresa.',
    indicaciones: [
      'Investiga 5 tipos de ataques informáticos: Phishing, Ransomware, DDoS, Man-in-the-Middle, SQL Injection.',
      'Para cada ataque, describe: cómo funciona, qué daños causa y cómo prevenirlo.',
      'Diseña un "Plan de Seguridad" para una empresa de 20 empleados que incluye: políticas de contraseñas, backups, antivirus, firewall y capacitación.',
      'Explica qué es la autenticación de dos factores (2FA) y por qué es importante.',
      'Crea un "Protocolo de respuesta a incidentes" con 5 pasos a seguir si la empresa es hackeada.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Tipos de ataques', puntos: 3, descripcion: '5 ataques descritos con prevención' },
        { nombre: 'Plan de seguridad', puntos: 3, descripcion: '5 componentes del plan bien detallados' },
        { nombre: 'Autenticación 2FA', puntos: 2, descripcion: 'Explicación clara y ejemplos de uso' },
        { nombre: 'Protocolo de respuesta', puntos: 1, descripcion: '5 pasos lógicos y aplicables' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Documento profesional y ordenado' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (3-4 páginas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-001-2do-t1-tema7',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-001-2do-t1-tema7', temaTitulo: 'Comercio Electrónico',
    titulo: 'Plan de negocio para una tienda online',
    objetivo: 'Diseñar un plan básico de comercio electrónico para un emprendimiento.',
    indicaciones: [
      'Elige un producto o servicio para vender en línea (ej: ropa, comida, servicios de diseño).',
      'Describe el modelo de negocio: B2C, B2B, C2C o C2B.',
      'Investiga 3 plataformas de e-commerce (Shopify, WooCommerce, MercadoLibre) y compara sus costos y características.',
      'Diseña el flujo de compra: desde que el cliente ve el producto hasta que recibe el pedido.',
      'Explica qué es una pasarela de pago y menciona 2 ejemplos (PayPal, Stripe, Kushki).',
      'Crea un presupuesto inicial: dominio, hosting, plataforma, marketing (3 meses).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Modelo de negocio', puntos: 2, descripcion: 'Producto y modelo B2C/B2B bien definidos' },
        { nombre: 'Comparativa de plataformas', puntos: 2, descripcion: '3 plataformas comparadas con costos' },
        { nombre: 'Flujo de compra', puntos: 2, descripcion: 'Proceso completo desde vista hasta entrega' },
        { nombre: 'Pasarelas de pago', puntos: 2, descripcion: 'Concepto explicado y 2 ejemplos' },
        { nombre: 'Presupuesto', puntos: 2, descripcion: 'Costos realistas y detallados' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (plan de negocio)',
    duracion: '2_semanas', puntos: 10
  },
  {
    id: 'gen-001-2do-t1-tema8',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-001-2do-t1-tema8', temaTitulo: 'Tecnologías Emergentes',
    titulo: 'Investigación: Inteligencia Artificial e Internet de las Cosas',
    objetivo: 'Investigar y analizar el impacto de la IA y el IoT en la sociedad actual.',
    indicaciones: [
      'Define Inteligencia Artificial (IA) y menciona 3 aplicaciones cotidianas (Siri, Netflix, ChatGPT).',
      'Define Internet de las Cosas (IoT) y describe 5 dispositivos inteligentes (smart home, wearables).',
      'Investiga cómo la IA está transformando 3 industrias: salud, educación y transporte.',
      'Analiza los riesgos éticos de la IA: privacidad, desempleo, sesgos algorítmicos.',
      'Escribe un ensayo de 500 palabras: "¿La IA nos ayudará o nos reemplazará en el futuro?"',
      'Cita al menos 3 fuentes confiables (artículos, libros, papers).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Conceptos de IA e IoT', puntos: 2, descripcion: 'Definiciones claras con ejemplos' },
        { nombre: 'Impacto en industrias', puntos: 2, descripcion: '3 industrias analizadas con ejemplos' },
        { nombre: 'Riesgos éticos', puntos: 2, descripcion: '3 riesgos bien argumentados' },
        { nombre: 'Ensayo', puntos: 3, descripcion: '500 palabras con argumento sólido y citas' },
        { nombre: 'Fuentes', puntos: 1, descripcion: '3 fuentes confiables citadas correctamente' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (ensayo + referencias)',
    duracion: '2_semanas', puntos: 10
  },
  {
    id: 'gen-001-2do-t1-tema9',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-001-2do-t1-tema9', temaTitulo: 'Desarrollo de Aplicaciones Móviles',
    titulo: 'Diseño de una app móvil: wireframes y prototipo',
    objetivo: 'Diseñar la interfaz de una aplicación móvil usando wireframes y herramientas de prototipado.',
    indicaciones: [
      'Elige una idea de app (ej: app de tareas, app de recetas, app de fitness).',
      'Define el público objetivo y las 5 funciones principales de la app.',
      'Dibuja wireframes en papel de 5 pantallas: inicio, login, pantalla principal, perfil, configuración.',
      'Usa una herramienta gratuita (Figma, Adobe XD o Canva) para crear un prototipo interactivo.',
      'Escribe un documento de especificaciones: qué hace cada botón, qué datos se ingresan, qué se muestra.',
      'Presenta tu prototipo en clase (5 minutos de exposición).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Idea y funciones', puntos: 2, descripcion: 'App definida con 5 funciones claras' },
        { nombre: 'Wireframes', puntos: 2, descripcion: '5 pantallas dibujadas con elementos UI' },
        { nombre: 'Prototipo interactivo', puntos: 3, descripcion: 'Prototipo en Figma/XD funcional' },
        { nombre: 'Documento de especificaciones', puntos: 2, descripcion: 'Descripción detallada de interacciones' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Exposición clara de 5 minutos' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Prototipo digital + documento PDF',
    duracion: '2_semanas', puntos: 10
  },
  {
    id: 'gen-001-2do-t1-tema10',
    moduloId: 'gen-001', moduloNombre: 'Fundamentos de las TIC',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-001-2do-t1-tema10', temaTitulo: 'Proyecto Integrador: Solución Tecnológica',
    titulo: 'Proyecto: Desarrollo de una solución TIC para un problema real',
    objetivo: 'Integrar todos los conocimientos del módulo para proponer una solución tecnológica completa.',
    indicaciones: [
      'Identifica un problema real en tu institución o comunidad (ej: falta de comunicación, procesos manuales, desorganización).',
      'Propón una solución tecnológica: puede ser una app, una página web, una base de datos o una red.',
      'Elabora un documento completo que incluya: descripción del problema, solución propuesta, tecnologías a usar, diagramas (red, BD, wireframes), presupuesto y cronograma.',
      'Crea un prototipo funcional (puede ser una página web básica, un mockup en Figma o un diagrama de red detallado).',
      'Presenta tu proyecto en clase (10 minutos) con diapositivas y demostración del prototipo.',
      'Reflexiona: ¿Qué aprendiste? ¿Qué dificultades tuviste? ¿Cómo mejorarías tu solución?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Identificación del problema', puntos: 2, descripcion: 'Problema real bien descrito' },
        { nombre: 'Solución propuesta', puntos: 2, descripcion: 'Solución tecnológica viable y creativa' },
        { nombre: 'Documentación técnica', puntos: 3, descripcion: 'Diagramas, presupuesto y cronograma completos' },
        { nombre: 'Prototipo funcional', puntos: 2, descripcion: 'Demostración del prototipo en clase' },
        { nombre: 'Reflexión final', puntos: 1, descripcion: 'Análisis honesto del aprendizaje' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF + Prototipo + Presentación',
    duracion: '3_semanas', puntos: 10
  },

    // ============================================================
  // 🧠 MÓDULO: gen-002 (Pensamiento Computacional) - 2do BTI
  // ============================================================
  {
    id: 'gen-002-2do-t1-tema1',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-002-2do-t1-tema1', temaTitulo: 'Estructuras de Control Anidadas',
    titulo: 'El laberinto lógico: condiciones y bucles anidados',
    objetivo: 'Diseñar algoritmos que combinen estructuras de repetición y selección de forma anidada.',
    indicaciones: [
      'Escribe un algoritmo que simule un cajero automático: pide PIN (máx. 3 intentos) y luego un menú de opciones (retiro, consulta, salida).',
      'Utiliza un bucle "Mientras" para los intentos y un "Según" (Switch) para el menú.',
      'Dibuja el diagrama de flujo completo de este algoritmo.',
      'Haz una prueba de escritorio con 2 escenarios: uno con PIN correcto al primer intento y otro con 3 intentos fallidos.',
      'Explica por qué anidar estructuras hace que los programas sean más potentes pero también más difíciles de leer.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Algoritmo anidado', puntos: 3, descripcion: 'Uso correcto de bucle y condición anidada' },
        { nombre: 'Diagrama de flujo', puntos: 3, descripcion: 'Simbología correcta y flujo lógico sin cruces' },
        { nombre: 'Prueba de escritorio', puntos: 2, descripcion: '2 escenarios ejecutados paso a paso' },
        { nombre: 'Análisis crítico', puntos: 1, descripcion: 'Reflexión válida sobre la complejidad' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden, limpieza y ortografía' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-2do-t1-tema2',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-002-2do-t1-tema2', temaTitulo: 'Estructuras de Datos: Arreglos y Listas',
    titulo: 'Gestor de inventario con listas',
    objetivo: 'Aplicar arreglos o listas para almacenar, buscar y modificar conjuntos de datos.',
    indicaciones: [
      'Diseña un algoritmo que permita ingresar los nombres y precios de 5 productos en dos listas paralelas (o una lista de objetos).',
      'Agrega una función o bloque que permita buscar un producto por su nombre y mostrar su precio.',
      'Agrega una opción para calcular y mostrar el precio promedio de todos los productos.',
      'Escribe el pseudocódigo completo de este gestor.',
      'Dibuja cómo se vería la memoria (las listas) después de ingresar los 5 productos.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Uso de listas/arreglos', puntos: 3, descripcion: 'Almacenamiento correcto de datos múltiples' },
        { nombre: 'Búsqueda de datos', puntos: 2, descripcion: 'Lógica de búsqueda implementada' },
        { nombre: 'Cálculo de promedio', puntos: 2, descripcion: 'Recorrido de lista y operación matemática correcta' },
        { nombre: 'Representación en memoria', puntos: 2, descripcion: 'Dibujo claro de la estructura de datos' },
        { nombre: 'Pseudocódigo', puntos: 1, descripcion: 'Sintaxis y estructura correctas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-2do-t1-tema3',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-002-2do-t1-tema3', temaTitulo: 'Modularidad y Funciones',
    titulo: 'La fábrica de código: dividiendo para vencer',
    objetivo: 'Comprender y aplicar el concepto de funciones para reutilizar código y organizar programas.',
    indicaciones: [
      'Explica con tus palabras qué es una función, qué son los parámetros y qué es el valor de retorno.',
      'Toma el algoritmo de la "Calculadora de notas" del año pasado y divídelo en 3 funciones: `pedir_notas()`, `calcular_promedio(n1, n2, n3)` y `determinar_estado(promedio)`.',
      'Escribe el pseudocódigo mostrando la llamada a estas funciones desde el programa principal.',
      'Menciona 2 ventajas de usar funciones en lugar de escribir todo el código en un solo bloque.',
      'Dibuja un diagrama de flujo que muestre cómo el programa principal "salta" a la función y regresa.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Conceptos teóricos', puntos: 2, descripcion: 'Definiciones claras de función, parámetro y retorno' },
        { nombre: 'Refactorización', puntos: 3, descripcion: 'Código dividido correctamente en 3 funciones' },
        { nombre: 'Llamada a funciones', puntos: 2, descripcion: 'Pseudocódigo principal que invoca las funciones' },
        { nombre: 'Ventajas de la modularidad', puntos: 2, descripcion: '2 ventajas bien fundamentadas' },
        { nombre: 'Diagrama de flujo', puntos: 1, descripcion: 'Representación gráfica del flujo de ejecución' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (diagrama y pseudocódigo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-2do-t1-tema4',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-002-2do-t1-tema4', temaTitulo: 'Introducción a la Programación Orientada a Objetos (POO)',
    titulo: 'Modelando el mundo real: Clases y Objetos',
    objetivo: 'Identificar y diseñar clases, objetos, atributos y métodos a partir de problemas del mundo real.',
    indicaciones: [
      'Define qué es una Clase y qué es un Objeto, usando la analogía del "plano de una casa" y la "casa construida".',
      'Diseña una clase llamada `Estudiante` con al menos 4 atributos (ej: nombre, edad, carrera, promedio) y 2 métodos (ej: `estudiar()`, `mostrar_datos()`).',
      'Crea 3 "instancias" (objetos) de esa clase con datos diferentes.',
      'Diseña una clase `Computadora` con sus atributos y métodos.',
      'Explica qué significa "Encapsulamiento" en términos sencillos.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Definiciones y analogía', puntos: 2, descripcion: 'Clase y Objeto bien diferenciados' },
        { nombre: 'Clase Estudiante', puntos: 3, descripcion: '4 atributos y 2 métodos coherentes' },
        { nombre: 'Instanciación', puntos: 2, descripcion: '3 objetos creados con datos válidos' },
        { nombre: 'Clase Computadora', puntos: 2, descripcion: 'Diseño completo de la segunda clase' },
        { nombre: 'Concepto de Encapsulamiento', puntos: 1, descripcion: 'Explicación clara y con ejemplo' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-2do-t1-tema5',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-002-2do-t1-tema5', temaTitulo: 'Depuración Avanzada y Pruebas',
    titulo: 'Cazador de bugs profesional',
    objetivo: 'Desarrollar habilidades para identificar errores lógicos y crear casos de prueba.',
    indicaciones: [
      'El docente te proporcionará un pseudocódigo con 3 errores lógicos (no de sintaxis).',
      'Ejecuta el código mentalmente (prueba de escritorio) para encontrar dónde falla.',
      'Escribe un "Reporte de Bug" que incluya: Descripción del error, Línea donde ocurre, Causa probable y Solución.',
      'Diseña 3 "Casos de Prueba" (entradas específicas) para verificar que tu código corregido funciona en escenarios normales y extremos.',
      'Escribe el código final corregido y limpio.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Identificación de errores', puntos: 3, descripcion: 'Los 3 errores lógicos encontrados' },
        { nombre: 'Reporte de Bug', puntos: 3, descripcion: 'Formato profesional con causa y solución' },
        { nombre: 'Casos de prueba', puntos: 2, descripcion: '3 escenarios (incluyendo uno límite) bien diseñados' },
        { nombre: 'Código corregido', puntos: 1, descripcion: 'Algoritmo final funcional' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden y claridad en el reporte' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (reporte y código)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-2do-t1-tema6',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-002-2do-t1-tema6', temaTitulo: 'Eficiencia Algorítmica Básica',
    titulo: 'Carrera de algoritmos: ¿Cuál es más rápido?',
    objetivo: 'Comprender que existen múltiples formas de resolver un problema y algunas son más eficientes que otras.',
    indicaciones: [
      'Imagina que debes buscar un nombre en una guía telefónica de 1000 páginas ordenadas alfabéticamente.',
      'Escribe el Algoritmo A: Búsqueda lineal (revisar página por página desde el inicio).',
      'Escribe el Algoritmo B: Búsqueda binaria (abrir por la mitad, descartar la mitad que no sirve, repetir).',
      'Simula ambos algoritmos buscando un nombre que está en la página 900. Cuenta cuántos "pasos" dio cada uno.',
      'Concluye: ¿Por qué la eficiencia es crucial cuando se manejan millones de datos?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Algoritmo de búsqueda lineal', puntos: 2, descripcion: 'Descripción paso a paso correcta' },
        { nombre: 'Algoritmo de búsqueda binaria', puntos: 3, descripcion: 'Lógica de dividir y conquistar bien aplicada' },
        { nombre: 'Simulación y conteo', puntos: 3, descripcion: 'Comparación de pasos realizada correctamente' },
        { nombre: 'Conclusión sobre eficiencia', puntos: 1, descripcion: 'Reflexión válida sobre el manejo de grandes datos' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden y claridad' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-2do-t1-tema7',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-002-2do-t1-tema7', temaTitulo: 'Introducción a la Recursividad',
    titulo: 'El espejo infinito: entendiendo la recursividad',
    objetivo: 'Comprender el concepto de que una función puede llamarse a sí misma para resolver un problema.',
    indicaciones: [
      'Define qué es la recursividad y cuáles son sus dos partes esenciales: el "caso base" y el "paso recursivo".',
      'Escribe una función recursiva en pseudocódigo para calcular el Factorial de un número (ej: 5! = 5 x 4 x 3 x 2 x 1).',
      'Haz una prueba de escritorio detallada de `factorial(3)` mostrando cómo se apilan las llamadas y cómo se resuelven al regresar.',
      'Menciona un ejemplo de la vida real que sea recursivo (ej: muñecas rusas, reflejo entre dos espejos).',
      'Explica qué pasaría si olvidas poner el "caso base" (pista: desbordamiento de pila).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Definición y partes', puntos: 2, descripcion: 'Caso base y paso recursivo bien explicados' },
        { nombre: 'Pseudocódigo recursivo', puntos: 3, descripcion: 'Función factorial escrita correctamente' },
        { nombre: 'Prueba de escritorio', puntos: 3, descripcion: 'Despliegue y replegamiento de llamadas bien detallado' },
        { nombre: 'Ejemplo de la vida real', puntos: 1, descripcion: 'Analogía válida y creativa' },
        { nombre: 'Consecuencia de no tener caso base', puntos: 1, descripcion: 'Explicación del bucle infinito/error' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (diagrama de apilamiento)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-2do-t1-tema8',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-002-2do-t1-tema8', temaTitulo: 'Automatización de Tareas',
    titulo: 'El asistente digital: automatizando lo repetitivo',
    objetivo: 'Diseñar un script o algoritmo que automatice una tarea manual y repetitiva.',
    indicaciones: [
      'Identifica una tarea repetitiva en tu vida o en la institución (ej: renombrar 50 archivos, calcular el promedio de 30 estudiantes, enviar el mismo correo).',
      'Diseña el algoritmo paso a paso que resolvería esta tarea automáticamente.',
      'Incluye en tu algoritmo el manejo de errores (ej: ¿qué pasa si un archivo no existe? ¿qué pasa si una nota está vacía?).',
      'Si sabes programar (Python, JS), escribe el script real. Si no, usa pseudocódigo avanzado.',
      'Calcula: ¿Cuánto tiempo ahorrarias con este script si la tarea se hiciera 100 veces?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Identificación de la tarea', puntos: 2, descripcion: 'Problema repetitivo bien definido' },
        { nombre: 'Algoritmo de automatización', puntos: 3, descripcion: 'Lógica clara y completa' },
        { nombre: 'Manejo de errores', puntos: 2, descripcion: 'Condiciones para evitar fallos del script' },
        { nombre: 'Cálculo de ahorro', puntos: 2, descripcion: 'Estimación de tiempo realista' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Documento ordenado y profesional' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF o Cuaderno',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-2do-t1-tema9',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-002-2do-t1-tema9', temaTitulo: 'Lógica de Datos y Consultas',
    titulo: 'El cerebro detrás de la base de datos',
    objetivo: 'Aplicar lógica computacional para filtrar, ordenar y relacionar conjuntos de datos.',
    indicaciones: [
      'Dadas dos listas: `Estudiantes` (ID, Nombre) y `Notas` (ID_Estudiante, Materia, Nota).',
      'Escribe el algoritmo (pseudocódigo) para mostrar el nombre y la nota de un estudiante específico (simulando un JOIN).',
      'Escribe el algoritmo para ordenar la lista de `Notas` de mayor a menor (puedes describir la lógica de "Ordenamiento de Burbuja" o similar).',
      'Dibuja el resultado final de ambas operaciones con datos de ejemplo.',
      'Explica por qué es importante que los datos estén bien estructurados para que los algoritmos funcionen.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Algoritmo de unión (JOIN)', puntos: 3, descripcion: 'Lógica correcta para cruzar las dos listas' },
        { nombre: 'Algoritmo de ordenamiento', puntos: 3, descripcion: 'Descripción lógica válida de un método de ordenamiento' },
        { nombre: 'Datos de ejemplo', puntos: 2, descripcion: 'Resultado final dibujado correctamente' },
        { nombre: 'Reflexión sobre estructura', puntos: 1, descripcion: 'Explicación coherente sobre la calidad de los datos' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden y claridad' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-002-2do-t1-tema10',
    moduloId: 'gen-002', moduloNombre: 'Pensamiento Computacional',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-002-2do-t1-tema10', temaTitulo: 'Proyecto Integrador: Mini-Sistema de Consola',
    titulo: 'Proyecto: Desarrollo de un sistema de gestión escolar',
    objetivo: 'Integrar listas, funciones, ciclos y validaciones en un programa completo y funcional.',
    indicaciones: [
      'Diseña un programa (en Python, JS o pseudocódigo avanzado) que gestione una pequeña lista de estudiantes.',
      'El programa debe tener un menú principal con: 1. Agregar estudiante, 2. Mostrar todos, 3. Buscar por nombre, 4. Salir.',
      'Debe usar funciones para cada opción del menú.',
      'Debe validar que el usuario no ingrese opciones inválidas en el menú.',
      'Presenta tu código funcionando en clase y explica la estructura de tu programa (qué función hace qué).',
      'Escribe un manual de usuario de 1 página explicando cómo usar tu sistema.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Funcionalidad del menú', puntos: 3, descripcion: 'Las 4 opciones funcionan correctamente' },
        { nombre: 'Uso de funciones y listas', puntos: 3, descripcion: 'Código modular y uso correcto de estructuras de datos' },
        { nombre: 'Validación de datos', puntos: 2, descripcion: 'El programa no se rompe con entradas erróneas' },
        { nombre: 'Manual de usuario', puntos: 1, descripcion: 'Guía clara de 1 página' },
        { nombre: 'Exposición en clase', puntos: 1, descripcion: 'Explicación clara del código y estructura' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Código fuente + Manual de usuario (PDF)',
    duracion: '2_semanas', puntos: 10
  },

    // ============================================================
  // ⚖️ MÓDULO: gen-003 (Ética, Legislación y Ciudadanía Digital) - 2do BTI
  // ============================================================
  {
    id: 'gen-003-2do-t1-tema1',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-003-2do-t1-tema1', temaTitulo: 'Ética en la Inteligencia Artificial y Deepfakes',
    titulo: 'La verdad en la era de la IA sintética',
    objetivo: 'Analizar los dilemas éticos y legales que plantean los deepfakes y la generación de contenido por IA.',
    indicaciones: [
      'Define qué es un "deepfake" y cómo funciona a grandes rasgos (redes neuronales).',
      'Investiga 2 casos reales de deepfakes que hayan causado impacto social o político.',
      'Debate ético: Escribe un ensayo de 15 líneas sobre "¿Debería ser ilegal crear deepfakes, incluso con fines de sátira?"',
      'Enumera 3 herramientas o métodos para detectar si una imagen o video es generado por IA.',
      'Propón una norma o ley hipotética que regule el uso de la IA generativa en tu país.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de deepfake', puntos: 2, descripcion: 'Explicación técnica clara y accesible' },
        { nombre: 'Casos reales', puntos: 2, descripcion: '2 casos bien documentados con fuentes' },
        { nombre: 'Ensayo ético', puntos: 3, descripcion: 'Argumentación sólida y postura bien definida' },
        { nombre: 'Detección', puntos: 2, descripcion: '3 métodos o herramientas válidas' },
        { nombre: 'Propuesta de ley', puntos: 1, descripcion: 'Norma coherente y aplicable' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (ensayo + propuestas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-2do-t1-tema2',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-003-2do-t1-tema2', temaTitulo: 'Derechos Digitales y Neutralidad de la Red',
    titulo: 'Defensores de la Neutralidad de la Red',
    objetivo: 'Comprender la neutralidad de la red como un derecho digital fundamental y sus amenazas.',
    indicaciones: [
      'Explica con tus palabras qué es la "Neutralidad de la Red".',
      'Investiga qué país o empresa ha intentado violar este principio y qué consecuencias tuvo.',
      'Crea una infografía que explique a un ciudadano común por qué la neutralidad de la red le afecta en su vida diaria.',
      'Menciona 3 derechos digitales reconocidos por la ONU o la Constitución de tu país.',
      'Concluye: ¿El acceso a internet debería ser considerado un derecho humano básico?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de neutralidad', puntos: 2, descripcion: 'Definición clara y precisa' },
        { nombre: 'Caso de estudio', puntos: 2, descripcion: 'Ejemplo real de violación bien investigado' },
        { nombre: 'Infografía', puntos: 3, descripcion: 'Diseño visual claro, atractivo y didá ared' },
        { nombre: 'Derechos digitales', puntos: 2, descripcion: '3 derechos citados correctamente' },
        { nombre: 'Conclusión', puntos: 1, descripcion: 'Reflexión fundamentada sobre internet como DDHH' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (infografía a color)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-2do-t1-tema3',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-003-2do-t1-tema3', temaTitulo: 'Economía de la Atención y Salud Mental Digital',
    titulo: 'Auditoría de mi bienestar digital',
    objetivo: 'Analizar cómo las plataformas diseñan sus algoritmos para retener la atención y proponer estrategias de bienestar.',
    indicaciones: [
      'Revisa el "Tiempo en pantalla" de tu celular de la última semana y anota las 3 apps más usadas.',
      'Investiga qué es el "diseño persuasivo" (dark patterns) y da 2 ejemplos en redes sociales.',
      'Define el concepto de "doomscrolling" y cómo afecta la salud mental.',
      'Diseña tu propio "Plan de Desconexión Digital" con 5 reglas realistas para aplicar durante una semana.',
      'Reflexiona: ¿Eres el usuario o eres el producto?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Auditoría personal', puntos: 2, descripcion: 'Datos reales de tiempo en pantalla analizados' },
        { nombre: 'Diseño persuasivo', puntos: 2, descripcion: 'Concepto explicado con 2 ejemplos claros' },
        { nombre: 'Doomscrolling', puntos: 2, descripcion: 'Definición y impacto en la salud mental' },
        { nombre: 'Plan de desconexión', puntos: 3, descripcion: '5 reglas realistas, medibles y aplicables' },
        { nombre: 'Reflexión final', puntos: 1, descripcion: 'Análisis crítico sobre el modelo de negocio' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-2do-t1-tema4',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-003-2do-t1-tema4', temaTitulo: 'Monetización de Datos Personales',
    titulo: 'El costo de lo "gratuito": leyendo la letra pequeña',
    objetivo: 'Comprender cómo las empresas recopilan, analizan y venden los datos de los usuarios.',
    indicaciones: [
      'Elige una app o red social que uses gratis (ej: TikTok, Instagram, un juego móvil).',
      'Busca y resume su "Política de Privacidad": ¿Qué datos recopilan? ¿Con quién los comparten?',
      'Explica el concepto de "Capitalismo de Vigilancia" (Shoshana Zuboff).',
      'Diseña un "Semáforo de Privacidad": Rojo (datos que nunca daría), Amarillo (datos con cuidado), Verde (datos públicos).',
      'Propón 3 acciones concretas para reducir tu huella de datos hoy mismo.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Análisis de política', puntos: 3, descripcion: 'Resumen preciso de recopilación y compartir datos' },
        { nombre: 'Capitalismo de vigilancia', puntos: 2, descripcion: 'Concepto explicado con sus propias palabras' },
        { nombre: 'Semáforo de privacidad', puntos: 2, descripcion: 'Clasificación lógica y bien justificada' },
        { nombre: 'Acciones de reducción', puntos: 2, descripcion: '3 pasos prácticos y efectivos' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden, limpieza y claridad' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (análisis y semáforo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-2do-t1-tema5',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-003-2do-t1-tema5', temaTitulo: 'Ciberactivismo vs. Cibercrimen',
    titulo: 'La delgada línea entre el hacktivismo y el delito',
    objetivo: 'Diferenciar entre el uso ético de la tecnología para el cambio social y las acciones ilegales.',
    indicaciones: [
      'Define "Hacktivismo" y menciona 2 grupos o casos históricos (ej: Anonymous, WikiLeaks).',
      'Analiza un caso: ¿Es ético hackear una empresa que contamina el medio ambiente para exponer sus datos?',
      'Diferencia entre "Hacker de Sombrero Blanco" (ético), "Sombrero Negro" (malicioso) y "Sombrero Gris".',
      'Escribe un decálogo de "Ética para Hackers" basado en principios de responsabilidad y no daño.',
      'Concluye: ¿El fin justifica los medios en el ciberespacio?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de hacktivismo', puntos: 2, descripcion: 'Definición y 2 casos históricos' },
        { nombre: 'Análisis de caso', puntos: 3, descripcion: 'Argumentación ética sólida sobre el dilema' },
        { nombre: 'Tipos de hackers', puntos: 2, descripcion: 'Diferenciación clara de los 3 sombreros' },
        { nombre: 'Decálogo ético', puntos: 2, descripcion: '10 principios coherentes y bien redactados' },
        { nombre: 'Conclusión', puntos: 1, descripcion: 'Reflexión crítica sobre fines y medios' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (análisis y decálogo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-2do-t1-tema6',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-003-2do-t1-tema6', temaTitulo: 'Propiedad Intelectual en la Era de la IA',
    titulo: '¿De quién es la obra? Derechos de autor y algoritmos',
    objetivo: 'Debatir y analizar los vacíos legales sobre la autoría de contenido generado por Inteligencia Artificial.',
    indicaciones: [
      'Investiga: Si una IA genera una imagen o un texto, ¿quién es el dueño de los derechos de autor? (Busca casos legales recientes).',
      'Explica la diferencia entre "Dominio Público", "Copyright" y "Creative Commons".',
      'Crea una imagen usando una IA gratuita (ej: Bing Image Creator) y otra dibujada por ti sobre el mismo tema.',
      'Escribe un párrafo comparando el esfuerzo, la originalidad y el valor de ambas.',
      'Propón una solución legal justa para regular el arte y texto generado por IA.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Investigación legal', puntos: 3, descripcion: 'Casos reales sobre autoría de IA bien citados' },
        { nombre: 'Licencias', puntos: 2, descripcion: 'Diferencias entre Dominio Público, Copyright y CC' },
        { nombre: 'Comparación práctica', puntos: 2, descripcion: 'Análisis honesto entre obra IA y obra humana' },
        { nombre: 'Propuesta legal', puntos: 2, descripcion: 'Solución innovadora y bien argumentada' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Orden y claridad en la entrega' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (imágenes + análisis)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-2do-t1-tema7',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-003-2do-t1-tema7', temaTitulo: 'Impacto Ambiental de la Tecnología',
    titulo: 'La huella de carbono digital y la obsolescencia programada',
    objetivo: 'Concientizar sobre el impacto ecológico de la tecnología y promover el consumo responsable.',
    indicaciones: [
      'Define "Obsolescencia Programada" y da 2 ejemplos de productos tecnológicos que la sufran.',
      'Investiga cuánta agua y energía consume un centro de datos (data center) de IA al día.',
      'Define qué son los "RAEE" (Residuos de Aparatos Eléctricos y Electrónicos) y cómo se deben reciclar en tu país.',
      'Diseña una campaña de "Tecnología Verde" con 5 consejos para reducir tu huella de carbono digital.',
      'Reflexiona: ¿Es sostenible el ritmo actual de renovación de dispositivos?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Obsolescencia programada', puntos: 2, descripcion: 'Concepto y 2 ejemplos claros' },
        { nombre: 'Impacto de Data Centers', puntos: 2, descripcion: 'Datos reales de consumo energético/hídrico' },
        { nombre: 'RAEE', puntos: 2, descripcion: 'Definición y método de reciclaje local' },
        { nombre: 'Campaña Tecnología Verde', puntos: 3, descripcion: '5 consejos prácticos y bien presentados' },
        { nombre: 'Reflexión', puntos: 1, descripcion: 'Análisis crítico sobre la sostenibilidad' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (campaña visual)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-2do-t1-tema8',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-003-2do-t1-tema8', temaTitulo: 'Biometría y Vigilancia Masiva',
    titulo: 'El debate: Seguridad vs. Privacidad',
    objetivo: 'Analizar los dilemas éticos del uso de reconocimiento facial y datos biométricos por gobiernos y empresas.',
    indicaciones: [
      'Define qué son los datos biométricos (huella, rostro, iris, voz).',
      'Investiga un país o ciudad que use reconocimiento facial masivo en espacios públicos y sus resultados.',
      'Organiza un "Debate escrito": Escribe 3 argumentos a favor (seguridad, eficiencia) y 3 en contra (privacidad, sesgos raciales, Estado vigilante).',
      'Explica qué es el "Consentimiento Informado" en la recolección de datos biométricos.',
      'Concluye con tu postura personal: ¿Dónde trazamos la línea?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Datos biométricos', puntos: 2, descripcion: 'Definición y ejemplos correctos' },
        { nombre: 'Caso de vigilancia', puntos: 2, descripcion: 'Investigación real y documentada' },
        { nombre: 'Debate escrito', puntos: 3, descripcion: '3 argumentos a favor y 3 en contra sólidos' },
        { nombre: 'Consentimiento informado', puntos: 2, descripcion: 'Concepto aplicado al contexto biométrico' },
        { nombre: 'Postura personal', puntos: 1, descripcion: 'Conclusión bien fundamentada' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-2do-t1-tema9',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-003-2do-t1-tema9', temaTitulo: 'Ética Profesional en TI',
    titulo: 'El código deontológico del técnico en informática',
    objetivo: 'Conocer y aplicar los principios éticos que rigen la profesión de la tecnología a nivel mundial.',
    indicaciones: [
      'Investiga el "Código de Ética y Conducta Profesional" de la ACM (Association for Computing Machinery) o IEEE.',
      'Resume los 4 principios morales imperativos de la ACM.',
      'Analiza un dilema profesional: "Tu jefe te pide instalar software pirata en la empresa para ahorrar costos. ¿Qué haces?"',
      'Escribe cómo aplicarías el principio de "Confidencialidad" al manejar datos de clientes en un taller de soporte.',
      'Redacta tu propio "Juramento del Técnico en Informática" de 5 puntos.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Código ACM/IEEE', puntos: 2, descripcion: 'Investigación y resumen de los 4 principios' },
        { nombre: 'Análisis del dilema', puntos: 3, descripcion: 'Solución ética bien argumentada y profesional' },
        { nombre: 'Confidencialidad', puntos: 2, descripcion: 'Aplicación práctica en el entorno laboral' },
        { nombre: 'Juramento personal', puntos: 2, descripcion: '5 puntos comprometidos y realistas' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Documento formal y bien redactado' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (análisis y juramento)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'gen-003-2do-t1-tema10',
    moduloId: 'gen-003', moduloNombre: 'Ética, Legislación y Ciudadanía Digital',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'gen-003-2do-t1-tema10', temaTitulo: 'Proyecto Integrador: Política de Uso Ético',
    titulo: 'Proyecto: Diseño de un Código de Ética Digital para la institución',
    objetivo: 'Aplicar todos los conocimientos del módulo para crear una política real y aplicable en su entorno educativo.',
    indicaciones: [
      'Identifica 3 problemas éticos/digitales reales en tu institución (ej: uso de celulares en clase, ciberacoso, plagio en tareas).',
      'Redacta un "Código de Ética Digital Institucional" con 10 artículos claros (derechos y deberes de estudiantes y docentes).',
      'Diseña un mecanismo de aplicación: ¿Qué pasa si se incumple? (sanciones formativas, no solo punitivas).',
      'Crea un video corto (1-2 min) o una presentación tipo "Pitch" para vender tu código al rector/a.',
      'Reflexiona: ¿Cómo cambia tu comportamiento al ser tú quien escribe las reglas?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Identificación de problemas', puntos: 2, descripcion: '3 problemas reales y bien descritos' },
        { nombre: 'Código de 10 artículos', puntos: 3, descripcion: 'Normas claras, justas y redactadas formalmente' },
        { nombre: 'Mecanismo de aplicación', puntos: 2, descripcion: 'Sanciones formativas y coherentes' },
        { nombre: 'Video o Pitch', puntos: 2, descripcion: 'Presentación persuasiva y profesional' },
        { nombre: 'Reflexión final', puntos: 1, descripcion: 'Análisis maduro sobre la responsabilidad de crear reglas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF + Video/Presentación',
    duracion: '2_semanas', puntos: 10
  },

    // ============================================================
  // 💻 MÓDULO: esp-001 (Sistemas Operativos y Aplicaciones) - 2do BTI
  // ============================================================
  {
    id: 'esp-001-2do-t1-tema1',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-001-2do-t1-tema1', temaTitulo: 'Gestión Avanzada de Usuarios y Permisos',
    titulo: 'Administración de cuentas y permisos NTFS/ext4',
    objetivo: 'Configurar usuarios, grupos y aplicar políticas de seguridad y permisos de archivos en un SO.',
    indicaciones: [
      'Crea 3 usuarios locales y 1 grupo llamado "Estudiantes_TI" en tu sistema operativo.',
      'Asigna los 3 usuarios al grupo creado.',
      'Crea una carpeta llamada "Proyectos_Reservados" y configura permisos para que solo el grupo "Estudiantes_TI" pueda leer y escribir, y el resto de usuarios no tenga acceso.',
      'Toma capturas de pantalla de cada paso (creación de usuarios, asignación de grupo y configuración de permisos).',
      'Explica la diferencia entre permisos de "Lectura", "Escritura" y "Control Total".'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Creación de usuarios y grupos', puntos: 3, descripcion: '3 usuarios y 1 grupo creados correctamente' },
        { nombre: 'Asignación de membresía', puntos: 2, descripcion: 'Usuarios asignados al grupo correctamente' },
        { nombre: 'Configuración de permisos', puntos: 3, descripcion: 'Carpeta con permisos restringidos según la consigna' },
        { nombre: 'Evidencia fotográfica', puntos: 1, descripcion: 'Capturas claras de cada paso' },
        { nombre: 'Explicación teórica', puntos: 1, descripcion: 'Diferencias de permisos bien explicadas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF con capturas de pantalla',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-2do-t1-tema2',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-001-2do-t1-tema2', temaTitulo: 'Línea de Comandos (CLI) y Automatización',
    titulo: 'Scripting básico: automatizando tareas repetitivas',
    objetivo: 'Utilizar la terminal (CMD, PowerShell o Bash) para ejecutar comandos y crear un script de automatización.',
    indicaciones: [
      'Abre la terminal de tu SO (CMD/PowerShell en Windows o Terminal en Linux).',
      'Ejecuta y documenta 5 comandos avanzados (ej: `ipconfig /all`, `tree`, `chkdsk`, `ping`, `systeminfo` o sus equivalentes en Linux).',
      'Crea un script simple (.bat o .sh) que: 1) Cree una carpeta con la fecha de hoy, 2) Copie un archivo de texto dentro de ella, 3) Muestre un mensaje de "Tarea completada".',
      'Ejecuta tu script y toma una captura del resultado.',
      'Explica en qué situaciones reales un técnico usaría scripts en lugar de la interfaz gráfica.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Comandos avanzados', puntos: 3, descripcion: '5 comandos ejecutados y documentados con su función' },
        { nombre: 'Creación del script', puntos: 4, descripcion: 'Script funcional que cumple las 3 tareas solicitadas' },
        { nombre: 'Evidencia de ejecución', puntos: 1, descripcion: 'Captura del script funcionando' },
        { nombre: 'Análisis de utilidad', puntos: 2, descripcion: 'Explicación válida sobre la ventaja del scripting' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (comandos + código del script + capturas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-2do-t1-tema3',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-001-2do-t1-tema3', temaTitulo: 'Virtualización de Sistemas Operativos',
    titulo: 'Despliegue de una Máquina Virtual (VM)',
    objetivo: 'Instalar y configurar un sistema operativo invitado dentro de un sistema anfitrión usando software de virtualización.',
    indicaciones: [
      'Instala un hipervisor (VirtualBox o VMware Player) en tu computadora.',
      'Descarga la imagen ISO de un sistema operativo Linux (ej: Ubuntu o Linux Mint).',
      'Crea una Máquina Virtual asignando al menos 2GB de RAM y 20GB de disco duro.',
      'Realiza la instalación del SO invitado y configura el usuario principal.',
      'Toma 3 capturas: 1) Configuración de la VM, 2) Proceso de instalación, 3) Escritorio del SO invitado funcionando.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Instalación del hipervisor', puntos: 2, descripcion: 'Software de virtualización instalado correctamente' },
        { nombre: 'Configuración de la VM', puntos: 3, descripcion: 'Asignación adecuada de RAM y disco según la consigna' },
        { nombre: 'Instalación del SO invitado', puntos: 3, descripcion: 'SO Linux instalado y funcionando' },
        { nombre: 'Evidencia fotográfica', puntos: 2, descripcion: '3 capturas claras que demuestran el proceso' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF con capturas de pantalla',
    duracion: '2_semanas', puntos: 10
  },
  {
    id: 'esp-001-2do-t1-tema4',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-001-2do-t1-tema4', temaTitulo: 'Administración de Servicios y Procesos',
    titulo: 'Optimización del rendimiento del sistema',
    objetivo: 'Identificar, analizar y gestionar procesos y servicios para mejorar el rendimiento del equipo.',
    indicaciones: [
      'Abre el Administrador de Tareas (Windows) o Monitor del Sistema/htop (Linux).',
      'Identifica los 3 procesos que más CPU y los 3 que más Memoria RAM están consumiendo.',
      'Investiga qué es cada uno de esos 6 procesos y si son seguros o potencialmente dañinos.',
      'Desactiva 2 programas de "Inicio automático" que no sean esenciales y explica por qué los elegiste.',
      'Explica la diferencia entre un "Proceso" y un "Servicio" en segundo plano.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Identificación de procesos', puntos: 3, descripcion: '6 procesos (3 CPU, 3 RAM) identificados correctamente' },
        { nombre: 'Investigación de seguridad', puntos: 2, descripcion: 'Análisis válido sobre si son seguros o no' },
        { nombre: 'Gestión de inicio', puntos: 2, descripcion: '2 programas desactivados con justificación lógica' },
        { nombre: 'Diferencia Proceso vs Servicio', puntos: 2, descripcion: 'Explicación técnica clara y precisa' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Informe ordenado y profesional' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (informe de optimización)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-2do-t1-tema5',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-001-2do-t1-tema5', temaTitulo: 'Copias de Seguridad y Restauración',
    titulo: 'Diseño de un plan de Backup y Recuperación',
    objetivo: 'Implementar estrategias de respaldo de datos y puntos de restauración del sistema.',
    indicaciones: [
      'Explica la regla de backup "3-2-1" (3 copias, 2 medios diferentes, 1 fuera del sitio).',
      'Crea un "Punto de Restauración" manual en tu sistema operativo y toma una captura.',
      'Realiza una copia de seguridad de una carpeta importante usando una herramienta nativa (Historial de archivos, Time Machine o `tar` en Linux).',
      'Simula la pérdida de un archivo y restauralo desde tu copia de seguridad.',
      'Documenta todo el proceso paso a paso como si fuera un manual para un usuario final.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Regla 3-2-1', puntos: 2, descripcion: 'Explicación correcta de la metodología' },
        { nombre: 'Punto de restauración', puntos: 2, descripcion: 'Creación documentada con captura' },
        { nombre: 'Ejecución del backup', puntos: 3, descripcion: 'Copia realizada exitosamente con herramienta nativa' },
        { nombre: 'Prueba de restauración', puntos: 2, descripcion: 'Archivo recuperado exitosamente' },
        { nombre: 'Manual de usuario', puntos: 1, descripcion: 'Pasos claros y fáciles de seguir' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (manual con capturas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-2do-t1-tema6',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-001-2do-t1-tema6', temaTitulo: 'Gestión de Discos y Sistemas de Archivos',
    titulo: 'Particionamiento y formato de unidades',
    objetivo: 'Administrar el almacenamiento físico y lógico utilizando herramientas de gestión de discos.',
    indicaciones: [
      'Abre la herramienta "Administración de discos" (Windows) o "GParted" (Linux).',
      'Explica las diferencias entre los sistemas de archivos NTFS, FAT32 y exFAT (o ext4 en Linux).',
      'Simula (o realiza en una USB) la creación de una nueva partición de 2GB y formatea en FAT32.',
      'Toma capturas del proceso de creación y formato.',
      'Explica qué es la "Desfragmentación" y por qué NO se debe hacer en unidades de estado sólido (SSD).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Sistemas de archivos', puntos: 3, descripcion: 'Diferencias entre NTFS, FAT32 y exFAT/ext4 bien explicadas' },
        { nombre: 'Creación de partición', puntos: 3, descripcion: 'Proceso documentado con capturas de pantalla' },
        { nombre: 'Concepto de desfragmentación', puntos: 2, descripcion: 'Explicación clara y advertencia sobre SSDs' },
        { nombre: 'Presentación', puntos: 2, descripcion: 'Documento ordenado y con terminología técnica correcta' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (guía técnica con capturas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-2do-t1-tema7',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-001-2do-t1-tema7', temaTitulo: 'Configuración de Redes en el SO',
    titulo: 'Diagnóstico y configuración de red desde el sistema',
    objetivo: 'Configurar parámetros de red y utilizar herramientas de diagnóstico integradas en el SO.',
    indicaciones: [
      'Muestra cómo configurar una dirección IP estática, Máscara de subred, Puerta de enlace y DNS en tu SO.',
      'Usa la terminal para ejecutar: `ping 8.8.8.8`, `tracert google.com` (o `traceroute`), y `ipconfig /displaydns` (o `dig`).',
      'Interpreta los resultados de cada comando: ¿Qué significa el "TTL"? ¿Qué nos dice el tracert?',
      'Explica cómo liberar y renovar una dirección IP (`ipconfig /release` y `/renew`).',
      'Crea una tabla resumen con el comando, su función y un ejemplo de salida.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Configuración IP estática', puntos: 3, descripcion: 'Pasos correctos con todos los parámetros' },
        { nombre: 'Ejecución de comandos', puntos: 3, descripcion: '3 comandos ejecutados y capturados' },
        { nombre: 'Interpretación de resultados', puntos: 2, descripcion: 'Análisis técnico correcto de TTL y trazas' },
        { nombre: 'Tabla resumen', puntos: 2, descripcion: 'Comandos, funciones y ejemplos bien organizados' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas) o PDF',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-2do-t1-tema8',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-001-2do-t1-tema8', temaTitulo: 'Actualización y Gestión de Parches',
    titulo: 'Auditoría de actualizaciones del sistema',
    objetivo: 'Gestionar las actualizaciones del sistema operativo para garantizar la seguridad y estabilidad.',
    indicaciones: [
      'Verifica el historial de actualizaciones instaladas en tu sistema operativo.',
      'Identifica la última "Actualización acumulativa" o de seguridad instalada y busca en internet qué vulnerabilidades corrige.',
      'Configura las "Opciones de reanudación" o "Horario activo" para que las actualizaciones no interrumpan el trabajo.',
      'Explica la diferencia entre una actualización "Crítica/De seguridad" y una "Opcional/De características".',
      'Escribe un protocolo de 4 pasos para actualizar una computadora en una empresa antes de aplicar los parches.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Historial de actualizaciones', puntos: 2, descripcion: 'Captura y identificación de la última actualización' },
        { nombre: 'Investigación de vulnerabilidades', puntos: 3, descripcion: 'Búsqueda real y explicación de lo que corrige el parche' },
        { nombre: 'Configuración de horario', puntos: 2, descripcion: 'Configuración correcta para evitar interrupciones' },
        { nombre: 'Tipos de actualización', puntos: 2, descripcion: 'Diferencia clara entre crítica y opcional' },
        { nombre: 'Protocolo empresarial', puntos: 1, descripcion: '4 pasos lógicos y seguros' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (auditoría y protocolo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-2do-t1-tema9',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-001-2do-t1-tema9', temaTitulo: 'Solución de Problemas (Troubleshooting) con Logs',
    titulo: 'Detective del sistema: Analizando el Visor de Eventos',
    objetivo: 'Utilizar los registros del sistema (Logs) para diagnosticar la causa raíz de un fallo.',
    indicaciones: [
      'Abre el "Visor de Eventos" (Windows) o revisa los logs de `/var/log/syslog` (Linux).',
      'Filtra los registros para mostrar solo "Errores" o "Advertencias" del último día.',
      'Selecciona 2 eventos de error, anota el "ID del evento" y busca en internet su significado.',
      'Escribe un "Informe de Diagnóstico" para cada error: Síntoma, Causa probable (según el log) y Solución propuesta.',
      'Explica por qué los logs son la primera herramienta que debe usar un técnico profesional.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Uso del Visor de Eventos/Logs', puntos: 2, descripcion: 'Filtrado correcto de errores' },
        { nombre: 'Investigación de ID de evento', puntos: 3, descripcion: '2 eventos investigados con significado real' },
        { nombre: 'Informe de diagnóstico', puntos: 3, descripcion: 'Síntoma, causa y solución bien estructurados' },
        { nombre: 'Reflexión profesional', puntos: 2, descripcion: 'Justificación sólida sobre la importancia de los logs' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (informe de diagnóstico)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-2do-t1-tema10',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-001-2do-t1-tema10', temaTitulo: 'Proyecto Integrador: Entorno de Trabajo Profesional',
    titulo: 'Proyecto: Despliegue y configuración de una estación de trabajo',
    objetivo: 'Integrar todos los conocimientos del módulo para preparar un equipo desde cero para un usuario específico.',
    indicaciones: [
      'Escenario: Debes preparar una PC para un diseñador gráfico nuevo en la empresa.',
      'Crea un usuario con permisos limitados y una carpeta de red con permisos específicos.',
      'Instala 2 programas de diseño (pueden ser versiones de prueba o software libre como GIMP/Inkscape).',
      'Configura un script de inicio de sesión que muestre un mensaje de bienvenida y la fecha.',
      'Realiza una copia de seguridad de la configuración y genera un "Documento de Entrega" para el usuario con las credenciales y normas de uso.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Gestión de usuarios y permisos', puntos: 3, descripcion: 'Usuario y carpeta configurados correctamente' },
        { nombre: 'Instalación de software', puntos: 2, descripcion: 'Programas instalados y funcionales' },
        { nombre: 'Script de automatización', puntos: 2, descripcion: 'Script de bienvenida funcional' },
        { nombre: 'Copia de seguridad', puntos: 1, descripcion: 'Evidencia de backup realizado' },
        { nombre: 'Documento de entrega', puntos: 2, descripcion: 'Manual profesional para el usuario final' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Carpeta digital con evidencias + Documento PDF de entrega',
    duracion: '2_semanas', puntos: 10
  },

    // ============================================================
  // 🔧 MÓDULO: esp-002 (Mantenimiento Preventivo y Correctivo) - 2do BTI
  // ============================================================
  {
    id: 'esp-002-2do-t1-tema1',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-002-2do-t1-tema1', temaTitulo: 'Diagnóstico Avanzado de Hardware',
    titulo: 'Laboratorio de diagnóstico: identificando componentes defectuosos',
    objetivo: 'Aplicar métodos sistemáticos y herramientas de diagnóstico para identificar fallas de hardware.',
    indicaciones: [
      'Investiga el uso de 3 herramientas de diagnóstico: MemTest86 (RAM), CrystalDiskInfo (disco) y HWMonitor (temperaturas).',
      'Describe el procedimiento paso a paso para diagnosticar una falla de RAM usando MemTest86.',
      'Interpreta los valores S.M.A.R.T. de un disco duro: qué significan "Reallocated Sectors" y "Temperature".',
      'Crea un "Árbol de diagnóstico" para el síntoma: "La PC se apaga sola después de 30 minutos".',
      'Elabora un "Reporte Técnico" modelo que incluya: datos del equipo, síntomas, pruebas realizadas, diagnóstico y recomendaciones.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Herramientas de diagnóstico', puntos: 3, descripcion: '3 herramientas descritas con su uso específico' },
        { nombre: 'Procedimiento MemTest86', puntos: 2, descripcion: 'Pasos claros y técnicos para el diagnóstico de RAM' },
        { nombre: 'Interpretación S.M.A.R.T.', puntos: 2, descripcion: 'Valores clave explicados correctamente' },
        { nombre: 'Árbol de diagnóstico', puntos: 2, descripcion: 'Flujo lógico con al menos 5 rutas de decisión' },
        { nombre: 'Reporte técnico modelo', puntos: 1, descripcion: 'Formato profesional y completo' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (reporte técnico completo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-2do-t1-tema2',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-002-2do-t1-tema2', temaTitulo: 'Mantenimiento Preventivo de Laptops',
    titulo: 'Protocolo de mantenimiento para laptops',
    objetivo: 'Ejecutar un mantenimiento preventivo completo a una laptop siguiendo un protocolo técnico.',
    indicaciones: [
      'Elabora un checklist de 15 puntos para el mantenimiento preventivo de una laptop (externo e interno).',
      'Describe el procedimiento seguro para abrir una laptop (herramientas, precauciones con la batería, clips de plástico).',
      'Explica cómo limpiar correctamente el ventilador y el disipador de calor sin dañar los componentes.',
      'Describe cómo aplicar pasta térmica nueva al CPU/GPU de una laptop (cantidad, técnica de espátula).',
      'Crea una "Ficha de Servicio" para registrar el mantenimiento realizado a una laptop de un cliente.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Checklist de 15 puntos', puntos: 3, descripcion: 'Puntos completos, lógicos y aplicables' },
        { nombre: 'Procedimiento de apertura', puntos: 2, descripcion: 'Pasos seguros con precauciones específicas' },
        { nombre: 'Limpieza interna', puntos: 2, descripcion: 'Técnica correcta para ventilador y disipador' },
        { nombre: 'Aplicación de pasta térmica', puntos: 2, descripcion: 'Método y cantidad correctos explicados' },
        { nombre: 'Ficha de servicio', puntos: 1, descripcion: 'Formato profesional listo para usar' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (checklist + ficha de servicio)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-2do-t1-tema3',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-002-2do-t1-tema3', temaTitulo: 'Reparación de Fuentes de Poder',
    titulo: 'Análisis y reparación de fuentes ATX',
    objetivo: 'Diagnosticar fallas comunes en fuentes de poder y aplicar procedimientos de reparación segura.',
    indicaciones: [
      'Describe las partes internas de una fuente ATX: transformador, capacitores, MOSFETs, ventilador.',
      'Explica cómo usar el multímetro para medir los voltajes de salida: +3.3V, +5V, +12V, -12V.',
      'Describe el procedimiento de la "prueba del clip" (paperclip test) para encender una fuente fuera de la PC.',
      'Investiga 3 fallas comunes de fuentes (capacitores hinchados, ventilador ruidoso, no enciende) y su solución.',
      '⚠️ Escribe 5 normas de seguridad CRÍTICAS al trabajar con fuentes de poder (riesgo de electrocución).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Partes internas', puntos: 2, descripcion: 'Componentes identificados con su función' },
        { nombre: 'Medición con multímetro', puntos: 3, descripcion: 'Procedimiento correcto para los 5 voltajes' },
        { nombre: 'Prueba del clip', puntos: 2, descripcion: 'Pasos seguros y bien explicados' },
        { nombre: 'Fallas comunes', puntos: 2, descripcion: '3 fallas con diagnóstico y solución' },
        { nombre: 'Normas de seguridad', puntos: 1, descripcion: '5 normas críticas bien fundamentadas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (3 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-2do-t1-tema4',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-002-2do-t1-tema4', temaTitulo: 'Recuperación de Datos',
    titulo: 'Rescate de información de discos dañados',
    objetivo: 'Aplicar técnicas y herramientas para recuperar datos de discos duros y memorias USB con fallas.',
    indicaciones: [
      'Diferencia entre falla lógica (software) y falla física (hardware) de un disco duro.',
      'Investiga 3 herramientas de recuperación: Recuva, TestDisk, PhotoRec. Describe el uso de cada una.',
      'Describe el procedimiento para recuperar archivos borrados accidentalmente de una USB.',
      'Explica qué es un "clon de disco" y cuándo es necesario hacerlo antes de intentar la recuperación.',
      'Crea un "Protocolo de Emergencia" de 6 pasos a seguir cuando un cliente reporta "perdí todos mis archivos".'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Tipos de fallas', puntos: 2, descripcion: 'Diferencia clara entre falla lógica y física' },
        { nombre: 'Herramientas de recuperación', puntos: 3, descripcion: '3 herramientas descritas con su uso específico' },
        { nombre: 'Procedimiento de recuperación', puntos: 2, descripcion: 'Pasos claros para recuperar de USB' },
        { nombre: 'Concepto de clonación', puntos: 2, descripcion: 'Explicación técnica y casos de uso' },
        { nombre: 'Protocolo de emergencia', puntos: 1, descripcion: '6 pasos lógicos y profesionales' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (protocolo técnico)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-2do-t1-tema5',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-002-2do-t1-tema5', temaTitulo: 'Mantenimiento de Impresoras',
    titulo: 'Diagnóstico y mantenimiento de impresoras',
    objetivo: 'Realizar mantenimiento preventivo y correctivo a impresoras de inyección de tinta y láser.',
    indicaciones: [
      'Diferencia entre impresoras de inyección de tinta y láser: mecanismo, costos y usos.',
      'Describe el procedimiento de limpieza de cabezales en una impresora de inyección.',
      'Explica cómo reemplazar el "toner" y el "tambor" en una impresora láser.',
      'Diagnostica 3 fallas comunes: atasco de papel, manchas en la impresión, la impresora no es detectada.',
      'Crea un "Plan de Mantenimiento Mensual" para las impresoras de una oficina con 5 equipos.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Diferencias entre tecnologías', puntos: 2, descripcion: 'Comparación clara de inyección vs láser' },
        { nombre: 'Limpieza de cabezales', puntos: 2, descripcion: 'Procedimiento correcto paso a paso' },
        { nombre: 'Reemplazo de toner/tambor', puntos: 2, descripcion: 'Pasos seguros y bien descritos' },
        { nombre: 'Diagnóstico de fallas', puntos: 3, descripcion: '3 fallas con causas y soluciones' },
        { nombre: 'Plan de mantenimiento', puntos: 1, descripcion: 'Cronograma realista para 5 equipos' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (plan de mantenimiento)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-2do-t1-tema6',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-002-2do-t1-tema6', temaTitulo: 'Diagnóstico de Fallas en Motherboard',
    titulo: 'Códigos POST y diagnóstico de placa madre',
    objetivo: 'Interpretar los códigos de error POST y utilizar herramientas de diagnóstico de motherboard.',
    indicaciones: [
      'Explica qué es el POST (Power-On Self-Test) y qué hace la BIOS/UEFI al encender la PC.',
      'Investiga los códigos de pitidos (beep codes) de AMI y Award BIOS: qué significa cada patrón.',
      'Describe cómo usar una "tarjeta POST" o los LEDs de diagnóstico de una motherboard moderna.',
      'Analiza 3 escenarios: "1 pitido largo y 2 cortos", "5 pitidos cortos", "sin pitidos y sin imagen".',
      'Crea una "Tabla de Referencia Rápida" con los 10 códigos de error más comunes y su solución.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de POST', puntos: 2, descripcion: 'Explicación técnica clara del proceso' },
        { nombre: 'Códigos de pitidos', puntos: 3, descripcion: 'Patrones de AMI y Award bien documentados' },
        { nombre: 'Tarjeta POST / LEDs', puntos: 2, descripcion: 'Uso correcto de herramientas de diagnóstico' },
        { nombre: 'Análisis de escenarios', puntos: 2, descripcion: '3 escenarios diagnosticados correctamente' },
        { nombre: 'Tabla de referencia', puntos: 1, descripcion: '10 códigos con soluciones prácticas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (tabla de referencia)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-2do-t1-tema7',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-002-2do-t1-tema7', temaTitulo: 'Sistemas de Refrigeración Avanzados',
    titulo: 'Refrigeración líquida vs refrigeración por aire',
    objetivo: 'Comparar, instalar y dar mantenimiento a diferentes sistemas de refrigeración para PC.',
    indicaciones: [
      'Compara la refrigeración por aire (stock y aftermarket) con la refrigeración líquida (AIO y custom loop).',
      'Describe el procedimiento de instalación de un cooler aftermarket (pasta térmica, presión de montaje).',
      'Explica cómo funciona un sistema de refrigeración líquida AIO (All-In-One).',
      'Crea un protocolo de mantenimiento anual para un sistema de refrigeración líquida.',
      'Recomienda qué tipo de refrigeración usar para: una PC de oficina, una gamer y una estación de trabajo.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Comparación de sistemas', puntos: 3, descripcion: 'Ventajas y desventajas de cada tipo bien analizadas' },
        { nombre: 'Instalación de cooler', puntos: 3, descripcion: 'Procedimiento técnico correcto y seguro' },
        { nombre: 'Funcionamiento de AIO', puntos: 2, descripcion: 'Explicación clara del circuito de refrigeración' },
        { nombre: 'Protocolo de mantenimiento', puntos: 1, descripcion: 'Pasos anuales realistas y aplicables' },
        { nombre: 'Recomendaciones por uso', puntos: 1, descripcion: '3 escenarios con justificación técnica' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-2do-t1-tema8',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-002-2do-t1-tema8', temaTitulo: 'Gestión de Garantías y RMA',
    titulo: 'Procesos de garantía y devolución de equipos',
    objetivo: 'Conocer los procedimientos legales y técnicos para gestionar garantías y devoluciones (RMA).',
    indicaciones: [
      'Define qué es un RMA (Return Merchandise Authorization) y cuándo se utiliza.',
      'Investiga la ley de defensa del consumidor de tu país: ¿cuánto dura la garantía legal de un equipo informático?',
      'Describe el procedimiento paso a paso para hacer un RMA a un fabricante (ej: enviar una RAM defectuosa).',
      'Explica la diferencia entre "garantía del fabricante" y "garantía de la tienda".',
      'Crea un "Formato de Solicitud de Garantía" profesional que un cliente pueda llenar.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de RMA', puntos: 2, descripcion: 'Definición clara y casos de uso' },
        { nombre: 'Ley de defensa del consumidor', puntos: 2, descripcion: 'Duración y derechos bien investigados' },
        { nombre: 'Procedimiento de RMA', puntos: 3, descripcion: 'Pasos completos y realistas' },
        { nombre: 'Tipos de garantía', puntos: 2, descripcion: 'Diferencias bien explicadas' },
        { nombre: 'Formato de solicitud', puntos: 1, descripcion: 'Documento profesional y completo' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (formato de garantía)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-2do-t1-tema9',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-002-2do-t1-tema9', temaTitulo: 'Documentación Técnica de Servicio',
    titulo: 'El arte de documentar: reportes y órdenes de servicio',
    objetivo: 'Elaborar documentación técnica profesional para el registro y seguimiento de servicios de mantenimiento.',
    indicaciones: [
      'Diseña una "Orden de Servicio" completa con: datos del cliente, datos del equipo, falla reportada, diagnóstico, trabajo realizado, repuestos usados, costos y firma.',
      'Crea una "Base de Datos de Servicios" en Excel con 5 columnas clave para llevar el historial de reparaciones.',
      'Escribe un "Manual de Procedimientos" de 3 páginas para un nuevo técnico que se une al taller.',
      'Explica la importancia de documentar cada servicio para la trazabilidad y la mejora continua.',
      'Diseña una "Encuesta de Satisfacción" de 5 preguntas para el cliente después del servicio.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Orden de Servicio', puntos: 3, descripcion: 'Documento completo con todos los campos profesionales' },
        { nombre: 'Base de datos en Excel', puntos: 2, descripcion: '5 columnas clave bien definidas' },
        { nombre: 'Manual de procedimientos', puntos: 3, descripcion: '3 páginas con contenido técnico útil' },
        { nombre: 'Importancia de documentar', puntos: 1, descripcion: 'Justificación sólida y profesional' },
        { nombre: 'Encuesta de satisfacción', puntos: 1, descripcion: '5 preguntas relevantes y bien redactadas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Carpeta digital con todos los documentos (PDF + Excel)',
    duracion: '2_semanas', puntos: 10
  },
  {
    id: 'esp-002-2do-t1-tema10',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-002-2do-t1-tema10', temaTitulo: 'Proyecto Integrador: Taller de Servicio Técnico',
    titulo: 'Proyecto: Simulación de un taller de servicio técnico real',
    objetivo: 'Integrar todos los conocimientos del módulo simulando la operación completa de un taller de mantenimiento.',
    indicaciones: [
      'Escenario: Eres el técnico principal de un taller que recibe 3 equipos con diferentes fallas (una laptop que no enciende, una PC lenta, una impresora con manchas).',
      'Para cada equipo: elabora la Orden de Servicio, realiza el diagnóstico, propone la solución y calcula el presupuesto.',
      'Crea un "Cronograma de Trabajo" para atender los 3 equipos en una semana.',
      'Diseña el "Manual del Taller" con normas de seguridad, procedimientos estándar y políticas de garantía.',
      'Presenta tu proyecto como si fuera una propuesta formal para abrir tu propio taller de servicio técnico.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Órdenes de servicio', puntos: 3, descripcion: '3 órdenes completas y profesionales' },
        { nombre: 'Diagnóstico y solución', puntos: 3, descripcion: 'Análisis técnico correcto para cada equipo' },
        { nombre: 'Cronograma de trabajo', puntos: 1, descripcion: 'Planificación realista y organizada' },
        { nombre: 'Manual del taller', puntos: 2, descripcion: 'Documento completo con normas y procedimientos' },
        { nombre: 'Presentación final', puntos: 1, descripcion: 'Propuesta formal y convincente' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Carpeta digital completa (PDFs + Excel + Presentación)',
    duracion: '3_semanas', puntos: 10
  },

    // ============================================================
  // 🌐 MÓDULO: esp-003 (Redes y Conectividad) - 2do BTI
  // ============================================================
  {
    id: 'esp-003-2do-t1-tema1',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-003-2do-t1-tema1', temaTitulo: 'Análisis de Tráfico de Red',
    titulo: 'Radiografía de la red: Análisis de paquetes con Wireshark',
    objetivo: 'Capturar y analizar tráfico de red real para comprender los encabezados de los protocolos.',
    indicaciones: [
      'Descarga e instala Wireshark en tu computadora.',
      'Realiza una captura de tráfico mientras navegas por una página web (HTTP o HTTPS).',
      'Filtra la captura para mostrar solo paquetes "ICMP" (ping) o "TCP".',
      'Selecciona un paquete y expande sus capas: Frame, Ethernet II, Internet Protocol (IP) y Transmission Control Protocol (TCP).',
      'Toma capturas de pantalla e identifica: Dirección MAC de origen/destino, Dirección IP de origen/destino y los puertos utilizados.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Captura de tráfico', puntos: 2, descripcion: 'Evidencia de captura realizada con éxito' },
        { nombre: 'Uso de filtros', puntos: 2, descripcion: 'Filtro aplicado correctamente (ICMP o TCP)' },
        { nombre: 'Análisis de capas', puntos: 4, descripcion: 'MAC, IP y Puertos identificados y explicados' },
        { nombre: 'Evidencia fotográfica', puntos: 1, descripcion: 'Capturas claras de la interfaz de Wireshark' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Documento ordenado y con terminología correcta' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF con capturas de pantalla',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-2do-t1-tema2',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-003-2do-t1-tema2', temaTitulo: 'Subnetting y VLSM',
    titulo: 'Diseño de un esquema de direccionamiento IP eficiente',
    objetivo: 'Aplicar Variable Length Subnet Mask (VLSM) para optimizar el uso de direcciones IP en una red.',
    indicaciones: [
      'Se te asigna la red base 192.168.10.0/24 para una empresa con 4 departamentos: TI (50 PCs), Ventas (25 PCs), Administración (10 PCs) y Enlace entre routers (2 IPs).',
      'Calcula las subredes necesarias usando VLSM, indicando para cada una: Dirección de red, Máscara de subred (CIDR y decimal), Primer IP útil, Último IP útil y Broadcast.',
      'Dibuja el diagrama de la red asignando las IPs a cada departamento.',
      'Explica por qué VLSM es más eficiente que el subnetting de longitud fija (FLSM).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Cálculo de subredes', puntos: 5, descripcion: '4 subredes calculadas correctamente con todos sus datos' },
        { nombre: 'Diagrama de red', puntos: 2, descripcion: 'Asignación de IPs clara y coherente en el dibujo' },
        { nombre: 'Justificación de VLSM', puntos: 2, descripcion: 'Explicación técnica sobre el ahorro de IPs' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Tablas de cálculo ordenadas y legibles' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (tablas de cálculo y diagrama)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-2do-t1-tema3',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-003-2do-t1-tema3', temaTitulo: 'Cableado Estructurado y Normativas',
    titulo: 'Certificación y confección de cables de red',
    objetivo: 'Aplicar las normas TIA/EIA 568A y 568B para la creación y prueba de cables UTP.',
    indicaciones: [
      'Dibuja el código de colores de las normas T568A y T568B.',
      'Explica la diferencia entre un cable Directo y un cable Cruzado (y cuándo se usa cada uno hoy en día con Auto-MDIX).',
      'Describe el procedimiento paso a paso para ponchar un conector RJ45.',
      'Investiga qué mide un "Certificador de cables" (Fluke) que no mida un tester básico (ej: atenuación, diafonía).',
      'Si es posible, realiza la práctica en el taller y adjunta una foto de tu cable siendo probado.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Normas de color', puntos: 2, descripcion: 'T568A y T568B dibujadas correctamente' },
        { nombre: 'Tipos de cable', puntos: 2, descripcion: 'Diferencia y uso de Directo vs Cruzado bien explicados' },
        { nombre: 'Procedimiento de ponchado', puntos: 3, descripcion: 'Pasos técnicos correctos y seguros' },
        { nombre: 'Certificación vs Prueba', puntos: 2, descripcion: 'Diferencia técnica clara (atenuación, NEXT, etc.)' },
        { nombre: 'Evidencia práctica', puntos: 1, descripcion: 'Foto del cable confeccionado y probado (si aplica)' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-2do-t1-tema4',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-003-2do-t1-tema4', temaTitulo: 'Configuración de VLANs',
    titulo: 'Segmentación lógica de una red con VLANs',
    objetivo: 'Comprender y configurar Virtual LANs para mejorar el rendimiento y la seguridad de la red.',
    indicaciones: [
      'Define qué es una VLAN y menciona 3 beneficios de utilizarla.',
      'Usando Cisco Packet Tracer (o un simulador similar), crea un switch y configura 2 VLANs: VLAN 10 (Ventas) y VLAN 20 (Gerencia).',
      'Asigna los puertos 1-5 a la VLAN 10 y los puertos 6-10 a la VLAN 20.',
      'Toma capturas de pantalla de los comandos utilizados (`vlan 10`, `interface fa0/1`, `switchport access vlan 10`).',
      'Explica qué es un "Puerto Troncal" (Trunk) y para qué sirve el protocolo 802.1Q.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto y beneficios', puntos: 2, descripcion: 'Definición clara y 3 beneficios válidos' },
        { nombre: 'Configuración en simulador', puntos: 4, descripcion: 'VLANs creadas y puertos asignados correctamente' },
        { nombre: 'Evidencia de comandos', puntos: 2, descripcion: 'Capturas de pantalla de la CLI del switch' },
        { nombre: 'Concepto de Trunk/802.1Q', puntos: 2, descripcion: 'Explicación técnica precisa' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (capturas del simulador y teoría)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-2do-t1-tema5',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-003-2do-t1-tema5', temaTitulo: 'Enrutamiento Estático',
    titulo: 'Conectando redes distintas: Configuración de rutas',
    objetivo: 'Configurar rutas estáticas para permitir la comunicación entre redes no directamente conectadas.',
    indicaciones: [
      'Dibuja una topología con 2 Routers y 2 redes LAN diferentes (ej: 192.168.1.0/24 y 192.168.2.0/24).',
      'Configura las direcciones IP de las interfaces de los routers y las PCs.',
      'Escribe el comando de ruta estática necesario en cada router para que la Red 1 pueda hacer ping a la Red 2.',
      'Realiza la prueba de conectividad (ping) y toma una captura del resultado exitoso.',
      'Explica la diferencia entre una ruta estática y una ruta por defecto (Gateway of last resort).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Topología de red', puntos: 2, descripcion: 'Dibujo claro con IPs de interfaces' },
        { nombre: 'Configuración de interfaces', puntos: 2, descripcion: 'Comandos de asignación de IP correctos' },
        { nombre: 'Comando de ruta estática', puntos: 3, descripcion: 'Sintaxis correcta en ambos routers' },
        { nombre: 'Prueba de ping', puntos: 2, descripcion: 'Evidencia de conectividad de extremo a extremo' },
        { nombre: 'Diferencia de rutas', puntos: 1, descripcion: 'Explicación clara entre estática y por defecto' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas o PDF del simulador',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-2do-t1-tema6',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-003-2do-t1-tema6', temaTitulo: 'Redes Inalámbricas (Wi-Fi) Avanzadas',
    titulo: 'Auditoría y endurecimiento de una red Wi-Fi',
    objetivo: 'Aplicar mejores prácticas de seguridad para proteger una red inalámbrica de accesos no autorizados.',
    indicaciones: [
      'Ingresa a la configuración de tu router Wi-Fi doméstico (o del instituto).',
      'Cambia el SSID por uno que no revele la marca del router ni tu nombre.',
      'Configura la seguridad en WPA2-Personal (AES) o WPA3 si está disponible. Nunca uses WEP o WPA.',
      'Investiga y aplica (si es posible) el "Filtrado de Direcciones MAC" para permitir solo dispositivos conocidos.',
      'Escribe un informe de 5 puntos sobre cómo un atacante podría vulnerar una red Wi-Fi mal configurada.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Cambio de SSID', puntos: 1, descripcion: 'Nombre seguro y no identificable' },
        { nombre: 'Configuración de cifrado', puntos: 3, descripcion: 'WPA2-AES o WPA3 configurado correctamente' },
        { nombre: 'Filtrado MAC', puntos: 2, descripcion: 'Concepto explicado y aplicado (o simulado)' },
        { nombre: 'Informe de vulnerabilidades', puntos: 3, descripcion: '5 vectores de ataque bien descritos' },
        { nombre: 'Evidencia', puntos: 1, descripcion: 'Capturas de la configuración del router' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (informe y capturas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-2do-t1-tema7',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-003-2do-t1-tema7', temaTitulo: 'Servicios de Red: DHCP y DNS',
    titulo: 'Automatización de IPs y resolución de nombres',
    objetivo: 'Comprender y configurar el funcionamiento de los servidores DHCP y DNS en una red local.',
    indicaciones: [
      'Explica el proceso DORA (Discover, Offer, Request, Acknowledge) del protocolo DHCP.',
      'Configura un servidor DHCP (en Windows Server, Linux o Packet Tracer) con un rango de IPs, máscara, gateway y DNS.',
      'Define qué es el DNS y describe el proceso de resolución de nombres cuando escribes "www.google.com" en el navegador.',
      'Configura una "Reserva DHCP" para que una impresora de red siempre tenga la misma dirección IP.',
      'Toma capturas de la configuración y de un cliente obteniendo la IP correctamente (`ipconfig /all`).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Proceso DORA', puntos: 2, descripcion: 'Las 4 fases explicadas con claridad' },
        { nombre: 'Configuración DHCP', puntos: 3, descripcion: 'Rango, máscara y opciones configuradas' },
        { nombre: 'Resolución DNS', puntos: 2, descripcion: 'Proceso de consulta explicado paso a paso' },
        { nombre: 'Reserva DHCP', puntos: 2, descripcion: 'Configuración de reserva por MAC correcta' },
        { nombre: 'Evidencia', puntos: 1, descripcion: 'Capturas del servidor y del cliente' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (configuración y teoría)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-2do-t1-tema8',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-003-2do-t1-tema8', temaTitulo: 'Monitoreo y Escaneo de Redes',
    titulo: 'Mapeo de la red: Descubrimiento de activos',
    objetivo: 'Utilizar herramientas de escaneo para identificar dispositivos activos y puertos abiertos en una red.',
    indicaciones: [
      'Descarga e instala una herramienta de escaneo de red (ej: Advanced IP Scanner, Nmap o Angry IP Scanner).',
      'Realiza un escaneo de tu red local y exporta la lista de dispositivos activos (IP, MAC, Fabricante).',
      'Usa Nmap (o una herramienta similar) para escanear los puertos abiertos de tu propia computadora o del router.',
      'Identifica qué servicios corren en los puertos 80, 443, 22 y 3389.',
      'Escribe un breve informe sobre por qué un administrador de red debe conocer los puertos abiertos de sus equipos.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Escaneo de red', puntos: 3, descripcion: 'Lista de dispositivos exportada y analizada' },
        { nombre: 'Escaneo de puertos', puntos: 3, descripcion: 'Uso correcto de la herramienta para detectar puertos' },
        { nombre: 'Identificación de servicios', puntos: 2, descripcion: 'Puertos 80, 443, 22, 3389 correctamente asociados' },
        { nombre: 'Informe de seguridad', puntos: 2, descripcion: 'Reflexión válida sobre la exposición de servicios' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (listados e informe)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-2do-t1-tema9',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-003-2do-t1-tema9', temaTitulo: 'Seguridad Perimetral Básica (Firewall)',
    titulo: 'Control de tráfico: Reglas de Firewall',
    objetivo: 'Diseñar y aplicar reglas básicas de firewall para proteger una red interna.',
    indicaciones: [
      'Define qué es un Firewall y la diferencia entre uno de hardware y uno de software.',
      'Explica el concepto de "Denegar por defecto" (Default Deny) vs "Permitir por defecto".',
      'Diseña 3 reglas de firewall para una empresa: 1) Permitir navegación web (HTTP/HTTPS), 2) Bloquear acceso a redes sociales, 3) Permitir que solo el administrador acceda por SSH (puerto 22).',
      'Escribe las reglas en formato de tabla: Acción, Protocolo, Puerto, IP Origen, IP Destino.',
      'Reflexiona: ¿Puede un firewall proteger contra un virus que llega por un USB?'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de Firewall', puntos: 2, descripcion: 'Definición y diferencia hardware/software' },
        { nombre: 'Default Deny vs Allow', puntos: 2, descripcion: 'Explicación clara de las filosofías de seguridad' },
        { nombre: 'Diseño de reglas', puntos: 4, descripcion: '3 reglas lógicas, completas y en formato de tabla' },
        { nombre: 'Reflexión sobre límites', puntos: 2, descripcion: 'Comprensión de que el firewall no detiene amenazas físicas/USB' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (tabla de reglas y reflexión)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-2do-t1-tema10',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-003-2do-t1-tema10', temaTitulo: 'Proyecto Integrador: Diseño de Red PyME',
    titulo: 'Proyecto: Implementación de red para una pequeña empresa',
    objetivo: 'Integrar todos los conocimientos del módulo para diseñar una red completa, segura y funcional.',
    indicaciones: [
      'Escenario: Una empresa de 30 empleados necesita una red nueva. Tiene 3 áreas: Gerencia (5 PCs), Ventas (15 PCs) y TI (10 PCs).',
      'Diseña la topología física y lógica (incluyendo switches, router, AP Wi-Fi y servidor).',
      'Crea el esquema de direccionamiento IP usando VLSM.',
      'Define el plan de cableado (dónde van los racks, tipo de cable).',
      'Establece las políticas de seguridad: VLANs, Firewall básico y Wi-Fi seguro.',
      'Elabora un presupuesto estimado de los equipos de red necesarios.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Topología de red', puntos: 2, descripcion: 'Diseño físico y lógico claro y profesional' },
        { nombre: 'Esquema VLSM', puntos: 3, descripcion: 'Cálculo de subredes correcto y optimizado' },
        { nombre: 'Plan de cableado', puntos: 1, descripcion: 'Distribución lógica de puntos de red' },
        { nombre: 'Políticas de seguridad', puntos: 2, descripcion: 'VLANs, Firewall y Wi-Fi bien configurados en el diseño' },
        { nombre: 'Presupuesto', puntos: 2, descripcion: 'Cotización realista de hardware de red' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Carpeta digital completa (PDF con diagramas, tablas y presupuesto)',
    duracion: '3_semanas', puntos: 10
  },

    // ============================================================
  // 🔧 MÓDULO: esp-004 (Soporte Técnico Informático) - 2do BTI
  // ============================================================
  {
    id: 'esp-004-2do-t1-tema1',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-004-2do-t1-tema1', temaTitulo: 'Sistemas de Gestión de Servicios (Help Desk)',
    titulo: 'Gestión del ciclo de vida de un ticket de soporte',
    objetivo: 'Utilizar un sistema de tickets para registrar, priorizar, resolver y cerrar incidencias técnicas.',
    indicaciones: [
      'Investiga qué es un sistema de Help Desk y menciona 3 herramientas gratuitas (ej: Spiceworks, osTicket, Hesk).',
      'Simula la creación de 3 tickets con diferentes niveles de prioridad (Baja, Media, Alta) y categorías (Hardware, Software, Red).',
      'Para el ticket de prioridad "Alta", redacta la respuesta técnica inicial al usuario y los pasos de diagnóstico que seguirías.',
      'Explica la diferencia entre "Incidencia" y "Solicitud de Servicio".',
      'Crea un flujo de estados de un ticket: Nuevo → En Progreso → En Espera → Resuelto → Cerrado.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Herramientas de Help Desk', puntos: 2, descripcion: '3 herramientas mencionadas con breve descripción' },
        { nombre: 'Creación de tickets', puntos: 3, descripcion: '3 tickets simulados con prioridad y categoría claras' },
        { nombre: 'Respuesta y diagnóstico', puntos: 2, descripcion: 'Comunicación profesional y pasos lógicos' },
        { nombre: 'Incidencia vs Solicitud', puntos: 2, descripcion: 'Diferencia conceptual bien explicada' },
        { nombre: 'Flujo de estados', puntos: 1, descripcion: 'Diagrama o lista del ciclo de vida del ticket' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (simulación de tickets y teoría)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-2do-t1-tema2',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-004-2do-t1-tema2', temaTitulo: 'Soporte Remoto Seguro',
    titulo: 'Asistencia remota: protocolos y herramientas',
    objetivo: 'Configurar y utilizar herramientas de escritorio remoto aplicando buenas prácticas de seguridad.',
    indicaciones: [
      'Compara 3 herramientas de soporte remoto: AnyDesk, TeamViewer y Escritorio Remoto de Windows (RDP).',
      'Describe el procedimiento para establecer una sesión de AnyDesk o TeamViewer de forma segura (contraseña de un solo uso, confirmación del usuario).',
      'Explica los riesgos de seguridad de dejar un software de acceso remoto abierto permanentemente.',
      'Redacta un "Protocolo de Soporte Remoto" de 5 pasos que un técnico debe seguir antes, durante y después de la sesión.',
      'Simula una conexión remota (entre dos PCs del laboratorio o virtuales) y toma una captura de la sesión activa.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Comparativa de herramientas', puntos: 2, descripcion: '3 herramientas comparadas con ventajas/desventajas' },
        { nombre: 'Procedimiento seguro', puntos: 3, descripcion: 'Pasos de conexión con autenticación correcta' },
        { nombre: 'Análisis de riesgos', puntos: 2, descripcion: 'Peligros de acceso remoto no supervisado bien identificados' },
        { nombre: 'Protocolo de 5 pasos', puntos: 2, descripcion: 'Guía clara para el técnico' },
        { nombre: 'Evidencia práctica', puntos: 1, descripcion: 'Captura de pantalla de la sesión remota' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (protocolo y capturas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-2do-t1-tema3',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-004-2do-t1-tema3', temaTitulo: 'Comunicación Técnica y Atención al Cliente',
    titulo: 'Traduciendo lo técnico al lenguaje del usuario',
    objetivo: 'Desarrollar habilidades de comunicación para explicar problemas técnicos complejos a usuarios no técnicos.',
    indicaciones: [
      'Toma un problema técnico complejo (ej: "Fallo de segmentación en la tabla de enrutamiento" o "Corrupción del registro de Windows").',
      'Escribe 2 explicaciones: una para otro técnico (con jerga técnica) y otra para un usuario final de 60 años (con analogías simples).',
      'Redacta un correo electrónico profesional informando a un cliente que su equipo estará listo mañana, pero que se recomienda cambiar el disco duro.',
      'Enumera 5 reglas de oro de la atención al cliente en TI (ej: no culpar al usuario, escuchar activamente).',
      'Realiza un role-play en clase (2 minutos) simulando una llamada de soporte con un usuario frustrado.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Adaptación del lenguaje', puntos: 3, descripcion: 'Las 2 explicaciones son adecuadas para cada audiencia' },
        { nombre: 'Correo profesional', puntos: 3, descripcion: 'Tono adecuado, claro y con la recomendación técnica' },
        { nombre: 'Reglas de atención al cliente', puntos: 2, descripcion: '5 reglas válidas y aplicables al entorno TI' },
        { nombre: 'Role-play', puntos: 2, descripcion: 'Participación activa y manejo adecuado de la frustración' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (explicaciones y correo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-2do-t1-tema4',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-004-2do-t1-tema4', temaTitulo: 'Troubleshooting Avanzado de Windows',
    titulo: 'Investigando pantallas azules (BSOD) y fallos del sistema',
    objetivo: 'Diagnosticar la causa raíz de fallos críticos del sistema operativo utilizando volcados de memoria y visor de eventos.',
    indicaciones: [
      'Explica qué es un BSOD (Blue Screen of Death) y qué es un archivo "Minidump" (.dmp).',
      'Descarga e instala una herramienta como BlueScreenView o WinDbg para leer archivos de volcado.',
      'Analiza un archivo de ejemplo (o busca en internet un código de error común como CRITICAL_PROCESS_DIED) e identifica el controlador (.sys) causante.',
      'Describe el procedimiento para iniciar Windows en "Modo Seguro" y por qué es útil para el diagnóstico.',
      'Elabora una "Guía de Códigos de Error" con los 5 BSOD más comunes y su solución general.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de BSOD y Dump', puntos: 2, descripcion: 'Explicación técnica clara de ambos elementos' },
        { nombre: 'Uso de herramienta de análisis', puntos: 3, descripcion: 'Procedimiento para leer el archivo .dmp bien descrito' },
        { nombre: 'Identificación del controlador', puntos: 2, descripcion: 'Análisis correcto del archivo causante del fallo' },
        { nombre: 'Modo Seguro', puntos: 2, descripcion: 'Ruta de acceso y utilidad bien explicadas' },
        { nombre: 'Guía de códigos', puntos: 1, descripcion: '5 errores con soluciones prácticas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (análisis y guía)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-2do-t1-tema5',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-004-2do-t1-tema5', temaTitulo: 'Clonación y Despliegue de Imágenes',
    titulo: 'Despliegue masivo de sistemas operativos',
    objetivo: 'Crear y restaurar imágenes de disco para la configuración rápida de múltiples equipos.',
    indicaciones: [
      'Diferencia entre una "Copia de seguridad" tradicional y una "Imagen de disco" (clonación).',
      'Investiga 2 herramientas de clonación: Clonezilla (gratuita) y Macrium Reflect o Acronis.',
      'Describe paso a paso cómo crear una imagen de un sistema Windows configurado (con programas instalados) en un disco externo.',
      'Describe el proceso para restaurar esa imagen en un segundo equipo con hardware similar.',
      'Explica el concepto de "Sysprep" en Windows y por qué es necesario antes de clonar un equipo para otros.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Backup vs Imagen', puntos: 2, descripcion: 'Diferencia técnica bien establecida' },
        { nombre: 'Herramientas de clonación', puntos: 2, descripcion: '2 herramientas descritas con su enfoque' },
        { nombre: 'Procedimiento de creación', puntos: 2, descripcion: 'Pasos claros para generar la imagen' },
        { nombre: 'Procedimiento de restauración', puntos: 2, descripcion: 'Pasos claros para desplegar la imagen' },
        { nombre: 'Concepto de Sysprep', puntos: 2, descripcion: 'Explicación correcta de su propósito (generalizar)' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (3 hojas) o PDF',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-2do-t1-tema6',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-004-2do-t1-tema6', temaTitulo: 'Gestión de Inventarios de TI',
    titulo: 'Control de activos tecnológicos con códigos QR',
    objetivo: 'Implementar un sistema de inventario físico y lógico para el parque informático de una institución.',
    indicaciones: [
      'Diseña una plantilla de Excel o base de datos con al menos 8 campos clave para un inventario de TI (ej: ID, Marca, Modelo, Serie, MAC, Ubicación, Estado, Usuario asignado).',
      'Registra 3 equipos ficticios (o reales del laboratorio) en tu inventario.',
      'Investiga cómo generar códigos QR gratuitos y asígnale uno a cada equipo que enlace a su ficha de inventario.',
      'Explica la diferencia entre "Inventario Físico" y "Inventario Lógico" (software instalado).',
      'Propón un procedimiento para realizar el "Toma Física" anual del inventario.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Plantilla de inventario', puntos: 3, descripcion: '8+ campos relevantes y bien estructurados' },
        { nombre: 'Registro de equipos', puntos: 2, descripcion: '3 equipos registrados con datos coherentes' },
        { nombre: 'Implementación de QR', puntos: 2, descripcion: 'Códigos generados y explicación de su enlace' },
        { nombre: 'Inventario Físico vs Lógico', puntos: 2, descripcion: 'Diferencia clara y ejemplos' },
        { nombre: 'Procedimiento de Toma Física', puntos: 1, descripcion: 'Pasos lógicos para la auditoría anual' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Archivo Excel + Documento PDF con los QR',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-2do-t1-tema7',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-004-2do-t1-tema7', temaTitulo: 'Acuerdos de Nivel de Servicio (SLA)',
    titulo: 'Definiendo las reglas del juego: Diseño de un SLA',
    objetivo: 'Comprender y redactar un Acuerdo de Nivel de Servicio (SLA) para un departamento de TI.',
    indicaciones: [
      'Define qué es un SLA (Service Level Agreement) y cuál es su propósito en el soporte técnico.',
      'Diferencia entre "Tiempo de Respuesta" y "Tiempo de Resolución".',
      'Diseña una tabla de SLA para 3 niveles de prioridad (Crítica, Alta, Normal) definiendo los tiempos máximos de respuesta y resolución para cada uno.',
      'Incluye una cláusula de "Exclusiones" (ej: fallos causados por fuerza mayor o mal uso intencional del usuario).',
      'Redacta un SLA simplificado de 1 página para el "Servicio de Soporte a Estudiantes" de tu institución.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Definición de SLA', puntos: 2, descripcion: 'Concepto y propósito bien explicados' },
        { nombre: 'Respuesta vs Resolución', puntos: 2, descripcion: 'Diferencia clara con ejemplos' },
        { nombre: 'Tabla de prioridades', puntos: 3, descripcion: '3 niveles con tiempos realistas y coherentes' },
        { nombre: 'Cláusula de exclusiones', puntos: 1, descripcion: 'Condiciones de no cumplimiento bien definidas' },
        { nombre: 'SLA simplificado', puntos: 2, descripcion: 'Documento formal de 1 página bien redactado' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (SLA formal)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-2do-t1-tema8',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-004-2do-t1-tema8', temaTitulo: 'Seguridad de Endpoint y Antivirus Corporativo',
    titulo: 'Gestión centralizada de amenazas',
    objetivo: 'Configurar y analizar las alertas de un sistema de protección de endpoints (antivirus/EDR).',
    indicaciones: [
      'Instala un antivirus gratuito o de prueba (ej: Malwarebytes, Bitdefender Free, o Windows Defender con configuración avanzada).',
      'Realiza un "Análisis Completo" del sistema y guarda el reporte de resultados.',
      'Investiga qué es un "Falso Positivo" y cómo se añade una exclusión o excepción en el antivirus.',
      'Simula (de forma segura, usando el archivo de prueba EICAR) una detección y describe el proceso de "Poner en cuarentena" vs "Eliminar".',
      'Escribe un breve informe sobre por qué las empresas prefieren soluciones "Centralizadas" (consola de administración) en lugar de antivirus individuales.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Análisis del sistema', puntos: 2, descripcion: 'Evidencia de escaneo completo realizado' },
        { nombre: 'Concepto de Falso Positivo', puntos: 2, descripcion: 'Definición y procedimiento de exclusión' },
        { nombre: 'Prueba EICAR y Cuarentena', puntos: 3, descripcion: 'Detección segura y explicación de las acciones' },
        { nombre: 'Ventajas de la gestión centralizada', puntos: 2, descripcion: 'Argumentos técnicos sólidos (parches, visibilidad)' },
        { nombre: 'Presentación del informe', puntos: 1, descripcion: 'Orden y claridad' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (reporte e informe)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-2do-t1-tema9',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-004-2do-t1-tema9', temaTitulo: 'Documentación y Base de Conocimientos (KB)',
    titulo: 'Construyendo la Base de Conocimientos del técnico',
    objetivo: 'Crear artículos de Base de Conocimientos (Knowledge Base) para resolver problemas recurrentes sin intervención directa.',
    indicaciones: [
      'Explica qué es una Base de Conocimientos (KB) y cómo beneficia tanto al equipo de soporte como al usuario final.',
      'Elige un problema común (ej: "Cómo conectar la impresora de red" o "Cómo restablecer la contraseña de Windows").',
      'Redacta un artículo de KB siguiendo este formato: Título, Síntoma, Causa, Solución paso a paso (con capturas), y "Artículos relacionados".',
      'Asegúrate de que el lenguaje sea apto para un usuario final (sin jerga técnica innecesaria).',
      'Crea 2 artículos de KB completos y bien formateados.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de KB', puntos: 2, descripcion: 'Beneficios para soporte y usuario bien explicados' },
        { nombre: 'Estructura del artículo', puntos: 4, descripcion: 'Sigue el formato solicitado (Título, Síntoma, Causa, Solución)' },
        { nombre: 'Claridad y lenguaje', puntos: 2, descripcion: 'Pasos fáciles de seguir para un no técnico' },
        { nombre: 'Cantidad y calidad', puntos: 2, descripcion: '2 artículos completos con capturas de pantalla' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (artículos de KB)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-2do-t1-tema10',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-004-2do-t1-tema10', temaTitulo: 'Proyecto Integrador: Simulación de Mesa de Ayuda',
    titulo: 'Proyecto: Operación completa de un Help Desk',
    objetivo: 'Integrar todas las habilidades de soporte en una simulación realista de atención a un cliente corporativo.',
    indicaciones: [
      'Escenario: Eres el único técnico de una pequeña empresa de 15 personas. Recibes 3 solicitudes simultáneas: 1) El gerente no tiene internet, 2) Una impresora atascada, 3) Solicitud de instalación de software nuevo.',
      'Crea los 3 tickets en un sistema (real o simulado en Excel) asignando prioridades y SLA.',
      'Documenta el diagnóstico y la solución de cada uno (puedes usar guías de KB que hayas creado).',
      'Redacta los correos de seguimiento y cierre para cada usuario.',
      'Al final, genera un "Informe Mensual de Soporte" con métricas: Total de tickets, Tiempo promedio de resolución, y Satisfacción del cliente.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Gestión de tickets', puntos: 3, descripcion: '3 tickets creados con prioridad y SLA coherentes' },
        { nombre: 'Diagnóstico y solución', puntos: 3, descripcion: 'Resoluciones técnicas correctas y documentadas' },
        { nombre: 'Comunicación con el usuario', puntos: 2, descripcion: 'Correos profesionales y empáticos' },
        { nombre: 'Informe mensual de métricas', puntos: 2, descripcion: 'Datos calculados y presentados de forma clara' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Carpeta digital completa (Tickets, KB, Correos e Informe PDF)',
    duracion: '2_semanas', puntos: 10
  },

    // ============================================================
  // ⚡ MÓDULO: esp-005 (Fundamentos Básicos de Electricidad y Electrónica) - 2do BTI
  // ============================================================
  {
    id: 'esp-005-2do-t1-tema1',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos Básicos de Electricidad y Electrónica',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-005-2do-t1-tema1', temaTitulo: 'Semiconductores y el Diodo',
    titulo: 'Rectificando la corriente: El diodo en acción',
    objetivo: 'Comprender el funcionamiento del diodo como componente unidireccional y su uso en circuitos rectificadores.',
    indicaciones: [
      'Explica la diferencia entre un material conductor, aislante y semiconductor (Silicio/Germanio).',
      'Dibuja el símbolo del diodo, identifica el ánodo y el cátodo, y explica qué es la "barrera de potencial" (0.7V).',
      'Arma (o simula) un circuito de "Rectificador de Media Onda" usando un diodo 1N4007, una resistencia de carga y un LED.',
      'Dibuja la forma de onda de la entrada (AC) y la salida (DC pulsante) del circuito.',
      'Explica qué pasaría si conectas el diodo en inversa en un circuito real.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Conceptos de semiconductores', puntos: 2, descripcion: 'Diferencias claras y mención del Silicio' },
        { nombre: 'Simbología y polarización', puntos: 2, descripcion: 'Dibujo correcto y explicación de los 0.7V' },
        { nombre: 'Circuito de media onda', puntos: 3, descripcion: 'Esquemático correcto con valores de componentes' },
        { nombre: 'Formas de onda', puntos: 2, descripcion: 'Gráficos de entrada AC y salida DC pulsante' },
        { nombre: 'Análisis de falla', puntos: 1, descripcion: 'Explicación correcta de la polarización inversa' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-2do-t1-tema2',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos Básicos de Electricidad y Electrónica',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-005-2do-t1-tema2', temaTitulo: 'El Transistor BJT (NPN y PNP)',
    titulo: 'El interruptor electrónico: Controlando corriente con corriente',
    objetivo: 'Utilizar el transistor bipolar (BJT) como interruptor electrónico para controlar cargas de mayor potencia.',
    indicaciones: [
      'Identifica las 3 patas del transistor NPN (Emisor, Base, Colector) y explica su función básica.',
      'Dibuja un circuito donde un transistor NPN (ej: 2N2222) actúe como interruptor para encender un motor pequeño o un LED de alta potencia usando una señal de 5V en la base.',
      'Calcula la resistencia de base necesaria si la corriente de colector es 100mA y el beta (hFE) es 100.',
      'Explica la diferencia entre la "Región de Corte" y la "Región de Saturación".',
      'Menciona 3 dispositivos cotidianos que usen transistores como interruptores.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Identificación de terminales', puntos: 2, descripcion: 'E, B, C correctamente identificados en NPN y PNP' },
        { nombre: 'Circuito de interruptor', puntos: 3, descripcion: 'Esquemático correcto con resistencia de base' },
        { nombre: 'Cálculo de resistencia', puntos: 2, descripcion: 'Aplicación correcta de la fórmula Ib = Ic / Beta' },
        { nombre: 'Regiones de operación', puntos: 2, descripcion: 'Corte y Saturación bien explicadas' },
        { nombre: 'Aplicaciones reales', puntos: 1, descripcion: '3 ejemplos válidos' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (cálculos y esquemático)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-2do-t1-tema3',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos Básicos de Electricidad y Electrónica',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-005-2do-t1-tema3', temaTitulo: 'Fuentes de Poder Lineales',
    titulo: 'Diseño de una fuente regulada de 5V',
    objetivo: 'Comprender las etapas de una fuente de poder y construir una fuente regulada básica.',
    indicaciones: [
      'Dibuja el diagrama de bloques de una fuente lineal: Transformador -> Rectificador -> Filtro -> Regulador.',
      'Explica la función del capacitor de filtro en la etapa de rectificación.',
      'Investiga el funcionamiento del regulador de voltaje fijo LM7805 (Entrada, Tierra, Salida).',
      'Diseña el circuito completo para convertir 120V AC en 5V DC regulados para alimentar un circuito lógico.',
      'Lista las precauciones de seguridad al trabajar con el lado primario (120V) del transformador.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Diagrama de bloques', puntos: 2, descripcion: 'Las 4 etapas dibujadas y conectadas en orden' },
        { nombre: 'Función del capacitor', puntos: 2, descripcion: 'Explicación del rizado y suavizado de onda' },
        { nombre: 'Regulador LM7805', puntos: 2, descripcion: 'Pines identificados y voltajes de entrada/salida' },
        { nombre: 'Circuito completo', puntos: 3, descripcion: 'Diseño final coherente y funcional' },
        { nombre: 'Seguridad eléctrica', puntos: 1, descripcion: 'Precauciones claras para alto voltaje' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (3 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-2do-t1-tema4',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos Básicos de Electricidad y Electrónica',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-005-2do-t1-tema4', temaTitulo: 'Soldadura y Diseño de PCB',
    titulo: 'Del protoboard a la placa real: Técnicas de soldadura',
    objetivo: 'Aplicar técnicas profesionales de soldadura y conocer el proceso de fabricación de una placa de circuito impreso (PCB).',
    indicaciones: [
      'Diferencia entre una placa universal (perfboard) y una PCB diseñada a medida.',
      'Describe el proceso de "Transferencia de toner" o "Método fotosensible" para crear una PCB casera.',
      'Enumera 5 defectos comunes en la soldadura (soldadura fría, exceso de estaño, puentes, etc.) y cómo corregirlos.',
      'Dibuja el "Layout" (diseño de pista) de un circuito simple (ej: un LED con resistencia) visto desde abajo (cara de cobre).',
      'Explica qué es la "máscara de soldadura" (soldermask) y la "serigrafía" en una PCB industrial.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Tipos de placa', puntos: 1, descripcion: 'Diferencia clara entre perfboard y PCB' },
        { nombre: 'Fabricación casera', puntos: 3, descripcion: 'Pasos del método de transferencia bien descritos' },
        { nombre: 'Defectos de soldadura', puntos: 2, descripcion: '5 defectos con sus soluciones' },
        { nombre: 'Diseño de Layout', puntos: 2, descripcion: 'Dibujo de pistas y pads coherente' },
        { nombre: 'Conceptos industriales', puntos: 2, descripcion: 'Máscara y serigrafía explicadas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (diseño y teoría)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-2do-t1-tema5',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos Básicos de Electricidad y Electrónica',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-005-2do-t1-tema5', temaTitulo: 'Optoelectrónica y Displays',
    titulo: 'Comunicando con luz: LEDs y Displays de 7 segmentos',
    objetivo: 'Utilizar componentes emisores y sensores de luz, y controlar displays numéricos.',
    indicaciones: [
      'Calcula la resistencia limitadora para un LED rojo (2V, 20mA) alimentado con 9V.',
      'Dibuja el diagrama interno de un Display de 7 segmentos de "Cátodo Común" y explica cómo encender el número "5".',
      'Investiga qué es un optoacoplador (ej: 4N35) y dibuja un circuito donde se use para aislar dos voltajes diferentes.',
      'Menciona 2 aplicaciones reales de los sensores infrarrojos (ej: controles remotos, barreras).',
      'Diseña un circuito simple de "Luz nocturna automática" usando un LDR (fotorresistencia) y un transistor.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Cálculo para LED', puntos: 2, descripcion: 'Aplicación correcta de la Ley de Ohm (R = 350Ω)' },
        { nombre: 'Display de 7 segmentos', puntos: 3, descripcion: 'Diagrama correcto y segmentos activados para el "5"' },
        { nombre: 'Optoacoplador', puntos: 2, descripcion: 'Concepto de aislamiento y circuito básico' },
        { nombre: 'Aplicaciones IR', puntos: 1, descripcion: '2 usos reales bien descritos' },
        { nombre: 'Circuito con LDR', puntos: 2, descripcion: 'Diseño funcional del sensor de luz' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-2do-t1-tema6',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos Básicos de Electricidad y Electrónica',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-005-2do-t1-tema6', temaTitulo: 'Circuitos de Corriente Alterna (AC) Básicos',
    titulo: 'Más allá del DC: Reactancia e Impedancia',
    objetivo: 'Analizar el comportamiento de capacitores e inductores en circuitos de corriente alterna.',
    indicaciones: [
      'Define qué es la Reactancia Capacitiva (Xc) y la Reactancia Inductiva (Xl). Escribe sus fórmulas.',
      'Calcula la Xc de un capacitor de 100uF conectado a la red de 60Hz.',
      'Explica el concepto de "Impedancia" (Z) en un circuito AC.',
      'Dibuja un circuito "Filtro Paso Bajo" (RC) y explica para qué sirve en una fuente de audio.',
      'Diferencia entre Potencia Real (Watts), Potencia Aparente (VA) y Factor de Potencia.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Definiciones de Reactancia', puntos: 2, descripcion: 'Xc y Xl definidas con sus fórmulas' },
        { nombre: 'Cálculo de Xc', puntos: 2, descripcion: 'Resultado correcto (aprox 26.5 ohmios)' },
        { nombre: 'Concepto de Impedancia', puntos: 2, descripcion: 'Explicación clara de la resistencia total en AC' },
        { nombre: 'Filtro RC', puntos: 2, descripcion: 'Dibujo y explicación de su uso en audio' },
        { nombre: 'Tipos de Potencia', puntos: 2, descripcion: 'Diferencias claras entre W, VA y FP' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (fórmulas y cálculos)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-2do-t1-tema7',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos Básicos de Electricidad y Electrónica',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-005-2do-t1-tema7', temaTitulo: 'Simulación de Circuitos con Software',
    titulo: 'Prototipado virtual: Usando Tinkercad o Proteus',
    objetivo: 'Utilizar software de simulación para probar circuitos antes de construirlos físicamente.',
    indicaciones: [
      'Crea una cuenta en Tinkercad Circuits (o usa el software del laboratorio como Proteus/LTspice).',
      'Diseña y simula un circuito de "Semáforo simple" con 3 LEDs (Rojo, Amarillo, Verde) y sus resistencias.',
      'Toma una captura de pantalla de la simulación funcionando.',
      'Exporta o dibuja el "Esquemático" generado por el software.',
      'Escribe 3 ventajas de simular un circuito antes de armarlo en la vida real.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Uso del software', puntos: 2, descripcion: 'Interfaz dominada y componentes colocados' },
        { nombre: 'Circuito de semáforo', puntos: 3, descripcion: '3 LEDs con resistencias correctas simulados' },
        { nombre: 'Evidencia de simulación', puntos: 2, descripcion: 'Captura clara del circuito encendido' },
        { nombre: 'Esquemático exportado', puntos: 2, descripcion: 'Diagrama limpio y legible' },
        { nombre: 'Ventajas de simular', puntos: 1, descripcion: '3 razones válidas (ahorro, seguridad, tiempo)' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (capturas y esquemático)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-2do-t1-tema8',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos Básicos de Electricidad y Electrónica',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-005-2do-t1-tema8', temaTitulo: 'Introducción a la Lógica Digital',
    titulo: 'El lenguaje de las computadoras: Puertas Lógicas',
    objetivo: 'Comprender las compuertas lógicas básicas y su representación mediante circuitos electrónicos.',
    indicaciones: [
      'Dibuja el símbolo, la tabla de verdad y el chip comercial (serie 7400) de las compuertas: AND, OR, NOT, NAND.',
      'Explica cómo se representa un "1" lógico y un "0" lógico en voltaje (ej: 5V y 0V).',
      'Resuelve la siguiente expresión booleana: Y = (A AND B) OR (NOT C).',
      'Diseña un circuito simple usando diodos y resistencias que emule una compuerta OR.',
      'Menciona dónde se usan las compuertas lógicas dentro de una computadora (ej: en la ALU del procesador).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Símbolos y Tablas', puntos: 3, descripcion: '4 compuertas dibujadas con tablas correctas' },
        { nombre: 'Niveles de voltaje', puntos: 1, descripcion: 'Definición clara de 1 y 0 lógico' },
        { nombre: 'Expresión booleana', puntos: 2, descripcion: 'Resolución correcta con ejemplo de valores' },
        { nombre: 'Compuerta OR con diodos', puntos: 2, descripcion: 'Circuito equivalente bien diseñado' },
        { nombre: 'Aplicación en PC', puntos: 2, descripcion: 'Relación correcta con la ALU/CPU' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-2do-t1-tema9',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos Básicos de Electricidad y Electrónica',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-005-2do-t1-tema9', temaTitulo: 'Instrumentación y Mediciones Avanzadas',
    titulo: 'Dominando el Osciloscopio',
    objetivo: 'Interpretar señales eléctricas en el dominio del tiempo utilizando un osciloscopio.',
    indicaciones: [
      'Describe las partes principales de un osciloscopio digital: Pantalla, Perilla de Volt/Div, Time/Div, Trigger.',
      'Explica qué mide el "Voltaje Pico a Pico" (Vpp) y el "Período" de una onda.',
      'Si una onda senoidal tiene un período de 2ms en la pantalla, calcula su frecuencia.',
      'Dibuja cómo se vería en la pantalla una señal de 5V DC y una señal de 12V AC.',
      'Menciona 2 diferencias entre usar un Multímetro y un Osciloscopio para medir una señal.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Partes del osciloscopio', puntos: 2, descripcion: '4 controles principales identificados' },
        { nombre: 'Conceptos de onda', puntos: 2, descripcion: 'Vpp y Período bien definidos' },
        { nombre: 'Cálculo de frecuencia', puntos: 2, descripcion: 'Cálculo correcto (F = 1/T = 500Hz)' },
        { nombre: 'Dibujo de señales', puntos: 2, descripcion: 'Línea recta para DC y senoidal para AC' },
        { nombre: 'Multímetro vs Osciloscopio', puntos: 2, descripcion: 'Diferencias claras (promedio vs forma de onda)' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (gráficos y cálculos)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-2do-t1-tema10',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos Básicos de Electricidad y Electrónica',
    nivel: '2do', trimestre: 1, unidad: 1,
    temaId: 'esp-005-2do-t1-tema10', temaTitulo: 'Proyecto Integrador: Circuito de Alarma Básica',
    titulo: 'Proyecto: Diseño y armado de una alarma con LDR y Transistor',
    objetivo: 'Integrar conocimientos de sensores, transistores y soldadura para crear un dispositivo funcional.',
    indicaciones: [
      'Diseña un circuito de "Alarma de intruso" simple: cuando la luz incide en un LDR (o se corta un haz), se activa un buzzer.',
      'El circuito debe usar al menos: 1 LDR, 1 Transistor NPN, 1 Resistencia variable (potenciómetro) y 1 Buzzer.',
      'Dibuja el esquemático completo con los valores de los componentes.',
      'Arma el circuito en una placa universal (perfboard) soldando los componentes.',
      'Presenta el circuito funcionando en clase y explica cómo ajustar la sensibilidad con el potenciómetro.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Diseño del esquemático', puntos: 3, descripcion: 'Circuito lógico y con valores correctos' },
        { nombre: 'Calidad de soldadura', puntos: 3, descripcion: 'Puntos limpios, sin puentes ni soldaduras frías' },
        { nombre: 'Funcionamiento', puntos: 2, descripcion: 'El circuito activa el buzzer correctamente' },
        { nombre: 'Ajuste de sensibilidad', puntos: 1, descripcion: 'Explicación del uso del potenciómetro' },
        { nombre: 'Presentación final', puntos: 1, descripcion: 'Orden y limpieza del prototipo' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Prototipo físico + Hoja con esquemático',
    duracion: '2_semanas', puntos: 10
  },

    // ============================================================
  // 💻 MÓDULO: esp-001 (Sistemas Operativos y Aplicaciones) - 3ro BTI
  // ============================================================
  {
    id: 'esp-001-3ro-t1-tema1',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-001-3ro-t1-tema1', temaTitulo: 'Administración Avanzada de Linux (CLI)',
    titulo: 'Dominando la terminal: Usuarios, permisos y procesos',
    objetivo: 'Gestionar un sistema Linux exclusivamente desde la línea de comandos con privilegios de administrador.',
    indicaciones: [
      'Crea 2 usuarios nuevos y un grupo llamado "desarrolladores". Asigna los usuarios a este grupo.',
      'Crea un directorio `/srv/proyectos` y configura permisos (chmod/chown) para que solo el grupo "desarrolladores" pueda leer, escribir y ejecutar.',
      'Usa el comando `ps` y `top` (o `htop`) para identificar el proceso que más memoria consume y termínalo con `kill`.',
      'Programa una tarea automatizada con `cron` que ejecute un script de respaldo todos los días a las 2:00 AM.',
      'Documenta todos los comandos utilizados con una breve explicación de cada bandera (flag).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Gestión de usuarios y grupos', puntos: 2, descripcion: 'Comandos useradd, groupadd y usermod correctos' },
        { nombre: 'Permisos avanzados', puntos: 3, descripcion: 'Uso correcto de chmod (ej: 770) y chown' },
        { nombre: 'Gestión de procesos', puntos: 2, descripcion: 'Identificación y terminación de proceso documentada' },
        { nombre: 'Automatización con cron', puntos: 2, descripcion: 'Sintaxis de crontab correcta y explicada' },
        { nombre: 'Documentación', puntos: 1, descripcion: 'Comandos y flags bien explicados' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (bitácora de comandos y capturas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-3ro-t1-tema2',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-001-3ro-t1-tema2', temaTitulo: 'Virtualización y Contenedores (Docker)',
    titulo: 'De la Máquina Virtual al Contenedor: Introducción a Docker',
    objetivo: 'Comprender la diferencia entre virtualización tradicional y contenedores, y desplegar una aplicación básica.',
    indicaciones: [
      'Explica las diferencias arquitectónicas entre una Máquina Virtual (Hipervisor) y un Contenedor (Docker).',
      'Instala Docker en tu sistema (o usa una VM con Linux).',
      'Ejecuta el comando para descargar y ejecutar un contenedor de "Nginx" o "Apache" mapeando el puerto 8080 al 80.',
      'Demuestra que el servidor web está funcionando accediendo desde el navegador del sistema anfitrión.',
      'Crea un archivo `Dockerfile` básico que instale un paquete adicional (ej: curl o nano) sobre la imagen de Nginx.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'VM vs Contenedores', puntos: 2, descripcion: 'Comparación técnica clara y precisa' },
        { nombre: 'Instalación y ejecución', puntos: 3, descripcion: 'Comando docker run con mapeo de puertos correcto' },
        { nombre: 'Verificación de servicio', puntos: 2, descripcion: 'Evidencia de que el servidor web responde' },
        { nombre: 'Creación de Dockerfile', puntos: 2, descripcion: 'Sintaxis válida (FROM, RUN) documentada' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Capturas de pantalla claras y ordenadas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (teoría, comandos y capturas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-3ro-t1-tema3',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-001-3ro-t1-tema3', temaTitulo: 'Servidores de Red: Pila LAMP',
    titulo: 'Despliegue de un servidor web con base de datos',
    objetivo: 'Instalar y configurar una pila LAMP (Linux, Apache, MySQL/MariaDB, PHP) para alojar una aplicación web.',
    indicaciones: [
      'Instala los paquetes de Apache, MariaDB y PHP en un servidor Linux.',
      'Asegura la instalación de MariaDB ejecutando el script `mysql_secure_installation`.',
      'Crea una base de datos llamada `prueba_db` y un usuario con privilegios limitados para acceder a ella.',
      'Crea un archivo `info.php` en el directorio raíz del servidor web para verificar la instalación de PHP.',
      'Documenta el proceso de resolución de un error común (ej: permiso denegado en `/var/www/html`).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Instalación de la pila', puntos: 3, descripcion: 'Paquetes instalados sin errores' },
        { nombre: 'Aseguramiento de BD', puntos: 2, descripcion: 'Ejecución y configuración de mysql_secure_installation' },
        { nombre: 'Gestión de BD y usuarios', puntos: 2, descripcion: 'Creación de DB y usuario con comandos SQL correctos' },
        { nombre: 'Verificación de PHP', puntos: 2, descripcion: 'Archivo info.php accesible y mostrando datos' },
        { nombre: 'Resolución de problemas', puntos: 1, descripcion: 'Diagnóstico y solución de un error documentados' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (guía de implementación)',
    duracion: '2_semanas', puntos: 10
  },
  {
    id: 'esp-001-3ro-t1-tema4',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-001-3ro-t1-tema4', temaTitulo: 'Sistemas de Archivos Avanzados y RAID',
    titulo: 'Tolerancia a fallos: Configuración de RAID por software',
    objetivo: 'Implementar y gestionar arreglos de discos (RAID) para garantizar la disponibilidad de los datos.',
    indicaciones: [
      'Explica las diferencias entre RAID 0, RAID 1, RAID 5 y RAID 10 (velocidad, capacidad y tolerancia a fallos).',
      'Usando una VM con 3 discos virtuales adicionales, crea un arreglo RAID 5 utilizando la herramienta `mdadm`.',
      'Formatea el arreglo RAID con el sistema de archivos `ext4` y móntalo de forma persistente en `/mnt/datos` (editando `/etc/fstab`).',
      'Simula una falla de disco (marca un disco como "failed" y retíralo del arreglo) y observa la reconstrucción.',
      'Escribe un informe sobre por qué el RAID no reemplaza a una copia de seguridad (backup).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Niveles de RAID', puntos: 2, descripcion: 'Comparativa técnica de 4 niveles de RAID' },
        { nombre: 'Creación del RAID 5', puntos: 3, descripcion: 'Comandos mdadm correctos para crear el arreglo' },
        { nombre: 'Montaje persistente', puntos: 2, descripcion: 'Formato y entrada en /etc/fstab correctos' },
        { nombre: 'Simulación de falla', puntos: 2, descripcion: 'Procedimiento de marcado y extracción de disco documentado' },
        { nombre: 'RAID vs Backup', puntos: 1, descripcion: 'Reflexión clara sobre las limitaciones del RAID' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (informe técnico y capturas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-3ro-t1-tema5',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-001-3ro-t1-tema5', temaTitulo: 'Hardening y Seguridad del SO',
    titulo: 'Endureciendo el servidor: Buenas prácticas de seguridad',
    objetivo: 'Aplicar técnicas de hardening para proteger un servidor Linux contra accesos no autorizados.',
    indicaciones: [
      'Desactiva el inicio de sesión remoto como usuario `root` a través de SSH.',
      'Configura la autenticación por claves SSH (pública/privada) y deshabilita la autenticación por contraseña.',
      'Configura un firewall básico (UFW o iptables) para permitir solo los puertos 22 (SSH), 80 (HTTP) y 443 (HTTPS).',
      'Instala y configura una herramienta básica de prevención de intrusos como `fail2ban`.',
      'Crea un "Checklist de Hardening" de 10 puntos que se pueda aplicar a cualquier servidor nuevo.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Aseguramiento de SSH', puntos: 3, descripcion: 'Root login desactivado y claves configuradas' },
        { nombre: 'Configuración de Firewall', puntos: 3, descripcion: 'Reglas UFW/iptables correctas y persistentes' },
        { nombre: 'Prevención de fuerza bruta', puntos: 2, descripcion: 'Fail2ban instalado y con una regla básica activa' },
        { nombre: 'Checklist de Hardening', puntos: 2, descripcion: '10 puntos relevantes y aplicables' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (checklist y evidencia de configuración)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-3ro-t1-tema6',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-001-3ro-t1-tema6', temaTitulo: 'Monitoreo y Gestión de Logs',
    titulo: 'El arte de la observabilidad: Analizando registros del sistema',
    objetivo: 'Centralizar, analizar y generar alertas a partir de los registros (logs) del sistema operativo.',
    indicaciones: [
      'Investiga la estructura del directorio `/var/log/` y la función de al menos 4 archivos clave (syslog, auth.log, dmesg, apache2/error.log).',
      'Usa comandos como `grep`, `tail -f` y `journalctl` para filtrar intentos fallidos de inicio de sesión.',
      'Instala una herramienta de monitoreo en tiempo real como `htop`, `nmon` o `glances` y captura el estado del sistema.',
      'Configura una rotación de logs básica con `logrotate` para que los archivos no crezcan indefinidamente.',
      'Escribe un script de bash que busque la palabra "ERROR" en un log y envíe una notificación (puede ser simulada con `echo`).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Conocimiento de logs', puntos: 2, descripcion: '4 archivos de log identificados con su propósito' },
        { nombre: 'Filtrado de registros', puntos: 3, descripcion: 'Uso efectivo de grep, tail o journalctl' },
        { nombre: 'Monitoreo en tiempo real', puntos: 2, descripcion: 'Herramienta instalada y captura de su salida' },
        { nombre: 'Rotación de logs', puntos: 2, descripcion: 'Configuración básica de logrotate entendida' },
        { nombre: 'Script de alerta', puntos: 1, descripcion: 'Script funcional que busca y notifica' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (comandos, scripts y capturas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-3ro-t1-tema7',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-001-3ro-t1-tema7', temaTitulo: 'Estrategias de Respaldo y Recuperación',
    titulo: 'Plan de Recuperación ante Desastres (DRP)',
    objetivo: 'Diseñar e implementar una estrategia de copias de seguridad automatizada y probar su restauración.',
    indicaciones: [
      'Define la estrategia de respaldo 3-2-1 y cómo se aplica a un entorno de servidor.',
      'Utiliza la herramienta `rsync` para crear un respaldo incremental de un directorio de datos a otra ubicación (local o remota).',
      'Crea un script de bash que automatice este respaldo, lo comprima con `tar` y le agregue la fecha al nombre del archivo.',
      'Simula la pérdida total del directorio original y realiza la restauración desde tu respaldo.',
      'Redacta un "Plan de Recuperación ante Desastres" (DRP) de 1 página para una pequeña empresa.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Estrategia 3-2-1', puntos: 2, descripcion: 'Concepto bien explicado y aplicado' },
        { nombre: 'Uso de rsync', puntos: 3, descripcion: 'Comando con flags correctos para respaldo incremental' },
        { nombre: 'Automatización con script', puntos: 2, descripcion: 'Script funcional con compresión y fecha' },
        { nombre: 'Prueba de restauración', puntos: 2, descripcion: 'Evidencia de que los datos se recuperaron íntegros' },
        { nombre: 'Plan DRP', puntos: 1, descripcion: 'Documento conciso y profesional' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Carpeta digital (scripts, evidencia y plan PDF)',
    duracion: '2_semanas', puntos: 10
  },
  {
    id: 'esp-001-3ro-t1-tema8',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-001-3ro-t1-tema8', temaTitulo: 'Automatización con Bash Scripting',
    titulo: 'Scripting profesional: Automatizando tareas del sysadmin',
    objetivo: 'Desarrollar scripts de shell robustos con manejo de variables, condiciones y bucles.',
    indicaciones: [
      'Escribe un script de bash que verifique el espacio en disco (`df -h`). Si una partición supera el 80% de uso, debe mostrar una alerta en rojo.',
      'El script debe pedir el nombre de un usuario como argumento. Si no se proporciona, debe mostrar un mensaje de uso correcto.',
      'Agrega un menú interactivo (usando `case` o `select`) que permita al usuario elegir entre: 1) Ver espacio en disco, 2) Ver usuarios conectados, 3) Salir.',
      'Comenta cada línea del script explicando su función.',
      'Haz el script ejecutable (`chmod +x`) y demuestra su funcionamiento con capturas.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Lógica condicional', puntos: 3, descripcion: 'Verificación de espacio en disco con umbral del 80%' },
        { nombre: 'Manejo de argumentos', puntos: 2, descripcion: 'Validación correcta de la entrada del usuario' },
        { nombre: 'Menú interactivo', puntos: 2, descripcion: 'Estructura case/select funcional' },
        { nombre: 'Comentarios y legibilidad', puntos: 2, descripcion: 'Código bien documentado y ordenado' },
        { nombre: 'Evidencia de ejecución', puntos: 1, descripcion: 'Capturas del script funcionando en diferentes escenarios' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Archivo .sh + Documento PDF con capturas',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-3ro-t1-tema9',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-001-3ro-t1-tema9', temaTitulo: 'Gestión de Dispositivos Móviles (MDM)',
    titulo: 'Administración de flotas de dispositivos móviles',
    objetivo: 'Comprender los conceptos de Mobile Device Management (MDM) y su aplicación en entornos empresariales.',
    indicaciones: [
      'Define qué es un sistema MDM y por qué las empresas lo necesitan (BYOD, seguridad de datos).',
      'Investiga 2 soluciones de MDM de código abierto o gratuitas (ej: MicroMDM, Headwind MDM) y describe sus características.',
      'Enumera 5 políticas que una empresa debería imponer en los teléfonos de sus empleados (ej: requerir PIN, prohibir cámaras, borrado remoto).',
      'Explica el concepto de "Kiosco Mode" (modo quiosco) y da un ejemplo de su uso.',
      'Diseña un diagrama de flujo de lo que sucede cuando un empleado reporta su teléfono corporativo como "perdido".'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de MDM y BYOD', puntos: 2, descripcion: 'Definiciones claras y contexto empresarial' },
        { nombre: 'Soluciones de MDM', puntos: 2, descripcion: '2 herramientas investigadas con sus características' },
        { nombre: 'Políticas de seguridad', puntos: 2, descripcion: '5 políticas realistas y bien justificadas' },
        { nombre: 'Modo Quiosco', puntos: 2, descripcion: 'Concepto y ejemplo de aplicación correctos' },
        { nombre: 'Flujo de dispositivo perdido', puntos: 2, descripcion: 'Diagrama lógico con pasos de seguridad (bloqueo, borrado)' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (investigación y diagrama)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-001-3ro-t1-tema10',
    moduloId: 'esp-001', moduloNombre: 'Sistemas Operativos y Aplicaciones',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-001-3ro-t1-tema10', temaTitulo: 'Proyecto Integrador: Servidor Empresarial Seguro',
    titulo: 'Proyecto: Despliegue y aseguramiento de un servidor de producción',
    objetivo: 'Integrar todos los conocimientos del módulo para desplegar un servidor funcional, seguro y monitoreado.',
    indicaciones: [
      'Escenario: Debes preparar un servidor Ubuntu Server para alojar la intranet de una empresa.',
      'Requisito 1: Configura usuarios, permisos y un script de respaldo automático con `cron` y `rsync`.',
      'Requisito 2: Instala y asegura la pila LAMP, configurando el firewall (UFW) y fail2ban.',
      'Requisito 3: Implementa un contenedor Docker con un servicio adicional (ej: phpMyAdmin o un monitor como Uptime Kuma).',
      'Requisito 4: Genera un "Informe de Entrega" que incluya: topología, credenciales (simuladas), comandos de configuración y el plan de recuperación.',
      'Presenta tu servidor funcionando en una máquina virtual y responde preguntas técnicas sobre tu configuración.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Automatización y respaldos', puntos: 2, descripcion: 'Script y cron job funcionando correctamente' },
        { nombre: 'Servidor web asegurado', puntos: 3, descripcion: 'LAMP operativo con firewall y fail2ban activos' },
        { nombre: 'Implementación de contenedores', puntos: 2, descripcion: 'Servicio Docker adicional corriendo sin conflictos' },
        { nombre: 'Informe de entrega', puntos: 2, descripcion: 'Documentación profesional, completa y clara' },
        { nombre: 'Defensa del proyecto', puntos: 1, descripcion: 'Respuestas técnicas acertadas durante la presentación' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Carpeta digital (VM o evidencia de VPS + Informe PDF)',
    duracion: '3_semanas', puntos: 10
  },

    // ============================================================
  // 🔧 MÓDULO: esp-002 (Mantenimiento Preventivo y Correctivo) - 3ro BTI
  // ============================================================
  {
    id: 'esp-002-3ro-t1-tema1',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-002-3ro-t1-tema1', temaTitulo: 'Pruebas de Estrés y Estabilidad de Hardware',
    titulo: 'Benchmarking y estrés: Llevando el hardware al límite',
    objetivo: 'Utilizar herramientas de estrés (stress testing) para diagnosticar inestabilidades ocultas en componentes de hardware.',
    indicaciones: [
      'Investiga y describe el propósito de 3 herramientas de estrés: Prime95 (CPU), FurMark (GPU) y MemTest86 (RAM).',
      'Ejecuta una prueba de estrés de CPU durante 10 minutos y monitorea las temperaturas usando HWMonitor o Core Temp.',
      'Documenta las temperaturas máximas alcanzadas y explica qué se considera una temperatura "peligrosa" para un procesador moderno.',
      'Analiza un escenario: "La PC se reinicia solo cuando se juegan videojuegos pesados". ¿Qué pruebas harías y qué componente sospecharías?',
      'Crea un "Informe de Estabilidad" modelo que un técnico entregaría a un cliente después de estas pruebas.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Herramientas de estrés', puntos: 2, descripcion: '3 herramientas descritas con su propósito específico' },
        { nombre: 'Ejecución y monitoreo', puntos: 3, descripcion: 'Prueba realizada con registro de temperaturas' },
        { nombre: 'Análisis de temperaturas', puntos: 2, descripcion: 'Identificación correcta de umbrales de peligro' },
        { nombre: 'Diagnóstico de escenario', puntos: 2, descripcion: 'Hipótesis lógica y pruebas propuestas' },
        { nombre: 'Informe modelo', puntos: 1, descripcion: 'Formato profesional y claro' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (informe de estabilidad con capturas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-3ro-t1-tema2',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-002-3ro-t1-tema2', temaTitulo: 'Mantenimiento de Servidores y Equipos de Rack',
    titulo: 'Cuidando el corazón de la empresa: Servidores de Rack',
    objetivo: 'Aplicar procedimientos de mantenimiento preventivo específicos para servidores, incluyendo componentes redundantes.',
    indicaciones: [
      'Diferencia entre un servidor de Torre, Rack y Blade.',
      'Describe el procedimiento seguro para reemplazar un disco duro "Hot-Swap" (en caliente) en un servidor con RAID.',
      'Explica qué es la interfaz IPMI, iLO o iDRAC y cómo se usa para el mantenimiento remoto de un servidor.',
      'Elabora un checklist de mantenimiento preventivo semestral para un servidor (limpieza de ventiladores, revisión de logs, estado de fuentes redundantes).',
      'Menciona 3 normas de seguridad física al trabajar dentro de un centro de datos (Data Center).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Tipos de servidores', puntos: 2, descripcion: 'Diferencias claras entre Torre, Rack y Blade' },
        { nombre: 'Reemplazo Hot-Swap', puntos: 3, descripcion: 'Procedimiento seguro y paso a paso' },
        { nombre: 'Gestión remota (IPMI/iLO)', puntos: 2, descripcion: 'Concepto y utilidad bien explicados' },
        { nombre: 'Checklist de servidor', puntos: 2, descripcion: 'Puntos relevantes y específicos para servidores' },
        { nombre: 'Seguridad en Data Center', puntos: 1, descripcion: '3 normas válidas (ej: control de acceso, EPP)' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (checklist y teoría)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-3ro-t1-tema3',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-002-3ro-t1-tema3', temaTitulo: 'Recuperación Avanzada de Datos',
    titulo: 'Rescate forense: Recuperación de particiones y "File Carving"',
    objetivo: 'Aplicar técnicas avanzadas de software para recuperar datos de discos con tablas de partición dañadas o formateados.',
    indicaciones: [
      'Explica la diferencia entre "Recuperación lógica" y "Recuperación física" (cuándo se necesita una cámara limpia).',
      'Utiliza una herramienta como TestDisk para intentar recuperar una tabla de particiones perdida (puede ser en una memoria USB de prueba).',
      'Utiliza PhotoRec o una herramienta similar para realizar "File Carving" (recuperación por firmas de archivos) en una unidad formateada.',
      'Documenta el porcentaje de éxito y los tipos de archivos que se lograron recuperar y cuáles no.',
      'Escribe un protocolo de "Primera Respuesta" cuando un cliente trae un disco que hace ruidos mecánicos (clic-clic).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Tipos de recuperación', puntos: 2, descripcion: 'Diferencia clara entre lógica y física' },
        { nombre: 'Uso de TestDisk', puntos: 3, descripcion: 'Procedimiento de recuperación de partición documentado' },
        { nombre: 'File Carving con PhotoRec', puntos: 2, descripcion: 'Proceso ejecutado y resultados analizados' },
        { nombre: 'Análisis de resultados', puntos: 2, descripcion: 'Evaluación honesta de qué se recuperó y qué no' },
        { nombre: 'Protocolo de primera respuesta', puntos: 1, descripcion: 'Pasos correctos (no encender, enviar a laboratorio)' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (evidencia de software y protocolo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-3ro-t1-tema4',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-002-3ro-t1-tema4', temaTitulo: 'Sistemas de Energía Ininterrumpida (UPS/SAI)',
    titulo: 'Protegiendo la infraestructura: Mantenimiento de UPS',
    objetivo: 'Comprender, dimensionar y realizar mantenimiento a sistemas de energía ininterrumpida.',
    indicaciones: [
      'Diferencia entre un UPS "Offline", "Interactivo" y "Online" (Doble conversión).',
      'Calcula la capacidad necesaria (en VA) para proteger una PC de escritorio con monitor (investiga consumos típicos) con una autonomía de 15 minutos.',
      'Describe el procedimiento de mantenimiento preventivo de las baterías de un UPS (prueba de descarga, limpieza de bornes, verificación de voltaje).',
      'Explica por qué las baterías de plomo-ácido de un UPS deben reemplazarse cada 2-3 años, incluso si no se usan.',
      'Crea una etiqueta de "Último Mantenimiento" y "Próximo Reemplazo" para pegar en un equipo simulado.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Tipos de UPS', puntos: 2, descripcion: 'Diferencias técnicas bien explicadas' },
        { nombre: 'Cálculo de dimensionamiento', puntos: 3, descripcion: 'Cálculo de VA y autonomía correcto y justificado' },
        { nombre: 'Mantenimiento de baterías', puntos: 2, descripcion: 'Procedimiento de prueba y limpieza seguro' },
        { nombre: 'Ciclo de vida de la batería', puntos: 2, descripcion: 'Explicación química/técnica de la degradación' },
        { nombre: 'Etiqueta de mantenimiento', puntos: 1, descripcion: 'Diseño claro y con campos útiles' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (cálculos y diseño de etiqueta)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-3ro-t1-tema5',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-002-3ro-t1-tema5', temaTitulo: 'Mantenimiento Avanzado de Impresoras Láser',
    titulo: 'Desarmado y reparación de unidades de fusión y tóner',
    objetivo: 'Realizar intervenciones correctivas profundas en impresoras láser empresariales.',
    indicaciones: [
      'Dibuja el recorrido del papel en una impresora láser, identificando: Rodillo de toma, tambor, láser, unidad de fusión (fuser) y rodillo de salida.',
      'Describe el procedimiento para reemplazar la "Unidad de Fusión" (Fuser Unit) y las precauciones (esperar a que enfríe).',
      'Diagnostica 3 fallas complejas: líneas verticales negras, el tóner no se adhiere al papel, atascos recurrentes en la misma zona.',
      'Explica cómo limpiar y mantener los rodillos de toma de papel (pickup rollers) para evitar atascos.',
      'Elabora un "Presupuesto de Reparación" formal para un cliente, incluyendo mano de obra y repuestos.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Recorrido del papel', puntos: 2, descripcion: 'Diagrama con 5 componentes clave identificados' },
        { nombre: 'Reemplazo de Fuser', puntos: 2, descripcion: 'Procedimiento con precauciones de seguridad térmica' },
        { nombre: 'Diagnóstico de fallas', puntos: 3, descripcion: '3 fallas con causa raíz y solución técnica' },
        { nombre: 'Mantenimiento de rodillos', puntos: 2, descripcion: 'Método de limpieza (alcohol isopropílico, etc.)' },
        { nombre: 'Presupuesto formal', puntos: 1, descripcion: 'Documento profesional con costos desglosados' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (diagrama, diagnóstico y presupuesto)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-3ro-t1-tema6',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-002-3ro-t1-tema6', temaTitulo: 'Gestión de Activos y Planes de Mantenimiento (KPIs)',
    titulo: 'De técnico a gestor: Diseñando un plan de mantenimiento anual',
    objetivo: 'Diseñar un plan de mantenimiento preventivo empresarial con indicadores de gestión (KPIs).',
    indicaciones: [
      'Diseña un calendario anual de mantenimiento preventivo para una empresa con 20 PCs, 2 servidores y 3 impresoras.',
      'Define 3 KPIs (Indicadores Clave de Desempeño) para medir la eficacia del mantenimiento (ej: MTBF, MTTR, % de cumplimiento del plan).',
      'Explica cómo calcular el MTBF (Tiempo Medio Entre Fallos) y el MTTR (Tiempo Medio de Reparación).',
      'Crea una plantilla de "Orden de Trabajo" digital que incluya: hora de inicio, hora de fin, repuestos usados y firma del cliente.',
      'Justifica por qué el mantenimiento preventivo reduce el TCO (Costo Total de Propiedad) de los equipos.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Calendario anual', puntos: 3, descripcion: 'Planificación realista y distribuida en 12 meses' },
        { nombre: 'Definición de KPIs', puntos: 2, descripcion: '3 indicadores relevantes para un taller/empresa' },
        { nombre: 'Cálculo de MTBF/MTTR', puntos: 2, descripcion: 'Fórmulas y explicación correctas' },
        { nombre: 'Orden de Trabajo', puntos: 2, descripcion: 'Plantilla completa y profesional' },
        { nombre: 'Justificación del TCO', puntos: 1, descripcion: 'Argumento económico sólido' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Carpeta digital (Excel/PDF con calendario, KPIs y plantilla)',
    duracion: '2_semanas', puntos: 10
  },
  {
    id: 'esp-002-3ro-t1-tema7',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-002-3ro-t1-tema7', temaTitulo: 'Herramientas de Mantenimiento Remoto (RMM)',
    titulo: 'Soporte proactivo: Monitoreo y Mantenimiento Remoto',
    objetivo: 'Utilizar software de Gestión y Monitoreo Remoto (RMM) para realizar mantenimiento sin estar físicamente presente.',
    indicaciones: [
      'Investiga qué es un software RMM (Remote Monitoring and Management) y menciona 2 ejemplos (ej: Atera, NinjaRMM, o alternativas open source como MeshCentral).',
      'Describe cómo se puede programar una tarea de mantenimiento (ej: limpieza de disco, escaneo de antivirus) para que se ejecute automáticamente en horario nocturno.',
      'Explica la diferencia entre "Soporte Reactivo" (el cliente llama cuando algo falla) y "Soporte Proactivo" (el RMM detecta el fallo antes).',
      'Simula (o documenta) la creación de una alerta automática: "Notificar al técnico si el disco C: tiene menos de 10% de espacio libre".',
      'Enumera 3 riesgos de seguridad al tener software de acceso remoto instalado en los equipos de los clientes.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de RMM', puntos: 2, descripcion: 'Definición y 2 ejemplos de software' },
        { nombre: 'Automatización de tareas', puntos: 3, descripcion: 'Descripción clara de cómo programar mantenimiento' },
        { nombre: 'Reactivo vs Proactivo', puntos: 2, descripcion: 'Diferencia bien argumentada' },
        { nombre: 'Configuración de alertas', puntos: 2, descripcion: 'Ejemplo de alerta lógica y bien definido' },
        { nombre: 'Riesgos de seguridad', puntos: 1, descripcion: '3 vulnerabilidades potenciales identificadas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (investigación y simulación)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-3ro-t1-tema8',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-002-3ro-t1-tema8', temaTitulo: 'Gestión de Residuos Electrónicos (RAEE) y Green IT',
    titulo: 'Responsabilidad ambiental: El fin de vida útil de los equipos',
    objetivo: 'Aplicar normativas y buenas prácticas para la disposición final, reciclaje o reutilización de equipos informáticos.',
    indicaciones: [
      'Define qué son los RAEE y por qué son considerados residuos peligrosos (metales pesados como plomo, mercurio, cadmio).',
      'Investiga la normativa o ley de tu país respecto a la disposición de residuos electrónicos.',
      'Diseña un flujo de trabajo para un equipo que ya no es reparable: 1) Borrado seguro de datos (Wiping), 2) Desensamblaje, 3) Clasificación de componentes para reciclaje.',
      'Explica el concepto de "Green IT" (TI Verde) y da 3 ejemplos de cómo un taller de mantenimiento puede ser más ecológico.',
      'Crea un "Certificado de Destrucción de Datos" modelo para entregar a un cliente que dona o bota sus equipos.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de RAEE', puntos: 2, descripcion: 'Definición y mención de metales pesados' },
        { nombre: 'Normativa local', puntos: 2, descripcion: 'Ley o regulación del país investigada y resumida' },
        { nombre: 'Flujo de disposición', puntos: 3, descripcion: 'Pasos de borrado seguro y reciclaje bien estructurados' },
        { nombre: 'Green IT', puntos: 2, descripcion: 'Concepto y 3 ejemplos prácticos en un taller' },
        { nombre: 'Certificado de destrucción', puntos: 1, descripcion: 'Documento formal con campos legales básicos' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (flujo, normativa y certificado)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-3ro-t1-tema9',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-002-3ro-t1-tema9', temaTitulo: 'Actualización y Migración de Sistemas (Upgrades)',
    titulo: 'Planificando la modernización del parque informático',
    objetivo: 'Evaluar, presupuestar y ejecutar la actualización de hardware y software en equipos antiguos de forma eficiente.',
    indicaciones: [
      'Un cliente tiene una PC de hace 5 años que está "muy lenta". Elabora una guía de evaluación para decidir si conviene "Upgradear" o "Reemplazar" el equipo.',
      'Describe el procedimiento seguro para migrar un sistema operativo de un disco HDD antiguo a un disco SSD nuevo sin perder datos (clonación).',
      'Calcula el ROI (Retorno de Inversión) aproximado: Costo del upgrade (SSD + RAM) vs. Costo de una PC nueva, considerando 2 años más de vida útil.',
      'Menciona 3 problemas de compatibilidad que pueden surgir al actualizar hardware antiguo (ej: BIOS antigua no reconoce SSD NVMe).',
      'Crea una "Propuesta de Actualización" formal para el cliente, con opciones A (Upgrade) y B (Equipo nuevo).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Guía de evaluación', puntos: 2, descripcion: 'Criterios claros para decidir entre upgrade o reemplazo' },
        { nombre: 'Migración HDD a SSD', puntos: 3, descripcion: 'Procedimiento de clonación seguro y paso a paso' },
        { nombre: 'Análisis de ROI', puntos: 2, descripcion: 'Cálculo financiero lógico y bien explicado' },
        { nombre: 'Problemas de compatibilidad', puntos: 2, descripcion: '3 obstáculos técnicos reales identificados' },
        { nombre: 'Propuesta formal', puntos: 1, descripcion: 'Documento comercial claro con dos opciones' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (guía, cálculo y propuesta)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-002-3ro-t1-tema10',
    moduloId: 'esp-002', moduloNombre: 'Mantenimiento Preventivo y Correctivo',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-002-3ro-t1-tema10', temaTitulo: 'Proyecto Integrador: Auditoría y Plan de Mantenimiento Empresarial',
    titulo: 'Proyecto: Consultoría integral de mantenimiento para una PyME',
    objetivo: 'Integrar todos los conocimientos del módulo realizando una auditoría completa y proponiendo un plan de acción profesional.',
    indicaciones: [
      'Escenario: Eres contratado para auditar el área de TI de una pequeña empresa de 15 empleados (12 PCs, 1 servidor, 2 impresoras, 1 UPS).',
      'Fase 1 (Diagnóstico): Crea un inventario detallado y un reporte del estado actual de los equipos (identificando cuellos de botella o riesgos).',
      'Fase 2 (Planificación): Diseña el Plan de Mantenimiento Preventivo Anual, incluyendo cronograma, KPIs y presupuesto estimado.',
      'Fase 3 (Protocolos): Redacta el protocolo de respuesta a incidentes y el procedimiento de disposición de RAEE para la empresa.',
      'Fase 4 (Presentación): Prepara una presentación ejecutiva de 10 diapositivas para "vender" tu plan a la gerencia de la empresa.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Diagnóstico e Inventario', puntos: 2, descripcion: 'Levantamiento de información completo y profesional' },
        { nombre: 'Plan de Mantenimiento', puntos: 3, descripcion: 'Cronograma, KPIs y presupuesto realistas y bien estructurados' },
        { nombre: 'Protocolos', puntos: 2, descripcion: 'Documentos de respuesta a incidentes y RAEE claros' },
        { nombre: 'Presentación ejecutiva', puntos: 2, descripcion: 'Diapositivas profesionales, claras y persuasivas' },
        { nombre: 'Defensa del proyecto', puntos: 1, descripcion: 'Dominio del tema y respuestas acertadas a preguntas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Carpeta digital completa (Informes, Plan Excel, Protocolos PDF y Presentación)',
    duracion: '3_semanas', puntos: 10
  },

    // ============================================================
  // 🌐 MÓDULO: esp-003 (Redes y Conectividad) - 3ro BTI
  // ============================================================
  {
    id: 'esp-003-3ro-t1-tema1',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-003-3ro-t1-tema1', temaTitulo: 'Enrutamiento Dinámico (OSPF)',
    titulo: 'Automatizando las rutas: Configuración de OSPF de área única',
    objetivo: 'Configurar y verificar el protocolo de enrutamiento dinámico OSPF para conectar múltiples redes de forma automática.',
    indicaciones: [
      'Diferencia entre enrutamiento estático, dinámico (OSPF, EIGRP, RIP) y sus casos de uso.',
      'En un simulador (Cisco Packet Tracer), diseña una topología con 3 Routers y 3 redes LAN distintas.',
      'Configura OSPF (Process ID 1, Área 0) en todos los routers para que todas las redes se vean entre sí.',
      'Utiliza el comando `show ip route` para verificar que las rutas aprendidas por OSPF (marcadas con "O") aparecen en la tabla.',
      'Simula la caída de un enlace y explica cómo OSPF recalcula la ruta automáticamente.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Conceptos de enrutamiento', puntos: 2, descripcion: 'Diferencias claras entre estático y dinámico' },
        { nombre: 'Topología de red', puntos: 2, descripcion: 'Diseño funcional con 3 routers y 3 LANs' },
        { nombre: 'Configuración OSPF', puntos: 3, descripcion: 'Comandos network y area correctos en los 3 routers' },
        { nombre: 'Verificación', puntos: 2, descripcion: 'Evidencia de rutas "O" en la tabla de enrutamiento' },
        { nombre: 'Análisis de convergencia', puntos: 1, descripcion: 'Explicación correcta de la recalculación de rutas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (capturas del simulador y explicación)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-3ro-t1-tema2',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-003-3ro-t1-tema2', temaTitulo: 'Seguridad en Redes: Listas de Control de Acceso (ACLs)',
    titulo: 'Filtrando el tráfico: Implementación de ACLs Estándar y Extendidas',
    objetivo: 'Diseñar y aplicar reglas de filtrado de tráfico para proteger recursos de red específicos.',
    indicaciones: [
      'Explica la diferencia entre una ACL Estándar (1-99) y una ACL Extendida (100-199).',
      'En un simulador, crea una ACL Extendida que: 1) Permita a la PC_A acceder al servidor web (puerto 80), 2) Deniegue a la PC_A el acceso por ICMP (ping) al mismo servidor, 3) Permita todo el demás tráfico.',
      'Aplica la ACL en la interfaz correcta (entrada o salida) del router.',
      'Realiza pruebas de ping y acceso web desde el navegador del simulador para demostrar que la regla funciona.',
      'Explica la regla implícita "Deny Any" al final de toda ACL.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Teoría de ACLs', puntos: 2, descripcion: 'Diferencia clara entre estándar y extendida' },
        { nombre: 'Configuración de la ACL', puntos: 4, descripcion: 'Reglas de permiso y denegación sintácticamente correctas' },
        { nombre: 'Aplicación en interfaz', puntos: 2, descripcion: 'Dirección del tráfico (in/out) elegida correctamente' },
        { nombre: 'Pruebas de funcionamiento', puntos: 1, descripcion: 'Evidencia de que el ping falla pero el web funciona' },
        { nombre: 'Regla implícita', puntos: 1, descripcion: 'Explicación correcta del "deny any" final' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (configuración y pruebas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-3ro-t1-tema3',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-003-3ro-t1-tema3', temaTitulo: 'Traducción de Direcciones de Red (NAT/PAT)',
    titulo: 'Conectando la red local a Internet: Configuración de NAT',
    objetivo: 'Configurar NAT estático y dinámico (PAT) para permitir que dispositivos con IP privada accedan a Internet.',
    indicaciones: [
      'Define qué es NAT y por qué es esencial para la conservación de direcciones IPv4 públicas.',
      'Diferencia entre NAT Estático (1 a 1), NAT Dinámico y PAT (Overload).',
      'En un simulador, configura PAT (NAT Overload) en el router de borde para que toda la red LAN 192.168.1.0/24 salga a Internet usando una sola IP pública simulada.',
      'Utiliza el comando `show ip nat translations` para verificar las traducciones activas.',
      'Dibuja el flujo de un paquete desde la PC interna hasta el servidor externo, mostrando cómo cambian las IPs de origen.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de NAT', puntos: 2, descripcion: 'Definición y justificación de su uso' },
        { nombre: 'Tipos de NAT', puntos: 2, descripcion: 'Diferencias claras entre Estático, Dinámico y PAT' },
        { nombre: 'Configuración PAT', puntos: 3, descripcion: 'ACL de origen, pool o interfaz y comando ip nat inside/outside correctos' },
        { nombre: 'Verificación', puntos: 2, descripcion: 'Uso correcto de show ip nat translations' },
        { nombre: 'Diagrama de flujo', puntos: 1, descripcion: 'Representación clara del cambio de IP en el paquete' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas o PDF del simulador',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-3ro-t1-tema4',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-003-3ro-t1-tema4', temaTitulo: 'Redes Inalámbricas Empresariales (WLAN)',
    titulo: 'Diseño de una red Wi-Fi corporativa segura',
    objetivo: 'Planificar e implementar una red inalámbrica empresarial utilizando estándares modernos y autenticación robusta.',
    indicaciones: [
      'Investiga las diferencias entre los estándares 802.11n, 802.11ac (Wi-Fi 5) y 802.11ax (Wi-Fi 6).',
      'Explica la arquitectura de una red WLAN empresarial: APs ligeros (LAP) y Controlador de WLAN (WLC).',
      'Diseña la configuración de seguridad para una red corporativa: WPA3-Enterprise con servidor RADIUS (conceptual).',
      'Menciona 3 factores que afectan la cobertura de una señal Wi-Fi (ej: atenuación por paredes, interferencia de microondas).',
      'Utiliza una herramienta de mapa de calor (Heatmap) en papel o software para ubicar 2 APs en un plano de oficina simulado.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Estándares Wi-Fi', puntos: 2, descripcion: 'Diferencias de velocidad y tecnología entre n, ac y ax' },
        { nombre: 'Arquitectura WLAN', puntos: 2, descripcion: 'Roles del AP y el Controlador bien explicados' },
        { nombre: 'Seguridad WPA3-Enterprise', puntos: 3, descripcion: 'Configuración conceptual con RADIUS descrita' },
        { nombre: 'Factores de cobertura', puntos: 2, descripcion: '3 interferencias o atenuaciones identificadas' },
        { nombre: 'Mapa de calor', puntos: 1, descripcion: 'Ubicación lógica de los APs en el plano' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (diseño y teoría)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-3ro-t1-tema5',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-003-3ro-t1-tema5', temaTitulo: 'Introducción a IPv6',
    titulo: 'El futuro de Internet: Direccionamiento y configuración IPv6',
    objetivo: 'Comprender la estructura de las direcciones IPv6 y configurarlas en dispositivos de red.',
    indicaciones: [
      'Explica por qué fue necesario crear IPv6 (agotamiento de IPv4) y menciona 3 mejoras clave respecto a IPv4.',
      'Comprime las siguientes direcciones IPv6: 2001:0db8:0000:0000:0000:ff00:0042:8329 y ::1.',
      'Identifica el tipo de las siguientes direcciones: Unicast Global, Link-Local (FE80::), Multicast (FF02::).',
      'En un simulador, configura una dirección IPv6 estática en la interfaz de un router y habilita el enrutamiento IPv6 (`ipv6 unicast-routing`).',
      'Verifica la conectividad usando el comando `ping ipv6`.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Necesidad y mejoras de IPv6', puntos: 2, descripcion: 'Agotamiento de IPv4 y 3 mejoras bien explicadas' },
        { nombre: 'Compresión de direcciones', puntos: 2, descripcion: 'Las 2 direcciones comprimidas correctamente' },
        { nombre: 'Tipos de dirección', puntos: 2, descripcion: 'Clasificación correcta de los 3 ejemplos' },
        { nombre: 'Configuración en router', puntos: 3, descripcion: 'Comandos ipv6 address y unicast-routing correctos' },
        { nombre: 'Verificación', puntos: 1, descripcion: 'Evidencia de ping exitoso' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas o PDF del simulador',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-3ro-t1-tema6',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-003-3ro-t1-tema6', temaTitulo: 'Redes Privadas Virtuales (VPN)',
    titulo: 'Conectando sucursales de forma segura: Túneles VPN',
    objetivo: 'Comprender y simular la creación de una conexión segura a través de una red pública (Internet).',
    indicaciones: [
      'Define qué es una VPN y la diferencia entre VPN de Acceso Remoto (Remote Access) y VPN Site-to-Site.',
      'Explica los conceptos de "Tunelización", "Cifrado" (ej: AES) y "Autenticación" (ej: Pre-shared Key).',
      'En un simulador, configura una VPN Site-to-Site básica entre dos routers (usando GRE o IPsec conceptualmente, según la versión del simulador).',
      'Demuestra que las redes privadas de ambas sucursales pueden comunicarse a través del túnel.',
      'Menciona 2 ventajas de usar una VPN en lugar de una línea arrendada (Leased Line) dedicada.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto y tipos de VPN', puntos: 2, descripcion: 'Definición clara y diferencia entre Remote y Site-to-Site' },
        { nombre: 'Mecanismos de seguridad', puntos: 2, descripcion: 'Tunelización, cifrado y autenticación bien explicados' },
        { nombre: 'Configuración simulada', puntos: 3, descripcion: 'Túnel configurado y funcional en el simulador' },
        { nombre: 'Prueba de conectividad', puntos: 2, descripcion: 'Ping exitoso entre redes remotas a través del túnel' },
        { nombre: 'Ventajas vs Línea Arrendada', puntos: 1, descripcion: '2 ventajas válidas (costo, flexibilidad)' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (configuración y teoría)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-3ro-t1-tema7',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-003-3ro-t1-tema7', temaTitulo: 'Monitoreo de Redes con SNMP',
    titulo: 'Observabilidad de la red: Configuración de SNMP',
    objetivo: 'Implementar el protocolo SNMP para monitorear el estado y rendimiento de dispositivos de red.',
    indicaciones: [
      'Explica qué es SNMP (Simple Network Management Protocol) y la diferencia entre SNMPv2c y SNMPv3 (seguridad).',
      'Define los roles de: Manager (servidor de monitoreo), Agent (dispositivo de red) y MIB (Base de Información de Gestión).',
      'Configura SNMPv2c en un router o switch del simulador, estableciendo una "Community String" de solo lectura (ej: "public_ro").',
      'Simula la conexión de un servidor de monitoreo (ej: PRTG, Zabbix o una herramienta simple del simulador) que consulte este dispositivo.',
      'Crea un dashboard conceptual (dibujo o captura) que muestre: uso de CPU, uso de ancho de banda y estado de la interfaz.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de SNMP', puntos: 2, descripcion: 'Definición y diferencia de seguridad entre v2c y v3' },
        { nombre: 'Componentes SNMP', puntos: 2, descripcion: 'Manager, Agent y MIB bien definidos' },
        { nombre: 'Configuración del Agente', puntos: 3, descripcion: 'Comandos snmp-server community correctos' },
        { nombre: 'Consulta del Manager', puntos: 2, descripcion: 'Evidencia de que el servidor recibe datos del dispositivo' },
        { nombre: 'Dashboard conceptual', puntos: 1, descripcion: 'Diseño visual claro de las métricas monitoreadas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (configuración y dashboard)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-3ro-t1-tema8',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-003-3ro-t1-tema8', temaTitulo: 'Introducción a la Fibra Óptica',
    titulo: 'El backbone de alta velocidad: Fibra Monomodo vs Multimodo',
    objetivo: 'Comprender los principios de la transmisión por fibra óptica y los procedimientos de instalación y certificación.',
    indicaciones: [
      'Explica el principio de "Reflexión Interna Total" que permite que la luz viaje por la fibra.',
      'Compara la Fibra Monomodo (SMF) y Multimodo (MMF) en cuanto a: núcleo, fuente de luz (láser vs LED), distancia y costo.',
      'Identifica los tipos de conectores más comunes: LC, SC, ST y FC.',
      'Describe el uso de un "Medidor de Potencia Óptica" (OPM) y un "Localizador Visual de Fallos" (VFL o lápiz óptico).',
      'Menciona 3 precauciones críticas de seguridad y limpieza al manipular cables de fibra óptica.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Principio de transmisión', puntos: 2, descripcion: 'Explicación correcta de la reflexión interna total' },
        { nombre: 'SMF vs MMF', puntos: 3, descripcion: 'Comparativa completa en 4 aspectos solicitados' },
        { nombre: 'Conectores ópticos', puntos: 2, descripcion: '4 tipos de conectores identificados y dibujados' },
        { nombre: 'Herramientas de prueba', puntos: 2, descripcion: 'Uso de OPM y VFL bien descrito' },
        { nombre: 'Precauciones de seguridad', puntos: 1, descripcion: '3 normas válidas (ej: no mirar el extremo, limpieza)' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-3ro-t1-tema9',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-003-3ro-t1-tema9', temaTitulo: 'Solución de Problemas de Red (Troubleshooting)',
    titulo: 'Metodología de diagnóstico: El modelo de 7 pasos',
    objetivo: 'Aplicar una metodología estructurada para diagnosticar y resolver fallos complejos de red.',
    indicaciones: [
      'Enumera y explica los 7 pasos del modelo de solución de problemas de Cisco (Definir el problema, Recopilar hechos, Analizar, Proponer causa, Implementar solución, Verificar, Documentar).',
      'Analiza el siguiente caso: "Los usuarios de la VLAN 20 no tienen internet, pero la VLAN 10 sí. El router tiene las rutas correctas". Propón 3 posibles causas.',
      'Utiliza las herramientas `ping`, `tracert`, `nslookup` y `show interfaces` para describir cómo aislarías el problema del caso anterior.',
      'Redacta un "Informe de Resolución de Incidente" formal basado en el caso resuelto.',
      'Explica la importancia de la documentación final para la base de conocimientos del equipo de TI.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Modelo de 7 pasos', puntos: 2, descripcion: 'Pasos enumerados y explicados correctamente' },
        { nombre: 'Análisis del caso', puntos: 3, descripcion: '3 causas probables lógicas y bien fundamentadas' },
        { nombre: 'Uso de herramientas', puntos: 2, descripcion: 'Aplicación correcta de las 4 herramientas de diagnóstico' },
        { nombre: 'Informe de incidente', puntos: 2, descripcion: 'Documento profesional con el formato adecuado' },
        { nombre: 'Importancia de documentar', puntos: 1, descripcion: 'Reflexión válida sobre la base de conocimientos' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (análisis e informe)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-003-3ro-t1-tema10',
    moduloId: 'esp-003', moduloNombre: 'Redes y Conectividad',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-003-3ro-t1-tema10', temaTitulo: 'Proyecto Integrador: Diseño de Red Empresarial',
    titulo: 'Proyecto: Implementación completa de una red corporativa',
    objetivo: 'Integrar todos los conocimientos del módulo diseñando, configurando y documentando una red empresarial completa en un simulador.',
    indicaciones: [
      'Escenario: Una empresa tiene una sede central y una sucursal. Necesitan: 2 VLANs por sede, enrutamiento OSPF entre ellas, NAT para salida a Internet, y una VPN Site-to-Site para conectar las sedes.',
      'Fase 1: Diseña la topología lógica y física en Cisco Packet Tracer, asignando el esquema de direccionamiento IPv4.',
      'Fase 2: Configura switches (VLANs, Trunks), routers (OSPF, NAT, VPN) y PCs.',
      'Fase 3: Implementa una ACL básica para proteger el servidor de la sede central.',
      'Fase 4: Elabora la "Documentación Técnica del Proyecto" (Topología, Tabla de direccionamiento, Configuraciones de los dispositivos y Manual de usuario).',
      'Defiende tu proyecto en clase demostrando la conectividad de extremo a extremo y la caída controlada de un enlace.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Diseño y Direccionamiento', puntos: 2, descripcion: 'Topología coherente y tabla IP sin conflictos' },
        { nombre: 'Configuración de Switching', puntos: 2, descripcion: 'VLANs y Trunks operativos' },
        { nombre: 'Configuración de Routing y Servicios', puntos: 3, descripcion: 'OSPF, NAT y VPN funcionando correctamente' },
        { nombre: 'Seguridad (ACL)', puntos: 1, descripcion: 'Regla de filtrado aplicada y verificada' },
        { nombre: 'Documentación y Defensa', puntos: 2, descripcion: 'Informe completo y demostración fluida en clase' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Archivo .pkt (Packet Tracer) + Carpeta digital con documentación PDF',
    duracion: '3_semanas', puntos: 10
  },

    // ============================================================
  // 🔧 MÓDULO: esp-004 (Soporte Técnico Informático) - 3ro BTI
  // ============================================================
  {
    id: 'esp-004-3ro-t1-tema1',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-004-3ro-t1-tema1', temaTitulo: 'Fundamentos de ITIL y Gestión de Servicios',
    titulo: 'De la reparación a la gestión: Incidentes vs Problemas',
    objetivo: 'Aplicar los conceptos básicos de la biblioteca ITIL para gestionar el ciclo de vida de los servicios de TI.',
    indicaciones: [
      'Define qué es ITIL y cuál es su objetivo principal en una organización.',
      'Explica con un ejemplo real la diferencia crítica entre un "Incidente" (ej: la impresora no funciona) y un "Problema" (ej: el servidor de impresión falla cada viernes).',
      'Diseña el flujo de vida de un ticket en un sistema de Help Desk: Registro → Clasificación → Investigación → Resolución → Cierre.',
      'Redacta un "Acuerdo de Nivel de Servicio" (SLA) simplificado para el soporte a estudiantes, definiendo tiempos de respuesta para prioridades Alta, Media y Baja.',
      'Menciona 3 beneficios que obtiene una empresa al implementar un marco de trabajo como ITIL.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de ITIL', puntos: 2, descripcion: 'Definición clara y objetivo bien explicado' },
        { nombre: 'Incidente vs Problema', puntos: 3, descripcion: 'Diferenciación correcta con ejemplos prácticos' },
        { nombre: 'Flujo del ticket', puntos: 2, descripcion: 'Las 5 etapas del ciclo de vida bien descritas' },
        { nombre: 'Diseño del SLA', puntos: 2, descripcion: 'Tiempos de respuesta realistas y bien categorizados' },
        { nombre: 'Beneficios', puntos: 1, descripcion: '3 ventajas válidas de usar ITIL' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (diagramas y redacción formal)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-3ro-t1-tema2',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-004-3ro-t1-tema2', temaTitulo: 'Soporte Proactivo con Herramientas RMM',
    titulo: 'Monitoreo remoto: Detectando fallos antes de que ocurran',
    objetivo: 'Configurar y utilizar software de Gestión y Monitoreo Remoto (RMM) para el mantenimiento proactivo de flotas de equipos.',
    indicaciones: [
      'Investiga qué es un software RMM y compara 2 opciones (ej: Atera, NinjaRMM, o la alternativa open-source MeshCentral).',
      'Simula la configuración de una alerta automatizada: "Notificar al técnico si el disco C: tiene menos de 10% de espacio libre".',
      'Describe cómo se puede programar una tarea de mantenimiento (ej: limpieza de temporales, escaneo de antivirus) para que se ejecute en horario nocturno sin molestar al usuario.',
      'Explica la diferencia entre el "Soporte Reactivo" (break-fix) y el "Soporte Proactivo" (gestionado).',
      'Enumera 3 riesgos de seguridad al tener agentes de acceso remoto instalados permanentemente en los equipos.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto y comparación RMM', puntos: 2, descripcion: 'Definición y 2 herramientas comparadas' },
        { nombre: 'Configuración de alertas', puntos: 3, descripcion: 'Regla de alerta lógica y bien detallada' },
        { nombre: 'Automatización de tareas', puntos: 2, descripcion: 'Descripción clara del mantenimiento programado' },
        { nombre: 'Reactivo vs Proactivo', puntos: 2, descripcion: 'Diferencia bien argumentada con ejemplos' },
        { nombre: 'Riesgos de seguridad', puntos: 1, descripcion: '3 vulnerabilidades potenciales identificadas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (investigación y simulación)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-3ro-t1-tema3',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-004-3ro-t1-tema3', temaTitulo: 'Diagnóstico Avanzado de Hardware y BSOD',
    titulo: 'Investigando pantallas azules: Análisis de volcados de memoria',
    objetivo: 'Diagnosticar la causa raíz de fallos críticos del sistema operativo utilizando archivos de volcado (dump) y herramientas especializadas.',
    indicaciones: [
      'Explica qué es un BSOD (Blue Screen of Death) y qué información contiene un archivo "Minidump" (.dmp).',
      'Descarga e instala una herramienta de análisis como BlueScreenView o WinDbg.',
      'Analiza un archivo de volcado de ejemplo (o investiga un código de error común como CRITICAL_PROCESS_DIED) e identifica el controlador (.sys) causante.',
      'Describe el procedimiento para iniciar Windows en "Modo Seguro" y por qué es el primer paso para aislar fallos de controladores.',
      'Elabora una "Guía de Referencia Rápida" con los 5 códigos de error de BSOD más comunes y su solución general.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Concepto de BSOD y Dump', puntos: 2, descripcion: 'Explicación técnica clara de ambos elementos' },
        { nombre: 'Uso de herramienta de análisis', puntos: 3, descripcion: 'Procedimiento para leer el archivo .dmp bien descrito' },
        { nombre: 'Identificación del controlador', puntos: 2, descripcion: 'Análisis correcto del archivo causante del fallo' },
        { nombre: 'Modo Seguro', puntos: 2, descripcion: 'Ruta de acceso y utilidad bien explicadas' },
        { nombre: 'Guía de códigos', puntos: 1, descripcion: '5 errores con soluciones prácticas y reales' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (análisis y guía de referencia)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-3ro-t1-tema4',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-004-3ro-t1-tema4', temaTitulo: 'Recuperación de Datos y Forense Digital Básica',
    titulo: 'Rescate de información: Técnicas de recuperación lógica',
    objetivo: 'Aplicar técnicas de software para recuperar datos de discos con tablas de partición dañadas o formateados, respetando la cadena de custodia.',
    indicaciones: [
      'Diferencia entre "Recuperación Lógica" (software) y "Recuperación Física" (laboratorio de cámara limpia).',
      'Utiliza una herramienta como TestDisk para intentar recuperar una tabla de particiones perdida en una memoria USB de prueba.',
      'Utiliza PhotoRec (o similar) para realizar "File Carving" (recuperación por firmas de archivos) en una unidad formateada.',
      'Documenta el porcentaje de éxito y explica por qué algunos archivos se recuperan sin nombre original.',
      'Escribe un protocolo de "Primera Respuesta" de 5 pasos para cuando un cliente trae un disco que hace ruidos mecánicos (clic-clic).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Tipos de recuperación', puntos: 2, descripcion: 'Diferencia clara entre lógica y física' },
        { nombre: 'Uso de TestDisk', puntos: 3, descripcion: 'Procedimiento de recuperación de partición documentado' },
        { nombre: 'File Carving', puntos: 2, descripcion: 'Proceso ejecutado y resultados analizados' },
        { nombre: 'Análisis de resultados', puntos: 2, descripcion: 'Evaluación honesta de qué se recuperó y por qué' },
        { nombre: 'Protocolo de primera respuesta', puntos: 1, descripcion: '5 pasos correctos (ej: no encender, enviar a laboratorio)' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (evidencia de software y protocolo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-3ro-t1-tema5',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-004-3ro-t1-tema5', temaTitulo: 'Virtualización para Entornos de Prueba (Sandboxing)',
    titulo: 'El laboratorio seguro: Probando soluciones sin riesgos',
    objetivo: 'Utilizar máquinas virtuales para crear entornos aislados (sandbox) donde probar configuraciones, actualizaciones o limpiezas de malware.',
    indicaciones: [
      'Explica por qué un técnico profesional debe usar una Máquina Virtual (VM) antes de aplicar una solución drástica en el equipo del cliente.',
      'Instala un hipervisor (VirtualBox o VMware Player) y crea una VM con Windows o Linux.',
      'Configura la VM en modo "Red NAT" o "Red Interna" para aislarla de la red principal de la institución.',
      'Toma una "Instantánea" (Snapshot) del estado limpio de la VM.',
      'Simula un cambio riesgoso (ej: desinstalar un componente del sistema), observa el fallo y restaura la VM a la instantánea segura.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Justificación del Sandbox', puntos: 2, descripcion: 'Razones válidas de seguridad y estabilidad' },
        { nombre: 'Creación de la VM', puntos: 3, descripcion: 'Hipervisor instalado y SO invitado funcionando' },
        { nombre: 'Aislamiento de red', puntos: 2, descripcion: 'Configuración de red segura (NAT/Interna) explicada' },
        { nombre: 'Uso de Snapshots', puntos: 2, descripcion: 'Creación y restauración exitosa documentada' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Capturas de pantalla claras y ordenadas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (guía paso a paso con capturas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-3ro-t1-tema6',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-004-3ro-t1-tema6', temaTitulo: 'Respuesta a Incidentes de Seguridad en Endpoint',
    titulo: 'Contención y erradicación: Actuando ante un malware',
    objetivo: 'Aplicar un protocolo básico de respuesta a incidentes cuando se detecta una infección por malware en un equipo corporativo.',
    indicaciones: [
      'Define las 6 fases de la respuesta a incidentes: Preparación, Identificación, Contención, Erradicación, Recuperación y Lecciones aprendidas.',
      'Describe el procedimiento inmediato de "Contención" para un equipo infectado (ej: desconectar de la red, no apagar inmediatamente si se requiere RAM forense).',
      'Investiga cómo usar una herramienta de escaneo de segunda opinión (ej: Malwarebytes, ESET Online Scanner) junto con el antivirus principal.',
      'Explica qué es un "Falso Positivo" y cómo añadir una exclusión segura en el antivirus corporativo.',
      'Redacta un "Informe Post-Incidente" modelo para un cliente, explicando qué pasó, cómo se solucionó y cómo prevenirlo.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Fases de respuesta', puntos: 2, descripcion: 'Las 6 fases enumeradas y explicadas' },
        { nombre: 'Procedimiento de contención', puntos: 3, descripcion: 'Pasos inmediatos correctos y seguros' },
        { nombre: 'Herramientas de escaneo', puntos: 2, descripcion: 'Uso de segunda opinión bien descrito' },
        { nombre: 'Falsos positivos', puntos: 1, descripcion: 'Concepto y procedimiento de exclusión' },
        { nombre: 'Informe Post-Incidente', puntos: 2, descripcion: 'Documento profesional, claro y tranquilizador' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (protocolo e informe)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-3ro-t1-tema7',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-004-3ro-t1-tema7', temaTitulo: 'Automatización de Soporte con Scripting',
    titulo: 'El poder de la automatización: Scripts para el técnico',
    objetivo: 'Desarrollar scripts básicos (PowerShell o Bash) para automatizar tareas repetitivas de diagnóstico y mantenimiento.',
    indicaciones: [
      'Escribe un script que recopile información básica del sistema: Nombre del equipo, dirección IP, versión del SO y espacio libre en disco C:.',
      'Agrega una función al script que limpie automáticamente la carpeta de archivos temporales (`%temp%`).',
      'El script debe guardar toda esta información en un archivo de texto (.txt) o .log con la fecha y hora en el nombre.',
      'Comenta cada línea del script explicando su función para que otro técnico pueda entenderlo.',
      'Ejecuta el script como Administrador y adjunta el archivo de salida generado como evidencia.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Recolección de datos', puntos: 3, descripcion: 'El script obtiene correctamente los 4 datos solicitados' },
        { nombre: 'Función de limpieza', puntos: 2, descripcion: 'Comando de borrado de temporales incluido' },
        { nombre: 'Generación de Log', puntos: 2, descripcion: 'Archivo de salida con fecha/hora generado' },
        { nombre: 'Comentarios en el código', puntos: 2, descripcion: 'Código bien documentado y legible' },
        { nombre: 'Evidencia de ejecución', puntos: 1, descripcion: 'Captura del script corriendo y archivo log adjunto' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Archivo de script (.ps1 o .sh) + PDF con el log de salida',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-3ro-t1-tema8',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-004-3ro-t1-tema8', temaTitulo: 'Ciclo de Vida de Activos y Baja de Equipos',
    titulo: 'El fin de la vida útil: Inventario, borrado seguro y RAEE',
    objetivo: 'Gestionar la baja de equipos informáticos garantizando la seguridad de los datos y el cumplimiento ambiental.',
    indicaciones: [
      'Describe el proceso de "Borrado Seguro" (Wiping) de un disco duro, mencionando estándares como DoD 5220.22-M o el uso de herramientas como DBAN.',
      'Explica por qué formatear rápidamente NO es suficiente para proteger los datos antes de donar o vender un equipo.',
      'Define qué son los RAEE (Residuos de Aparatos Eléctricos y Electrónicos) y cómo debe gestionarse su disposición final en tu país.',
      'Diseña un "Certificado de Destrucción de Datos" formal que se le entrega al cliente tras la baja de un equipo.',
      'Crea un flujo de trabajo de 5 pasos para la "Jubilación" de una computadora corporativa.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Borrado Seguro', puntos: 3, descripcion: 'Concepto y mención de estándares o herramientas válidas' },
        { nombre: 'Riesgos del formateo rápido', puntos: 2, descripcion: 'Explicación técnica de la recuperabilidad de datos' },
        { nombre: 'Gestión de RAEE', puntos: 2, descripcion: 'Definición y método de reciclaje local' },
        { nombre: 'Certificado de destrucción', puntos: 2, descripcion: 'Documento formal con campos legales básicos' },
        { nombre: 'Flujo de jubilación', puntos: 1, descripcion: '5 pasos lógicos y ordenados' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (certificado y flujo de trabajo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-3ro-t1-tema9',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-004-3ro-t1-tema9', temaTitulo: 'Comunicación Técnica y Atención al Cliente Avanzada',
    titulo: 'Traduciendo lo técnico y manejando la frustración',
    objetivo: 'Desarrollar habilidades blandas profesionales para comunicar soluciones complejas y manejar clientes difíciles.',
    indicaciones: [
      'Toma un problema técnico complejo (ej: "Fallo de segmentación en la tabla de enrutamiento" o "Corrupción del registro de Windows").',
      'Escribe 2 explicaciones: una para otro técnico (con jerga técnica) y otra para un usuario final de 60 años (con analogías simples).',
      'Redacta un correo electrónico profesional informando a un cliente que su equipo estará listo mañana, pero que se recomienda urgentemente cambiar el disco duro.',
      'Enumera 5 reglas de oro de la atención al cliente en TI (ej: no culpar al usuario, escuchar activamente, gestionar expectativas).',
      'Escribe un guion de 1 minuto para manejar a un cliente que llama gritando porque "nada funciona".'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Adaptación del lenguaje', puntos: 3, descripcion: 'Las 2 explicaciones son adecuadas para cada audiencia' },
        { nombre: 'Correo profesional', puntos: 3, descripcion: 'Tono adecuado, claro y con la recomendación técnica' },
        { nombre: 'Reglas de atención al cliente', puntos: 2, descripcion: '5 reglas válidas y aplicables al entorno TI' },
        { nombre: 'Guion de manejo de crisis', puntos: 2, descripcion: 'Respuesta empática, profesional y orientada a la solución' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (explicaciones, correo y guion)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-004-3ro-t1-tema10',
    moduloId: 'esp-004', moduloNombre: 'Soporte Técnico Informático',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-004-3ro-t1-tema10', temaTitulo: 'Proyecto Integrador: Simulación de Centro de Servicios (Help Desk)',
    titulo: 'Proyecto: Operación completa de un Help Desk empresarial',
    objetivo: 'Integrar todas las habilidades de soporte en una simulación realista de atención, diagnóstico y resolución para un cliente corporativo.',
    indicaciones: [
      'Escenario: Eres el técnico de nivel 2 en una empresa. Recibes un ticket escalado: "El departamento de ventas no puede acceder al servidor de archivos y sus PCs están lentas".',
      'Fase 1: Crea el ticket en un sistema (real o simulado en Excel) asignando prioridad, SLA y categoría.',
      'Fase 2: Documenta tu proceso de diagnóstico remoto (uso de RMM, revisión de logs, prueba de red).',
      'Fase 3: Aplica la solución (puede ser documentada como un procedimiento de reparación) y redacta el correo de cierre al usuario.',
      'Fase 4: Genera un "Informe Mensual de Soporte" con métricas simuladas: Total de tickets, Tiempo promedio de resolución (MTTR) y Satisfacción del cliente.',
      'Presenta tu caso en clase (5 minutos) como si fuera una revisión con el gerente de TI.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Gestión del ticket', puntos: 2, descripcion: 'Ticket creado con prioridad, SLA y categoría coherentes' },
        { nombre: 'Proceso de diagnóstico', puntos: 3, descripcion: 'Metodología lógica y uso de herramientas documentado' },
        { nombre: 'Solución y comunicación', puntos: 2, descripcion: 'Procedimiento de reparación y correo de cierre profesional' },
        { nombre: 'Informe de métricas', puntos: 2, descripcion: 'Datos (MTTR, satisfacción) calculados y presentados claramente' },
        { nombre: 'Presentación oral', puntos: 1, descripcion: 'Exposición clara, profesional y dentro del tiempo' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Carpeta digital completa (Ticket, Diagnóstico, Correo, Informe PDF y Diapositivas)',
    duracion: '2_semanas', puntos: 10
  },

    // ============================================================
  // ⚡ MÓDULO: esp-005 (Fundamentos de Electricidad y Electrónica) - 3ro BTI
  // ============================================================
  {
    id: 'esp-005-3ro-t1-tema1',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-005-3ro-t1-tema1', temaTitulo: 'Amplificadores Operacionales (Op-Amp)',
    titulo: 'El cerebro analógico: Comparadores y Amplificadores',
    objetivo: 'Comprender y aplicar amplificadores operacionales en configuraciones básicas de la industria.',
    indicaciones: [
      'Explica las características ideales de un Op-Amp (impedancia de entrada infinita, ganancia infinita, etc.).',
      'Diseña un circuito comparador de voltaje usando un LM741 o LM358 para detectar cuando una señal supera un umbral (ej: 2.5V).',
      'Diseña un circuito amplificador no inversor con una ganancia de 5. Calcula los valores de las resistencias.',
      'Simula ambos circuitos en software (Proteus, Tinkercad o LTspice) y captura las formas de onda de entrada y salida.',
      'Menciona 3 aplicaciones reales de los Op-Amps en equipos informáticos o de audio.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Características del Op-Amp', puntos: 2, descripcion: 'Conceptos ideales bien explicados' },
        { nombre: 'Circuito comparador', puntos: 3, descripcion: 'Diseño correcto con umbral definido' },
        { nombre: 'Amplificador no inversor', puntos: 2, descripcion: 'Cálculo de resistencias para ganancia de 5 correcto' },
        { nombre: 'Simulación y formas de onda', puntos: 2, descripcion: 'Evidencia de simulación con gráficas claras' },
        { nombre: 'Aplicaciones reales', puntos: 1, descripcion: '3 ejemplos válidos y bien contextualizados' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (diseños, cálculos y capturas de simulación)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-3ro-t1-tema2',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-005-3ro-t1-tema2', temaTitulo: 'Fuentes Conmutadas (SMPS)',
    titulo: 'Eficiencia energética: Analizando un convertidor Buck',
    objetivo: 'Comprender el funcionamiento de las fuentes de poder conmutadas y su superioridad sobre las lineales.',
    indicaciones: [
      'Diferencia entre una fuente lineal (ej: LM7805) y una fuente conmutada (ej: LM2596) en términos de eficiencia y disipación de calor.',
      'Dibuja el diagrama esquemático básico de un convertidor reductor (Buck Converter) e identifica: interruptor (transistor/MOSFET), diodo, inductor y capacitor.',
      'Explica el concepto de "Ciclo de Trabajo" (Duty Cycle) y cómo afecta al voltaje de salida.',
      'Calcula la eficiencia de una fuente si la potencia de entrada es 12W y la de salida es 10.5W.',
      'Menciona 3 precauciones de seguridad al reparar fuentes conmutadas de alto voltaje.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Lineal vs Conmutada', puntos: 2, descripcion: 'Comparación clara de eficiencia y calor' },
        { nombre: 'Diagrama Buck', puntos: 3, descripcion: 'Esquemático con los 4 componentes clave identificados' },
        { nombre: 'Ciclo de trabajo', puntos: 2, descripcion: 'Explicación correcta de la relación con el voltaje' },
        { nombre: 'Cálculo de eficiencia', puntos: 2, descripcion: 'Operación correcta (87.5%)' },
        { nombre: 'Seguridad', puntos: 1, descripcion: '3 precauciones válidas para alto voltaje' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-3ro-t1-tema3',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-005-3ro-t1-tema3', temaTitulo: 'Introducción a Microcontroladores (Arduino/ESP32)',
    titulo: 'Dando cerebro a la electrónica: Lectura de sensores',
    objetivo: 'Programar un microcontrolador básico para interactuar con el entorno físico mediante sensores.',
    indicaciones: [
      'Explica la diferencia entre un Microprocesador (ej: CPU de PC) y un Microcontrolador (ej: Arduino/ESP32).',
      'Escribe un programa en C++ (Arduino IDE) que lea un sensor analógico (ej: potenciómetro o LM35) y muestre el valor en el Monitor Serie.',
      'Agrega una condición en el código: si el valor supera un umbral, enciende un LED digital.',
      'Comenta cada línea del código explicando las funciones `setup()`, `loop()`, `analogRead()` y `digitalWrite()`.',
      'Dibuja el diagrama de conexiones (wiring) del circuito en un protoboard.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Microprocesador vs Microcontrolador', puntos: 2, descripcion: 'Diferencias arquitectónicas y de uso bien explicadas' },
        { nombre: 'Código funcional', puntos: 3, descripcion: 'Lectura analógica y condición de LED correctas' },
        { nombre: 'Comentarios en el código', puntos: 2, descripcion: 'Explicación clara de las funciones principales' },
        { nombre: 'Diagrama de conexiones', puntos: 2, descripcion: 'Wiring en protoboard claro y sin errores' },
        { nombre: 'Presentación', puntos: 1, descripcion: 'Código ordenado y documento limpio' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Archivo .ino (código) + PDF con diagrama y capturas',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-3ro-t1-tema4',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-005-3ro-t1-tema4', temaTitulo: 'Modulación por Ancho de Pulso (PWM)',
    titulo: 'Control preciso: Velocidad de motores y brillo de LEDs',
    objetivo: 'Utilizar la señal PWM para controlar la potencia entregada a una carga sin usar resistencias variables.',
    indicaciones: [
      'Define qué es el PWM (Pulse Width Modulation) y explica los conceptos de "Período", "Frecuencia" y "Ciclo de Trabajo" (Duty Cycle).',
      'Escribe un programa para un microcontrolador que varíe el brillo de un LED (efecto "fading" o respiración) usando `analogWrite()`.',
      'Dibuja la forma de onda de una señal PWM con un ciclo de trabajo del 25%, 50% y 75%.',
      'Explica por qué el PWM es más eficiente que usar un potenciómetro en serie con un motor.',
      'Menciona 3 dispositivos cotidianos que utilicen PWM para su funcionamiento.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Conceptos de PWM', puntos: 2, descripcion: 'Definiciones de período, frecuencia y duty cycle correctas' },
        { nombre: 'Código de fading', puntos: 3, descripcion: 'Programa funcional que varía el brillo suavemente' },
        { nombre: 'Formas de onda', puntos: 2, descripcion: 'Dibujos precisos de los 3 ciclos de trabajo' },
        { nombre: 'Eficiencia vs Potenciómetro', puntos: 2, descripcion: 'Explicación técnica de la disipación de calor' },
        { nombre: 'Aplicaciones cotidianas', puntos: 1, descripcion: '3 ejemplos válidos (ej: ventiladores de PC, drones)' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas o PDF del simulador',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-3ro-t1-tema5',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-005-3ro-t1-tema5', temaTitulo: 'Diseño Profesional de PCBs (EDA)',
    titulo: 'Del protoboard a la industria: Diseño con KiCad o EasyEDA',
    objetivo: 'Utilizar software de Diseño Asistido por Computadora (EDA) para crear esquemáticos y layouts de PCBs profesionales.',
    indicaciones: [
      'Instala y familiarízate con un software EDA gratuito (KiCad, EasyEDA o similar).',
      'Dibuja el diagrama esquemático de un circuito regulador de 5V con protección por LED.',
      'Realiza el "Footprint" (huella) de los componentes y el enrutado (routing) de las pistas en una cara (Single Layer).',
      'Genera los archivos de fabricación: Gerber y Lista de Materiales (BOM).',
      'Explica la importancia de las reglas de diseño (DRC): ancho de pista, separación y tamaño de los pads.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Esquemático en EDA', puntos: 3, descripcion: 'Diseño limpio, con valores y referencias correctas' },
        { nombre: 'Layout de PCB', puntos: 3, descripcion: 'Enrutado sin errores, sin ángulos de 90° agudos' },
        { nombre: 'Archivos de fabricación', puntos: 2, descripcion: 'Generación correcta de Gerber y BOM' },
        { nombre: 'Reglas de diseño (DRC)', puntos: 2, descripcion: 'Explicación válida de ancho de pista y separación' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Carpeta digital (Archivos del proyecto EDA + PDF de vistas 2D/3D)',
    duracion: '2_semanas', puntos: 10
  },
  {
    id: 'esp-005-3ro-t1-tema6',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-005-3ro-t1-tema6', temaTitulo: 'Electrónica de Potencia y Relés',
    titulo: 'Controlando altas cargas con señales bajas',
    objetivo: 'Diseñar circuitos de aislamiento para controlar dispositivos de 120V/220V AC usando señales de 5V DC.',
    indicaciones: [
      'Explica el principio de funcionamiento de un relé electromecánico y su símbolo esquemático (bobina, común, NA, NC).',
      'Diseña un circuito de conmutación usando un transistor NPN (ej: 2N2222), un diodo de protección (flyback) y un relé de 5V.',
      'Explica por qué es obligatorio el diodo en paralelo con la bobina del relé (protección contra picos de voltaje inverso).',
      'Menciona 3 ventajas de usar un Relé de Estado Sólido (SSR) en lugar de uno electromecánico.',
      '⚠️ Enumera 5 normas de seguridad CRÍTICAS al trabajar experimentalmente con voltajes de red (120V/220V).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Funcionamiento del relé', puntos: 2, descripcion: 'Explicación clara y simbología correcta' },
        { nombre: 'Circuito de conmutación', puntos: 3, descripcion: 'Diseño correcto con transistor y diodo flyback' },
        { nombre: 'Protección de la bobina', puntos: 2, descripcion: 'Explicación técnica del pico de voltaje inverso' },
        { nombre: 'Ventajas del SSR', puntos: 2, descripcion: '3 ventajas válidas (velocidad, vida útil, silencio)' },
        { nombre: 'Seguridad con voltaje de red', puntos: 1, descripcion: '5 normas críticas bien fundamentadas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Cuaderno de 100 hojas (2 hojas)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-3ro-t1-tema7',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-005-3ro-t1-tema7', temaTitulo: 'Sensores y Actuadores para IoT',
    titulo: 'Conectando el mundo físico a la nube',
    objetivo: 'Interfazar sensores digitales y comprender el flujo de datos hacia un sistema informático.',
    indicaciones: [
      'Investiga el funcionamiento de un sensor digital de temperatura y humedad (ej: DHT11 o DHT22).',
      'Dibuja el diagrama de conexión del sensor a un microcontrolador, incluyendo la resistencia "pull-up" necesaria.',
      'Explica conceptualmente cómo estos datos podrían enviarse a un dashboard en la nube (ej: mediante Wi-Fi y protocolo MQTT).',
      'Compara un sensor analógico (ej: LDR) con uno digital (ej: DHT22) en términos de precisión, ruido y facilidad de programación.',
      'Escribe un pseudocódigo que lea el sensor y active un ventilador (actuador) si la temperatura supera los 30°C.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Funcionamiento del sensor', puntos: 2, descripcion: 'Explicación técnica del DHT11/22' },
        { nombre: 'Diagrama de conexión', puntos: 2, descripcion: 'Incluye correctamente la resistencia pull-up' },
        { nombre: 'Flujo hacia la nube (IoT)', puntos: 2, descripcion: 'Conceptos de Wi-Fi y MQTT bien explicados' },
        { nombre: 'Comparación Analógico vs Digital', puntos: 2, descripcion: 'Diferencias claras en precisión y ruido' },
        { nombre: 'Pseudocódigo de control', puntos: 2, descripcion: 'Lógica de lectura y activación del actuador correcta' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (diagramas, teoría y pseudocódigo)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-3ro-t1-tema8',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-005-3ro-t1-tema8', temaTitulo: 'Diagnóstico con Osciloscopio Digital',
    titulo: 'Viendo lo invisible: Análisis avanzado de señales',
    objetivo: 'Interpretar y medir señales complejas (digitales y analógicas) utilizando un osciloscopio digital.',
    indicaciones: [
      'Configura un osciloscopio (real o simulador como Falstad/Proteus) para medir una señal cuadrada de 1 kHz y 5V de amplitud.',
      'Ajusta las perillas "Volts/Div" y "Time/Div" para mostrar exactamente 2 ciclos completos de la onda en la pantalla.',
      'Utiliza la función de "Trigger" (disparo) para estabilizar una señal ruidosa. Explica cómo funciona.',
      'Mide el "Rise Time" (tiempo de subida) de una señal digital y explica por qué es importante en comunicaciones de alta velocidad.',
      'Diferencia entre un osciloscopio de 1 canal, 2 canales y 4 canales, y cuándo se necesita más de uno.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Configuración básica', puntos: 2, descripcion: 'Ajustes correctos para ver la señal solicitada' },
        { nombre: 'Uso de Volts/Div y Time/Div', puntos: 2, descripcion: 'Cálculo y ajuste para mostrar 2 ciclos exactos' },
        { nombre: 'Función de Trigger', puntos: 2, descripcion: 'Explicación clara de cómo estabiliza la onda' },
        { nombre: 'Concepto de Rise Time', puntos: 2, descripcion: 'Definición e importancia en alta velocidad' },
        { nombre: 'Canales del osciloscopio', puntos: 2, descripcion: 'Diferencias y casos de uso de múltiples canales' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Hoja de carpeta (gráficos y cálculos de configuración)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-3ro-t1-tema9',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-005-3ro-t1-tema9', temaTitulo: 'Eficiencia Energética en Circuitos Electrónicos',
    titulo: 'Diseño verde: Reduciendo el consumo en modo espera',
    objetivo: 'Analizar y proponer mejoras para minimizar el consumo energético de dispositivos electrónicos.',
    indicaciones: [
      'Define qué es el "Consumo Vampiro" o "Standby Power" en dispositivos electrónicos.',
      'Analiza el circuito de una fuente de poder y propón 3 modificaciones para reducir su consumo cuando no hay carga conectada.',
      'Explica cómo los modos de "Sleep" o "Deep Sleep" en microcontroladores (ej: ESP32) ahorran batería en proyectos IoT.',
      'Calcula el ahorro anual en dólares si se reemplazan 10 fuentes lineales de 1A (60% eficiencia) por fuentes conmutadas (85% eficiencia) que trabajan 24/7.',
      'Redacta una "Política de Eficiencia Energética" de 5 puntos para un taller de electrónica.'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Consumo Vampiro', puntos: 2, descripcion: 'Definición clara y ejemplos' },
        { nombre: 'Modificaciones en fuente', puntos: 2, descripcion: '3 propuestas técnicas válidas de reducción' },
        { nombre: 'Modos Sleep en MCUs', puntos: 2, descripcion: 'Explicación técnica del ahorro en IoT' },
        { nombre: 'Cálculo de ahorro', puntos: 3, descripcion: 'Operación matemática correcta y bien justificada' },
        { nombre: 'Política de eficiencia', puntos: 1, descripcion: '5 puntos aplicables a un taller' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Documento PDF (análisis, cálculos y política)',
    duracion: 'proxima_clase', puntos: 10
  },
  {
    id: 'esp-005-3ro-t1-tema10',
    moduloId: 'esp-005', moduloNombre: 'Fundamentos de Electricidad y Electrónica',
    nivel: '3ro', trimestre: 1, unidad: 1,
    temaId: 'esp-005-3ro-t1-tema10', temaTitulo: 'Proyecto Integrador: Sistema de Control Automatizado',
    titulo: 'Proyecto: Diseño de un dispositivo IoT de control ambiental',
    objetivo: 'Integrar sensores, microcontroladores, PWM y diseño de PCB en un prototipo funcional profesional.',
    indicaciones: [
      'Escenario: Diseña un "Controlador Inteligente de Ventilación" que mida la temperatura y active un ventilador (motor DC) con velocidad variable (PWM) según el calor.',
      'Fase 1: Diseña el esquemático completo en software EDA (KiCad/EasyEDA), incluyendo el microcontrolador, sensor (LM35/DHT11), driver de motor (L293D o transistor) y regulación de 5V.',
      'Fase 2: Escribe y comenta el código completo del microcontrolador que lea el sensor y aplique la lógica de control PWM.',
      'Fase 3: Genera el layout de la PCB de una sola cara y la lista de materiales (BOM) con costos estimados.',
      'Fase 4: Presenta el proyecto funcionando (en simulador o protoboard) y defiende tus decisiones de diseño ante el "cliente" (docente).'
    ],
    rubrica: {
      criterios: [
        { nombre: 'Esquemático en EDA', puntos: 2, descripcion: 'Diseño completo, limpio y con valores correctos' },
        { nombre: 'Código del microcontrolador', puntos: 3, descripcion: 'Lectura de sensor y control PWM funcionales y comentados' },
        { nombre: 'Layout de PCB y BOM', puntos: 2, descripcion: 'Diseño de pistas coherente y presupuesto realista' },
        { nombre: 'Funcionamiento del prototipo', puntos: 2, descripcion: 'Demostración exitosa de la lógica de control' },
        { nombre: 'Defensa del proyecto', puntos: 1, descripcion: 'Explicación clara y profesional de las decisiones técnicas' }
      ],
      puntajeTotal: 10
    },
    formatoEntrega: 'Carpeta digital completa (Archivos EDA, Código, BOM en Excel y PDF de presentación)',
    duracion: '3_semanas', puntos: 10
  },

]; // ✅ CIERRE DEL ARRAY (esto es lo que faltaba)


// ============================================================
// ⚙️ FUNCIONES DE GESTIÓN DE TAREAS (localStorage)
// ============================================================

/** Obtiene las tareas asignadas por el docente */
export function obtenerTareasAsignadas() {
  return JSON.parse(localStorage.getItem('tareas_asignadas') || '{}');
}

/** Asigna una tarea con fecha límite y duración */
export function asignarTarea(id, fechaLimite, duracion) {
  const tareas = obtenerTareasAsignadas();
  tareas[id] = { fechaLimite, duracion, asignada: true };
  localStorage.setItem('tareas_asignadas', JSON.stringify(tareas));
}

/** Retira una tarea asignada */
export function desasignarTarea(id) {
  const tareas = obtenerTareasAsignadas();
  delete tareas[id];
  localStorage.setItem('tareas_asignadas', JSON.stringify(tareas));
}

/** Obtiene tareas personalizadas creadas por el docente */
export function obtenerTareasPersonalizadas() {
  return JSON.parse(localStorage.getItem('tareas_personalizadas') || '[]');
}

/** Guarda una nueva tarea personalizada */
export function crearTareaPersonalizada(datos) {
  const personalizadas = obtenerTareasPersonalizadas();
  const nueva = {
    id: 'personalizada-' + Date.now(),
    ...datos,
    creada: new Date().toISOString()
  };
  personalizadas.push(nueva);
  localStorage.setItem('tareas_personalizadas', JSON.stringify(personalizadas));
  return nueva;
}

/** Elimina una tarea personalizada */
export function eliminarTareaPersonalizada(id) {
  let personalizadas = obtenerTareasPersonalizadas();
  personalizadas = personalizadas.filter(t => t.id !== id);
  localStorage.setItem('tareas_personalizadas', JSON.stringify(personalizadas));
}