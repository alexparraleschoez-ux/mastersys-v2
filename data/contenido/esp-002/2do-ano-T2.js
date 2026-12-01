/**
 * ESP-002: Mantenimiento Preventivo y Correctivo
 * Nivel: 2do BTI | Trimestre 2
 * 10 temas de Mantenimiento Preventivo de Hardware
 */

export const temasEsp002_2do_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-002-2do-t2-1", modulo: "esp-002", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Protocolos y preparación para el mantenimiento preventivo de hardware",
    introduccion: "El éxito de un mantenimiento preventivo no comienza con el destornillador, sino con la preparación. Un protocolo estandarizado garantiza que no se olviden pasos críticos, se minimicen los riesgos de daño y se entregue un servicio profesional y consistente en cada intervención.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más del 40% de los daños durante un mantenimiento preventivo ocurren en los primeros 5 minutos, generalmente por no desconectar la energía, no usar protección ESD o no organizar los tornillos antes de empezar." },
    paraQueSirve: "• Establecer un flujo de trabajo seguro y repetible\n• Minimizar el riesgo de daños accidentales al equipo del cliente\n• Optimizar el tiempo de intervención\n• Generar confianza mediante un proceso profesional y ordenado",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Evaluación inicial del equipo", contenido: "<p>Antes de tocar cualquier herramienta:</p><ul style='padding-left:1.5rem;'><li><strong>Prueba de funcionamiento:</strong> Encender el equipo para verificar que arranca, identifica componentes y no presenta fallos evidentes (ruidos extraños, olores a quemado).</li><li><strong>Documentación fotográfica:</strong> Tomar fotos del estado interno antes de desarmar, especialmente de la ruta de cables y configuración de jumpers.</li><li><strong>Respaldo de datos:</strong> Confirmar con el cliente que tiene un backup, o realizar uno rápido de archivos críticos si el servicio lo incluye.</li></ul>" },
        { titulo: "1.2 Preparación del entorno de trabajo", contenido: "<p>El taller debe estar listo para recibir el equipo:</p><ul style='padding-left:1.5rem;'><li><strong>Superficie limpia y amplia:</strong> Libre de líquidos, metales sueltos o bordes afilados.</li><li><strong>Iluminación adecuada:</strong> Luz blanca focalizada sobre la zona de trabajo.</li><li><strong>Herramientas a la mano:</strong> Destornilladores, pulsera ESD, pasta térmica, alcohol isopropílico, brochas y aire comprimido organizados.</li><li><strong>Conexión a tierra:</strong> Verificar que el enchufe del taller tenga tierra física real.</li></ul>" },
        { titulo: "1.3 Protocolo de seguridad personal y del equipo", contenido: "<p>Reglas innegociables:</p><ol style='padding-left:1.5rem;'><li>Desconectar el cable de poder y mantener presionado el botón de encendido por 10 segundos (para descargar capacitores).</li><li>Colocarse la pulsera antiestática y conectarla al chasis.</li><li>Retirar joyas, relojes o ropa holgada que pueda engancharse o causar cortos.</li><li>Trabajar en un ambiente con humedad relativa controlada (40-60%) para minimizar la ESD.</li></ol>" },
        { titulo: "1.4 Planificación de la intervención", contenido: "<p>No se desarma por desarmar:</p><ul style='padding-left:1.5rem;'><li><strong>Definir el alcance:</strong> ¿Es solo limpieza? ¿Incluye cambio de pasta térmica? ¿Revisión de cables?</li><li><strong>Secuencia lógica:</strong> Primero lo externo (periféricos, carcasa), luego lo interno (RAM, GPU, disipadores), y finalmente la placa base.</li><li><strong>Tiempo estimado:</strong> Asignar un bloque de tiempo realista para evitar prisas que generen errores.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Metódico", explicacion: "Sigue un orden lógico y predecible." },
      { titulo: "Preventivo", explicacion: "Busca evitar daños antes de que ocurran." },
      { titulo: "Documentado", explicacion: "Cada paso queda registrado (fotos, checklist)." },
      { titulo: "Seguro", explicacion: "Protege tanto al técnico como al equipo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Consistencia", explicacion: "El mismo nivel de calidad en cada servicio." },
        { titulo: "Reducción de errores", explicacion: "El checklist evita olvidos críticos." },
        { titulo: "Profesionalismo", explicacion: "El cliente percibe orden y control." }
      ],
      desventajas: [
        { titulo: "Tiempo inicial", explicacion: "La preparación agrega minutos al proceso total." },
        { titulo: "Rigidez", explicacion: "Puede sentirse burocrático si no se adapta a casos simples." }
      ]
    },
    cuadroComparativo: {
      titulo: "Mantenimiento Improvisado vs. Protocolizado",
      columnas: ["Aspecto", "Improvisado", "Protocolizado"],
      filas: [
        ["Inicio", "Destornilla inmediatamente", "Evalúa, documenta y prepara"],
        ["Herramientas", "Las busca sobre la marcha", "Organizadas y verificadas"],
        ["Riesgo de daño", "Alto", "Mínimo"],
        ["Resultado", "Variable, dependiente del humor del técnico", "Consistente y de alta calidad"],
        ["Percepción del cliente", "Desconfianza", "Confianza total"]
      ]
    },
    videos: [
      { titulo: "Cómo preparar tu estación de trabajo para mantenimiento de PC", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v1_1", duracion: "14:30" },
      { titulo: "Checklist paso a paso antes de abrir una PC", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v1_2", duracion: "11:45" },
      { titulo: "Protocolos de seguridad ESD en el taller", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v1_3", duracion: "10:20" },
      { titulo: "Cómo documentar un mantenimiento con fotos", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v1_4", duracion: "09:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-002-2do-t2-2", modulo: "esp-002", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Desensamble y ensamble seguro de equipos de cómputo (Desktop y Laptop)",
    introduccion: "Desarmar un equipo no es solo quitar tornillos; es un proceso de ingeniería inversa que requiere conocer la mecánica del chasis, la fragilidad de los conectores y el orden exacto de extracción para evitar roturas de plásticos, cables o componentes.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En las laptops modernas, el 60% de los daños durante el mantenimiento ocurren al forzar conectores de teclado, touchpad o pantalla que tienen seguros de bloqueo (latches) que deben levantarse antes de tirar del cable." },
    paraQueSirve: "• Desarmar y armar equipos sin causar daños físicos\n• Identificar conectores frágiles y mecanismos de sujeción\n• Acceder a los componentes que requieren mantenimiento\n• Desarrollar destreza manual y paciencia técnica",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Desensamble de PC de Escritorio (Desktop)", contenido: "<p>Orden lógico de extracción:</p><ol style='padding-left:1.5rem;'><li><strong>Desconexión total:</strong> Cables de poder, periféricos y red.</li><li><strong>Apertura del chasis:</strong> Retirar paneles laterales (guardar tornillos en organizador).</li><li><strong>Desconexión de cables:</strong> Desconectar alimentación (24 pines, CPU, GPU, SATA) y datos (SATA, panel frontal). <em>Tip: Tomar foto antes de desconectar.</em></li><li><strong>Extracción de componentes:</strong> GPU (presionar seguro PCIe), RAM (abrir pestañas), disipador de CPU, y finalmente la placa madre (retirar todos los tornillos de sujeción antes de moverla).</li></ol>" },
        { titulo: "2.2 Desensamble de Laptop", contenido: "<p>Requiere mucha más delicadeza:</p><ol style='padding-left:1.5rem;'><li><strong>Batería:</strong> Si es removible, quitarla primero. Si es interna, desconectar su cable de la placa madre inmediatamente al abrir el chasis.</li><li><strong>Mapa de tornillos:</strong> Las laptops usan tornillos de diferentes longitudes (ej. M2x3, M2x5). Usar una plantilla magnética o dibujar el chasis y colocar cada tornillo en su lugar.</li><li><strong>Palancas de plástico:</strong> Usar púas de apertura para separar las carcasas sin marcar el plástico.</li><li><strong>Conectores flex (FFC):</strong> Levantar la pestaña de bloqueo del conector ZIF (Zero Insertion Force) con una uña o herramienta de plástico <em>antes</em> de tirar del cable.</li></ol>" },
        { titulo: "2.3 Manejo de componentes sensibles", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Placa madre:</strong> Agarrarla siempre por los bordes, nunca por los componentes o conectores.</li><li><strong>CPU:</strong> No tocar los pines (AMD) o los contactos dorados (Intel). La grasa de los dedos afecta la conductividad térmica y eléctrica.</li><li><strong>RAM y GPU:</strong> Agarrar por los bordes del PCB, evitando tocar los chips de memoria o el ventilador.</li></ul>" },
        { titulo: "2.4 Ensamble y verificación post-mantenimiento", contenido: "<p>El proceso inverso, pero con verificaciones extra:</p><ul style='padding-left:1.5rem;'><li><strong>Orden inverso:</strong> Placa madre, CPU + disipador, RAM, GPU, cables de datos, cables de poder.</li><li><strong>Fuerza de torsión:</strong> Apretar tornillos con firmeza moderada. Nunca forzar; si no entra, revisar la alineación o el tipo de tornillo.</li><li><strong>Gestión de cables:</strong> Acomodar los cables lejos de ventiladores y usar bridas o canales del chasis.</li><li><strong>Prueba de banco (opcional pero recomendada):</strong> Encender la PC con el chasis abierto para verificar que todo funciona antes de cerrar todo.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Delicado", explicacion: "Requiere fuerza controlada y precisión." },
      { titulo: "Secuencial", explicacion: "Tiene un orden lógico de extracción e inserción." },
      { titulo: "Organizado", explicacion: "Depende totalmente de la gestión de tornillos y cables." },
      { titulo: "Reversible", explicacion: "Todo lo que se desarma debe poder armarse idénticamente." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Acceso total", explicacion: "Permite limpiar o reemplazar cualquier componente." },
        { titulo: "Diagnóstico visual", explicacion: "Permite ver condensadores hinchados o pistas rotas." },
        { titulo: "Optimización", explicacion: "Facilita la reorganización de cables para mejorar el flujo de aire." }
      ],
      desventajas: [
        { titulo: "Riesgo de daño", explicacion: "Un error puede romper un conector o rayar la carcasa." },
        { titulo: "Tiempo", explicacion: "Desarmar y armar una laptop puede tomar más de una hora." },
        { titulo: "Pérdida de piezas", explicacion: "Tornillos pequeños son fáciles de extraviar si no se organizan." }
      ]
    },
    cuadroComparativo: {
      titulo: "Desensamble Desktop vs. Laptop",
      columnas: ["Aspecto", "PC de Escritorio", "Laptop"],
      filas: [
        ["Espacio de trabajo", "Amplio y accesible", "Limitado y con piezas diminutas"],
        ["Tornillos", "Generalmente estandarizados", "Múltiples longitudes y tipos"],
        ["Conectores", "Robustos, con seguros plásticos", "Frágiles, tipo ZIF o FFC"],
        ["Riesgo principal", "Cortar cables con el ventilador", "Romper pestañas de plástico o flex"],
        ["Tiempo promedio", "30 - 45 minutos", "60 - 120 minutos"]
      ]
    },
    videos: [
      { titulo: "Guía completa de desensamble de PC de escritorio", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v2_1", duracion: "18:30" },
      { titulo: "Cómo abrir una laptop sin romper las pestañas", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v2_2", duracion: "14:45" },
      { titulo: "Manejo correcto de conectores ZIF y FFC", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v2_3", duracion: "10:20" },
      { titulo: "Organización de tornillos con plantillas magnéticas", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v2_4", duracion: "08:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-002-2do-t2-3", modulo: "esp-002", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Limpieza profunda de componentes internos",
    introduccion: "El polvo es el enemigo silencioso del hardware. Actúa como aislante térmico, obstruye el flujo de aire y, en ambientes húmedos, puede volverse ligeramente conductor, causando cortocircuitos. Una limpieza profunda no es solo estética; es una necesidad funcional para la longevidad del equipo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una capa de polvo de solo 3 milímetros sobre un disipador puede aumentar la temperatura del CPU hasta en 10-15°C, provocando thermal throttling (reducción de velocidad) y acortando la vida útil de los componentes." },
    paraQueSirve: "• Restaurar las temperaturas de operación a niveles de fábrica\n• Prevenir fallos por sobrecalentamiento\n• Mejorar la eficiencia de los ventiladores\n• Extender la vida útil de la placa madre y componentes",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Herramientas de limpieza adecuadas", contenido: "<p>El kit esencial para limpieza interna:</p><ul style='padding-left:1.5rem;'><li><strong>Sopladora eléctrica o aire comprimido:</strong> Para remover el polvo suelto.</li><li><strong>Brochas antiestáticas:</strong> De cerdas suaves para disipar el polvo adherido sin rayar.</li><li><strong>Alcohol isopropílico (99%):</strong> Para limpiar contactos y residuos de pasta térmica.</li><li><strong>Hisopos de algodón:</strong> Para limpiar esquinas y conectores pequeños.</li><li><strong>Paños de microfibra:</strong> Para superficies lisas sin dejar pelusa.</li></ul>" },
        { titulo: "3.2 Limpieza de la Placa Madre", contenido: "<p>La joya de la corona requiere delicadeza:</p><ul style='padding-left:1.5rem;'><li><strong>Paso 1:</strong> Usar aire comprimido para remover el polvo suelto. Mantener la lata vertical para evitar expulsar líquido.</li><li><strong>Paso 2:</strong> Usar la brocha antiestática suavemente sobre los disipadores de la placa, ranuras PCIe y alrededor del socket del CPU.</li><li><strong>Paso 3:</strong> Si hay manchas de grasa o suciedad pegada, humedecer ligeramente un hisopo con alcohol isopropílico y limpiar con cuidado.</li><li><strong>Precaución:</strong> No aplicar presión sobre condensadores o componentes pequeños (SMD) para no desoldarlos.</li></ul>" },
        { titulo: "3.3 Limpieza de Ventiladores y Disipadores", contenido: "<p>Puntos críticos de acumulación de polvo:</p><ul style='padding-left:1.5rem;'><li><strong>Regla de oro:</strong> <em>Nunca</em> dejar que los ventiladores giren libremente con el aire comprimido. Sujetar las aspas con un dedo o un palillo. Girarlos como generadores puede enviar voltaje inverso a la placa madre y dañar el cabezal del ventilador.</li><li><strong>Aspas:</strong> Limpiar el borde de cada aspa con un hisopo y alcohol isopropílico, donde se acumula la suciedad por la fuerza centrífuga.</li><li><strong>Aletas del disipador:</strong> Usar aire comprimido en dirección contraria al flujo de aire normal para expulsar el polvo atrapado entre las aletas.</li></ul>" },
        { titulo: "3.4 Limpieza de Contactos (RAM y GPU)", contenido: "<p>A veces, el polvo u oxidación leve causa fallos intermitentes:</p><ul style='padding-left:1.5rem;'><li><strong>Método seguro:</strong> Usar una goma de borrar blanca y suave (de las de lápiz) para frotar suavemente los contactos dorados de la RAM o la GPU. Esto remueve la capa de óxido.</li><li><strong>Finalización:</strong> Limpiar los residuos de la goma con un paño seco o un poco de alcohol isopropílico. <em>Nunca</em> usar lija o productos químicos abrasivos.</li></ul>" },
        { titulo: "3.5 Limpieza del Chasis y Filtros de Polvo", contenido: "<p>No olvidar la estructura que lo contiene:</p><ul style='padding-left:1.5rem;'><li><strong>Filtros:</strong> Retirar los filtros magnéticos o de riel, lavarlos con agua y jabón suave, secar <em>completamente</em> antes de recolocar.</li><li><strong>Interior del chasis:</strong> Aspirar o soplar el polvo acumulado en el fondo del gabinete.</li><li><strong>Exterior:</strong> Limpiar con paño de microfibra y limpiador de plásticos seguro para restaurar la apariencia.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Minuciosa", explicacion: "Requiere atención a cada rincón del equipo." },
      { titulo: "Segura", explicacion: "Usa productos que no dañan la electrónica." },
      { titulo: "Restaurativa", explicacion: "Devuelve las condiciones térmicas a niveles óptimos." },
      { titulo: "Periódica", explicacion: "Debe repetirse cada 6-12 meses según el ambiente." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rendimiento", explicacion: "Elimina el thermal throttling, recuperando la velocidad." },
        { titulo: "Silencio", explicacion: "Los ventiladores limpios giran con menos esfuerzo y ruido." },
        { titulo: "Longevidad", explicacion: "Reduce el estrés térmico en los componentes." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Una limpieza profunda toma entre 45 y 90 minutos." },
        { titulo: "Riesgo", explicacion: "Un mal uso del aire comprimido o líquidos puede causar daños." }
      ]
    },
    cuadroComparativo: {
      titulo: "Métodos de Limpieza: ¿Cuándo usar cada uno?",
      columnas: ["Herramienta", "Uso Ideal", "Precaución"],
      filas: [
        ["Aire comprimido", "Polvo suelto en placa y disipadores", "No inclinar la lata, sujetar ventiladores"],
        ["Brocha antiestática", "Polvo adherido en esquinas y aletas", "No hacer presión sobre componentes SMD"],
        ["Alcohol isopropílico 99%", "Limpieza de contactos y residuos de pasta", "Usar con moderación, dejar evaporar"],
        ["Goma de borrar blanca", "Oxidación leve en contactos de RAM/GPU", "No usar en circuitos, solo en bordes dorados"],
        ["Aspiradora doméstica", "Polvo en el piso o exterior del chasis", "Nunca usar dentro de la PC (genera ESD)"]
      ]
    },
    videos: [
      { titulo: "Limpieza profunda de PC paso a paso", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v3_1", duracion: "20:30" },
      { titulo: "Cómo limpiar ventiladores sin dañarlos", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v3_2", duracion: "11:45" },
      { titulo: "Limpieza de contactos de RAM con goma de borrar", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v3_3", duracion: "08:20" },
      { titulo: "Mantenimiento de filtros de polvo en gabinetes", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v3_4", duracion: "09:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-002-2do-t2-4", modulo: "esp-002", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Gestión y renovación de la pasta térmica y almohadillas térmicas",
    introduccion: "La pasta térmica es el puente que permite que el calor fluya del procesador al disipador. Con el tiempo, se seca, se agrieta y pierde su conductividad térmica, provocando un aumento gradual de las temperaturas. Saber aplicar la cantidad correcta y el método adecuado es una habilidad fundamental del técnico.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El aire es un pésimo conductor del calor. Sin pasta térmica, las microimperfecciones entre el CPU y el disipador atrapan bolsas de aire, aumentando la temperatura hasta en 20-30°C. La pasta térmica rellena estos vacíos microscópicos." },
    paraQueSirve: "• Restaurar la eficiencia de transferencia de calor del CPU/GPU\n• Prevenir el sobrecalentamiento y el apagado por protección térmica\n• Saber elegir la pasta térmica adecuada para cada uso\n• Reemplazar almohadillas térmicas en VRM y memorias de GPU",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 ¿Cuándo cambiar la pasta térmica?", contenido: "<p>No es necesario cambiarla en cada limpieza, sino cuando:</p><ul style='padding-left:1.5rem;'><li><strong>Síntomas:</strong> Temperaturas en reposo o carga notablemente más altas que las de fábrica.</li><li><strong>Tiempo:</strong> Cada 1.5 a 2 años para equipos de alto rendimiento, o 3-4 años para uso de oficina.</li><li><strong>Intervención:</strong> Cada vez que se retira el disipador, la pasta debe limpiarse y aplicarse de nuevo (no se reutiliza).</li></ul>" },
        { titulo: "4.2 Tipos de pasta térmica", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Basada en silicona/cerámica:</strong> Común, económica, no conductora de electricidad. Buena para uso general (ej. Arctic MX-4).</li><li><strong>Metálica (con plata):</strong> Mayor conductividad térmica, pero algunas pueden ser ligeramente conductoras. Requiere aplicación cuidadosa (ej. Thermal Grizzly Kryonaut).</li><li><strong>Metal líquido:</strong> Conductividad térmica extrema (usado en consolas y laptops de gama alta). <strong>Advertencia:</strong> Es conductor de electricidad y corrosivo con el aluminio. Solo para expertos.</li></ul>" },
        { titulo: "4.3 Limpieza de la pasta antigua", contenido: "<p>Preparación de la superficie:</p><ol style='padding-left:1.5rem;'><li>Retirar el disipador con un movimiento de torsión suave (no tirar hacia arriba de golpe para no arrancar el CPU del socket, especialmente en AMD AM4).</li><li>Usar un paño de microfibra o filtro de café (no deja pelusa) humedecido con alcohol isopropílico al 99%.</li><li>Frotar suavemente hasta que tanto el IHS del CPU como la base del disipador estén completamente limpios y brillantes.</li><li>Dejar secar el alcohol por completo antes de aplicar la nueva pasta.</li></ol>" },
        { titulo: "4.4 Métodos de aplicación", contenido: "<p>La cantidad es clave: ni muy poco (bolsas de aire), ni mucho (derrame):</p><ul style='padding-left:1.5rem;'><li><strong>Grano de arroz o guisante:</strong> Una pequeña cantidad en el centro. La presión del disipador la esparce uniformemente. (Método más recomendado y seguro).</li><li><strong>Cruz o X:</strong> Útil para CPUs grandes (Threadripper) para asegurar cobertura en las esquinas.</li><li><strong>Esparcido manual:</strong> Usar una espátula de plástico para cubrirla uniformemente. Efectivo, pero aumenta el riesgo de burbujas de aire si no se hace bien.</li></ul>" },
        { titulo: "4.5 Almohadillas térmicas (Thermal Pads)", contenido: "<p>Usadas en componentes que no tienen contacto directo con el disipador principal (VRM, memorias de la GPU, chipsets):</p><ul style='padding-left:1.5rem;'><li><strong>Grosor:</strong> Es crítico. Usar un grosor incorrecto (ej. 1.0mm en lugar de 1.5mm) impide que el disipador haga contacto con el chip principal.</li><li><strong>Conductividad:</strong> Medida en W/mK. Para GPUs modernas, se recomiendan pads de alta conductividad (ej. 12-15 W/mK).</li><li><strong>Manipulación:</strong> No tocar la superficie adhesiva con los dedos; la grasa de la piel reduce su efectividad.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Crítica", explicacion: "Determina la eficiencia térmica del sistema." },
      { titulo: "Desechable", explicacion: "No se debe reutilizar una vez separadas las superficies." },
      { titulo: "Variable", explicacion: "Existen diferentes composiciones para distintas necesidades." },
      { titulo: "Sensible", explicacion: "Requiere limpieza y aplicación meticulosa." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Reducción de temperatura", explicacion: "Puede bajar la temperatura entre 5°C y 15°C." },
        { titulo: "Silencio", explicacion: "Los ventiladores no necesitan girar tan rápido." },
        { titulo: "Estabilidad", explicacion: "Previene cierres inesperados por calor." }
      ],
      desventajas: [
        { titulo: "Riesgo de derrame", explicacion: "El exceso puede manchar la placa (especialmente si es conductiva)." },
        { titulo: "Degradación", explicacion: "Todas las pastas se secan con el tiempo." },
        { titulo: "Complejidad en GPUs", explicacion: "Cambiar pads en laptops o GPUs requiere precisión milimétrica." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de Compuestos Térmicos",
      columnas: ["Tipo", "Conductividad Térmica", "Conductividad Eléctrica", "Facilidad de uso", "Uso recomendado"],
      filas: [
        ["Cerámica/Silicona", "Media (4-8 W/mK)", "No conductora", "Muy alta", "Uso general, principiantes"],
        ["Con partículas de plata", "Alta (8-12 W/mK)", "Generalmente no", "Alta", "Gaming, overclocking moderado"],
        ["Metal líquido", "Muy alta (70+ W/mK)", "Sí, altamente conductora", "Baja (peligroso)", "Expertos, delidding, consolas"]
      ]
    },
    videos: [
      { titulo: "Cómo cambiar la pasta térmica correctamente", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v4_1", duracion: "16:30" },
      { titulo: "Métodos de aplicación de pasta térmica comparados", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v4_2", duracion: "12:45" },
      { titulo: "Cómo cambiar thermal pads en una tarjeta de video", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v4_3", duracion: "18:20" },
      { titulo: "Peligros del metal líquido en CPUs", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v4_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-002-2do-t2-5", modulo: "esp-002", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Gestión de cables (Cable Management) y flujo de aire",
    introduccion: "Un interior desordenado no es solo feo; es un obstáculo para el flujo de aire, lo que provoca puntos calientes (hotspots) y acumulación de polvo. Una gestión de cables profesional mejora las temperaturas, facilita el mantenimiento futuro y da una imagen de trabajo de alta calidad.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un mal cable management puede aumentar la temperatura interna del chasis hasta en 5-10°C, ya que los cables bloquean el camino natural del aire frío desde los ventiladores de entrada hacia el disipador del CPU y la GPU." },
    paraQueSirve: "• Optimizar el flujo de aire y reducir las temperaturas\n• Facilitar futuras reparaciones o upgrades\n• Prevenir que los cables toquen ventiladores en movimiento\n• Mejorar la estética y el valor percibido del servicio",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Principios del flujo de aire", contenido: "<p>El aire debe moverse de forma predecible:</p><ul style='padding-left:1.5rem;'><li><strong>Entrada (Intake):</strong> Generalmente en la parte frontal e inferior del chasis (aire más fresco).</li><li><strong>Salida (Exhaust):</strong> En la parte trasera y superior (el aire caliente sube).</li><li><strong>Presión positiva:</strong> Más ventiladores de entrada que de salida. Esto filtra el polvo a través de los filtros y evita que entre por las grietas del chasis.</li><li><strong>Presión negativa:</strong> Más salida que entrada. Enfría ligeramente mejor, pero aspira polvo por cada rendija sin filtrar.</li></ul>" },
        { titulo: "5.2 Planificación del enrutamiento", contenido: "<p>Antes de conectar, hay que planear:</p><ul style='padding-left:1.5rem;'><li><strong>Usar los canales del chasis:</strong> La mayoría de gabinetes modernos tienen espacios detrás de la placa madre y agujeros con grommets (anillos de goma) para pasar los cables.</li><li><strong>Longitud adecuada:</strong> Usar solo la longitud de cable necesaria. El exceso debe enrollarse y ocultarse detrás de la placa.</li><li><strong>Separación de cables:</strong> Mantener los cables de poder (que pueden generar interferencia) separados de los cables de datos (SATA) si es posible.</li></ul>" },
        { titulo: "5.3 Herramientas de sujeción", contenido: "<p>Para mantener el orden:</p><ul style='padding-left:1.5rem;'><li><strong>Bridas de nylon (Zip ties):</strong> Baratas y seguras, pero difíciles de ajustar o quitar sin cortar.</li><li><strong>Bridas de velcro (reutilizables):</strong> La opción profesional. Fáciles de ajustar, reutilizar y no dañan los cables al apretar.</li><li><strong>Peines de cables:</strong> Para cables de la fuente de poder, mantienen los cables paralelos y estéticos.</li><li><strong>Cintas adhesivas de tela:</strong> Para agrupar cables de forma temporal o en espacios reducidos.</li></ul>" },
        { titulo: "5.4 Pasos para un Cable Management profesional", contenido: "<ol style='padding-left:1.5rem;'><li><strong>Desconectar todo:</strong> Empezar con una pizarra en blanco.</li><li><strong>Pasar cables por detrás:</strong> Introducir los cables de la fuente de poder por los agujeros más cercanos a su destino.</li><li><strong>Conectar con holgura:</strong> Dejar suficiente longitud para conectar, pero sin exceso.</li><li><strong>Agrupar y atar:</strong> Usar velcro para agrupar cables que van en la misma dirección (ej. cables SATA de discos).</li><li><strong>Verificación final:</strong> Asegurar que ningún cable toque las aspas de los ventiladores y que el panel lateral cierre sin presionar los cables.</li></ol>" },
        { titulo: "5.5 Casos especiales: Laptops y SFF (Small Form Factor)", contenido: "<p>En espacios reducidos, el cable management es de supervivencia:</p><ul style='padding-left:1.5rem;'><li><strong>Laptops:</strong> Respetar las rutas originales de fábrica. Los cables FFC (flex) tienen una ruta específica para no ser aplastados por el chasis o la batería.</li><li><strong>PCs Mini-ITX:</strong> Requieren cables modulares de la fuente de poder y a veces cables personalizados de longitud exacta para poder cerrar el chasis.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Funcional", explicacion: "Mejora el rendimiento térmico real." },
      { titulo: "Estético", explicacion: "Un interior limpio se ve profesional." },
      { titulo: "Organizado", explicacion: "Facilita el rastreo de cables para diagnóstico." },
      { titulo: "Seguro", explicacion: "Evita que los cables sean cortados por ventiladores." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Temperaturas más bajas", explicacion: "Mejor flujo de aire directo a los componentes." },
        { titulo: "Menos polvo", explicacion: "Con presión positiva y filtros, entra menos suciedad." },
        { titulo: "Facilidad de mantenimiento", explicacion: "La próxima limpieza será mucho más rápida." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Hacerlo bien agrega 15-30 minutos al ensamble." },
        { titulo: "Limitaciones del chasis", explicacion: "Gabinetes baratos no tienen espacio detrás de la placa para ocultar cables." }
      ]
    },
    cuadroComparativo: {
      titulo: "Presión Positiva vs. Presión Negativa",
      columnas: ["Característica", "Presión Positiva", "Presión Negativa"],
      filas: [
        ["Configuración", "Más ventiladores de entrada que de salida", "Más ventiladores de salida que de entrada"],
        ["Flujo de aire", "El aire sale por las grietas del chasis", "El aire entra por las grietas del chasis"],
        ["Acumulación de polvo", "Baja (solo entra por filtros)", "Alta (entra por todas las rendijas)"],
        ["Enfriamiento", "Bueno", "Ligeramente mejor en teoría"],
        ["Recomendación", "Ideal para la mayoría de usuarios", "Solo para setups de enfriamiento extremo"]
      ]
    },
    videos: [
      { titulo: "Guía definitiva de Cable Management", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v5_1", duracion: "18:30" },
      { titulo: "Cómo mejorar el flujo de aire en tu PC", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v5_2", duracion: "14:45" },
      { titulo: "Uso de bridas de velcro vs. nylon", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v5_3", duracion: "09:20" },
      { titulo: "Cable management en laptops: rutas y precauciones", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v5_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-002-2do-t2-6", modulo: "esp-002", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Mantenimiento preventivo de la Fuente de Poder (PSU) y protección eléctrica",
    introduccion: "La fuente de poder es el corazón del sistema, pero también el componente más peligroso de manipular y el que más sufre por la suciedad y las fluctuaciones de la red eléctrica. Un mantenimiento adecuado de la PSU y del entorno eléctrico es vital para la estabilidad y seguridad de todo el equipo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Nunca se debe abrir la carcasa de una fuente de poder. Incluso desconectada, los capacitores primarios pueden almacenar una carga eléctrica de más de 300 voltios, suficiente para causar una descarga fatal." },
    paraQueSirve: "• Garantizar un suministro de energía limpio y estable\n• Prevenir fallos catastróficos que dañen otros componentes\n• Extender la vida útil de la fuente de poder\n• Proteger el equipo contra picos y caídas de tensión",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Limpieza externa e interna (segura) de la PSU", contenido: "<p>La PSU acumula mucho polvo en su ventilador y rejillas:</p><ul style='padding-left:1.5rem;'><li><strong>Nunca abrir la fuente:</strong> No retirar los tornillos de la carcasa metálica.</li><li><strong>Limpieza:</strong> Usar aire comprimido a través de las rejillas de ventilación para expulsar el polvo. Sujetar el ventilador desde afuera con un palillo para evitar que gire.</li><li><strong>Inspección visual:</strong> Usar una linterna para mirar a través de las rejillas y buscar signos de quemaduras, condensadores hinchados o cables con aislamiento derretido.</li></ul>" },
        { titulo: "6.2 Revisión de cables y conectores", contenido: "<p>Los puntos de fallo más comunes:</p><ul style='padding-left:1.5rem;'><li><strong>Cable principal (24 pines):</strong> Verificar que no esté doblado en ángulo agudo o que los pines no estén quemados o negros (signo de sobrecalentamiento por mal contacto).</li><li><strong>Cables modulares:</strong> Si la fuente es modular, desconectar y reconectar firmemente todos los cables en el lado de la fuente para asegurar un buen contacto.</li><li><strong>Organización:</strong> Separar los cables de la fuente para que no obstruyan el flujo de aire de la propia fuente o de la GPU.</li></ul>" },
        { titulo: "6.3 Pruebas básicas de funcionamiento", contenido: "<p>Antes de instalarla o después de una limpieza:</p><ul style='padding-left:1.5rem;'><li><strong>Prueba del clip (Paperclip test):</strong> Con la fuente desconectada de todo, unir el pin verde (PS_ON) con cualquier pin negro (GND) del conector de 24 pines. Conectar la fuente a la pared. Si el ventilador gira, la fuente enciende. <em>(Nota: Esto solo prueba que enciende, no que los voltajes sean estables bajo carga).</em></li><li><strong>Multímetro:</strong> Para una verificación real, usar un multímetro para medir los rieles de 12V, 5V y 3.3V, asegurando que estén dentro del margen de tolerancia de ±5%.</li></ul>" },
        { titulo: "6.4 Protección eléctrica del entorno", contenido: "<p>La mejor fuente del mundo fallará si la red eléctrica es mala:</p><ul style='padding-left:1.5rem;'><li><strong>Toma de tierra:</strong> Verificar con un probador de enchufes que la toma de la pared tenga una conexión a tierra real y funcional.</li><li><strong>Reguladores de voltaje:</strong> Útiles en zonas con fluctuaciones leves, pero no protegen contra apagones.</li><li><strong>UPS (Sistema de Alimentación Ininterrumpida):</strong> La mejor protección. Proporciona energía de batería ante apagones y filtra picos de tensión. Permite un apagado seguro del equipo.</li></ul>" },
        { titulo: "6.5 Cuándo reemplazar una Fuente de Poder", contenido: "<p>No todo se repara, a veces se debe reemplazar:</p><ul style='padding-left:1.5rem;'><li>Ruidos extraños (zumbidos o chasquidos) provenientes de la fuente.</li><li>Olor a ozono o a quemado.</li><li>Reinicios aleatorios del sistema bajo carga (juegos o renderizado).</li><li>La fuente tiene más de 5-7 años y es de baja calidad (sin certificación 80 Plus o de marca genérica).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Crítica", explicacion: "Su fallo puede arrastrar a todo el sistema." },
      { titulo: "Peligrosa", explicacion: "Contiene voltajes letales incluso apagada." },
      { titulo: "Sensible", explicacion: "Afectada por la calidad de la energía de la red." },
      { titulo: "Fundamental", explicacion: "Determina la estabilidad de todo el hardware." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Prevención", explicacion: "Evita daños en cadena a CPU y GPU." },
        { titulo: "Estabilidad", explicacion: "Un buen mantenimiento asegura voltajes limpios." },
        { titulo: "Seguridad", explicacion: "Reduce el riesgo de incendios eléctricos." }
      ],
      desventajas: [
        { titulo: "Limitación", explicacion: "No se puede reparar internamente de forma segura." },
        { titulo: "Costo", explicacion: "Un buen UPS o una fuente nueva representan una inversión." }
      ]
    },
    cuadroComparativo: {
      titulo: "Dispositivos de Protección Eléctrica",
      columnas: ["Dispositivo", "Protege contra", "No protege contra", "Uso ideal"],
      filas: [
        ["Regulador", "Fluctuaciones leves de voltaje", "Apagones, picos fuertes", "Zonas con voltaje inestable pero sin cortes"],
        ["Supresor de picos", "Picos de tensión (rayos lejanos)", "Apagones, voltaje bajo crónico", "Protección básica de bajo costo"],
        ["UPS (Interactivo)", "Apagones, picos, fluctuaciones", "Cortes de energía muy prolongados", "PCs de trabajo, servidores pequeños"],
        ["UPS (Doble conversión)", "Absolutamente todo", "Nada (protección total)", "Servidores críticos, equipos médicos"]
      ]
    },
    videos: [
      { titulo: "Cómo limpiar una fuente de poder de forma segura", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v6_1", duracion: "12:30" },
      { titulo: "Cómo probar una fuente de poder con multímetro", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v6_2", duracion: "16:45" },
      { titulo: "La verdad sobre la prueba del clip (paperclip test)", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v6_3", duracion: "10:20" },
      { titulo: "Cómo elegir un UPS para tu PC", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v6_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-002-2do-t2-7", modulo: "esp-002", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Mantenimiento de unidades de almacenamiento (HDD y SSD) y memorias RAM",
    introduccion: "El almacenamiento y la memoria son los componentes que más directamente impactan la sensación de velocidad del sistema. Aunque requieren menos mantenimiento físico que un ventilador, necesitan verificaciones de salud, limpieza de contactos y optimización lógica para garantizar la integridad de los datos y el rendimiento.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un disco duro mecánico (HDD) que recibe un golpe de tan solo 1 cm de altura mientras está funcionando puede sufrir un 'head crash', donde el cabezal de lectura raya la superficie magnética, destruyendo los datos de forma irreversible." },
    paraQueSirve: "• Prevenir la pérdida de datos por fallos prematuros\n• Restaurar la velocidad de lectura/escritura óptima\n• Diagnosticar y reemplazar componentes antes de que fallen\n• Asegurar la integridad física y lógica del sistema",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Mantenimiento físico de HDD y SSD", contenido: "<p>La limpieza y revisión mecánica:</p><ul style='padding-left:1.5rem;'><li><strong>HDD:</strong> Son extremadamente sensibles a golpes. Nunca mover o golpear un equipo con el disco encendido. Limpiar el exterior con paño seco. Verificar que los tornillos de montaje estén firmes para evitar vibraciones.</li><li><strong>SSD (SATA y M.2):</strong> No tienen partes móviles, pero sus conectores son delicados. Verificar que el SSD M.2 esté firmemente sujeto con su tornillo y que el cable SATA no esté doblado en ángulos de 90 grados.</li><li><strong>Contactos:</strong> Si se sospecha de un mal contacto, retirar el componente y limpiar los pines dorados con alcohol isopropílico y un paño de microfibra.</li></ul>" },
        { titulo: "7.2 Diagnóstico de salud del almacenamiento", contenido: "<p>El software es tu mejor herramienta de diagnóstico:</p><ul style='padding-left:1.5rem;'><li><strong>S.M.A.R.T.:</strong> Usar herramientas como CrystalDiskInfo o HD Tune para leer los atributos S.M.A.R.T. del disco. Prestar atención a 'Reallocated Sector Count' o 'Current Pending Sector' en HDDs, y 'Media Wearout Indicator' en SSDs.</li><li><strong>Estado de salud (Health Status):</strong> Si el software indica 'Precaución' o 'Riesgo', se debe recomendar al cliente el reemplazo inmediato y el respaldo de datos.</li></ul>" },
        { titulo: "7.3 Optimización lógica del almacenamiento", contenido: "<p>Mantenimiento a nivel de sistema operativo:</p><ul style='padding-left:1.5rem;'><li><strong>HDD:</strong> Ejecutar la herramienta de 'Desfragmentar y optimizar unidades' de Windows periódicamente para reordenar los fragmentos de archivos y mejorar la velocidad de lectura.</li><li><strong>SSD:</strong> <em>Nunca</em> desfragmentar un SSD. En su lugar, asegurarse de que la función TRIM esté habilitada en el SO, lo que permite al SSD gestionar las celdas de memoria borradas de forma eficiente.</li><li><strong>Espacio libre:</strong> Recomendar al cliente mantener al menos un 15-20% de espacio libre en la unidad para mantener el rendimiento (especialmente crítico en SSDs).</li></ul>" },
        { titulo: "7.4 Mantenimiento de la Memoria RAM", contenido: "<p>La RAM suele ser 'instalar y olvidar', pero a veces falla:</p><ul style='padding-left:1.5rem;'><li><strong>Limpieza de contactos:</strong> Si el equipo no arranca o da pantallazos azules, retirar los módulos de RAM y limpiar los contactos dorados con una goma de borrar blanca y suave, seguida de alcohol isopropílico.</li><li><strong>Reasentamiento:</strong> Asegurarse de que los módulos estén firmemente insertados y que las pestañas de sujeción de la ranura hagan 'clic' en ambos extremos.</li><li><strong>Prueba de errores:</strong> Usar herramientas como MemTest86 (desde USB) para realizar un escaneo profundo de la memoria en busca de sectores defectuosos si se sospecha de inestabilidad.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Preventiva", explicacion: "Detecta fallos antes de que causen pérdida de datos." },
      { titulo: "Dual", explicacion: "Combina mantenimiento físico (contactos) y lógico (software)." },
      { titulo: "Crítica", explicacion: "Protege el activo más valioso: la información del usuario." },
      { titulo: "Específica", explicacion: "Requiere tratamientos diferentes para HDD y SSD." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Integridad de datos", explicacion: "Reduce drásticamente el riesgo de corrupción." },
        { titulo: "Rendimiento", explicacion: "Mantener el SSD con TRIM y espacio libre lo mantiene rápido." },
        { titulo: "Diagnóstico temprano", explicacion: "Permite reemplazar un disco antes de que muera del todo." }
      ],
      desventajas: [
        { titulo: "Tiempo de escaneo", explicacion: "Pruebas como MemTest86 pueden tardar horas." },
        { titulo: "Falsos positivos", explicacion: "A veces un error de RAM es por suciedad, no por fallo del chip." }
      ]
    },
    cuadroComparativo: {
      titulo: "Mantenimiento: HDD vs. SSD",
      columnas: ["Acción", "HDD (Disco Mecánico)", "SSD (Estado Sólido)"],
      filas: [
        ["Desfragmentación", "Recomendada periódicamente", "PROHIBIDA (daña la vida útil)"],
        ["Función TRIM", "No aplica", "Esencial (verificar que esté activa)"],
        ["Sensibilidad a golpes", "Extremadamente alta", "Muy baja"],
        ["Indicador de fallo", "Ruidos de 'clic', sectores reasignados", "Cambio a modo 'solo lectura', fallos de escritura"],
        ["Espacio libre ideal", "10% mínimo", "20% mínimo para rendimiento óptimo"]
      ]
    },
    videos: [
      { titulo: "Cómo interpretar los datos S.M.A.R.T. de un disco", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v7_1", duracion: "16:30" },
      { titulo: "Desfragmentar HDD vs. Optimizar SSD en Windows", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v7_2", duracion: "11:45" },
      { titulo: "Cómo limpiar y probar módulos de memoria RAM", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v7_3", duracion: "14:20" },
      { titulo: "Por qué nunca debes golpear un disco duro encendido", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v7_4", duracion: "08:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-002-2do-t2-8", modulo: "esp-002", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Mantenimiento del sistema de refrigeración (Coolers, AIO y ventiladores)",
    introduccion: "El sistema de refrigeración es la línea de defensa contra el sobrecalentamiento. Ya sea un disipador de aire básico o un sistema de refrigeración líquida todo en uno (AIO), requiere inspección, limpieza y, en algunos casos, renovación de sus componentes para mantener su eficiencia a lo largo del tiempo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los sistemas de refrigeración líquida (AIO) tienen una vida útil finita. El líquido puede evaporarse microscópicamente a través de las mangueras con los años, y la bomba puede fallar mecánicamente. Se recomienda considerar su reemplazo preventivo cada 5-6 años." },
    paraQueSirve: "• Garantizar que el CPU y la GPU operen dentro de rangos térmicos seguros\n• Reducir el ruido del sistema eliminando vibraciones y suciedad\n• Prevenir fallos catastróficos de la bomba en sistemas AIO\n• Maximizar la eficiencia del intercambio de calor",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Mantenimiento de disipadores de aire (Air Coolers)", contenido: "<p>La solución más común y robusta:</p><ul style='padding-left:1.5rem;'><li><strong>Limpieza de aletas:</strong> Usar aire comprimido para expulsar el polvo atrapado entre las aletas de aluminio. Hacerlo desde el lado opuesto al ventilador si es posible.</li><li><strong>Ventilador:</strong> Limpiar las aspas con un hisopo y alcohol isopropílico. Verificar que el cable del ventilador esté bien conectado al cabezal 'CPU_FAN' de la placa madre.</li><li><strong>Montaje:</strong> Comprobar que los tornillos o clips de sujeción estén firmes. Un disipador flojo no hará contacto adecuado con el CPU.</li></ul>" },
        { titulo: "8.2 Mantenimiento de refrigeración líquida AIO (All-In-One)", contenido: "<p>Requiere una inspección más cuidadosa:</p><ul style='padding-left:1.5rem;'><li><strong>El radiador:</strong> Es el punto que más acumula polvo. Debe limpiarse a fondo con aire comprimido o un cepillo suave. Un radiador obstruido arruina todo el sistema.</li><li><strong>La bomba:</strong> Escuchar si hace ruidos extraños (zumbidos o traqueteos), lo que indica desgaste o aire en el sistema. Verificar que el cable de la bomba esté conectado al cabezal 'AIO_PUMP' o 'W_PUMP'.</li><li><strong>Mangueras:</strong> Inspeccionar visualmente en busca de microgrietas, hinchazón o signos de condensación. Si se ven, el reemplazo es inminente.</li><li><strong>Nota:</strong> Los AIO son unidades selladas. No intentar abrirlos ni rellenar el líquido.</li></ul>" },
        { titulo: "8.3 Ventiladores del chasis (Case Fans)", contenido: "<p>Manteniendo el flujo de aire:</p><ul style='padding-left:1.5rem;'><li><strong>Limpieza:</strong> Limpiar aspas y el marco interior. Si el ventilador tiene el centro desmontable, se puede acceder al motor para una gota de aceite lubricante (solo en ventiladores de manga/sleeve bearing, no en los de rodamiento fluido o FDB).</li><li><strong>Vibraciones:</strong> Si un ventilador vibra o hace ruido, verificar que los 4 tornillos estén apretados. Considerar el uso de arandelas de goma antivibración.</li><li><strong>Curva de ventiladores:</strong> Configurar en la BIOS una curva de ventilación (Fan Curve) que equilibre silencio y refrigeración, en lugar de dejarlos al 100% todo el tiempo.</li></ul>" },
        { titulo: "8.4 Refrigeración de portátiles (Laptops)", contenido: "<p>Un desafío de espacio y acumulación:</p><ul style='padding-left:1.5rem;'><li><strong>El 'tapón' de polvo:</strong> Con el tiempo, el polvo forma una manta sólida en la salida de ventilación de la laptop, bloqueando completamente el flujo de aire. Es necesario desarmar para retirarla manualmente con pinzas.</li><li><strong>Pasta térmica:</strong> En laptops, la pasta térmica se seca más rápido debido a los ciclos de calor extremo. Se recomienda cambiarla cada 1-2 años en modelos de alto rendimiento (gaming).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Vital", explicacion: "Sin refrigeración, el hardware se protege apagándose." },
      { titulo: "Dinámica", explicacion: "Involucra partes móviles (ventiladores, bombas) que se desgastan." },
      { titulo: "Acumulativa", explicacion: "El polvo se acumula gradualmente hasta causar un problema." },
      { titulo: "Específica", explicacion: "Cada tipo de cooler requiere un enfoque distinto." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rendimiento sostenido", explicacion: "Evita el thermal throttling en tareas pesadas." },
        { titulo: "Silencio", explicacion: "Un sistema limpio no necesita que los ventiladores giren al máximo." },
        { titulo: "Longevidad", explicacion: "El calor es el principal enemigo de la electrónica; controlarlo extiende la vida útil." }
      ],
      desventajas: [
        { titulo: "Complejidad en AIO", explicacion: "Diagnosticar una bomba fallando puede ser difícil." },
        { titulo: "Riesgo en laptops", explicacion: "Desarmar el sistema de refrigeración de una laptop es delicado." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de Refrigeración y su Mantenimiento",
      columnas: ["Tipo", "Frecuencia de limpieza", "Punto crítico de fallo", "Dificultad de mantenimiento"],
      filas: [
        ["Disipador de aire (Stock)", "Cada 6-12 meses", "Ventilador obstruido", "Baja"],
        ["Air Cooler de torre", "Cada 6-12 meses", "Acumulación en aletas", "Media (por el tamaño)"],
        ["Refrigeración Líquida AIO", "Cada 6 meses (radiador)", "Fallo de la bomba o evaporación", "Media (inspección, no reparación)"],
        ["Refrigeración de Laptop", "Cada 12-18 meses", "Tapón de polvo en la salida", "Alta (requiere desarme total)"]
      ]
    },
    videos: [
      { titulo: "Cómo limpiar un disipador de CPU correctamente", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v8_1", duracion: "14:30" },
      { titulo: "Mantenimiento y mitos de la refrigeración líquida AIO", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v8_2", duracion: "16:45" },
      { titulo: "Cómo limpiar el ventilador de una laptop a fondo", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v8_3", duracion: "18:20" },
      { titulo: "Configurar la curva de ventiladores en la BIOS", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v8_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-002-2do-t2-9", modulo: "esp-002", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Pruebas de estrés y monitoreo post-mantenimiento",
    introduccion: "El mantenimiento no termina al cerrar el chasis. Es obligatorio verificar que el trabajo realizado haya sido efectivo y no haya introducido nuevos problemas. Las pruebas de estrés (stress testing) y el monitoreo en tiempo real son la validación final que separa a un aficionado de un profesional.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un sistema que pasa una prueba de estrés de 30 minutos sin sobrecalentarse ni fallar tiene un 99% de probabilidad de ser estable en el uso diario. Las pruebas de estrés aceleran el tiempo para revelar fallos que podrían tardar meses en aparecer." },
    paraQueSirve: "• Validar que las temperaturas volvieron a niveles normales\n• Asegurar la estabilidad del sistema bajo carga máxima\n• Detectar fallos introducidos durante el desensamble/ensamble\n• Generar un informe cuantificable para el cliente",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Monitoreo de temperaturas y voltajes", contenido: "<p>Antes de estresar, hay que observar:</p><ul style='padding-left:1.5rem;'><li><strong>Herramientas:</strong> HWMonitor, HWiNFO64 o Core Temp.</li><li><strong>Qué observar:</strong> Temperaturas en reposo (deberían estar entre 30°C y 45°C) y bajo carga. Verificar que los voltajes de la fuente (12V, 5V, 3.3V) se mantengan dentro del margen de tolerancia del ±5%.</li><li><strong>Throttling:</strong> Monitorear si el CPU o la GPU están reduciendo su frecuencia (thermal throttling) para protegerse del calor.</li></ul>" },
        { titulo: "9.2 Pruebas de estrés del CPU", contenido: "<p>Llevar el procesador al límite:</p><ul style='padding-left:1.5rem;'><li><strong>Cinebench:</strong> Excelente para probar el rendimiento de renderizado y la estabilidad térmica en ráfagas cortas (R23/R24).</li><li><strong>Prime95:</strong> La prueba más extrema. Genera una carga de trabajo sintética masiva. Si el sistema es estable aquí, lo será en cualquier uso real. (Usar la prueba 'Small FFTs' para máximo calor).</li><li><strong>Duración:</strong> 10-15 minutos son suficientes para alcanzar la temperatura máxima de estabilización.</li></ul>" },
        { titulo: "9.3 Pruebas de estrés de la GPU", contenido: "<p>Para verificar el mantenimiento de la tarjeta de video:</p><ul style='padding-left:1.5rem;'><li><strong>FurMark:</strong> Conocido como el 'donut de la muerte'. Genera una carga extrema en la GPU. Útil para probar la pasta térmica de la GPU, pero debe usarse con precaución y por periodos cortos (10 min).</li><li><strong>3DMark (Time Spy / Steel Nomad):</strong> Pruebas de estrés más realistas que simulan cargas de gaming intensivo sin ser tan artificiales como FurMark.</li><li><strong>Observación:</strong> Vigilar la temperatura del 'Hot Spot' (punto caliente) de la GPU, que puede ser 10-15°C más alta que la temperatura general.</li></ul>" },
        { titulo: "9.4 Pruebas de estabilidad de la RAM", contenido: "<p>Crucial si se limpiaron o movieron los módulos:</p><ul style='padding-left:1.5rem;'><li><strong>TestMem5 (con perfil Anta777) o Karhu RAM Test:</strong> Pruebas rápidas y efectivas dentro de Windows para detectar errores de memoria.</li><li><strong>MemTest86:</strong> El estándar de oro. Se ejecuta desde un USB antes de arrancar Windows. Un pase completo (4 pasadas) garantiza que la RAM está libre de errores.</li></ul>" },
        { titulo: "9.5 Protocolo de validación final", contenido: "<p>Checklist antes de entregar el equipo:</p><ol style='padding-left:1.5rem;'><li>El equipo arranca correctamente y entra al SO.</li><li>Todos los ventiladores giran y son detectados en la BIOS.</li><li>Las temperaturas bajo carga (Cinebench/FurMark) están dentro de los límites seguros (ej. CPU < 85°C, GPU < 83°C).</li><li>No hay pantallazos azules, reinicios o artefactos visuales.</li><li>El chasis está cerrado, sin cables sueltos y limpio por fuera.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Obligatoria", explicacion: "Nunca se debe entregar un equipo sin validar." },
      { titulo: "Cuantificable", explicacion: "Provee números y datos, no solo opiniones." },
      { titulo: "Reveladora", explicacion: "Expone fallos intermitentes o de montaje." },
      { titulo: "Segura", explicacion: "Debe hacerse con monitoreo activo para detenerla si algo va mal." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confianza", explicacion: "El técnico sabe que el equipo es estable." },
        { titulo: "Evidencia", explicacion: "Se pueden mostrar las temperaturas al cliente como prueba del trabajo." },
        { titulo: "Prevención", explicacion: "Evita que el cliente regrese a los 2 días por un problema que se pudo detectar." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Las pruebas de estrés agregan 20-40 minutos al proceso." },
        { titulo: "Estrés real", explicacion: "Si el mantenimiento fue muy deficiente, la prueba podría revelar un fallo catastrófico (aunque es mejor que falle en el taller que en casa del cliente)." }
      ]
    },
    cuadroComparativo: {
      titulo: "Herramientas de Prueba de Estrés",
      columnas: ["Herramienta", "Componente probado", "Intensidad", "Uso principal"],
      filas: [
        ["Cinebench", "CPU", "Media-Alta", "Rendimiento y estabilidad general"],
        ["Prime95", "CPU", "Extrema", "Validar refrigeración y estabilidad de voltaje"],
        ["FurMark", "GPU", "Extrema", "Probar pico térmico de la tarjeta de video"],
        ["3DMark", "GPU/Sistema", "Alta (realista)", "Estabilidad en cargas de gaming"],
        ["MemTest86", "RAM", "Alta", "Detección de errores de memoria a bajo nivel"]
      ]
    },
    videos: [
      { titulo: "Cómo hacer stress test a tu PC de forma segura", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v9_1", duracion: "18:30" },
      { titulo: "Interpretando temperaturas con HWiNFO64", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v9_2", duracion: "14:45" },
      { titulo: "Prueba de estrés de RAM con MemTest86", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v9_3", duracion: "12:20" },
      { titulo: "Checklist final antes de entregar un equipo reparado", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v9_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-002-2do-t2-10", modulo: "esp-002", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Elaboración del informe técnico de mantenimiento preventivo",
    introduccion: "El trabajo del técnico no está completo hasta que se documenta. Un informe técnico profesional no es solo un recibo; es la prueba tangible del valor entregado, la garantía del trabajo realizado y una herramienta educativa para que el cliente cuide mejor su equipo en el futuro.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los clientes que reciben un informe detallado con fotos del 'antes y después' de su mantenimiento tienen un 60% más de probabilidad de regresar al mismo taller para futuros servicios, en comparación con aquellos que solo reciben una factura simple." },
    paraQueSirve: "• Documentar formalmente el trabajo realizado\n• Justificar el costo del servicio con evidencia visual y técnica\n• Educar al cliente sobre el estado de su equipo\n• Crear un historial de mantenimiento para futuras intervenciones",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Estructura del informe técnico", contenido: "<p>Un informe profesional debe contener:</p><ul style='padding-left:1.5rem;'><li><strong>Encabezado:</strong> Datos del taller, cliente, equipo (marca, modelo, serial) y fecha.</li><li><strong>Estado inicial:</strong> Descripción de cómo se recibió el equipo y las fallas reportadas.</li><li><strong>Trabajo realizado:</strong> Lista detallada y checklist de cada tarea ejecutada (ej. 'Limpieza profunda de placa madre', 'Cambio de pasta térmica Arctic MX-4', 'Optimización de cables').</li><li><strong>Resultados de pruebas:</strong> Temperaturas antes y después, resultados de tests de estrés.</li><li><strong>Recomendaciones:</strong> Sugerencias para el cliente (ej. 'Se recomienda cambiar la batería de la laptop en 6 meses', 'El disco duro muestra sectores defectuosos, se sugiere reemplazo').</li><li><strong>Evidencia fotográfica:</strong> Fotos del interior antes y después del mantenimiento.</li></ul>" },
        { titulo: "10.2 La importancia del 'Antes y Después'", contenido: "<p>La evidencia visual es irrefutable:</p><ul style='padding-left:1.5rem;'><li><strong>Fotos de suciedad:</strong> Mostrar el polvo en los ventiladores o la pasta térmica seca justifica la necesidad del servicio.</li><li><strong>Fotos del resultado:</strong> Un interior limpio y con cables ordenados demuestra la calidad del trabajo.</li><li><strong>Capturas de pantalla:</strong> Incluir una captura de CrystalDiskInfo (salud del disco) o de las temperaturas en reposo/carga.</li></ul>" },
        { titulo: "10.3 Redacción de recomendaciones profesionales", contenido: "<p>No solo se trata de decir qué está mal, sino de guiar al cliente:</p><ul style='padding-left:1.5rem;'><li><strong>Urgente:</strong> 'El disco duro presenta sectores defectuosos. Se recomienda respaldo inmediato y reemplazo para evitar pérdida de datos.'</li><li><strong>Preventivo:</strong> 'La batería de la laptop retiene solo el 40% de su carga original. Se sugiere planificar su reemplazo en los próximos 6 meses.'</li><li><strong>De mejora:</strong> 'El equipo se beneficiaría significativamente de un upgrade a SSD para mejorar la velocidad de arranque.'</li></ul>" },
        { titulo: "10.4 Entrega y explicación al cliente", contenido: "<p>El último paso es la comunicación:</p><ul style='padding-left:1.5rem;'><li><strong>Revisión conjunta:</strong> Sentarse con el cliente y repasar el informe, mostrando las fotos y explicando los resultados en un lenguaje sencillo.</li><li><strong>Consejos de uso:</strong> Dar 2 o 3 consejos prácticos (ej. 'No bloquees las rejillas de ventilación de la laptop', 'Mantén el equipo sobre una superficie dura').</li><li><strong>Firma de conformidad:</strong> El cliente firma el informe aceptando el trabajo y las recomendaciones.</li></ul>" },
        { titulo: "10.5 Digitalización y seguimiento", contenido: "<p>Modernizando el proceso:</p><ul style='padding-left:1.5rem;'><li>Usar plantillas digitales (Word, PDF o software de gestión de talleres) para generar informes limpios y consistentes.</li><li>Guardar una copia digital en el historial del cliente para la próxima visita, permitiendo comparar la evolución del equipo a lo largo del tiempo.</li><li>Programar un recordatorio automático para contactar al cliente en 6 o 12 meses para su próximo mantenimiento preventivo.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Profesional", explicacion: "Eleva la percepción de valor del servicio." },
      { titulo: "Transparente", explicacion: "Muestra exactamente por qué se cobró." },
      { titulo: "Educativo", explicacion: "Ayuda al cliente a entender y cuidar su equipo." },
      { titulo: "Legal", explicacion: "Sirve como respaldo en caso de disputas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Fidelización", explicacion: "Los clientes valoran el detalle y regresan." },
        { titulo: "Justificación de precio", explicacion: "Un informe detallado hace que el precio parezca razonable." },
        { titulo: "Historial", explicacion: "Facilita el diagnóstico en futuras visitas." }
      ],
      desventajas: [
        { titulo: "Tiempo administrativo", explicacion: "Redactar y adjuntar fotos toma 10-15 minutos adicionales." },
        { titulo: "Requiere disciplina", explicacion: "Es fácil olvidar hacerlo si el taller está muy ocupado." }
      ]
    },
    cuadroComparativo: {
      titulo: "Entrega del Servicio: Básica vs. Profesional",
      columnas: ["Aspecto", "Entrega Básica", "Entrega Profesional"],
      filas: [
        ["Documento", "Solo una factura con el monto", "Informe técnico detallado con checklist"],
        ["Evidencia", "Ninguna", "Fotos del antes y después"],
        ["Comunicación", "'Ya está listo, son $X'", "Revisión conjunta de resultados y recomendaciones"],
        ["Recomendaciones", "Ninguna", "Sugerencias de mejora y prevención futuras"],
        ["Seguimiento", "Ninguno", "Recordatorio para el próximo mantenimiento"],
        ["Percepción del cliente", "Un gasto necesario", "Una inversión en la salud de su equipo"]
      ]
    },
    videos: [
      { titulo: "Cómo crear un informe de mantenimiento profesional", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v10_1", duracion: "14:30" },
      { titulo: "La importancia de las fotos en el servicio técnico", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v10_2", duracion: "10:45" },
      { titulo: "Cómo dar recomendaciones técnicas a clientes no técnicos", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v10_3", duracion: "12:20" },
      { titulo: "Plantilla de informe de mantenimiento preventivo (ejemplo)", url: "https://www.youtube.com/watch?v=esp002_2do_t2_v10_4", duracion: "09:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];