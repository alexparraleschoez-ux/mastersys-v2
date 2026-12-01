/**
 * ESP-004: Soporte Técnico Informático
 * Nivel: 2do BTI | Trimestre 3
 * 10 temas de Soporte Avanzado, Escalamiento, Métricas y Protección de Datos
 */

export const temasEsp004_2do_T3 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-004-2do-t3-1", modulo: "esp-004", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Gestión Avanzada de Incidencias y Acuerdos de Nivel de Servicio (SLA)",
    introduccion: "En entornos profesionales, el soporte técnico no solo se trata de 'arreglar cosas', sino de hacerlo dentro de plazos y calidad acordados. Los Acuerdos de Nivel de Servicio (SLA) definen las expectativas entre el departamento de TI y los usuarios o clientes, garantizando un servicio medible y profesional.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Las empresas que monitorean activamente sus SLA logran reducir el tiempo de inactividad de sus usuarios en un 40% y aumentan la satisfacción general del servicio, ya que los usuarios saben exactamente cuándo esperar una solución." },
    paraQueSirve: "• Comprender y aplicar Acuerdos de Nivel de Servicio (SLA) y Acuerdos de Nivel Operativo (OLA)\n• Priorizar incidencias basándose en impacto y urgencia real\n• Gestionar expectativas de usuarios y clientes\n• Utilizar métricas para la mejora continua del servicio de soporte",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Fundamentos del SLA (Service Level Agreement)", contenido: "<p>El SLA es un contrato formal o informal que define:</p><ul style='padding-left:1.5rem;'><li><strong>Tiempo de Respuesta:</strong> Cuánto tarda el soporte en tomar el ticket.</li><li><strong>Tiempo de Resolución:</strong> Cuánto tiempo máximo se tiene para solucionar el problema.</li><li><strong>Horarios de servicio:</strong> Horario laboral, 24/7, o fines de semana.</li><li><strong>Penalizaciones:</strong> Consecuencias por incumplimiento (en entornos externos o entre departamentos).</li></ul>" },
        { titulo: "1.2 Priorización Matricial: Impacto vs. Urgencia", contenido: "<p>No todos los tickets son iguales. Se clasifican en una matriz:</p><ul style='padding-left:1.5rem;'><li><strong>Impacto:</strong> ¿A cuántos usuarios o procesos críticos afecta? (Ej: Un servidor caído = Alto impacto; Un mouse roto = Bajo impacto).</li><li><strong>Urgencia:</strong> ¿Qué tan rápido debe resolverse para evitar daños mayores? (Ej: Imposibilidad de trabajar = Alta urgencia).</li><li><strong>Prioridad = Impacto x Urgencia.</strong> Esto define el SLA aplicable (ej. Prioridad 1 se resuelve en 2 horas, Prioridad 4 en 5 días).</li></ul>" },
        { titulo: "1.3 OLA (Operational Level Agreement)", contenido: "<p>Mientras el SLA es con el usuario final, el OLA es un acuerdo interno:</p><ul style='padding-left:1.5rem;'><li>Define cuánto tiempo tiene el Nivel 2 o el equipo de redes para resolver su parte del problema.</li><li>Ejemplo: 'El equipo de redes debe diagnosticar la falla de conectividad en un máximo de 1 hora para que el Nivel 1 pueda informar al usuario'.</li></ul>" },
        { titulo: "1.4 Gestión de Expectativas del Usuario", contenido: "<p>La comunicación es clave para cumplir el SLA:</p><ul style='padding-left:1.5rem;'><li><strong>Notificaciones automáticas:</strong> El sistema debe informar al usuario cuando se recibe, se asigna o se actualiza su ticket.</li><li><strong>Prórrogas justificadas:</strong> Si se necesita más tiempo, el técnico debe solicitar una extensión del SLA y explicar al usuario el motivo.</li></ul>" },
        { titulo: "1.5 Revisión y Mejora Continua del Servicio", contenido: "<p>Los SLA no son estáticos:</p><ul style='padding-left:1.5rem;'><li>Se revisan trimestralmente para ajustar plazos irreales.</li><li>Se analizan las métricas (MTTR, FCR) para identificar cuellos de botella en el equipo de soporte.</li><li>Se actualizan según nuevos servicios o cambios en la infraestructura de la organización.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Medible", explicacion: "Se basa en datos y tiempos objetivos, no en percepciones." },
      { titulo: "Comprometido", explicacion: "Establece responsabilidades claras para el equipo de soporte." },
      { titulo: "Dinámico", explicacion: "Se ajusta según la madurez y capacidad del equipo de TI." },
      { titulo: "Transparente", explicacion: "El usuario conoce las reglas del juego desde el inicio." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Profesionalismo", explicacion: "Eleva el estándar del servicio de TI a nivel empresarial." },
        { titulo: "Eficiencia", explicacion: "Ayuda al equipo a enfocarse en lo que realmente importa (prioridades)." },
        { titulo: "Satisfacción", explicacion: "Los usuarios confían más en un servicio con plazos claros." }
      ],
      desventajas: [
        { titulo: "Rigidez", explicacion: "Puede generar estrés si los plazos son poco realistas." },
        { titulo: "Complejidad", explicacion: "Requiere un sistema de tickets bien configurado para medir los tiempos." }
      ]
    },
    cuadroComparativo: {
      titulo: "Niveles de Prioridad Típicos",
      columnas: ["Prioridad", "Impacto", "Urgencia", "Ejemplo de SLA de Resolución"],
      filas: [
        ["P1 (Crítica)", "Alto (toda la organización)", "Alta (inmediata)", "2 a 4 horas"],
        ["P2 (Alta)", "Medio (departamento)", "Alta (mismo día)", "8 horas laborales"],
        ["P3 (Media)", "Bajo (1 usuario)", "Media (1-2 días)", "24 a 48 horas"],
        ["P4 (Baja)", "Bajo (1 usuario)", "Baja (cuando se pueda)", "5 días laborales"]
      ]
    },
    videos: [
      { titulo: "¿Qué es un SLA y cómo se aplica en Soporte TI?", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v1_1", duracion: "14:30" },
      { titulo: "Matriz de Priorización: Impacto vs Urgencia", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v1_2", duracion: "12:45" },
      { titulo: "Diferencia entre SLA y OLA en ITIL", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v1_3", duracion: "10:20" },
      { titulo: "Cómo gestionar las expectativas del usuario en TI", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v1_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-004-2do-t3-2", modulo: "esp-004", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Soporte a Dispositivos Móviles y Tablets (BYOD y MDM)",
    introduccion: "El entorno laboral moderno incluye smartphones y tablets. El técnico de soporte debe estar preparado para asistir a los usuarios con problemas de sincronización de correo, configuración de WiFi, aplicaciones corporativas y políticas de seguridad en dispositivos móviles.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más del 60% de las empresas permiten el modelo BYOD (Bring Your Own Device), donde los empleados usan sus propios teléfonos para trabajar. Esto requiere un equilibrio delicado entre facilitar el trabajo y proteger los datos de la empresa mediante MDM." },
    paraQueSirve: "• Configurar y solucionar problemas de correo electrónico y VPN en móviles\n• Comprender los conceptos básicos de MDM (Mobile Device Management)\n• Asistir a usuarios en políticas de seguridad móvil (contraseñas, bloqueo)\n• Diagnosticar fallos comunes de batería, almacenamiento y conectividad",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 El modelo BYOD (Bring Your Own Device)", contenido: "<p>Ventajas y desafíos de que el usuario use su propio equipo:</p><ul style='padding-left:1.5rem;'><li><strong>Ventajas:</strong> Menor costo de hardware para la empresa, el usuario está familiarizado con su dispositivo.</li><li><strong>Desafíos:</strong> Riesgos de seguridad, mezcla de datos personales y corporativos, dificultad para estandarizar el soporte.</li><li><strong>Rol del soporte:</strong> Guiar al usuario en la instalación de perfiles de correo y aplicaciones aprobadas, sin violar su privacidad.</li></ul>" },
        { titulo: "2.2 Fundamentos de MDM (Mobile Device Management)", contenido: "<p>Software que permite a TI gestionar dispositivos móviles:</p><ul style='padding-left:1.5rem;'><li><strong>Funciones clave:</strong> Inventario de dispositivos, despliegue remoto de aplicaciones, cumplimiento de políticas (ej. exigir PIN de 6 dígitos).</li><li><strong>Acciones remotas:</strong> Bloqueo de pantalla, borrado remoto (wipe) en caso de robo o pérdida, geolocalización (si la política lo permite).</li><li><strong>Ejemplos de herramientas:</strong> Microsoft Intune, VMware Workspace ONE, Jamf (para Apple).</li></ul>" },
        { titulo: "2.3 Configuración y Soporte de Correo en Móviles", contenido: "<p>El problema más frecuente en soporte móvil:</p><ul style='padding-left:1.5rem;'><li><strong>Protocolos:</strong> IMAP (sincroniza carpetas, recomendado) vs. POP3 (descarga y borra del servidor, obsoleto para empresas).</li><li><strong>Configuración manual:</strong> Servidor de entrada (IMAP), servidor de salida (SMTP), puertos (993 para IMAP SSL, 587 para SMTP TLS).</li><li><strong>Diagnóstico:</strong> Verificar contraseña, estado de la red, y si la cuenta está bloqueada por intentos fallidos.</li></ul>" },
        { titulo: "2.4 Resolución de Problemas Comunes en Móviles", contenido: "<p>Guía rápida de troubleshooting:</p><ul style='padding-left:1.5rem;'><li><strong>'No conecta al WiFi':</strong> Olvidar red, reiniciar, verificar si el certificado de la red empresarial está instalado.</li><li><strong>'La batería se agota rápido':</strong> Revisar aplicaciones en segundo plano, brillo de pantalla, o baterías degradadas (ciclos de carga).</li><li><strong>'Almacenamiento lleno':</strong> Limpiar caché de aplicaciones, usar almacenamiento en la nube corporativa.</li></ul>" },
        { titulo: "2.5 Seguridad Básica en Dispositivos Móviles", contenido: "<p>Políticas que el soporte debe verificar o configurar:</p><ul style='padding-left:1.5rem;'><li><strong>Bloqueo de pantalla:</strong> Exigir PIN, patrón o biometría (huella/rostro).</li><li><strong>Cifrado:</strong> Asegurar que el cifrado de dispositivo esté activado (estándar en iOS y Android modernos).</li><li><strong>Actualizaciones de SO:</strong> Fomentar o forzar la instalación de parches de seguridad.</li><li><strong>Prohibición de 'Jailbreak' o 'Root':</strong> Dispositivos modificados no deben acceder a datos corporativos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Accesible", explicacion: "El soporte debe ser remoto y ágil, ya que el usuario no suele llevar el móvil a la mesa de ayuda." },
      { titulo: "Seguro", explicacion: "Equilibrio entre usabilidad y protección de datos corporativos." },
      { titulo: "Diverso", explicacion: "Requiere conocimientos tanto de iOS como de Android." },
      { titulo: "Preventivo", explicacion: "El MDM permite actuar antes de que un dispositivo perdido se convierta en una brecha." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Flexibilidad", explicacion: "Los usuarios trabajan desde cualquier lugar." },
        { titulo: "Control", explicacion: "El MDM permite gestionar la flota de forma centralizada." },
        { titulo: "Productividad", explicacion: "El usuario usa un dispositivo que ya conoce." }
      ],
      desventajas: [
        { titulo: "Privacidad", explicacion: "Los usuarios pueden sentir que la empresa invade su dispositivo personal." },
        { titulo: "Fragmentación", explicacion: "Múltiples versiones de SO y marcas complican el diagnóstico." }
      ]
    },
    cuadroComparativo: {
      titulo: "IMAP vs. POP3 en Correo Móvil",
      columnas: ["Característica", "IMAP", "POP3"],
      filas: [
        ["Sincronización", "Bidireccional (carpetas se reflejan)", "Unidireccional (descarga y borra del servidor)"],
        ["Acceso desde múltiples dispositivos", "Sí, ideal", "No, causa conflictos"],
        ["Almacenamiento", "En el servidor", "En el dispositivo local"],
        ["Recomendación empresarial", "Altamente recomendado", "Obsoleto / No recomendado"]
      ]
    },
    videos: [
      { titulo: "Introducción a MDM (Mobile Device Management)", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v2_1", duracion: "16:30" },
      { titulo: "Cómo configurar correo corporativo en Android e iOS", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v2_2", duracion: "12:45" },
      { titulo: "Troubleshooting básico de WiFi en dispositivos móviles", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v2_3", duracion: "10:20" },
      { titulo: "Políticas de seguridad y BYOD en la empresa", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v2_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-004-2do-t3-3", modulo: "esp-004", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Soporte a Aplicaciones de Productividad y Oficina",
    introduccion: "Las suites ofimáticas (Microsoft 365, Google Workspace) son el núcleo del trabajo diario. El técnico de soporte debe dominar la resolución de incidencias de licencias, sincronización, complementos y problemas de rendimiento en estas aplicaciones.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Más del 70% de los tickets de soporte de nivel 1 están relacionados con aplicaciones de oficina: olvidos de contraseña, problemas de impresión desde Word, o errores de sincronización en OneDrive/Google Drive." },
    paraQueSirve: "• Diagnosticar y resolver fallos en procesadores de texto, hojas de cálculo y presentaciones\n• Gestionar licencias de software y activaciones\n• Solucionar problemas de sincronización en la nube (OneDrive, Drive)\n• Asistir en la configuración de complementos y macros básicas",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Gestión de Licencias y Activación", contenido: "<p>Problemas comunes y soluciones:</p><ul style='padding-left:1.5rem;'><li><strong>'Producto sin licencia':</strong> Verificar que el usuario haya iniciado sesión con la cuenta corporativa correcta.</li><li><strong>Desactivación de dispositivos:</strong> En Microsoft 365, el usuario puede tener un límite de 5 dispositivos. El soporte puede ayudar a desactivar dispositivos antiguos desde el portal de Microsoft.</li><li><strong>Herramientas de diagnóstico:</strong> Asistente de soporte y recuperación de Microsoft (SaRA).</li></ul>" },
        { titulo: "3.2 Resolución de Problemas de Rendimiento", contenido: "<p>Cuando Word, Excel o PowerPoint se vuelven lentos o se cierran:</p><ul style='padding-left:1.5rem;'><li><strong>Modo seguro:</strong> Iniciar la aplicación en modo seguro (ej. `winword /safe`) para descartar problemas con complementos.</li><li><strong>Desactivar complementos:</strong> Deshabilitar add-ins de terceros (ej. gestores de PDF, correctores) que causan conflictos.</li><li><strong>Reparación de Office:</strong> Usar la herramienta de 'Reparación en línea' desde el Panel de Control o Configuración de Windows.</li></ul>" },
        { titulo: "3.3 Sincronización y Almacenamiento en la Nube", contenido: "<p>Soporte a OneDrive, Google Drive o Dropbox:</p><ul style='padding-left:1.5rem;'><li><strong>'Siempre en espera' o 'Procesando cambios':</strong> Verificar conexión a internet, espacio de almacenamiento disponible y si hay archivos con nombres no válidos (caracteres especiales).</li><li><strong>Archivos bajo demanda:</strong> Explicar al usuario que los archivos con un icono de nube no ocupan espacio local hasta que se abren.</li><li><strong>Restauración de versiones:</strong> Enseñar al usuario a recuperar versiones anteriores de un archivo desde la interfaz web.</li></ul>" },
        { titulo: "3.4 Problemas de Impresión desde Aplicaciones", contenido: "<p>El clásico 'no imprime' desde Word o Excel:</p><ul style='padding-left:1.5rem;'><li><strong>Verificar impresora predeterminada:</strong> Asegurar que la aplicación esté apuntando a la impresora correcta.</li><li><strong>Cola de impresión atascada:</strong> Detener el servicio 'Spooler de impresión', borrar archivos en `C:\Windows\System32\spool\PRINTERS` y reiniciar el servicio.</li><li><strong>Controladores:</strong> Actualizar o reinstalar el driver de la impresora.</li></ul>" },
        { titulo: "3.5 Soporte a Navegadores Web Corporativos", contenido: "<p>La mayoría de las aplicaciones modernas son web:</p><ul style='padding-left:1.5rem;'><li><strong>Limpieza de caché y cookies:</strong> Primer paso para resolver problemas de inicio de sesión o visualización de páginas.</li><li><strong>Extensiones:</strong> Desactivar extensiones que bloquean scripts o anuncios, ya que a veces rompen la funcionalidad de aplicaciones web internas.</li><li><strong>Navegación InPrivate/Incógnito:</strong> Usarla para probar si el problema es específico del perfil del usuario.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Frecuente", explicacion: "Representa la mayor parte del volumen de tickets de soporte." },
      { titulo: "Estandarizado", explicacion: "Las soluciones suelen estar documentadas en bases de conocimiento." },
      { titulo: "Crítico", explicacion: "Afecta directamente la productividad diaria del usuario." },
      { titulo: "Remoto", explicacion: "La mayoría de estos problemas se resuelven sin contacto físico." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Resolución rápida", explicacion: "Con las herramientas adecuadas, se resuelven en minutos." },
        { titulo: "Automatizable", explicacion: "Muchos problemas se pueden prevenir con scripts o políticas de grupo." },
        { titulo: "Alto impacto", explicacion: "Mejorar el rendimiento de Office beneficia a toda la organización." }
      ],
      desventajas: [
        { titulo: "Repetitivo", explicacion: "Puede ser monótono para el técnico si no se automatiza." },
        { titulo: "Dependencia del usuario", explicacion: "A veces el problema es un error humano difícil de replicar." }
      ]
    },
    cuadroComparativo: {
      titulo: "Herramientas de Reparación de Office",
      columnas: ["Herramienta", "Cuándo usarla", "Nivel de intervención", "Pérdida de datos"],
      filas: [
        ["Reparación Rápida", "Fallos leves, iconos que no cargan", "Baja (local)", "Ninguna"],
        ["Reparación en Línea", "Fallos persistentes, archivos corruptos", "Media (descarga archivos)", "Ninguna"],
        ["Desinstalación / Reinstalación", "Último recurso, errores de registro graves", "Alta", "Ninguna (si se hace bien)"]
      ]
    },
    videos: [
      { titulo: "Cómo reparar Microsoft Office (Rápido y en Línea)", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v3_1", duracion: "10:30" },
      { titulo: "Solución de problemas de sincronización de OneDrive", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v3_2", duracion: "12:45" },
      { titulo: "Cómo limpiar la cola de impresión en Windows", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v3_3", duracion: "8:20" },
      { titulo: "Gestión de licencias en Microsoft 365 para soporte", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v3_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-004-2do-t3-4", modulo: "esp-004", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Diagnóstico y Resolución de Fallos en Impresoras y Periféricos",
    introduccion: "Las impresoras, escáneres y periféricos son fuentes constantes de tickets de soporte. Un técnico eficiente debe dominar tanto el mantenimiento preventivo como el diagnóstico lógico y físico de estos dispositivos para minimizar el tiempo de inactividad.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 80% de los problemas de impresoras se deben a atascos de papel por humedad, tóner de baja calidad o controladores desactualizados. Un buen mantenimiento preventivo reduce estos tickets drásticamente." },
    paraQueSirve: "• Diagnosticar y resolver atascos de papel y errores de hardware en impresoras\n• Configurar impresoras de red y compartir recursos de impresión\n• Solucionar problemas de escaneo y digitalización de documentos\n• Realizar mantenimiento preventivo de impresoras láser y de inyección",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 Diagnóstico de Impresoras Láser", contenido: "<p>Errores comunes y sus causas:</p><ul style='padding-left:1.5rem;'><li><strong>Manchas repetitivas:</strong> Indican un tambor (drum) o rodillo de fusión (fuser) dañado. La distancia entre manchas ayuda a identificar el rodillo específico.</li><li><strong>Páginas en blanco:</strong> Cartucho de tóner vacío, cinta de sellado no retirada o problema en el láser.</li><li><strong>Atascos de papel:</strong> Rodillos de alimentación (pickup rollers) desgastados, papel húmedo o residuos de etiquetas en el camino del papel.</li></ul>" },
        { titulo: "4.2 Diagnóstico de Impresoras de Inyección de Tinta", contenido: "<p>Problemas típicos y soluciones:</p><ul style='padding-left:1.5rem;'><li><strong>Cabezales obstruidos:</strong> Ejecutar la utilidad de 'Limpieza de cabezales' desde el software del fabricante. Si persiste, limpieza manual con líquido de limpieza.</li><li><strong>Colores desalineados:</strong> Ejecutar la 'Alineación de cabezales'.</li><li><strong>La impresora no es reconocida:</strong> Reinstalar el controlador, cambiar el cable USB o verificar la conexión de red.</li></ul>" },
        { titulo: "4.3 Configuración de Impresoras en Red", contenido: "<p>El estándar en entornos corporativos:</p><ul style='padding-left:1.5rem;'><li><strong>IP Estática:</strong> Asignar una IP fija a la impresora para evitar que cambie y rompa las colas de impresión de los usuarios.</li><li><strong>Instalación por puerto TCP/IP:</strong> En Windows, agregar la impresora manualmente usando su dirección IP, no por detección automática (que suele fallar).</li><li><strong>Compartir impresora:</strong> Configurar un servidor de impresión (Print Server) o compartir desde un PC anfitrión (menos recomendado).</li></ul>" },
        { titulo: "4.4 Soporte a Escáneres y Digitalización", contenido: "<p>Resolución de problemas de escaneo:</p><ul style='padding-left:1.5rem;'><li><strong>'No se encuentra el escáner':</strong> Verificar que el servicio 'Adquisición de imágenes de Windows (WIA)' esté en ejecución.</li><li><strong>Escaneo a red (SMB):</strong> Problemas comunes de permisos de carpeta o credenciales de usuario expiradas en el panel de la impresora.</li><li><strong>Calidad de escaneo:</strong> Limpiar el cristal del escáner y la tira blanca de calibración con un paño suave y alcohol isopropílico.</li></ul>" },
        { titulo: "4.5 Mantenimiento Preventivo de Impresoras", contenido: "<p>Rutinas para extender la vida útil:</p><ul style='padding-left:1.5rem;'><li><strong>Limpieza interna:</strong> Usar un paño seco o aspiradora especial para tóner (nunca aire comprimido normal, ya que dispersa el tóner).</li><li><strong>Actualización de firmware:</strong> Aplicar parches de seguridad y estabilidad proporcionados por el fabricante.</li><li><strong>Uso de consumibles originales:</strong> Fomentar el uso de tóner/tinta original o remanufacturada de alta calidad para evitar daños en los cabezales o fusores.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Práctico", explicacion: "Requiere intervención física y conocimiento de los componentes internos." },
      { titulo: "Metódico", explicacion: "El diagnóstico sigue un patrón lógico (de lo simple a lo complejo)." },
      { titulo: "Preventivo", explicacion: "La limpieza y el buen uso evitan el 80% de las fallas." },
      { titulo: "Crítico", explicacion: "La impresión es un servicio esencial en la mayoría de las oficinas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Resolución efectiva", explicacion: "Un buen diagnóstico ahorra costos de reemplazo innecesario." },
        { titulo: "Satisfacción del usuario", explicacion: "Restaurar la impresión rápidamente es muy valorado." },
        { titulo: "Ahorro", explicacion: "El mantenimiento preventivo extiende la vida del equipo." }
      ],
      desventajas: [
        { titulo: "Suciedad", explicacion: "El tóner y la tinta pueden ser complicados de limpiar." },
        { titulo: "Frustración", explicacion: "Los atascos de papel recurrentes pueden ser difíciles de erradicar." }
      ]
    },
    cuadroComparativo: {
      titulo: "Láser vs. Inyección: Problemas Comunes",
      columnas: ["Tipo de Impresora", "Problema Frecuente", "Causa Probable", "Solución Básica"],
      filas: [
        ["Láser", "Manchas repetitivas", "Tambor o fusor dañado", "Reemplazar el componente"],
        ["Láser", "Tóner que no se adhiere", "Fusor no calienta", "Revisar fusor o configuración de papel"],
        ["Inyección", "Rayas o colores faltantes", "Cabezales obstruidos", "Ejecutar limpieza de cabezales"],
        ["Inyección", "No imprime nada", "Tuberías de aire en la tinta", "Purgar cartuchos o sistema de tinta"]
      ]
    },
    videos: [
      { titulo: "Diagnóstico de manchas en impresoras láser", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v4_1", duracion: "14:30" },
      { titulo: "Cómo instalar una impresora de red por IP en Windows", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v4_2", duracion: "10:45" },
      { titulo: "Mantenimiento preventivo de impresoras de inyección", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v4_3", duracion: "12:20" },
      { titulo: "Solución de problemas de escaneo a carpeta de red", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v4_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-004-2do-t3-5", modulo: "esp-004", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Soporte a Conectividad de Red para Usuarios Finales",
    introduccion: "La conectividad es el oxígeno de la oficina moderna. El técnico de soporte debe ser capaz de diagnosticar y resolver problemas de red a nivel de usuario final, desde un cable de red suelto hasta problemas de configuración de VPN o DNS.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El comando 'ping' sigue siendo la herramienta más utilizada por los técnicos de soporte en todo el mundo para diagnosticar problemas de conectividad, a pesar de tener más de 40 años de antigüedad." },
    paraQueSirve: "• Diagnosticar fallos de conectividad cableada e inalámbrica en el puesto de trabajo\n• Configurar y solucionar problemas de VPN y acceso remoto\n• Resolver problemas de resolución de nombres (DNS) en el equipo del usuario\n• Utilizar herramientas de diagnóstico de red de forma efectiva",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Diagnóstico de Conectividad Cableada", contenido: "<p>Pasos lógicos para resolver 'No tengo internet':</p><ol style='padding-left:1.5rem;'><li><strong>Capa Física:</strong> Verificar que el cable de red esté conectado y que las luces del puerto (link/act) estén encendidas.</li><li><strong>Configuración IP:</strong> Ejecutar `ipconfig`. Si la IP es 169.254.x.x, el equipo no está recibiendo DHCP.</li><li><strong>Pruebas de conectividad:</strong> `ping` a la puerta de enlace (gateway), luego `ping` a 8.8.8.8 (Internet), luego `ping` a google.com (DNS).</li><li><strong>Acción correctiva:</strong> `ipconfig /release` y `ipconfig /renew`, o reponer el cable/patch cord.</li></ol>" },
        { titulo: "5.2 Soporte a Redes Inalámbricas (WiFi)", contenido: "<p>Problemas comunes y soluciones:</p><ul style='padding-left:1.5rem;'><li><strong>'No se puede conectar a esta red':</strong> 'Olvidar' la red, reiniciar el adaptador WiFi, verificar que la contraseña sea correcta.</li><li><strong>Señal débil:</strong> Acercar el equipo al punto de acceso, verificar si hay interferencias físicas (paredes gruesas) o electromagnéticas.</li><li><strong>Problemas de certificado:</strong> En redes empresariales (WPA2-Enterprise), a veces es necesario eliminar el certificado antiguo y volver a autenticar con las credenciales de dominio.</li></ul>" },
        { titulo: "5.3 Resolución de Problemas de DNS", contenido: "<p>Cuando hay internet (ping a 8.8.8.8 funciona) pero no cargan las webs:</p><ul style='padding-left:1.5rem;'><li><strong>Limpieza de caché:</strong> `ipconfig /flushdns`.</li><li><strong>Verificación de servidores DNS:</strong> Asegurar que el equipo esté usando los servidores DNS corporativos o públicos correctos.</li><li><strong>Prueba con nslookup:</strong> Ejecutar `nslookup google.com` para ver si el servidor DNS responde correctamente.</li></ul>" },
        { titulo: "5.4 Soporte a VPN (Red Privada Virtual)", contenido: "<p>Asistencia a usuarios en teletrabajo:</p><ul style='padding-left:1.5rem;'><li><strong>'No conecta':</strong> Verificar que el usuario tenga internet local, que las credenciales de VPN sean correctas y que no haya otro firewall o antivirus bloqueando el túnel.</li><li><strong>'Conecta pero no hay acceso a recursos':</strong> Problema de enrutamiento o split tunneling. Verificar que el equipo esté recibiendo la IP correcta del pool de la VPN.</li><li><strong>Reinicio del adaptador TAP/VPN:</strong> A veces, desactivar y reactivar el adaptador de red virtual soluciona el bloqueo.</li></ul>" },
        { titulo: "5.5 Herramientas de Diagnóstico de Red en Windows", contenido: "<p>Comandos esenciales que todo técnico debe dominar:</p><ul style='padding-left:1.5rem;'><li><strong>ping:</strong> Prueba de conectividad básica.</li><li><strong>tracert:</strong> Muestra la ruta y dónde se pierde la conexión.</li><li><strong>ipconfig /all:</strong> Muestra toda la configuración de red, incluyendo la dirección MAC.</li><li><strong>netstat -an:</strong> Muestra las conexiones activas y puertos a la escucha (útil para detectar malware o conflictos de puertos).</li><li><strong>nslookup:</strong> Diagnóstico de resolución de nombres DNS.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Lógico", explicacion: "Requiere seguir un orden de capas (de física a aplicación) para ser efectivo." },
      { titulo: "Herramientas", explicacion: "Se basa en comandos y utilidades de diagnóstico." },
      { titulo: "Crítico", explicacion: "Sin red, la mayoría de las herramientas de trabajo modernas son inútiles." },
      { titulo: "Metódico", explicacion: "El aislamiento de variables es clave para encontrar la causa." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Resolución remota", explicacion: "La mayoría de estos problemas se pueden guiar por teléfono o escritorio remoto." },
        { titulo: "Estandarizado", explicacion: "Los pasos de diagnóstico son universales y predecibles." },
        { titulo: "Alto impacto", explicacion: "Restaurar la red restaura la productividad de inmediato." }
      ],
      desventajas: [
        { titulo: "Dependencia externa", explicacion: "A veces el problema es del proveedor de Internet (ISP) y el técnico solo puede esperar." },
        { titulo: "Complejidad", explicacion: "Los problemas de enrutamiento o DNS pueden ser difíciles de explicar al usuario." }
      ]
    },
    cuadroComparativo: {
      titulo: "Comandos de Diagnóstico de Red",
      columnas: ["Comando", "Función Principal", "Ejemplo de Uso"],
      filas: [
        ["ping", "Verificar conectividad básica", "ping 8.8.8.8"],
        ["tracert", "Identificar dónde se rompe la ruta", "tracert google.com"],
        ["ipconfig /flushdns", "Limpiar caché de resolución de nombres", "ipconfig /flushdns"],
        ["nslookup", "Probar un servidor DNS específico", "nslookup google.com 8.8.8.8"]
      ]
    },
    videos: [
      { titulo: "Metodología de diagnóstico de red paso a paso", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v5_1", duracion: "16:30" },
      { titulo: "Solución de problemas de WiFi en Windows 10/11", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v5_2", duracion: "12:45" },
      { titulo: "Cómo diagnosticar y resolver fallos de VPN", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v5_3", duracion: "14:20" },
      { titulo: "Uso de comandos de red para soporte técnico", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v5_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-004-2do-t3-6", modulo: "esp-004", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Técnicas de Escalamiento de Incidencias y Trabajo con Proveedores",
    introduccion: "No todos los problemas pueden ser resueltos en el Nivel 1. El escalamiento es una habilidad crítica que implica transferir la incidencia al Nivel 2, Nivel 3 o a un proveedor externo de manera ordenada, con toda la información necesaria para agilizar la resolución.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Un ticket mal escalado, sin la información adecuada, puede rebotar entre niveles varias veces, multiplicando el tiempo de resolución y frustrando tanto al usuario como a los técnicos de niveles superiores." },
    paraQueSirve: "• Identificar cuándo un incidente supera las capacidades del Nivel 1\n• Documentar y preparar el ticket para un escalamiento efectivo\n• Gestionar y dar seguimiento a casos abiertos con proveedores externos\n• Comunicar el estado del escalamiento al usuario final de forma profesional",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Criterios de Escalamiento", contenido: "<p>¿Cuándo escalar un ticket?</p><ul style='padding-left:1.5rem;'><li><strong>Falta de conocimientos/herramientas:</strong> El problema requiere acceso a servidores, configuración de red avanzada o diagnóstico de hardware complejo.</li><li><strong>Incidente masivo:</strong> Múltiples usuarios reportan el mismo problema (posible fallo de servidor o red).</li><li><strong>SLA en riesgo:</strong> El tiempo de resolución está por vencer y se necesita ayuda urgente.</li><li><strong>Solicitud del usuario:</strong> El usuario solicita hablar con un supervisor o especialista (debe manejarse con tacto).</li></ul>" },
        { titulo: "6.2 Preparación del Ticket para Escalamiento", contenido: "<p>Un buen escalamiento incluye:</p><ul style='padding-left:1.5rem;'><li><strong>Resumen claro:</strong> Descripción concisa del problema.</li><li><strong>Pasos ya realizados:</strong> 'Ya reinicié el equipo, verifiqué el cable de red y renové la IP. El problema persiste'.</li><li><strong>Evidencia:</strong> Capturas de pantalla de mensajes de error, resultados de comandos (ping, tracert) o fotos del hardware.</li><li><strong>Datos del usuario:</strong> Nombre, extensión, ubicación y horario de disponibilidad para contacto.</li></ul>" },
        { titulo: "6.3 Tipos de Escalamiento", contenido: "<p>Dos direcciones principales:</p><ul style='padding-left:1.5rem;'><li><strong>Escalamiento Jerárquico (Funcional):</strong> Transferir a un técnico con más conocimientos técnicos (Nivel 2 o 3) o a un supervisor.</li><li><strong>Escalamiento a Proveedor Externo:</strong> Abrir un caso con el fabricante del hardware (ej. Dell, HP) o proveedor de software (ej. Microsoft, proveedor de Internet) cuando el problema es un defecto de fábrica o un fallo del servicio.</li></ul>" },
        { titulo: "6.4 Gestión de Casos con Proveedores", contenido: "<p>Cómo interactuar eficazmente con soporte externo:</p><ul style='padding-left:1.5rem;'><li><strong>Tener a mano:</strong> Número de serie del equipo, versión del firmware/Software, y descripción detallada del fallo.</li><li><strong>Seguimiento:</strong> Anotar el número de caso (Case ID), el nombre del agente y la fecha del próximo contacto.</li><li><strong>Escalamiento dentro del proveedor:</strong> Si el primer nivel de soporte externo no resuelve, solicitar educadamente que el caso sea escalado a un ingeniero de nivel 2 o 3 del proveedor.</li></ul>" },
        { titulo: "6.5 Comunicación con el Usuario Durante el Escalamiento", contenido: "<p>Mantener al usuario informado es clave para la satisfacción:</p><ul style='padding-left:1.5rem;'><li><strong>Transparencia:</strong> 'Su caso requiere atención especializada. Lo he escalado al equipo de redes y le actualizaré en un máximo de 4 horas'.</li><li><strong>No abandonar:</strong> El técnico de Nivel 1 sigue siendo el 'dueño' del ticket ante el usuario, aunque otro lo esté resolviendo técnicamente.</li><li><strong>Cierre:</strong> Confirmar con el usuario que la solución aplicada por el Nivel 2 fue efectiva antes de cerrar el ticket.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Estructurado", explicacion: "Sigue un flujo definido para no perder información." },
      { titulo: "Colaborativo", explicacion: "Requiere trabajo en equipo entre diferentes niveles de soporte." },
      { titulo: "Transparente", explicacion: "Mantiene al usuario informado sobre el progreso de su incidencia." },
      { titulo: "Eficiente", explicacion: "Evita la duplicación de esfuerzos y diagnósticos." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Resolución experta", explicacion: "El problema llega a quien tiene las herramientas para solucionarlo." },
        { titulo: "Aprendizaje", explicacion: "El Nivel 1 aprende observando cómo resuelven los niveles superiores." },
        { titulo: "Trazabilidad", explicacion: "Queda registro de todo el proceso de resolución." }
      ],
      desventajas: [
        { titulo: "Tiempo", explicacion: "El escalamiento puede alargar el tiempo total de resolución." },
        { titulo: "Fricción", explicacion: "Si la documentación es mala, puede generar fricción entre niveles de soporte." }
      ]
    },
    cuadroComparativo: {
      titulo: "Escalamiento Interno vs. Externo",
      columnas: ["Aspecto", "Escalamiento Interno (Nivel 2/3)", "Escalamiento a Proveedor Externo"],
      filas: [
        ["Velocidad", "Generalmente más rápido (horas)", "Más lento (días, dependiendo del SLA del proveedor)"],
        ["Costo", "Costo interno de nómina", "Puede tener costo si no hay garantía o contrato de soporte"],
        ["Información requerida", "Contexto interno, acceso a la red", "Números de serie, logs específicos, versión de firmware"],
        ["Control", "Totalmente controlado por la empresa", "Dependiente de la respuesta del proveedor"]
      ]
    },
    videos: [
      { titulo: "Cuándo y cómo escalar un ticket de soporte", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v6_1", duracion: "12:30" },
      { titulo: "Cómo documentar un escalamiento de manera efectiva", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v6_2", duracion: "10:45" },
      { titulo: "Cómo abrir y gestionar un caso con un proveedor de TI", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v6_3", duracion: "14:20" },
      { titulo: "Comunicación con el usuario durante un escalamiento", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v6_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-004-2do-t3-7", modulo: "esp-004", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Gestión del Conocimiento y Base de Conocimientos (KB) para Soporte",
    introduccion: "Una Base de Conocimientos (Knowledge Base o KB) es el activo más valioso de un equipo de soporte. Permite resolver problemas de forma rápida y consistente, reducir la dependencia de individuos específicos y facilitar el autoservicio del usuario.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Los equipos de soporte que utilizan activamente una Base de Conocimientos bien mantenida logran resolver hasta un 30% más de incidentes en el primer contacto (FCR) y reducen el tiempo de formación de nuevos técnicos en un 50%." },
    paraQueSirve: "• Crear y mantener artículos de solución claros y estructurados\n• Fomentar el autoservicio del usuario final\n• Estandarizar las soluciones a problemas recurrentes\n• Facilitar la incorporación y formación de nuevos miembros del equipo de soporte",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 ¿Qué es una Base de Conocimientos (KB)?", contenido: "<p>Es un repositorio centralizado de información:</p><ul style='padding-left:1.5rem;'><li><strong>Para el equipo de soporte:</strong> Procedimientos paso a paso, scripts, guías de configuración y soluciones a errores específicos.</li><li><strong>Para el usuario final (Autoservicio):</strong> Preguntas frecuentes (FAQs), tutoriales de 'cómo hacer X' y guías de solución de problemas básicos (ej. 'Cómo conectar la impresora').</li><li><strong>Beneficio:</strong> Reduce el volumen de tickets y empodera al usuario.</li></ul>" },
        { titulo: "7.2 Estructura de un Artículo de KB Efectivo", contenido: "<p>Un buen artículo debe ser fácil de encontrar y de seguir:</p><ul style='padding-left:1.5rem;'><li><strong>Título descriptivo:</strong> Debe contener las palabras clave que el usuario o técnico buscaría (ej. 'Error 0x80070005 al imprimir en Windows 11').</li><li><strong>Síntoma:</strong> Descripción clara de cómo se manifiesta el problema.</li><li><strong>Causa:</strong> Explicación breve de por qué ocurre.</li><li><strong>Solución:</strong> Pasos numerados, con capturas de pantalla o videos, para resolver el problema.</li><li><strong>Metadatos:</strong> Fecha de creación, autor, versión del software aplicable y fecha de última revisión.</li></ul>" },
        { titulo: "7.3 Ciclo de Vida de un Artículo de KB", contenido: "<p>La KB no es estática, requiere mantenimiento:</p><ol style='padding-left:1.5rem;'><li><strong>Creación:</strong> Un técnico documenta una solución nueva o recurrente.</li><li><strong>Revisión:</strong> Un compañero o supervisor verifica que los pasos sean correctos y seguros.</li><li><strong>Publicación:</strong> El artículo se hace disponible para el equipo o los usuarios.</li><li><strong>Uso y Retroalimentación:</strong> Los usuarios valoran el artículo (útil / no útil).</li><li><strong>Actualización o Retiro:</strong> Si el software cambia, el artículo se actualiza. Si la tecnología queda obsoleta, se archiva.</li></ol>" },
        { titulo: "7.4 Fomento del Autoservicio del Usuario", contenido: "<p>Cómo lograr que los usuarios usen la KB:</p><ul style='padding-left:1.5rem;'><li><strong>Integración con el portal de tickets:</strong> Antes de enviar un ticket, el sistema sugiere artículos de la KB basados en las palabras clave del asunto.</li><li><strong>Enlaces en firmas de correo:</strong> Incluir un enlace a la KB en las respuestas de los técnicos.</li><li><strong>Contenido amigable:</strong> Evitar jerga técnica excesiva en los artículos dirigidos a usuarios finales.</li></ul>" },
        { titulo: "7.5 Herramientas para Gestionar la KB", contenido: "<p>Plataformas comunes:</p><ul style='padding-left:1.5rem;'><li><strong>Integradas en el sistema de tickets:</strong> Jira Service Management, Zendesk, Freshservice (lo más eficiente, ya que está en el mismo flujo de trabajo).</li><li><strong>Wikis corporativas:</strong> Confluence, Notion, SharePoint (ideales para documentación técnica interna detallada).</li><li><strong>Regla de oro:</strong> 'Si resolviste un problema nuevo, documenta la solución antes de cerrar el ticket'.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Viva", explicacion: "Se actualiza constantemente con nueva información." },
      { titulo: "Accesible", explicacion: "Fácil de buscar y leer para técnicos y usuarios." },
      { titulo: "Estandarizada", explicacion: "Asegura que todos resuelvan el problema de la misma manera correcta." },
      { titulo: "Colaborativa", explicacion: "Se nutre de la experiencia de todo el equipo de soporte." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Eficiencia", explicacion: "Reduce drásticamente el tiempo de investigación y resolución." },
        { titulo: "Escalabilidad", explicacion: "Permite al equipo manejar más volumen de tickets sin aumentar el personal." },
        { titulo: "Calidad", explicacion: "Minimiza errores humanos al seguir procedimientos validados." }
      ],
      desventajas: [
        { titulo: "Mantenimiento", explicacion: "Requiere disciplina para no convertirse en un 'cementerio' de artículos obsoletos." },
        { titulo: "Adopción", explicacion: "Los técnicos a veces prefieren 'preguntar a un compañero' antes que buscar en la KB." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de Contenido en la KB",
      columnas: ["Tipo de Artículo", "Audiencia Principal", "Nivel de Detalle Técnico", "Ejemplo"],
      filas: [
        ["Guía de Autoservicio", "Usuario Final", "Bajo (sin jerga)", "Cómo configurar tu correo en el celular"],
        ["Procedimiento Operativo", "Técnico de Soporte", "Medio (pasos precisos)", "Pasos para reinstalar el driver de la impresora X"],
        ["Nota Técnica / Conocimiento", "Nivel 2/3", "Alto (causa raíz, comandos)", "Análisis del error de evento ID 45 en el servidor Y"]
      ]
    },
    videos: [
      { titulo: "Cómo crear una Base de Conocimientos efectiva", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v7_1", duracion: "14:30" },
      { titulo: "Estructura ideal de un artículo de solución", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v7_2", duracion: "10:45" },
      { titulo: "Fomentando el autoservicio en el usuario final", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v7_3", duracion: "12:20" },
      { titulo: "Herramientas populares para gestionar la KB", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v7_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-004-2do-t3-8", modulo: "esp-004", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Métricas de Desempeño en Soporte Técnico y Mejora Continua",
    introduccion: "Lo que no se mide, no se puede mejorar. Las métricas de soporte permiten evaluar la eficiencia del equipo, identificar áreas de mejora y demostrar el valor del departamento de TI ante la dirección de la organización.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una métrica mal elegida puede tener efectos negativos. Por ejemplo, medir solo la 'cantidad de tickets cerrados' puede incentivar a los técnicos a cerrar tickets prematuramente sin resolver el problema real del usuario." },
    paraQueSirve: "• Comprender y calcular las métricas clave de soporte (FCR, MTTR, MTBF)\n• Utilizar encuestas de satisfacción (CSAT y NPS) para medir la experiencia del usuario\n• Identificar tendencias y problemas recurrentes en la infraestructura\n• Presentar informes de desempeño a la gerencia para justificar mejoras",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Métricas de Eficiencia Operativa", contenido: "<p>Indicadores clave del rendimiento del equipo:</p><ul style='padding-left:1.5rem;'><li><strong>FCR (First Contact Resolution):</strong> Porcentaje de tickets resueltos en el primer contacto (llamada o chat). Un FCR alto indica un equipo bien capacitado y una buena KB.</li><li><strong>MTTR (Mean Time To Resolve):</strong> Tiempo promedio que tarda en resolverse un ticket desde que se abre hasta que se cierra.</li><li><strong>MTBF (Mean Time Between Failures):</strong> Tiempo promedio entre fallos de un mismo equipo o servicio. Ayuda a decidir si un equipo debe ser reemplazado en lugar de reparado.</li></ul>" },
        { titulo: "8.2 Métricas de Calidad y Satisfacción", contenido: "<p>La percepción del usuario es tan importante como la velocidad:</p><ul style='padding-left:1.5rem;'><li><strong>CSAT (Customer Satisfaction Score):</strong> Encuesta corta al cerrar el ticket (ej. 'Del 1 al 5, ¿qué tan satisfecho estuvo con la atención?').</li><li><strong>NPS (Net Promoter Score):</strong> Mide la lealtad. 'Del 0 al 10, ¿qué tan probable es que recomiende nuestro servicio de soporte?'.</li><li><strong>Importancia:</strong> Un ticket puede cerrarse rápido (buen MTTR), pero si el técnico fue grosero, el CSAT será bajo.</li></ul>" },
        { titulo: "8.3 Análisis de Tendencias y Problemas Recurrentes", contenido: "<p>Usar los datos para ser proactivo:</p><ul style='padding-left:1.5rem;'><li><strong>Categorización:</strong> Si el 30% de los tickets son 'olvido de contraseña', la solución no es contratar más técnicos, sino implementar un sistema de autoservicio de restablecimiento de contraseñas.</li><li><strong>Identificación de 'activos problemáticos':</strong> Un modelo específico de laptop que genera el 20% de los tickets de hardware debe ser investigado para un reemplazo masivo.</li></ul>" },
        { titulo: "8.4 Elaboración de Informes de Desempeño", contenido: "<p>Comunicando el valor del soporte a la gerencia:</p><ul style='padding-left:1.5rem;'><li><strong>Resumen ejecutivo:</strong> Gráficos claros de volumen de tickets, MTTR y CSAT del mes.</li><li><strong>Logros:</strong> 'Se redujo el MTTR en un 15% gracias a la nueva base de conocimientos'.</li><li><strong>Desafíos:</strong> 'El aumento de tickets de impresoras se debe al fin de vida útil del modelo X'.</li><li><strong>Solicitudes:</strong> 'Se solicita presupuesto para reemplazar 10 equipos obsoletos'.</li></ul>" },
        { titulo: "8.5 Mejora Continua (Ciclo PDCA)", contenido: "<p>El soporte nunca está 'terminado':</p><ul style='padding-left:1.5rem;'><li><strong>Planificar (Plan):</strong> Identificar un área de mejora (ej. bajo FCR).</li><li><strong>Hacer (Do):</strong> Implementar una solución (ej. capacitación en un tema específico).</li><li><strong>Verificar (Check):</strong> Medir si el FCR mejoró después de la capacitación.</li><li><strong>Actuar (Act):</strong> Estandarizar la capacitación para todos los nuevos ingresos.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Objetiva", explicacion: "Se basa en datos reales, no en opiniones." },
      { titulo: "Estratégica", explicacion: "Ayuda a tomar decisiones de negocio y presupuesto." },
      { titulo: "Cíclica", explicacion: "Fomenta la mejora continua del servicio." },
      { titulo: "Transparente", explicacion: "Muestra el rendimiento real del equipo de soporte." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Toma de decisiones", explicacion: "Permite justificar inversiones en tecnología o personal." },
        { titulo: "Motivación", explicacion: "Las buenas métricas reconocen el buen trabajo del equipo." },
        { titulo: "Proactividad", explicacion: "Ayuda a prevenir problemas antes de que generen muchos tickets." }
      ],
      desventajas: [
        { titulo: "Mala interpretación", explicacion: "Las métricas pueden manipularse si no se analizan en conjunto." },
        { titulo: "Sobrecarga", explicacion: "Demasiadas métricas pueden distraer al equipo de la atención real al usuario." }
      ]
    },
    cuadroComparativo: {
      titulo: "Métricas Clave de Soporte",
      columnas: ["Métrica", "Qué mide", "Objetivo típico", "Impacto si es bajo"],
      filas: [
        ["FCR", "Resolución en el primer contacto", "> 70%", "Aumento de volumen de tickets y frustración del usuario"],
        ["MTTR", "Tiempo promedio de resolución", "Según SLA (ej. < 4h)", "Usuarios inactivos por más tiempo"],
        ["CSAT", "Satisfacción del usuario", "> 4.5 / 5.0", "Mala percepción del departamento de TI"],
        ["MTBF", "Tiempo entre fallos de un activo", "El mayor posible", "Costos elevados de reparación constante"]
      ]
    },
    videos: [
      { titulo: "Métricas clave en un Help Desk (FCR, MTTR)", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v8_1", duracion: "14:30" },
      { titulo: "Cómo medir la satisfacción del usuario (CSAT y NPS)", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v8_2", duracion: "12:45" },
      { titulo: "Cómo crear un informe de desempeño de TI para gerencia", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v8_3", duracion: "16:20" },
      { titulo: "El ciclo de mejora continua en el soporte técnico", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v8_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-004-2do-t3-9", modulo: "esp-004", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Protección de Datos y Privacidad en la Atención al Usuario",
    introduccion: "El técnico de soporte tiene acceso privilegiado a información sensible. Cumplir con la Ley de Protección de Datos Personales y mantener la confidencialidad no es solo una buena práctica, es una obligación legal y ética fundamental.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Una de las causas más comunes de brechas de datos en las empresas no es un hackeo externo, sino la negligencia interna: técnicos que dejan contraseñas en post-its, no bloquean su pantalla o acceden a archivos de usuarios sin autorización." },
    paraQueSirve: "• Comprender los principios de la Ley de Protección de Datos Personales\n• Aplicar prácticas seguras en el manejo de contraseñas y datos de usuarios\n• Garantizar la confidencialidad durante las sesiones de soporte remoto o presencial\n• Realizar un borrado seguro de datos al dar de baja un equipo",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Fundamentos de la Protección de Datos Personales", contenido: "<p>Principios clave que el soporte debe respetar:</p><ul style='padding-left:1.5rem;'><li><strong>Minimización:</strong> Solo solicitar y acceder a los datos estrictamente necesarios para resolver la incidencia.</li><li><strong>Confidencialidad:</strong> No divulgar la información del usuario a terceros no autorizados.</li><li><strong>Integridad:</strong> Asegurar que los datos no sean alterados o destruidos accidentalmente durante el soporte.</li><li><strong>Consentimiento:</strong> Informar al usuario sobre qué se va a hacer con su equipo y obtener su permiso.</li></ul>" },
        { titulo: "9.2 Prácticas Seguras en el Manejo de Credenciales", contenido: "<p>Reglas de oro para el soporte técnico:</p><ul style='padding-left:1.5rem;'><li><strong>Nunca pedir la contraseña del usuario:</strong> El técnico debe tener herramientas para restablecerla, no para conocerla.</li><li><strong>Si el usuario la proporciona:</strong> Obligar al usuario a cambiarla inmediatamente después de la sesión de soporte.</li><li><strong>Prohibido anotar contraseñas:</strong> No en cuadernos, no en archivos de texto sin cifrar, no en el celular.</li><li><strong>Uso de cuentas de servicio:</strong> Utilizar cuentas de administrador de TI con sus propias credenciales, no las del usuario.</li></ul>" },
        { titulo: "9.3 Confidencialidad durante el Soporte Remoto", contenido: "<p>Protegiendo la privacidad en sesiones a distancia:</p><ul style='padding-left:1.5rem;'><li><strong>Notificación visible:</strong> El software de acceso remoto debe mostrar una barra visible indicando que la sesión está siendo controlada.</li><li><strong>Modo de privacidad:</strong> Utilizar la función de 'pantalla en negro' para que el usuario no vea lo que hace el técnico, o viceversa, evitando que el técnico vea archivos personales abiertos en el escritorio.</li><li><strong>Cierre de sesión:</strong> Asegurar que la conexión se termina completamente al finalizar el trabajo.</li></ul>" },
        { titulo: "9.4 Confidencialidad durante el Soporte Presencial", contenido: "<p>Ética en el puesto de trabajo del usuario:</p><ul style='padding-left:1.5rem;'><li><strong>Mirar solo lo necesario:</strong> No hojear documentos, correos o pestañas del navegador que no estén relacionadas con la incidencia.</li><li><strong>Limpiar el área:</strong> No tocar documentos físicos, post-its o el teléfono del usuario.</li><li><strong>Discreción:</strong> No comentar con otros compañeros detalles sobre la información o el comportamiento del usuario.</li></ul>" },
        { titulo: "9.5 Borrado Seguro de Datos al Dar de Baja un Equipo", contenido: "<p>Cuando una computadora o disco duro sale de la empresa:</p><ul style='padding-left:1.5rem;'><li><strong>No basta con formatear:</strong> Un formateo rápido permite la recuperación de datos con software sencillo.</li><li><strong>Borrado seguro (Wiping):</strong> Usar software que sobrescribe el disco múltiples veces con patrones aleatorios (ej. estándar DoD 5220.22-M o herramientas como DBAN).</li><li><strong>Destrucción física:</strong> Para discos con datos altamente sensibles o discos dañados, la trituración o perforación es la única garantía de que los datos no serán recuperados.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Obligatoria", explicacion: "Es un requisito legal, no una opción." },
      { titulo: "Ética", explicacion: "Se basa en la confianza y el respeto por la privacidad del usuario." },
      { titulo: "Preventiva", explicacion: "Evita costosas brechas de seguridad y sanciones legales." },
      { titulo: "Transversal", explicacion: "Aplica a todas las acciones del técnico, presenciales o remotas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Confianza", explicacion: "Los usuarios confían en un equipo de soporte que respeta su privacidad." },
        { titulo: "Cumplimiento", explicacion: "Protege a la organización de multas y daño reputacional." },
        { titulo: "Seguridad", explicacion: "Reduce drásticamente el riesgo de fugas de información interna." }
      ],
      desventajas: [
        { titulo: "Rigidez", explicacion: "Los protocolos estrictos pueden hacer que el soporte sea un poco más lento." },
        { titulo: "Responsabilidad", explicacion: "El técnico asume una gran responsabilidad legal por sus acciones." }
      ]
    },
    cuadroComparativo: {
      titulo: "Formateo vs. Borrado Seguro",
      columnas: ["Método", "Descripción", "Recuperación de datos posible", "Uso recomendado"],
      filas: [
        ["Formateo rápido", "Borra la tabla de archivos, no los datos", "Sí, con software sencillo", "Reasignación interna del mismo disco"],
        ["Borrado seguro (Wiping)", "Sobrescribe el disco con patrones aleatorios", "No (prácticamente imposible)", "Donación o venta del equipo a terceros"],
        ["Destrucción física", "Trituración o perforación del disco", "Imposible", "Discos con datos altamente confidenciales o dañados"]
      ]
    },
    videos: [
      { titulo: "Ley de Protección de Datos para técnicos de TI", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v9_1", duracion: "14:30" },
      { titulo: "Buenas prácticas de privacidad en soporte remoto", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v9_2", duracion: "10:45" },
      { titulo: "Cómo realizar un borrado seguro de datos (Wiping)", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v9_3", duracion: "12:20" },
      { titulo: "Ética y confidencialidad en el puesto de trabajo", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v9_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-004-2do-t3-10", modulo: "esp-004", nivel: "2do", trimestre: 3, unidad: 3,
    titulo: "Proyecto Integrador: Simulación de un Centro de Soporte Técnico (Help Desk)",
    introduccion: "Este proyecto pone a prueba todas las habilidades adquiridas. El estudiante deberá gestionar un ciclo completo de soporte técnico, desde la recepción del ticket hasta el cierre y la documentación, demostrando competencia técnica, habilidades blandas y cumplimiento de protocolos de seguridad.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "En una entrevista de trabajo para soporte técnico, los empleadores valoran más la capacidad del candidato para seguir un proceso de diagnóstico lógico y comunicarse con empatía, que su capacidad para memorizar comandos específicos." },
    paraQueSirve: "• Integrar conocimientos técnicos y de atención al usuario en un escenario realista\n• Demostrar dominio del flujo de trabajo de un ticket (recepción, diagnóstico, solución, cierre)\n• Aplicar métricas y estándares de calidad en la resolución de incidencias\n• Generar un portafolio de evidencia de las competencias adquiridas",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 Escenario del Proyecto", contenido: "<p>El estudiante actuará como técnico de Nivel 1 en una simulación de Help Desk:</p><ul style='padding-left:1.5rem;'><li><strong>Entorno:</strong> Un laboratorio con estaciones de trabajo que tienen incidencias preconfiguradas (ej. impresora sin driver, perfil de correo mal configurado, cable de red suelto, equipo lento por malware).</li><li><strong>Roles:</strong> El estudiante es el 'Técnico'. El instructor o un compañero actúa como 'Usuario' que reporta el problema (a veces con poca información técnica o frustrado).</li><li><strong>Herramientas:</strong> Un sistema de tickets (ej. GLPI o plantilla de Excel), herramientas de diagnóstico y un formato de informe de cierre.</li></ul>" },
        { titulo: "10.2 Flujo de Trabajo a Demostrar", contenido: "<p>El estudiante debe ejecutar el ciclo completo:</p><ol style='padding-left:1.5rem;'><li><strong>Recepción y Registro:</strong> Escuchar al usuario, hacer preguntas de diagnóstico, crear el ticket y asignar la prioridad correcta.</li><li><strong>Diagnóstico:</strong> Aplicar la metodología de resolución de problemas (aislar variables, probar hipótesis).</li><li><strong>Resolución:</strong> Aplicar la solución técnica (lógica o física) de forma segura y respetuosa.</li><li><strong>Verificación:</strong> Confirmar con el usuario que el problema está resuelto y el equipo funciona.</li><li><strong>Cierre y Documentación:</strong> Cerrar el ticket con un resumen claro de la causa raíz, la solución aplicada y las recomendaciones preventivas.</li></ol>" },
        { titulo: "10.3 Entregables del Proyecto", contenido: "<p>El estudiante debe presentar:</p><ul style='padding-left:1.5rem;'><li><strong>Registro de Tickets:</strong> Evidencia de al menos 3 tickets gestionados de principio a fin, con todas las actualizaciones y notas.</li><li><strong>Artículo de Base de Conocimiento (KB):</strong> Un documento bien estructurado creado por el estudiante que explique cómo resolver una de las incidencias más comunes del laboratorio.</li><li><strong>Reflexión Personal:</strong> Un breve informe sobre qué habilidades (técnicas o blandas) necesita fortalecer y qué aprendió de la simulación.</li></ul>" },
        { titulo: "10.4 Criterios de Evaluación", contenido: "<p>Se evaluará el desempeño en las siguientes áreas:</p><ul style='padding-left:1.5rem;'><li><strong>Competencia Técnica (40%):</strong> Precisión en el diagnóstico y efectividad de la solución sin causar nuevos problemas.</li><li><strong>Habilidades Blandas (30%):</strong> Comunicación clara, empatía, paciencia y profesionalismo con el 'usuario'.</li><li><strong>Documentación (20%):</strong> Calidad, claridad y completitud de los tickets y el artículo de la KB.</li><li><strong>Seguridad y Metodología (10%):</strong> Adherencia al flujo de trabajo, protección de datos y buenas prácticas de seguridad.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Integrador", explicacion: "Combina todos los conocimientos y habilidades del módulo." },
      { titulo: "Práctico", explicacion: "Simula situaciones reales y presiones del mundo laboral." },
      { titulo: "Evaluable", explicacion: "Tiene criterios claros y objetivos de calificación." },
      { titulo: "Reflexivo", explicacion: "Fomenta la autoevaluación y la mejora continua." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Preparación laboral", explicacion: "Reduce la brecha entre la teoría académica y la práctica profesional." },
        { titulo: "Confianza", explicacion: "Permite al estudiante practicar la interacción con usuarios en un entorno seguro." },
        { titulo: "Portafolio", explicacion: "Los entregables sirven como evidencia de competencia para futuros empleadores." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere coordinar aspectos técnicos y de comunicación simultáneamente." },
        { titulo: "Subjetividad", explicacion: "Evaluar habilidades blandas puede ser más complejo que evaluar un comando técnico." }
      ]
    },
    cuadroComparativo: {
      titulo: "Criterios de Evaluación del Proyecto",
      columnas: ["Criterio", "Peso", "Indicador de Excelencia"],
      filas: [
        ["Competencia Técnica", "40%", "Diagnóstico preciso y solución efectiva sin causar nuevos problemas"],
        ["Habilidades Blandas", "30%", "Comunicación empática, clara y profesional en todo momento"],
        ["Documentación", "20%", "Tickets y KB claros, sin errores y fáciles de seguir"],
        ["Seguridad y Metodología", "10%", "Uso correcto del flujo de trabajo y normas de protección de datos"]
      ]
    },
    videos: [
      { titulo: "Cómo abordar una simulación de Help Desk", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v10_1", duracion: "16:30" },
      { titulo: "Role-playing: Manejo de usuario frustrado en soporte", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v10_2", duracion: "14:45" },
      { titulo: "Estructura de un artículo de Base de Conocimiento", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v10_3", duracion: "12:20" },
      { titulo: "Reflexión y mejora continua en el soporte técnico", url: "https://www.youtube.com/watch?v=esp004_2do_t3_v10_4", duracion: "11:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-004-2do-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];