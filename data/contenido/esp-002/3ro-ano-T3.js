/**
 * ESP-002: Mantenimiento Preventivo y Correctivo
 * Nivel: 3ro BTI | Trimestre 3
 * 10 temas de Gestión Avanzada, Automatización y Normativas
 */

export const temasEsp002_3ro_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: 'esp-002-3ro-t3-1', modulo: 'esp-002', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Mantenimiento predictivo con IoT y sensores inteligentes',
    introduccion: 'El mantenimiento predictivo utiliza datos en tiempo real para anticipar fallos antes de que ocurran. Con la integración de IoT (Internet of Things) y sensores inteligentes, los técnicos pueden monitorear temperatura, vibración, humedad y consumo energético de forma continua, transformando el mantenimiento reactivo en proactivo.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Los sensores IoT pueden reducir los costos de mantenimiento en un 30% y aumentar la vida útil de los equipos en un 20%. Empresas como Amazon y Google usan miles de sensores en sus centros de datos para predecir fallos con días de anticipación.' },
    paraQueSirve: '• Implementar sistemas de monitoreo continuo con sensores IoT\n• Interpretar datos de temperatura, vibración y consumo energético\n• Configurar alertas tempranas para prevenir fallos catastróficos\n• Integrar herramientas de monitoreo con sistemas de gestión de mantenimiento',
    desarrollo: {
      subtemas: [
        { titulo: '1.1 Fundamentos del mantenimiento predictivo', contenido: '<p>El mantenimiento predictivo se basa en el análisis de datos para predecir cuándo fallará un componente:</p><ul style="padding-left:1.5rem;"><li><strong>Monitoreo continuo:</strong> Sensores miden variables clave (temperatura, vibración, humedad, corriente) 24/7.</li><li><strong>Análisis de tendencias:</strong> Se identifican patrones que indican degradación antes del fallo.</li><li><strong>Alertas tempranas:</strong> El sistema notifica cuando los parámetros se salen del rango normal.</li><li><strong>Reducción de downtime:</strong> Se planifican intervenciones antes de que ocurra la falla.</li></ul>' },
        { titulo: '1.2 Sensores IoT aplicados al mantenimiento', contenido: '<p>Tipos de sensores más comunes en infraestructura TI:</p><ul style="padding-left:1.5rem;"><li><strong>Sensores de temperatura:</strong> Monitorean CPUs, GPUs, discos, ambiente del rack. Ej: DS18B20, DHT22.</li><li><strong>Sensores de vibración:</strong> Detectan fallos en ventiladores, discos duros mecánicos, UPS. Ej: acelerómetros MEMS.</li><li><strong>Sensores de humedad:</strong> Previenen condensación en centros de datos. Ej: SHT31.</li><li><strong>Sensores de corriente:</strong> Monitorean consumo energético y detectan anomalías. Ej: pinzas amperimétricas con salida digital.</li><li><strong>Sensores de calidad del aire:</strong> Detectan partículas que pueden dañar componentes. Ej: sensores PM2.5.</li></ul>' },
        { titulo: '1.3 Plataformas de monitoreo IoT', contenido: '<p>Herramientas para visualizar y analizar datos de sensores:</p><ul style="padding-left:1.5rem;"><li><strong>Grafana + Prometheus:</strong> Stack open-source para visualización de métricas en tiempo real.</li><li><strong>Zabbix:</strong> Sistema de monitoreo empresarial con soporte para SNMP, agentes y sensores IoT.</li><li><strong>Node-RED:</strong> Plataforma de programación visual para conectar dispositivos IoT y crear flujos de automatización.</li><li><strong>ThingsBoard:</strong> Plataforma IoT para gestión de dispositivos, visualización y alertas.</li></ul>' },
        { titulo: '1.4 Configuración de alertas y umbrales', contenido: '<p>Definir cuándo el sistema debe notificar al técnico:</p><ul style="padding-left:1.5rem;"><li><strong>Umbrales críticos:</strong> Temperatura CPU > 85°C, humedad > 60%, vibración anormal en disco.</li><li><strong>Canales de notificación:</strong> Email, SMS, Telegram, Slack, alertas en dashboard.</li><li><strong>Escalado de alertas:</strong> Si no se atiende en X minutos, notificar a supervisor.</li><li><strong>Historial y reportes:</strong> Generar informes automáticos de tendencias y eventos.</li></ul>' },
        { titulo: '1.5 Integración con sistemas de gestión de mantenimiento', contenido: '<p>Conectar el monitoreo IoT con el flujo de trabajo del técnico:</p><ul style="padding-left:1.5rem;"><li><strong>CMMS (Computerized Maintenance Management System):</strong> Software que gestiona órdenes de trabajo, inventario de repuestos y historial de mantenimiento.</li><li><strong>Automatización de tickets:</strong> Cuando un sensor detecta anomalía, se crea automáticamente un ticket en el sistema.</li><li><strong>Planificación predictiva:</strong> El sistema sugiere cuándo realizar mantenimiento basado en datos históricos.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Proactivo', explicacion: 'Anticipa fallos antes de que ocurran.' },
      { titulo: 'Basado en datos', explicacion: 'Decisiones fundamentadas en métricas reales.' },
      { titulo: 'Automatizado', explicacion: 'Alertas y tickets se generan sin intervención manual.' },
      { titulo: 'Escalable', explicacion: 'Puede monitorear desde un equipo hasta un centro de datos completo.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Reducción de costos', explicacion: 'Menos paradas no planificadas y mejor uso de repuestos.' },
        { titulo: 'Mayor disponibilidad', explicacion: 'Los equipos se mantienen operativos por más tiempo.' },
        { titulo: 'Seguridad', explicacion: 'Se previenen fallos catastróficos que podrían dañar otros componentes.' }
      ],
      desventajas: [
        { titulo: 'Inversión inicial', explicacion: 'Sensores, plataformas y configuración requieren presupuesto.' },
        { titulo: 'Complejidad', explicacion: 'Requiere conocimientos de IoT, redes y análisis de datos.' },
        { titulo: 'Falsos positivos', explicacion: 'Alertas incorrectas pueden generar fatiga en el técnico.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Tipos de mantenimiento según su enfoque',
      columnas: ['Tipo', 'Cuándo se actúa', 'Ventaja principal', 'Desventaja principal'],
      filas: [
        ['Correctivo', 'Después del fallo', 'Bajo costo inicial', 'Alto downtime y costos de emergencia'],
        ['Preventivo', 'Según calendario fijo', 'Reduce fallos inesperados', 'Puede reemplazar componentes que aún sirven'],
        ['Predictivo', 'Según datos de sensores', 'Maximiza vida útil y minimiza downtime', 'Requiere inversión en IoT y análisis']
      ]
    },
    videos: [
      { titulo: 'Introducción al mantenimiento predictivo con IoT', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v1_1', duracion: '18:30' },
      { titulo: 'Configuración de sensores de temperatura con Grafana', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v1_2', duracion: '22:45' },
      { titulo: 'Alertas automáticas con Zabbix y Telegram', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v1_3', duracion: '16:20' },
      { titulo: 'Integración de IoT con sistemas CMMS', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v1_4', duracion: '20:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-3-tema1', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: 'esp-002-3ro-t3-2', modulo: 'esp-002', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Gestión profesional de centros de datos',
    introduccion: 'Los centros de datos son el corazón de la infraestructura TI moderna. Su gestión requiere conocimientos especializados en refrigeración, energía, seguridad física, cableado estructurado y monitoreo ambiental. Un técnico de 3er año debe comprender los estándares y mejores prácticas que garantizan la operación 24/7/365.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Un centro de datos Tier IV (el nivel más alto) tiene una disponibilidad del 99.995%, lo que equivale a solo 26 minutos de inactividad al año. Esto se logra con redundancia completa en energía, refrigeración y redes.' },
    paraQueSirve: '• Comprender los estándares Tier de centros de datos (I, II, III, IV)\n• Gestionar racks, cableado estructurado y sistemas de refrigeración\n• Implementar medidas de seguridad física y ambiental\n• Monitorear PUE (Power Usage Effectiveness) y optimizar el consumo energético',
    desarrollo: {
      subtemas: [
        { titulo: '2.1 Estándares Tier de centros de datos', contenido: '<p>El Uptime Institute clasifica los centros de datos en 4 niveles:</p><ul style="padding-left:1.5rem;"><li><strong>Tier I (Básico):</strong> Sin redundancia. Disponibilidad 99.671% (28.8 horas de downtime/año).</li><li><strong>Tier II (Redundante):</strong> Componentes redundantes en energía y refrigeración. Disponibilidad 99.741% (22 horas/año).</li><li><strong>Tier III (Mantenible concurrentemente):</strong> Múltiples caminos de distribución, mantenimiento sin interrupción. Disponibilidad 99.982% (1.6 horas/año).</li><li><strong>Tier IV (Tolerante a fallos):</strong> Redundancia completa 2N, tolera cualquier fallo sin impacto. Disponibilidad 99.995% (26 minutos/año).</li></ul>' },
        { titulo: '2.2 Diseño y organización de racks', contenido: '<p>Mejores prácticas para la disposición de equipos:</p><ul style="padding-left:1.5rem;"><li><strong>Pasillos fríos y calientes:</strong> Los frentes de los racks miran hacia el pasillo frío (aire acondicionado), las espaldas hacia el pasillo caliente (aire expulsado).</li><li><strong>Paneles ciegos:</strong> Obligatorios en espacios vacíos del rack para mantener la presión de aire.</li><li><strong>Gestión de cables:</strong> Usar canaletas verticales y horizontales, velcro en lugar de bridas plásticas.</li><li><strong>Etiquetado:</strong> Cada cable, puerto y dispositivo debe estar identificado según estándar TIA-606.</li></ul>' },
        { titulo: '2.3 Sistemas de refrigeración especializados', contenido: '<p>Tecnologías de enfriamiento para alta densidad:</p><ul style="padding-left:1.5rem;"><li><strong>CRAC/CRAH:</strong> Unidades de aire acondicionado de precisión con control de humedad.</li><li><strong>Free Cooling:</strong> Uso de aire exterior cuando la temperatura lo permite, ahorrando energía.</li><li><strong>Refrigeración líquida:</strong> Para racks de alta densidad (AI, HPC). Puede ser por inmersión o con cold plates.</li><li><strong>Contención de pasillos:</strong> Puertas o techos que separan físicamente el aire frío del caliente.</li></ul>' },
        { titulo: '2.4 Seguridad física y ambiental', contenido: '<p>Protección del centro de datos contra amenazas:</p><ul style="padding-left:1.5rem;"><li><strong>Control de acceso:</strong> Biometría, tarjetas RFID, cámaras de vigilancia, guardias 24/7.</li><li><strong>Detección de incendios:</strong> Sistemas de gas limpio (FM-200, Novec 1230) que no dañan equipos electrónicos.</li><li><strong>Monitoreo ambiental:</strong> Sensores de temperatura, humedad, agua, humo en cada rack.</li><li><strong>Protección contra desastres naturales:</strong> Ubicación geográfica, estructuras reforzadas, sistemas de drenaje.</li></ul>' },
        { titulo: '2.5 Eficiencia energética y PUE', contenido: '<p>Métricas clave para optimizar el consumo:</p><ul style="padding-left:1.5rem;"><li><strong>PUE (Power Usage Effectiveness):</strong> Energía total del centro de datos / Energía de los equipos TI. Ideal: 1.0. Promedio industria: 1.5-1.8.</li><li><strong>DCiE (Data Center Infrastructure Efficiency):</strong> Inverso del PUE. Mayor es mejor.</li><li><strong>Estrategias de optimización:</strong> Virtualización, consolidación de servidores, ajuste de temperatura, uso de free cooling.</li><li><strong>Certificaciones verdes:</strong> LEED, Energy Star para centros de datos.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Crítico', explicacion: 'Operación 24/7/365 sin interrupciones.' },
      { titulo: 'Estandarizado', explicacion: 'Sigue normativas internacionales (TIA, Uptime Institute).' },
      { titulo: 'Redundante', explicacion: 'Múltiples capas de protección contra fallos.' },
      { titulo: 'Seguro', explicacion: 'Protección física, lógica y ambiental.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Alta disponibilidad', explicacion: 'Servicios siempre operativos para los usuarios.' },
        { titulo: 'Escalabilidad', explicacion: 'Puede crecer según la demanda.' },
        { titulo: 'Eficiencia', explicacion: 'Optimización de recursos energéticos y de espacio.' }
      ],
      desventajas: [
        { titulo: 'Costo elevado', explicacion: 'Infraestructura, energía y personal especializado.' },
        { titulo: 'Complejidad', explicacion: 'Requiere conocimientos multidisciplinarios.' },
        { titulo: 'Riesgo de obsolescencia', explicacion: 'Tecnología evoluciona rápidamente.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Niveles Tier de centros de datos',
      columnas: ['Tier', 'Redundancia', 'Disponibilidad', 'Downtime/año', 'Costo relativo'],
      filas: [
        ['I', 'Ninguna', '99.671%', '28.8 horas', 'Bajo'],
        ['II', 'Componentes', '99.741%', '22 horas', 'Medio'],
        ['III', 'Múltiples caminos', '99.982%', '1.6 horas', 'Alto'],
        ['IV', '2N completa', '99.995%', '26 minutos', 'Muy alto']
      ]
    },
    videos: [
      { titulo: 'Tour por un centro de datos Tier IV', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v2_1', duracion: '20:30' },
      { titulo: 'Diseño de pasillos fríos y calientes', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v2_2', duracion: '16:45' },
      { titulo: 'Sistemas de refrigeración de precisión', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v2_3', duracion: '18:20' },
      { titulo: 'Cálculo y optimización del PUE', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v2_4', duracion: '14:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-3-tema2', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: 'esp-002-3ro-t3-3', modulo: 'esp-002', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Automatización de tareas de mantenimiento con scripts',
    introduccion: 'La automatización es clave en entornos empresariales donde se gestionan cientos o miles de equipos. Scripts en PowerShell, Bash y Python permiten ejecutar tareas repetitivas de forma consistente, reducir errores humanos y liberar tiempo del técnico para actividades de mayor valor.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Empresas como Google y Amazon automatizan el 80% de sus tareas de mantenimiento. Un script bien diseñado puede ejecutar en minutos lo que a un técnico le tomaría horas hacer manualmente.' },
    paraQueSirve: '• Crear scripts en PowerShell, Bash y Python para tareas de mantenimiento\n• Automatizar respaldos, actualizaciones y monitoreo\n• Gestionar configuraciones de múltiples equipos simultáneamente\n• Integrar scripts con herramientas de monitoreo y alertas',
    desarrollo: {
      subtemas: [
        { titulo: '3.1 Fundamentos de scripting para mantenimiento', contenido: '<p>Principios básicos para crear scripts efectivos:</p><ul style="padding-left:1.5rem;"><li><strong>Modularidad:</strong> Dividir tareas complejas en funciones reutilizables.</li><li><strong>Manejo de errores:</strong> Try/catch para capturar fallos sin detener el script.</li><li><strong>Logging:</strong> Registrar cada acción en archivos de log para auditoría.</li><li><strong>Comentarios:</strong> Documentar el código para facilitar mantenimiento futuro.</li><li><strong>Parámetros:</strong> Permitir configuración flexible sin modificar el código.</li></ul>' },
        { titulo: '3.2 Automatización con PowerShell (Windows)', contenido: '<p>Tareas comunes automatizables en entornos Windows:</p><ul style="padding-left:1.5rem;"><li><strong>Respaldos automáticos:</strong> Copiar archivos críticos a ubicaciones seguras con robocopy.</li><li><strong>Actualización de software:</strong> Usar Chocolatey o winget para actualizar aplicaciones.</li><li><strong>Monitoreo de servicios:</strong> Verificar que servicios críticos estén corriendo y reiniciarlos si fallan.</li><li><strong>Gestión de usuarios:</strong> Crear, modificar o eliminar cuentas de Active Directory.</li><li><strong>Reportes automáticos:</strong> Generar informes de uso de disco, memoria, CPU y enviarlos por email.</li></ul>' },
        { titulo: '3.3 Automatización con Bash (Linux)', contenido: '<p>Scripts esenciales para servidores Linux:</p><ul style="padding-left:1.5rem;"><li><strong>Cron jobs:</strong> Programar ejecución automática de scripts (respaldos, limpieza de logs, actualizaciones).</li><li><strong>Monitoreo de recursos:</strong> Scripts que alertan cuando CPU, RAM o disco superan umbrales.</li><li><strong>Gestión de paquetes:</strong> Actualización automática de seguridad con unattended-upgrades.</li><li><strong>Respaldos con rsync:</strong> Sincronización incremental de archivos a servidores remotos.</li><li><strong>Rotación de logs:</strong> Configurar logrotate para gestionar archivos de log antiguos.</li></ul>' },
        { titulo: '3.4 Automatización con Python', contenido: '<p>Python es ideal para tareas complejas y multiplataforma:</p><ul style="padding-left:1.5rem;"><li><strong>APIs REST:</strong> Interactuar con servicios web para obtener métricas o configurar dispositivos.</li><li><strong>Procesamiento de datos:</strong> Analizar logs, generar estadísticas y gráficos.</li><li><strong>Automatización de redes:</strong> Usar Netmiko o Paramiko para configurar routers y switches.</li><li><strong>Integración con herramientas:</strong> Conectar con Slack, Telegram, email para notificaciones.</li><li><strong>Machine Learning básico:</strong> Predecir fallos basándose en datos históricos de sensores.</li></ul>' },
        { titulo: '3.5 Herramientas de automatización avanzada', contenido: '<p>Plataformas que van más allá de scripts simples:</p><ul style="padding-left:1.5rem;"><li><strong>Ansible:</strong> Automatización de configuración y despliegue sin agentes. Usa YAML para definir estados deseados.</li><li><strong>Terraform:</strong> Infraestructura como código. Define y provisiona recursos en la nube o locales.</li><li><strong>Jenkins/GitLab CI:</strong> Pipelines de integración continua para automatizar pruebas y despliegues.</li><li><strong>Nagios/Zabbix:</strong> Monitoreo con alertas automáticas y ejecución de scripts de remediación.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Repetible', explicacion: 'Ejecuta las mismas tareas de forma consistente.' },
      { titulo: 'Escalable', explicacion: 'Puede gestionar desde 1 hasta miles de equipos.' },
      { titulo: 'Auditable', explicacion: 'Cada acción queda registrada en logs.' },
      { titulo: 'Eficiente', explicacion: 'Reduce tiempo y errores humanos.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Ahorro de tiempo', explicacion: 'Tareas que toman horas se ejecutan en minutos.' },
        { titulo: 'Consistencia', explicacion: 'Elimina variaciones por error humano.' },
        { titulo: 'Documentación', explicacion: 'El código es documentación ejecutable del proceso.' }
      ],
      desventajas: [
        { titulo: 'Curva de aprendizaje', explicacion: 'Requiere conocimientos de programación.' },
        { titulo: 'Mantenimiento', explicacion: 'Los scripts deben actualizarse con cambios en el entorno.' },
        { titulo: 'Riesgo', explicacion: 'Un script mal diseñado puede causar daños masivos.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Lenguajes de scripting para mantenimiento',
      columnas: ['Lenguaje', 'Plataforma', 'Curva de aprendizaje', 'Uso típico'],
      filas: [
        ['PowerShell', 'Windows', 'Media', 'Administración de sistemas Windows, Active Directory'],
        ['Bash', 'Linux/Unix', 'Baja', 'Automatización de servidores Linux, cron jobs'],
        ['Python', 'Multiplataforma', 'Baja-Media', 'Scripts complejos, APIs, análisis de datos'],
        ['Ansible', 'Multiplataforma', 'Media', 'Gestión de configuración a gran escala']
      ]
    },
    videos: [
      { titulo: 'Automatización de respaldos con PowerShell', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v3_1', duracion: '18:30' },
      { titulo: 'Scripts Bash para monitoreo de servidores Linux', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v3_2', duracion: '22:45' },
      { titulo: 'Python para automatización de tareas de red', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v3_3', duracion: '20:20' },
      { titulo: 'Introducción a Ansible para gestión de configuraciones', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v3_4', duracion: '24:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-3-tema3', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: 'esp-002-3ro-t3-4', modulo: 'esp-002', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Seguridad física y lógica en infraestructura TI',
    introduccion: 'La seguridad de la infraestructura TI va más allá de firewalls y antivirus. Incluye protección física de equipos, control de accesos, seguridad ambiental y medidas contra amenazas internas. Un técnico debe comprender todas las capas de seguridad para proteger los activos tecnológicos.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El 34% de las brechas de seguridad en empresas provienen de amenazas internas (empleados o contratistas). Por eso, el control de accesos físicos y lógicos es tan importante como la seguridad perimetral.' },
    paraQueSirve: '• Implementar controles de acceso físico a salas de servidores\n• Configurar seguridad lógica en equipos y redes\n• Proteger contra amenazas ambientales (incendios, inundaciones)\n• Gestionar identidades y permisos de usuarios',
    desarrollo: {
      subtemas: [
        { titulo: '4.1 Seguridad física de infraestructura', contenido: '<p>Medidas para proteger equipos de accesos no autorizados:</p><ul style="padding-left:1.5rem;"><li><strong>Control de acceso biométrico:</strong> Huella dactilar, reconocimiento facial, escaneo de iris.</li><li><strong>Tarjetas RFID/NFC:</strong> Acceso por proximidad con registro de entradas y salidas.</li><li><strong>Videovigilancia:</strong> Cámaras IP con grabación 24/7 y análisis de video con IA.</li><li><strong>Jaulas de Faraday:</strong> Para salas críticas que requieren aislamiento electromagnético.</li><li><strong>Cerraduras inteligentes:</strong> Control remoto y registro de aperturas.</li></ul>' },
        { titulo: '4.2 Seguridad lógica y de red', contenido: '<p>Protección de datos y sistemas contra accesos no autorizados:</p><ul style="padding-left:1.5rem;"><li><strong>Autenticación multifactor (MFA):</strong> Combinación de contraseña + token + biometría.</li><li><strong>Cifrado de datos:</strong> En reposo (AES-256) y en tránsito (TLS 1.3).</li><li><strong>Segmentación de red:</strong> VLANs para aislar departamentos y servicios críticos.</li><li><strong>Firewalls de nueva generación:</strong> Inspección profunda de paquetes y prevención de intrusiones.</li><li><strong>Gestión de parches:</strong> Actualización automática de sistemas operativos y aplicaciones.</li></ul>' },
        { titulo: '4.3 Seguridad ambiental', contenido: '<p>Protección contra amenazas físicas y naturales:</p><ul style="padding-left:1.5rem;"><li><strong>Sistemas contra incendios:</strong> Detección temprana con aspiración y extinción con gas limpio.</li><li><strong>Control de inundaciones:</strong> Sensores de agua en pisos elevados y sistemas de drenaje.</li><li><strong>Protección contra terremotos:</strong> Racks anclados al piso y estructuras reforzadas.</li><li><strong>Control climático:</strong> Temperatura (18-27°C) y humedad (40-60%) constantes.</li><li><strong>Protección eléctrica:</strong> UPS, generadores y supresores de picos.</li></ul>' },
        { titulo: '4.4 Gestión de identidades y accesos', contenido: '<p>Control de quién puede acceder a qué recursos:</p><ul style="padding-left:1.5rem;"><li><strong>Directorio activo:</strong> Centralización de usuarios, grupos y permisos.</li><li><strong>Principio de mínimo privilegio:</strong> Cada usuario tiene solo los permisos necesarios.</li><li><strong>Revisión periódica de accesos:</strong> Auditorías trimestrales de permisos.</li><li><strong>Offboarding:</strong> Proceso para revocar accesos cuando un empleado se va.</li><li><strong>Single Sign-On (SSO):</strong> Unificar autenticación en múltiples sistemas.</li></ul>' },
        { titulo: '4.5 Normativas y cumplimiento', contenido: '<p>Estándares que regulan la seguridad de infraestructura:</p><ul style="padding-left:1.5rem;"><li><strong>ISO 27001:</strong> Sistema de gestión de seguridad de la información.</li><li><strong>PCI DSS:</strong> Estándar para protección de datos de tarjetas de crédito.</li><li><strong>GDPR/LOPDGDD:</strong> Protección de datos personales en Europa y España.</li><li><strong>NIST Cybersecurity Framework:</strong> Marco de ciberseguridad del gobierno de EE.UU.</li><li><strong>Auditorías internas y externas:</strong> Verificación periódica del cumplimiento.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Multicapa', explicacion: 'Combina seguridad física, lógica y ambiental.' },
      { titulo: 'Preventiva', explicacion: 'Busca evitar incidentes antes de que ocurran.' },
      { titulo: 'Regulada', explicacion: 'Sujeta a normativas y estándares internacionales.' },
      { titulo: 'Dinámica', explicacion: 'Evoluciona constantemente ante nuevas amenazas.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Protección integral', explicacion: 'Cubre todas las vectores de ataque.' },
        { titulo: 'Cumplimiento legal', explicacion: 'Evita sanciones y multas.' },
        { titulo: 'Confianza', explicacion: 'Clientes y socios confían en infraestructura segura.' }
      ],
      desventajas: [
        { titulo: 'Costo', explicacion: 'Implementación y mantenimiento de medidas de seguridad.' },
        { titulo: 'Complejidad', explicacion: 'Requiere personal especializado y capacitación continua.' },
        { titulo: 'Fricción', explicacion: 'Puede dificultar el acceso legítimo si no se diseña bien.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Tipos de seguridad en infraestructura TI',
      columnas: ['Tipo', 'Protege contra', 'Ejemplos de medidas', 'Nivel de complejidad'],
      filas: [
        ['Física', 'Accesos no autorizados, robos', 'Biometría, cámaras, cerraduras', 'Media'],
        ['Lógica', 'Hackeos, malware, accesos remotos', 'Firewalls, cifrado, MFA', 'Alta'],
        ['Ambiental', 'Incendios, inundaciones, clima', 'Sensores, extintores, UPS', 'Media-Alta'],
        ['Humana', 'Amenazas internas, ingeniería social', 'Capacitación, políticas, auditorías', 'Alta']
      ]
    },
    videos: [
      { titulo: 'Seguridad física en centros de datos', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v4_1', duracion: '16:30' },
      { titulo: 'Implementación de autenticación multifactor', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v4_2', duracion: '14:45' },
      { titulo: 'Sistemas de protección contra incendios en salas de servidores', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v4_3', duracion: '12:20' },
      { titulo: 'Cumplimiento de ISO 27001 en infraestructura TI', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v4_4', duracion: '18:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-3-tema4', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: 'esp-002-3ro-t3-5', modulo: 'esp-002', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Tecnologías emergentes en mantenimiento TI',
    introduccion: 'El campo del mantenimiento TI evoluciona rápidamente con nuevas tecnologías como inteligencia artificial, realidad aumentada, robótica y edge computing. Un técnico moderno debe estar al día con estas innovaciones para mantenerse competitivo y ofrecer soluciones de vanguardia.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Drones equipados con cámaras térmicas pueden inspeccionar centros de datos de gran tamaño en minutos, identificando puntos calientes que serían imposibles de detectar manualmente.' },
    paraQueSirve: '• Conocer tecnologías emergentes aplicadas al mantenimiento TI\n• Evaluar la viabilidad de implementar nuevas soluciones\n• Mantenerse actualizado con tendencias del sector\n• Identificar oportunidades de mejora con tecnología',
    desarrollo: {
      subtemas: [
        { titulo: '5.1 Inteligencia Artificial en mantenimiento', contenido: '<p>Aplicaciones de IA para optimizar el mantenimiento:</p><ul style="padding-left:1.5rem;"><li><strong>Análisis predictivo:</strong> Algoritmos que predicen fallos basándose en patrones históricos de datos.</li><li><strong>Chatbots de soporte:</strong> Asistentes virtuales que resuelven incidencias básicas 24/7.</li><li><strong>Optimización de recursos:</strong> IA que sugiere cuándo y qué mantener basándose en uso real.</li><li><strong>Detección de anomalías:</strong> Identificación automática de comportamientos inusuales en sistemas.</li></ul>' },
        { titulo: '5.2 Realidad Aumentada (AR) y Realidad Virtual (VR)', contenido: '<p>Tecnologías inmersivas para mantenimiento:</p><ul style="padding-left:1.5rem;"><li><strong>AR para reparación:</strong> Gafas que superponen instrucciones sobre el equipo real.</li><li><strong>VR para capacitación:</strong> Simulaciones inmersivas para entrenar técnicos sin riesgo.</li><li><strong>Asistencia remota:</strong> Expertos guían técnicos locales viendo lo que ven a través de AR.</li><li><strong>Visualización de datos:</strong> Representación 3D de métricas de rendimiento y salud de equipos.</li></ul>' },
        { titulo: '5.3 Robótica y drones', contenido: '<p>Automatización física del mantenimiento:</p><ul style="padding-left:1.5rem;"><li><strong>Drones de inspección:</strong> Revisan infraestructura de difícil acceso (techos, torres, racks altos).</li><li><strong>Robots de mantenimiento:</strong> Realizan tareas repetitivas como limpieza de servidores o reemplazo de componentes.</li><li><strong>Vehículos autónomos:</strong> Transportan equipos y herramientas en centros de datos grandes.</li></ul>' },
        { titulo: '5.4 Edge Computing y 5G', contenido: '<p>Nuevas arquitecturas que impactan el mantenimiento:</p><ul style="padding-left:1.5rem;"><li><strong>Edge Computing:</strong> Procesamiento de datos cerca de la fuente, reduciendo latencia y carga en la nube.</li><li><strong>5G:</strong> Conectividad de alta velocidad para IoT y mantenimiento remoto en tiempo real.</li><li><strong>Impacto en mantenimiento:</strong> Nuevos tipos de equipos, mayor complejidad de red, necesidad de habilidades actualizadas.</li></ul>' },
        { titulo: '5.5 Blockchain para trazabilidad', contenido: '<p>Aplicaciones de blockchain en gestión de mantenimiento:</p><ul style="padding-left:1.5rem;"><li><strong>Registro inmutable:</strong> Historial de mantenimiento que no puede ser alterado.</li><li><strong>Gestión de repuestos:</strong> Trazabilidad de componentes desde fabricación hasta instalación.</li><li><strong>Contratos inteligentes:</strong> Automatización de garantías y servicios según condiciones predefinidas.</li><li><strong>Verificación de certificaciones:</strong> Validación de que técnicos están certificados para tareas específicas.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Innovadora', explicacion: 'Introduce soluciones de vanguardia.' },
      { titulo: 'Transformadora', explicacion: 'Cambia la forma de hacer mantenimiento.' },
      { titulo: 'Evolutiva', explicacion: 'En constante desarrollo y mejora.' },
      { titulo: 'Disruptiva', explicacion: 'Puede reemplazar métodos tradicionales.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Eficiencia', explicacion: 'Automatiza tareas y reduce tiempos.' },
        { titulo: 'Precisión', explicacion: 'Menos errores humanos.' },
        { titulo: 'Competitividad', explicacion: 'Diferencia al técnico en el mercado laboral.' }
      ],
      desventajas: [
        { titulo: 'Costo inicial', explicacion: 'Implementación de nuevas tecnologías.' },
        { titulo: 'Curva de aprendizaje', explicacion: 'Requiere capacitación constante.' },
        { titulo: 'Dependencia tecnológica', explicacion: 'Fallos en nuevas tecnologías pueden ser críticos.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Tecnologías emergentes vs. tradicionales',
      columnas: ['Aspecto', 'Tradicional', 'Emergente'],
      filas: [
        ['Diagnóstico', 'Manual con herramientas básicas', 'IA y sensores IoT en tiempo real'],
        ['Reparación', 'Técnico presencial', 'AR con asistencia remota'],
        ['Inspección', 'Visual manual', 'Drones con cámaras térmicas'],
        ['Registro', 'Papel o Excel', 'Blockchain inmutable'],
        ['Capacitación', 'Presencial en aula', 'VR inmersiva']
      ]
    },
    videos: [
      { titulo: 'IA aplicada al mantenimiento predictivo', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v5_1', duracion: '18:30' },
      { titulo: 'Realidad aumentada para reparación de equipos', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v5_2', duracion: '14:45' },
      { titulo: 'Drones en inspección de centros de datos', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v5_3', duracion: '12:20' },
      { titulo: 'Blockchain para trazabilidad en mantenimiento', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v5_4', duracion: '16:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-3-tema5', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: 'esp-002-3ro-t3-6', modulo: 'esp-002', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Gestión de proyectos de mantenimiento',
    introduccion: 'Los proyectos de mantenimiento requieren planificación, ejecución y control como cualquier otro proyecto. Metodologías como ITIL, PMBOK y Agile ayudan a gestionar recursos, tiempos y riesgos para entregar resultados de calidad dentro del presupuesto.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El 70% de los proyectos de TI fallan por mala gestión, no por problemas técnicos. Una planificación adecuada puede aumentar la tasa de éxito en más del 50%.' },
    paraQueSirve: '• Aplicar metodologías de gestión de proyectos al mantenimiento TI\n• Planificar recursos, tiempos y presupuestos\n• Gestionar riesgos y cambios durante el proyecto\n• Medir el éxito y documentar lecciones aprendidas',
    desarrollo: {
      subtemas: [
        { titulo: '6.1 Fundamentos de gestión de proyectos', contenido: '<p>Conceptos clave para gestionar proyectos de mantenimiento:</p><ul style="padding-left:1.5rem;"><li><strong>Alcance:</strong> Qué se va a hacer y qué no (límites del proyecto).</li><li><strong>Tiempo:</strong> Cronograma con hitos y fechas de entrega.</li><li><strong>Costo:</strong> Presupuesto de recursos humanos, materiales y herramientas.</li><li><strong>Calidad:</strong> Estándares y métricas de aceptación.</li><li><strong>Riesgos:</strong> Identificación y mitigación de amenazas al proyecto.</li></ul>' },
        { titulo: '6.2 Metodologías aplicadas al mantenimiento', contenido: '<p>Enfoques según el tipo de proyecto:</p><ul style="padding-left:1.5rem;"><li><strong>ITIL:</strong> Marco de mejores prácticas para gestión de servicios TI. Ideal para mantenimiento continuo.</li><li><strong>PMBOK:</strong> Estándar del Project Management Institute. Bueno para proyectos grandes y complejos.</li><li><strong>Agile/Scrum:</strong> Iterativo y adaptativo. Ideal para proyectos con requisitos cambiantes.</li><li><strong>Kanban:</strong> Visualización del flujo de trabajo. Bueno para mantenimiento continuo con tareas variables.</li></ul>' },
        { titulo: '6.3 Planificación de recursos', contenido: '<p>Elementos necesarios para ejecutar el proyecto:</p><ul style="padding-left:1.5rem;"><li><strong>Recursos humanos:</strong> Técnicos, ingenieros, gestores. Definir roles y responsabilidades.</li><li><strong>Recursos materiales:</strong> Herramientas, repuestos, equipos de prueba.</li><li><strong>Recursos tecnológicos:</strong> Software de gestión, herramientas de diagnóstico, plataformas de monitoreo.</li><li><strong>Presupuesto:</strong> Costos directos e indirectos, contingencias.</li><li><strong>Tiempo:</strong> Horas hombre, duración del proyecto, ventanas de mantenimiento.</li></ul>' },
        { titulo: '6.4 Gestión de riesgos y cambios', contenido: '<p>Anticipar y manejar imprevistos:</p><ul style="padding-left:1.5rem;"><li><strong>Identificación de riesgos:</strong> Lista de posibles problemas (fallos de equipos, retrasos, sobrecostos).</li><li><strong>Análisis cualitativo:</strong> Probabilidad e impacto de cada riesgo.</li><li><strong>Plan de mitigación:</strong> Acciones para reducir probabilidad o impacto.</li><li><strong>Control de cambios:</strong> Proceso formal para aprobar modificaciones al alcance, tiempo o costo.</li><li><strong>Reserva de contingencia:</strong> Presupuesto y tiempo adicional para riesgos identificados.</li></ul>' },
        { titulo: '6.5 Cierre y lecciones aprendidas', contenido: '<p>Finalizar el proyecto de forma profesional:</p><ul style="padding-left:1.5rem;"><li><strong>Validación de entregables:</strong> Verificar que todo lo planificado se completó según estándares.</li><li><strong>Documentación final:</strong> Informes, manuales actualizados, registros de configuración.</li><li><strong>Lecciones aprendidas:</strong> Qué funcionó bien, qué se puede mejorar, recomendaciones para futuros proyectos.</li><li><strong>Transferencia de conocimiento:</strong> Capacitar al equipo de operaciones para el mantenimiento continuo.</li><li><strong>Celebración y reconocimiento:</strong> Reconocer el trabajo del equipo.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Estructurado', explicacion: 'Sigue metodologías probadas.' },
      { titulo: 'Planificado', explicacion: 'Anticipa recursos, tiempos y riesgos.' },
      { titulo: 'Medible', explicacion: 'Define métricas de éxito claras.' },
      { titulo: 'Mejorable', explicacion: 'Incorpora lecciones aprendidas.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Control', explicacion: 'Mayor visibilidad del avance y problemas.' },
        { titulo: 'Eficiencia', explicacion: 'Mejor uso de recursos y tiempo.' },
        { titulo: 'Calidad', explicacion: 'Resultados más predecibles y consistentes.' }
      ],
      desventajas: [
        { titulo: 'Burocracia', explicacion: 'Puede ralentizar proyectos pequeños.' },
        { titulo: 'Rigidez', explicacion: 'Algunas metodologías son poco flexibles.' },
        { titulo: 'Costo de gestión', explicacion: 'Requiere tiempo y recursos para la gestión en sí.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Metodologías de gestión de proyectos',
      columnas: ['Metodología', 'Enfoque', 'Mejor para', 'Flexibilidad'],
      filas: [
        ['ITIL', 'Servicios TI', 'Mantenimiento continuo', 'Media'],
        ['PMBOK', 'Proyectos grandes', 'Implementaciones complejas', 'Baja'],
        ['Agile/Scrum', 'Iterativo', 'Requisitos cambiantes', 'Alta'],
        ['Kanban', 'Flujo visual', 'Tareas variables', 'Muy alta']
      ]
    },
    videos: [
      { titulo: 'Gestión de proyectos TI con ITIL', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v6_1', duracion: '20:30' },
      { titulo: 'Planificación de recursos en proyectos de mantenimiento', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v6_2', duracion: '16:45' },
      { titulo: 'Gestión de riesgos en proyectos tecnológicos', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v6_3', duracion: '18:20' },
      { titulo: 'Cierre de proyectos y lecciones aprendidas', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v6_4', duracion: '14:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-3-tema6', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: 'esp-002-3ro-t3-7', modulo: 'esp-002', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Normativas y estándares internacionales de mantenimiento',
    introduccion: 'El mantenimiento TI se rige por normativas internacionales que garantizan calidad, seguridad y interoperabilidad. Conocer estos estándares es esencial para trabajar en empresas grandes o con clientes internacionales.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Las empresas certificadas en ISO 27001 tienen un 40% menos de incidentes de seguridad que las no certificadas. La certificación no es solo un sello, es una ventaja competitiva real.' },
    paraQueSirve: '• Conocer las principales normativas de mantenimiento TI\n• Implementar estándares de calidad y seguridad\n• Prepararse para auditorías y certificaciones\n• Garantizar el cumplimiento legal y contractual',
    desarrollo: {
      subtemas: [
        { titulo: '7.1 ISO 27001 - Seguridad de la información', contenido: '<p>Estándar internacional para gestión de seguridad:</p><ul style="padding-left:1.5rem;"><li><strong>Alcance:</strong> Protección de información en todos sus formatos (digital, físico, intelectual).</li><li><strong>Requisitos:</strong> Política de seguridad, análisis de riesgos, controles técnicos y organizativos.</li><li><strong>Certificación:</strong> Auditoría externa por organismo acreditado.</li><li><strong>Beneficios:</strong> Reduce riesgos, mejora confianza de clientes, cumplimiento legal.</li></ul>' },
        { titulo: '7.2 ISO 20000 - Gestión de servicios TI', contenido: '<p>Estándar para la entrega de servicios TI de calidad:</p><ul style="padding-left:1.5rem;"><li><strong>Procesos clave:</strong> Gestión de incidentes, problemas, cambios, configuraciones.</li><li><strong>Mejora continua:</strong> Ciclo PDCA (Plan-Do-Check-Act).</li><li><strong>Integración con ITIL:</strong> ISO 20000 se alinea con las mejores prácticas de ITIL.</li><li><strong>Certificación:</strong> Demuestra madurez en la gestión de servicios.</li></ul>' },
        { titulo: '7.3 TIA/EIA - Estándares de cableado', contenido: '<p>Normas para infraestructura de cableado estructurado:</p><ul style="padding-left:1.5rem;"><li><strong>TIA-568:</strong> Estándar de cableado de telecomunicaciones en edificios comerciales.</li><li><strong>TIA-606:</strong> Estándar de administración de infraestructura de telecomunicaciones.</li><li><strong>TIA-942:</strong> Estándar de infraestructura de centros de datos.</li><li><strong>Certificación:</strong> Pruebas de cableado con equipos certificados.</li></ul>' },
        { titulo: '7.4 Normativas de seguridad eléctrica', contenido: '<p>Estándares para instalaciones eléctricas seguras:</p><ul style="padding-left:1.5rem;"><li><strong>NEC (National Electrical Code):</strong> Estándar de EE.UU. para instalaciones eléctricas.</li><li><strong>IEC 60364:</strong> Estándar internacional de instalaciones eléctricas de baja tensión.</li><li><strong>NFPA 70E:</strong> Estándar de seguridad eléctrica en el lugar de trabajo.</li><li><strong>Reglamentación local:</strong> Normas específicas de cada país (ej. REBT en España, NOM en México).</li></ul>' },
        { titulo: '7.5 Cumplimiento y auditorías', contenido: '<p>Procesos para verificar el cumplimiento de normativas:</p><ul style="padding-left:1.5rem;"><li><strong>Auditorías internas:</strong> Revisión periódica por personal de la organización.</li><li><strong>Auditorías externas:</strong> Evaluación por organismos certificadores independientes.</li><li><strong>Preparación:</strong> Documentación, evidencias, capacitación del personal.</li><li><strong>No conformidades:</strong> Hallazgos que requieren acciones correctivas.</li><li><strong>Mejora continua:</strong> Ciclo de auditoría, corrección y verificación.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Obligatorias', explicacion: 'Requeridas por ley o contratos.' },
      { titulo: 'Internacionales', explicacion: 'Reconocidas globalmente.' },
      { titulo: 'Actualizables', explicacion: 'Evolucionan con la tecnología.' },
      { titulo: 'Auditables', explicacion: 'Verificables por terceros.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Calidad', explicacion: 'Garantiza estándares mínimos de servicio.' },
        { titulo: 'Seguridad', explicacion: 'Reduce riesgos legales y operativos.' },
        { titulo: 'Competitividad', explicacion: 'Certificaciones como ventaja en licitaciones.' }
      ],
      desventajas: [
        { titulo: 'Costo', explicacion: 'Implementación y mantenimiento de certificaciones.' },
        { titulo: 'Burocracia', explicacion: 'Documentación y procesos formales.' },
        { titulo: 'Rigidez', explicacion: 'Puede limitar la innovación si se aplica mal.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Principales normativas de mantenimiento TI',
      columnas: ['Normativa', 'Enfoque', 'Aplicación', 'Certificación'],
      filas: [
        ['ISO 27001', 'Seguridad de información', 'Todas las organizaciones', 'Sí, por organismo acreditado'],
        ['ISO 20000', 'Gestión de servicios TI', 'Proveedores de servicios TI', 'Sí, por organismo acreditado'],
        ['TIA/EIA-568', 'Cableado estructurado', 'Instalaciones de red', 'Sí, por laboratorios certificados'],
        ['ITIL', 'Mejores prácticas', 'Gestión de servicios TI', 'No, marco de referencia']
      ]
    },
    videos: [
      { titulo: 'Implementación de ISO 27001 paso a paso', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v7_1', duracion: '22:30' },
      { titulo: 'Auditorías de cumplimiento en centros de datos', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v7_2', duracion: '18:45' },
      { titulo: 'Certificación de cableado según TIA-568', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v7_3', duracion: '16:20' },
      { titulo: 'Integración de ITIL con ISO 20000', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v7_4', duracion: '20:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-3-tema7', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: 'esp-002-3ro-t3-8', modulo: 'esp-002', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Casos de estudio y mejores prácticas en mantenimiento',
    introduccion: 'Aprender de casos reales es la mejor forma de desarrollar competencias profesionales. Este tema presenta casos de estudio de empresas líderes, análisis de fallos famosos y mejores prácticas documentadas por la industria.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'El fallo de AWS en 2017 que dejó sin servicio a gran parte de Internet durante 4 horas fue causado por un error humano durante una tarea de mantenimiento rutinario. Costó a Amazon millones de dólares y afectó a miles de empresas.' },
    paraQueSirve: '• Analizar casos reales de éxito y fracaso en mantenimiento TI\n• Aplicar mejores prácticas documentadas por la industria\n• Desarrollar pensamiento crítico para la toma de decisiones\n• Aprender de los errores de otros para evitar repetirlos',
    desarrollo: {
      subtemas: [
        { titulo: '8.1 Casos de estudio de fallos famosos', contenido: '<p>Análisis de incidentes reales y lecciones aprendidas:</p><ul style="padding-left:1.5rem;"><li><strong>AWS S3 Outage (2017):</strong> Error humano en mantenimiento causó caída de 4 horas. Lección: Automatización y validación de cambios.</li><li><strong>Cloudflare DDoS (2020):</strong> Ataque masivo reveló fortalezas y debilidades. Lección: Planes de contingencia y escalabilidad.</li><li><strong>GitHub Outage (2018):</strong> Fallo en base de datos por mantenimiento incorrecto. Lección: Backups verificados y procedimientos de rollback.</li><li><strong>Facebook/Meta Outage (2021):</strong> Error en configuración de BGP durante mantenimiento. Lección: Impacto de cambios en infraestructura crítica.</li></ul>' },
        { titulo: '8.2 Mejores prácticas de empresas líderes', contenido: '<p>Lo que hacen las grandes organizaciones:</p><ul style="padding-left:1.5rem;"><li><strong>Google:</strong> Automatización del 80% de tareas, cultura de blameless post-mortems, inversión en herramientas internas.</li><li><strong>Amazon:</strong> Principio de "you build it, you run it", métricas obsesivas, experimentación constante.</li><li><strong>Netflix:</strong> Chaos Monkey para probar resiliencia, arquitectura de microservicios, cultura de libertad y responsabilidad.</li><li><strong>Microsoft:</strong> Azure DevOps para gestión, enfoque en seguridad desde el diseño, aprendizaje continuo.</li></ul>' },
        { titulo: '8.3 Análisis de causa raíz (RCA)', contenido: '<p>Metodología para identificar el origen real de los problemas:</p><ul style="padding-left:1.5rem;"><li><strong>5 Porqués:</strong> Preguntar "¿por qué?" cinco veces para llegar a la causa fundamental.</li><li><strong>Diagrama de Ishikawa:</strong> Análisis de causas por categorías (personas, procesos, tecnología, entorno).</li><li><strong>Árbol de fallos:</strong> Diagrama lógico de eventos que llevaron al fallo.</li><li><strong>Post-mortem blameless:</strong> Análisis sin buscar culpables, enfocado en mejorar procesos.</li></ul>' },
        { titulo: '8.4 Documentación de lecciones aprendidas', contenido: '<p>Cómo capturar y compartir conocimiento:</p><ul style="padding-left:1.5rem;"><li><strong>Formato estándar:</strong> Descripción del incidente, impacto, causa raíz, acciones correctivas, lecciones aprendidas.</li><li><strong>Base de conocimiento:</strong> Repositorio accesible para todo el equipo.</li><li><strong>Revisiones periódicas:</strong> Sesiones mensuales para discutir incidentes y mejoras.</li><li><strong>Métricas de mejora:</strong> Seguimiento de reducción de incidentes similares tras implementar cambios.</li></ul>' },
        { titulo: '8.5 Benchmarking y mejora continua', contenido: '<p>Compararse con los mejores para mejorar:</p><ul style="padding-left:1.5rem;"><li><strong>Métricas clave:</strong> MTBF (tiempo medio entre fallos), MTTR (tiempo medio de reparación), disponibilidad.</li><li><strong>Industria:</strong> Comparar con estándares del sector (ej. 99.9% de disponibilidad para servicios críticos).</li><li><strong>Mejores prácticas:</strong> Adoptar y adaptar lo que funciona en otras organizaciones.</li><li><strong>Innovación:</strong> Experimentar con nuevas tecnologías y metodologías.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Práctico', explicacion: 'Basado en experiencias reales.' },
      { titulo: 'Analítico', explicacion: 'Enfocado en entender causas y efectos.' },
      { titulo: 'Mejorable', explicacion: 'Busca la mejora continua.' },
      { titulo: 'Colaborativo', explicacion: 'Comparte conocimiento en el equipo.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Aprendizaje acelerado', explicacion: 'Aprender de errores ajenos es más rápido y barato.' },
        { titulo: 'Prevención', explicacion: 'Evitar repetir fallos conocidos.' },
        { titulo: 'Innovación', explicacion: 'Adoptar prácticas probadas por líderes.' }
      ],
      desventajas: [
        { titulo: 'Contexto', explicacion: 'No todas las prácticas son aplicables en todos los entornos.' },
        { titulo: 'Costo de implementación', explicacion: 'Algunas mejores prácticas requieren inversión significativa.' },
        { titulo: 'Resistencia al cambio', explicacion: 'Adoptar nuevas prácticas puede encontrar oposición.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Enfoques de análisis de incidentes',
      columnas: ['Enfoque', 'Complejidad', 'Tiempo requerido', 'Resultado típico'],
      filas: [
        ['5 Porqués', 'Baja', '30 minutos', 'Causa raíz simple'],
        ['Ishikawa', 'Media', '2-4 horas', 'Múltiples causas categorizadas'],
        ['Árbol de fallos', 'Alta', 'Días', 'Análisis detallado de secuencia'],
        ['Post-mortem', 'Media', '1-2 horas + documentación', 'Lecciones y acciones de mejora']
      ]
    },
    videos: [
      { titulo: 'Análisis del fallo de AWS de 2017', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v8_1', duracion: '16:30' },
      { titulo: 'Cultura blameless post-mortem en Google', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v8_2', duracion: '14:45' },
      { titulo: 'Cómo hacer un análisis de causa raíz efectivo', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v8_3', duracion: '18:20' },
      { titulo: 'Benchmarking en mantenimiento TI', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v8_4', duracion: '12:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-3-tema8', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: 'esp-002-3ro-t3-9', modulo: 'esp-002', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Certificaciones profesionales en mantenimiento TI',
    introduccion: 'Las certificaciones validan conocimientos y habilidades, mejorando la empleabilidad y el salario. Este tema guía al estudiante en la selección y preparación de certificaciones relevantes para su carrera en mantenimiento TI.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Profesionales certificados ganan en promedio un 20% más que sus pares no certificados. Además, el 85% de las ofertas de trabajo en TI mencionan certificaciones como requisito o preferencia.' },
    paraQueSirve: '• Identificar certificaciones relevantes para el perfil profesional\n• Planificar una ruta de certificaciones a corto y largo plazo\n• Prepararse efectivamente para exámenes de certificación\n• Mantener certificaciones actualizadas con educación continua',
    desarrollo: {
      subtemas: [
        { titulo: '9.1 Certificaciones de fabricantes', contenido: '<p>Certificaciones específicas de tecnologías de vendors:</p><ul style="padding-left:1.5rem;"><li><strong>Cisco:</strong> CCNA (redes), CCNP (profesional), CCIE (experto). Válidas 3 años.</li><li><strong>Microsoft:</strong> Azure Fundamentals, Azure Administrator, Windows Server. Basadas en roles.</li><li><strong>VMware:</strong> VCP (Virtualization Certified Professional). Requiere curso oficial.</li><li><strong>Red Hat:</strong> RHCSA (SysAdmin), RHCE (Engineer). Exámenes 100% prácticos.</li><li><strong>CompTIA:</strong> A+ (hardware), Network+ (redes), Security+ (seguridad). Vendor-neutral.</li></ul>' },
        { titulo: '9.2 Certificaciones de frameworks y metodologías', contenido: '<p>Certificaciones en gestión y mejores prácticas:</p><ul style="padding-left:1.5rem;"><li><strong>ITIL 4 Foundation:</strong> Fundamentos de gestión de servicios TI. Entrada al mundo ITSM.</li><li><strong>PMP (Project Management Professional):</strong> Gestión de proyectos. Requiere experiencia previa.</li><li><strong>COBIT:</strong> Gobierno y gestión de TI empresarial.</li><li><strong>ISO 27001 Lead Implementer:</strong> Implementación de sistemas de gestión de seguridad.</li></ul>' },
        { titulo: '9.3 Certificaciones de seguridad', contenido: '<p>Especializaciones en ciberseguridad:</p><ul style="padding-left:1.5rem;"><li><strong>CompTIA Security+:</strong> Fundamentos de seguridad. Buen punto de partida.</li><li><strong>CEH (Certified Ethical Hacker):</strong> Hacking ético y pruebas de penetración.</li><li><strong>CISSP (Certified Information Systems Security Professional):</strong> Seguridad a nivel directivo. Requiere 5 años de experiencia.</li><li><strong>CISM (Certified Information Security Manager):</strong> Gestión de seguridad de la información.</li></ul>' },
        { titulo: '9.4 Certificaciones de nube', contenido: '<p>Especializaciones en tecnologías cloud:</p><ul style="padding-left:1.5rem;"><li><strong>AWS:</strong> Cloud Practitioner, Solutions Architect, SysOps Administrator.</li><li><strong>Azure:</strong> Fundamentals, Administrator Associate, Solutions Architect Expert.</li><li><strong>Google Cloud:</strong> Cloud Digital Leader, Associate Cloud Engineer, Professional Cloud Architect.</li><li><strong>Kubernetes:</strong> CKA (Administrator), CKAD (Developer), CKS (Security).</li></ul>' },
        { titulo: '9.5 Plan de desarrollo de certificaciones', contenido: '<p>Estrategia para construir credenciales profesionales:</p><ul style="padding-left:1.5rem;"><li><strong>Corto plazo (0-1 año):</strong> CompTIA A+, Network+, Security+. Base sólida.</li><li><strong>Mediano plazo (1-3 años):</strong> CCNA, ITIL 4, Azure/AWS Fundamentals. Especialización.</li><li><strong>Largo plazo (3-5 años):</strong> CCNP, PMP, CISSP, arquitecturas cloud. Expertise.</li><li><strong>Mantenimiento:</strong> Educación continua, renovaciones, nuevas versiones.</li><li><strong>ROI:</strong> Evaluar costo vs. beneficio salarial y de empleabilidad.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Validadas', explicacion: 'Reconocidas por la industria.' },
      { titulo: 'Actualizables', explicacion: 'Requieren renovación periódica.' },
      { titulo: 'Especializadas', explicacion: 'Enfocadas en áreas específicas.' },
      { titulo: 'Demandadas', explicacion: 'Valoradas por empleadores.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Empleabilidad', explicacion: 'Mejora oportunidades laborales.' },
        { titulo: 'Salario', explicacion: 'Certificados ganan más en promedio.' },
        { titulo: 'Credibilidad', explicacion: 'Demuestra competencias validadas.' }
      ],
      desventajas: [
        { titulo: 'Costo', explicacion: 'Exámenes y preparación pueden ser caros.' },
        { titulo: 'Tiempo', explicacion: 'Preparación requiere dedicación significativa.' },
        { titulo: 'Caducidad', explicacion: 'Requieren renovación y educación continua.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Certificaciones según nivel de experiencia',
      columnas: ['Nivel', 'Certificaciones recomendadas', 'Experiencia requerida', 'Inversión típica'],
      filas: [
        ['Entry-level', 'CompTIA A+, Network+, ITIL 4 Foundation', '0-1 años', '$200-400 USD'],
        ['Associate', 'CCNA, Azure Administrator, AWS Solutions Architect', '1-3 años', '$300-600 USD'],
        ['Professional', 'CCNP, PMP, CISSP, AWS/Azure Professional', '3-5 años', '$500-1000 USD'],
        ['Expert', 'CCIE, AWS/Azure Expert, CISM', '5+ años', '$1000-2000 USD']
      ]
    },
    videos: [
      { titulo: 'Ruta de certificaciones para técnicos TI', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v9_1', duracion: '18:30' },
      { titulo: 'Cómo prepararse para el examen CompTIA A+', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v9_2', duracion: '22:45' },
      { titulo: 'Certificaciones cloud: AWS vs Azure vs Google', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v9_3', duracion: '16:20' },
      { titulo: 'ROI de las certificaciones profesionales', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v9_4', duracion: '14:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-3-tema9', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: 'esp-002-3ro-t3-10', modulo: 'esp-002', nivel: '3ro', trimestre: 3, unidad: 3,
    titulo: 'Proyecto integrador: Plan de mantenimiento empresarial',
    introduccion: 'El proyecto final integra todos los conocimientos del módulo en un plan de mantenimiento completo para una empresa real o simulada. El estudiante deberá diseñar, documentar y presentar un plan profesional que demuestre su competencia como técnico de mantenimiento TI.',
    sabiasQue: { titulo: '¿Sabías que...?', contenido: 'Las empresas con planes de mantenimiento documentados reducen sus costos de TI en un 25% y aumentan la disponibilidad de sus sistemas en un 15%. Un buen plan es la diferencia entre el caos y la operación profesional.' },
    paraQueSirve: '• Integrar todos los conocimientos del módulo en un proyecto práctico\n• Diseñar un plan de mantenimiento completo y profesional\n• Documentar procedimientos, políticas y estándares\n• Presentar y defender el proyecto ante evaluadores',
    desarrollo: {
      subtemas: [
        { titulo: '10.1 Definición del alcance del proyecto', contenido: '<p>Elementos que debe incluir el plan de mantenimiento:</p><ul style="padding-left:1.5rem;"><li><strong>Inventario de activos:</strong> Lista completa de equipos, software y servicios a mantener.</li><li><strong>Análisis de criticidad:</strong> Clasificación de activos según impacto en el negocio.</li><li><strong>Estrategias de mantenimiento:</strong> Preventivo, correctivo, predictivo para cada tipo de activo.</li><li><strong>Recursos necesarios:</strong> Personal, herramientas, repuestos, presupuesto.</li><li><strong>Cronograma:</strong> Frecuencia de actividades y ventanas de mantenimiento.</li></ul>' },
        { titulo: '10.2 Diseño de procedimientos operativos', contenido: '<p>Documentación detallada de cada tarea de mantenimiento:</p><ul style="padding-left:1.5rem;"><li><strong>Procedimientos estándar (SOP):</strong> Paso a paso para cada tarea crítica.</li><li><strong>Checklists:</strong> Listas de verificación para asegurar que no se omita nada.</li><li><strong>Plantillas de reportes:</strong> Formatos estandarizados para documentar intervenciones.</li><li><strong>Diagramas de flujo:</strong> Visualización de procesos complejos.</li><li><strong>Matriz de responsabilidades:</strong> Quién hace qué (RACI).</li></ul>' },
        { titulo: '10.3 Implementación de herramientas de gestión', contenido: '<p>Selección y configuración de sistemas de soporte:</p><ul style="padding-left:1.5rem;"><li><strong>CMDB:</strong> Base de datos de configuración con inventario y relaciones.</li><li><strong>Sistema de tickets:</strong> Gestión de incidencias y solicitudes.</li><li><strong>Monitoreo:</strong> Herramientas para supervisar estado de equipos y servicios.</li><li><strong>Automatización:</strong> Scripts y herramientas para tareas repetitivas.</li><li><strong>Documentación:</strong> Wiki o base de conocimiento accesible.</li></ul>' },
        { titulo: '10.4 Métricas y KPIs de mantenimiento', contenido: '<p>Indicadores para medir el desempeño del plan:</p><ul style="padding-left:1.5rem;"><li><strong>Disponibilidad:</strong> Porcentaje de tiempo operativo de sistemas críticos.</li><li><strong>MTBF:</strong> Tiempo medio entre fallos.</li><li><strong>MTTR:</strong> Tiempo medio de reparación.</li><li><strong>Cumplimiento de SLA:</strong> Porcentaje de incidentes resueltos dentro del tiempo acordado.</li><li><strong>Costo por incidente:</strong> Eficiencia económica del mantenimiento.</li><li><strong>Satisfacción del usuario:</strong> Encuestas y feedback.</li></ul>' },
        { titulo: '10.5 Presentación y defensa del proyecto', contenido: '<p>Estructura de la presentación final:</p><ul style="padding-left:1.5rem;"><li><strong>Resumen ejecutivo:</strong> Visión general del plan en 1-2 páginas.</li><li><strong>Justificación:</strong> Por qué se necesita el plan y qué problemas resuelve.</li><li><strong>Metodología:</strong> Cómo se diseñó el plan (estándares, mejores prácticas).</li><li><strong>Resultados esperados:</strong> Beneficios cuantificables (reducción de downtime, costos, etc.).</li><li><strong>Plan de implementación:</strong> Fases, cronograma y recursos necesarios.</li><li><strong>Defensa:</strong> Presentación oral con apoyo visual y sesión de preguntas.</li></ul>' }
      ]
    },
    caracteristicas: [
      { titulo: 'Integrador', explicacion: 'Combina todos los conocimientos del módulo.' },
      { titulo: 'Práctico', explicacion: 'Aplicable a situaciones reales.' },
      { titulo: 'Profesional', explicacion: 'Nivel de calidad empresarial.' },
      { titulo: 'Evaluable', explicacion: 'Medible con criterios objetivos.' }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: 'Aplicabilidad', explicacion: 'Se puede implementar directamente en una empresa.' },
        { titulo: 'Demostración de competencias', explicacion: 'Evidencia tangible de habilidades profesionales.' },
        { titulo: 'Portafolio', explicacion: 'Material para mostrar a futuros empleadores.' }
      ],
      desventajas: [
        { titulo: 'Complejidad', explicacion: 'Requiere integración de muchos conocimientos.' },
        { titulo: 'Tiempo', explicacion: 'Desarrollo completo puede tomar semanas.' },
        { titulo: 'Recursos', explicacion: 'Necesita acceso a información real o simulada detallada.' }
      ]
    },
    cuadroComparativo: {
      titulo: 'Componentes del proyecto integrador',
      columnas: ['Componente', 'Peso en evaluación', 'Entregable', 'Criterio de éxito'],
      filas: [
        ['Inventario y análisis', '20%', 'Documento con activos y criticidad', 'Completitud y precisión'],
        ['Procedimientos', '30%', 'Manual de SOPs y checklists', 'Claridad y aplicabilidad'],
        ['Herramientas', '20%', 'Configuración de sistemas', 'Funcionalidad y integración'],
        ['Métricas', '15%', 'Dashboard de KPIs', 'Relevancia y medibilidad'],
        ['Presentación', '15%', 'Defensa oral', 'Claridad y dominio del tema']
      ]
    },
    videos: [
      { titulo: 'Cómo diseñar un plan de mantenimiento empresarial', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v10_1', duracion: '24:30' },
      { titulo: 'Documentación profesional de procedimientos', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v10_2', duracion: '18:45' },
      { titulo: 'Definición de KPIs para mantenimiento TI', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v10_3', duracion: '16:20' },
      { titulo: 'Presentación efectiva de proyectos técnicos', url: 'https://www.youtube.com/watch?v=esp002_3ro_t3_v10_4', duracion: '14:15' }
    ],
    evaluacion: { bancoPreguntasId: 'esp-002-3ro-trimestre-3-tema10', preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];