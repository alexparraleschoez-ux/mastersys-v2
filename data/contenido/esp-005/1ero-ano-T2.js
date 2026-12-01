/**
 * ESP-005: Fundamentos de Electricidad y Electrónica
 * Nivel: 1ro BTI | Trimestre 2
 * 10 temas de Análisis de Circuitos, Potencia y Componentes Pasivos
 */

export const temasEsp005_1ro_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-005-1ro-t2-1", modulo: "esp-005", nivel: "1ro", trimestre: 2, unidad: 2,
    titulo: "Circuitos en Serie: Análisis y Características",
    introduccion: "El circuito en serie es la configuración más básica. Sus componentes están conectados uno tras otro, formando un único camino para la corriente. Entender este circuito es la base para analizar configuraciones más complejas.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las luces navideñas antiguas estaban en serie. Si una bombilla se fundía, el circuito se abría y todas se apagaban. ¡Hoy en día se usan en paralelo o con diodos de derivación para evitar este problema!" },
    paraQueSirve: "• Calcular la resistencia total en serie\n• Determinar la corriente única que fluye por el circuito\n• Calcular la caída de voltaje en cada componente\n• Identificar fallas por circuito abierto",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Características del Circuito en Serie", contenido: "<p>Reglas de oro:</p><ul style='padding-left:1.5rem;'><li><strong>Corriente:</strong> Es la misma en todos los componentes (I_total = I1 = I2 = I3).</li><li><strong>Voltaje:</strong> Se divide entre los componentes. La suma de las caídas de voltaje es igual al voltaje de la fuente (V_total = V1 + V2 + V3).</li><li><strong>Resistencia:</strong> Se suman directamente (R_total = R1 + R2 + R3).</li></ul>" },
        { titulo: "1.2 Aplicación de la Ley de Ohm en Serie", contenido: "<p>Pasos para resolver:</p><ol style='padding-left:1.5rem;'><li>Calcular la resistencia total (Rt).</li><li>Calcular la corriente total usando la fuente: It = V_fuente / Rt.</li><li>Calcular la caída de voltaje en cada resistencia: Vn = It × Rn.</li><li>Verificar que la suma de voltajes sea igual a la fuente.</li></ol>" },
        { titulo: "1.3 El Divisor de Voltaje", contenido: "<p>Una regla práctica para series:</p><ul style='padding-left:1.5rem;'><li>El voltaje en una resistencia es proporcional a su valor.</li><li>Fórmula: Vx = (Rx / R_total) × V_fuente.</li><li>Aplicación: Crear referencias de voltaje o alimentar sensores.</li></ul>" },
        { titulo: "1.4 Efecto de un Circuito Abierto en Serie", contenido: "<p>Si un componente falla (se abre):</p><ul style='padding-left:1.5rem;'><li>La corriente se vuelve cero en todo el circuito.</li><li>El voltaje de la fuente aparece completo en los terminales del componente abierto.</li><li>El voltaje en los componentes sanos es cero.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Un camino", explicacion: "Solo existe una trayectoria para los electrones." },
      { titulo: "Aditivo", explicacion: "Las resistencias se suman, aumentando la oposición total." },
      { titulo: "Vulnerable", explicacion: "Una sola falla apaga todo el circuito." },
      { titulo: "Predictible", explicacion: "Fácil de calcular y analizar." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Simplicidad", explicacion: "Fácil de armar y calcular." },
        { titulo: "Protección", explicacion: "Un fusible en serie protege a todo el circuito." }
      ],
      desventajas: [
        { titulo: "Fallo en cascada", explicacion: "Si un componente falla, todo deja de funcionar." },
        { titulo: "Caída de voltaje", explicacion: "Agregar más componentes reduce el voltaje disponible para cada uno." }
      ]
    },
    simulador: {
      titulo: "Simulador: Circuito en Serie Interactivo",
      descripcion: "Agrega resistencias y observa cómo se divide el voltaje",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t2-tema1-serie.html",
      instrucciones: "Modifica los valores de las resistencias y observa cómo cambia la corriente total y las caídas de voltaje en cada componente."
    },
    cuadroComparativo: {
      titulo: "Resumen de Fórmulas en Serie",
      columnas: ["Magnitud", "Fórmula", "Regla"],
      filas: [
        ["Resistencia Total", "Rt = R1 + R2 + R3", "Siempre mayor que la resistencia más grande"],
        ["Corriente", "It = I1 = I2 = I3", "Constante en todo el circuito"],
        ["Voltaje", "Vt = V1 + V2 + V3", "Se divide proporcionalmente"]
      ]
    },
    videos: [
      { titulo: "Análisis de circuitos en serie paso a paso", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v1_1", duracion: "15:30" },
      { titulo: "Regla del divisor de voltaje explicada", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v1_2", duracion: "12:45" },
      { titulo: "Qué pasa si se abre un circuito en serie", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v1_3", duracion: "10:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-005-1ro-t2-2", modulo: "esp-005", nivel: "1ro", trimestre: 2, unidad: 2,
    titulo: "Circuitos en Paralelo: Análisis y Características",
    introduccion: "En un circuito en paralelo, los componentes están conectados entre los mismos dos puntos (nodos), creando múltiples caminos para la corriente. Es la configuración más usada en instalaciones eléctricas y electrónicas.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Todas las tomas de corriente de tu casa están en paralelo. Por eso puedes encender la TV sin que se apague la luz de la cocina, y todas reciben los mismos 120V o 220V." },
    paraQueSirve: "• Calcular la resistencia equivalente en paralelo\n• Determinar cómo se divide la corriente total\n• Comprender por qué el voltaje es el mismo en todas las ramas\n• Analizar el efecto de un cortocircuito o circuito abierto en paralelo",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Características del Circuito en Paralelo", contenido: "<p>Reglas de oro:</p><ul style='padding-left:1.5rem;'><li><strong>Voltaje:</strong> Es el mismo en todas las ramas (V_total = V1 = V2 = V3).</li><li><strong>Corriente:</strong> Se divide entre las ramas. La suma de las corrientes de rama es igual a la corriente total (It = I1 + I2 + I3).</li><li><strong>Resistencia:</strong> La resistencia total es siempre menor que la resistencia más pequeña del circuito.</li></ul>" },
        { titulo: "2.2 Cálculo de la Resistencia Total", contenido: "<p>Fórmulas según el caso:</p><ul style='padding-left:1.5rem;'><li><strong>Método general:</strong> 1/Rt = 1/R1 + 1/R2 + 1/R3...</li><li><strong>Dos resistencias:</strong> Rt = (R1 × R2) / (R1 + R2) (Producto sobre suma).</li><li><strong>Resistencias iguales:</strong> Rt = R / n (donde n es el número de resistencias).</li></ul>" },
        { titulo: "2.3 El Divisor de Corriente", contenido: "<p>La corriente toma el camino de menor resistencia:</p><ul style='padding-left:1.5rem;'><li>La rama con menor resistencia tendrá mayor corriente.</li><li>Fórmula para dos ramas: I1 = It × (R2 / (R1 + R2)).</li><li>Aplicación: Proteger componentes sensibles o crear fuentes de corriente.</li></ul>" },
        { titulo: "2.4 Efecto de Fallas en Paralelo", contenido: "<p>Comportamiento ante fallas:</p><ul style='padding-left:1.5rem;'><li><strong>Circuito abierto en una rama:</strong> Esa rama deja de funcionar, pero las demás siguen operando normalmente. La corriente total disminuye.</li><li><strong>Cortocircuito en una rama:</strong> La resistencia total se vuelve casi cero, la corriente se dispara y puede quemar la fuente o el fusible principal.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Múltiples caminos", explicacion: "La corriente se divide entre las ramas disponibles." },
      { titulo: "Independencia", explicacion: "Las ramas funcionan de manera independiente." },
      { titulo: "Resistencia decreciente", explicacion: "Agregar más ramas reduce la resistencia total." },
      { titulo: "Voltaje constante", explicacion: "Todos los componentes ven el mismo voltaje de la fuente." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confiabilidad", explicacion: "Si un componente falla, los demás siguen funcionando." },
        { titulo: "Voltaje estable", explicacion: "Todos los dispositivos reciben el voltaje nominal de la fuente." }
      ],
      desventajas: [
        { titulo: "Mayor consumo", explicacion: "Cada rama adicional aumenta la corriente total extraída de la fuente." },
        { titulo: "Riesgo de corto", explicacion: "Un cortocircuito en una rama afecta a todo el circuito." }
      ]
    },
    simulador: {
      titulo: "Simulador: Circuito en Paralelo Interactivo",
      descripcion: "Agrega ramas y observa cómo se divide la corriente",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t2-tema2-paralelo.html",
      instrucciones: "Añade resistencias en paralelo y observa cómo la resistencia total disminuye y la corriente total de la fuente aumenta."
    },
    cuadroComparativo: {
      titulo: "Resumen de Fórmulas en Paralelo",
      columnas: ["Magnitud", "Fórmula", "Regla"],
      filas: [
        ["Resistencia Total", "1/Rt = 1/R1 + 1/R2...", "Siempre menor que la resistencia más pequeña"],
        ["Corriente", "It = I1 + I2 + I3", "Se divide inversamente proporcional a la resistencia"],
        ["Voltaje", "Vt = V1 = V2 = V3", "Constante en todas las ramas"]
      ]
    },
    videos: [
      { titulo: "Análisis de circuitos en paralelo paso a paso", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v2_1", duracion: "16:30" },
      { titulo: "Regla del divisor de corriente explicada", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v2_2", duracion: "13:45" },
      { titulo: "Cortocircuitos y circuitos abiertos en paralelo", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v2_3", duracion: "11:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-005-1ro-t2-3", modulo: "esp-005", nivel: "1ro", trimestre: 2, unidad: 2,
    titulo: "Circuitos Mixtos: Simplificación y Análisis",
    introduccion: "Los circuitos reales rara vez son puramente en serie o en paralelo. Son circuitos mixtos que combinan ambas configuraciones. Aprender a simplificarlos paso a paso es una habilidad esencial para cualquier técnico.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El método de simplificación de circuitos mixtos es como resolver una ecuación matemática: se empieza por lo más interno o agrupado y se avanza hacia afuera, reemplazando grupos por una resistencia equivalente." },
    paraQueSirve: "• Identificar agrupaciones en serie y paralelo dentro de un circuito complejo\n• Calcular la resistencia total mediante simplificación progresiva\n• Determinar voltajes y corrientes en cualquier punto del circuito\n• Desarrollar un método sistemático de resolución de problemas",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Identificación de Agrupaciones", contenido: "<p>Claves para reconocer la configuración:</p><ul style='padding-left:1.5rem;'><li><strong>En serie:</strong> Dos componentes están en serie si comparten un único nodo y por ambos pasa exactamente la misma corriente.</li><li><strong>En paralelo:</strong> Dos componentes están en paralelo si están conectados a los mismos dos nodos y tienen el mismo voltaje.</li></ul>" },
        { titulo: "3.2 Método de Simplificación Progresiva", contenido: "<p>Pasos para resolver:</p><ol style='padding-left:1.5rem;'><li>Identificar el grupo más simple (serie o paralelo) alejado de la fuente.</li><li>Calcular su resistencia equivalente (Req).</li><li>Redibujar el circuito reemplazando el grupo por Req.</li><li>Repetir el proceso hasta obtener una sola resistencia total (Rt).</li><li>Calcular la corriente total y luego 'expandir' el circuito hacia atrás para hallar valores individuales.</li></ol>" },
        { titulo: "3.3 Análisis de Voltajes y Corrientes", contenido: "<p>Una vez conocida la corriente total:</p><ul style='padding-left:1.5rem;'><li>Usar la Ley de Ohm para hallar la caída de voltaje en las resistencias en serie.</li><li>Usar la regla del divisor de voltaje o corriente para las ramas.</li><li>Verificar con las Leyes de Kirchhoff que la suma de voltajes y corrientes sea correcta.</li></ul>" },
        { titulo: "3.4 Efecto de una Carga en un Divisor de Voltaje", contenido: "<p>Un concepto práctico crucial:</p><ul style='padding-left:1.5rem;'><li>Un divisor de voltaje en serie cambia su salida si se le conecta una carga en paralelo a una de sus resistencias.</li><li>La resistencia equivalente de esa rama disminuye, reduciendo el voltaje de salida.</li><li>Esto se llama 'efecto de carga' y es fundamental al diseñar fuentes de alimentación.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Combinado", explicacion: "Mezcla las reglas de serie y paralelo." },
      { titulo: "Jerárquico", explicacion: "Se resuelve por niveles de agrupación." },
      { titulo: "Realista", explicacion: "Representa la mayoría de los circuitos electrónicos reales." },
      { titulo: "Verificable", explicacion: "Permite usar múltiples métodos para confirmar los resultados." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Flexibilidad", explicacion: "Permite diseñar circuitos con múltiples niveles de voltaje y corriente." },
        { titulo: "Eficiencia", explicacion: "Se puede optimizar el consumo de energía por secciones." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere más pasos de cálculo y mayor atención al detalle." },
        { titulo: "Propagación de fallos", explicacion: "Un cambio en una sección afecta a las demás." }
      ]
    },
    simulador: {
      titulo: "Simulador: Simplificador de Circuitos Mixtos",
      descripcion: "Arrastra y simplifica grupos de resistencias paso a paso",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t2-tema3-mixto.html",
      instrucciones: "El simulador te pedirá identificar qué resistencias están en serie o paralelo y calcular su equivalente hasta llegar a la resistencia total."
    },
    cuadroComparativo: {
      titulo: "Serie vs Paralelo en un Circuito Mixto",
      columnas: ["Configuración", "Cómo identificarla", "Qué se mantiene constante"],
      filas: [
        ["Serie", "Conectados extremo con extremo, sin derivaciones", "La corriente"],
        ["Paralelo", "Conectados entre los mismos dos nodos", "El voltaje"]
      ]
    },
    videos: [
      { titulo: "Cómo resolver circuitos mixtos paso a paso", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v3_1", duracion: "18:30" },
      { titulo: "Efecto de carga en divisores de voltaje", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v3_2", duracion: "14:45" },
      { titulo: "Redibujado de circuitos para simplificación", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v3_3", duracion: "12:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-005-1ro-t2-4", modulo: "esp-005", nivel: "1ro", trimestre: 2, unidad: 2,
    titulo: "Leyes de Kirchhoff: Análisis de Nodos y Mallas",
    introduccion: "Cuando un circuito es demasiado complejo para simplificarse en serie/paralelo, entran en juego las Leyes de Kirchhoff. Estas dos leyes fundamentales, basadas en la conservación de la energía y la carga, permiten analizar cualquier circuito lineal.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Gustav Kirchhoff formuló estas leyes en 1845, cuando era estudiante. Hoy en día, son la base de todos los simuladores de circuitos como SPICE, que resuelven miles de ecuaciones por segundo." },
    paraQueSirve: "• Aplicar la Ley de Corrientes de Kirchhoff (LCK) en nodos\n• Aplicar la Ley de Voltajes de Kirchhoff (LTK) en mallas\n• Resolver circuitos que no son simplificables por serie/paralelo\n• Verificar las mediciones realizadas con el multímetro",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Conceptos Previos: Nodo y Malla", contenido: "<p>Definiciones clave:</p><ul style='padding-left:1.5rem;'><li><strong>Nodo:</strong> Punto de conexión donde se unen tres o más conductores.</li><li><strong>Rama:</strong> Camino entre dos nodos que contiene un componente.</li><li><strong>Malla:</strong> Cualquier lazo o camino cerrado dentro del circuito que no contiene otros lazos en su interior.</li></ul>" },
        { titulo: "4.2 Ley de Corrientes de Kirchhoff (LCK)", contenido: "<p>También llamada Ley de Nodos:</p><ul style='padding-left:1.5rem;'><li><strong>Enunciado:</strong> La suma de las corrientes que entran a un nodo es igual a la suma de las corrientes que salen.</li><li><strong>Fórmula:</strong> Σ I_entran = Σ I_salen, o Σ I = 0 (asignando signos + a las que entran y - a las que salen).</li><li><strong>Base física:</strong> Conservación de la carga eléctrica (la carga no se acumula en un nodo).</li></ul>" },
        { titulo: "4.3 Ley de Voltajes de Kirchhoff (LTK)", contenido: "<p>También llamada Ley de Mallas:</p><ul style='padding-left:1.5rem;'><li><strong>Enunciado:</strong> La suma algebraica de todos los voltajes alrededor de cualquier malla cerrada es igual a cero.</li><li><strong>Fórmula:</strong> Σ V = 0. (Las subidas de voltaje, como fuentes, son positivas; las caídas, como en resistencias, son negativas).</li><li><strong>Base física:</strong> Conservación de la energía (la energía ganada es igual a la energía disipada).</li></ul>" },
        { titulo: "4.4 Método de Análisis de Mallas", contenido: "<p>Pasos para resolver un circuito:</p><ol style='padding-left:1.5rem;'><li>Identificar todas las mallas independientes.</li><li>Asignar una corriente de malla (ej. I1, I2) en sentido horario a cada una.</li><li>Aplicar LTK a cada malla, expresando los voltajes en función de las corrientes (V = I × R).</li><li>Resolver el sistema de ecuaciones lineales resultante.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Universal", explicacion: "Aplica a cualquier circuito lineal, sin importar su complejidad." },
      { titulo: "Fundamental", explicacion: "Se basa en leyes de conservación de la física." },
      { titulo: "Sistemático", explicacion: "Proporciona un método paso a paso infalible." },
      { titulo: "Verificable", explicacion: "Permite comprobar las mediciones de un circuito real." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Precisión", explicacion: "Da valores exactos de corriente y voltaje en cualquier rama." },
        { titulo: "Generalidad", explicacion: "Funciona donde fallan las reglas simples de serie/paralelo." }
      ],
      desventajas: [
        { titulo: "Complejidad algebraica", explicacion: "En circuitos grandes, genera sistemas de ecuaciones difíciles de resolver a mano." },
        { titulo: "Propenso a errores de signo", explicacion: "Requiere mucha atención al asignar polaridades." }
      ]
    },
    simulador: {
      titulo: "Simulador: Verificador de Leyes de Kirchhoff",
      descripcion: "Mide corrientes y voltajes para comprobar que las sumas dan cero",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t2-tema4-kirchhoff.html",
      instrucciones: "El simulador te muestra un circuito con valores. Debes aplicar LCK en los nodos y LTK en las mallas para verificar que las ecuaciones se cumplen."
    },
    cuadroComparativo: {
      titulo: "LCK vs LTK",
      columnas: ["Ley", "Se aplica en", "Principio de conservación", "Ecuación típica"],
      filas: [
        ["LCK (Corrientes)", "Nodos", "Carga eléctrica", "I1 + I2 = I3"],
        ["LTK (Voltajes)", "Mallas (lazos)", "Energía", "V_fuente - V_R1 - V_R2 = 0"]
      ]
    },
    videos: [
      { titulo: "Ley de Corrientes de Kirchhoff (LCK) explicada", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v4_1", duracion: "14:30" },
      { titulo: "Ley de Voltajes de Kirchhoff (LTK) paso a paso", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v4_2", duracion: "16:45" },
      { titulo: "Resolución de circuitos con análisis de mallas", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v4_3", duracion: "18:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-005-1ro-t2-5", modulo: "esp-005", nivel: "1ro", trimestre: 2, unidad: 2,
    titulo: "Potencia y Energía Eléctrica: Cálculo y Aplicaciones",
    introduccion: "La electricidad no solo mueve electrones, también realiza trabajo. La potencia mide qué tan rápido se realiza ese trabajo, y la energía es la cantidad total de trabajo realizado. Entender esto es vital para dimensionar fuentes, resistencias y calcular costos.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una resistencia de 1/4W (0.25W) se sentirá tibia al disipar 0.2W, pero se quemará y olerá a quemado si intentas disipar 0.5W en ella. ¡Siempre calcula la potencia antes de armar un circuito!" },
    paraQueSirve: "• Calcular la potencia disipada por un componente (P = V × I)\n• Dimensionar correctamente la potencia nominal de las resistencias\n• Calcular el consumo de energía en kWh y su costo monetario\n• Comprender la relación entre eficiencia y disipación de calor",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Concepto de Potencia Eléctrica", contenido: "<p>Definición y fórmulas:</p><ul style='padding-left:1.5rem;'><li><strong>Definición:</strong> La rapidez con la que se transfiere o convierte la energía eléctrica.</li><li><strong>Unidad:</strong> Vatio (W).</li><li><strong>Fórmula básica:</strong> P = V × I.</li><li><strong>Fórmulas derivadas (Ley de Ohm):</strong> P = I² × R y P = V² / R.</li></ul>" },
        { titulo: "5.2 Potencia en Resistencias", contenido: "<p>Las resistencias convierten la energía eléctrica en calor:</p><ul style='padding-left:1.5rem;'><li>La potencia calculada es la que la resistencia <strong>disipa</strong>.</li><li>La resistencia debe tener una <strong>potencia nominal</strong> (vatiaje) igual o mayor a la potencia disipada.</li><li>Ejemplo: Si una resistencia disipa 0.3W, se debe usar una de 0.5W o 1W para que no se queme.</li></ul>" },
        { titulo: "5.3 Energía Eléctrica", contenido: "<p>La potencia multiplicada por el tiempo:</p><ul style='padding-left:1.5rem;'><li><strong>Fórmula:</strong> E = P × t.</li><li><strong>Unidades:</strong> Julio (J) en el sistema internacional, pero en la práctica se usa el <strong>kilovatio-hora (kWh)</strong>.</li><li><strong>Conversión:</strong> 1 kWh = 1000 W × 3600 s = 3,600,000 Julios.</li></ul>" },
        { titulo: "5.4 Cálculo de Costo de Energía", contenido: "<p>Cómo se calcula la factura eléctrica:</p><ol style='padding-left:1.5rem;'><li>Calcular la potencia total de los dispositivos en kW.</li><li>Multiplicar por las horas de uso para obtener kWh.</li><li>Multiplicar los kWh por la tarifa de la compañía eléctrica (ej. $0.15 por kWh).</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Disipativa", explicacion: "En resistencias, la potencia se convierte en calor." },
      { titulo: "Acumulativa", explicacion: "La energía es la potencia integrada en el tiempo." },
      { titulo: "Económica", explicacion: "Es la base de la facturación de servicios eléctricos." },
      { titulo: "Limitante", explicacion: "Define el tamaño y costo de los componentes." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Predictibilidad", explicacion: "Permite saber cuánto calentará un componente." },
        { titulo: "Control de costos", explicacion: "Ayuda a estimar el gasto operativo de un equipo." }
      ],
      desventajas: [
        { titulo: "Pérdidas", explicacion: "La potencia disipada en resistencias es energía 'perdida' como calor." },
        { titulo: "Requerimientos térmicos", explicacion: "Mayores potencias requieren disipadores o ventilación." }
      ]
    },
    simulador: {
      titulo: "Simulador: Calculadora de Potencia y Energía",
      descripcion: "Calcula la disipación de componentes y el costo de operación",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t2-tema5-potencia.html",
      instrucciones: "Ingresa voltaje, corriente y tiempo para ver la potencia disipada, la energía consumida en kWh y el costo estimado en dinero."
    },
    cuadroComparativo: {
      titulo: "Fórmulas de Potencia",
      columnas: ["Datos conocidos", "Fórmula a usar", "Ejemplo de aplicación"],
      filas: [
        ["Voltaje y Corriente", "P = V × I", "Calcular consumo de un motor"],
        ["Corriente y Resistencia", "P = I² × R", "Verificar si una resistencia se quema"],
        ["Voltaje y Resistencia", "P = V² / R", "Calcular potencia en una carga fija"]
      ]
    },
    videos: [
      { titulo: "Potencia eléctrica y las 3 fórmulas de la Ley de Watt", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v5_1", duracion: "15:30" },
      { titulo: "Cómo calcular el consumo eléctrico y la factura", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v5_2", duracion: "12:45" },
      { titulo: "Dimensionamiento de resistencias por potencia", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v5_3", duracion: "10:20" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-005-1ro-t2-6", modulo: "esp-005", nivel: "1ro", trimestre: 2, unidad: 2,
    titulo: "Divisores de Voltaje y Corriente: Reglas Prácticas",
    introduccion: "Las reglas del divisor de voltaje y divisor de corriente son atajos matemáticos derivados de las Leyes de Ohm y Kirchhoff. Permiten calcular voltajes o corrientes en ramas específicas sin tener que resolver todo el circuito desde cero.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El potenciómetro de volumen de tu radio o teléfono es, en esencia, un divisor de voltaje variable. Al girarlo, cambias la proporción de la resistencia y, por tanto, el voltaje de la señal de audio que llega al amplificador." },
    paraQueSirve: "• Calcular rápidamente el voltaje en una resistencia de un circuito en serie\n• Determinar la corriente en una rama de un circuito en paralelo\n• Diseñar circuitos de polarización para transistores\n• Entender el funcionamiento de potenciómetros y sensores resistivos",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Regla del Divisor de Voltaje", contenido: "<p>Aplicable solo a resistencias en serie:</p><ul style='padding-left:1.5rem;'><li><strong>Concepto:</strong> El voltaje se reparte proporcionalmente al valor de la resistencia.</li><li><strong>Fórmula general:</strong> Vx = (Rx / R_total) × V_fuente.</li><li><strong>Aplicación:</strong> Muy usada para crear voltajes de referencia o leer sensores (como LDRs o termistores) con microcontroladores.</li></ul>" },
        { titulo: "6.2 El Potenciómetro como Divisor", contenido: "<p>Un potenciómetro es una resistencia de tres terminales:</p><ul style='padding-left:1.5rem;'><li>Los extremos tienen la resistencia total fija.</li><li>El terminal central (cursor) se mueve, dividiendo la resistencia en dos partes variables.</li><li>Conectando la fuente a los extremos y tomando la salida del cursor, se obtiene un voltaje ajustable de 0 a V_fuente.</li></ul>" },
        { titulo: "6.3 Regla del Divisor de Corriente", contenido: "<p>Aplicable solo a resistencias en paralelo:</p><ul style='padding-left:1.5rem;'><li><strong>Concepto:</strong> La corriente se reparte inversamente proporcional al valor de la resistencia (toma el camino de menor resistencia).</li><li><strong>Fórmula para 2 ramas:</strong> I1 = It × (R2 / (R1 + R2)).</li><li><strong>Nota:</strong> El numerador usa la resistencia <em>opuesta</em> a la que se quiere calcular.</li></ul>" },
        { titulo: "6.4 Efecto de Carga en Divisores", contenido: "<p>La realidad vs. la teoría:</p><ul style='padding-left:1.5rem;'><li>Un divisor de voltaje calculado en vacío cambia su salida cuando se le conecta una carga.</li><li>La carga se pone en paralelo con la resistencia inferior, reduciendo su valor equivalente.</li><li>Regla de diseño: La corriente que pasa por el divisor debe ser al menos 10 veces mayor que la corriente que consume la carga para que el voltaje se mantenga estable.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Práctica", explicacion: "Ahorra tiempo en cálculos de circuitos comunes." },
      { titulo: "Proporcional", explicacion: "Se basa en relaciones de proporción, no en valores absolutos." },
      { titulo: "Condicional", explicacion: "El divisor de voltaje requiere serie; el de corriente, paralelo." },
      { titulo: "Sensible", explicacion: "El divisor de voltaje se ve afectado por la carga conectada." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rapidez", explicacion: "Permite obtener respuestas en un solo paso." },
        { titulo: "Diseño", explicacion: "Facilita el cálculo de valores de componentes para una salida deseada." }
      ],
      desventajas: [
        { titulo: "Limitación", explicacion: "No aplica directamente a circuitos mixtos sin simplificación previa." },
        { titulo: "Ineficiencia", explicacion: "Los divisores de voltaje disipan potencia constantemente, incluso sin carga." }
      ]
    },
    simulador: {
      titulo: "Simulador: Divisor de Voltaje con Potenciómetro",
      descripcion: "Gira el cursor y observa cómo cambia el voltaje de salida",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t2-tema6-divisor.html",
      instrucciones: "Ajusta el potenciómetro y conecta diferentes cargas para ver el 'efecto de carga' en tiempo real."
    },
    cuadroComparativo: {
      titulo: "Divisor de Voltaje vs Divisor de Corriente",
      columnas: ["Característica", "Divisor de Voltaje", "Divisor de Corriente"],
      filas: [
        ["Configuración", "Serie", "Paralelo"],
        ["Magnitud dividida", "Voltaje", "Corriente"],
        ["Relación", "Directa (mayor R, mayor V)", "Inversa (mayor R, menor I)"],
        ["Fórmula base", "Vx = Vt × (Rx / Rt)", "Ix = It × (R_opuesta / (R1+R2))"]
      ]
    },
    videos: [
      { titulo: "Regla del divisor de voltaje con ejemplos", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v6_1", duracion: "14:30" },
      { titulo: "Cómo funciona un potenciómetro", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v6_2", duracion: "12:45" },
      { titulo: "Regla del divisor de corriente explicada", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v6_3", duracion: "11:20" },
      { titulo: "Efecto de carga en circuitos reales", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v6_4", duracion: "13:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-005-1ro-t2-7", modulo: "esp-005", nivel: "1ro", trimestre: 2, unidad: 2,
    titulo: "Capacitores: Fundamentos y Comportamiento",
    introduccion: "A diferencia de las resistencias, los capacitores no disipan energía, la almacenan temporalmente en un campo eléctrico. Son componentes esenciales en filtros, fuentes de poder y circuitos de temporización.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un capacitor puede ser peligroso incluso cuando el equipo está desenchufado. Los capacitores de las fuentes de poder pueden almacenar cientos de voltios y descargarlos en un instante si se tocan sus terminales." },
    paraQueSirve: "• Comprender el principio de almacenamiento de carga eléctrica\n• Identificar tipos de capacitores y sus unidades de medida\n• Calcular la capacitancia total en serie y en paralelo\n• Entender el comportamiento de carga y descarga en DC",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Principio de Funcionamiento", contenido: "<p>¿Qué es un capacitor?</p><ul style='padding-left:1.5rem;'><li><strong>Estructura:</strong> Dos placas conductoras separadas por un material aislante llamado dieléctrico (aire, cerámica, plástico, electrolito).</li><li><strong>Acción:</strong> Al aplicar voltaje, los electrones se acumulan en una placa (carga negativa) y son repelidos de la otra (carga positiva), creando un campo eléctrico.</li><li><strong>Capacitancia (C):</strong> La capacidad de almacenar carga, medida en Faradios (F).</li></ul>" },
        { titulo: "7.2 Unidades y Tipos de Capacitores", contenido: "<p>El Faradio es muy grande, se usan submúltiplos:</p><ul style='padding-left:1.5rem;'><li><strong>Microfaradio (μF):</strong> 10^-6 F (común en electrolíticos).</li><li><strong>Nanofaradio (nF):</strong> 10^-9 F.</li><li><strong>Picofaradio (pF):</strong> 10^-12 F (común en cerámicos).</li><li><strong>Tipos:</strong> Cerámicos (no polarizados, bajos valores), Electrolíticos (polarizados, altos valores, usados en fuentes), Tantalio (pequeños y estables).</li></ul>" },
        { titulo: "7.3 Capacitores en Serie y Paralelo", contenido: "<p>¡Ojo! Se calculan al revés que las resistencias:</p><ul style='padding-left:1.5rem;'><li><strong>En Paralelo:</strong> Las placas se suman. C_total = C1 + C2 + C3... (Aumenta la capacitancia).</li><li><strong>En Serie:</strong> La distancia efectiva aumenta. 1/C_total = 1/C1 + 1/C2 + 1/C3... (Disminuye la capacitancia).</li></ul>" },
        { titulo: "7.4 Comportamiento en Corriente Directa (DC)", contenido: "<p>Fases de operación:</p><ul style='padding-left:1.5rem;'><li><strong>Transitorio de carga:</strong> Al conectar, actúa como un cortocircuito momentáneo (corriente máxima) y se va cargando hasta que su voltaje iguala al de la fuente.</li><li><strong>Estado estable:</strong> Una vez cargado, actúa como un <strong>circuito abierto</strong>. No fluye corriente continua a través de él.</li><li><strong>Descarga:</strong> Si se desconecta la fuente y se cierra un camino, libera la energía almacenada.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Almacenador", explicacion: "Guarda energía en un campo eléctrico." },
      { titulo: "Opositor al cambio", explicacion: "Se opone a los cambios bruscos de voltaje." },
      { titulo: "Bloqueador de DC", explicacion: "En estado estable, no deja pasar corriente continua." },
      { titulo: "Polarizable", explicacion: "Algunos tipos (electrolíticos) tienen positivo y negativo definidos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Filtrado", explicacion: "Suaviza las ondulaciones en las fuentes de poder." },
        { titulo: "Acople", explicacion: "Permite pasar señales AC bloqueando el nivel de DC." }
      ],
      desventajas: [
        { titulo: "Fuga", explicacion: "Pierden su carga con el tiempo o tienen corrientes de fuga." },
        { titulo: "Degradación", explicacion: "Los electrolíticos se secan y fallan con el calor y el tiempo." }
      ]
    },
    simulador: {
      titulo: "Simulador: Carga y Descarga de un Capacitor",
      descripcion: "Observa cómo sube el voltaje y baja la corriente en el tiempo",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t2-tema7-capacitor.html",
      instrucciones: "Cierra el interruptor para cargar el capacitor y observa la curva exponencial de voltaje. Luego, descárgalo y observa la rapidez del proceso."
    },
    cuadroComparativo: {
      titulo: "Capacitores vs Resistencias",
      columnas: ["Característica", "Resistencia", "Capacitor"],
      filas: [
        ["Función", "Disipa energía (calor)", "Almacena energía (campo eléctrico)"],
        ["Unidad", "Ohmios (Ω)", "Faradios (F)"],
        ["Comportamiento en DC", "Paso constante de corriente", "Carga y luego circuito abierto"],
        ["Fórmula total en serie", "Se suman (R1+R2)", "Inverso de la suma (1/C1+1/C2)"]
      ]
    },
    videos: [
      { titulo: "¿Cómo funciona un capacitor? Explicación visual", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v7_1", duracion: "15:30" },
      { titulo: "Capacitores en serie y paralelo: fórmulas y trucos", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v7_2", duracion: "12:45" },
      { titulo: "Carga y descarga de un capacitor (Constante RC)", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v7_3", duracion: "16:20" },
      { titulo: "Tipos de capacitores y cómo identificarlos", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v7_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-005-1ro-t2-8", modulo: "esp-005", nivel: "1ro", trimestre: 2, unidad: 2,
    titulo: "Inductores: Fundamentos y Comportamiento",
    introduccion: "El inductor es el complemento magnético del capacitor. Mientras el capacitor almacena energía en un campo eléctrico, el inductor la almacena en un campo magnético generado por la corriente que fluye a través de una bobina de alambre.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cuando desconectas bruscamente un motor o un relé (que son inductivos), el inductor intenta mantener la corriente fluyendo, generando un pico de voltaje muy alto (fuerza contraelectromotriz) que puede dañar transistores. Por eso se usan diodos de protección." },
    paraQueSirve: "• Comprender el principio de inducción electromagnética\n• Identificar inductores y sus unidades de medida\n• Calcular la inductancia total en serie y en paralelo\n• Entender por qué los inductores se oponen a los cambios de corriente",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Principio de Funcionamiento", contenido: "<p>¿Qué es un inductor?</p><ul style='padding-left:1.5rem;'><li><strong>Estructura:</strong> Generalmente una bobina de alambre conductor, a veces con un núcleo de material ferromagnético (hierro, ferrita) para aumentar su efecto.</li><li><strong>Acción:</strong> Cuando fluye corriente, se crea un campo magnético. Si la corriente cambia, el campo magnético cambia, induciendo un voltaje que se opone al cambio de corriente (Ley de Lenz).</li><li><strong>Inductancia (L):</strong> La capacidad de oponerse a los cambios de corriente, medida en Henrios (H).</li></ul>" },
        { titulo: "8.2 Unidades y Tipos de Inductores", contenido: "<p>El Henrio es muy grande, se usan submúltiplos:</p><ul style='padding-left:1.5rem;'><li><strong>Milihenrio (mH):</strong> 10^-3 H (común en fuentes conmutadas y filtros).</li><li><strong>Microhenrio (μH):</strong> 10^-6 H (común en radiofrecuencia).</li><li><strong>Tipos:</strong> Núcleo de aire (baja inductancia, alta frecuencia), Núcleo de ferrita (intermedio), Núcleo de hierro laminado (alta inductancia, baja frecuencia, como en transformadores).</li></ul>" },
        { titulo: "8.3 Inductores en Serie y Paralelo", contenido: "<p>Se calculan igual que las resistencias:</p><ul style='padding-left:1.5rem;'><li><strong>En Serie:</strong> L_total = L1 + L2 + L3... (Aumenta la inductancia, siempre que no haya acoplamiento magnético entre ellos).</li><li><strong>En Paralelo:</strong> 1/L_total = 1/L1 + 1/L2 + 1/L3... (Disminuye la inductancia).</li></ul>" },
        { titulo: "8.4 Comportamiento en Corriente Directa (DC)", contenido: "<p>Fases de operación:</p><ul style='padding-left:1.5rem;'><li><strong>Transitorio de conexión:</strong> Al aplicar voltaje, se opone al aumento de corriente. La corriente sube gradualmente (no instantáneamente).</li><li><strong>Estado estable:</strong> Una vez que la corriente es constante, el campo magnético ya no cambia. El inductor actúa como un <strong>cortocircuito</strong> (solo un cable con muy baja resistencia).</li><li><strong>Transitorio de desconexión:</strong> Al cortar la corriente, el campo colapsa e induce un pico de voltaje inverso.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Almacenador", explicacion: "Guarda energía en un campo magnético." },
      { titulo: "Opositor al cambio", explicacion: "Se opone a los cambios bruscos de corriente." },
      { titulo: "Conductor de DC", explicacion: "En estado estable, deja pasar corriente continua libremente." },
      { titulo: "Frecuencial", explicacion: "Su oposición (reactancia) aumenta con la frecuencia de la señal." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Filtrado", explicacion: "Excelente para bloquear ruido de alta frecuencia." },
        { titulo: "Almacenamiento", explicacion: "Clave en convertidores de energía (boost/buck)." }
      ],
      desventajas: [
        { titulo: "Tamaño", explicacion: "Los inductores de alta potencia son grandes y pesados." },
        { titulo: "Interferencia", explicacion: "Pueden generar o ser susceptibles a interferencia electromagnética (EMI)." }
      ]
    },
    simulador: {
      titulo: "Simulador: Comportamiento del Inductor en DC",
      descripcion: "Observa cómo la corriente sube gradualmente y el pico de voltaje al desconectar",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t2-tema8-inductor.html",
      instrucciones: "Cierra el interruptor y observa la curva de corriente. Luego ábrelo bruscamente para ver el pico de voltaje inducido (fuerza contraelectromotriz)."
    },
    cuadroComparativo: {
      titulo: "Capacitor vs Inductor",
      columnas: ["Característica", "Capacitor", "Inductor"],
      filas: [
        ["Energía almacenada", "Campo eléctrico", "Campo magnético"],
        ["Se opone a cambios de", "Voltaje", "Corriente"],
        ["Comportamiento en DC estable", "Circuito abierto", "Cortocircuito"],
        ["Fórmula total en serie", "Inverso de la suma", "Se suman (L1+L2)"]
      ]
    },
    videos: [
      { titulo: "¿Cómo funciona un inductor? Explicación con animaciones", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v8_1", duracion: "16:30" },
      { titulo: "Ley de Lenz y fuerza contraelectromotriz", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v8_2", duracion: "14:45" },
      { titulo: "Inductores en serie y paralelo", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v8_3", duracion: "11:20" },
      { titulo: "Por qué los inductores generan picos de voltaje", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v8_4", duracion: "13:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-005-1ro-t2-9", modulo: "esp-005", nivel: "1ro", trimestre: 2, unidad: 2,
    titulo: "Corriente Alterna (CA) vs Corriente Directa (CD): Fundamentos",
    introduccion: "Hasta ahora hemos estudiado Corriente Directa (CD/DC), donde los electrones fluyen en una sola dirección. Sin embargo, la electricidad que llega a nuestros hogares es Corriente Alterna (CA/AC), donde la dirección del flujo se invierte periódicamente.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La 'Guerra de las Corrientes' entre Thomas Edison (defensor de la CD) y Nikola Tesla (defensor de la CA) se resolvió a favor de la CA porque es mucho más fácil y barato transformar su voltaje para la transmisión a largas distancias." },
    paraQueSirve: "• Diferenciar claramente entre señales de CA y CD\n• Comprender conceptos de frecuencia, periodo y amplitud\n• Entender el valor RMS (Root Mean Square) y su importancia\n• Conocer las formas de onda básicas (senoidal, cuadrada, triangular)",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Diferencias entre CD y CA", contenido: "<p>Comparación fundamental:</p><ul style='padding-left:1.5rem;'><li><strong>Corriente Directa (CD/DC):</strong> El voltaje y la corriente son constantes en el tiempo y fluyen en una sola dirección. Fuente típica: baterías, fuentes de poder.</li><li><strong>Corriente Alterna (CA/AC):</strong> El voltaje y la corriente varían cíclicamente, invirtiendo su polaridad. Fuente típica: enchufe de pared, generadores.</li></ul>" },
        { titulo: "9.2 Parámetros de una Onda Senoidal", contenido: "<p>La forma de onda más común en CA:</p><ul style='padding-left:1.5rem;'><li><strong>Ciclo:</strong> Una variación completa de la onda (de 0, sube a máximo, baja a mínimo y vuelve a 0).</li><li><strong>Periodo (T):</strong> Tiempo que tarda en completarse un ciclo (en segundos).</li><li><strong>Frecuencia (f):</strong> Número de ciclos por segundo. f = 1 / T. Se mide en Hertz (Hz). (Ej: 60 Hz en América, 50 Hz en Europa).</li><li><strong>Amplitud (Vp):</strong> Valor máximo o pico de la onda.</li></ul>" },
        { titulo: "9.3 El Valor RMS (Raíz Media Cuadrática)", contenido: "<p>¿Por qué decimos que el enchufe es 120V si el pico es mayor?</p><ul style='padding-left:1.5rem;'><li>El valor RMS es el valor de CA que produce el mismo efecto de calentamiento (potencia) que un valor de CD.</li><li><strong>Fórmula para onda senoidal:</strong> V_rms = V_pico × 0.707.</li><li>Cuando un multímetro mide CA, muestra el valor RMS, no el pico.</li></ul>" },
        { titulo: "9.4 Otras Formas de Onda", contenido: "<p>No toda la CA es senoidal:</p><ul style='padding-left:1.5rem;'><li><strong>Onda cuadrada:</strong> Alterna bruscamente entre dos niveles (común en señales digitales y relojes de computadoras).</li><li><strong>Onda triangular/diente de sierra:</strong> Sube y baja linealmente (usada en barridos de osciloscopios antiguos y sintetizadores de audio).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Cíclica", explicacion: "La CA se repite en patrones predecibles." },
      { titulo: "Transformable", explicacion: "El voltaje de CA se puede subir o bajar fácilmente con transformadores." },
      { titulo: "Medible", explicacion: "Requiere especificar si se mide valor pico, pico a pico o RMS." },
      { titulo: "Universal", explicacion: "Es el estándar para la distribución de energía eléctrica mundial." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Transmisión", explicacion: "La CA se transmite a largas distancias con menos pérdidas." },
        { titulo: "Generación", explicacion: "Los generadores de CA son más simples y robustos que los de CD." }
      ],
      desventajas: [
        { titulo: "Almacenamiento", explicacion: "Las baterías solo almacenan CD, requiriendo inversores." },
        { titulo: "Efecto piel", explicacion: "En altas frecuencias, la corriente tiende a fluir solo por la superficie del conductor." }
      ]
    },
    simulador: {
      titulo: "Simulador: Visualizador de Formas de Onda",
      descripcion: "Compara CD, CA senoidal, cuadrada y triangular",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t2-tema9-ondas.html",
      instrucciones: "Ajusta la frecuencia y la amplitud, y cambia entre formas de onda para ver cómo cambian el periodo y el valor RMS en tiempo real."
    },
    cuadroComparativo: {
      titulo: "CD vs CA",
      columnas: ["Característica", "Corriente Directa (CD)", "Corriente Alterna (CA)"],
      filas: [
        ["Dirección del flujo", "Unidireccional", "Bidireccional (alterna)"],
        ["Fuente típica", "Baterías, paneles solares", "Red eléctrica, generadores"],
        ["Valor en el tiempo", "Constante", "Variable (senoidal, cuadrada, etc.)"],
        ["Almacenamiento", "Fácil (baterías)", "Imposible directamente (requiere conversión)"]
      ]
    },
    videos: [
      { titulo: "Diferencia entre Corriente Alterna y Directa", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v9_1", duracion: "14:30" },
      { titulo: "Frecuencia, Periodo y Amplitud explicados", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v9_2", duracion: "12:45" },
      { titulo: "¿Qué es el valor RMS y por qué es importante?", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v9_3", duracion: "15:20" },
      { titulo: "Formas de onda: senoidal, cuadrada y triangular", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v9_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-005-1ro-t2-10", modulo: "esp-005", nivel: "1ro", trimestre: 2, unidad: 2,
    titulo: "Práctica Integradora: Análisis y Medición de Circuitos",
    introduccion: "Es hora de unir todo lo aprendido. En este tema, aplicarás las leyes de Ohm, Kirchhoff, las reglas de serie/paralelo y el uso del multímetro para analizar, predecir y verificar el comportamiento de un circuito mixto real.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En la industria, un técnico no solo arma circuitos, sino que primero calcula los valores esperados (teoría) y luego mide los valores reales (práctica). La diferencia entre ambos (tolerancia) es lo que separa a un aficionado de un profesional." },
    paraQueSirve: "• Integrar cálculos teóricos con mediciones prácticas\n• Desarrollar un método sistemático de diagnóstico de circuitos\n• Comprender el impacto de las tolerancias de los componentes\n• Documentar resultados de manera profesional",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 El Método de Análisis Profesional", contenido: "<p>No se trata de adivinar, sino de seguir un proceso:</p><ol style='padding-left:1.5rem;'><li><strong>Inspección visual:</strong> Verificar valores de componentes, polaridad y soldaduras.</li><li><strong>Análisis teórico:</strong> Calcular voltajes, corrientes y potencias esperadas usando las leyes aprendidas.</li><li><strong>Medición práctica:</strong> Usar el multímetro para obtener los valores reales en el circuito armado.</li><li><strong>Comparación y diagnóstico:</strong> Si los valores no coinciden, investigar por qué (tolerancia, componente dañado, error de cálculo).</li></ol>" },
        { titulo: "10.2 Circuito de Práctica: Divisor de Voltaje con Carga", contenido: "<p>Un circuito clásico que pone a prueba los conocimientos:</p><ul style='padding-left:1.5rem;'><li>Se arma un divisor de voltaje con dos resistencias en serie.</li><li>Se mide el voltaje en vacío (sin carga).</li><li>Se conecta una resistencia de carga en paralelo a la segunda resistencia.</li><li>Se vuelve a medir y se comprueba el 'efecto de carga' teórico.</li></ul>" },
        { titulo: "10.3 Verificación de las Leyes de Kirchhoff", contenido: "<p>Comprobación experimental:</p><ul style='padding-left:1.5rem;'><li><strong>LCK:</strong> Medir las corrientes en cada rama de un nodo y verificar que la suma de las que entran es igual a la suma de las que salen.</li><li><strong>LTK:</strong> Medir las caídas de voltaje en una malla y verificar que su suma sea igual al voltaje de la fuente.</li></ul>" },
        { titulo: "10.4 Documentación del Informe Técnico", contenido: "<p>Un buen técnico deja registro de su trabajo:</p><ul style='padding-left:1.5rem;'><li><strong>Diagrama esquemático:</strong> Con valores teóricos anotados.</li><li><strong>Tabla de resultados:</strong> Columnas para 'Valor Teórico', 'Valor Medido' y '% de Error'.</li><li><strong>Conclusiones:</strong> Explicación de las discrepancias (ej. 'El error del 5% se debe a la tolerancia de las resistencias y la precisión del multímetro').</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Combina teoría, cálculo y práctica de taller." },
      { titulo: "Metódico", explicacion: "Enseña a seguir un orden lógico de trabajo." },
      { titulo: "Crítico", explicacion: "Fomenta el análisis de errores y discrepancias." },
      { titulo: "Profesional", explicacion: "Simula el flujo de trabajo real de un técnico." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confianza", explicacion: "El estudiante valida que la teoría funciona en la realidad." },
        { titulo: "Habilidad", explicacion: "Mejora la destreza en el uso del multímetro y la protoboard." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Requiere más tiempo que una práctica de simple armado." },
        { titulo: "Frustración", explicacion: "Las discrepancias iniciales pueden confundir si no se explican bien." }
      ]
    },
    simulador: {
      titulo: "Simulador: Laboratorio Virtual de Análisis",
      descripcion: "Mide y calcula un circuito mixto completo",
      tipo: "interactivo",
      url: "simuladores/esp-005/1ro-t2-tema10-laboratorio.html",
      instrucciones: "El simulador te da un circuito mixto. Primero calcula los valores teóricos. Luego usa el multímetro virtual para medir y llenar tu tabla de resultados."
    },
    cuadroComparativo: {
      titulo: "Teoría vs Práctica",
      columnas: ["Aspecto", "Valor Teórico", "Valor Medido (Práctico)"],
      filas: [
        ["Origen", "Cálculos matemáticos ideales", "Lectura del instrumento de medición"],
        ["Precisión", "Exacta (sin redondeo)", "Limitada por la precisión del multímetro"],
        ["Componentes", "Valores nominales perfectos", "Afectados por la tolerancia (ej. ±5%) y temperatura"]
      ]
    },
    videos: [
      { titulo: "Cómo analizar y medir un circuito mixto paso a paso", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v10_1", duracion: "18:30" },
      { titulo: "Verificación experimental de las Leyes de Kirchhoff", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v10_2", duracion: "16:45" },
      { titulo: "Cómo calcular el porcentaje de error en mediciones", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v10_3", duracion: "12:20" },
      { titulo: "Elaboración de un informe técnico de electrónica", url: "https://www.youtube.com/watch?v=esp005_1ro_t2_v10_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-005-1ro-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];