/**
 * ESP-002: Mantenimiento Preventivo y Correctivo
 * Nivel: 3ro BTI | Trimestre 1
 * 10 temas de Mantenimiento Avanzado de Hardware y Diagnóstico Electrónico
 */

export const temasEsp002_3ro_T1 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-002-3ro-t1-1", modulo: "esp-002", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Diagnóstico electrónico avanzado con instrumentación",
    introduccion: "El técnico de 3er año debe ir más allá del destornillador. El diagnóstico electrónico avanzado utiliza instrumentos como el multímetro digital, el osciloscopio, los analizadores de espectro y las fuentes de poder regulables para identificar fallas a nivel de componente. Dominar estas herramientas separa al técnico que 'cambia piezas' del verdadero ingeniero de diagnóstico.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un osciloscopio digital moderno puede capturar señales de hasta 1 GHz y analizar formas de onda en nanosegundos. Lo que hace 20 años requería un laboratorio completo, hoy cabe en un dispositivo del tamaño de una tablet y cuesta menos de 500 USD." },
    paraQueSirve: "• Utilizar instrumentos de medición avanzada para diagnosticar fallas electrónicas\n• Interpretar señales eléctricas y formas de onda\n• Identificar componentes electrónicos dañados en placas madre\n• Realizar mediciones precisas de voltaje, corriente, frecuencia y resistencia\n• Prepararte para el mantenimiento de nivel empresarial y centros de datos",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 El multímetro digital avanzado", contenido: "<p>Más allá de medir voltaje básico, un multímetro profesional ofrece:</p><ul style='padding-left:1.5rem;'><li><strong>Medición de capacitancia:</strong> Verifica el estado de capacitores electrolíticos (valores fuera de rango = fallo inminente).</li><li><strong>Prueba de diodos:</strong> Mide la caída de voltaje directa (0.5-0.7V para silicio sano). Un diodo en corto o abierto se detecta al instante.</li><li><strong>Medición de frecuencia (Hz):</strong> Útil para verificar señales de reloj en placas madre.</li><li><strong>Modo de continuidad con umbral ajustable:</strong> Detecta cortos entre pistas cercanas en PCBs.</li><li><strong>True RMS:</strong> Medición precisa de señales no sinusoidales (común en fuentes conmutadas).</li></ul>" },
        { titulo: "1.2 El osciloscopio: ver la electricidad en el tiempo", contenido: "<p>El osciloscopio muestra cómo varía una señal eléctrica a lo largo del tiempo:</p><ul style='padding-left:1.5rem;'><li><strong>Aplicaciones en mantenimiento:</strong> Verificar la señal PWM del ventilador del CPU, analizar el rizado (ripple) de una fuente de poder, diagnosticar señales de datos en buses (I2C, SPI, UART).</li><li><strong>Parámetros clave:</strong> Amplitud (voltaje pico a pico), frecuencia, período, ciclo de trabajo (duty cycle).</li><li><strong>Uso básico:</strong> Conectar la punta al punto de prueba, ajustar la base de tiempo (segundos/división) y la escala vertical (voltios/división).</li></ul>" },
        { titulo: "1.3 Fuente de poder regulable de laboratorio", contenido: "<p>Permite inyectar voltajes controlados para probar circuitos:</p><ul style='padding-left:1.5rem;'><li><strong>Prueba de componentes:</strong> Alimentar una placa madre con voltajes específicos (3.3V, 5V, 12V) para aislar fallas por riel.</li><li><strong>Límite de corriente:</strong> Configurar un máximo de amperaje para evitar dañar componentes durante pruebas.</li><li><strong>Detección de cortos:</strong> Si al aplicar voltaje la fuente entra en protección, hay un corto en el circuito.</li></ul>" },
        { titulo: "1.4 Analizador de espectro y herramientas especializadas", contenido: "<p>Para diagnósticos de alto nivel:</p><ul style='padding-left:1.5rem;'><li><strong>Analizador de espectro:</strong> Mide frecuencias de radio (RF). Útil para diagnosticar interferencias en redes WiFi y Bluetooth.</li><li><strong>Cámara térmica:</strong> Detecta puntos calientes en PCBs (componentes en corto consumen más corriente y se calientan).</li><li><strong>Inyector de señal:</strong> Herramienta para inyectar una señal de prueba en un circuito y rastrear dónde se pierde.</li></ul>" },
        { titulo: "1.5 Seguridad en mediciones electrónicas", contenido: "<p>Reglas críticas al usar instrumentación avanzada:</p><ul style='padding-left:1.5rem;'><li><strong>Nunca medir resistencia o continuidad en circuitos energizados</strong> (daña el instrumento).</li><li><strong>Usar puntas de prueba en buen estado</strong> (cables pelados = riesgo de corto).</li><li><strong>Verificar la categoría del multímetro</strong> (CAT III para instalaciones fijas, CAT IV para acometidas).</li><li><strong>Descargar capacitores grandes</strong> antes de tocarlos (pueden almacenar cargas letales).</li><li><strong>Usar EPP</strong>: gafas de seguridad, guantes dieléctricos cuando se trabaja con alta tensión.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Preciso", explicacion: "Mediciones con exactitud de milivoltios y microamperios." },
      { titulo: "No invasivo", explicacion: "Permite diagnosticar sin desoldar componentes." },
      { titulo: "Técnico", explicacion: "Requiere formación especializada en electrónica." },
      { titulo: "Versátil", explicacion: "Aplicable a PCs, servidores, redes y sistemas embebidos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Diagnóstico certero", explicacion: "Identifica la falla exacta, no solo el síntoma." },
        { titulo: "Ahorro económico", explicacion: "Reparar a nivel de componente es más barato que reemplazar placas enteras." },
        { titulo: "Profesionalismo", explicacion: "Diferencia al técnico avanzado del básico." }
      ],
      desventajas: [
        { titulo: "Costo de equipos", explicacion: "Osciloscopios y analizadores representan una inversión significativa." },
        { titulo: "Curva de aprendizaje", explicacion: "Requiere estudio y práctica para interpretar correctamente." },
        { titulo: "Riesgo", explicacion: "Mal uso puede dañar el equipo bajo prueba o al operador." }
      ]
    },
    cuadroComparativo: {
      titulo: "Instrumentos de diagnóstico electrónico",
      columnas: ["Instrumento", "Mide", "Uso típico en mantenimiento", "Nivel de complejidad"],
      filas: [
        ["Multímetro digital", "V, A, Ω, capacitancia, frecuencia", "Verificación básica de componentes", "Bajo"],
        ["Osciloscopio", "Formas de onda en el tiempo", "Análisis de señales PWM, rizado de fuentes", "Alto"],
        ["Fuente regulable", "Inyección de voltaje/corriente controlada", "Pruebas de circuitos aislados", "Medio"],
        ["Cámara térmica", "Temperatura superficial", "Detección de cortos y sobrecalentamiento", "Medio"],
        ["Analizador de espectro", "Frecuencias de radio (RF)", "Diagnóstico de interferencias WiFi/RF", "Muy alto"]
      ]
    },
    videos: [
      { titulo: "Uso avanzado del multímetro digital en reparación de PCs", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v1_1", duracion: "18:30" },
      { titulo: "Introducción al osciloscopio para técnicos de mantenimiento", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v1_2", duracion: "22:45" },
      { titulo: "Cómo usar una fuente de poder regulable para pruebas", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v1_3", duracion: "16:20" },
      { titulo: "Diagnóstico con cámara térmica en placas electrónicas", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v1_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-3ro-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-002-3ro-t2-2", modulo: "esp-002", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Fuentes de poder avanzadas y eficiencia energética",
    introduccion: "Las fuentes de poder modernas han evolucionado desde simples transformadores hasta complejos sistemas de conmutación con eficiencias superiores al 94%. Entender su arquitectura interna, certificaciones de eficiencia y protocolos de comunicación es esencial para el técnico de 3er año que trabaja con servidores, estaciones de trabajo y equipos de alto rendimiento.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una fuente 80 Plus Titanium (96% de eficiencia) en un servidor que consume 800W las 24 horas del día, ahorra aproximadamente 850 kWh al año comparada con una fuente estándar del 80%. En un centro de datos con 100 servidores, esto representa más de 85,000 kWh y miles de dólares en electricidad." },
    paraQueSirve: "• Comprender la arquitectura interna de las fuentes conmutadas modernas\n• Interpretar certificaciones de eficiencia (80 Plus, Cybenetics)\n• Diagnosticar fallas complejas en fuentes de poder\n• Seleccionar la fuente adecuada para servidores y workstations\n• Calcular el consumo energético y dimensionar UPS",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Arquitectura de una fuente conmutada (SMPS)", contenido: "<p>A diferencia de las fuentes lineales antiguas, las SMPS modernas operan a altas frecuencias (50-500 kHz):</p><ul style='padding-left:1.5rem;'><li><strong>Filtro EMI:</strong> Elimina interferencias electromagnéticas de entrada y salida.</li><li><strong>Puente rectificador:</strong> Convierte AC a DC pulsante.</li><li><strong>PFC (Power Factor Correction):</strong> Activo (99%) o pasivo (70%). Mejora la eficiencia y reduce la corriente armónica.</li><li><strong>Etapa de conmutación:</strong> Transistores MOSFET que conmutan a alta frecuencia.</li><li><strong>Transformador de alta frecuencia:</strong> Más pequeño y eficiente que los tradicionales.</li><li><strong>Etapa de salida:</strong> Rectificación síncrona con MOSFETs y filtrado LC.</li><li><strong>Controlador PWM:</strong> Regula el voltaje de salida mediante realimentación.</li></ul>" },
        { titulo: "2.2 Certificaciones de eficiencia energética", contenido: "<p>El programa 80 Plus certifica la eficiencia en diferentes cargas:</p><ul style='padding-left:1.5rem;'><li><strong>80 Plus White:</strong> 80% a 20%, 50% y 100% de carga.</li><li><strong>80 Plus Bronze:</strong> 82%/85%/82%.</li><li><strong>80 Plus Silver:</strong> 85%/88%/85%.</li><li><strong>80 Plus Gold:</strong> 87%/90%/87%.</li><li><strong>80 Plus Platinum:</strong> 90%/92%/89%.</li><li><strong>80 Plus Titanium:</strong> 92%/94%/90% (incluye 10% de carga).</li></ul><p><strong>Cybenetics</strong> es la certificación más moderna y exigente, con pruebas más rigurosas que 80 Plus.</p>" },
        { titulo: "2.3 Rieles de voltaje y distribución de potencia", contenido: "<p>Las fuentes modernas tienen múltiples rieles con diferentes capacidades:</p><ul style='padding-left:1.5rem;'><li><strong>+12V:</strong> El más crítico. Alimenta CPU, GPU, ventiladores y motores. Una fuente de calidad debe entregar el 90%+ de su potencia en este riel.</li><li><strong>+5V y +3.3V:</strong> Para circuitos lógicos, memorias y periféricos.</li><li><strong>+5VSB (Standby):</strong> Siempre activo, permite el encendido remoto y el USB charging.</li><li><strong>-12V:</strong> En desuso, solo para legacy (puertos serie antiguos).</li></ul><p><strong>Fuentes multi-rail vs. single-rail:</strong> Las multi-rail tienen protección OCP por riel (más seguro), las single-rail entregan toda la potencia en un solo riel (más flexible para GPUs potentes).</p>" },
        { titulo: "2.4 Protocolos de comunicación modernos", contenido: "<p>Las fuentes de poder enterprise se comunican con el sistema:</p><ul style='padding-left:1.5rem;'><li><strong>PMBus (Power Management Bus):</strong> Protocolo I2C que permite monitorear voltajes, corrientes, temperatura y eficiencia en tiempo real.</li><li><strong>IPMI (Intelligent Platform Management Interface):</strong> En servidores, permite control remoto de la fuente.</li><li><strong>Redundancia N+1:</strong> En servidores críticos, múltiples fuentes trabajan en paralelo; si una falla, las otras asumen la carga sin interrupción.</li></ul>" },
        { titulo: "2.5 Diagnóstico avanzado de fuentes", contenido: "<p>Pruebas que van más allá del 'paperclip test':</p><ul style='padding-left:1.5rem;'><li><strong>Prueba de carga:</strong> Usar un load tester o resistencias de potencia para verificar que la fuente mantiene los voltajes bajo carga real.</li><li><strong>Medición de ripple:</strong> Con osciloscopio, verificar que el ruido en los rieles sea menor a 120mV (estándar ATX).</li><li><strong>Prueba de hold-up time:</strong> Tiempo que la fuente mantiene la salida tras un corte de energía (mínimo 16ms según ATX).</li><li><strong>Análisis de capacitores:</strong> Con multímetro en modo capacitancia, verificar que no estén degradados.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Eficiente", explicacion: "Las fuentes modernas superan el 90% de eficiencia." },
      { titulo: "Inteligente", explicacion: "Comunicación digital con el sistema (PMBus, IPMI)." },
      { titulo: "Modular", explicacion: "Permite personalizar el cableado según necesidad." },
      { titulo: "Protegida", explicacion: "Múltiples protecciones electrónicas (OVP, UVP, OCP, OTP, SCP)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro energético", explicacion: "Menos calor desperdiciado y menor factura eléctrica." },
        { titulo: "Confiabilidad", explicacion: "Componentes de mayor calidad y protecciones avanzadas." },
        { titulo: "Monitoreo", explicacion: "Diagnóstico remoto y preventivo en servidores." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Las fuentes Titanium y Platinum son significativamente más caras." },
        { titulo: "Complejidad", explicacion: "El diagnóstico avanzado requiere instrumentación especializada." },
        { titulo: "Reparabilidad", explicacion: "Muchas fuentes modernas son selladas y no reparables por el usuario." }
      ]
    },
    cuadroComparativo: {
      titulo: "Niveles de certificación 80 Plus",
      columnas: ["Certificación", "Eficiencia al 20%", "Eficiencia al 50%", "Eficiencia al 100%", "Uso recomendado"],
      filas: [
        ["White", "80%", "80%", "80%", "Oficina básica"],
        ["Bronze", "82%", "85%", "82%", "Gaming入门级"],
        ["Gold", "87%", "90%", "87%", "Workstations, gaming alto"],
        ["Platinum", "90%", "92%", "89%", "Servidores, estaciones profesionales"],
        ["Titanium", "92%", "94%", "90%", "Centros de datos, misión crítica"]
      ]
    },
    videos: [
      { titulo: "Arquitectura interna de una fuente conmutada moderna", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v2_1", duracion: "20:30" },
      { titulo: "Certificaciones 80 Plus y Cybenetics explicadas", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v2_2", duracion: "16:45" },
      { titulo: "Cómo medir ripple y ruido en una fuente con osciloscopio", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v2_3", duracion: "18:20" },
      { titulo: "Fuentes redundantes en servidores: configuración y mantenimiento", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v2_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-3ro-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-002-3ro-t1-3", modulo: "esp-002", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Sistemas de refrigeración avanzada para alto rendimiento",
    introduccion: "Con CPUs que superan los 300W TDP y GPUs de más de 600W, la refrigeración convencional ya no es suficiente. Los técnicos de 3er año deben dominar sistemas de refrigeración líquida custom, por inmersión y criogénica, así como el mantenimiento de sistemas AIO de última generación y la gestión térmica en centros de datos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Microsoft ha experimentado con servidores sumergidos en líquido dieléctrico (proyecto Natick y Phase-change cooling). Los resultados muestran una reducción del 40% en consumo energético de refrigeración y una vida útil 8 veces mayor para los componentes, al eliminar vibraciones y fluctuaciones térmicas." },
    paraQueSirve: "• Instalar y mantener sistemas de refrigeración líquida custom y AIO\n• Comprender la refrigeración por inmersión para centros de datos\n• Dimensionar sistemas de refrigeración según la carga térmica\n• Diagnosticar fallas en bombas, radiadores y sistemas de flujo\n• Gestionar la refrigeración en racks de servidores",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Refrigeración líquida AIO (All-In-One) avanzada", contenido: "<p>Los AIO modernos han evolucionado significativamente:</p><ul style='padding-left:1.5rem;'><li><strong>Configuraciones:</strong> 120mm, 240mm, 280mm, 360mm y hasta 420mm de radiador.</li><li><strong>Bombas de última generación:</strong> Hasta 3000 RPM con rodamientos cerámicos para mayor durabilidad (50,000+ horas MTBF).</li><li><strong>Líquidos especializados:</strong> Con inhibidores de corrosión y biocidas. Algunos con nanopartículas para mayor conductividad térmica.</li><li><strong>Pantallas LCD en la bomba:</strong> Monitoreo de temperaturas en tiempo real.</li><li><strong>Mantenimiento:</strong> Aunque son 'sellados', requieren limpieza del radiador cada 6-12 meses y verificación de la bomba.</li></ul>" },
        { titulo: "3.2 Refrigeración líquida custom (loop personalizado)", contenido: "<p>Para entusiastas y workstations de alto rendimiento:</p><ul style='padding-left:1.5rem;'><li><strong>Componentes:</strong> Bloque de CPU/GPU, radiador, bomba, depósito, tuberías (rígidas o flexibles), fittings, líquido refrigerante.</li><li><strong>Líquidos:</strong> Destilado con aditivos, o líquidos pre-mezclados de marcas como EK-CryoFuel, Corsair XL5.</li><li><strong>Mantenimiento:</strong> Drenado y reemplazo del líquido cada 12-24 meses. Limpieza del loop con biocidas. Verificación de fugas con pruebas de presión.</li><li><strong>Riesgos:</strong> Fugas pueden destruir componentes de miles de dólares. Requiere experiencia y pruebas exhaustivas.</li></ul>" },
        { titulo: "3.3 Refrigeración por inmersión", contenido: "<p>Tecnología emergente para centros de datos y overclocking extremo:</p><ul style='padding-left:1.5rem;'><li><strong>Monofásica:</strong> El hardware se sumerge en líquido dieléctrico (ej. 3M Novec, Mineral Oil) que no hierve. El líquido absorbe calor y se refrigera externamente.</li><li><strong>Bifásica:</strong> El líquido hierve a baja temperatura (50-60°C), el vapor se condensa en un intercambiador y vuelve al tanque. Extremadamente eficiente.</li><li><strong>Ventajas:</strong> Eliminación total de ventiladores, temperaturas ultra-estables, mayor vida útil de componentes.</li><li><strong>Desventajas:</strong> Costo elevado del líquido, mantenimiento especializado, peso significativo.</li></ul>" },
        { titulo: "3.4 Refrigeración criogénica y con LN2", content: "<p>Para overclocking extremo y aplicaciones científicas:</p><ul style='padding-left:1.5rem;'><li><strong>Nitrógeno líquido (LN2):</strong> -196°C. Usado en competencias de overclocking. Requiere maceta criogénica y protección contra condensación.</li><li><strong>Refrigeradores termoeléctricos (TEC/Peltier):</strong> Efecto Peltier para enfriar por debajo de la temperatura ambiente. Riesgo de condensación si no se aísla correctamente.</li><li><strong>Aplicaciones reales:</strong> Servidores de trading de alta frecuencia, supercomputación, laboratorios de investigación.</li></ul>" },
        { titulo: "3.5 Gestión térmica en centros de datos", contenido: "<p>A escala empresarial, la refrigeración es una disciplina de ingeniería:</p><ul style='padding-left:1.5rem;'><li><strong>Pasillos fríos y calientes:</strong> Diseño que separa el aire de entrada (frente de racks) del aire de salida (parte trasera).</li><li><strong>CRAC/CRAH:</strong> Unidades de aire acondicionado de precisión para centros de datos.</li><li><strong>Free cooling:</strong> Uso de aire exterior cuando la temperatura lo permite, ahorrando energía.</li><li><strong>PUE (Power Usage Effectiveness):</strong> Métrica clave. PUE = Energía total / Energía de TI. Un PUE de 1.2 es excelente; 1.0 es el ideal teórico.</li><li><strong>Monitoreo:</strong> Sensores de temperatura y humedad en cada rack, integrados con sistemas BMS (Building Management System).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Especializada", explicacion: "Cada sistema requiere conocimientos específicos." },
      { titulo: "Eficiente", explicacion: "Capaz de disipar cientos de vatios de TDP." },
      { titulo: "Escalable", explicacion: "Desde un CPU hasta un centro de datos completo." },
      { titulo: "Crítica", explicacion: "Una falla térmica puede destruir equipos de alto valor." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rendimiento", explicacion: "Permite que los componentes operen a máxima capacidad sin throttling." },
        { titulo: "Silencio", explicacion: "Los sistemas líquidos bien diseñados son más silenciosos que los de aire." },
        { titulo: "Longevidad", explicacion: "Temperaturas estables prolongan la vida útil de los semiconductores." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Los sistemas avanzados son significativamente más caros." },
        { titulo: "Complejidad", explicacion: "Requieren mantenimiento especializado y periódico." },
        { titulo: "Riesgo de fuga", explicacion: "En sistemas líquidos, una fuga puede ser catastrófica." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de refrigeración avanzada",
      columnas: ["Tipo", "Capacidad de disipación", "Complejidad", "Costo", "Uso típico"],
      filas: [
        ["AIO 360mm", "Hasta 350W TDP", "Baja", "Medio ($150-300)", "Workstations, gaming alto"],
        ["Custom loop", "Hasta 600W+ TDP", "Alta", "Alto ($500-2000)", "Entusiastas, overclocking"],
        ["Inmersión monofásica", "Ilimitada (por diseño)", "Muy alta", "Muy alto", "Centros de datos, mining"],
        ["LN2 (criogénica)", "Miles de vatios", "Extrema", "Variable", "Overclocking extremo, labs"],
        ["CRAC/CRAH (Data Center)", "Cientos de kW por unidad", "Ingenieril", "Empresarial", "Salas de servidores"]
      ]
    },
    videos: [
      { titulo: "Mantenimiento de sistemas AIO de última generación", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v3_1", duracion: "16:30" },
      { titulo: "Construcción y mantenimiento de un custom loop", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v3_2", duracion: "24:45" },
      { titulo: "Refrigeración por inmersión: el futuro de los data centers", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v3_3", duracion: "18:20" },
      { titulo: "Gestión térmica en centros de datos: PUE y free cooling", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v3_4", duracion: "20:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-3ro-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-002-3ro-t1-4", modulo: "esp-002", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Instalación de hardware especializado: RAID, HBA y tarjetas de expansión",
    introduccion: "Más allá de la PC convencional, el técnico de 3er año debe dominar la instalación de hardware especializado: controladoras RAID, tarjetas HBA para almacenamiento, tarjetas de red de 10/25/40/100 GbE, tarjetas de captura, GPUs para cómputo (CUDA, AI) y hardware para virtualización. Este conocimiento es esencial para trabajar en servidores, workstations profesionales y centros de datos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una controladora RAID hardware de nivel enterprise (como las Broadcom MegaRAID 9560) puede manejar hasta 240 dispositivos de almacenamiento simultáneamente, con caché de 8GB y protección contra fallos de energía mediante supercondensadores. Su costo supera los $1,500 USD, pero protege datos valorados en millones." },
    paraQueSirve: "• Instalar y configurar controladoras RAID hardware y software\n• Implementar tarjetas HBA para conectividad SAN/NAS\n• Instalar tarjetas de red de alta velocidad (10GbE+)\n• Configurar GPUs para cómputo (AI, renderizado, virtualización)\n• Diagnosticar fallas en hardware especializado",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Controladoras RAID: hardware vs. software", contenido: "<p>El RAID (Redundant Array of Independent Disks) protege datos y mejora rendimiento:</p><ul style='padding-left:1.5rem;'><li><strong>RAID por hardware:</strong> Controladora dedicada con procesador y caché propia. No consume recursos del CPU. Ideal para servidores. Ejemplos: Broadcom MegaRAID, Microsemi Adaptec.</li><li><strong>RAID por software (falso RAID o fake RAID):</strong> Implementado en el chipset de la placa madre. Usa CPU del sistema. Limitado pero económico.</li><li><strong>RAID por software nativo del SO:</strong> Windows Storage Spaces, Linux mdadm, ZFS. Flexible y moderno.</li><li><strong>Niveles comunes:</strong> RAID 0 (striping), RAID 1 (mirroring), RAID 5 (paridad distribuida), RAID 6 (doble paridad), RAID 10 (1+0), RAID 50, RAID 60.</li></ul>" },
        { titulo: "4.2 Tarjetas HBA (Host Bus Adapter)", contenido: "<p>Conectan servidores a almacenamiento externo (SAN/NAS):</p><ul style='padding-left:1.5rem;'><li><strong>Fibre Channel HBA:</strong> Para SANs empresariales. Velocidades de 8/16/32/64 Gbps. Usan cables de fibra óptica.</li><li><strong>SAS HBA:</strong> Para conectar múltiples discos SAS/SATA vía expansores. Común en servidores de almacenamiento.</li><li><strong>iSCSI HBA (TOE):</strong> Descarga el procesamiento iSCSI del CPU. Para SANs sobre Ethernet.</li><li><strong>Modo IT vs IR:</strong> IT (Initiator Target) pasa los discos directamente al SO (ideal para ZFS/Software RAID). IR (Integrated RAID) hace RAID hardware.</li></ul>" },
        { titulo: "4.3 Tarjetas de red de alta velocidad", contenido: "<p>Más allá del Gigabit Ethernet estándar:</p><ul style='padding-left:1.5rem;'><li><strong>10GbE (10 Gigabit Ethernet):</strong> Estándar actual en servidores. Conectores SFP+ (fibra) o RJ45 (cobre Cat6a).</li><li><strong>25/40/100GbE:</strong> Para centros de datos y clustering. Usan QSFP28 y fibra óptica.</li><li><strong>InfiniBand:</strong> Para HPC (High Performance Computing) y AI. Latencia ultra-baja (HDR 200Gbps, NDR 400Gbps).</li><li><strong>SR-IOV:</strong> Permite que una tarjeta física se presente como múltiples interfaces virtuales para VMs.</li></ul>" },
        { titulo: "4.4 GPUs para cómputo y virtualización", contenido: "<p>Las GPUs modernas van más allá de los gráficos:</p><ul style='padding-left:1.5rem;'><li><strong>NVIDIA GRID/vGPU:</strong> Virtualización de GPUs para VDI (Virtual Desktop Infrastructure).</li><li><strong>NVIDIA CUDA/Tensor:</strong> Para AI, machine learning y renderizado.</li><li><strong>AMD Instinct / Intel Data Center GPU:</strong> Competencia en el espacio de data center.</li><li><strong>Requisitos:</strong> Alimentación dedicada (conectores PCIe 5.0 de 600W), refrigeración adecuada, espacio físico (algunas ocupan 4 slots).</li></ul>" },
        { titulo: "4.5 Instalación física y mejores prácticas", contenido: "<p>Protocolos para instalar hardware especializado:</p><ul style='padding-left:1.5rem;'><li><strong>Compatibilidad:</strong> Verificar QVL (Qualified Vendor List) de la placa madre y el sistema operativo.</li><li><strong>Alimentación:</strong> Asegurar que la fuente tenga conectores y potencia suficientes.</li><li><strong>Refrigeración:</strong> Hardware especializado genera más calor; verificar flujo de aire.</li><li><strong>Firmware:</strong> Actualizar firmware de la controladora antes de configurar.</li><li><strong>Documentación:</strong> Registrar números de serie, versiones de firmware y configuración para soporte futuro.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Especializado", explicacion: "Hardware diseñado para cargas de trabajo específicas." },
      { titulo: "Crítico", explicacion: "Usado en servidores y sistemas de misión crítica." },
      { titulo: "Costoso", explicacion: "Inversión significativa que requiere justificación técnica." },
      { titulo: "Complejo", explicacion: "Configuración y mantenimiento requieren conocimiento avanzado." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rendimiento", explicacion: "Capacidad muy superior al hardware estándar." },
        { titulo: "Confiabilidad", explicacion: "Diseñado para operación 24/7/365." },
        { titulo: "Escalabilidad", explicacion: "Permite crecer sin reemplazar toda la infraestructura." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Inversión inicial muy elevada." },
        { titulo: "Consumo energético", explicacion: "Hardware especializado consume más electricidad." },
        { titulo: "Calor", explicacion: "Requiere sistemas de refrigeración robustos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de hardware especializado de almacenamiento",
      columnas: ["Tipo", "Velocidad", "Uso principal", "Costo relativo"],
      filas: [
        ["RAID por software (mdadm/ZFS)", "Depende del CPU", "Servidores pequeños, NAS", "Bajo"],
        ["RAID hardware básico", "Dedicada", "Servidores PYME", "Medio"],
        ["RAID hardware enterprise", "Alta (con caché)", "Servidores críticos, SAN", "Alto"],
        ["HBA SAS", "12 Gbps por puerto", "Conectividad a discos SAS", "Medio-Alto"],
        ["Fibre Channel HBA", "32-64 Gbps", "SANs empresariales", "Muy alto"]
      ]
    },
    videos: [
      { titulo: "Instalación y configuración de controladora RAID hardware", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v4_1", duracion: "22:30" },
      { titulo: "Diferencias entre HBA y RAID: cuándo usar cada una", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v4_2", duracion: "16:45" },
      { titulo: "Instalación de tarjetas de red 10GbE en servidores", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v4_3", duracion: "18:20" },
      { titulo: "GPUs para cómputo: instalación y configuración en workstations", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v4_4", duracion: "20:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-3ro-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-002-3ro-t1-5", modulo: "esp-002", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Diagnóstico de placas madre a nivel de componente",
    introduccion: "El nivel más avanzado del mantenimiento de hardware es el diagnóstico y reparación de placas madre a nivel de componente electrónico. Identificar MOSFETs en corto, capacitores degradados, resistencias abiertas y chips dañados requiere conocimiento de electrónica, instrumentación adecuada y metodología de troubleshooting.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una placa madre moderna de gama alta tiene más de 2000 componentes electrónicos individuales, incluyendo cientos de capacitores MLCC (Multi-Layer Ceramic Capacitors) del tamaño de un grano de arena. Un solo capacitor en corto puede impedir que toda la placa encienda." },
    paraQueSirve: "• Identificar componentes electrónicos en placas madre\n• Diagnosticar fallas a nivel de componente con instrumentación\n• Realizar reparaciones básicas (reemplazo de capacitores, MOSFETs)\n• Comprender las etapas de poder de una placa madre\n• Decidir cuándo reparar y cuándo reemplazar una placa",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Componentes electrónicos en placas madre", contenido: "<p>Los componentes más comunes y sus funciones:</p><ul style='padding-left:1.5rem;'><li><strong>Capacitores electrolíticos:</strong> Filtran voltaje. Fallan hinchándose o secándose. Síntomas: inestabilidad, no arranque.</li><li><strong>Capacitores MLCC (cerámicos):</strong> Pequeños, sin polaridad. Fallan en corto (difícil de detectar visualmente).</li><li><strong>MOSFETs:</strong> Transistores de conmutación en los VRM. Controlan el voltaje al CPU. Fallan en corto o abierto.</li><li><strong>Bobinas (inductores):</strong> Almacenan energía en los VRM. Rara vez fallan, pero pueden saturarse.</li><li><strong>Resistencias SMD:</strong> Limitan corriente, dividen voltaje. Fallan abiertas o cambian de valor.</li><li><strong>Diodos y diodos Schottky:</strong> Protección contra polaridad inversa, rectificación.</li><li><strong>Chips IC:</strong> Controladores PWM, Super I/O, chips de red, audio, etc.</li></ul>" },
        { titulo: "5.2 Etapas de poder de una placa madre", contenido: "<p>El flujo de energía desde que se conecta hasta que arranca:</p><ol style='padding-left:1.5rem;'><li><strong>Standby (5VSB):</strong> Siempre presente cuando la fuente está conectada. Alimenta el chip Super I/O y el circuito de encendido.</li><li><strong>Señal PS_ON:</strong> Cuando se presiona el botón de poder, el Super I/O envía esta señal a la fuente para que active todos los rieles.</li><li><strong>Power Good (PWR_OK):</strong> La fuente confirma que todos los voltajes son estables.</li><li><strong>VRM del CPU:</strong> Convierte 12V en el voltaje específico que necesita el CPU (0.8-1.4V típicamente).</li><li><strong>VRM de RAM:</strong> Genera 1.2V (DDR4) o 1.1V (DDR5) para las memorias.</li><li><strong>Chipset y PCH:</strong> Recibe sus voltajes específicos (1.05V, 1.5V, etc.).</li><li><strong>BIOS/UEFI:</strong> Se alimenta y comienza el POST.</li></ol>" },
        { titulo: "5.3 Metodología de diagnóstico con multímetro", contenido: "<p>Procedimiento sistemático para encontrar fallas:</p><ol style='padding-left:1.5rem;'><li><strong>Inspección visual:</strong> Buscar capacitores hinchados, quemaduras, soldaduras frías, corrosión.</li><li><strong>Prueba de cortos en rieles principales:</strong> Con multímetro en modo diodo, medir entre cada riel de voltaje (12V, 5V, 3.3V, VCCIN, VCCSA, etc.) y tierra. Valores muy bajos (cercanos a 0) indican corto.</li><li><strong>Inyección de voltaje:</strong> Usar fuente regulable para inyectar voltaje en el riel en corto y detectar qué componente se calienta (con cámara térmica o alcohol isopropílico evaporándose).</li><li><strong>Verificación de MOSFETs:</strong> Medir continuidad entre Drain-Source y Gate-Source. Un MOSFET sano no debe tener continuidad en ninguna dirección (con el multímetro en modo diodo).</li><li><strong>Señales de control:</strong> Verificar con osciloscopio las señales PWM que controlan los MOSFETs.</li></ol>" },
        { titulo: "5.4 Reparaciones básicas a nivel de componente", contenido: "<p>Lo que un técnico avanzado puede reparar:</p><ul style='padding-left:1.5rem;'><li><strong>Reemplazo de capacitores electrolíticos:</strong> Con estación de soldadura y conocimiento de polaridad.</li><li><strong>Reemplazo de MOSFETs:</strong> Requiere estación de aire caliente y plantilla de soldadura.</li><li><strong>Reballing de chips BGA:</strong> Técnica avanzada para chips con soldadura por bolas (GPU, PCH). Requiere equipo especializado.</li><li><strong>Reparación de pistas:</strong> Con microscopio, cable esmaltado y flux.</li><li><strong>Límite ético:</strong> Si la reparación requiere reballing de PCH o GPU, evaluar costo-beneficio vs. reemplazo de placa.</li></ul>" },
        { titulo: "5.5 Herramientas especializadas para diagnóstico de placas", contenido: "<p>Equipo del técnico avanzado:</p><ul style='padding-left:1.5rem;'><li><strong>Multímetro de alta precisión:</strong> Con modo de diodo, capacitancia y frecuencia.</li><li><strong>Osciloscopio digital:</strong> Mínimo 100 MHz de ancho de banda para señales de PC.</li><li><strong>Fuente de poder regulable:</strong> 0-30V, 0-5A, con protección de corriente.</li><li><strong>Cámara térmica:</strong> Para detectar componentes en corto (Flir, Seek Thermal).</li><li><strong>Microscopio trinocular:</strong> Para inspección y soldadura de componentes SMD.</li><li><strong>Estación de soldadura y aire caliente:</strong> Para reemplazo de componentes.</li><li><strong>Programador de BIOS:</strong> CH341a, SVOD4, para reprogramar chips BIOS corruptos.</li><li><strong>Boardview y schematics:</strong> Software para ver el diagrama esquemático y la ubicación de componentes (ej. OpenBoardView, FlexBV).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Avanzado", explicacion: "Requiere conocimientos de electrónica y práctica." },
      { titulo: "Metódico", explicacion: "Sigue un proceso sistemático de diagnóstico." },
      { titulo: "Preciso", explicacion: "Mediciones exactas con instrumentación calibrada." },
      { titulo: "Económico", explicacion: "Reparar un componente cuesta fracción de una placa nueva." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro", explicacion: "Reparar es más barato que reemplazar." },
        { titulo: "Sostenibilidad", explicacion: "Reduce residuos electrónicos (RAEE)." },
        { titulo: "Disponibilidad", explicacion: "Permite reparar placas obsoletas sin repuestos." }
      ],
      desventajas: [
        { titulo: "Riesgo", explicacion: "Una reparación mal hecha puede dañar más componentes." },
        { titulo: "Tiempo", explicacion: "El diagnóstico avanzado puede llevar horas." },
        { titulo: "Equipamiento", explicacion: "Requiere inversión en herramientas especializadas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Niveles de reparación de placas madre",
      columnas: ["Nivel", "Habilidades requeridas", "Herramientas", "Ejemplo de reparación"],
      filas: [
        ["Básico", "Identificación de componentes", "Destornilladores, multímetro", "Reemplazo de batería CMOS"],
        ["Intermedio", "Soldadura básica, diagnóstico", "Estación de soldadura, multímetro avanzado", "Reemplazo de capacitores, MOSFETs"],
        ["Avanzado", "Electrónica, schematics", "Osciloscopio, fuente regulable, cámara térmica", "Diagnóstico de cortos, reparación de VRM"],
        ["Experto", "Microsoldadura, reballing", "Microscopio, estación BGA, programador BIOS", "Reballing de GPU/PCH, reprogramación de BIOS"]
      ]
    },
    videos: [
      { titulo: "Diagnóstico de placas madre con multímetro: guía completa", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v5_1", duracion: "26:30" },
      { titulo: "Cómo encontrar un corto en una placa madre con inyección de voltaje", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v5_2", duracion: "22:45" },
      { titulo: "Reemplazo de MOSFETs en VRM con estación de aire caliente", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v5_3", duracion: "18:20" },
      { titulo: "Uso de boardview y schematics para diagnóstico", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v5_4", duracion: "20:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-3ro-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-002-3ro-t1-6", modulo: "esp-002", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Sistemas UPS y protección eléctrica empresarial",
    introduccion: "En entornos empresariales y centros de datos, la energía eléctrica debe ser continua, limpia y protegida. Los sistemas UPS (Uninterruptible Power Supply) de nivel enterprise, junto con reguladores, transformadores de aislamiento y sistemas de puesta a tierra, forman la primera línea de defensa contra fallos eléctricos que podrían destruir equipos costosos o causar pérdida de datos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un centro de datos Tier IV (el más alto nivel de la Uptime Institute) requiere 99.995% de disponibilidad, lo que significa menos de 26 minutos de inactividad al AÑO. Esto se logra con sistemas UPS redundantes (2N), generadores diésel con autonomía de 72 horas, y múltiples acometidas eléctricas independientes." },
    paraQueSirve: "• Dimensionar e instalar sistemas UPS para diferentes escenarios\n• Comprender las topologías UPS (Standby, Line-Interactive, Double Conversion)\n• Configurar sistemas de puesta a tierra correctos\n• Implementar protección contra sobretensiones y transitorios\n• Calcular autonomía y dimensionar bancos de baterías",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Topologías de UPS", contenido: "<p>Tres arquitecturas principales según el nivel de protección:</p><ul style='padding-left:1.5rem;'><li><strong>Standby (Offline):</strong> El más básico. Solo actúa cuando falla la energía. Tiempo de transferencia: 4-10ms. Para PCs domésticas.</li><li><strong>Line-Interactive:</strong> Incluye regulador de voltaje (AVR) que corrige sobretensiones y subtensiones sin usar batería. Tiempo de transferencia: 2-4ms. Para servidores pequeños y workstations.</li><li><strong>Double Conversion (Online):</strong> Convierte AC a DC y luego DC a AC continuamente. Aislamiento total de la red eléctrica. Tiempo de transferencia: 0ms. Para centros de datos y equipos críticos.</li></ul>" },
        { titulo: "6.2 Dimensionamiento de un UPS", contenido: "<p>Cálculo correcto de la capacidad necesaria:</p><ol style='padding-left:1.5rem;'><li><strong>Sumar el consumo:</strong> En Watts (W) o VA (Volt-Amperes). Factor de potencia típico: 0.6-0.9.</li><li><strong>Aplicar margen:</strong> Agregar 20-30% para crecimiento futuro.</li><li><strong>Calcular autonomía:</strong> Según el tiempo necesario para apagado seguro o hasta que arranque el generador.</li><li><strong>Fórmula básica:</strong> Autonomía (min) = (Capacidad batería en Wh × eficiencia) / Carga en W × 60</li></ol><p><strong>Ejemplo:</strong> Servidor de 500W con UPS de 1500VA (factor de potencia 0.9 = 1350W). Baterías de 9Ah × 4 × 12V = 432Wh. Autonomía ≈ (432 × 0.85) / 500 × 60 ≈ 44 minutos.</p>" },
        { titulo: "6.3 Bancos de baterías y mantenimiento", contenido: "<p>Las baterías son el componente crítico del UPS:</p><ul style='padding-left:1.5rem;'><li><strong>Tipos:</strong> VRLA (Valve Regulated Lead Acid, las más comunes), Litio-ion (más caras, mayor vida), Ni-Cd (uso industrial).</li><li><strong>Vida útil:</strong> VRLA: 3-5 años. Litio: 10-15 años. Depende de temperatura (cada 10°C sobre 25°C reduce vida a la mitad).</li><li><strong>Mantenimiento:</strong> Pruebas de descarga trimestrales, limpieza de terminales, verificación de voltaje por celda, control de temperatura del cuarto de baterías.</li><li><strong>Reemplazo:</strong> Nunca mezclar baterías nuevas con viejas. Reemplazar el banco completo.</li></ul>" },
        { titulo: "6.4 Puesta a tierra y protección contra transitorios", contenido: "<p>La base de la seguridad eléctrica:</p><ul style='padding-left:1.5rem;'><li><strong>Puesta a tierra física:</strong> Resistencia menor a 5 ohmios (ideal < 1 ohmio). Varilla copperweld de 2.4m, caja de registro, conexión a barra de cobre.</li><li><strong>SPD (Surge Protection Device):</strong> Protectores contra sobretensiones en el tablero principal y en puntos de uso.</li><li><strong>Transformador de aislamiento:</strong> Aísla la carga de la red eléctrica, elimina ruido y modos comunes.</li><li><strong>Filtros de línea:</strong> Eliminan interferencias de alta frecuencia.</li><li><strong>Verificación:</strong> Medir con telurímetro la resistencia de tierra. Inspección visual de conexiones.</li></ul>" },
        { titulo: "6.5 UPS en centros de datos: redundancia y gestión", contenido: "<p>Configuraciones enterprise:</p><ul style='padding-left:1.5rem;'><li><strong>N+1:</strong> Un UPS de respaldo por cada N en operación. Si uno falla, los otros asumen la carga.</li><li><strong>2N:</strong> Dos sistemas UPS completamente independientes alimentando cada rack. Máxima redundancia.</li><li><strong>Bus Tie:</strong> Interconexión de buses de UPS para compartir carga.</li><li><strong>Gestión SNMP:</strong> Los UPS enterprise tienen tarjeta de red para monitoreo remoto, apagado graceful de servidores, y alertas.</li><li><strong>Integración con generadores:</strong> El UPS cubre los 10-30 segundos hasta que el generador diésel arranca y estabiliza.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Crítico", explicacion: "Protege inversiones de miles o millones de dólares." },
      { titulo: "Continuo", explicacion: "Requiere mantenimiento y monitoreo permanente." },
      { titulo: "Redundante", explicacion: "En enterprise, nunca hay un solo punto de fallo." },
      { titulo: "Regulado", explicacion: "Sujeto a normativas eléctricas y de seguridad." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección de datos", explicacion: "Evita pérdida de información por cortes de energía." },
        { titulo: "Continuidad operativa", explicacion: "Mantiene servicios críticos funcionando." },
        { titulo: "Calidad de energía", explicacion: "Filtra ruido, transitorios y variaciones de voltaje." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Los sistemas enterprise son muy costosos." },
        { titulo: "Mantenimiento", explicacion: "Requiere personal especializado y repuestos." },
        { titulo: "Espacio", explicacion: "Los bancos de baterías ocupan espacio significativo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Topologías de UPS",
      columnas: ["Topología", "Tiempo de transferencia", "Protección", "Eficiencia", "Uso típico", "Costo"],
      filas: [
        ["Standby (Offline)", "4-10 ms", "Básica", "Alta (>95%)", "PCs domésticas", "Bajo"],
        ["Line-Interactive", "2-4 ms", "Media (con AVR)", "Alta (90-95%)", "Servidores pequeños", "Medio"],
        ["Double Conversion", "0 ms", "Total", "Media (85-92%)", "Centros de datos", "Alto"]
      ]
    },
    videos: [
      { titulo: "Dimensionamiento correcto de un UPS empresarial", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v6_1", duracion: "18:30" },
      { titulo: "Mantenimiento de bancos de baterías VRLA", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v6_2", duracion: "16:45" },
      { titulo: "Puesta a tierra: medición con telurímetro", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v6_3", duracion: "20:20" },
      { titulo: "Arquitecturas de UPS en centros de datos (N+1, 2N)", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v6_4", duracion: "22:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-3ro-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-002-3ro-t1-7", modulo: "esp-002", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Cableado estructurado para centros de datos y certificación",
    introduccion: "El cableado estructurado en centros de datos y empresas va mucho más allá de ponchar un cable RJ45. Implica diseño certificado, estándares TIA/EIA-568 e ISO/IEC 11801, pruebas con certificadores profesionales, y documentación rigurosa. Un cable mal certificado puede causar fallas intermitentes que tardan días en diagnosticarse.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un cable Cat6 certificado correctamente puede soportar 10 Gbps hasta 55 metros, y 1 Gbps hasta 100 metros. Sin embargo, si el cable se dobla con un radio menor a 4 veces su diámetro, o se poncha con más de 13mm de destrenzado, pierde la certificación y puede fallar intermitentemente." },
    paraQueSirve: "• Diseñar infraestructura de cableado según estándares internacionales\n• Utilizar certificadores profesionales (Fluke, NetScout)\n• Interpretar resultados de certificación y diagnosticar fallas\n• Implementar racks, patch panels y organización de cableado\n• Documentar la infraestructura de red profesionalmente",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Estándares de cableado estructurado", contenido: "<p>Los estándares que rigen el cableado profesional:</p><ul style='padding-left:1.5rem;'><li><strong>TIA/EIA-568:</strong> Estándar estadounidense. Define categorías (Cat5e, Cat6, Cat6A, Cat8), distancias máximas (100m), y esquemas de ponchado (T568A/B).</li><li><strong>ISO/IEC 11801:</strong> Estándar internacional. Similar a TIA pero con algunas diferencias en nomenclatura (Class D, E, EA, etc.).</li><li><strong>BICSI:</strong> Manual de mejores prácticas para diseño e instalación.</li><li><strong>Componentes del sistema:</strong> Cableado horizontal (de la toma al patch panel), cableado vertical (backbone entre pisos), área de trabajo (tomas y patch cords), cuarto de telecomunicaciones (racks y patch panels).</li></ul>" },
        { titulo: "7.2 Categorías de cable y sus capacidades", contenido: "<p>Evolución y especificaciones:</p><ul style='padding-left:1.5rem;'><li><strong>Cat5e:</strong> 1 Gbps a 100m. Aún válido para redes básicas.</li><li><strong>Cat6:</strong> 1 Gbps a 100m, 10 Gbps a 55m. Separador interno (cruceta) para reducir diafonía.</li><li><strong>Cat6A:</strong> 10 Gbps a 100m. Blindaje mejorado (U/FTP, F/UTP). Estándar actual para nuevas instalaciones.</li><li><strong>Cat7/Cat7A:</strong> 10/40 Gbps. Blindaje individual por par (S/FTP). Conector GG45 o TERA (no compatible con RJ45).</li><li><strong>Cat8:</strong> 25/40 Gbps a 30m. Para data centers y conexiones servidor-switch.</li></ul>" },
        { titulo: "7.3 Certificación de cableado con equipos profesionales", contenido: "<p>Los certificadores (Fluke DSX, NetScout LinkRunner) realizan pruebas exhaustivas:</p><ul style='padding-left:1.5rem;'><li><strong>Wiremap:</strong> Verifica que los 8 hilos estén conectados correctamente y en el orden correcto.</li><li><strong>Longitud:</strong> Mide la longitud eléctrica del enlace (no debe exceder 100m).</li><li><strong>Atenuación (Insertion Loss):</strong> Pérdida de señal a lo largo del cable. Debe estar dentro de límites.</li><li><strong>NEXT (Near-End Crosstalk):</strong> Interferencia entre pares en el extremo cercano.</li><li><strong>PS-NEXT:</strong> NEXT de potencia (suma de todas las interferencias).</li><li><strong>Return Loss:</strong> Señal reflejada por impendancias mal adaptadas.</li><li><strong>Delay Skew:</strong> Diferencia de tiempo entre el par más rápido y el más lento.</li></ul><p><strong>Resultado:</strong> PASS o FAIL. Si falla, el certificador indica qué parámetro y en qué frecuencia.</p>" },
        { titulo: "7.4 Organización de racks y patch panels", contenido: "<p>Mejores prácticas para un rack profesional:</p><ul style='padding-left:1.5rem;'><li><strong>Unidades (U):</strong> 1U = 1.75 pulgadas (44.45mm). Racks típicos: 42U, 24U, 12U.</li><li><strong>Distribución:</strong> Switches en la parte superior, patch panels en el medio, servidores en la parte inferior (por peso).</li><li><strong>Gestión de cables:</strong> Canales horizontales y verticales. Patch cords de longitud adecuada (0.5m, 1m, 2m, 3m).</li><li><strong>Etiquetado:</strong> Cada cable, puerto y dispositivo debe estar etiquetado según estándar TIA-606.</li><li><strong>Flujo de aire:</strong> Paneles ciegos en espacios vacíos. Separación de cables de poder y datos.</li></ul>" },
        { titulo: "7.5 Documentación profesional del cableado", contenido: "<p>La documentación es tan importante como la instalación:</p><ul style='padding-left:1.5rem;'><li><strong>Planos As-Built:</strong> Diagramas actualizados de la instalación real (no solo el diseño).</li><li><strong>Matriz de conectividad:</strong> Tabla que relaciona cada toma de usuario con su puerto en el patch panel y switch.</li><li><strong>Resultados de certificación:</strong> PDF de cada enlace certificado, archivado por edificio/piso.</li><li><strong>Inventario:</strong> Lista de equipos, modelos, números de serie, ubicaciones.</li><li><strong>Software especializado:</strong> NetBox, Device42, o soluciones BIM para data centers.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estandarizado", explicacion: "Sigue normas internacionales estrictas." },
      { titulo: "Certificable", explicacion: "Cada enlace se prueba y documenta." },
      { titulo: "Escalable", explicacion: "Diseñado para crecer con la organización." },
      { titulo: "Documentado", explicacion: "Trazabilidad completa de cada conexión." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confiabilidad", explicacion: "Cable certificado = enlace que no fallará inesperadamente." },
        { titulo: "Rendimiento", explicacion: "Soporta las velocidades actuales y futuras." },
        { titulo: "Mantenibilidad", explicacion: "Documentación clara facilita troubleshooting." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Cable, conectores y certificación de calidad son caros." },
        { titulo: "Tiempo", explicacion: "Una instalación certificada toma 3-5 veces más que una 'rápida'." },
        { titulo: "Equipamiento", explicacion: "Certificadores profesionales cuestan $10,000-30,000 USD." }
      ]
    },
    cuadroComparativo: {
      titulo: "Niveles de prueba de cableado",
      columnas: ["Nivel", "Herramienta", "Qué verifica", "Costo aproximado", "Uso"],
      filas: [
        ["Continuidad", "Tester básico ($20-50)", "Wiremap simple", "Muy bajo", "Verificación rápida"],
        ["Verificación", "Verificador ($100-500)", "Longitud, wiremap, atenuación básica", "Bajo", "Instalaciones pequeñas"],
        ["Certificación", "Certificador ($10,000-30,000)", "Todos los parámetros del estándar", "Alto", "Instalaciones empresariales"],
        ["Análisis avanzado", "Analizador de red ($5,000-15,000)", "Tráfico, PoE, velocidad real", "Medio-Alto", "Troubleshooting"]
      ]
    },
    videos: [
      { titulo: "Certificación de cableado con Fluke DSX", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v7_1", duracion: "20:30" },
      { titulo: "Organización profesional de racks y patch panels", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v7_2", duracion: "18:45" },
      { titulo: "Interpretación de resultados de certificación", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v7_3", duracion: "16:20" },
      { titulo: "Documentación de cableado con NetBox", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v7_4", duracion: "22:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-3ro-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-002-3ro-t1-8", modulo: "esp-002", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Instalación de sistemas de videovigilancia IP y control de acceso",
    introduccion: "La seguridad física moderna se basa en sistemas IP integrados: cámaras de videovigilancia, controles de acceso biométrico, alarmas y sistemas de intercomunicación. El técnico de 3er año debe saber instalar, configurar y mantener estos sistemas, que combinan redes, electricidad y electrónica.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una cámara IP 4K moderna genera entre 8-16 Mbps de tráfico constante. Un sistema de 32 cámaras puede requerir más de 400 Mbps de ancho de banda dedicado y 100+ TB de almacenamiento al mes. Por eso el diseño de red y almacenamiento es tan crítico como la instalación física." },
    paraQueSirve: "• Diseñar e instalar sistemas de CCTV IP\n• Configurar NVR/DVR y almacenamiento\n• Implementar control de acceso biométrico y por tarjeta\n• Integrar sistemas de seguridad con la red corporativa\n• Diagnosticar fallas en sistemas de videovigilancia",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Tipos de cámaras IP", contenido: "<p>Tecnologías y formatos disponibles:</p><ul style='padding-left:1.5rem;'><li><strong>Resolución:</strong> 2MP (1080p), 4MP (1440p), 8MP (4K), 12MP+ (profesional).</li><li><strong>Formatos:</strong> Bullet (exterior), Dome (interior/techo), PTZ (Pan-Tilt-Zoom, motorizadas), Fisheye (360°), Thermal (visión térmica).</li><li><strong>Características avanzadas:</strong> WDR (Wide Dynamic Range), IR nocturno, AI para detección de personas/vehículos, LPR (License Plate Recognition).</li><li><strong>Protocolos:</strong> ONVIF (estándar de interoperabilidad), RTSP (streaming), PoE (alimentación por Ethernet).</li></ul>" },
        { titulo: "8.2 Diseño de un sistema de videovigilancia", contenido: "<p>Elementos clave del diseño:</p><ol style='padding-left:1.5rem;'><li><strong>Levantamiento:</strong> Identificar puntos críticos, ángulos de cobertura, iluminación.</li><li><strong>Cálculo de almacenamiento:</strong> Fórmula: Cámaras × Bitrate × Horas × Días / 8 = TB necesarios.</li><li><strong>Red dedicada:</strong> VLAN separada para cámaras, con QoS y ancho de banda garantizado.</li><li><strong>Alimentación:</strong> PoE switches con presupuesto de potencia adecuado (PoE+ 30W o PoE++ 60W por puerto).</li><li><strong>NVR/DVR:</strong> Central de grabación. Canales (8, 16, 32, 64+). RAID para redundancia.</li></ol>" },
        { titulo: "8.3 Instalación física", contenido: "<p>Mejores prácticas de instalación:</p><ul style='padding-left:1.5rem;'><li><strong>Cableado:</strong> Cat6 mínimo para PoE+. Distancia máxima 100m. Usar cable exterior UV-resistant para instalaciones externas.</li><li><strong>Conectores:</strong> RJ45 blindados para exteriores. Cajas de empalme estancas (IP66/IP67).</li><li><strong>Montaje:</strong> Soportes antivandálicos. Altura mínima 2.5m para evitar manipulación.</li><li><strong>Iluminación:</strong> Evitar contraluz. Usar iluminación IR complementaria si es necesario.</li><li><strong>Puesta a tierra:</strong> Todas las cámaras exteriores deben estar aterrizadas para protección contra rayos.</li></ul>" },
        { titulo: "8.4 Control de acceso", contenido: "<p>Sistemas modernos de control de acceso:</p><ul style='padding-left:1.5rem;'><li><strong>Tecnologías:</strong> Tarjetas RFID (125kHz, 13.56MHz Mifare), biometría (huella, rostro, iris), móviles (BLE, NFC).</li><li><strong>Controladores:</strong> Dispositivos que gestionan chapas eléctricas, torniquetes, barreras.</li><li><strong>Software:</strong> Gestión de usuarios, horarios, zonas, reportes de acceso.</li><li><strong>Integración:</strong> Con sistemas de videovigilancia (alarma graba al forzar acceso), con RH (asistencia), con incendios (libera puertas en emergencia).</li></ul>" },
        { titulo: "8.5 Ciberseguridad en sistemas de videovigilancia", contenido: "<p>Los sistemas IP son vulnerables si no se aseguran:</p><ul style='padding-left:1.5rem;'><li><strong>Cambio de contraseñas por defecto:</strong> Primer paso obligatorio.</li><li><strong>Actualización de firmware:</strong> Parches de seguridad regulares.</li><li><strong>Segmentación de red:</strong> VLAN separada, sin acceso a Internet directo.</li><li><strong>Cifrado:</strong> HTTPS, RTSPS, 802.1X para autenticación de dispositivos.</li><li><strong>Monitoreo:</strong> Alertas de dispositivos no autorizados en la red.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrado", explicacion: "Combina redes, electricidad y electrónica." },
      { titulo: "Escalable", explicacion: "Desde 4 hasta miles de cámaras." },
      { titulo: "Inteligente", explicacion: "AI para detección y análisis." },
      { titulo: "Crítico", explicacion: "Sistemas de seguridad física de la organización." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Disuade y documenta incidentes." },
        { titulo: "Monitoreo remoto", explicacion: "Acceso desde cualquier lugar." },
        { titulo: "Integración", explicacion: "Se conecta con otros sistemas empresariales." }
      ],
      desventajas: [
        { titulo: "Privacidad", explicacion: "Requiere políticas claras de uso." },
        { titulo: "Almacenamiento", explicacion: "Grandes volúmenes de datos." },
        { titulo: "Vulnerabilidades", explicacion: "Riesgo de ciberataques si no se asegura." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tecnologías de control de acceso",
      columnas: ["Tecnología", "Seguridad", "Costo", "Comodidad", "Uso típico"],
      filas: [
        ["Tarjeta RFID 125kHz", "Baja (clonable)", "Bajo", "Alta", "Estacionamientos"],
        ["Tarjeta Mifare 13.56MHz", "Media (cifrado)", "Medio", "Alta", "Oficinas"],
        ["Huella dactilar", "Alta", "Medio", "Media", "Áreas restringidas"],
        ["Reconocimiento facial", "Muy alta", "Alto", "Muy alta", "Acceso principal"],
        ["Iris", "Extrema", "Muy alto", "Media", "Máxima seguridad"]
      ]
    },
    videos: [
      { titulo: "Diseño de sistema de videovigilancia IP profesional", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v8_1", duracion: "24:30" },
      { titulo: "Instalación de cámaras PoE y configuración de NVR", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v8_2", duracion: "20:45" },
      { titulo: "Control de acceso biométrico: instalación y configuración", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v8_3", duracion: "18:20" },
      { titulo: "Ciberseguridad en sistemas de videovigilancia IP", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v8_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-3ro-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-002-3ro-t1-9", modulo: "esp-002", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Mantenimiento de servidores y workstations empresariales",
    introduccion: "Los servidores y workstations empresariales son muy diferentes a las PCs de escritorio: hardware redundante, componentes ECC, gestión remota avanzada (IPMI, iLO, iDRAC), y requerimientos de disponibilidad 24/7. El técnico de 3er año debe dominar el mantenimiento de este tipo de equipos, que son el corazón de la infraestructura TI de cualquier organización.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un servidor enterprise típico tiene más de 30 ventiladores redundantes, fuentes de poder en configuración 1+1 o 2+2, discos en RAID, memoria ECC con corrección de errores, y un módulo de gestión remota (BMC) que permite control total incluso con el servidor apagado (siempre que tenga energía standby)." },
    paraQueSirve: "• Realizar mantenimiento preventivo y correctivo en servidores\n• Utilizar interfaces de gestión remota (IPMI, iLO, iDRAC)\n• Diagnosticar fallas mediante logs y códigos de error\n• Reemplazar componentes en caliente (hot-swap)\n• Gestionar el ciclo de vida del hardware enterprise",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Diferencias entre hardware enterprise y consumer", contenido: "<p>Los servidores usan componentes diseñados para operación continua:</p><ul style='padding-left:1.5rem;'><li><strong>Memoria ECC (Error-Correcting Code):</strong> Detecta y corrige errores de 1 bit, detecta (no corrige) errores de 2 bits. Previene corrupción de datos silenciosa.</li><li><strong>Discos Enterprise:</strong> SAS o SATA enterprise con MTBF de 2.5 millones de horas, TLER (Time-Limited Error Recovery), y 5 años de garantía.</li><li><strong>Fuentes redundantes:</strong> Configuración 1+1 o 2+2. Si una falla, la otra asume sin interrupción.</li><li><strong>Ventiladores redundantes:</strong> Múltiples ventiladores en configuración N+1.</li><li><strong>Gestión remota:</strong> BMC (Baseboard Management Controller) con IPMI, iLO (HPE), iDRAC (Dell), XCC (Lenovo).</li></ul>" },
        { titulo: "9.2 Interfaces de gestión remota", contenido: "<p>El BMC permite controlar el servidor sin importar el estado del SO:</p><ul style='padding-left:1.5rem;'><li><strong>IPMI (Intelligent Platform Management Interface):</strong> Estándar abierto. Permite encender/apagar, ver sensores, consola serial.</li><li><strong>KVM over IP:</strong> Consola gráfica remota como si estuvieras frente al servidor.</li><li><strong>Virtual Media:</strong> Montar ISOs remotamente para instalación de SO.</li><li><strong>Alertas:</strong> SNMP traps, email, integración con sistemas de monitoreo.</li><li><strong>Actualización de firmware:</strong> Desde la interfaz web, sin necesidad de reiniciar inmediatamente.</li></ul>" },
        { titulo: "9.3 Mantenimiento preventivo de servidores", contenido: "<p>Protocolos específicos para hardware enterprise:</p><ul style='padding-left:1.5rem;'><li><strong>Limpieza:</strong> Cada 6-12 meses. Usar aire comprimido, nunca aspiradoras (ESD). Limpiar filtros de polvo.</li><li><strong>Verificación de logs:</strong> Revisar logs del BMC (SEL - System Event Log) semanalmente. Buscar errores de memoria, disco, temperatura.</li><li><strong>Actualización de firmware:</strong> BIOS, BMC, controladoras RAID, NICs. Seguir matriz de compatibilidad del fabricante.</li><li><strong>Pruebas de redundancia:</strong> Simular fallo de fuente, ventilador, disco. Verificar que el sistema responda correctamente.</li><li><strong>Revisión de ambiente:</strong> Temperatura (18-27°C ideal), humedad (40-60%), limpieza del cuarto.</li></ul>" },
        { titulo: "9.4 Reemplazo de componentes en caliente (Hot-Swap)", contenido: "<p>Los servidores enterprise permiten reemplazar componentes sin apagar:</p><ul style='padding-left:1.5rem;'><li><strong>Discos:</strong> Hot-swap nativo en bahías frontales. Extraer, insertar, el RAID reconstruye automáticamente.</li><li><strong>Fuentes de poder:</strong> Modulares y hot-swap. Extraer la fallida, insertar la nueva.</li><li><strong>Ventiladores:</strong> Módulos hot-swap en la parte trasera.</li><li><strong>Precaución:</strong> Nunca hacer hot-swap de RAM, CPU o PCIe (salvo tecnologías específicas como CXL).</li><li><strong>Procedimiento:</strong> Identificar componente fallido (LEDs), notificar al sistema si es posible, extraer, insertar nuevo, verificar en BMC.</li></ul>" },
        { titulo: "9.5 Workstations profesionales", contenido: "<p>Equipos de alto rendimiento para profesionales:</p><ul style='padding-left:1.5rem;'><li><strong>Características:</strong> CPUs Xeon/Core X, GPUs Quadro/RTX A-series, memoria ECC, múltiples discos, fuentes de alta potencia.</li><li><strong>Uso:</strong> CAD, renderizado 3D, edición de video 8K, simulación, AI/ML.</li><li><strong>Mantenimiento:</strong> Similar a servidores pero con más enfoque en refrigeración (cargas sostenidas al 100%).</li><li><strong>Certificaciones ISV:</strong> Drivers certificados para aplicaciones específicas (AutoCAD, SolidWorks, Adobe).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Redundante", explicacion: "Sin puntos únicos de fallo." },
      { titulo: "Gestionable", explicacion: "Control remoto completo." },
      { titulo: "Confiabl", explicacion: "Diseñado para 24/7/365." },
      { titulo: "Escalable", explicacion: "Crece con las necesidades." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Disponibilidad", explicacion: "Uptime de 99.999% con configuración correcta." },
        { titulo: "Rendimiento", explicacion: "Hardware optimizado para cargas profesionales." },
        { titulo: "Gestión", explicacion: "Control remoto reduce necesidad de presencia física." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "5-20 veces más caro que hardware consumer." },
        { titulo: "Consumo", explicacion: "Mayor consumo energético y generación de calor." },
        { titulo: "Ruido", explicacion: "Los ventiladores enterprise son ruidosos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Servidor vs. Workstation vs. PC de escritorio",
      columnas: ["Característica", "Servidor", "Workstation", "PC de escritorio"],
      filas: [
        ["Uptime objetivo", "99.999%", "99.9%", "95%"],
        ["Memoria", "ECC registrada", "ECC no registrada", "No-ECC"],
        ["Discos", "Enterprise SAS/SATA", "Enterprise SATA/NVMe", "Consumer"],
        ["Fuentes", "Redundantes 1+1 o 2+2", "Simple de alta potencia", "Simple"],
        ["Gestión remota", "IPMI/iLO/iDRAC completo", "Limitada", "Ninguna o básica"],
        ["Garantía", "3-5 años con soporte 24/7", "3 años", "1-2 años"]
      ]
    },
    videos: [
      { titulo: "Mantenimiento preventivo de servidores Dell/HPE/Lenovo", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v9_1", duracion: "22:30" },
      { titulo: "Uso de iDRAC/iLO para gestión remota", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v9_2", duracion: "18:45" },
      { titulo: "Reemplazo hot-swap de discos y fuentes en servidores", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v9_3", duracion: "16:20" },
      { titulo: "Workstations profesionales: configuración y mantenimiento", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v9_4", duracion: "20:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-3ro-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-002-3ro-t1-10", modulo: "esp-002", nivel: "3ro", trimestre: 1, unidad: 1,
    titulo: "Documentación técnica avanzada y gestión de inventario",
    introduccion: "El técnico de 3er año no solo repara: documenta, gestiona y planifica. La documentación técnica avanzada, la gestión de inventario de activos TI, y el uso de herramientas como CMDB (Configuration Management Database) son habilidades que diferencian al técnico profesional del empírico. Esta documentación es crucial para auditorías, seguros, y la continuidad del negocio.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Según estudios de ITIL, las organizaciones con CMDB bien mantenida reducen el tiempo de resolución de incidentes en un 40% y el tiempo de diagnóstico en un 60%. La documentación no es burocracia: es una herramienta operativa crítica." },
    paraQueSirve: "• Crear documentación técnica profesional de instalaciones y mantenimientos\n• Gestionar inventario de activos TI con herramientas especializadas\n• Implementar CMDB siguiendo mejores prácticas de ITIL\n• Elaborar informes ejecutivos para la gerencia\n• Preparar auditorías técnicas y de cumplimiento",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Tipos de documentación técnica", contenido: "<p>Documentos esenciales en un entorno profesional:</p><ul style='padding-left:1.5rem;'><li><strong>Diagramas de red:</strong> Topología física y lógica. Herramientas: Draw.io, Visio, Lucidchart, NetBox.</li><li><strong>Diagramas eléctricos:</strong> Circuitos, UPS, distribución de energía. Herramientas: AutoCAD Electrical, QElectroTech.</li><li><strong>Manuales de procedimiento (SOP):</strong> Pasos estandarizados para tareas recurrentes (ej. 'Procedimiento de reemplazo de disco en RAID 5').</li><li><strong>Runbooks:</strong> Guías de respuesta a incidentes específicos (ej. 'Qué hacer si el servidor principal no arranca').</li><li><strong>Informes de mantenimiento:</strong> Documentación de cada intervención realizada.</li><li><strong>Informes ejecutivos:</strong> Resumen para gerencia con métricas, costos y recomendaciones.</li></ul>" },
        { titulo: "10.2 Gestión de inventario de activos TI", contenido: "<p>Control profesional del hardware y software:</p><ul style='padding-left:1.5rem;'><li><strong>Datos a registrar:</strong> Número de serie, modelo, fabricante, fecha de compra, garantía, ubicación física, usuario asignado, configuración técnica.</li><li><strong>Ciclo de vida:</strong> Adquisición → Implementación → Operación → Mantenimiento → Retiro/Disposición.</li><li><strong>Etiquetado:</strong> Códigos de barras o QR para escaneo rápido. Etiquetas resistentes al calor y desgaste.</li><li><strong>Auditorías físicas:</strong> Conteo periódico (trimestral/anual) para verificar que el inventario registrado coincide con la realidad.</li><li><strong>Depreciación:</strong> Cálculo contable del valor residual de los equipos.</li></ul>" },
        { titulo: "10.3 CMDB y frameworks ITIL", contenido: "<p>La base de datos de gestión de configuración:</p><ul style='padding-left:1.5rem;'><li><strong>CMDB (Configuration Management Database):</strong> Base de datos que almacena información de todos los componentes TI (CIs - Configuration Items) y sus relaciones.</li><li><strong>CI (Configuration Item):</strong> Cualquier componente gestionado: servidor, switch, aplicación, documento, persona.</li><li><strong>Relaciones:</strong> 'Servidor A ejecuta Aplicación B', 'Switch C conecta a Servidor A'. Estas relaciones son críticas para el análisis de impacto.</li><li><strong>Frameworks:</strong> ITIL 4, ISO/IEC 20000, COBIT. Estándares de gestión de servicios TI.</li><li><strong>Herramientas:</strong> ServiceNow, Jira Service Management, GLPI, iTop, NetBox.</li></ul>" },
        { titulo: "10.4 Herramientas de documentación y gestión", contenido: "<p>Software profesional para el técnico moderno:</p><ul style='padding-left:1.5rem;'><li><strong>Documentación:</strong> Confluence, Notion, Wiki.js, BookStack.</li><li><strong>Diagramas:</strong> Draw.io (gratuito), Microsoft Visio, Lucidchart, NetBox (open source para redes).</li><li><strong>Inventario:</strong> GLPI (open source), Snipe-IT (open source), ManageEngine AssetExplorer.</li><li><strong>Monitoreo integrado:</strong> Zabbix, PRTG, Nagios con módulos de inventario.</li><li><strong>Gestión de tickets:</strong> Jira, Zendesk, Freshservice, osTicket (open source).</li></ul>" },
        { titulo: "10.5 Elaboración de informes técnicos profesionales", contenido: "<p>Estructura de un informe técnico de alto nivel:</p><ol style='padding-left:1.5rem;'><li><strong>Portada:</strong> Título, autor, fecha, versión, clasificación (confidencial, interno, público).</li><li><strong>Resumen ejecutivo:</strong> 1 página máximo. Problema, solución, impacto, costo. Para gerencia.</li><li><strong>Alcance:</strong> Qué incluye y qué no incluye el informe.</li><li><strong>Antecedentes:</strong> Contexto y situación previa.</li><li><strong>Desarrollo técnico:</strong> Análisis, procedimientos, resultados. Con diagramas y evidencias.</li><li><strong>Conclusiones:</strong> Hallazgos principales.</li><li><strong>Recomendaciones:</strong> Acciones sugeridas, con priorización y estimación de costos.</li><li><strong>Anexos:</strong> Datos técnicos detallados, fotos, logs, certificaciones.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estructurada", explicacion: "Sigue formatos y estándares reconocidos." },
      { titulo: "Actualizada", explicacion: "Se mantiene vigente con los cambios." },
      { titulo: "Accesible", explicacion: "Disponible para quien la necesite." },
      { titulo: "Trazable", explicacion: "Permite seguir el historial completo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Reduce tiempo de diagnóstico y resolución." },
        { titulo: "Continuidad", explicacion: "El conocimiento no se pierde si una persona se va." },
        { titulo: "Cumplimiento", explicacion: "Satisface requisitos de auditorías y seguros." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Documentar correctamente toma tiempo." },
        { titulo: "Disciplina", explicacion: "Requiere constancia para mantenerse actualizada." },
        { titulo: "Curva de aprendizaje", explicacion: "Las herramientas profesionales requieren capacitación." }
      ]
    },
    cuadroComparativo: {
      titulo: "Herramientas de gestión TI",
      columnas: ["Herramienta", "Tipo", "Costo", "Uso principal", "Curva de aprendizaje"],
      filas: [
        ["NetBox", "DCIM/IPAM", "Gratuito (open source)", "Documentación de red", "Media"],
        ["GLPI", "Inventario + Tickets", "Gratuito (open source)", "Gestión integral de activos", "Media-Alta"],
        ["Snipe-IT", "Inventario", "Gratuito (self-hosted)", "Gestión de activos TI", "Baja"],
        ["ServiceNow", "ITSM completo", "Empresarial ($$$)", "Gestión de servicios TI", "Alta"],
        ["Confluence", "Documentación", "Pago por usuario", "Wiki corporativa", "Baja"]
      ]
    },
    videos: [
      { titulo: "Documentación profesional de infraestructura TI", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v10_1", duracion: "18:30" },
      { titulo: "Implementación de CMDB con NetBox", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v10_2", duracion: "24:45" },
      { titulo: "Gestión de inventario TI con GLPI", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v10_3", duracion: "20:20" },
      { titulo: "Cómo elaborar informes técnicos profesionales", url: "https://www.youtube.com/watch?v=esp002_3ro_t1_v10_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-002-3ro-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];