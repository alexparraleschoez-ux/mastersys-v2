/**
 * ESP-004: Soporte Técnico Informático
 * Nivel: 3ro BTI | Trimestre 3
 * 10 temas de Gestión, Liderazgo, Estrategia y Proyecto Final de Soporte TI
 */

export const temasEsp004_3ro_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-004-3ro-t3-1", modulo: "esp-004", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Gestión de Proyectos de TI Aplicados al Soporte",
    introduccion: "El soporte técnico moderno no solo resuelve incidentes, también ejecuta proyectos (migraciones, despliegues masivos, implementación de nuevas herramientas). Conocer metodologías de gestión de proyectos es esencial para un técnico de nivel avanzado.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Según el Project Management Institute (PMI), las organizaciones que utilizan metodologías de gestión de proyectos formalizadas desperdician un 28% menos de dinero debido a un mejor desempeño en la ejecución." },
    paraQueSirve: "• Comprender los fundamentos de metodologías tradicionales (PMBOK) y ágiles (Scrum)\n• Planificar, ejecutar y cerrar proyectos de mejora en el área de soporte\n• Gestionar recursos, tiempos y riesgos en iniciativas de TI\n• Comunicar el progreso del proyecto a las partes interesadas",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Fundamentos de Gestión de Proyectos en TI", contenido: "<p>Un proyecto es un esfuerzo temporal para crear un producto, servicio o resultado único. En soporte, ejemplos comunes incluyen:</p><ul style='padding-left:1.5rem;'><li>Migración de todos los equipos a Windows 11.</li><li>Implementación de una nueva herramienta de ticketing (ej. Jira Service Management).</li><li>Despliegue masivo de software de seguridad (EDR) en 500 equipos.</li></ul>" },
        { titulo: "1.2 Metodologías Tradicionales vs. Ágiles", contenido: "<p>Dos enfoques principales:</p><ul style='padding-left:1.5rem;'><li><strong>Tradicional (Cascada/PMBOK):</strong> Planificación detallada inicial, fases secuenciales (Inicio, Planificación, Ejecución, Monitoreo, Cierre). Ideal para proyectos con requisitos claros y estables.</li><li><strong>Ágil (Scrum/Kanban):</strong> Iterativo, flexible, entrega de valor en ciclos cortos (Sprints). Ideal para proyectos con requisitos cambiantes o que requieren retroalimentación rápida.</li></ul>" },
        { titulo: "1.3 El Triángulo de Hierro del Proyecto", contenido: "<p>Todo proyecto está restringido por tres factores interdependientes:</p><ul style='padding-left:1.5rem;'><li><strong>Alcance:</strong> Qué se va a hacer (y qué no).</li><li><strong>Tiempo:</strong> Cuánto tiempo tomará.</li><li><strong>Costo:</strong> Presupuesto disponible.</li><li>Si se modifica uno, al menos otro debe ajustarse para mantener la <strong>Calidad</strong> en el centro.</li></ul>" },
        { titulo: "1.4 Gestión de Riesgos en Proyectos de Soporte", contenido: "<p>Identificar y mitigar lo que podría salir mal:</p><ol style='padding-left:1.5rem;'><li><strong>Identificar:</strong> ¿Qué riesgos existen? (ej. retraso en la entrega de hardware).</li><li><strong>Analizar:</strong> Probabilidad e impacto de cada riesgo.</li><li><strong>Planificar respuesta:</strong> Mitigar (reducir probabilidad), Transferir (seguros), Aceptar o Evitar.</li><li><strong>Monitorear:</strong> Revisar los riesgos constantemente durante el proyecto.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Temporal", explicacion: "Tiene un inicio y un fin definidos." },
      { titulo: "Único", explicacion: "Genera un resultado específico que no es una operación rutinaria." },
      { titulo: "Progresivo", explicacion: "Se elabora y detalla a medida que avanza." },
      { titulo: "Multidisciplinario", explicacion: "Requiere la colaboración de diferentes roles y áreas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control", explicacion: "Permite monitorear el progreso y desviaciones." },
        { titulo: "Predictibilidad", explicacion: "Facilita la estimación de tiempos y costos." },
        { titulo: "Alineación", explicacion: "Asegura que el proyecto entregue valor al negocio." }
      ],
      desventajas: [
        { titulo: "Rigidez (en Cascada)", explicacion: "Difícil de adaptar a cambios repentinos en los requisitos." },
        { titulo: "Sobrecarga administrativa", explicacion: "Demasiada documentación puede ralentizar la ejecución." }
      ]
    },
    cuadroComparativo: {
      titulo: "Cascada (Waterfall) vs. Ágil (Scrum)",
      columnas: ["Aspecto", "Cascada (Tradicional)", "Ágil (Scrum)"],
      filas: [
        ["Planificación", "Detallada al inicio del proyecto", "Adaptativa, se planifica por Sprint"],
        ["Entrega de valor", "Al final del proyecto", "Incremental, al final de cada Sprint"],
        ["Cambios en requisitos", "Costosos y difíciles de implementar", "Bienvenidos y esperados"],
        ["Rol del cliente", "Participa principalmente al inicio y al final", "Colabora activamente durante todo el proceso"]
      ]
    },
    videos: [
      { titulo: "Introducción a la Gestión de Proyectos de TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v1_1", duracion: "16:30" },
      { titulo: "Diferencias entre metodologías Cascada y Ágil", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v1_2", duracion: "14:45" },
      { titulo: "Cómo gestionar riesgos en proyectos de soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v1_3", duracion: "12:20" },
      { titulo: "El Triángulo de Hierro: Alcance, Tiempo y Costo", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v1_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-004-3ro-t3-2", modulo: "esp-004", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Liderazgo y Gestión de Equipos de Soporte",
    introduccion: "A medida que el técnico de soporte avanza en su carrera, a menudo asume roles de coordinación o liderazgo. Gestionar personas requiere habilidades blandas avanzadas, empatía, capacidad de delegar y conocimientos para motivar al equipo hacia la excelencia en el servicio.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Según Gallup, el 70% de la variación en el compromiso de los equipos se debe exclusivamente a la calidad de su líder directo. Un buen líder de soporte no solo resuelve problemas técnicos, sino que elimina los obstáculos de su equipo." },
    paraQueSirve: "• Desarrollar habilidades de liderazgo situacional y comunicación asertiva\n• Aprender a delegar tareas de manera efectiva\n• Gestionar el rendimiento y brindar retroalimentación constructiva\n• Fomentar un ambiente de trabajo colaborativo y de mejora continua",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Del Técnico al Líder: El Cambio de Mentalidad", contenido: "<p>El mayor desafío al promover a un técnico a líder es el cambio de foco:</p><ul style='padding-left:1.5rem;'><li><strong>Antes:</strong> Mi éxito se medía por cuántos tickets resolvía yo mismo.</li><li><strong>Ahora:</strong> Mi éxito se mide por cuántos tickets resuelve <em>mi equipo</em> y cuán satisfechos están.</li><li><strong>Clave:</strong> Dejar de ser el 'héroe' que lo hace todo y convertirse en el 'facilitador' que empodera a otros.</li></ul>" },
        { titulo: "2.2 Estilos de Liderazgo en TI", contenido: "<p>No existe un estilo único, el líder efectivo adapta su enfoque:</p><ul style='padding-left:1.5rem;'><li><strong>Directivo:</strong> Útil en crisis o con personal muy junior. Se dan instrucciones claras y específicas.</li><li><strong>Coaching:</strong> Se hacen preguntas para guiar al colaborador a encontrar la solución por sí mismo.</li><li><strong>Delegativo:</strong> Se confía en la experiencia del colaborador, se asigna el objetivo y se le da autonomía.</li><li><strong>Apoyador:</strong> Se prioriza el bienestar y la motivación del equipo, escuchando activamente sus preocupaciones.</li></ul>" },
        { titulo: "2.3 Delegación Efectiva", contenido: "<p>Delegar no es 'deshacerse' del trabajo, es desarrollar al equipo:</p><ol style='padding-left:1.5rem;'><li><strong>Seleccionar la tarea:</strong> ¿Es rutinaria? ¿Es una oportunidad de aprendizaje?</li><li><strong>Elegir a la persona:</strong> Evaluar su carga de trabajo, habilidades y deseo de crecer.</li><li><strong>Comunicar expectativas:</strong> Definir claramente el resultado esperado, los plazos y los límites de autoridad.</li><li><strong>Monitorear sin microgestionar:</strong> Establecer puntos de control, pero confiar en el proceso.</li></ol>" },
        { titulo: "2.4 Retroalimentación (Feedback) Constructiva", contenido: "<p>El motor de la mejora del desempeño:</p><ul style='padding-left:1.5rem;'><li><strong>Modelo SBI (Situation-Behavior-Impact):</strong> 'Ayer en la reunión (Situación), interrumpiste al usuario varias veces (Comportamiento), lo que hizo que se sintiera frustrado y no explicara bien el problema (Impacto)'.</li><li><strong>Regla de oro:</strong> Elogiar en público, corregir en privado.</li><li><strong>Enfoque:</strong> Criticar la acción, nunca a la persona.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Humano", explicacion: "Se centra en el desarrollo y bienestar de las personas." },
      { titulo: "Adaptable", explicacion: "El estilo de liderazgo cambia según la situación y el individuo." },
      { titulo: "Ejemplar", explicacion: "El líder debe modelar los comportamientos que espera de su equipo." },
      { titulo: "Empoderador", explicacion: "Busca que el equipo tome decisiones y crezca profesionalmente." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Escalabilidad", explicacion: "Un líder efectivo multiplica la capacidad productiva del equipo." },
        { titulo: "Retención de talento", explicacion: "Los buenos líderes reducen la rotación de personal." },
        { titulo: "Innovación", explicacion: "Un ambiente seguro fomenta que el equipo proponga mejoras." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Pasar de técnico a líder requiere tiempo y a menudo, capacitación formal." },
        { titulo: "Desgaste emocional", explicacion: "Gestionar conflictos y el rendimiento de otros puede ser estresante." }
      ]
    },
    cuadroComparativo: {
      titulo: "Jefe vs. Líder en Soporte TI",
      columnas: ["Aspecto", "Jefe Tradicional", "Líder de Soporte"],
      filas: [
        ["Enfoque", "En los procesos y el control", "En las personas y el empoderamiento"],
        ["Respuesta al error", "Busca culpables y castiga", "Busca la causa raíz y convierte el error en aprendizaje"],
        ["Comunicación", "Da órdenes unidireccionales", "Escucha activamente y hace preguntas"],
        ["Éxito", "Se atribuye los logros del equipo", "Celebra y visibiliza los logros del equipo"]
      ]
    },
    videos: [
      { titulo: "Transición de Técnico a Líder en TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v2_1", duracion: "16:30" },
      { titulo: "Técnicas de delegación efectiva para líderes de equipo", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v2_2", duracion: "14:45" },
      { titulo: "Cómo dar retroalimentación constructiva (Modelo SBI)", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v2_3", duracion: "12:20" },
      { titulo: "Gestión del estrés y prevención del burnout en equipos de soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v2_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-004-3ro-t3-3", modulo: "esp-004", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Continuidad del Negocio y Planes de Recuperación ante Desastres (BCP/DRP)",
    introduccion: "Los desastres (ciberataques, fallos de hardware masivos, desastres naturales) no son una cuestión de 'si' ocurrirán, sino de 'cuándo'. El soporte técnico avanzado debe conocer y ejecutar los planes que garantizan que la organización sobreviva y se recupere rápidamente.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 40% de las empresas que sufren un desastre grave sin un plan de recuperación probado cierran sus puertas en el primer año. La preparación no es un gasto, es un seguro de vida para el negocio." },
    paraQueSirve: "• Diferenciar entre BCP (Continuidad del Negocio) y DRP (Recuperación ante Desastres)\n• Comprender métricas críticas como RTO y RPO\n• Participar en simulacros y ejecución de planes de recuperación\n• Garantizar la protección y restauración de copias de seguridad",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 BCP vs. DRP: Alcances Diferentes", contenido: "<p>Aunque relacionados, tienen objetivos distintos:</p><ul style='padding-left:1.5rem;'><li><strong>BCP (Business Continuity Plan):</strong> Se enfoca en mantener las operaciones críticas del negocio funcionando *durante* una interrupción (ej. usar procesos manuales o sitios alternos). Es más amplio que TI.</li><li><strong>DRP (Disaster Recovery Plan):</strong> Es un subconjunto del BCP enfocado exclusivamente en la *recuperación de la infraestructura de TI* (servidores, datos, redes) *después* del desastre.</li></ul>" },
        { titulo: "3.2 Métricas Clave: RTO y RPO", contenido: "<p>Definen los límites aceptables de la interrupción:</p><ul style='padding-left:1.5rem;'><li><strong>RTO (Recovery Time Objective):</strong> ¿Cuánto tiempo podemos estar sin el servicio? (Ej. 4 horas). Define la velocidad de recuperación.</li><li><strong>RPO (Recovery Point Objective):</strong> ¿Cuántos datos podemos permitirnos perder? (Ej. 1 hora). Define la frecuencia de las copias de seguridad.</li><li><strong>Regla:</strong> A menor RTO/RPO, mayor es el costo de la solución tecnológica.</li></ul>" },
        { titulo: "3.3 Estrategias de Copia de Seguridad (Backup)", contenido: "<p>La base del DRP:</p><ul style='padding-left:1.5rem;'><li><strong>Regla 3-2-1:</strong> 3 copias de los datos, en 2 medios diferentes, con 1 copia fuera del sitio (off-site o nube).</li><li><strong>Inmutabilidad:</strong> Copias de seguridad que no pueden ser modificadas ni borradas, esenciales para protegerse contra ransomware.</li><li><strong>Pruebas de restauración:</strong> Un backup no probado es solo una esperanza. Se deben realizar restauraciones de prueba periódicamente.</li></ul>" },
        { titulo: "3.4 El Rol del Soporte en un Desastre", contenido: "<p>Cuando se activa el plan de desastre:</p><ol style='padding-left:1.5rem;'><li><strong>Comunicación:</strong> Informar a los usuarios sobre el estado y los canales alternos.</li><li><strong>Ejecución:</strong> Seguir los runbooks (procedimientos) de recuperación al pie de la letra, sin improvisar.</li><li><strong>Documentación:</strong> Registrar cada acción tomada, los tiempos y los problemas encontrados para el análisis post-mortem.</li><li><strong>Retorno a la normalidad:</strong> Restaurar los sistemas primarios y verificar la integridad de los datos antes de devolver el servicio a los usuarios.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Crítico", explicacion: "Determina la supervivencia de la organización." },
      { titulo: "Probado", explicacion: "Un plan no probado es inútil; requiere simulacros regulares." },
      { titulo: "Documentado", explicacion: "Debe ser accesible incluso si los sistemas principales están caídos." },
      { titulo: "Actualizado", explicacion: "Debe revisarse con cada cambio significativo en la infraestructura." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Resiliencia", explicacion: "Permite a la organización absorber el impacto y recuperarse." },
        { titulo: "Cumplimiento", explicacion: "Requisito obligatorio en muchas normativas y contratos con clientes." },
        { titulo: "Confianza", explicacion: "Demuestra a clientes y socios que la empresa es seria y está preparada." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Implementar soluciones de alta disponibilidad y backups inmutables es costoso." },
        { titulo: "Complejidad", explicacion: "Coordinar la recuperación de múltiples sistemas interdependientes es un desafío técnico." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de Sitios de Recuperación",
      columnas: ["Tipo de Sitio", "Tiempo de Activación", "Costo", "Descripción"],
      filas: [
        ["Sitio Frío (Cold Site)", "Días o semanas", "Bajo", "Espacio físico con energía y red, pero sin hardware configurado."],
        ["Sitio Templado (Warm Site)", "Horas", "Medio", "Hardware parcialmente configurado, requiere restaurar datos recientes."],
        ["Sitio Caliente (Hot Site)", "Minutos", "Alto", "Réplica exacta y sincronizada del sitio principal, listo para tomar el control."]
      ]
    },
    videos: [
      { titulo: "Diferencias entre BCP y DRP explicadas", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v3_1", duracion: "14:30" },
      { titulo: "Entendiendo RTO y RPO con ejemplos prácticos", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v3_2", duracion: "12:45" },
      { titulo: "La regla 3-2-1 de backups y la inmutabilidad", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v3_3", duracion: "16:20" },
      { titulo: "Cómo participar en un simulacro de desastre TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v3_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-004-3ro-t3-4", modulo: "esp-004", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Soporte a Infraestructura Híbrida y Multinube",
    introduccion: "Pocas organizaciones hoy en día son 100% locales o 100% nube. La realidad es híbrida (local + nube) o multinube (varios proveedores de nube). El soporte debe navegar esta complejidad, entendiendo cómo se conectan, aseguran y gestionan estos entornos dispares.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 89% de las empresas tienen una estrategia multinube, pero el 82% admite que la complejidad de gestionar múltiples nubes es su mayor desafío operativo y de seguridad." },
    paraQueSirve: "• Comprender la arquitectura de entornos híbridos y multinube\n• Diagnosticar problemas de conectividad y autenticación entre local y nube\n• Gestionar identidades híbridas (ej. Azure AD Connect)\n• Aplicar buenas prácticas de soporte en infraestructuras complejas",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Definición de Entornos Híbridos y Multinube", contenido: "<p>Modelos de despliegue modernos:</p><ul style='padding-left:1.5rem;'><li><strong>Híbrido:</strong> Combina infraestructura local (on-premise) con servicios en la nube pública (ej. servidores locales + Microsoft 365).</li><li><strong>Multinube:</strong> Uso de servicios de dos o más proveedores de nube pública (ej. AWS para computación + Azure para Active Directory + Google para correo).</li><li><strong>Reto de soporte:</strong> El problema puede estar en cualquier punto de la cadena, requiendo conocimientos transversales.</li></ul>" },
        { titulo: "4.2 Conectividad Híbrida", contenido: "<p>Cómo se comunican el entorno local y la nube:</p><ul style='padding-left:1.5rem;'><li><strong>VPN Site-to-Site:</strong> Túnel cifrado sobre Internet entre la red local y la nube.</li><li><strong>ExpressRoute / Direct Connect:</strong> Conexión privada dedicada (sin pasar por Internet público), mayor velocidad y seguridad, pero más costosa.</li><li><strong>Diagnóstico:</strong> Verificar firewalls locales, reglas de NSG (Network Security Groups) en la nube y el estado del túnel.</li></ul>" },
        { titulo: "4.3 Gestión de Identidades Híbridas", contenido: "<p>El punto de fricción más común en soporte:</p><ul style='padding-left:1.5rem;'><li><strong>Sincronización:</strong> Herramientas como Azure AD Connect replican usuarios y contraseñas del Active Directory local a la nube.</li><li><strong>Problemas típicos:</strong> Errores de sincronización, contraseñas desincronizadas, cuentas bloqueadas en un lado pero no en el otro.</li><li><strong>Autenticación:</strong> Entender la diferencia entre Password Hash Sync (PHS), Pass-Through Authentication (PTA) y Federated (AD FS).</li></ul>" },
        { titulo: "4.4 Monitoreo y Soporte en la Nube", contenido: "<p>Herramientas diferentes para entornos diferentes:</p><ul style='padding-left:1.5rem;'><li><strong>Local:</strong> Nagios, Zabbix, PRTG.</li><li><strong>Nube:</strong> Azure Monitor, AWS CloudWatch, Google Cloud Operations.</li><li><strong>Enfoque de soporte:</strong> Aprender a leer los logs y métricas nativos del proveedor de nube, ya que no se tiene acceso al hardware subyacente.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Complejo", explicacion: "Requiere conocimientos de redes, sistemas y servicios cloud simultáneamente." },
      { titulo: "Dinámico", explicacion: "Los recursos en la nube se crean y destruyen constantemente." },
      { titulo: "Distribuido", explicacion: "Los componentes están en diferentes ubicaciones físicas y lógicas." },
      { titulo: "Crítico", explicacion: "La mayoría de las operaciones de negocio dependen de esta integración." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Flexibilidad", explicacion: "Permite a la empresa elegir la mejor herramienta para cada necesidad." },
        { titulo: "Resiliencia", explicacion: "Evita el vendor lock-in (dependencia de un solo proveedor)." },
        { titulo: "Escalabilidad", explicacion: "La nube permite escalar recursos bajo demanda." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "El equipo de soporte debe capacitarse constantemente en nuevas plataformas." },
        { titulo: "Gestión de costos", explicacion: "Es fácil perder el control de los gastos si no se monitorea el consumo en la nube." }
      ]
    },
    cuadroComparativo: {
      titulo: "Soporte Local vs. Soporte en la Nube",
      columnas: ["Aspecto", "Infraestructura Local (On-Premise)", "Infraestructura en la Nube (Cloud)"],
      filas: [
        ["Responsabilidad de hardware", "100% del equipo de TI interno", "0% (responsabilidad del proveedor)"],
        ["Resolución de fallos de red", "Configurar switches, routers, firewalls locales", "Revisar tablas de enrutamiento virtuales y NSGs"],
        ["Acceso a logs", "Acceso total a servidores y dispositivos físicos", "Acceso limitado a las métricas y logs que el proveedor expone"],
        ["Escalabilidad", "Lenta (requiere compra e instalación de hardware)", "Inmediata (clics en una consola web)"]
      ]
    },
    videos: [
      { titulo: "Introducción a la infraestructura híbrida y multinube", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v4_1", duracion: "18:30" },
      { titulo: "Diagnóstico de problemas de sincronización de Azure AD Connect", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v4_2", duracion: "16:45" },
      { titulo: "Monitoreo de recursos en la nube: Azure Monitor y CloudWatch", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v4_3", duracion: "14:20" },
      { titulo: "Resolución de problemas de conectividad VPN Site-to-Site", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v4_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-004-3ro-t3-5", modulo: "esp-004", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Inteligencia Artificial y Automatización Avanzada en el Soporte (AIOps)",
    introduccion: "La IA está transformando el soporte técnico, pasando de ser una herramienta futurista a una realidad operativa. Desde chatbots que resuelven el 40% de las consultas hasta sistemas que predicen fallos antes de que ocurran (AIOps), el técnico moderno debe saber convivir y gestionar estas tecnologías.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Según Gartner, para 2026, las organizaciones que implementen IA en la gestión de servicios de TI reducirán el tamaño y los costos de sus equipos de soporte en un 30%, mejorando al mismo tiempo la productividad de los agentes restantes." },
    paraQueSirve: "• Comprender el impacto de la IA y el Machine Learning en el Service Desk\n• Configurar y entrenar chatbots básicos para autoservicio\n• Utilizar herramientas de AIOps para la detección proactiva de anomalías\n• Adaptar el rol del técnico de soporte hacia tareas de mayor valor añadido",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 IA y Machine Learning en el Soporte", contenido: "<p>Aplicaciones prácticas actuales:</p><ul style='padding-left:1.5rem;'><li><strong>Clasificación y enrutamiento automático:</strong> La IA lee el correo del usuario, detecta la intención y asigna el ticket al grupo correcto con la prioridad adecuada.</li><li><strong>Sugerencias de solución:</strong> El sistema analiza el historial y sugiere al técnico los 3 artículos de KB o tickets resueltos más similares.</li><li><strong>Resumen automático:</strong> Generación automática de la nota de cierre del ticket basada en la conversación con el usuario.</li></ul>" },
        { titulo: "5.2 Chatbots y Asistentes Virtuales", contenido: "<p>La primera línea de defensa automatizada:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Atender consultas frecuentes (reset de contraseña, estado de un ticket, cómo instalar una impresora) 24/7.</li><li><strong>Limitación:</strong> Cuando el bot no puede resolver, debe hacer un 'handoff' (transferencia) fluida a un agente humano, pasando todo el contexto de la conversación.</li><li><strong>Rol del técnico:</strong> Revisar las conversaciones donde el bot falló para 'entrenarlo' y mejorar sus respuestas futuras.</li></ul>" },
        { titulo: "5.3 AIOps (Artificial Intelligence for IT Operations)", contenido: "<p>Evolución del monitoreo tradicional:</p><ul style='padding-left:1.5rem;'><li><strong>Monitoreo tradicional:</strong> Alerta cuando un servidor supera el 90% de CPU (reactivo).</li><li><strong>AIOps:</strong> Analiza patrones históricos y predice que el servidor se quedará sin recursos en 2 horas, creando un ticket preventivo antes de que el usuario se vea afectado (proactivo).</li><li><strong>Correlación de eventos:</strong> Agrupa cientos de alertas relacionadas en un solo 'incidente' para evitar la fatiga de alertas.</li></ul>" },
        { titulo: "5.4 El Futuro del Rol del Técnico de Soporte", contenido: "<p>La IA no reemplazará a los técnicos, pero los técnicos que usen IA reemplazarán a los que no:</p><ul style='padding-left:1.5rem;'><li><strong>De resolutor a analista:</strong> Menos tiempo en tareas repetitivas, más tiempo en análisis de causa raíz y mejora de procesos.</li><li><strong>Habilidades requeridas:</strong> Pensamiento crítico, gestión de excepciones, empatía (algo que la IA no tiene) y conocimientos básicos de cómo funcionan los modelos de IA.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Proactivo", explicacion: "Pasa de reaccionar a fallos a prevenirlos." },
      { titulo: "Escalable", explicacion: "Puede manejar miles de interacciones simultáneas sin aumentar el personal." },
      { titulo: "Evolutivo", explicacion: "Los sistemas de IA mejoran su precisión con más datos." },
      { titulo: "Complementario", explicacion: "Diseñado para aumentar las capacidades humanas, no para reemplazarlas por completo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Reduce drásticamente los tiempos de resolución y la carga del Nivel 1." },
        { titulo: "Disponibilidad", explicacion: "El autoservicio con IA está disponible 24/7/365." },
        { titulo: "Consistencia", explicacion: "Las respuestas de la IA son uniformes y no varían por el estado de ánimo." }
      ],
      desventajas: [
        { titulo: "Falta de empatía", explicacion: "Los bots pueden frustrar a usuarios con problemas complejos o emocionales." },
        { titulo: "Sesgos", explicacion: "Si los datos de entrenamiento son sesgados, las respuestas de la IA también lo serán." },
        { titulo: "Costo de implementación", explicacion: "Las herramientas de AIOps avanzadas requieren inversión significativa." }
      ]
    },
    cuadroComparativo: {
      titulo: "Soporte Tradicional vs. Soporte Potenciado por IA",
      columnas: ["Aspecto", "Soporte Tradicional", "Soporte con IA / AIOps"],
      filas: [
        ["Detección de fallos", "Reactiva (el usuario reporta o el monitoreo básico salta)", "Proactiva (la IA predice anomalías antes de que causen impacto)"],
        ["Clasificación de tickets", "Manual por el agente del Service Desk", "Automática por NLP (Procesamiento de Lenguaje Natural)"],
        ["Resolución", "Depende totalmente del conocimiento del técnico", "Sugerencias automáticas de KB y resolución autónoma de tareas simples"],
        ["Rol del técnico", "Ejecutor de tareas repetitivas", "Analista, entrenador de IA y resolutor de excepciones complejas"]
      ]
    },
    videos: [
      { titulo: "Introducción a AIOps: El futuro del monitoreo de TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v5_1", duracion: "16:30" },
      { titulo: "Cómo funcionan los chatbots de soporte técnico", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v5_2", duracion: "14:45" },
      { titulo: "Automatización inteligente en la gestión de servicios de TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v5_3", duracion: "18:20" },
      { titulo: "El nuevo rol del técnico de soporte en la era de la IA", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v5_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-004-3ro-t3-6", modulo: "esp-004", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Ciberseguridad Avanzada para Equipos de Soporte",
    introduccion: "El equipo de soporte tiene acceso privilegiado a los sistemas de la organización, lo que los convierte en un objetivo principal para los atacantes (y en la última línea de defensa). Este tema profundiza en las prácticas de seguridad que todo técnico avanzado debe dominar.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 74% de todas las violaciones de datos incluyen el elemento humano (errores, privilegios excesivos o ingeniería social). El soporte técnico, por su naturaleza de ayudar, es particularmente vulnerable a ataques de ingeniería social." },
    paraQueSirve: "• Implementar el principio de mínimo privilegio y gestión de accesos\n• Identificar y mitigar ataques de ingeniería social dirigidos al soporte\n• Asegurar las estaciones de trabajo y las herramientas de acceso remoto\n• Responder adecuadamente a sospechas de compromiso de cuentas",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Gestión de Identidades y Accesos (IAM)", contenido: "<p>La base de la seguridad en el soporte:</p><ul style='padding-left:1.5rem;'><li><strong>Principio de Mínimo Privilegio (PoLP):</strong> Los técnicos solo deben tener los permisos necesarios para su tarea específica, no acceso de administrador global por defecto.</li><li><strong>PAM (Privileged Access Management):</strong> Uso de bóvedas de contraseñas y acceso 'Just-in-Time' (JIT) para tareas administrativas, registrando toda la sesión.</li><li><strong>Revisión periódica:</strong> Auditar regularmente las cuentas de servicio y los permisos de los técnicos.</li></ul>" },
        { titulo: "6.2 Defensa contra Ingeniería Social", contenido: "<p>Los atacantes suelen disfrazarse de usuarios o ejecutivos para engañar al soporte:</p><ul style='padding-left:1.5rem;'><li><strong>Verificación de identidad:</strong> Establecer un protocolo estricto (ej. llamar al número registrado en el directorio, no al que proporciona el llamante) antes de resetear una contraseña o dar acceso.</li><li><strong>Urgencia fingida:</strong> Desconfiar de solicitudes que presionan con 'es una emergencia del CEO'. La seguridad no se salta por prisa.</li><li><strong>Phishing de soporte:</strong> Correos falsos que parecen venir del sistema de ticketing pidiendo credenciales.</li></ul>" },
        { titulo: "6.3 Aseguramiento de las Herramientas del Técnico", contenido: "<p>Si la herramienta del técnico está comprometida, toda la red lo está:</p><ul style='padding-left:1.5rem;'><li><strong>Estaciones de trabajo de soporte:</strong> Deben estar endurecidas (hardened), con EDR activo, sin software no autorizado y con parches al día.</li><li><strong>Acceso remoto:</strong> Exigir siempre MFA y registrar las sesiones de herramientas como TeamViewer o RDP.</li><li><strong>USB y medios extraíbles:</strong> Deshabilitar o controlar estrictamente el uso de USBs en las máquinas de los técnicos.</li></ul>" },
        { titulo: "6.4 Respuesta a Compromiso de Cuenta", contenido: "<p>Protocolo cuando se sospecha que la cuenta de un usuario (o técnico) fue hackeada:</p><ol style='padding-left:1.5rem;'><li><strong>Aislar:</strong> Restablecer la contraseña inmediatamente y revocar todas las sesiones activas (tokens).</li><li><strong>Investigar:</strong> Revisar los logs de inicio de sesión (IPs inusuales, horarios extraños) y la bandeja de enviados (¿envió phishing?).</li><li><strong>Notificar:</strong> Informar al equipo de Seguridad de la Información para un análisis más profundo.</li><li><strong>Recuperar:</strong> Escanear el dispositivo del usuario en busca de keyloggers o malware antes de permitirle volver a iniciar sesión.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Crítico", explicacion: "Un error de seguridad del soporte puede comprometer a toda la organización." },
      { titulo: "Estricto", explicacion: "Los protocolos de verificación no son negociables, incluso con 'amigos' o jefes." },
      { titulo: "Proactivo", explicacion: "Se enfoca en prevenir el compromiso antes de que ocurra." },
      { titulo: "Auditado", explicacion: "Todas las acciones privilegiadas deben quedar registradas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección", explicacion: "Blinda a la organización contra amenazas internas y externas." },
        { titulo: "Cumplimiento", explicacion: "Satisface requisitos estrictos de auditorías de seguridad." },
        { titulo: "Confianza", explicacion: "Los usuarios confían en que sus datos están seguros con el equipo de TI." }
      ],
      desventajas: [
        { titulo: "Fricción operativa", explicacion: "Los controles de seguridad estrictos pueden ralentizar la resolución de incidentes legítimos." },
        { titulo: "Fatiga", explicacion: "La constante vigilancia y verificación puede ser agotadora para el equipo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Verificación de Identidad: Incorrecta vs. Correcta",
      columnas: ["Escenario", "Práctica Insegura", "Práctica Segura"],
      filas: [
        ["Reset de contraseña", "El usuario llama y da su nombre, el técnico resetea", "El técnico llama al usuario al número oficial registrado en el directorio para verificar"],
        ["Solicitud urgente del 'CEO'", "Se prioriza y se otorga acceso inmediato por la presión", "Se sigue el protocolo de verificación de identidad sin excepciones, sin importar el cargo"],
        ["Acceso remoto", "El técnico envía un enlace de AnyDesk por chat sin verificar", "Se inicia la sesión solo desde el portal oficial de la empresa con MFA"]
      ]
    },
    videos: [
      { titulo: "Ingeniería social: Cómo los atacantes engañan al soporte técnico", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v6_1", duracion: "16:30" },
      { titulo: "Implementación del Principio de Mínimo Privilegio en TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v6_2", duracion: "14:45" },
      { titulo: "Protocolos de respuesta ante compromiso de cuentas", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v6_3", duracion: "18:20" },
      { titulo: "Aseguramiento de estaciones de trabajo de administradores", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v6_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-004-3ro-t3-7", modulo: "esp-004", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Gestión Financiera de TI y Optimización de Costos de Soporte",
    introduccion: "El soporte técnico no es solo un centro de costos, es un facilitador del negocio. Un técnico avanzado debe entender cómo sus decisiones impactan el presupuesto, cómo justificar inversiones en nuevas herramientas y cómo optimizar los recursos existentes.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las organizaciones que alinean sus métricas de TI con los resultados financieros del negocio son un 40% más efectivas en la obtención de presupuestos para mejoras tecnológicas." },
    paraQueSirve: "• Comprender conceptos básicos de CAPEX, OPEX y TCO\n• Justificar la renovación o compra de hardware/software con argumentos de negocio\n• Optimizar costos de licencias y servicios de soporte\n• Medir el ROI (Retorno de Inversión) de las iniciativas de mejora en el Service Desk",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Conceptos Financieros Básicos para TI", contenido: "<p>El lenguaje que entienden los directivos:</p><ul style='padding-left:1.5rem;'><li><strong>CAPEX (Capital Expenditure):</strong> Gastos de capital. Inversiones en activos físicos que se deprecian con el tiempo (ej. comprar servidores, comprar licencias perpetuas).</li><li><strong>OPEX (Operational Expenditure):</strong> Gastos operativos. Costos recurrentes para mantener el negocio funcionando (ej. suscripciones a la nube, salarios, mantenimiento).</li><li><strong>TCO (Total Cost of Ownership):</strong> El costo total de un activo a lo largo de su vida útil (compra + energía + soporte + licencias + disposición final).</li></ul>" },
        { titulo: "7.2 Optimización de Costos en el Service Desk", contenido: "<p>Áreas donde el soporte puede generar ahorros:</p><ul style='padding-left:1.5rem;'><li><strong>Shift-Left:</strong> Mover la resolución de problemas a niveles más bajos (autoservicio, Nivel 1) es mucho más barato que escalar al Nivel 3 o a consultores externos.</li><li><strong>Gestión de licencias:</strong> Recuperar licencias de software de empleados que ya no las usan o que han dejado la empresa.</li><li><strong>Automatización:</strong> Invertir tiempo en crear scripts que ahorren horas de trabajo manual repetitivo.</li></ul>" },
        { titulo: "7.3 Justificación de Inversiones (Business Case)", contenido: "<p>Cómo pedir presupuesto para una nueva herramienta (ej. un nuevo sistema de monitoreo):</p><ol style='padding-left:1.5rem;'><li><strong>Problema:</strong> 'Perdemos 10 horas a la semana detectando fallos manualmente'.</li><li><strong>Solución:</strong> 'Implementar herramienta X que automatiza la detección'.</li><li><strong>Costo:</strong> '$5,000 anuales'.</li><li><strong>Beneficio (ROI):</strong> 'Ahorro de 500 horas/año = $15,000. ROI positivo en 4 meses'.</li></ol>" },
        { titulo: "7.4 Medición del Valor del Soporte", contenido: "<p>Más allá de los tickets cerrados:</p><ul style='padding-left:1.5rem;'><li><strong>Productividad del usuario:</strong> Menos tiempo de inactividad = más horas productivas para el negocio.</li><li><strong>Satisfacción del empleado:</strong> Un buen soporte de TI es un factor clave para la retención de talento en la empresa.</li><li><strong>Prevención de riesgos:</strong> El valor de un desastre que *no* ocurrió gracias a los backups y monitoreo.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estratégico", explicacion: "Conecta las actividades técnicas con los objetivos financieros del negocio." },
      { titulo: "Cuantificable", explicacion: "Se basa en datos y métricas, no en suposiciones." },
      { titulo: "Eficiente", explicacion: "Busca el máximo valor por cada dólar invertido en TI." },
      { titulo: "Transparente", explicacion: "Los costos y beneficios son visibles y justificables." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Credibilidad", explicacion: "El líder de TI que habla el idioma del negocio gana confianza y presupuesto." },
        { titulo: "Sostenibilidad", explicacion: "La optimización de costos asegura la viabilidad a largo plazo del departamento." },
        { titulo: "Innovación", explicacion: "El dinero ahorrado en ineficiencias puede reinvertirse en nuevas tecnologías." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Calcular el TCO o el ROI de ciertos intangibles puede ser difícil." },
        { titulo: "Cortoplacismo", explicacion: "La presión por reducir OPEX puede llevar a recortes que dañan la calidad del servicio a largo plazo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Enfoque de Costos: Operativo vs. Estratégico",
      columnas: ["Aspecto", "Soporte como Centro de Costos (Operativo)", "Soporte como Socio de Negocio (Estratégico)"],
      filas: [
        ["Métrica principal", "Número de tickets cerrados, costo por ticket", "Productividad del usuario habilitada, ROI de las iniciativas"],
        ["Presupuesto", "Se ve como un gasto a minimizar", "Se ve como una inversión para habilitar el negocio"],
        ["Toma de decisiones", "Basada en 'lo más barato'", "Basada en el TCO y el valor a largo plazo"],
        ["Relación con el negocio", "Reactiva y transaccional", "Proactiva y alineada con los objetivos"]
      ]
    },
    videos: [
      { titulo: "Finanzas para profesionales de TI: CAPEX, OPEX y TCO", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v7_1", duracion: "16:30" },
      { titulo: "Cómo calcular el ROI de un proyecto de TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v7_2", duracion: "14:45" },
      { titulo: "Estrategias de optimización de costos en el Service Desk", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v7_3", duracion: "12:20" },
      { titulo: "Cómo presentar un business case para nueva tecnología", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v7_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-004-3ro-t3-8", modulo: "esp-004", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Ética Profesional, Compliance y Normativas Globales Avanzadas",
    introduccion: "A medida que el técnico asciende, la responsabilidad ética y legal de sus decisiones aumenta. Este tema consolida el marco normativo, asegurando que el profesional actúe con integridad y que la organización cumpla con las regulaciones locales e internacionales.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las multas por incumplimiento del GDPR pueden llegar hasta el 4% de la facturación anual global de una empresa o 20 millones de euros (lo que sea mayor). La ignorancia de la ley no exime de su cumplimiento." },
    paraQueSirve: "• Aplicar códigos de ética profesional en situaciones complejas\n• Garantizar el cumplimiento de normativas como GDPR, ISO 27001 y leyes locales\n• Gestionar la privacidad de los datos de forma proactiva\n• Fomentar una cultura de integridad y cumplimiento en el equipo de TI",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Códigos de Ética Profesional en TI", contenido: "<p>Principios fundamentales (basados en ACM/IEEE):</p><ul style='padding-left:1.5rem;'><li><strong>Interés público:</strong> La seguridad y el bienestar del público son lo primero.</li><li><strong>Integridad:</strong> Ser honesto, transparente y evitar conflictos de interés.</li><li><strong>Competencia:</strong> Solo aceptar tareas para las que se está cualificado, o buscar ayuda.</li><li><strong>Confidencialidad:</strong> Proteger la información sensible a la que se tiene acceso.</li></ul>" },
        { titulo: "8.2 Normativas Globales Clave", contenido: "<p>Regulaciones que todo técnico debe conocer:</p><ul style='padding-left:1.5rem;'><li><strong>GDPR (UE):</strong> Protección de datos personales, derecho al olvido, notificación de brechas en 72h.</li><li><strong>ISO 27001:</strong> Estándar de gestión de seguridad de la información. Requiere controles documentados y auditorías.</li><li><strong>SOX (Sarbanes-Oxley):</strong> Para empresas que cotizan en bolsa, exige controles estrictos sobre la integridad de los datos financieros y quién puede modificarlos.</li></ul>" },
        { titulo: "8.3 Gestión de la Privacidad por Diseño", contenido: "<p>Integrar la privacidad desde el inicio, no como un parche:</p><ul style='padding-left:1.5rem;'><li><strong>Minimización de datos:</strong> No recopilar datos personales si no son estrictamente necesarios para el servicio.</li><li><strong>Enmascaramiento:</strong> Ocultar datos sensibles (ej. números de tarjeta de crédito) en las pantallas de soporte.</li><li><strong>Consentimiento:</strong> Asegurar que el usuario ha aceptado cómo se usarán sus datos.</li></ul>" },
        { titulo: "8.4 Dilemas Éticos en el Soporte", contenido: "<p>Cómo actuar en situaciones grises:</p><ul style='padding-left:1.5rem;'><li><strong>El jefe pide acceder al correo de un empleado:</strong> Negarse educadamente y requerir una orden formal por escrito del departamento legal o RRHH.</li><li><strong>Descubrir una vulnerabilidad grave:</strong> Reportarla inmediatamente a través de los canales oficiales, no explotarla ni divulgarla públicamente.</li><li><strong>Regalos de proveedores:</strong> Conocer la política de la empresa sobre aceptación de obsequios para evitar conflictos de interés.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Obligatorio", explicacion: "El cumplimiento no es opcional, es un requisito legal." },
      { titulo: "Transversal", explicacion: "Afecta a todos los procesos y decisiones de TI." },
      { titulo: "Dinámico", explicacion: "Las leyes y normativas cambian y requieren actualización constante." },
      { titulo: "Cultural", explicacion: "Requiere fomentar una mentalidad de integridad en todo el equipo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Protección legal", explicacion: "Evita multas catastróficas y demandas." },
        { titulo: "Reputación", explicacion: "Las empresas cumplidoras generan más confianza en clientes y socios." },
        { titulo: "Seguridad", explicacion: "El cumplimiento de normativas generalmente eleva el nivel general de seguridad." }
      ],
      desventajas: [
        { titulo: "Burocracia", explicacion: "Los procesos de cumplimiento pueden añadir pasos y tiempo a las operaciones." },
        { titulo: "Costo", explicacion: "Implementar y auditar los controles requiere inversión en herramientas y personal." }
      ]
    },
    cuadroComparativo: {
      titulo: "Acción Ética vs. No Ética en Situaciones Comunes",
      columnas: ["Situación", "Acción No Ética", "Acción Ética y Profesional"],
      filas: [
        ["Acceso a datos de un compañero", "Curiosear en sus archivos 'solo por curiosidad'", "Acceder solo si hay una solicitud formal autorizada y con un propósito legítimo"],
        ["Descubrir un error propio que causó una caída", "Culpar al sistema o a un tercero para salvarse", "Admitir el error, documentarlo y trabajar en la solución y prevención"],
        ["Recibir un regalo costoso de un proveedor", "Aceptarlo en secreto", "Declararlo y seguir la política de regalos de la empresa (generalmente rechazarlo)"]
      ]
    },
    videos: [
      { titulo: "Ética profesional para ingenieros y técnicos de TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v8_1", duracion: "16:30" },
      { titulo: "GDPR y protección de datos explicados para equipos de soporte", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v8_2", duracion: "14:45" },
      { titulo: "Cómo manejar dilemas éticos en el trabajo diario", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v8_3", duracion: "12:20" },
      { titulo: "Introducción a ISO 27001 para no auditores", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v8_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-004-3ro-t3-9", modulo: "esp-004", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Innovación y Mejora Continua del Servicio (CSI Avanzado)",
    introduccion: "Un servicio de soporte que no mejora, se deteriora. La Mejora Continua del Servicio (CSI) no es un proyecto con fecha de fin, sino una mentalidad cultural que busca constantemente eliminar desperdicios, optimizar procesos y elevar la experiencia del usuario.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las organizaciones que institucionalizan la mejora continua (Kaizen) en sus equipos de TI reportan un 35% más de satisfacción del usuario y una reducción del 25% en los costos operativos en un plazo de 18 meses." },
    paraQueSirve: "• Aplicar marcos de mejora continua como el modelo de 7 pasos de ITIL o Kaizen\n• Utilizar datos y métricas para identificar áreas de oportunidad\n• Facilitar sesiones de brainstorming y diseño de soluciones (Design Thinking)\n• Gestionar el cambio organizacional para adoptar nuevas mejoras",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 El Modelo de Mejora Continua de ITIL", contenido: "<p>Un ciclo de 7 pasos para garantizar que las mejoras sean efectivas:</p><ol style='padding-left:1.5rem;'><li>¿Cuál es la visión? (Alineada con el negocio).</li><li>¿Dónde estamos ahora? (Línea base y métricas actuales).</li><li>¿A dónde queremos llegar? (Objetivos SMART: Específicos, Medibles, Alcanzables, Relevantes, Temporales).</li><li>¿Cómo llegamos allí? (Plan de acción).</li><li>¡Tomar acción! (Ejecución del plan).</li><li>¿Llegamos? (Medición de resultados y comparación con la línea base).</li><li>¿Cómo mantenemos el impulso? (Estandarización y nuevo ciclo).</li></ol>" },
        { titulo: "9.2 Herramientas de Identificación de Problemas", contenido: "<p>Cómo encontrar la raíz de un problema recurrente:</p><ul style='padding-left:1.5rem;'><li><strong>Diagrama de Ishikawa (Espina de Pescado):</strong> Para categorizar causas potenciales (Personas, Procesos, Tecnología, Entorno).</li><li><strong>Los 5 Porqués:</strong> Preguntar '¿por qué?' sucesivamente hasta llegar a la causa fundamental, no solo al síntoma.</li><li><strong>Análisis de Pareto (80/20):</strong> Identificar el 20% de las causas que generan el 80% de los incidentes, para priorizar el esfuerzo de mejora.</li></ul>" },
        { titulo: "9.3 Design Thinking en TI", contenido: "<p>Poner al usuario en el centro de la mejora:</p><ol style='padding-left:1.5rem;'><li><strong>Empatizar:</strong> Entender las frustraciones reales del usuario (no las que asumimos).</li><li><strong>Definir:</strong> Enmarcar el problema claramente desde la perspectiva del usuario.</li><li><strong>Idear:</strong> Lluvia de ideas sin juzgar para encontrar soluciones creativas.</li><li><strong>Prototipar:</strong> Crear una versión rápida y barata de la solución (ej. un nuevo formulario de ticket).</li><li><strong>Testear:</strong> Probar el prototipo con usuarios reales y recoger feedback para iterar.</li></ol>" },
        { titulo: "9.4 Gestión del Cambio en la Mejora", contenido: "<p>La mejor solución técnica falla si las personas no la adoptan:</p><ul style='padding-left:1.5rem;'><li><strong>Comunicación:</strong> Explicar el 'por qué' del cambio, no solo el 'qué'.</li><li><strong>Capacitación:</strong> Proporcionar las herramientas y el conocimiento necesarios para adaptarse.</li><li><strong>Resistencia:</strong> Anticipar la resistencia al cambio y abordarla con empatía, involucrando a los 'campeones' del cambio dentro del equipo.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Cíclico", explicacion: "La mejora nunca termina, es un bucle constante." },
      { titulo: "Basado en datos", explicacion: "Las decisiones se toman con métricas, no con corazonadas." },
      { titulo: "Centrado en el usuario", explicacion: "El objetivo final es mejorar su experiencia." },
      { titulo: "Colaborativo", explicacion: "Requiere la participación de todo el equipo, no solo de los líderes." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia creciente", explicacion: "Los procesos se vuelven más ágiles y menos costosos con el tiempo." },
        { titulo: "Moral del equipo", explicacion: "Los empleados se sienten valorados cuando sus ideas de mejora se implementan." },
        { titulo: "Adaptabilidad", explicacion: "La organización responde mejor a los cambios del mercado." }
      ],
      desventajas: [
        { titulo: "Fatiga de cambio", explicacion: "Demasiadas iniciativas de mejora simultáneas pueden agobiar al equipo." },
        { titulo: "Resultados a largo plazo", explicacion: "Algunas mejoras estructurales tardan en mostrar su ROI." }
      ]
    },
    cuadroComparativo: {
      titulo: "Mentalidad Tradicional vs. Mentalidad de Mejora Continua",
      columnas: ["Aspecto", "Enfoque Tradicional", "Enfoque de Mejora Continua (CSI)"],
      filas: [
        ["Respuesta a fallos", "Apagar el fuego y volver a la normalidad", "Investigar por qué ocurrió el fuego y cómo evitar que se repita"],
        ["Métrica de éxito", "Número de tickets cerrados", "Reducción de la demanda de tickets (prevención)"],
        ["Rol del técnico", "Ejecutor de tareas", "Pensador crítico que propone mejoras"],
        ["Cultura", "\"Siempre se ha hecho así\"", "\"¿Cómo podemos hacerlo mejor hoy?\""]
      ]
    },
    videos: [
      { titulo: "El modelo de mejora continua de ITIL 4 paso a paso", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v9_1", duracion: "16:30" },
      { titulo: "Aplicando los 5 Porqués y el Diagrama de Ishikawa en TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v9_2", duracion: "14:45" },
      { titulo: "Design Thinking para resolver problemas de soporte técnico", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v9_3", duracion: "18:20" },
      { titulo: "Cómo gestionar la resistencia al cambio en equipos de TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v9_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-004-3ro-t3-10", modulo: "esp-004", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Proyecto de Grado: Diseño e Implementación de un Centro de Servicios TI Integral",
    introduccion: "Este es el proyecto culminante del módulo. El estudiante deberá integrar todos los conocimientos adquiridos (técnicos, de procesos, de liderazgo y financieros) para diseñar, proponer y simular la operación de un Centro de Servicios TI (Service Desk) moderno y alineado con el negocio.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un portafolio de proyectos bien documentado es la herramienta más poderosa para un recién graduado. Demuestra a los empleadores que no solo tienes teoría, sino que puedes aplicar el conocimiento para resolver problemas reales de negocio." },
    paraQueSirve: "• Sintetizar todos los conocimientos del módulo en un proyecto práctico de gran envergadura\n• Desarrollar habilidades de presentación, justificación y defensa de proyectos\n• Crear un artefacto (portafolio) que sirva como evidencia de competencia para el mundo laboral\n• Experimentar el rol de coordinador o arquitecto de servicios de TI",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Definición del Alcance del Proyecto", contenido: "<p>El estudiante elegirá un escenario (real o simulado) y definirá:</p><ul style='padding-left:1.5rem;'><li><strong>Contexto del negocio:</strong> Tamaño de la empresa, número de empleados, industria y principales desafíos de TI.</li><li><strong>Objetivos del Service Desk:</strong> ¿Qué se quiere lograr? (ej. reducir el MTTR en un 20%, implementar autoservicio, migrar a un modelo híbrido).</li><li><strong>Alcance:</strong> Qué servicios se incluirán y, muy importante, qué queda fuera del alcance.</li></ul>" },
        { titulo: "10.2 Diseño de la Solución", contenido: "<p>El núcleo técnico y de procesos del proyecto:</p><ul style='padding-left:1.5rem;'><li><strong>Arquitectura de procesos:</strong> Flujos de trabajo para gestión de incidentes, solicitudes y cambios (diagramas BPMN).</li><li><strong>Herramientas:</strong> Propuesta de stack tecnológico (sistema de ticketing, KB, herramientas de monitoreo y automatización), con justificación de costos (TCO).</li><li><strong>Organización:</strong> Estructura del equipo, roles, responsabilidades y plan de capacitación.</li><li><strong>Seguridad y Cumplimiento:</strong> Controles integrados para garantizar la privacidad y el cumplimiento normativo.</li></ul>" },
        { titulo: "10.3 Plan de Implementación y Mejora", contenido: "<p>Cómo llevar la propuesta a la realidad:</p><ol style='padding-left:1.5rem;'><li><strong>Cronograma:</strong> Fases del proyecto con hitos claros (Gantt).</li><li><strong>Gestión de riesgos:</strong> Identificación de obstáculos potenciales y planes de mitigación.</li><li><strong>Plan de Mejora Continua:</strong> Cómo se medirán los KPIs y cómo se ajustará el servicio después de la implementación.</li></ol>" },
        { titulo: "10.4 Presentación y Defensa del Proyecto", contenido: "<p>El entregable final ante un panel evaluador:</p><ul style='padding-left:1.5rem;'><li><strong>Documento escrito:</strong> Profesional, bien estructurado, con diagramas y referencias.</li><li><strong>Presentación ejecutiva:</strong> 15-20 minutos resumiendo el problema, la solución, el ROI y los beneficios.</li><li><strong>Sesión de preguntas:</strong> Demostrar dominio del tema, capacidad de pensar bajo presión y justificar las decisiones de diseño.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Conecta todas las piezas del rompecabezas del soporte TI." },
      { titulo: "Práctico", explicacion: "Se basa en resolver un problema de negocio real o realista." },
      { titulo: "Profesional", explicacion: "Exige estándares de calidad, documentación y presentación de nivel laboral." },
      { titulo: "Evaluativo", explicacion: "Mide la madurez global del estudiante al finalizar el módulo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Portafolio", explicacion: "El resultado es un proyecto tangible que se puede mostrar en entrevistas de trabajo." },
        { titulo: "Confianza", explicacion: "Completa el proyecto, el estudiante se siente preparado para asumir roles de mayor responsabilidad." },
        { titulo: "Visión holística", explicacion: "Entiende cómo las decisiones técnicas impactan en las finanzas, la seguridad y las personas." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere gestionar múltiples variables simultáneamente." },
        { titulo: "Tiempo", explicacion: "Es un proyecto que demanda una dedicación sostenida y planificación personal." }
      ]
    },
    cuadroComparativo: {
      titulo: "Criterios de Evaluación del Proyecto de Grado",
      columnas: ["Criterio", "Peso", "Indicador de Excelencia"],
      filas: [
        ["Viabilidad y Diseño Técnico", "30%", "La solución es realista, escalable y utiliza las herramientas adecuadas justificadas con TCO"],
        ["Alineación con Procesos (ITIL)", "25%", "Los flujos de trabajo siguen las mejores prácticas y están claramente diagramados"],
        ["Enfoque en Seguridad y Mejora", "20%", "Incluye controles de seguridad proactivos y un plan de CSI con KPIs medibles"],
        ["Comunicación y Defensa", "25%", "Presentación clara, profesional, manejo impecable de las preguntas y justificación de decisiones"]
      ]
    },
    videos: [
      { titulo: "Cómo estructurar un proyecto de grado en TI", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v10_1", duracion: "20:30" },
      { titulo: "Diseño de un Service Desk moderno: Caso práctico", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v10_2", duracion: "24:45" },
      { titulo: "Cómo calcular y presentar el ROI de tu proyecto", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v10_3", duracion: "16:20" },
      { titulo: "Técnicas para una defensa de proyecto exitosa", url: "https://www.youtube.com/watch?v=esp004_3ro_t3_v10_4", duracion: "18:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-3ro-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];