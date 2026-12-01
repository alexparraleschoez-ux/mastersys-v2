/**
 * ESP-002: Mantenimiento Preventivo y Correctivo
 * Nivel: 2do BTI | Trimestre 3
 * 10 temas de Mantenimiento Correctivo de Hardware y Diagnóstico Avanzado
 */

export const temasEsp002_2do_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-002-2do-t3-1", modulo: "esp-002", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Metodología de diagnóstico correctivo: del síntoma a la causa raíz",
    introduccion: "El diagnóstico correctivo no es adivinar; es un proceso científico. Un técnico profesional sigue una metodología estructurada para aislar el componente fallido, evitando el 'cambio de piezas a ciegas' que cuesta tiempo y dinero. Aprender a pensar como un detective del hardware es la habilidad más valiosa de este trimestre.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 80% de los fallos reportados como 'la PC no sirve' en realidad son problemas simples: un cable de poder suelto, la fuente apagada en el interruptor trasero, o la RAM mal insertada. Un buen diagnóstico siempre empieza por lo más simple." },
    paraQueSirve: "• Evitar el reemplazo innecesario de componentes costosos\n• Reducir el tiempo de inactividad del equipo del cliente\n• Desarrollar un pensamiento lógico y estructurado para la resolución de problemas\n• Generar confianza y profesionalismo ante el cliente",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Recopilación de información (La entrevista)", contenido: "<p>El primer paso es escuchar al cliente:</p><ul style='padding-left:1.5rem;'><li><strong>Preguntas clave:</strong> ¿Cuándo empezó el fallo? ¿Hubo tormentas eléctricas, golpes o derrames de líquido? ¿Se instaló software o hardware nuevo recientemente?</li><li><strong>Observación:</strong> ¿El equipo enciende? ¿Hace pitidos? ¿Hay olores extraños o luces LED en la placa madre?</li></ul>" },
        { titulo: "1.2 El método de descarte (Divide y vencerás)", contenido: "<p>Aislar el problema reduciendo el sistema a lo mínimo:</p><ol style='padding-left:1.5rem;'><li>Desconectar todos los periféricos no esenciales (USB, discos secundarios, GPU si el CPU tiene gráficos integrados).</li><li>Dejar solo: Placa madre, CPU con disipador, un solo módulo de RAM y la fuente de poder.</li><li>Si arranca, se van agregando componentes uno por uno hasta que el fallo reaparece. El último componente agregado es el culpable.</li></ol>" },
        { titulo: "1.3 Inspección visual detallada", contenido: "<p>Antes de medir con instrumentos, los ojos son la mejor herramienta:</p><ul style='padding-left:1.5rem;'><li><strong>Placa madre:</strong> Buscar condensadores hinchados, marcas de quemaduras, pistas levantadas o corrosión por líquido.</li><li><strong>Fuente de poder:</strong> Olor a ozono, ventilador trabado, conectores derretidos.</li><li><strong>RAM y GPU:</strong> Contactos oxidados o sucios, ranuras PCIe con polvo o pines doblados.</li></ul>" },
        { titulo: "1.4 Uso de herramientas de diagnóstico", contenido: "<p>Cuando la inspección visual no es suficiente:</p><ul style='padding-left:1.5rem;'><li><strong>Multímetro:</strong> Para verificar voltajes de la fuente y continuidad en cables.</li><li><strong>Tarjeta POST (Power-On Self-Test):</strong> Se inserta en el slot PCIe o USB y muestra un código hexadecimal que indica exactamente en qué componente se detiene el arranque.</li><li><strong>USB booteable de diagnóstico:</strong> Herramientas como Hiren's BootCD o MemTest86 para probar RAM y discos sin entrar al SO principal.</li></ul>" },
        { titulo: "1.5 Documentación del diagnóstico", contenido: "<p>Un diagnóstico no termina hasta que se documenta:</p><ul style='padding-left:1.5rem;'><li>Registrar el síntoma inicial, las pruebas realizadas (ej. 'Se probó con otra fuente y el equipo encendió'), la causa raíz identificada y la solución propuesta.</li><li>Esto protege al técnico y justifica el presupuesto de reparación ante el cliente.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Sistemático", explicacion: "Sigue un orden lógico, no al azar." },
      { titulo: "Eficiente", explicacion: "Ahorra tiempo al ir de lo simple a lo complejo." },
      { titulo: "Seguro", explicacion: "Evita dañar componentes sanos durante las pruebas." },
      { titulo: "Reproducible", explicacion: "Cualquier técnico siguiendo los pasos llega a la misma conclusión." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Precisión", explicacion: "Identifica el fallo real, no solo el síntoma." },
        { titulo: "Ahorro", explicacion: "Evita comprar repuestos innecesarios." },
        { titulo: "Profesionalismo", explicacion: "El cliente percibe un trabajo serio y fundamentado." }
      ],
      desventajas: [
        { titulo: "Tiempo inicial", explicacion: "Requiere paciencia y no ofrece soluciones mágicas instantáneas." },
        { titulo: "Conocimiento", explicacion: "Exige entender cómo interactúan los componentes entre sí." }
      ]
    },
    cuadroComparativo: {
      titulo: "Técnico Aficionado vs. Técnico Profesional en Diagnóstico",
      columnas: ["Acción", "Aficionado", "Profesional"],
      filas: [
        ["Ante una PC que no enciende", "Cambia la fuente de poder inmediatamente", "Verifica cable, interruptor, botón de poder y multímetro"],
        ["Ante un pantallazo azul", "Formatea el disco duro sin más", "Prueba la RAM con MemTest86 y verifica temperaturas"],
        ["Herramientas", "Solo destornillador", "Multímetro, tarjeta POST, USB de diagnóstico"],
        ["Comunicación", "'Está dañado, hay que cambiarlo'", "Explica la prueba que demostró el fallo y presenta opciones"]
      ]
    },
    videos: [
      { titulo: "Metodología de diagnóstico de PC paso a paso", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v1_1", duracion: "18:30" },
      { titulo: "Cómo usar una tarjeta POST para diagnosticar", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v1_2", duracion: "12:45" },
      { titulo: "El método de descarte: aislando el componente fallido", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v1_3", duracion: "15:20" },
      { titulo: "Inspección visual: qué buscar en una placa madre dañada", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v1_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-002-2do-t3-2", modulo: "esp-002", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Uso avanzado del multímetro en reparación de computadoras",
    introduccion: "El multímetro es el estetoscopio del técnico de hardware. Saber medir voltaje, continuidad y resistencia permite confirmar con datos objetivos si un componente está vivo o muerto, evitando suposiciones. En este tema, llevaremos el uso del multímetro más allá de lo básico.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un cable USB o SATA puede parecer perfecto por fuera, pero tener una ruptura microscópica en el cobre interno. Una prueba de continuidad de 10 segundos con el multímetro puede ahorrarte horas de frustración tratando de diagnosticar un fallo intermitente." },
    paraQueSirve: "• Verificar con precisión los voltajes de salida de una fuente de poder\n• Detectar cables rotos o fusibles quemados mediante pruebas de continuidad\n• Identificar cortocircuitos en placas madre o periféricos\n• Validar la funcionalidad de botones, switches y conectores",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Configuración segura del multímetro", contenido: "<p>Antes de medir, configura el instrumento:</p><ul style='padding-left:1.5rem;'><li><strong>Cables:</strong> Negro en COM (común/tierra), Rojo en VΩmA (para voltaje, resistencia y continuidad).</li><li><strong>Perilla:</strong> Seleccionar el modo correcto. <strong>Nunca</strong> medir voltaje con la perilla en modo de corriente (A) o resistencia (Ω), ya que se quemará el fusible interno del multímetro.</li><li><strong>Prueba del instrumento:</strong> Tocar las puntas entre sí en modo continuidad; debe sonar el pitido.</li></ul>" },
        { titulo: "2.2 Medición de Voltaje DC en la Fuente de Poder", contenido: "<p>La prueba más común para diagnosticar fallos de encendido:</p><ol style='padding-left:1.5rem;'><li>Encender la fuente (usando el truco del clip o con la placa madre conectada).</li><li>Colocar la punta negra en cualquier cable negro (GND/Tierra).</li><li>Colocar la punta roja en el cable a medir:</li></ol><ul style='padding-left:1.5rem;'><li><strong>Amarillo:</strong> Debe leer entre 11.4V y 12.6V (Riel de 12V).</li><li><strong>Rojo:</strong> Debe leer entre 4.75V y 5.25V (Riel de 5V).</li><li><strong>Naranja:</strong> Debe leer entre 3.13V y 3.47V (Riel de 3.3V).</li></ul><p>Si algún voltaje está fuera de este rango (±5%), la fuente es inestable y debe reemplazarse.</p>" },
        { titulo: "2.3 Prueba de Continuidad (El salvavidas del técnico)", contenido: "<p>Verifica si existe un camino eléctrico sin interrupciones:</p><ul style='padding-left:1.5rem;'><li><strong>Uso:</strong> Perilla en el símbolo de diodo/onda sonora.</li><li><strong>Aplicación 1 (Cables):</strong> Tocar un extremo del cable con una punta y el otro extremo con la otra. Si suena, el cable está bien. Si no suena, el cable está cortado por dentro.</li><li><strong>Aplicación 2 (Fusibles):</strong> Tocar ambos extremos del fusible de la placa madre o de la fuente. Debe sonar. Si no suena, el fusible está abierto (quemado).</li><li><strong>⚠️ Advertencia:</strong> ¡Nunca realizar esta prueba con el equipo enchufado o encendido!</li></ul>" },
        { titulo: "2.4 Detección de Cortocircuitos", contenido: "<p>Cuando la fuente se protege y no enciende, suele haber un corto:</p><ul style='padding-left:1.5rem;'><li>Desconectar la fuente de la placa madre.</li><li>Colocar el multímetro en modo de continuidad o resistencia baja (200Ω).</li><li>Medir entre los pines de 12V (amarillos) y Tierra (negros) en el conector de la placa madre.</li><li>Si el multímetro pita o marca una resistencia cercana a 0Ω, hay un cortocircuito en la placa madre, GPU o algún periférico conectado.</li></ul>" },
        { titulo: "2.5 Prueba de componentes básicos", contenido: "<p>El multímetro también sirve para validar pequeños componentes:</p><ul style='padding-left:1.5rem;'><li><strong>Botones de poder/reset:</strong> Deben dar continuidad solo cuando se presionan.</li><li><strong>Diodos:</strong> El multímetro tiene un modo específico para diodos. Debe mostrar una caída de voltaje (ej. 0.5V) en una dirección y 'OL' (Open Loop) en la inversa.</li><li><strong>Termistores:</strong> La resistencia debe cambiar ligeramente al calentar el componente con los dedos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Objetivo", explicacion: "Reemplaza las suposiciones con datos medibles." },
      { titulo: "Versátil", explicacion: "Una sola herramienta para voltaje, continuidad y resistencia." },
      { titulo: "Delicado", explicacion: "Requiere configuración correcta para no dañarse." },
      { titulo: "Fundamental", explicacion: "Es la extensión de los sentidos del técnico." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Diagnóstico certero", explicacion: "Confirma si un componente está realmente dañado." },
        { titulo: "Ahorro de dinero", explicacion: "Evita comprar fuentes o placas que en realidad solo tienen un cable suelto." },
        { titulo: "Seguridad", explicacion: "Permite verificar que no hay voltajes peligrosos antes de tocar." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Requiere entender los conceptos eléctricos básicos." },
        { titulo: "Riesgo de daño", explicacion: "Una mala configuración puede quemar el multímetro o el componente." }
      ]
    },
    cuadroComparativo: {
      titulo: "Modos del Multímetro y su Uso en PC",
      columnas: ["Modo", "Símbolo", "Uso Principal en Reparación", "Precaución"],
      filas: [
        ["Voltaje DC", "V con línea recta", "Medir rieles de la fuente (12V, 5V, 3.3V)", "Nunca medir en modo corriente"],
        ["Continuidad", "Onda sonora / Diodo", "Verificar cables, fusibles y pistas", "¡Equipo siempre apagado y desconectado!"],
        ["Resistencia", "Ω (Ohmios)", "Medir termistores o detectar cortos", "Asegurar que no haya energía en el circuito"],
        ["Corriente (A)", "A con línea recta", "Muy raro en diagnóstico básico de PC", "Requiere conectar en serie, riesgo alto de quemar fusible del multímetro"]
      ]
    },
    videos: [
      { titulo: "Cómo usar un multímetro digital para reparar PCs", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v2_1", duracion: "20:30" },
      { titulo: "Probando una fuente de poder con multímetro paso a paso", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v2_2", duracion: "16:45" },
      { titulo: "Cómo detectar cortocircuitos en placa madre", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v2_3", duracion: "14:20" },
      { titulo: "Pruebas de continuidad: cables, fusibles y switches", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v2_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-002-2do-t3-3", modulo: "esp-002", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Diagnóstico y reemplazo de la Fuente de Poder (PSU)",
    introduccion: "La fuente de poder es la causa número uno de fallos inexplicables en una PC: reinicios aleatorios, fallos al encender, o componentes que 'mueren' sin razón aparente. Saber diagnosticar una PSU defectuosa y reemplazarla de forma segura es una competencia crítica para evitar daños en cadena.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una fuente de poder genérica o en mal estado puede enviar picos de voltaje que 'cocinan' lentamente la placa madre, la GPU o los discos duros. A menudo, el cliente cree que 'se dañó la placa', cuando en realidad la fuente asesina fue la culpable y, si no se cambia, matará también a la placa nueva." },
    paraQueSirve: "• Identificar con certeza si la PSU es la causa del fallo del sistema\n• Realizar el reemplazo de la fuente minimizando riesgos eléctricos\n• Dimensionar correctamente la nueva fuente según los componentes\n• Prevenir daños catastróficos en otros componentes",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Síntomas de una Fuente de Poder fallando", contenido: "<p>Señales de alerta que apuntan a la PSU:</p><ul style='padding-left:1.5rem;'><li><strong>No enciende:</strong> Ni ventiladores ni luces LED al presionar el botón de poder.</li><li><strong>Enciende y se apaga en bucle:</strong> La fuente detecta un corto o no puede mantener los voltajes y se protege (ciclo de reinicio).</li><li><strong>Reinicios bajo carga:</strong> El equipo funciona bien en el escritorio, pero se apaga al abrir un juego o programa pesado (la fuente no puede entregar la potencia pico requerida).</li><li><strong>Olores o ruidos:</strong> Olor a quemado, zumbidos agudos (coil whine excesivo) o chasquidos.</li></ul>" },
        { titulo: "3.2 Pruebas de diagnóstico de la PSU", contenido: "<p>Antes de condenar la fuente, hay que probarla:</p><ol style='padding-left:1.5rem;'><li><strong>Prueba del papel (Paperclip Test):</strong> Desconectar todo. Unir el pin verde (PS_ON) con un pin negro (GND) en el conector de 24 pines. Enchufar. Si el ventilador de la fuente gira, al menos enciende. (Nota: Esto no prueba que los voltajes sean correctos).</li><li><strong>Prueba con multímetro:</strong> Con la fuente encendida (vía clip o en la placa), medir los rieles de 12V, 5V y 3.3V. Deben estar dentro del ±5% de tolerancia.</li><li><strong>Prueba de intercambio (Swap Test):</strong> La prueba definitiva. Conectar una fuente de poder conocida como 'buena' al equipo problemático. Si el equipo funciona, la fuente original está defectuosa.</li></ol>" },
        { titulo: "3.3 Dimensionamiento de la nueva fuente", contenido: "<p>No cualquier fuente sirve. Hay que calcular la potencia:</p><ul style='padding-left:1.5rem;'><li><strong>Sumar el consumo:</strong> Usar calculadoras online (ej. OuterVision PSU Calculator) sumando CPU, GPU, discos y ventiladores.</li><li><strong>Margen de seguridad:</strong> Agregar un 20-30% al consumo total estimado para eficiencia y futuro upgrades.</li><li><strong>Rail de 12V:</strong> Es el más importante. Verificar que la fuente entregue suficientes Amperios en el riel de 12V (ej. una GPU de gama alta puede pedir 30A o más).</li><li><strong>Certificación:</strong> Elegir siempre fuentes 80 Plus (Bronze, Gold, etc.) de marcas reconocidas (Corsair, Seasonic, EVGA, XPG, etc.).</li></ul>" },
        { titulo: "3.4 Protocolo de reemplazo seguro", contenido: "<p>Pasos para cambiar la fuente sin riesgos:</p><ol style='padding-left:1.5rem;'><li><strong>Apagar y desconectar:</strong> Quitar el cable de poder de la pared.</li><li><strong>Descarga residual:</strong> Presionar el botón de encendido del chasis por 10 segundos.</li><li><strong>Desconexión interna:</strong> Desconectar TODOS los cables de la fuente vieja (24 pines, CPU 8/4 pines, GPU, SATA, Molex).</li><li><strong>Extracción:</strong> Desatornillar los 4 tornillos traseros y retirar la fuente.</li><li><strong>Instalación:</strong> Colocar la nueva, atornillar, y reconectar los cables, asegurando que los seguros de los conectores hagan 'clic'.</li><li><strong>Gestión de cables:</strong> Organizar el exceso para no obstruir el flujo de aire.</li></ol>" },
        { titulo: "3.5 Errores comunes al reemplazar", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Forzar conectores:</strong> Los conectores de la fuente tienen formas específicas (llaves de plástico) para evitar conexiones erróneas. Si no entra, no es ahí.</li><li><strong>Olvidar el conector de 4/8 pines del CPU:</strong> La PC no encenderá o dará error de CPU sin este cable.</li><li><strong>Usar cables modulares de otra fuente:</strong> <strong>¡PELIGRO!</strong> Los cables modulares NO son universales. Usar cables de una fuente diferente puede invertir los voltajes y quemar instantáneamente los discos o la placa madre.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Crítica", explicacion: "Su fallo puede arrastrar a todo el sistema." },
      { titulo: "Peligrosa", explicacion: "Maneja voltajes de red y puede almacenar carga." },
      { titulo: "Específica", explicacion: "Requiere dimensionamiento exacto para el hardware." },
      { titulo: "Definitiva", explicacion: "Un reemplazo por una unidad de calidad resuelve el problema de raíz." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Estabilidad", explicacion: "Una buena fuente elimina reinicios y apagones." },
        { titulo: "Protección", explicacion: "Las fuentes de calidad tienen OVP, OCP, SCP que salvan el hardware." },
        { titulo: "Silencio", explicacion: "Las fuentes nuevas y eficientes suelen ser más silenciosas." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Una fuente de calidad representa una inversión significativa." },
        { titulo: "Complejidad de cables", explicacion: "Reorganizar todos los cables toma tiempo y paciencia." }
      ]
    },
    cuadroComparativo: {
      titulo: "Pruebas de Fuente de Poder",
      columnas: ["Prueba", "Qué demuestra", "Limitación"],
      filas: [
        ["Prueba del Clip", "Que la fuente puede encender", "No garantiza que los voltajes sean estables o correctos"],
        ["Multímetro", "Que los voltajes están dentro de tolerancia", "No prueba la estabilidad bajo carga real"],
        ["Tester de PSU", "Lectura rápida de todos los rieles", "Puede dar falsos positivos en fuentes con fallos intermitentes"],
        ["Prueba de Intercambio", "Diagnóstico definitivo y funcional", "Requiere tener una segunda fuente de poder disponible"]
      ]
    },
    videos: [
      { titulo: "Cómo diagnosticar una fuente de poder defectuosa", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v3_1", duracion: "18:30" },
      { titulo: "Prueba del clip y medición con multímetro", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v3_2", duracion: "14:45" },
      { titulo: "Cómo elegir la fuente de poder correcta para tu PC", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v3_3", duracion: "16:20" },
      { titulo: "PELIGRO: Por qué NO mezclar cables modulares", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v3_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-002-2do-t3-4", modulo: "esp-002", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Diagnóstico y solución de fallos en Placa Madre (Motherboard)",
    introduccion: "La placa madre es el sistema nervioso central de la PC. Diagnosticar sus fallos es uno de los retos más complejos, ya que un síntoma (ej. no enciende) puede deberse a docenas de causas diferentes. Aprender a leer los códigos de error y a realizar pruebas de aislamiento es clave para no condenar injustamente a una placa que solo tiene un problema menor.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Muchas placas madre 'muertas' en realidad solo tienen la pila CMOS agotada o una configuración de BIOS corrupta. Un simple 'Clear CMOS' puede revivir un equipo que parecía destinado a la basura, ahorrando cientos de dólares en reemplazos innecesarios." },
    paraQueSirve: "• Diferenciar entre un fallo real de la placa y un componente periférico defectuoso\n• Interpretar códigos POST y LEDs de diagnóstico\n• Realizar un 'Clear CMOS' y actualizar la BIOS de forma segura\n• Identificar daños físicos irreparables que justifiquen el reemplazo",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Síntomas de fallo en la Placa Madre", contenido: "<p>Indicadores de que el problema puede ser la placa:</p><ul style='padding-left:1.5rem;'><li><strong>Fallo total:</strong> No hay luces, no giran ventiladores, incluso con una fuente de poder nueva y comprobada.</li><li><strong>Enciende pero no da video:</strong> Los ventiladores giran, pero no hay señal en el monitor y no hay pitidos (o hay una secuencia de pitidos específica).</li><li><strong>Puertos muertos:</strong> Puertos USB, de red o de audio que dejan de funcionar repentinamente.</li><li><strong>Apagones aleatorios:</strong> Que no se resuelven cambiando la fuente de poder.</li></ul>" },
        { titulo: "4.2 Interpretación de Códigos POST y LEDs", contenido: "<p>La placa madre intenta decirte qué le duele:</p><ul style='padding-left:1.5rem;'><li><strong>Beep Codes (Pitidos):</strong> Consultar el manual de la placa. Ejemplo común AMI: 1 pitido largo + 2 cortos = Fallo de video. 5 pitidos cortos = Fallo de CPU.</li><li><strong>Debug LEDs:</strong> Luces en la placa etiquetadas como CPU, DRAM, VGA, BOOT. La luz que se queda encendida indica el componente que está fallando en la secuencia de arranque.</li><li><strong>Q-Code (Display de 2 dígitos):</strong> El método más preciso. Un código como '55' (en ASUS) indica 'No memory installed'. El manual tiene la tabla de decodificación completa.</li></ul>" },
        { titulo: "4.3 El Clear CMOS: La solución mágica", contenido: "<p>Restaura la configuración de la BIOS a valores de fábrica, solucionando fallos por overclocking inestable o configuraciones corruptas:</p><ol style='padding-left:1.5rem;'><li>Desconectar el equipo de la corriente eléctrica.</li><li>Opción A: Retirar la pila CR2032 de la placa madre por 5-10 minutos.</li><li>Opción B: Usar el jumper 'CLR_CMOS' (unir los pines 1 y 2 con un destornillador por 10 segundos).</li><li>Opción C: Presionar el botón 'Clear CMOS' trasero si la placa lo tiene.</li><li>Reconectar y encender. La primera vez tardará más en arrancar (Memory Training).</li></ol>" },
        { titulo: "4.4 Prueba de aislamiento de la Placa Madre", contenido: "<p>Para descartar que otro componente esté causando un corto que impida el arranque:</p><ol style='padding-left:1.5rem;'><li>Desconectar TODO de la placa: discos, GPU, RAM, ventiladores del chasis, cables del panel frontal (excepto el switch de poder).</li><li>Dejar solo: CPU con su disipador, un módulo de RAM y la fuente de poder conectada (24 pines y 8 pines CPU).</li><li>Intentar encender. Si la placa tiene altavoz interno, debería emitir un pitido de 'falta de RAM' o 'falta de video', lo cual es BUENO: significa que la placa está viva y procesando.</li><li>Si ni así enciende, la placa madre o la fuente están defectuosas.</li></ol>" },
        { titulo: "4.5 Daños físicos y reemplazo", contenido: "<p>Cuando la placa madre está condenada:</p><ul style='padding-left:1.5rem;'><li><strong>Inspección visual:</strong> Condensadores electrolíticos hinchados o con fugas, pistas de cobre levantadas, quemaduras alrededor del socket del CPU o de los VRM.</li><li><strong>Reemplazo:</strong> Al cambiar la placa, es altamente recomendable reinstalar el sistema operativo, ya que los controladores (drivers) de la placa antigua pueden causar inestabilidad (pantallazos azules) en la nueva.</li><li><strong>Compatibilidad:</strong> Asegurar que el nuevo socket sea compatible con el CPU actual y que la RAM sea del tipo correcto (DDR4 vs DDR5).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Compleja", explicacion: "Requiere un proceso de descarte metódico." },
      { titulo: "Comunicativa", explicacion: "Usa códigos y luces para guiar el diagnóstico." },
      { titulo: "Central", explicacion: "Su fallo afecta a todos los demás componentes." },
      { titulo: "Delicada", explicacion: "Sus circuitos son sensibles a la estática y los cortos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Diagnóstico preciso", explicacion: "Los códigos POST ahorran horas de pruebas a ciegas." },
        { titulo: "Soluciones simples", explicacion: "A veces un Clear CMOS resuelve lo que parece un desastre." },
        { titulo: "Protección", explicacion: "Las placas modernas se apagan para protegerse de cortos." }
      ],
      desventajas: [
        { titulo: "Costo de reemplazo", explicacion: "Es uno de los componentes más caros de la PC." },
        { titulo: "Tiempo de reparación", explicacion: "Reinstalar el SO y drivers tras el cambio lleva tiempo." },
        { titulo: "Obsolescencia", explicacion: "Una placa vieja puede no tener reemplazo compatible con el CPU actual." }
      ]
    },
    cuadroComparativo: {
      titulo: "Síntoma vs. Causa Probable en Placa Madre",
      columnas: ["Síntoma", "Causa más probable", "Primera acción a tomar"],
      filas: [
        ["No enciende, sin luces ni sonidos", "Fuente de poder, botón de poder roto o corto", "Probar fuente, puentear switch de poder"],
        ["Enciende, ventiladores giran, sin video", "RAM mal insertada, GPU fallando o BIOS corrupta", "Clear CMOS, probar RAM en otro slot"],
        ["Se apaga repentinamente bajo carga", "Sobrecalentamiento de VRM o fuente insuficiente", "Monitorear temperaturas, probar otra fuente"],
        ["Puertos USB no funcionan", "Fallo del controlador USB o fusible de la placa", "Probar en BIOS, inspeccionar puertos físicamente"]
      ]
    },
    videos: [
      { titulo: "Cómo diagnosticar una placa madre muerta", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v4_1", duracion: "18:30" },
      { titulo: "Cómo hacer un Clear CMOS correctamente", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v4_2", duracion: "10:45" },
      { titulo: "Interpretando códigos POST y Debug LEDs", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v4_3", duracion: "14:20" },
      { titulo: "Prueba de aislamiento: el método mínimo para arrancar", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v4_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-002-2do-t3-5", modulo: "esp-002", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Diagnóstico y reemplazo de CPU y sistema de refrigeración",
    introduccion: "El procesador (CPU) es el componente menos propenso a fallar, pero cuando lo hace, o cuando su sistema de refrigeración falla, las consecuencias son inmediatas y catastróficas. Aprender a diagnosticar fallos de CPU, manipular sockets delicados y asegurar una transferencia térmica perfecta es vital.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los CPUs modernos tienen mecanismos de protección térmica tan agresivos que, si el disipador se suelta, el equipo se apaga en menos de 2 segundos para evitar que el silicio se funda físicamente. Un apagón repentino bajo carga suele ser térmico, no eléctrico." },
    paraQueSirve: "• Diferenciar entre un fallo del CPU y un fallo de refrigeración\n• Manipular de forma segura los sockets de CPU (LGA y PGA)\n• Diagnosticar y solucionar el 'thermal throttling'\n• Reemplazar un procesador o su disipador de forma profesional",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Síntomas de fallo de CPU o Refrigeración", contenido: "<p>Cómo se manifiesta un problema en el corazón del sistema:</p><ul style='padding-left:1.5rem;'><li><strong>Thermal Throttling:</strong> El equipo se vuelve extremadamente lento bajo carga. El software de monitoreo muestra la frecuencia del CPU cayendo drásticamente.</li><li><strong>Apagones repentinos:</strong> El equipo se apaga sin aviso tras unos minutos de uso intensivo (protección térmica).</li><li><strong>Pantallazos azules (BSOD) aleatorios:</strong> Errores como 'WHEA_UNCORRECTABLE_ERROR' indican inestabilidad del CPU (por calor o voltaje).</li><li><strong>No POST:</strong> La placa madre emite un código de error específico de CPU o no inicia en absoluto.</li></ul>" },
        { titulo: "5.2 Diagnóstico del sistema de refrigeración", contenido: "<p>Antes de culpar al CPU, hay que verificar su entorno:</p><ol style='padding-left:1.5rem;'><li><strong>Inspección física:</strong> ¿El disipador está firme o se mueve? ¿El ventilador gira al encender?</li><li><strong>Monitoreo de temperaturas:</strong> Usar HWMonitor o Core Temp. Temperaturas en reposo > 50°C o bajo carga > 90°C indican un problema de refrigeración.</li><li><strong>Estado de la pasta térmica:</strong> Si el equipo tiene más de 2 años, es muy probable que la pasta esté seca y sea la causa del sobrecalentamiento.</li></ol>" },
        { titulo: "5.3 Manipulación segura del Socket del CPU", contenido: "<p>El área más delicada de toda la placa madre:</p><ul style='padding-left:1.5rem;'><li><strong>Socket LGA (Intel / AMD AM5):</strong> Los pines están en la placa madre. <strong>Nunca</strong> tocar los pines. Si están doblados, usar una aguja fina o lápiz mecánico para enderezarlos con extrema paciencia.</li><li><strong>Socket PGA (AMD AM4 y anteriores):</strong> Los pines están en el CPU. Agarrar el CPU solo por los bordes. Alinear el triángulo dorado del CPU con el triángulo en el socket.</li><li><strong>Palanca de retención:</strong> Abrir completamente antes de insertar el CPU. Cerrar con firmeza pero sin fuerza bruta excesiva.</li></ul>" },
        { titulo: "5.4 Protocolo de reemplazo de CPU y Disipador", contenido: "<p>Pasos para un cambio seguro:</p><ol style='padding-left:1.5rem;'><li><strong>Limpieza:</strong> Retirar la pasta térmica antigua del CPU y la base del disipador con alcohol isopropílico al 99% y un filtro de café.</li><li><strong>Aplicación:</strong> Aplicar una cantidad del tamaño de un grano de arroz en el centro del CPU nuevo.</li><li><strong>Montaje del disipador:</strong> Colocar el disipador y apretar los tornillos en patrón de cruz (X) de forma progresiva para aplicar presión uniforme.</li><li><strong>Conexión:</strong> Conectar el cable del ventilador en el cabezal 'CPU_FAN' de la placa madre.</li></ol>" },
        { titulo: "5.5 Fallos reales de CPU vs. Fallos de Placa Madre", contenido: "<p>Es raro que un CPU muera, pero sucede:</p><ul style='padding-left:1.5rem;'><li><strong>Causas de muerte del CPU:</strong> Sobrevoltaje extremo (overclocking mal hecho), sobrecalentamiento prolongado (fallo total del ventilador), o daño físico (pines rotos o manipulación brusca).</li><li><strong>Diagnóstico diferencial:</strong> Si un CPU no funciona, probarlo en una placa madre diferente que se sepa que está 100% funcional. Si falla en la segunda placa, el CPU está defectuoso.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Delicado", explicacion: "Requiere manipulación precisa y sin fuerza bruta." },
      { titulo: "Térmico", explicacion: "Su rendimiento y vida útil dependen 100% de la refrigeración." },
      { titulo: "Crítico", explicacion: "Es el componente central; sin él, no hay sistema." },
      { titulo: "Duradero", explicacion: "Si se maneja bien, un CPU puede durar más de 10 años." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Diagnóstico claro", explicacion: "Las temperaturas y códigos POST dan pistas muy específicas." },
        { titulo: "Mejora de rendimiento", explicacion: "Un buen mantenimiento térmico restaura la velocidad original." },
        { titulo: "Reutilización", explicacion: "Un CPU funcional se puede mover a una placa nueva fácilmente." }
      ],
      desventajas: [
        { titulo: "Riesgo de daño", explicacion: "Doblar pines del socket puede inutilizar una placa madre costosa." },
        { titulo: "Costo de reemplazo", explicacion: "Los CPUs de gama alta son componentes muy caros." }
      ]
    },
    cuadroComparativo: {
      titulo: "Socket LGA vs. Socket PGA",
      columnas: ["Característica", "LGA (Intel, AMD AM5)", "PGA (AMD AM4 y anteriores)"],
      filas: [
        ["Ubicación de pines", "En la placa madre", "En el procesador (CPU)"],
        ["Riesgo principal", "Doblar pines al limpiar o instalar", "Doblar pines al manipular el CPU"],
        ["Durabilidad del socket", "Más frágil (pines delicados)", "Más robusto"],
        ["Alineación", "Triángulo dorado en el CPU y placa", "Triángulo dorado en el CPU y placa"],
        ["Presión de montaje", "Requiere patrón de cruz para uniformidad", "Palanca de retención lateral"]
      ]
    },
    videos: [
      { titulo: "Cómo instalar un CPU de forma segura (Intel y AMD)", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v5_1", duracion: "16:30" },
      { titulo: "Cómo enderezar pines doblados en un socket LGA", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v5_2", duracion: "14:45" },
      { titulo: "Diagnóstico de thermal throttling y apagones por calor", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v5_3", duracion: "15:20" },
      { titulo: "Limpieza y aplicación correcta de pasta térmica", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v5_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-002-2do-t3-6", modulo: "esp-002", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Diagnóstico y reemplazo de Memoria RAM",
    introduccion: "La memoria RAM es una de las causas más frecuentes de inestabilidad en el sistema: pantallazos azules, reinicios y fallos al arrancar. Afortunadamente, su diagnóstico es relativamente sencillo y su reemplazo es una de las tareas más accesibles, siempre que se entienda la compatibilidad y la técnica correcta de instalación.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Muchas veces, un módulo de RAM 'defectuoso' en realidad solo tiene los contactos dorados oxidados o sucios. Una limpieza simple con una goma de borrar blanca puede revivir un módulo que la placa madre se negaba a reconocer, ahorrando la compra de un repuesto nuevo." },
    paraQueSirve: "• Identificar si la RAM es la causa de inestabilidad o fallos de arranque\n• Utilizar herramientas de software (MemTest86) para validar la integridad de la memoria\n• Comprender las reglas de compatibilidad (DDR, velocidad, dual channel)\n• Reemplazar o ampliar la memoria de forma segura y efectiva",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Síntomas de fallos en la Memoria RAM", contenido: "<p>Cómo se comporta una PC con RAM defectuosa:</p><ul style='padding-left:1.5rem;'><li><strong>Fallos de POST:</strong> La PC enciende, los ventiladores giran, pero no hay video. La placa madre emite una secuencia de pitidos (ej. 3 pitidos largos) o enciende el LED de 'DRAM'.</li><li><strong>Pantallazos Azules (BSOD):</strong> Errores aleatorios como 'MEMORY_MANAGEMENT' o 'IRQL_NOT_LESS_OR_EQUAL'.</li><li><strong>Corrupción de archivos:</strong> Archivos que se corrompen al copiarlos o programas que se cierran inesperadamente.</li><li><strong>Reconocimiento parcial:</strong> La BIOS muestra menos memoria de la que está instalada físicamente (ej. hay 16GB pero solo muestra 8GB).</li></ul>" },
        { titulo: "6.2 Diagnóstico físico y método de descarte", contenido: "<p>Pruebas de hardware para aislar el módulo fallido:</p><ol style='padding-left:1.5rem;'><li><strong>Limpieza de contactos:</strong> Retirar los módulos y frotar suavemente los contactos dorados con una goma de borrar blanca. Limpiar residuos con alcohol isopropílico.</li><li><strong>Prueba individual:</strong> Insertar un solo módulo en el slot principal (usualmente A2). Intentar arrancar. Si falla, probar ese mismo módulo en otro slot.</li><li><strong>Prueba cruzada:</strong> Si se tienen dos módulos, probar uno a la vez. El que permita arrancar el sistema es el bueno; el que causa el fallo, está defectuoso.</li><li><strong>Inspección del slot:</strong> Verificar que las pestañas del slot de RAM no estén rotas y que no haya polvo o pines doblados dentro del conector.</li></ol>" },
        { titulo: "6.3 Diagnóstico avanzado con software", contenido: "<p>Cuando el sistema arranca pero es inestable, se necesita una prueba exhaustiva:</p><ul style='padding-left:1.5rem;'><li><strong>MemTest86:</strong> El estándar de oro. Se instala en un USB booteable y prueba cada celda de memoria fuera del sistema operativo. Una sola pasada sin errores es buena; 4 pasadas completas es la certificación de salud.</li><li><strong>Windows Memory Diagnostic:</strong> Herramienta integrada de Windows (escribir 'Diagnóstico de memoria' en el menú inicio). Menos exhaustiva que MemTest86, pero útil para una verificación rápida.</li><li><strong>Interpretación:</strong> Cualquier error rojo en MemTest86 indica un fallo físico en el módulo. La RAM no se repara, se reemplaza.</li></ul>" },
        { titulo: "6.4 Compatibilidad y ampliación de RAM", contenido: "<p>No toda la RAM funciona en cualquier placa:</p><ul style='padding-left:1.5rem;'><li><strong>Generación:</strong> DDR3, DDR4 y DDR5 son físicamente incompatibles (la muesca está en diferente posición).</li><li><strong>Velocidad (MHz/MT/s):</strong> La placa madre y el CPU limitan la velocidad máxima. Si se instala RAM de 3600MHz en una placa que solo soporta 2666MHz, funcionará a 2666MHz.</li><li><strong>Dual Channel:</strong> Para activar esta mejora de rendimiento, los módulos deben instalarse en los slots correctos (generalmente el 2do y 4to slot, o A2 y B2, consultando el manual de la placa).</li><li><strong>Mezclar módulos:</strong> No es recomendable mezclar marcas, velocidades o latencias diferentes, ya que el sistema se nivelará a la velocidad del módulo más lento y puede causar inestabilidad.</li></ul>" },
        { titulo: "6.5 Protocolo de instalación y reemplazo", contenido: "<p>Pasos para manipular la RAM sin daños:</p><ol style='padding-left:1.5rem;'><li><strong>Seguridad:</strong> Apagar el equipo, desconectar el cable de poder y tocar una parte metálica del chasis para descargar estática.</li><li><strong>Extracción:</strong> Presionar las pestañas de retención en ambos extremos del módulo (en placas modernas, a veces solo un lado se mueve) y el módulo saltará hacia arriba.</li><li><strong>Inserción:</strong> Alinear la muesca del módulo con la del slot. Presionar firmemente hacia abajo hasta que las pestañas de retención hagan 'clic' y aseguren el módulo.</li><li><strong>Verificación:</strong> Encender y entrar a la BIOS para confirmar que la cantidad total de memoria es reconocida correctamente.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Volatile", explicacion: "Pierde su contenido al apagar el equipo." },
      { titulo: "Modular", explicacion: "Fácil de extraer, reemplazar o ampliar." },
      { titulo: "Sensible", explicacion: "Sus contactos se oxidan y requieren limpieza periódica." },
      { titulo: "Estricta", explicacion: "Requiere compatibilidad exacta con la placa madre." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Diagnóstico sencillo", explicacion: "El método de descarte es rápido y efectivo." },
        { titulo: "Mejora de rendimiento", explicacion: "Añadir RAM o activar Dual Channel acelera notablemente el sistema." },
        { titulo: "Bajo costo", explicacion: "Es uno de los upgrades más baratos y efectivos." }
      ],
      desventajas: [
        { titulo: "Fragilidad de slots", explicacion: "Las pestañas de plástico de los slots se rompen con facilidad si se fuerza." },
        { titulo: "Incompatibilidad", explicacion: "Mezclar módulos puede causar inestabilidad difícil de diagnosticar." }
      ]
    },
    cuadroComparativo: {
      titulo: "Herramientas de Diagnóstico de RAM",
      columnas: ["Herramienta", "Entorno", "Nivel de exhaustividad", "Uso recomendado"],
      filas: [
        ["Observación visual / Pitidos", "Hardware (sin encender)", "Básico", "Primer paso ante un no-arranque"],
        ["Windows Memory Diagnostic", "Dentro de Windows (reinicia)", "Medio", "Verificación rápida de inestabilidad"],
        ["MemTest86", "USB Booteable (fuera del SO)", "Muy Alto", "Certificación de salud o detección de fallos intermitentes"],
        ["Prueba cruzada física", "Hardware", "Alto", "Aislar cuál de varios módulos está fallando"]
      ]
    },
    videos: [
      { titulo: "Cómo diagnosticar y limpiar módulos de RAM", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v6_1", duracion: "14:30" },
      { titulo: "Prueba exhaustiva de memoria con MemTest86", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v6_2", duracion: "18:45" },
      { titulo: "Guía de compatibilidad de RAM: DDR4, DDR5 y Dual Channel", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v6_3", duracion: "16:20" },
      { titulo: "Cómo instalar RAM correctamente sin romper el slot", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v6_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-002-2do-t3-7", modulo: "esp-002", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Diagnóstico y reemplazo de Unidades de Almacenamiento (HDD y SSD)",
    introduccion: "El almacenamiento es donde vive la información del usuario, lo que lo convierte en el componente más crítico a proteger. Un fallo aquí no solo significa que la PC no funcione, sino que se puedan perder datos irrecuperables. Saber diagnosticar un disco moribundo y ejecutar un reemplazo con migración de datos es una habilidad de alto valor.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cuando un disco duro mecánico (HDD) empieza a fallar, a menudo emite un sonido de 'clic' o 'raspado' conocido como el 'Click of Death'. Si escuchas esto, desconecta el disco inmediatamente: cada segundo que sigue encendido, el cabezal está rayando físicamente los platos y destruyendo los datos para siempre." },
    paraQueSirve: "• Identificar fallos inminentes en discos duros y SSD mediante atributos S.M.A.R.T.\n• Diferenciar entre fallos lógicos (software) y fallos físicos (hardware)\n• Ejecutar un reemplazo de disco con clonación o instalación limpia\n• Recuperar datos básicos de discos con sectores defectuosos",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Síntomas de fallo en Almacenamiento", contenido: "<p>Señales de que un disco está a punto de morir:</p><ul style='padding-left:1.5rem;'><li><strong>HDD:</strong> Ruidos mecánicos (clics, zumbidos), lentitud extrema al abrir carpetas, archivos que se corrompen, pantallazos azules con errores de 'UNMOUNTABLE_BOOT_VOLUME'.</li><li><strong>SSD:</strong> El sistema se congela por segundos, archivos que no se pueden copiar, el disco cambia a modo 'solo lectura', o desaparece intermitentemente de la BIOS.</li><li><strong>Ambos:</strong> El sistema operativo tarda una eternidad en arrancar o el disco no es detectado en la BIOS.</li></ul>" },
        { titulo: "7.2 Diagnóstico con atributos S.M.A.R.T.", contenido: "<p>La herramienta más poderosa para predecir fallos:</p><ul style='padding-left:1.5rem;'><li><strong>Herramientas:</strong> CrystalDiskInfo (gratuita y visual) o HD Tune.</li><li><strong>Atributos críticos en HDD:</strong> 'Reallocated Sector Count' (Sectores reasignados) y 'Current Pending Sector'. Si estos valores son mayores a 0 y aumentan, el disco está muriendo.</li><li><strong>Atributos críticos en SSD:</strong> 'Media Wearout Indicator' (Desgaste de celdas) y 'Available Spare' (Bloques de repuesto disponibles). Si el 'Available Spare' baja del 10%, el reemplazo es urgente.</li><li><strong>Estado de salud:</strong> Si el software muestra 'Precaución' (Amarillo) o 'Malo' (Rojo), se debe hacer un respaldo inmediato.</li></ul>" },
        { titulo: "7.3 Diagnóstico de fallos lógicos vs. físicos", contenido: "<p>No todo es un disco roto; a veces es el software:</p><ul style='padding-left:1.5rem;'><li><strong>Fallo lógico:</strong> El disco es detectado en la BIOS, pero Windows no arranca o muestra errores de archivos. Solución: Usar 'chkdsk /f /r' desde la consola de recuperación o reinstalar el SO.</li><li><strong>Fallo físico:</strong> El disco no aparece en la BIOS, hace ruidos extraños, o CrystalDiskInfo lo marca como 'Malo'. Solución: Reemplazo físico del componente.</li><li><strong>Prueba cruzada:</strong> Conectar el disco sospechoso a otra PC o usar un adaptador USB a SATA. Si tampoco es detectado allí, el fallo es físico y definitivo.</li></ul>" },
        { titulo: "7.4 Protocolo de reemplazo y migración de datos", contenido: "<p>Cuando el diagnóstico confirma el fallo, hay dos caminos:</p><ol style='padding-left:1.5rem;'><li><strong>Clonación (si el disco viejo aún es legible):</strong> Usar software como Macrium Reflect o Clonezilla para copiar bit a bit el disco viejo al nuevo. El nuevo debe ser de igual o mayor capacidad. El usuario no nota el cambio.</li><li><strong>Instalación limpia (si el disco viejo está muerto o muy lento):</strong> Instalar el disco nuevo, instalar Windows desde cero, y luego conectar el disco viejo (vía USB o segundo puerto) solo para recuperar archivos personales importantes.</li></ol>" },
        { titulo: "7.5 Instalación física del nuevo componente", contenido: "<p>Consideraciones de hardware para el reemplazo:</p><ul style='padding-left:1.5rem;'><li><strong>HDD:</strong> Atornillar firmemente a la bahía del chasis para evitar vibraciones. Conectar cable SATA de datos y cable de alimentación SATA.</li><li><strong>SSD SATA:</strong> Atornillar en bahía de 2.5\" o usar adaptador a 3.5\". Mismos cables que el HDD.</li><li><strong>SSD M.2 NVMe:</strong> Insertar en ángulo de 30 grados en el slot M.2 de la placa madre. Asegurar con el tornillo diminuto (¡no perderlo!). Si la placa trae disipador térmico para M.2, recordar quitarle el plástico protector a la almohadilla térmica antes de atornillar.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Crítico", explicacion: "Contiene los datos, el activo más valioso del usuario." },
      { titulo: "Predecible", explicacion: "Los atributos S.M.A.R.T. suelen avisar antes del fallo total." },
      { titulo: "Fragil (HDD)", explicacion: "Sensible a golpes y movimientos mientras opera." },
      { titulo: "Definitivo", explicacion: "Un fallo físico en almacenamiento no se repara, se reemplaza." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Mejora drástica", explicacion: "Cambiar un HDD por un SSD es el upgrade más notable en velocidad." },
        { titulo: "Diagnóstico claro", explicacion: "El software S.M.A.R.T. da una respuesta objetiva sobre la salud." },
        { titulo: "Recuperación", explicacion: "A menudo es posible rescatar datos antes del fallo total." }
      ],
      desventajas: [
        { titulo: "Riesgo de datos", explicacion: "Si se ignora las advertencias, la pérdida de información puede ser total." },
        { titulo: "Costo", explicacion: "Los SSD de gran capacidad aún representan una inversión considerable." },
        { titulo: "Complejidad de migración", explicacion: "Clonar discos requiere atención para no sobrescribir el disco equivocado." }
      ]
    },
    cuadroComparativo: {
      titulo: "Estrategia de Reemplazo: Clonación vs. Instalación Limpia",
      columnas: ["Aspecto", "Clonación de Disco", "Instalación Limpia"],
      filas: [
        ["Requisito", "El disco viejo debe ser legible", "El disco viejo puede estar muerto"],
        ["Tiempo de técnico", "Medio (proceso automatizado)", "Alto (instalar SO, drivers, programas)"],
        ["Estado del sistema", "Idéntico al anterior (incluye basura)", "Nuevo, rápido y optimizado"],
        ["Riesgo de error", "Bajo (si se selecciona el disco correcto)", "Medio (olvido de drivers o programas)"],
        ["Uso ideal", "Upgrades a SSD sin perder configuración", "Discos con fallos lógicos graves o virus"]
      ]
    },
    videos: [
      { titulo: "Cómo diagnosticar un disco duro con CrystalDiskInfo", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v7_1", duracion: "14:30" },
      { titulo: "Clonar un disco duro a SSD paso a paso", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v7_2", duracion: "18:45" },
      { titulo: "Instalación correcta de un SSD M.2 NVMe", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v7_3", duracion: "10:20" },
      { titulo: "Recuperación de archivos de un disco que no arranca", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v7_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-002-2do-t3-8", modulo: "esp-002", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Diagnóstico y reemplazo de Tarjetas de Expansión (GPU, Red, Sonido)",
    introduccion: "Las tarjetas de expansión añaden funcionalidades críticas a la PC. Cuando fallan, los síntomas pueden ser confusos: desde falta de video hasta ausencia de internet. Aprender a aislar si el problema es de la tarjeta, del slot de la placa madre o de los controladores (drivers) es fundamental para un diagnóstico correcto.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 70% de los fallos reportados como 'tarjeta de video rota' en realidad son problemas de drivers corruptos, cables de monitor mal conectados o fuentes de poder que no entregan suficiente energía a la GPU. Un diagnóstico por software siempre debe preceder al reemplazo físico." },
    paraQueSirve: "• Diferenciar entre fallos de hardware y fallos de controladores (software)\n• Diagnosticar artefactos visuales y fallos de salida de video\n• Reemplazar tarjetas de expansión de forma segura, gestionando la energía y el flujo de aire\n• Solucionar problemas de conectividad de red y audio a nivel de hardware",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Diagnóstico de Tarjeta de Video (GPU)", contenido: "<p>La GPU es compleja; sus fallos pueden ser sutiles o catastróficos:</p><ul style='padding-left:1.5rem;'><li><strong>Artefactos visuales:</strong> Líneas extrañas, parpadeos de colores o texturas corruptas en pantalla. Indican fallos en la memoria de video (VRAM) o sobrecalentamiento del chip.</li><li><strong>Crashes bajo carga:</strong> El equipo funciona en el escritorio, pero se reinicia o congela al abrir un juego. (Verificar primero la fuente de poder y temperaturas).</li><li><strong>Sin señal de video:</strong> La PC enciende, pero el monitor dice 'No Signal'. Probar conectando el monitor a la salida de video de la placa madre (si el CPU tiene gráficos integrados). Si hay video allí, la GPU discreta o su slot PCIe están fallando.</li><li><strong>Prueba de software:</strong> Usar DDU (Display Driver Uninstaller) para limpiar completamente los drivers y hacer una instalación limpia. Si el problema persiste, es fallo de hardware.</li></ul>" },
        { titulo: "8.2 Diagnóstico de Tarjetas de Red (LAN/WiFi)", contenido: "<p>Cuando la conectividad falla, hay que aislar la capa:</p><ul style='padding-left:1.5rem;'><li><strong>Verificación física:</strong> ¿Los LEDs del puerto Ethernet parpadean al conectar el cable? Si no, el puerto puede estar dañado o el cable está roto (probar con otro cable).</li><li><strong>Administrador de dispositivos:</strong> ¿La tarjeta de red aparece con un triángulo amarillo? Indica fallo de driver o de hardware. Intentar desinstalar el dispositivo y escanear en busca de cambios.</li><li><strong>Prueba de aislamiento:</strong> Si la tarjeta de red integrada (en la placa madre) falla, se puede deshabilitar en la BIOS y añadir una tarjeta PCIe o USB de red barata como solución definitiva y económica.</li></ul>" },
        { titulo: "8.3 Diagnóstico de Tarjetas de Sonido", contenido: "<p>El audio es menos crítico, pero su fallo es molesto:</p><ul style='padding-left:1.5rem;'><li><strong>Ruido estático o distorsión:</strong> Puede ser un jack de audio sucio o dañado, o interferencia eléctrica (común en placas madre de baja calidad). Probar con auriculares diferentes.</li><li><strong>Sin dispositivos de reproducción:</strong> Verificar en el Administrador de dispositivos. Si la tarjeta de audio no aparece, puede estar deshabilitada en la BIOS o el chip de audio de la placa madre está dañado.</li><li><strong>Solución:</strong> Al igual que la red, un adaptador de sonido USB externo es una solución de reemplazo rápida y efectiva si el audio integrado falla.</li></ul>" },
        { titulo: "8.4 Protocolo de reemplazo de una GPU", contenido: "<p>Las tarjetas de video son pesadas y delicadas:</p><ol style='padding-left:1.5rem;'><li><strong>Preparación:</strong> Apagar, desconectar la corriente y descargar estática.</li><li><strong>Desconexión:</strong> Desconectar los cables de alimentación PCIe (6 u 8 pines) de la GPU.</li><li><strong>Extracción:</strong> Desatornillar la placa de sujeción trasera. <strong>Importante:</strong> Presionar la pestaña de retención del slot PCIe (ubicada en el extremo derecho del slot) antes de tirar de la tarjeta hacia arriba.</li><li><strong>Instalación:</strong> Insertar firmemente hasta que la pestaña haga 'clic'. Atornillar la placa de sujeción. Reconectar los cables de alimentación (asegurar que hagan 'clic').</li><li><strong>Post-instalación:</strong> Usar DDU para eliminar drivers antiguos y instalar los más recientes desde el sitio del fabricante (NVIDIA/AMD).</li></ol>" },
        { titulo: "8.5 Consideraciones de compatibilidad y energía", contenido: "<p>Antes de instalar una tarjeta nueva, verificar:</p><ul style='padding-left:1.5rem;'><li><strong>Fuente de poder:</strong> ¿Tiene la potencia total (Watts) y los conectores PCIe necesarios (6+2 pines) para la nueva GPU?</li><li><strong>Espacio físico:</strong> ¿La tarjeta cabe en el chasis sin chocar con los discos duros o el frente del gabinete?</li><li><strong>Cuello de botella:</strong> Una GPU muy potente en un CPU muy antiguo no rendirá al máximo, desperdiciando la inversión.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Específica", explicacion: "Cada tipo de tarjeta tiene síntomas de fallo distintos." },
      { titulo: "Modular", explicacion: "Fáciles de reemplazar gracias al estándar PCIe." },
      { titulo: "Dependiente", explicacion: "Requiere drivers y energía adecuada para funcionar." },
      { titulo: "Diagnostica", explicacion: "Se puede aislar su fallo probando en otro slot o PC." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Reparabilidad", explicacion: "Si falla una tarjeta, no es necesario cambiar toda la placa madre." },
        { titulo: "Mejora de rendimiento", explicacion: "Cambiar la GPU es la forma más directa de mejorar el gaming." },
        { titulo: "Soluciones alternativas", explicacion: "Adaptadores USB pueden reemplazar funciones de tarjetas integradas fallidas." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Las GPU de gama alta son componentes muy costosos." },
        { titulo: "Complejidad de diagnóstico", explicacion: "Diferenciar entre fallo de GPU, placa madre o fuente puede ser difícil." },
        { titulo: "Fragilidad", explicacion: "Los slots PCIe y los conectores de alimentación pueden dañarse con el mal manejo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Fallo de Hardware vs. Fallo de Software en Tarjetas",
      columnas: ["Síntoma", "Probable causa de Software", "Probable causa de Hardware"],
      filas: [
        ["Sin video", "Driver corrupto, resolución no soportada", "GPU muerta, slot PCIe dañado, cable de monitor"],
        ["Artefactos en pantalla", "Driver desactualizado o corrupto", "Sobrecalentamiento de VRAM, GPU defectuosa"],
        ["Sin internet", "Configuración IP errónea, driver faltante", "Puerto Ethernet quemado, tarjeta WiFi suelta"],
        ["Sin audio", "Dispositivo no establecido como predeterminado", "Jack de audio roto, chip de audio quemado"]
      ]
    },
    videos: [
      { titulo: "Cómo diagnosticar una tarjeta de video defectuosa", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v8_1", duracion: "18:30" },
      { titulo: "Uso de DDU para limpieza total de drivers de video", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v8_2", duracion: "14:45" },
      { titulo: "Cómo instalar o cambiar una tarjeta de video de forma segura", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v8_3", duracion: "12:20" },
      { titulo: "Solucionar problemas de red y audio con hardware alternativo", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v8_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-002-2do-t3-9", modulo: "esp-002", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Mantenimiento correctivo en Laptops: Pantallas, Teclados y Baterías",
    introduccion: "Las laptops son sistemas compactos y altamente integrados, lo que hace que su reparación sea más desafiante que la de una PC de escritorio. Componentes como pantallas, teclados y baterías son los que más sufren desgaste físico. Aprender a desarmarlas con precisión y reemplazar estas partes es una habilidad muy demandada en el mercado.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En muchas laptops modernas, el teclado y el touchpad están montados en la misma pieza de plástico (top case). Si se derrama líquido sobre el teclado, a menudo es necesario reemplazar toda la carcasa superior, no solo el teclado, debido a la integración de los circuitos." },
    paraQueSirve: "• Desarmar y rearmar laptops sin romper plásticos o cables flex\n• Diagnosticar y reemplazar pantallas LCD/LED rotas o con líneas\n• Reemplazar teclados dañados por líquido o desgaste\n• Diagnosticar fallos de batería y reemplazarla de forma segura",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Desafíos únicos del mantenimiento de Laptops", contenido: "<p>Reglas de oro para no cometer errores costosos:</p><ul style='padding-left:1.5rem;'><li><strong>Organización extrema:</strong> Usar una plantilla magnética o un dibujo del chasis para colocar cada tornillo en su lugar exacto. Los tornillos de laptops tienen longitudes variadas (ej. M2x3, M2x5); un tornillo largo en un agujero corto perforará la placa madre.</li><li><strong>Conectores ZIF (Zero Insertion Force):</strong> Los cables flex (FFC) del teclado, touchpad y pantalla tienen un seguro de plástico. <strong>Siempre</strong> levantar este seguro antes de tirar del cable. Forzarlo romperá el conector.</li><li><strong>Desconexión de la batería:</strong> Es el <strong>primer</strong> paso al abrir el chasis. Trabajar con la batería conectada es una invitación a un cortocircuito.</li></ul>" },
        { titulo: "9.2 Diagnóstico y reemplazo de Pantallas", contenido: "<p>Cuando la pantalla falla, hay que aislar el problema:</p><ul style='padding-left:1.5rem;'><li><strong>Prueba de monitor externo:</strong> Conectar la laptop a un monitor o TV por HDMI. Si hay imagen en el externo, la GPU y la placa madre están bien; el fallo es de la pantalla, el cable de video (LVDS/eDP) o la bisagra.</li><li><strong>Líneas verticales/horizontales o manchas negras:</strong> Daño físico en el panel LCD. Requiere reemplazo del panel.</li><li><strong>Reemplazo:</strong> Retirar el marco de plástico (bezel) con cuidado (suele tener clips). Desatornillar el panel, desconectar el cable de video (¡con mucho cuidado, es muy frágil!), conectar el nuevo panel, atornillar y probar <em>antes</em> de volver a colocar el marco.</li></ul>" },
        { titulo: "9.3 Reemplazo de Teclados", contenido: "<p>Depende del diseño de la laptop:</p><ul style='padding-left:1.5rem;'><li><strong>Teclado atornillado desde arriba:</strong> Común en laptops empresariales (ej. ThinkPad). Se retiran 2-3 tornillos bajo la batería o en la base, y el teclado se desliza hacia afuera. Fácil de reemplazar.</li><li><strong>Teclado remachado en el 'Top Case':</strong> Común en laptops de consumo. El teclado está fundido con la carcasa superior. Para reemplazarlo, hay que desarmar la laptop casi por completo, desconectar todo y transferir la placa madre al nuevo 'top case' con teclado. Es un trabajo laborioso.</li><li><strong>Daño por líquidos:</strong> Si se derramó algo, desconectar la batería inmediatamente, desarmar, limpiar con alcohol isopropílico y dejar secar por 48 horas. A menudo, el teclado debe reemplazarse aunque funcione, por corrosión futura.</li></ul>" },
        { titulo: "9.4 Diagnóstico y reemplazo de Baterías", contenido: "<p>Las baterías son consumibles y degradan con el tiempo:</p><ul style='padding-left:1.5rem;'><li><strong>Diagnóstico por software:</strong> En Windows, abrir CMD y escribir <code>powercfg /batteryreport</code>. Esto genera un informe HTML que muestra la 'Capacidad de diseño' vs. la 'Capacidad de carga completa actual'. Si la actual es menor al 50% de la de diseño, la batería está agotada.</li><li><strong>Síntomas físicos:</strong> La laptop se apaga repentinamente aunque marque 20% de carga, o la carcasa se deforma (la batería está hinchada).</li><li><strong>Reemplazo:</strong> <strong>¡Precaución!</strong> Una batería hinchada es un riesgo de incendio. No perforarla ni doblarla. Retirarla con cuidado, desecharla en un punto de reciclaje de baterías y reemplazarla por una original o de marca reconocida.</li></ul>" },
        { titulo: "9.5 Pruebas post-reparación en Laptops", contenido: "<p>Antes de entregar, validar el trabajo:</p><ul style='padding-left:1.5rem;'><li>Verificar que todos los tornillos estén colocados y el chasis no haga ruidos al presionarlo.</li><li>Probar todas las teclas del teclado nuevo (usar un sitio web de test de teclado).</li><li>Verificar que el touchpad, la cámara web y el micrófono funcionen.</li><li>Confirmar que la batería carga y que el brillo de la pantalla se puede ajustar.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Compacta", explicacion: "Requiere herramientas de precisión y paciencia." },
      { titulo: "Integrada", explicacion: "Un componente puede requerir desarmar medio equipo para acceder." },
      { titulo: "Fragil", explicacion: "Cables flex y plásticos se rompen con facilidad." },
      { titulo: "Específica", explicacion: "Cada modelo tiene un procedimiento de desarmado único." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Alta demanda", explicacion: "Reparar laptops es un servicio muy solicitado y bien remunerado." },
        { titulo: "Extensión de vida útil", explicacion: "Un cambio de teclado o batería revive una laptop por años." },
        { titulo: "Habilidad valiosa", explicacion: "Diferencia a un técnico promedio de uno especializado." }
      ],
      desventajas: [
        { titulo: "Riesgo de daño", explicacion: "Romper un cable flex o un clip de plástico es muy común al aprender." },
        { titulo: "Tiempo", explicacion: "Desarmar y armar una laptop toma 3-4 veces más que una PC de escritorio." },
        { titulo: "Disponibilidad de repuestos", explicacion: "Encontrar piezas originales para modelos viejos puede ser difícil." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de Montaje de Teclado en Laptops",
      columnas: ["Tipo de Montaje", "Facilidad de Reemplazo", "Herramientas necesarias", "Riesgo"],
      filas: [
        ["Atornillado desde arriba", "Alta (15-30 min)", "Destornillador pequeño", "Bajo"],
        ["Sujeto con clips bajo el marco", "Media (30-60 min)", "Púas de plástico, destornillador", "Medio (romper clips)"],
        ["Remachado en el Top Case", "Baja (1-2 horas)", "Juego completo de destornilladores", "Alto (desarmado total)"]
      ]
    },
    videos: [
      { titulo: "Cómo desarmar una laptop sin romper nada", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v9_1", duracion: "20:30" },
      { titulo: "Reemplazo de pantalla de laptop paso a paso", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v9_2", duracion: "16:45" },
      { titulo: "Cómo cambiar un teclado de laptop (todos los métodos)", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v9_3", duracion: "18:20" },
      { titulo: "Diagnóstico y reemplazo seguro de baterías de laptop", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v9_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-002-2do-t3-10", modulo: "esp-002", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Pruebas finales, validación y entrega del equipo reparado",
    introduccion: "El trabajo de un técnico no termina al atornillar la última pieza. La fase de validación es lo que garantiza que la reparación fue exitosa y que el equipo no regresará al día siguiente con el mismo o un nuevo problema. Una entrega profesional cierra el ciclo de servicio y construye la reputación del taller.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un estudio de la industria de servicio técnico reveló que el 30% de las 'garantías' reclamadas no son fallos reales del repuesto nuevo, sino problemas que existían antes (y no se diagnosticaron) o errores de reensamble (cables sueltos, tornillos faltantes). Una validación rigurosa elimina este porcentaje casi por completo." },
    paraQueSirve: "• Asegurar que la falla reportada por el cliente ha sido resuelta\n• Detectar y corregir errores de reensamble antes de que el equipo salga del taller\n• Generar un informe técnico que respalde el trabajo realizado\n• Entregar el equipo con una experiencia de cliente que fomente la lealtad",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Checklist de validación post-reparación", contenido: "<p>Antes de llamar al cliente, el técnico debe verificar:</p><ol style='padding-left:1.5rem;'><li><strong>Encendido:</strong> El equipo arranca y llega al sistema operativo sin bucles ni pantallazos azules.</li><li><strong>Temperaturas:</strong> Las temperaturas en reposo y bajo carga (prueba de estrés de 10 min) están dentro de rangos seguros.</li><li><strong>Periféricos:</strong> Todos los puertos USB, audio, red, cámara y teclado funcionan correctamente.</li><li><strong>Ensamble físico:</strong> No hay tornillos sobrantes, el chasis cierra sin hacer presión, no hay cables sueltos o haciendo ruido con los ventiladores.</li><li><strong>Limpieza:</strong> El equipo está limpio por dentro y por fuera, sin huellas dactilares en la carcasa o pantalla.</li></ol>" },
        { titulo: "10.2 Pruebas de estrés controladas", contenido: "<p>No se entrega un equipo reparado sin probarlo bajo carga:</p><ul style='padding-left:1.5rem;'><li><strong>Si se cambió la refrigeración o CPU/GPU:</strong> Ejecutar Cinebench o FurMark por 10-15 minutos. Verificar que no haya 'throttling' ni apagones.</li><li><strong>Si se cambió la RAM:</strong> Ejecutar una pasada rápida de MemTest86 o la herramienta de diagnóstico de Windows.</li><li><strong>Si se cambió el disco:</strong> Verificar que el sistema operativo arranque rápidamente y que CrystalDiskInfo muestre el estado 'Bueno'.</li><li><strong>Si se cambió la fuente:</strong> Monitorear los voltajes con HWMonitor para asegurar que se mantienen estables bajo carga.</li></ul>" },
        { titulo: "10.3 Elaboración del Informe Técnico de Servicio", contenido: "<p>El documento que justifica el valor del trabajo:</p><ul style='padding-left:1.5rem;'><li><strong>Descripción del fallo:</strong> Tal como lo reportó el cliente.</li><li><strong>Diagnóstico:</strong> Qué pruebas se hicieron para confirmar la causa raíz.</li><li><strong>Trabajo realizado:</strong> Lista detallada (ej. 'Reemplazo de pantalla LCD 15.6\"', 'Limpieza profunda y cambio de pasta térmica').</li><li><strong>Repuestos utilizados:</strong> Marca, modelo y garantía del repuesto.</li><li><strong>Resultados de pruebas:</strong> Temperaturas antes y después, o capturas de pantalla de diagnósticos.</li><li><strong>Recomendaciones:</strong> Consejos para el futuro (ej. 'Se recomienda cambiar la batería en 6 meses').</li></ul>" },
        { titulo: "10.4 Comunicación y entrega al cliente", contenido: "<p>El momento de la verdad para la satisfacción del cliente:</p><ul style='padding-left:1.5rem;'><li><strong>Explicación clara:</strong> Mostrar el informe y explicar en términos sencillos qué estaba mal y cómo se solucionó. Mostrar las fotos del 'antes y después' si se hizo limpieza.</li><li><strong>Demostración:</strong> Encender el equipo frente al cliente y mostrar que funciona (ej. reproducir un video para probar pantalla y audio).</li><li><strong>Condiciones de garantía:</strong> Explicar claramente qué cubre la garantía (ej. '30 días sobre el repuesto instalado y la mano de obra asociada') y qué no cubre (ej. 'daños por nuevos golpes o líquidos').</li><li><strong>Cierre:</strong> Firmar la orden de trabajo como 'conforme' y ofrecer un comprobante de pago.</li></ul>" },
        { titulo: "10.5 Seguimiento post-venta", contenido: "<p>La excelencia no termina en la entrega:</p><ul style='padding-left:1.5rem;'><li><strong>Contacto a los 3-5 días:</strong> Un mensaje breve (WhatsApp o llamada) preguntando: '¿Cómo ha funcionado el equipo? ¿Todo sigue bien?'. Esto demuestra un interés genuino y atrapa cualquier problema residual mientras aún está fresco.</li><li><strong>Base de datos:</strong> Registrar la reparación en el historial del cliente. Si en 6 meses vuelve con otro problema, el técnico ya sabe qué se le hizo antes, agilizando el nuevo diagnóstico.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Obligatoria", explicacion: "Nunca se debe omitir la validación antes de la entrega." },
      { titulo: "Metódica", explicacion: "Sigue una lista de verificación para no olvidar nada." },
      { titulo: "Documentada", explicacion: "Queda registrado en el informe técnico." },
      { titulo: "Centrada en el cliente", explicacion: "Busca la transparencia y la satisfacción total." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Cero retornos", explicacion: "Detectar un cable suelto en el taller cuesta 1 minuto; en casa del cliente, cuesta la reputación." },
        { titulo: "Confianza", explicacion: "El cliente ve profesionalismo y transparencia." },
        { titulo: "Valor percibido", explicacion: "Un informe detallado justifica el precio cobrado." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Las pruebas de estrés y la redacción del informe agregan 20-30 minutos al proceso." },
        { titulo: "Disciplina", explicacion: "Requiere seguir el protocolo incluso cuando el taller está saturado." }
      ]
    },
    cuadroComparativo: {
      titulo: "Entrega del Servicio: Básica vs. Profesional",
      columnas: ["Aspecto", "Entrega Básica", "Entrega Profesional"],
      filas: [
        ["Validación", "Enciende, listo.", "Checklist completo + pruebas de estrés."],
        ["Documentación", "Solo una factura con el monto.", "Informe técnico con diagnóstico, fotos y repuestos."],
        ["Comunicación", "Técnico: 'Ya está'.", "Técnico explica el problema y la solución de forma clara."],
        ["Garantía", "Verbal y ambigua.", "Por escrito, con condiciones y duración claras."],
        ["Seguimiento", "Ninguno.", "Contacto a los pocos días para asegurar satisfacción."]
      ]
    },
    videos: [
      { titulo: "Checklist final antes de entregar una PC reparada", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v10_1", duracion: "14:30" },
      { titulo: "Cómo crear un informe técnico profesional para clientes", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v10_2", duracion: "12:45" },
      { titulo: "Cómo explicar una reparación técnica a un cliente no técnico", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v10_3", duracion: "11:20" },
      { titulo: "La importancia del seguimiento post-venta en servicio técnico", url: "https://www.youtube.com/watch?v=esp002_2do_t3_v10_4", duracion: "09:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-2do-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];