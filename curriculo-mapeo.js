// ============================================================
// 📚 MAPEO CURRICULAR: Simuladores → Resultados de Aprendizaje (RA) → Criterios de Evaluación (CE)
// Basado en: Módulos Formativos de la FIP Soporte Informático (MINEDUC)
// ============================================================

const mapeoCurricular = {
    // ============================================================
    // MÓDULO GENÉRICO 1: Fundamentos de las TIC
    // UC1: Aplicar fundamentos de tecnologías de la información y la comunicación
    // ============================================================
    'fundamentos-tic': {
        modulo: 'Fundamentos de las TIC',
        unidadCompetencia: 'UC1',
        simuladores: {
            'cisco-it-essentials': {
                nombre: 'Cisco IT Essentials Virtual Desktop',
                ra: 'RA2',
                raDescripcion: 'Examinar la arquitectura de sistemas informáticos',
                ce: ['CE2.1', 'CE2.2', 'CE2.3'],
                ceDescripcion: 'Inspecciona componentes físicos, distingue software, elabora esquemas de arquitectura'
            },
            'multimetro-virtual': {
                nombre: 'Multímetro Virtual',
                ra: 'RA4',
                raDescripcion: 'Utilizar fundamentos básicos de electricidad y electrónica',
                ce: ['CE4.1', 'CE4.2'],
                ceDescripcion: 'Examina principios de electricidad, analiza componentes electrónicos'
            },
            'calculadora-ley-ohm': {
                nombre: 'Calculadora de Ley de Ohm',
                ra: 'RA4',
                raDescripcion: 'Utilizar fundamentos básicos de electricidad y electrónica',
                ce: ['CE4.1', 'CE4.4'],
                ceDescripcion: 'Examina principios de electricidad, diseña esquemas de circuitos'
            },
            'constructor-circuitos': {
                nombre: 'Constructor de Circuitos',
                ra: 'RA4',
                raDescripcion: 'Utilizar fundamentos básicos de electricidad y electrónica',
                ce: ['CE4.2', 'CE4.3', 'CE4.4'],
                ceDescripcion: 'Analiza componentes, establece lógica, diseña circuitos'
            }
        }
    },

    // ============================================================
    // MÓDULO GENÉRICO 2: Pensamiento Computacional
    // UC2: Proponer soluciones informáticas mediante análisis lógico-matemático
    // ============================================================
    'pensamiento-computacional': {
        modulo: 'Pensamiento Computacional',
        unidadCompetencia: 'UC2',
        simuladores: {
            'scratch': {
                nombre: 'Scratch',
                ra: 'RA3',
                raDescripcion: 'Utilizar programación en la construcción de soluciones computacionales',
                ce: ['CE3.1', 'CE3.4', 'CE3.5'],
                ceDescripcion: 'Emplea estructuras de control, codifica programas, documenta código'
            },
            'code-org': {
                nombre: 'Code.org',
                ra: 'RA2',
                raDescripcion: 'Resolver algoritmos representándolos mediante diagramas de flujo',
                ce: ['CE2.1', 'CE2.2', 'CE2.3'],
                ceDescripcion: 'Descompone problemas, traduce a pseudocódigo, verifica algoritmos'
            },
            'replit': {
                nombre: 'Replit',
                ra: 'RA3',
                raDescripcion: 'Utilizar programación en la construcción de soluciones computacionales',
                ce: ['CE3.1', 'CE3.2', 'CE3.3', 'CE3.4'],
                ceDescripcion: 'Emplea estructuras, construye clases, elabora estructuras de datos, codifica'
            },
            'jsfiddle': {
                nombre: 'JSFiddle',
                ra: 'RA4',
                raDescripcion: 'Diseñar interfaces básicas facilitando la interacción con usuarios',
                ce: ['CE4.1', 'CE4.2', 'CE4.3'],
                ceDescripcion: 'Aplica elementos visuales, integra usabilidad, programa eventos'
            },
            'codepen': {
                nombre: 'CodePen',
                ra: 'RA4',
                raDescripcion: 'Diseñar interfaces básicas facilitando la interacción con usuarios',
                ce: ['CE4.1', 'CE4.2', 'CE4.4'],
                ceDescripcion: 'Aplica elementos visuales, integra usabilidad, realiza pruebas'
            },
            'blockly-games': {
                nombre: 'Blockly Games',
                ra: 'RA2',
                raDescripcion: 'Resolver algoritmos representándolos mediante diagramas de flujo',
                ce: ['CE2.1', 'CE2.2', 'CE2.4'],
                ceDescripcion: 'Descompone problemas, traduce a pseudocódigo, contrasta resultados'
            },
            'codecombat': {
                nombre: 'CodeCombat',
                ra: 'RA3',
                raDescripcion: 'Utilizar programación en la construcción de soluciones computacionales',
                ce: ['CE3.1', 'CE3.4'],
                ceDescripcion: 'Emplea estructuras de control, codifica programas verificando funcionalidad'
            }
        }
    },

    // ============================================================
    // MÓDULO DE ESPECIALIZACIÓN 1: Sistemas Operativos y Aplicaciones
    // UC1: Aplicar procesos de instalación y configuración de hardware, software y redes
    // ============================================================
    'sistemas-operativos': {
        modulo: 'Sistemas Operativos y Aplicaciones',
        unidadCompetencia: 'UC1',
        simuladores: {
            'virtualbox': {
                nombre: 'Oracle VirtualBox',
                ra: 'RA2',
                raDescripcion: 'Administrar la instalación de sistemas operativos y aplicaciones',
                ce: ['CE2.1', 'CE2.2', 'CE2.3', 'CE2.4'],
                ceDescripcion: 'Clasifica versiones, prepara equipo, aplica instalación, comprueba funcionamiento'
            },
            'docker': {
                nombre: 'Docker Desktop',
                ra: 'RA2',
                raDescripcion: 'Administrar la instalación de sistemas operativos y aplicaciones',
                ce: ['CE2.2', 'CE2.3'],
                ceDescripcion: 'Prepara equipo destino, aplica instalación cumpliendo protocolos'
            },
            'vmware': {
                nombre: 'VMware Workstation Player',
                ra: 'RA2',
                raDescripcion: 'Administrar la instalación de sistemas operativos y aplicaciones',
                ce: ['CE2.1', 'CE2.2', 'CE2.4'],
                ceDescripcion: 'Clasifica versiones, prepara equipo, comprueba funcionamiento'
            },
            'compsimu': {
                nombre: 'COMPSIMU',
                ra: 'RA1',
                raDescripcion: 'Distinguir especificaciones técnicas de componentes de hardware y software',
                ce: ['CE1.1', 'CE1.2', 'CE1.3'],
                ceDescripcion: 'Clasifica componentes, relaciona configuraciones, instala hardware/software'
            },
            'windows-sandbox': {
                nombre: 'Windows Sandbox',
                ra: 'RA2',
                raDescripcion: 'Administrar la instalación de sistemas operativos y aplicaciones',
                ce: ['CE2.2', 'CE2.4'],
                ceDescripcion: 'Prepara equipo, comprueba funcionamiento mediante pruebas'
            },
            'wsl2': {
                nombre: 'WSL2 (Linux en Windows)',
                ra: 'RA2',
                raDescripcion: 'Administrar la instalación de sistemas operativos y aplicaciones',
                ce: ['CE2.1', 'CE2.3', 'CE2.4'],
                ceDescripcion: 'Clasifica versiones, aplica instalación, comprueba funcionamiento'
            },
            'rufus': {
                nombre: 'Rufus',
                ra: 'RA2',
                raDescripcion: 'Administrar la instalación de sistemas operativos y aplicaciones',
                ce: ['CE2.2', 'CE2.3'],
                ceDescripcion: 'Prepara equipo destino, aplica instalación del sistema operativo'
            },
            '7zip': {
                nombre: '7-Zip',
                ra: 'RA3',
                raDescripcion: 'Ejecutar actualizaciones del sistema operativo y aplicaciones',
                ce: ['CE3.3', 'CE3.4'],
                ceDescripcion: 'Actualiza aplicaciones, verifica estado garantizando operatividad'
            },
            'mobaxterm': {
                nombre: 'MobaXterm',
                ra: 'RA2',
                raDescripcion: 'Administrar la instalación de sistemas operativos y aplicaciones',
                ce: ['CE2.3', 'CE2.4'],
                ceDescripcion: 'Aplica instalación, comprueba funcionamiento'
            },
            'gimp': {
                nombre: 'GIMP',
                ra: 'RA1',
                raDescripcion: 'Distinguir especificaciones técnicas de componentes de hardware y software',
                ce: ['CE1.1', 'CE1.3'],
                ceDescripcion: 'Clasifica software, instala software adecuado a necesidades'
            },
            'libreoffice': {
                nombre: 'LibreOffice',
                ra: 'RA1',
                raDescripcion: 'Distinguir especificaciones técnicas de componentes de hardware y software',
                ce: ['CE1.1', 'CE1.3'],
                ceDescripcion: 'Clasifica software, instala software adecuado'
            },
            'obs-studio': {
                nombre: 'OBS Studio',
                ra: 'RA1',
                raDescripcion: 'Distinguir especificaciones técnicas de componentes de hardware y software',
                ce: ['CE1.1', 'CE1.3'],
                ceDescripcion: 'Clasifica software, instala software adecuado'
            }
        }
    },

    // ============================================================
    // MÓDULO DE ESPECIALIZACIÓN 2: Mantenimiento Preventivo y Correctivo
    // UC2: Ejecutar mantenimiento preventivo y correctivo en equipos tecnológicos
    // ============================================================
    'mantenimiento': {
        modulo: 'Mantenimiento Preventivo y Correctivo',
        unidadCompetencia: 'UC2',
        simuladores: {
            'cpu-z': {
                nombre: 'CPU-Z / GPU-Z',
                ra: 'RA4',
                raDescripcion: 'Implementar mantenimiento correctivo básico mediante diagnóstico de fallas',
                ce: ['CE4.1', 'CE4.2'],
                ceDescripcion: 'Comprueba fallas de hardware, aplica protocolos de sustitución'
            },
            'crystaldiskinfo': {
                nombre: 'CrystalDiskInfo',
                ra: 'RA3',
                raDescripcion: 'Aplicar mantenimiento preventivo en equipos tecnológicos',
                ce: ['CE3.1', 'CE3.2'],
                ceDescripcion: 'Distingue signos de desgaste, usa políticas de mantenimiento lógico'
            },
            'memtest86': {
                nombre: 'MemTest86',
                ra: 'RA4',
                raDescripcion: 'Implementar mantenimiento correctivo básico mediante diagnóstico de fallas',
                ce: ['CE4.1', 'CE4.4'],
                ceDescripcion: 'Comprueba fallas, verifica funcionamiento posterior'
            },
            'hirens-bootcd': {
                nombre: "Hiren's BootCD PE",
                ra: 'RA4',
                raDescripcion: 'Implementar mantenimiento correctivo básico mediante diagnóstico de fallas',
                ce: ['CE4.1', 'CE4.2', 'CE4.3', 'CE4.4'],
                ceDescripcion: 'Comprueba fallas, sustituye componentes, implementa seguridad, verifica funcionamiento'
            }
        }
    },

    // ============================================================
    // MÓDULO DE ESPECIALIZACIÓN 3: Redes y Conectividad
    // UC3: Resolver fallas de conectividad en redes locales o inalámbricas
    // ============================================================
    'redes': {
        modulo: 'Redes y Conectividad',
        unidadCompetencia: 'UC3',
        simuladores: {
            'packet-tracer': {
                nombre: 'Cisco Packet Tracer',
                ra: 'RA2',
                raDescripcion: 'Diagnosticar fallas de conectividad en redes locales',
                ce: ['CE2.1', 'CE2.2', 'CE2.3', 'CE2.4'],
                ceDescripcion: 'Clasifica fallas, aplica comandos de análisis, usa procedimientos seguros, determina causas'
            },
            'gns3': {
                nombre: 'GNS3',
                ra: 'RA3',
                raDescripcion: 'Aplicar soluciones técnicas de restablecimiento de conectividad',
                ce: ['CE3.1', 'CE3.2', 'CE3.3', 'CE3.4'],
                ceDescripcion: 'Distingue correcciones, utiliza herramientas de reconfiguración, comprueba restauración, emplea medidas preventivas'
            },
            'ensimu-pc-lab': {
                nombre: 'Ensimu PC Lab',
                ra: 'RA1',
                raDescripcion: 'Analizar puntos de red física e inalámbrica',
                ce: ['CE1.1', 'CE1.2', 'CE1.3'],
                ceDescripcion: 'Clasifica instrumentos de diagnóstico, comprueba conectividad, verifica estándares'
            }
        }
    },

    // ============================================================
    // MÓDULO DE ESPECIALIZACIÓN 4: Soporte Técnico Informático
    // UC4: Desarrollar actividades de soporte técnico presencial y/o remoto
    // ============================================================
    'soporte-tecnico': {
        modulo: 'Soporte Técnico Informático',
        unidadCompetencia: 'UC4',
        simuladores: {
            'packet-tracer-soporte': {
                nombre: 'Cisco Packet Tracer (Soporte)',
                ra: 'RA2',
                raDescripcion: 'Aplicar acciones de soporte técnico siguiendo procedimientos establecidos',
                ce: ['CE2.1', 'CE2.2', 'CE2.3', 'CE2.4'],
                ceDescripcion: 'Selecciona técnica de soporte, utiliza procedimientos, usa herramientas, resuelve o deriva caso'
            },
            'gns3-soporte': {
                nombre: 'GNS3 (Soporte)',
                ra: 'RA2',
                raDescripcion: 'Aplicar acciones de soporte técnico siguiendo procedimientos establecidos',
                ce: ['CE2.2', 'CE2.3'],
                ceDescripcion: 'Utiliza procedimientos, usa herramientas de diagnóstico'
            }
        }
    },

    // ============================================================
    // MÓDULO DE ESPECIALIZACIÓN 5: Fundamentos de Electricidad y Electrónica
    // UC5: Adoptar medidas de seguridad eléctrica y electrónica
    // ============================================================
    'electricidad': {
        modulo: 'Fundamentos de Electricidad y Electrónica',
        unidadCompetencia: 'UC5',
        simuladores: {
            'ley-ohm': {
                nombre: "Ley de Ohm (PhET)",
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2', 'CE1.3'],
                ceDescripcion: 'Clasifica tipos de corriente, distingue componentes, interpreta esquemas eléctricos'
            },
            'circuit-construction-dc': {
                nombre: 'Circuit Construction Kit: DC (PhET)',
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2'],
                ceDescripcion: 'Clasifica componentes, distingue tipos de corriente'
            },
            'circuit-construction-ac': {
                nombre: 'Circuit Construction Kit: AC (PhET)',
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2'],
                ceDescripcion: 'Clasifica componentes, distingue corriente alterna'
            },
            'capacitor-lab': {
                nombre: 'Capacitor Lab: Basics (PhET)',
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2'],
                ceDescripcion: 'Clasifica componentes electrónicos, analiza circuitos'
            },
            'resistance-wire': {
                nombre: 'Resistance in a Wire (PhET)',
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2'],
                ceDescripcion: 'Clasifica componentes, distingue resistencia'
            },
            'energy-forms': {
                nombre: 'Energy Forms and Changes (PhET)',
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2'],
                ceDescripcion: 'Clasifica tipos de energía, analiza transformaciones'
            },
            'falstad': {
                nombre: 'Falstad Circuit Simulator',
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2', 'CE1.3'],
                ceDescripcion: 'Clasifica componentes, distingue circuitos, interpreta esquemas'
            },
            'wokwi-arduino': {
                nombre: 'Wokwi Arduino',
                ra: 'RA2',
                raDescripcion: 'Implementar normas básicas de seguridad eléctrica y electrónica',
                ce: ['CE2.1', 'CE2.2', 'CE2.3'],
                ceDescripcion: 'Reconoce riesgos, emplea buenas prácticas, ejecuta medidas preventivas'
            },
            'wokwi-esp32': {
                nombre: 'Wokwi ESP32',
                ra: 'RA2',
                raDescripcion: 'Implementar normas básicas de seguridad eléctrica y electrónica',
                ce: ['CE2.1', 'CE2.2', 'CE2.3'],
                ceDescripcion: 'Reconoce riesgos, emplea buenas prácticas, ejecuta medidas preventivas'
            },
            'tinkercad': {
                nombre: 'Tinkercad Circuits',
                ra: 'RA2',
                raDescripcion: 'Implementar normas básicas de seguridad eléctrica y electrónica',
                ce: ['CE2.1', 'CE2.2', 'CE2.3'],
                ceDescripcion: 'Reconoce riesgos, emplea buenas prácticas, ejecuta medidas preventivas'
            }
        }
    },

    // ============================================================
    // MÓDULO GENÉRICO 3: Ética, Legislación y Ciudadanía Digital
    // UC3: Integrar principios éticos y legales en el uso de tecnologías
    // ============================================================
    'etica-digital': {
        modulo: 'Ética, Legislación y Ciudadanía Digital',
        unidadCompetencia: 'UC3',
        simuladores: {
            'interland': {
                nombre: 'Interland',
                ra: 'RA4',
                raDescripcion: 'Promover comportamientos responsables y seguros en el uso de tecnologías',
                ce: ['CE4.1', 'CE4.2', 'CE4.3', 'CE4.4'],
                ceDescripcion: 'Distingue riesgos digitales, emplea netiqueta, participa críticamente, propone actividades'
            },
            'common-sense': {
                nombre: 'Common Sense Education',
                ra: 'RA1',
                raDescripcion: 'Analizar principios éticos relacionados con el uso responsable de tecnologías',
                ce: ['CE1.1', 'CE1.2', 'CE1.3', 'CE1.4'],
                ceDescripcion: 'Analiza casos éticos, relaciona impactos, muestra respeto a propiedad intelectual, reflexiona críticamente'
            }
        }
    },

    // ============================================================
    // SIMULADORES EXTERNOS GENERALES
    // ============================================================
    'simuladores-externos': {
        modulo: 'Simuladores Externos (Multi-módulo)',
        unidadCompetencia: 'UC1, UC2, UC3, UC4, UC5',
        simuladores: {
            'phet-ohms-law': {
                nombre: "Ohm's Law (PhET)",
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2'],
                ceDescripcion: 'Clasifica componentes eléctricos, distingue tipos de corriente'
            },
            'phet-circuit-dc': {
                nombre: 'Circuit Construction Kit: DC (PhET)',
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2'],
                ceDescripcion: 'Clasifica componentes, analiza circuitos DC'
            },
            'phet-circuit-ac': {
                nombre: 'Circuit Construction Kit: AC (PhET)',
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2'],
                ceDescripcion: 'Clasifica componentes, analiza circuitos AC'
            },
            'phet-capacitor': {
                nombre: 'Capacitor Lab: Basics (PhET)',
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2'],
                ceDescripcion: 'Clasifica componentes electrónicos'
            },
            'phet-resistance': {
                nombre: 'Resistance in a Wire (PhET)',
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2'],
                ceDescripcion: 'Clasifica componentes, analiza resistencia'
            },
            'phet-energy': {
                nombre: 'Energy Forms and Changes (PhET)',
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2'],
                ceDescripcion: 'Clasifica tipos de energía'
            },
            'wokwi-arduino-ext': {
                nombre: 'Wokwi Arduino Simulator',
                ra: 'RA2',
                raDescripcion: 'Implementar normas básicas de seguridad eléctrica',
                ce: ['CE2.1', 'CE2.2', 'CE2.3'],
                ceDescripcion: 'Reconoce riesgos, emplea buenas prácticas'
            },
            'wokwi-esp32-ext': {
                nombre: 'Wokwi ESP32 Simulator',
                ra: 'RA2',
                raDescripcion: 'Implementar normas básicas de seguridad eléctrica',
                ce: ['CE2.1', 'CE2.2', 'CE2.3'],
                ceDescripcion: 'Reconoce riesgos, emplea buenas prácticas'
            },
            'falstad-ext': {
                nombre: 'Falstad Circuit Simulator',
                ra: 'RA1',
                raDescripcion: 'Analizar principios fundamentales de la electricidad',
                ce: ['CE1.1', 'CE1.2', 'CE1.3'],
                ceDescripcion: 'Clasifica componentes, interpreta esquemas'
            }
        }
    }
};

// ============================================================
// 🎯 FUNCIONES AUXILIARES PARA CONSULTAR EL MAPEO
// ============================================================

/**
 * Obtiene el mapeo curricular de un simulador específico
 * @param {string} moduloId - ID del módulo (ej: 'fundamentos-tic')
 * @param {string} simuladorId - ID del simulador (ej: 'scratch')
 * @returns {Object|null} - Objeto con RA, CE y descripciones, o null si no existe
 */
function obtenerMapeoSimulador(moduloId, simuladorId) {
    const modulo = mapeoCurricular[moduloId];
    if (!modulo || !modulo.simuladores[simuladorId]) {
        return null;
    }
    return {
        modulo: modulo.modulo,
        unidadCompetencia: modulo.unidadCompetencia,
        ...modulo.simuladores[simuladorId]
    };
}

/**
 * Obtiene todos los simuladores que cubren un RA específico
 * @param {string} ra - Código del RA (ej: 'RA1')
 * @returns {Array} - Lista de simuladores que cubren ese RA
 */
function obtenerSimuladoresPorRA(ra) {
    const resultados = [];
    Object.keys(mapeoCurricular).forEach(moduloId => {
        const modulo = mapeoCurricular[moduloId];
        Object.keys(modulo.simuladores).forEach(simId => {
            const sim = modulo.simuladores[simId];
            if (sim.ra === ra) {
                resultados.push({
                    moduloId,
                    simuladorId: simId,
                    ...sim,
                    moduloNombre: modulo.modulo,
                    unidadCompetencia: modulo.unidadCompetencia
                });
            }
        });
    });
    return resultados;
}

/**
 * Obtiene todos los simuladores que cubren un CE específico
 * @param {string} ce - Código del CE (ej: 'CE2.1')
 * @returns {Array} - Lista de simuladores que cubren ese CE
 */
function obtenerSimuladoresPorCE(ce) {
    const resultados = [];
    Object.keys(mapeoCurricular).forEach(moduloId => {
        const modulo = mapeoCurricular[moduloId];
        Object.keys(modulo.simuladores).forEach(simId => {
            const sim = modulo.simuladores[simId];
            if (sim.ce.includes(ce)) {
                resultados.push({
                    moduloId,
                    simuladorId: simId,
                    ...sim,
                    moduloNombre: modulo.modulo,
                    unidadCompetencia: modulo.unidadCompetencia
                });
            }
        });
    });
    return resultados;
}

/**
 * Obtiene estadísticas de cobertura curricular
 * @returns {Object} - Estadísticas de cobertura
 */
function obtenerEstadisticasCobertura() {
    const stats = {
        totalSimuladores: 0,
        totalRA: new Set(),
        totalCE: new Set(),
        porModulo: {}
    };

    Object.keys(mapeoCurricular).forEach(moduloId => {
        const modulo = mapeoCurricular[moduloId];
        stats.porModulo[moduloId] = {
            nombre: modulo.modulo,
            uc: modulo.unidadCompetencia,
            simuladores: Object.keys(modulo.simuladores).length,
            ra: new Set(),
            ce: new Set()
        };

        Object.values(modulo.simuladores).forEach(sim => {
            stats.totalSimuladores++;
            stats.totalRA.add(sim.ra);
            stats.porModulo[moduloId].ra.add(sim.ra);
            sim.ce.forEach(ce => {
                stats.totalCE.add(ce);
                stats.porModulo[moduloId].ce.add(ce);
            });
        });
    });

    return {
        totalSimuladores: stats.totalSimuladores,
        totalRA: stats.totalRA.size,
        totalCE: stats.totalCE.size,
        porModulo: Object.keys(stats.porModulo).map(id => ({
            ...stats.porModulo[id],
            ra: stats.porModulo[id].ra.size,
            ce: stats.porModulo[id].ce.size
        }))
    };
}

// Exportar para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        mapeoCurricular,
        obtenerMapeoSimulador,
        obtenerSimuladoresPorRA,
        obtenerSimuladoresPorCE,
        obtenerEstadisticasCobertura
    };
}