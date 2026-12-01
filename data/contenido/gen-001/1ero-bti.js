/**
 * CONTENIDO: GEN-001 | 1ERO BTI | TRIMESTRE 1
 * Módulo: Fundamentos de las TIC
 * Total: 10 Temas
 */

// ═══════════════════════════════════════════════════════
// TEMA 1: Evolución Histórica de las TIC
// ═══════════════════════════════════════════════════════
const tema1 = {
  id: "gen-001-t1-t1",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Evolución Histórica de las TIC y Generaciones de Computadoras",
  introduccion: `Las Tecnologías de la Información y la Comunicación (TIC) han transformado radicalmente la sociedad humana. Desde el ábaco hasta la inteligencia artificial, cada hito tecnológico ha redefinido cómo procesamos datos y nos relacionamos.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "La primera computadora electrónica, ENIAC (1945), pesaba 27 toneladas y ocupaba 167 m². Su capacidad era millones de veces inferior a la de un smartphone actual."
  },
  paraQueSirve: `• Identificar componentes históricos y modernos en equipos de cómputo.
• Diagnosticar fallas entendiendo la evolución de la arquitectura hardware.
• Contextualizar requerimientos técnicos según la generación del equipo.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "1.1 Hitos Tecnológicos y Líneas de Tiempo",
        contenido: `<p>La evolución de las TIC se divide en cuatro eras clave:</p>
          <ol style="padding-left: 1.5rem;">
            <li><strong>1. Era Mecánica:</strong> Ábaco, Pascalina, Telar de Jacquard.</li>
            <li><strong>2. Era Electromecánica:</strong> Telégrafo, Teléfono, Máquina Analítica de Babbage.</li>
            <li><strong>3. Era Electrónica:</strong> ENIAC, Transistor, Circuitos Integrados.</li>
            <li><strong>4. Era Digital:</strong> Microprocesador, Internet, IA, Computación Cuántica.</li>
          </ol>`
      },
      {
        titulo: "1.2 Las 5 Generaciones de Computadoras",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>• 1ra Gen (1940-1956):</strong> Tubos de vacío. Ej: ENIAC.</li>
            <li><strong>• 2da Gen (1956-1963):</strong> Transistores. Ej: IBM 1401.</li>
            <li><strong>• 3ra Gen (1964-1971):</strong> Circuitos integrados. Ej: IBM 360.</li>
            <li><strong>• 4ta Gen (1971-Presente):</strong> Microprocesadores. Ej: PC.</li>
            <li><strong>• 5ta Gen (Futuro):</strong> IA y computación cuántica. Ej: IBM Quantum.</li>
          </ul>`
      },
      {
        titulo: "1.3 Impacto Social, Económico y Cultural",
        contenido: `<p>Las TIC han eliminado barreras geográficas, creado nuevas profesiones (como Soporte Informático) y transformado la educación. Sin embargo, también han generado brechas digitales y desafíos éticos.</p>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Miniaturización progresiva de componentes", explicacion: "Desde tubos de vacío hasta nanotransistores, cada generación redujo el tamaño físico." },
    { titulo: "Aumento exponencial de capacidad (Ley de Moore)", explicacion: "El número de transistores se duplica cada 2 años aproximadamente." },
    { titulo: "Reducción drástica de costos", explicacion: "Lo que costaba millones en los 60 hoy cuesta menos de $500." },
    { titulo: "Convergencia tecnológica", explicacion: "Telefonía + computación + internet en un solo dispositivo." },
    { titulo: "Automatización de procesos", explicacion: "Tareas repetitivas se realizan sin intervención humana constante." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Acceso instantáneo a información global", explicacion: "Internet permite consultar bibliotecas digitales desde cualquier lugar." },
      { titulo: "Automatización de tareas peligrosas", explicacion: "Robots industriales realizan trabajos en entornos de riesgo." },
      { titulo: "Nuevas oportunidades laborales", explicacion: "El sector TI crece 12% anual en Ecuador." },
      { titulo: "Comunicación colaborativa en tiempo real", explicacion: "Videoconferencias y documentos compartidos facilitan el teletrabajo." }
    ],
    desventajas: [
      { titulo: "Brecha digital urbano-rural", explicacion: "85% de hogares urbanos tienen internet vs 45% en zonas rurales." },
      { titulo: "Obsolescencia programada", explicacion: "Dispositivos diseñados para fallar en 2-3 años." },
      { titulo: "Riesgos de ciberseguridad", explicacion: "Ecuador reportó 40% más de ciberataques en 2024." },
      { titulo: "Impacto ambiental (e-waste)", explicacion: "50 millones de toneladas de basura electrónica al año mundialmente." }
    ]
  },
  cuadroComparativo: {
    titulo: "Comparación de Generaciones de Computadoras",
    columnas: ["Generación", "Periodo", "Tecnología Clave", "Ejemplo"],
    filas: [
      ["1ra", "1940-1956", "Tubos de Vacío", "ENIAC"],
      ["2da", "1956-1963", "Transistores", "IBM 1401"],
      ["3ra", "1964-1971", "Circuitos Integrados", "IBM 360"],
      ["4ta", "1971-Presente", "Microprocesadores", "PC Intel"],
      ["5ta", "En Desarrollo", "IA y Cuántica", "IBM Quantum"]
    ]
  },
  videos: [
    { titulo: "Historia de las Computadoras", url: "https://www.youtube.com/watch?v=7eOKcLnm0Xo&t=5s", duracion: "45:22" },
    { titulo: "Las 5 Generaciones de Computadoras", url: "https://www.youtube.com/watch?v=xqwwyh6nOZ8&t=7s", duracion: "31:58" },
    { titulo: "Impacto de las TIC en la Sociedad", url: "https://www.youtube.com/watch?v=rAKX10OnXbU", duracion: "02:29" },
    { titulo: "Evolución del Hardware: De ENIAC a la IA", url: "https://www.youtube.com/watch?v=xVfEfA7KMYA", duracion: "01:53" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 2: Hardware y Software
// ═══════════════════════════════════════════════════════
const tema2 = {
  id: "gen-001-t1-t2",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Conceptos Básicos de Hardware y Software",
  introduccion: `El hardware y software son los dos componentes fundamentales de cualquier sistema informático. El hardware representa la parte física y tangible, mientras que el software constituye la parte lógica e intangible que da vida y funcionalidad a los equipos.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El término 'bug' (error en software) proviene de 1947, cuando Grace Hopper encontró una polilla real atrapada en la computadora Harvard Mark II. Desde entonces, 'debugging' significa eliminar errores."
  },
  paraQueSirve: `• Diferenciar componentes físicos de lógicos en equipos de cómputo.
• Diagnosticar fallas identificando si el problema es de hardware o software.
• Seleccionar componentes adecuados según necesidades del usuario.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "2.1 ¿Qué es el Hardware?",
        contenido: `<p>El hardware son todos los componentes físicos y tangibles de una computadora.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>CPU:</strong> El "cerebro" que ejecuta instrucciones.</li>
            <li><strong>Memoria RAM:</strong> Almacenamiento temporal de datos en uso.</li>
            <li><strong>Disco Duro/SSD:</strong> Almacenamiento permanente.</li>
            <li><strong>Placa Madre:</strong> Circuito principal que conecta todo.</li>
            <li><strong>Fuente de Poder:</strong> Suministra energía eléctrica.</li>
          </ul>`
      },
      {
        titulo: "2.2 ¿Qué es el Software?",
        contenido: `<p>El software es el conjunto de instrucciones y programas que le dicen al hardware qué hacer.</p>
          <ol style="padding-left: 1.5rem;">
            <li><strong>Software de Sistema:</strong> Windows, Linux, macOS.</li>
            <li><strong>Software de Aplicación:</strong> Word, Excel, navegadores.</li>
            <li><strong>Software de Programación:</strong> Visual Studio, Python.</li>
          </ol>`
      },
      {
        titulo: "2.3 Relación Hardware-Software",
        contenido: `<p>Hardware y software trabajan juntos. El hardware sin software es inútil (cuerpo sin alma), y el software sin hardware no puede ejecutarse (alma sin cuerpo).</p>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "El hardware es tangible", explicacion: "Puedes tocar y ver físicamente los componentes." },
    { titulo: "El software es intangible", explicacion: "Existe como código y datos, no puedes tocarlo." },
    { titulo: "El hardware tiene vida útil física", explicacion: "Se desgasta con el uso (ventiladores, discos)." },
    { titulo: "El software se actualiza constantemente", explicacion: "Recibe mejoras sin cambiar el hardware." },
    { titulo: "Ambos son interdependientes", explicacion: "Ninguno funciona sin el otro." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Modularidad del hardware", explicacion: "Puedes actualizar componentes individualmente." },
      { titulo: "Versatilidad del software", explicacion: "Un mismo hardware ejecuta diferentes programas." },
      { titulo: "Escalabilidad", explicacion: "Comienzas básico y mejoras según presupuesto." },
      { titulo: "Automatización", explicacion: "El software automatiza tareas repetitivas." }
    ],
    desventajas: [
      { titulo: "Costo de hardware", explicacion: "Componentes de calidad tienen precios elevados." },
      { titulo: "Obsolescencia tecnológica", explicacion: "Quedan obsoletos rápidamente." },
      { titulo: "Incompatibilidades", explicacion: "No todo software funciona con todo hardware." },
      { titulo: "Curva de aprendizaje", explicacion: "Usuarios deben aprender ambos componentes." }
    ]
  },
  cuadroComparativo: {
    titulo: "Hardware vs Software",
    columnas: ["Característica", "Hardware", "Software"],
    filas: [
      ["Naturaleza", "Físico y tangible", "Lógico e intangible"],
      ["Ejemplos", "CPU, RAM, teclado", "Windows, Word, Chrome"],
      ["Durabilidad", "Se desgasta físicamente", "Se vuelve obsoleto"],
      ["Actualización", "Requiere reemplazo físico", "Se actualiza por descarga"],
      ["Función", "Procesa datos", "Da instrucciones"]
    ]
  },
  videos: [
    { titulo: "Hardware y Software Explicado", url: "https://www.youtube.com/watch?v=6DcGWI7Z3XE", duracion: "04:17" },
    { titulo: "Componentes de una Computadora", url: "https://www.youtube.com/watch?v=sUtBxWy5-eY", duracion: "06:44" },
    { titulo: "Tipos de Software", url: "https://www.youtube.com/watch?v=cM4lsQ2250g", duracion: "03:32" },
    { titulo: "Cómo Funciona una Computadora", url: "https://www.youtube.com/watch?v=SQRw3GwktxA&t=59s", duracion: "35:22" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 3: Componentes Internos
// ═══════════════════════════════════════════════════════
const tema3 = {
  id: "gen-001-t1-t3",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Componentes Internos de una Computadora",
  introduccion: `Conocer los componentes internos de una computadora es fundamental para cualquier técnico en soporte informático. Cada pieza tiene una función específica y su correcto funcionamiento garantiza el rendimiento óptimo del equipo.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Un procesador moderno tiene más de 10,000 millones de transistores, cada uno más pequeño que un virus. Si los alinearas, formarían una línea de apenas 2 cm."
  },
  paraQueSirve: `• Identificar cada componente interno al abrir un equipo.
• Diagnosticar fallas específicas (RAM, CPU, disco).
• Realizar upgrades y mantenimiento preventivo.
• Comprender especificaciones técnicas al comprar equipos.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "3.1 La Placa Madre (Motherboard)",
        contenido: `<p>Es el circuito principal que conecta todos los componentes. Contiene el socket del CPU, ranuras de RAM, puertos SATA y conectores de energía.</p>`
      },
      {
        titulo: "3.2 El Procesador (CPU)",
        contenido: `<p>Es el cerebro de la computadora. Ejecuta instrucciones y realiza cálculos. Marcas principales: Intel (Core i3, i5, i7, i9) y AMD (Ryzen 3, 5, 7, 9).</p>`
      },
      {
        titulo: "3.3 Memoria RAM",
        contenido: `<p>Almacena datos temporalmente mientras el equipo está encendido. Más RAM = mejor multitarea. Tipos: DDR3, DDR4, DDR5.</p>`
      },
      {
        titulo: "3.4 Almacenamiento (HDD y SSD)",
        contenido: `<p><strong>HDD:</strong> Disco mecánico, más barato, más lento. <strong>SSD:</strong> Estado sólido, más rápido, más caro. Los SSD modernos son 10x más rápidos que HDD.</p>`
      },
      {
        titulo: "3.5 Tarjeta Gráfica (GPU)",
        contenido: `<p>Procesa imágenes y video. Crucial para gaming, diseño gráfico y edición de video. Marcas: NVIDIA (GeForce) y AMD (Radeon).</p>`
      },
      {
        titulo: "3.6 Fuente de Poder",
        contenido: `<p>Convierte la corriente eléctrica de la pared en energía usable por los componentes. Se mide en watts (W). Una PC básica necesita 400-500W.</p>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "La CPU tiene velocidad medida en GHz", explicacion: "Indica cuántos ciclos de procesamiento realiza por segundo. Más GHz = más rápido." },
    { titulo: "La RAM es volátil", explicacion: "Pierde todos los datos al apagar el equipo." },
    { titulo: "El SSD no tiene partes móviles", explicacion: "Por eso es más rápido y resistente a golpes que el HDD." },
    { titulo: "La GPU tiene su propia memoria (VRAM)", explicacion: "No comparte la RAM del sistema, tiene memoria dedicada." },
    { titulo: "La fuente de poder debe tener certificación 80 Plus", explicacion: "Garantiza eficiencia energética del 80% o más." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Componentes estandarizados", explicacion: "La mayoría son compatibles entre marcas (ATX, DDR4, PCIe)." },
      { titulo: "Upgradables individualmente", explicacion: "Puedes mejorar solo la RAM sin cambiar todo." },
      { titulo: "Diagnóstico modular", explicacion: "Fácil identificar qué componente falla." },
      { titulo: "Amplio mercado de repuestos", explicacion: "Disponibilidad global de componentes." }
    ],
    desventajas: [
      { titulo: "Requiere conocimiento técnico", explicacion: "Instalar componentes incorrectos puede dañar el equipo." },
      { titulo: "Sensibilidad a estática", explicacion: "La electricidad estática puede dañar componentes." },
      { titulo: "Compatibilidad limitada", explicacion: "No todos los componentes son compatibles entre sí." },
      { titulo: "Costo elevado de gama alta", explicacion: "Componentes premium son muy costosos." }
    ]
  },
  cuadroComparativo: {
    titulo: "HDD vs SSD",
    columnas: ["Característica", "HDD", "SSD"],
    filas: [
      ["Velocidad", "100-150 MB/s", "500-7000 MB/s"],
      ["Precio por GB", "Más económico", "Más costoso"],
      ["Durabilidad", "Partes móviles (frágil)", "Sin partes móviles (resistente)"],
      ["Ruido", "Genera ruido", "Silencioso"],
      ["Consumo energético", "Mayor", "Menor"]
    ]
  },
  videos: [
    { titulo: "Componentes Internos de una PC", url: "https://www.youtube.com/watch?v=-1clqsilLQ0", duracion: "05:42" },
    { titulo: "Cómo Elegir una CPU", url: "https://www.youtube.com/watch?v=_FLQBlCwaLU", duracion: "07:12" },
    { titulo: "HDD vs SSD: Diferencias", url: "https://www.youtube.com/watch?v=brb8zlxt_ng", duracion: "04:24" },
    { titulo: "Armando una PC desde Cero", url: "https://www.youtube.com/watch?v=26rLHJ24E_M", duracion: "58:01" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 4: Periféricos
// ═══════════════════════════════════════════════════════
const tema4 = {
  id: "gen-001-t1-t4",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Periféricos y Dispositivos de Entrada/Salida",
  introduccion: `Los periféricos son dispositivos externos que permiten la interacción entre el usuario y la computadora. Se clasifican en entrada, salida y entrada/salida según la dirección del flujo de información.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El primer mouse fue inventado por Douglas Engelbart en 1964 y era de madera. Se llamaba 'indicador de posición X-Y para sistemas de pantallas'."
  },
  paraQueSirve: `• Identificar tipos de periféricos y sus funciones.
• Seleccionar dispositivos adecuados para cada tarea.
• Diagnosticar problemas de conexión y compatibilidad.
• Configurar periféricos en sistemas operativos.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "4.1 Dispositivos de Entrada",
        contenido: `<p>Permiten al usuario ingresar datos a la computadora:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Teclado:</strong> Entrada de texto y comandos.</li>
            <li><strong>Mouse:</strong> Control del cursor.</li>
            <li><strong>Escáner:</strong> Digitaliza documentos físicos.</li>
            <li><strong>Micrófono:</strong> Captura audio.</li>
            <li><strong>Cámara web:</strong> Captura video.</li>
          </ul>`
      },
      {
        titulo: "4.2 Dispositivos de Salida",
        contenido: `<p>Muestran o entregan información al usuario:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Monitor:</strong> Muestra información visual.</li>
            <li><strong>Impresora:</strong> Produce copias físicas.</li>
            <li><strong>Altavoces:</strong> Reproducen audio.</li>
            <li><strong>Proyector:</strong> Amplía la imagen en superficies grandes.</li>
          </ul>`
      },
      {
        titulo: "4.3 Dispositivos de Entrada/Salida",
        contenido: `<p>Realizan ambas funciones:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Pantalla táctil:</strong> Muestra y recibe entrada.</li>
            <li><strong>Impresora multifuncional:</strong> Imprime y escanea.</li>
            <li><strong>Módem/Router:</strong> Envía y recibe datos de red.</li>
            <li><strong>Memoria USB:</strong> Almacena y transfiere datos.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Conexión por USB es el estándar", explicacion: "Universal Serial Bus permite conectar casi cualquier periférico." },
    { titulo: "Los periféricos inalámbricos usan Bluetooth o WiFi", explicacion: "Eliminan cables pero requieren baterías." },
    { titulo: "La resolución del monitor se mide en píxeles", explicacion: "1920x1080 (Full HD), 2560x1440 (2K), 3840x2160 (4K)." },
    { titulo: "Las impresoras pueden ser de inyección o láser", explicacion: "Inyección: mejor para fotos. Láser: mejor para texto." },
    { titulo: "Los drivers son necesarios", explicacion: "Software que permite al SO comunicarse con el periférico." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Amplían funcionalidad", explicacion: "Permiten tareas específicas (diseño, impresión, audio)." },
      { titulo: "Plug and Play", explicacion: "La mayoría se conectan y funcionan automáticamente." },
      { titulo: "Variedad de precios", explicacion: "Hay opciones para todos los presupuestos." },
      { titulo: "Ergonomía", explicacion: "Periféricos ergonómicos reducen fatiga." }
    ],
    desventajas: [
      { titulo: "Requieren drivers", explicacion: "Algunos necesitan instalación manual de software." },
      { titulo: "Compatibilidad limitada", explicacion: "No todos funcionan con todos los SO." },
      { titulo: "Consumo de puertos USB", explicacion: "Equipos con pocos puertos se quedan cortos." },
      { titulo: "Mantenimiento", explicacion: "Teclados y mouse acumulan suciedad." }
    ]
  },
  cuadroComparativo: {
    titulo: "Tipos de Impresoras",
    columnas: ["Tipo", "Tecnología", "Uso Ideal", "Costo"],
    filas: [
      ["Inyección de tinta", "Tinta líquida", "Fotos y color", "Bajo inicial, alto mantenimiento"],
      ["Láser", "Tóner en polvo", "Texto y alto volumen", "Alto inicial, bajo mantenimiento"],
      ["Térmica", "Calor sobre papel", "Tickets y etiquetas", "Muy bajo"],
      ["3D", "Capas de material", "Prototipos", "Muy alto"]
    ]
  },
  videos: [
    { titulo: "Tipos de Periféricos", url: "https://www.youtube.com/watch?v=unyZ8yNpBV8", duracion: "06:17" },
    { titulo: "Cómo Elegir un Monitor", url: "https://www.youtube.com/watch?v=qMc6QXuF7kw", duracion: "07:56" },
    { titulo: "Impresoras: Inyección vs Láser", url: "https://www.youtube.com/watch?v=JDuCpRkeUNQ", duracion: "06:55" },
    { titulo: "Configurando Periféricos en Windows", url: "https://www.youtube.com/watch?v=gfCusXMo2rU", duracion: "13:17" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 5: Sistemas Operativos
// ═══════════════════════════════════════════════════════
const tema5 = {
  id: "gen-001-t1-t5",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Sistemas Operativos Básicos",
  introduccion: `El sistema operativo (SO) es el software más importante de una computadora. Actúa como intermediario entre el usuario, el hardware y las aplicaciones, gestionando recursos y proporcionando una interfaz de uso.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Windows 95 fue el primer sistema operativo de Microsoft en incluir el botón 'Inicio'. Se vendieron 7 millones de copias en las primeras 5 semanas."
  },
  paraQueSirve: `• Instalar y configurar sistemas operativos.
• Gestionar archivos, carpetas y permisos.
• Instalar y desinstalar programas.
• Resolver problemas comunes de SO.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "5.1 ¿Qué es un Sistema Operativo?",
        contenido: `<p>Es el software principal que gestiona el hardware y permite ejecutar aplicaciones. Funciones principales:</p>
          <ul style="padding-left: 1.5rem;">
            <li>Gestión de memoria RAM</li>
            <li>Gestión del procesador (CPU)</li>
            <li>Gestión de archivos y carpetas</li>
            <li>Gestión de dispositivos (drivers)</li>
            <li>Interfaz de usuario (gráfica o texto)</li>
          </ul>`
      },
      {
        titulo: "5.2 Sistemas Operativos más Usados",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Windows:</strong> Más usado en PCs (75% del mercado). Fácil de usar, compatible con la mayoría de software.</li>
            <li><strong>macOS:</strong> Exclusivo de Apple. Conocido por su diseño y estabilidad.</li>
            <li><strong>Linux:</strong> Gratuito y de código abierto. Muy usado en servidores. Distribuciones: Ubuntu, Fedora, Debian.</li>
            <li><strong>Android:</strong> Basado en Linux. Dominante en smartphones (70% del mercado).</li>
            <li><strong>iOS:</strong> Exclusivo de iPhones. Conocido por su seguridad.</li>
          </ol>`
      },
      {
        titulo: "5.3 Gestión de Archivos",
        contenido: `<p>Los SO organizan la información en archivos y carpetas. Conceptos clave:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Archivo:</strong> Unidad básica de almacenamiento (documento, imagen, video).</li>
            <li><strong>Carpeta/Directorio:</strong> Contenedor de archivos.</li>
            <li><strong>Extensión:</strong> Indica el tipo de archivo (.txt, .jpg, .mp4).</li>
            <li><strong>Ruta:</strong> Ubicación del archivo (C:\\Usuarios\\Documentos\\archivo.txt).</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Windows es el más compatible", explicacion: "La mayoría de software y hardware está diseñado para Windows." },
    { titulo: "Linux es gratuito y personalizable", explicacion: "Código abierto permite modificarlo libremente." },
    { titulo: "macOS es exclusivo de Apple", explicacion: "Solo funciona en computadoras Mac." },
    { titulo: "Los SO móviles dominan el mercado", explicacion: "Android + iOS representan el 99% de smartphones." },
    { titulo: "Las actualizaciones son cruciales", explicacion: "Corrigen vulnerabilidades de seguridad y mejoran rendimiento." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Interfaz gráfica intuitiva", explicacion: "Facilita el uso para personas sin conocimientos técnicos." },
      { titulo: "Multitarea", explicacion: "Permite ejecutar varios programas simultáneamente." },
      { titulo: "Gestión de seguridad", explicacion: "Firewall, antivirus integrado, control de usuarios." },
      { titulo: "Actualizaciones automáticas", explicacion: "Mantienen el sistema seguro y actualizado." }
    ],
    desventajas: [
      { titulo: "Consumo de recursos", explicacion: "Los SO modernos requieren mucho RAM y almacenamiento." },
      { titulo: "Vulnerabilidades", explicacion: "Son objetivo constante de virus y malware." },
      { titulo: "Curva de aprendizaje", explicacion: "Algunos SO (Linux) requieren conocimientos técnicos." },
      { titulo: "Costo de licencias", explicacion: "Windows y macOS tienen costos asociados." }
    ]
  },
  cuadroComparativo: {
    titulo: "Windows vs macOS vs Linux",
    columnas: ["Característica", "Windows", "macOS", "Linux"],
    filas: [
      ["Precio", "Pago (~$140)", "Incluido en Mac", "Gratis"],
      ["Facilidad de uso", "Alta", "Muy alta", "Media"],
      ["Compatibilidad", "Muy alta", "Alta", "Media"],
      ["Seguridad", "Media", "Alta", "Muy alta"],
      ["Personalización", "Media", "Baja", "Muy alta"]
    ]
  },
  videos: [
    { titulo: "Qué es un Sistema Operativo", url: "https://www.youtube.com/watch?v=fsuroRYmagw&t=65s", duracion: "08:37" },
    { titulo: "Windows vs macOS vs Linux", url: "https://www.youtube.com/watch?v=4fvxluVqmMw&t=93s", duracion: "20:37" },
    { titulo: "Instalando Windows 11", url: "https://www.youtube.com/watch?v=GlneC5eA-ZA", duracion: "06:01" },
    { titulo: "Introducción a Linux", url: "https://www.youtube.com/watch?v=eVxFqq_3IQg", duracion: "09:42" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 6: Herramientas Ofimáticas
// ═══════════════════════════════════════════════════════
const tema6 = {
  id: "gen-001-t1-t6",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Herramientas Ofimáticas",
  introduccion: `Las herramientas ofimáticas son programas diseñados para facilitar tareas de oficina: redacción de documentos, cálculo de datos, presentaciones y gestión de información. Son esenciales en el entorno laboral moderno.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Microsoft Office fue lanzado en 1989. Hoy tiene más de 400 millones de usuarios en todo el mundo y genera más de $40 mil millones en ingresos anuales."
  },
  paraQueSirve: `• Crear documentos profesionales (cartas, informes, CV).
• Realizar cálculos y análisis de datos.
• Diseñar presentaciones efectivas.
• Gestionar correos electrónicos y calendarios.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "6.1 Procesadores de Texto",
        contenido: `<p>Programas para crear y editar documentos de texto:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Microsoft Word:</strong> El más usado mundialmente.</li>
            <li><strong>Google Docs:</strong> Gratuito, en la nube, colaborativo.</li>
            <li><strong>LibreOffice Writer:</strong> Alternativa gratuita y de código abierto.</li>
          </ul>
          <p>Funciones clave: formato de texto, inserción de imágenes, tablas, índices, revisión ortográfica.</p>`
      },
      {
        titulo: "6.2 Hojas de Cálculo",
        contenido: `<p>Programas para organizar datos en filas y columnas, realizar cálculos y crear gráficos:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Microsoft Excel:</strong> Estándar de la industria.</li>
            <li><strong>Google Sheets:</strong> Colaborativo en la nube.</li>
            <li><strong>LibreOffice Calc:</strong> Alternativa gratuita.</li>
          </ul>
          <p>Funciones clave: fórmulas (=SUMA, =PROMEDIO), gráficos, tablas dinámicas, macros.</p>`
      },
      {
        titulo: "6.3 Presentaciones",
        contenido: `<p>Programas para crear diapositivas visuales:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Microsoft PowerPoint:</strong> El más popular.</li>
            <li><strong>Google Slides:</strong> Colaborativo y gratuito.</li>
            <li><strong>Canva:</strong> Diseño moderno con plantillas.</li>
          </ul>
          <p>Funciones clave: animaciones, transiciones, inserción de multimedia, modo presentador.</p>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Las suites ofimáticas más usadas son Microsoft 365 y Google Workspace", explicacion: "Ambas ofrecen herramientas completas para oficina." },
    { titulo: "El trabajo en la nube es el estándar actual", explicacion: "Google Docs/Sheets permiten colaboración en tiempo real." },
    { titulo: "Las fórmulas de Excel automatizan cálculos", explicacion: "Una sola fórmula puede procesar miles de datos." },
    { titulo: "Los formatos de archivo son universales", explicacion: ".docx, .xlsx, .pptx son estándar en la industria." },
    { titulo: "Existen alternativas gratuitas", explicacion: "LibreOffice y Google Workspace son gratuitas." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Aumentan la productividad", explicacion: "Automatizan tareas repetitivas de oficina." },
      { titulo: "Facilitan la colaboración", explicacion: "Múltiples personas pueden trabajar en el mismo documento." },
      { titulo: "Profesionalismo", explicacion: "Documentos bien formateados proyectan imagen profesional." },
      { titulo: "Análisis de datos", explicacion: "Hojas de cálculo permiten tomar decisiones basadas en datos." }
    ],
    desventajas: [
      { titulo: "Curva de aprendizaje", explicacion: "Funciones avanzadas requieren tiempo para dominar." },
      { titulo: "Costo de licencias", explicacion: "Microsoft 365 cuesta ~$70/año por usuario." },
      { titulo: "Dependencia de internet", explicacion: "Herramientas en la nube requieren conexión." },
      { titulo: "Incompatibilidad de formatos", explicacion: "A veces los archivos no se ven igual en diferentes programas." }
    ]
  },
  cuadroComparativo: {
    titulo: "Microsoft 365 vs Google Workspace",
    columnas: ["Característica", "Microsoft 365", "Google Workspace"],
    filas: [
      ["Precio", "~$70/año", "Gratis (básico)"],
      ["Almacenamiento", "1 TB en OneDrive", "15 GB en Drive"],
      ["Colaboración", "Buena", "Excelente"],
      ["Funciones avanzadas", "Muy completas", "Básicas"],
      ["Requiere internet", "No (versión desktop)", "Sí (mayormente)"]
    ]
  },
  videos: [
    { titulo: "Curso Básico de Word", url: "https://www.youtube.com/watch?v=hz0usjbdmHQ", duracion: "12:00" },
    { titulo: "Excel para Principiantes", url: "https://www.youtube.com/watch?v=TsNFpPIrg-Q&t=8s", duracion: "10:09" },
    { titulo: "PowerPoint: Presentaciones Profesionales", url: "https://www.youtube.com/watch?v=ZM4lygsNpxI", duracion: "29:45" },
    { titulo: "Google Docs: Trabajo Colaborativo", url: "https://www.youtube.com/watch?v=YJKEPs6L9io", duracion: "11:54" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 7: Internet y Navegación Web
// ═══════════════════════════════════════════════════════
const tema7 = {
  id: "gen-001-t1-t7",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Internet y Navegación Web",
  introduccion: `Internet es la red de redes que conecta miles de millones de dispositivos en todo el mundo. La World Wide Web (WWW) es el servicio más popular de Internet, permitiendo acceder a información mediante navegadores web.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El primer sitio web fue creado por Tim Berners-Lee en 1991 en el CERN (Suiza). Aún está disponible en: http://info.cern.ch"
  },
  paraQueSirve: `• Navegar por internet de forma segura y eficiente.
• Buscar información confiable en la web.
• Configurar navegadores y extensiones.
• Comprender conceptos básicos de redes (URL, HTTP, DNS).`,
  desarrollo: {
    subtemas: [
      {
        titulo: "7.1 ¿Qué es Internet?",
        contenido: `<p>Internet es una red global de computadoras conectadas que comparten información usando protocolos estándar (TCP/IP). Servicios principales:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>WWW:</strong> Páginas web</li>
            <li><strong>Email:</strong> Correo electrónico</li>
            <li><strong>FTP:</strong> Transferencia de archivos</li>
            <li><strong>Streaming:</strong> Video y audio en vivo</li>
            <li><strong>Redes sociales:</strong> Facebook, Instagram, Twitter</li>
          </ul>`
      },
      {
        titulo: "7.2 Navegadores Web",
        contenido: `<p>Programas para acceder a páginas web:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Google Chrome:</strong> El más usado (65% del mercado).</li>
            <li><strong>Mozilla Firefox:</strong> Enfocado en privacidad.</li>
            <li><strong>Microsoft Edge:</strong> Basado en Chrome, integrado en Windows.</li>
            <li><strong>Safari:</strong> Exclusivo de dispositivos Apple.</li>
          </ul>`
      },
      {
        titulo: "7.3 Motores de Búsqueda",
        contenido: `<p>Sitios web que indexan y permiten buscar información:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Google:</strong> 92% del mercado de búsquedas.</li>
            <li><strong>Bing:</strong> Alternativa de Microsoft.</li>
            <li><strong>DuckDuckGo:</strong> Enfocado en privacidad.</li>
          </ul>
          <p><strong>Consejos de búsqueda efectiva:</strong> Usar comillas para frases exactas, signo menos para excluir términos, site: para buscar en un sitio específico.</p>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Las URLs tienen estructura específica", explicacion: "https://www.ejemplo.com/pagina (protocolo://dominio/ruta)." },
    { titulo: "HTTP y HTTPS son protocolos de comunicación", explicacion: "HTTPS es la versión segura con cifrado." },
    { titulo: "Las cookies almacenan información del usuario", explicacion: "Permiten mantener sesión iniciada y preferencias." },
    { titulo: "El caché acelera la navegación", explicacion: "Almacena copias locales de páginas visitadas." },
    { titulo: "Las extensiones amplían funcionalidades", explicacion: "Bloqueadores de anuncios, gestores de contraseñas, etc." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Acceso a información ilimitada", explicacion: "Miles de millones de páginas web disponibles." },
      { titulo: "Comunicación global instantánea", explicacion: "Email, redes sociales, videollamadas." },
      { titulo: "Comercio electrónico", explicacion: "Comprar y vender desde cualquier lugar." },
      { titulo: "Entretenimiento", explicacion: "Streaming, juegos, contenido multimedia." }
    ],
    desventajas: [
      { titulo: "Desinformación y fake news", explicacion: "No toda la información en internet es confiable." },
      { titulo: "Ciberdelincuencia", explicacion: "Phishing, malware, robo de identidad." },
      { titulo: "Adicción digital", explicacion: "Uso excesivo afecta salud mental y física." },
      { titulo: "Brecha digital", explicacion: "No todos tienen acceso a internet de calidad." }
    ]
  },
  cuadroComparativo: {
    titulo: "Navegadores Web Populares",
    columnas: ["Navegador", "Desarrollador", "Ventaja Principal", "Cuota de Mercado"],
    filas: [
      ["Chrome", "Google", "Velocidad y extensiones", "65%"],
      ["Safari", "Apple", "Integración con ecosistema Apple", "18%"],
      ["Firefox", "Mozilla", "Privacidad", "3%"],
      ["Edge", "Microsoft", "Integración con Windows", "5%"]
    ]
  },
  videos: [
    { titulo: "Cómo Funciona Internet", url: "https://www.youtube.com/watch?v=rw41W8crZ_Y", duracion: "10:18" },
    { titulo: "Navegadores Web: Guía Completa", url: "https://www.youtube.com/watch?v=AZ_9jgox3BQ", duracion: "09:27" },
    { titulo: "Búsquedas Efectivas en Google", url: "https://www.youtube.com/watch?v=9oWM50RDsLQ&list=PLVlJEb-ZJEHGO3k3BaDszqIKGKX3Ry8AY", duracion: "--:--" },
    { titulo: "Seguridad en Internet", url: "https://www.youtube.com/watch?v=JN87KvqPLOI", duracion: "17:05" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 8: Seguridad Informática Básica
// ═══════════════════════════════════════════════════════
const tema8 = {
  id: "gen-001-t1-t8",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Seguridad Informática Básica",
  introduccion: `La seguridad informática protege los sistemas, redes y datos contra accesos no autorizados, ataques y daños. En un mundo cada vez más digital, conocer las amenazas y cómo protegerse es esencial para cualquier usuario y técnico.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El 95% de los ciberataques exitosos son causados por error humano (hacer clic en enlaces maliciosos, usar contraseñas débiles). La tecnología por sí sola no basta."
  },
  paraQueSirve: `• Identificar amenazas comunes (virus, phishing, malware).
• Crear contraseñas seguras.
• Proteger datos personales y laborales.
• Aplicar buenas prácticas de seguridad.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "8.1 Amenazas Comunes",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Virus:</strong> Software malicioso que se replica y daña archivos.</li>
            <li><strong>Malware:</strong> Término general para software malicioso.</li>
            <li><strong>Phishing:</strong> Engaño para robar datos personales (emails falsos).</li>
            <li><strong>Ransomware:</strong> Secuestra datos y exige rescate.</li>
            <li><strong>Spyware:</strong> Espía la actividad del usuario.</li>
            <li><strong>Troyanos:</strong> Se disfrazan de software legítimo.</li>
          </ol>`
      },
      {
        titulo: "8.2 Contraseñas Seguras",
        contenido: `<p>Una contraseña segura debe tener:</p>
          <ul style="padding-left: 1.5rem;">
            <li>Mínimo 12 caracteres</li>
            <li>Mezcla de mayúsculas, minúsculas, números y símbolos</li>
            <li>No usar información personal (nombres, fechas)</li>
            <li>Ser única para cada cuenta</li>
          </ul>
          <p><strong>Ejemplo bueno:</strong> G4t0_Negr0#2024! (fácil de recordar, difícil de adivinar)</p>`
      },
      {
        titulo: "8.3 Buenas Prácticas de Seguridad",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li>Actualizar el sistema operativo y programas regularmente</li>
            <li>Usar antivirus actualizado</li>
            <li>No hacer clic en enlaces sospechosos</li>
            <li>Activar autenticación en dos factores (2FA)</li>
            <li>Hacer copias de seguridad (backups) periódicas</li>
            <li>Usar redes WiFi seguras (evitar redes públicas para datos sensibles)</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "El factor humano es el eslabón más débil", explicacion: "La mayoría de ataques explotan errores humanos, no fallas técnicas." },
    { titulo: "Las actualizaciones son cruciales", explicacion: "Parchean vulnerabilidades de seguridad conocidas." },
    { titulo: "El backup es tu último recurso", explicacion: "Ante ransomware, solo un backup reciente puede salvar tus datos." },
    { titulo: "La autenticación en dos factores (2FA) agrega una capa extra", explicacion: "Requiere código temporal además de contraseña." },
    { titulo: "El cifrado protege datos sensibles", explicacion: "Convierte información en código ilegible sin la clave." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Protección de datos personales", explicacion: "Evita robo de identidad y fraudes." },
      { titulo: "Continuidad del negocio", explicacion: "Previene interrupciones por ataques." },
      { titulo: "Cumplimiento legal", explicacion: "Leyes como GDPR exigen protección de datos." },
      { titulo: "Confianza del usuario", explicacion: "Clientes confían más en sistemas seguros." }
    ],
    desventajas: [
      { titulo: "Costo de implementación", explicacion: "Software y hardware de seguridad tienen costo." },
      { titulo: "Complejidad para usuarios", explicacion: "Medidas de seguridad pueden complicar el uso." },
      { titulo: "Falsa sensación de seguridad", explicacion: "Ningún sistema es 100% seguro." },
      { titulo: "Mantenimiento constante", explicacion: "Requiere actualizaciones y monitoreo continuo." }
    ]
  },
  cuadroComparativo: {
    titulo: "Tipos de Malware",
    columnas: ["Tipo", "Cómo Actúa", "Daño Principal"],
    filas: [
      ["Virus", "Se adjunta a archivos legítimos", "Corrompe o elimina archivos"],
      ["Troyano", "Se disfraza de software útil", "Abre puertas traseras"],
      ["Ransomware", "Cifra archivos del usuario", "Exige rescate económico"],
      ["Spyware", "Se instala en secreto", "Roba información personal"],
      ["Adware", "Muestra publicidad no deseada", "Ralentiza el sistema"]
    ]
  },
  videos: [
    { titulo: "Seguridad Informática para Principiantes", url: "https://www.youtube.com/watch?v=fdwihua_8Vg", duracion: "05:27" },
    { titulo: "Cómo Crear Contraseñas Seguras", url: "https://www.youtube.com/watch?v=GaZxT9P2tX0", duracion: "04:02" },
    { titulo: "Phishing: Cómo Detectarlo", url: "https://www.youtube.com/watch?v=kyLkmPsEAbU", duracion: "15:48" },
    { titulo: "Protegiendo tu PC de Virus", url: "https://www.youtube.com/watch?v=mLgZFx3WPNw&t=90s", duracion: "15:23" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 9: Mantenimiento Preventivo Básico
// ═══════════════════════════════════════════════════════
const tema9 = {
  id: "gen-001-t1-t9",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Mantenimiento Preventivo Básico",
  introduccion: `El mantenimiento preventivo consiste en realizar acciones periódicas para evitar fallas en los equipos informáticos. Es más económico y eficiente que el mantenimiento correctivo (reparar después de la falla).`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El polvo es el enemigo #1 de las computadoras. Puede causar sobrecalentamiento y reducir la vida útil de los componentes en hasta un 50%."
  },
  paraQueSirve: `• Prolongar la vida útil de los equipos.
• Prevenir fallas y pérdida de datos.
• Mantener el rendimiento óptimo.
• Reducir costos de reparación.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "9.1 Mantenimiento Preventivo de Hardware",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Limpieza física:</strong> Eliminar polvo con aire comprimido (cada 3-6 meses).</li>
            <li><strong>Revisión de ventiladores:</strong> Asegurar que funcionen correctamente.</li>
            <li><strong>Cambio de pasta térmica:</strong> Cada 1-2 años en el CPU.</li>
            <li><strong>Revisión de cables:</strong> Verificar conexiones firmes.</li>
            <li><strong>Protección eléctrica:</strong> Usar reguladores de voltaje y UPS.</li>
          </ul>`
      },
      {
        titulo: "9.2 Mantenimiento Preventivo de Software",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Actualizaciones:</strong> Mantener SO y programas actualizados.</li>
            <li><strong>Antivirus:</strong> Escaneos periódicos (semanal).</li>
            <li><strong>Limpieza de disco:</strong> Eliminar archivos temporales.</li>
            <li><strong>Desfragmentación:</strong> Solo para HDD (no SSD).</li>
            <li><strong>Backups:</strong> Copias de seguridad semanales.</li>
            <li><strong>Desinstalación de programas no usados:</strong> Libera espacio y recursos.</li>
          </ul>`
      },
      {
        titulo: "9.3 Frecuencia Recomendada",
        contenido: `<table style="width: 100%; border-collapse: collapse;">
            <tr style="background: #f0f0f0;"><th>Tarea</th><th>Frecuencia</th></tr>
            <tr><td>Limpieza física externa</td><td>Semanal</td></tr>
            <tr><td>Escaneo de antivirus</td><td>Semanal</td></tr>
            <tr><td>Limpieza de archivos temporales</td><td>Mensual</td></tr>
            <tr><td>Actualizaciones de software</td><td>Mensual</td></tr>
            <tr><td>Limpieza interna con aire comprimido</td><td>Cada 3-6 meses</td></tr>
            <tr><td>Cambio de pasta térmica</td><td>Cada 1-2 años</td></tr>
            <tr><td>Backup completo</td><td>Semanal</td></tr>
          </table>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Es más barato que el correctivo", explicacion: "Prevenir una falla cuesta 10x menos que repararla." },
    { titulo: "Requiere constancia", explicacion: "Debe hacerse periódicamente, no solo cuando hay problemas." },
    { titulo: "Prolonga la vida útil del equipo", explicacion: "Un equipo con mantenimiento dura 2-3 años más." },
    { titulo: "Mejora el rendimiento", explicacion: "Equipos limpios y actualizados funcionan más rápido." },
    { titulo: "Previene pérdida de datos", explicacion: "Los backups regulares salvan información crítica." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Reduce costos a largo plazo", explicacion: "Menos reparaciones y reemplazos." },
      { titulo: "Mayor confiabilidad", explicacion: "Menos fallas inesperadas." },
      { titulo: "Mejor rendimiento", explicacion: "Equipos optimizados funcionan más rápido." },
      { titulo: "Seguridad de datos", explicacion: "Backups protegen información valiosa." }
    ],
    desventajas: [
      { titulo: "Requiere tiempo", explicacion: "Las tareas de mantenimiento consumen tiempo." },
      { titulo: "Puede interrumpir el trabajo", explicacion: "Algunas tareas requieren apagar el equipo." },
      { titulo: "Necesita conocimientos básicos", explicacion: "El usuario debe saber qué hacer." },
      { titulo: "Costo de herramientas", explicacion: "Aire comprimido, pasta térmica, etc." }
    ]
  },
  cuadroComparativo: {
    titulo: "Mantenimiento Preventivo vs Correctivo",
    columnas: ["Aspecto", "Preventivo", "Correctivo"],
    filas: [
      ["Cuándo se hace", "Antes de la falla", "Después de la falla"],
      ["Costo", "Bajo", "Alto"],
      ["Tiempo de inactividad", "Planificado", "No planificado"],
      ["Riesgo de pérdida de datos", "Bajo", "Alto"],
      ["Frecuencia", "Periódica", "Solo cuando hay problema"]
    ]
  },
  videos: [
    { titulo: "Limpieza de PC Paso a Paso", url: "https://www.youtube.com/watch?v=BCnQGgctQ_Y&t=24s", duracion: "05:59" },
    { titulo: "Mantenimiento de Software en Windows", url: "https://www.youtube.com/watch?v=_jxg8TLCjbs", duracion: "22:57" },
    { titulo: "Cómo Hacer Backups Correctamente", url: "https://www.youtube.com/watch?v=07HKVG5zAAg", duracion: "03:43" },
    { titulo: "Cambiando Pasta Térmica del CPU", url: "https://www.youtube.com/watch?v=wJn8QvhiqTc", duracion: "15:07" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 10: Ética y Uso Responsable de la Tecnología
// ═══════════════════════════════════════════════════════
const tema10 = {
  id: "gen-001-t1-t10",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 1,
  unidad: 1,
  titulo: "Ética y Uso Responsable de la Tecnología",
  introduccion: `El uso ético y responsable de la tecnología es fundamental en la era digital. Como futuros técnicos en soporte informático, debemos conocer las normas legales, los derechos digitales y las responsabilidades que conlleva el manejo de información y sistemas.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "En Ecuador, la Ley Orgánica de Protección de Datos Personales (2021) establece multas de hasta $250,000 por mal uso de datos personales. Conocer la ley es parte de tu responsabilidad profesional."
  },
  paraQueSirve: `• Conocer las leyes de tecnología en Ecuador.
• Respetar la propiedad intelectual y derechos de autor.
• Proteger la privacidad de los usuarios.
• Actuar con ética profesional en soporte técnico.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "10.1 Ética en el Uso de la Tecnología",
        contenido: `<p>Principios éticos fundamentales:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Respeto a la privacidad:</strong> No acceder a datos ajenos sin autorización.</li>
            <li><strong>Honestidad:</strong> No falsificar información ni plagiar contenido.</li>
            <li><strong>Responsabilidad:</strong> Asumir las consecuencias de nuestros actos digitales.</li>
            <li><strong>Respeto a la propiedad intelectual:</strong> No piratear software ni contenido.</li>
          </ul>`
      },
      {
        titulo: "10.2 Legislación Tecnológica en Ecuador",
        contenido: `<p>Leyes importantes que debes conocer:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Ley de Comercio Electrónico (2002):</strong> Regula transacciones digitales.</li>
            <li><strong>Ley de Propiedad Intelectual:</strong> Protege derechos de autor.</li>
            <li><strong>Ley Orgánica de Protección de Datos Personales (2021):</strong> Regula el manejo de datos.</li>
            <li><strong>Código Orgánico Integral Penal (COIP):</strong> Tipifica delitos informáticos.</li>
          </ul>`
      },
      {
        titulo: "10.3 Delitos Informáticos",
        contenido: `<p>Acciones consideradas delitos en Ecuador:</p>
          <ol style="padding-left: 1.5rem;">
            <li><strong>Acceso no autorizado:</strong> Hackear sistemas ajenos.</li>
            <li><strong>Interceptación de datos:</strong> Capturar información privada.</li>
            <li><strong>Daño informático:</strong> Destruir o alterar datos/sistemas.</li>
            <li><strong>Suplantación de identidad:</strong> Hacerse pasar por otro en internet.</li>
            <li><strong>Ciberacoso:</strong> Hostigamiento mediante medios digitales.</li>
            <li><strong>Difusión de contenido íntimo sin consentimiento:</strong> 'Pornovenganza'.</li>
          </ol>`
      },
      {
        titulo: "10.4 Buenas Prácticas como Técnico",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li>Obtener consentimiento antes de acceder a datos del cliente</li>
            <li>No copiar información personal de los equipos que reparas</li>
            <li>Usar software original y licenciado</li>
            <li>Mantener confidencialidad sobre información del cliente</li>
            <li>Capacitarse continuamente en ética profesional</li>
            <li>Reportar actividades ilegales que detectes</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "La ética profesional es tan importante como la técnica", explicacion: "Un técnico sin ética puede causar más daño que beneficio." },
    { titulo: "Las leyes tecnológicas evolucionan constantemente", explicacion: "Debes mantenerte actualizado sobre cambios legales." },
    { titulo: "La privacidad es un derecho fundamental", explicacion: "Proteger datos ajenos es obligación legal y moral." },
    { titulo: "El software pirata tiene consecuencias legales", explicacion: "Multas y posibles penas de cárcel." },
    { titulo: "La huella digital es permanente", explicacion: "Lo que publicas en internet puede rastrearse años después." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Construye reputación profesional", explicacion: "Técnicos éticos son más contratados y recomendados." },
      { titulo: "Evita problemas legales", explicacion: "Cumplir la ley protege de multas y demandas." },
      { titulo: "Genera confianza en clientes", explicacion: "Clientes confían sus datos a profesionales éticos." },
      { titulo: "Contribuye a una sociedad digital mejor", explicacion: "Cada acción ética suma al bien común." }
    ],
    desventajas: [
      { titulo: "Puede limitar oportunidades de 'atajos'", explicacion: "Rechazar trabajos ilegales puede reducir ingresos a corto plazo." },
      { titulo: "Requiere capacitación constante", explicacion: "Las leyes cambian y debes mantenerte actualizado." },
      { titulo: "A veces entra en conflicto con clientes", explicacion: "Clientes pueden pedir acciones no éticas." },
      { titulo: "Responsabilidad legal", explicacion: "Como técnico, puedes ser responsable de acciones en equipos que manipulas." }
    ]
  },
  cuadroComparativo: {
    titulo: "Acciones Éticas vs No Éticas en Soporte Técnico",
    columnas: ["Situación", "Acción Ética", "Acción No Ética"],
    filas: [
      ["Cliente olvida sesión abierta", "Cerrar sesión y avisar", "Revisar información personal"],
      ["Software sin licencia", "Recomendar comprar licencia", "Instalar versión pirata"],
      ["Datos sensibles en equipo", "Mantener confidencialidad", "Compartir con terceros"],
      ["Error propio en reparación", "Asumir responsabilidad", "Culpar al cliente o hardware"],
      ["Cliente pide hackear cuenta", "Negarse y explicar consecuencias", "Aceptar el trabajo"]
    ]
  },
  videos: [
    { titulo: "Ética en la Era Digital", url: "https://www.youtube.com/watch?v=hrH1BmTV-nk", duracion: "05:41" },
    { titulo: "Leyes de Tecnología en Ecuador", url: "https://www.youtube.com/watch?v=w99a6RcY_48", duracion: "22:24" },
    { titulo: "Delitos Informáticos Explicados", url: "https://www.youtube.com/watch?v=9B-o85_W7jw", duracion: "10:54" },
    { titulo: "Privacidad en Internet", url: "https://www.youtube.com/watch?v=0nEoqVr3ZEw", duracion: "12:06" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// ✅ EXPORTAR TODOS LOS TEMAS EN UN ARRAY
// ═══════════════════════════════════════════════════════
export const temasGen001_1ero_T1 = [
  tema1,
  tema2,
  tema3,
  tema4,
  tema5,
  tema6,
  tema7,
  tema8,
  tema9,
  tema10
];