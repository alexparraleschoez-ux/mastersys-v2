/**
 * ESP-001: Sistemas Operativos y Aplicaciones
 * Nivel: 2do BTI | Trimestre 3
 * 10 temas de Virtualización: Creación y Gestión de Máquinas Virtuales
 */

export const temasEsp001_2do_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-001-2do-t3-1", modulo: "esp-001", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Introducción a la virtualización y tipos de hipervisores",
    introduccion: "La virtualización es la tecnología que permite crear versiones virtuales de recursos físicos, como servidores, almacenamiento o redes. En lugar de tener un sistema operativo instalado directamente en el hardware, un software llamado 'hipervisor' permite ejecutar múltiples sistemas operativos (huéspedes) de forma aislada en una sola máquina física (anfitrión). Esto revolucionó la TI al maximizar el uso del hardware.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Antes de la virtualización, los servidores se utilizaban al 10-15% de su capacidad porque cada uno ejecutaba una sola aplicación. Con la virtualización, ese mismo hardware puede ejecutar 10, 20 o más máquinas virtuales, elevando la utilización al 80% o más y ahorrando enormes cantidades de energía y espacio." },
    paraQueSirve: "• Comprender los fundamentos de la virtualización\n• Diferenciar entre hipervisores de Tipo 1 y Tipo 2\n• Entender las ventajas de consolidación de servidores\n• Prepararte para administrar entornos de nube y centros de datos\n• Saber cuándo usar una VM en lugar de hardware físico",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 ¿Qué es la virtualización?", contenido: "<p>Es la creación de una versión virtual (en lugar de real) de algo, como un sistema operativo, un servidor, un dispositivo de almacenamiento o recursos de red. El componente clave es el <strong>hipervisor</strong> (o Monitor de Máquina Virtual, VMM), que gestiona y asigna los recursos físicos (CPU, RAM, disco) a las máquinas virtuales (VMs).</p>" },
        { titulo: "1.2 Hipervisor de Tipo 1 (Bare Metal)", contenido: "<p>Se instala <strong>directamente sobre el hardware físico</strong>, sin un sistema operativo anfitrión intermedio. Actúa como un SO ligero y especializado.</p><ul style='padding-left:1.5rem;'><li><strong>Ventajas:</strong> Máximo rendimiento, seguridad y eficiencia.</li><li><strong>Desventajas:</strong> Requiere hardware dedicado, configuración más compleja.</li><li><strong>Ejemplos:</strong> VMware ESXi, Microsoft Hyper-V (modo núcleo), Proxmox VE, Xen, KVM.</li><li><strong>Uso:</strong> Centros de datos, servidores empresariales, nube.</li></ul>" },
        { titulo: "1.3 Hipervisor de Tipo 2 (Hosted)", contenido: "<p>Se instala como una <strong>aplicación de software sobre un sistema operativo anfitrión</strong> existente (como Windows, macOS o Linux).</p><ul style='padding-left:1.5rem;'><li><strong>Ventajas:</strong> Fácil de instalar y usar, ideal para pruebas y desarrollo.</li><li><strong>Desventajas:</strong> Menor rendimiento debido a la sobrecarga del SO anfitrión.</li><li><strong>Ejemplos:</strong> Oracle VirtualBox, VMware Workstation, Parallels Desktop.</li><li><strong>Uso:</strong> Estaciones de trabajo, laboratorios de pruebas, usuarios finales.</li></ul>" },
        { titulo: "1.4 Componentes de una Máquina Virtual", contenido: "<p>Una VM se compone de archivos que representan su hardware virtual:</p><ul style='padding-left:1.5rem;'><li><strong>Archivos de disco virtual:</strong> (.vmdk, .vdi, .vhdx) que actúan como el disco duro.</li><li><strong>Archivo de configuración:</strong> (.vmx, .vbox) que define la CPU, RAM y red asignada.</li><li><strong>Archivos de estado/snapshot:</strong> Guardan el estado de la VM en un momento dado.</li></ul>" },
        { titulo: "1.5 Ventajas de la virtualización", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Consolidación:</strong> Menos servidores físicos, menos consumo energético.</li><li><strong>Aislamiento:</strong> Si una VM falla o se infecta, no afecta a las demás ni al anfitrión.</li><li><strong>Portabilidad:</strong> Una VM es solo un conjunto de archivos, fácil de mover o copiar.</li><li><strong>Recuperación ante desastres:</strong> Las VMs se pueden respaldar y restaurar rápidamente.</li><li><strong>Pruebas seguras:</strong> Entornos aislados para probar software o configuraciones riesgosas.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Abstracción", explicacion: "Separa el SO del hardware subyacente." },
      { titulo: "Aislamiento", explicacion: "Las VMs no interfieren entre sí." },
      { titulo: "Encapsulación", explicacion: "Toda la VM se guarda en archivos." },
      { titulo: "Independencia", explicacion: "No depende de un hardware específico." },
      { titulo: "Escalabilidad", explicacion: "Fácil agregar o quitar recursos." },
      { titulo: "Eficiencia", explicacion: "Maximiza el uso del hardware físico." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Ahorro de costos", explicacion: "Menos hardware, menos energía, menos espacio." },
        { titulo: "Agilidad", explicacion: "Despliegue de nuevos servidores en minutos." },
        { titulo: "Disponibilidad", explicacion: "Migración en vivo y recuperación rápida." },
        { titulo: "Seguridad", explicacion: "Aislamiento de cargas de trabajo." }
      ],
      desventajas: [
        { titulo: "Sobrecarga (Overhead)", explicacion: "Pérdida leve de rendimiento respecto al hardware nativo." },
        { titulo: "Complejidad", explicacion: "Requiere nuevas habilidades de administración." },
        { titulo: "Punto único de fallo", explicacion: "Si el servidor físico cae, caen todas sus VMs." },
        { titulo: "Costo de licencias", explicacion: "El software de virtualización empresarial puede ser costoso." }
      ]
    },
    cuadroComparativo: {
      titulo: "Hipervisor Tipo 1 vs. Tipo 2",
      columnas: ["Característica", "Tipo 1 (Bare Metal)", "Tipo 2 (Hosted)"],
      filas: [
        ["Ubicación", "Directamente sobre el hardware", "Sobre un SO anfitrión"],
        ["Rendimiento", "Alto (casi nativo)", "Medio (con sobrecarga)"],
        ["Uso típico", "Producción, servidores, nube", "Pruebas, desarrollo, escritorio"],
        ["Ejemplos", "VMware ESXi, Proxmox", "VirtualBox, VMware Workstation"],
        ["Costo", "Generalmente alto", "Gratuito o bajo costo"],
        ["Facilidad de uso", "Requiere conocimientos avanzados", "Fácil de instalar y usar"]
      ]
    },
    videos: [
      { titulo: "¿Qué es la virtualización y cómo funciona?", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v1_1", duracion: "12:30" },
      { titulo: "Hipervisores Tipo 1 vs Tipo 2 explicados", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v1_2", duracion: "10:45" },
      { titulo: "Ventajas de la virtualización en empresas", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v1_3", duracion: "14:20" },
      { titulo: "Arquitectura de una Máquina Virtual", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v1_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-001-2do-t3-2", modulo: "esp-001", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Herramientas de virtualización: VirtualBox, VMware Workstation y Hyper-V",
    introduccion: "Existen diversas herramientas de virtualización, cada una con sus fortalezas. Para entornos de escritorio y aprendizaje, Oracle VirtualBox y VMware Workstation son los reyes. En entornos Windows profesionales, Hyper-V es una opción nativa y potente. Conocer sus diferencias te permite elegir la herramienta adecuada para cada tarea.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "VirtualBox es de código abierto y gratuito, lo que lo hace increíblemente popular en educación. Sin embargo, VMware Workstation Pro se volvió recientemente gratuito para uso personal, cambiando el panorama de la virtualización de escritorio." },
    paraQueSirve: "• Instalar y configurar las principales herramientas de virtualización\n• Elegir la herramienta adecuada según el sistema operativo anfitrión\n• Habilitar características de virtualización en la BIOS/UEFI\n• Gestionar máquinas virtuales en entornos de escritorio\n• Prepararte para usar hipervisores empresariales",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 Oracle VM VirtualBox", contenido: "<p>Desarrollado por Oracle, es el hipervisor de Tipo 2 <strong>más popular y gratuito</strong>.</p><ul style='padding-left:1.5rem;'><li><strong>Multiplataforma:</strong> Funciona en Windows, Linux, macOS y Solaris.</li><li><strong>Formatos:</strong> Usa .vdi por defecto, pero soporta .vmdk (VMware) y .vhd (Hyper-V).</li><li><strong>Características:</strong> Snapshots, carpetas compartidas, portapapeles compartido, redes avanzadas.</li><li><strong>Ideal para:</strong> Estudiantes, laboratorios de pruebas, entornos de código abierto.</li></ul>" },
        { titulo: "2.2 VMware Workstation Pro / Player", contenido: "<p>El estándar de oro en virtualización de escritorio, desarrollado por Broadcom (tras adquirir VMware).</p><ul style='padding-left:1.5rem;'><li><strong>Rendimiento:</strong> Generalmente superior a VirtualBox, con mejor aceleración 3D.</li><li><strong>Compatibilidad:</strong> Excelente soporte para SO Windows y Linux modernos.</li><li><strong>Características:</strong> Clonación vinculada, redes virtuales avanzadas, integración con vSphere.</li><li><strong>Costo:</strong> Workstation Pro ahora es <strong>gratuito para uso personal</strong>.</li></ul>" },
        { titulo: "2.3 Microsoft Hyper-V", contenido: "<p>Hipervisor de Tipo 1 (con un componente de Tipo 2 para la gestión) <strong>nativo en Windows</strong> (versiones Pro, Enterprise y Education).</p><ul style='padding-left:1.5rem;'><li><strong>Activación:</strong> Se habilita desde 'Activar o desactivar características de Windows'.</li><li><strong>Rendimiento:</strong> Muy alto, ya que corre a nivel de núcleo.</li><li><strong>Limitaciones:</strong> No disponible en Windows Home (sin trucos), menos soporte para SO Linux de escritorio con GUI fluida (aunque ha mejorado).</li><li><strong>Ideal para:</strong> Desarrolladores Windows, laboratorios con Windows Server, contenedores Docker.</li></ul>" },
        { titulo: "2.4 Requisitos previos de hardware", contenido: "<p>Para que cualquier hipervisor funcione, el hardware debe soportarlo:</p><ul style='padding-left:1.5rem;'><li><strong>Intel:</strong> Tecnología VT-x (Virtualization Technology).</li><li><strong>AMD:</strong> Tecnología AMD-V.</li><li><strong>SLAT:</strong> Second Level Address Translation (requerido por Hyper-V y versiones modernas de VMware/VirtualBox).</li></ul><p>⚠️ <strong>Importante:</strong> Estas opciones deben estar <strong>habilitadas en la BIOS/UEFI</strong> del equipo anfitrión.</p>" },
        { titulo: "2.5 Comparativa y elección", contenido: "<p>Criterios para elegir:</p><ul style='padding-left:1.5rem;'><li><strong>Presupuesto cero y multiplataforma:</strong> VirtualBox.</li><li><strong>Máximo rendimiento en escritorio:</strong> VMware Workstation.</li><li><strong>Entorno 100% Windows y desarrollo:</strong> Hyper-V.</li><li><strong>Producción empresarial:</strong> VMware ESXi, Proxmox o Hyper-V Server.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Accesibilidad", explicacion: "Opciones gratuitas y de código abierto disponibles." },
      { titulo: "Rendimiento", explicacion: "Varía según la herramienta y la configuración." },
      { titulo: "Compatibilidad", explicacion: "Soporte para múltiples SO huéspedes." },
      { titulo: "Funciones avanzadas", explicacion: "Snapshots, redes virtuales, portapapeles compartido." },
      { titulo: "Dependencia de hardware", explicacion: "Requiere VT-x/AMD-V habilitado." },
      { titulo: "Ecosistema", explicacion: "Integración con herramientas de desarrollo y nube." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Variedad", explicacion: "Múltiples herramientas para diferentes necesidades." },
        { titulo: "Gratuidad", explicacion: "Opciones potentes sin costo para uso personal." },
        { titulo: "Facilidad", explicacion: "Interfaces gráficas intuitivas." },
        { titulo: "Comunidad", explicacion: "Amplio soporte y tutoriales en línea." }
      ],
      desventajas: [
        { titulo: "Conflicto", explicacion: "Hyper-V y VirtualBox/VMware a veces entran en conflicto." },
        { titulo: "Recursos", explicacion: "Consumen RAM y CPU del equipo anfitrión." },
        { titulo: "Limitaciones de SO", explicacion: "Algunas herramientas no soportan bien ciertos SO huéspedes." },
        { titulo: "Curva de aprendizaje", explicacion: "Funciones avanzadas requieren estudio." }
      ]
    },
    cuadroComparativo: {
      titulo: "VirtualBox vs. VMware Workstation vs. Hyper-V",
      columnas: ["Característica", "VirtualBox", "VMware Workstation", "Hyper-V"],
      filas: [
        ["Tipo", "Tipo 2", "Tipo 2", "Tipo 1 (híbrido)"],
        ["Costo", "Gratuito (Open Source)", "Gratuito (Uso personal)", "Incluido en Windows Pro"],
        ["Rendimiento", "Bueno", "Excelente", "Excelente"],
        ["SO Anfitrión", "Win, Linux, Mac", "Win, Linux", "Solo Windows"],
        ["Facilidad de uso", "Alta", "Alta", "Media"],
        ["Uso ideal", "Aprendizaje, multiplataforma", "Rendimiento en escritorio", "Desarrollo Windows, servidores"]
      ]
    },
    videos: [
      { titulo: "Instalar y configurar Oracle VirtualBox", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v2_1", duracion: "15:30" },
      { titulo: "VMware Workstation Pro: guía de inicio", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v2_2", duracion: "14:45" },
      { titulo: "Cómo habilitar Hyper-V en Windows 10/11", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v2_3", duracion: "10:20" },
      { titulo: "Habilitar VT-x / AMD-V en la BIOS", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v2_4", duracion: "08:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-001-2do-t3-3", modulo: "esp-001", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Creación y configuración de una Máquina Virtual paso a paso",
    introduccion: "Crear una máquina virtual es un proceso sistemático que implica definir sus recursos de hardware virtual y seleccionar el sistema operativo que ejecutará. Aunque los asistentes varían según la herramienta (VirtualBox, VMware, Hyper-V), los conceptos fundamentales son universales. Dominar este proceso es la habilidad práctica más importante en virtualización.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cuando creas una VM, no estás reservando espacio físico real en el disco de inmediato si usas un disco 'dinámico' o 'de crecimiento dinámico'. El archivo del disco virtual empieza pequeño (unos pocos MB) y crece a medida que el SO huésped escribe datos, hasta alcanzar el tamaño máximo definido." },
    paraQueSirve: "• Crear máquinas virtuales desde cero en cualquier hipervisor\n• Configurar correctamente el hardware virtual (CPU, RAM, Disco)\n• Instalar un sistema operativo huésped (Guest OS)\n• Instalar las 'Guest Additions' o 'VMware Tools' para mejorar el rendimiento\n• Preparar entornos de prueba y desarrollo",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Planificación de la VM", contenido: "<p>Antes de crear la VM, define:</p><ul style='padding-left:1.5rem;'><li><strong>SO Huésped:</strong> ¿Windows 11, Ubuntu, Windows Server?</li><li><strong>Recursos:</strong> ¿Cuánta RAM y CPU puedes asignar sin afectar al anfitrión? (Regla: deja al menos 4 GB de RAM y 2 núcleos para el anfitrión).</li><li><strong>Almacenamiento:</strong> ¿Cuánto espacio necesita el SO y las aplicaciones?</li><li><strong>Red:</strong> ¿Necesita acceso a internet o debe estar aislada?</li></ul>" },
        { titulo: "3.2 Asistente de creación (Ej. VirtualBox/VMware)", contenido: "<p>Pasos típicos en el asistente:</p><ol style='padding-left:1.5rem;'><li><strong>Nombre y SO:</strong> Asignar un nombre y seleccionar el tipo y versión del SO (esto ajusta configuraciones óptimas automáticamente).</li><li><strong>Memoria RAM:</strong> Deslizar o escribir la cantidad (ej. 2048 MB, 4096 MB).</li><li><strong>Disco duro:</strong> Crear un nuevo disco virtual. Elegir entre <strong>Reservado dinámicamente</strong> (crece según necesidad, recomendado) o <strong>Tamaño fijo</strong> (ocupa todo el espacio de inmediato, mejor rendimiento).</li><li><strong>Ubicación:</strong> Elegir dónde se guardarán los archivos de la VM (preferiblemente en un SSD).</li></ol>" },
        { titulo: "3.3 Ajustes avanzados de hardware", contenido: "<p>Antes de iniciar, revisa la configuración:</p><ul style='padding-left:1.5rem;'><li><strong>Sistema > Procesador:</strong> Asignar 2 o más núcleos de CPU para mejor rendimiento.</li><li><strong>Pantalla > Video:</strong> Aumentar la memoria de video (ej. 128 MB) y habilitar aceleración 3D si está disponible.</li><li><strong>Red:</strong> Configurar el adaptador (NAT es el predeterminado y más seguro).</li><li><strong>Almacenamiento:</strong> Montar la imagen ISO del instalador del SO en la unidad de CD/DVD virtual.</li></ul>" },
        { titulo: "3.4 Instalación del Sistema Operativo Huésped", contenido: "<p>Al iniciar la VM por primera vez, arrancará desde la ISO montada:</p><ol style='padding-left:1.5rem;'><li>El proceso es idéntico a instalar el SO en un PC físico.</li><li>Selecciona idioma, particiona el disco virtual (usualmente 'usar todo el disco' es lo más fácil en una VM).</li><li>Completa la instalación y reinicia la VM.</li><li><strong>Importante:</strong> Retira o desconecta la ISO del lector de CD virtual tras la instalación para que arranque desde el disco virtual.</li></ol>" },
        { titulo: "3.5 Instalación de Guest Additions / VMware Tools", contenido: "<p>Este es el paso <strong>más crucial</strong> post-instalación:</p><ul style='padding-left:1.5rem;'><li><strong>¿Qué son?</strong> Controladores y utilidades específicos para el entorno virtual.</li><li><strong>¿Qué mejoran?</strong> Resolución de pantalla dinámica, portapapeles compartido, carpetas compartidas, mejor rendimiento de video y ratón, sincronización de hora.</li><li><strong>¿Cómo se instalan?</strong> En el menú del hipervisor, seleccionar 'Insertar imagen de CD de Guest Additions' y ejecutar el instalador dentro del SO huésped.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Guiado", explicacion: "Asistentes paso a paso facilitan la creación." },
      { titulo: "Flexible", explicacion: "Recursos ajustables antes y después de la creación." },
      { titulo: "Aislado", explicacion: "No afecta al sistema anfitrión." },
      { titulo: "Repetible", explicacion: "Se pueden crear plantillas para despliegue rápido." },
      { titulo: "Portable", explicacion: "Los archivos de la VM se pueden mover a otro equipo." },
      { titulo: "Optimizable", explicacion: "Guest Additions mejoran drásticamente la experiencia." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Entorno aislado para probar software sospechoso." },
        { titulo: "Aprendizaje", explicacion: "Permite experimentar sin riesgo para el hardware real." },
        { titulo: "Consistencia", explicacion: "Entornos idénticos para desarrollo y pruebas." },
        { titulo: "Facilidad", explicacion: "Proceso altamente automatizado por los asistentes." }
      ],
      desventajas: [
        { titulo: "Consumo de recursos", explicacion: "La VM compite con el anfitrión por RAM y CPU." },
        { titulo: "Rendimiento gráfico", explicacion: "No es adecuado para gaming o edición de video pesada." },
        { titulo: "Complejidad de red", explicacion: "Configurar redes avanzadas puede ser confuso." },
        { titulo: "Dependencia", explicacion: "Si el anfitrión falla, la VM no está disponible." }
      ]
    },
    cuadroComparativo: {
      titulo: "Disco de tamaño fijo vs. Dinámico",
      columnas: ["Característica", "Tamaño Fijo", "Dinámico (Crecimiento dinámico)"],
      filas: [
        ["Espacio inicial", "Ocupa todo el tamaño definido", "Ocupa muy poco (MB)"],
        ["Rendimiento", "Ligeramente superior", "Ligeramente inferior"],
        ["Fragmentación", "Menor", "Mayor (con el tiempo)"],
        ["Flexibilidad", "Baja", "Alta"],
        ["Uso recomendado", "Bases de datos, alto rendimiento", "Pruebas, uso general, ahorro de espacio"]
      ]
    },
    videos: [
      { titulo: "Crear tu primera Máquina Virtual en VirtualBox", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v3_1", duracion: "18:30" },
      { titulo: "Instalar Windows 11 en una VM paso a paso", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v3_2", duracion: "20:45" },
      { titulo: "Cómo instalar Guest Additions en VirtualBox", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v3_3", duracion: "08:20" },
      { titulo: "VMware Tools: instalación y beneficios", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v3_4", duracion: "10:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-001-2do-t3-4", modulo: "esp-001", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Asignación de recursos: CPU, RAM y almacenamiento en VMs",
    introduccion: "Una máquina virtual no es mágica: sus recursos provienen del hardware físico del anfitrión. Una asignación incorrecta puede provocar que la VM sea lenta o, peor aún, que colapse el sistema anfitrión. Aprender a dimensionar y ajustar estos recursos es fundamental para un rendimiento óptimo.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Asignar demasiada RAM a una VM puede ser tan perjudicial como asignar muy poca. Si le das a la VM el 90% de la RAM de tu equipo, el sistema anfitrión comenzará a usar el archivo de paginación (swap) en el disco, lo que ralentizará drásticamente tanto al anfitrión como a la VM debido a la contención de E/S." },
    paraQueSirve: "• Dimensionar correctamente los recursos de una VM\n• Evitar la sobreasignación que degrada el rendimiento\n• Ajustar recursos en caliente (hot-add) cuando sea posible\n• Entender el concepto de sobrecompromiso (overcommit)\n• Optimizar el rendimiento general del entorno virtual",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Asignación de CPU (Procesador)", contenido: "<p>Los hipervisores asignan <strong>vCPUs</strong> (CPUs virtuales) que se mapean a los hilos (threads) o núcleos (cores) físicos del anfitrión.</p><ul style='padding-left:1.5rem;'><li><strong>Regla general:</strong> Asigna 1 vCPU para tareas ligeras, 2 vCPUs para SO modernos (Windows 10/11, Ubuntu con GUI).</li><li><strong>Sobreasignación (Overcommit):</strong> Puedes asignar más vCPUs en total a todas las VMs que las que tiene el anfitrión, porque no todas usan el 100% al mismo tiempo. Pero excederse causa contención y lentitud.</li><li><strong>Limitación:</strong> Una VM no puede tener más vCPUs que los núcleos físicos totales del anfitrión.</li></ul>" },
        { titulo: "4.2 Asignación de Memoria RAM", contenido: "<p>La RAM es el recurso más crítico y costoso.</p><ul style='padding-left:1.5rem;'><li><strong>Mínimos:</strong> 2 GB para Linux con GUI, 4 GB para Windows 10/11.</li><li><strong>Recomendado:</strong> 4-8 GB para un uso fluido en SO modernos.</li><li><strong>Ballooning:</strong> Técnica avanzada donde el hipervisor recupera dinámicamente RAM no utilizada de una VM para dársela a otra que la necesita (requiere Guest Additions/VMware Tools).</li><li><strong>Advertencia:</strong> Nunca asignes más del 70-80% de la RAM total del anfitrión a las VMs combinadas.</li></ul>" },
        { titulo: "4.3 Almacenamiento y Controladoras", contenido: "<p>El rendimiento del disco es a menudo el cuello de botella.</p><ul style='padding-left:1.5rem;'><li><strong>Tipo de disco:</strong> Siempre que sea posible, aloja las VMs en un <strong>SSD o NVMe</strong> del anfitrión. Un HDD hará que la VM sea extremadamente lenta.</li><li><strong>Controladora virtual:</strong> Usar controladoras SATA o SCSI/NVMe virtuales ofrece mejor rendimiento que la antigua IDE.</li><li><strong>Caché:</strong> En entornos avanzados (KVM/Proxmox), configurar la caché de escritura (Writeback) mejora el rendimiento, pero requiere hardware con batería.</li></ul>" },
        { titulo: "4.4 Ajuste de recursos en caliente (Hot-Add)", contenido: "<p>Algunos hipervisores empresariales (y configuraciones específicas de escritorio) permiten:</p><ul style='padding-left:1.5rem;'><li><strong>Hot-Add RAM:</strong> Aumentar la RAM de una VM sin apagarla.</li><li><strong>Hot-Add CPU:</strong> Añadir vCPUs en caliente.</li><li><strong>Hot-Extend Disk:</strong> Aumentar el tamaño del disco virtual sin apagar (aunque luego se debe expandir la partición dentro del SO huésped).</li></ul><p>Nota: VirtualBox y VMware Workstation generalmente requieren que la VM esté apagada para cambiar CPU/RAM.</p>" },
        { titulo: "4.5 Monitoreo y solución de problemas", contenido: "<p>Si la VM va lenta, diagnostica:</p><ul style='padding-left:1.5rem;'><li><strong>Administrador de tareas (Anfitrión):</strong> ¿Está la CPU o RAM del anfitrión al 100%?</li><li><strong>Administrador de tareas (Huésped):</strong> ¿El SO dentro de la VM reporta uso alto?</li><li><strong>Disco:</strong> ¿El disco del anfitrión está al 100% de uso? (Común en HDDs con múltiples VMs).</li><li><strong>Solución:</strong> Cierra aplicaciones innecesarias en el anfitrión, aumenta recursos de la VM, o migra la VM a un disco más rápido.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Dinámico", explicacion: "Los recursos se pueden ajustar según necesidad." },
      { titulo: "Limitado", explicacion: "Sujeto a la capacidad física del anfitrión." },
      { titulo: "Competitivo", explicacion: "Las VMs compiten por los recursos del anfitrión." },
      { titulo: "Optimizable", explicacion: "Técnicas como ballooning mejoran la eficiencia." },
      { titulo: "Crítico", explicacion: "Una mala asignación arruina la experiencia." },
      { titulo: "Monitoreable", explicacion: "Herramientas para ver el uso en tiempo real." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Flexibilidad", explicacion: "Ajustar recursos sin comprar hardware nuevo." },
        { titulo: "Eficiencia", explicacion: "Sobreasignación controlada maximiza la inversión." },
        { titulo: "Aislamiento", explicacion: "Límites estrictos evitan que una VM acapare todo." },
        { titulo: "Escalabilidad", explicacion: "Crecer verticalmente (más recursos) es fácil." }
      ],
      desventajas: [
        { titulo: "Contención", explicacion: "Demasiadas VMs saturan el anfitrión." },
        { titulo: "Complejidad", explicacion: "Requiere monitoreo y ajuste constante." },
        { titulo: "Limitaciones de Hot-Add", explicacion: "No todos los SO o hipervisores lo soportan." },
        { titulo: "Costo de RAM", explicacion: "La RAM es el recurso más limitante y caro." }
      ]
    },
    cuadroComparativo: {
      titulo: "Guía rápida de asignación de recursos",
      columnas: ["SO Huésped", "RAM Mínima", "RAM Recomendada", "vCPUs", "Disco Mínimo"],
      filas: [
        ["Linux sin GUI (Server)", "512 MB", "1-2 GB", "1", "10 GB"],
        ["Linux con GUI (Ubuntu)", "2 GB", "4 GB", "2", "20 GB"],
        ["Windows 10/11", "4 GB", "8 GB", "2", "64 GB"],
        ["Windows Server", "2 GB", "4-8 GB", "2-4", "60 GB"],
        ["Macros de Office / Dev", "4 GB", "8-16 GB", "2-4", "50 GB+"]
      ]
    },
    videos: [
      { titulo: "Cómo asignar RAM y CPU correctamente en VMs", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v4_1", duracion: "14:30" },
      { titulo: "Disco dinámico vs fijo: prueba de rendimiento", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v4_2", duracion: "11:45" },
      { titulo: "Solucionar lentitud en Máquinas Virtuales", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v4_3", duracion: "16:20" },
      { titulo: "Entendiendo el CPU Overcommit en virtualización", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v4_4", duracion: "13:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-001-2do-t3-5", modulo: "esp-001", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Redes en entornos virtualizados: NAT, Puente, Red Interna y Solo Anfitrión",
    introduccion: "La configuración de red es uno de los aspectos más confusos pero esenciales de la virtualización. Determina cómo se comunica la VM con el anfitrión, con otras VMs y con el mundo exterior (internet). Entender los modos de red te permite diseñar entornos seguros, aislados o totalmente conectados según la necesidad.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Cuando usas el modo 'NAT' en una VM, el hipervisor actúa como un router doméstico. La VM obtiene una IP privada (ej. 10.0.2.15) y el hipervisor traduce sus solicitudes a la IP del anfitrión. Por eso, la VM puede salir a internet, pero nadie en tu red local puede iniciar una conexión hacia la VM." },
    paraQueSirve: "• Configurar la conectividad de red de una máquina virtual\n• Aislar VMs para pruebas de seguridad o malware\n• Permitir que VMs se comuniquen entre sí y con el anfitrión\n• Exponer servicios de una VM a la red local (Puente)\n• Prepararte para configurar redes virtuales empresariales",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Modo NAT (Network Address Translation)", contenido: "<p>Es el modo <strong>predeterminado y más seguro</strong> en VirtualBox y VMware.</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> La VM comparte la IP del anfitrión para salir a internet. El hipervisor actúa como router/DHCP.</li><li><strong>Ventaja:</strong> La VM tiene acceso a internet, pero está oculta y protegida de la red física.</li><li><strong>Desventaja:</strong> Otros equipos de la red local no pueden acceder a servicios (ej. un servidor web) alojados en la VM.</li><li><strong>Uso:</strong> Navegación web, descargas, uso general de la VM.</li></ul>" },
        { titulo: "5.2 Modo Puente (Bridged Adapter)", contenido: "<p>Conecta la VM <strong>directamente a la red física</strong> como si fuera un dispositivo independiente.</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> La VM solicita una IP al router de tu red (DHCP) y obtiene su propia dirección IP, distinta a la del anfitrión.</li><li><strong>Ventaja:</strong> La VM es totalmente visible y accesible desde cualquier equipo de la red local (ideal para servidores).</li><li><strong>Desventaja:</strong> Menor seguridad, consume una dirección IP de tu red.</li><li><strong>Uso:</strong> Servidores web, bases de datos, pruebas de red.</li></ul>" },
        { titulo: "5.3 Red Interna (Internal Network)", contenido: "<p>Crea una red <strong>completamente aislada</strong> entre las VMs.</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> Las VMs conectadas a la misma 'Red Interna' pueden verse entre sí, pero no tienen acceso al anfitrión ni a internet.</li><li><strong>Ventaja:</strong> Aislamiento total y seguridad máxima.</li><li><strong>Desventaja:</strong> Sin acceso a internet (a menos que configures una VM como router).</li><li><strong>Uso:</strong> Laboratorios de pruebas, simulación de redes corporativas aisladas, análisis de malware.</li></ul>" },
        { titulo: "5.4 Red Solo Anfitrión (Host-Only)", contenido: "<p>Crea una red privada <strong>entre el anfitrión y las VMs</strong>.</p><ul style='padding-left:1.5rem;'><li><strong>Funcionamiento:</strong> El hipervisor crea un adaptador de red virtual en el anfitrión. Las VMs y el anfitrión pueden comunicarse, pero no hay salida a internet.</li><li><strong>Ventaja:</strong> Comunicación segura entre anfitrión y VMs sin exposición a la red externa.</li><li><strong>Desventaja:</strong> Sin acceso a internet.</li><li><strong>Uso:</strong> Desarrollo de software, pruebas donde se necesita acceso desde el anfitrión pero no a internet.</li></ul>" },
        { titulo: "5.5 Configuración práctica y solución de problemas", contenido: "<p>Consejos para redes en VMs:</p><ul style='padding-left:1.5rem;'><li><strong>Verificar adaptadores:</strong> Asegúrate de que el adaptador de red esté 'Conectado' y 'Conectado automáticamente' en la configuración de la VM.</li><li><strong>Conflictos de IP:</strong> En modo Puente, asegúrate de que no haya dos dispositivos con la misma IP.</li><li><strong>Firewall:</strong> Si una VM en modo Puente no responde a pings, revisa el firewall del SO huésped.</li><li><strong>Múltiples adaptadores:</strong> Una VM puede tener varios adaptadores de red (ej. uno en NAT para internet y otro en Red Interna para comunicarse con otra VM).</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Flexible", explicacion: "Múltiples modos para diferentes escenarios." },
      { titulo: "Aislable", explicacion: "Posibilidad de crear redes totalmente cerradas." },
      { titulo: "Virtual", explicacion: "No requiere hardware de red físico adicional." },
      { titulo: "Configurable", explicacion: "Se puede cambiar en cualquier momento." },
      { titulo: "Segura", explicacion: "NAT y Red Interna protegen la VM." },
      { titulo: "Escalable", explicacion: "Soporta topologías de red complejas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Versatilidad", explicacion: "Un solo equipo puede simular una red completa." },
        { titulo: "Seguridad", explicacion: "Aislamiento de redes de prueba." },
        { titulo: "Costo cero", explicacion: "No se necesitan switches o routers físicos." },
        { titulo: "Rapidez", explicacion: "Cambiar de modo de red es instantáneo." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Puede ser confuso para principiantes." },
        { titulo: "Dependencia del anfitrión", explicacion: "Si la red del anfitrión falla, afecta a las VMs (excepto Red Interna)." },
        { titulo: "Rendimiento", explicacion: "El enrutamiento virtual añade una ligera sobrecarga." },
        { titulo: "Configuración de firewall", explicacion: "Requiere ajustes tanto en el anfitrión como en el huésped." }
      ]
    },
    cuadroComparativo: {
      titulo: "Modos de red en virtualización",
      columnas: ["Modo", "Acceso a Internet", "Comunicación con Anfitrión", "Comunicación con otras VMs", "Visibilidad en Red Local"],
      filas: [
        ["NAT", "Sí", "No (por defecto)", "No", "Oculto"],
        ["Puente (Bridged)", "Sí", "Sí", "Sí", "Visible (IP propia)"],
        ["Red Interna", "No", "No", "Sí (entre ellas)", "Oculto"],
        ["Solo Anfitrión", "No", "Sí", "Sí (entre ellas)", "Oculto"]
      ]
    },
    videos: [
      { titulo: "Modos de red en VirtualBox explicados", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v5_1", duracion: "15:30" },
      { titulo: "Configurar red Puente vs NAT paso a paso", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v5_2", duracion: "12:45" },
      { titulo: "Crear una red interna aislada para pruebas", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v5_3", duracion: "14:20" },
      { titulo: "Solucionar problemas de red en Máquinas Virtuales", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v5_4", duracion: "11:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-001-2do-t3-6", modulo: "esp-001", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Snapshots (Instantáneas): creación, gestión y restauración",
    introduccion: "Una de las características más poderosas de la virtualización es la capacidad de tomar 'fotos' del estado completo de una máquina virtual en un momento dado. Estas instantáneas (snapshots) guardan el estado del disco, la RAM y la configuración, permitiendo revertir la VM a ese punto exacto en segundos. Es una red de seguridad invaluable.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un snapshot NO es un backup completo. Si borras el archivo original del disco virtual de la VM, el snapshot se vuelve inútil. Los snapshots están diseñados para reversiones a corto plazo (pruebas, actualizaciones), no para la recuperación ante desastres a largo plazo." },
    paraQueSirve: "• Revertir cambios riesgosos en el sistema operativo",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 ¿Qué es un Snapshot?", contenido: "<p>Es una captura del estado de una VM en un momento específico. Incluye:</p><ul style='padding-left:1.5rem;'><li><strong>Estado del disco:</strong> Un archivo diferencial que registra solo los cambios realizados después de la toma del snapshot.</li><li><strong>Estado de la memoria (RAM):</strong> Opcional, permite reanudar la VM exactamente donde se quedó, con las mismas aplicaciones abiertas.</li><li><strong>Configuración:</strong> Ajustes de hardware de la VM en ese momento.</li></ul>" },
        { titulo: "6.2 Cuándo usar Snapshots", contenido: "<p>Casos de uso ideales:</p><ul style='padding-left:1.5rem;'><li>Antes de instalar software desconocido o potencialmente malicioso.</li><li>Antes de aplicar actualizaciones importantes del SO o parches.</li><li>Antes de realizar cambios de configuración complejos en el registro o servicios.</li><li>Para crear un punto de restauración limpio en una plantilla de VM.</li></ul>" },
        { titulo: "6.3 Creación y gestión de Snapshots", contenido: "<p>En VirtualBox o VMware:</p><ol style='padding-left:1.5rem;'><li>Con la VM apagada o en ejecución, ve al menú 'Máquina' > 'Tomar instantánea'.</li><li>Asigna un nombre descriptivo (ej. 'Antes de instalar SQL Server') y una descripción.</li><li>Decide si incluir el estado de la memoria (más rápido de restaurar, pero ocupa más espacio y tarda más en guardar).</li><li>Para gestionar: abre el 'Administrador de instantáneas' para ver el árbol de snapshots, eliminar los antiguos o restaurar.</li></ol>" },
        { titulo: "6.4 Restauración y eliminación", contenido: "<p><strong>Restaurar:</strong> Vuelve la VM al estado exacto del snapshot. <strong>Advertencia:</strong> Todos los cambios realizados desde ese momento se perderán permanentemente.</p><p><strong>Eliminar (Delete):</strong> No borra el estado de la VM, sino que <strong>funde (merge)</strong> los cambios del snapshot con el disco principal, liberando espacio. Debes eliminar los snapshots antiguos regularmente.</p>" },
        { titulo: "6.5 Peligros y mejores prácticas", contenido: "<p>⚠️ <strong>Advertencias críticas:</strong></p><ul style='padding-left:1.5rem;'><li><strong>No son backups:</strong> Si el disco base se corrompe, los snapshots también se pierden.</li><li><strong>Degradación del rendimiento:</strong> Tener muchos snapshots o uno muy antiguo hace que el disco virtual funcione más lento, ya que debe leer múltiples archivos diferenciales.</li><li><strong>Regla de oro:</strong> No mantengas un snapshot por más de 2-3 días. Úsalo, prueba, y luego elimina (fusiona) o restaura.</li><li><strong>Espacio en disco:</strong> Los snapshots pueden crecer hasta llenar el disco físico del anfitrión si no se vigilan.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Instantáneo", explicacion: "La creación toma segundos o minutos." },
      { titulo: "Reversible", explicacion: "Permite volver atrás en el tiempo fácilmente." },
      { titulo: "Diferencial", explicacion: "Solo guarda los cambios, no una copia completa." },
      { titulo: "Jerárquico", explicacion: "Se pueden crear árboles de snapshots." },
      { titulo: "Temporal", explicacion: "No está diseñado para almacenamiento a largo plazo." },
      { titulo: "Dependiente", explicacion: "Requiere que el disco base original esté intacto." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Red de seguridad ante errores o malware." },
        { titulo: "Rapidez", explicacion: "Restauración mucho más rápida que reinstalar." },
        { titulo: "Flexibilidad", explicacion: "Permite experimentar sin miedo." },
        { titulo: "Eficiencia", explicacion: "Ocupa menos espacio que un backup completo." }
      ],
      desventajas: [
        { titulo: "No es un backup", explicacion: "No protege contra fallos del disco físico." },
        { titulo: "Rendimiento", explicacion: "Múltiples snapshots degradan la E/S del disco." },
        { titulo: "Gestión", explicacion: "Requiere disciplina para eliminar los antiguos." },
        { titulo: "Espacio", explicacion: "Pueden crecer descontroladamente si se ignoran." }
      ]
    },
    cuadroComparativo: {
      titulo: "Snapshot vs. Backup Completo",
      columnas: ["Característica", "Snapshot", "Backup Completo"],
      filas: [
        ["Propósito", "Reversión a corto plazo", "Recuperación ante desastres"],
        ["Dependencia", "Depende del disco original", "Independiente"],
        ["Velocidad de creación", "Muy rápida", "Lenta"],
        ["Espacio", "Crece con los cambios", "Tamaño fijo (o comprimido)"],
        ["Impacto en rendimiento", "Negativo si se acumulan", "Nulo una vez terminado"],
        ["Ubicación", "Mismo almacenamiento que la VM", "Puede ser externo o en la nube"]
      ]
    },
    videos: [
      { titulo: "Cómo usar Snapshots en VirtualBox", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v6_1", duracion: "12:30" },
      { titulo: "Snapshots en VMware: creación y restauración", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v6_2", duracion: "11:45" },
      { titulo: "Por qué los Snapshots NO son Backups", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v6_3", duracion: "09:20" },
      { titulo: "Cómo fusionar y limpiar snapshots antiguos", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v6_4", duracion: "13:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-001-2do-t3-7", modulo: "esp-001", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Virtualización en Linux: KVM y QEMU",
    introduccion: "Mientras VirtualBox y VMware dominan el escritorio, el mundo de los servidores Linux se basa en tecnologías nativas del kernel. KVM (Kernel-based Virtual Machine) convierte a Linux en un hipervisor de Tipo 1, y QEMU proporciona la emulación de hardware. Juntos, forman la base de soluciones empresariales como Proxmox VE y Red Hat Virtualization.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "KVM no es un programa independiente, sino un módulo del kernel de Linux (kvm.ko). Esto significa que cada vez que usas KVM, estás aprovechando la estabilidad y el rendimiento del kernel de Linux mismo, sin la sobrecarga de una capa de software adicional." },
    paraQueSirve: "• Comprender la arquitectura de virtualización nativa de Linux\n• Diferenciar entre emulación (QEMU) y virtualización (KVM)\n• Gestionar máquinas virtuales desde la línea de comandos (virsh)\n• Prepararte para administrar hipervisores empresariales basados en Linux\n• Entender la base de tecnologías de nube como OpenStack",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 ¿Qué es KVM?", contenido: "<p><strong>Kernel-based Virtual Machine</strong> es un módulo del kernel de Linux que convierte al sistema en un hipervisor de Tipo 1.</p><ul style='padding-left:1.5rem;'><li>Requiere procesador con extensiones de virtualización (Intel VT-x o AMD-V).</li><li>Cada VM se ejecuta como un proceso normal de Linux, programado por el planificador del kernel.</li><li>Ofrece rendimiento casi nativo, ya que no hay una capa de software intermedia pesada.</li></ul>" },
        { titulo: "7.2 El rol de QEMU", contenido: "<p><strong>QEMU</strong> (Quick Emulator) es un emulador de hardware de código abierto.</p><ul style='padding-left:1.5rem;'><li><strong>Sin KVM:</strong> QEMU emula la CPU por software (muy lento, pero permite ejecutar arquitecturas diferentes, ej. ARM en x86).</li><li><strong>Con KVM:</strong> QEMU delega la ejecución de la CPU al módulo KVM (rápido), mientras QEMU se encarga de emular los dispositivos periféricos (disco, red, USB).</li><li>Juntos se conocen como <strong>QEMU/KVM</strong>.</li></ul>" },
        { titulo: "7.3 Libvirt y herramientas de gestión", contenido: "<p>Gestionar QEMU/KVM con comandos crudos es complejo. <strong>Libvirt</strong> es una API y demonio que estandariza la gestión de la virtualización.</p><ul style='padding-left:1.5rem;'><li><strong>virsh:</strong> Herramienta de línea de comandos para gestionar VMs (ej. <code>virsh list</code>, <code>virsh start</code>, <code>virsh shutdown</code>).</li><li><strong>virt-manager:</strong> Interfaz gráfica (GUI) similar a VirtualBox, pero para KVM.</li><li><strong>cockpit-machines:</strong> Interfaz web moderna para gestionar VMs.</li></ul>" },
        { titulo: "7.4 Formatos de disco en KVM", contenido: "<p>KVM/QEMU soporta múltiples formatos, pero dos son los más comunes:</p><ul style='padding-left:1.5rem;'><li><strong>QCOW2 (QEMU Copy On Write):</strong> El formato nativo y recomendado. Soporta snapshots, compresión, cifrado y crecimiento dinámico.</li><li><strong>RAW:</strong> Imagen de disco sin formato. Máximo rendimiento y compatible con todo, pero no soporta snapshots nativos ni crecimiento dinámico.</li></ul>" },
        { titulo: "7.5 Ecosistema empresarial", contenido: "<p>KVM es la base de muchas soluciones comerciales y de código abierto:</p><ul style='padding-left:1.5rem;'><li><strong>Proxmox VE:</strong> Plataforma de virtualización completa (KVM + LXC) con interfaz web, muy popular en PYMES.</li><li><strong>Red Hat Virtualization (RHV) / oVirt:</strong> Solución empresarial de gestión centralizada.</li><li><strong>OpenStack:</strong> Plataforma de nube que usa KVM como hipervisor predeterminado.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Nativo", explicacion: "Integrado directamente en el kernel de Linux." },
      { titulo: "Rendimiento", explicacion: "Casi idéntico al hardware físico." },
      { titulo: "Abierto", explicacion: "Código abierto, sin costos de licencia." },
      { titulo: "Flexible", explicacion: "Soporta múltiples arquitecturas y formatos." },
      { titulo: "Escalable", explicacion: "Desde una laptop hasta miles de servidores." },
      { titulo: "Estándar", explicacion: "Base de la mayoría de las nubes públicas y privadas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Costo", explicacion: "Gratuito y sin licencias restrictivas." },
        { titulo: "Rendimiento", explicacion: "Sobrecarga mínima gracias a la integración con el kernel." },
        { titulo: "Ecosistema", explicacion: "Herramientas de gestión maduras (Proxmox, oVirt)." },
        { titulo: "Seguridad", explicacion: "Beneficia de las actualizaciones de seguridad del kernel Linux." }
      ],
      desventajas: [
        { titulo: "Curva de aprendizaje", explicacion: "Requiere conocimientos de Linux y línea de comandos." },
        { titulo: "Soporte de escritorio", explicacion: "No es tan amigable para virtualizar SO de escritorio como VMware." },
        { titulo: "Dependencia de hardware", explicacion: "Requiere CPU con extensiones de virtualización." },
        { titulo: "Complejidad", explicacion: "Configurar redes y almacenamiento avanzados es complejo." }
      ]
    },
    cuadroComparativo: {
      titulo: "KVM/QEMU vs. VirtualBox",
      columnas: ["Característica", "KVM/QEMU", "VirtualBox"],
      filas: [
        ["Tipo", "Tipo 1 (integrado en kernel)", "Tipo 2 (aplicación)"],
        ["Rendimiento", "Casi nativo", "Bueno, con sobrecarga"],
        ["Interfaz", "CLI (virsh) o Web (Proxmox)", "GUI de escritorio"],
        ["Uso principal", "Servidores, producción, nube", "Escritorio, pruebas, aprendizaje"],
        ["Formato de disco", "QCOW2, RAW", "VDI, VMDK, VHD"],
        ["Costo", "Gratuito", "Gratuito (Personal)"]
      ]
    },
    videos: [
      { titulo: "Introducción a KVM y QEMU en Linux", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v7_1", duracion: "16:30" },
      { titulo: "Crear una VM con virt-manager", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v7_2", duracion: "14:45" },
      { titulo: "Comandos esenciales de virsh", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v7_3", duracion: "12:20" },
      { titulo: "Proxmox VE: virtualización empresarial con KVM", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v7_4", duracion: "18:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-001-2do-t3-8", modulo: "esp-001", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Contenedores vs. Máquinas Virtuales: introducción a Docker",
    introduccion: "La virtualización tradicional (VMs) es pesada porque cada una incluye un sistema operativo completo. La virtualización a nivel de sistema operativo, o 'contenedores', comparte el kernel del anfitrión, haciendo que las aplicaciones sean increíblemente ligeras, rápidas de iniciar y eficientes en recursos. Docker es el estándar de facto en esta tecnología.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una máquina virtual típica con Linux puede ocupar 2-5 GB de espacio y tardar minutos en arrancar. Un contenedor Docker con la misma aplicación puede ocupar solo 50-100 MB y arrancar en milisegundos, porque no necesita iniciar un kernel ni un sistema operativo completo." },
    paraQueSirve: "• Diferenciar claramente entre VMs y contenedores\n• Entender la arquitectura de Docker (imágenes, contenedores, Dockerfile)\n• Identificar casos de uso ideales para contenedores\n• Prepararte para el mundo del desarrollo moderno y DevOps\n• Comprender las limitaciones de seguridad de los contenedores",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 La diferencia fundamental", contenido: "<p><strong>Máquina Virtual:</strong> Virtualiza el <strong>hardware</strong>. Cada VM tiene su propio kernel y SO completo. Aislamiento fuerte, pero alta sobrecarga.</p><p><strong>Contenedor:</strong> Virtualiza el <strong>sistema operativo</strong>. Todos los contenedores en un anfitrión comparten el mismo kernel del anfitrión, pero tienen sus propios sistemas de archivos, procesos y redes aislados. Aislamiento ligero, sobrecarga mínima.</p>" },
        { titulo: "8.2 Conceptos clave de Docker", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Docker Engine:</strong> El servicio que ejecuta y gestiona los contenedores.</li><li><strong>Imagen:</strong> Una plantilla de solo lectura con el código de la aplicación y sus dependencias (ej. 'ubuntu:20.04', 'nginx:latest').</li><li><strong>Contenedor:</strong> Una instancia en ejecución de una imagen. Es efímero (se puede crear y destruir fácilmente).</li><li><strong>Dockerfile:</strong> Un archivo de texto con instrucciones para construir una imagen personalizada.</li><li><strong>Registry (Docker Hub):</strong> Un repositorio en la nube donde se almacenan y comparten imágenes.</li></ul>" },
        { titulo: "8.3 Ventajas de los contenedores", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Portabilidad:</strong> 'Funciona en mi máquina' deja de ser un problema. Si corre en un contenedor, corre en cualquier lugar.</li><li><strong>Eficiencia:</strong> Puedes ejecutar decenas de contenedores en el mismo hardware que solo soportaría unas pocas VMs.</li><li><strong>Velocidad:</strong> Los contenedores inician en segundos o milisegundos.</li><li><strong>Microservicios:</strong> Ideal para arquitecturas donde una aplicación se divide en pequeños servicios independientes.</li></ul>" },
        { titulo: "8.4 Desventajas y consideraciones de seguridad", contenido: "<ul style='padding-left:1.5rem;'><li><strong>Aislamiento débil:</strong> Al compartir el kernel, una vulnerabilidad en el kernel del anfitrión puede comprometer todos los contenedores.</li><li><strong>Solo Linux (nativamente):</strong> Docker en Windows o Mac ejecuta en realidad una VM de Linux ligera por debajo.</li><li><strong>Persistencia de datos:</strong> Los contenedores son efímeros. Los datos deben guardarse en 'volúmenes' externos para no perderse al destruir el contenedor.</li><li><strong>Complejidad de red:</strong> Gestionar la comunicación entre muchos contenedores requiere herramientas como Docker Compose o Kubernetes.</li></ul>" },
        { titulo: "8.5 ¿Cuándo usar VMs y cuándo Contenedores?", contenido: "<p><strong>Usa VMs cuando:</strong></p><ul style='padding-left:1.5rem;'><li>Necesites ejecutar diferentes sistemas operativos (ej. Windows y Linux en el mismo servidor).</li><li>Requieras aislamiento de seguridad máximo.</li><li>La aplicación sea monolítica y antigua (legacy).</li></ul><p><strong>Usa Contenedores cuando:</strong></p><ul style='padding-left:1.5rem;'><li>Desarrolles aplicaciones modernas basadas en microservicios.</li><li>Necesites escalar rápidamente (añadir más instancias en segundos).</li><li>Quieras maximizar la densidad de aplicaciones en el servidor.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Ligero", explicacion: "Sin la sobrecarga de un SO completo." },
      { titulo: "Rápido", explicacion: "Inicio y parada en milisegundos." },
      { titulo: "Portable", explicacion: "Funciona igual en desarrollo y producción." },
      { titulo: "Eficiente", explicacion: "Alta densidad de aplicaciones por servidor." },
      { titulo: "Efímero", explicacion: "Diseñados para ser creados y destruidos fácilmente." },
      { titulo: "Aislado", explicacion: "Procesos y red separados, pero kernel compartido." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Velocidad", explicacion: "Despliegue y escalado instantáneos." },
        { titulo: "Recursos", explicacion: "Menor consumo de RAM y CPU." },
        { titulo: "Consistencia", explicacion: "Entornos idénticos de principio a fin." },
        { titulo: "Ecosistema", explicacion: "Miles de imágenes pre-construidas disponibles." }
      ],
      desventajas: [
        { titulo: "Seguridad", explicacion: "Menor aislamiento que una VM." },
        { titulo: "Persistencia", explicacion: "Requiere gestión explícita de volúmenes." },
        { titulo: "Curva de aprendizaje", explicacion: "Nuevo paradigma de desarrollo y operaciones." },
        { titulo: "Compatibilidad", explicacion: "No es adecuado para aplicaciones que requieren un kernel específico." }
      ]
    },
    cuadroComparativo: {
      titulo: "Máquinas Virtuales vs. Contenedores",
      columnas: ["Característica", "Máquina Virtual", "Contenedor (Docker)"],
      filas: [
        ["Virtualiza", "Hardware", "Sistema Operativo"],
        ["Tamaño", "GBs (SO completo)", "MBs (solo app + dependencias)"],
        ["Tiempo de inicio", "Minutos", "Milisegundos/Segundos"],
        ["Aislamiento", "Fuerte (kernel separado)", "Débil (kernel compartido)"],
        ["Densidad", "Baja (decenas por servidor)", "Alta (cientos por servidor)"],
        ["Uso ideal", "SO diferentes, apps legacy", "Microservicios, desarrollo ágil"]
      ]
    },
    videos: [
      { titulo: "Docker vs Máquinas Virtuales: diferencias clave", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v8_1", duracion: "13:30" },
      { titulo: "Introducción a Docker: Imágenes y Contenedores", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v8_2", duracion: "16:45" },
      { titulo: "Cuándo usar VMs y cuándo usar Contenedores", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v8_3", duracion: "11:20" },
      { titulo: "Conceptos básicos de seguridad en Docker", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v8_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-001-2do-t3-9", modulo: "esp-001", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Migración y clonación de máquinas virtuales",
    introduccion: "Una de las mayores ventajas de la virtualización es que una máquina virtual es, en esencia, un conjunto de archivos. Esto permite copiarla (clonar) o moverla (migrar) a otro servidor físico con facilidad, facilitando el mantenimiento, la escalabilidad y la recuperación ante desastres.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "La 'Migración en Vivo' (Live Migration) permite mover una máquina virtual en ejecución de un servidor físico a otro sin que los usuarios perciban ninguna interrupción. Tecnologías como VMware vMotion o KVM Live Migration logran esto transfiriendo la memoria RAM de la VM a través de la red a alta velocidad antes de cambiar la ejecución." },
    paraQueSirve: "• Crear copias idénticas de una VM para pruebas o despliegue\n• Mover VMs entre servidores para mantenimiento de hardware\n• Implementar migración en vivo para alta disponibilidad\n• Exportar e importar VMs entre diferentes hipervisores\n• Preparar plantillas (templates) para despliegue masivo",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Clonación de Máquinas Virtuales", contenido: "<p>Crear una copia de una VM existente. Tipos:</p><ul style='padding-left:1.5rem;'><li><strong>Clon Completo (Full Clone):</strong> Copia independiente de todos los archivos de disco. Ocupa el mismo espacio que la original, pero es totalmente independiente. Si se borra la original, la copia sigue funcionando.</li><li><strong>Clon Vinculado (Linked Clone):</strong> Comparte los discos virtuales con la VM original, guardando solo las diferencias. Ocupa muy poco espacio y se crea rápido, pero <strong>depende totalmente de la VM original</strong>. Si la original se borra o corrompe, el clon vinculado se pierde.</li></ul>" },
        { titulo: "9.2 Plantillas (Templates)", contenido: "<p>Una plantilla es una VM 'maestra' convertida en un formato de solo lectura.</p><ul style='padding-left:1.5rem;'><li><strong>Proceso:</strong> Se instala y configura una VM con el SO y aplicaciones base, se generaliza (ej. sysprep en Windows) y se convierte en plantilla.</li><li><strong>Uso:</strong> Desde la plantilla se despliegan nuevas VMs rápidamente, garantizando que todas tengan la misma configuración base.</li><li><strong>Ventaja:</strong> Ahorra horas de trabajo en despliegues masivos.</li></ul>" },
        { titulo: "9.3 Exportación e Importación (OVF/OVA)", contenido: "<p>Para mover una VM entre <strong>diferentes hipervisores</strong> (ej. de VirtualBox a VMware):</p><ul style='padding-left:1.5rem;'><li><strong>OVF (Open Virtualization Format):</strong> Estándar abierto que describe la VM en múltiples archivos (un archivo .ovf de configuración y uno o más .vmdk de disco).</li><li><strong>OVA (Open Virtualization Appliance):</strong> Un único archivo .ova (tar) que contiene todo lo del OVF, más fácil de transportar.</li><li><strong>Proceso:</strong> Exportar desde el origen > Transferir el archivo > Importar en el destino.</li></ul>" },
        { titulo: "9.4 Migración en frío (Cold Migration)", contenido: "<p>Mover una VM apagada de un servidor físico a otro.</p><ul style='padding-left:1.5rem;'><li><strong>Proceso:</strong> Apagar la VM > Copiar los archivos de disco y configuración al nuevo servidor > Registrar la VM en el nuevo hipervisor > Encender.</li><li><strong>Ventaja:</strong> Simple, no requiere infraestructura especial.</li><li><strong>Desventaja:</strong> Tiempo de inactividad (downtime) mientras se copia y la VM está apagada.</li></ul>" },
        { titulo: "9.5 Migración en vivo (Live Migration)", contenido: "<p>Mover una VM en ejecución sin interrupción perceptible.</p><ul style='padding-left:1.5rem;'><li><strong>Requisitos:</strong> Almacenamiento compartido (SAN/NAS) o replicación de almacenamiento, red de alta velocidad (10 Gbps+) entre servidores, y CPUs compatibles (idealmente del mismo fabricante y generación).</li><li><strong>Tecnologías:</strong> VMware vMotion, Microsoft Hyper-V Live Migration, KVM/QEMU Live Migration.</li><li><strong>Uso:</strong> Mantenimiento de servidores sin downtime, balanceo de carga.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Portable", explicacion: "Las VMs son archivos que se pueden mover." },
      { titulo: "Repetible", explicacion: "Las plantillas garantizan consistencia." },
      { titulo: "Flexible", explicacion: "Múltiples métodos según la necesidad." },
      { titulo: "Eficiente", explicacion: "Clones vinculados ahorran espacio." },
      { titulo: "Disponible", explicacion: "La migración en vivo elimina el downtime." },
      { titulo: "Estandarizada", explicacion: "Formatos como OVF facilitan la interoperabilidad." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Rapidez", explicacion: "Desplegar desde plantilla toma minutos." },
        { titulo: "Continuidad", explicacion: "Migración en vivo sin interrupciones." },
        { titulo: "Interoperabilidad", explicacion: "OVF permite mover entre hipervisores." },
        { titulo: "Ahorro", explicacion: "Clones vinculados optimizan el almacenamiento." }
      ],
      desventajas: [
        { titulo: "Dependencia", explicacion: "Clones vinculados dependen de la VM original." },
        { titulo: "Complejidad", explicacion: "Migración en vivo requiere infraestructura costosa." },
        { titulo: "Incompatibilidad", explicacion: "Algunas características específicas no se exportan en OVF." },
        { titulo: "Tiempo de copia", explicacion: "Migrar discos grandes por red puede tardar." }
      ]
    },
    cuadroComparativo: {
      titulo: "Métodos de copia y movimiento de VMs",
      columnas: ["Método", "VM Apagada", "Dependencia", "Espacio", "Uso típico"],
      filas: [
        ["Clon Completo", "No", "Independiente", "Alto", "Copias de seguridad, pruebas"],
        ["Clon Vinculado", "No", "Depende de la original", "Muy bajo", "Laboratorios, VDI"],
        ["Plantilla", "N/A (es de solo lectura)", "Independiente", "Alto", "Despliegue masivo"],
        ["Exportar OVF/OVA", "Sí (recomendado)", "Independiente", "Alto", "Mover entre hipervisores"],
        ["Migración en Vivo", "No", "Independiente", "N/A (se mueve)", "Mantenimiento sin downtime"]
      ]
    },
    videos: [
      { titulo: "Clonar Máquinas Virtuales en VirtualBox", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v9_1", duracion: "10:30" },
      { titulo: "Exportar e importar VMs en formato OVA", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v9_2", duracion: "12:45" },
      { titulo: "Crear plantillas de Windows con Sysprep", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v9_3", duracion: "15:20" },
      { titulo: "Cómo funciona la Migración en Vivo (vMotion)", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v9_4", duracion: "14:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-001-2do-t3-10", modulo: "esp-001", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Mejores prácticas, seguridad y optimización en entornos virtualizados",
    introduccion: "La virtualización introduce nuevas capas de complejidad y nuevos vectores de ataque. Un hipervisor comprometido pone en riesgo a todas las VMs que aloja. Por ello, aplicar mejores prácticas de seguridad, monitoreo y optimización es tan importante como la configuración inicial.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 'VM Escape' es una de las vulnerabilidades más temidas en virtualización. Ocurre cuando un atacante que tiene control sobre una VM logra ejecutar código en el hipervisor, tomando el control de todas las demás VMs y del servidor físico. Por eso, mantener el hipervisor actualizado es crítico." },
    paraQueSirve: "• Asegurar el hipervisor y las máquinas virtuales\n• Optimizar el rendimiento del entorno virtual\n• Implementar monitoreo y alertas proactivas\n• Evitar errores comunes que causan inestabilidad\n• Prepararte para administrar entornos de producción reales",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Seguridad del Hipervisor", contenido: "<p>El hipervisor es la capa más crítica:</p><ul style='padding-left:1.5rem;'><li><strong>Actualizaciones:</strong> Aplicar parches de seguridad del hipervisor inmediatamente.</li><li><strong>Acceso mínimo:</strong> Restringir el acceso a la consola de gestión del hipervisor (solo IPs de administración, autenticación de dos factores).</li><li><strong>Servicios innecesarios:</strong> Deshabilitar servicios no esenciales en el anfitrión (ej. impresoras, USB si no se necesitan).</li><li><strong>Red de gestión aislada:</strong> Usar una VLAN separada para la administración del hipervisor, no la red de producción.</li></ul>" },
        { titulo: "10.2 Seguridad de las Máquinas Virtuales", contenido: "<p>Las VMs deben tratarse como servidores físicos en cuanto a seguridad:</p><ul style='padding-left:1.5rem;'><li><strong>Antivirus:</strong> Instalar antivirus dentro de cada VM (o usar soluciones de seguridad 'agentless' del hipervisor).</li><li><strong>Endurecimiento (Hardening):</strong> Aplicar las mismas políticas de seguridad que en hardware físico (contraseñas fuertes, firewall, parches).</li><li><strong>Aislamiento de red:</strong> Usar redes internas o VLANs para separar VMs de diferentes niveles de confianza.</li><li><strong>Eliminar herramientas innecesarias:</strong> Desinstalar software no requerido para reducir la superficie de ataque.</li></ul>" },
        { titulo: "10.3 Optimización del Rendimiento", contenido: "<p>Evitar la degradación del entorno:</p><ul style='padding-left:1.5rem;'><li><strong>Almacenamiento:</strong> Usar SSDs/NVMe para los discos de las VMs. Evitar la sobreasignación extrema de E/S.</li><li><strong>RAM:</strong> No sobreasignar RAM más allá de la capacidad física, o el anfitrión usará swap, colapsando el rendimiento.</li><li><strong>Guest Tools:</strong> Siempre instalar VMware Tools o Guest Additions para controladores de red y disco optimizados.</li><li><strong>Consolidación de CPU:</strong> No asignar más vCPUs de las necesarias; una VM con 1 vCPU a veces es más rápida que una con 4 vCPUs mal configuradas debido a la planificación del hipervisor.</li></ul>" },
        { titulo: "10.4 Monitoreo y Alertas", contenido: "<p>No se puede gestionar lo que no se mide:</p><ul style='padding-left:1.5rem;'><li><strong>Métricas clave:</strong> Uso de CPU (Ready Time), consumo de RAM, latencia de disco (IOPS), tráfico de red.</li><li><strong>Herramientas:</strong> vRealize Operations (VMware), Zabbix, Prometheus + Grafana, o las herramientas integradas de Proxmox/Hyper-V.</li><li><strong>Alertas proactivas:</strong> Configurar notificaciones cuando el almacenamiento supere el 80% o una VM se apague inesperadamente.</li></ul>" },
        { titulo: "10.5 Gestión de Snapshots y Backups", contenido: "<p>Errores comunes que causan desastres:</p><ul style='padding-left:1.5rem;'><li><strong>No borrar snapshots antiguos:</strong> Pueden crecer hasta llenar el datastore y colapsar todas las VMs.</li><li><strong>Confiar solo en snapshots:</strong> Recordar que no son backups. Implementar una solución de backup real (ej. Veeam, Proxmox Backup Server) que exporte los datos fuera del hipervisor.</li><li><strong>Pruebas de restauración:</strong> Verificar periódicamente que los backups son funcionales.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Proactivo", explicacion: "Prevenir problemas antes de que ocurran." },
      { titulo: "Holístico", explicacion: "Cubre seguridad, rendimiento y operaciones." },
      { titulo: "Continuo", explicacion: "Requiere monitoreo y ajuste constante." },
      { titulo: "Estandarizado", explicacion: "Basado en mejores prácticas de la industria." },
      { titulo: "Crítico", explicacion: "Determina la estabilidad del entorno." },
      { titulo: "Documentado", explicacion: "Procedimientos claros para cada situación." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Estabilidad", explicacion: "Entorno predecible y confiable." },
        { titulo: "Seguridad", explicacion: "Protección contra amenazas internas y externas." },
        { titulo: "Eficiencia", explicacion: "Máximo rendimiento con los recursos disponibles." },
        { titulo: "Control", explicacion: "Visibilidad completa del estado del entorno." }
      ],
      desventajas: [
        { titulo: "Esfuerzo", explicacion: "Requiere tiempo y disciplina para mantener." },
        { titulo: "Costo", explicacion: "Herramientas de monitoreo y backup avanzadas tienen costo." },
        { titulo: "Complejidad", explicacion: "Configurar redes y seguridad aisladas es complejo." },
        { titulo: "Falsos positivos", explicacion: "Las alertas mal configuradas generan fatiga." }
      ]
    },
    cuadroComparativo: {
      titulo: "Prácticas Correctas vs. Incorrectas",
      columnas: ["Área", "Práctica Correcta", "Práctica Incorrecta"],
      filas: [
        ["Snapshots", "Eliminar después de 2-3 días", "Mantener por meses como 'backup'"],
        ["Recursos", "Asignar según necesidad real", "Sobreasignar RAM y CPU al máximo"],
        ["Seguridad", "Actualizar hipervisor y VMs", "Ignorar parches de seguridad"],
        ["Red", "Aislar red de gestión", "Usar la misma red para todo"],
        ["Backup", "Solución externa dedicada", "Confiar solo en snapshots"]
      ]
    },
    videos: [
      { titulo: "Mejores prácticas de seguridad en virtualización", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v10_1", duracion: "15:30" },
      { titulo: "Cómo optimizar el rendimiento de tus VMs", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v10_2", duracion: "14:45" },
      { titulo: "Monitoreo de máquinas virtuales con Zabbix", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v10_3", duracion: "18:20" },
      { titulo: "Errores comunes que colapsan entornos virtuales", url: "https://www.youtube.com/watch?v=esp001_2do_t3_v10_4", duracion: "12:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];