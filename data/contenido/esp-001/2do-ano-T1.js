/**
 * ESP-001: Sistemas Operativos y Aplicaciones
 * Nivel: 2do BTI | Trimestre 1
 * 10 temas de Administración de Usuarios, Grupos y Permisos
 */

export const temasEsp001_2do_T1 = [

  // ============================================================
  // TEMA 1
  // ============================================================
  {
    id: "esp-001-2do-t1-1", modulo: "esp-001", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Gestión de usuarios en Windows: creación, tipos y políticas",
    introduccion: "La gestión de usuarios es la base de la seguridad en cualquier sistema operativo. En Windows, cada usuario tiene su propio perfil, permisos y configuración. Como administrador de sistemas, debes saber crear, modificar y eliminar usuarios, así como entender los diferentes tipos de cuentas y las políticas de seguridad que las protegen. Un mal manejo de usuarios puede comprometer toda la red de una empresa.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Windows tiene un usuario oculto llamado 'Administrator' que está deshabilitado por defecto. Este usuario tiene privilegios totales y no está sujeto a las restricciones de UAC (User Account Control). Activarlo puede ser útil en emergencias, pero también es un riesgo de seguridad si no se protege con una contraseña fuerte." },
    paraQueSirve: "• Crear y administrar cuentas de usuario en Windows\n• Entender los diferentes tipos de cuentas (Administrador, Estándar, Invitado)\n• Configurar políticas de seguridad básicas\n• Proteger el equipo contra accesos no autorizados\n• Prepararte para administración de redes empresariales",
    desarrollo: {
      subtemas: [
        { titulo: "1.1 Tipos de cuentas de usuario en Windows", contenido: "<p>Windows tiene tres tipos principales de cuentas:</p><ul style='padding-left:1.5rem;'><li><strong>Administrador:</strong> control total del equipo. Puede instalar software, cambiar configuraciones del sistema, crear/eliminar usuarios. <strong>Uso:</strong> solo para tareas administrativas, no para uso diario.</li><li><strong>Estándar (Usuario):</strong> puede usar aplicaciones y cambiar su propia configuración, pero no puede instalar software ni modificar configuraciones del sistema. <strong>Uso:</strong> cuenta recomendada para el día a día.</li><li><strong>Invitado:</strong> acceso temporal y muy limitado. No puede instalar software ni cambiar configuraciones. <strong>Uso:</strong> para visitantes ocasionales.</li></ul>" },
        { titulo: "1.2 Crear usuarios en Windows", contenido: "<p>Métodos para crear usuarios:</p><ul style='padding-left:1.5rem;'><li><strong>Configuración > Cuentas > Familia y otros usuarios:</strong> interfaz moderna de Windows 10/11.</li><li><strong>Panel de Control > Cuentas de usuario:</strong> interfaz clásica.</li><li><strong>Administración de equipos (compmgmt.msc):</strong> herramienta avanzada para administradores.</li><li><strong>Command Prompt:</strong> <code>net user nombre contraseña /add</code> (rápido para administradores).</li><li><strong>PowerShell:</strong> <code>New-LocalUser -Name 'nombre' -Password (ConvertTo-SecureString 'clave' -AsPlainText -Force)</code>.</li></ul>" },
        { titulo: "1.3 Perfiles de usuario", contenido: "<p>Cada usuario tiene un <strong>perfil</strong> en <code>C:\\Users\\[nombre]</code> que contiene:</p><ul style='padding-left:1.5rem;'><li><strong>Documentos, Imágenes, Videos:</strong> archivos personales.</li><li><strong>AppData:</strong> configuración de aplicaciones (oculto).</li><li><strong>Escritorio:</strong> íconos y archivos del escritorio.</li><li><strong>Configuración de navegador:</strong> marcadores, historial, contraseñas.</li></ul><p>Los perfiles se crean automáticamente la primera vez que el usuario inicia sesión.</p>" },
        { titulo: "1.4 User Account Control (UAC)", contenido: "<p><strong>UAC</strong> es una capa de seguridad que pide confirmación cuando un programa o usuario intenta hacer cambios importantes en el sistema:</p><ul style='padding-left:1.5rem;'><li><strong>Nivel más alto:</strong> siempre notificar (molesto pero seguro).</li><li><strong>Nivel recomendado:</strong> notificar solo cuando programas intenten hacer cambios.</li><li><strong>Nivel bajo:</strong> solo atenuar el escritorio (menos seguro).</li><li><strong>Desactivado:</strong> nunca notificar (NO recomendado).</li></ul><p>UAC previene que malware haga cambios sin tu conocimiento.</p>" },
        { titulo: "1.5 Eliminar y deshabilitar usuarios", contenido: "<p><strong>Eliminar:</strong> borra la cuenta y pregunta si deseas conservar los archivos del perfil. <strong>Deshabilitar:</strong> la cuenta existe pero no puede iniciar sesión (útil para cuentas temporales). Se puede hacer desde Configuración, Administración de equipos o PowerShell: <code>Disable-LocalUser -Name 'nombre'</code>.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Multiusuario", explicacion: "Windows permite múltiples usuarios con perfiles separados." },
      { titulo: "Jerárquico", explicacion: "Administradores tienen más privilegios que usuarios estándar." },
      { titulo: "Aislado", explicacion: "Cada usuario tiene su propio espacio y configuración." },
      { titulo: "Seguro", explicacion: "UAC y permisos protegen el sistema." },
      { titulo: "Flexible", explicacion: "Se pueden crear, modificar y eliminar cuentas fácilmente." },
      { titulo: "Auditable", explicacion: "Se puede rastrear quién hizo qué en el sistema." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Separación de privilegios reduce riesgos." },
        { titulo: "Organización", explicacion: "Cada usuario tiene su entorno personalizado." },
        { titulo: "Control", explicacion: "Los administradores pueden gestionar accesos." },
        { titulo: "Privacidad", explicacion: "Los usuarios no ven los archivos de otros." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Gestionar muchos usuarios requiere conocimiento." },
        { titulo: "UAC molesto", explicacion: "Las notificaciones constantes pueden frustrar." },
        { titulo: "Perfiles grandes", explicacion: "Los perfiles pueden ocupar mucho espacio en disco." },
        { titulo: "Confusión", explicacion: "Usuarios novatos pueden no entender los tipos de cuenta." }
      ]
    },
    cuadroComparativo: {
      titulo: "Tipos de cuentas en Windows",
      columnas: ["Tipo", "Instalar software", "Cambiar configuración del sistema", "Acceder a archivos de otros", "Uso recomendado"],
      filas: [
        ["Administrador", "Sí", "Sí", "Sí (con permisos)", "Tareas administrativas"],
        ["Estándar", "No", "No", "No", "Uso diario"],
        ["Invitado", "No", "No", "No", "Visitantes temporales"],
        ["Niño (Family)", "No", "No", "No (con supervisión)", "Menores de edad"]
      ]
    },
    videos: [
      { titulo: "Crear y administrar usuarios en Windows 11", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v1_1", duracion: "14:30" },
      { titulo: "User Account Control (UAC) explicado", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v1_2", duracion: "11:45" },
      { titulo: "Diferencias entre Administrador y Usuario Estándar", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v1_3", duracion: "09:20" },
      { titulo: "Gestión avanzada de usuarios con PowerShell", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v1_4", duracion: "16:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-1-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 2
  // ============================================================
  {
    id: "esp-001-2do-t1-2", modulo: "esp-001", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Grupos y permisos NTFS en Windows",
    introduccion: "Los permisos NTFS (New Technology File System) son el sistema de seguridad de archivos en Windows. Permiten controlar quién puede leer, escribir, modificar o eliminar archivos y carpetas. Combinados con los grupos, los permisos NTFS son la base de la seguridad en redes empresariales. Sin ellos, cualquier usuario podría acceder a datos sensibles.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "NTFS fue introducido en Windows NT 3.1 en 1993 y ha evolucionado hasta hoy. Soporta archivos de hasta 16 exabytes (16 millones de terabytes), cifrado EFS, compresión nativa y journaling (registro de cambios para recuperación ante fallos)." },
    paraQueSirve: "• Configurar permisos de archivos y carpetas en Windows\n• Crear y administrar grupos de usuarios\n• Proteger datos sensibles con permisos granulares\n• Entender la diferencia entre permisos NTFS y permisos de compartición\n• Prepararte para administración de servidores Windows",
    desarrollo: {
      subtemas: [
        { titulo: "2.1 ¿Qué es NTFS?", contenido: "<p><strong>NTFS</strong> (New Technology File System) es el sistema de archivos predeterminado de Windows desde Windows NT. Características:</p><ul style='padding-left:1.5rem;'><li><strong>Seguridad:</strong> permisos granulares por usuario/grupo.</li><li><strong>Journaling:</strong> registro de cambios para recuperación ante fallos.</li><li><strong>Cifrado:</strong> EFS (Encrypting File System) para proteger archivos.</li><li><strong>Compresión:</strong> compresión nativa de archivos y carpetas.</li><li><strong>Cuotas:</strong> límite de espacio por usuario.</li><li><strong>Archivos grandes:</strong> soporta archivos de hasta 16 EB.</li></ul>" },
        { titulo: "2.2 Permisos NTFS básicos", contenido: "<p>Los permisos básicos son combinaciones de permisos avanzados:</p><ul style='padding-left:1.5rem;'><li><strong>Lectura:</strong> ver archivos y carpetas, leer contenido.</li><li><strong>Escritura:</strong> crear archivos y carpetas, modificar contenido.</li><li><strong>Lectura y ejecución:</strong> lectura + ejecutar programas.</li><li><strong>Modificación:</strong> lectura, escritura, ejecución + eliminar.</li><li><strong>Control total:</strong> todos los permisos + cambiar permisos y tomar propiedad.</li></ul>" },
        { titulo: "2.3 Permisos NTFS avanzados", contenido: "<p>Permisos granulares para control preciso:</p><ul style='padding-left:1.5rem;'><li><strong>Atravesar carpeta/ejecutar archivo</strong></li><li><strong>Listar contenido de carpeta</strong></li><li><strong>Leer datos</strong></li><li><strong>Escribir datos</strong></li><li><strong>Crear archivos/crear carpetas</strong></li><li><strong>Escribir atributos/escribir atributos extendidos</strong></li><li><strong>Eliminar subcarpetas y archivos</strong></li><li><strong>Eliminar</strong></li><li><strong>Leer permisos</strong></li><li><strong>Cambiar permisos</strong></li><li><strong>Tomar propiedad</strong></li></ul>" },
        { titulo: "2.4 Grupos en Windows", contenido: "<p>Los <strong>grupos</strong> permiten administrar permisos colectivamente:</p><ul style='padding-left:1.5rem;'><li><strong>Administradores:</strong> control total del equipo.</li><li><strong>Usuarios:</strong> grupo predeterminado para usuarios estándar.</li><li><strong>Invitados:</strong> acceso muy limitado.</li><li><strong>Usuarios avanzados:</strong> más permisos que Usuarios, menos que Administradores.</li><li><strong>Grupos personalizados:</strong> creados por el administrador para necesidades específicas.</li></ul><p>Crear grupos: <code>compmgmt.msc</code> > Usuarios y grupos locales > Grupos > Nuevo grupo.</p>" },
        { titulo: "2.5 Aplicar permisos NTFS", contenido: "<p>Clic derecho en carpeta/archivo > <strong>Propiedades</strong> > pestaña <strong>Seguridad</strong>:</p><ol style='padding-left:1.5rem;'><li>Haz clic en <strong>Editar</strong> para modificar permisos.</li><li>Selecciona el usuario o grupo.</li><li>Marca o desmarca los permisos (Permitir/Denegar).</li><li>Haz clic en <strong>Aplicar</strong> y <strong>Aceptar</strong>.</li></ol><p>Para permisos avanzados: clic en <strong>Opciones avanzadas</strong>.</p><p>⚠️ <strong>Regla de oro:</strong> Denegar siempre tiene prioridad sobre Permitir.</p>" },
        { titulo: "2.6 Herencia de permisos", contenido: "<p>Por defecto, las subcarpetas y archivos <strong>heredan</strong> los permisos de la carpeta padre. Puedes:</p><ul style='padding-left:1.5rem;'><li><strong>Mantener herencia:</strong> los cambios en la carpeta padre se aplican a hijos.</li><li><strong>Deshabilitar herencia:</strong> permisos independientes (útil para carpetas sensibles).</li><li><strong>Forzar herencia:</strong> reemplazar todos los permisos hijos con los del padre.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Granular", explicacion: "Control preciso sobre cada archivo y carpeta." },
      { titulo: "Hereditario", explicacion: "Los permisos se propagan a subcarpetas." },
      { titulo: "Acumulativo", explicacion: "Los permisos de grupos se suman." },
      { titulo: "Denegar prioritario", explicacion: "Denegar siempre gana sobre Permitir." },
      { titulo: "Auditable", explicacion: "Se puede rastrear accesos y cambios." },
      { titulo: "Flexible", explicacion: "Combinable con permisos de compartición." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Protección granular de datos sensibles." },
        { titulo: "Organización", explicacion: "Grupos facilitan administración masiva." },
        { titulo: "Control", explicacion: "Administrador tiene control total." },
        { titulo: "Auditoría", explicacion: "Se puede rastrear quién accedió a qué." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Configuración avanzada requiere conocimiento." },
        { titulo: "Errores", explicacion: "Mal configuración puede bloquear accesos legítimos." },
        { titulo: "Mantenimiento", explicacion: "Requiere revisión periódica de permisos." },
        { titulo: "Curva de aprendizaje", explicacion: "Conceptos nuevos para usuarios de FAT32." }
      ]
    },
    cuadroComparativo: {
      titulo: "Permisos NTFS vs. FAT32",
      columnas: ["Característica", "NTFS", "FAT32"],
      filas: [
        ["Permisos por usuario", "Sí (granulares)", "No"],
        ["Cifrado nativo", "Sí (EFS)", "No"],
        ["Compresión", "Sí", "No"],
        ["Journaling", "Sí", "No"],
        ["Tamaño máximo de archivo", "16 EB", "4 GB"],
        ["Cuotas de disco", "Sí", "No"],
        ["Seguridad", "Alta", "Baja"]
      ]
    },
    videos: [
      { titulo: "Permisos NTFS en Windows explicados", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v2_1", duracion: "16:30" },
      { titulo: "Crear y administrar grupos en Windows", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v2_2", duracion: "12:45" },
      { titulo: "Herencia de permisos NTFS", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v2_3", duracion: "14:20" },
      { titulo: "Permisos avanzados y auditoría", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v2_4", duracion: "18:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-1-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 3
  // ============================================================
  {
    id: "esp-001-2do-t1-3", modulo: "esp-001", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Cuentas de usuario y control de acceso en Windows",
    introduccion: "El control de acceso es el mecanismo que determina quién puede hacer qué en un sistema Windows. Va más allá de crear usuarios: incluye políticas de contraseñas, bloqueo de cuentas, derechos de usuario y auditoría. Un buen control de acceso previene accesos no autorizados y protege los datos de la organización.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Windows guarda las contraseñas en forma de 'hash' (no en texto plano) en el archivo SAM (Security Account Manager). Desde Windows 10, también usa Windows Hello con reconocimiento facial, huella dactilar y PIN, que son más seguros que las contraseñas tradicionales." },
    paraQueSirve: "• Implementar políticas de contraseñas seguras\n• Configurar bloqueo de cuentas ante intentos fallidos\n• Asignar derechos de usuario específicos\n• Auditar accesos y cambios en el sistema\n• Proteger el equipo contra ataques de fuerza bruta",
    desarrollo: {
      subtemas: [
        { titulo: "3.1 Políticas de contraseñas", contenido: "<p>Se configuran en <strong>secpol.msc</strong> (Política de seguridad local) > Cuentas > Política de contraseñas:</p><ul style='padding-left:1.5rem;'><li><strong>Longitud mínima:</strong> recomendado 8+ caracteres (12+ para empresas).</li><li><strong>Complejidad:</strong> debe tener mayúsculas, minúsculas, números y símbolos.</li><li><strong>Historial:</strong> recordar últimas 5-10 contraseñas (evita reutilización).</li><li><strong>Edad máxima:</strong> forzar cambio cada 60-90 días.</li><li><strong>Edad mínima:</strong> evitar cambios inmediatos (1 día).</li></ul>" },
        { titulo: "3.2 Políticas de bloqueo de cuenta", contenido: "<p>Previene ataques de fuerza bruta:</p><ul style='padding-left:1.5rem;'><li><strong>Umbral de bloqueo:</strong> bloquear después de 5 intentos fallidos.</li><li><strong>Duración del bloqueo:</strong> 15-30 minutos.</li><li><strong>Restablecer contador:</strong> después de 15 minutos.</li></ul><p>Cuenta bloqueada: el usuario debe esperar o el administrador debe desbloquearla.</p>" },
        { titulo: "3.3 Derechos de usuario", contenido: "<p>Permisos especiales para tareas específicas:</p><ul style='padding-left:1.5rem;'><li><strong>Iniciar sesión localmente:</strong> quién puede loguearse en el equipo.</li><li><strong>Acceder al equipo desde la red:</strong> quién puede conectarse remotamente.</li><li><strong>Apagar el sistema:</strong> quién puede apagar/reiniciar.</li><li><strong>Cambiar la hora del sistema:</strong> restricción importante.</li><li><strong>Hacer copias de seguridad:</strong> acceso a archivos protegidos.</li></ul><p>Se configuran en <strong>secpol.msc</strong> > Directivas locales > Asignación de derechos de usuario.</p>" },
        { titulo: "3.4 Windows Hello y autenticación biométrica", contenido: "<p>Métodos modernos de autenticación:</p><ul style='padding-left:1.5rem;'><li><strong>Reconocimiento facial:</strong> cámara IR para rostro (Windows Hello Face).</li><li><strong>Huella dactilar:</strong> lector biométrico (Windows Hello Fingerprint).</li><li><strong>PIN:</strong> código numérico vinculado al dispositivo (más seguro que contraseña).</li><li><strong>Llave de seguridad:</strong> dispositivo físico FIDO2 (YubiKey, etc.).</li></ul><p>Ventaja: la biométrica y el PIN no se pueden robar remotamente como las contraseñas.</p>" },
        { titulo: "3.5 Control de acceso basado en roles (RBAC)", contenido: "<p>En empresas se usa <strong>RBAC</strong> (Role-Based Access Control):</p><ul style='padding-left:1.5rem;'><li>Se crean <strong>roles</strong> (Gerente, Empleado, Invitado).</li><li>Cada rol tiene <strong>permisos específicos</strong>.</li><li>Los usuarios se <strong>asignan a roles</strong>, no a permisos individuales.</li><li>Facilita administración en grandes organizaciones.</li></ul><p>En Windows se implementa con <strong>Active Directory</strong> y <strong>Group Policy</strong>.</p>" },
        { titulo: "3.6 Autenticación de dos factores (2FA)", contenido: "<p><strong>2FA</strong> agrega una capa extra de seguridad:</p><ul style='padding-left:1.5rem;'><li><strong>Algo que sabes:</strong> contraseña.</li><li><strong>Algo que tienes:</strong> teléfono, token, llave de seguridad.</li><li><strong>Algo que eres:</strong> huella, rostro.</li></ul><p>Windows soporta 2FA con Microsoft Authenticator, llaves FIDO2 y Windows Hello for Business.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Multicapa", explicacion: "Contraseña + biométrica + token." },
      { titulo: "Configurable", explicacion: "Políticas adaptables a la organización." },
      { titulo: "Auditable", explicacion: "Registro de intentos de acceso." },
      { titulo: "Automatizable", explicacion: "Bloqueo automático ante ataques." },
      { titulo: "Centralizable", explicacion: "Active Directory para empresas." },
      { titulo: "Moderno", explicacion: "Soporte para biométrica y 2FA." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Múltiples capas de protección." },
        { titulo: "Control", explicacion: "Administrador decide quién accede a qué." },
        { titulo: "Auditoría", explicacion: "Registro de accesos y cambios." },
        { titulo: "Automatización", explicacion: "Bloqueo ante ataques." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Configuración avanzada requiere conocimiento." },
        { titulo: "Molestia", explicacion: "Políticas estrictas frustran usuarios." },
        { titulo: "Costo", explicacion: "Biométrica y 2FA requieren hardware." },
        { titulo: "Mantenimiento", explicacion: "Revisión periódica de políticas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Métodos de autenticación en Windows",
      columnas: ["Método", "Seguridad", "Comodidad", "Costo", "Recomendado para"],
      filas: [
        ["Contraseña", "Media", "Alta", "Gratis", "Uso básico"],
        ["PIN", "Alta", "Muy alta", "Gratis", "Uso diario"],
        ["Huella dactilar", "Muy alta", "Muy alta", "Hardware", "Laptops"],
        ["Reconocimiento facial", "Muy alta", "Muy alta", "Hardware IR", "Laptops modernas"],
        ["Llave de seguridad", "Máxima", "Media", "$50-100", "Empresas/2FA"]
      ]
    },
    videos: [
      { titulo: "Políticas de contraseñas en Windows", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v3_1", duracion: "15:30" },
      { titulo: "Configurar bloqueo de cuentas", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v3_2", duracion: "11:45" },
      { titulo: "Windows Hello: configuración y uso", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v3_3", duracion: "13:20" },
      { titulo: "Autenticación de dos factores (2FA)", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v3_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-1-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 4
  // ============================================================
  {
    id: "esp-001-2do-t1-4", modulo: "esp-001", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Gestión de usuarios en Linux: /etc/passwd, /etc/shadow",
    introduccion: "Linux gestiona usuarios de forma diferente a Windows. La información de usuarios se almacena en archivos de texto planos como /etc/passwd y /etc/shadow. Entender estos archivos es esencial para administrar Linux a nivel profesional. Aunque parezca antiguo, este sistema es robusto, transparente y muy poderoso.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El archivo /etc/passwd es legible por todos los usuarios, pero las contraseñas ya no se guardan ahí (antes sí). Desde 1988, las contraseñas se mueven a /etc/shadow, que solo puede leer root. Esta separación es una de las primeras medidas de seguridad en Linux." },
    paraQueSirve: "• Entender cómo Linux almacena información de usuarios\n• Leer e interpretar /etc/passwd y /etc/shadow\n• Crear, modificar y eliminar usuarios en Linux\n• Gestionar grupos y membresías\n• Prepararte para administración avanzada de Linux",
    desarrollo: {
      subtemas: [
        { titulo: "4.1 El archivo /etc/passwd", contenido: "<p>Contiene información básica de cada usuario. Formato por línea:</p><p><code>nombre:x:UID:GID:comentario:home:shell</code></p><ul style='padding-left:1.5rem;'><li><strong>nombre:</strong> nombre de usuario (login).</li><li><strong>x:</strong> indica que la contraseña está en /etc/shadow.</li><li><strong>UID:</strong> User ID (0=root, 1-999=sistema, 1000+=usuarios).</li><li><strong>GID:</strong> Group ID principal.</li><li><strong>comentario:</strong> información adicional (nombre completo, etc.).</li><li><strong>home:</strong> directorio personal (/home/usuario).</li><li><strong>shell:</strong> terminal asignada (/bin/bash, /bin/zsh, /sbin/nologin).</li></ul><p>Ver contenido: <code>cat /etc/passwd</code> o <code>getent passwd</code>.</p>" },
        { titulo: "4.2 El archivo /etc/shadow", contenido: "<p>Contiene las contraseñas (en hash) y políticas de expiración. Solo root puede leerlo:</p><p><code>nombre:hash:último_cambio:mínimo:máximo:aviso:inactivo:expiración:reservado</code></p><ul style='padding-left:1.5rem;'><li><strong>hash:</strong> contraseña cifrada (SHA-512 típicamente).</li><li><strong>último_cambio:</strong> días desde 1970-01-01.</li><li><strong>mínimo:</strong> días mínimos entre cambios (0=sin límite).</li><li><strong>máximo:</strong> días máximos antes de forzar cambio (99999=sin límite).</li><li><strong>aviso:</strong> días antes de expiración para avisar.</li><li><strong>inactivo:</strong> días después de expiración antes de bloquear.</li></ul><p>Ver (como root): <code>sudo cat /etc/shadow</code> o <code>sudo getent shadow</code>.</p>" },
        { titulo: "4.3 Crear usuarios en Linux", contenido: "<p>Comandos para crear usuarios:</p><ul style='padding-left:1.5rem;'><li><code>sudo adduser nombre</code> (Debian/Ubuntu): interactivo, crea home, pide contraseña.</li><li><code>sudo useradd nombre</code> (todas las distros): básico, requiere parámetros adicionales.</li><li><code>sudo useradd -m -s /bin/bash nombre</code>: crea home y asigna bash.</li><li><code>sudo passwd nombre</code>: establece o cambia contraseña.</li></ul><p>Opciones útiles de useradd: <code>-m</code> (crear home), <code>-s</code> (shell), <code>-g</code> (grupo principal), <code>-G</code> (grupos secundarios).</p>" },
        { titulo: "4.4 Modificar y eliminar usuarios", contenido: "<p>Comandos de gestión:</p><ul style='padding-left:1.5rem;'><li><code>sudo usermod -aG grupo nombre</code>: agrega usuario a grupo (sin quitar de otros).</li><li><code>sudo usermod -l nuevo_nombre nombre</code>: renombra usuario.</li><li><code>sudo usermod -L nombre</code>: bloquea cuenta (lock).</li><li><code>sudo usermod -U nombre</code>: desbloquea cuenta (unlock).</li><li><code>sudo deluser nombre</code> (Debian/Ubuntu): elimina usuario.</li><li><code>sudo userdel nombre</code> (todas): elimina usuario.</li><li><code>sudo userdel -r nombre</code>: elimina usuario Y su home.</li></ul>" },
        { titulo: "4.5 Grupos en Linux", contenido: "<p>Información de grupos en <code>/etc/group</code>:</p><p><code>nombre:x:GID:miembros</code></p><ul style='padding-left:1.5rem;'><li><code>groups</code>: muestra grupos del usuario actual.</li><li><code>id nombre</code>: muestra UID, GID y grupos de un usuario.</li><li><code>sudo groupadd nombre</code>: crea grupo.</li><li><code>sudo groupdel nombre</code>: elimina grupo.</li><li><code>sudo gpasswd -a usuario grupo</code>: agrega usuario a grupo.</li><li><code>sudo gpasswd -d usuario grupo</code>: quita usuario de grupo.</li></ul>" },
        { titulo: "4.6 El usuario root y sudo", contenido: "<p><strong>root</strong> es el superusuario de Linux (UID 0). Tiene control total. Buenas prácticas:</p><ul style='padding-left:1.5rem;'><li><strong>Nunca</strong> usar root para tareas diarias.</li><li>Usar <code>sudo</code> para comandos específicos.</li><li>Configurar sudoers con <code>sudo visudo</code>.</li><li>Agregar usuarios al grupo <code>sudo</code> (Debian/Ubuntu) o <code>wheel</code> (Red Hat/Fedora).</li></ul><p>Archivo sudoers: <code>/etc/sudoers</code> (editar solo con visudo).</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Transparente", explicacion: "Archivos de texto legibles y editables." },
      { titulo: "Centralizado", explicacion: "Toda la info en /etc/passwd y /etc/shadow." },
      { titulo: "Seguro", explicacion: "Contraseñas en hash, solo root lee shadow." },
      { titulo: "Flexible", explicacion: "Múltiples comandos para gestión." },
      { titulo: "Estándar", explicacion: "Mismo sistema en todas las distros." },
      { titulo: "Auditable", explicacion: "Cambios registrados en logs." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control total", explicacion: "Administrador tiene poder completo." },
        { titulo: "Transparencia", explicacion: "Archivos visibles y comprensibles." },
        { titulo: "Seguridad", explicacion: "Separación passwd/shadow." },
        { titulo: "Automatización", explicacion: "Scripts para gestión masiva." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "Requiere conocer comandos y archivos." },
        { titulo: "Riesgo", explicacion: "Error en shadow puede bloquear accesos." },
        { titulo: "Curva de aprendizaje", explicacion: "Diferente a Windows." },
        { titulo: "Mantenimiento", explicacion: "Revisión periódica de usuarios." }
      ]
    },
    cuadroComparativo: {
      titulo: "Gestión de usuarios: Windows vs. Linux",
      columnas: ["Aspecto", "Windows", "Linux"],
      filas: [
        ["Almacenamiento", "SAM (registro)", "/etc/passwd y /etc/shadow"],
        ["Herramienta GUI", "Administración de equipos", "Configuración de usuarios (varía)"],
        ["Herramienta CLI", "net user, PowerShell", "useradd, usermod, deluser"],
        ["Contraseñas", "Hash en SAM", "Hash en /etc/shadow"],
        ["Root/Admin", "Administrador", "root (UID 0)"],
        ["Grupos", "Administradores, Usuarios", "sudo, wheel, grupos personalizados"]
      ]
    },
    videos: [
      { titulo: "Archivos /etc/passwd y /etc/shadow explicados", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v4_1", duracion: "17:30" },
      { titulo: "Crear y gestionar usuarios en Linux", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v4_2", duracion: "14:45" },
      { titulo: "Grupos y permisos en Linux", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v4_3", duracion: "12:20" },
      { titulo: "sudo y visudo: configuración avanzada", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v4_4", duracion: "16:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-1-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 5
  // ============================================================
  {
    id: "esp-001-2do-t1-5", modulo: "esp-001", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Permisos avanzados en Linux: ACLs y atributos especiales",
    introduccion: "Los permisos básicos de Linux (rwx para propietario, grupo y otros) son suficientes para la mayoría de casos. Pero en entornos empresariales se necesita control más granular: ACLs (Access Control Lists) permiten permisos por usuario específico, y los atributos especiales (SUID, SGID, Sticky Bit) añaden comportamientos únicos a archivos y directorios.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El Sticky Bit fue creado en 1974 para mantener programas en memoria RAM (ya no se usa así). Hoy se usa en carpetas como /tmp para que solo el propietario pueda borrar sus archivos, aunque otros tengan permisos de escritura en la carpeta." },
    paraQueSirve: "• Configurar permisos granulares con ACLs\n• Entender y usar SUID, SGID y Sticky Bit\n• Proteger carpetas compartidas como /tmp\n• Implementar seguridad avanzada en servidores Linux\n• Prepararte para certificaciones como LPIC y RHCSA",
    desarrollo: {
      subtemas: [
        { titulo: "5.1 Repaso de permisos básicos", contenido: "<p>Permisos estándar: <code>ls -l archivo</code> muestra algo como <code>-rwxr-xr--</code>:</p><ul style='padding-left:1.5rem;'><li><strong>Posición 1:</strong> tipo (- archivo, d directorio, l enlace).</li><li><strong>Posiciones 2-4:</strong> permisos del propietario (rwx).</li><li><strong>Posiciones 5-7:</strong> permisos del grupo (r-x).</li><li><strong>Posiciones 8-10:</strong> permisos de otros (r--).</li></ul><p>Valores: r=4, w=2, x=1. Ejemplo: 755 = rwxr-xr-x.</p>" },
        { titulo: "5.2 Listas de Control de Acceso (ACLs)", contenido: "<p><strong>ACLs</strong> permiten permisos por usuario o grupo específico, más allá de propietario/grupo/otros:</p><ul style='padding-left:1.5rem;'><li><code>getfacl archivo</code>: muestra ACLs de un archivo.</li><li><code>setfacl -m u:usuario:rw archivo</code>: da permisos rw a usuario específico.</li><li><code>setfacl -m g:grupo:r archivo</code>: da permisos r a grupo específico.</li><li><code>setfacl -x u:usuario archivo</code>: elimina ACL de usuario.</li><li><code>setfacl -b archivo</code>: elimina todas las ACLs.</li></ul><p>Requiere sistema de archivos con soporte ACL (ext4, xfs lo tienen por defecto).</p>" },
        { titulo: "5.3 ACLs por defecto en directorios", contenido: "<p>ACLs por defecto se aplican a archivos nuevos creados en el directorio:</p><p><code>setfacl -d -m u:usuario:rwx /directorio</code></p><p>Útil para carpetas compartidas donde nuevos archivos deben tener permisos específicos automáticamente.</p>" },
        { titulo: "5.4 SUID (Set User ID)", contenido: "<p><strong>SUID</strong> permite que un archivo se ejecute con los permisos del <strong>propietario</strong>, no del usuario que lo ejecuta:</p><p><code>chmod u+s /usr/bin/passwd</code></p><p>Ejemplo clásico: <code>/usr/bin/passwd</code> tiene SUID para que cualquier usuario pueda cambiar su contraseña (necesita escribir en /etc/shadow, que solo root puede modificar).</p><p>⚠️ <strong>Riesgo:</strong> SUID en programas mal configurados es vector de ataque.</p>" },
        { titulo: "5.5 SGID (Set Group ID)", contenido: "<p><strong>SGID</strong> tiene dos usos:</p><ul style='padding-left:1.5rem;'><li><strong>En archivos:</strong> se ejecuta con permisos del grupo propietario.</li><li><strong>En directorios:</strong> archivos nuevos heredan el grupo del directorio (no el grupo del usuario que los crea).</li></ul><p><code>chmod g+s /directorio</code></p><p>Útil para carpetas de proyectos compartidos: todos los archivos creados pertenecen al grupo del proyecto.</p>" },
        { titulo: "5.6 Sticky Bit", contenido: "<p><strong>Sticky Bit</strong> en directorios: solo el propietario del archivo puede borrarlo, aunque otros tengan permisos de escritura en el directorio:</p><p><code>chmod +t /tmp</code></p><p>Uso principal: carpeta <code>/tmp</code> (todos pueden crear archivos, pero solo el dueño puede borrar los suyos).</p><p>Se ve como <code>t</code> al final de los permisos: <code>drwxrwxrwt</code>.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Granular", explicacion: "ACLs permiten control por usuario específico." },
      { titulo: "Heredable", explicacion: "ACLs por defecto se aplican a nuevos archivos." },
      { titulo: "Especial", explicacion: "SUID, SGID, Sticky Bit añaden comportamientos únicos." },
      { titulo: "Seguro", explicacion: "Protección avanzada contra accesos no autorizados." },
      { titulo: "Flexible", explicacion: "Combinable con permisos básicos." },
      { titulo: "Auditable", explicacion: "getfacl muestra configuración completa." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control preciso", explicacion: "Permisos por usuario/grupo específico." },
        { titulo: "Seguridad", explicacion: "Protección avanzada de datos." },
        { titulo: "Colaboración", explicacion: "SGID facilita trabajo en equipo." },
        { titulo: "Protección", explicacion: "Sticky Bit protege archivos en carpetas compartidas." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "ACLs son más difíciles de entender." },
        { titulo: "Riesgo SUID", explicacion: "Mal uso puede crear vulnerabilidades." },
        { titulo: "Mantenimiento", explicacion: "Requiere revisión periódica." },
        { titulo: "Compatibilidad", explicacion: "Algunos sistemas de archivos no soportan ACLs." }
      ]
    },
    cuadroComparativo: {
      titulo: "Permisos especiales en Linux",
      columnas: ["Bit", "Símbolo", "En archivos", "En directorios", "Ejemplo de uso"],
      filas: [
        ["SUID", "s en propietario", "Ejecuta con permisos del propietario", "No aplica", "passwd, sudo"],
        ["SGID", "s en grupo", "Ejecuta con permisos del grupo", "Archivos nuevos heredan grupo", "Carpetas de proyecto"],
        ["Sticky", "t en otros", "No aplica", "Solo dueño puede borrar archivos", "/tmp"]
      ]
    },
    videos: [
      { titulo: "ACLs en Linux: guía completa", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v5_1", duracion: "18:30" },
      { titulo: "SUID, SGID y Sticky Bit explicados", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v5_2", duracion: "15:45" },
      { titulo: "Permisos avanzados con setfacl y getfacl", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v5_3", duracion: "14:20" },
      { titulo: "Casos de uso reales de permisos especiales", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v5_4", duracion: "12:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-1-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 6
  // ============================================================
  {
    id: "esp-001-2do-t1-6", modulo: "esp-001", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Políticas de contraseñas y seguridad en Windows",
    introduccion: "Las políticas de contraseñas son reglas que obligan a los usuarios a crear contraseñas seguras y cambiarlas periódicamente. En Windows se configuran mediante la Política de Seguridad Local o Group Policy en dominios. Una buena política de contraseñas es la primera línea de defensa contra ataques de fuerza bruta y acceso no autorizado.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El 81% de las violaciones de datos en empresas se deben a contraseñas débiles o robadas (Verizon Data Breach Report 2023). Una política de contraseñas bien configurada puede prevenir la mayoría de estos ataques." },
    paraQueSirve: "• Configurar políticas de contraseñas en Windows\n• Entender los requisitos de contraseñas seguras\n• Implementar bloqueo de cuentas ante ataques\n• Auditar intentos de acceso fallidos\n• Prepararte para administración de seguridad en empresas",
    desarrollo: {
      subtemas: [
        { titulo: "6.1 Política de Seguridad Local", contenido: "<p>Acceso: <code>secpol.msc</code> (Política de Seguridad Local). Secciones clave:</p><ul style='padding-left:1.5rem;'><li><strong>Cuentas > Política de contraseñas:</strong> reglas para contraseñas.</li><li><strong>Cuentas > Política de bloqueo de cuentas:</strong> protección contra fuerza bruta.</li><li><strong>Directivas locales > Asignación de derechos de usuario:</strong> quién puede hacer qué.</li><li><strong>Directivas locales > Opciones de seguridad:</strong> configuraciones varias.</li></ul><p>En dominios Active Directory se usa <strong>Group Policy Management</strong> (gpmc.msc).</p>" },
        { titulo: "6.2 Requisitos de contraseñas seguras", contenido: "<p>Configuración en secpol.msc > Política de contraseñas:</p><ul style='padding-left:1.5rem;'><li><strong>Longitud mínima:</strong> 8 caracteres (recomendado 12+).</li><li><strong>Complejidad:</strong> debe tener 3 de 4: mayúsculas, minúsculas, números, símbolos.</li><li><strong>Historial:</strong> recordar últimas 5-10 contraseñas (evita reutilización).</li><li><strong>Edad máxima:</strong> forzar cambio cada 60-90 días.</li><li><strong>Edad mínima:</strong> 1 día (evita cambios inmediatos para volver a la anterior).</li></ul><p>Recomendación moderna (NIST): contraseñas largas (14+) sin cambio obligatorio, solo si hay sospecha de compromiso.</p>" },
        { titulo: "6.3 Política de bloqueo de cuentas", contenido: "<p>Protege contra ataques de fuerza bruta:</p><ul style='padding-left:1.5rem;'><li><strong>Umbral de bloqueo:</strong> bloquear después de 5 intentos fallidos.</li><li><strong>Duración del bloqueo:</strong> 15-30 minutos.</li><li><strong>Restablecer contador:</strong> después de 15 minutos sin intentos fallidos.</li></ul><p>⚠️ <strong>Riesgo:</strong> atacante puede bloquear cuentas legítimas (DoS). Solución: no bloquear cuenta de administrador.</p>" },
        { titulo: "6.4 Auditoría de accesos", contenido: "<p>Registrar intentos de acceso:</p><ul style='padding-left:1.5rem;'><li>secpol.msc > Directivas locales > Política de auditoría.</li><li><strong>Auditar eventos de inicio de sesión:</strong> éxito y fracaso.</li><li><strong>Auditar acceso a objetos:</strong> archivos y carpetas sensibles.</li><li><strong>Auditar cambios de políticas:</strong> quién modificó seguridad.</li></ul><p>Ver logs: <strong>Visor de eventos</strong> (eventvwr.msc) > Registros de Windows > Seguridad.</p>" },
        { titulo: "6.5 Mejores prácticas de contraseñas", contenido: "<p>Recomendaciones actuales (NIST 2023):</p><ul style='padding-left:1.5rem;'><li><strong>Longitud sobre complejidad:</strong> 14+ caracteres es mejor que 8 con símbolos.</li><li><strong>Frases de contraseña:</strong> 'MiGatoComePescado2024!' es fácil de recordar y segura.</li><li><strong>No reutilizar:</strong> cada cuenta debe tener contraseña única.</li><li><strong>2FA:</strong> siempre que sea posible.</li><li><strong>Gestor de contraseñas:</strong> Bitwarden, 1Password, KeePass.</li><li><strong>Cambio solo si hay compromiso:</strong> no cada 90 días.</li></ul>" },
        { titulo: "6.6 Herramientas de verificación", contenido: "<p>Verificar fortaleza de contraseñas:</p><ul style='padding-left:1.5rem;'><li><strong>Have I Been Pwned:</strong> haveibeenpwned.com (si tu correo/contraseña fue filtrada).</li><li><strong>Microsoft Password Checker:</strong> evalúa fortaleza.</li><li><strong>Bitwarden/1Password:</strong> generan y almacenan contraseñas seguras.</li></ul><p>⚠️ <strong>Nunca</strong> uses verificadores online que pidan tu contraseña real.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Configurable", explicacion: "Adaptable a necesidades de la organización." },
      { titulo: "Automatizable", explicacion: "Bloqueo automático ante ataques." },
      { titulo: "Auditable", explicacion: "Registro de intentos de acceso." },
      { titulo: "Centralizable", explicacion: "Group Policy para dominios." },
      { titulo: "Moderno", explicacion: "Soporte para 2FA y biométrica." },
      { titulo: "Flexible", explicacion: "Diferentes políticas para diferentes usuarios." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Previene accesos no autorizados." },
        { titulo: "Control", explicacion: "Administrador define reglas." },
        { titulo: "Auditoría", explicacion: "Registro de actividad." },
        { titulo: "Automatización", explicacion: "Bloqueo ante ataques." }
      ],
      desventajas: [
        { titulo: "Molestia", explicacion: "Políticas estrictas frustran usuarios." },
        { titulo: "Complejidad", explicacion: "Configuración avanzada requiere conocimiento." },
        { titulo: "DoS", explicacion: "Atacante puede bloquear cuentas legítimas." },
        { titulo: "Mantenimiento", explicacion: "Revisión periódica de políticas." }
      ]
    },
    cuadroComparativo: {
      titulo: "Políticas de contraseñas: básico vs. avanzado",
      columnas: ["Aspecto", "Básico (casa)", "Avanzado (empresa)"],
      filas: [
        ["Longitud mínima", "8 caracteres", "12-14 caracteres"],
        ["Complejidad", "Opcional", "Obligatoria"],
        ["Historial", "No", "5-10 contraseñas"],
        ["Bloqueo", "No", "5 intentos, 15 min"],
        ["2FA", "Opcional", "Obligatorio"],
        ["Auditoría", "No", "Sí, completa"]
      ]
    },
    videos: [
      { titulo: "Configurar políticas de contraseñas en Windows", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v6_1", duracion: "16:30" },
      { titulo: "Bloqueo de cuentas y protección contra fuerza bruta", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v6_2", duracion: "12:45" },
      { titulo: "Auditoría de seguridad en Windows", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v6_3", duracion: "14:20" },
      { titulo: "Mejores prácticas de contraseñas 2024", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v6_4", duracion: "11:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-1-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 7
  // ============================================================
  {
    id: "esp-001-2do-t1-7", modulo: "esp-001", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Políticas de seguridad en Linux: PAM y sudoers",
    introduccion: "Linux usa PAM (Pluggable Authentication Modules) para autenticación flexible y el archivo sudoers para controlar quién puede usar sudo. Estos sistemas son más complejos que Windows pero mucho más poderosos. Dominarlos es esencial para administrar servidores Linux en producción.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "PAM fue desarrollado por Sun Microsystems en 1995 y adoptado por Linux. Permite cambiar el método de autenticación (contraseñas, tokens, biométrica) sin modificar las aplicaciones. Es como un 'plugin' de autenticación para todo el sistema." },
    paraQueSirve: "• Configurar autenticación con PAM en Linux\n• Entender y editar el archivo sudoers de forma segura\n• Implementar políticas de contraseñas en Linux\n• Controlar quién puede ejecutar comandos como root\n• Prepararte para administración avanzada de Linux",
    desarrollo: {
      subtemas: [
        { titulo: "7.1 ¿Qué es PAM?", contenido: "<p><strong>PAM</strong> (Pluggable Authentication Modules) es un sistema de autenticación modular:</p><ul style='padding-left:1.5rem;'><li><strong>Flexible:</strong> cambia método de autenticación sin tocar aplicaciones.</li><li><strong>Modular:</strong> cada servicio usa módulos PAM específicos.</li><li><strong>Configurable:</strong> reglas en /etc/pam.d/.</li></ul><p>Archivos de configuración: <code>/etc/pam.d/</code> (por servicio) y <code>/etc/pam.conf</code> (global, menos usado).</p>" },
        { titulo: "7.2 Tipos de módulos PAM", contenido: "<p>Cuatro tipos de módulos:</p><ul style='padding-left:1.5rem;'><li><strong>auth:</strong> verifica identidad (contraseña, token).</li><li><strong>account:</strong> verifica si la cuenta es válida (expirada, bloqueada).</li><li><strong>password:</strong> gestiona cambio de contraseñas.</li><li><strong>session:</strong> configura sesión (límites, logging).</li></ul><p>Sintaxis: <code>tipo control módulo argumentos</code></p><p>Ejemplo: <code>auth required pam_unix.so</code></p>" },
        { titulo: "7.3 Controles PAM", contenido: "<p>Niveles de control:</p><ul style='padding-left:1.5rem;'><li><strong>required:</strong> debe pasar, pero continúa evaluando.</li><li><strong>requisite:</strong> debe pasar, si falla detiene inmediatamente.</li><li><strong>sufficient:</strong> si pasa, acepta inmediatamente (sin evaluar más).</li><li><strong>optional:</strong> opcional, no afecta el resultado.</li></ul><p>Orden importa: se evalúan de arriba hacia abajo.</p>" },
        { titulo: "7.4 Políticas de contraseñas con PAM", contenido: "<p>Módulo <code>pam_pwquality</code> (sucesor de pam_cracklib):</p><ul style='padding-left:1.5rem;'><li><code>minlen=12</code>: longitud mínima 12.</li><li><code>dcredit=-1</code>: al menos 1 número.</li><li><code>ucredit=-1</code>: al menos 1 mayúscula.</li><li><code>lcredit=-1</code>: al menos 1 minúscula.</li><li><code>ocredit=-1</code>: al menos 1 símbolo.</li></ul><p>Configuración: <code>/etc/security/pwquality.conf</code> o <code>/etc/pam.d/common-password</code> (Debian).</p>" },
        { titulo: "7.5 El archivo sudoers", contenido: "<p>Controla quién puede usar <code>sudo</code> y qué comandos:</p><p><strong>⚠️ NUNCA edites sudoers directamente.</strong> Usa <code>sudo visudo</code> (valida sintaxis antes de guardar).</p><p>Ubicación: <code>/etc/sudoers</code> y <code>/etc/sudoers.d/</code> (archivos adicionales).</p><p>Sintaxis básica: <code>usuario HOST=(usuario_destino) comandos</code></p><p>Ejemplos:</p><ul style='padding-left:1.5rem;'><li><code>juan ALL=(ALL) ALL</code>: juan puede hacer todo como cualquier usuario.</li><li><code>maria ALL=(root) /usr/bin/apt</code>: maria solo puede usar apt como root.</li><li><code>%developers ALL=(ALL) NOPASSWD: /usr/bin/git</code>: grupo developers puede usar git sin contraseña.</li></ul>" },
        { titulo: "7.6 Alias en sudoers", contenido: "<p>Organiza sudoers con alias:</p><ul style='padding-left:1.5rem;'><li><code>User_Alias ADMINS = juan, maria, pedro</code></li><li><code>Cmnd_Alias SHUTDOWN = /sbin/shutdown, /sbin/reboot, /sbin/poweroff</code></li><li><code>ADMINS ALL=(ALL) SHUTDOWN</code>: ADMINS pueden apagar/reiniciar.</li></ul><p>Mantiene sudoers limpio y mantenible.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Modular", explicacion: "PAM permite cambiar autenticación sin tocar apps." },
      { titulo: "Flexible", explicacion: "sudoers controla comandos específicos." },
      { titulo: "Seguro", explicacion: "visudo valida sintaxis antes de guardar." },
      { titulo: "Auditable", explicacion: "Logs de uso de sudo." },
      { titulo: "Centralizable", explicacion: "sudoers.d para organización." },
      { titulo: "Potente", explicacion: "Alias y reglas complejas." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Control granular", explicacion: "Permisos por comando específico." },
        { titulo: "Seguridad", explicacion: "visudo previene errores de sintaxis." },
        { titulo: "Auditoría", explicacion: "Logs de uso de sudo." },
        { titulo: "Flexibilidad", explicacion: "PAM adaptable a cualquier método." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "PAM y sudoers son difíciles de dominar." },
        { titulo: "Riesgo", explicacion: "Error en sudoers puede bloquear sudo." },
        { titulo: "Mantenimiento", explicacion: "Requiere revisión periódica." },
        { titulo: "Curva de aprendizaje", explicacion: "Diferente a Windows." }
      ]
    },
    cuadroComparativo: {
      titulo: "Autenticación: Windows vs. Linux",
      columnas: ["Aspecto", "Windows", "Linux"],
      filas: [
        ["Sistema", "SAM + Group Policy", "PAM + sudoers"],
        ["Configuración", "secpol.msc, gpmc.msc", "/etc/pam.d/, /etc/sudoers"],
        ["Políticas de contraseñas", "GUI", "pam_pwquality"],
        ["Control de sudo", "UAC", "sudo + sudoers"],
        ["Auditoría", "Event Viewer", "/var/log/auth.log"],
        ["Complejidad", "Media", "Alta"]
      ]
    },
    videos: [
      { titulo: "PAM explicado: autenticación en Linux", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v7_1", duracion: "19:30" },
      { titulo: "Configurar sudoers de forma segura", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v7_2", duracion: "15:45" },
      { titulo: "Políticas de contraseñas con pam_pwquality", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v7_3", duracion: "13:20" },
      { titulo: "Alias y reglas avanzadas en sudoers", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v7_4", duracion: "14:15" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-1-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 8
  // ============================================================
  {
    id: "esp-001-2do-t1-8", modulo: "esp-001", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Auditoría y monitoreo de accesos en Windows",
    introduccion: "La auditoría en Windows registra quién hizo qué en el sistema: inicios de sesión, accesos a archivos, cambios de políticas, etc. Estos logs son esenciales para detectar intrusiones, investigar incidentes y cumplir con normativas de seguridad. Como administrador, debes saber configurar y revisar auditorías.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Windows puede generar más de 10 GB de logs de seguridad por día en servidores grandes. Por eso es crucial configurar qué auditar y por cuánto tiempo retener los logs. El Visor de Eventos tiene filtros avanzados para buscar eventos específicos." },
    paraQueSirve: "• Configurar auditorías en Windows\n• Leer e interpretar logs de seguridad\n• Detectar accesos no autorizados\n• Investigar incidentes de seguridad\n• Cumplir con normativas (ISO 27001, GDPR)",
    desarrollo: {
      subtemas: [
        { titulo: "8.1 Configurar políticas de auditoría", contenido: "<p>Acceso: <code>secpol.msc</code> > Directivas locales > Política de auditoría:</p><ul style='padding-left:1.5rem;'><li><strong>Auditar eventos de inicio de sesión:</strong> éxito y fracaso.</li><li><strong>Auditar acceso a objetos:</strong> archivos, carpetas, registros.</li><li><strong>Auditar cambios de políticas:</strong> quién modificó seguridad.</li><li><strong>Auditar uso de privilegios:</strong> quién usó derechos especiales.</li><li><strong>Auditar seguimiento de procesos:</strong> programas ejecutados.</li></ul><p>En dominios: <strong>Group Policy Management</strong> > Computer Configuration > Policies > Windows Settings > Security Settings > Advanced Audit Policy.</p>" },
        { titulo: "8.2 Visor de Eventos (Event Viewer)", contenido: "<p>Acceso: <code>eventvwr.msc</code>. Secciones clave:</p><ul style='padding-left:1.5rem;'><li><strong>Registros de Windows > Seguridad:</strong> eventos de auditoría.</li><li><strong>Registros de Windows > Sistema:</strong> eventos del SO.</li><li><strong>Registros de Windows > Aplicación:</strong> eventos de programas.</li></ul><p>Eventos importantes:</p><ul style='padding-left:1.5rem;'><li><strong>4624:</strong> inicio de sesión exitoso.</li><li><strong>4625:</strong> inicio de sesión fallido.</li><li><strong>4634:</strong> cierre de sesión.</li><li><strong>4672:</strong> inicio de sesión con privilegios de administrador.</li><li><strong>4720:</strong> creación de cuenta de usuario.</li><li><strong>4726:</strong> eliminación de cuenta de usuario.</li></ul>" },
        { titulo: "8.3 Filtrar eventos", contenido: "<p>El Visor de Eventos tiene filtros avanzados:</p><ul style='padding-left:1.5rem;'><li><strong>Filtrar registro actual:</strong> por ID de evento, nivel, usuario.</li><li><strong>Crear vista personalizada:</strong> guardar filtros para reutilizar.</li><li><strong>Buscar:</strong> texto específico en eventos.</li></ul><p>Ejemplo: filtrar solo eventos 4625 (intentos fallidos) para detectar ataques de fuerza bruta.</p>" },
        { titulo: "8.4 Auditoría de archivos y carpetas", contenido: "<p>Para auditar accesos a archivos específicos:</p><ol style='padding-left:1.5rem;'><li>Habilitar 'Auditar acceso a objetos' en Política de auditoría.</li><li>Clic derecho en carpeta > Propiedades > Seguridad > Opciones avanzadas > pestaña <strong>Auditoría</strong>.</li><li>Clic en <strong>Agregar</strong>, seleccionar usuario/grupo.</li><li>Seleccionar tipo (Éxito, Fracaso, Ambos) y permisos a auditar.</li></ol><p>Los eventos aparecen en Visor de Eventos > Seguridad con ID <strong>4663</strong> (acceso a objeto).</p>" },
        { titulo: "8.5 Monitor de Rendimiento y Resource Monitor", contenido: "<p>Herramientas de monitoreo en tiempo real:</p><ul style='padding-left:1.5rem;'><li><strong>Monitor de Rendimiento (perfmon.msc):</strong> contadores de CPU, RAM, disco, red.</li><li><strong>Resource Monitor (resmon.exe):</strong> uso detallado por proceso.</li><li><strong>Task Manager (Ctrl+Shift+Esc):</strong> vista rápida de procesos y rendimiento.</li><li><strong>Performance Monitor Data Collector Sets:</strong> recopila datos periódicamente.</li></ul>" },
        { titulo: "8.6 Herramientas avanzadas de auditoría", contenido: "<p>Para empresas:</p><ul style='padding-left:1.5rem;'><li><strong>Microsoft Advanced Threat Analytics (ATA):</strong> detecta anomalías.</li><li><strong>Microsoft Defender for Identity:</strong> protección de identidad.</li><li><strong>SIEM (Security Information and Event Management):</strong> centraliza logs (Splunk, ELK, Azure Sentinel).</li><li><strong>PowerShell:</strong> <code>Get-WinEvent</code> para consultas avanzadas de logs.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Completo", explicacion: "Registra todos los eventos importantes." },
      { titulo: "Configurable", explicacion: "Elige qué auditar y qué no." },
      { titulo: "Centralizable", explicacion: "SIEM para grandes empresas." },
      { titulo: "Automatizable", explicacion: "Alertas ante eventos críticos." },
      { titulo: "Auditable", explicacion: "Cumple normativas de seguridad." },
      { titulo: "Investigable", explicacion: "Forense digital con logs." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Detección de intrusiones." },
        { titulo: "Investigación", explicacion: "Forense digital." },
        { titulo: "Cumplimiento", explicacion: "Normativas ISO, GDPR." },
        { titulo: "Prevención", explicacion: "Alertas tempranas." }
      ],
      desventajas: [
        { titulo: "Volumen", explicacion: "Muchos logs difíciles de analizar." },
        { titulo: "Rendimiento", explicacion: "Auditoría extensa consume recursos." },
        { titulo: "Complejidad", explicacion: "Requiere conocimiento especializado." },
        { titulo: "Costo", explicacion: "SIEM y herramientas avanzadas son caras." }
      ]
    },
    cuadroComparativo: {
      titulo: "Herramientas de auditoría en Windows",
      columnas: ["Herramienta", "Uso", "Complejidad", "Costo"],
      filas: [
        ["Visor de Eventos", "Básico, local", "Baja", "Gratis"],
        ["PowerShell (Get-WinEvent)", "Consultas avanzadas", "Media", "Gratis"],
        ["Advanced Audit Policy", "Configuración granular", "Media", "Gratis"],
        ["Microsoft Defender for Identity", "Detección de amenazas", "Alta", "Licencia"],
        ["SIEM (Splunk, Azure Sentinel)", "Centralización empresarial", "Muy alta", "$$$"]
      ]
    },
    videos: [
      { titulo: "Configurar auditorías en Windows", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v8_1", duracion: "17:30" },
      { titulo: "Visor de Eventos: interpretación de logs", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v8_2", duracion: "14:45" },
      { titulo: "Detectar ataques con logs de seguridad", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v8_3", duracion: "16:20" },
      { titulo: "PowerShell para auditoría avanzada", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v8_4", duracion: "19:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-1-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 9
  // ============================================================
  {
    id: "esp-001-2do-t1-9", modulo: "esp-001", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Auditoría y logs de seguridad en Linux",
    introduccion: "Linux tiene sistemas de logging robustos: syslog, journald y auditd. Estos registran todo lo que pasa en el sistema: autenticaciones, comandos ejecutados, accesos a archivos, cambios de configuración. Como administrador, debes saber configurar, leer y analizar estos logs para detectar intrusiones y mantener la seguridad.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "El comando 'last' en Linux muestra el historial de inicios de sesión leyendo /var/log/wtmp. Puede mostrar sesiones de hace meses o años. Es una de las primeras herramientas que usa un administrador para investigar un incidente de seguridad." },
    paraQueSirve: "• Configurar sistemas de logging en Linux\n• Leer e interpretar logs de seguridad\n• Usar auditd para auditoría avanzada\n• Detectar intrusiones y accesos no autorizados\n• Prepararte para administración de servidores Linux",
    desarrollo: {
      subtemas: [
        { titulo: "9.1 Sistemas de logging en Linux", contenido: "<p>Linux tiene múltiples sistemas de logging:</p><ul style='padding-left:1.5rem;'><li><strong>syslog:</strong> sistema clásico, archivos en /var/log/.</li><li><strong>journald (systemd):</strong> sistema moderno, logs binarios.</li><li><strong>auditd:</strong> auditoría avanzada del kernel.</li><li><strong>rsyslog:</strong> syslog mejorado con capacidades de red.</li></ul><p>Archivos importantes en /var/log/:</p><ul style='padding-left:1.5rem;'><li><strong>auth.log</strong> (Debian) o <strong>secure</strong> (Red Hat): autenticaciones.</li><li><strong>syslog</strong> o <strong>messages</strong>: mensajes generales del sistema.</li><li><strong>kern.log</strong>: mensajes del kernel.</li><li><strong>dmesg</strong>: buffer del kernel (arranque).</li></ul>" },
        { titulo: "9.2 journald y journalctl", contenido: "<p><strong>journald</strong> es el sistema de logging de systemd:</p><ul style='padding-left:1.5rem;'><li><code>journalctl</code>: muestra todos los logs.</li><li><code>journalctl -u servicio</code>: logs de un servicio específico.</li><li><code>journalctl -f</code>: sigue logs en tiempo real (como tail -f).</li><li><code>journalctl --since '2024-01-01'</code>: logs desde fecha.</li><li><code>journalctl -p err</code>: solo errores.</li><li><code>journalctl -b</code>: logs del arranque actual.</li><li><code>journalctl --vacuum-time=7d</code>: limpia logs antiguos.</li></ul>" },
        { titulo: "9.3 Comandos de logs clásicos", contenido: "<p>Herramientas tradicionales:</p><ul style='padding-left:1.5rem;'><li><code>last</code>: historial de inicios de sesión (/var/log/wtmp).</li><li><code>lastb</code>: intentos de login fallidos (/var/log/btmp).</li><li><code>lastlog</code>: último inicio de sesión de cada usuario.</li><li><code>who</code>: usuarios conectados actualmente.</li><li><code>w</code>: usuarios conectados y qué hacen.</li><li><code>tail -f /var/log/auth.log</code>: sigue autenticaciones en tiempo real.</li></ul>" },
        { titulo: "9.4 auditd: auditoría avanzada", contenido: "<p><strong>auditd</strong> es el sistema de auditoría del kernel Linux:</p><ul style='padding-left:1.5rem;'><li><code>sudo apt install auditd</code> (Debian/Ubuntu).</li><li><code>sudo systemctl enable auditd</code>: habilitar al inicio.</li><li><code>auditctl -l</code>: lista reglas de auditoría.</li><li><code>auditctl -w /etc/passwd -p wa -k passwd_changes</code>: audita cambios en /etc/passwd.</li><li><code>ausearch -k passwd_changes</code>: busca eventos con clave 'passwd_changes'.</li><li><code>aureport</code>: genera reportes de auditoría.</li></ul><p>Reglas en <code>/etc/audit/rules.d/</code> para persistencia.</p>" },
        { titulo: "9.5 Análisis de logs con grep y awk", contenido: "<p>Filtrar logs con herramientas de texto:</p><ul style='padding-left:1.5rem;'><li><code>grep 'Failed password' /var/log/auth.log</code>: intentos fallidos.</li><li><code>grep 'Accepted' /var/log/auth.log</code>: inicios exitosos.</li><li><code>awk '{print $1, $2, $3, $9}' /var/log/auth.log</code>: columnas específicas.</li><li><code>grep 'Failed' /var/log/auth.log | awk '{print $11}' | sort | uniq -c</code>: IPs con más intentos fallidos.</li></ul><p>Útil para detectar ataques de fuerza bruta.</p>" },
        { titulo: "9.6 Herramientas avanzadas de análisis", contenido: "<p>Para empresas:</p><ul style='padding-left:1.5rem;'><li><strong>logwatch:</strong> reportes diarios de logs (<code>sudo apt install logwatch</code>).</li><li><strong>fail2ban:</strong> bloquea IPs con muchos intentos fallidos.</li><li><strong>ELK Stack (Elasticsearch, Logstash, Kibana):</strong> centralización y visualización.</li><li><strong>Graylog:</strong> alternativa a ELK más simple.</li><li><strong>rsyslog:</strong> envío de logs a servidor central.</li></ul>" }
      ]
    },
    caracteristicas: [
      { titulo: "Completo", explicacion: "Registra todos los eventos del sistema." },
      { titulo: "Flexible", explicacion: "Múltiples sistemas de logging." },
      { titulo: "Analizable", explicacion: "Herramientas de texto para filtrar." },
      { titulo: "Centralizable", explicacion: "rsyslog para envío remoto." },
      { titulo: "Auditable", explicacion: "auditd para auditoría granular." },
      { titulo: "Automatizable", explicacion: "fail2ban bloquea ataques." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Seguridad", explicacion: "Detección de intrusiones." },
        { titulo: "Investigación", explicacion: "Forense digital." },
        { titulo: "Automatización", explicacion: "fail2ban bloquea ataques." },
        { titulo: "Centralización", explicacion: "Logs en servidor central." }
      ],
      desventajas: [
        { titulo: "Volumen", explicacion: "Muchos logs difíciles de analizar." },
        { titulo: "Complejidad", explicacion: "Requiere conocimiento de comandos." },
        { titulo: "Rendimiento", explicacion: "auditd puede afectar rendimiento." },
        { titulo: "Mantenimiento", explicacion: "Limpieza periódica de logs." }
      ]
    },
    cuadroComparativo: {
      titulo: "Sistemas de logging en Linux",
      columnas: ["Sistema", "Ubicación", "Formato", "Uso típico"],
      filas: [
        ["syslog/rsyslog", "/var/log/*.log", "Texto", "General"],
        ["journald", "/var/log/journal/", "Binario", "systemd"],
        ["auditd", "/var/log/audit/", "Binario", "Auditoría avanzada"],
        ["dmesg", "Buffer kernel", "Texto", "Arranque y hardware"],
        ["last/lastb", "/var/log/wtmp, btmp", "Binario", "Inicios de sesión"]
      ]
    },
    videos: [
      { titulo: "Logs en Linux: guía completa", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v9_1", duracion: "18:30" },
      { titulo: "journalctl: logs de systemd", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v9_2", duracion: "14:45" },
      { titulo: "auditd: auditoría avanzada", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v9_3", duracion: "16:20" },
      { titulo: "fail2ban: protección contra fuerza bruta", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v9_4", duracion: "13:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-1-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  },

  // ============================================================
  // TEMA 10
  // ============================================================
  {
    id: "esp-001-2do-t1-10", modulo: "esp-001", nivel: "2do", trimestre: 1, unidad: 1,
    titulo: "Gestión centralizada de usuarios: Active Directory y LDAP",
    introduccion: "En empresas con decenas, cientos o miles de equipos, gestionar usuarios uno por uno es imposible. Active Directory (Microsoft) y LDAP (estándar abierto) permiten centralizar la gestión de usuarios, grupos y políticas en un servidor. Los equipos se unen al dominio y heredan configuraciones automáticamente.",
    sabiasQue: { titulo: "¿Sabías que...?", contenido: "Active Directory fue introducido en Windows 2000 Server y hoy gestiona más del 90% de las redes empresariales del mundo. Un solo controlador de dominio puede manejar más de 2 mil millones de objetos (usuarios, grupos, equipos)." },
    paraQueSirve: "• Entender la arquitectura de Active Directory\n• Unir equipos Windows a un dominio\n• Gestionar usuarios centralizadamente\n• Implementar Group Policy para configuraciones masivas\n• Conocer alternativas open source como Samba y OpenLDAP",
    desarrollo: {
      subtemas: [
        { titulo: "10.1 ¿Qué es Active Directory?", contenido: "<p><strong>Active Directory (AD)</strong> es el servicio de directorio de Microsoft para redes Windows:</p><ul style='padding-left:1.5rem;'><li><strong>Centraliza:</strong> usuarios, grupos, equipos, políticas en un servidor.</li><li><strong>Autentica:</strong> los usuarios inician sesión una vez y acceden a todos los recursos.</li><li><strong>Autoriza:</strong> controla quién puede hacer qué.</li><li><strong>Configura:</strong> Group Policy aplica configuraciones masivas.</li></ul><p>Componentes: <strong>Controlador de Dominio (DC)</strong>, <strong>Global Catalog</strong>, <strong>Forest</strong>, <strong>Tree</strong>, <strong>Domain</strong>, <strong>OU (Organizational Unit)</strong>.</p>" },
        { titulo: "10.2 Estructura de Active Directory", contenido: "<p>Jerarquía de AD:</p><ul style='padding-left:1.5rem;'><li><strong>Forest (Bosque):</strong> conjunto de dominios que comparten esquema.</li><li><strong>Tree (Árbol):</strong> dominios con espacio de nombres continuo.</li><li><strong>Domain (Dominio):</strong> unidad administrativa básica.</li><li><strong>OU (Unidad Organizativa):</strong> contenedor para organizar objetos.</li><li><strong>Objetos:</strong> usuarios, grupos, equipos, impresoras, etc.</li></ul><p>Ejemplo: <code>empresa.com</code> (Forest) > <code>ventas.empresa.com</code> (Domain) > <code>Empleados</code> (OU) > <code>Juan Pérez</code> (Usuario).</p>" },
        { titulo: "10.3 Unir equipo a dominio", contenido: "<p>Para unir un equipo Windows a un dominio:</p><ol style='padding-left:1.5rem;'><li>Configurar DNS del equipo para apuntar al Controlador de Dominio.</li><li><strong>Configuración > Sistema > Información</strong> > <strong>Unirse a un dominio</strong>.</li><li>Ingrese nombre del dominio (ej. <code>empresa.com</code>).</li><li>Ingrese credenciales de administrador del dominio.</li><li>Reinicie el equipo.</li><li>Inicie sesión con usuario del dominio (<code>DOMINIO\\usuario</code>).</li></ol><p>Después de unirse, el usuario puede iniciar sesión en cualquier equipo del dominio.</p>" },
        { titulo: "10.4 Group Policy (GPO)", contenido: "<p><strong>Group Policy Objects (GPO)</strong> aplican configuraciones masivas:</p><ul style='padding-left:1.5rem;'><li><strong>Configuración de usuario:</strong> fondo de pantalla, restricciones, scripts de inicio.</li><li><strong>Configuración de equipo:</strong> actualizaciones, seguridad, servicios.</li></ul><p>Ejemplos de GPO:</p><ul style='padding-left:1.5rem;'><li>Forzar política de contraseñas en todos los usuarios.</li><li>Instalar software automáticamente en equipos.</li><li>Mapear unidades de red.</li><li>Restringir acceso a Panel de Control.</li><li>Configurar proxy y DNS.</li></ul><p>Herramienta: <strong>Group Policy Management</strong> (gpmc.msc).</p>" },
        { titulo: "10.5 LDAP: estándar abierto", contenido: "<p><strong>LDAP</strong> (Lightweight Directory Access Protocol) es el protocolo estándar para servicios de directorio:</p><ul style='padding-left:1.5rem;'><li><strong>AD usa LDAP:</strong> Active Directory es compatible con LDAP.</li><li><strong>OpenLDAP:</strong> implementación open source de LDAP.</li><li><strong>389 Directory Server:</strong> alternativa de Red Hat.</li><li><strong>Apache Directory Server:</strong> alternativa de Apache.</li></ul><p>LDAP almacena información en estructura de árbol (DIT - Directory Information Tree).</p><p>Consulta LDAP: <code>ldapsearch -x -H ldap://servidor -b 'dc=empresa,dc=com'</code></p>" },
        { titulo: "10.6 Samba: AD open source", contenido: "<p><strong>Samba</strong> permite crear un Controlador de Dominio compatible con AD en Linux:</p><ul style='padding-left:1.5rem;'><li><strong>Gratis:</strong> sin licencias de Windows Server.</li><li><strong>Compatible:</strong> equipos Windows se unen como si fuera AD real.</li><li><strong>Flexible:</strong> corre en cualquier distribución Linux.</li><li><strong>Comunidad:</strong> soporte activo desde 1992.</li></ul><p>Alternativas comerciales: <strong>FreeIPA</strong> (Red Hat), <strong>OpenDJ</strong> (ForgeRock).</p><p>Para empresas pequeñas/medianas: Samba es excelente alternativa a Windows Server.</p>" }
      ]
    },
    caracteristicas: [
      { titulo: "Centralizado", explicacion: "Un solo servidor gestiona todos los usuarios." },
      { titulo: "Escalable", explicacion: "Soporta desde 10 hasta millones de usuarios." },
      { titulo: "Automatizado", explicacion: "GPO aplica configuraciones masivas." },
      { titulo: "Seguro", explicacion: "Autenticación centralizada y auditable." },
      { titulo: "Flexible", explicacion: "AD, LDAP, Samba según necesidad." },
      { titulo: "Estándar", explicacion: "LDAP es protocolo universal." }
    ],
    ventajasDesventajas: {
      ventajas: [
        { titulo: "Administración centralizada", explicacion: "Un solo lugar para gestionar todo." },
        { titulo: "SSO (Single Sign-On)", explicacion: "Usuario inicia sesión una vez." },
        { titulo: "Automatización", explicacion: "GPO aplica políticas masivas." },
        { titulo: "Seguridad", explicacion: "Control centralizado de accesos." }
      ],
      desventajas: [
        { titulo: "Complejidad", explicacion: "AD requiere conocimiento avanzado." },
        { titulo: "Costo", explicacion: "Windows Server tiene licencias caras." },
        { titulo: "Punto único de fallo", explicacion: "Si el DC cae, nadie puede iniciar sesión." },
        { titulo: "Mantenimiento", explicacion: "Requiere administración constante." }
      ]
    },
    cuadroComparativo: {
      titulo: "Active Directory vs. LDAP vs. Samba",
      columnas: ["Característica", "Active Directory", "OpenLDAP", "Samba AD"],
      filas: [
        ["Proveedor", "Microsoft", "Open Source", "Open Source"],
        ["Costo", "Licencia Windows Server", "Gratis", "Gratis"],
        ["Compatibilidad Windows", "Nativa", "Requiere configuración", "Alta"],
        ["Group Policy", "Sí (GPO)", "No", "Parcial"],
        ["Plataforma", "Windows Server", "Linux/Unix", "Linux"],
        ["Uso típico", "Empresas grandes", "Directorios personalizados", "PYMES"]
      ]
    },
    videos: [
      { titulo: "Active Directory explicado desde cero", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v10_1", duracion: "22:30" },
      { titulo: "Unir equipo Windows a dominio", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v10_2", duracion: "16:45" },
      { titulo: "Group Policy: configuración masiva", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v10_3", duracion: "19:20" },
      { titulo: "Samba AD: alternativa gratuita a Windows Server", url: "https://www.youtube.com/watch?v=esp001_2do_t1_v10_4", duracion: "21:10" }
    ],
    evaluacion: { bancoPreguntasId: "esp-001-2do-trimestre-1-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
  }

];