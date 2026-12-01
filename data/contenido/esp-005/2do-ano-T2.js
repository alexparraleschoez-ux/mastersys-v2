/**
 * ESP-005: Fundamentos de Electricidad y Electrónica
 * Nivel: 2do BTI | Trimestre 2
 * 10 temas de Electrónica Digital: Numeración, Compuertas, Flip-Flops, Contadores y Memorias
 */

export const temasEsp005_2do_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-005-2do-t2-1", modulo: "esp-005", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Sistemas de Numeración: Binario, Hexadecimal y BCD",
    introduccion: "Las computadoras no entienden el sistema decimal (0-9) como nosotros. Solo comprenden dos estados: encendido (1) y apagado (0). En este tema aprenderás a 'hablar el idioma' de las computadoras: el sistema binario, y sus 'traducciones' prácticas como el hexadecimal y el BCD.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El código de colores de las resistencias que viste en 1er año usa un sistema 'octal' encubierto: los colores representan dígitos del 0 al 9, ¡igual que en binario pero con más símbolos!" },
    paraQueSirve: "• Convertir números entre decimal, binario, octal y hexadecimal\n• Comprender por qué las computadoras usan sistema binario\n• Entender el código BCD usado en displays de 7 segmentos\n• Prepararse para diseñar circuitos digitales",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 El Sistema Binario (Base 2)", contenido: "<p>El idioma de las computadoras:</p><ul style='padding-left:1.5rem;'><li><strong>Dígitos:</strong> Solo usa 0 y 1 (llamados 'bits').</li><li><strong>Valor posicional:</strong> Cada posición representa una potencia de 2 (1, 2, 4, 8, 16, 32...).</li><li><strong>Ejemplo:</strong> 1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11 en decimal.</li><li><strong>Byte:</strong> Grupo de 8 bits. Puede representar 256 valores (0 a 255).</li></ul>" },
        { titulo: "1.2 Conversión Decimal a Binario", contenido: "<p>Método de divisiones sucesivas:</p><ol style='padding-left:1.5rem;'><li>Divide el número decimal entre 2.</li><li>Anota el residuo (0 o 1).</li><li>Repite con el cociente hasta llegar a 0.</li><li>Lee los residuos de abajo hacia arriba.</li></ol><p><strong>Ejemplo:</strong> 13 ÷ 2 = 6 (res 1), 6 ÷ 2 = 3 (res 0), 3 ÷ 2 = 1 (res 1), 1 ÷ 2 = 0 (res 1) → <strong>1101₂</strong></p>" },
        { titulo: "1.3 El Sistema Hexadecimal (Base 16)", contenido: "<p>La 'taquigrafía' del binario:</p><ul style='padding-left:1.5rem;'><li><strong>Dígitos:</strong> 0-9 y A-F (donde A=10, B=11, C=12, D=13, E=14, F=15).</li><li><strong>Ventaja:</strong> Cada dígito hexadecimal representa exactamente 4 bits (un 'nibble').</li><li><strong>Ejemplo:</strong> 0xFF = 1111 1111₂ = 255 en decimal.</li><li><strong>Uso:</strong> Direcciones de memoria, colores en HTML (#FF0000 = rojo), máscaras de red.</li></ul>" },
        { titulo: "1.4 Código BCD (Binary-Coded Decimal)", contenido: "<p>Binario para displays digitales:</p><ul style='padding-left:1.5rem;'><li><strong>Concepto:</strong> Cada dígito decimal (0-9) se representa con 4 bits.</li><li><strong>Ejemplo:</strong> El número 25 en BCD es 0010 0101 (2 = 0010, 5 = 0101).</li><li><strong>Diferencia con binario puro:</strong> 25 en binario puro es 11001, pero en BCD es 00100101.</li><li><strong>Aplicación:</strong> Displays de 7 segmentos, relojes digitales, calculadoras.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Posicional", explicacion: "El valor de cada dígito depende de su posición." },
      { titulo: "Universal", explicacion: "Todos los sistemas digitales usan binario." },
      { titulo: "Compacto", explicacion: "El hexadecimal representa muchos bits con pocos dígitos." },
      { titulo: "Convertible", explicacion: "Se puede traducir entre sistemas sin perder información." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad hardware", explicacion: "Solo se necesitan 2 estados (alto/bajo) para representar información." },
        { titulo: "Confiabilidad", explicacion: "Es fácil distinguir entre 0 y 1 eléctricamente, incluso con ruido." }
      ],
      desventajas: [
        { titulo: "Verbosidad", explicacion: "Los números binarios son muy largos para humanos (255 = 11111111)." },
        { titulo: "Difícil lectura", explicacion: "Por eso usamos hexadecimal como intermediario." }
      ]
    },
    simulador: {
      titulo: "Simulador: Conversor de Sistemas de Numeración",
      descripcion: "Convierte números entre decimal, binario, octal y hexadecimal en tiempo real",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t2-tema1-numeracion.html",
      instrucciones: "Escribe un número en cualquier base y observa su representación en las demás bases. Incluye visualización bit a bit."
    },
    cuadroComparativo: {
      titulo: "Comparación de Sistemas de Numeración",
      columnas: ["Decimal", "Binario", "Octal", "Hexadecimal"],
      filas: [
        ["0", "0000", "0", "0"],
        ["7", "0111", "7", "7"],
        ["8", "1000", "10", "8"],
        ["15", "1111", "17", "F"],
        ["16", "10000", "20", "10"],
        ["255", "11111111", "377", "FF"]
      ]
    },
    videos: [
      { titulo: "Sistema binario explicado desde cero", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v1_1", duracion: "14:30" },
      { titulo: "Conversión entre decimal, binario y hexadecimal", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v1_2", duracion: "16:45" },
      { titulo: "Código BCD y su aplicación en displays", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v1_3", duracion: "12:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-005-2do-t2-2", modulo: "esp-005", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Álgebra de Booleana: La Matemática de la Lógica Digital",
    introduccion: "George Boole creó en 1854 un sistema matemático donde las variables solo pueden ser VERDADERO (1) o FALSO (0). Este álgebra es la base de toda la computación moderna: cada operación que hace tu celular se reduce a operaciones booleanas.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Claude Shannon demostró en 1937 que el álgebra de Boole podía aplicarse a circuitos eléctricos con relés. ¡Este descubrimiento de su tesis de maestría fundó la era de las computadoras digitales!" },
    paraQueSirve: "• Comprender las operaciones AND, OR y NOT a nivel matemático\n• Aplicar los teoremas y leyes de Boole para simplificar expresiones\n• Usar las Leyes de De Morgan para transformar circuitos\n• Prepararse para diseñar circuitos lógicos eficientes",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Variables y Operaciones Básicas", contenido: "<p>Los tres pilares del álgebra booleana:</p><ul style='padding-left:1.5rem;'><li><strong>AND (· o ∧):</strong> Salida = 1 solo si TODAS las entradas son 1. Ej: A·B</li><li><strong>OR (+ o ∨):</strong> Salida = 1 si AL MENOS UNA entrada es 1. Ej: A+B</li><li><strong>NOT (¬ o barra):</strong> Invierte el valor. Ej: Ā (A negada)</li><li><strong>Variables:</strong> Solo pueden valer 0 o 1.</li></ul>" },
        { titulo: "2.2 Axiomas y Teoremas Fundamentales", contenido: "<p>Reglas que siempre se cumplen:</p><ul style='padding-left:1.5rem;'><li><strong>Identidad:</strong> A·1 = A, A+0 = A</li><li><strong>Anulación:</strong> A·0 = 0, A+1 = 1</li><li><strong>Idempotencia:</strong> A·A = A, A+A = A</li><li><strong>Complemento:</strong> A·Ā = 0, A+Ā = 1</li><li><strong>Doble negación:</strong> Ā̄ = A</li></ul>" },
        { titulo: "2.3 Leyes de De Morgan", contenido: "<p>Las leyes más poderosas para simplificar:</p><ul style='padding-left:1.5rem;'><li><strong>Primera Ley:</strong> (A·B)̄ = Ā + B̄ (La negación de un AND es un OR de negaciones)</li><li><strong>Segunda Ley:</strong> (A+B)̄ = Ā · B̄ (La negación de un OR es un AND de negaciones)</li><li><strong>Aplicación:</strong> Permite implementar cualquier función usando solo compuertas NAND o solo NOR.</li></ul>" },
        { titulo: "2.4 Simplificación de Expresiones", contenido: "<p>Ejemplo práctico:</p><ul style='padding-left:1.5rem;'><li><strong>Expresión original:</strong> F = A·B + A·B·C + A·B·C·D</li><li><strong>Paso 1 (factorizar):</strong> F = A·B·(1 + C + C·D)</li><li><strong>Paso 2 (teorema A+1=1):</strong> F = A·B·1</li><li><strong>Resultado:</strong> F = A·B (¡Mucho más simple!)</li><li><strong>Beneficio:</strong> Menos compuertas = circuito más barato y rápido.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Binaria", explicacion: "Solo trabaja con dos valores: 0 y 1." },
      { titulo: "Algebraica", explicacion: "Sigue reglas matemáticas estrictas." },
      { titulo: "Simplificable", explicacion: "Las expresiones complejas se pueden reducir." },
      { titulo: "Universal", explicacion: "Toda lógica digital se basa en ella." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Optimización", explicacion: "Permite reducir circuitos complejos a versiones mínimas." },
        { titulo: "Análisis", explicacion: "Facilita predecir el comportamiento de circuitos antes de construirlos." }
      ],
      desventajas: [
        { titulo: "Abstracta", explicacion: "Requiere práctica para dominar las reglas." },
        { titulo: "Limitada", explicacion: "No maneja valores intermedios (solo 0 y 1)." }
      ]
    },
    simulador: {
      titulo: "Simulador: Simplificador de Expresiones Booleanas",
      descripcion: "Ingresa una expresión booleana y observa su simplificación paso a paso",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t2-tema2-booleana.html",
      instrucciones: "Escribe expresiones como 'A·B + A·B·C' y el simulador aplicará las leyes de Boole para simplificarlas, mostrando cada paso."
    },
    cuadroComparativo: {
      titulo: "Leyes de De Morgan vs Álgebra Tradicional",
      columnas: ["Operación", "Álgebra Booleana", "Álgebra Tradicional"],
      filas: [
        ["Negación de producto", "(A·B)̄ = Ā + B̄", "No existe equivalente directo"],
        ["Negación de suma", "(A+B)̄ = Ā · B̄", "No existe equivalente directo"],
        ["Distributiva", "A·(B+C) = A·B + A·C", "Igual que tradicional"],
        ["Conmutativa", "A·B = B·A", "Igual que tradicional"]
      ]
    },
    videos: [
      { titulo: "Álgebra de Boole desde cero", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v2_1", duracion: "18:30" },
      { titulo: "Leyes de De Morgan explicadas con ejemplos", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v2_2", duracion: "14:45" },
      { titulo: "Simplificación de expresiones booleanas", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v2_3", duracion: "16:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-005-2do-t2-3", modulo: "esp-005", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Compuertas Lógicas: Los Ladrillos de la Computación",
    introduccion: "Las compuertas lógicas son circuitos electrónicos que implementan las operaciones del álgebra booleana. Son los 'ladrillos' con los que se construyen todos los dispositivos digitales: desde una calculadora hasta el procesador más potente.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El procesador de tu celular tiene miles de millones de compuertas lógicas microscópicas. Un Intel Core i9 tiene aproximadamente 49 mil millones de transistores, cada uno actuando como parte de una compuerta." },
    paraQueSirve: "• Identificar los símbolos y tablas de verdad de cada compuerta\n• Construir circuitos lógicos combinando compuertas\n• Comprender cómo se implementan físicamente las operaciones booleanas\n• Prepararse para diseñar circuitos más complejos",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Compuertas Básicas: AND, OR, NOT", contenido: "<p>Las tres operaciones fundamentales:</p><ul style='padding-left:1.5rem;'><li><strong>AND (Y):</strong> Salida = 1 solo si todas las entradas son 1. Símbolo: D con entrada plana.</li><li><strong>OR (O):</strong> Salida = 1 si al menos una entrada es 1. Símbolo: Luna creciente.</li><li><strong>NOT (NO):</strong> Invierte la entrada. También llamada 'inversor'. Símbolo: triángulo con círculo.</li><li><strong>CI típico:</strong> 7408 (AND), 7432 (OR), 7404 (NOT).</li></ul>" },
        { titulo: "3.2 Compuertas Universales: NAND y NOR", contenido: "<p>Las más importantes en la práctica:</p><ul style='padding-left:1.5rem;'><li><strong>NAND:</strong> AND seguido de NOT. Salida = 0 solo si todas las entradas son 1.</li><li><strong>NOR:</strong> OR seguido de NOT. Salida = 1 solo si todas las entradas son 0.</li><li><strong>Universalidad:</strong> ¡Cualquier función lógica se puede implementar usando SOLO NAND o SOLO NOR!</li><li><strong>Ventaja:</strong> Los fabricantes producen en masa estas compuertas, abaratando costos.</li></ul>" },
        { titulo: "3.3 Compuertas Especiales: XOR y XNOR", contenido: "<p>Para operaciones más complejas:</p><ul style='padding-left:1.5rem;'><li><strong>XOR (OR Exclusivo):</strong> Salida = 1 si las entradas son DIFERENTES. Usada en sumadores y detectores de paridad.</li><li><strong>XNOR:</strong> Salida = 1 si las entradas son IGUALES. Usada como comparador de igualdad.</li><li><strong>Aplicación clave:</strong> Los sumadores binarios usan XOR para calcular la suma y AND para el acarreo.</li></ul>" },
        { titulo: "3.2 Familias Lógicas: TTL y CMOS", contenido: "<p>Tecnologías de implementación:</p><ul style='padding-left:1.5rem;'><li><strong>TTL (Transistor-Transistor Logic):</strong> Serie 74xx. Rápida pero consume más energía. Opera a 5V.</li><li><strong>CMOS (Complementary MOS):</strong> Serie 4000 y 74HCxx. Bajo consumo, opera con voltajes variables (3-15V).</li><li><strong>Compatibilidad:</strong> No se pueden mezclar directamente sin considerar niveles de voltaje.</li><li><strong>Moderna:</strong> La mayoría de chips actuales son CMOS por su eficiencia energética.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Determinista", explicacion: "Misma entrada siempre produce misma salida." },
      { titulo: "Rápida", explicacion: "Responden en nanosegundos." },
      { titulo: "Escalable", explicacion: "Se pueden combinar para crear circuitos complejos." },
      { titulo: "Estandarizada", explicacion: "Símbolos y números de CI son universales." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confiabilidad", explicacion: "No tienen partes móviles, duran décadas." },
        { titulo: "Miniaturización", explicacion: "Millones de compuertas en un solo chip." }
      ],
      desventajas: [
        { titulo: "Consumo", explicacion: "A altas frecuencias consumen energía significativa." },
        { titulo: "Calor", explicacion: "Millones de compuertas generan calor que debe disiparse." }
      ]
    },
    simulador: {
      titulo: "Simulador: Laboratorio de Compuertas Lógicas",
      descripcion: "Construye circuitos combinando compuertas y observa sus tablas de verdad",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t2-tema3-compuertas.html",
      instrucciones: "Selecciona compuertas (AND, OR, NOT, NAND, NOR, XOR), conecta entradas con interruptores y observa la salida con LEDs. Incluye generador automático de tabla de verdad."
    },
    cuadroComparativo: {
      titulo: "Compuertas Lógicas Principales",
      columnas: ["Compuerta", "Símbolo", "Tabla de Verdad (A,B→Y)", "CI Típico"],
      filas: [
        ["AND", "D", "00→0, 01→0, 10→0, 11→1", "7408"],
        ["OR", "≥1", "00→0, 01→1, 10→1, 11→1", "7432"],
        ["NOT", "1 con círculo", "0→1, 1→0", "7404"],
        ["NAND", "AND con círculo", "00→1, 01→1, 10→1, 11→0", "7400"],
        ["NOR", "OR con círculo", "00→1, 01→0, 10→0, 11→0", "7402"],
        ["XOR", "=1", "00→0, 01→1, 10→1, 11→0", "7486"]
      ]
    },
    videos: [
      { titulo: "Compuertas lógicas explicadas con animaciones", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v3_1", duracion: "16:30" },
      { titulo: "Construyendo circuitos con compuertas 74xx", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v3_2", duracion: "14:45" },
      { titulo: "Diferencias entre TTL y CMOS", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v3_3", duracion: "12:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-005-2do-t2-4", modulo: "esp-005", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Mapas de Karnaugh: Simplificación Visual de Funciones Lógicas",
    introduccion: "Cuando las expresiones booleanas se vuelven complejas, simplificarlas algebraicamente es tedioso y propenso a errores. Los Mapas de Karnaugh (inventados en 1953) ofrecen un método visual e infalible para obtener la expresión mínima.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los Mapas de Karnaugh siguen siendo enseñados en universidades de todo el mundo, a pesar de existir algoritmos computacionales más eficientes. ¿La razón? Desarrollan el pensamiento lógico-visual de los ingenieros." },
    paraQueSirve: "• Representar funciones booleanas de forma visual en mapas de 2, 3 y 4 variables\n• Agrupar unos (o ceros) adyacentes para simplificar\n• Obtener la expresión mínima en forma de suma de productos\n• Diseñar circuitos más económicos y rápidos",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Estructura del Mapa de Karnaugh", contenido: "<p>Una tabla especial con código Gray:</p><ul style='padding-left:1.5rem;'><li><strong>2 variables:</strong> Mapa de 2×2 (4 celdas).</li><li><strong>3 variables:</strong> Mapa de 2×4 (8 celdas).</li><li><strong>4 variables:</strong> Mapa de 4×4 (16 celdas).</li><li><strong>Código Gray:</strong> Los encabezados cambian solo 1 bit entre celdas adyacentes (00, 01, 11, 10).</li><li><strong>Celdas:</strong> Cada celda representa un 'minitérmino' (combinación única de entradas).</li></ul>" },
        { titulo: "4.2 Reglas de Agrupamiento", contenido: "<p>Los 'trucos' para simplificar:</p><ol style='padding-left:1.5rem;'><li><strong>Tamaño:</strong> Los grupos deben tener 1, 2, 4, 8 o 16 celdas (potencias de 2).</li><li><strong>Forma:</strong> Rectangulares o cuadrados.</li><li><strong>Adyacencia:</strong> Las celdas deben ser vecinas (incluyendo bordes opuestos, el mapa es 'toroidal').</li><li><strong>Máximo tamaño:</strong> Haz los grupos más grandes posibles para máxima simplificación.</li><li><strong>Cobertura:</strong> Todos los '1' deben estar en al menos un grupo.</li></ol>" },
        { titulo: "4.3 Lectura de la Expresión Simplificada", contenido: "<p>Cómo traducir grupos a términos:</p><ul style='padding-left:1.5rem;'><li><strong>Grupo de 1 celda:</strong> Conserva las 4 variables (sin simplificación).</li><li><strong>Grupo de 2 celdas:</strong> Elimina 1 variable (la que cambia).</li><li><strong>Grupo de 4 celdas:</strong> Elimina 2 variables.</li><li><strong>Grupo de 8 celdas:</strong> Elimina 3 variables (queda 1 variable).</li><li><strong>Grupo de 16 celdas:</strong> Función constante = 1.</li></ul>" },
        { titulo: "4.4 Condiciones 'No Importa' (Don't Care)", contenido: "<p>Celdas comodín para optimizar:</p><ul style='padding-left:1.5rem;'><li><strong>Símbolo:</strong> 'X' en el mapa.</li><li><strong>Significado:</strong> La salida puede ser 0 o 1, no importa.</li><li><strong>Uso:</strong> Se incluyen en grupos solo si ayudan a simplificar.</li><li><strong>Ejemplo real:</strong> Código BCD solo usa 0000 a 1001; las combinaciones 1010 a 1111 son 'don't care'.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Visual", explicacion: "Se 've' la simplificación en lugar de calcularla." },
      { titulo: "Sistemático", explicacion: "Siempre da el resultado mínimo correcto." },
      { titulo: "Limitado", explicacion: "Práctico hasta 4-5 variables; más allá se usa Quine-McCluskey." },
      { titulo: "Educativo", explicacion: "Desarrolla intuición para el diseño lógico." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad", explicacion: "Más fácil que la simplificación algebraica para humanos." },
        { titulo: "Optimalidad", explicacion: "Garantiza la expresión mínima (cuando se aplica correctamente)." }
      ],
      desventajas: [
        { titulo: "Escalabilidad", explicacion: "No práctico para más de 5-6 variables." },
        { titulo: "Subjetividad", explicacion: "Diferentes agrupamientos pueden dar expresiones equivalentes." }
      ]
    },
    simulador: {
      titulo: "Simulador: Mapas de Karnaugh Interactivo",
      descripcion: "Dibuja tu función en el mapa y obtén la expresión simplificada automáticamente",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t2-tema4-karnaugh.html",
      instrucciones: "Haz clic en las celdas para poner 1s, 0s o Xs. El simulador agrupa automáticamente y muestra la expresión booleana simplificada."
    },
    cuadroComparativo: {
      titulo: "Tamaño de Grupo vs Variables Eliminadas",
      columnas: ["Celdas en el grupo", "Variables eliminadas", "Variables restantes (en 4 vars)", "Ejemplo de término"],
      filas: [
        ["1", "0", "4", "A·B·C·D"],
        ["2", "1", "3", "A·B·C"],
        ["4", "2", "2", "A·B"],
        ["8", "3", "1", "A"],
        ["16", "4", "0", "1 (constante)"]
      ]
    },
    videos: [
      { titulo: "Mapas de Karnaugh de 2 y 3 variables", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v4_1", duracion: "16:30" },
      { titulo: "Mapas de Karnaugh de 4 variables con ejemplos", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v4_2", duracion: "18:45" },
      { titulo: "Condiciones 'No Importa' en Karnaugh", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v4_3", duracion: "12:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-005-2do-t2-5", modulo: "esp-005", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Circuitos Lógicos Combinacionales",
    introduccion: "Los circuitos combinacionales son aquellos cuya salida depende ÚNICAMENTE de las entradas actuales (no tienen memoria). Son la base de calculadoras, decodificadores y sistemas de control digital.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La unidad aritmético-lógica (ALU) de un procesador, que realiza todas las sumas y restas, es un gigantesco circuito combinacional hecho de sumadores y compuertas." },
    paraQueSirve: "• Diseñar circuitos a partir de una tabla de verdad\n• Implementar codificadores y decodificadores\n• Construir multiplexores y demultiplexores\n• Aplicar circuitos combinacionales en proyectos reales",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Diseño a partir de Tabla de Verdad", contenido: "<p>El método sistemático:</p><ol style='padding-left:1.5rem;'><li><strong>Tabla de verdad:</strong> Lista todas las combinaciones de entrada y la salida deseada.</li><li><strong>Expresión canónica:</strong> Suma de minitérminos (para cada fila con salida 1).</li><li><strong>Simplificación:</strong> Usar álgebra booleana o Karnaugh.</li><li><strong>Implementación:</strong> Dibujar el circuito con compuertas.</li></ol>" },
        { titulo: "5.2 Codificadores y Decodificadores", contenido: "<p>Traductores entre sistemas:</p><ul style='padding-left:1.5rem;'><li><strong>Codificador:</strong> Convierte una entrada activa (ej. tecla presionada) en código binario. Ej: Codificador 8 a 3 líneas.</li><li><strong>Decodificador:</strong> Convierte código binario en una salida activa. Ej: Decodificador 3 a 8 líneas, usado para seleccionar chips de memoria.</li><li><strong>Decodificador BCD a 7 segmentos:</strong> El CI 7447 convierte un número BCD (0-9) en las señales para encender los segmentos correctos de un display.</li></ul>" },
        { titulo: "5.3 Multiplexores (MUX)", contenido: "<p>El 'switch' digital:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Selecciona una de varias entradas y la dirige a una sola salida, según las líneas de selección.</li><li><strong>Ejemplo:</strong> MUX 4 a 1 tiene 4 entradas de datos, 2 de selección y 1 salida.</li><li><strong>Aplicación:</strong> Compartir un canal de comunicación entre múltiples fuentes (como en telecomunicaciones).</li><li><strong>CI típico:</strong> 74157 (MUX 2 a 1), 74151 (MUX 8 a 1).</li></ul>" },
        { titulo: "5.4 Demultiplexores y Comparadores", contenido: "<p>Operaciones complementarias:</p><ul style='padding-left:1.5rem;'><li><strong>Demultiplexor (DEMUX):</strong> Lo opuesto al MUX. Toma una entrada y la dirige a una de varias salidas según selección.</li><li><strong>Comparador de magnitud:</strong> Compara dos números binarios y indica si A>B, A=B o A<B. CI típico: 7485 (4 bits).</li><li><strong>Sumador:</strong> El circuito combinacional más importante. El 7483 suma dos números de 4 bits con acarreo.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Sin memoria", explicacion: "La salida solo depende de las entradas actuales." },
      { titulo: "Instantáneo", explicacion: "Responde inmediatamente a cambios en las entradas." },
      { titulo: "Determinista", explicacion: "Mismas entradas = misma salida siempre." },
      { titulo: "Componible", explicacion: "Se pueden conectar en cascada para funciones complejas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Velocidad", explicacion: "No tienen delay de estados internos." },
        { titulo: "Simplicidad", explicacion: "Fáciles de analizar y diseñar." }
      ],
      desventajas: [
        { titulo: "Sin memoria", explicacion: "No pueden 'recordar' estados anteriores." },
        { titulo: "Complejidad crece", explicacion: "Para n entradas, se necesitan hasta 2ⁿ minitérminos." }
      ]
    },
    simulador: {
      titulo: "Simulador: Laboratorio de Circuitos Combinacionales",
      descripcion: "Diseña y prueba codificadores, decodificadores y multiplexores",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t2-tema5-combinacionales.html",
      instrucciones: "Selecciona el tipo de circuito (MUX, DEMUX, Codificador, Decodificador), configura las entradas y observa las salidas en tiempo real."
    },
    cuadroComparativo: {
      titulo: "Circuitos Combinacionales Comunes",
      columnas: ["Circuito", "Entradas", "Salidas", "Función"],
      filas: [
        ["Sumador 4 bits", "8 (A0-A3, B0-B3)", "5 (S0-S3, Cout)", "Suma dos números"],
        ["MUX 4:1", "6 (4 datos + 2 sel)", "1", "Selecciona 1 de 4 entradas"],
        ["Decodificador 3:8", "3", "8", "Activa 1 de 8 salidas"],
        ["Comparador 4 bits", "8 (A0-A3, B0-B3)", "3 (A>B, A=B, A<B)", "Compara dos números"]
      ]
    },
    videos: [
      { titulo: "Diseño de circuitos combinacionales paso a paso", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v5_1", duracion: "18:30" },
      { titulo: "Multiplexores y Demultiplexores explicados", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v5_2", duracion: "16:45" },
      { titulo: "Decodificador BCD a 7 segmentos", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v5_3", duracion: "14:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-005-2do-t2-6", modulo: "esp-005", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Flip-Flops y Latches: El Bit de Memoria Digital",
    introduccion: "A diferencia de los circuitos combinacionales, los circuitos secuenciales tienen 'memoria': pueden recordar estados anteriores. El flip-flop es el circuito más simple que puede almacenar 1 bit de información, y es la base de toda la memoria digital.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La memoria RAM de tu computadora está formada por miles de millones de flip-flops. Cada flip-flop almacena 1 bit: 8 flip-flops = 1 byte, 1024 bytes = 1 KB, y así sucesivamente." },
    paraQueSirve: "• Comprender la diferencia entre latch y flip-flop\n• Analizar el funcionamiento de los flip-flops SR, D, JK y T\n• Entender el concepto de 'reloj' (clock) en circuitos secuenciales\n• Diseñar circuitos que 'recuerden' estados",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Latch SR (Set-Reset)", contenido: "<p>El circuito de memoria más básico:</p><ul style='padding-left:1.5rem;'><li><strong>Construcción:</strong> Dos compuertas NOR (o NAND) cruzadas con realimentación.</li><li><strong>Entradas:</strong> S (Set, pone Q=1) y R (Reset, pone Q=0).</li><li><strong>Salidas:</strong> Q y Q̄ (complementaria).</li><li><strong>Problema:</strong> Estado prohibido cuando S=R=1 (salida impredecible).</li><li><strong>Limitación:</strong> Es 'transparente' - cambia mientras las entradas están activas.</li></ul>" },
        { titulo: "6.2 Flip-Flop D (Data)", contenido: "<p>La solución al problema del latch:</p><ul style='padding-left:1.5rem;'><li><strong>Entrada única:</strong> D (Data). En el flanco del reloj, Q toma el valor de D.</li><li><strong>Control por reloj:</strong> Solo cambia en el flanco (subida o bajada) del clock.</li><li><strong>Ventaja:</strong> Elimina el estado prohibido y es predecible.</li><li><strong>Uso:</strong> Registradores, memorias, transferencia de datos síncrona.</li><li><strong>CI típico:</strong> 7474 (dual D flip-flop).</li></ul>" },
        { titulo: "6.3 Flip-Flop JK", contenido: "<p>El flip-flop universal:", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Entradas:</strong> J (como Set) y K (como Reset).</li><li><strong>Ventaja sobre SR:</strong> Cuando J=K=1, la salida TOGGLA (se invierte), no es estado prohibido.</li><li><strong>Versatilidad:</strong> Puede configurarse como D, T o SR.</li><li><strong>CI típico:</strong> 7476 (dual JK flip-flop con preset y clear).</li><li><strong>Aplicación:</strong> Contadores, registros de desplazamiento.</li></ul>" },
        { titulo: "6.4 Flip-Flop T (Toggle)", contenido: "<p>El más simple para contar:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Cada pulso de reloj invierte la salida (0→1→0→1...).</li><li><strong>Implementación:</strong> Un JK con J=K=1, o un D con D conectado a Q̄.</li><li><strong>Aplicación principal:</strong> Contadores binarios (cada flip-flop divide la frecuencia entre 2).</li><li><strong>Ejemplo:</strong> 4 flip-flops T en cascada = contador de 0 a 15 (4 bits).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Secuencial", explicacion: "La salida depende de entradas Y del estado anterior." },
      { titulo: "Biestable", explicacion: "Tiene dos estados estables (0 y 1)." },
      { titulo: "Síncrono", explicacion: "Los flip-flops cambian con el reloj." },
      { titulo: "Memoria", explicacion: "Almacena 1 bit de información." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Almacenamiento", explicacion: "Permite construir memorias y registros." },
        { titulo: "Sincronización", explicacion: "El reloj coordina cambios en todo el sistema." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere análisis de estados y tiempos." },
        { titulo: "Consumo", explicacion: "Cada flip-flop consume energía continuamente." }
      ]
    },
    simulador: {
      titulo: "Simulador: Flip-Flops Interactivos",
      descripcion: "Prueba el comportamiento de SR, D, JK y T con entradas controlables",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t2-tema6-flipflops.html",
      instrucciones: "Selecciona el tipo de flip-flop, cambia las entradas con interruptores, genera pulsos de reloj y observa cómo cambia Q y Q̄."
    },
    cuadroComparativo: {
      titulo: "Tipos de Flip-Flops",
      columnas: ["Tipo", "Entradas", "Función principal", "Estado prohibido"],
      filas: [
        ["SR", "S, R", "Set/Reset básico", "Sí (S=R=1 en NOR)"],
        ["D", "D", "Almacenar dato", "No"],
        ["JK", "J, K", "Universal (toggle en J=K=1)", "No"],
        ["T", "T", "Toggle (inversión)", "No"]
      ]
    },
    videos: [
      { titulo: "Flip-Flops explicados desde cero", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v6_1", duracion: "18:30" },
      { titulo: "Diferencias entre latch y flip-flop", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v6_2", duracion: "14:45" },
      { titulo: "Flip-Flop JK: el universal", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v6_3", duracion: "16:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-005-2do-t2-7", modulo: "esp-005", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Contadores Digitales: De 0 a N y Más Allá",
    introduccion: "Los contadores son circuitos secuenciales que avanzan por una secuencia de estados con cada pulso de reloj. Son el 'corazón' de relojes digitales, temporizadores, frecuencímetros y sistemas de control.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El reloj de tu computadora funciona con un cristal de cuarzo de 32,768 Hz. Un contador de 15 bits divide esta frecuencia exactamente entre 32,768 para obtener 1 pulso por segundo (1 Hz). ¡Así marca el tiempo tu PC!" },
    paraQueSirve: "• Diferenciar entre contadores asíncronos (ripple) y síncronos\n• Diseñar contadores módulo N (de 0 a N-1)\n• Implementar contadores ascendentes y descendentes\n• Aplicar contadores en proyectos reales (relojes, frecuencímetros)",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Contadores Asíncronos (Ripple)", contenido: "<p>Los más simples pero con limitaciones:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Cada flip-flop se dispara con la salida del anterior (efecto dominó).</li><li><strong>Ventaja:</strong> Circuito simple, pocos componentes.</li><li><strong>Desventaja:</strong> 'Retardo de propagación' acumulado - los bits no cambian simultáneamente.</li><li><strong>Límite:</strong> No aptos para altas frecuencias (el retardo causa errores).</li><li><strong>Ejemplo:</strong> Contador de 4 bits con flip-flops T: cuenta de 0000 a 1111 (0 a 15).</li></ul>" },
        { titulo: "7.2 Contadores Síncronos", contenido: "<p>La solución profesional:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Todos los flip-flops reciben el mismo reloj simultáneamente.</li><li><strong>Ventaja:</strong> Sin retardo de propagación, apto para altas frecuencias.</li><li><strong>Desventaja:</strong> Requiere más lógica combinacional (compuertas adicionales).</li><li><strong>CI típicos:</strong> 74163 (contador síncrono 4 bits), 74193 (ascendente/descendente).</li><li><strong>Aplicación:</strong> Microprocesadores, sistemas de comunicación digital.</li></ul>" },
        { titulo: "7.3 Contadores Módulo N", contenido: "<p>Contadores personalizados:</p><ul style='padding-left:1.5rem;'><li><strong>Concepto:</strong> Un contador que cuenta de 0 a N-1 y luego vuelve a 0.</li><li><strong>Método:</strong> Usar compuertas para detectar el estado N y generar un 'reset'.</li><li><strong>Ejemplo:</strong> Contador módulo 10 (0-9) para displays BCD. Se resetea al llegar a 1010 (10).</li><li><strong>Aplicación:</strong> Relojes (módulo 60 para segundos/minutos, módulo 24 para horas).</li></ul>" },
        { titulo: "7.4 Contadores en Cascada y Aplicaciones", contenido: "<p>Extendiendo el rango:</p><ul style='padding-left:1.5rem;'><li><strong>Cascada:</strong> Conectar la salida 'carry' de un contador a la entrada 'clock' del siguiente.</li><li><strong>Ejemplo:</strong> Dos contadores de 4 bits en cascada = contador de 8 bits (0 a 255).</li><li><strong>Aplicaciones:</strong><ul><li>Relojes digitales (segundos, minutos, horas).</li><li>Frecuencímetros (cuentan pulsos en un tiempo fijo).</li><li>Generadores de secuencias.</li><li>Divisores de frecuencia.</li></ul></li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Secuencial", explicacion: "Avanza por estados en orden." },
      { titulo: "Cíclico", explicacion: "Vuelve al inicio después del máximo." },
      { titulo: "Sincronizado", explicacion: "Cambia con cada pulso de reloj." },
      { titulo: "Configurable", explicacion: "Se puede diseñar para cualquier módulo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Versatilidad", explicacion: "Sirven para medir tiempo, frecuencia, eventos." },
        { titulo: "Precisión", explicacion: "Con cristal de cuarzo, extremadamente exactos." }
      ],
      desventajas: [
        { titulo: "Retardo", explicacion: "Los asíncronos tienen limitaciones de velocidad." },
        { titulo: "Complejidad", explicacion: "Los síncronos requieren más diseño." }
      ]
    },
    simulador: {
      titulo: "Simulador: Contador Digital Visual",
      descripcion: "Observa cómo cuenta un flip-flop tras otro en tiempo real",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t2-tema7-contadores.html",
      instrucciones: "Genera pulsos de reloj manualmente o automáticos. Observa cómo cambian los bits Q0, Q1, Q2, Q3. Configura el módulo (hasta qué número cuenta antes de resetearse)."
    },
    cuadroComparativo: {
      titulo: "Contador Asíncrono vs Síncrono",
      columnas: ["Característica", "Asíncrono (Ripple)", "Síncrono"],
      filas: [
        ["Reloj", "Cada FF con salida del anterior", "Todos con el mismo reloj"],
        ["Velocidad máxima", "Baja (retardo acumulado)", "Alta"],
        ["Complejidad", "Simple", "Requiere lógica adicional"],
        ["Uso típico", "Bajas frecuencias, educativos", "Sistemas digitales reales"]
      ]
    },
    videos: [
      { titulo: "Contadores digitales desde cero", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v7_1", duracion: "18:30" },
      { titulo: "Diseño de contador módulo N", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v7_2", duracion: "16:45" },
      { titulo: "Contadores síncronos vs asíncronos", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v7_3", duracion: "14:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-005-2do-t2-8", modulo: "esp-005", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Registros de Desplazamiento: Memoria Serial",
    introduccion: "Los registros de desplazamiento son cadenas de flip-flops que permiten almacenar y mover datos bit a bit. Son esenciales para convertir entre comunicación serial (un cable) y paralela (múltiples cables), y para crear efectos visuales como luces secuenciales.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las luces secuenciales de los autos KITT (El Auto Fantástico) y los letreros LED de 'bienvenida' en las tiendas usan registros de desplazamiento para mover el patrón de luces bit a bit." },
    paraQueSirve: "• Comprender los 4 tipos de registros de desplazamiento\n• Implementar conversión serial-paralelo y paralelo-serial\n• Diseñar secuencias de LEDs y efectos visuales\n• Entender la comunicación SPI usada en microcontroladores",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Registro Serie-Serie (SISO)", contenido: "<p>El más básico:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Los datos entran bit a bit por un extremo y salen bit a bit por el otro.</li><li><strong>Uso:</strong> Retardo digital (delay line). Cada bit tarda N pulsos de reloj en atravesar el registro.</li><li><strong>Ejemplo:</strong> Registro de 8 bits SISO: un bit tarda 8 pulsos en salir.</li></ul>" },
        { titulo: "8.2 Registro Serie-Paralelo (SIPO)", contenido: "<p>Conversión serial a paralelo:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Los datos entran bit a bit, pero todas las salidas están disponibles simultáneamente.</li><li><strong>Aplicación estrella:</strong> El CI 74HC595, usado para controlar 8 LEDs (o más en cascada) con solo 3 pines del microcontrolador.</li><li><strong>Ventaja:</strong> Ahorra pines en microcontroladores.</li><li><strong>Uso real:</strong> Expandir salidas de Arduino, controlar matrices de LEDs.</li></ul>" },
        { titulo: "8.3 Registro Paralelo-Serie (PISO)", contenido: "<p>Conversión paralelo a serial:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Se cargan todos los bits en paralelo, luego se leen bit a bit.</li><li><strong>Aplicación estrella:</strong> El CI 74HC165, usado para leer 8 botones con solo 3 pines.</li><li><strong>Ventaja:</strong> Ahorra pines de entrada en microcontroladores.</li><li><strong>Uso real:</strong> Expandir entradas de Arduino, leer teclados matriciales.</li></ul>" },
        { titulo: "8.4 Registro Paralelo-Paralelo (PIPO)", contenido: "<p>Almacenamiento temporal:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Carga y lectura en paralelo. Esencialmente es un registro de almacenamiento.</li><li><strong>Aplicación:</strong> Buffers de datos, registros de propósito general en CPUs.</li><li><strong>CI típico:</strong> 74175 (4-bit D flip-flop con reset).</li><li><strong>Relación con memorias:</strong> Es la base de los registros internos de los microprocesadores.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Desplazable", explicacion: "Los bits se mueven posición por posición." },
      { titulo: "Síncrono", explicacion: "Cada desplazamiento ocurre con un pulso de reloj." },
      { titulo: "Versátil", explicacion: "4 configuraciones para diferentes necesidades." },
      { titulo: "Escalable", explicacion: "Se pueden concatenar para más bits." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de pines", explicacion: "Permite controlar muchos dispositivos con pocas líneas." },
        { titulo: "Comunicación", explicacion: "Base de protocolos seriales como SPI." }
      ],
      desventajas: [
        { titulo: "Velocidad", explicacion: "Transmitir N bits requiere N pulsos de reloj." },
        { titulo: "Complejidad", explicacion: "Requiere entender el timing de los pulsos." }
      ]
    },
    simulador: {
      titulo: "Simulador: Registro de Desplazamiento con LEDs",
      descripcion: "Visualiza cómo los bits se desplazan a través de flip-flops",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t2-tema8-registros.html",
      instrucciones: "Carga un valor binario y observa cómo se desplaza bit a bit con cada pulso de reloj. Incluye modo 'luces secuenciales' tipo KITT."
    },
    cuadroComparativo: {
      titulo: "Los 4 Tipos de Registros",
      columnas: ["Tipo", "Entrada", "Salida", "Aplicación típica"],
      filas: [
        ["SISO", "Serial", "Serial", "Línea de retardo"],
        ["SIPO", "Serial", "Paralelo", "74HC595, expandir salidas"],
        ["PISO", "Paralelo", "Serial", "74HC165, expandir entradas"],
        ["PIPO", "Paralelo", "Paralelo", "Registros de CPU"]
      ]
    },
    videos: [
      { titulo: "Registros de desplazamiento explicados", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v8_1", duracion: "16:30" },
      { titulo: "Usando el 74HC595 con Arduino", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v8_2", duracion: "18:45" },
      { titulo: "Comunicación SPI y registros", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v8_3", duracion: "14:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-005-2do-t2-9", modulo: "esp-005", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Memorias Digitales: ROM, RAM, EEPROM y Flash",
    introduccion: "Las memorias son circuitos que almacenan grandes cantidades de datos de forma organizada. Desde el BIOS de tu computadora hasta las fotos en tu celular, todo se guarda en algún tipo de memoria digital.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El primer chip de memoria RAM (Intel 1103, 1970) almacenaba 1024 bits (1 Kbit). Hoy, un módulo RAM común tiene 8 GB = 68,719,476,736 bits. ¡68 millones de veces más en 50 años!" },
    paraQueSirve: "• Diferenciar entre memorias volátiles y no volátiles\n• Comprender la organización de una memoria (direcciones, datos)\n• Identificar los tipos de memoria y sus aplicaciones\n• Entender cómo funciona la memoria en microcontroladores",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Conceptos Básicos de Memoria", contenido: "<p>Organización fundamental:</p><ul style='padding-left:1.5rem;'><li><strong>Celda:</strong> Almacena 1 bit (un flip-flop o un capacitor).</li><li><strong>Palabra:</strong> Grupo de bits (típicamente 8, 16, 32 o 64) que se leen/escriben juntos.</li><li><strong>Dirección:</strong> Número único que identifica cada palabra en la memoria.</li><li><strong>Capacidad:</strong> Número de direcciones × tamaño de palabra. Ej: 1K × 8 = 8 Kbits = 1 KByte.</li><li><strong>Bus de datos:</strong> Líneas por donde entran/salen los datos.</li><li><strong>Bus de direcciones:</strong> Líneas que especifican qué palabra leer/escribir.</li></ul>" },
        { titulo: "9.2 Memorias Volátiles: RAM", contenido: "<p>Pierden datos al apagar:</p><ul style='padding-left:1.5rem;'><li><strong>SRAM (Static RAM):</strong> Usa flip-flops. Rápida, cara. Usada en caché de CPUs.</li><li><strong>DRAM (Dynamic RAM):</strong> Usa capacitores. Necesita 'refresco' periódico. Más densa y barata. Usada en RAM principal de PCs.</li><li><strong>Características:</strong> Lectura y escritura rápida, acceso aleatorio (cualquier dirección en mismo tiempo).</li><li><strong>CI típicos:</strong> 6264 (SRAM 8K×8), 4164 (DRAM 64K×1).</li></ul>" },
        { titulo: "9.3 Memorias No Volátiles: ROM y Derivadas", contenido: "<p>Mantienen datos sin energía:</p><ul style='padding-left:1.5rem;'><li><strong>ROM (Mask ROM):</strong> Grabada en fábrica, no modificable. Para firmware fijo.</li><li><strong>PROM:</strong> Programable una vez por el usuario (con fusibles).</li><li><strong>EPROM:</strong> Borrable con luz UV (ventana de cuarzo en el chip). Re-programable.</li><li><strong>EEPROM:</strong> Borrable eléctricamente, byte por byte. Lenta pero flexible. Usada para configuraciones.</li><li><strong>Flash:</strong> Como EEPROM pero se borra en bloques. Más rápida. Usada en USB, SSD, celulares.</li></ul>" },
        { titulo: "9.4 Jerarquía de Memoria en un Sistema", contenido: "<p>Velocidad vs Capacidad vs Costo:</p><ul style='padding-left:1.5rem;'><li><strong>Registros (CPU):</strong> Más rápidos, pocos bytes, carísimos.</li><li><strong>Caché L1/L2 (SRAM):</strong> Muy rápidos, KB a MB, caros.</li><li><strong>RAM principal (DRAM):</strong> Rápidos, GB, costo medio.</li><li><strong>Almacenamiento (Flash/SSD/HDD):</strong> Lentos, TB, baratos.</li><li><strong>Principio:</strong> Lo más usado va en la memoria más rápida (localidad de referencia).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Organizada", explicacion: "Datos en direcciones específicas." },
      { titulo: "Accesible", explicacion: "Lectura/escritura controlada por señales." },
      { titulo: "Jerárquica", explicacion: "Diferentes tipos para diferentes necesidades." },
      { titulo: "Escalable", explicacion: "Se pueden combinar chips para más capacidad." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Capacidad", explicacion: "Almacenan enormes cantidades de información." },
        { titulo: "Velocidad", explicacion: "Las RAM modernas operan a GHz." }
      ],
      desventajas: [
        { titulo: "Volatilidad", explicacion: "La RAM pierde datos sin energía." },
        { titulo: "Costo", explicacion: "La memoria rápida es cara." }
      ]
    },
    simulador: {
      titulo: "Simulador: Memoria RAM Interactiva",
      descripcion: "Lee y escribe datos en una memoria RAM virtual",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t2-tema9-memorias.html",
      instrucciones: "Selecciona una dirección, escribe un dato, y observa cómo se almacena. Incluye visualización de bus de direcciones y bus de datos."
    },
    cuadroComparativo: {
      titulo: "Tipos de Memoria Digital",
      columnas: ["Tipo", "Volatil", "Escritura", "Velocidad", "Uso típico"],
      filas: [
        ["SRAM", "Sí", "Rápida", "Muy alta", "Caché CPU"],
        ["DRAM", "Sí", "Media", "Alta", "RAM de PC"],
        ["EEPROM", "No", "Lenta (byte)", "Baja", "Configuraciones"],
        ["Flash", "No", "Media (bloques)", "Media", "USB, SSD, celulares"],
        ["ROM", "No", "Nunca (fábrica)", "Alta lectura", "Firmware fijo"]
      ]
    },
    videos: [
      { titulo: "Memorias digitales: ROM, RAM, EEPROM", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v9_1", duracion: "18:30" },
      { titulo: "Cómo funciona la memoria RAM", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v9_2", duracion: "16:45" },
      { titulo: "Jerarquía de memoria en computadoras", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v9_3", duracion: "14:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-005-2do-t2-10", modulo: "esp-005", nivel: "2do", trimestre: 2, unidad: 2,
    titulo: "Práctica Integradora T2: Sistema de Alarma Lógica",
    introduccion: "Es hora de integrar todo lo aprendido en Electrónica Digital. Diseñarás y construirás un sistema de alarma lógico que use compuertas, flip-flops, contadores y displays, aplicando todos los conceptos del trimestre.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los sistemas de alarma comerciales modernos usan microcontroladores, pero sus principios lógicos (compuertas AND/OR para sensores, flip-flops para memorizar activación, contadores para delays) son exactamente los que aprenderás en este proyecto." },
    paraQueSirve: "• Integrar conocimientos de sistemas numéricos, compuertas y circuitos secuenciales\n• Diseñar un sistema digital completo desde la tabla de verdad\n• Implementar el circuito en protoboard con CIs reales\n• Documentar y presentar un proyecto técnico",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Especificaciones del Proyecto", contenido: "<p>Requisitos del sistema de alarma:</p><ul style='padding-left:1.5rem;'><li><strong>Entradas:</strong> 3 sensores (puerta, ventana, movimiento) + interruptor de activación.</li><li><strong>Salidas:</strong> Sirena (LED + buzzer), display de zona activada, contador de activaciones.</li><li><strong>Comportamiento:</strong> Al activarse un sensor con el sistema armado, la alarma suena y muestra qué zona fue.</li><li><strong>Reset:</strong> Botón para silenciar y reiniciar el contador.</li></ul>" },
        { titulo: "10.2 Diseño Lógico", contenido: "<p>De la especificación al circuito:</p><ol style='padding-left:1.5rem;'><li><strong>Tabla de verdad:</strong> Definir todas las combinaciones de entradas y salidas deseadas.</li><li><strong>Mapas de Karnaugh:</strong> Simplificar las expresiones de cada salida.</li><li><strong>Diagrama lógico:</strong> Dibujar el circuito con compuertas (AND, OR, NOT, XOR).</li><li><strong>Selección de CIs:</strong> 7408 (AND), 7432 (OR), 7404 (NOT), 7474 (D-FF), 7493 (contador), 7447 (decodificador).</li></ol>" },
        { titulo: "10.3 Implementación Física", contenido: "<p>Construcción en protoboard:</p><ul style='padding-left:1.5rem;'><li><strong>Alimentación:</strong> Fuente regulada de 5V (usando 7805).</li><li><strong>Entradas:</strong> Interruptores DIP o botones con resistencias pull-down.</li><li><strong>Salidas:</strong> LEDs con resistencias de 330Ω, buzzer piezoeléctrico.</li><li><strong>Display:</strong> Display de 7 segmentos cátodo común con CI 7447.</li><li><strong>Organización:</strong> Cables de colores (rojo=Vcc, negro=GND, otros=señales).</li></ul>" },
        { titulo: "10.4 Pruebas y Documentación", contenido: "<p>Validación del sistema:</p><ul style='padding-left:1.5rem;'><li><strong>Prueba unitaria:</strong> Verificar cada compuerta y flip-flop individualmente.</li><li><strong>Prueba de integración:</strong> Probar el sistema completo con todas las combinaciones.</li><li><strong>Documentación:</strong> Diagrama esquemático, tabla de verdad, fotos del circuito, lista de materiales.</li><li><strong>Presentación:</strong> Demostración funcional explicando el diseño y las decisiones tomadas.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Combina todos los temas del trimestre." },
      { titulo: "Práctico", explicacion: "Circuito real con CIs y componentes físicos." },
      { titulo: "Funcional", explicacion: "Resuelve un problema real (seguridad)." },
      { titulo: "Documentado", explicacion: "Requiere informe técnico completo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Aprendizaje profundo", explicacion: "Integra teoría y práctica de forma significativa." },
        { titulo: "Portafolio", explicacion: "Proyecto demostrable para futuros empleadores." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere planificación cuidadosa." },
        { titulo: "Tiempo", explicacion: "El diseño, construcción y depuración toman varias sesiones." }
      ]
    },
    simulador: {
      titulo: "Simulador: Diseño de Alarma Lógica",
      descripcion: "Diseña y prueba el sistema de alarma antes de construirlo físicamente",
      tipo: "interactivo",
      url: "simuladores/esp-005-electricidad/2do-t2-tema10-alarma.html",
      instrucciones: "Configura las entradas (sensores), observa las salidas (sirena, display) y verifica que el comportamiento coincida con la tabla de verdad diseñada."
    },
    cuadroComparativo: {
      titulo: "Componentes del Proyecto",
      columnas: ["Función", "CI Sugerido", "Cantidad", "Propósito"],
      filas: [
        ["Compuertas AND", "7408", "1", "Lógica de activación"],
        ["Compuertas OR", "7432", "1", "Combinar sensores"],
        ["Inversores", "7404", "1", "Negaciones necesarias"],
        ["Flip-Flop D", "7474", "1", "Memorizar estado de alarma"],
        ["Contador", "7493", "1", "Contar activaciones"],
        ["Decodificador BCD-7seg", "7447", "1", "Mostrar zona en display"]
      ]
    },
    videos: [
      { titulo: "Diseño de circuito de alarma paso a paso", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v10_1", duracion: "22:30" },
      { titulo: "Implementación en protoboard con CIs 74xx", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v10_2", duracion: "18:45" },
      { titulo: "Depuración de circuitos digitales", url: "https://www.youtube.com/watch?v=esp005_2do_t2_v10_3", duracion: "14:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-2do-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];