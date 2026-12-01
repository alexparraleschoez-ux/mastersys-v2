/**
 * ESP-005: Fundamentos de Electricidad y Electrónica
 * Nivel: 1ro BTI | Trimestre 3
 * 10 temas de Magnetismo, Semiconductores, Soldadura y Proyecto Final
 */

export const temasEsp005_1ro_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-005-1ro-t3-1", modulo: "esp-005", nivel: "1ro", trimestre: 3, unidad: 3,
    titulo: "Magnetismo y Electromagnetismo",
    introduccion: "La electricidad y el magnetismo son dos caras de la misma moneda. En este tema descubrirás cómo la corriente eléctrica genera campos magnéticos y cómo los campos magnéticos pueden generar electricidad, sentando las bases para entender transformadores, motores y generadores.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Hans Christian Ørsted descubrió en 1820 que una brújula se desviaba al pasar corriente por un cable cercano. ¡Este accidente en una clase de física cambió el mundo para siempre!" },
    paraQueSirve: "• Comprender la relación entre electricidad y magnetismo\n• Identificar los polos magnéticos y las líneas de campo\n• Entender cómo un electroimán convierte electricidad en magnetismo\n• Prepararse para estudiar transformadores y motores eléctricos",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 ¿Qué es el Magnetismo?", contenido: "<p>El magnetismo es una fuerza fundamental de la naturaleza:</p><ul style='padding-left:1.5rem;'><li><strong>Imanes naturales:</strong> La magnetita es un mineral que atrae el hierro.</li><li><strong>Polos magnéticos:</strong> Todo imán tiene un polo Norte y un polo Sur. Polos iguales se repelen, polos opuestos se atraen.</li><li><strong>Líneas de campo:</strong> Son invisibles pero se pueden visualizar con limaduras de hierro.</li></ul>" },
        { titulo: "1.2 Electromagnetismo: La Unión de Dos Fuerzas", contenido: "<p>Cuando la electricidad se encuentra con el magnetismo:</p><ul style='padding-left:1.5rem;'><li><strong>Descubrimiento clave:</strong> Una corriente eléctrica que fluye por un cable genera un campo magnético alrededor del cable.</li><li><strong>Regla de la mano derecha:</strong> Si apuntas el pulgar en la dirección de la corriente, tus dedos envuelven el cable en la dirección del campo magnético.</li><li><strong>Aplicación:</strong> Electroimanes, relés, motores eléctricos.</li></ul>" },
        { titulo: "1.3 El Electroimán", contenido: "<p>Un imán que puedes encender y apagar:</p><ul style='padding-left:1.5rem;'><li><strong>Construcción:</strong> Una bobina de alambre enrollada alrededor de un núcleo de hierro.</li><li><strong>Funcionamiento:</strong> Al pasar corriente, el núcleo se magnetiza. Al quitar la corriente, pierde el magnetismo.</li><li><strong>Ventaja:</strong> Puedes controlar la fuerza magnética variando la corriente.</li><li><strong>Aplicaciones:</strong> Grúas de chatarra, timbres, relés, válvulas solenoides.</li></ul>" },
        { titulo: "1.4 Inducción Electromagnética", contenido: "<p>El proceso inverso: de magnetismo a electricidad:</p><ul style='padding-left:1.5rem;'><li><strong>Ley de Faraday:</strong> Un campo magnético variable induce voltaje en una bobina cercana.</li><li><strong>Ejemplo:</strong> Mover un imán dentro de una bobina genera corriente eléctrica.</li><li><strong>Aplicación:</strong> Generadores eléctricos, transformadores, micrófonos dinámicos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Invisible", explicacion: "Los campos magnéticos no se ven pero sus efectos sí." },
      { titulo: "Bidireccional", explicacion: "Electricidad genera magnetismo y viceversa." },
      { titulo: "Fundamental", explicacion: "Base de la generación y distribución de energía." },
      { titulo: "Controlable", explicacion: "Podemos regular la intensidad con la corriente." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Versatilidad", explicacion: "Permite convertir energía eléctrica en mecánica y viceversa." },
        { titulo: "Control", explicacion: "Los electroimanes se pueden encender/apagar a voluntad." }
      ],
      desventajas: [
        { titulo: "Pérdidas", explicacion: "Los campos magnéticos generan calor en los núcleos." },
        { titulo: "Interferencia", explicacion: "Pueden afectar equipos electrónicos cercanos." }
      ]
    },
    simulador: {
      titulo: "Simulador: Campo Magnético de un Electroimán",
      descripcion: "Visualiza cómo cambia el campo magnético al variar la corriente",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t3-tema1-magnetismo.html",
      instrucciones: "Ajusta la corriente y observa cómo se fortalece o debilita el campo magnético alrededor de la bobina."
    },
    cuadroComparativo: {
      titulo: "Imán Permanente vs Electroimán",
      columnas: ["Característica", "Imán Permanente", "Electroimán"],
      filas: [
        ["Fuente de magnetismo", "Material magnético natural", "Corriente eléctrica"],
        ["Control", "Siempre activo", "Se enciende/apaga con la corriente"],
        ["Fuerza", "Fija", "Ajustable variando la corriente"],
        ["Aplicación típica", "Brújulas, cierres de nevera", "Relés, motores, grúas"]
      ]
    },
    videos: [
      { titulo: "Magnetismo y electromagnetismo explicados", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v1_1", duracion: "15:30" },
      { titulo: "Cómo construir un electroimán casero", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v1_2", duracion: "12:45" },
      { titulo: "Ley de Faraday: inducción electromagnética", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v1_3", duracion: "14:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-005-1ro-t3-2", modulo: "esp-005", nivel: "1ro", trimestre: 3, unidad: 3,
    titulo: "Transformadores Básicos",
    introduccion: "Los transformadores son dispositivos que cambian el voltaje de la corriente alterna usando el principio de inducción electromagnética. Son esenciales para distribuir energía eléctrica y para las fuentes de poder de todos tus dispositivos electrónicos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La electricidad viaja desde las centrales hasta tu casa a 400,000 voltios para minimizar pérdidas, pero los transformadores la bajan a 120V o 220V antes de llegar a tu enchufe. ¡Sin transformadores, la electricidad moderna sería imposible!" },
    paraQueSirve: "• Comprender el principio de funcionamiento de un transformador\n• Calcular la relación de transformación entre primario y secundario\n• Diferenciar entre transformadores reductores y elevadores\n• Identificar transformadores en fuentes de poder y cargadores",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 ¿Qué es un Transformador?", contenido: "<p>Un dispositivo que transfiere energía entre dos circuitos mediante inducción:</p><ul style='padding-left:1.5rem;'><li><strong>Componentes:</strong> Dos bobinas (primario y secundario) enrolladas alrededor de un núcleo de hierro laminado.</li><li><strong>Principio:</strong> La corriente alterna en el primario crea un campo magnético variable que induce voltaje en el secundario.</li><li><strong>Requisito:</strong> Solo funciona con corriente alterna (CA), no con corriente directa (CD).</li></ul>" },
        { titulo: "2.2 Relación de Transformación", contenido: "<p>La fórmula mágica de los transformadores:</p><ul style='padding-left:1.5rem;'><li><strong>Fórmula:</strong> Vp/Vs = Np/Ns (voltajes proporcionales al número de vueltas).</li><li><strong>Ejemplo:</strong> Si el primario tiene 1000 vueltas y el secundario 100, el voltaje se reduce 10 veces.</li><li><strong>Conservación de energía:</strong> Si el voltaje baja, la corriente sube proporcionalmente (P = V × I se mantiene).</li></ul>" },
        { titulo: "2.3 Tipos de Transformadores", contenido: "<p>Según su función:</p><ul style='padding-left:1.5rem;'><li><strong>Reductor:</strong> Baja el voltaje (ej. de 120V a 12V para un timbre).</li><li><strong>Elevador:</strong> Sube el voltaje (ej. de 12V a 400V para un tubo fluorescente).</li><li><strong>Aislador:</strong> Mantiene el mismo voltaje pero aísla eléctricamente los circuitos.</li></ul>" },
        { titulo: "2.4 Aplicaciones Prácticas", contenido: "<p>¿Dónde encuentras transformadores?</p><ul style='padding-left:1.5rem;'><li><strong>Fuentes de poder:</strong> Reducen el voltaje de la red para electrónica.</li><li><strong>Cargadores:</strong> Transforman y rectifican para cargar baterías.</li><li><strong>Distribución eléctrica:</strong> Transformadores en postes bajan el voltaje para uso doméstico.</li><li><strong>Audio:</strong> Transformadores de impedancia en amplificadores.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Sin contacto", explicacion: "Transfiere energía sin conexión eléctrica directa." },
      { titulo: "Eficiente", explicacion: "Pérdidas mínimas (95-99% de eficiencia)." },
      { titulo: "Pasivo", explicacion: "No tiene componentes activos, solo bobinas y núcleo." },
      { titulo: "Específico de CA", explicacion: "No funciona con corriente directa." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Aislamiento", explicacion: "Separa eléctricamente el primario del secundario." },
        { titulo: "Flexibilidad", explicacion: "Permite adaptar voltajes a diferentes necesidades." }
      ],
      desventajas: [
        { titulo: "Peso", explicacion: "Los núcleos de hierro son pesados." },
        { titulo: "Solo CA", explicacion: "No pueden transformar corriente directa." }
      ]
    },
    simulador: {
      titulo: "Simulador: Transformador Interactivo",
      descripcion: "Ajusta las vueltas del primario y secundario para ver cómo cambia el voltaje",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t3-tema2-transformador.html",
      instrucciones: "Modifica el número de vueltas de cada bobina y observa cómo se transforma el voltaje de entrada."
    },
    cuadroComparativo: {
      titulo: "Transformador Reductor vs Elevador",
      columnas: ["Tipo", "Vueltas Primario vs Secundario", "Efecto en Voltaje", "Ejemplo"],
      filas: [
        ["Reductor", "Más vueltas en primario", "Baja el voltaje", "120V → 12V"],
        ["Elevador", "Más vueltas en secundario", "Sube el voltaje", "12V → 120V"],
        ["Aislador", "Mismas vueltas", "Mantiene voltaje", "Aislamiento galvánico"]
      ]
    },
    videos: [
      { titulo: "Cómo funciona un transformador", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v2_1", duracion: "16:30" },
      { titulo: "Cálculo de relación de transformación", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v2_2", duracion: "14:45" },
      { titulo: "Tipos de transformadores y sus aplicaciones", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v2_3", duracion: "12:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-005-1ro-t3-3", modulo: "esp-005", nivel: "1ro", trimestre: 3, unidad: 3,
    titulo: "Introducción a los Semiconductores",
    introduccion: "Los semiconductores son materiales que están entre los conductores y los aislantes. Son la base de toda la electrónica moderna: transistores, chips, computadoras, celulares. Sin ellos, el mundo digital no existiría.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El silicio, el semiconductor más usado, es el segundo elemento más abundante en la corteza terrestre (después del oxígeno). ¡La arena de la playa es principalmente silicio!" },
    paraQueSirve: "• Comprender qué es un semiconductor y cómo funciona\n• Diferenciar entre materiales conductores, aislantes y semiconductores\n• Entender el concepto de banda de valencia y banda de conducción\n• Prepararse para estudiar diodos y transistores",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 ¿Qué es un Semiconductor?", contenido: "<p>Un material con conductividad controlable:</p><ul style='padding-left:1.5rem;'><li><strong>Definición:</strong> Material cuya conductividad eléctrica está entre la de un conductor y un aislante.</li><li><strong>Ejemplos:</strong> Silicio (Si), Germanio (Ge), Arseniuro de Galio (GaAs).</li><li><strong>Propiedad clave:</strong> Su conductividad puede modificarse agregando impurezas (dopaje) o aplicando voltaje/luz/calor.</li></ul>" },
        { titulo: "3.2 Estructura Atómica del Silicio", contenido: "<p>El rey de los semiconductores:</p><ul style='padding-left:1.5rem;'><li><strong>Átomo de silicio:</strong> Tiene 4 electrones de valencia (capa externa).</li><li><strong>Enlace covalente:</strong> Cada átomo comparte sus 4 electrones con átomos vecinos, formando una red cristalina estable.</li><li><strong>A temperatura ambiente:</strong> Algunos electrones ganan energía y se liberan, creando 'huecos' (ausencia de electrones).</li></ul>" },
        { titulo: "3.3 Dopaje: Creando Semiconductores Tipo N y P", contenido: "<p>Controlando la conductividad:</p><ul style='padding-left:1.5rem;'><li><strong>Tipo N (Negativo):</strong> Se agrega fósforo (5 electrones de valencia). Hay electrones libres en exceso.</li><li><strong>Tipo P (Positivo):</strong> Se agrega boro (3 electrones de valencia). Hay huecos en exceso.</li><li><strong>Unión PN:</strong> Al juntar material tipo N y tipo P, se forma la base de los diodos y transistores.</li></ul>" },
        { titulo: "3.4 Aplicaciones de los Semiconductores", contenido: "<p>¿Dónde los encuentras?</p><ul style='padding-left:1.5rem;'><li><strong>Diodos:</strong> Rectifican corriente (CA → CD).</li><li><strong>Transistores:</strong> Amplifican señales o actúan como interruptores.</li><li><strong>Circuitos integrados:</strong> Miles de millones de transistores en un chip (procesadores, memorias).</li><li><strong>Celdas solares:</strong> Convierten luz en electricidad.</li><li><strong>LEDs:</strong> Emiten luz al pasar corriente.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Controlable", explicacion: "Su conductividad se puede modificar." },
      { titulo: "Versátil", explicacion: "Base de toda la electrónica moderna." },
      { titulo: "Sensible", explicacion: "Responde a luz, temperatura y campos eléctricos." },
      { titulo: "Escalable", explicacion: "Permite miniaturización extrema (nanómetros)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Consumen poca energía comparados con tubos de vacío." },
        { titulo: "Tamaño", explicacion: "Permiten dispositivos extremadamente pequeños." },
        { titulo: "Confiabilidad", explicacion: "Sin partes móviles, duran décadas." }
      ],
      desventajas: [
        { titulo: "Sensibilidad", explicacion: "Se dañan con sobretensiones y calor excesivo." },
        { titulo: "Complejidad", explicacion: "Su fabricación requiere tecnología avanzada." }
      ]
    },
    simulador: {
      titulo: "Simulador: Estructura de Semiconductores",
      descripcion: "Visualiza átomos de silicio y el efecto del dopaje",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t3-tema3-semiconductores.html",
      instrucciones: "Observa la estructura cristalina del silicio puro y luego agrega impurezas para ver cómo se crean semiconductores tipo N y P."
    },
    cuadroComparativo: {
      titulo: "Conductores vs Aislantes vs Semiconductores",
      columnas: ["Propiedad", "Conductor", "Aislante", "Semiconductor"],
      filas: [
        ["Electrones libres", "Muchos", "Casi ninguno", "Pocos (controlables)"],
        ["Resistividad", "Muy baja", "Muy alta", "Intermedia"],
        ["Ejemplos", "Cobre, plata", "Plástico, vidrio", "Silicio, germanio"],
        ["Uso en electrónica", "Cables, conexiones", "Aislamiento, carcasas", "Diodos, transistores, chips"]
      ]
    },
    videos: [
      { titulo: "¿Qué son los semiconductores?", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v3_1", duracion: "14:30" },
      { titulo: "Estructura atómica del silicio", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v3_2", duracion: "12:45" },
      { titulo: "Dopaje: semiconductores tipo N y P", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v3_3", duracion: "16:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-005-1ro-t3-4", modulo: "esp-005", nivel: "1ro", trimestre: 3, unidad: 3,
    titulo: "El Diodo Semiconductor",
    introduccion: "El diodo es el componente semiconductor más simple: permite que la corriente fluya en una sola dirección. Es como una 'válvula check' electrónica. Los diodos son esenciales para convertir corriente alterna en directa (rectificación) y para proteger circuitos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los primeros diodos no eran semiconductores, sino tubos de vacío llamados 'válvulas'. Los semiconductores los reemplazaron porque son más pequeños, eficientes y no necesitan calentarse." },
    paraQueSirve: "• Identificar el ánodo y cátodo de un diodo\n• Comprender la polarización directa e inversa\n• Entender cómo un diodo rectifica corriente alterna\n• Conocer aplicaciones prácticas de los diodos",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Estructura del Diodo", contenido: "<p>Una unión PN con dos terminales:</p><ul style='padding-left:1.5rem;'><li><strong>Construcción:</strong> Unión de material semiconductor tipo P y tipo N.</li><li><strong>Ánodo (A):</strong> Terminal del lado P (positivo).</li><li><strong>Cátodo (K):</strong> Terminal del lado N (negativo), marcado con una franja.</li><li><strong>Símbolo:</strong> Una flecha (ánodo) apuntando hacia una barra (cátodo).</li></ul>" },
        { titulo: "4.2 Polarización Directa", contenido: "<p>Cuando el diodo conduce:</p><ul style='padding-left:1.5rem;'><li><strong>Conexión:</strong> Positivo de la fuente al ánodo, negativo al cátodo.</li><li><strong>Comportamiento:</strong> El diodo permite el paso de corriente (como un interruptor cerrado).</li><li><strong>Caída de voltaje:</strong> Un diodo de silicio típico tiene ~0.7V de caída. Los LEDs tienen caídas mayores (1.8V a 3.3V según color).</li></ul>" },
        { titulo: "4.3 Polarización Inversa", contenido: "<p>Cuando el diodo bloquea:</p><ul style='padding-left:1.5rem;'><li><strong>Conexión:</strong> Positivo de la fuente al cátodo, negativo al ánodo.</li><li><strong>Comportamiento:</strong> El diodo NO permite el paso de corriente (como un interruptor abierto).</li><li><strong>Voltaje de ruptura:</strong> Si el voltaje inverso es muy alto, el diodo se daña permanentemente.</li></ul>" },
        { titulo: "4.4 Aplicaciones del Diodo", contenido: "<p>¿Para qué se usan los diodos?</p><ul style='padding-left:1.5rem;'><li><strong>Rectificación:</strong> Convertir CA en CD (fuentes de poder).</li><li><strong>Protección:</strong> Evitar que la corriente fluya en dirección equivocada.</li><li><strong>LEDs:</strong> Diodos que emiten luz.</li><li><strong>Diodos Zener:</strong> Regulan voltaje en polarización inversa.</li><li><strong>Diodos Schottky:</strong> Conmutación rápida en fuentes conmutadas.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Unidireccional", explicacion: "Solo permite corriente en una dirección." },
      { titulo: "No lineal", explicacion: "Su comportamiento no sigue la Ley de Ohm." },
      { titulo: "Umbral", explicacion: "Necesita ~0.7V para conducir (silicio)." },
      { titulo: "Rápido", explicacion: "Puede conmutar en nanosegundos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad", explicacion: "Componente de dos terminales fácil de usar." },
        { titulo: "Eficiencia", explicacion: "Pérdidas mínimas en polarización directa." }
      ],
      desventajas: [
        { titulo: "Caída de voltaje", explicacion: "Los 0.7V se 'pierden' como calor." },
        { titulo: "Limitación de corriente", explicacion: "Cada diodo tiene una corriente máxima." }
      ]
    },
    simulador: {
      titulo: "Simulador: Diodo en Polarización Directa e Inversa",
      descripcion: "Conecta el diodo en ambas polarizaciones y observa el flujo de corriente",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t3-tema4-diodo.html",
      instrucciones: "Invierte la polaridad de la batería y observa cómo el diodo conduce o bloquea la corriente."
    },
    cuadroComparativo: {
      titulo: "Polarización Directa vs Inversa",
      columnas: ["Característica", "Directa", "Inversa"],
      filas: [
        ["Conexión", "+ al ánodo, - al cátodo", "+ al cátodo, - al ánodo"],
        ["Corriente", "Fluye libremente", "Bloqueada (casi cero)"],
        ["Resistencia", "Muy baja", "Muy alta"],
        ["Aplicación", "Rectificación, LEDs", "Protección, regulación Zener"]
      ]
    },
    videos: [
      { titulo: "Cómo funciona un diodo semiconductor", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v4_1", duracion: "15:30" },
      { titulo: "Polarización directa e inversa explicada", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v4_2", duracion: "12:45" },
      { titulo: "Aplicaciones prácticas de los diodos", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v4_3", duracion: "14:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-005-1ro-t3-5", modulo: "esp-005", nivel: "1ro", trimestre: 3, unidad: 3,
    titulo: "Técnicas de Soldadura en Electrónica",
    introduccion: "La soldadura es el arte de unir componentes electrónicos de forma permanente usando estaño fundido. Una buena soldadura garantiza conexiones eléctricas confiables, mientras que una mala soldadura puede causar fallas intermitentes o cortocircuitos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los soldadores profesionales pueden hacer hasta 1000 soldaduras perfectas por día. La clave está en la temperatura correcta, la cantidad adecuada de estaño y la velocidad de ejecución." },
    paraQueSirve: "• Manejar el cautín de forma segura y efectiva\n• Preparar cables y componentes para soldar\n• Realizar soldaduras de calidad en protoboards y PCBs\n• Identificar y corregir defectos de soldadura",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 El Cautín y sus Partes", contenido: "<p>Tu herramienta principal:</p><ul style='padding-left:1.5rem;'><li><strong>Punta:</strong> Parte metálica que se calienta (300-400°C). Viene en diferentes formas (cónica, biselada).</li><li><strong>Elemento calefactor:</strong> Resistencia interna que genera el calor.</li><li><strong>Mango aislante:</strong> Protege tus manos del calor.</li><li><strong>Soporte:</strong> Base metálica para descansar el cautín caliente de forma segura.</li></ul>" },
        { titulo: "5.2 Materiales de Soldadura", contenido: "<p>Lo que necesitas para soldar:</p><ul style='padding-left:1.5rem;'><li><strong>Estaño:</strong> Aleación de estaño y plomo (60/40) o sin plomo (lead-free). Diámetro común: 0.8mm para electrónica.</li><li><strong>Flux:</strong> Pasta o resina dentro del estaño que limpia las superficies y mejora la adherencia.</li><li><strong>Esponja húmeda:</strong> Para limpiar la punta del cautín durante el trabajo.</li></ul>" },
        { titulo: "5.3 Técnica de Soldadura Correcta", contenido: "<p>Pasos para una soldadura perfecta:</p><ol style='padding-left:1.5rem;'><li><strong>Preparar:</strong> Limpiar la punta del cautín con la esponja húmeda.</li><li><strong>Calentar:</strong> Tocar simultáneamente la punta del cautín y el pad/pata del componente por 1-2 segundos.</li><li><strong>Aplicar estaño:</strong> Tocar el estaño (no la punta) al punto de soldadura. Debe fluir suavemente.</li><li><strong>Retirar:</strong> Primero el estaño, luego el cautín. La soldadura debe verse brillante y con forma de cono.</li><li><strong>Enfriar:</strong> No mover el componente mientras se enfría (2-3 segundos).</li></ol>" },
        { titulo: "5.4 Defectos Comunes de Soldadura", contenido: "<p>Qué evitar:</p><ul style='padding-left:1.5rem;'><li><strong>Soldadura fría:</strong> Aspecto opaco y granulado. Mala conexión eléctrica.</li><li><strong>Puente de soldadura:</strong> Exceso de estaño que une dos pads cercanos, causando corto.</li><li><strong>Soldadura insuficiente:</strong> Muy poco estaño, conexión débil.</li><li><strong>Soldadura en bola:</strong> Estaño que no moja la superficie, se hace una bola.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Permanente", explicacion: "Las uniones soldadas no se deshacen fácilmente." },
      { titulo: "Conductiva", explicacion: "Crea conexiones eléctricas de baja resistencia." },
      { titulo: "Mecánica", explicacion: "También sujeta físicamente los componentes." },
      { titulo: "Reversible", explicacion: "Se puede deshacer con desoldador o malla." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confiabilidad", explicacion: "Conexiones eléctricas estables y duraderas." },
        { titulo: "Compacto", explicacion: "Permite componentes muy pequeños (SMD)." }
      ],
      desventajas: [
        { titulo: "Calor", explicacion: "Puede dañar componentes sensibles si se aplica demasiado tiempo." },
        { titulo: "Habilidad", explicacion: "Requiere práctica para hacer soldaduras de calidad." }
      ]
    },
    simulador: {
      titulo: "Simulador: Práctica de Soldadura Virtual",
      descripcion: "Practica la técnica de soldadura sin riesgo de quemaduras",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t3-tema5-soldadura.html",
      instrucciones: "Simula el proceso de soldar componentes en un PCB virtual. Practica la cantidad correcta de estaño y el tiempo de calentamiento."
    },
    cuadroComparativo: {
      titulo: "Soldadura Buena vs Defectuosa",
      columnas: ["Característica", "Soldadura Buena", "Soldadura Defectuosa"],
      filas: [
        ["Aspecto", "Brillante, forma de cono", "Opaca, granular, irregular"],
        ["Adherencia", "Moja bien el pad y la pata", "Se separa o forma bola"],
        ["Cantidad", "Suficiente para cubrir el pad", "Exceso (puente) o defecto"],
        ["Confiabilidad", "Alta", "Baja (fallas intermitentes)"]
      ]
    },
    videos: [
      { titulo: "Técnica de soldadura para principiantes", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v5_1", duracion: "18:30" },
      { titulo: "Cómo identificar y corregir soldaduras frías", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v5_2", duracion: "12:45" },
      { titulo: "Uso correcto del desoldador", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v5_3", duracion: "10:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-005-1ro-t3-6", modulo: "esp-005", nivel: "1ro", trimestre: 3, unidad: 3,
    titulo: "Protoboards y Circuitos de Prueba",
    introduccion: "La protoboard (placa de pruebas) es tu mejor amiga para experimentar sin soldar. Permite armar y modificar circuitos rápidamente, ideal para prototipos y aprendizaje. Dominar su uso es esencial para cualquier técnico.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las protoboards modernas tienen contactos internos de bronce fosforoso que pueden soportar miles de inserciones. ¡Pero los cables jumper mal insertados son la causa #1 de fallas en circuitos de prueba!" },
    paraQueSirve: "• Comprender la estructura interna de una protoboard\n• Armar circuitos de prueba sin soldadura\n• Usar cables jumper correctamente\n• Diagnosticar fallas comunes en protoboards",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Estructura de la Protoboard", contenido: "<p>Cómo está organizada:</p><ul style='padding-left:1.5rem;'><li><strong>Rieles de alimentación:</strong> Líneas largas en los bordes (rojo = +, azul = -). Conectadas a lo largo de toda la placa.</li><li><strong>Puntos de conexión:</strong> Filas de 5 puntos en el centro. Cada fila está conectada internamente.</li><li><strong>Canal central:</strong> Separación que divide las filas en dos mitades independientes.</li></ul>" },
        { titulo: "6.2 Cómo Insertar Componentes", contenido: "<p>Reglas de oro:</p><ul style='padding-left:1.5rem;'><li><strong>Patas de componentes:</strong> Deben insertarse en filas diferentes para no cortocircuitarse.</li><li><strong>Cables jumper:</strong> Usar cables del calibre adecuado (22 AWG es ideal). Pelar solo 5-6mm.</li><li><strong>Polaridad:</strong> Respetar la polaridad de LEDs, capacitores electrolíticos y diodos.</li><li><strong>Organización:</strong> Mantener los cables ordenados y usar colores (rojo para +, negro para -).</li></ul>" },
        { titulo: "6.3 Alimentación del Circuito", contenido: "<p>Cómo energizar la protoboard:</p><ul style='padding-left:1.5rem;'><li><strong>Fuentes de laboratorio:</strong> Conectar cables de la fuente a los rieles de alimentación.</li><li><strong>Baterías:</strong> Usar porta-baterías con cables a los rieles.</li><li><strong>Módulos de alimentación:</strong> Placas que regulan voltaje (ej. 5V o 3.3V para microcontroladores).</li><li><strong>Verificación:</strong> Siempre medir con multímetro antes de conectar componentes sensibles.</li></ul>" },
        { titulo: "6.4 Fallas Comunes y Diagnóstico", contenido: "<p>Problemas típicos y soluciones:</p><ul style='padding-left:1.5rem;'><li><strong>Circuito no funciona:</strong> Verificar alimentación, polaridad de componentes, conexiones sueltas.</li><li><strong>Comportamiento errático:</strong> Cables jumper en mal estado, contactos sucios, interferencias.</li><li><strong>Cortocircuitos:</strong> Patas de componentes tocándose, cables pelados muy largos.</li><li><strong>Diagnóstico:</strong> Usar multímetro en modo continuidad para verificar conexiones.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Reutilizable", explicacion: "Puedes armar y desarmar circuitos infinitas veces." },
      { titulo: "Sin soldadura", explicacion: "Ideal para prototipos rápidos." },
      { titulo: "Limitada", explicacion: "No apta para alta frecuencia o corriente." },
      { titulo: "Educativa", explicacion: "Perfecta para aprender electrónica." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rapidez", explicacion: "Armar circuitos en minutos." },
        { titulo: "Flexibilidad", explicacion: "Fácil modificar y experimentar." }
      ],
      desventajas: [
        { titulo: "Fragilidad", explicacion: "Las conexiones se sueltan con el movimiento." },
        { titulo: "Limitaciones", explicacion: "No sirve para circuitos de alta frecuencia o potencia." }
      ]
    },
    simulador: {
      titulo: "Simulador: Protoboard Virtual",
      descripcion: "Arma circuitos en una protoboard virtual interactiva",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t3-tema6-protoboard.html",
      instrucciones: "Arrastra componentes y cables para armar circuitos. El simulador te alertará sobre conexiones incorrectas o cortocircuitos."
    },
    cuadroComparativo: {
      titulo: "Protoboard vs PCB Soldado",
      columnas: ["Característica", "Protoboard", "PCB Soldado"],
      filas: [
        ["Uso", "Prototipos, pruebas", "Producto final"],
        ["Durabilidad", "Baja (conexiones sueltas)", "Alta (soldadura permanente)"],
        ["Frecuencia", "Baja (< 10 MHz)", "Alta (hasta GHz)"],
        ["Corriente", "Baja (< 1A)", "Alta (depende del diseño)"]
      ]
    },
    videos: [
      { titulo: "Cómo usar una protoboard: guía completa", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v6_1", duracion: "16:30" },
      { titulo: "Errores comunes al armar circuitos en protoboard", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v6_2", duracion: "12:45" },
      { titulo: "Organización de cables para circuitos limpios", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v6_3", duracion: "10:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-005-1ro-t3-7", modulo: "esp-005", nivel: "1ro", trimestre: 3, unidad: 3,
    titulo: "LEDs y Displays: Iluminación Electrónica",
    introduccion: "Los LEDs (diodos emisores de luz) revolucionaron la iluminación. Desde indicadores simples hasta pantallas gigantes, los LEDs están en todas partes. En este tema aprenderás a calcular, conectar y controlar LEDs y displays de 7 segmentos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los LEDs blancos son en realidad LEDs azules con un fósforo amarillo que convierte parte de la luz azul en amarilla, creando luz blanca. ¡El inventor de los LEDs azules ganó el Premio Nobel de Física en 2014!" },
    paraQueSirve: "• Calcular la resistencia correcta para un LED\n• Conectar LEDs de diferentes colores\n• Entender el funcionamiento de displays de 7 segmentos\n• Controlar brillo con PWM (concepto básico)",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 ¿Qué es un LED?", contenido: "<p>Light Emitting Diode:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Un diodo que emite luz cuando la corriente fluye en polarización directa.</li><li><strong>Polaridad:</strong> Pata larga = ánodo (+), pata corta = cátodo (-). El lado plano del encapsulado también indica el cátodo.</li><li><strong>Colores:</strong> Rojo, verde, azul, amarillo, blanco. Cada color tiene un voltaje de operación diferente.</li></ul>" },
        { titulo: "7.2 Cálculo de Resistencia para LED", contenido: "<p>La fórmula esencial:</p><ul style='padding-left:1.5rem;'><li><strong>Problema:</strong> Los LEDs no limitan corriente. Sin resistencia, se queman.</li><li><strong>Fórmula:</strong> R = (V_fuente - V_LED) / I_LED</li><li><strong>Ejemplo:</strong> LED rojo (2V, 20mA) con fuente de 5V: R = (5-2)/0.02 = 150Ω</li><li><strong>Valores típicos:</strong> Rojo: 1.8-2.2V, Verde: 2.0-2.4V, Azul/Blanco: 3.0-3.6V</li></ul>" },
        { titulo: "7.3 Displays de 7 Segmentos", contenido: "<p>Múltiples LEDs en un solo paquete:</p><ul style='padding-left:1.5rem;'><li><strong>Estructura:</strong> 7 LEDs en forma de segmentos (a-g) más un punto decimal.</li><li><strong>Tipos:</strong> Ánodo común (todos los ánodos unidos) o cátodo común (todos los cátodos unidos).</li><li><strong>Control:</strong> Cada segmento se enciende individualmente para formar números y letras.</li><li><strong>Aplicaciones:</strong> Relojes digitales, medidores, contadores.</li></ul>" },
        { titulo: "7.4 Control de Brillo (PWM Básico)", contenido: "<p>¿Cómo hacer que un LED brille más o menos?</p><ul style='padding-left:1.5rem;'><li><strong>Método simple:</strong> Cambiar la resistencia (pero no es eficiente).</li><li><strong>PWM (Pulse Width Modulation):</strong> Encender y apagar el LED muy rápido. Más tiempo encendido = más brillo.</li><li><strong>Frecuencia:</strong> Típicamente > 100 Hz para que el ojo no perciba el parpadeo.</li><li><strong>Aplicación:</strong> Regulación de luces, control de motores.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Eficiente", explicacion: "Convierte mucha energía en luz, poco en calor." },
      { titulo: "Duradero", explicacion: "Vida útil de 50,000 horas o más." },
      { titulo: "Rápido", explicacion: "Se enciende/apaga en nanosegundos." },
      { titulo: "Colorido", explicacion: "Disponible en muchos colores sin filtros." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Bajo consumo", explicacion: "Mucho más eficientes que bombillas incandescentes." },
        { titulo: "Tamaño", explicacion: "Muy pequeños, ideales para indicadores." }
      ],
      desventajas: [
        { titulo: "Sensibilidad", explicacion: "Se queman fácilmente con exceso de corriente." },
        { titulo: "Direccionalidad", explicacion: "Emiten luz en una dirección, no omnidireccional." }
      ]
    },
    simulador: {
      titulo: "Simulador: Calculadora de Resistencia para LED",
      descripcion: "Calcula la resistencia necesaria para diferentes LEDs y voltajes",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t3-tema7-leds.html",
      instrucciones: "Selecciona el color del LED, el voltaje de fuente y la corriente deseada. El simulador calculará la resistencia necesaria y mostrará el circuito."
    },
    cuadroComparativo: {
      titulo: "Voltajes de Operación de LEDs por Color",
      columnas: ["Color", "Voltaje Típico (Vf)", "Longitud de Onda", "Uso Común"],
      filas: [
        ["Rojo", "1.8-2.2V", "620-750 nm", "Indicadores, controles remotos"],
        ["Verde", "2.0-2.4V", "495-570 nm", "Indicadores, semáforos"],
        ["Azul", "3.0-3.6V", "450-495 nm", "Pantallas, iluminación"],
        ["Blanco", "3.0-3.6V", "Mezcla", "Iluminación general"]
      ]
    },
    videos: [
      { titulo: "Cómo calcular la resistencia para un LED", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v7_1", duracion: "14:30" },
      { titulo: "Displays de 7 segmentos: funcionamiento y control", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v7_2", duracion: "16:45" },
      { titulo: "Control de brillo con PWM explicado", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v7_3", duracion: "12:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-005-1ro-t3-8", modulo: "esp-005", nivel: "1ro", trimestre: 3, unidad: 3,
    titulo: "Sensores Básicos en Electrónica",
    introduccion: "Los sensores son los 'sentidos' de los circuitos electrónicos: detectan luz, temperatura, sonido, movimiento y más. En este tema conocerás los sensores más comunes y cómo interfazarlos con circuitos básicos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Tu celular tiene más de 10 sensores diferentes: acelerómetro, giroscopio, sensor de luz, proximidad, huella digital, etc. ¡La electrónica moderna está llena de sensores!" },
    paraQueSirve: "• Identificar los tipos de sensores más comunes\n• Comprender cómo los sensores convierten magnitudes físicas en señales eléctricas\n• Interfazar sensores resistivos con divisores de voltaje\n• Conocer aplicaciones prácticas de los sensores",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 ¿Qué es un Sensor?", contenido: "<p>El puente entre el mundo físico y el eléctrico:</p><ul style='padding-left:1.5rem;'><li><strong>Definición:</strong> Dispositivo que detecta cambios en el ambiente (luz, temperatura, presión) y los convierte en señales eléctricas.</li><li><strong>Salida:</strong> Puede ser analógica (voltaje variable) o digital (0 o 1).</li><li><strong>Clasificación:</strong> Activos (generan señal) vs Pasivos (cambian sus propiedades).</li></ul>" },
        { titulo: "8.2 Sensores de Luz: LDR y Fotodiodos", contenido: "<p>Detectando la luz:</p><ul style='padding-left:1.5rem;'><li><strong>LDR (Light Dependent Resistor):</strong> Resistencia que varía con la luz. Oscuridad = alta resistencia, Luz = baja resistencia.</li><li><strong>Aplicación:</strong> Luces automáticas, detectores de oscuridad.</li><li><strong>Interfaz:</strong> Se usa en un divisor de voltaje para convertir el cambio de resistencia en voltaje.</li></ul>" },
        { titulo: "8.3 Sensores de Temperatura: Termistores", contenido: "<p>Midiendo el calor:</p><ul style='padding-left:1.5rem;'><li><strong>NTC (Negative Temperature Coefficient):</strong> La resistencia disminuye al aumentar la temperatura.</li><li><strong>PTC (Positive Temperature Coefficient):</strong> La resistencia aumenta al aumentar la temperatura.</li><li><strong>Aplicaciones:</strong> Termostatos, protección contra sobrecalentamiento, medición de temperatura.</li></ul>" },
        { titulo: "8.4 Sensores de Movimiento y Presencia", contenido: "<p>Detectando movimiento:</p><ul style='padding-left:1.5rem;'><li><strong>PIR (Passive Infrared):</strong> Detecta cambios en radiación infrarroja (movimiento de personas).</li><li><strong>Ultrasonido:</strong> Mide distancia emitiendo ondas sonoras y midiendo el eco.</li><li><strong>Aplicaciones:</strong> Alarmas, puertas automáticas, robots, estacionamiento.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Sensibles", explicacion: "Detectan cambios pequeños en el ambiente." },
      { titulo: "Variados", explicacion: "Hay sensores para casi cualquier magnitud física." },
      { titulo: "Interfaz", explicacion: "Requieren circuitos para convertir su señal." },
      { titulo: "Aplicados", explicacion: "Presentes en todos los dispositivos modernos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Automatización", explicacion: "Permiten que los circuitos respondan al ambiente." },
        { titulo: "Precisión", explicacion: "Pueden medir con alta exactitud." }
      ],
      desventajas: [
        { titulo: "Ruido", explicacion: "Sensibles a interferencias eléctricas." },
        { titulo: "Calibración", explicacion: "Requieren ajuste para mediciones precisas." }
      ]
    },
    simulador: {
      titulo: "Simulador: Sensor LDR con Divisor de Voltaje",
      descripcion: "Observa cómo cambia el voltaje de salida según la luz",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t3-tema8-sensores.html",
      instrucciones: "Ajusta el nivel de luz y observa cómo cambia la resistencia del LDR y el voltaje de salida del divisor."
    },
    cuadroComparativo: {
      titulo: "Sensores Analógicos vs Digitales",
      columnas: ["Característica", "Analógico", "Digital"],
      filas: [
        ["Salida", "Voltaje variable continuo", "0 o 1 (alto/bajo)"],
        ["Precisión", "Alta (requiere ADC)", "Limitada (todo o nada)"],
        ["Ejemplo", "LDR, termistor", "Botón, sensor PIR"],
        ["Procesamiento", "Requiere conversión", "Directo a microcontrolador"]
      ]
    },
    videos: [
      { titulo: "Sensores básicos en electrónica", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v8_1", duracion: "16:30" },
      { titulo: "Cómo usar un LDR con Arduino", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v8_2", duracion: "14:45" },
      { titulo: "Sensores de temperatura: NTC vs PTC", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v8_3", duracion: "12:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-005-1ro-t3-9", modulo: "esp-005", nivel: "1ro", trimestre: 3, unidad: 3,
    titulo: "Introducción a las PCBs (Placas de Circuito Impreso)",
    introduccion: "Las PCBs son la base de todos los dispositivos electrónicos modernos. En este tema conocerás cómo se fabrican, cómo leer sus diagramas y cómo empezar a diseñar tus propias placas simples.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La PCB más compleja del mundo es la placa madre de una computadora moderna: tiene más de 20 capas de cobre, miles de componentes y pistas más finas que un cabello humano." },
    paraQueSirve: "• Comprender qué es una PCB y cómo se fabrica\n• Leer diagramas de placas simples\n• Conocer el proceso de diseño básico\n• Diferenciar entre prototipo y producto final",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 ¿Qué es una PCB?", contenido: "<p>Placa de Circuito Impreso:</p><ul style='padding-left:1.5rem;'><li><strong>Definición:</strong> Placa de material aislante (fibra de vidrio, baquelita) con pistas de cobre que conectan componentes electrónicos.</li><li><strong>Ventajas:</strong> Compacta, confiable, reproducible, profesional.</li><li><strong>Tipos:</strong> Simple cara, doble cara, multicapa.</li></ul>" },
        { titulo: "9.2 Proceso de Fabricación Básico", contenido: "<p>Cómo se hace una PCB:</p><ol style='padding-left:1.5rem;'><li><strong>Diseño:</strong> Se crea el diagrama en software (Eagle, KiCad, Altium).</li><li><strong>Transferencia:</strong> El diseño se transfiere a la placa virgen (método planchado, serigrafía).</li><li><strong>Ataque químico:</strong> Se disuelve el cobre no protegido con cloruro férrico o persulfato.</li><li><strong>Perforación:</strong> Se taladran los agujeros para los componentes.</li><li><strong>Soldadura:</strong> Se sueldan los componentes.</li></ol>" },
        { titulo: "9.3 Lectura de Diagramas de PCB", contenido: "<p>Entendiendo el diseño:</p><ul style='padding-left:1.5rem;'><li><strong>Capa superior (Top):</strong> Pistas y componentes del lado de los componentes.</li><li><strong>Capa inferior (Bottom):</strong> Pistas del lado de las soldaduras.</li><li><strong>Vías:</strong> Agujeros metalizados que conectan capas.</li><li><strong>Pads:</strong> Áreas de cobre donde se sueldan los componentes.</li></ul>" },
        { titulo: "9.4 Diseño Básico con Software", contenido: "<p>Primeros pasos en diseño:</p><ul style='padding-left:1.5rem;'><li><strong>Software gratuito:</strong> KiCad, EasyEDA, Fritzing (para principiantes).</li><li><strong>Flujo:</strong> Esquemático → PCB → Gerber (archivos para fabricación).</li><li><strong>Reglas básicas:</strong> Pistas de mínimo 0.2mm, separación adecuada, planos de tierra.</li><li><strong>Fabricación:</strong> Servicios online (JLCPCB, PCBWay) fabrican PCBs profesionales a bajo costo.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Compacta", explicacion: "Permite circuitos muy pequeños." },
      { titulo: "Reproducible", explicacion: "Se pueden fabricar miles idénticas." },
      { titulo: "Confiable", explicacion: "Conexiones soldadas permanentemente." },
      { titulo: "Profesional", explicacion: "Aspecto limpio y organizado." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Durabilidad", explicacion: "Resisten vibración y movimiento." },
        { titulo: "Tamaño", explicacion: "Mucho más compactas que cables sueltos." }
      ],
      desventajas: [
        { titulo: "Costo inicial", explicacion: "Diseño y fabricación tienen costo fijo." },
        { titulo: "Difícil modificar", explicacion: "Cambios requieren nueva placa." }
      ]
    },
    simulador: {
      titulo: "Simulador: Diseño de PCB Simple",
      descripcion: "Practica el diseño de una placa básica",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t3-tema9-pcb.html",
      instrucciones: "Coloca componentes y dibuja pistas en una placa virtual. El simulador verificará reglas de diseño básicas."
    },
    cuadroComparativo: {
      titulo: "Protoboard vs PCB",
      columnas: ["Característica", "Protoboard", "PCB"],
      filas: [
        ["Uso", "Prototipo, pruebas", "Producto final"],
        ["Conexiones", "Insertadas", "Soldadas"],
        ["Durabilidad", "Baja", "Alta"],
        ["Costo unitario", "Bajo", "Alto (pero bajo en volumen)"]
      ]
    },
    videos: [
      { titulo: "¿Qué es una PCB y cómo se fabrica?", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v9_1", duracion: "18:30" },
      { titulo: "Introducción a KiCad para principiantes", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v9_2", duracion: "20:45" },
      { titulo: "Cómo pedir PCBs fabricadas online", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v9_3", duracion: "14:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-005-1ro-t3-10", modulo: "esp-005", nivel: "1ro", trimestre: 3, unidad: 3,
    titulo: "Proyecto Final 1er Año: Fuente de Poder Regulada",
    introduccion: "Es hora de integrar todo lo aprendido en un proyecto real: una fuente de poder regulada de 5V. Este proyecto combina transformadores, diodos, capacitores, reguladores y técnicas de soldadura en un circuito funcional y útil.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La fuente de poder que construyas en este proyecto es similar a las que usan los cargadores de celular. ¡Con este conocimiento ya puedes entender cómo funciona la mitad de los dispositivos electrónicos de tu casa!" },
    paraQueSirve: "• Integrar conocimientos de todo el año en un proyecto práctico\n• Construir una fuente de poder funcional\n• Aplicar técnicas de soldadura en un PCB o protoboard\n• Medir y verificar el funcionamiento del circuito",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Diagrama del Circuito", contenido: "<p>Etapa por etapa:</p><ul style='padding-left:1.5rem;'><li><strong>Transformador:</strong> Baja el voltaje de 120V AC a 12V AC.</li><li><strong>Puente de diodos:</strong> Rectifica la CA a CD pulsante.</li><li><strong>Capacitor de filtro:</strong> Suaviza la ondulación.</li><li><strong>Regulador 7805:</strong> Estabiliza el voltaje a 5V exactos.</li><li><strong>Capacitores de salida:</strong> Mejoran la estabilidad.</li></ul>" },
        { titulo: "10.2 Lista de Materiales", contenido: "<p>Componentes necesarios:</p><ul style='padding-left:1.5rem;'><li>Transformador 120V→12V, 1A</li><li>4 diodos 1N4007 (puente rectificador)</li><li>Capacitor electrolítico 1000μF/25V</li><li>Regulador LM7805</li><li>Capacitores cerámicos 100nF (2x)</li><li>LED indicador con resistencia</li><li>PCB o protoboard, conectores, cables</li></ul>" },
        { titulo: "10.3 Proceso de Ensamblaje", contenido: "<p>Pasos de construcción:</p><ol style='padding-left:1.5rem;'><li><strong>Verificar componentes:</strong> Medir valores con multímetro.</li><li><strong>Insertar componentes de menor altura:</strong> Resistencias, diodos.</li><li><strong>Componentes altos:</strong> Capacitores, transformador, regulador.</li><li><strong>Soldar:</strong> Aplicar técnica correcta, revisar puentes.</li><li><strong>Cortar excesos:</strong> Recortar patas soldadas.</li></ol>" },
        { titulo: "10.4 Pruebas y Verificación", contenido: "<p>Antes de energizar:</p><ul style='padding-left:1.5rem;'><li><strong>Inspección visual:</strong> Soldaduras, polaridad, cortos.</li><li><strong>Prueba de continuidad:</strong> Verificar que no hay cortos entre V+ y GND.</li><li><strong>Energizar:</strong> Conectar a la red con precaución.</li><li><strong>Medir:</strong> Voltaje de salida debe ser 5V ±0.25V.</li><li><strong>Carga:</strong> Conectar una resistencia de 100Ω y verificar que el voltaje se mantiene.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Combina todos los temas del año." },
      { titulo: "Funcional", explicacion: "Produce un dispositivo útil." },
      { titulo: "Educativo", explicacion: "Refuerza teoría con práctica." },
      { titulo: "Seguro", explicacion: "Trabaja con voltajes bajos en la salida." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Aprendizaje", explicacion: "Consolida conocimientos teóricos y prácticos." },
        { titulo: "Satisfacción", explicacion: "Ver un proyecto funcionando motiva a seguir aprendiendo." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere atención a detalles de seguridad." },
        { titulo: "Costo", explicacion: "Los componentes tienen un costo inicial." }
      ]
    },
    simulador: {
      titulo: "Simulador: Fuente de Poder Virtual",
      descripcion: "Simula el funcionamiento de la fuente de poder paso a paso",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t3-tema10-fuente.html",
      instrucciones: "Observa cómo la señal AC se transforma en DC regulada. Modifica componentes y ve el efecto en la salida."
    },
    cuadroComparativo: {
      titulo: "Etapas de la Fuente de Poder",
      columnas: ["Etapa", "Componente", "Función", "Señal"],
      filas: [
        ["Transformación", "Transformador", "Bajar voltaje", "120V AC → 12V AC"],
        ["Rectificación", "Puente de diodos", "Convertir AC a DC", "12V AC → 12V DC pulsante"],
        ["Filtrado", "Capacitor 1000μF", "Suavizar ondulación", "DC con ripple"],
        ["Regulación", "LM7805", "Estabilizar voltaje", "5V DC estable"]
      ]
    },
    videos: [
      { titulo: "Construcción de fuente de poder paso a paso", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v10_1", duracion: "22:30" },
      { titulo: "Cómo soldar componentes en PCB", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v10_2", duracion: "16:45" },
      { titulo: "Pruebas y medición de fuentes de poder", url: "https://www.youtube.com/watch?v=esp005_1ro_t3_v10_3", duracion: "14:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];