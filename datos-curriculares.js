// ============================================================
// 📚 DATOS CURRICULARES OFICIALES — MINEDUC (FIP Soporte Informático)
// Versión completa: 3 módulos genéricos + 5 módulos de especialización
// Fuente: PDFs oficiales del currículo de la FIP Soporte Informático
// ============================================================

const datosCurriculares = {

    // ========================================================
    // MÓDULO GENÉRICO Nro. 1
    // ========================================================
    'fundamentos-tic': {
        nombre: 'Fundamentos de las TIC',
        uc: {
            codigo: 'UC1',
            descripcion: 'Aplicar fundamentos de tecnologías de la información y la comunicación mediante el análisis de su evolución, la identificación de la arquitectura de hardware, software y principios básicos de electricidad y electrónica, la operación básica de redes y sistemas operativos y, la gestión de información digital, con el fin de resolver requerimientos tecnológicos.'
        },
        ra: {
            'RA1': {
                descripcion: 'Analizar la evolución de las TIC reconociendo sus hitos históricos, transformaciones tecnológicas y su impacto en los entornos productivos, educativos y sociales.',
                ce: {
                    'CE1.1': 'Distingue la evolución de las TIC con base en líneas de tiempo o esquemas cronológicos.',
                    'CE1.2': 'Emplea los avances tecnológicos con sus aplicaciones en distintos sectores de la sociedad.',
                    'CE1.3': 'Define las generaciones de computadoras y dispositivos en función de su capacidad y arquitectura.',
                    'CE1.4': 'Argumenta el impacto social, económico y cultural del uso de las TIC, mediante análisis de casos actuales o discusiones dirigidas.'
                }
            },
            'RA2': {
                descripcion: 'Examinar la arquitectura de sistemas informáticos, identificando componentes de hardware, software y su funcionamiento integrado en distintos entornos tecnológicos.',
                ce: {
                    'CE2.1': 'Inspecciona los componentes físicos de un sistema informático, clasificándolos según su función principal (entrada, procesamiento, almacenamiento, salida y comunicación).',
                    'CE2.2': 'Distingue entre software de sistema, de aplicación y de desarrollo, explicando su propósito funcional con ejemplos representativos.',
                    'CE2.3': 'Elabora esquemas de arquitectura de computadoras donde ubicar los componentes funcionales y describe el flujo básico de información entre ellos.',
                    'CE2.4': 'Determina el tipo de sistema informático (doméstico, industrial, educativo, entre otros) a partir de su estructura y características técnicas, según el contexto de uso.'
                }
            },
            'RA3': {
                descripcion: 'Emplear sistemas operativos y entornos digitales gestionando recursos, configuración inicial y funciones elementales en la administración del sistema.',
                ce: {
                    'CE3.1': 'Ejecuta tareas básicas de administración de archivos y carpetas, diferenciando procedimientos entre sistemas operativos gráficos y basados en línea de comandos.',
                    'CE3.2': 'Identifica parámetros esenciales del sistema operativo como nombre de usuario, configuración de red y capacidad de almacenamiento, utilizando herramientas del entorno.',
                    'CE3.3': 'Aplica funciones básicas de herramientas de mantenimiento del sistema operativo para optimizar su funcionamiento.',
                    'CE3.4': 'Emplea instrucciones en los entornos gráficos o de línea de comandos según el tipo de operación administrativa requerida, justificando su elección.'
                }
            },
            'RA4': {
                descripcion: 'Utilizar los fundamentos básicos de electricidad y electrónica digital para la construcción de circuitos simples.',
                ce: {
                    'CE4.1': 'Examina los principios básicos de electricidad y su relación con el funcionamiento de dispositivos electrónicos utilizados en computación.',
                    'CE4.2': 'Analiza componentes electrónicos digitales y su aplicación en sistemas informáticos.',
                    'CE4.3': 'Establece conocimientos de lógica en la resolución de problemas digitales.',
                    'CE4.4': 'Diseña esquemas y diagramas electrónicos básicos para comprender la estructura de circuitos eléctricos simples.'
                }
            },
            'RA5': {
                descripcion: 'Diseñar redes informáticas comprendiendo su estructura, tipos, dispositivos, protocolos de comunicación y funciones esenciales.',
                ce: {
                    'CE5.1': 'Clasifica elementos físicos y lógicos de una red informática según su función en el sistema.',
                    'CE5.2': 'Diferencia tipos de redes (LAN, WAN, WLAN) en función de su alcance, propósito y características.',
                    'CE5.3': 'Representa dispositivos de red en esquemas funcionales según su rol en la infraestructura.',
                    'CE5.4': 'Elabora cuadros técnicos sobre el funcionamiento de protocolos de comunicación en la transmisión de datos.'
                }
            },
            'RA6': {
                descripcion: 'Gestionar información digital utilizando herramientas tecnológicas mediante la organización, almacenamiento, protección y compartición de datos.',
                ce: {
                    'CE6.1': 'Analiza información digital considerando su tipo, relevancia y nivel de confidencialidad en contextos educativos o profesionales.',
                    'CE6.2': 'Organiza carpetas y archivos con nombres coherentes en soportes físicos y virtuales con base en criterios de estructuración lógica.',
                    'CE6.3': 'Implementa medidas básicas de protección de datos mediante contraseñas, permisos de acceso o cifrado en entornos digitales.',
                    'CE6.4': 'Transfiere información en plataformas colaborativas o servicios en la nube respetando estándares de seguridad y compatibilidad.'
                }
            }
        }
    },

    // ========================================================
    // MÓDULO GENÉRICO Nro. 2
    // ========================================================
    'pensamiento-computacional': {
        nombre: 'Pensamiento Computacional',
        uc: {
            codigo: 'UC2',
            descripcion: 'Proponer soluciones informáticas y computacionales mediante el análisis lógico-matemático, manejo de sistemas numéricos, lógica de conjuntos, formulación algorítmica con diagramas y pseudocódigo, aplicación de programación básica, levantando documentación técnica, como fundamento del desempeño profesional en tecnologías de la información y comunicación.'
        },
        ra: {
            'RA1': {
                descripcion: 'Aplicar conceptos de lógica matemática, conjuntos y sistemas numéricos en la resolución de problemas computacionales.',
                ce: {
                    'CE1.1': 'Distingue proposiciones y operaciones lógicas utilizando tablas de verdad y leyes del álgebra booleana.',
                    'CE1.2': 'Representa operaciones de conjuntos en problemas computacionales mediante diagramas y notación formal.',
                    'CE1.3': 'Transforma valores entre sistemas numéricos binario, decimal, hexadecimal y octal como base para el tratamiento de datos.',
                    'CE1.4': 'Resuelve problemas que combinan lógica proposicional y sistemas numéricos en contextos computacionales específicos.'
                }
            },
            'RA2': {
                descripcion: 'Resolver algoritmos de aplicaciones informáticas, representarlos mediante diagramas de flujo y pseudocódigo.',
                ce: {
                    'CE2.1': 'Descompone problemas en pasos secuenciales mediante la elaboración de diagramas de flujo estructurados.',
                    'CE2.2': 'Traduce diagramas de flujo a pseudocódigo utilizando sintaxis estructurada y lógica funcional.',
                    'CE2.3': 'Verifica algoritmos mediante pruebas y simulaciones, identificando errores de lógica y eficiencia.',
                    'CE2.4': 'Contrasta resultados esperados y obtenidos para evaluar el comportamiento funcional del algoritmo.'
                }
            },
            'RA3': {
                descripcion: 'Utilizar programación en la construcción de soluciones computacionales.',
                ce: {
                    'CE3.1': 'Emplea estructuras secuenciales, condicionales y repetitivas al desarrollar programas en un lenguaje de programación resolviendo problemas computacionales básicos.',
                    'CE3.2': 'Construye clases, atributos y métodos aplicando principios de encapsulamiento, herencia y polimorfismo en un lenguaje orientado a objetos.',
                    'CE3.3': 'Elabora estructuras de datos simples como vectores, listas y matrices para la gestión de información en aplicaciones básicas.',
                    'CE3.4': 'Codifica programas simples verificando la funcionalidad conforme a los requerimientos establecidos y resultados esperados.',
                    'CE3.5': 'Documenta mediante comentarios técnicos explicando la lógica, estructura y funcionamiento del código fuente.'
                }
            },
            'RA4': {
                descripcion: 'Diseñar interfaces básicas facilitando la interacción con usuarios en aplicaciones de consola y GUI.',
                ce: {
                    'CE4.1': 'Aplica elementos visuales, etiquetas y campos adecuados al tipo de aplicación (consola o GUI) para representar la funcionalidad esperada.',
                    'CE4.2': 'Integra principios de usabilidad y accesibilidad en el diseño de interfaces, considerando la disposición, navegación y comprensión visual.',
                    'CE4.3': 'Programa eventos y validaciones que responden correctamente a las acciones del usuario, previniendo errores en tiempo de ejecución.',
                    'CE4.4': 'Realiza pruebas para identificar mejoras en la interacción y funcionalidad de la interfaz desarrollada.'
                }
            },
            'RA5': {
                descripcion: 'Implementar metodologías de desarrollo de software en función del tipo de proyecto, integrando tiempos de entrega y colaboración en equipo.',
                ce: {
                    'CE5.1': 'Selecciona adecuadamente la metodología de desarrollo (ágil, tradicional, híbrida) según los requerimientos del proyecto.',
                    'CE5.2': 'Realiza las tareas de desarrollo de acuerdo con la metodología seleccionada, cumpliendo entregables y estándares.',
                    'CE5.3': 'Coordina la colaboración en equipo utilizando herramientas digitales que facilitan la comunicación y el seguimiento de actividades.',
                    'CE5.4': 'Documenta el proceso de desarrollo mediante registros técnicos que evidencian el avance y la gestión del proyecto.'
                }
            }
        }
    },

    // ========================================================
    // MÓDULO GENÉRICO Nro. 3
    // ========================================================
    'etica-digital': {
        nombre: 'Ética, Legislación y Ciudadanía Digital',
        uc: {
            codigo: 'UC3',
            descripcion: 'Integrar principios éticos y legales en el uso de tecnologías, protección de datos, propiedad intelectual y responsabilidad digital con el fin de asumir desempeño consciente y responsable en entornos digitales.'
        },
        ra: {
            'RA1': {
                descripcion: 'Analizar los principios éticos relacionados con el uso responsable de las tecnologías digitales.',
                ce: {
                    'CE1.1': 'Analiza casos o situaciones que evidencian conflictos éticos en el uso de tecnologías digitales.',
                    'CE1.2': 'Relaciona el uso de herramientas digitales con posibles impactos éticos y sociales en distintos contextos.',
                    'CE1.3': 'Muestra respeto a los derechos de propiedad intelectual en entornos digitales.',
                    'CE1.4': 'Reflexiona críticamente sobre sus prácticas digitales cotidianas en el uso ético y responsable de la tecnología en actividades personales, académicas, culturales o profesionales.'
                }
            },
            'RA2': {
                descripcion: 'Diferenciar el uso lícito e ilícito de recursos digitales, software y contenidos en línea.',
                ce: {
                    'CE2.1': 'Clasifica recursos digitales según su tipo de licencia y condiciones de uso.',
                    'CE2.2': 'Discrimina prácticas ilícitas como el uso de software pirata, descargas ilegales, reproducción sin autorización o plagio digital.',
                    'CE2.3': 'Aplica criterios de legalidad y responsabilidad en la selección, uso y difusión de recursos digitales en contextos educativos o institucionales.',
                    'CE2.4': 'Evalúa las consecuencias legales y éticas del uso indebido de software y contenidos protegidos por derechos de autor.'
                }
            },
            'RA3': {
                descripcion: 'Aplicar normas legales relacionadas con la protección de datos personales y privacidad digital.',
                ce: {
                    'CE3.1': 'Distingue el tipo de información que se considera dato personal y sensible según la normativa vigente.',
                    'CE3.2': 'Analiza situaciones de vulneración de privacidad en entornos digitales y sus implicaciones legales y éticas.',
                    'CE3.3': 'Aplica buenas prácticas en la recolección, almacenamiento y uso responsable de datos personales en contextos laborales, académicos o comunitarios.',
                    'CE3.4': 'Verifica que las plataformas, formularios o recursos digitales utilizados respeten principios de confidencialidad, seguridad y protección de datos.'
                }
            },
            'RA4': {
                descripcion: 'Promover comportamientos responsables y seguros en el uso de tecnologías y redes digitales.',
                ce: {
                    'CE4.1': 'Distingue situaciones de riesgo digital derivadas de vulnerabilidades de hardware y software, y propone formas de prevención.',
                    'CE4.2': 'Emplea normas básicas de conducta digital (netiqueta) promoviendo valores como el respeto, la responsabilidad, la empatía y la honestidad en entornos laborales, educativos y sociales.',
                    'CE4.3': 'Participa de manera crítica, ética y responsable en entornos digitales, promoviendo el uso de la tecnología y contribuyendo a una cultura digital inclusiva y respetuosa.',
                    'CE4.4': 'Propone actividades que promuevan la ciudadanía digital, el respeto a los demás y el cuidado del entorno virtual.'
                }
            }
        }
    },

    // ========================================================
    // MÓDULO DE ESPECIALIZACIÓN Nro. 1
    // ========================================================
    'sistemas-operativos': {
        nombre: 'Sistemas Operativos y Aplicaciones',
        uc: {
            codigo: 'UC1',
            descripcion: 'Aplicar procesos de instalación y configuración de hardware, software y redes, bajo estándares y requerimientos técnicos, garantizando operatividad en los equipos.'
        },
        ra: {
            'RA1': {
                descripcion: 'Distinguir las especificaciones técnicas de los componentes de hardware y software, en función de los requerimientos del entorno de los usuarios.',
                ce: {
                    'CE1.1': 'Clasifica los componentes de hardware y software de acuerdo con sus especificaciones técnicas.',
                    'CE1.2': 'Relaciona diferentes configuraciones tecnológicas, evaluando ventajas y desventajas según el contexto.',
                    'CE1.3': 'Instala el hardware y software adecuado a las necesidades de los usuarios.'
                }
            },
            'RA2': {
                descripcion: 'Administrar la instalación de sistemas operativos y aplicaciones, evaluando las especificaciones técnicas y tomando decisiones para su correcta implementación.',
                ce: {
                    'CE2.1': 'Clasifica versiones de sistemas operativos y tipos de instalación, según las especificaciones técnicas.',
                    'CE2.2': 'Prepara el equipo destino, evaluando compatibilidad, recursos disponibles, habilitando dispositivos y conectividades requeridas.',
                    'CE2.3': 'Aplica la instalación del sistema operativo y aplicaciones, cumpliendo protocolos técnicos.',
                    'CE2.4': 'Comprueba el funcionamiento del sistema operativo, mediante pruebas de rendimiento.'
                }
            },
            'RA3': {
                descripcion: 'Ejecutar actualizaciones del sistema operativo y aplicaciones siguiendo las directrices organizacionales, manteniendo su operatividad.',
                ce: {
                    'CE3.1': 'Distingue los requerimientos de actualización del sistema operativo y aplicaciones, según las necesidades del entorno y de usuarios.',
                    'CE3.2': 'Evalúa la viabilidad de actualizaciones, considerando compatibilidades, versiones y condiciones del equipo.',
                    'CE3.3': 'Actualiza el sistema operativo y aplicaciones con procedimientos técnicos establecidos y resolviendo incidencias menores.',
                    'CE3.4': 'Verifica el estado de las actualizaciones, garantizando la operatividad de los equipos y aplicaciones.'
                }
            }
        }
    },

    // ========================================================
    // MÓDULO DE ESPECIALIZACIÓN Nro. 2
    // ========================================================
    'mantenimiento': {
        nombre: 'Mantenimiento Preventivo y Correctivo',
        uc: {
            codigo: 'UC2',
            descripcion: 'Ejecutar el mantenimiento preventivo y correctivo en equipos y dispositivos tecnológicos, siguiendo los protocolos técnicos.'
        },
        ra: {
            'RA1': {
                descripcion: 'Comprobar instalaciones eléctricas y electrónicas básicas mediante la identificación de funcionalidades, análisis de condiciones, ejecución de instalaciones simples y verificación funcional en entornos controlados.',
                ce: {
                    'CE1.1': 'Describe la funcionalidad de sistemas eléctricos y electrónicos básicos identificando componentes, flujos y principios operativos.',
                    'CE1.2': 'Analiza las condiciones de instalaciones eléctricas y electrónicas básicas empleando herramientas de medición y verificando parámetros establecidos.',
                    'CE1.3': 'Realiza instalaciones eléctricas y electrónicas básicas siguiendo especificaciones técnicas, normas de seguridad y procedimientos establecidos.',
                    'CE1.4': 'Verifica el funcionamiento de equipos tecnológicos aplicando pruebas básicas y procedimientos técnicos definidos.'
                }
            },
            'RA2': {
                descripcion: 'Administrar la instalación física y lógica de equipos y dispositivos informáticos mediante el análisis de especificaciones técnicas, ejecución de procedimientos adecuados y verificación funcional bajo condiciones de operación segura.',
                ce: {
                    'CE2.1': 'Analiza la información técnica del fabricante identificando especificaciones, conectores, requisitos de instalación y precauciones de seguridad.',
                    'CE2.2': 'Aplica procedimientos de instalación física y lógica siguiendo estándares técnicos y asegurando la operatividad del equipo o dispositivo.',
                    'CE2.3': 'Verifica el funcionamiento de los equipos instalados mediante pruebas de encendido, reconocimiento del sistema operativo y evaluación de funciones principales.'
                }
            },
            'RA3': {
                descripcion: 'Aplicar mantenimiento preventivo en equipos tecnológicos mediante la detección de signos de desgaste, actualización de componentes lógicos y ejecución de limpieza técnica, en condiciones de seguridad y uso adecuado de herramientas.',
                ce: {
                    'CE3.1': 'Distingue signos de desgaste o fallas potenciales en equipos tecnológicos, identificando síntomas visibles o parámetros anómalos.',
                    'CE3.2': 'Usa políticas de mantenimiento lógico realizando actualizaciones de controladores, firmware y software básico conforme a procedimientos técnicos.',
                    'CE3.3': 'Ejecuta limpieza interna y externa del equipo tecnológico utilizando herramientas y materiales adecuados y respetando protocolos de seguridad.'
                }
            },
            'RA4': {
                descripcion: 'Implementar mantenimiento correctivo básico mediante el diagnóstico de fallas, sustitución técnica de componentes, aplicación de medidas de seguridad y verificación del normal funcionamiento.',
                ce: {
                    'CE4.1': 'Comprueba fallas comunes de hardware o software empleando pruebas estándar funcionales y análisis de síntomas documentados.',
                    'CE4.2': 'Aplica protocolos para sustituir componentes defectuosos siguiendo especificaciones técnicas y procedimientos estandarizados.',
                    'CE4.3': 'Implementa medidas de seguridad protegiendo la integridad de los datos y asegurando la funcionalidad del equipo durante la reparación.',
                    'CE4.4': 'Verifica el funcionamiento posterior realizando pruebas estándar y comprobando estabilidad de los equipos tecnológicos.'
                }
            },
            'RA5': {
                descripcion: 'Elaborar informes técnicos de mantenimiento mediante la organización de información, descripción de resultados, uso de formatos estandarizados y formulación de recomendaciones.',
                ce: {
                    'CE5.1': 'Organiza la información del mantenimiento realizado con las acciones ejecutadas, hallazgos y observaciones técnicas.',
                    'CE5.2': 'Describe los resultados obtenidos comparándolos con el diagnóstico inicial y objetivos de la intervención.',
                    'CE5.3': 'Usa formatos institucionales o estandarizados asegurando claridad, coherencia y consistencia en el registro técnico.',
                    'CE5.4': 'Crea el informe técnico incorporando recomendaciones preventivas y correctivas para evitar recurrencia de problemas.'
                }
            }
        }
    },

    // ========================================================
    // MÓDULO DE ESPECIALIZACIÓN Nro. 3
    // ========================================================
    'redes': {
        nombre: 'Redes y Conectividad',
        uc: {
            codigo: 'UC3',
            descripcion: 'Resolver fallas de conectividad en redes locales o inalámbricas, mediante el análisis técnico y la aplicación de soluciones eficaces.'
        },
        ra: {
            'RA1': {
                descripcion: 'Analizar los puntos de red física e inalámbrica considerando categorías de conexión, uso de herramientas de diagnóstico, revisión de estándares y registro técnico, en condiciones de laboratorio.',
                ce: {
                    'CE1.1': 'Clasifica instrumentos de diagnóstico de redes físicas e inalámbricas según tipos de pruebas y características técnicas requeridas.',
                    'CE1.2': 'Comprueba niveles de conectividad y calidad de señal aplicando procedimientos técnicos establecidos y verificando parámetros medibles.',
                    'CE1.3': 'Verifica el cumplimiento de estándares mínimos de red contrastando categorías, potencias y disposiciones del diseño.',
                    'CE1.4': 'Usa formatos institucionales para registrar incidencias consignando hallazgos con precisión y trazabilidad técnica.'
                }
            },
            'RA2': {
                descripcion: 'Diagnosticar fallas de conectividad en redes locales evaluando causas físicas y lógicas, aplicando herramientas de análisis y estableciendo niveles de afectación.',
                ce: {
                    'CE2.1': 'Clasifica fallas físicas y lógicas considerando características de componentes, configuraciones y condiciones de funcionamiento.',
                    'CE2.2': 'Aplica comandos y herramientas de análisis de red ejecutando pruebas que evidencien interrupciones o degradaciones.',
                    'CE2.3': 'Usa procedimientos seguros en pruebas de conectividad siguiendo protocolos organizacionales y prácticas autorizadas.',
                    'CE2.4': 'Determina causas de falla valorando impacto, urgencia y viabilidad de solución.'
                }
            },
            'RA3': {
                descripcion: 'Aplicar soluciones técnicas de restablecimiento de conectividad de red física o inalámbrica, implementando correcciones físicas, ajustes de configuración, bajo condiciones de seguridad y estándares de red.',
                ce: {
                    'CE3.1': 'Distingue correcciones físicas en red cableada o inalámbrica seleccionando intervenciones acordes con protocolos técnicos.',
                    'CE3.2': 'Utiliza herramientas de reconfiguración de red estableciendo parámetros adecuados en equipos cliente y dispositivos de red.',
                    'CE3.3': 'Comprueba la restauración del servicio realizando pruebas de rendimiento y estabilidad definidas.',
                    'CE3.4': 'Emplea medidas preventivas registrando acciones que reduzcan recurrencia y mantengan orden documental.'
                }
            },
            'RA4': {
                descripcion: 'Documentar reportes técnicos de fallas de conectividad estructurando procesos realizados, evidencias, resultados y recomendaciones preventivas.',
                ce: {
                    'CE4.1': 'Describe procedimientos ejecutados y herramientas utilizadas detallando acciones y resultados de la intervención.',
                    'CE4.2': 'Organiza la información recopilada estructurando hallazgos y correcciones según el formato institucional.',
                    'CE4.3': 'Evalúa la calidad del reporte considerando claridad técnica, precisión y utilidad operativa.',
                    'CE4.4': 'Recomienda acciones preventivas proponiendo medidas que reduzcan incidencias similares en futuras intervenciones.'
                }
            }
        }
    },

    // ========================================================
    // MÓDULO DE ESPECIALIZACIÓN Nro. 4
    // ========================================================
    'soporte-tecnico': {
        nombre: 'Soporte Técnico Informático',
        uc: {
            codigo: 'UC4',
            descripcion: 'Desarrollar actividades de soporte técnico presencial y/o remoto a usuarios finales.'
        },
        ra: {
            'RA1': {
                descripcion: 'Analizar incidencias técnicas reportadas por usuarios, priorizándolas según su nivel de impacto.',
                ce: {
                    'CE1.1': 'Clasifica la incidencia según su naturaleza (hardware, software, red, configuración o acceso) y su nivel de severidad.',
                    'CE1.2': 'Registra la información del incidente de manera precisa y ordenada en sistemas de tickets o formatos de soporte establecidos.',
                    'CE1.3': 'Organiza los incidentes de acuerdo con el impacto generado en la operación o en el servicio al usuario.'
                }
            },
            'RA2': {
                descripcion: 'Aplicar acciones de soporte técnico, siguiendo procedimientos técnicos establecidos de forma presencial o remota.',
                ce: {
                    'CE2.1': 'Selecciona la técnica de soporte más adecuada (presencial o remota), considerando el tipo de incidente y las condiciones del entorno.',
                    'CE2.2': 'Utiliza los procedimientos establecidos para la resolución de incidencias, cumpliendo con las políticas de seguridad y protocolos de atención.',
                    'CE2.3': 'Usa herramientas de acceso remoto, diagnóstico y comunicación de forma eficaz y segura.',
                    'CE2.4': 'Resuelve la incidencia o deriva el caso según su nivel de complejidad y los límites de su rol técnico.'
                }
            },
            'RA3': {
                descripcion: 'Comprobar la funcionalidad de los sistemas o equipos intervenidos, verificando la efectividad de la solución aplicada.',
                ce: {
                    'CE3.1': 'Ejecuta pruebas funcionales básicas después de la intervención, comprobando la operatividad del sistema o equipo.',
                    'CE3.2': 'Confirma con el usuario que su requerimiento ha sido resuelto de manera satisfactoria.',
                    'CE3.3': 'Registra las acciones realizadas y los resultados obtenidos en el sistema o formato establecido.'
                }
            },
            'RA4': {
                descripcion: 'Emplear buenas prácticas de atención al usuario, comunicación efectiva y registro del soporte brindado.',
                ce: {
                    'CE4.1': 'Establece una comunicación clara, empática y respetuosa con el usuario durante todo el proceso de soporte.',
                    'CE4.2': 'Explica al usuario las acciones a realizar, los tiempos estimados de solución y medidas preventivas básicas.',
                    'CE4.3': 'Documenta el historial del soporte de forma clara y ordenada, facilitando futuras atenciones o procesos de auditoría.'
                }
            }
        }
    },

    // ========================================================
    // MÓDULO DE ESPECIALIZACIÓN Nro. 5
    // ========================================================
    'electricidad': {
        nombre: 'Fundamentos Básicos de Electricidad y Electrónica',
        uc: {
            codigo: 'UC5',
            descripcion: 'Adoptar medidas de seguridad eléctrica y electrónica, cumpliendo con normas básicas de protección, prevención de riesgos y uso adecuado de equipos en entornos tecnológicos.'
        },
        ra: {
            'RA1': {
                descripcion: 'Analizar los principios fundamentales de la electricidad relacionados con el funcionamiento seguro de entornos tecnológicos.',
                ce: {
                    'CE1.1': 'Clasifica los tipos de corriente, cables, conectores y dispositivos de protección eléctrica según su característica.',
                    'CE1.2': 'Distingue los tipos de corriente, cables, conectores, fases y dispositivos de protección eléctrica.',
                    'CE1.3': 'Interpreta símbolos y esquemas eléctricos simples utilizados en entornos de soporte técnico.'
                }
            },
            'RA2': {
                descripcion: 'Implementar normas básicas de seguridad eléctrica y electrónica durante la manipulación de equipos informáticos.',
                ce: {
                    'CE2.1': 'Reconoce riesgos eléctricos comunes presentes en salas técnicas, oficinas, laboratorios y centros de cómputo.',
                    'CE2.2': 'Emplea buenas prácticas en el uso de herramientas, aplicación de EPP (equipos de protección personal) y normas de desconexión eléctrica.',
                    'CE2.3': 'Ejecuta medidas preventivas para evitar descargas eléctricas, cortocircuitos y daños electrónicos en equipos.',
                    'CE2.4': 'Gestiona la resolución de incidencias eléctricas dentro del alcance de su rol técnico.'
                }
            },
            'RA3': {
                descripcion: 'Evaluar las condiciones de instalación eléctrica y electrónica en espacios que utilizan equipos informáticos.',
                ce: {
                    'CE3.1': 'Inspecciona puntos de conexión, tomas eléctricas, UPS, estabilizadores y extensiones en entornos informáticos.',
                    'CE3.2': 'Verifica la existencia de puesta a tierra, el uso correcto de protecciones (fusibles, disyuntores), y el estado de los cables.',
                    'CE3.3': 'Reporta hallazgos y riesgos eléctricos y electrónicos detectados, siguiendo formatos o protocolos definidos.'
                }
            },
            'RA4': {
                descripcion: 'Participar en la implementación de medidas de protección eléctrica para usuarios y equipos.',
                ce: {
                    'CE4.1': 'Apoya la instalación de UPS, protectores de voltaje, canalización de cables, rotulación de zonas y señalización de riesgos.',
                    'CE4.2': 'Ejecuta pruebas básicas con multímetro o herramientas de diagnóstico eléctrico y electrónico, bajo supervisión.',
                    'CE4.3': 'Colabora en simulacros o prácticas de contingencia ante fallos eléctricos, siguiendo indicaciones técnicas.'
                }
            }
        }
    }
};

// Hacerlo global para el iframe
window.datosCurriculares = datosCurriculares;