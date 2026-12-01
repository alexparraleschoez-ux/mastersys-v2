// ============================================================
// 📚 TEMAS REALES DE LA PLATAFORMA MASTERYS - TODOS LOS NIVELES
// Fuente: TEMAS.pdf (data/contenido) + PDFs MINEDUC
// 8 módulos × 3 niveles (1ero, 2do, 3ro BTI) × 3 trimestres
// Mapeados a RA y CE oficiales del currículo MINEDUC
// ============================================================

const datosTemas = {

    // ========================================================
    // 1ERO BTI - MÓDULOS GENÉRICOS
    // ========================================================

    // FUNDAMENTOS DE LAS TIC - 1ero BTI (30 temas)
    'fundamentos-tic-1ero': [
        // Trimestre 1
        { id: 'gen-001-1-t1-1', nombre: 'Evolución Histórica de las TIC y Generaciones de Computadoras', ra: 'RA1', ce: ['CE1.1', 'CE1.2', 'CE1.3'], bloqueado: false },
        { id: 'gen-001-1-t1-2', nombre: 'Conceptos Básicos de Hardware y Software', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: false },
        { id: 'gen-001-1-t1-3', nombre: 'Componentes Internos de una Computadora', ra: 'RA2', ce: ['CE2.1', 'CE2.3'], bloqueado: false },
        { id: 'gen-001-1-t1-4', nombre: 'Periféricos y Dispositivos de Entrada/Salida', ra: 'RA2', ce: ['CE2.1', 'CE2.3'], bloqueado: false },
        { id: 'gen-001-1-t1-5', nombre: 'Sistemas Operativos Básicos', ra: 'RA3', ce: ['CE3.1', 'CE3.2', 'CE3.3', 'CE3.4'], bloqueado: false },
        { id: 'gen-001-1-t1-6', nombre: 'Herramientas Ofimáticas', ra: 'RA6', ce: ['CE6.1', 'CE6.2', 'CE6.4'], bloqueado: false },
        { id: 'gen-001-1-t1-7', nombre: 'Internet y Navegación Web', ra: 'RA5', ce: ['CE5.1', 'CE5.2', 'CE5.4'], bloqueado: false },
        { id: 'gen-001-1-t1-8', nombre: 'Seguridad Informática Básica', ra: 'RA6', ce: ['CE6.3', 'CE6.4'], bloqueado: false },
        { id: 'gen-001-1-t1-9', nombre: 'Mantenimiento Preventivo Básico', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'gen-001-1-t1-10', nombre: 'Ética y Uso Responsable de la Tecnología', ra: 'RA1', ce: ['CE1.4'], bloqueado: false },
        // Trimestre 2
        { id: 'gen-001-1-t2-1', nombre: 'Introducción a las Redes de Computadoras', ra: 'RA5', ce: ['CE5.1'], bloqueado: false },
        { id: 'gen-001-1-t2-2', nombre: 'Tipos de Redes: LAN, MAN y WAN', ra: 'RA5', ce: ['CE5.2'], bloqueado: false },
        { id: 'gen-001-1-t2-3', nombre: 'Topologías de Red', ra: 'RA5', ce: ['CE5.3'], bloqueado: false },
        { id: 'gen-001-1-t2-4', nombre: 'Protocolos de Comunicación: TCP/IP', ra: 'RA5', ce: ['CE5.4'], bloqueado: false },
        { id: 'gen-001-1-t2-5', nombre: 'Medios de Transmisión: Cableados e Inalámbricos', ra: 'RA5', ce: ['CE5.1', 'CE5.2'], bloqueado: false },
        { id: 'gen-001-1-t2-6', nombre: 'Servicios de Internet: Email, Cloud y Streaming', ra: 'RA6', ce: ['CE6.4'], bloqueado: false },
        { id: 'gen-001-1-t2-7', nombre: 'Comercio Electrónico y Negocios Digitales', ra: 'RA6', ce: ['CE6.1', 'CE6.4'], bloqueado: false },
        { id: 'gen-001-1-t2-8', nombre: 'Gobierno Electrónico y Servicios Públicos Digitales', ra: 'RA6', ce: ['CE6.1', 'CE6.4'], bloqueado: true },
        { id: 'gen-001-1-t2-9', nombre: 'Redes Sociales y Comunicación Digital', ra: 'RA6', ce: ['CE6.4'], bloqueado: true },
        { id: 'gen-001-1-t2-10', nombre: 'Tecnologías Emergentes: IoT, IA y Big Data', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        // Trimestre 3
        { id: 'gen-001-1-t3-1', nombre: 'La Sociedad de la Información', ra: 'RA1', ce: ['CE1.4'], bloqueado: true },
        { id: 'gen-001-1-t3-2', nombre: 'Brecha Digital en Ecuador y Latinoamérica', ra: 'RA1', ce: ['CE1.4'], bloqueado: true },
        { id: 'gen-001-1-t3-3', nombre: 'Legislación TIC en Ecuador', ra: 'RA6', ce: ['CE6.3'], bloqueado: true },
        { id: 'gen-001-1-t3-4', nombre: 'Ciudadanía Digital y Derechos Digitales', ra: 'RA6', ce: ['CE6.3', 'CE6.4'], bloqueado: true },
        { id: 'gen-001-1-t3-5', nombre: 'Identidad y Reputación Digital', ra: 'RA6', ce: ['CE6.3'], bloqueado: true },
        { id: 'gen-001-1-t3-6', nombre: 'Ciberactivismo y Participación Ciudadana Digital', ra: 'RA6', ce: ['CE6.4'], bloqueado: true },
        { id: 'gen-001-1-t3-7', nombre: 'Transformación Digital en las Empresas', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'gen-001-1-t3-8', nombre: 'Industria 4.0 y Automatización', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'gen-001-1-t3-9', nombre: 'TIC y Desarrollo Sostenible', ra: 'RA1', ce: ['CE1.4'], bloqueado: true },
        { id: 'gen-001-1-t3-10', nombre: 'El Futuro de las TIC: Retos y Oportunidades', ra: 'RA1', ce: ['CE1.2', 'CE1.4'], bloqueado: true }
    ],

    // PENSAMIENTO COMPUTACIONAL - 1ero BTI (30 temas)
    'pensamiento-computacional-1ero': [
        // Trimestre 1
        { id: 'gen-002-1-t1-1', nombre: '¿Qué es el Pensamiento Computacional?', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        { id: 'gen-002-1-t1-2', nombre: 'Resolución de Problemas Cotidianos con Algoritmos', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'gen-002-1-t1-3', nombre: 'Introducción a los Diagramas de Flujo', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: false },
        { id: 'gen-002-1-t1-4', nombre: 'Estructuras Secuenciales en Algoritmos', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'gen-002-1-t1-5', nombre: 'Estructuras de Selección (Si-Entonces / If-Else)', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'gen-002-1-t1-6', nombre: 'Estructuras de Repetición (Mientras, Para)', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'gen-002-1-t1-7', nombre: 'Introducción al Pseudocódigo y PSeInt', ra: 'RA2', ce: ['CE2.2', 'CE2.3'], bloqueado: false },
        { id: 'gen-002-1-t1-8', nombre: 'Variables y Tipos de Datos', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'gen-002-1-t1-9', nombre: 'Operadores: Aritméticos, Relacionales y Lógicos', ra: 'RA1', ce: ['CE1.4'], bloqueado: false },
        { id: 'gen-002-1-t1-10', nombre: 'Pruebas de Escritorio y Depuración Básica', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: false },
        // Trimestre 2
        { id: 'gen-002-1-t2-1', nombre: 'Funciones y Procedimientos: Modularidad en Algoritmos', ra: 'RA3', ce: ['CE3.4', 'CE3.5'], bloqueado: false },
        { id: 'gen-002-1-t2-2', nombre: 'Arreglos Unidimensionales: Vectores y Arrays', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'gen-002-1-t2-3', nombre: 'Arreglos Bidimensionales: Matrices', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'gen-002-1-t2-4', nombre: 'Cadenas de Texto: Manipulación de Strings', ra: 'RA3', ce: ['CE3.4'], bloqueado: false },
        { id: 'gen-002-1-t2-5', nombre: 'Registros y Tipos de Datos Compuestos', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'gen-002-1-t2-6', nombre: 'Algoritmos de Búsqueda: Lineal y Binaria', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'gen-002-1-t2-7', nombre: 'Algoritmos de Ordenamiento: Burbuja, Selección, Inserción', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: false },
        { id: 'gen-002-1-t2-8', nombre: 'Recursividad: Funciones que se Llaman a Sí Mismas', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'gen-002-1-t2-9', nombre: 'Manejo de Errores y Validación de Datos', ra: 'RA3', ce: ['CE3.4'], bloqueado: false },
        { id: 'gen-002-1-t2-10', nombre: 'Introducción a Python: Primeros Pasos en Programación Real', ra: 'RA3', ce: ['CE3.1', 'CE3.4'], bloqueado: false },
        // Trimestre 3
        { id: 'gen-002-1-t3-1', nombre: 'Programación Orientada a Objetos: Conceptos Fundamentales', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'gen-002-1-t3-2', nombre: 'Clases y Objetos en Python: Implementación Práctica', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'gen-002-1-t3-3', nombre: 'Herencia y Polimorfismo: Reutilización de Código', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'gen-002-1-t3-4', nombre: 'Manejo de Archivos: Lectura y Escritura en Python', ra: 'RA3', ce: ['CE3.4'], bloqueado: false },
        { id: 'gen-002-1-t3-5', nombre: 'Bases de Datos: Fundamentos y SQL Básico', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'gen-002-1-t3-6', nombre: 'APIs y Consumo de Servicios Web', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'gen-002-1-t3-7', nombre: 'Control de Versiones con Git y GitHub', ra: 'RA5', ce: ['CE5.3', 'CE5.4'], bloqueado: false },
        { id: 'gen-002-1-t3-8', nombre: 'Desarrollo Web Básico: HTML, CSS y JavaScript', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3'], bloqueado: false },
        { id: 'gen-002-1-t3-9', nombre: 'Proyecto Final: Integrando Todo lo Aprendido', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: true },
        { id: 'gen-002-1-t3-10', nombre: 'Ética Profesional en el Desarrollo de Software', ra: 'RA5', ce: ['CE5.4'], bloqueado: false }
    ],

    // ÉTICA, LEGISLACIÓN Y CIUDADANÍA DIGITAL - 1ero BTI (30 temas)
    'etica-digital-1ero': [
        // Trimestre 1
        { id: 'gen-003-1-t1-1', nombre: 'Ciudadanía Digital y Netiqueta', ra: 'RA4', ce: ['CE4.2', 'CE4.3'], bloqueado: false },
        { id: 'gen-003-1-t1-2', nombre: 'Huella Digital e Identidad en Línea', ra: 'RA4', ce: ['CE4.1', 'CE4.3'], bloqueado: false },
        { id: 'gen-003-1-t1-3', nombre: 'Ciberacoso (Cyberbullying) y Grooming', ra: 'RA4', ce: ['CE4.2', 'CE4.3'], bloqueado: false },
        { id: 'gen-003-1-t1-4', nombre: 'Propiedad Intelectual y Licencias (Creative Commons)', ra: 'RA1', ce: ['CE1.3'], bloqueado: true },
        { id: 'gen-003-1-t1-5', nombre: 'Protección de Datos Personales en Ecuador', ra: 'RA3', ce: ['CE3.1', 'CE3.3'], bloqueado: false },
        { id: 'gen-003-1-t1-6', nombre: 'Delitos Informáticos en el COIP', ra: 'RA2', ce: ['CE2.2', 'CE2.4'], bloqueado: true },
        { id: 'gen-003-1-t1-7', nombre: 'Desinformación, Fake News y Pensamiento Crítico', ra: 'RA1', ce: ['CE1.4'], bloqueado: false },
        { id: 'gen-003-1-t1-8', nombre: 'Seguridad Informática Básica y Privacidad', ra: 'RA3', ce: ['CE3.2', 'CE3.4'], bloqueado: false },
        { id: 'gen-003-1-t1-9', nombre: 'Tecnología Verde (Green IT) y Sostenibilidad Digital', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'gen-003-1-t1-10', nombre: 'Ética en la Inteligencia Artificial y Futuro Digital', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: true },
        // Trimestre 2
        { id: 'gen-003-1-t2-1', nombre: 'Privacidad en Redes Sociales y Plataformas Digitales', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'gen-003-1-t2-2', nombre: 'Comercio Electrónico Seguro y Derechos del Consumidor Digital', ra: 'RA2', ce: ['CE2.1', 'CE2.3'], bloqueado: true },
        { id: 'gen-003-1-t2-3', nombre: 'Ciberseguridad Avanzada para Ciudadanos', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'gen-003-1-t2-4', nombre: 'Gobierno Electrónico y Participación Ciudadana Digital', ra: 'RA4', ce: ['CE4.3', 'CE4.4'], bloqueado: true },
        { id: 'gen-003-1-t2-5', nombre: 'Periodismo Digital y Libertad de Expresión', ra: 'RA1', ce: ['CE1.4'], bloqueado: false },
        { id: 'gen-003-1-t2-6', nombre: 'Derechos de Autor en la Era Digital', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: false },
        { id: 'gen-003-1-t2-7', nombre: 'Vigilancia Digital y Derechos Humanos', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'gen-003-1-t2-8', nombre: 'Ética en el Desarrollo de Software', ra: 'RA1', ce: ['CE1.1'], bloqueado: true },
        { id: 'gen-003-1-t2-9', nombre: 'Tecnología y Discapacidad: Accesibilidad Digital', ra: 'RA4', ce: ['CE4.3'], bloqueado: false },
        { id: 'gen-003-1-t2-10', nombre: 'Futuro de la Regulación Digital', ra: 'RA3', ce: ['CE3.4'], bloqueado: false },
        // Trimestre 3
        { id: 'gen-003-1-t3-1', nombre: 'Ciberética y Bioética Digital: Dilemas del Siglo XXI', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'gen-003-1-t3-2', nombre: 'Inteligencia Artificial y Derechos Humanos', ra: 'RA1', ce: ['CE1.2', 'CE1.4'], bloqueado: true },
        { id: 'gen-003-1-t3-3', nombre: 'Metaverso y Realidad Virtual: Nuevos Desafíos Éticos', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        { id: 'gen-003-1-t3-4', nombre: 'Blockchain, Criptomonedas y Descentralización', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'gen-003-1-t3-5', nombre: 'Capitalismo de Vigilancia y Economía de la Atención', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'gen-003-1-t3-6', nombre: 'Desinformación Organizada y Guerra Híbrida', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'gen-003-1-t3-7', nombre: 'Ética del Hackeo: White Hat, Grey Hat, Black Hat', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'gen-003-1-t3-8', nombre: 'Tecnología y Derechos Laborales: El Futuro del Trabajo', ra: 'RA1', ce: ['CE1.2', 'CE1.4'], bloqueado: true },
        { id: 'gen-003-1-t3-9', nombre: 'Soberanía Digital y Colonialismo de Datos', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'gen-003-1-t3-10', nombre: 'Futuro de la Ciudadanía Digital: Hacia una Ética Global', ra: 'RA4', ce: ['CE4.4'], bloqueado: false }
    ],

    // ========================================================
    // 1ERO BTI - MÓDULOS DE ESPECIALIZACIÓN
    // ========================================================

    // SISTEMAS OPERATIVOS Y APLICACIONES - 1ero BTI (30 temas)
    'sistemas-operativos-1ero': [
        // Trimestre 1
        { id: 'esp-001-1-t1-1', nombre: '¿Qué es un Sistema Operativo? Concepto y funciones principales', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-001-1-t1-2', nombre: 'Historia y evolución de los Sistemas Operativos', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: true },
        { id: 'esp-001-1-t1-3', nombre: 'Tipos de Sistemas Operativos: clasificación', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-001-1-t1-4', nombre: 'Arquitectura de un SO: Kernel, Shell e interfaz', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        { id: 'esp-001-1-t1-5', nombre: 'Windows: interfaz, escritorio y configuración básica', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'esp-001-1-t1-6', nombre: 'Linux: distribuciones, terminal básica y ventajas', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-001-1-t1-7', nombre: 'macOS y sistemas operativos móviles (Android, iOS)', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-001-1-t1-8', nombre: 'Instalación de un sistema operativo: requisitos y particionado', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: false },
        { id: 'esp-001-1-t1-9', nombre: 'Controladores (drivers): qué son y cómo instalarlos', ra: 'RA1', ce: ['CE1.3'], bloqueado: false },
        { id: 'esp-001-1-t1-10', nombre: 'Actualizaciones y mantenimiento preventivo del SO', ra: 'RA3', ce: ['CE3.1'], bloqueado: true },
        // Trimestre 2
        { id: 'esp-001-1-t2-1', nombre: 'Preparación del equipo antes de instalar Windows', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-001-1-t2-2', nombre: 'Creación de USB booteable con Media Creation Tool y Rufus', ra: 'RA2', ce: ['CE2.2', 'CE2.3'], bloqueado: false },
        { id: 'esp-001-1-t2-3', nombre: 'Configuración de BIOS/UEFI y Secure Boot', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-001-1-t2-4', nombre: 'Proceso de instalación de Windows 11 paso a paso', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-001-1-t2-5', nombre: 'Activación de Windows y tipos de licencias', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-001-1-t2-6', nombre: 'Configuración inicial post-instalación (OOBE)', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-001-1-t2-7', nombre: 'Instalación y actualización de drivers en Windows', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: true },
        { id: 'esp-001-1-t2-8', nombre: 'Windows Update y parches de seguridad', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-001-1-t2-9', nombre: 'Herramientas de mantenimiento del sistema', ra: 'RA3', ce: ['CE3.3', 'CE3.4'], bloqueado: false },
        { id: 'esp-001-1-t2-10', nombre: 'Puntos de restauración y respaldos básicos', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        // Trimestre 3
        { id: 'esp-001-1-t3-1', nombre: 'Introducción a Linux y el movimiento de software libre', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: true },
        { id: 'esp-001-1-t3-2', nombre: 'Principales distribuciones Linux y sus características', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        { id: 'esp-001-1-t3-3', nombre: 'Instalación de Linux: dual boot y máquina virtual', ra: 'RA2', ce: ['CE2.2', 'CE2.3'], bloqueado: false },
        { id: 'esp-001-1-t3-4', nombre: 'Interfaz gráfica de Linux: escritorios GNOME, KDE y XFCE', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-001-1-t3-5', nombre: 'La terminal de Linux: primeros pasos', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-001-1-t3-6', nombre: 'Comandos esenciales para navegación y gestión de archivos', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: false },
        { id: 'esp-001-1-t3-7', nombre: 'Permisos, usuarios y grupos en Linux', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-001-1-t3-8', nombre: 'Instalación de software: gestores de paquetes (apt, dnf, pacman)', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-001-1-t3-9', nombre: 'Configuración básica de red en Linux', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-001-1-t3-10', nombre: 'Mantenimiento, actualizaciones y personalización de Linux', ra: 'RA3', ce: ['CE3.3', 'CE3.4'], bloqueado: true }
    ],

    // MANTENIMIENTO PREVENTIVO Y CORRECTIVO - 1ero BTI (30 temas)
    'mantenimiento-1ero': [
        // Trimestre 1
        { id: 'esp-002-1-t1-1', nombre: 'Conceptos Fundamentales del Mantenimiento Técnico', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-002-1-t1-2', nombre: 'Diferencias entre Mantenimiento Preventivo, Predictivo y Correctivo', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        { id: 'esp-002-1-t1-3', nombre: 'Ciclo de Vida de los Equipos Informáticos', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-002-1-t1-4', nombre: 'Clasificación de Fallas: Físicas, Lógicas, Funcionales y de Desgaste', ra: 'RA1', ce: ['CE1.3', 'CE1.4'], bloqueado: false },
        { id: 'esp-002-1-t1-5', nombre: 'Concepto de Diagnóstico Técnico y su Importancia', ra: 'RA1', ce: ['CE1.4'], bloqueado: false },
        { id: 'esp-002-1-t1-6', nombre: 'Interpretación de Indicadores Funcionales (LEDs, BIOS, Códigos Sonoros)', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'esp-002-1-t1-7', nombre: 'Condiciones de Operatividad Eléctrica Esencial', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-002-1-t1-8', nombre: 'Componentes Electrónicos Típicos en Equipos Informáticos', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'esp-002-1-t1-9', nombre: 'Indicadores Técnicos de Riesgo Eléctrico', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-002-1-t1-10', nombre: 'Instalación Física y Lógica de Equipos y Dispositivos', ra: 'RA2', ce: ['CE2.2', 'CE2.3'], bloqueado: false },
        // Trimestre 2
        { id: 'esp-002-1-t2-1', nombre: 'Seguridad y Salud Ocupacional en el Mantenimiento de Equipos', ra: 'RA3', ce: ['CE3.1', 'CE3.3'], bloqueado: false },
        { id: 'esp-002-1-t2-2', nombre: 'Protocolos y Procesos de Seguridad de Equipos de Cómputo', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'esp-002-1-t2-3', nombre: 'Limpieza Interna y Externa de Componentes', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-002-1-t2-4', nombre: 'Limpieza y Cambio de Pasta Térmica', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-002-1-t2-5', nombre: 'Gestión de Cables (Cable Management)', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-002-1-t2-6', nombre: 'Diagnóstico Inicial de Equipos', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'esp-002-1-t2-7', nombre: 'Mantenimiento Preventivo de la Fuente de Poder', ra: 'RA3', ce: ['CE3.2', 'CE3.3'], bloqueado: false },
        { id: 'esp-002-1-t2-8', nombre: 'Mantenimiento Preventivo de HDD, SSD y Memorias RAM', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'esp-002-1-t2-9', nombre: 'Elaboración del Informe Técnico de Mantenimiento', ra: 'RA5', ce: ['CE5.1', 'CE5.2', 'CE5.3', 'CE5.4'], bloqueado: false },
        { id: 'esp-002-1-t2-10', nombre: 'Pruebas de Estrés y Validación Post-Mantenimiento', ra: 'RA4', ce: ['CE4.4'], bloqueado: false },
        // Trimestre 3
        { id: 'esp-002-1-t3-1', nombre: 'Metodología de Diagnóstico Correctivo: De Síntoma a Causa Raíz', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'esp-002-1-t3-2', nombre: 'Uso Avanzado del Multímetro en Computadoras', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'esp-002-1-t3-3', nombre: 'Diagnóstico y Reemplazo de la Fuente de Poder (PSU)', ra: 'RA4', ce: ['CE4.2'], bloqueado: false },
        { id: 'esp-002-1-t3-4', nombre: 'Diagnóstico de Fallos en Placa Madre y Solución de Problemas', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'esp-002-1-t3-5', nombre: 'Reemplazo de CPU y Sistema de Refrigeración', ra: 'RA4', ce: ['CE4.2', 'CE4.3'], bloqueado: false },
        { id: 'esp-002-1-t3-6', nombre: 'Reemplazo de Memoria RAM y Unidades de Almacenamiento', ra: 'RA4', ce: ['CE4.2'], bloqueado: false },
        { id: 'esp-002-1-t3-7', nombre: 'Reemplazo de Placas de Expansión (GPU, Red, Sonido)', ra: 'RA4', ce: ['CE4.2'], bloqueado: false },
        { id: 'esp-002-1-t3-8', nombre: 'Mantenimiento de Laptops: Pantalla, Teclado y Batería', ra: 'RA4', ce: ['CE4.2', 'CE4.3'], bloqueado: false },
        { id: 'esp-002-1-t3-9', nombre: 'Mantenimiento Preventivo Básico de Software', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-002-1-t3-10', nombre: 'Ética Profesional en el Mantenimiento de Equipos', ra: 'RA5', ce: ['CE5.4'], bloqueado: false }
    ],

    // REDES Y CONECTIVIDAD - 1ero BTI (30 temas)
    'redes-1ero': [
        // Trimestre 1
        { id: 'esp-003-1-t1-1', nombre: 'Introducción a las Redes de Computadoras', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-003-1-t1-2', nombre: 'Sistemas Numéricos: Binario, Decimal y Hexadecimal', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        { id: 'esp-003-1-t1-3', nombre: 'La Tabla ASCII y la Representación de Datos', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-003-1-t1-4', nombre: 'Estructura de una Computadora en Red', ra: 'RA1', ce: ['CE1.1', 'CE1.3'], bloqueado: false },
        { id: 'esp-003-1-t1-5', nombre: 'Clases de Direcciones IP y sus Rangos', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-003-1-t1-6', nombre: 'Máscaras de Subred por Defecto y su Función Lógica', ra: 'RA1', ce: ['CE1.3'], bloqueado: false },
        { id: 'esp-003-1-t1-7', nombre: 'Tipos de Redes: LAN, MAN, WAN', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-003-1-t1-8', nombre: 'Medios de Transmisión: Cableado Estructurado', ra: 'RA1', ce: ['CE1.3'], bloqueado: false },
        { id: 'esp-003-1-t1-9', nombre: 'Dispositivos de Red: Switch, Router, Access Point', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        { id: 'esp-003-1-t1-10', nombre: 'Normas TIA/EIA 568A y 568B', ra: 'RA1', ce: ['CE1.3'], bloqueado: false },
        // Trimestre 2
        { id: 'esp-003-1-t2-1', nombre: 'El Modelo OSI y la Suite TCP/IP', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'esp-003-1-t2-2', nombre: 'Dispositivos de Red: Switch, Router y Punto de Acceso', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'esp-003-1-t2-3', nombre: 'Direccionamiento IP: Red, Host y Broadcast', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-003-1-t2-4', nombre: 'La Puerta de Enlace Predeterminada (Default Gateway)', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-003-1-t2-5', nombre: 'Direcciones IP Privadas (RFC 1918)', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-003-1-t2-6', nombre: 'Subnetting: ¿Por qué dividir una red?', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-003-1-t2-7', nombre: 'Introducción a las Máscaras de Subred', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-003-1-t2-8', nombre: 'Práctica Guiada: Identificación y Clasificación de Direcciones IP', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: false },
        { id: 'esp-003-1-t2-9', nombre: 'Herramientas de Diagnóstico: ping, tracert, ipconfig', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-003-1-t2-10', nombre: 'Registro Técnico de Incidencias de Red', ra: 'RA1', ce: ['CE1.4'], bloqueado: false },
        // Trimestre 3
        { id: 'esp-003-1-t3-1', nombre: 'El Protocolo DHCP: Funcionamiento (Proceso DORA)', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-1-t3-2', nombre: 'El Protocolo DNS: Resolución de Nombres', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-1-t3-3', nombre: 'NAT (Network Address Translation)', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-1-t3-4', nombre: 'Capa de Transporte: TCP y UDP', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'esp-003-1-t3-5', nombre: 'VLANs en un Switch', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'esp-003-1-t3-6', nombre: 'Introducción al Enrutamiento Inter-VLAN', ra: 'RA3', ce: ['CE3.2'], bloqueado: true },
        { id: 'esp-003-1-t3-7', nombre: 'Trunking 802.1Q', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'esp-003-1-t3-8', nombre: 'Práctica Guiada: Configuración Manual de IPv4', ra: 'RA3', ce: ['CE3.2', 'CE3.3'], bloqueado: false },
        { id: 'esp-003-1-t3-9', nombre: 'Diagnóstico y Resolución de Problemas de Conectividad', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-003-1-t3-10', nombre: 'Reportes Técnicos de Fallas de Conectividad', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3', 'CE4.4'], bloqueado: false }
    ],

    // SOPORTE TÉCNICO INFORMÁTICO - 1ero BTI (30 temas)
    'soporte-tecnico-1ero': [
        // Trimestre 1
        { id: 'esp-004-1-t1-1', nombre: 'Fundamentos del Soporte Técnico y la Mesa de Ayuda (Help Desk)', ra: 'RA1', ce: ['CE1.1', 'CE1.2', 'CE1.3'], bloqueado: true },
        { id: 'esp-004-1-t1-2', nombre: 'Clasificación y Priorización de Incidencias', ra: 'RA1', ce: ['CE1.1', 'CE1.3'], bloqueado: true },
        { id: 'esp-004-1-t1-3', nombre: 'Gestión de Tickets y Herramientas de Registro', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-004-1-t1-4', nombre: 'Habilidades Blandas y Comunicación con el Usuario', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'esp-004-1-t1-5', nombre: 'Herramientas Básicas de Diagnóstico en Sistemas Operativos', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-004-1-t1-6', nombre: 'Protocolos de Atención Presencial y Seguridad de la Información', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: false },
        { id: 'esp-004-1-t1-7', nombre: 'Introducción al Soporte Remoto y Escritorio Remoto', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-004-1-t1-8', nombre: 'Resolución de Incidencias Básicas de Hardware', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-004-1-t1-9', nombre: 'Resolución de Incidencias Básicas de Software', ra: 'RA2', ce: ['CE2.2', 'CE2.4'], bloqueado: false },
        { id: 'esp-004-1-t1-10', nombre: 'Validación, Cierre de Tickets y Satisfacción del Usuario', ra: 'RA3', ce: ['CE3.1', 'CE3.2', 'CE3.3'], bloqueado: false },
        // Trimestre 2
        { id: 'esp-004-1-t2-1', nombre: 'Gestión Avanzada de Incidencias y Sistemas de Tickets (ITSM)', ra: 'RA1', ce: ['CE1.1', 'CE1.2', 'CE1.3'], bloqueado: false },
        { id: 'esp-004-1-t2-2', nombre: 'Herramientas de Soporte Remoto Profesional', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-004-1-t2-3', nombre: 'Soporte Técnico a Sistemas Operativos Windows', ra: 'RA2', ce: ['CE2.2', 'CE2.4'], bloqueado: false },
        { id: 'esp-004-1-t2-4', nombre: 'Soporte Técnico a Sistemas Operativos Linux Básico', ra: 'RA2', ce: ['CE2.2', 'CE2.4'], bloqueado: false },
        { id: 'esp-004-1-t2-5', nombre: 'Gestión de Usuarios y Permisos en Windows', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-004-1-t2-6', nombre: 'Soporte a Aplicaciones de Oficina y Productividad', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-004-1-t2-7', nombre: 'Mantenimiento Preventivo de Software y Optimización', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'esp-004-1-t2-8', nombre: 'Diagnóstico y Resolución de Problemas de Red Básica', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: false },
        { id: 'esp-004-1-t2-9', nombre: 'Soporte a Periféricos y Dispositivos de Entrada/Salida', ra: 'RA2', ce: ['CE2.2', 'CE2.4'], bloqueado: false },
        { id: 'esp-004-1-t2-10', nombre: 'Proyecto Integrador: Centro de Soporte Técnico Simulado', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3'], bloqueado: false },
        // Trimestre 3
        { id: 'esp-004-1-t3-1', nombre: 'Metodologías Avanzadas de Troubleshooting y Diagnóstico', ra: 'RA2', ce: ['CE2.2', 'CE2.3'], bloqueado: false },
        { id: 'esp-004-1-t3-2', nombre: 'Diagnóstico y Reparación de Hardware a Nivel Componente', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-004-1-t3-3', nombre: 'Despliegue de Software e Imágenes de Sistema', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-004-1-t3-4', nombre: 'Soporte Avanzado a Impresoras y Escáneres de Red', ra: 'RA2', ce: ['CE2.2', 'CE2.4'], bloqueado: false },
        { id: 'esp-004-1-t3-5', nombre: 'Protección Eléctrica y Puesta a Tierra en Entornos TI', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-004-1-t3-6', nombre: 'Diagnóstico Avanzado de Conectividad de Red', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: false },
        { id: 'esp-004-1-t3-7', nombre: 'Mantenimiento Preventivo Integral de Hardware', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'esp-004-1-t3-8', nombre: 'Gestión de Residuos de Aparatos Eléctricos y Electrónicos (RAEE)', ra: 'RA4', ce: ['CE4.3'], bloqueado: false },
        { id: 'esp-004-1-t3-9', nombre: 'Documentación Técnica Avanzada y Bases de Conocimiento', ra: 'RA4', ce: ['CE4.3'], bloqueado: false },
        { id: 'esp-004-1-t3-10', nombre: 'Proyecto Integrador: Mantenimiento y Soporte de un Laboratorio Informático', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3'], bloqueado: true }
    ],

    // FUNDAMENTOS DE ELECTRICIDAD Y ELECTRÓNICA - 1ero BTI (30 temas)
    'electricidad-1ero': [
        // Trimestre 1
        { id: 'esp-005-1-t1-1', nombre: 'Introducción a la Electricidad: El Átomo y los Electrones', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: true },
        { id: 'esp-005-1-t1-2', nombre: 'Magnitudes Eléctricas: Voltaje, Corriente y Resistencia', ra: 'RA1', ce: ['CE1.1'], bloqueado: true },
        { id: 'esp-005-1-t1-3', nombre: 'La Ley de Ohm: La Fórmula Sagrada de la Electrónica', ra: 'RA1', ce: ['CE1.1', 'CE1.3'], bloqueado: false },
        { id: 'esp-005-1-t1-4', nombre: 'Seguridad Eléctrica: Protegiendo tu Vida y la de Otros', ra: 'RA2', ce: ['CE2.1', 'CE2.2', 'CE2.3'], bloqueado: false },
        { id: 'esp-005-1-t1-5', nombre: 'Herramientas Básicas del Taller de Electrónica', ra: 'RA2', ce: ['CE2.2'], bloqueado: true },
        { id: 'esp-005-1-t1-6', nombre: 'Circuitos Eléctricos Básicos: Conceptos y Componentes', ra: 'RA1', ce: ['CE1.2', 'CE1.3'], bloqueado: true },
        { id: 'esp-005-1-t1-7', nombre: 'El Multímetro: Uso y Mediciones Prácticas', ra: 'RA2', ce: ['CE2.2', 'CE2.3'], bloqueado: true },
        { id: 'esp-005-1-t1-8', nombre: 'Código de Colores de Resistencias', ra: 'RA1', ce: ['CE1.1'], bloqueado: true },
        { id: 'esp-005-1-t1-9', nombre: 'Pilas, Baterías y Fuentes de Energía', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-005-1-t1-10', nombre: 'Práctica Integradora: Mi Primer Circuito', ra: 'RA1', ce: ['CE1.3'], bloqueado: false },
        // Trimestre 2
        { id: 'esp-005-1-t2-1', nombre: 'Circuitos en Serie: Análisis y Características', ra: 'RA1', ce: ['CE1.2', 'CE1.3'], bloqueado: true },
        { id: 'esp-005-1-t2-2', nombre: 'Circuitos en Paralelo: Análisis y Características', ra: 'RA1', ce: ['CE1.2', 'CE1.3'], bloqueado: false },
        { id: 'esp-005-1-t2-3', nombre: 'Circuitos Mixtos: Simplificación y Análisis', ra: 'RA1', ce: ['CE1.2', 'CE1.3'], bloqueado: false },
        { id: 'esp-005-1-t2-4', nombre: 'Leyes de Kirchhoff: Análisis de Nodos y Mallas', ra: 'RA1', ce: ['CE1.3'], bloqueado: true },
        { id: 'esp-005-1-t2-5', nombre: 'Potencia y Energía Eléctrica: Cálculo y Aplicaciones', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        { id: 'esp-005-1-t2-6', nombre: 'Divisores de Voltaje y Corriente: Reglas Prácticas', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-005-1-t2-7', nombre: 'Capacitores: Fundamentos y Comportamiento', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'esp-005-1-t2-8', nombre: 'Inductores: Fundamentos y Comportamiento', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-005-1-t2-9', nombre: 'Corriente Alterna (CA) vs Corriente Directa (CD): Fundamentos', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-005-1-t2-10', nombre: 'Práctica Integradora: Análisis y Medición de Circuitos', ra: 'RA2', ce: ['CE2.2', 'CE2.3'], bloqueado: false },
        // Trimestre 3
        { id: 'esp-005-1-t3-1', nombre: 'Introducción a los Microcontroladores', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'esp-005-1-t3-2', nombre: 'La Plataforma Arduino: Hardware y Ecosistema', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-005-1-t3-3', nombre: 'Programación Básica en Arduino (C/C++)', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-005-1-t3-4', nombre: 'Entradas y Salidas Digitales', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-005-1-t3-5', nombre: 'Entradas Analógicas y PWM', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-005-1-t3-6', nombre: 'Comunicación Serial (UART)', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-005-1-t3-7', nombre: 'Pantallas LCD y OLED con Arduino', ra: 'RA2', ce: ['CE2.2'], bloqueado: true },
        { id: 'esp-005-1-t3-8', nombre: 'Sensores y Actuadores', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-005-1-t3-9', nombre: 'Introducción al Internet de las Cosas (IoT)', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-005-1-t3-10', nombre: 'Proyecto Final: Estación Meteorológica IoT', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3'], bloqueado: true }
    ],

    // ========================================================
    // 2DO BTI - MÓDULOS
    // ========================================================

    // FUNDAMENTOS DE LAS TIC - 2do BTI (30 temas)
    'fundamentos-tic-2do': [
        // Trimestre 1
        { id: 'gen-001-2-t1-1', nombre: 'Arquitectura de Computadoras Avanzada', ra: 'RA2', ce: ['CE2.1', 'CE2.3'], bloqueado: false },
        { id: 'gen-001-2-t1-2', nombre: 'Sistemas de Numeración y Representación de Datos', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'gen-001-2-t1-3', nombre: 'Sistemas Operativos Avanzados: Administración', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'gen-001-2-t1-4', nombre: 'Gestión de Archivos y Permisos', ra: 'RA3', ce: ['CE3.1', 'CE3.4'], bloqueado: false },
        { id: 'gen-001-2-t1-5', nombre: 'Redes de Computadoras: Fundamentos', ra: 'RA5', ce: ['CE5.1', 'CE5.2'], bloqueado: false },
        { id: 'gen-001-2-t1-6', nombre: 'Protocolos de Red: TCP/IP en Profundidad', ra: 'RA5', ce: ['CE5.4'], bloqueado: false },
        { id: 'gen-001-2-t1-7', nombre: 'Servicios de Red: DNS, DHCP, HTTP', ra: 'RA5', ce: ['CE5.3', 'CE5.4'], bloqueado: false },
        { id: 'gen-001-2-t1-8', nombre: 'Seguridad en Redes: Firewall y Antivirus', ra: 'RA6', ce: ['CE6.3'], bloqueado: false },
        { id: 'gen-001-2-t1-9', nombre: 'Virtualización: Conceptos y Herramientas', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'gen-001-2-t1-10', nombre: 'Cloud Computing: Introducción', ra: 'RA6', ce: ['CE6.4'], bloqueado: false },
        // Trimestre 2
        { id: 'gen-001-2-t2-1', nombre: 'Bases de Datos: Conceptos Fundamentales', ra: 'RA6', ce: ['CE6.1', 'CE6.2'], bloqueado: false },
        { id: 'gen-001-2-t2-2', nombre: 'Modelo Relacional y SQL Básico', ra: 'RA6', ce: ['CE6.2'], bloqueado: false },
        { id: 'gen-001-2-t2-3', nombre: 'Programación: Introducción a Python', ra: 'RA3', ce: ['CE3.4'], bloqueado: false },
        { id: 'gen-001-2-t2-4', nombre: 'Estructuras de Control en Programación', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'gen-001-2-t2-5', nombre: 'Funciones y Módulos', ra: 'RA3', ce: ['CE3.4', 'CE3.5'], bloqueado: false },
        { id: 'gen-001-2-t2-6', nombre: 'Estructuras de Datos: Listas y Diccionarios', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'gen-001-2-t2-7', nombre: 'Desarrollo Web: HTML y CSS', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'gen-001-2-t2-8', nombre: 'JavaScript: Introducción', ra: 'RA4', ce: ['CE4.3'], bloqueado: false },
        { id: 'gen-001-2-t2-9', nombre: 'Git y Control de Versiones', ra: 'RA5', ce: ['CE5.3', 'CE5.4'], bloqueado: false },
        { id: 'gen-001-2-t2-10', nombre: 'Proyecto: Aplicación Web Básica', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: false },
        // Trimestre 3
        { id: 'gen-001-2-t3-1', nombre: 'Inteligencia Artificial: Conceptos Básicos', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'gen-001-2-t3-2', nombre: 'Machine Learning: Introducción', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'gen-001-2-t3-3', nombre: 'Big Data: Conceptos y Herramientas', ra: 'RA6', ce: ['CE6.1'], bloqueado: true },
        { id: 'gen-001-2-t3-4', nombre: 'Internet de las Cosas (IoT)', ra: 'RA5', ce: ['CE5.1'], bloqueado: false },
        { id: 'gen-001-2-t3-5', nombre: 'Ciberseguridad Avanzada', ra: 'RA6', ce: ['CE6.3', 'CE6.4'], bloqueado: false },
        { id: 'gen-001-2-t3-6', nombre: 'Ética en la Tecnología', ra: 'RA1', ce: ['CE1.4'], bloqueado: false },
        { id: 'gen-001-2-t3-7', nombre: 'Legislación Digital en Ecuador', ra: 'RA6', ce: ['CE6.3'], bloqueado: true },
        { id: 'gen-001-2-t3-8', nombre: 'Transformación Digital Empresarial', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'gen-001-2-t3-9', nombre: 'Emprendimiento Tecnológico', ra: 'RA5', ce: ['CE5.4'], bloqueado: true },
        { id: 'gen-001-2-t3-10', nombre: 'Proyecto Final de Integración', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: true }
    ],

    // PENSAMIENTO COMPUTACIONAL - 2do BTI (30 temas)
    'pensamiento-computacional-2do': [
        // Trimestre 1
        { id: 'gen-002-2-t1-1', nombre: 'Introducción a las Bases de Datos Relacionales', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'gen-002-2-t1-2', nombre: 'Lenguaje SQL I: Consultas Básicas', ra: 'RA3', ce: ['CE3.4'], bloqueado: false },
        { id: 'gen-002-2-t1-3', nombre: 'Lenguaje SQL II: Funciones de Agregación, Joins y Subconsultas', ra: 'RA3', ce: ['CE3.3', 'CE3.4'], bloqueado: false },
        { id: 'gen-002-2-t1-4', nombre: 'Diseño de Bases de Datos: Modelo Entidad-Relación', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'gen-002-2-t1-5', nombre: 'Normalización de Bases de Datos', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'gen-002-2-t1-6', nombre: 'Programación en Python: Repaso y Profundización', ra: 'RA3', ce: ['CE3.1', 'CE3.4'], bloqueado: false },
        { id: 'gen-002-2-t1-7', nombre: 'Funciones y Módulos en Python', ra: 'RA3', ce: ['CE3.4', 'CE3.5'], bloqueado: false },
        { id: 'gen-002-2-t1-8', nombre: 'Manejo de Excepciones y Clases en Python', ra: 'RA3', ce: ['CE3.2', 'CE3.4'], bloqueado: false },
        { id: 'gen-002-2-t1-9', nombre: 'Estructuras de Datos en Python: Diccionarios, Tuplas y Conjuntos', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'gen-002-2-t1-10', nombre: 'Conexión de Python con Bases de Datos (SQLite)', ra: 'RA3', ce: ['CE3.3', 'CE3.4'], bloqueado: false },
        // Trimestre 2
        { id: 'gen-002-2-t2-1', nombre: 'Introducción al Desarrollo Web con HTML5 Semántico y CSS3', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'gen-002-2-t2-2', nombre: 'JavaScript Intermedio: Funciones, DOM y Eventos', ra: 'RA4', ce: ['CE4.3'], bloqueado: false },
        { id: 'gen-002-2-t2-3', nombre: 'Proyecto Intermedio: Página Web Dinámica con JS y CSS', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3', 'CE4.4'], bloqueado: false },
        { id: 'gen-002-2-t2-4', nombre: 'Frameworks CSS: Bootstrap y Tailwind', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'gen-002-2-t2-5', nombre: 'JavaScript Avanzado: Async/Await y Fetch API', ra: 'RA4', ce: ['CE4.3'], bloqueado: false },
        { id: 'gen-002-2-t2-6', nombre: 'Introducción a React: Componentes y Props', ra: 'RA4', ce: ['CE4.1'], bloqueado: true },
        { id: 'gen-002-2-t2-7', nombre: 'React: Estado y Ciclo de Vida', ra: 'RA4', ce: ['CE4.2', 'CE4.3'], bloqueado: true },
        { id: 'gen-002-2-t2-8', nombre: 'APIs REST: Conceptos y Consumo', ra: 'RA4', ce: ['CE4.3'], bloqueado: false },
        { id: 'gen-002-2-t2-9', nombre: 'Node.js: Introducción al Backend', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'gen-002-2-t2-10', nombre: 'Proyecto: Aplicación Web Full-Stack Básica', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: true },
        // Trimestre 3
        { id: 'gen-002-2-t3-1', nombre: 'Introducción al Desarrollo de Aplicaciones Móviles', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'gen-002-2-t3-2', nombre: 'Flutter o React Native: Fundamentos', ra: 'RA4', ce: ['CE4.2'], bloqueado: true },
        { id: 'gen-002-2-t3-3', nombre: 'Diseño de Interfaces Móviles (UI/UX)', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'gen-002-2-t3-4', nombre: 'Almacenamiento Local en Móviles', ra: 'RA3', ce: ['CE3.3'], bloqueado: true },
        { id: 'gen-002-2-t3-5', nombre: 'Consumo de APIs en Aplicaciones Móviles', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        { id: 'gen-002-2-t3-6', nombre: 'Publicación de Apps: Google Play y App Store', ra: 'RA5', ce: ['CE5.4'], bloqueado: true },
        { id: 'gen-002-2-t3-7', nombre: 'Inteligencia Artificial Aplicada', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'gen-002-2-t3-8', nombre: 'Machine Learning con Python', ra: 'RA3', ce: ['CE3.2', 'CE3.4'], bloqueado: true },
        { id: 'gen-002-2-t3-9', nombre: 'Proyecto Final: App Móvil con IA', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: true },
        { id: 'gen-002-2-t3-10', nombre: 'Ética en el Desarrollo de Software Avanzado', ra: 'RA5', ce: ['CE5.4'], bloqueado: false }
    ],

    // ÉTICA, LEGISLACIÓN Y CIUDADANÍA DIGITAL - 2do BTI (30 temas)
    'etica-digital-2do': [
        // Trimestre 1
        { id: 'gen-003-2-t1-1', nombre: 'Ética Profesional en el Ámbito Tecnológico', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'gen-003-2-t1-2', nombre: 'Dilemas Éticos en la Inteligencia Artificial', ra: 'RA1', ce: ['CE1.1', 'CE1.4'], bloqueado: false },
        { id: 'gen-003-2-t1-3', nombre: 'Privacidad de Datos en la Era Digital', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'gen-003-2-t1-4', nombre: 'Legislación de Protección de Datos en Ecuador', ra: 'RA3', ce: ['CE3.3', 'CE3.4'], bloqueado: false },
        { id: 'gen-003-2-t1-5', nombre: 'Delitos Cibernéticos Avanzados', ra: 'RA2', ce: ['CE2.2', 'CE2.4'], bloqueado: false },
        { id: 'gen-003-2-t1-6', nombre: 'Ciberseguridad y Ética del Hackeo', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: false },
        { id: 'gen-003-2-t1-7', nombre: 'Propiedad Intelectual en el Software', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'gen-003-2-t1-8', nombre: 'Licencias de Software: GPL, MIT, Apache', ra: 'RA2', ce: ['CE2.1', 'CE2.3'], bloqueado: false },
        { id: 'gen-003-2-t1-9', nombre: 'Open Source vs Software Propietario', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'gen-003-2-t1-10', nombre: 'Ética en el Desarrollo de Algoritmos', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: true },
        // Trimestre 2
        { id: 'gen-003-2-t2-1', nombre: 'Sesgo Algorítmico y Discriminación Digital', ra: 'RA1', ce: ['CE1.2', 'CE1.4'], bloqueado: true },
        { id: 'gen-003-2-t2-2', nombre: 'Vigilancia Masiva y Derechos Humanos', ra: 'RA3', ce: ['CE3.2'], bloqueado: true },
        { id: 'gen-003-2-t2-3', nombre: 'Deepfakes y Desinformación Avanzada', ra: 'RA4', ce: ['CE4.1'], bloqueado: true },
        { id: 'gen-003-2-t2-4', nombre: 'Ética en las Redes Sociales', ra: 'RA4', ce: ['CE4.2', 'CE4.3'], bloqueado: false },
        { id: 'gen-003-2-t2-5', nombre: 'Ciberacoso Laboral y Escolar', ra: 'RA4', ce: ['CE4.2'], bloqueado: false },
        { id: 'gen-003-2-t2-6', nombre: 'Grooming y Sextorsión', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'gen-003-2-t2-7', nombre: 'Adicciones Digitales y Salud Mental', ra: 'RA4', ce: ['CE4.3'], bloqueado: false },
        { id: 'gen-003-2-t2-8', nombre: 'Brecha Digital y Desigualdad Tecnológica', ra: 'RA1', ce: ['CE1.4'], bloqueado: true },
        { id: 'gen-003-2-t2-9', nombre: 'Accesibilidad Digital e Inclusión', ra: 'RA4', ce: ['CE4.3'], bloqueado: false },
        { id: 'gen-003-2-t2-10', nombre: 'Tecnología Asistiva para Personas con Discapacidad', ra: 'RA4', ce: ['CE4.3', 'CE4.4'], bloqueado: true },
        // Trimestre 3
        { id: 'gen-003-2-t3-1', nombre: 'Gobierno Digital y Transparencia', ra: 'RA3', ce: ['CE3.3', 'CE3.4'], bloqueado: true },
        { id: 'gen-003-2-t3-2', nombre: 'Voto Electrónico y Democracia Digital', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'gen-003-2-t3-3', nombre: 'Criptomonedas y Ética Financiera Digital', ra: 'RA2', ce: ['CE2.1'], bloqueado: true },
        { id: 'gen-003-2-t3-4', nombre: 'Blockchain más allá de las Criptomonedas', ra: 'RA2', ce: ['CE2.1'], bloqueado: true },
        { id: 'gen-003-2-t3-5', nombre: 'Metaverso: Desafíos Éticos y Legales', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: true },
        { id: 'gen-003-2-t3-6', nombre: 'Realidad Virtual y Aumentada: Implicaciones', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'gen-003-2-t3-7', nombre: 'Ética en la Automatización y el Trabajo', ra: 'RA1', ce: ['CE1.4'], bloqueado: true },
        { id: 'gen-003-2-t3-8', nombre: 'Impacto Ambiental de la Tecnología', ra: 'RA1', ce: ['CE1.2', 'CE1.4'], bloqueado: true },
        { id: 'gen-003-2-t3-9', nombre: 'Tecnología Sostenible y Green IT', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'gen-003-2-t3-10', nombre: 'Futuro de la Ética Digital', ra: 'RA4', ce: ['CE4.4'], bloqueado: true }
    ],

    // SISTEMAS OPERATIVOS Y APLICACIONES - 2do BTI (30 temas)
    'sistemas-operativos-2do': [
        // Trimestre 1
        { id: 'esp-001-2-t1-1', nombre: 'Administración Avanzada de Windows', ra: 'RA2', ce: ['CE2.1', 'CE2.4'], bloqueado: false },
        { id: 'esp-001-2-t1-2', nombre: 'Active Directory y Gestión de Dominios', ra: 'RA2', ce: ['CE2.2', 'CE2.3'], bloqueado: false },
        { id: 'esp-001-2-t1-3', nombre: 'Políticas de Grupo (GPO)', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-001-2-t1-4', nombre: 'Administración de Usuarios y Perfiles', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-001-2-t1-5', nombre: 'Servicios de Red en Windows', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: false },
        { id: 'esp-001-2-t1-6', nombre: 'Linux: Administración de Servidores', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-001-2-t1-7', nombre: 'Servidores Web: Apache y Nginx', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: false },
        { id: 'esp-001-2-t1-8', nombre: 'Servidores de Archivos y FTP', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-001-2-t1-9', nombre: 'Virtualización Avanzada: VMware y VirtualBox', ra: 'RA2', ce: ['CE2.1', 'CE2.3'], bloqueado: false },
        { id: 'esp-001-2-t1-10', nombre: 'Contenedores: Introducción a Docker', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        // Trimestre 2
        { id: 'esp-001-2-t2-1', nombre: 'Docker: Contenedores y Docker Compose', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-001-2-t2-2', nombre: 'Kubernetes: Orquestación de Contenedores', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-001-2-t2-3', nombre: 'Cloud Computing: AWS, Azure y Google Cloud', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: true },
        { id: 'esp-001-2-t2-4', nombre: 'Infraestructura como Código (IaC): Ansible y Terraform', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-001-2-t2-5', nombre: 'Automatización de Tareas: Scripting Avanzado', ra: 'RA3', ce: ['CE3.3'], bloqueado: true },
        { id: 'esp-001-2-t2-6', nombre: 'Monitoreo de Sistemas: Nagios, Zabbix, Prometheus', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'esp-001-2-t2-7', nombre: 'Backup y Recuperación ante Desastres', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'esp-001-2-t2-8', nombre: 'Alta Disponibilidad (HA) y Balanceo de Carga', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-001-2-t2-9', nombre: 'Seguridad en Servidores: Hardening', ra: 'RA3', ce: ['CE3.3'], bloqueado: true },
        { id: 'esp-001-2-t2-10', nombre: 'Firewalls y Sistemas de Detección de Intrusos', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        // Trimestre 3
        { id: 'esp-001-2-t3-1', nombre: 'Ciberseguridad Ofensiva y Defensiva', ra: 'RA3', ce: ['CE3.3', 'CE3.4'], bloqueado: true },
        { id: 'esp-001-2-t3-2', nombre: 'Pentesting y Hacking Ético', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'esp-001-2-t3-3', nombre: 'Análisis de Vulnerabilidades', ra: 'RA3', ce: ['CE3.3'], bloqueado: true },
        { id: 'esp-001-2-t3-4', nombre: 'Gestión de Incidentes de Seguridad', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'esp-001-2-t3-5', nombre: 'Criptografía Aplicada', ra: 'RA3', ce: ['CE3.3'], bloqueado: true },
        { id: 'esp-001-2-t3-6', nombre: 'Certificados Digitales y PKI', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'esp-001-2-t3-7', nombre: 'VPN y Redes Privadas', ra: 'RA3', ce: ['CE3.3'], bloqueado: true },
        { id: 'esp-001-2-t3-8', nombre: 'Auditoría de Sistemas', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'esp-001-2-t3-9', nombre: 'Cumplimiento Normativo: ISO 27001', ra: 'RA3', ce: ['CE3.3'], bloqueado: true },
        { id: 'esp-001-2-t3-10', nombre: 'Proyecto Final: Infraestructura TI Completa', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: true }
    ],

    // MANTENIMIENTO PREVENTIVO Y CORRECTIVO - 2do BTI (30 temas)
    'mantenimiento-2do': [
        // Trimestre 1
        { id: 'esp-002-2-t1-1', nombre: 'Diagnóstico Avanzado de Hardware', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'esp-002-2-t1-2', nombre: 'Herramientas de Diagnóstico Profesional', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'esp-002-2-t1-3', nombre: 'Análisis de Fallas en Fuentes de Poder', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'esp-002-2-t1-4', nombre: 'Diagnóstico de Placas Madre', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'esp-002-2-t1-5', nombre: 'Sistemas de Refrigeración: Líquida y por Aire', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'esp-002-2-t1-6', nombre: 'Mantenimiento de Servidores', ra: 'RA3', ce: ['CE3.2', 'CE3.3'], bloqueado: false },
        { id: 'esp-002-2-t1-7', nombre: 'RAID y Sistemas de Almacenamiento', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-002-2-t1-8', nombre: 'Recuperación de Datos', ra: 'RA4', ce: ['CE4.2', 'CE4.3'], bloqueado: false },
        { id: 'esp-002-2-t1-9', nombre: 'Mantenimiento de Impresoras y Escáneres', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-002-2-t1-10', nombre: 'Mantenimiento de Equipos de Red', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        // Trimestre 2
        { id: 'esp-002-2-t2-1', nombre: 'Seguridad y Salud Ocupacional en el Mantenimiento', ra: 'RA3', ce: ['CE3.1', 'CE3.3'], bloqueado: false },
        { id: 'esp-002-2-t2-2', nombre: 'Protocolos y Procesos de Seguridad de Equipos', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'esp-002-2-t2-3', nombre: 'Limpieza Interna y Externa de Componentes', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-002-2-t2-4', nombre: 'Limpieza y Cambio de Pasta Térmica', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-002-2-t2-5', nombre: 'Gestión de Cables (Cable Management)', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-002-2-t2-6', nombre: 'Diagnóstico Inicial de Equipos', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'esp-002-2-t2-7', nombre: 'Mantenimiento Preventivo de la Fuente de Poder', ra: 'RA3', ce: ['CE3.2', 'CE3.3'], bloqueado: false },
        { id: 'esp-002-2-t2-8', nombre: 'Mantenimiento Preventivo de HDD, SSD y RAM', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'esp-002-2-t2-9', nombre: 'Elaboración del Informe Técnico de Mantenimiento', ra: 'RA5', ce: ['CE5.1', 'CE5.2', 'CE5.3', 'CE5.4'], bloqueado: false },
        { id: 'esp-002-2-t2-10', nombre: 'Pruebas de Estrés y Validación Post-Mantenimiento', ra: 'RA4', ce: ['CE4.4'], bloqueado: false },
        // Trimestre 3
        { id: 'esp-002-2-t3-1', nombre: 'Metodología de Diagnóstico Correctivo Avanzado', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'esp-002-2-t3-2', nombre: 'Uso Avanzado del Multímetro en Computadoras', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'esp-002-2-t3-3', nombre: 'Diagnóstico y Reemplazo de la Fuente de Poder (PSU)', ra: 'RA4', ce: ['CE4.2'], bloqueado: false },
        { id: 'esp-002-2-t3-4', nombre: 'Diagnóstico de Fallos en Placa Madre', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'esp-002-2-t3-5', nombre: 'Reemplazo de CPU y Sistema de Refrigeración', ra: 'RA4', ce: ['CE4.2', 'CE4.3'], bloqueado: false },
        { id: 'esp-002-2-t3-6', nombre: 'Reemplazo de Memoria RAM y Unidades de Almacenamiento', ra: 'RA4', ce: ['CE4.2'], bloqueado: false },
        { id: 'esp-002-2-t3-7', nombre: 'Reemplazo de Placas de Expansión (GPU, Red, Sonido)', ra: 'RA4', ce: ['CE4.2'], bloqueado: false },
        { id: 'esp-002-2-t3-8', nombre: 'Mantenimiento de Laptops: Pantalla, Teclado y Batería', ra: 'RA4', ce: ['CE4.2', 'CE4.3'], bloqueado: false },
        { id: 'esp-002-2-t3-9', nombre: 'Mantenimiento Preventivo Básico de Software', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-002-2-t3-10', nombre: 'Ética Profesional en el Mantenimiento de Equipos', ra: 'RA5', ce: ['CE5.4'], bloqueado: false }
    ],

    // REDES Y CONECTIVIDAD - 2do BTI (30 temas)
    'redes-2do': [
        // Trimestre 1
        { id: 'esp-003-2-t1-1', nombre: 'Subnetting Avanzado: Cálculo Detallado de Subredes', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-003-2-t1-2', nombre: 'IPv6: Network, Subnet Mask y CIDR', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-003-2-t1-3', nombre: 'Enrutamiento Estático: Conceptos y Configuración', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: false },
        { id: 'esp-003-2-t1-4', nombre: 'Enrutamiento Dinámico: Conceptos y Protocolos (RIP, OSPF)', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-003-2-t1-5', nombre: 'NAT Avanzado: PAT, Static NAT y Port Forwarding', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-003-2-t1-6', nombre: 'Listas de Control de Acceso (ACLs) en Routers Básicas', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-003-2-t1-7', nombre: 'Tecnologías WAN y Conectividad de Larga Distancia', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        { id: 'esp-003-2-t1-8', nombre: 'Redes Privadas Virtuales (VPN) Site-to-Site y Remote Access', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-003-2-t1-9', nombre: 'Monitoreo de Red con SNMP y Herramientas Básicas', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-003-2-t1-10', nombre: 'Introducción a IPv6: El Futuro de las Direcciones IP', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        // Trimestre 2
        { id: 'esp-003-2-t2-1', nombre: 'Análisis de Tráfico de Red con Wireshark', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-003-2-t2-2', nombre: 'Troubleshooting Avanzado de Conectividad', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-003-2-t2-3', nombre: 'VLANs Avanzadas: Voice VLAN y Private VLAN', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'esp-003-2-t2-4', nombre: 'Spanning Tree Protocol (STP)', ra: 'RA3', ce: ['CE3.2'], bloqueado: true },
        { id: 'esp-003-2-t2-5', nombre: 'EtherChannel y Link Aggregation', ra: 'RA3', ce: ['CE3.1'], bloqueado: true },
        { id: 'esp-003-2-t2-6', nombre: 'Routing Inter-VLAN', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-2-t2-7', nombre: 'Protocolo OSPF: Configuración Básica', ra: 'RA3', ce: ['CE3.2'], bloqueado: true },
        { id: 'esp-003-2-t2-8', nombre: 'Seguridad en Switches: Port Security', ra: 'RA3', ce: ['CE3.1'], bloqueado: true },
        { id: 'esp-003-2-t2-9', nombre: 'Wireless: Configuración de Access Points', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-2-t2-10', nombre: 'Seguridad en Redes Inalámbricas: WPA3', ra: 'RA3', ce: ['CE3.1'], bloqueado: true },
        // Trimestre 3
        { id: 'esp-003-2-t3-1', nombre: 'Fundamentos de Enrutamiento Dinámico: Introducción a OSPF', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-2-t3-2', nombre: 'Conmutación Avanzada: VLANs, Trunking y Enrutamiento Inter-VLAN', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'esp-003-2-t3-3', nombre: 'Seguridad Básica en Redes Locales (LAN)', ra: 'RA3', ce: ['CE3.1'], bloqueado: true },
        { id: 'esp-003-2-t3-4', nombre: 'Redes Inalámbricas (WLAN): Configuración y Troubleshooting', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-2-t3-5', nombre: 'Servicios de Red Avanzados: DHCP, DNS y NTP en Infraestructura', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-2-t3-6', nombre: 'Monitoreo y Gestión de Redes: SNMP, NetFlow y Herramientas', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'esp-003-2-t3-7', nombre: 'Redes Definidas por Software (SDN) y Virtualización', ra: 'RA3', ce: ['CE3.2'], bloqueado: true },
        { id: 'esp-003-2-t3-8', nombre: 'Resolución Avanzada de Problemas de Conectividad', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-003-2-t3-9', nombre: 'Documentación y Reportes Técnicos de Red', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3', 'CE4.4'], bloqueado: false },
        { id: 'esp-003-2-t3-10', nombre: 'Proyecto Integrador: Diseño, Implementación y Troubleshooting de Red LAN/WLAN', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3', 'CE4.4'], bloqueado: true }
    ],

    // SOPORTE TÉCNICO INFORMÁTICO - 2do BTI (30 temas)
    'soporte-tecnico-2do': [
        // Trimestre 1
        { id: 'esp-004-2-t1-1', nombre: 'Administración de Usuarios y Perfiles en Sistemas Operativos Empresariales', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-004-2-t1-2', nombre: 'Ayuda Help Desk y Atención al Cliente', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'esp-004-2-t1-3', nombre: 'Protocolos de Soporte Técnico', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: false },
        { id: 'esp-004-2-t1-4', nombre: 'Soporte Avanzado a Periféricos y Dispositivos de Entrada/Salida', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-004-2-t1-5', nombre: 'Simulación de Mesa de Ayuda (Help Desk)', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3'], bloqueado: false },
        { id: 'esp-004-2-t1-6', nombre: 'Gestión de Incidencias con Software Especializado', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-004-2-t1-7', nombre: 'Soporte a Aplicaciones Empresariales', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-004-2-t1-8', nombre: 'Backup y Recuperación de Datos', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-004-2-t1-9', nombre: 'Seguridad Informática para Usuarios Finales', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'esp-004-2-t1-10', nombre: 'Capacitación a Usuarios en Tecnologías', ra: 'RA4', ce: ['CE4.2'], bloqueado: false },
        // Trimestre 2
        { id: 'esp-004-2-t2-1', nombre: 'Gestión Avanzada de Incidencias y Acuerdos de Nivel de Servicio (SLA)', ra: 'RA1', ce: ['CE1.1', 'CE1.3'], bloqueado: false },
        { id: 'esp-004-2-t2-2', nombre: 'Soporte a Dispositivos Móviles y Tablets (BYOD y MDM)', ra: 'RA2', ce: ['CE2.2', 'CE2.4'], bloqueado: false },
        { id: 'esp-004-2-t2-3', nombre: 'Soporte a Aplicaciones de Productividad y Oficina', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-004-2-t2-4', nombre: 'Soporte a Conectividad de Red para Usuarios Finales', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: false },
        { id: 'esp-004-2-t2-5', nombre: 'Técnicas de Escalamiento de Fallos en Impresoras y Periféricos', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-004-2-t2-6', nombre: 'Gestión del Conocimiento de Incidencias y Trabajo con Proveedores', ra: 'RA4', ce: ['CE4.3'], bloqueado: false },
        { id: 'esp-004-2-t2-7', nombre: 'Matrices de Desempeño en la Atención al Usuario', ra: 'RA4', ce: ['CE4.1', 'CE4.3'], bloqueado: false },
        { id: 'esp-004-2-t2-8', nombre: 'Protección de Datos y Privacidad en la Atención al Usuario', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-004-2-t2-9', nombre: 'Proyecto Integrador: Mejora Continua de un Centro de Soporte Técnico', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3'], bloqueado: false },
        { id: 'esp-004-2-t2-10', nombre: 'Métricas y KPIs en Soporte Técnico', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        // Trimestre 3
        { id: 'esp-004-2-t3-1', nombre: 'Gestión de Proyectos de TI Aplicados al Soporte', ra: 'RA5', ce: ['CE5.1', 'CE5.2', 'CE5.3', 'CE5.4'], bloqueado: false },
        { id: 'esp-004-2-t3-2', nombre: 'Liderazgo y Gestión de Equipos de Soporte', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'esp-004-2-t3-3', nombre: 'Continuidad del Negocio (BCP/DRP)', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        { id: 'esp-004-2-t3-4', nombre: 'Soporte a Infraestructura Híbrida y Multinube', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: true },
        { id: 'esp-004-2-t3-5', nombre: 'Ciberseguridad Avanzada para Equipos de Soporte', ra: 'RA2', ce: ['CE2.1'], bloqueado: true },
        { id: 'esp-004-2-t3-6', nombre: 'Optimización de Costos de Soporte', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        { id: 'esp-004-2-t3-7', nombre: 'Soporte con Inteligencia Artificial (AIOps)', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-004-2-t3-8', nombre: 'Automatización del Soporte con Chatbots', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-004-2-t3-9', nombre: 'Innovación y Mejora Continua del Servicio (CSI)', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        { id: 'esp-004-2-t3-10', nombre: 'Proyecto de Grado: Diseño e Implementación de un Centro de Servicios TI Integral', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: true }
    ],

    // FUNDAMENTOS DE ELECTRICIDAD Y ELECTRÓNICA - 2do BTI (30 temas)
    'electricidad-2do': [
        // Trimestre 1
        { id: 'esp-005-2-t1-1', nombre: 'Sistemas de Numeración: Decimal, Binario, Octal y Hexadecimal', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        { id: 'esp-005-2-t1-2', nombre: 'Tablas de Verdad y Puertas Lógicas Básicas', ra: 'RA1', ce: ['CE1.2', 'CE1.3'], bloqueado: false },
        { id: 'esp-005-2-t1-3', nombre: 'Álgebra de Boole y Simplificación de Expresiones Lógicas', ra: 'RA1', ce: ['CE1.3'], bloqueado: false },
        { id: 'esp-005-2-t1-4', nombre: 'Circuitos Combinacionales: Sumadores, Multiplexores y Decodificadores', ra: 'RA1', ce: ['CE1.2', 'CE1.3'], bloqueado: false },
        { id: 'esp-005-2-t1-5', nombre: 'El Flip-Flop: La Célula Básica de Memoria Digital', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-005-2-t1-6', nombre: 'Registros de Desplazamiento y Contadores', ra: 'RA1', ce: ['CE1.3'], bloqueado: false },
        { id: 'esp-005-2-t1-7', nombre: 'Memorias Digitales: RAM, ROM, EPROM y Flash', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-005-2-t1-8', nombre: 'Componentes Pasivos y Activos de Potencia en CA', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-005-2-t1-9', nombre: 'Circuitos con Amplificadores Operacionales (Op-Amp)', ra: 'RA1', ce: ['CE1.3'], bloqueado: false },
        { id: 'esp-005-2-t1-10', nombre: 'Aplicaciones del Op-Amp: Comparadores, Osciladores y Filtros', ra: 'RA1', ce: ['CE1.2', 'CE1.3'], bloqueado: false },
        // Trimestre 2
        { id: 'esp-005-2-t2-1', nombre: 'Introducción a los Microcontroladores', ra: 'RA2', ce: ['CE2.1'], bloqueado: false },
        { id: 'esp-005-2-t2-2', nombre: 'La Plataforma Arduino: Hardware y Ecosistema', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-005-2-t2-3', nombre: 'Programación Básica en Arduino (C/C++)', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-005-2-t2-4', nombre: 'Entradas y Salidas Digitales', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-005-2-t2-5', nombre: 'Entradas Analógicas y PWM', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-005-2-t2-6', nombre: 'Comunicación Serial (UART)', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-005-2-t2-7', nombre: 'Pantallas LCD y OLED con Arduino', ra: 'RA2', ce: ['CE2.2'], bloqueado: true },
        { id: 'esp-005-2-t2-8', nombre: 'Sensores y Actuadores', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-005-2-t2-9', nombre: 'Introducción al Internet de las Cosas (IoT)', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-005-2-t2-10', nombre: 'Proyecto Final: Estación Meteorológica IoT', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3'], bloqueado: true },
        // Trimestre 3
        { id: 'esp-005-2-t3-1', nombre: 'Electrónica de Comunicaciones: Modulación y Demodulación', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'esp-005-2-t3-2', nombre: 'Fuentes Conmutadas (Switching Power Supplies)', ra: 'RA1', ce: ['CE1.1', 'CE1.3'], bloqueado: true },
        { id: 'esp-005-2-t3-3', nombre: 'Convertidores DC-DC', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'esp-005-2-t3-4', nombre: 'Control Avanzado de Señales', ra: 'RA1', ce: ['CE1.3'], bloqueado: true },
        { id: 'esp-005-2-t3-5', nombre: 'Digital Signal Processing (DSP)', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'esp-005-2-t3-6', nombre: 'MOSFETs, IGBTs y Aplicaciones', ra: 'RA1', ce: ['CE1.1'], bloqueado: true },
        { id: 'esp-005-2-t3-7', nombre: 'Automatización Industrial', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: true },
        { id: 'esp-005-2-t3-8', nombre: 'PLCs: Programación y Aplicaciones', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-005-2-t3-9', nombre: 'Robótica Básica', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-005-2-t3-10', nombre: 'Proyecto Final de Electrónica Aplicada', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3'], bloqueado: true }
    ],

    // ========================================================
    // 3RO BTI - MÓDULOS DE ESPECIALIZACIÓN
    // ========================================================

    // SISTEMAS OPERATIVOS Y APLICACIONES - 3ro BTI (30 temas)
    'sistemas-operativos-3ro': [
        // Trimestre 1
        { id: 'esp-001-3-t1-1', nombre: 'Administración Avanzada de Servidores Windows', ra: 'RA2', ce: ['CE2.1', 'CE2.4'], bloqueado: false },
        { id: 'esp-001-3-t1-2', nombre: 'Active Directory: Usuarios, Grupos y Políticas', ra: 'RA2', ce: ['CE2.2', 'CE2.3'], bloqueado: false },
        { id: 'esp-001-3-t1-3', nombre: 'Servicios de Red en Linux', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: false },
        { id: 'esp-001-3-t1-4', nombre: 'Servidores Web: Apache, Nginx y Configuración', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-001-3-t1-5', nombre: 'Servidores de Correo: Postfix y Dovecot', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-001-3-t1-6', nombre: 'Servidores de Archivos: Samba y NFS', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-001-3-t1-7', nombre: 'Virtualización Avanzada: VMware ESXi y Proxmox', ra: 'RA2', ce: ['CE2.1', 'CE2.3'], bloqueado: false },
        { id: 'esp-001-3-t1-8', nombre: 'Contenedores: Docker y Docker Compose', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-001-3-t1-9', nombre: 'Orquestación de Contenedores: Kubernetes', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-001-3-t1-10', nombre: 'Cloud Computing: AWS, Azure y Google Cloud', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: true },
        // Trimestre 2
        { id: 'esp-001-3-t2-1', nombre: 'Infraestructura como Código (IaC): Ansible y Terraform', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-001-3-t2-2', nombre: 'Automatización de Tareas: Scripting Avanzado', ra: 'RA3', ce: ['CE3.3'], bloqueado: true },
        { id: 'esp-001-3-t2-3', nombre: 'Monitoreo de Sistemas: Nagios, Zabbix, Prometheus', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'esp-001-3-t2-4', nombre: 'Backup y Recuperación ante Desastres', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'esp-001-3-t2-5', nombre: 'Alta Disponibilidad (HA) y Balanceo de Carga', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-001-3-t2-6', nombre: 'Seguridad en Servidores: Hardening', ra: 'RA3', ce: ['CE3.3'], bloqueado: true },
        { id: 'esp-001-3-t2-7', nombre: 'Firewalls y Sistemas de Detección de Intrusos', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'esp-001-3-t2-8', nombre: 'Ciberseguridad Ofensiva y Defensiva', ra: 'RA3', ce: ['CE3.3', 'CE3.4'], bloqueado: true },
        { id: 'esp-001-3-t2-9', nombre: 'Pentesting y Hacking Ético', ra: 'RA3', ce: ['CE3.4'], bloqueado: true },
        { id: 'esp-001-3-t2-10', nombre: 'Análisis de Vulnerabilidades', ra: 'RA3', ce: ['CE3.3'], bloqueado: true },
        // Trimestre 3
        { id: 'esp-001-3-t3-1', nombre: 'Scripting Avanzado para SysAdmin: Python y Bash', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-001-3-t3-2', nombre: 'Gestión de Configuración Avanzada con Ansible', ra: 'RA3', ce: ['CE3.4'], bloqueado: false },
        { id: 'esp-001-3-t3-3', nombre: 'Infraestructura como Código (IaC) Avanzada con Terraform', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-001-3-t3-4', nombre: 'Orquestación de Contenedores: Kubernetes en Producción', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-001-3-t3-5', nombre: 'Hardening y Seguridad de Sistemas Operativos', ra: 'RA3', ce: ['CE3.3', 'CE3.4'], bloqueado: false },
        { id: 'esp-001-3-t3-6', nombre: 'Monitoreo y Observabilidad: ELK y Prometheus', ra: 'RA3', ce: ['CE3.4'], bloqueado: false },
        { id: 'esp-001-3-t3-7', nombre: 'Integración y Entrega Continua (CI/CD)', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-001-3-t3-8', nombre: 'Tuning y Optimización de Rendimiento', ra: 'RA3', ce: ['CE3.4'], bloqueado: false },
        { id: 'esp-001-3-t3-9', nombre: 'Forense Digital Básica y Análisis de Incidentes', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-001-3-t3-10', nombre: 'Proyecto Final Integrador: Despliegue de Infraestructura Empresarial', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: false }
    ],

    // MANTENIMIENTO PREVENTIVO Y CORRECTIVO - 3ro BTI (30 temas)
    'mantenimiento-3ro': [
        // Trimestre 1
        { id: 'esp-002-3-t1-1', nombre: 'Diagnóstico Avanzado para Fuentes de Poder', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'esp-002-3-t1-2', nombre: 'Sistemas de Refrigeración Avanzados', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'esp-002-3-t1-3', nombre: 'Mantenimiento de Servidores', ra: 'RA3', ce: ['CE3.2', 'CE3.3'], bloqueado: false },
        { id: 'esp-002-3-t1-4', nombre: 'RAID y Sistemas de Almacenamiento Empresarial', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-002-3-t1-5', nombre: 'Recuperación de Datos Avanzada', ra: 'RA4', ce: ['CE4.2', 'CE4.3'], bloqueado: false },
        { id: 'esp-002-3-t1-6', nombre: 'Mantenimiento de Impresoras Láser y Multifuncionales', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-002-3-t1-7', nombre: 'Mantenimiento de Equipos de Red: Switches y Routers', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'esp-002-3-t1-8', nombre: 'Diagnóstico de Placas Madre a Nivel Componente', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'esp-002-3-t1-9', nombre: 'Soldadura de Componentes SMD', ra: 'RA4', ce: ['CE4.2'], bloqueado: true },
        { id: 'esp-002-3-t1-10', nombre: 'Mantenimiento de Laptops: Desarme Completo', ra: 'RA4', ce: ['CE4.2', 'CE4.3'], bloqueado: false },
        // Trimestre 2
        { id: 'esp-002-3-t2-1', nombre: 'Instalación de Hardware Especializado: RAID, HBA', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-002-3-t2-2', nombre: 'Diagnóstico de Placas Madre a Nivel de Circuitos', ra: 'RA4', ce: ['CE4.1'], bloqueado: false },
        { id: 'esp-002-3-t2-3', nombre: 'Sistemas UPS y Protección Eléctrica', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-002-3-t2-4', nombre: 'Actualización y Migración de Componentes', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-002-3-t2-5', nombre: 'Mantenimiento de Impresoras y Equipos de Impresión Empresarial', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-002-3-t2-6', nombre: 'Certificación de Cableado Estructurado', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'esp-002-3-t2-7', nombre: 'Instalación de Sistemas de Videovigilancia y CCTV', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-002-3-t2-8', nombre: 'Mantenimiento de Servidores y Workstations Empresariales', ra: 'RA3', ce: ['CE3.2', 'CE3.3'], bloqueado: false },
        { id: 'esp-002-3-t2-9', nombre: 'Documentación Técnica Avanzada y Gestión de Activos con CMDB', ra: 'RA5', ce: ['CE5.1', 'CE5.2', 'CE5.3'], bloqueado: false },
        { id: 'esp-002-3-t2-10', nombre: 'Control de Acceso y Seguridad Física', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        // Trimestre 3
        { id: 'esp-002-3-t3-1', nombre: 'Mantenimiento Predictivo con IoT y Sensores Inteligentes', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'esp-002-3-t3-2', nombre: 'Gestión Profesional de Centros de Datos', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-002-3-t3-3', nombre: 'Automatización de Tareas de Mantenimiento con Scripts', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-002-3-t3-4', nombre: 'Seguridad Física y Lógica en Infraestructura TI', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'esp-002-3-t3-5', nombre: 'Tecnologías Emergentes en Mantenimiento TI', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-002-3-t3-6', nombre: 'Proyectos de Mantenimiento en Infraestructura TI', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: false },
        { id: 'esp-002-3-t3-7', nombre: 'Normas Internacionales de Mantenimiento: ISO y ITIL', ra: 'RA3', ce: ['CE3.3'], bloqueado: false },
        { id: 'esp-002-3-t3-8', nombre: 'Cámaras de Estudio y Mejores Prácticas en Mantenimiento', ra: 'RA3', ce: ['CE3.1'], bloqueado: false },
        { id: 'esp-002-3-t3-9', nombre: 'Certificaciones Profesionales en Mantenimiento TI', ra: 'RA5', ce: ['CE5.4'], bloqueado: false },
        { id: 'esp-002-3-t3-10', nombre: 'Proyecto Integrador: Plan de Mantenimiento Empresarial', ra: 'RA5', ce: ['CE5.1', 'CE5.2', 'CE5.3', 'CE5.4'], bloqueado: false }
    ],

    // REDES Y CONECTIVIDAD - 3ro BTI (30 temas)
    'redes-3ro': [
        // Trimestre 1
        { id: 'esp-003-3-t1-1', nombre: 'Subnetting Avanzado: Cálculo Detallado de Subredes', ra: 'RA1', ce: ['CE1.1', 'CE1.2'], bloqueado: false },
        { id: 'esp-003-3-t1-2', nombre: 'IPv6: Network, Subnet Mask y CIDR', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-003-3-t1-3', nombre: 'Enrutamiento Estático: Conceptos y Configuración', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: false },
        { id: 'esp-003-3-t1-4', nombre: 'Enrutamiento Dinámico: Conceptos y Protocolos (RIP, OSPF)', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-003-3-t1-5', nombre: 'NAT Avanzado: PAT, Static NAT y Port Forwarding', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-003-3-t1-6', nombre: 'Listas de Control de Acceso (ACLs) en Routers Básicas', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-003-3-t1-7', nombre: 'Tecnologías WAN y Conectividad de Larga Distancia', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        { id: 'esp-003-3-t1-8', nombre: 'Redes Privadas Virtuales (VPN) Site-to-Site y Remote Access', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-003-3-t1-9', nombre: 'Monitoreo de Red con SNMP y Herramientas Básicas', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-003-3-t1-10', nombre: 'Introducción a IPv6: El Futuro de las Direcciones IP', ra: 'RA1', ce: ['CE1.1'], bloqueado: false },
        // Trimestre 2
        { id: 'esp-003-3-t2-1', nombre: 'Análisis de Tráfico de Red con Wireshark', ra: 'RA2', ce: ['CE2.2'], bloqueado: false },
        { id: 'esp-003-3-t2-2', nombre: 'Troubleshooting Avanzado de Conectividad', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-003-3-t2-3', nombre: 'VLANs Avanzadas: Voice VLAN y Private VLAN', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'esp-003-3-t2-4', nombre: 'Spanning Tree Protocol (STP)', ra: 'RA3', ce: ['CE3.2'], bloqueado: true },
        { id: 'esp-003-3-t2-5', nombre: 'EtherChannel y Link Aggregation', ra: 'RA3', ce: ['CE3.1'], bloqueado: true },
        { id: 'esp-003-3-t2-6', nombre: 'Routing Inter-VLAN', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-3-t2-7', nombre: 'Protocolo OSPF: Configuración Básica', ra: 'RA3', ce: ['CE3.2'], bloqueado: true },
        { id: 'esp-003-3-t2-8', nombre: 'Seguridad en Switches: Port Security', ra: 'RA3', ce: ['CE3.1'], bloqueado: true },
        { id: 'esp-003-3-t2-9', nombre: 'Wireless: Configuración de Access Points', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-3-t2-10', nombre: 'Seguridad en Redes Inalámbricas: WPA3', ra: 'RA3', ce: ['CE3.1'], bloqueado: true },
        // Trimestre 3
        { id: 'esp-003-3-t3-1', nombre: 'Fundamentos de Enrutamiento Dinámico: Introducción a OSPF', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-3-t3-2', nombre: 'Conmutación Avanzada: VLANs, Trunking y Enrutamiento Inter-VLAN', ra: 'RA3', ce: ['CE3.1', 'CE3.2'], bloqueado: false },
        { id: 'esp-003-3-t3-3', nombre: 'Seguridad Básica en Redes Locales (LAN)', ra: 'RA3', ce: ['CE3.1'], bloqueado: true },
        { id: 'esp-003-3-t3-4', nombre: 'Redes Inalámbricas (WLAN): Configuración y Troubleshooting', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-3-t3-5', nombre: 'Servicios de Red Avanzados: DHCP, DNS y NTP en Infraestructura', ra: 'RA3', ce: ['CE3.2'], bloqueado: false },
        { id: 'esp-003-3-t3-6', nombre: 'Monitoreo y Gestión de Redes: SNMP, NetFlow y Herramientas', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'esp-003-3-t3-7', nombre: 'Redes Definidas por Software (SDN) y Virtualización', ra: 'RA3', ce: ['CE3.2'], bloqueado: true },
        { id: 'esp-003-3-t3-8', nombre: 'Resolución Avanzada de Problemas de Conectividad', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-003-3-t3-9', nombre: 'Documentación y Reportes Técnicos de Red', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3', 'CE4.4'], bloqueado: false },
        { id: 'esp-003-3-t3-10', nombre: 'Proyecto Integrador: Diseño, Implementación y Troubleshooting de Red LAN/WLAN', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3', 'CE4.4'], bloqueado: true }
    ],

    // SOPORTE TÉCNICO INFORMÁTICO - 3ro BTI (30 temas)
    'soporte-tecnico-3ro': [
        // Trimestre 1
        { id: 'esp-004-3-t1-1', nombre: 'Gestión de Proyectos de TI Aplicados al Soporte', ra: 'RA5', ce: ['CE5.1', 'CE5.2', 'CE5.3', 'CE5.4'], bloqueado: false },
        { id: 'esp-004-3-t1-2', nombre: 'Liderazgo y Gestión de Equipos de Soporte', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'esp-004-3-t1-3', nombre: 'Continuidad del Negocio (BCP/DRP)', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        { id: 'esp-004-3-t1-4', nombre: 'Soporte a Infraestructura Híbrida y Multinube', ra: 'RA2', ce: ['CE2.3', 'CE2.4'], bloqueado: true },
        { id: 'esp-004-3-t1-5', nombre: 'Ciberseguridad Avanzada para Equipos de Soporte', ra: 'RA2', ce: ['CE2.1'], bloqueado: true },
        { id: 'esp-004-3-t1-6', nombre: 'Optimización de Costos de Soporte', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        { id: 'esp-004-3-t1-7', nombre: 'Soporte con Inteligencia Artificial (AIOps)', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-004-3-t1-8', nombre: 'Automatización del Soporte con Chatbots', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-004-3-t1-9', nombre: 'Innovación y Mejora Continua del Servicio (CSI)', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        { id: 'esp-004-3-t1-10', nombre: 'Proyecto de Grado: Diseño e Implementación de un Centro de Servicios TI Integral', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: true },
        // Trimestre 2
        { id: 'esp-004-3-t2-1', nombre: 'Priorización y Clasificación de Incidencias Técnicas', ra: 'RA1', ce: ['CE1.1', 'CE1.3'], bloqueado: false },
        { id: 'esp-004-3-t2-2', nombre: 'Análisis y Registro en Sistemas de Tickets', ra: 'RA1', ce: ['CE1.2'], bloqueado: false },
        { id: 'esp-004-3-t2-3', nombre: 'Protocolos de Atención y Escalamiento', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: false },
        { id: 'esp-004-3-t2-4', nombre: 'Diagnóstico Técnico Avanzado', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-004-3-t2-5', nombre: 'Soporte Remoto con Herramientas Profesionales', ra: 'RA2', ce: ['CE2.3'], bloqueado: false },
        { id: 'esp-004-3-t2-6', nombre: 'Soporte a Conectividad y Red', ra: 'RA2', ce: ['CE2.4'], bloqueado: false },
        { id: 'esp-004-3-t2-7', nombre: 'Atención a Usuarios VIP y Gestión de Expectativas', ra: 'RA4', ce: ['CE4.1', 'CE4.2'], bloqueado: false },
        { id: 'esp-004-3-t2-8', nombre: 'Soporte a Dispositivos IoT y Periféricos Especializados', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-004-3-t2-9', nombre: 'Auditoría y Cumplimiento en Soporte Técnico', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        { id: 'esp-004-3-t2-10', nombre: 'Proyecto Integrador: Diseño y Operación de un Centro de Soporte', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: true },
        // Trimestre 3
        { id: 'esp-004-3-t3-1', nombre: 'Gestión Avanzada de Incidencias y SLA', ra: 'RA1', ce: ['CE1.1', 'CE1.3'], bloqueado: false },
        { id: 'esp-004-3-t3-2', nombre: 'Soporte a Aplicaciones Empresariales', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-004-3-t3-3', nombre: 'Soporte a Infraestructura Crítica', ra: 'RA2', ce: ['CE2.2', 'CE2.3'], bloqueado: true },
        { id: 'esp-004-3-t3-4', nombre: 'Automatización de Tareas de Soporte con Scripting', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-004-3-t3-5', nombre: 'Soporte en la Nube (Cloud Support)', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-004-3-t3-6', nombre: 'Seguridad en el Soporte: Protocolos y Buenas Prácticas', ra: 'RA2', ce: ['CE2.1'], bloqueado: true },
        { id: 'esp-004-3-t3-7', nombre: 'Gestión del Conocimiento y Base de Datos de Soluciones', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        { id: 'esp-004-3-t3-8', nombre: 'Métricas y KPIs en Soporte Técnico', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        { id: 'esp-004-3-t3-9', nombre: 'Mejora Continua y Optimización de Procesos', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        { id: 'esp-004-3-t3-10', nombre: 'Proyecto Final: Centro de Soporte Técnico Profesional', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: true }
    ],

    // FUNDAMENTOS DE ELECTRICIDAD Y ELECTRÓNICA - 3ro BTI (30 temas)
    'electricidad-3ro': [
        // Trimestre 1
        { id: 'esp-005-3-t1-1', nombre: 'Electrónica de Comunicaciones: Modulación y Demodulación', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'esp-005-3-t1-2', nombre: 'Fuentes Conmutadas (Switching Power Supplies)', ra: 'RA1', ce: ['CE1.1', 'CE1.3'], bloqueado: true },
        { id: 'esp-005-3-t1-3', nombre: 'Convertidores DC-DC', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'esp-005-3-t1-4', nombre: 'Control Avanzado de Señales', ra: 'RA1', ce: ['CE1.3'], bloqueado: true },
        { id: 'esp-005-3-t1-5', nombre: 'Digital Signal Processing (DSP)', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'esp-005-3-t1-6', nombre: 'MOSFETs, IGBTs y Aplicaciones', ra: 'RA1', ce: ['CE1.1'], bloqueado: true },
        { id: 'esp-005-3-t1-7', nombre: 'Automatización Industrial', ra: 'RA2', ce: ['CE2.1', 'CE2.2'], bloqueado: true },
        { id: 'esp-005-3-t1-8', nombre: 'PLCs: Programación y Aplicaciones', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-005-3-t1-9', nombre: 'Robótica Básica', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-005-3-t1-10', nombre: 'Proyecto Final de Electrónica Aplicada', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3'], bloqueado: true },
        // Trimestre 2
        { id: 'esp-005-3-t2-1', nombre: 'Sistemas de Control Automático', ra: 'RA2', ce: ['CE2.1'], bloqueado: true },
        { id: 'esp-005-3-t2-2', nombre: 'Instrumentación Industrial', ra: 'RA2', ce: ['CE2.2'], bloqueado: true },
        { id: 'esp-005-3-t2-3', nombre: 'Sensores y Transductores Avanzados', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-005-3-t2-4', nombre: 'Actuadores Eléctricos y Neumáticos', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-005-3-t2-5', nombre: 'SCADA y Sistemas de Supervisión', ra: 'RA2', ce: ['CE2.2'], bloqueado: true },
        { id: 'esp-005-3-t2-6', nombre: 'HMI: Interfaces Hombre-Máquina', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-005-3-t2-7', nombre: 'Redes Industriales: Modbus, Profibus', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-005-3-t2-8', nombre: 'Eficiencia Energética en Sistemas Eléctricos', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'esp-005-3-t2-9', nombre: 'Energías Renovables: Solar y Eólica', ra: 'RA1', ce: ['CE1.1'], bloqueado: true },
        { id: 'esp-005-3-t2-10', nombre: 'Proyecto: Sistema de Automatización Industrial', ra: 'RA4', ce: ['CE4.1', 'CE4.2', 'CE4.3'], bloqueado: true },
        // Trimestre 3
        { id: 'esp-005-3-t3-1', nombre: 'Sistemas SCADA y HMI Industriales', ra: 'RA2', ce: ['CE2.2', 'CE2.3'], bloqueado: true },
        { id: 'esp-005-3-t3-2', nombre: 'Vehículos Eléctricos y BMS (Battery Management System)', ra: 'RA2', ce: ['CE2.1'], bloqueado: true },
        { id: 'esp-005-3-t3-3', nombre: 'Impresión 3D y Manufactura Aditiva en Electrónica', ra: 'RA2', ce: ['CE2.4'], bloqueado: true },
        { id: 'esp-005-3-t3-4', nombre: 'Inteligencia Artificial Aplicada a la Electrónica', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'esp-005-3-t3-5', nombre: 'Drones y Sistemas Aéreos No Tripulados (UAV)', ra: 'RA2', ce: ['CE2.3'], bloqueado: true },
        { id: 'esp-005-3-t3-6', nombre: 'Bioelectrónica y Dispositivos Wearables', ra: 'RA1', ce: ['CE1.1'], bloqueado: true },
        { id: 'esp-005-3-t3-7', nombre: 'Computación Cuántica para Ingenieros', ra: 'RA1', ce: ['CE1.2'], bloqueado: true },
        { id: 'esp-005-3-t3-8', nombre: 'Nanotecnología y MEMS (Sistemas Microelectromecánicos)', ra: 'RA1', ce: ['CE1.1'], bloqueado: true },
        { id: 'esp-005-3-t3-9', nombre: 'Ética Profesional, Normativas y Sostenibilidad', ra: 'RA4', ce: ['CE4.3'], bloqueado: true },
        { id: 'esp-005-3-t3-10', nombre: 'Proyecto Final de Carrera: Sistema Electrónico Profesional', ra: 'RA5', ce: ['CE5.2', 'CE5.4'], bloqueado: true }
    ]
};

window.datosTemas = datosTemas;