/**
 * ESP-002: Mantenimiento Preventivo y Correctivo
 * Nivel: 3ro BTI | Trimestre 2
 * 10 temas de Mantenimiento Preventivo y Correctivo Avanzado
 */

export const temasEsp002_3ro_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: 'esp-002-3ro-t2-1', modulo: 'esp-002', nivel: '3ro', trimestre: 2, unidad: 2,
    titulo: 'Diagnóstico avanzado de fallas en hardware y software',
    introduccion: 'El diagnóstico avanzado va más allá de "reiniciar el equipo". Implica el uso de herramientas de monitoreo en tiempo real, análisis profundo de logs del sistema, pruebas de estrés (stress testing) y benchmarking para identificar cuellos de botella, fallos intermitentes y degradación del rendimiento antes de que causen una falla catastrófica.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Más del 60% de las fallas de hardware son precedidas por advertencias en los logs del sistema o en los datos S.M.A.R.T. de los discos duros. Un técnico avanzado sabe leer estas señales antes de que el equipo deje de funcionar.' },
    paraQueSirve: '• Utilizar herramientas de monitoreo y análisis de logs (Event Viewer, journalctl)\n• Realizar pruebas de estrés y benchmarking para identificar cuellos de botella\n• Interpretar códigos de error de BIOS/UEFI y pantallas azules (BSOD)\n• Diagnosticar fallas intermitentes que no son evidentes en una inspección visual',
    desarrollo: {
      subtemas: [
        { titulo: '1.1 Análisis profundo de logs del sistema', contenido: '<p>Los logs son el historial clínico del equipo:</p><ul style="padding-left:1.5rem;"><li><strong>Windows:</strong> Visor de Eventos (Event Viewer). Claves: Registro de Sistema (errores de drivers), Registro de Aplicación (fallos de software) y Registro de Seguridad (intentos de acceso).</li><li><strong>Linux:</strong> <code>journalctl</code>, <code>/var/log/syslog</code>, <code>/var/log/messages</code>, <code>dmesg</code>. Comandos como <code>grep -i error</code> son esenciales para filtrar ruido.</li></ul>' },
        { titulo: '1.2 Interpretación de BSOD y Códigos de Error', contenido: '<p>Las Pantallas Azules de la Muerte (BSOD) en Windows o los Kernel Panics en Linux contienen pistas cruciales:</p><ul style="padding-left:1.5rem;"><li><strong>Código de parada (Stop Code):</strong> Ej. <code>IRQL_NOT_LESS_OR_EQUAL</code> (generalmente driver defectuoso o RAM), <code>CRITICAL_PROCESS_DIED</code> (fallo de disco o SO corrupto).</li><li><strong>Archivos de volcado (Dump files):</strong> Analizar archivos <code>.dmp</code> con herramientas como WinDbg o BlueScreenView para identificar el driver exacto causante del fallo.</li></ul>' },
        { titulo: '1.3 Pruebas de estrés (Stress Testing) y Benchmarking', contenido: '<p>Para diagnosticar fallos bajo carga (ej. el equipo se apaga solo al jugar o renderizar):</p><ul style="padding-left:1.5rem;"><li><strong>CPU:</strong> Prime95, AIDA64, Cinebench.</li><li><strong>GPU:</strong> FurMark, 3DMark.</li><li><strong>RAM:</strong> MemTest86 (arrancar desde USB para una prueba exhaustiva de la memoria, detectando errores de bit que el SO no ve).</li><li><strong>Almacenamiento:</strong> CrystalDiskInfo (estado S.M.A.R.T.), CrystalDiskMark (velocidad).</li></ul>' },
        { titulo: '1.4 Diagnóstico de fallas intermitentes', contenido: '<p>Las fallas que "a veces pasan y a veces no" son las más difíciles:</p><ul style="padding-left:1.5rem;"><li><strong>Sobrecalentamiento:</strong> Monitorear temperaturas con HWMonitor. La pasta térmica seca o ventiladores obstruidos causan throttling o apagados repentinos.</li><li><strong>Fuente de poder degradada:</strong> Una fuente puede funcionar en reposo pero fallar bajo carga. Usar un multímetro para verificar que los rieles de 12V, 5V y 3.3V se mantengan dentro del 5% de tolerancia bajo carga.</li><li><strong>Capacitores hinchados:</strong> Inspección visual de la placa madre en busca de capacitores electrolíticos con la parte superior abombada o con fugas de electrolito.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Metódico', explicacion: 'Sigue un proceso de descarte lógico y basado en evidencia.' },
      { titulo: 'Preventivo', explicacion: 'Identifica problemas antes de que causen una falla total.' },
      { titulo: 'Técnico', explicacion: 'Requiere conocimiento de herramientas de diagnóstico especializadas.' },
      { titulo: 'Documentado', explicacion: 'Cada prueba y resultado debe quedar registrado.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Precisión', explicacion: 'Reduce el tiempo de diagnóstico y evita el reemplazo innecesario de componentes.' },
        { titulo: 'Confiabilidad', explicacion: 'Garantiza que el equipo reparado es estable bajo carga.' },
        { titulo: 'Profesionalismo', explicacion: 'Diferencia al técnico avanzado del empírico.' }
      ],
      desventajas: [
        { titulo: 'Tiempo', explicacion: 'Las pruebas de estrés y análisis de logs pueden ser prolongadas.' },
        { titulo: 'Riesgo', explicacion: 'Las pruebas de estrés mal monitorizadas pueden dañar un componente ya de por sí inestable.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Herramientas de Diagnóstico Avanzado',
      columnas: ['Componente', 'Herramienta de Diagnóstico', 'Qué detecta'],
      filas: [
        ['RAM', 'MemTest86', 'Errores de bit, celdas de memoria defectuosas'],
        ['Almacenamiento', 'CrystalDiskInfo / S.M.A.R.T.', 'Sectores reasignados, temperatura, horas de encendido'],
        ['CPU/GPU', 'Prime95 / FurMark + HWMonitor', 'Inestabilidad bajo carga, thermal throttling'],
        ['Sistema Operativo', 'Visor de Eventos / journalctl', 'Drivers fallando, errores de aplicación, kernel panics']
      ]
    },
    videos: [
      { titulo: 'Cómo analizar un BSOD con BlueScreenView', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v1_1', duracion: '16:30' },
      { titulo: 'Diagnóstico avanzado con MemTest86', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v1_2', duracion: '14:45' },
      { titulo: 'Interpretación de logs en Linux con journalctl', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v1_3', duracion: '18:20' },
      { titulo: 'Pruebas de estrés y monitoreo térmico profesional', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v1_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-2-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: 'esp-002-3ro-t2-2', modulo: 'esp-002', nivel: '3ro', trimestre: 2, unidad: 2,
    titulo: 'Mantenimiento preventivo de servidores y equipos de red',
    introduccion: 'Los servidores y equipos de red son el corazón de la infraestructura TI. A diferencia de las PCs de escritorio, requieren protocolos de mantenimiento estrictos, limpieza de racks, actualizaciones de firmware coordinadas y respaldos de configuración para garantizar una disponibilidad del 99.9% (o superior).',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El polvo es el enemigo silencioso de los servidores. La acumulación de polvo en los disipadores de los switches y servidores puede aumentar la temperatura interna hasta en 15°C, reduciendo drásticamente la vida útil de los componentes electrónicos.' },
    paraQueSirve: '• Ejecutar protocolos de limpieza física en racks y centros de datos\n• Gestionar actualizaciones de firmware de forma segura y planificada\n• Realizar respaldos de configuraciones de routers y switches\n• Monitorear el estado de salud de servidores (RAID, fuentes, ventiladores)',
    desarrollo: {
      subtemas: [
        { titulo: '2.1 Limpieza física en entornos de rack', contenido: '<p>Protocolos de limpieza sin interrumpir el servicio:</p><ul style="padding-left:1.5rem;"><li><strong>Seguridad:</strong> Uso de pulseras antiestáticas, gafas y mascarilla. Nunca usar aspiradoras domésticas (generan estática); usar sopladores de aire comprimido con boquilla antiestática.</li><li><strong>Procedimiento:</strong> Limpieza de filtros de aire de los gabinetes, soplado de polvo en fuentes de poder y disipadores de los servidores, organización del cableado (Velcro, no bridas de plástico apretadas).</li><li><strong>Flujo de aire:</strong> Verificar que los paneles ciegos estén instalados en los espacios vacíos del rack para mantener la presión de aire frío.</li></ul>' },
        { titulo: '2.2 Gestión de actualizaciones de firmware', contenido: '<p>El firmware es el software de bajo nivel de los componentes (BIOS/UEFI, controladoras RAID, NICs):</p><ul style="padding-left:1.5rem;"><li><strong>Planificación:</strong> Nunca actualizar firmware en horario laboral. Programar ventanas de mantenimiento.</li><li><strong>Pre-requisitos:</strong> Realizar un respaldo completo (backup) de los datos y de la configuración actual del dispositivo.</li><li><strong>Secuencia:</strong> Seguir estrictamente la matriz de compatibilidad del fabricante. A veces se requiere actualizar a una versión intermedia antes de la más reciente.</li><li><strong>Rollback:</strong> Conocer el procedimiento para revertir el firmware si la actualización falla.</li></ul>' },
        { titulo: '2.3 Respaldo de configuraciones de red', contenido: '<p>La configuración de switches y routers es tan crítica como los datos:</p><ul style="padding-left:1.5rem;"><li><strong>Método manual:</strong> Copiar la configuración running-config a un servidor TFTP/FTP o guardarla localmente como texto.</li><li><strong>Automatización:</strong> Usar herramientas como RANCID, Oxidized o las herramientas de gestión del fabricante (ej. Cisco DNA Center, HPE IMC) para respaldos automáticos diarios.</li></ul>' },
        { titulo: '2.4 Monitoreo del estado de salud del hardware', contenido: '<p>Uso de interfaces de gestión (IPMI, iLO, iDRAC, XCC):</p><ul style="padding-left:1.5rem;"><li>Verificación remota del estado de las fuentes de poder (redundancia), velocidad de los ventiladores y temperaturas de los componentes.</li><li>Revisión de los logs de hardware (SEL - System Event Log) para detectar advertencias de discos (predictive failure) o memoria ECC.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Crítico', explicacion: 'Cualquier error puede causar tiempo de inactividad (downtime) costoso.' },
      { titulo: 'Planificado', explicacion: 'Se ejecuta en ventanas de mantenimiento aprobadas.' },
      { titulo: 'Documentado', explicacion: 'Cada paso y cambio de configuración debe quedar registrado.' },
      { titulo: 'Preventivo', explicacion: 'Busca evitar fallas antes de que ocurran.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Alta disponibilidad', explicacion: 'Reduce drásticamente las fallas inesperadas de hardware.' },
        { titulo: 'Longevidad', explicacion: 'Prolonga la vida útil de equipos costosos.' },
        { titulo: 'Recuperación rápida', explicacion: 'Los respaldos de configuración permiten restaurar servicios en minutos.' }
      ],
      desventajas: [
        { titulo: 'Complejidad', explicacion: 'Requiere conocimientos específicos de cada fabricante.' },
        { titulo: 'Riesgo de actualización', explicacion: 'Una actualización de firmware fallida puede "brickar" (inutilizar) el equipo.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Mantenimiento de PC vs. Servidor/Rack',
      columnas: ['Aspecto', 'PC de Escritorio', 'Servidor / Equipo de Red'],
      filas: [
        ['Ventana de mantenimiento', 'Cualquier momento (con aviso al usuario)', 'Horario no laboral (madrugada/fines de semana)'],
        ['Limpieza', 'Aire comprimido básico', 'Protocolo estricto, EPP, gestión de flujo de aire'],
        ['Actualizaciones', 'Automáticas o manuales simples', 'Planificadas, con backup previo y matriz de compatibilidad'],
        ['Respaldo', 'Datos de usuario', 'Datos + Configuración completa del dispositivo']
      ]
    },
    videos: [
      { titulo: 'Protocolo de limpieza de racks y servidores', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v2_1', duracion: '18:30' },
      { titulo: 'Actualización segura de firmware en servidores', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v2_2', duracion: '16:45' },
      { titulo: 'Respaldo y restauración de configuraciones en switches', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v2_3', duracion: '14:20' },
      { titulo: 'Monitoreo de hardware con iLO / iDRAC', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v2_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-2-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: 'esp-002-3ro-t2-3', modulo: 'esp-002', nivel: '3ro', trimestre: 2, unidad: 2,
    titulo: 'Mantenimiento correctivo de sistemas de almacenamiento avanzado',
    introduccion: 'El almacenamiento es el activo más valioso de cualquier organización. El mantenimiento correctivo a este nivel no solo implica reemplazar un disco duro, sino gestionar arreglos RAID, recuperar datos de discos con sectores defectuosos y asegurar la integridad de la información durante el proceso de reparación.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Cuando un disco en un arreglo RAID falla, el rendimiento del arreglo cae drásticamente (especialmente en RAID 5) porque el controlador debe calcular los datos faltantes usando la paridad. Reemplazar el disco fallido lo antes posible es crítico para evitar una segunda falla catastrófica.' },
    paraQueSirve: '• Diagnosticar y reemplazar discos fallidos en arreglos RAID sin pérdida de datos\n• Utilizar software profesional para recuperación de datos en discos con fallos lógicos\n• Comprender la diferencia entre clonación forense y copia simple\n• Aplicar protocolos de cadena de custodia en recuperación de datos',
    desarrollo: {
      subtemas: [
        { titulo: '3.1 Gestión de fallos en arreglos RAID', contenido: '<p>Procedimiento estándar ante un disco fallido en un servidor:</p><ol style="padding-left:1.5rem;"><li><strong>Identificación:</strong> Usar la utilidad de la controladora RAID (ej. MegaCLI, iDRAC) o las luces LED del chasis para identificar la bahía exacta del disco fallido.</li><li><strong>Extracción segura:</strong> Si es hot-swap, extraer el disco con cuidado. Si no, programar una ventana de apagado.</li><li><strong>Reemplazo:</strong> Insertar un disco de repuesto con igual o mayor capacidad y velocidad (ej. reemplazar un HDD con un SSD del mismo tamaño puede no ser compatible con la controladora).</li><li><strong>Reconstrucción (Rebuild):</strong> Iniciar el proceso de reconstrucción desde la utilidad de la controladora y monitorear el progreso. ¡No reiniciar el servidor durante este proceso!</li></ol>' },
        { titulo: '3.2 Recuperación de datos en discos con sectores defectuosos', contenido: '<p>Cuando un disco falla a nivel físico (ruidos, sectores defectuosos), el objetivo es salvar los datos, no reparar el disco:</p><ul style="padding-left:1.5rem;"><li><strong>No usar chkdsk /f o fsck:</strong> Estas herramientas pueden sobrescribir o destruir datos intentando "reparar" el sistema de archivos en un disco moribundo.</li><li><strong>Clonación sector por sector:</strong> Usar herramientas como <code>ddrescue</code> (Linux) o HDDSuperClone para crear una imagen bit a bit del disco dañino en un disco sano, ignorando los sectores defectuosos y reintentando la lectura.</li><li><strong>Trabajo sobre la imagen:</strong> Una vez creada la imagen, se trabaja sobre ella (no sobre el disco original) para recuperar archivos usando software como R-Studio, TestDisk o PhotoRec.</li></ul>' },
        { titulo: '3.3 Protocolos de cadena de custodia', contenido: '<p>Si los datos son para un proceso legal o de auditoría, se debe preservar la integridad de la evidencia:</p><ul style="padding-left:1.5rem;"><li><strong>Documentación:</strong> Registrar quién, cuándo, cómo y por qué se manipula el disco.</li><li><strong>Bloqueo de escritura:</strong> Usar un bloqueador de escritura (write blocker) de hardware al conectar el disco a la estación de trabajo para garantizar que no se altere ni un solo bit del disco original.</li><li><strong>Hashing:</strong> Calcular hashes (MD5, SHA-256) del disco original y de la imagen clonada para demostrar que son idénticos.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Crítico', explicacion: 'La prioridad absoluta es la preservación de los datos.' },
      { titulo: 'Metódico', explicacion: 'Requiere seguir protocolos estrictos para evitar la destrucción de evidencia o datos.' },
      { titulo: 'Especializado', explicacion: 'Utiliza herramientas de software y hardware específicas.' },
      { titulo: 'Documentado', explicacion: 'Cada paso debe quedar registrado, especialmente en forense.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Recuperación', explicacion: 'Permite salvar información que se creía perdida.' },
        { titulo: 'Integridad', explicacion: 'Los protocolos de cadena de custodia garantizan la validez legal de los datos.' },
        { titulo: 'Minimiza el impacto', explicacion: 'El reemplazo hot-swap en RAID evita el tiempo de inactividad.' }
      ],
      desventajas: [
        { titulo: 'Costo', explicacion: 'El software profesional y los bloqueadores de escritura son costosos.' },
        { titulo: 'Tiempo', explicacion: 'La clonación de discos dañados puede ser un proceso muy lento.' },
        { titulo: 'Riesgo', explicacion: 'Manipular un disco físicamente dañado puede terminar de destruirlo si no se tiene experiencia.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Recuperación de Datos: Lógica vs. Física',
      columnas: ['Tipo de Fallo', 'Causa', 'Herramienta Principal', 'Nivel de Complejidad'],
      filas: [
        ['Lógico', 'Borrado accidental, formato, corrupción de SO', 'TestDisk, R-Studio, Recuva', 'Medio'],
        ['Físico Leve', 'Sectores defectuosos, PCB dañada', 'ddrescue, reemplazo de PCB', 'Alto'],
        ['Físico Severo', 'Cabezal rayando platos, motor atascado', 'Sala limpia (Clean Room), reemplazo de cabezal', 'Muy Alto (Solo laboratorios especializados)']
      ]
    },
    videos: [
      { titulo: 'Reemplazo y reconstrucción de disco en RAID', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v3_1', duracion: '16:30' },
      { titulo: 'Clonación de discos dañados con ddrescue', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v3_2', duracion: '20:45' },
      { titulo: 'Recuperación de datos con R-Studio', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v3_3', duracion: '18:20' },
      { titulo: 'Cadena de custodia y bloqueadores de escritura', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v3_4', duracion: '14:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-2-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: 'esp-002-3ro-t2-4', modulo: 'esp-002', nivel: '3ro', trimestre: 2, unidad: 2,
    titulo: 'Gestión avanzada de energía y refrigeración',
    introduccion: 'La energía y la temperatura son los dos factores que más impactan la vida útil y la estabilidad de los equipos informáticos. En este tema se abordan el mantenimiento de sistemas de alimentación ininterrumpida (UPS), la gestión de sistemas de refrigeración líquida y las mejores prácticas de gestión térmica en centros de datos.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Por cada 10°C que aumenta la temperatura de operación de un componente electrónico por encima de su rango recomendado, su vida útil se reduce a la mitad (Regla de Arrhenius). Una buena gestión térmica no es un lujo, es una necesidad para la confiabilidad.' },
    paraQueSirve: '• Realizar mantenimiento preventivo y pruebas de carga en sistemas UPS\n• Gestionar y mantener sistemas de refrigeración líquida (AIO y custom loops)\n• Implementar prácticas de gestión térmica en racks y centros de datos\n• Diagnosticar fallos relacionados con la alimentación eléctrica',
    desarrollo: {
      subtemas: [
        { titulo: '4.1 Mantenimiento y pruebas de sistemas UPS', contenido: '<p>El UPS es la última línea de defensa contra fallos de energía:</p><ul style="padding-left:1.5rem;"><li><strong>Inspección visual:</strong> Buscar baterías hinchadas, fugas de ácido o conexiones corroídas.</li><li><strong>Prueba de autodiagnóstico:</strong> Ejecutar la prueba de batería integrada del UPS (generalmente desde su panel frontal o software de gestión).</li><li><strong>Prueba de carga (Load Test):</strong> Desconectar el UPS de la red eléctrica con una carga real conectada para verificar que las baterías pueden sostener el equipo el tiempo esperado. ¡Hacer esto en una ventana de mantenimiento controlada!</li><li><strong>Reemplazo de baterías:</strong> Las baterías VRLA típicas duran 3-5 años. Reemplazarlas preventivamente, no esperar a que fallen.</li></ul>' },
        { titulo: '4.2 Mantenimiento de sistemas de refrigeración líquida', contenido: '<p>Los sistemas de refrigeración líquida (especialmente los custom loops) requieren mantenimiento periódico:</p><ul style="padding-left:1.5rem;"><li><strong>AIO (All-In-One):</strong> Son sellados. El mantenimiento se limita a limpiar el polvo del radiador y verificar que la bomba no haga ruidos extraños (cavitación). Si la bomba falla, generalmente se reemplaza la unidad completa.</li><li><strong>Custom Loop:</strong> Drenar el líquido, inspeccionar los bloques de agua por acumulación de biocida o corrosión, limpiar con agua destilada y ácido cítrico suave si hay depósitos, y rellenar con líquido nuevo. Reemplazar el líquido cada 12-24 meses.</li></ul>' },
        { titulo: '4.3 Gestión térmica en centros de datos', contenido: '<p>Mejores prácticas para mantener la temperatura bajo control:</p><ul style="padding-left:1.5rem;"><li><strong>Pasillos fríos y calientes:</strong> Asegurar que los gabinetes estén orientados para que el aire frío entre por el frente y salga caliente por la parte trasera, sin mezclarse.</li><li><strong>Paneles ciegos:</strong> Instalar paneles ciegos en todas las unidades U vacías del rack para evitar que el aire caliente recircule hacia el frente.</li><li><strong>Monitoreo ambiental:</strong> Usar sensores de temperatura y humedad en la parte superior, media e inferior de los racks para detectar puntos calientes (hot spots).</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Crítico', explicacion: 'Fallos en energía o refrigeración causan apagados inmediatos y daño a hardware.' },
      { titulo: 'Preventivo', explicacion: 'El mantenimiento debe hacerse antes de que el componente falle.' },
      { titulo: 'Especializado', explicacion: 'Requiere conocimientos de termodinámica básica y sistemas eléctricos.' },
      { titulo: 'Regulado', explicacion: 'Sigue normativas de centros de datos y seguridad eléctrica.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Confiabilidad', explicacion: 'Garantiza que los equipos operen dentro de sus especificaciones térmicas y eléctricas.' },
        { titulo: 'Longevidad', explicacion: 'Prolonga significativamente la vida útil de los componentes.' },
        { titulo: 'Eficiencia', explicacion: 'Un centro de datos bien refrigerado consume menos energía en aire acondicionado.' }
      ],
      desventajas: [
        { titulo: 'Costo', explicacion: 'Las pruebas de carga y el reemplazo preventivo de baterías tienen un costo.' },
        { titulo: 'Complejidad', explicacion: 'Los custom loops y la gestión de racks requieren mano de obra especializada.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Tipos de Refrigeración Líquida',
      columnas: ['Tipo', 'Mantenimiento', 'Riesgo de Fuga', 'Vida Útil'],
      filas: [
        ['AIO (All-In-One)', 'Bajo (limpieza de radiador)', 'Muy bajo (sellado de fábrica)', '5-7 años (hasta que la bomba falle)'],
        ['Custom Loop', 'Alto (drenado, limpieza, rellenado anual)', 'Medio (depende de la calidad de las conexiones)', 'Indefinida (con mantenimiento adecuado)']
      ]
    },
    videos: [
      { titulo: 'Pruebas de carga y mantenimiento de UPS', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v4_1', duracion: '18:30' },
      { titulo: 'Mantenimiento de un Custom Loop de refrigeración', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v4_2', duracion: '22:45' },
      { titulo: 'Gestión de pasillos fríos y calientes en Data Centers', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v4_3', duracion: '14:20' },
      { titulo: 'Diagnóstico de fallos en fuentes de poder con multímetro', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v4_4', duracion: '16:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-2-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: 'esp-002-3ro-t2-5', modulo: 'esp-002', nivel: '3ro', trimestre: 2, unidad: 2,
    titulo: 'Sustitución y actualización de componentes críticos',
    introduccion: 'A medida que la tecnología avanza, el mantenimiento correctivo y preventivo incluye la actualización de componentes críticos como la BIOS/UEFI, la sustitución de componentes de montaje superficial (SMD) y la gestión de la compatibilidad de hardware en equipos legacy y modernos.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Una actualización de BIOS fallida puede "brickar" (dejar inutilizable) una placa madre. Sin embargo, muchas placas madre modernas de gama media y alta incluyen funciones de "BIOS Flashback" que permiten reprogramar el chip de BIOS usando solo una memoria USB y la fuente de poder, sin necesidad de que el CPU o la RAM estén instalados.' },
    paraQueSirve: '• Actualizar firmware (BIOS/UEFI) de forma segura y recuperable\n• Identificar y sustituir componentes SMD básicos (capacitores, fusibles)\n• Diagnosticar problemas de compatibilidad de hardware\n• Aplicar técnicas básicas de microsoldadura para reparaciones de placa',
    desarrollo: {
      subtemas: [
        { titulo: '5.1 Actualización segura de BIOS/UEFI', contenido: '<p>Procedimiento para minimizar el riesgo de "brickear" la placa:</p><ol style="padding-left:1.5rem;"><li><strong>Verificar modelo exacto:</strong> Incluir el número de revisión de la placa (ej. Rev 1.0, Rev 2.0). El firmware de una no funciona en la otra.</li><li><strong>Estabilidad eléctrica:</strong> Asegurar que el equipo esté conectado a un UPS. Un corte de energía durante el flasheo es fatal.</li><li><strong>Resetear a valores por defecto:</strong> Antes de actualizar, cargar los "Optimized Defaults" en la BIOS.</li><li><strong>Post-actualización:</strong> Después de flashear, volver a cargar los valores por defecto y luego reconfigurar las opciones personalizadas (XMP, orden de arranque).</li></ol>' },
        { titulo: '5.2 Diagnóstico y sustitución de componentes SMD básicos', contenido: '<p>Componentes comunes que fallan y pueden ser reemplazados con una estación de soldadura:</p><ul style="padding-left:1.5rem;"><li><strong>Capacitores electrolíticos:</strong> Identificables por estar hinchados o con fugas. Se desoldan con aire caliente o soldador, y se reemplazan por uno con el mismo valor (µF) y voltaje igual o mayor.</li><li><strong>Fusibles SMD (0 ohm):</strong> Se usan como protección. Si un corto los quema, se abren. Se pueden puentear temporalmente para diagnóstico, pero deben reemplazarse por un fusible del mismo amperaje.</li><li><strong>MOSFETs:</strong> Comunes en las fases del VRM. Requieren técnica de soldadura precisa y pasta térmica nueva en el disipador.</li></ul>' },
        { titulo: '5.3 Técnicas básicas de microsoldadura', contenido: '<p>Herramientas y buenas prácticas:</p><ul style="padding-left:1.5rem;"><li><strong>Estación de aire caliente:</strong> Para quitar y poner componentes multipata (chips, MOSFETs). Usar la temperatura y flujo de aire adecuados para no dañar la placa o componentes vecinos.</li><li><strong>Soldador de punta fina:</strong> Para componentes de dos terminales y limpieza de pads.</li><li><strong>Flux:</strong> Esencial. Sin flux, la soldadura no fluye y se crean puentes fríos.</li><li><strong>Limpieza:</strong> Usar alcohol isopropílico al 99% y un cepillo antiestático para remover todo residuo de flux después de soldar.</li></ul>' },
        { titulo: '5.4 Gestión de compatibilidad de hardware', contenido: '<p>Al actualizar componentes (ej. CPU o RAM), verificar:</p><ul style="padding-left:1.5rem;"><li><strong>QVL (Qualified Vendor List):</strong> Lista de memoria RAM probada y certificada por el fabricante de la placa madre.</li><li><strong>Soporte de CPU:</strong> A veces se requiere una actualización de BIOS para que la placa reconozca una CPU de una generación más nueva (aunque el socket sea el mismo).</li><li><strong>Limitaciones de la plataforma:</strong> Ej. un procesador que soporta PCIe 4.0, pero la placa madre solo tiene trazas para PCIe 3.0, limitando la velocidad.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Preciso', explicacion: 'Requiere habilidad manual y atención al detalle.' },
      { titulo: 'Riesgo controlado', explicacion: 'Se siguen protocolos para minimizar el daño al equipo.' },
      { titulo: 'Técnico', explicacion: 'Requiere conocimiento de electrónica y herramientas de soldadura.' },
      { titulo: 'Documentado', explicacion: 'Se debe registrar el antes y el después de la intervención.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Reparabilidad', explicacion: 'Permite salvar placas madre que de otro modo serían desechadas.' },
        { titulo: 'Costo', explicacion: 'Reparar un componente es mucho más barato que reemplazar la placa entera.' },
        { titulo: 'Actualización', explicacion: 'Extiende la vida útil del equipo con componentes más modernos.' }
      ],
      desventajas: [
        { titulo: 'Curva de aprendizaje', explicacion: 'La microsoldadura requiere práctica para no dañar las pistas de la placa.' },
        { titulo: 'Herramientas', explicacion: 'Requiere inversión en estación de soldadura, microscopio y consumibles.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Métodos de Actualización de BIOS',
      columnas: ['Método', 'Requisitos', 'Riesgo', 'Uso típico'],
      filas: [
        ['Desde el SO (Windows)', 'Software del fabricante en Windows', 'Medio (si el SO se cuelga)', 'Usuarios finales'],
        ['Desde la BIOS (USB)', 'USB formateado en FAT32', 'Bajo (proceso aislado)', 'Recomendado, estándar'],
        ['BIOS Flashback', 'Solo fuente de poder y USB', 'Muy bajo (no necesita CPU/RAM)', 'Recuperación de placas "brickeadas" o actualización sin CPU']
      ]
    },
    videos: [
      { titulo: 'Guía segura para actualizar BIOS/UEFI', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v5_1', duracion: '16:30' },
      { titulo: 'Reemplazo de capacitores y MOSFETs con estación de aire', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v5_2', duracion: '22:45' },
      { titulo: 'Técnicas básicas de microsoldadura para técnicos', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v5_3', duracion: '18:20' },
      { titulo: 'Cómo leer la QVL de memoria RAM', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v5_4', duracion: '12:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-2-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: 'esp-002-3ro-t2-6', modulo: 'esp-002', nivel: '3ro', trimestre: 2, unidad: 2,
    titulo: 'Mantenimiento de impresoras y equipos de imagen multifuncionales',
    introduccion: 'Las impresoras y multifuncionales son los periféricos que más fallas reportan en un entorno de oficina. Su mantenimiento requiere conocimientos específicos de mecánica, óptica y sistemas de tinta/tóner, diferenciándose completamente del mantenimiento de PCs.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Más del 80% de las fallas de impresión (atascos, manchas) se deben a la humedad del papel o al uso de papel de baja calidad que suelta polvo de calcio, el cual se adhiere a los rodillos y al tambor del tóner, causando atascos y manchas repetitivas en la página.' },
    paraQueSirve: '• Diagnosticar y resolver atascos de papel y errores mecánicos\n• Realizar mantenimiento preventivo de impresoras láser y de inyección de tinta\n• Reemplazar consumibles (tóner, cabezales, fusores) de forma correcta\n• Configurar impresoras de red y solucionar problemas de conectividad',
    desarrollo: {
      subtemas: [
        { titulo: '6.1 Mantenimiento de impresoras láser', contenido: '<p>Componentes clave y su mantenimiento:</p><ul style="padding-left:1.5rem;"><li><strong>Rodillo de toma de papel (Pickup Roller):</strong> Limpiar con un paño humedecido en alcohol isopropílico o agua con jabón suave para restaurar la fricción y evitar atascos.</li><li><strong>Unidad de fusión (Fuser):</strong> No limpiar con líquidos. Si el tónar no se adhiere al papel, la unidad de fusión está gastada y debe reemplazarse.</li><li><strong>Tambor (Drum):</strong> Si aparecen manchas repetitivas cada ciertas pulgadas, el tambor está rayado o sucio. Limpiar con un paño seco y suave o reemplazar.</li><li><strong>Corona de transferencia:</strong> Limpiar el hilo de corona (si la impresora lo tiene) con el cepillo verde integrado para evitar líneas verticales en blanco.</li></ul>' },
        { titulo: '6.2 Mantenimiento de impresoras de inyección de tinta', contenido: '<p>El enemigo principal es la tinta seca:</p><ul style="padding-left:1.5rem;"><li><strong>Limpieza de cabezales:</strong> Ejecutar la utilidad de software de limpieza de cabezales. Si no funciona, realizar una limpieza profunda. Evitar hacer más de 3 seguidas, ya que llenan la almohadilla de desecho de tinta.</li><li><strong>Alineación de cabezales:</strong> Ejecutar tras cambiar cartuchos para asegurar la calidad de impresión.</li><li><strong>Prevención:</strong> Imprimir al menos una página a color por semana para evitar que la tinta se seque en los inyectores.</li></ul>' },
        { titulo: '6.3 Resolución de atascos de papel', contenido: '<p>Protocolo seguro para evitar dañar los sensores:</p><ol style="padding-left:1.5rem;"><li><strong>Apagar y desconectar:</strong> Siempre desconectar la impresora antes de manipular el interior.</li><li><strong>Seguir la ruta del papel:</strong> Abrir las compuertas en el orden que indica el manual (generalmente de atrás hacia adelante).</li><li><strong>Extracción:</strong> Tirar del papel en la misma dirección en la que viaja, con ambas manos y de forma lenta y constante. Nunca tirar hacia atrás, ya que se pueden romper las levas de los sensores.</li><li><strong>Inspección:</strong> Usar una linterna para verificar que no queden trozos minúsculos de papel en los rodillos.</li></ol>' },
        { titulo: '6.4 Configuración y diagnóstico de red en impresoras', contenido: '<p>Problemas comunes y soluciones:</p><ul style="padding-left:1.5rem;"><li><strong>IP Estática:</strong> Asignar una IP estática a la impresora en el router o en el panel de la impresora para evitar que cambie y se pierda la conexión en las PCs.</li><li><strong>Ping:</strong> Verificar conectividad básica haciendo ping a la IP de la impresora.</li><li><strong>Página de configuración:</strong> Imprimir la página de configuración de red desde el menú de la impresora para verificar IP, máscara y puerta de enlace.</li><li><strong>Puertos:</strong> En Windows, verificar que el puerto de la impresora coincida con la IP actual y que el protocolo sea RAW (puerto 9100) o WSD.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Mecánico', explicacion: 'Involucra partes móviles, rodillos y engranajes.' },
      { titulo: 'Químico', explicacion: 'Manejo de tóner (polvo) y tinta (líquido) con precaución.' },
      { titulo: 'Sistemático', explicacion: 'Requiere seguir la ruta del papel y los manuales de servicio.' },
      { titulo: 'Preventivo', explicacion: 'La limpieza regular evita el 80% de las fallas.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Eficiencia', explicacion: 'Un mantenimiento preventivo reduce drásticamente los atascos y llamadas de soporte.' },
        { titulo: 'Vida útil', explicacion: 'Prolonga la vida de componentes costosos como el fusor y el tambor.' },
        { titulo: 'Calidad', explicacion: 'Garantiza una impresión nítida y sin manchas.' }
      ],
      desventajas: [
        { titulo: 'Suciedad', explicacion: 'El tóner es un polvo fino y tóxico que requiere limpieza cuidadosa.' },
        { titulo: 'Fragilidad', explicacion: 'Los sensores y levas de plástico son fáciles de romper si se fuerza el papel atascado.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Láser vs. Inyección de Tinta',
      columnas: ['Aspecto', 'Impresora Láser', 'Impresora de Inyección'],
      filas: [
        ['Consumible', 'Tóner (polvo)', 'Cartuchos de tinta (líquido)'],
        ['Mantenimiento', 'Limpieza de rodillos, reemplazo de fusor/tambor', 'Limpieza de cabezales, prevención de tinta seca'],
        ['Falla común', 'Atascos de papel, manchas de tóner', 'Cabezales obstruidos, tinta seca'],
        ['Costo por página', 'Bajo (ideal para alto volumen)', 'Alto (ideal para bajo volumen o fotos)']
      ]
    },
    videos: [
      { titulo: 'Mantenimiento preventivo de impresora láser', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v6_1', duracion: '16:30' },
      { titulo: 'Cómo desatascar papel sin romper la impresora', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v6_2', duracion: '12:45' },
      { titulo: 'Limpieza y alineación de cabezales de inyección', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v6_3', duracion: '14:20' },
      { titulo: 'Diagnóstico de red en impresoras multifuncionales', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v6_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-2-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: 'esp-002-3ro-t2-7', modulo: 'esp-002', nivel: '3ro', trimestre: 2, unidad: 2,
    titulo: 'Protocolos de mantenimiento en entornos empresariales',
    introduccion: 'En una empresa, el mantenimiento no se hace "cuando se tiene tiempo". Se rige por Acuerdos de Nivel de Servicio (SLA), ventanas de mantenimiento estrictas y planes de rollback para garantizar que la interrupción del servicio sea mínima y controlada.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Un minuto de inactividad en un centro de datos de gran escala puede costar a una empresa más de $9,000 USD. Por eso, las intervenciones de mantenimiento se planifican con días o semanas de anticipación y se comunican a todos los afectados.' },
    paraQueSirve: '• Comprender y aplicar Acuerdos de Nivel de Servicio (SLA)\n• Planificar y ejecutar ventanas de mantenimiento sin afectar la operación\n• Diseñar y ejecutar planes de rollback ante fallas en la actualización\n• Documentar intervenciones con estándares profesionales',
    desarrollo: {
      subtemas: [
        { titulo: '7.1 Acuerdos de Nivel de Servicio (SLA)', contenido: '<p>El SLA define las expectativas entre el proveedor de TI y el cliente:</p><ul style="padding-left:1.5rem;"><li><strong>Tiempo de Respuesta:</strong> Cuánto tiempo tarda el técnico en tomar el caso.</li><li><strong>Tiempo de Resolución:</strong> Cuánto tiempo se tiene para solucionar el problema.</li><li><strong>Disponibilidad:</strong> Porcentaje de tiempo que el sistema debe estar operativo (ej. 99.9% = máximo 8.76 horas de inactividad al año).</li><li><strong>Penalizaciones:</strong> Consecuencias por no cumplir con los tiempos acordados.</li></ul>' },
        { titulo: '7.2 Ventanas de mantenimiento', contenido: '<p>Periodos planificados para realizar intervenciones que requieren apagar o reiniciar servicios:</p><ul style="padding-left:1.5rem;"><li><strong>Planificación:</strong> Definir la fecha y hora (generalmente fines de semana o madrugadas) con la aprobación del cliente.</li><li><strong>Comunicación:</strong> Notificar a todos los usuarios afectados con al menos 48-72 horas de anticipación.</li><li><strong>Checklist:</strong> Tener una lista paso a paso de las acciones a realizar para minimizar el tiempo de inactividad.</li></ul>' },
        { titulo: '7.3 Planes de Rollback (Reversión)', contenido: '<p>Siempre se debe tener un plan B en caso de que la actualización o reparación falle:</p><ul style="padding-left:1.5rem;"><li><strong>Backups previos:</strong> Tener una imagen del sistema o un respaldo de la configuración antes de tocar nada.</li><li><strong>Punto de restauración:</strong> Crear un punto de restauración en Windows o un snapshot en máquinas virtuales.</li><li><strong>Procedimiento de reversión:</strong> Documentar los pasos exactos para volver al estado anterior de forma rápida y segura.</li></ul>' },
        { titulo: '7.4 Documentación y cierre de incidentes', contenido: '<p>El trabajo no termina hasta que se documenta:</p><ul style="padding-left:1.5rem;"><li><strong>Registro de acciones:</strong> Qué se hizo, qué componentes se reemplazaron (con números de serie).</li><li><strong>Pruebas de validación:</strong> Evidencia de que el sistema funciona correctamente tras la intervención.</li><li><strong>Recomendaciones:</strong> Sugerencias al cliente para prevenir que el problema vuelva a ocurrir (ej. "Se recomienda reemplazar el UPS en 3 meses").</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Formal', explicacion: 'Se rige por contratos, SLAs y procedimientos estandarizados.' },
      { titulo: 'Planificado', explicacion: 'Nada se hace sin una ventana de mantenimiento aprobada.' },
      { titulo: 'Seguro', explicacion: 'Siempre se incluye un plan de rollback.' },
      { titulo: 'Trazable', explicacion: 'Cada acción queda documentada en el sistema de tickets.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Profesionalismo', explicacion: 'Genera confianza en el cliente al demostrar organización.' },
        { titulo: 'Minimiza riesgos', explicacion: 'Los planes de rollback evitan que un fallo menor se convierta en una catástrofe.' },
        { titulo: 'Claridad', explicacion: 'El SLA establece expectativas claras para ambas partes.' }
      ],
      desventajas: [
        { titulo: 'Burocracia', explicacion: 'Requiere llenar formularios y obtener aprobaciones antes de actuar.' },
        { titulo: 'Rigidez', explicacion: 'Puede dificultar la respuesta a emergencias no planificadas si no hay un SLA de emergencia.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Niveles de Disponibilidad (SLA)',
      columnas: ['Porcentaje', 'Nombre', 'Tiempo de inactividad permitido al año'],
      filas: [
        ['99%', 'Two Nines', '3 días, 15 horas, 39 minutos'],
        ['99.9%', 'Three Nines', '8 horas, 45 minutos, 57 segundos'],
        ['99.99%', 'Four Nines', '52 minutos, 35 segundos'],
        ['99.999%', 'Five Nines', '5 minutos, 15 segundos']
      ]
    },
    videos: [
      { titulo: 'Gestión de SLA y ventanas de mantenimiento', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v7_1', duracion: '16:30' },
      { titulo: 'Cómo crear un plan de rollback efectivo', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v7_2', duracion: '14:45' },
      { titulo: 'Documentación profesional de incidentes de TI', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v7_3', duracion: '12:20' },
      { titulo: 'Comunicación efectiva con el cliente durante una falla', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v7_4', duracion: '11:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-2-tema7', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: 'esp-002-3ro-t2-8', modulo: 'esp-002', nivel: '3ro', trimestre: 2, unidad: 2,
    titulo: 'Recuperación de datos y forense digital básica',
    introduccion: 'Cuando el mantenimiento correctivo involucra discos con datos sensibles o potencial evidencia legal, las técnicas de recuperación de datos deben fusionarse con los principios básicos de la forense digital para garantizar que la información no sea alterada y sea admisible si es necesario.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El comando "Eliminar" en un sistema operativo no borra los datos del disco; solo marca el espacio como "disponible". Los datos permanecen físicamente en el disco hasta que son sobrescritos por nueva información, lo que hace posible su recuperación con las herramientas adecuadas.' },
    paraQueSirve: '• Aplicar técnicas de clonación forense bit a bit\n• Utilizar bloqueadores de escritura (write blockers) de hardware\n• Recuperar archivos eliminados o particiones perdidas con software profesional\n• Entender los principios básicos de la cadena de custodia',
    desarrollo: {
      subtemas: [
        { titulo: '8.1 Principios de la forense digital básica', contenido: '<p>Reglas de oro al manipular un disco con datos críticos:</p><ul style="padding-left:1.5rem;"><li><strong>No encender el sistema original:</strong> Si el sistema operativo está dañado o se sospecha de un ataque, encenderlo puede sobrescribir evidencia o activar un malware.</li><li><strong>Uso de Write Blocker:</strong> Conectar el disco a una estación de trabajo a través de un bloqueador de escritura de hardware para garantizar que el sistema operativo no pueda escribir ni un solo bit en el disco original.</li><li><strong>Documentación:</strong> Registrar el número de serie del disco, la hora de la extracción y las personas presentes.</li></ul>' },
        { titulo: '8.2 Clonación forense (Imaging)', contenido: '<p>El objetivo es crear una copia exacta, bit a bit, del disco original:</p><ul style="padding-left:1.5rem;"><li><strong>Herramientas:</strong> <code>dd</code> o <code>ddrescue</code> en Linux, FTK Imager o EnCase en Windows.</li><li><strong>Verificación:</strong> Calcular el hash (MD5 o SHA-256) del disco original y del archivo de imagen clonado. Si los hashes coinciden, la clonación es perfecta y la integridad está garantizada.</li><li><strong>Trabajo sobre la copia:</strong> Todo el análisis y recuperación de datos se realiza sobre la imagen clonada, nunca sobre el disco original.</li></ul>' },
        { titulo: '8.3 Recuperación de datos con software profesional', contenido: '<p>Una vez que se tiene la imagen clonada, se utilizan herramientas para recuperar la información:</p><ul style="padding-left:1.5rem;"><li><strong>TestDisk:</strong> Excelente para recuperar particiones eliminadas o tablas de partición corruptas.</li><li><strong>PhotoRec:</strong> Recupera archivos por su firma (file carving), ignorando el sistema de archivos. Ideal cuando el sistema de archivos está destruido.</li><li><strong>R-Studio / EaseUS:</strong> Herramientas comerciales con interfaces gráficas que permiten previsualizar archivos recuperables antes de guardarlos.</li></ul>' },
        { titulo: '8.4 Cadena de custodia', contenido: '<p>Documento que registra la secuencia de custodia, control, transferencia, análisis y disposición de la evidencia digital:</p><ul style="padding-left:1.5rem;"><li><strong>Quién:</strong> Nombre y firma de cada persona que manejó la evidencia.</li><li><strong>Cuándo:</strong> Fecha y hora de cada transferencia.</li><li><strong>Por qué:</strong> Razón de la transferencia o análisis.</li><li><strong>Dónde:</strong> Lugar de almacenamiento seguro (armario con llave, bolsa sellada).</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'No destructivo', explicacion: 'La regla principal es no alterar la evidencia original.' },
      { titulo: 'Documentado', explicacion: 'Cada paso debe quedar registrado en la cadena de custodia.' },
      { titulo: 'Verificable', explicacion: 'El uso de hashes criptográficos garantiza la integridad de la copia.' },
      { titulo: 'Metódico', explicacion: 'Requiere seguir protocolos estrictos para que la evidencia sea válida.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Integridad', explicacion: 'Garantiza que los datos recuperados son exactamente los que estaban en el disco.' },
        { titulo: 'Recuperación', explicacion: 'Permite salvar información que se creía perdida permanentemente.' },
        { titulo: 'Validez legal', explicacion: 'La cadena de custodia hace que la evidencia sea admisible en un proceso legal.' }
      ],
      desventajas: [
        { titulo: 'Tiempo', explicacion: 'La clonación de discos grandes o dañados puede tardar días.' },
        { titulo: 'Costo', explicacion: 'El software profesional y los bloqueadores de escritura son inversiones significativas.' },
        { titulo: 'Complejidad', explicacion: 'Requiere un conocimiento profundo de sistemas de archivos y estructuras de datos.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Copia Simple vs. Clonación Forense',
      columnas: ['Característica', 'Copia Simple (Drag & Drop)', 'Clonación Forense (Bit a Bit)'],
      filas: [
        ['Archivos recuperados', 'Solo archivos visibles y accesibles', 'Todo, incluyendo archivos eliminados y espacio no asignado'],
        ['Integridad', 'No verificable', 'Verificable mediante hashes (MD5/SHA-256)'],
        ['Alteración del original', 'Sí (cambia fechas de último acceso)', 'No (se usa write blocker)'],
        ['Validez legal', 'Baja o nula', 'Alta (admisible en corte)']
      ]
    },
    videos: [
      { titulo: 'Principios básicos de forense digital', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v8_1', duracion: '18:30' },
      { titulo: 'Clonación de discos con ddrescue y verificación de hash', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v8_2', duracion: '22:45' },
      { titulo: 'Recuperación de particiones con TestDisk', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v8_3', duracion: '16:20' },
      { titulo: 'Cadena de custodia en evidencia digital', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v8_4', duracion: '14:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-2-tema8', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: 'esp-002-3ro-t2-9', modulo: 'esp-002', nivel: '3ro', trimestre: 2, unidad: 2,
    titulo: 'Mantenimiento de entornos virtualizados',
    introduccion: 'La virtualización es la base de la TI moderna. El mantenimiento ya no se centra solo en el hardware físico, sino en el hipervisor, las máquinas virtuales (VMs), los snapshots y la optimización de recursos para garantizar el rendimiento y la disponibilidad de los servicios virtualizados.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'La "consolidación de servidores" mediante virtualización permite que un solo servidor físico de alta gama ejecute decenas de máquinas virtuales, reduciendo drásticamente el consumo de energía, el espacio en el centro de datos y los costos de hardware.' },
    paraQueSirve: '• Realizar mantenimiento del hipervisor (actualizaciones, parches)\n• Gestionar y limpiar snapshots y clones de máquinas virtuales\n• Optimizar la asignación de recursos (CPU, RAM, almacenamiento) en VMs\n• Implementar estrategias de respaldo y recuperación de entornos virtuales',
    desarrollo: {
      subtemas: [
        { titulo: '9.1 Mantenimiento del hipervisor', contenido: '<p>El hipervisor (VMware ESXi, Proxmox VE, Hyper-V) es el sistema operativo base:</p><ul style="padding-left:1.5rem;"><li><strong>Actualizaciones:</strong> Aplicar parches de seguridad y actualizaciones del hipervisor durante ventanas de mantenimiento. En clústeres, usar vMotion o migración en vivo para mover las VMs a otro nodo antes de actualizar el nodo actual.</li><li><strong>Monitoreo de recursos:</strong> Verificar que el hipervisor no esté sobrecomprometido (overcommitted) en CPU o RAM, lo que causaría degradación del rendimiento en todas las VMs.</li><li><strong>Almacenamiento:</strong> Monitorear el espacio en los datastores. Un datastore lleno al 100% detiene todas las VMs que residen en él.</li></ul>' },
        { titulo: '9.2 Gestión de Snapshots y Clones', contenido: '<p>Los snapshots son útiles, pero peligrosos si se abusan:</p><ul style="padding-left:1.5rem;"><li><strong>Propósito:</strong> Son para corto plazo (ej. antes de una actualización de software en la VM), NO son un método de respaldo (backup).</li><li><strong>Riesgo:</strong> Mantener un snapshot por semanas o meses degrada drásticamente el rendimiento del disco, ya que todas las escrituras nuevas se dirigen al archivo delta del snapshot.</li><li><strong>Limpieza:</strong> Consolidar o eliminar los snapshots tan pronto como se confirme que la actualización o cambio fue exitoso.</li><li><strong>Clones:</strong> Usar clones (completos o vinculados) para crear plantillas de VMs de forma segura, en lugar de depender de snapshots antiguos.</li></ul>' },
        { titulo: '9.3 Optimización de recursos de las VMs', contenido: '<p>Ajustar la configuración para mejorar el rendimiento:</p><ul style="padding-left:1.5rem;"><li><strong>VMware Tools / Guest Additions:</strong> Asegurar que estén instalados y actualizados en todas las VMs para un manejo eficiente de recursos y drivers de red/disco optimizados.</li><li><strong>Asignación de recursos:</strong> No asignar más vCPUs de las que la VM realmente necesita, ya que el planificador del hipervisor tiene que esperar a que esos núcleos estén libres, causando "CPU Ready Time" (espera).</li><li><strong>Almacenamiento:</strong> Usar discos de aprovisionamiento delgado (thin provisioning) con monitoreo, o aprovisionamiento grueso (thick) para VMs que requieren rendimiento de disco garantizado.</li></ul>' },
        { titulo: '9.4 Respaldo y recuperación de VMs', contenido: '<p>Estrategias modernas de backup en entornos virtuales:</p><ul style="padding-left:1.5rem;"><li><strong>Backup a nivel de imagen:</strong> Herramientas como Veeam Backup & Replication o Proxmox Backup Server que capturan la VM completa (configuración y discos) sin necesidad de instalar agentes dentro de la VM.</li><li><strong>Regla 3-2-1:</strong> Aplicar la regla de respaldo también a las VMs, enviando una copia a un repositorio fuera del sitio o en la nube.</li><li><strong>Pruebas de recuperación:</strong> Utilizar funciones como "Instant VM Recovery" de Veeam para probar que el respaldo es funcional sin afectar la producción.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Centralizado', explicacion: 'El mantenimiento se realiza desde una consola de gestión única.' },
      { titulo: 'Dinámico', explicacion: 'Permite mover cargas de trabajo en vivo sin interrupción.' },
      { titulo: 'Eficiente', explicacion: 'Maximiza el uso del hardware físico subyacente.' },
      { titulo: 'Crítico', explicacion: 'Un fallo en el hipervisor afecta a todas las VMs que aloja.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Disponibilidad', explicacion: 'La migración en vivo permite mantenimiento del hardware sin downtime.' },
        { titulo: 'Recuperación', explicacion: 'Restaurar una VM desde un respaldo es mucho más rápido que reinstalar un servidor físico.' },
        { titulo: 'Aislamiento', explicacion: 'Una VM comprometida o con fallo no afecta necesariamente a las demás.' }
      ],
      desventajas: [
        { titulo: 'Complejidad', explicacion: 'Requiere conocimientos avanzados de redes de almacenamiento y virtualización.' },
        { titulo: 'Riesgo de snapshot', explicacion: 'El abuso de snapshots puede colapsar el almacenamiento del datastore.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Tipos de Aprovisionamiento de Disco en VMs',
      columnas: ['Tipo', 'Espacio inicial', 'Rendimiento', 'Uso recomendado'],
      filas: [
        ['Thin Provisioning', 'Solo el espacio usado', 'Variable (puede degradarse si el datastore se llena)', 'Entornos de desarrollo, servidores con crecimiento predecible'],
        ['Thick Provisioning (Lazy)', 'Todo el espacio reservado', 'Bueno', 'Servidores de propósito general'],
        ['Thick Provisioning (Eager Zeroed)', 'Todo el espacio reservado y limpiado', 'Óptimo y consistente', 'Bases de datos críticas, servidores de alto rendimiento']
      ]
    },
    videos: [
      { titulo: 'Mantenimiento y actualización de hipervisores', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v9_1', duracion: '18:30' },
      { titulo: 'Peligros y gestión correcta de Snapshots', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v9_2', duracion: '16:45' },
      { titulo: 'Optimización de recursos en Máquinas Virtuales', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v9_3', duracion: '14:20' },
      { titulo: 'Respaldo y recuperación de VMs con Veeam', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v9_4', duracion: '20:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-2-tema9', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: 'esp-002-3ro-t2-10', modulo: 'esp-002', nivel: '3ro', trimestre: 2, unidad: 2,
    titulo: 'Elaboración de informes técnicos avanzados y gestión de activos con CMDB',
    introduccion: 'El trabajo del técnico no termina cuando el equipo funciona. La documentación profesional, la elaboración de informes técnicos detallados y la actualización de la Base de Datos de Gestión de Configuración (CMDB) son lo que separa a un profesional de un aficionado, garantizando la trazabilidad y la mejora continua.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Las organizaciones con una CMDB actualizada y precisa reducen el tiempo medio de resolución (MTTR) de incidentes en un 40%, ya que los técnicos saben exactamente qué configuración tiene el equipo, su historial de fallas y sus dependencias.' },
    paraQueSirve: '• Elaborar informes técnicos profesionales con estructura, evidencias y recomendaciones\n• Actualizar la CMDB con cambios en el hardware y software\n• Utilizar la documentación para justificar inversiones y mejoras\n• Garantizar la trazabilidad de todas las intervenciones realizadas',
    desarrollo: {
      subtemas: [
        { titulo: '10.1 Estructura de un informe técnico profesional', contenido: '<p>Un informe bien estructurado comunica el valor del trabajo realizado:</p><ol style="padding-left:1.5rem;"><li><strong>Encabezado:</strong> Fecha, cliente, número de ticket, técnico responsable.</li><li><strong>Resumen Ejecutivo:</strong> Breve descripción del problema y la solución (para gerencia, sin tecnicismos).</li><li><strong>Diagnóstico:</strong> Descripción detallada de las pruebas realizadas y los hallazgos (con capturas de pantalla o logs).</li><li><strong>Acciones Correctivas:</strong> Paso a paso de lo que se hizo para resolver el problema.</li><li><strong>Pruebas de Validación:</strong> Evidencia de que el sistema funciona correctamente tras la intervención.</li><li><strong>Recomendaciones:</strong> Acciones preventivas para evitar la recurrencia (ej. "Reemplazar el disco duro en los próximos 3 meses", "Aumentar la RAM").</li></ol>' },
        { titulo: '10.2 Gestión de Activos con CMDB', contenido: '<p>La CMDB (Configuration Management Database) es el corazón de la gestión de TI:</p><ul style="padding-left:1.5rem;"><li><strong>Registro de CI:</strong> Cada componente (servidor, switch, licencia de software) es un Elemento de Configuración (CI) con un ID único.</li><li><strong>Atributos:</strong> Número de serie, modelo, ubicación, responsable, fecha de compra, fecha de fin de garantía.</li><li><strong>Relaciones:</strong> La CMDB no es solo un inventario; registra relaciones (ej. "La VM X corre en el Servidor Físico Y, que está en el Rack Z").</li><li><strong>Actualización:</strong> Cada vez que se reemplaza un componente (ej. un disco o una memoria RAM), la CMDB debe actualizarse inmediatamente.</li></ul>' },
        { titulo: '10.3 Herramientas de gestión de inventario', contenido: '<p>Software para automatizar la gestión de activos:</p><ul style="padding-left:1.5rem;"><li><strong>Snipe-IT:</strong> Herramienta de código abierto muy popular para la gestión de activos de TI y licencias.</li><li><strong>GLPI:</strong> Solución integral que combina gestión de activos (inventarios) con sistema de tickets de soporte.</li><li><strong>NetBox:</strong> La herramienta preferida para la documentación de infraestructura de red (IPAM, DCIM) y cableado.</li></ul>' },
        { titulo: '10.4 Justificación de inversiones mediante datos', contenido: '<p>El informe técnico es una herramienta de gestión:</p><ul style="padding-left:1.5rem;"><li><strong>Datos objetivos:</strong> En lugar de decir "el servidor es lento", el informe dice "El servidor presenta un 95% de uso de CPU y 90% de uso de RAM de forma sostenida, causando tiempos de respuesta superiores a 5 segundos".</li><li><strong>Recomendación basada en datos:</strong> "Se recomienda la ampliación de 16GB a 32GB de RAM, con un costo estimado de $X, lo que mejorará el rendimiento en un Y%".</li><li><strong>Historial:</strong> Usar el historial de la CMDB para demostrar que un equipo ha requerido 5 reparaciones en 6 meses, justificando su reemplazo definitivo.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Profesional', explicacion: 'Utiliza un lenguaje claro, objetivo y estructurado.' },
      { titulo: 'Evidenciable', explicacion: 'Se apoya en capturas, logs y datos medibles.' },
      { titulo: 'Trazable', explicacion: 'Permite seguir el historial de vida de un activo.' },
      { titulo: 'Proactivo', explicacion: 'Incluye recomendaciones para prevenir futuros fallos.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Profesionalismo', explicacion: 'Eleva la percepción del valor del servicio técnico.' },
        { titulo: 'Toma de decisiones', explicacion: 'Proporciona a la gerencia los datos necesarios para aprobar presupuestos.' },
        { titulo: 'Eficiencia futura', explicacion: 'Un historial bien documentado acelera el diagnóstico de fallas recurrentes.' }
      ],
      desventajas: [
        { titulo: 'Tiempo', explicacion: 'Redactar informes detallados y actualizar la CMDB requiere tiempo adicional.' },
        { titulo: 'Disciplina', explicacion: 'La CMDB solo es útil si todo el equipo se compromete a mantenerla actualizada.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Inventario vs. CMDB',
      columnas: ['Característica', 'Inventario Tradicional', 'CMDB'],
      filas: [
        ['Enfoque', 'Contar y listar activos', 'Gestionar activos y sus relaciones'],
        ['Datos', 'Estáticos (qué tengo)', 'Dinámicos (cómo se conecta y afecta a otros)'],
        ['Uso principal', 'Contabilidad y auditoría financiera', 'Gestión de servicios TI y resolución de incidentes'],
        ['Ejemplo', 'Lista de 50 servidores', 'El Servidor A aloja la Base de Datos que usa la Aplicación B']
      ]
    },
    videos: [
      { titulo: 'Cómo redactar un informe técnico profesional', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v10_1', duracion: '16:30' },
      { titulo: 'Introducción a la gestión de activos con Snipe-IT', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v10_2', duracion: '18:45' },
      { titulo: 'Documentación de infraestructura con NetBox', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v10_3', duracion: '20:20' },
      { titulo: 'De técnico a profesional: La importancia de la documentación', url: 'https://www.youtube.com/watch?v=esp002_3ro_t2_v10_4', duracion: '14:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-2-tema10', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];