/**
 * CONSTRUCTOR DE RUTAS DE BANCOS DE PREGUNTAS
 * Versión definitiva - maneja todos los formatos posibles
 */

/**
 * Construye la ruta del banco de preguntas a partir del bancoId
 * @param {string} bancoId - Ej: "gen-001-1ero-trimestre-1" o "gen-002-1ero-trimestre-1-tema1"
 * @returns {string} Ruta relativa al archivo .js
 */
export function construirRutaBanco(bancoId) {
  if (!bancoId || typeof bancoId !== 'string') {
    throw new Error(`bancoPreguntasId inválido: "${bancoId}"`);
  }

  const partes = bancoId.split('-');
  console.log(`🔍 Analizando bancoId: "${bancoId}" → ${partes.length} partes:`, partes);

  // ✅ FORMATO 1: 6 partes (con tema específico)
  // Ej: "gen-002-1ero-trimestre-1-tema1"
  if (partes.length === 6) {
    const modulo = `${partes[0]}-${partes[1]}`;  // "gen-002"
    const nivel = partes[2];                      // "1ero"
    const periodo = `${partes[3]}-${partes[4]}`;  // "trimestre-1"
    const tema = partes[5];                       // "tema1"
    const ruta = `../evaluaciones/por-tema/${modulo}/${nivel}-${periodo}-${tema}.js`;
    console.log(`✅ Formato detectado: CON tema → ${ruta}`);
    return ruta;
  }

  // ✅ FORMATO 2: 5 partes (sin tema, banco único por trimestre)
  // Ej: "gen-001-1ero-trimestre-1"
  if (partes.length === 5) {
    const modulo = `${partes[0]}-${partes[1]}`;  // "gen-001"
    const nivel = partes[2];                      // "1ero"
    const periodo = `${partes[3]}-${partes[4]}`;  // "trimestre-1"
    const ruta = `../evaluaciones/por-tema/${modulo}/${nivel}-${periodo}.js`;
    console.log(`✅ Formato detectado: SIN tema → ${ruta}`);
    return ruta;
  }

  // ✅ FORMATO 3: 7+ partes (futuros formatos complejos)
  // Ej: "esp-001-2do-trimestre-2-tema3-v2"
  if (partes.length >= 7) {
    const modulo = `${partes[0]}-${partes[1]}`;
    const resto = partes.slice(2).join('-');
    const ruta = `../evaluaciones/por-tema/${modulo}/${resto}.js`;
    console.log(`✅ Formato detectado: COMPLEJO → ${ruta}`);
    return ruta;
  }

  // ❌ FORMATO NO RECONOCIDO
  throw new Error(`Formato de bancoPreguntasId no reconocido: "${bancoId}" (tiene ${partes.length} partes, se esperan 5, 6 o más)`);
}

/**
 * Carga dinámicamente un banco de preguntas
 * @param {string} bancoId 
 * @returns {Promise<Object>} El objeto del banco de preguntas
 */
export async function cargarBancoPreguntas(bancoId) {
  const ruta = construirRutaBanco(bancoId);
  
  try {
    console.log(`📥 Cargando banco desde: ${ruta}`);
    const modulo = await import(ruta);
    const exportedValues = Object.values(modulo);
    
    const banco = exportedValues.find(val => val.preguntas && Array.isArray(val.preguntas));
    
    if (!banco) {
      throw new Error(`El archivo existe pero no contiene un banco válido (debe exportar un objeto con propiedad "preguntas")`);
    }
    
    console.log(`✅ Banco cargado: ${banco.preguntas.length} preguntas disponibles`);
    return banco;
    
  } catch (error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('404')) {
      throw new Error(`No se encontró el archivo en: ${ruta}\n\nVerifica que:\n1. El archivo existe en esa ruta\n2. El nombre coincide exactamente\n3. El servidor local está corriendo`);
    }
    throw error;
  }
}