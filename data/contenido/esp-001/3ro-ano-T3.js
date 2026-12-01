/**
 * ESP-001: Sistemas Operativos y Aplicaciones
 * Nivel: 3ro BTI | Trimestre 3
 * 10 temas de Automatización Avanzada, Seguridad, Observabilidad y Proyecto Integrador
 */

export const temasEsp001_3ro_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-001-3ro-t3-1", modulo: "esp-001", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Scripting Avanzado para SysAdmin: Python y Bash",
    introduccion: "Un administrador de sistemas que realiza una tarea manualmente más de dos veces, está perdiendo el tiempo. Si Bash es el lenguaje nativo de Linux, Python se ha convertido en el estándar de facto para la automatización de tareas complejas, interacción con APIs y gestión de infraestructura en la nube. Dominar ambos es lo que separa a un técnico de un ingeniero.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Python es el lenguaje más utilizado en herramientas de automatización moderna como Ansible, SaltStack y los SDKs de AWS (Boto3) y Azure. Su legibilidad lo hace ideal para que los equipos de TI colaboren en scripts de mantenimiento." },
    paraQueSirve: "• Automatizar tareas repetitivas de administración de sistemas\n• Interactuar con APIs de servicios en la nube y aplicaciones web\n• Procesar grandes volúmenes de logs y datos de texto\n• Crear herramientas personalizadas de monitoreo y reporte\n• Prepararte para roles de DevOps y SRE (Site Reliability Engineering)",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Python vs. Bash: ¿Cuándo usar cada uno?", contenido: "<p><strong>Bash:</strong> Ideal para tareas rápidas de sistema, encadenar comandos de Linux (pipes), manipulación básica de archivos y scripts de inicio.</p><p><strong>Python:</strong> Ideal para lógica compleja, manejo de estructuras de datos (JSON, XML), interacción con APIs REST, scripts multiplataforma y herramientas que requieren mantenimiento a largo plazo.</p>" },
        { titulo: "1.2 Fundamentos de Python para SysAdmin", contenido: "<p>Conceptos clave:</p><ul style='padding-left:1.5rem;'><li><strong>Módulos nativos:</strong> <code>os</code> (interacción con el SO), <code>sys</code> (parámetros del sistema), <code>json</code> (manejo de datos), <code>subprocess</code> (ejecutar comandos de sistema).</li><li><strong>Manejo de excepciones:</strong> Bloques <code>try/except</code> para que el script no colapse ante un error.</li><li><strong>Funciones y módulos:</strong> Organizar el código en funciones reutilizables y archivos <code>.py</code> separados.</li></ul>" },
        { titulo: "1.3 Interacción con APIs REST", contenido: "<p>La nube y las herramientas modernas se gestionan vía API:</p><ul style='padding-left:1.5rem;'><li>Uso de la librería <code>requests</code> en Python para hacer peticiones GET, POST, PUT, DELETE.</li><li>Autenticación mediante tokens (Bearer, API Keys) o Basic Auth.</li><li>Parseo de respuestas JSON para extraer información (ej. lista de instancias en AWS, estado de un servicio en Zabbix).</li></ul>" },
        { titulo: "1.4 Automatización de reportes y logs", contenido: "<p>Scripts prácticos comunes:</p><ul style='padding-left:1.5rem;'><li><strong>Limpiador de logs:</strong> Script que busca archivos .log mayores a 30 días, los comprime con <code>gzip</code> y los mueve a un directorio de backup.</li><li><strong>Reporte de estado:</strong> Script que consulta el uso de disco de varios servidores vía SSH (con la librería <code>paramiko</code>) y envía un resumen formateado por correo o Slack.</li><li><strong>Validación de backups:</strong> Script que verifica que el archivo de backup de la base de datos exista y tenga un tamaño mayor a 0 bytes.</li></ul>" },
        { titulo: "1.5 Buenas prácticas en scripting", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Shebang y permisos:</strong> <code>#!/usr/bin/env python3</code> y <code>chmod +x</code>.</li><li><strong>Comentarios y docstrings:</strong> Documentar qué hace el script y cómo usarlo.</li><li><strong>Variables de entorno:</strong> No hardcodear contraseñas; usar el módulo <code>os.environ</code> o librerías como <code>python-dotenv</code>.</li><li><strong>Control de versiones:</strong> Todo script debe estar en un repositorio Git.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Legible", explicacion: "Python tiene una sintaxis clara y fácil de mantener." },
      { titulo: "Potente", explicacion: "Acceso a miles de librerías para cualquier tarea." },
      { titulo: "Multiplataforma", explicacion: "El mismo script de Python corre en Windows, Linux y macOS." },
      { titulo: "Integrable", explicacion: "Se conecta fácilmente con APIs, bases de datos y herramientas de nube." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Ahorra horas de trabajo manual semanal." },
        { titulo: "Confiabilidad", explicacion: "Elimina el error humano en tareas repetitivas." },
        { titulo: "Escalabilidad", explicacion: "Un script puede gestionar 1 o 1000 servidores." },
        { titulo: "Reutilización", explicacion: "Las funciones y módulos se pueden compartir." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Python requiere entender programación estructurada." },
        { titulo: "Dependencias", explicacion: "Los scripts pueden requerir librerías externas (pip)." },
        { titulo: "Rendimiento", explicacion: "Python es más lento que Bash para tareas muy simples de sistema." },
        { titulo: "Mantenimiento", explicacion: "Los scripts mal documentados se vuelven 'código espagueti'." }
      ]
    },
    cuadroComparativo: {
      titulo: "Bash vs. Python para SysAdmin",
      columnas: ["Característica", "Bash", "Python"],
      filas: [
        ["Curva de aprendizaje", "Baja (comandos de terminal)", "Media (lógica de programación)"],
        ["Velocidad de ejecución", "Muy rápida para tareas de SO", "Ligeramente más lenta (intérprete)"],
        ["Manejo de datos", "Básico (awk, sed, grep)", "Avanzado (JSON, XML, diccionarios)"],
        ["Multiplataforma", "Baja (específico de Unix/Linux)", "Alta (funciona en cualquier SO)"],
        ["Interacción con APIs", "Compleja (curl + jq)", "Nativa y sencilla (librería requests)"],
        ["Uso ideal", "Scripts rápidos, pipes, automatización local", "Herramientas complejas, APIs, multiplataforma"]
      ]
    },
    videos: [
      { titulo: "Python para Administradores de Sistemas", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v1_1", duracion: "22:30" },
      { titulo: "Automatizar tareas con Python y la librería os/subprocess", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v1_2", duracion: "18:45" },
      { titulo: "Consumir APIs REST con Python (requests)", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v1_3", duracion: "16:20" },
      { titulo: "Buenas prácticas y estructura de scripts profesionales", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v1_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-001-3ro-t3-2", modulo: "esp-001", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Gestión de Configuración Avanzada con Ansible",
    introduccion: "Ansible revolucionó la automatización al ser 'agentless' (sin agente) y usar un lenguaje legible por humanos (YAML). En este tema avanzamos desde los playbooks básicos hacia la gestión profesional de infraestructura: roles, inventarios dinámicos, cifrado de secretos y ejecución centralizada.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Ansible fue adquirido por Red Hat en 2015. A diferencia de Puppet o Chef, no requiere instalar ningún software en los nodos gestionados, solo necesita que tengan Python y acceso SSH, lo que lo hace increíblemente rápido de desplegar." },
    paraQueSirve: "• Estructurar playbooks de Ansible de forma profesional con Roles\n• Gestionar inventarios de cientos de servidores de forma dinámica\n• Proteger contraseñas y claves con Ansible Vault\n• Ejecutar automatizaciones de forma centralizada y segura\n• Prepararte para la certificación Red Hat Certified Specialist in Ansible",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Anatomía de un Role de Ansible", contenido: "<p>Los Roles permiten reutilizar y organizar código de Ansible:</p><ul style='padding-left:1.5rem;'><li><strong>Estructura de directorios:</strong> <code>tasks/</code> (tareas principales), <code>handlers/</code> (tareas que se ejecutan tras un cambio, ej. reiniciar servicio), <code>templates/</code> (archivos Jinja2 dinámicos), <code>vars/</code> (variables), <code>defaults/</code> (variables por defecto).</li><li><strong>Ventaja:</strong> Un rol de 'instalar Nginx' se puede usar en 50 servidores diferentes sin reescribir el código.</li></ul>" },
        { titulo: "2.2 Inventarios Dinámicos y Grupos", contenido: "<p>El inventario define sobre qué servidores se ejecutan los playbooks:</p><ul style='padding-left:1.5rem;'><li><strong>Inventario estático:</strong> Archivo INI o YAML con listas de IPs o nombres de host agrupados (ej. <code>[webservers]</code>, <code>[dbservers]</code>).</li><li><strong>Inventario dinámico:</strong> Scripts o plugins que obtienen la lista de servidores directamente de la nube (AWS EC2, Azure VMs, VMware), ideal para entornos donde los servidores se crean y destruyen automáticamente.</li></ul>" },
        { titulo: "2.3 Ansible Vault: Gestión de Secretos", contenido: "<p>Nunca se deben guardar contraseñas en texto plano en los playbooks:</p><ul style='padding-left:1.5rem;'><li><strong>Cifrado:</strong> <code>ansible-vault encrypt archivo.yml</code> cifra el archivo con una contraseña maestra.</li><li><strong>Uso:</strong> Se puede cifrar una variable específica, un archivo de variables completo o todo el playbook.</li><li><strong>Ejecución:</strong> Al correr el playbook, se usa <code>--ask-vault-pass</code> o se proporciona un archivo de contraseña.</li></ul>" },
        { titulo: "2.4 Templates con Jinja2", contenido: "<p>Permite generar archivos de configuración dinámicos:</p><ul style='padding-left:1.5rem;'><li>Se usan archivos con extensión <code>.j2</code>.</li><li>Se insertan variables de Ansible usando <code>{{ variable }}</code> y estructuras de control como <code>{% if condicion %}</code> o <code>{% for item in lista %}</code>.</li><li>Ejemplo: Generar un archivo <code>nginx.conf</code> donde el puerto o el nombre del servidor se define por variables del inventario.</li></ul>" },
        { titulo: "2.5 Ansible Tower / AWX", contenido: "<p>Para entornos empresariales, la línea de comandos no es suficiente:</p><ul style='padding-left:1.5rem;'><li><strong>AWX:</strong> Versión open-source upstream de Ansible Tower.</li><li><strong>Características:</strong> Interfaz web gráfica, control de acceso basado en roles (RBAC), programación de ejecuciones (schedules), integración con LDAP/Active Directory y dashboard de logs en tiempo real.</li><li><strong>API:</strong> Permite disparar playbooks desde otras herramientas (Jenkins, GitLab CI, Slack).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Agentless", explicacion: "No requiere software instalado en los nodos." },
      { titulo: "Idempotente", explicacion: "Ejecutar un playbook mil veces tiene el mismo efecto que ejecutarlo una." },
      { titulo: "Legible", explicacion: "YAML es fácil de leer y entender para humanos." },
      { titulo: "Modular", explicacion: "Miles de módulos oficiales para cualquier tarea." },
      { titulo: "Escalable", explicacion: "Gestiona desde 1 hasta 10.000+ nodos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rapidez de despliegue", explicacion: "Se puede empezar a usar en minutos." },
        { titulo: "Bajo overhead", explicacion: "Al no tener agente, no consume recursos en los nodos." },
        { titulo: "Comunidad", explicacion: "Ansible Galaxy ofrece miles de roles listos para usar." },
        { titulo: "Integración", explicacion: "Se integra nativamente con casi cualquier herramienta TI." }
      ],
      desventajas: [
        { titulo: "Rendimiento en masa", explicacion: "Puede ser lento gestionando miles de nodos simultáneamente (se mitiga con estrategias de ejecución)." },
        { titulo: "Dependencia de SSH", explicacion: "Si SSH falla, Ansible no puede conectar." },
        { titulo: "Curva de aprendizaje", explicacion: "Dominar Jinja2 y roles avanzados requiere práctica." },
        { titulo: "Depuración", explicacion: "Los errores en plantillas complejas pueden ser difíciles de rastrear." }
      ]
    },
    cuadroComparativo: {
      titulo: "Ansible vs. Herramientas con Agente (Puppet/Chef)",
      columnas: ["Característica", "Ansible", "Puppet / Chef"],
      filas: [
        ["Arquitectura", "Agentless (SSH/WinRM)", "Agente en cada nodo"],
        ["Lenguaje", "YAML (declarativo/imperativo)", "DSL propio (Ruby-based)"],
        ["Curva de aprendizaje", "Baja a Media", "Alta"],
        ["Velocidad de implementación", "Muy rápida", "Lenta (requiere instalar agentes)"],
        ["Gestión de estado", "Push (el servidor central empuja)", "Pull (el nodo busca la configuración)"],
        ["Uso ideal", "Automatización rápida, cloud, orquestación", "Gestión de estado estricta a muy largo plazo"]
      ]
    },
    videos: [
      { titulo: "Ansible Roles: Estructura y mejores prácticas", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v2_1", duracion: "18:30" },
      { titulo: "Cifrar secretos con Ansible Vault", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v2_2", duracion: "14:45" },
      { titulo: "Plantillas dinámicas con Jinja2 en Ansible", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v2_3", duracion: "16:20" },
      { titulo: "Introducción a AWX / Ansible Tower", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v2_4", duracion: "20:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-001-3ro-t3-3", modulo: "esp-001", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Infraestructura como Código (IaC) Avanzada con Terraform",
    introduccion: "Terraform permite definir toda la infraestructura (redes, servidores, bases de datos) en archivos de código. En este nivel avanzado, aprendemos a gestionar estados de forma segura, crear módulos reutilizables y desplegar infraestructura real en proveedores de nube de manera profesional y colaborativa.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Terraform utiliza un algoritmo de 'grafo de dependencias' para determinar el orden exacto en que debe crear, modificar o destruir recursos. Si una base de datos depende de una red, Terraform crea la red primero, sin que tú se lo especifiques explícitamente." },
    paraQueSirve: "• Gestionar el estado de la infraestructura de forma remota y segura\n• Crear módulos de Terraform reutilizables y compartibles\n• Implementar flujos de trabajo colaborativos con equipos de desarrollo\n• Desplegar infraestructura multi-nube de forma consistente\n• Prepararte para la certificación HashiCorp Certified: Terraform Associate",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 El archivo de Estado (State File)", contenido: "<p>El archivo <code>terraform.tfstate</code> es el corazón de Terraform:</p><ul style='padding-left:1.5rem;'><li><strong>Función:</strong> Mapea los recursos del mundo real con la configuración de tu código.</li><li><strong>Problema:</strong> Si se guarda localmente, no permite trabajo en equipo y es un riesgo de seguridad (contiene datos sensibles).</li><li><strong>Solución:</strong> Usar un <strong>Backend Remoto</strong> (ej. AWS S3 + DynamoDB para bloqueo, Azure Blob Storage, o Terraform Cloud) para almacenar el estado de forma segura y con bloqueo de concurrencia.</li></ul>" },
        { titulo: "3.2 Módulos de Terraform", contenido: "<p>Los módulos son contenedores para múltiples recursos que se usan juntos:</p><ul style='padding-left:1.5rem;'><li><strong>Módulos locales:</strong> Carpetas en tu propio proyecto para organizar código (ej. módulo 'vpc', módulo 'ec2_instance').</li><li><strong>Módulos del Registry:</strong> Módulos verificados y mantenidos por la comunidad o proveedores (ej. <code>terraform-aws-modules/vpc/aws</code>).</li><li><strong>Beneficio:</strong> Evita la repetición de código (DRY: Don't Repeat Yourself) y estandariza la infraestructura.</li></ul>" },
        { titulo: "3.3 Variables y Outputs", contenido: "<p>Para hacer los módulos reutilizables:</p><ul style='padding-left:1.5rem;'><li><strong>Input Variables (<code>variables.tf</code>):</strong> Parámetros que se pasan al módulo (ej. tipo de instancia, región). Se pueden validar con reglas (ej. <code>validation { condition = ... }</code>).</li><li><strong>Outputs (<code>outputs.tf</code>):</strong> Valores que el módulo expone para ser usados por otros módulos o por el usuario (ej. la dirección IP pública de un servidor).</li></ul>" },
        { titulo: "3.4 Flujo de trabajo colaborativo", contenido: "<p>Cuando varios ingenieros usan Terraform:</p><ol style='padding-left:1.5rem;'><li>El código se almacena en Git.</li><li>Se usa un backend remoto para el estado.</li><li>Se implementa un sistema de bloqueo (state locking) para evitar que dos personas ejecuten <code>apply</code> al mismo tiempo y corrompan el estado.</li><li>Se revisan los <code>terraform plan</code> mediante Pull Requests antes de aplicar cambios.</li></ol>" },
        { titulo: "3.5 Terraform Cloud / Enterprise", contenido: "<p>Oferta SaaS de HashiCorp para gestionar Terraform a escala:</p><ul style='padding-left:1.5rem;'><li><strong>Remote Execution:</strong> Los planes y aplicaciones se ejecutan en servidores seguros de HashiCorp, no en la laptop del desarrollador.</li><li><strong>Private Module Registry:</strong> Para compartir módulos internos de la empresa.</li><li><strong>Policy as Code (Sentinel):</strong> Permite definir reglas de cumplimiento (ej. 'prohibir la creación de instancias públicas) que se evalúan antes del <code>apply</code>.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Declarativo", explicacion: "Defines el estado final, Terraform calcula los pasos." },
      { titulo: "Multi-nube", explicacion: "Mismo lenguaje para AWS, Azure, GCP, VMware, etc." },
      { titulo: "Grafo de dependencias", explicacion: "Ordena automáticamente la creación de recursos." },
      { titulo: "Idempotente", explicacion: "Ejecutar el mismo código no crea duplicados." },
      { titulo: "Ecosistema", explicacion: "Miles de providers oficiales y de la comunidad." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Consistencia", explicacion: "Elimina la deriva de configuración entre entornos." },
        { titulo: "Velocidad", explicacion: "Despliega infraestructura compleja en minutos." },
        { titulo: "Documentación", explicacion: "El código es la fuente de verdad de la infraestructura." },
        { titulo: "Versionamiento", explicacion: "Histórico de cambios y capacidad de rollback." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "HCL y conceptos de estado requieren estudio." },
        { titulo: "Gestión del estado", explicacion: "El archivo de estado es frágil y debe protegerse." },
        { titulo: "Recursos no soportados", explicacion: "Algunas características muy nuevas de un proveedor pueden tardar en tener soporte." },
        { titulo: "Costo", explicacion: "Terraform Cloud/Enterprise tiene costos en niveles avanzados." }
      ]
    },
    cuadroComparativo: {
      titulo: "Terraform vs. Ansible",
      columnas: ["Característica", "Terraform", "Ansible"],
      filas: [
        ["Propósito principal", "Aprovisionamiento de infraestructura", "Configuración de software"],
        ["Enfoque", "Declarativo", "Imperativo (aunque con elementos declarativos)"],
        ["Estado", "Mantiene un archivo de estado (tfstate)", "Sin estado (stateless), verifica en el momento"],
        ["Ecosistema", "Providers de nube y APIs", "Módulos para configuración de SO y apps"],
        ["Ejecución", "Generalmente desde una máquina de control o CI/CD", "Push desde nodo de control vía SSH"],
        ["Uso conjunto", "Terraform crea los servidores, Ansible los configura", "Ansible configura lo que Terraform crea"]
      ]
    },
    videos: [
      { titulo: "Terraform State: Gestión remota y bloqueo", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v3_1", duracion: "16:30" },
      { titulo: "Crear y usar Módulos en Terraform", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v3_2", duracion: "20:45" },
      { titulo: "Variables y Outputs para módulos reutilizables", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v3_3", duracion: "14:20" },
      { titulo: "Flujo de trabajo profesional con Terraform y Git", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v3_4", duracion: "18:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-001-3ro-t3-4", modulo: "esp-001", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Orquestación de Contenedores: Kubernetes en Producción",
    introduccion: "Ejecutar contenedores en desarrollo es fácil; gestionarlos en producción es un desafío. Este tema cubre las prácticas avanzadas de Kubernetes necesarias para entornos reales: persistencia de datos, exposición segura de servicios, gestión de configuraciones sensibles y mantenimiento del clúster.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En un clúster de Kubernetes, los Pods son efímeros por diseño. Si un Pod falla, Kubernetes lo mata y crea uno nuevo con una IP diferente. Por eso, nunca se debe almacenar datos importantes dentro del sistema de archivos del contenedor; se deben usar Volúmenes Persistentes." },
    paraQueSirve: "• Gestionar almacenamiento persistente en entornos efímeros\n• Exponer aplicaciones de forma segura al exterior\n• Gestionar configuraciones y secretos de forma centralizada\n• Actualizar aplicaciones sin tiempo de inactividad (zero-downtime)\n• Prepararte para la certificación Certified Kubernetes Administrator (CKA)",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Volúmenes Persistentes (PV) y Claims (PVC)", contenido: "<p>Gestión de almacenamiento en K8s:</p><ul style='padding-left:1.5rem;'><li><strong>PersistentVolume (PV):</strong> Recurso de almacenamiento en el clúster (ej. disco en la nube, NFS) aprovisionado por un administrador.</li><li><strong>PersistentVolumeClaim (PVC):</strong> Solicitud de almacenamiento por parte de un usuario o Deployment. K8s 'vincula' (bind) el PVC a un PV disponible.</li><li><strong>StorageClass:</strong> Permite el aprovisionamiento dinámico. En lugar de crear PVs manualmente, el PVC solicita una StorageClass y el proveedor de nube crea el disco automáticamente.</li></ul>" },
        { titulo: "4.2 Estrategias de Despliegue", contenido: "<p>Cómo actualizar aplicaciones sin interrumpir el servicio:</p><ul style='padding-left:1.5rem;'><li><strong>Rolling Update:</strong> Por defecto en K8s. Reemplaza Pods antiguos por nuevos gradualmente, asegurando que siempre haya un número mínimo de Pods disponibles.</li><li><strong>Blue-Green Deployment:</strong> Se despliega la nueva versión (Green) junto a la antigua (Blue). El tráfico se cambia de golpe mediante el Service. Permite rollback instantáneo.</li><li><strong>Canary Release:</strong> Se envía un pequeño porcentaje del tráfico (ej. 5%) a la nueva versión. Si las métricas son buenas, se aumenta gradualmente al 100%.</li></ul>" },
        { titulo: "4.3 Network Policies", contenido: "<p>Por defecto, todos los Pods en K8s pueden comunicarse entre sí. Las Network Policies actúan como un firewall a nivel de Pod:</p><ul style='padding-left:1.5rem;'><li>Permiten definir reglas de tráfico de entrada (ingress) y salida (egress).</li><li>Ejemplo: 'El Pod de la base de datos solo puede recibir tráfico del Pod de la aplicación web en el puerto 3306'.</li><li>Requieren un plugin de red (CNI) que las soporte, como Calico o Cilium.</li></ul>" },
        { titulo: "4.4 Gestión de Recursos y Límites", contenido: "<p>Evitar que un contenedor acapare los recursos del nodo:</p><ul style='padding-left:1.5rem;'><li><strong>Requests:</strong> Cantidad mínima de CPU/RAM que K8s garantiza al Pod. Usado por el Scheduler para decidir en qué nodo ubicarlo.</li><li><strong>Limits:</strong> Cantidad máxima de CPU/RAM que el Pod puede usar. Si un contenedor excede su límite de memoria, es 'OOMKilled' (Out Of Memory).</li><li><strong>QoS Classes:</strong> K8s clasifica los Pods en Guaranteed, Burstable o BestEffort según sus requests y limits, lo que determina el orden de expulsión en caso de escasez de recursos.</li></ul>" },
        { titulo: "4.5 Mantenimiento del Clúster", contenido: "<p>Tareas operativas comunes:</p><ul style='padding-left:1.5rem;'><li><strong>Drain:</strong> <code>kubectl drain <nodo></code> marca el nodo como no programable y evaca (evict) todos los Pods de forma segura a otros nodos. Esencial antes de reiniciar o actualizar un nodo.</li><li><strong>Backup del clúster:</strong> Herramientas como Velero permiten hacer backup y restaurar recursos de K8s y volúmenes persistentes en almacenamiento externo (ej. S3).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Resiliente", explicacion: "Se recupera automáticamente de fallos de Pods o nodos." },
      { titulo: "Escalable", explicacion: "Ajusta recursos y réplicas según la demanda." },
      { titulo: "Seguro", explicacion: "Network Policies y RBAC protegen el clúster." },
      { titulo: "Portable", explicacion: "Funciona en cualquier proveedor de nube o on-premise." },
      { titulo: "Declarativo", explicacion: "El estado del clúster siempre tiende a la configuración deseada." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Zero-downtime", explicacion: "Actualizaciones sin interrupción del servicio." },
        { titulo: "Eficiencia", explicacion: "Mejor uso de recursos mediante requests y limits." },
        { titulo: "Estandarización", explicacion: "Mismo flujo de trabajo para cualquier aplicación." },
        { titulo: "Ecosistema", explicacion: "Miles de herramientas (Helm, Istio, Prometheus) integradas." }
      ],
      desventajas: [
        { titulo: "Complejidad operativa", explicacion: "Mantener el plano de control requiere expertise." },
        { titulo: "Curva de aprendizaje", explicacion: "Conceptos como PVs, Network Policies y RBAC son complejos." },
        { titulo: "Overhead", explicacion: "El propio clúster consume recursos significativos." },
        { titulo: "Depuración", explicacion: "Diagnosticar problemas en microservicios distribuidos es difícil." }
      ]
    },
    cuadroComparativo: {
      titulo: "Estrategias de Despliegue en K8s",
      columnas: ["Estrategia", "Tiempo de inactividad", "Riesgo", "Complejidad", "Uso típico"],
      filas: [
        ["Recreate", "Sí", "Alto", "Baja", "Entornos de desarrollo"],
        ["Rolling Update", "No", "Medio", "Baja", "Despliegues estándar"],
        ["Blue-Green", "No", "Bajo", "Media", "Aplicaciones críticas"],
        ["Canary", "No", "Muy bajo", "Alta", "Lanzamientos de nuevas características"]
      ]
    },
    videos: [
      { titulo: "Volúmenes Persistentes (PV) y Claims (PVC) en K8s", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v4_1", duracion: "18:30" },
      { titulo: "Estrategias de despliegue: Rolling, Blue-Green, Canary", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v4_2", duracion: "16:45" },
      { titulo: "Asegurar el clúster con Network Policies", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v4_3", duracion: "14:20" },
      { titulo: "Mantenimiento de nodos: Drain y Uncordon", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v4_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-001-3ro-t3-5", modulo: "esp-001", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Hardening y Seguridad de Sistemas Operativos",
    introduccion: "La seguridad no se añade al final, se construye desde el inicio. El 'hardening' (endurecimiento) de sistemas operativos es el proceso de reducir la superficie de ataque eliminando servicios innecesarios, aplicando configuraciones seguras y siguiendo estándares de la industria como los CIS Benchmarks.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una instalación por defecto de Windows Server o Linux tiene decenas de puertos abiertos, servicios corriendo como root/system y políticas de contraseñas débiles. Aplicar un CIS Benchmark puede cerrar más del 80% de las vulnerabilidades explotables por ataques automatizados." },
    paraQueSirve: "• Aplicar estándares de seguridad reconocidos (CIS Benchmarks)\n• Configurar controles de acceso obligatorio (SELinux/AppArmor)\n• Implementar gestión centralizada de parches y vulnerabilidades\n• Auditar y registrar actividades críticas del sistema\n• Prepararte para auditorías de seguridad y cumplimiento",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 CIS Benchmarks", contenido: "<p>El Center for Internet Security (CIS) publica guías de configuración segura gratuitas y consensuadas:</p><ul style='padding-left:1.5rem;'><li><strong>Niveles:</strong> Nivel 1 (prácticas básicas que no afectan la funcionalidad) y Nivel 2 (defensa en profundidad, puede afectar funcionalidad).</li><li><strong>Herramientas de automatización:</strong> Se pueden aplicar manualmente, pero es común usar Ansible, Chef o herramientas como OpenSCAP para verificar el cumplimiento automáticamente.</li></ul>" },
        { titulo: "5.2 Control de Acceso Obligatorio (MAC)", contenido: "<p>Más allá de los permisos tradicionales (rwx), Linux ofrece MAC:</p><ul style='padding-left:1.5rem;'><li><strong>SELinux (Red Hat/CentOS):</strong> Asigna etiquetas de seguridad a procesos y archivos. Un proceso comprometido solo puede acceder a archivos con la etiqueta correcta, incluso si es ejecutado como root.</li><li><strong>AppArmor (Ubuntu/SUSE):</strong> Similar, pero basa las reglas en rutas de archivos, lo que lo hace más fácil de configurar.</li><li><strong>Modos:</strong> Enforcing (bloquea y registra), Permissive (solo registra), Disabled (apagado, no recomendado).</li></ul>" },
        { titulo: "5.3 Gestión de Parches y Vulnerabilidades", contenido: "<p>Mantener el sistema actualizado es la medida de seguridad más efectiva:</p><ul style='padding-left:1.5rem;'><li><strong>Automatización:</strong> Configurar actualizaciones automáticas de seguridad (ej. <code>unattended-upgrades</code> en Debian/Ubuntu, WSUS en Windows).</li><li><strong>Escaneo de vulnerabilidades:</strong> Herramientas como OpenVAS, Nessus o Trivy (para contenedores) escanean el sistema en busca de CVEs (Common Vulnerabilities and Exposures) conocidos.</li><li><strong>Kernel Live Patching:</strong> Permite aplicar parches críticos de seguridad al kernel de Linux sin necesidad de reiniciar el servidor.</li></ul>" },
        { titulo: "5.4 Auditoría del Sistema", contenido: "<p>Registro de actividades para forense y cumplimiento:</p><ul style='padding-left:1.5rem;'><li><strong>Linux Audit Daemon (auditd):</strong> Permite definir reglas granulares para registrar accesos a archivos específicos, cambios en permisos o ejecuciones de comandos privilegiados (ej. <code>auditctl -w /etc/shadow -p wa -k shadow_changes</code>).</li><li><strong>Windows Advanced Audit Policy:</strong> Registra intentos de inicio de sesión, cambios en políticas, uso de privilegios y acceso a objetos.</li><li><strong>Centralización:</strong> Estos logs deben enviarse a un SIEM para evitar que un atacante los borre localmente.</li></ul>" },
        { titulo: "5.5 Seguridad en Contenedores", contenido: "<p>Los contenedores no son inherentemente seguros:</p><ul style='padding-left:1.5rem;'><li><strong>Imágenes mínimas:</strong> Usar imágenes base como Alpine o distroless para reducir la superficie de ataque.</li><li><strong>No ejecutar como root:</strong> Configurar el Dockerfile con <code>USER</code> para que el proceso dentro del contenedor no tenga privilegios de root.</li><li><strong>Escaneo de imágenes:</strong> Herramientas como Clair o Trivy escanean las imágenes en busca de vulnerabilidades antes de desplegarlas.</li><li><strong>Read-only root filesystem:</strong> Montar el sistema de archivos del contenedor como solo lectura, usando volúmenes temporales (tmpfs) para lo que necesite escritura.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Proactivo", explicacion: "Previene vulnerabilidades antes de que sean explotadas." },
      { titulo: "Estandarizado", explicacion: "Basado en mejores prácticas de la industria (CIS, NIST)." },
      { titulo: "En profundidad", explicacion: "Múltiples capas de defensa (red, SO, aplicación)." },
      { titulo: "Auditable", explicacion: "Todas las acciones críticas quedan registradas." },
      { titulo: "Automatizable", explicacion: "Se puede verificar y aplicar con código (IaC)." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Reducción de riesgos", explicacion: "Cierra las puertas a ataques automatizados." },
        { titulo: "Cumplimiento", explicacion: "Requisito para normativas como ISO 27001 o PCI DSS." },
        { titulo: "Estabilidad", explicacion: "Desactivar servicios innecesarios mejora el rendimiento." },
        { titulo: "Forense", explicacion: "Los logs de auditoría permiten investigar incidentes." }
      ],
      desventajas: [
        { titulo: "Fricción operativa", explicacion: "Reglas estrictas pueden romper aplicaciones mal diseñadas." },
        { titulo: "Complejidad", explicacion: "Configurar SELinux o políticas de auditoría requiere conocimiento." },
        { titulo: "Mantenimiento", explicacion: "Los benchmarks se actualizan y requieren revisión periódica." },
        { titulo: "Falsos positivos", explicacion: "Las herramientas de escaneo pueden reportar vulnerabilidades no explotables." }
      ]
    },
    cuadroComparativo: {
      titulo: "Permisos Tradicionales vs. MAC (SELinux/AppArmor)",
      columnas: ["Característica", "Permisos Tradicionales (DAC)", "MAC (SELinux/AppArmor)"],
      filas: [
        ["Base de decisión", "Propietario y grupo del archivo", "Políticas de seguridad centralizadas"],
        ["Privilegio de root", "Root ignora todos los permisos", "Root también está sujeto a las políticas"],
        ["Granularidad", "Baja (r, w, x)", "Muy alta (etiquetas y contextos)"],
        ["Complejidad", "Baja", "Alta"],
        ["Uso típico", "Protección básica entre usuarios", "Aislamiento de procesos y defensa en profundidad"]
      ]
    },
    videos: [
      { titulo: "Aplicando CIS Benchmarks en Linux y Windows", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v5_1", duracion: "18:30" },
      { titulo: "SELinux explicado para administradores de sistemas", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v5_2", duracion: "16:45" },
      { titulo: "Auditoría de sistema con auditd en Linux", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v5_3", duracion: "14:20" },
      { titulo: "Mejores prácticas de seguridad en Docker", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v5_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-001-3ro-t3-6", modulo: "esp-001", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Monitoreo y Observabilidad Empresarial (ELK y Prometheus)",
    introduccion: "En entornos empresariales, no basta con saber que un servidor está 'caído'. Se necesita entender por qué, cuándo empezó y qué otros servicios afectó. La observabilidad combina métricas (Prometheus), logs (ELK Stack) y trazas para ofrecer una visión completa de la salud de la infraestructura.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La pila ELK (Elasticsearch, Logstash, Kibana) procesa billones de eventos al día en empresas como Netflix y Uber. Su capacidad de búsqueda en tiempo real permite a los ingenieros encontrar la aguja en el pajar entre millones de líneas de logs en milisegundos." },
    paraQueSirve: "• Centralizar y analizar logs de toda la infraestructura con ELK\n• Monitorear métricas de rendimiento en tiempo real con Prometheus\n• Crear dashboards ejecutivos y técnicos en Grafana\n• Configurar alertas inteligentes para detectar anomalías antes de que causen fallos\n• Prepararte para roles de SRE (Site Reliability Engineering)",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 La Pila ELK (Elastic Stack)", contenido: "<p>La solución estándar para gestión centralizada de logs:</p><ul style='padding-left:1.5rem;'><li><strong>Elasticsearch:</strong> Motor de búsqueda y análisis distribuido. Almacena los logs indexados para consultas rápidas.</li><li><strong>Logstash:</strong> Pipeline de procesamiento de datos. Recibe logs, los filtra, transforma (ej. extrae la IP de una cadena de texto) y los envía a Elasticsearch.</li><li><strong>Kibana:</strong> Interfaz web para visualizar los datos almacenados en Elasticsearch. Permite crear dashboards, gráficos y búsquedas complejas.</li><li><strong>Beats:</strong> Agentes ligeros instalados en los servidores (ej. Filebeat para logs, Metricbeat para métricas) que envían datos a Logstash o directamente a Elasticsearch.</li></ul>" },
        { titulo: "6.2 Prometheus y el ecosistema Cloud-Native", contenido: "<p>Complementa a ELK enfocándose en métricas numéricas:</p><ul style='padding-left:1.5rem;'><li><strong>Arquitectura Pull:</strong> Prometheus escrapea (scrape) las métricas de los endpoints cada 15-30 segundos.</li><li><strong>Exporters:</strong> Pequeños servicios que exponen métricas de sistemas que no lo hacen nativamente (Node Exporter para Linux, MySQL Exporter, etc.).</li><li><strong>PromQL:</strong> Lenguaje de consulta potente para calcular tasas, percentiles y agregaciones en tiempo real.</li><li><strong>Alertmanager:</strong> Recibe alertas de Prometheus, las agrupa, silencia y las enruta a canales como Slack, PagerDuty o email.</li></ul>" },
        { titulo: "6.3 Grafana: La capa de visualización unificada", contenido: "<p>Grafana se conecta a múltiples fuentes de datos (Elasticsearch, Prometheus, InfluxDB, bases de datos SQL):</p><ul style='padding-left:1.5rem;'><li><strong>Dashboards:</strong> Paneles personalizables con gráficos de series temporales, tablas, mapas de calor y estados.</li><li><strong>Variables:</strong> Permiten crear dashboards dinámicos (ej. un selector de 'servidor' que actualiza todos los gráficos del panel).</li><li><strong>Comunidad:</strong> Miles de dashboards pre-construidos disponibles en grafana.com/dashboards para importar y adaptar.</li></ul>" },
        { titulo: "6.4 Definición de Alertas Efectivas", contenido: "<p>Una mala alerta es peor que ninguna alerta (fatiga de alertas):</p><ul style='padding-left:1.5rem;'><li><strong>Síntomas vs. Causas:</strong> Alertar sobre 'la CPU está al 90%' es menos útil que alertar sobre 'la latencia de la aplicación superó los 500ms'. Alertar sobre el síntoma (impacto al usuario) es más efectivo.</li><li><strong>SEV (Severidad):</strong> Clasificar alertas en SEV1 (crítico, página al ingeniero inmediatamente), SEV2 (alto, revisar en el turno), SEV3 (bajo, crear ticket).</li><li><strong>Runbooks:</strong> Cada alerta debe tener un documento asociado que explique cómo diagnosticar y resolver el problema.</li></ul>" },
        { titulo: "6.5 Trazas Distribuidas (Distributed Tracing)", contenido: "<p>El tercer pilar de la observabilidad, crucial para microservicios:</p><ul style='padding-left:1.5rem;'><li>Permite seguir una sola petición de usuario a través de múltiples servicios (ej. Frontend -> API Gateway -> Servicio de Usuarios -> Base de Datos).</li><li>Herramientas como <strong>Jaeger</strong> o <strong>OpenTelemetry</strong> generan un 'Trace ID' único que viaja con la petición, permitiendo ver en qué servicio se gastó el tiempo y dónde ocurrió un error.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Centralizado", explicacion: "Toda la telemetría en un solo lugar." },
      { titulo: "En tiempo real", explicacion: "Detección y visualización instantánea." },
      { titulo: "Escalable", explicacion: "Maneja terabytes de datos de miles de nodos." },
      { titulo: "Correlacionable", explicacion: "Permite cruzar logs, métricas y trazas." },
      { titulo: "Acción", explicacion: "Alertas que impulsan la respuesta a incidentes." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Visibilidad total", explicacion: "Entendimiento profundo del comportamiento del sistema." },
        { titulo: "Detección temprana", explicacion: "Identifica problemas antes de que afecten a los usuarios." },
        { titulo: "Diagnóstico rápido", explicacion: "Reduce el MTTR (Mean Time To Resolution)." },
        { titulo: "Toma de decisiones", explicacion: "Datos objetivos para planificar capacidad y mejoras." }
      ],
      desventajas: [
        { titulo: "Costo de almacenamiento", explicacion: "Guardar todos los logs y métricas es costoso." },
        { titulo: "Complejidad", explicacion: "Mantener el stack de observabilidad requiere expertise." },
        { titulo: "Ruido", explicacion: "Sin una buena configuración, genera demasiadas alertas." },
        { titulo: "Curva de aprendizaje", explicacion: "Aprender PromQL o consultas de Kibana toma tiempo." }
      ]
    },
    cuadroComparativo: {
      titulo: "Métricas vs. Logs vs. Trazas",
      columnas: ["Pilar", "Qué responde", "Ejemplo de herramienta", "Volumen de datos"],
      filas: [
        ["Métricas", "¿El sistema está sano?", "Prometheus, Datadog", "Bajo (números agregados)"],
        ["Logs", " ¿Qué ocurrió exactamente?, ELK Stack, Loki", "Muy alto (texto detallado)"],
        ["Trazas", "¿Dónde ocurrió el problema?", "Jaeger, OpenTelemetry", "Medio (eventos de una petición)"]
      ]
    },
    videos: [
      { titulo: "Pila ELK: Instalación y configuración básica", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v6_1", duracion: "22:30" },
      { titulo: "Prometheus y Grafana: Monitoreo moderno", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v6_2", duracion: "20:45" },
      { titulo: "Diseño de alertas efectivas y runbooks", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v6_3", duracion: "16:20" },
      { titulo: "Introducción a Trazas Distribuidas con Jaeger", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v6_4", duracion: "18:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-001-3ro-t3-7", modulo: "esp-001", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Estrategias Avanzadas de Backup y Recuperación",
    introduccion: "Un backup no verificado es como no tener backup. En entornos empresariales, las estrategias de respaldo deben ser automatizadas, inmutables y probadas regularmente. Este tema cubre herramientas profesionales y metodologías para garantizar la supervivencia de los datos ante cualquier escenario.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El ataque de ransomware 'WannaCry' en 2017 pudo haber sido mitigado en muchas empresas si hubieran tenido backups inmutables (que no se pueden modificar ni borrar) almacenados fuera de la red principal, ya que el ransomware busca y cifra primero los backups accesibles." },
    paraQueSirve: "• Diseñar estrategias de backup que cumplan con RTO y RPO exigentes\n• Implementar soluciones profesionales como Veeam o Proxmox Backup Server\n• Garantizar la inmutabilidad de los datos contra ransomware\n• Automatizar y documentar pruebas de restauración\n• Prepararte para roles de administración de sistemas y continuidad de negocio",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 La Regla 3-2-1-1-0", contenido: "<p>La evolución moderna de la clásica regla 3-2-1:</p><ul style='padding-left:1.5rem;'><li><strong>3</strong> copias de los datos (1 original + 2 backups).</li><li><strong>2</strong> medios de almacenamiento diferentes (ej. disco local + cinta o nube).</li><li><strong>1</strong> copia fuera del sitio (off-site).</li><li><strong>1</strong> copia inmutable o air-gapped (desconectada físicamente o con protección contra borrado).</li><li><strong>0</strong> errores en las verificaciones y pruebas de restauración.</li></ul>" },
        { titulo: "7.2 Soluciones de Backup Empresarial", contenido: "<p>Herramientas profesionales que superan a los scripts manuales:</p><ul style='padding-left:1.5rem;'><li><strong>Veeam Backup & Replication:</strong> Estándar de la industria para entornos virtualizados (VMware, Hyper-V) y físicos. Ofrece deduplicación, compresión y restauración a nivel de archivo o instancia completa.</li><li><strong>Proxmox Backup Server (PBS):</strong> Solución open-source integrada con Proxmox VE. Destaca por su deduplicación a nivel de chunk (ahorra mucho espacio) y velocidad de restauración.</li><li><strong>BorgBackup / Restic:</strong> Herramientas de línea de comandos para Linux con deduplicación y cifrado, ideales para servidores y estaciones de trabajo.</li></ul>" },
        { titulo: "7.3 Inmutabilidad y Protección contra Ransomware", contenido: "<p>Los atacantes modernos buscan y destruyen los backups antes de cifrar los datos:</p><ul style='padding-left:1.5rem;'><li><strong>Almacenamiento inmutable:</strong> Tecnologías como AWS S3 Object Lock, Wasabi o repositorios 'hardened' en Linux que impiden modificar o borrar archivos durante un período definido, incluso para el usuario root.</li><li><strong>Air-gapping:</strong> Copias en cintas magnéticas o discos desconectados de la red, que se conectan solo durante la ventana de backup.</li><li><strong>Segregación de credenciales:</strong> La cuenta que ejecuta el backup no debe tener permisos para borrar los datos de destino.</li></ul>" },
        { titulo: "7.4 Automatización y Verificación", contenido: "<p>Un backup sin prueba es una esperanza, no una estrategia:</p><ul style='padding-left:1.5rem;'><li><strong>Verificación automatizada:</strong> Herramientas como Veeam SureBackup inician la VM respaldada en un entorno aislado, verifican que el SO arranque, que los servicios críticos (ej. SQL Server) respondan y envían un reporte de éxito.</li><li><strong>Simulacros programados:</strong> Restaurar aleatoriamente un archivo, una base de datos o una VM completa cada trimestre para validar el procedimiento.</li><li><strong>Alertas de fallo:</strong> Integración con sistemas de monitoreo para alertar inmediatamente si un trabajo de backup falla.</li></ul>" },
        { titulo: "7.5 Documentación del Procedimiento de Restauración", contenido: "<p>En un desastre, el estrés es alto. La documentación debe ser clara:</p><ul style='padding-left:1.5rem;'><li>Pasos detallados para acceder al repositorio de backup.</li><li>Comandos o interfaz exacta para iniciar la restauración.</li><li>Lista de verificación post-restauración (verificar conectividad, integridad de datos, permisos).</li><li>Contactos de emergencia y escalado.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Automatizado", explicacion: "Sin intervención manual diaria." },
      { titulo: "Verificado", explicacion: "Comprobación automática de integridad." },
      { titulo: "Inmutable", explicacion: "Protegido contra modificación o borrado malicioso." },
      { titulo: "Eficiente", explicacion: "Uso de deduplicación y compresión." },
      { titulo: "Documentado", explicacion: "Procedimientos claros para situaciones de crisis." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Supervivencia", explicacion: "Garantiza la continuidad del negocio ante desastres." },
        { titulo: "Cumplimiento", explicacion: "Satisface requisitos legales de retención de datos." },
        { titulo: "Tranquilidad", explicacion: "Saber que los datos están seguros y probados." },
        { titulo: "Eficiencia", explicacion: "La deduplicación reduce drásticamente los costos de almacenamiento." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Soluciones empresariales y almacenamiento inmutable tienen precio." },
        { titulo: "Complejidad", explicacion: "Configurar y mantener la infraestructura de backup requiere conocimiento." },
        { titulo: "Ventana de backup", explicacion: "Grandes volúmenes de datos pueden tardar en respaldarse." },
        { titulo: "Falsa seguridad", explicacion: "Si no se prueba la restauración, el backup puede ser inútil." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de Soluciones de Backup",
      columnas: ["Solución", "Entorno ideal", "Ventaja principal", "Desventaja"],
      filas: [
        ["Scripts manuales (tar/rsync)", "Servidores Linux pequeños", "Gratis y flexible", "Propenso a errores humanos, sin verificación"],
        ["Proxmox Backup Server", "Entornos Proxmox VE", "Deduplicación rápida, open-source", "Específico del ecosistema Proxmox"],
        ["Veeam B&R", "Empresas con VMware/Hyper-V", "Verificación automatizada (SureBackup), soporte amplio", "Licenciamiento costoso"],
        ["Backup en la nube (SaaS)", "Oficinas remotas, PYMES", "Sin mantenimiento de hardware, off-site nativo", "Costo recurrente, depende del ancho de banda"]
      ]
    },
    videos: [
      { titulo: "La regla 3-2-1-1-0 explicada", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v7_1", duracion: "14:30" },
      { titulo: "Introducción a Proxmox Backup Server", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v7_2", duracion: "18:45" },
      { titulo: "Veeam SureBackup: Verificación automatizada de backups", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v7_3", duracion: "16:20" },
      { titulo: "Cómo proteger tus backups contra Ransomware", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v7_4", duracion: "15:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-001-3ro-t3-8", modulo: "esp-001", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Tuning y Optimización de Rendimiento",
    introduccion: "Cuando un sistema se vuelve lento, la solución no es siempre 'comprar más hardware'. El 'tuning' o ajuste fino del sistema operativo, la red y las aplicaciones permite exprimir al máximo los recursos existentes, resolviendo cuellos de botella y mejorando la experiencia del usuario final.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un mal ajuste de los parámetros de red TCP/IP en Linux puede limitar el rendimiento de una conexión de 10 Gbps a menos de 1 Gbps. Ajustes como el tamaño de la ventana TCP (TCP Window Size) y el 'TCP BBR' pueden multiplicar el rendimiento sin cambiar el hardware." },
    paraQueSirve: "• Identificar y resolver cuellos de botella de CPU, RAM, disco y red\n• Ajustar parámetros del kernel de Linux para cargas de trabajo específicas\n• Optimizar el rendimiento de bases de datos y servidores web\n• Utilizar herramientas de profiling para analizar el comportamiento del sistema\n• Prepararte para roles de ingeniería de rendimiento y SRE",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Metodología de Optimización", contenido: "<p>No se optimiza a ciegas:</p><ol style='padding-left:1.5rem;'><li><strong>Medir:</strong> Establecer una línea base (baseline) del rendimiento actual.</li><li><strong>Identificar:</strong> Usar herramientas de monitoreo para encontrar el cuello de botella (¿Es CPU, I/O de disco, red o memoria?).</li><li><strong>Formular:</strong> Proponer un cambio específico basado en el diagnóstico.</li><li><strong>Aplicar:</strong> Implementar el cambio en un entorno de pruebas.</li><li><strong>Verificar:</strong> Medir nuevamente y comparar con la línea base.</li></ol>" },
        { titulo: "8.2 Optimización de Recursos en Linux", contenido: "<p>Ajustes a nivel de sistema operativo:</p><ul style='padding-left:1.5rem;'><li><strong>Swappiness:</strong> Controla la tendencia del kernel a usar la memoria swap. Reducirlo (ej. a 10) en servidores con mucha RAM evita el swapping innecesario que degrada el rendimiento.</li><li><strong>Overcommit de memoria:</strong> Permite al kernel asignar más memoria virtual de la que físicamente existe, útil para aplicaciones que reservan memoria pero no la usan toda (ej. bases de datos).</li><li><strong>Planificadores de E/S (I/O Schedulers):</strong> Elegir 'none' o 'mq-deadline' para discos NVMe/SSD, en lugar de 'cfq' diseñado para discos giratorios.</li></ul>" },
        { titulo: "8.3 Optimización de Red", contenido: "<p>Parámetros de red en <code>/etc/sysctl.conf</code>:</p><ul style='padding-left:1.5rem;'><li><strong>TCP BBR:</strong> Algoritmo de control de congestión moderno de Google que mejora drásticamente el rendimiento en redes con pérdida de paquetes o alta latencia.</li><li><strong>Sombreros de red (Socket Buffers):</strong> Aumentar <code>rmem_max</code> y <code>wmem_max</code> para permitir mayores velocidades de transferencia en redes de alta velocidad (10Gbps+).</li><li><strong>Conexiones simultáneas:</strong> Ajustar <code>somaxconn</code> y <code>tcp_max_syn_backlog</code> para servidores web que manejan miles de conexiones concurrentes.</li></ul>" },
        { titulo: "8.4 Optimización de Aplicaciones", contenido: "<p>El tuning del SO es inútil si la aplicación está mal configurada:</p><ul style='padding-left:1.5rem;'><li><strong>Servidores Web (Nginx/Apache):</strong> Ajustar el número de workers, habilitar compresión Gzip, configurar caché de navegador y caché de objetos (Redis/Memcached).</li><li><strong>Bases de Datos (PostgreSQL/MySQL):</strong> Ajustar el tamaño del buffer pool, los logs de escritura (WAL) y las conexiones máximas según la RAM disponible.</li><li><strong>Contenedores:</strong> Asignar requests y limits adecuados en Kubernetes para evitar la contención de recursos entre Pods.</li></ul>" },
        { titulo: "8.5 Herramientas de Profiling", contenido: "<p>Para análisis profundo del rendimiento:</p><ul style='padding-left:1.5rem;'><li><strong>eBPF y bcc-tools:</strong> Tecnología del kernel de Linux que permite ejecutar programas de sondeo de forma segura y eficiente, proporcionando visibilidad en tiempo real sin sobrecargar el sistema.</li><li><strong>perf:</strong> Herramienta de Linux para profiling de hardware y software, útil para identificar funciones de código que consumen mucha CPU.</li><li><strong>strace:</strong> Rastrea las llamadas al sistema (system calls) de un proceso, útil para diagnosticar por qué un programa se bloquea o es lento.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Basado en datos", explicacion: "Las decisiones se toman con métricas, no con suposiciones." },
      { titulo: "Incremental", explicacion: "Se realiza un cambio a la vez para medir su impacto." },
      { titulo: "Específico", explicacion: "No existen recetas mágicas; depende de la carga de trabajo." },
      { titulo: "Reversible", explicacion: "Si un ajuste empeora el rendimiento, se debe poder deshacer." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de costos", explicacion: "Retrasa o elimina la necesidad de comprar más hardware." },
        { titulo: "Mejor experiencia", explicacion: "Aplicaciones más rápidas y responsivas." },
        { titulo: "Estabilidad", explicacion: "Un sistema bien ajustado maneja mejor los picos de carga." },
        { titulo: "Eficiencia energética", explicacion: "Menos recursos desperdiciados." }
      ],
      desventajas: [
        { titulo: "Riesgo", explicacion: "Un mal ajuste puede inestabilizar o colapsar el sistema." },
        { titulo: "Tiempo", explicacion: "El profiling y las pruebas requieren dedicación." },
        { titulo: "Complejidad", explicacion: "Entender el comportamiento del kernel y las apps es difícil." },
        { titulo: "Mantenimiento", explicacion: "Los ajustes óptimos pueden cambiar con actualizaciones del software." }
      ]
    },
    cuadroComparativo: {
      titulo: "Herramientas de Diagnóstico de Rendimiento",
      columnas: ["Herramienta", "Nivel", "Uso principal", "Complejidad"],
      filas: [
        ["top / htop", "Sistema", "Visión general rápida de CPU/RAM", "Baja"],
        ["iostat / vmstat", "Sistema", "Estadísticas de E/S de disco y memoria", "Media"],
        ["strace", "Proceso", "Rastrear llamadas al sistema de un programa", "Alta"],
        ["perf", "Kernel/Proceso", "Profiling de eventos de hardware y software", "Muy Alta"],
        ["eBPF / bcc-tools", "Kernel", "Análisis en tiempo real con bajo overhead", "Muy Alta"]
      ]
    },
    videos: [
      { titulo: "Metodología para resolver problemas de rendimiento", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v8_1", duracion: "16:30" },
      { titulo: "Tuning del kernel de Linux: sysctl y swappiness", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v8_2", duracion: "18:45" },
      { titulo: "Optimización de red con TCP BBR en Linux", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v8_3", duracion: "14:20" },
      { titulo: "Introducción al profiling con eBPF y bcc-tools", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v8_4", duracion: "20:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-001-3ro-t3-9", modulo: "esp-001", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Forense Digital Básica y Análisis de Incidentes",
    introduccion: "Cuando ocurre una brecha de seguridad, el pánico es el peor enemigo. El análisis forense digital proporciona un enfoque metódico y legalmente válido para investigar incidentes, contener la amenaza, erradicar la causa raíz y recuperar los sistemas, todo mientras se preserva la evidencia.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La regla más importante en la escena de un incidente de seguridad es: 'No apagues el equipo'. Apagar un servidor destruye la evidencia volátil (procesos en ejecución, conexiones de red, claves de cifrado en RAM) que es crucial para entender cómo ocurrió el ataque." },
    paraQueSirve: "• Aplicar la metodología de respuesta a incidentes (NIST/SANS)\n• Preservar la evidencia digital y la cadena de custodia\n• Analizar logs y artefactos del sistema para identificar el alcance de un ataque\n• Utilizar herramientas básicas de forense (Wireshark, Autopsy, comandos de Linux)\n• Prepararte para roles de analista de seguridad o respuesta a incidentes",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Fases de la Respuesta a Incidentes (NIST)", contenido: "<p>El marco del NIST (SP 800-61) define 4 fases:</p><ol style='padding-left:1.5rem;'><li><strong>Preparación:</strong> Tener herramientas, políticas y un equipo (CSIRT) listos antes de que ocurra el incidente.</li><li><strong>Detección y Análisis:</strong> Identificar la anomalía, determinar el alcance y priorizar la respuesta.</li><li><strong>Contención, Erradicación y Recuperación:</strong> Aislar el sistema afectado, eliminar la amenaza (malware, cuentas comprometidas) y restaurar los servicios de forma segura.</li><li><strong>Actividad Post-Incidente:</strong> Lecciones aprendidas, actualización de políticas y mejora de controles.</li></ol>" },
        { titulo: "9.2 Preservación de la Evidencia y Cadena de Custodia", contenido: "<p>La evidencia debe ser admisible en un tribunal:</p><ul style='padding-left:1.5rem;'><li><strong>Orden de volatilidad:</strong> Recopilar primero los datos más efímeros (registros, memoria RAM, procesos de red) antes que los persistentes (discos duros).</li><li><strong>Integridad:</strong> Calcular hashes criptográficos (MD5, SHA-256) de los discos o archivos capturados para demostrar que no fueron alterados.</li><li><strong>Cadena de custodia:</strong> Documento que registra quién tuvo acceso a la evidencia, cuándo y con qué propósito, desde la recolección hasta el juicio.</li></ul>" },
        { titulo: "9.3 Análisis de Artefactos en Linux", contenido: "<p>Dónde buscar pistas tras un compromiso:</p><ul style='padding-left:1.5rem;'><li><strong>Historial de comandos:</strong> <code>~/.bash_history</code> (aunque los atacantes suelen borrarlo).</li><li><strong>Logs de autenticación:</strong> <code>/var/log/auth.log</code> o <code>/var/log/secure</code> para ver intentos de login fallidos o éxitos inusuales.</li><li><strong>Tareas programadas:</strong> <code>crontab -l</code> y directorios <code>/etc/cron.*</code> para persistencia del atacante.</li><li><strong>Conexiones de red:</strong> <code>netstat -tulnp</code> o <code>ss -tulnp</code> para encontrar puertos abiertos o conexiones a IPs sospechosas.</li><li><strong>Archivos modificados recientemente:</strong> <code>find / -mtime -1</code> para buscar archivos alterados en el último día.</li></ul>" },
        { titulo: "9.4 Análisis de Tráfico de Red", contenido: "<p>Entender la comunicación del atacante:</p><ul style='padding-left:1.5rem;'><li><strong>Wireshark / tcpdump:</strong> Captura de paquetes para analizar el tráfico de red.</li><li><strong>Búsqueda de indicadores:</strong> Filtrar por direcciones IP sospechosas, puertos no estándar, o patrones de tráfico inusuales (ej. grandes volúmenes de datos salientes, indicativo de exfiltración).</li><li><strong>Análisis de PCAP:</strong> Guardar la captura para un análisis forense posterior sin alterar el sistema en vivo.</li></ul>" },
        { titulo: "9.5 Herramientas de Forense Digital", contenido: "<p>Software especializado para el análisis:</p><ul style='padding-left:1.5rem;'><li><strong>Autopsy / The Sleuth Kit:</strong> Plataforma de análisis forense de discos con interfaz gráfica. Permite recuperar archivos borrados, analizar la línea de tiempo y buscar palabras clave.</li><li><strong>Volatility:</strong> Framework de análisis forense de memoria RAM. Permite extraer contraseñas, procesos ocultos y claves de cifrado de un volcado de memoria.</li><li><strong>Live Response Scripts:</strong> Scripts personalizados que recopilan automáticamente la información crítica (red, procesos, logs) en un sistema comprometido antes de apagarlo.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Metódico", explicacion: "Sigue un proceso estructurado y repetible." },
      { titulo: "Legal", explicacion: "Cumple con los requisitos de admisibilidad de evidencia." },
      { titulo: "No invasivo", explicacion: "Minimiza la alteración del sistema original." },
      { titulo: "Documentado", explicacion: "Cada paso y hallazgo se registra detalladamente." },
      { titulo: "Objetivo", explicacion: "Basado en hechos y evidencia, no en suposiciones." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Contención", explicacion: "Evita que el ataque se propague a otros sistemas." },
        { titulo: "Aprendizaje", explicacion: "Permite fortalecer las defensas basándose en hechos reales." },
        { titulo: "Cumplimiento legal", explicacion: "Facilita acciones legales contra los atacantes." },
        { titulo: "Confianza", explicacion: "Demuestra a clientes y socios que se toma la seguridad en serio." }
      ],
      desventajas: [
        { titulo: "Costo", explicacion: "Las herramientas y el personal especializado son caros." },
        { titulo: "Tiempo", explicacion: "Un análisis forense profundo puede tardar días o semanas." },
        { titulo: "Complejidad", explicacion: "Requiere conocimientos profundos de sistemas operativos y redes." },
        { titulo: "Anti-forense", explicacion: "Los atacantes avanzados usan técnicas para borrar sus huellas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Respuesta a Incidentes vs. Pentesting",
      columnas: ["Aspecto", "Respuesta a Incidentes (Forense)", "Pentesting"],
      filas: [
        ["Momento", "Reactivo (después del ataque)", "Proactivo (antes del ataque)"],
        ["Objetivo", "Contener, erradicar y entender el ataque", "Encontrar vulnerabilidades explotables"],
        ["Estado del sistema", "Comprometido, inestable", "Estable, controlado"],
        ["Enfoque", "Preservar evidencia y cadena de custodia", "Explotar y documentar hallazgos"],
        ["Resultado", "Informe de incidente y lecciones aprendidas", "Informe de vulnerabilidades y recomendaciones"]
      ]
    },
    videos: [
      { titulo: "Fases de la respuesta a incidentes (NIST)", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v9_1", duracion: "18:30" },
      { titulo: "Preservación de evidencia y cadena de custodia", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v9_2", duracion: "16:45" },
      { titulo: "Análisis forense de memoria RAM con Volatility", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v9_3", duracion: "22:20" },
      { titulo: "Investigación de un servidor Linux comprometido", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v9_4", duracion: "24:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-001-3ro-t3-10", modulo: "esp-001", nivel: "3ro", trimestre: 3, unidad: 3,
    titulo: "Proyecto Final Integrador: Despliegue de Infraestructura Empresarial",
    introduccion: "Este tema no es teoría, es la culminación de todo lo aprendido en el módulo. El estudiante deberá diseñar, implementar, asegurar y documentar una infraestructura TI completa que simule un entorno empresarial real, integrando virtualización, automatización, redes, seguridad y monitoreo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En la industria, un 'Proyecto Integrador' o 'Capstone Project' es lo que los reclutadores valoran más en un portafolio. Demostrar que puedes llevar una idea desde el diseño en papel hasta una implementación funcional y documentada vale más que cualquier certificado teórico." },
    paraQueSirve: "• Integrar todos los conocimientos del módulo en un proyecto práctico\n• Desarrollar habilidades de diseño de arquitecturas de sistemas\n• Aplicar metodologías de trabajo profesional (IaC, CI/CD, documentación)\n• Crear un portafolio tangible para mostrar a futuros empleadores\n• Evaluar la preparación para el mundo laboral o la educación superior",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Definición del Escenario", contenido: "<p>El proyecto simula una empresa (ej. 'TechSolutions S.A.') que necesita:</p><ul style='padding-left:1.5rem;'><li>Un servidor de archivos y control de dominio (Windows Server o Samba en Linux).</li><li>Un servidor web con una aplicación interna (LAMP/LEMP stack en Linux).</li><li>Un sistema de monitoreo centralizado (Zabbix o Prometheus/Grafana).</li><li>Políticas de seguridad, backup y hardening aplicadas a todos los nodos.</li><li>Todo la infraestructura debe estar virtualizada (VirtualBox, KVM o Proxmox).</li></ul>" },
        { titulo: "10.2 Fases del Proyecto", contenido: "<ol style='padding-left:1.5rem;'><li><strong>Diseño:</strong> Diagrama de red (topología), asignación de recursos (CPU, RAM, Disco) y elección de tecnologías.</li><li><strong>Implementación:</strong> Despliegue de las máquinas virtuales, instalación de SO y servicios.</li><li><strong>Automatización:</strong> Uso de Ansible o scripts para la configuración inicial y hardening.</li><li><strong>Aseguramiento:</strong> Configuración de firewalls, usuarios, permisos y copias de seguridad.</li><li><strong>Documentación:</strong> Manual de instalación, configuración y procedimientos de operación.</li></ol>" },
        { titulo: "10.3 Criterios de Evaluación", contenido: "<p>El proyecto se evaluará sobre la base de:</p><ul style='padding-left:1.5rem;'><li><strong>Funcionalidad:</strong> ¿Los servicios funcionan y se comunican correctamente?</li><li><strong>Seguridad:</strong> ¿Se aplicaron principios de hardening y mínimos privilegios?</li><li><strong>Automatización:</strong> ¿Se utilizó IaC o scripting para reducir la configuración manual?</li><li><strong>Documentación:</strong> ¿Es clara, completa y profesional?</li><li><strong>Defensa oral:</strong> Capacidad del estudiante para explicar sus decisiones técnicas y resolver preguntas del evaluador.</li></ul>" },
        { titulo: "10.4 Herramientas Recomendadas", contenido: "<p>Stack tecnológico sugerido para el proyecto:</p><ul style='padding-left:1.5rem;'><li><strong>Virtualización:</strong> Proxmox VE, VirtualBox o VMware Workstation.</li><li><strong>Sistemas Operativos:</strong> Ubuntu Server 22.04 LTS, Debian 12, Windows Server 2022 Evaluation.</li><li><strong>Automatización:</strong> Ansible, Bash, Python.</li><li><strong>Monitoreo:</strong> Zabbix, Prometheus + Grafana.</li><li><strong>Documentación:</strong> Markdown, Draw.io (diagramas), Git (control de versiones del código del proyecto).</li></ul>" },
        { titulo: "10.5 Presentación y Portafolio", contenido: "<p>El entregable final no es solo la infraestructura funcionando, sino un portafolio profesional:</p><ul style='padding-left:1.5rem;'><li>Un repositorio de Git con el código de Ansible/Terraform y scripts.</li><li>Un documento PDF con la arquitectura, diagramas de red y manuales.</li><li>Una breve demostración en video o en vivo del sistema funcionando.</li><li>Este portafolio será la carta de presentación del estudiante para sus prácticas profesionales o primer empleo.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Práctico", explicacion: "Aplicación real de la teoría aprendida." },
      { titulo: "Integrador", explicacion: "Conecta virtualización, redes, SO y seguridad." },
      { titulo: "Profesional", explicacion: "Simula un entorno y metodologías de trabajo reales." },
      { titulo: "Evaluable", explicacion: "Criterios claros de funcionalidad, seguridad y documentación." },
      { titulo: "Portafolio", explicacion: "Genera un entregable tangible para la búsqueda de empleo." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Experiencia real", explicacion: "Cierra la brecha entre la teoría académica y la práctica laboral." },
        { titulo: "Confianza", explicacion: "Demuestra al estudiante que es capaz de construir sistemas complejos." },
        { titulo: "Diferenciación", explicacion: "Un buen proyecto integrador destaca en un currículum." },
        { titulo: "Retroalimentación", explicacion: "La defensa oral permite corregir conceptos erróneos." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "Requiere una dedicación significativa fuera del horario de clase." },
        { titulo: "Recursos", explicacion: "Necesita un equipo de cómputo con suficiente RAM y CPU para virtualizar." },
        { titulo: "Complejidad", explicacion: "Puede ser abrumador si no se planifica bien desde el inicio." },
        { titulo: "Dependencia", explicacion: "Fallas de hardware en el equipo del estudiante pueden retrasar el proyecto." }
      ]
    },
    cuadroComparativo: {
      titulo: "Enfoque Tradicional vs. Enfoque por Proyecto",
      columnas: ["Aspecto", "Examen Teórico Tradicional", "Proyecto Integrador Práctico"],
      filas: [
        ["Evaluación de", "Memoria y comprensión de conceptos", "Aplicación, resolución de problemas y diseño"],
        ["Entregable", "Papel con respuestas", "Infraestructura funcionando + código + documentación"],
        ["Habilidad desarrollada", "Aprobar exámenes", "Construir sistemas reales"],
        ["Valor para el empleador", "Bajo", "Muy alto (demuestra capacidad)"],
        ["Trabajo en equipo", "Raro o prohibido", "Frecuente y fomentado (simula la realidad)"]
      ]
    },
    videos: [
      { titulo: "Cómo estructurar tu proyecto final de TI", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v10_1", duracion: "16:30" },
      { titulo: "Diseño de arquitecturas de red con Draw.io", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v10_2", duracion: "14:45" },
      { titulo: "Creación de un portafolio técnico en GitHub", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v10_3", duracion: "18:20" },
      { titulo: "Consejos para la defensa oral de tu proyecto", url: "https://www.youtube.com/watch?v=esp001_3ro_t3_v10_4", duracion: "12:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-3ro-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];