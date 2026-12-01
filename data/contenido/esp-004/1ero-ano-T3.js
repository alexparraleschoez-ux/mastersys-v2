/**
 * ESP-004: Soporte Técnico Informático
 * Nivel: 1ro BTI | Trimestre 3
 * 10 temas de Diagnóstico Avanzado, Mantenimiento Integral y Documentación
 */

export const temasEsp004_1ro_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: 'esp-004-1ro-t3-1', modulo: 'esp-004', nivel: '1ro', trimestre: 3, unidad: 3,
    titulo: 'Metodologías avanzadas de troubleshooting y diagnóstico',
    introduccion: 'El troubleshooting avanzado va más allá de "reiniciar y ver qué pasa". Requiere metodologías estructuradas como el Análisis de Causa Raíz (RCA), los 5 Porqués y el Diagrama de Ishikawa para identificar el origen real de una falla y evitar que se repita.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El 80% de las fallas recurrentes en TI se deben a que se trató el síntoma y no la causa raíz. Aplicar metodologías como los "5 Porqués" reduce drásticamente los reincidencias de tickets.' },
    paraQueSirve: '• Aplicar metodologías estructuradas para resolver problemas complejos\n• Diferenciar entre síntomas y causas raíz\n• Utilizar herramientas visuales como el Diagrama de Ishikawa\n• Reducir la reincidencia de fallas en los equipos',
    desarrollo: {
      subtemas: [
        { titulo: '1.1 El proceso de troubleshooting estructurado', contenido: '<p>Un enfoque sistemático para resolver problemas:</p><ol style="padding-left:1.5rem;"><li><strong>Identificar el problema:</strong> Recopilar información del usuario y observar síntomas.</li><li><strong>Establecer una teoría de causa probable:</strong> Basada en experiencia y lógica.</li><li><strong>Probar la teoría:</strong> Realizar pruebas para confirmar o descartar la teoría.</li><li><strong>Establecer un plan de acción:</strong> Definir los pasos para resolver el problema.</li><li><strong>Verificar la funcionalidad:</strong> Comprobar que el sistema funciona correctamente.</li><li><strong>Documentar:</strong> Registrar el problema, la causa y la solución.</li></ol>' },
        { titulo: '1.2 Análisis de Causa Raíz (RCA)', contenido: '<p>Técnica para identificar el origen fundamental de un problema, no solo sus síntomas:</p><ul style="padding-left:1.5rem;"><li><strong>Objetivo:</strong> Prevenir que el problema vuelva a ocurrir.</li><li><strong>Enfoque:</strong> Preguntar "¿por qué?" hasta llegar a la causa subyacente del proceso o sistema, no culpar a las personas.</li><li><strong>Herramientas:</strong> Diagrama de Ishikawa (Espina de Pescado), 5 Porqués, Árbol de Fallos.</li></ul>' },
        { titulo: '1.3 La técnica de los "5 Porqués"', contenido: '<p>Método iterativo de interrogación para explorar relaciones de causa y efecto:</p><ul style="padding-left:1.5rem;"><li><strong>Problema:</strong> La PC no enciende.</li><li>¿Por qué? -> No llega energía a la placa.</li><li>¿Por qué? -> El cable de poder está suelto.</li><li>¿Por qué? -> El usuario lo movió al limpiar.</li><li>¿Por qué? -> El cable no tiene seguro de retención.</li><li><strong>Causa Raíz:</strong> Uso de cables de poder sin seguro en zonas de tránsito. <strong>Solución:</strong> Reemplazar por cables con seguro o fijarlos con bridas.</li></ul>' },
        { titulo: '1.4 Diagrama de Ishikawa (Espina de Pescado)', contenido: '<p>Herramienta visual para categorizar las posibles causas de un problema:</p><ul style="padding-left:1.5rem;"><li><strong>Categorías típicas (6M):</strong> Mano de obra (usuario), Máquina (hardware), Método (procedimiento), Material (consumibles), Medio ambiente (temperatura, polvo), Medición (herramientas de diagnóstico).</li><li><strong>Uso:</strong> Lluvia de ideas en equipo para no dejar ninguna causa potencial sin evaluar.</li></ul>' },
        { titulo: '1.5 Aislamiento de variables', contenido: '<p>Técnica fundamental en diagnóstico de hardware:</p><ul style="padding-left:1.5rem;"><li><strong>Prueba A/B:</strong> Sustituir un componente sospechoso por uno conocido como funcional (ej. probar con otra fuente de poder o otro módulo de RAM).</li><li><strong>Configuración mínima:</strong> Arrancar la PC solo con CPU, un módulo de RAM y fuente de poder para descartar otros periféricos.</li><li><strong>Divide y vencerás:</strong> Dividir el sistema en subsistemas para probar cada uno por separado.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Sistemático', explicacion: 'Sigue un orden lógico, no prueba al azar.' },
      { titulo: 'Analítico', explicacion: 'Busca la causa raíz, no solo el síntoma.' },
      { titulo: 'Documentable', explicacion: 'Cada paso y hallazgo se registra para referencia futura.' },
      { titulo: 'Preventivo', explicacion: 'La solución final busca evitar la recurrencia.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Eficiencia', explicacion: 'Resuelve el problema de fondo, ahorrando tiempo a largo plazo.' },
        { titulo: 'Menos reincidencia', explicacion: 'Al atacar la causa raíz, el fallo no vuelve a aparecer.' },
        { titulo: 'Profesionalismo', explicacion: 'Demuestra un enfoque maduro y estructurado del soporte.' }
      ],
      desventajas: [
        { titulo: 'Tiempo inicial', explicacion: 'Requiere más tiempo de análisis que una solución parche.' },
        { titulo: 'Curva de aprendizaje', explicacion: 'Requiere práctica para formular las preguntas correctas.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Enfoque de Resolución de Problemas',
      columnas: ['Aspecto', 'Enfoque Tradicional (Parche)', 'Enfoque RCA (Causa Raíz)'],
      filas: [
        ['Objetivo', 'Restaurar el servicio rápido', 'Eliminar la causa del problema'],
        ['Duración de la solución', 'Temporal, el problema suele volver', 'Permanente'],
        ['Costo a largo plazo', 'Alto (reparaciones repetidas)', 'Bajo (se resuelve una vez)'],
        ['Ejemplo', 'Reiniciar el router cada día', 'Reemplazar el router por uno defectuoso']
      ]
    },
    videos: [
      { titulo: 'Metodología de Troubleshooting de CompTIA A+', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v1_1', duracion: '16:30' },
      { titulo: 'Técnica de los 5 Porqués aplicada a TI', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v1_2', duracion: '12:45' },
      { titulo: 'Cómo usar el Diagrama de Ishikawa en soporte técnico', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v1_3', duracion: '14:20' },
      { titulo: 'Aislamiento de variables en diagnóstico de hardware', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v1_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-3-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: 'esp-004-1ro-t3-2', modulo: 'esp-004', nivel: '1ro', trimestre: 3, unidad: 3,
    titulo: 'Diagnóstico y reparación de hardware a nivel componente',
    introduccion: 'El técnico de soporte debe ser capaz de utilizar herramientas de medición para diagnosticar fallas físicas en componentes como fuentes de poder, discos duros, RAM y cables, determinando si un componente es reparable o debe ser reemplazado.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Una fuente de poder puede mostrar voltajes "normales" en reposo, pero colapsar y caer por debajo del umbral cuando se le exige potencia (bajo carga). Por eso, las pruebas de estrés son tan importantes como las mediciones estáticas.' },
    paraQueSirve: '• Utilizar el multímetro para verificar voltajes y continuidad\n• Diagnosticar fallas en fuentes de poder, RAM y discos duros\n• Determinar la viabilidad de reparación vs. reemplazo\n• Aplicar medidas de seguridad durante la manipulación de hardware',
    desarrollo: {
      subtemas: [
        { titulo: '2.1 Uso del multímetro en diagnóstico de PC', contenido: '<p>Herramienta esencial para medir magnitudes eléctricas:</p><ul style="padding-left:1.5rem;"><li><strong>Medición de voltaje DC:</strong> Verificar los rieles de la fuente de poder (12V, 5V, 3.3V). Tolerancia típica: ±5%.</li><li><strong>Prueba de continuidad:</strong> Verificar si un cable, fusible o pista está intacto (el multímetro emite un sonido).</li><li><strong>Precaución:</strong> Nunca medir continuidad en un circuito energizado; puede dañar el multímetro.</li></ul>' },
        { titulo: '2.2 Diagnóstico de la Fuente de Poder (PSU)', contenido: '<p>Pruebas para determinar si la fuente es la culpable:</p><ul style="padding-left:1.5rem;"><li><strong>Prueba del clip (Paperclip test):</strong> Puentear el pin verde (PS_ON) con un negro (GND) para ver si el ventilador gira. (Prueba básica de encendido).</li><li><strong>Prueba de carga:</strong> Usar un tester de fuentes de poder o un multímetro bajo carga para verificar que los voltajes no caigan.</li><li><strong>Síntomas de falla:</strong> Reinicios aleatorios, olores a quemado, ruidos de chisporroteo, ventilador que no gira.</li></ul>' },
        { titulo: '2.3 Diagnóstico de Memoria RAM', contenido: '<p>La RAM es una causa común de pantallazos azules (BSOD):</p><ul style="padding-left:1.5rem;"><li><strong>Inspección visual:</strong> Buscar contactos oxidados o sucios. Limpiar con goma de borrar blanca y alcohol isopropílico.</li><li><strong>Prueba de aislamiento:</strong> Probar un solo módulo de RAM a la vez en diferentes ranuras para descartar fallos del módulo o de la ranura de la placa madre.</li><li><strong>Software de diagnóstico:</strong> MemTest86 para detectar errores de celdas de memoria que el SO no reporta claramente.</li></ul>' },
        { titulo: '2.4 Diagnóstico de Almacenamiento (HDD/SSD)', contenido: '<p>Identificar discos moribundos antes de que fallen catastróficamente:</p><ul style="padding-left:1.5rem;"><li><strong>HDD:</strong> Escuchar ruidos mecánicos anormales (clics, raspados). Usar herramientas como CrystalDiskInfo para ver el estado S.M.A.R.T. (Sectores reasignados).</li><li><strong>SSD:</strong> Verificar la salud del disco, el porcentaje de vida restante y errores de lectura/escritura mediante el software del fabricante.</li><li><strong>Prueba de reemplazo:</strong> Si el sistema es inestable, clonar el disco a uno nuevo y probar la estabilidad.</li></ul>' },
        { titulo: '2.5 Seguridad en la manipulación de hardware', contenido: '<p>Protocolos para evitar daños a los componentes y al técnico:</p><ul style="padding-left:1.5rem;"><li><strong>Desconexión total:</strong> Apagar el equipo, desconectar el cable de poder y presionar el botón de encendido por 10 segundos para descargar capacitores.</li><li><strong>Protección ESD:</strong> Usar pulsera antiestática conectada a tierra o tocar una parte metálica sin pintar del chasis antes de tocar componentes.</li><li><strong>Herramientas adecuadas:</strong> Usar destornilladores del tamaño correcto para no barrer los tornillos o dañar la carcasa.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Preciso', explicacion: 'Se basa en mediciones y pruebas objetivas, no en suposiciones.' },
      { titulo: 'Metódico', explicacion: 'Sigue un orden de descarte lógico para aislar el componente fallido.' },
      { titulo: 'Seguro', explicacion: 'Prioriza la protección del técnico y la integridad de los datos.' },
      { titulo: 'Resolutivo', explicacion: 'Permite tomar la decisión correcta: reparar o reemplazar.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Ahorro', explicacion: 'Evita el reemplazo innecesario de componentes que están buenos.' },
        { titulo: 'Confiabilidad', explicacion: 'Las pruebas con multímetro y software dan certeza del diagnóstico.' },
        { titulo: 'Prevención', explicacion: 'Detectar un disco o fuente fallando a tiempo evita pérdida de datos.' }
      ],
      desventajas: [
        { titulo: 'Riesgo', explicacion: 'Manipular hardware abierto requiere cuidado para no causar cortos.' },
        { titulo: 'Tiempo', explicacion: 'El proceso de aislamiento de variables puede ser prolongado.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Pruebas de Hardware Comunes',
      columnas: ['Componente', 'Herramienta de Diagnóstico', 'Indicador de Fallo'],
      filas: [
        ['Fuente de Poder', 'Multímetro / Tester de PSU', 'Voltajes fuera de rango (±5%) o fuente no enciende'],
        ['Memoria RAM', 'MemTest86 / Aislamiento', 'Errores de celda o la PC no arranca con ese módulo'],
        ['Disco Duro (HDD)', 'CrystalDiskInfo / Escucha', 'Sectores reasignados, ruidos de "clic" mecánico'],
        ['Cables / Fusibles', 'Multímetro (Modo Continuidad)', 'No hay sonido/pitido al tocar ambos extremos']
      ]
    },
    videos: [
      { titulo: 'Cómo usar un multímetro para diagnosticar una PC', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v2_1', duracion: '18:30' },
      { titulo: 'Prueba de fuente de poder con multímetro y tester', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v2_2', duracion: '14:45' },
      { titulo: 'Diagnóstico y limpieza de módulos de RAM', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v2_3', duracion: '12:20' },
      { titulo: 'Interpretación de atributos S.M.A.R.T. en discos duros', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v2_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-3-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: 'esp-004-1ro-t3-3', modulo: 'esp-004', nivel: '1ro', trimestre: 3, unidad: 3,
    titulo: 'Despliegue de software e imágenes de sistema',
    introduccion: 'En entornos con múltiples equipos, instalar el sistema operativo y las aplicaciones uno por uno es ineficiente. El uso de imágenes de sistema y herramientas de clonación permite desplegar configuraciones estandarizadas de manera rápida y consistente.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Herramientas como Clonezilla o las soluciones de despliegue de Microsoft (MDT/WDS) pueden reducir el tiempo de preparación de una PC nueva de varias horas a menos de 30 minutos, garantizando que todos los equipos tengan la misma configuración de seguridad y software.' },
    paraQueSirve: '• Crear y restaurar imágenes de sistema para despliegue masivo\n• Utilizar herramientas de clonación de discos (ej. Clonezilla)\n• Comprender el proceso de generalización con Sysprep\n• Estandarizar configuraciones de software en un entorno laboral',
    desarrollo: {
      subtemas: [
        { titulo: '3.1 Concepto de imagen de sistema', contenido: '<p>Una copia exacta (bit a bit) o comprimida de una unidad de almacenamiento:</p><ul style="padding-left:1.5rem;"><li><strong>Contenido:</strong> Incluye el sistema operativo, controladores, aplicaciones instaladas y configuraciones del usuario.</li><li><strong>Ventaja:</strong> Permite restaurar un equipo a un estado conocido y funcional en minutos, en lugar de horas de instalación manual.</li><li><strong>Tipos:</strong> Imagen completa (todo el disco) o imagen de partición (solo la partición del sistema).</li></ul>' },
        { titulo: '3.2 Herramientas de clonación y despliegue', contenido: '<p>Software utilizado para crear y restaurar imágenes:</p><ul style="padding-left:1.5rem;"><li><strong>Clonezilla:</strong> Herramienta gratuita y de código abierto, muy potente para clonación local o a través de red.</li><li><strong>Macrium Reflect / Acronis:</strong> Soluciones comerciales con interfaces más amigables y funciones de respaldo incremental.</li><li><strong>Microsoft Deployment Toolkit (MDT):</strong> Solución empresarial para automatizar el despliegue de Windows en múltiples equipos.</li></ul>' },
        { titulo: '3.3 El proceso de Generalización (Sysprep)', contenido: '<p>Preparar una imagen de Windows para ser desplegada en hardware diferente:</p><ul style="padding-left:1.5rem;"><li><strong>Problema:</strong> Una imagen de Windows contiene identificadores únicos (SID, nombre de equipo) que no deben duplicarse en una red.</li><li><strong>Solución (Sysprep):</strong> Herramienta de Windows que elimina la información específica del sistema (SID, controladores de hardware), permitiendo que la imagen se adapte al nuevo hardware al arrancar.</li><li><strong>Modo Auditoría:</strong> Permite instalar software y actualizaciones en la imagen antes de generalizarla.</li></ul>' },
        { titulo: '3.4 Creación de una imagen maestra (Gold Image)', contenido: '<p>Pasos para crear una imagen estandarizada para la organización:</p><ol style="padding-left:1.5rem;"><li>Instalar el sistema operativo en un equipo de referencia.</li><li>Instalar todas las actualizaciones de Windows y controladores necesarios.</li><li>Instalar el software estándar de la empresa (Office, antivirus, herramientas específicas).</li><li>Configurar políticas y preferencias del sistema.</li><li>Ejecutar Sysprep para generalizar la imagen.</li><li>Capturar la imagen con la herramienta de clonación elegida.</li></ol>' },
        { titulo: '3.5 Restauración y consideraciones de hardware', contenido: '<p>Al desplegar una imagen en un equipo nuevo:</p><ul style="padding-left:1.5rem;"><li><strong>Compatibilidad de controladores:</strong> La imagen debe contener controladores genéricos o el sistema debe poder descargar los específicos al primer inicio.</li><li><strong>Tamaño del disco:</strong> El disco de destino debe ser igual o mayor en capacidad que el disco de origen (o la partición de origen).</li><li><strong>Activación de Windows:</strong> Puede ser necesario reactivar Windows o usar claves de activación por volumen (KMS/MAK) en entornos empresariales.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Eficiente', explicacion: 'Reduce drásticamente el tiempo de configuración de nuevos equipos.' },
      { titulo: 'Consistente', explicacion: 'Garantiza que todos los equipos tengan la misma configuración base.' },
      { titulo: 'Escalable', explicacion: 'Permite desplegar decenas o cientos de equipos con el mismo esfuerzo.' },
      { titulo: 'Recuperable', explicacion: 'Facilita la restauración rápida ante fallos catastróficos de software.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Ahorro de tiempo', explicacion: 'Minimiza la intervención manual repetitiva.' },
        { titulo: 'Estandarización', explicacion: 'Reduce la variabilidad y los errores de configuración.' },
        { titulo: 'Seguridad', explicacion: 'Asegura que todos los equipos tengan el antivirus y parches al día desde el inicio.' }
      ],
      desventajas: [
        { titulo: 'Rigidez', explicacion: 'Una imagen muy específica puede no ser compatible con hardware muy diferente.' },
        { titulo: 'Espacio', explicacion: 'Las imágenes completas ocupan considerable espacio de almacenamiento.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Instalación Manual vs. Despliegue por Imagen',
      columnas: ['Aspecto', 'Instalación Manual', 'Despliegue por Imagen'],
      filas: [
        ['Tiempo por equipo', '2 a 4 horas', '15 a 30 minutos'],
        ['Consistencia', 'Baja (depende del técnico)', 'Alta (idéntica en todos)'],
        ['Esfuerzo humano', 'Alto (interacción constante)', 'Bajo (proceso automatizado)'],
        ['Flexibilidad de hardware', 'Alta (se instalan drivers específicos)', 'Media (requiere imagen genérica o inyección de drivers)']
      ]
    },
    videos: [
      { titulo: 'Creación de una imagen maestra de Windows con Sysprep', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v3_1', duracion: '20:30' },
      { titulo: 'Clonación de discos con Clonezilla paso a paso', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v3_2', duracion: '18:45' },
      { titulo: 'Despliegue de imágenes en entornos de red', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v3_3', duracion: '16:20' },
      { titulo: 'Consideraciones de activación y licencias en clonación', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v3_4', duracion: '12:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-3-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: 'esp-004-1ro-t3-4', modulo: 'esp-004', nivel: '1ro', trimestre: 3, unidad: 3,
    titulo: 'Soporte avanzado a impresoras y escáneres de red',
    introduccion: 'Las impresoras y escáneres de red son críticos en cualquier oficina. Su configuración va más allá de instalar un driver; implica asignación de IP, configuración de servidores de impresión y resolución de problemas de conectividad y atascos complejos.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Más del 40% de los tickets de "no imprime" se deben a conflictos de IP o a que el equipo está en una subred diferente a la impresora, no a un fallo físico del dispositivo.' },
    paraQueSirve: '• Configurar impresoras de red con IP estática y puertos correctos\n• Resolver problemas de cola de impresión y servidores de impresión\n• Diagnosticar fallos de conectividad y escaneo en red\n• Realizar mantenimiento preventivo avanzado de estos dispositivos',
    desarrollo: {
      subtemas: [
        { titulo: '4.1 Configuración de red en impresoras', contenido: '<p>Establecer una conexión de red estable y predecible:</p><ul style="padding-left:1.5rem;"><li><strong>IP Estática vs. DHCP:</strong> Siempre asignar una IP estática (o una reserva DHCP) a las impresoras de red para que los clientes siempre la encuentren en la misma dirección.</li><li><strong>Configuración del Puerto:</strong> En Windows, crear un puerto "Standard TCP/IP Port" apuntando a la IP de la impresora, no usar WSD (Web Services for Devices) que es propenso a fallos.</li><li><strong>Ping y Web Interface:</strong> Verificar la conectividad haciendo ping a la IP y accediendo a la interfaz web de administración de la impresora.</li></ul>' },
        { titulo: '4.2 Servidores de Impresión y Colas', contenido: '<p>Gestión centralizada de la impresión en la red:</p><ul style="padding-left:1.5rem;"><li><strong>Función:</strong> Un servidor (Windows Server o una PC dedicada) gestiona las colas de impresión, liberando a los clientes de procesar el trabajo.</li><li><strong>Problemas comunes:</strong> La cola de impresión se "atasca". Solución: Detener el servicio "Spooler de impresión", borrar los archivos en C:\Windows\System32\spool\PRINTERS, y reiniciar el servicio.</li><li><strong>Permisos:</strong> Verificar que el grupo "Todos" o los usuarios específicos tengan permisos de "Imprimir" en la propiedad de la impresora compartida.</li></ul>' },
        { titulo: '4.3 Diagnóstico de escáneres de red', contenido: '<p>El escaneo a red (Scan to Folder o Scan to Email) es una fuente frecuente de tickets:</p><ul style="padding-left:1.5rem;"><li><strong>Scan to Folder (SMB):</strong> Requiere una carpeta compartida en la red con permisos de escritura para la cuenta de servicio configurada en la impresora. Verificar credenciales y ruta de red (ej. \\servidor\escaneos).</li><li><strong>Scan to Email (SMTP):</strong> La impresora necesita configuración de servidor SMTP, puerto (usualmente 587 con TLS) y credenciales de una cuenta de correo para enviar los escaneos.</li><li><strong>Pruebas:</strong> Imprimir una página de configuración de red desde el panel de la impresora para verificar su configuración de red actual.</li></ul>' },
        { titulo: '4.4 Mantenimiento preventivo avanzado', contenido: '<p>Más allá de la limpieza básica:</p><ul style="padding-left:1.5rem;"><li><strong>Rodillos de alimentación (Pickup rollers):</strong> Limpiar con un paño humedecido en alcohol isopropílico o un limpiador de goma específico para restaurar la fricción y evitar atascos.</li><li><strong>Unidad de fusión (Fuser):</strong> Inspeccionar visualmente (con la impresora fría y desconectada) en busca de tóner acumulado o película dañada que cause manchas repetitivas.</li><li><strong>Actualización de Firmware:</strong> Aplicar las actualizaciones del fabricante para corregir errores de conectividad o seguridad.</li></ul>' },
        { titulo: '4.5 Resolución de atascos de papel complejos', contenido: '<p>Protocolo seguro para evitar dañar el equipo:</p><ol style="padding-left:1.5rem;"><li>Apagar y desenchufar la impresora.</li><li>Seguir las guías visuales de la impresora para abrir las compuertas en el orden correcto.</li><li>Tirar del papel siempre en la dirección del recorrido del papel, nunca hacia atrás, para no dañar los sensores o rodillos.</li><li>Usar una linterna para verificar que no queden fragmentos pequeños de papel en el camino.</li><li>Restablecer la impresora y realizar una prueba de impresión.</li></ol>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Especializado', explicacion: 'Requiere conocimiento de protocolos de red (SMB, SMTP, TCP/IP).' },
      { titulo: 'Crítico', explicacion: 'La impresión es un servicio esencial en la mayoría de las oficinas.' },
      { titulo: 'Metódico', explicacion: 'El diagnóstico sigue un flujo lógico de conectividad a configuración.' },
      { titulo: 'Preventivo', explicacion: 'El mantenimiento adecuado reduce drásticamente los atascos y fallos.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Centralización', explicacion: 'Facilita la gestión y el mantenimiento de los dispositivos.' },
        { titulo: 'Eficiencia', explicacion: 'Resolver la causa raíz de red evita tickets recurrentes.' },
        { titulo: 'Durabilidad', explicacion: 'El mantenimiento preventivo extiende la vida útil de los rodillos y fusores.' }
      ],
      desventajas: [
        { titulo: 'Complejidad', explicacion: 'La configuración de escaneo a red puede ser confusa.' },
        { titulo: 'Dependencia de red', explicacion: 'Si la red cae, la impresora de red se vuelve inutilizable.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Métodos de Escaneo en Red',
      columnas: ['Método', 'Requisito Principal', 'Ventaja', 'Desventaja'],
      filas: [
        ['Scan to Folder (SMB)', 'Carpeta compartida con permisos', 'Archivos directamente en la red', 'Configuración de permisos de Windows puede ser compleja'],
        ['Scan to Email (SMTP)', 'Cuenta de correo y servidor SMTP', 'Envío directo al usuario, más flexible', 'Requiere configuración de autenticación y puertos'],
        ['Scan to USB', 'Puerto USB en la impresora', 'No depende de la red, muy seguro', 'Requiere interacción física, riesgo de virus por USB']
      ]
    },
    videos: [
      { titulo: 'Configuración de impresora de red con IP estática', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v4_1', duracion: '16:30' },
      { titulo: 'Resolución de problemas de cola de impresión y Spooler', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v4_2', duracion: '14:45' },
      { titulo: 'Configuración de escaneo a carpeta (SMB) en impresoras', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v4_3', duracion: '18:20' },
      { titulo: 'Mantenimiento preventivo de rodillos y unidad de fusión', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v4_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-3-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: 'esp-004-1ro-t3-5', modulo: 'esp-004', nivel: '1ro', trimestre: 3, unidad: 3,
    titulo: 'Protección eléctrica y puesta a tierra en entornos TI',
    introduccion: 'La energía eléctrica inestable es una de las principales causas de fallos prematuros en hardware. Un técnico de soporte debe comprender cómo proteger los equipos mediante UPS, reguladores y, fundamentalmente, una correcta puesta a tierra.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Una fuente de poder conmutada moderna puede operar con un rango amplio de voltaje (100-240V), pero las fluctuaciones rápidas (transitorios) y la falta de una tierra física adecuada pueden dañar irreversiblemente los componentes sensibles de la placa madre.' },
    paraQueSirve: '• Comprender la importancia de la puesta a tierra física\n• Seleccionar y dimensionar UPS y reguladores de voltaje\n• Medir voltajes y continuidad con un multímetro\n• Identificar riesgos eléctricos en el puesto de trabajo',
    desarrollo: {
      subtemas: [
        { titulo: '5.1 Conceptos básicos de electricidad para TI', contenido: '<p>Parámetros fundamentales que todo técnico debe conocer:</p><ul style="padding-left:1.5rem;"><li><strong>Voltaje (V):</strong> La "presión" que empuja la corriente. En Ecuador, el estándar es 120V AC.</li><li><strong>Corriente (I):</strong> El flujo de electrones, medido en Amperios (A).</li><li><strong>Potencia (P):</strong> La cantidad de energía consumida, medida en Watts (W). P = V x I.</li><li><strong>Corriente Alterna (AC) vs. Corriente Continua (DC):</strong> La red entrega AC, pero los componentes de la PC usan DC (la fuente de poder hace la conversión).</li></ul>' },
        { titulo: '5.2 La importancia crítica de la Puesta a Tierra', contenido: '<p>El sistema de tierra física es la medida de seguridad más importante:</p><ul style="padding-left:1.5rem;"><li><strong>Función de seguridad:</strong> Proporciona un camino de baja resistencia para que la corriente de fuga (por un fallo) vaya a tierra, activando el disyuntor y evitando que el usuario reciba una descarga.</li><li><strong>Función de referencia:</strong> Proporciona un voltaje de referencia estable (0V) para que los circuitos electrónicos de la computadora funcionen correctamente y no se dañen por estática o ruido eléctrico.</li><li><strong>Verificación:</strong> Un tomacorriente debe tener Fase, Neutro y Tierra. Se puede verificar con un multímetro (debe haber ~120V entre Fase y Neutro, y entre Fase y Tierra; y ~0V entre Neutro y Tierra).</li></ul>' },
        { titulo: '5.3 Dispositivos de Protección Eléctrica', contenido: '<p>Herramientas para proteger el hardware:</p><ul style="padding-left:1.5rem;"><li><strong>Supresor de picos (Surge Protector):</strong> Protege contra picos de voltaje breves (ej. por rayos lejanos). No protege contra apagones.</li><li><strong>Regulador de Voltaje:</strong> Corrige las variaciones de voltaje (subidas y bajadas) para mantener una salida estable. Útil en zonas con red inestable.</li><li><strong>UPS (Sistema de Alimentación Ininterrumpida):</strong> Proporciona energía de batería temporal durante un apagón, permitiendo un apagado seguro. Los UPS en línea (Double Conversion) ofrecen la mejor protección, ya que el equipo siempre se alimenta de la batería, aislando completamente de la red.</li></ul>' },
        { titulo: '5.4 Dimensionamiento de un UPS', contenido: '<p>Cómo elegir el UPS adecuado para un equipo:</p><ol style="padding-left:1.5rem;"><li><strong>Calcular la carga:</strong> Sumar el consumo en Watts de la PC y el monitor (ej. PC 300W + Monitor 50W = 350W).</li><li><strong>Factor de potencia:</strong> Los UPS se venden en VA (Volt-Amperios). Para convertir Watts a VA, dividir por el factor de potencia (típicamente 0.6 a 0.7). Ej: 350W / 0.6 = ~583 VA.</li><li><strong>Margen de seguridad:</strong> Elegir un UPS con al menos un 20-30% más de capacidad (ej. un UPS de 700 VA o más).</li><li><strong>Tiempo de autonomía:</strong> Verificar las especificaciones del fabricante para saber cuántos minutos de respaldo ofrece a esa carga.</li></ol>' },
        { titulo: '5.5 Diagnóstico de problemas eléctricos con multímetro', contenido: '<p>Pruebas básicas de seguridad en el puesto de trabajo:</p><ul style="padding-left:1.5rem;"><li><strong>Prueba de continuidad del cable de tierra:</strong> Medir entre el pin de tierra del tomacorriente y una parte metálica del chasis de la PC. Debe haber continuidad (cerca de 0 ohmios).</li><li><strong>Medición de voltaje de salida:</strong> Verificar que la fuente de poder entrega los voltajes correctos en los conectores (12V, 5V, 3.3V) con la PC encendida.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Fundamental', explicacion: 'La base de la seguridad y estabilidad del hardware.' },
      { titulo: 'Preventivo', explicacion: 'Protege la inversión en equipos tecnológicos.' },
      { titulo: 'Medible', explicacion: 'Los parámetros eléctricos se pueden verificar con herramientas.' },
      { titulo: 'Normativo', explicacion: 'Debe cumplir con los reglamentos eléctricos locales.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Seguridad', explicacion: 'Protege la vida del usuario y la integridad de los equipos.' },
        { titulo: 'Estabilidad', explicacion: 'Previene reinicios y fallos de software por voltaje inestable.' },
        { titulo: 'Longevidad', explicacion: 'Extiende la vida útil de los componentes electrónicos.' }
      ],
      desventajas: [
        { titulo: 'Costo', explicacion: 'Los dispositivos de protección de calidad (UPS en línea) tienen un costo elevado.' },
        { titulo: 'Infraestructura', explicacion: 'Requiere una instalación eléctrica correcta (tierra física) que a veces no existe en edificios antiguos.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Dispositivos de Protección Eléctrica',
      columnas: ['Dispositivo', 'Protege contra', 'No protege contra', 'Uso ideal'],
      filas: [
        ['Supresor de Picos', 'Picos de voltaje breves', 'Apagones, bajo voltaje', 'Zonas con red estable, protección básica'],
        ['Regulador', 'Subidas y bajadas de voltaje', 'Apagones repentinos', 'Zonas con voltaje inestable'],
        ['UPS (Standby)', 'Apagones breves (da tiempo de apagar)', 'Fluctuaciones prolongadas', 'Oficinas, uso doméstico'],
        ['UPS (En Línea)', 'Todo (aislamiento total de la red)', 'Nada (protección total)', 'Servidores, equipos críticos']
      ]
    },
    videos: [
      { titulo: 'Importancia de la puesta a tierra en equipos de cómputo', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v5_1', duracion: '16:30' },
      { titulo: 'Cómo dimensionar y elegir un UPS', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v5_2', duracion: '14:45' },
      { titulo: 'Uso del multímetro para verificar tomas eléctricas', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v5_3', duracion: '18:20' },
      { titulo: 'Diferencias entre regulador, supresor y UPS', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v5_4', duracion: '12:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: 'esp-004-1ro-t3-6', modulo: 'esp-004', nivel: '1ro', trimestre: 3, unidad: 3,
    titulo: 'Diagnóstico avanzado de conectividad de red',
    introduccion: 'Más allá del simple "ping", el técnico de soporte debe utilizar herramientas avanzadas para diagnosticar problemas complejos de red, como conflictos de IP, bloqueos de firewall o fallos en la resolución de nombres.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El comando "netstat" puede revelar si un programa malicioso está estableciendo conexiones no autorizadas desde tu equipo, mostrando las direcciones IP y puertos con los que se está comunicando.' },
    paraQueSirve: '• Utilizar herramientas de línea de comandos avanzadas (netstat, arp, nbtstat)\n• Diagnosticar conflictos de direcciones IP\n• Comprender el funcionamiento básico de herramientas de análisis de paquetes\n• Resolver problemas de conectividad que no son evidentes',
    desarrollo: {
      subtemas: [
        { titulo: '6.1 Herramientas de diagnóstico de línea de comandos', contenido: '<p>Comandos esenciales para el técnico de soporte:</p><ul style="padding-left:1.5rem;"><li><strong>ipconfig /all:</strong> Muestra la configuración completa, incluyendo la dirección MAC, servidor DHCP y DNS.</li><li><strong>arp -a:</strong> Muestra la tabla ARP, que vincula las direcciones IP con las direcciones MAC de los dispositivos en la red local. Útil para detectar conflictos de IP.</li><li><strong>netstat -an:</strong> Muestra todas las conexiones de red activas y los puertos en estado de escucha. Fundamental para detectar actividad de red inusual.</li><li><strong>tracert / pathping:</strong> Rastrea la ruta hacia un destino, mostrando cada salto (router) y la latencia. pathping combina ping y tracert para dar estadísticas de pérdida de paquetes por salto.</li></ul>' },
        { titulo: '6.2 Diagnóstico de conflictos de IP', contenido: '<p>Cuando dos dispositivos intentan usar la misma dirección IP:</p><ul style="padding-left:1.5rem;"><li><strong>Síntomas:</strong> El sistema operativo muestra una advertencia de "Conflicto de dirección IPv4". El dispositivo puede perder conectividad intermitentemente.</li><li><strong>Diagnóstico:</strong> Usar <code>arp -a</code> para ver si hay múltiples entradas extrañas, o desconectar el equipo sospechoso y hacer ping a la IP en conflicto desde otra máquina. Si responde, otro dispositivo está usando esa IP.</li><li><strong>Solución:</strong> Cambiar la IP a una estática no utilizada o asegurar que el servidor DHCP tenga un rango adecuado y reservas correctas.</li></ul>' },
        { titulo: '6.3 Introducción al análisis de paquetes (Wireshark)', contenido: '<p>Para problemas de red complejos que las herramientas básicas no resuelven:</p><ul style="padding-left:1.5rem;"><li><strong>Función:</strong> Captura el tráfico de red real que pasa por la tarjeta de red para su análisis.</li><li><strong>Uso en soporte:</strong> Verificar si las solicitudes DHCP (Discover, Offer, Request, Acknowledge) están llegando y siendo respondidas, o si un firewall está bloqueando silenciosamente paquetes específicos.</li><li><strong>Precaución:</strong> Requiere conocimientos de protocolos de red para interpretar los datos capturados.</li></ul>' },
        { titulo: '6.4 Resolución de problemas de DNS', contenido: '<p>Cuando se puede acceder por IP pero no por nombre:</p><ul style="padding-left:1.5rem;"><li><strong>Prueba:</strong> Hacer ping a una IP conocida (ej. 8.8.8.8). Si funciona, pero <code>ping google.com</code> falla, el problema es DNS.</li><li><strong>Comandos de reparación:</strong> <code>ipconfig /flushdns</code> (limpia la caché local de DNS), <code>ipconfig /registerdns</code> (fuerza el registro de la PC en el servidor DNS).</li><li><strong>Verificación:</strong> Usar <code>nslookup</code> para consultar directamente a un servidor DNS específico y ver qué respuesta devuelve.</li></ul>' },
        { titulo: '6.5 El modelo de resolución de problemas de CompTIA', contenido: '<p>Un estándar de la industria para abordar incidencias:</p><ol style="padding-left:1.5rem;"><li>Identificar el problema.</li><li>Establecer una teoría de causa probable.</li><li>Probar la teoría para determinar la causa.</li><li>Establecer un plan de acción para resolver el problema e identificar efectos secundarios.</li><li>Verificar la funcionalidad completa del sistema.</li><li>Documentar los hallazgos, acciones y resultados.</li></ol>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Técnico', explicacion: 'Requiere conocimiento de protocolos y comandos específicos.' },
      { titulo: 'Profundo', explicacion: 'Permite ir más allá de los síntomas superficiales.' },
      { titulo: 'Estructurado', explicacion: 'Sigue metodologías probadas para no perderse en el diagnóstico.' },
      { titulo: 'Analítico', explicacion: 'Se basa en la evidencia recopilada por las herramientas.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Precisión', explicacion: 'Identifica la causa exacta del problema de red.' },
        { titulo: 'Eficiencia', explicacion: 'Reduce el tiempo de inactividad al resolver el problema de raíz.' },
        { titulo: 'Profesionalismo', explicacion: 'Demuestra un nivel avanzado de competencia técnica.' }
      ],
      desventajas: [
        { titulo: 'Curva de aprendizaje', explicacion: 'Las herramientas avanzadas requieren estudio y práctica.' },
        { titulo: 'Tiempo', explicacion: 'Un análisis profundo puede llevar más tiempo que una solución rápida.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Herramientas de Diagnóstico de Red',
      columnas: ['Herramienta', 'Nivel de Complejidad', 'Uso Principal'],
      filas: [
        ['ping / ipconfig', 'Básico', 'Verificar conectividad básica y configuración local'],
        ['tracert / arp', 'Intermedio', 'Rastrear rutas y resolver conflictos de IP/MAC'],
        ['netstat', 'Intermedio', 'Verificar conexiones activas y puertos abiertos'],
        ['Wireshark', 'Avanzado', 'Análisis profundo de paquetes y protocolos de red']
      ]
    },
    videos: [
      { titulo: 'Uso avanzado de comandos de red en Windows', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v6_1', duracion: '18:30' },
      { titulo: 'Cómo diagnosticar y resolver conflictos de IP', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v6_2', duracion: '14:45' },
      { titulo: 'Introducción a Wireshark para soporte técnico', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v6_3', duracion: '20:20' },
      { titulo: 'Metodología de troubleshooting de CompTIA A+', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v6_4', duracion: '16:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: 'esp-004-1ro-t3-7', modulo: 'esp-004', nivel: '1ro', trimestre: 3, unidad: 3,
    titulo: 'Mantenimiento preventivo integral de hardware',
    introduccion: 'El mantenimiento preventivo va más allá de pasar un paño. Implica una intervención técnica profunda para limpiar, optimizar y asegurar la longevidad de los componentes internos del equipo, previniendo fallos por sobrecalentamiento o desgaste.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Una capa de polvo de solo 3 milímetros en un disipador de calor puede aumentar la temperatura del procesador hasta en 15°C, reduciendo drásticamente su rendimiento y vida útil.' },
    paraQueSirve: '• Realizar una limpieza profunda y segura de los componentes internos\n• Aplicar correctamente la pasta térmica\n• Optimizar el flujo de aire y la gestión de cables\n• Extender la vida útil de los equipos de cómputo',
    desarrollo: {
      subtemas: [
        { titulo: '7.1 Preparación y seguridad para el desensamble', contenido: '<p>Antes de tocar cualquier componente interno:</p><ol style="padding-left:1.5rem;"><li><strong>Apagado total:</strong> Apagar el equipo desde el SO y apagar el interruptor de la fuente de poder.</li><li><strong>Desconexión:</strong> Desconectar el cable de poder de la pared y de la fuente.</li><li><strong>Descarga de energía residual:</strong> Presionar el botón de encendido del chasis durante 10-15 segundos para descargar los capacitores de la placa madre.</li><li><strong>Protección ESD:</strong> Colocarse la pulsera antiestática conectada a una parte metálica sin pintar del chasis, o tocar frecuentemente dicha parte.</li></ol>' },
        { titulo: '7.2 Limpieza profunda de componentes', contenido: '<p>Técnicas para una limpieza efectiva sin dañar el hardware:</p><ul style="padding-left:1.5rem;"><li><strong>Aire comprimido / Soplador:</strong> Usar para remover el polvo de la placa madre, fuente de poder y ventiladores. <strong>Importante:</strong> Sujetar las aspas de los ventiladores para evitar que giren a alta velocidad, lo que puede generar voltaje inverso y dañar la placa o el motor del ventilador.</li><li><strong>Brocha antiestática:</strong> Para remover el polvo adherido en esquinas o sobre componentes pequeños (condensadores, chips).</li><li><strong>Alcohol isopropílico (99%):</strong> Usar con hisopos o paños sin pelusa para limpiar contactos de RAM o tarjetas de expansión. Se evapora rápido y no deja residuos conductivos.</li></ul>' },
        { titulo: '7.3 Cambio de pasta térmica', contenido: '<p>Procedimiento crítico para mantener la transferencia de calor:</p><ol style="padding-left:1.5rem;"><li>Retirar el disipador del CPU (girar suavemente si está muy pegado por la pasta seca).</li><li>Limpiar completamente la pasta antigua del CPU y de la base del disipador con alcohol isopropílico y un paño sin pelusa o filtro de café.</li><li>Aplicar una cantidad nueva de pasta térmica del tamaño de un grano de arroz o un guisante en el centro del CPU.</li><li>Reinstalar el disipador, apretando los tornillos en patrón de cruz (X) de forma progresiva para aplicar presión uniforme.</li></ol>' },
        { titulo: '7.4 Optimización del flujo de aire y cable management', contenido: '<p>Un interior ordenado mejora las temperaturas:</p><ul style="padding-left:1.5rem;"><li><strong>Flujo de aire:</strong> Asegurar que los ventiladores de entrada (generalmente frontales) metan aire frío, y los de salida (traseros/superiores) extraigan el aire caliente.</li><li><strong>Gestión de cables:</strong> Usar bridas de velcro (no de plástico, que pueden cortar el aislamiento) para agrupar cables y pegarlos a los laterales del chasis, despejando el camino del aire.</li><li><strong>Filtros de polvo:</strong> Limpiar o reemplazar los filtros magnéticos o de malla del chasis.</li></ul>' },
        { titulo: '7.5 Verificación post-mantenimiento', contenido: '<p>Antes de cerrar el chasis y entregar el equipo:</p><ul style="padding-left:1.5rem;"><li>Verificar que todos los cables (especialmente el de 24 pines y el del CPU) estén firmemente conectados.</li><li>Encender el equipo y entrar a la BIOS para verificar que las temperaturas del CPU estén en rangos normales (ej. 30-45°C en reposo).</li><li>Verificar que todos los ventiladores giren correctamente.</li><li>Realizar una prueba de estrés breve (ej. con AIDA64 o Prime95) para confirmar la estabilidad térmica bajo carga.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Profundo', explicacion: 'Va más allá de la limpieza superficial externa.' },
      { titulo: 'Técnico', explicacion: 'Requiere conocimiento de los componentes y sus vulnerabilidades.' },
      { titulo: 'Preventivo', explicacion: 'Su objetivo es evitar fallos futuros, no solo arreglar los actuales.' },
      { titulo: 'Metódico', explicacion: 'Sigue un orden estricto de desmontaje y montaje.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Longevidad', explicacion: 'Puede extender la vida útil de un equipo en varios años.' },
        { titulo: 'Rendimiento', explicacion: 'Previene el thermal throttling, manteniendo la velocidad del CPU.' },
        { titulo: 'Fiabilidad', explicacion: 'Reduce drásticamente los fallos aleatorios por sobrecalentamiento.' }
      ],
      desventajas: [
        { titulo: 'Riesgo', explicacion: 'Manipulación incorrecta puede dañar componentes frágiles.' },
        { titulo: 'Tiempo', explicacion: 'Un mantenimiento integral toma significativamente más tiempo que uno básico.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Mantenimiento Básico vs. Integral',
      columnas: ['Aspecto', 'Mantenimiento Básico', 'Mantenimiento Integral'],
      filas: [
        ['Alcance', 'Limpieza externa, software', 'Desensamble, limpieza interna, pasta térmica'],
        ['Frecuencia', 'Mensual / Trimestral', 'Anual / Bianual'],
        ['Herramientas', 'Paño, aire comprimido', 'Destornilladores, alcohol isopropílico, pasta térmica'],
        ['Impacto en temperatura', 'Mínimo', 'Alto (puede reducir 10-20°C)']
      ]
    },
    videos: [
      { titulo: 'Mantenimiento preventivo integral de una PC paso a paso', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v7_1', duracion: '22:30' },
      { titulo: 'Cómo cambiar la pasta térmica correctamente', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v7_2', duracion: '16:45' },
      { titulo: 'Técnicas de limpieza segura de componentes internos', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v7_3', duracion: '14:20' },
      { titulo: 'Cable management para mejorar el flujo de aire', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v7_4', duracion: '15:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-3-tema7', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: 'esp-004-1ro-t3-8', modulo: 'esp-004', nivel: '1ro', trimestre: 3, unidad: 3,
    titulo: 'Gestión de Residuos de Aparatos Eléctricos y Electrónicos (RAEE)',
    introduccion: 'El hardware obsoleto o dañado no debe terminar en la basura común. Contiene materiales tóxicos y valiosos. El técnico de soporte debe conocer las prácticas de Green IT y los procedimientos para la disposición segura y el reciclaje de equipos.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Una sola placa madre de computadora puede contener hasta 40 veces más oro que una tonelada de mineral de oro. Sin embargo, también contiene plomo, mercurio y cadmio, que son altamente contaminantes si se desechan incorrectamente.' },
    paraQueSirve: '• Identificar qué componentes son considerados RAEE\n• Aplicar prácticas de Green IT en el entorno laboral\n• Realizar el borrado seguro de datos antes del desecho o donación\n• Conocer los canales adecuados para el reciclaje de hardware',
    desarrollo: {
      subtemas: [
        { titulo: '8.1 ¿Qué son los RAEE?', contenido: '<p>Residuos de Aparatos Eléctricos y Electrónicos:</p><ul style="padding-left:1.5rem;"><li><strong>Definición:</strong> Cualquier equipo que dependa de corrientes eléctricas o campos electromagnéticos para funcionar, que haya llegado al final de su vida útil.</li><li><strong>Ejemplos en TI:</strong> Computadoras, monitores, teclados, impresoras, cables, baterías, discos duros.</li><li><strong>Impacto ambiental:</strong> Contienen metales pesados (plomo, mercurio, cadmio) que contaminan el suelo y el agua si se depositan en vertederos comunes.</li></ul>' },
        { titulo: '8.2 Principios de Green IT', contenido: '<p>Tecnologías de la Información sostenibles:</p><ul style="padding-left:1.5rem;"><li><strong>Reducción:</strong> Adquirir solo lo necesario, optar por equipos con certificación Energy Star.</li><li><strong>Reutilización:</strong> Actualizar componentes (más RAM, SSD) para extender la vida útil del equipo en lugar de reemplazarlo por completo.</li><li><strong>Reciclaje:</strong> Cuando el equipo ya no es funcional, entregarlo a gestores autorizados de RAEE para que recuperen materiales valiosos (cobre, oro, plásticos) y dispongan de los tóxicos de forma segura.</li></ul>' },
        { titulo: '8.3 Borrado seguro de datos (Data Sanitization)', contenido: '<p>Antes de donar, vender o desechar un equipo, los datos deben ser irrecuperables:</p><ul style="padding-left:1.5rem;"><li><strong>No basta con formatear o borrar:</strong> Los datos siguen ahí y pueden ser recuperados con software sencillo.</li><li><strong>Borrado seguro (Wiping):</strong> Usar software que sobrescriba el disco múltiples veces con patrones aleatorios (ej. estándar DoD 5220.22-M o el comando <code>diskpart clean all</code> en Windows).</li><li><strong>Destrucción física:</strong> Para discos con información altamente sensible o discos dañados, la trituración o perforación es el método más seguro.</li></ul>' },
        { titulo: '8.4 Legislación y responsabilidad', contenido: '<p>Marco normativo (ejemplo basado en normativas generales de gestión ambiental):</p><ul style="padding-left:1.5rem;"><li><strong>Responsabilidad extendida del productor:</strong> Los fabricantes e importadores tienen responsabilidad sobre el ciclo de vida final de sus productos.</li><li><strong>Obligación del generador:</strong> La empresa que desecha el equipo debe entregarlo a un gestor ambiental autorizado y obtener el certificado de disposición final.</li><li><strong>Prohibición:</strong> Está prohibido mezclar RAEE con residuos domésticos o urbanos.</li></ul>' },
        { titulo: '8.5 Logística inversa y donación', contenido: '<p>Dar una segunda vida al hardware:</p><ul style="padding-left:1.5rem;"><li><strong>Evaluación:</strong> Determinar si el equipo aún es funcional para tareas básicas (ofimática, navegación).</li><li><strong>Reacondicionamiento:</strong> Limpieza, instalación de un SSD y un sistema operativo ligero (ej. Linux) para donación a escuelas o fundaciones.</li><li><strong>Certificación:</strong> Asegurar que la organización receptora se comprometa a un uso responsable y, eventualmente, a un reciclaje adecuado.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Responsable', explicacion: 'Cumple con normativas ambientales y de protección de datos.' },
      { titulo: 'Sostenible', explicacion: 'Fomenta la reutilización y el reciclaje de materiales.' },
      { titulo: 'Seguro', explicacion: 'Garantiza que la información sensible no sea comprometida.' },
      { titulo: 'Ético', explicacion: 'Refleja el compromiso de la organización con el medio ambiente.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Protección de datos', explicacion: 'Evita fugas de información confidencial.' },
        { titulo: 'Imagen corporativa', explicacion: 'Demuestra responsabilidad social y ambiental.' },
        { titulo: 'Ahorro de recursos', explicacion: 'La reutilización es más barata que la compra de equipos nuevos.' }
      ],
      desventajas: [
        { titulo: 'Costo de gestión', explicacion: 'El reciclaje certificado puede tener un costo asociado.' },
        { titulo: 'Logística', explicacion: 'Requiere coordinar con gestores autorizados.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Métodos de Eliminación de Datos',
      columnas: ['Método', 'Seguridad', 'Reutilización del disco', 'Uso ideal'],
      filas: [
        ['Borrado rápido / Formateo', 'Muy baja', 'Sí', 'Reasignación interna de bajo riesgo'],
        ['Sobrescritura (Wiping)', 'Alta', 'Sí', 'Donación o venta del equipo'],
        ['Degaussing (Desmagnetización)', 'Muy alta (solo HDD)', 'No', 'Destrucción de datos en HDD'],
        ['Destrucción física (Trituración)', 'Máxima', 'No', 'Discos con información ultra sensible o dañados']
      ]
    },
    videos: [
      { titulo: 'Gestión adecuada de Residuos Electrónicos (RAEE)', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v8_1', duracion: '16:30' },
      { titulo: 'Cómo realizar un borrado seguro de datos (Wiping)', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v8_2', duracion: '14:45' },
      { titulo: 'Principios de Green IT en la empresa', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v8_3', duracion: '12:20' },
      { titulo: 'Proceso de reacondicionamiento de equipos para donación', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v8_4', duracion: '18:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-3-tema8', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: 'esp-004-1ro-t3-9', modulo: 'esp-004', nivel: '1ro', trimestre: 3, unidad: 3,
    titulo: 'Documentación técnica avanzada y bases de conocimiento',
    introduccion: 'Un buen técnico no solo resuelve problemas, sino que documenta cómo lo hizo. La creación de manuales, guías de procedimiento y bases de conocimiento es esencial para la escalabilidad y la calidad del servicio de soporte.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Las organizaciones con una Base de Conocimiento (KB) bien mantenida resuelven hasta un 30% más de incidencias en el primer contacto, ya que los técnicos no tienen que "reinventar la rueda" en cada problema.' },
    paraQueSirve: '• Crear documentación técnica clara y estandarizada\n• Desarrollar guías de procedimiento paso a paso\n• Contribuir a la Base de Conocimiento (KB) de la organización\n• Mejorar la comunicación y la transferencia de conocimiento',
    desarrollo: {
      subtemas: [
        { titulo: '9.1 Tipos de documentación técnica', contenido: '<p>Diferentes documentos para diferentes audiencias:</p><ul style="padding-left:1.5rem;"><li><strong>Manuales de Usuario:</strong> Dirigidos al usuario final. Lenguaje sencillo, enfocado en tareas (ej. "Cómo conectar la impresora").</li><li><strong>Guías de Procedimiento (SOP):</strong> Dirigidas al personal técnico. Pasos detallados, comandos y precauciones (ej. "Procedimiento de reemplazo de disco en servidor").</li><li><strong>Diagramas de Red:</strong> Representación visual de la infraestructura (topología física y lógica).</li><li><strong>Informes de Incidencia:</strong> Registro de un problema específico, su diagnóstico y solución.</li></ul>' },
        { titulo: '9.2 Estructura de una Guía de Procedimiento', contenido: '<p>Elementos clave para que sea efectiva:</p><ol style="padding-left:1.5rem;"><li><strong>Título claro:</strong> Ej. "Procedimiento de instalación de imagen de Windows 11".</li><li><strong>Objetivo:</strong> Qué se logra con este procedimiento.</li><li><strong>Requisitos previos:</strong> Herramientas, permisos o acceso necesario antes de empezar.</li><li><strong>Pasos detallados:</strong> Numerados, con capturas de pantalla si es necesario, y advertencias de seguridad destacadas.</li><li><strong>Verificación:</strong> Cómo comprobar que el procedimiento se realizó con éxito.</li></ol>' },
        { titulo: '9.3 La Base de Conocimiento (Knowledge Base - KB)', contenido: '<p>El corazón del soporte eficiente:</p><ul style="padding-left:1.5rem;"><li><strong>Definición:</strong> Repositorio centralizado y buscable de artículos de solución a problemas comunes.</li><li><strong>Ciclo de vida de un artículo:</strong> Creación (tras resolver un problema nuevo), Revisión (por pares), Publicación, Actualización (cuando cambia el software) y Retiro (cuando queda obsoleto).</li><li><strong>Beneficios:</strong> Reduce el tiempo de resolución, permite el autoservicio del usuario y facilita la capacitación de nuevos técnicos.</li></ul>' },
        { titulo: '9.4 Mejores prácticas en la redacción técnica', contenido: '<p>Cómo escribir para ser entendido:</p><ul style="padding-left:1.5rem;"><li><strong>Claridad:</strong> Usar oraciones cortas y voz activa ("Haga clic en Aceptar", no "El botón de Aceptar debe ser presionado").</li><li><strong>Precisión:</strong> Usar los nombres exactos de los botones, menús y comandos.</li><li><strong>Formato:</strong> Usar negritas para elementos de la interfaz y código para comandos.</li><li><strong>Advertencias:</strong> Usar recuadros de "Precaución" o "Advertencia" para pasos que pueden causar pérdida de datos.</li></ul>' },
        { titulo: '9.5 Herramientas de documentación', contenido: '<p>Software para crear y gestionar documentación:</p><ul style="padding-left:1.5rem;"><li><strong>Para diagramas:</strong> Draw.io (gratuito), Microsoft Visio, Lucidchart.</li><li><strong>Para bases de conocimiento:</strong> Confluence, Notion, SharePoint, o módulos KB integrados en sistemas de tickets (GLPI, Jira).</li><li><strong>Para capturas de pantalla:</strong> Herramientas que permitan añadir flechas, recuadros y texto explicativo fácilmente.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Estructurada', explicacion: 'Sigue formatos lógicos y fáciles de seguir.' },
      { titulo: 'Clara', explicacion: 'Utiliza un lenguaje adaptado a la audiencia.' },
      { titulo: 'Viva', explicacion: 'Debe actualizarse constantemente para no quedar obsoleta.' },
      { titulo: 'Accesible', explicacion: 'Debe ser fácil de buscar y encontrar para quien la necesite.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Eficiencia', explicacion: 'Acelera la resolución de problemas recurrentes.' },
        { titulo: 'Independencia', explicacion: 'Permite a los usuarios resolver problemas simples por sí mismos.' },
        { titulo: 'Calidad', explicacion: 'Estandariza la forma en que se realizan las tareas técnicas.' }
      ],
      desventajas: [
        { titulo: 'Mantenimiento', explicacion: 'Requiere tiempo y disciplina para mantener los artículos actualizados.' },
        { titulo: 'Adopción', explicacion: 'Los técnicos o usuarios deben ser entrenados para usar y contribuir a la KB.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Tipos de Documentación de Soporte',
      columnas: ['Tipo', 'Audiencia Principal', 'Nivel de Detalle', 'Ejemplo'],
      filas: [
        ['Manual de Usuario', 'Usuario final', 'Bajo (enfocado en tareas)', 'Cómo configurar el correo en el celular'],
        ['Guía de Procedimiento', 'Técnico de soporte', 'Alto (pasos exactos, comandos)', 'Procedimiento de clonación de disco'],
        ['Diagrama de Red', 'Administrador de red', 'Medio (visual, topológico)', 'Mapa de conexiones del piso 2'],
        ['Artículo de KB', 'Técnicos y usuarios avanzados', 'Medio (problema-solución)', 'Solución al error de impresión 0x0000007c']
      ]
    },
    videos: [
      { titulo: 'Cómo escribir documentación técnica efectiva', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v9_1', duracion: '16:30' },
      { titulo: 'Creación de una Base de Conocimiento (KB) desde cero', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v9_2', duracion: '18:45' },
      { titulo: 'Herramientas para diagramas de red (Draw.io)', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v9_3', duracion: '14:20' },
      { titulo: 'Estructura de una guía de procedimiento paso a paso', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v9_4', duracion: '12:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-3-tema9', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: 'esp-004-1ro-t3-10', modulo: 'esp-004', nivel: '1ro', trimestre: 3, unidad: 3,
    titulo: 'Proyecto Integrador: Mantenimiento y Soporte de un Laboratorio Informático',
    introduccion: 'Este proyecto final integra todas las competencias adquiridas en el año. El estudiante deberá planificar, ejecutar y documentar un ciclo completo de mantenimiento y soporte en un entorno de laboratorio, simulando un entorno laboral real.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Un proyecto integrador bien ejecutado no solo demuestra tus conocimientos técnicos, sino también tus habilidades blandas: gestión del tiempo, comunicación profesional y capacidad de documentación, que son las más valoradas por los empleadores.' },
    paraQueSirve: '• Integrar conocimientos de hardware, software, red y documentación\n• Simular un entorno de trabajo real con plazos y entregables\n• Demostrar competencias técnicas y de atención al usuario\n• Crear un portafolio de evidencia para el futuro laboral',
    desarrollo: {
      subtemas: [
        { titulo: '10.1 Escenario del proyecto', contenido: '<p>El estudiante actuará como técnico de soporte asignado a un laboratorio de cómputo de 10 equipos:</p><ul style="padding-left:1.5rem;"><li><strong>Estado inicial:</strong> Los equipos tienen polvo acumulado, algunos tienen software desactualizado, uno tiene un conflicto de IP y otro no escanea a la carpeta de red.</li><li><strong>Objetivo:</strong> Dejar el laboratorio operativo, estandarizado y documentado en un plazo determinado.</li></ul>' },
        { titulo: '10.2 Fases de ejecución', contenido: '<p>El proyecto se divide en etapas claras:</p><ol style="padding-left:1.5rem;"><li><strong>Diagnóstico e Inventario:</strong> Verificar el estado físico y lógico de cada equipo. Actualizar la lista de inventario.</li><li><strong>Planificación:</strong> Definir el orden de intervención para minimizar el tiempo de inactividad del laboratorio.</li><li><strong>Ejecución:</strong> Realizar el mantenimiento preventivo integral (limpieza, pasta térmica), actualizaciones de software y resolución de las incidencias reportadas (IP, escáner).</li><li><strong>Pruebas:</strong> Verificar que cada equipo cumple con los estándares de funcionamiento.</li></ol>' },
        { titulo: '10.3 Entregables del proyecto', contenido: '<p>El estudiante debe presentar:</p><ul style="padding-left:1.5rem;"><li><strong>Informe de Inventario:</strong> Lista actualizada de hardware y software de los 10 equipos.</li><li><strong>Checklist de Mantenimiento:</strong> Documento firmado que evidencia las tareas realizadas en cada equipo.</li><li><strong>Artículo de Base de Conocimiento:</strong> Un artículo bien redactado sobre cómo resolver una de las incidencias encontradas (ej. "Resolución de conflicto de IP en laboratorio").</li><li><strong>Informe Final:</strong> Resumen de las actividades, problemas encontrados, soluciones aplicadas y recomendaciones para el futuro.</li></ul>' },
        { titulo: '10.4 Criterios de evaluación', contenido: '<p>Se evaluará el desempeño en las siguientes áreas:</p><ul style="padding-left:1.5rem;"><li><strong>Competencia Técnica (40%):</strong> Calidad de la limpieza, correcta aplicación de pasta térmica, resolución efectiva de los fallos de red y software.</li><li><strong>Seguridad y Orden (20%):</strong> Uso de EPP, manejo adecuado de herramientas, gestión de cables y limpieza del área de trabajo.</li><li><strong>Documentación (30%):</strong> Claridad, precisión y profesionalismo en el inventario, checklist y artículo de KB.</li><li><strong>Actitud Profesional (10%):</strong> Puntualidad, comunicación y trabajo en equipo (si aplica).</li></ul>' },
        { titulo: '10.5 Reflexión y mejora continua', contenido: '<p>Al finalizar, el estudiante debe responder:</p><ul style="padding-left:1.5rem;"><li>¿Qué desafío técnico fue el más difícil y cómo lo superé?</li><li>¿Qué haría diferente en una próxima intervención para ser más eficiente?</li><li>¿Cómo se relaciona este proyecto con las tareas reales de un técnico de soporte en una empresa?</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Integrador', explicacion: 'Combina todas las habilidades aprendidas durante el año.' },
      { titulo: 'Práctico', explicacion: 'Se realiza en un entorno que simula la realidad laboral.' },
      { titulo: 'Evaluable', explicacion: 'Tiene criterios claros y objetivos de calificación.' },
      { titulo: 'Profesional', explicacion: 'Exige estándares de calidad y documentación propios de la industria.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Experiencia real', explicacion: 'Prepara al estudiante para los desafíos del mundo laboral.' },
        { titulo: 'Portafolio', explicacion: 'Los entregables pueden mostrarse como evidencia de competencia.' },
        { titulo: 'Confianza', explicacion: 'Valida la capacidad de gestionar un proyecto de principio a fin.' }
      ],
      desventajas: [
        { titulo: 'Complejidad', explicacion: 'Requiere coordinar múltiples tareas y conocimientos.' },
        { titulo: 'Tiempo', explicacion: 'Es un proyecto que demanda una dedicación sostenida.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Criterios de Evaluación del Proyecto',
      columnas: ['Criterio', 'Peso', 'Indicador de Excelencia'],
      filas: [
        ['Competencia Técnica', '40%', 'Resolución completa y limpia de todas las incidencias'],
        ['Seguridad y Orden', '20%', 'Uso constante de EPP y área de trabajo impecable'],
        ['Documentación', '30%', 'Informes claros, sin errores, con formato profesional'],
        ['Actitud Profesional', '10%', 'Proactividad, comunicación clara y trabajo en equipo']
      ]
    },
    videos: [
      { titulo: 'Cómo abordar un proyecto integrador de soporte técnico', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v10_1', duracion: '18:30' },
      { titulo: 'Elaboración de un informe técnico profesional', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v10_2', duracion: '16:45' },
      { titulo: 'Creación de artículos para la Base de Conocimiento', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v10_3', duracion: '14:20' },
      { titulo: 'Presentación efectiva de proyectos técnicos', url: 'https://www.youtube.com/watch?v=esp004_1ro_t3_v10_4', duracion: '12:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-004-1ro-trimestre-3-tema10', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];