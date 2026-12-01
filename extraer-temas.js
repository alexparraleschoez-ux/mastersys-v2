// ============================================================
// 🔧 EXTRAER TEMAS REALES de data/contenido -> datos-temas.js
// Uso: node extraer-temas.js   (en la raíz del proyecto)
// ============================================================
const fs = require('fs');
const path = require('path');

const RAIZ = __dirname;
const DIR_CONTENIDO = path.join(RAIZ, 'data', 'contenido');

// Código de carpeta -> clave usada en datos-curriculares.js
const MAPA_MODULOS = {
    'gen-001': 'fundamentos-tic',
    'gen-002': 'pensamiento-computacional',
    'gen-003': 'etica-digital',
    'esp-001': 'sistemas-operativos',
    'esp-002': 'mantenimiento',
    'esp-003': 'redes',
    'esp-004': 'soporte-tecnico',
    'esp-005': 'electricidad'
};

// Palabras clave por RA (para autodetectar a qué RA pertenece cada tema)
const CLAVES_RA = {
    'fundamentos-tic': {
        RA1: ['evolución', 'evolucion', 'historia', 'hitos', 'generaciones', 'generacion', 'impacto', 'sociedad', 'eras'],
        RA2: ['hardware', 'arquitectura', 'componentes', 'software', 'sistema informático', 'sistema informatica', 'cpu', 'placa', 'memoria'],
        RA3: ['sistema operativo', 'sistemas operativos', 'windows', 'linux', 'archivos', 'carpetas', 'comandos', 'administración', 'administracion', 'particiones', 'licencias'],
        RA4: ['electricidad', 'electrónica', 'electronica', 'circuitos', 'lógica digital', 'logica digital', 'esquemas', 'protoboard', 'multímetro', 'multimetro'],
        RA5: ['redes', 'lan', 'wan', 'wlan', 'topología', 'topologia', 'protocolos', 'switch', 'router', 'ip', 'cableado', 'wifi', 'inalámbrica', 'inalamica'],
        RA6: ['información digital', 'informacion digital', 'gestión', 'gestion', 'almacenamiento', 'protección de datos', 'proteccion de datos', 'nube', 'compartir', 'seguridad', 'backup', 'cifrado']
    },
    'pensamiento-computacional': {
        RA1: ['lógica', 'logica', 'booleana', 'conjuntos', 'sistemas numéricos', 'sistemas numericos', 'tablas de verdad', 'binario', 'decimal', 'hexadecimal', 'octal', 'proporciones'],
        RA2: ['algoritmo', 'diagrama de flujo', 'pseudocódigo', 'pseudocodigo', 'secuencial', 'descomposición', 'descomposicion'],
        RA3: ['programación', 'programacion', 'código', 'codigo', 'clases', 'objetos', 'herencia', 'polimorfismo', 'vectores', 'listas', 'matrices', 'python', 'java', 'c++'],
        RA4: ['interfaz', 'gui', 'usabilidad', 'accesibilidad', 'eventos', 'diseño web', 'diseno web', 'html', 'css', 'javascript'],
        RA5: ['metodología', 'metodologia', 'scrum', 'ágil', 'agil', 'kanban', 'colaboración', 'colaboracion', 'documentación del proyecto', 'ciclo de vida', 'fases']
    },
    'etica-digital': {
        RA1: ['ética', 'etica', 'moral', 'dilema', 'principios', 'propiedad intelectual', 'derechos de autor', 'reflexión', 'reflexion'],
        RA2: ['licencia', 'piratería', 'pirateria', 'legal', 'lícito', 'licito', 'ilícito', 'ilicito', 'plagio', 'software libre', 'freeware', 'shareware'],
        RA3: ['datos personales', 'privacidad', 'protección de datos', 'proteccion de datos', 'confidencial', 'ley orgánica', 'ley organica', 'lopd', 'información sensible', 'informacion sensible'],
        RA4: ['ciudadanía', 'ciudadania', 'netiqueta', 'ciberacoso', 'acoso', 'riesgo', 'responsable', 'comportamiento', 'redes sociales', 'cultura digital']
    },
    'sistemas-operativos': {
        RA1: ['especificaciones', 'componentes', 'hardware', 'software', 'requerimientos', 'compatibilidad', 'licencias', 'configuraciones'],
        RA2: ['instalación', 'instalacion', 'instalar', 'sistema operativo', 'particiones', 'formato', 'boot', 'arranque', 'preparación', 'preparacion', 'rendimiento'],
        RA3: ['actualización', 'actualizacion', 'parches', 'versiones', 'mantenimiento del sistema', 'post-actualización', 'postactualizacion', 'trazabilidad']
    },
    'mantenimiento': {
        RA1: ['eléctricas', 'electricas', 'electrónicas', 'electronicas', 'comprobación', 'comprobacion', 'funcionalidad', 'condiciones', 'verificación', 'verificacion'],
        RA2: ['instalación física', 'instalacion fisica', 'ensamblaje', 'montaje', 'periféricos', 'perifericos', 'dispositivos', 'encendido', 'reconocimiento'],
        RA3: ['preventivo', 'limpieza', 'desgaste', 'polvo', 'ventilación', 'ventilacion', 'firmware', 'controladores', 'lubricación', 'lubricacion'],
        RA4: ['correctivo', 'fallas', 'diagnóstico', 'diagnostico', 'sustitución', 'sustitucion', 'reparación', 'reparacion', 'componentes defectuosos', 'estabilidad'],
        RA5: ['informe', 'informes', 'documentación', 'documentacion', 'reporte', 'registro', 'recomendaciones', 'formatos']
    },
    'redes': {
        RA1: ['puntos de red', 'categorías', 'categorias', 'diagnóstico', 'diagnostico', 'estándares', 'estandares', 'registro', 'calidad de señal', 'conectividad'],
        RA2: ['fallas', 'comandos', 'ping', 'tracert', 'ipconfig', 'análisis', 'analisis', 'causas', 'afectación', 'afectacion', 'degradación', 'degradacion'],
        RA3: ['restablecimiento', 'corrección', 'correcion', 'reconfiguración', 'reconfiguracion', 'dhcp', 'router', 'switch', 'reterminación', 'reterminacion', 'cobertura', 'punto de acceso'],
        RA4: ['reportes', 'documentar', 'evidencias', 'recomendaciones preventivas', 'formato institucional']
    },
    'soporte-tecnico': {
        RA1: ['incidencias', 'tickets', 'clasificación', 'clasificacion', 'severidad', 'priorización', 'priorizacion', 'impacto', 'reportadas'],
        RA2: ['soporte remoto', 'presencial', 'acceso remoto', 'escritorio remoto', 'vpn', 'resolución', 'resolucion', 'deriva', 'herramientas de diagnóstico'],
        RA3: ['pruebas funcionales', 'verificación', 'verificacion', 'validación', 'validacion', 'comprobación', 'comprobacion', 'operatividad'],
        RA4: ['atención al usuario', 'atencion al usuario', 'comunicación', 'comunicacion', 'empatía', 'empatia', 'netiqueta', 'historial', 'seguimiento']
    },
    'electricidad': {
        RA1: ['corriente', 'voltaje', 'tensión', 'tension', 'resistencia', 'potencia', 'ohm', 'circuitos', 'componentes', 'esquemas', 'símbolos', 'simbolos', 'dc', 'ac', 'semiconductores', 'diodos', 'transistores'],
        RA2: ['seguridad eléctrica', 'seguridad electrica', 'riesgos', 'epp', 'descargas', 'cortocircuitos', 'prevention', 'prevención', 'prevencion', 'desconexión', 'desconexion', 'estática', 'estatica'],
        RA3: ['instalación eléctrica', 'instalacion electrica', 'puesta a tierra', 'toma de tierra', 'ups', 'estabilizador', 'fusibles', 'disyuntores', 'inspección', 'inspeccion', 'cables'],
        RA4: ['protección', 'proteccion', 'protectores de voltaje', 'canalización', 'canalizacion', 'rotulación', 'rotulacion', 'señalización', 'senalizacion', 'contingencia', 'simulacro', 'multímetro', 'multimetro', 'extintores']
    }
};

// Recorrer recursivamente .js dentro de data/contenido
function archivosJS(dir) {
    let out = [];
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) out = out.concat(archivosJS(p));
        else if (e.name.endsWith('.js')) out.push(p);
    }
    return out;
}

const temasPorModulo = {};
Object.values(MAPA_MODULOS).forEach(k => temasPorModulo[k] = []);

const regexTema = /id:\s*['"`]([a-z]+-\d+-[a-z0-9-]+)['"`][\s\S]*?título:\s*['"`]([^'"`]+)['"`]/g;

for (const archivo of archivosJS(DIR_CONTENIDO)) {
    const contenido = fs.readFileSync(archivo, 'utf8');
    let m;
    while ((m = regexTema.exec(contenido)) !== null) {
        const id = m[1];
        const titulo = m[2].trim();
        const codModulo = id.match(/^([a-z]+-\d+)/);
        if (!codModulo) continue;
        const clave = MAPA_MODULOS[codModulo[1]];
        if (!clave) continue;

        // Detectar RA por palabras clave (en título + primeras líneas)
        const texto = titulo.toLowerCase();
        const mapa = CLAVES_RA[clave] || {};
        let mejorRA = null, mejorPuntaje = 0;
        for (const [ra, palabras] of Object.entries(mapa)) {
            const puntos = palabras.filter(p => texto.includes(p)).length;
            if (puntos > mejorPuntaje) { mejorPuntaje = puntos; mejorRA = ra; }
        }
        // Si no detecta, usar RA según el número de unidad del id (gen-001-t1 -> RA1)
        if (!mejorRA) {
            const uni = id.match(/-t(\d+)-/);
            mejorRA = uni ? 'RA' + uni[1] : 'RA1';
        }

        temasPorModulo[clave].push({ id, nombre: titulo, ra: mejorRA });
    }
}

// Ordenar por id y deduplicar
for (const clave of Object.keys(temasPorModulo)) {
    const vistos = new Set();
    temasPorModulo[clave] = temasPorModulo[clave]
        .sort((a, b) => a.id.localeCompare(b.id))
        .filter(t => !vistos.has(t.id) && vistos.add(t.id));
}

// Generar datos-temas.js
let salida = '// ============================================================\n';
salida += '// 📚 TEMAS REALES DE LA PLATAFORMA (data/contenido)\n';
salida += '// Generado automáticamente por extraer-temas.js\n';
salida += '// Fecha: ' + new Date().toLocaleString('es-EC') + '\n';
salida += '// ============================================================\n\n';
salida += 'const datosTemas = {\n';

for (const [clave, temas] of Object.entries(temasPorModulo)) {
    const total = temas.length;
    salida += '\n    // ' + clave + ' — ' + total + ' temas\n';
    salida += "    '" + clave + "': [\n";
    temas.forEach(t => {
        const nombreEsc = t.nombre.replace(/'/g, "\\'");
        salida += "        { id: '" + t.id + "', nombre: '" + nombreEsc + "', ra: '" + t.ra + "' },\n";
    });
    salida += '    ]\n';
}

salida += '};\n\nwindow.datosTemas = datosTemas;\n';

fs.writeFileSync(path.join(RAIZ, 'datos-temas.js'), salida, 'utf8');

// Resumen por consola
console.log('✅ datos-temas.js generado con los temas REALES de la plataforma:\n');
let granTotal = 0;
for (const [clave, temas] of Object.entries(temasPorModulo)) {
    granTotal += temas.length;
    console.log('  ' + clave + ': ' + temas.length + ' temas');
    if (temas[0]) console.log('     Ej: ' + temas[0].id + ' → "' + temas[0].nombre + '" (' + temas[0].ra + ')');
}
console.log('\n  TOTAL: ' + granTotal + ' temas');