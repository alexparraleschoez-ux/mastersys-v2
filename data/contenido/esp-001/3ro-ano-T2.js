/**
 * ESP-001: Sistemas Operativos y Aplicaciones
 * Nivel: 3ro BTI | Trimestre 2
 * 10 temas de Nube, DevOps, Alta Disponibilidad y Seguridad Empresarial
 */

export const temasEsp001_3ro_T2 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-001-3ro-t2-1", modulo: "esp-001", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Introducción a la Computación en la Nube (Cloud Computing)",
    introduccion: "La nube ha transformado la TI moderna. Ya no es necesario comprar servidores físicos costosos y mantenerlos en un cuarto frío; ahora podemos 'alquilar' potencia de cómputo, almacenamiento y bases de datos bajo demanda. Entender los modelos de servicio (IaaS, PaaS, SaaS) y despliegue es fundamental para cualquier profesional TI actual.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El término 'Cloud Computing' se popularizó alrededor de 2006 con el lanzamiento de Amazon Web Services (AWS). Hoy, más del 90% de las empresas del mundo usan algún servicio en la nube, y el mercado global supera los 500 mil millones de dólares anuales." },
    paraQueSirve: "• Comprender los fundamentos de la nube\n• Diferenciar entre IaaS, PaaS y SaaS\n• Entender los modelos de despliegue (Público, Privado, Híbrido)\n• Evaluar cuándo migrar cargas de trabajo a la nube\n• Prepararte para certificaciones como AWS Cloud Practitioner o Azure Fundamentals",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 ¿Qué es la Computación en la Nube?", contenido: "<p>Es la entrega de servicios informáticos (servidores, almacenamiento, bases de datos, redes, software, análisis) a través de Internet ('la nube') para ofrecer innovación más rápida, recursos flexibles y economías de escala.</p><p>En lugar de poseer la infraestructura, la alquilas a un proveedor y pagas solo por lo que usas (modelo pay-as-you-go).</p>" },
        { titulo: "1.2 Modelos de Servicio", contenido: "<p>La nube se ofrece en tres capas principales:</p><ul style='padding-left:1.5rem;'><li><strong>IaaS (Infraestructura como Servicio):</strong> Alquilas servidores virtuales, redes y almacenamiento. Tú gestionas el SO y las apps. Ej: AWS EC2, Azure VMs.</li><li><strong>PaaS (Plataforma como Servicio):</strong> Alquilas un entorno para desarrollar y desplegar apps sin preocuparte por el SO subyacente. Ej: Google App Engine, Heroku, Azure App Service.</li><li><strong>SaaS (Software como Servicio):</strong> Usas aplicaciones completas a través del navegador. El proveedor gestiona todo. Ej: Gmail, Microsoft 365, Salesforce, Dropbox.</li></ul>" },
        { titulo: "1.3 Modelos de Despliegue", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Nube Pública:</strong> Infraestructura propiedad de un proveedor (AWS, Azure) abierta al público. Alta escalabilidad, bajo costo inicial.</li><li><strong>Nube Privada:</strong> Infraestructura exclusiva para una sola organización. Puede estar on-premise o alojada. Mayor control y seguridad.</li><li><strong>Nube Híbrida:</strong> Combina nubes públicas y privadas, permitiendo mover datos y apps entre ellas. Ideal para empresas con regulaciones estrictas.</li><li><strong>Multi-nube:</strong> Uso de múltiples proveedores de nube pública simultáneamente para evitar dependencia (vendor lock-in).</li></ul>" },
        { titulo: "1.4 Ventajas de la Nube", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Agilidad:</strong> Desplegar recursos en minutos, no meses.</li><li><strong>Elasticidad:</strong> Escalar hacia arriba o abajo según la demanda.</li><li><strong>Ahorro de costos:</strong> Cambiar gasto de capital (CapEx) a gasto operativo (OpEx).</li><li><strong>Alcance global:</strong> Desplegar apps en múltiples regiones del mundo en minutos.</li><li><strong>Fiabilidad:</strong> Copias de seguridad y recuperación ante desastres más fáciles y económicas.</li></ul>" },
        { titulo: "1.5 Desventajas y Retos", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Dependencia de Internet:</strong> Sin conexión, no hay acceso a los recursos.</li><li><strong>Seguridad y Privacidad:</strong> Los datos están en servidores de terceros (aunque los grandes proveedores suelen ser más seguros que un servidor local mal administrado).</li><li><strong>Costos ocultos:</strong> Si no se monitorea el uso, la factura puede dispararse.</li><li><strong>Vendor Lock-in:</strong> Dificultad para migrar de un proveedor a otro.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Bajo demanda", explicacion: "Recursos disponibles cuando se necesitan." },
      { titulo: "Acceso amplio por red", explicacion: "Disponible desde cualquier dispositivo con internet." },
      { titulo: "Agrupación de recursos", explicacion: "Multi-tenancy, recursos compartidos eficientemente." },
      { titulo: "Rapidez y elasticidad", explicacion: "Escalado automático e instantáneo." },
      { titulo: "Servicio medido", explicacion: "Pago por uso, como la electricidad." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Reducción de costos", explicacion: "No se compra hardware físico." },
        { titulo: "Escalabilidad", explicacion: "Crece con la empresa." },
        { titulo: "Mantenimiento", explicacion: "El proveedor gestiona las actualizaciones del hardware." },
        { titulo: "Acceso remoto", explicacion: "Trabajo desde cualquier lugar." }
      ],
      desventajas: [
        { titulo: "Latencia", explicacion: "Depende de la conexión a internet." },
        { titulo: "Control limitado", explicacion: "No se tiene acceso físico al hardware." },
        { titulo: "Cumplimiento", explicacion: "Algunas regulaciones exigen datos en territorio específico." },
        { titulo: "Costos a largo plazo", explicacion: "Puede ser más caro que hardware propio si no se optimiza." }
      ]
    },
    cuadroComparativo: {
      titulo: "IaaS vs. PaaS vs. SaaS",
      columnas: ["Modelo", "Gestiona el proveedor", "Gestas tú", "Ejemplo"],
      filas: [
        ["On-Premise (Local)", "Nada", "Todo (Red, Servidores, SO, Apps)", "Tu propio servidor"],
        ["IaaS", "Red, Servidores, Virtualización", "SO, Datos, Apps", "AWS EC2, Azure VM"],
        ["PaaS", "Todo lo anterior + SO, Middleware", "Datos y Apps", "Google App Engine"],
        ["SaaS", "Todo", "Solo configuración de la app", "Gmail, Office 365"]
      ]
    },
    videos: [
      { titulo: "¿Qué es la Nube? Explicación para principiantes", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v1_1", duracion: "12:30" },
      { titulo: "IaaS, PaaS y SaaS explicados con ejemplos", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v1_2", duracion: "14:45" },
      { titulo: "Nube Pública vs. Privada vs. Híbrida", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v1_3", duracion: "11:20" },
      { titulo: "Ventajas y desventajas de migrar a la nube", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v1_4", duracion: "13:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-2-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-001-3ro-t2-2", modulo: "esp-001", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Proveedores de Servicios en la Nube: AWS, Azure y Google Cloud",
    introduccion: "El mercado de la nube está dominado por tres grandes jugadores: Amazon Web Services (AWS), Microsoft Azure y Google Cloud Platform (GCP). Juntos controlan más del 65% del mercado mundial. Conocer sus servicios principales, consolas y modelos de precios es esencial para cualquier arquitecto o administrador de sistemas moderno.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "AWS nació en 2006 porque Amazon necesitaba una infraestructura escalable para sus propias ventas. Al darse cuenta de que podían vender ese exceso de capacidad, crearon el mercado de la nube pública tal como lo conocemos hoy. Azure y GCP entraron después para competir." },
    paraQueSirve: "• Identificar los principales proveedores de nube y sus fortalezas\n• Navegar las consolas de administración de AWS, Azure y GCP\n• Comprender el modelo de precios 'Pay-as-you-go'\n• Elegir el proveedor adecuado según las necesidades de la empresa\n• Prepararte para certificaciones de nivel asociado",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Amazon Web Services (AWS)", contenido: "<p>El líder del mercado (aprox. 32% de cuota). Conocido por su madurez, vasta cantidad de servicios (más de 200) y ecosistema.</p><ul style='padding-left:1.5rem;'><li><strong>Servicios clave:</strong> EC2 (servidores virtuales), S3 (almacenamiento de objetos), RDS (bases de datos relacionales), Lambda (computación sin servidor).</li><li><strong>Fortalezas:</strong> Mayor madurez, mayor cuota de mercado, documentación extensa.</li><li><strong>Debilidad:</strong> Consola compleja, curva de aprendizaje empinada, facturación confusa.</li></ul>" },
        { titulo: "2.2 Microsoft Azure", contenido: "<p>El segundo lugar (aprox. 23% de cuota). Fuerte integración con el ecosistema Microsoft (Windows Server, Active Directory, Office 365).</p><ul style='padding-left:1.5rem;'><li><strong>Servicios clave:</strong> Azure Virtual Machines, Azure Blob Storage, Azure SQL Database, Azure Active Directory (Entra ID).</li><li><strong>Fortalezas:</strong> Integración híbrida perfecta con entornos Microsoft, soporte empresarial sólido.</li><li><strong>Debilidad:</strong> Menor variedad de servicios nativos de código abierto comparado con AWS/GCP.</li></ul>" },
        { titulo: "2.3 Google Cloud Platform (GCP)", contenido: "<p>El tercer lugar (aprox. 10% de cuota). Conocido por su excelencia en Big Data, Machine Learning, contenedores (Kubernetes nació en Google) y red global de fibra óptica.</p><ul style='padding-left:1.5rem;'><li><strong>Servicios clave:</strong> Compute Engine, Cloud Storage, BigQuery (análisis de datos), Google Kubernetes Engine (GKE).</li><li><strong>Fortalezas:</strong> Precios competitivos, descuentos por uso prolongado, líder en IA y datos.</li><li><strong>Debilidad:</strong> Menor cuota de mercado empresarial tradicional, menos servicios de legado.</li></ul>" },
        { titulo: "2.4 Comparativa de Servicios Principales", contenido: "<p>Los tres proveedores tienen servicios equivalentes:</p><ul style='padding-left:1.5rem;'><li><strong>Computación (VMs):</strong> EC2 (AWS) = Azure VMs = Compute Engine (GCP).</li><li><strong>Almacenamiento de objetos:</strong> S3 (AWS) = Azure Blob = Cloud Storage (GCP).</li><li><strong>Funciones sin servidor:</strong> Lambda (AWS) = Azure Functions = Cloud Functions (GCP).</li><li><strong>Contenedores:</strong> ECS/EKS (AWS) = Azure Container Instances/AKS = Cloud Run/GKE (GCP).</li></ul>" },
        { titulo: "2.5 Niveles Gratuitos (Free Tier)", contenido: "<p>Los tres proveedores ofrecen niveles gratuitos para que los estudiantes y desarrolladores aprendan:</p><ul style='padding-left:1.5rem;'><li><strong>AWS Free Tier:</strong> 12 meses gratis en servicios seleccionados (ej. 750 horas de EC2 t2.micro).</li><li><strong>Azure Free Account:</strong> 12 meses de servicios populares + $200 de crédito para los primeros 30 días.</li><li><strong>Google Cloud Free Tier:</strong> 12 meses + $300 de crédito por 90 días. Algunas ofertas 'Always Free' (siempre gratis) limitadas.</li></ul><p>⚠️ <strong>Advertencia:</strong> Configurar alertas de facturación para evitar cargos inesperados.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Global", explicacion: "Regiones y zonas de disponibilidad en todo el mundo." },
      { titulo: "Escalable", explicacion: "Recursos ilimitados bajo demanda." },
      { titulo: "Seguro", explicacion: "Certificaciones de cumplimiento de nivel empresarial." },
      { titulo: "Autoservicio", explicacion: "Provisionamiento mediante consola web o API." },
      { titulo: "Medible", explicacion: "Facturación detallada por segundo o minuto de uso." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Innovación", explicacion: "Nuevos servicios lanzados constantemente." },
        { titulo: "Confiabilidad", explicacion: "SLA (Acuerdos de Nivel de Servicio) del 99.9% o más." },
        { titulo: "Seguridad", explicacion: "Equipos de seguridad dedicados 24/7." },
        { titulo: "Ecosistema", explicacion: "Miles de partners y herramientas de terceros." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Cientos de servicios pueden abrumar." },
        { titulo: "Costos", explicacion: "Fácil gastar de más si no se monitoriza." },
        { titulo: "Soporte", explicacion: "El soporte premium es costoso." },
        { titulo: "Dependencia", explicacion: "Migrar entre proveedores es difícil." }
      ]
    },
    cuadroComparativo: {
      titulo: "Los Tres Grandes de la Nube",
      columnas: ["Característica", "AWS", "Azure", "GCP"],
      filas: [
        ["Cuota de mercado", "Líder (~32%)", "Segundo (~23%)", "Tercero (~10%)"],
        ["Fortaleza principal", "Madurez y variedad de servicios", "Integración con Microsoft", "Big Data, IA y Kubernetes"],
        ["Modelo de precios", "Por segundo/minuto", "Por minuto", "Por segundo, descuentos sostenidos"],
        ["Nivel gratuito", "12 meses + Always Free", "12 meses + $200 crédito", "12 meses + $300 crédito"],
        ["Ideal para", "Empresas de todos los tamaños", "Empresas con ecosistema Microsoft", "Startups, Data y ML"]
      ]
    },
    videos: [
      { titulo: "AWS vs Azure vs Google Cloud: ¿Cuál elegir?", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v2_1", duracion: "16:30" },
      { titulo: "Recorrido por la consola de AWS para principiantes", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v2_2", duracion: "18:45" },
      { titulo: "Servicios principales de Azure explicados", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v2_3", duracion: "14:20" },
      { titulo: "Cómo evitar cargos inesperados en la nube", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v2_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-2-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-001-3ro-t2-3", modulo: "esp-001", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Infraestructura como Código (IaC): Ansible y Terraform",
    introduccion: "Configurar servidores manualmente es lento, propenso a errores y difícil de reproducir. La Infraestructura como Código (IaC) permite gestionar y aprovisionar infraestructura mediante archivos de configuración legibles por máquinas, en lugar de procesos manuales. Esto es la base de la automatización moderna y DevOps.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Antes de IaC, configurar un nuevo servidor podía tomar días o semanas. Con herramientas como Ansible o Terraform, puedes desplegar 100 servidores idénticos, configurados y listos para producción en menos de 10 minutos, con la garantía de que todos son exactamente iguales." },
    paraQueSirve: "• Entender el concepto de Infraestructura como Código\n• Diferenciar entre herramientas de configuración (Ansible) y aprovisionamiento (Terraform)\n• Automatizar la configuración de servidores\n• Eliminar la 'deriva de configuración' (configuration drift)\n• Prepararte para roles de DevOps y SRE",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 ¿Qué es IaC?", contenido: "<p>Es la gestión y aprovisionamiento de infraestructura a través de código (archivos de configuración), en lugar de procesos manuales.</p><ul style='padding-left:1.5rem;'><li><strong>Beneficios:</strong> Velocidad, consistencia, versionamiento (Git), reducción de errores humanos.</li><li><strong>Tipos:</strong> Enfoque declarativo (describes el estado final deseado, ej. Terraform) vs. imperativo (describes los pasos para llegar allí, ej. scripts Bash).</li></ul>" },
        { titulo: "3.2 Ansible: Automatización y Configuración", contenido: "<p>Herramienta open-source de Red Hat para automatización TI.</p><ul style='padding-left:1.5rem;'><li><strong>Sin agente (Agentless):</strong> No requiere instalar software en los servidores gestionados. Usa SSH (Linux) o WinRM (Windows).</li><li><strong>Playbooks:</strong> Archivos YAML que describen las tareas a ejecutar (ej. 'instalar Apache', 'copiar archivo de configuración', 'reiniciar servicio').</li><li><strong>Inventario:</strong> Archivo que lista los servidores a gestionar, agrupados por roles.</li><li><strong>Módulos:</strong> Pequeños programas que Ansible envía a los servidores para ejecutar tareas específicas.</li></ul>" },
        { titulo: "3.3 Terraform: Aprovisionamiento de Infraestructura", contenido: "<p>Herramienta de HashiCorp para construir, cambiar y versionar infraestructura de forma segura y eficiente.</p><ul style='padding-left:1.5rem;'><li><strong>Declarativo:</strong> Escribes el estado final deseado en archivos HCL (HashiCorp Configuration Language).</li><li><strong>Multi-nube:</strong> Puede gestionar recursos en AWS, Azure, GCP, VMware, etc., simultáneamente.</li><li><strong>State File:</strong> Archivo que guarda el estado actual de la infraestructura para saber qué cambiar.</li><li><strong>Flujo de trabajo:</strong> <code>terraform init</code> (inicializar), <code>terraform plan</code> (previsualizar cambios), <code>terraform apply</code> (aplicar cambios).</li></ul>" },
        { titulo: "3.4 Ansible vs. Terraform", contenido: "<p>Aunque a veces se superponen, tienen propósitos distintos:</p><ul style='padding-left:1.5rem;'><li><strong>Terraform:</strong> Se usa para <em>crear</em> la infraestructura (servidores, redes, bases de datos). Es el 'constructor'.</li><li><strong>Ansible:</strong> Se usa para <em>configurar</em> la infraestructura una vez creada (instalar software, aplicar parches). Es el 'configurador'.</li></ul><p>En la práctica, se usan juntos: Terraform crea los servidores y Ansible los configura.</p>" },
        { titulo: "3.5 Versionamiento con Git", contenido: "<p>El código de IaC se almacena en repositorios Git (GitHub, GitLab). Esto permite:</p><ul style='padding-left:1.5rem;'><li><strong>Historial:</strong> Saber quién cambió qué y cuándo.</li><li><strong>Rollback:</strong> Volver a una versión anterior de la infraestructura.</li><li><strong>Colaboración:</strong> Múltiples ingenieros trabajando en la misma infraestructura.</li><li><strong>CI/CD:</strong> Desplegar cambios de infraestructura automáticamente mediante pipelines.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Automatizable", explicacion: "Elimina tareas manuales repetitivas." },
      { titulo: "Reproducible", explicacion: "Mismo código = misma infraestructura." },
      { titulo: "Versionable", explicacion: "Se gestiona con Git como el software." },
      { titulo: "Idempotente", explicacion: "Ejecutar el código múltiples veces produce el mismo resultado." },
      { titulo: "Auditable", explicacion: "Cada cambio queda registrado en el repositorio." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Velocidad", explicacion: "Despliegue de infraestructura en minutos." },
        { titulo: "Consistencia", explicacion: "Elimina el 'funciona en mi máquina'." },
        { titulo: "Costo", explicacion: "Facilita destruir recursos cuando no se usan." },
        { titulo: "Seguridad", explicacion: "Políticas de seguridad aplicadas consistentemente." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Requiere aprender nuevos lenguajes y herramientas." },
        { titulo: "Complejidad inicial", explicacion: "Configurar el entorno de IaC toma tiempo." },
        { titulo: "Gestión de secretos", explicacion: "Las contraseñas en el código deben manejarse con cuidado (Vault)." },
        { titulo: "Dependencia del proveedor", explicacion: "Algunos módulos son específicos de un proveedor." }
      ]
    },
    cuadroComparativo: {
      titulo: "Configuración Manual vs. IaC",
      columnas: ["Aspecto", "Manual (ClickOps)", "Infraestructura como Código"],
      filas: [
        ["Velocidad", "Lenta (horas/días)", "Rápida (minutos)"],
        ["Consistencia", "Baja (error humano)", "Alta (idempotente)"],
        ["Documentación", "A menudo inexistente o desactualizada", "El código ES la documentación"],
        ["Versionamiento", "Difícil o imposible", "Nativo con Git"],
        ["Escalabilidad", "Difícil", "Trivial"],
        ["Recuperación", "Lenta (reconstruir manualmente)", "Rápida (re-ejecutar código)"]
      ]
    },
    videos: [
      { titulo: "¿Qué es Infraestructura como Código (IaC)?", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v3_1", duracion: "14:30" },
      { titulo: "Ansible para principiantes: tu primer Playbook", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v3_2", duracion: "18:45" },
      { titulo: "Terraform explicado: crea infraestructura en AWS", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v3_3", duracion: "20:20" },
      { titulo: "Ansible vs. Terraform: ¿Cuándo usar cada uno?", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v3_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-2-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-001-3ro-t2-4", modulo: "esp-001", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Alta Disponibilidad (HA) y Balanceo de Carga",
    introduccion: "En entornos empresariales, el tiempo de inactividad (downtime) cuesta dinero y reputación. La Alta Disponibilidad (HA) asegura que los servicios estén operativos el 99.99% del tiempo, mientras que el Balanceo de Carga distribuye el tráfico entre múltiples servidores para evitar la saturación de uno solo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El concepto de 'nines' (nueves) mide la disponibilidad. 99% (dos nueves) permite 3.65 días de inactividad al año. 99.99% (cuatro nueves) solo permite 52 minutos. 99.999% (cinco nueves) permite solo 5 minutos al año. Lograr cinco nueves es extremadamente costoso y complejo." },
    paraQueSirve: "• Diseñar arquitecturas tolerantes a fallos\n• Configurar balanceadores de carga (Nginx, HAProxy)\n• Entender conceptos de clústeres y failover\n• Calcular la disponibilidad de un sistema\n• Prepararte para roles de administrador de sistemas senior",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Conceptos de Alta Disponibilidad", contenido: "<p>La HA se logra eliminando los 'puntos únicos de fallo' (SPOF):</p><ul style='padding-left:1.5rem;'><li><strong>Redundancia:</strong> Tener componentes duplicados (discos en RAID, múltiples servidores, múltiples rutas de red).</li><li><strong>Failover:</strong> Cambio automático a un componente redundante cuando el principal falla.</li><li><strong>Clúster:</strong> Grupo de servidores que trabajan juntos para proporcionar un servicio único.</li><li><strong>SLA (Service Level Agreement):</strong> Contrato que define el nivel de disponibilidad garantizado.</li></ul>" },
        { titulo: "4.2 Balanceo de Carga", contenido: "<p>Un balanceador de carga distribuye el tráfico de red entre múltiples servidores:</p><ul style='padding-left:1.5rem;'><li><strong>Beneficios:</strong> Mejora el rendimiento, aumenta la disponibilidad, facilita el escalado horizontal.</li><li><strong>Algoritmos comunes:</strong> Round Robin (rotativo), Least Connections (al servidor con menos conexiones activas), IP Hash (basado en la IP del cliente para persistencia de sesión).</li><li><strong>Health Checks:</strong> El balanceador verifica periódicamente si los servidores backend están sanos. Si uno falla, deja de enviarle tráfico.</li></ul>" },
        { titulo: "4.3 Balanceadores de Carga Populares", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Nginx:</strong> Muy popular, alto rendimiento, también sirve como servidor web y proxy inverso.</li><li><strong>HAProxy:</strong> Especializado en balanceo de carga TCP/HTTP, muy robusto y flexible.</li><li><strong>Balanceadores de Nube:</strong> AWS ALB/NLB, Azure Load Balancer, GCP Cloud Load Balancing. Gestionados por el proveedor.</li><li><strong>Hardware:</strong> F5 BIG-IP, Citrix ADC. Soluciones físicas costosas para empresas muy grandes.</li></ul>" },
        { titulo: "4.4 Arquitecturas de Alta Disponibilidad", contenido: "<p>Ejemplos comunes:</p><ul style='padding-left:1.5rem;'><li><strong>Active-Passive:</strong> Un servidor activo maneja el tráfico; el pasivo está en espera (standby) y toma el control si el activo falla. Más simple, pero desperdicia recursos.</li><li><strong>Active-Active:</strong> Todos los servidores manejan tráfico simultáneamente. Si uno falla, los demás absorben la carga. Más eficiente, pero más complejo de configurar.</li><li><strong>Multi-región:</strong> Servicios desplegados en diferentes regiones geográficas para sobrevivir a fallos de un centro de datos completo.</li></ul>" },
        { titulo: "4.5 Bases de Datos en Alta Disponibilidad", contenido: "<p>Las bases de datos son críticas y requieren estrategias específicas:</p><ul style='padding-left:1.5rem;'><li><strong>Réplica Maestro-Esclavo:</strong> El maestro acepta escrituras; los esclavos replican los datos y aceptan lecturas.</li><li><strong>Clúster Multi-Maestro:</strong> Múltiples nodos aceptan escrituras. Más complejo pero mayor disponibilidad.</li><li><strong>Backups automáticos:</strong> Combinados con replicación para recuperación ante desastres.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Tolerante a fallos", explicacion: "Sigue funcionando aunque componentes fallen." },
      { titulo: "Escalable", explicacion: "Se pueden añadir más nodos fácilmente." },
      { titulo: "Transparente", explicacion: "El usuario no nota los fallos ni el balanceo." },
      { titulo: "Automático", explicacion: "El failover y balanceo ocurren sin intervención." },
      { titulo: "Monitoreable", explicacion: "Health checks constantes." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Disponibilidad", explicacion: "Servicio casi ininterrumpido." },
        { titulo: "Rendimiento", explicacion: "Distribución de carga mejora la respuesta." },
        { titulo: "Mantenimiento", explicacion: "Se puede actualizar un nodo sin caídas." },
        { titulo: "Escalabilidad", explicacion: "Crecimiento horizontal sencillo." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Requiere el doble (o más) de infraestructura." },
        { titulo: "Complejidad", explicacion: "Diseño y mantenimiento más difíciles." },
        { titulo: "Consistencia de datos", explicacion: "Sincronizar bases de datos en tiempo real es complejo." },
        { titulo: "Latencia", explicacion: "El balanceador añade un pequeño overhead." }
      ]
    },
    cuadroComparativo: {
      titulo: "Active-Passive vs. Active-Active",
      columnas: ["Característica", "Active-Passive", "Active-Active"],
      filas: [
        ["Uso de recursos", "Pasivo desperdicia recursos", "Todos los nodos trabajan"],
        ["Complejidad", "Más simple de configurar", "Más complejo (sincronización)"],
        ["Failover", "Tiempo de conmutación perceptible", "Conmutación instantánea o casi"],
        ["Costo", "Menor (1 nodo activo)", "Mayor (todos activos)"],
        ["Uso típico", "Bases de datos, servicios críticos", "Servidores web, aplicaciones sin estado"]
      ]
    },
    videos: [
      { titulo: "Alta Disponibilidad explicada con ejemplos", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v4_1", duracion: "15:30" },
      { titulo: "Configurar Nginx como Balanceador de Carga", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v4_2", duracion: "18:45" },
      { titulo: "HAProxy: Balanceo de carga avanzado", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v4_3", duracion: "16:20" },
      { titulo: "Arquitecturas Active-Active vs Active-Passive", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v4_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-2-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-001-3ro-t2-5", modulo: "esp-001", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Recuperación ante Desastres (DR) y Plan de Continuidad",
    introduccion: "La Alta Disponibilidad previene fallos, pero no protege contra desastres mayores (incendios, inundaciones, ciberataques masivos). El Plan de Recuperación ante Desastres (DRP) y el Plan de Continuidad de Negocio (BCP) aseguran que la empresa pueda sobrevivir y recuperarse tras un evento catastrófico.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 40% de las empresas que sufren un desastre sin un plan de recuperación cierran inmediatamente, y otro 25% cierra dentro de un año. Tener un DRP probado no es un lujo, es una necesidad de supervivencia empresarial." },
    paraQueSirve: "• Diseñar estrategias de recuperación ante desastres\n• Definir RTO y RPO a nivel empresarial\n• Implementar sitios de respaldo (Hot, Warm, Cold)\n• Crear y probar un Plan de Continuidad de Negocio\n• Prepararte para roles de gestión de TI y seguridad",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Diferencia entre DRP y BCP", contenido: "<p>Aunque relacionados, son distintos:</p><ul style='padding-left:1.5rem;'><li><strong>BCP (Business Continuity Plan):</strong> Plan amplio para mantener las operaciones del negocio funcionando durante y después de un desastre. Incluye TI, pero también recursos humanos, comunicaciones, operaciones físicas.</li><li><strong>DRP (Disaster Recovery Plan):</strong> Subconjunto del BCP enfocado específicamente en recuperar la infraestructura TI (servidores, datos, redes) tras un desastre.</li></ul>" },
        { titulo: "5.2 RTO y RPO avanzados", contenido: "<p>Conceptos críticos para diseñar la estrategia:</p><ul style='padding-left:1.5rem;'><li><strong>RTO (Recovery Time Objective):</strong> Tiempo máximo aceptable de inactividad. ¿Cuánto tiempo puede estar el negocio caído antes de sufrir daños irreparables?</li><li><strong>RPO (Recovery Point Objective):</strong> Cantidad máxima de pérdida de datos aceptable. ¿Cuántos datos podemos permitirnos perder? (Define la frecuencia de los backups).</li></ul><p>Menor RTO/RPO = Mayor costo. Hay que balancear según la criticidad del servicio.</p>" },
        { titulo: "5.3 Sitios de Respaldo (Backup Sites)", contenido: "<p>Estrategias de ubicación para la recuperación:</p><ul style='padding-left:1.5rem;'><li><strong>Sitio Caliente (Hot Site):</strong> Infraestructura completa duplicada, sincronizada en tiempo real. RTO/RPO casi cero. Muy costoso.</li><li><strong>Sitio Tibio (Warm Site):</strong> Infraestructura parcial, con backups recientes. Requiere horas para activarse completamente. Costo y RTO/RPO moderados.</li><li><strong>Sitio Frío (Cold Site):</strong> Solo espacio físico y servicios básicos (electricidad, red). Requiere días para reconstruir. Barato, pero RTO/RPO muy altos.</li></ul>" },
        { titulo: "5.4 Estrategias de Backup en la Nube", contenido: "<p>La nube facilita el DR:</p><ul style='padding-left:1.5rem;'><li><strong>Backup a la nube:</strong> Copias de datos en almacenamiento cloud (S3, Azure Blob). Barato y escalable.</li><li><strong>Pilot Light:</strong> Mantener una versión mínima de la infraestructura en la nube, lista para escalar rápidamente en caso de desastre.</li><li><strong>Multi-región activa:</strong> La aplicación corre en múltiples regiones de la nube simultáneamente. Si una región cae, el tráfico se redirige a la otra.</li></ul>" },
        { titulo: "5.5 Pruebas y Mantenimiento del Plan", contenido: "<p>Un plan no probado es inútil:</p><ul style='padding-left:1.5rem;'><li><strong>Pruebas de escritorio:</strong> Revisión teórica del plan con el equipo.</li><li><strong>Simulacros:</strong> Ejercicio práctico de recuperación (ej. apagar el servidor principal y activar el respaldo).</li><li><strong>Actualización:</strong> El plan debe revisarse al menos anualmente o cuando haya cambios significativos en la infraestructura.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Crítico", explicacion: "Esencial para la supervivencia del negocio." },
      { titulo: "Planificado", explicacion: "Requiere diseño y documentación detallada." },
      { titulo: "Probado", explicacion: "Debe validarse regularmente con simulacros." },
      { titulo: "Costoso", explicacion: "La redundancia tiene un precio." },
      { titulo: "Dinámico", explicacion: "Debe actualizarse con los cambios de la empresa." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Supervivencia", explicacion: "Permite a la empresa recuperarse de desastres." },
        { titulo: "Confianza", explicacion: "Clientes y socios confían en empresas preparadas." },
        { titulo: "Cumplimiento", explicacion: "Requisito legal en muchas industrias (banca, salud)." },
        { titulo: "Minimiza pérdidas", explicacion: "Reduce el tiempo de inactividad y pérdida de datos." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Sitios calientes y backups frecuentes son caros." },
        { titulo: "Complejidad", explicacion: "Diseñar y mantener el plan requiere expertise." },
        { titulo: "Falsos positivos", explicacion: "Pruebas mal ejecutadas pueden causar interrupciones." },
        { titulo: "Obsolescencia", explicacion: "El plan debe actualizarse constantemente." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de Sitios de Respaldo",
      columnas: ["Característica", "Hot Site", "Warm Site", "Cold Site"],
      filas: [
        ["Infraestructura", "Completa y sincronizada", "Parcial, con backups", "Solo espacio y servicios básicos"],
        ["Tiempo de activación", "Minutos a horas", "Horas a días", "Días a semanas"],
        ["Costo", "Muy alto", "Moderado", "Bajo"],
        ["RTO/RPO", "Muy bajos", "Moderados", "Altos"],
        ["Uso típico", "Servicios críticos (banca, salud)", "Servicios importantes", "Servicios no críticos"]
      ]
    },
    videos: [
      { titulo: "Plan de Recuperación ante Desastres (DRP) explicado", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v5_1", duracion: "16:30" },
      { titulo: "RTO y RPO: cómo calcularlos para tu empresa", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v5_2", duracion: "14:45" },
      { titulo: "Hot, Warm y Cold Sites: diferencias y usos", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v5_3", duracion: "12:20" },
      { titulo: "Cómo hacer un simulacro de recuperación", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v5_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-2-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-001-3ro-t2-6", modulo: "esp-001", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Seguridad Avanzada: SIEM y Gestión Centralizada de Logs",
    introduccion: "En empresas grandes, los logs de seguridad se generan por millones cada día. Analizarlos manualmente es imposible. Los sistemas SIEM (Security Information and Event Management) recopilan, normalizan y analizan logs de toda la infraestructura para detectar amenazas en tiempo real y cumplir con normativas de seguridad.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un SIEM moderno puede analizar más de 10,000 eventos por segundo (EPS). Utiliza inteligencia artificial y machine learning para detectar anomalías que un analista humano podría pasar por alto, como un usuario accediendo a datos sensibles a las 3 AM desde un país extranjero." },
    paraQueSirve: "• Comprender la arquitectura y función de un SIEM\n• Centralizar logs de múltiples fuentes (servidores, firewalls, apps)\n• Detectar amenazas y anomalías de seguridad\n• Cumplir con normativas de auditoría (ISO 27001, GDPR)\n• Prepararte para roles de Analista SOC (Security Operations Center)",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 ¿Qué es un SIEM?", contenido: "<p><strong>SIEM</strong> (Security Information and Event Management) es una solución que combina:</p><ul style='padding-left:1.5rem;'><li><strong>SIM (Security Information Management):</strong> Recopilación y análisis de logs a largo plazo para cumplimiento y reportes.</li><li><strong>SEM (Security Event Management):</strong> Monitoreo en tiempo real, alertas y respuesta a incidentes.</li></ul><p>Funciones clave: Agregación, Normalización, Correlación, Alertas y Dashboards.</p>" },
        { titulo: "6.2 Fuentes de datos para un SIEM", contenido: "<p>Un SIEM se alimenta de múltiples fuentes:</p><ul style='padding-left:1.5rem;'><li><strong>Servidores:</strong> Logs de Windows (Event Viewer), Linux (syslog, auditd).</li><li><strong>Red:</strong> Firewalls (Fortinet, Palo Alto), routers, switches.</li><li><strong>Aplicaciones:</strong> Bases de datos, servidores web, aplicaciones personalizadas.</li><li><strong>Seguridad:</strong> Antivirus, EDR (Endpoint Detection and Response), sistemas de prevención de intrusos (IPS).</li><li><strong>Nube:</strong> Logs de AWS CloudTrail, Azure Activity Log, etc.</li></ul>" },
        { titulo: "6.3 Correlación de Eventos", contenido: "<p>El poder real de un SIEM está en la correlación:</p><ul style='padding-left:1.5rem;'><li><strong>Ejemplo:</strong> Un firewall bloquea una IP (evento 1). Minutos después, un servidor web reporta un intento de inyección SQL desde la misma IP (evento 2). El SIEM correlaciona ambos eventos y genera una alerta de 'Ataque coordinado en progreso'.</li><li><strong>Reglas de correlación:</strong> Se configuran para detectar patrones específicos de ataque (fuerza bruta, movimiento lateral, exfiltración de datos).</li></ul>" },
        { titulo: "6.4 Wazuh: SIEM Open Source", contenido: "<p><strong>Wazuh</strong> es una de las plataformas SIEM de código abierto más populares:</p><ul style='padding-left:1.5rem;'><li><strong>Origen:</strong> Fork de OSSEC, ahora una plataforma completa.</li><li><strong>Características:</strong> Análisis de logs, detección de intrusiones, integridad de archivos, cumplimiento (PCI DSS, GDPR), respuesta activa.</li><li><strong>Arquitectura:</strong> Agentes instalados en los endpoints que envían datos al servidor Wazuh (manager).</li><li><strong>Integración:</strong> Se integra con Elastic Stack (ELK) o OpenSearch para visualización.</li></ul>" },
        { titulo: "6.5 ELK Stack (Elasticsearch, Logstash, Kibana)", contenido: "<p>La base tecnológica de muchos SIEM modernos:</p><ul style='padding-left:1.5rem;'><li><strong>Elasticsearch:</strong> Motor de búsqueda y análisis. Almacena los logs indexados.</li><li><strong>Logstash:</strong> Pipeline de procesamiento de datos. Recibe, transforma y envía logs a Elasticsearch.</li><li><strong>Kibana:</strong> Interfaz de visualización. Dashboards, gráficos y búsqueda de logs.</li><li><strong>Beats:</strong> Agentes ligeros que envían datos desde los endpoints a Logstash o Elasticsearch.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Centralizado", explicacion: "Todos los logs en un solo lugar." },
      { titulo: "Tiempo real", explicacion: "Detección y alertas instantáneas." },
      { titulo: "Correlación", explicacion: "Conecta eventos aparentemente no relacionados." },
      { titulo: "Cumplimiento", explicacion: "Reportes para auditorías." },
      { titulo: "Escalable", explicacion: "Maneja millones de eventos por segundo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Visibilidad", explicacion: "Vista completa de la seguridad de la infraestructura." },
        { titulo: "Detección temprana", explicacion: "Identifica amenazas antes de que causen daño." },
        { titulo: "Investigación", explicacion: "Forense digital y análisis de incidentes." },
        { titulo: "Automatización", explicacion: "Respuesta automática a amenazas conocidas." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Licencias y almacenamiento de logs son caros." },
        { titulo: "Complejidad", explicacion: "Configurar y mantener un SIEM requiere expertos." },
        { titulo: "Falsos positivos", explicacion: "Puede generar muchas alertas irrelevantes." },
        { titulo: "Rendimiento", explicacion: "Procesar millones de logs consume muchos recursos." }
      ]
    },
    cuadroComparativo: {
      titulo: "SIEM Comerciales vs. Open Source",
      columnas: ["Característica", "Comercial (Splunk, QRadar)", "Open Source (Wazuh, ELK)"],
      filas: [
        ["Costo", "Alto (licencias por volumen de datos)", "Bajo (solo infraestructura)"],
        ["Soporte", "24/7 del proveedor", "Comunidad o soporte de terceros"],
        ["Facilidad de uso", "Alta (interfaces pulidas)", "Media (requiere configuración)"],
        ["Personalización", "Limitada por el proveedor", "Total (código abierto)"],
        ["Integraciones", "Nativas con muchos productos", "Requieren desarrollo personalizado"],
        ["Uso típico", "Grandes empresas con presupuesto", "PYMES, startups, equipos técnicos"]
      ]
    },
    videos: [
      { titulo: "¿Qué es un SIEM y por qué es importante?", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v6_1", duracion: "15:30" },
      { titulo: "Wazuh: SIEM Open Source paso a paso", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v6_2", duracion: "22:45" },
      { titulo: "ELK Stack: Elasticsearch, Logstash, Kibana", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v6_3", duracion: "18:20" },
      { titulo: "Correlación de eventos y detección de amenazas", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v6_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-2-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-001-3ro-t2-7", modulo: "esp-001", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Contenedores Avanzados: Profundizando en Kubernetes",
    introduccion: "Si Docker es el motor que ejecuta los contenedores, Kubernetes es el sistema operativo que los gestiona a gran escala. En este tema profundizaremos en los objetos principales de Kubernetes y cómo orquestar aplicaciones complejas en producción con alta disponibilidad y escalabilidad automática.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Kubernetes puede gestionar clústeres con miles de nodos y decenas de miles de contenedores. Google, que inventó Kubernetes, ejecuta más de 2 mil millones de contenedores por semana en su infraestructura interna usando esta tecnología." },
    paraQueSirve: "• Dominar los objetos fundamentales de Kubernetes\n• Desplegar aplicaciones escalables y tolerantes a fallos\n• Gestionar el tráfico y la exposición de servicios\n• Automatizar el escalado de aplicaciones\n• Prepararte para roles de DevOps y SRE",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 Repaso: Arquitectura de Kubernetes", contenido: "<p>Recordemos los componentes clave:</p><ul style='padding-left:1.5rem;'><li><strong>Control Plane:</strong> API Server, etcd (base de datos del clúster), Scheduler, Controller Manager.</li><li><strong>Worker Nodes:</strong> Kubelet (agente), Kube-proxy (red), Container Runtime (Docker/containerd).</li><li><strong>Pod:</strong> Unidad mínima desplegable. Contiene uno o más contenedores que comparten red y almacenamiento.</li></ul>" },
        { titulo: "7.2 Deployments: Gestión de Réplicas", contenido: "<p>Un Deployment gestiona un conjunto de réplicas de un Pod:</p><ul style='padding-left:1.5rem;'><li><strong>Declarativo:</strong> Defines 'quiero 3 copias de mi app web'. Kubernetes se asegura de que siempre haya 3 corriendo.</li><li><strong>Rolling Updates:</strong> Actualiza la aplicación sin downtime, reemplazando Pods antiguos por nuevos gradualmente.</li><li><strong>Rollback:</strong> Si una actualización falla, puedes revertir a la versión anterior instantáneamente.</li><li><strong>Comando:</strong> <code>kubectl apply -f deployment.yaml</code></li></ul>" },
        { titulo: "7.3 Services: Exposición de Aplicaciones", contenido: "<p>Los Pods son efímeros (su IP cambia si se reinician). Un Service proporciona una IP y nombre DNS estables:</p><ul style='padding-left:1.5rem;'><li><strong>ClusterIP:</strong> Expone el servicio dentro del clúster (predeterminado).</li><li><strong>NodePort:</strong> Expone el servicio en un puerto estático de cada nodo (para acceso externo básico).</li><li><strong>LoadBalancer:</strong> Expone el servicio externamente usando un balanceador de carga del proveedor de nube.</li><li><strong>Ingress:</strong> Gestiona acceso HTTP/HTTPS externo con enrutamiento basado en nombres de dominio.</li></ul>" },
        { titulo: "7.4 ConfigMaps y Secrets", contenido: "<p>Gestión de configuración y datos sensibles:</p><ul style='padding-left:1.5rem;'><li><strong>ConfigMap:</strong> Almacena datos no confidenciales (variables de entorno, archivos de configuración) separados del código de la app.</li><li><strong>Secret:</strong> Almacena datos confidenciales (contraseñas, tokens, claves SSH) codificados en base64 (aunque no cifrados por defecto, se recomienda usar soluciones como Vault).</li><li><strong>Uso:</strong> Se inyectan en los Pods como variables de entorno o volúmenes.</li></ul>" },
        { titulo: "7.5 Autoescalado (HPA)", contenido: "<p><strong>Horizontal Pod Autoscaler (HPA):</strong> Ajusta automáticamente el número de réplicas de un Deployment basado en métricas observadas (ej. uso de CPU).</p><ul style='padding-left:1.5rem;'><li><strong>Ejemplo:</strong> 'Si el uso de CPU promedio supera el 70%, añade más Pods. Si baja del 30%, reduce Pods'.</li><li><strong>Beneficio:</strong> Optimiza recursos y maneja picos de tráfico automáticamente.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Declarativo", explicacion: "Defines el estado deseado, K8s lo hace realidad." },
      { titulo: "Auto-reparable", explicacion: "Reinicia o reemplaza contenedores fallidos." },
      { titulo: "Escalable", explicacion: "Ajusta recursos según la demanda." },
      { titulo: "Portable", explicacion: "Funciona en cualquier infraestructura." },
      { titulo: "Extensible", explicacion: "Ecosistema masivo de herramientas y operadores." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Alta disponibilidad", explicacion: "Distribución de carga y failover automático." },
        { titulo: "Escalabilidad", explicacion: "Crece y se encoge según necesidad." },
        { titulo: "Eficiencia", explicacion: "Mejor uso de recursos del hardware." },
        { titulo: "Velocidad", explicacion: "Despliegues y rollbacks instantáneos." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Curva de aprendizaje muy empinada." },
        { titulo: "Recursos", explicacion: "El clúster consume recursos para mantenerse." },
        { titulo: "Networking", explicacion: "La red en K8s es compleja de configurar." },
        { titulo: "Almacenamiento", explicacion: "Gestión de volúmenes persistentes no trivial." }
      ]
    },
    cuadroComparativo: {
      titulo: "Objetos Principales de Kubernetes",
      columnas: ["Objeto", "Propósito", "Ejemplo de uso"],
      filas: [
        ["Pod", "Ejecutar contenedores", "Una instancia de tu app web"],
        ["Deployment", "Gestionar réplicas de Pods", "Mantener 3 copias de la app web"],
        ["Service", "Exponer Pods con IP estable", "Acceder a la app web desde otros servicios"],
        ["Ingress", "Enrutamiento HTTP/HTTPS externo", "app.empresa.com -> Service de la app"],
        ["ConfigMap", "Configuración no sensible", "Variables de entorno, archivos de config"],
        ["Secret", "Datos sensibles", "Contraseñas de bases de datos, API keys"]
      ]
    },
    videos: [
      { titulo: "Kubernetes para principiantes: Deployments y Services", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v7_1", duracion: "20:30" },
      { titulo: "ConfigMaps y Secrets en Kubernetes", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v7_2", duracion: "14:45" },
      { titulo: "Autoescalado con HPA en Kubernetes", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v7_3", duracion: "16:20" },
      { titulo: "Ingress: Enrutamiento de tráfico en K8s", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v7_4", duracion: "18:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-2-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-001-3ro-t2-8", modulo: "esp-001", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "DevOps y Cultura CI/CD: Integración y Entrega Continua",
    introduccion: "DevOps no es una herramienta, es una cultura que une Desarrollo (Dev) y Operaciones (Ops) para entregar software de forma rápida, frecuente y confiable. Las prácticas de CI/CD (Integración Continua y Entrega Continua) son el corazón de DevOps, automatizando el proceso desde que un desarrollador escribe código hasta que llega a producción.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las empresas que adoptan prácticas DevOps de alto rendimiento despliegan código 973 veces más frecuentemente que las de bajo rendimiento, con un tiempo de entrega 6570 veces más rápido y una tasa de fallo 7 veces menor (Informe State of DevOps de Google/DORA)." },
    paraQueSirve: "• Entender la cultura y principios de DevOps\n• Implementar pipelines de CI/CD\n• Automatizar pruebas y despliegues\n• Reducir el tiempo de entrega de software\n• Prepararte para roles de DevOps Engineer o SRE",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 ¿Qué es DevOps?", contenido: "<p>Es un conjunto de prácticas culturales y técnicas que acortan el ciclo de vida del desarrollo de software:</p><ul style='padding-left:1.5rem;'><li><strong>Colaboración:</strong> Rompe los silos entre desarrolladores y administradores de sistemas.</li><li><strong>Automatización:</strong> Automatiza todo lo que se pueda (pruebas, despliegues, infraestructura).</li><li><strong>Mejora continua:</strong> Feedback rápido y iteraciones constantes.</li><li><strong>Infraestructura como Código:</strong> Gestión de infraestructura mediante código (visto en Tema 3).</li></ul>" },
        { titulo: "8.2 Integración Continua (CI)", contenido: "<p>Práctica donde los desarrolladores integran su código en un repositorio compartido frecuentemente (varias veces al día):</p><ul style='padding-left:1.5rem;'><li><strong>Automatización:</strong> Cada integración dispara una compilación automática y ejecución de pruebas.</li><li><strong>Detección temprana:</strong> Los errores se detectan rápidamente, cuando son fáciles y baratos de arreglar.</li><li><strong>Herramientas:</strong> Jenkins, GitLab CI, GitHub Actions, CircleCI.</li></ul>" },
        { titulo: "8.3 Entrega Continua (CD)", contenido: "<p>Extensión de CI donde todos los cambios de código que pasan las pruebas se despliegan automáticamente en un entorno de pruebas o producción:</p><ul style='padding-left:1.5rem;'><li><strong>Despliegue automático:</strong> El código llega a producción sin intervención manual (o con una aprobación manual mínima).</li><li><strong>Beneficio:</strong> Reducción drástica del tiempo entre escribir código y que el usuario lo use.</li><li><strong>Despliegue Continuo:</strong> Variante donde el despliegue a producción es 100% automático sin aprobación manual.</li></ul>" },
        { titulo: "8.4 Pipelines de CI/CD", contenido: "<p>Un pipeline es una serie de pasos automatizados:</p><ol style='padding-left:1.5rem;'><li><strong>Código:</strong> Desarrollador hace push a Git.</li><li><strong>Build:</strong> Se compila el código (si aplica).</li><li><strong>Test:</strong> Se ejecutan pruebas unitarias y de integración.</li><li><strong>Security Scan:</strong> Análisis de vulnerabilidades en el código y dependencias.</li><li><strong>Deploy to Staging:</strong> Despliegue en entorno de pruebas.</li><li><strong>Test de Aceptación:</strong> Pruebas manuales o automáticas en staging.</li><li><strong>Deploy to Production:</strong> Despliegue en entorno real.</li></ol>" },
        { titulo: "8.5 Herramientas Populares de CI/CD", contenido: "<ul style='padding-left:1.5rem;'><li><strong>GitHub Actions:</strong> Integrado nativamente en GitHub. Muy popular por su facilidad de uso y marketplace de acciones.</li><li><strong>GitLab CI/CD:</strong> Integrado en GitLab. Muy potente, permite definir pipelines complejos en un archivo <code>.gitlab-ci.yml</code>.</li><li><strong>Jenkins:</strong> El veterano. Open-source, extremadamente flexible mediante plugins, pero requiere más mantenimiento.</li><li><strong>ArgoCD:</strong> Especializado en despliegues continuos para Kubernetes (GitOps).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Automatizado", explicacion: "Minimiza la intervención manual." },
      { titulo: "Rápido", explicacion: "Entregas frecuentes y pequeñas." },
      { titulo: "Confiable", explicacion: "Pruebas automáticas en cada cambio." },
      { titulo: "Colaborativo", explicacion: "Dev y Ops trabajan juntos." },
      { titulo: "Medible", explicacion: "Métricas claras de rendimiento." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Velocidad", explicacion: "Lleva el código a producción más rápido." },
        { titulo: "Calidad", explicacion: "Las pruebas automáticas reducen bugs." },
        { titulo: "Seguridad", explicacion: "Integración de seguridad desde el inicio (DevSecOps)." },
        { titulo: "Satisfacción", explicacion: "Menos trabajo manual y repetitivo para el equipo." }
      ],
      desventajas: [
        { titulo: "Cultura", explicacion: "Requiere cambio cultural en la organización." },
        { titulo: "Herramientas", explicacion: "Aprender y mantener las herramientas toma tiempo." },
        { titulo: "Complejidad", explicacion: "Pipelines mal diseñados pueden ser frágiles." },
        { titulo: "Costo inicial", explicacion: "Inversión en herramientas y capacitación." }
      ]
    },
    cuadroComparativo: {
      titulo: "Desarrollo Tradicional vs. DevOps",
      columnas: ["Aspecto", "Tradicional (Waterfall)", "DevOps"],
      filas: [
        ["Entregas", "Cada meses o años", "Cada días o horas"],
        ["Colaboración", "Silos (Dev vs. Ops)", "Equipos multidisciplinarios"],
        ["Pruebas", "Al final del ciclo", "Continuas y automatizadas"],
        ["Infraestructura", "Manual y estática", "Como código y dinámica"],
        ["Respuesta a fallos", "Lenta y con miedo", "Rápida y resiliente"],
        ["Enfoque", "Proyectos", "Productos"]
      ]
    },
    videos: [
      { titulo: "¿Qué es DevOps? Explicación completa", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v8_1", duracion: "16:30" },
      { titulo: "CI/CD: Integración y Entrega Continua", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v8_2", duracion: "18:45" },
      { titulo: "Crear tu primer pipeline con GitHub Actions", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v8_3", duracion: "20:20" },
      { titulo: "Jenkins vs. GitLab CI vs. GitHub Actions", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v8_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-2-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-001-3ro-t2-9", modulo: "esp-001", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Monitoreo Avanzado y Observabilidad: Prometheus y Grafana",
    introduccion: "El monitoreo tradicional nos dice 'qué' está fallando. La observabilidad nos dice 'por qué' está fallando. Prometheus y Grafana forman el stack de monitoreo open-source más popular en entornos cloud-native y Kubernetes, permitiendo no solo alertar sobre problemas, sino entender el comportamiento interno de los sistemas.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Prometheus fue el segundo proyecto, después de Kubernetes, en graduarse de la Cloud Native Computing Foundation (CNCF). Su modelo de 'scraping' (raspado) de métricas cada 15-30 segundos lo hace ideal para entornos dinámicos donde los contenedores nacen y mueren constantemente." },
    paraQueSirve: "• Diferenciar entre monitoreo y observabilidad\n• Implementar Prometheus para recolección de métricas\n• Crear dashboards visuales con Grafana\n• Configurar alertas proactivas\n• Prepararte para entornos cloud-native modernos",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Monitoreo vs. Observabilidad", contenido: "<p>No son lo mismo:</p><ul style='padding-left:1.5rem;'><li><strong>Monitoreo:</strong> Recopila métricas predefinidas (CPU, RAM, disco) y alerta cuando superan umbrales. Responde a '¿El sistema está funcionando?'.</li><li><strong>Observabilidad:</strong> Capacidad de entender el estado interno de un sistema a partir de sus salidas externas (métricas, logs, trazas). Responde a '¿Por qué el sistema no está funcionando?'.</li><li><strong>Los tres pilares:</strong> Métricas (números), Logs (eventos), Trazas (flujo de peticiones).</li></ul>" },
        { titulo: "9.2 Prometheus: Recolección de Métricas", contenido: "<p>Sistema de monitoreo y base de datos de series de tiempo:</p><ul style='padding-left:1.5rem;'><li><strong>Modelo Pull:</strong> Prometheus 'raspa' (scrape) las métricas de los targets (servidores, apps) cada cierto tiempo, en lugar de que los targets envíen datos (push).</li><li><strong>Métricas:</strong> Contadores (siempre crecen, ej. peticiones totales), Gauges (pueden subir o bajar, ej. uso de RAM), Histogramas (distribución de valores, ej. latencia).</li><li><strong>PromQL:</strong> Lenguaje de consulta potente para analizar y graficar métricas.</li><li><strong>Exporters:</strong> Pequeños programas que exponen métricas de sistemas que no lo hacen nativamente (ej. Node Exporter para Linux, MySQL Exporter).</li></ul>" },
        { titulo: "9.3 Grafana: Visualización", contenido: "<p>Plataforma de visualización y análisis que se conecta a Prometheus (y muchas otras fuentes):</p><ul style='padding-left:1.5rem;'><li><strong>Dashboards:</strong> Paneles personalizables con gráficos, tablas, mapas de calor, etc.</li><li><strong>Data Sources:</strong> Soporta Prometheus, InfluxDB, Elasticsearch, AWS CloudWatch, etc.</li><li><strong>Alertas:</strong> Configura reglas de alerta basadas en consultas y envía notificaciones a Slack, PagerDuty, email, etc.</li><li><strong>Comunidad:</strong> Miles de dashboards pre-construidos disponibles en grafana.com/dashboards.</li></ul>" },
        { titulo: "9.4 Alertmanager: Gestión de Alertas", componente: "<p>Componente del ecosistema Prometheus que maneja las alertas:</p><ul style='padding-left:1.5rem;'><li><strong>Deduplicación:</strong> Agrupa alertas similares para evitar fatiga.</li><li><strong>Enrutamiento:</strong> Envía alertas a diferentes canales según el tipo (ej. críticas a PagerDuty, warnings a Slack).</li><li><strong>Silencios:</strong> Permite silenciar alertas durante mantenimientos planificados.</li></ul>" },
        { titulo: "9.5 Implementación Típica", contenido: "<p>Arquitectura común en Kubernetes:</p><ul style='padding-left:1.5rem;'><li><strong>Node Exporter:</strong> Instalado en cada nodo para métricas de hardware y SO.</li><li><strong>Prometheus Server:</strong> Scrapa los exporters y almacena métricas.</li><li><strong>Grafana:</strong> Se conecta a Prometheus para visualizar.</li><li><strong>Alertmanager:</strong> Recibe alertas de Prometheus y las notifica.</li></ul><p>Alternativa todo-en-uno: <strong>Kube-Prometheus-Stack</strong> (Helm chart que instala todo junto).</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Pull-based", explicacion: "Prometheus busca las métricas activamente." },
      { titulo: "Series de tiempo", explicacion: "Datos etiquetados con timestamp." },
      { titulo: "Multi-dimensional", explicacion: "Métricas con etiquetas (labels) para filtrado." },
      { titulo: "Visual", explicacion: "Dashboards ricos y personalizables." },
      { titulo: "Alertable", explicacion: "Notificaciones proactivas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Open Source", explicacion: "Gratuito y con comunidad activa." },
        { titulo: "Nativo de K8s", explicacion: "Integración perfecta con Kubernetes." },
        { titulo: "Escalable", explicacion: "Maneja millones de series de tiempo." },
        { titulo: "Flexibilidad", explicacion: "PromQL permite análisis complejo." }
      ],
      desventajas: [
        { titulo: "Almacenamiento", explicacion: "Prometheus no está diseñado para retención a largo plazo (usar Thanos/Cortex)." },
        { titulo: "Curva de aprendizaje", explicacion: "PromQL puede ser complejo al inicio." },
        { titulo: "Single Point of Failure", explicacion: "El servidor Prometheus único puede caer (solución: federación)." },
        { titulo: "Logs", explicacion: "Prometheus no gestiona logs (usar Loki o ELK)." }
      ]
    },
    cuadroComparativo: {
      titulo: "Zabbix vs. Prometheus/Grafana",
      columnas: ["Característica", "Zabbix", "Prometheus + Grafana"],
      filas: [
        ["Origen", "Monitoreo tradicional (servidores físicos)", "Cloud-native (contenedores, K8s)"],
        ["Modelo", "Push (agentes envían datos)", "Pull (Prometheus scrapea)"],
        ["Interfaz", "Todo-en-uno (configuración y visualización)", "Separado (Prometheus almacena, Grafana visualiza)"],
        ["Alertas", "Integradas", "Alertmanager separado"],
        ["Curva de aprendizaje", "Media (interfaz web completa)", "Alta (requiere aprender PromQL)"],
        ["Uso ideal", "Infraestructura tradicional, redes", "Kubernetes, microservicios, apps cloud-native"]
      ]
    },
    videos: [
      { titulo: "Prometheus y Grafana: Monitoreo moderno", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v9_1", duracion: "20:30" },
      { titulo: "Instalar Prometheus y Grafana con Docker", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v9_2", duracion: "18:45" },
      { titulo: "PromQL: Consultas básicas y avanzadas", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v9_3", duracion: "22:20" },
      { titulo: "Crear dashboards profesionales en Grafana", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v9_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-2-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-001-3ro-t2-10", modulo: "esp-001", nivel: "3ro", trimestre: 2, unidad: 2,
    titulo: "Ciberseguridad Ofensiva y Defensiva: Pentesting y Hardening",
    introduccion: "La seguridad no es un producto, es un proceso. Un técnico de 3er año debe entender tanto cómo atacar (para defender mejor) como cómo endurecer los sistemas. El pentesting simula ataques reales, mientras que el hardening reduce la superficie de ataque. Juntos forman la base de una postura de seguridad robusta.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 95% de las brechas de seguridad se deben a errores humanos o configuraciones incorrectas, no a vulnerabilidades zero-day sofisticadas. Un buen proceso de hardening puede prevenir la gran mayoría de los ataques automatizados que barren Internet constantemente." },
    paraQueSirve: "• Comprender las fases de un ataque cibernético\n• Realizar pruebas de penetración básicas y éticas\n• Aplicar técnicas de hardening a servidores Linux y Windows\n• Entender normativas de seguridad (ISO 27001, GDPR)\n• Prepararte para roles de Seguridad de la Información",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Ciberseguridad Ofensiva: Pentesting", contenido: "<p>El <strong>Pentesting</strong> (Pruebas de Penetración) simula ataques reales para encontrar vulnerabilidades antes que los hackers maliciosos:</p><ul style='padding-left:1.5rem;'><li><strong>Caja Negra:</strong> El pentester no tiene información previa del sistema (simula un atacante externo).</li><li><strong>Caja Blanca:</strong> El pentester tiene acceso total a código y arquitectura (auditoría profunda).</li><li><strong>Caja Gris:</strong> Combinación de ambas (ej. credenciales de usuario normal).</li><li><strong>Fases:</strong> Reconocimiento, Escaneo, Explotación, Mantenimiento de acceso, Borrado de huellas.</li></ul>" },
        { titulo: "10.2 Herramientas de Pentesting", contenido: "<p>El estándar de la industria es <strong>Kali Linux</strong>, una distribución que incluye cientos de herramientas:</p><ul style='padding-left:1.5rem;'><li><strong>Nmap:</strong> Escaneo de puertos y detección de servicios.</li><li><strong>Metasploit:</strong> Framework para desarrollar y ejecutar exploits.</li><li><strong>Burp Suite:</strong> Pruebas de seguridad en aplicaciones web.</li><li><strong>Wireshark:</strong> Análisis de tráfico de red.</li><li><strong>John the Ripper / Hashcat:</strong> Cracking de contraseñas.</li></ul><p>⚠️ <strong>Ética:</strong> Solo realizar pentesting en sistemas propios o con autorización explícita por escrito.</p>" },
        { titulo: "10.3 Ciberseguridad Defensiva: Hardening", contenido: "<p><strong>Hardening</strong> (Endurecimiento) es el proceso de reducir la superficie de ataque de un sistema:</p><ul style='padding-left:1.5rem;'><li><strong>Servidores Linux:</strong> Deshabilitar servicios innecesarios, configurar firewall (UFW/iptables), asegurar SSH (claves, no root login), aplicar principios de menor privilegio, actualizaciones automáticas de seguridad.</li><li><strong>Servidores Windows:</strong> Configurar GPOs de seguridad, deshabilitar SMBv1, habilitar BitLocker, configurar Windows Defender, auditoría de eventos.</li><li><strong>Red:</strong> Segmentación de red (VLANs), firewalls, IDS/IPS.</li></ul>" },
        { titulo: "10.4 Normativas y Cumplimiento", contenido: "<p>Las empresas deben cumplir con regulaciones de seguridad:</p><ul style='padding-left:1.5rem;'><li><strong>ISO 27001:</strong> Estándar internacional para gestión de seguridad de la información (SGSI).</li><li><strong>GDPR (RGPD):</strong> Reglamento General de Protección de Datos de la UE. Multas de hasta 20 millones de euros o 4% de facturación global.</li><li><strong>PCI DSS:</strong> Estándar de seguridad de datos para la industria de tarjetas de pago.</li><li><strong>HIPAA:</strong> Protección de datos de salud en EE.UU.</li></ul>" },
        { titulo: "10.5 Respuesta a Incidentes", contenido: "<p>Proceso estructurado para manejar brechas de seguridad:</p><ol style='padding-left:1.5rem;'><li><strong>Preparación:</strong> Tener un equipo (CSIRT) y herramientas listas.</li><li><strong>Detección y Análisis:</strong> Identificar el incidente y su alcance.</li><li><strong>Contención:</strong> Aislar los sistemas afectados para evitar propagación.</li><li><strong>Erradicación:</strong> Eliminar la causa raíz (malware, vulnerabilidad).</li><li><strong>Recuperación:</strong> Restaurar sistemas a la operación normal.</li><li><strong>Lecciones aprendidas:</strong> Documentar y mejorar procesos.</li></ol>" }
      ]
    },
    caracteristicas: [
      { titulo: "Proactivo", explicacion: "Busca vulnerabilidades antes que los atacantes." },
      { titulo: "Ético", explicacion: "Autorizado y con límites claros." },
      { titulo: "Continuo", explicacion: "La seguridad no es un estado, es un proceso." },
      { titulo: "En capas", explicacion: "Defensa en profundidad." },
      { titulo: "Regulado", explicacion: "Sujeto a normativas y cumplimiento." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Prevención", explicacion: "Detecta fallos antes de que sean explotados." },
        { titulo: "Cumplimiento", explicacion: "Satisface requisitos legales y de clientes." },
        { titulo: "Confianza", explicacion: "Clientes y socios confían en empresas seguras." },
        { titulo: "Resiliencia", explicacion: "Capacidad de recuperarse de ataques." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Herramientas y personal especializado son caros." },
        { titulo: "Falsos positivos", explicacion: "Alertas que no son amenazas reales." },
        { titulo: "Complejidad", explicacion: "Mantener la seguridad actualizada es difícil." },
        { titulo: "Fricción", explicacion: "Medidas de seguridad pueden incomodar a los usuarios." }
      ]
    },
    cuadroComparativo: {
      titulo: "Pentesting vs. Hardening",
      columnas: ["Aspecto", "Pentesting (Ofensivo)", "Hardening (Defensivo)"],
      filas: [
        ["Objetivo", "Encontrar vulnerabilidades explotables", "Reducir la superficie de ataque"],
        ["Enfoque", "Simular ataques reales", "Aplicar mejores prácticas de configuración"],
        ["Frecuencia", "Periódico (anual o tras cambios grandes)", "Continuo (parte del ciclo de vida)"],
        ["Herramientas", "Kali Linux, Metasploit, Nmap", "GPOs, scripts, firewalls, CIS Benchmarks"],
        ["Resultado", "Reporte de vulnerabilidades y riesgos", "Sistema configurado de forma segura"],
        ["Rol típico", "Pentester / Ethical Hacker", "SysAdmin / Security Engineer"]
      ]
    },
    videos: [
      { titulo: "Introducción al Pentesting Ético", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v10_1", duracion: "18:30" },
      { titulo: "Hardening de servidores Linux: guía completa", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v10_2", duracion: "22:45" },
      { titulo: "ISO 27001 y GDPR explicados para TI", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v10_3", duracion: "16:20" },
      { titulo: "Respuesta a incidentes de ciberseguridad", url: "https://www.youtube.com/watch?v=esp001_3ro_t2_v10_4", duracion: "19:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-2-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];