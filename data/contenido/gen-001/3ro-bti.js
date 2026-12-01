/**
 * CONTENIDO: GEN-001 | 1ERO BTI | TRIMESTRE 3
 * Módulo: Fundamentos de las TIC
 * Total: 10 Temas - Sociedad Digital y Futuro
 */

// ═══════════════════════════════════════════════════════
// TEMA 1: La Sociedad de la Información
// ═══════════════════════════════════════════════════════
const tema1 = {
  id: "gen-001-t3-t1",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "La Sociedad de la Información",
  introduccion: `La Sociedad de la Información es aquella donde la creación, distribución y manipulación de información se ha convertido en la actividad económica y cultural más importante. Las TIC son su columna vertebral.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El 90% de todos los datos existentes en el mundo fueron creados en los últimos 2 años. Cada día se generan 2.5 quintillones de bytes de datos."
  },
  paraQueSirve: `• Comprender el mundo digital en que vivimos.
• Analizar el impacto de las TIC en la sociedad.
• Identificar oportunidades en la economía digital.
• Ser un ciudadano digital informado.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "1.1 ¿Qué es la Sociedad de la Información?",
        contenido: `<p>Sociedad donde la información es el recurso más valioso y las TIC son la infraestructura principal.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Economía del conocimiento:</strong> El saber vale más que los recursos físicos.</li>
            <li><strong>Globalización:</strong> Conectividad mundial en tiempo real.</li>
            <li><strong>Democratización:</strong> Acceso a información para todos.</li>
          </ul>`
      },
      {
        titulo: "1.2 Características Principales",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Ubicuidad:</strong> Información disponible en cualquier lugar y momento.</li>
            <li><strong>Inmediatez:</strong> Comunicación en tiempo real.</li>
            <li><strong>Interactividad:</strong> Usuario como creador, no solo consumidor.</li>
            <li><strong>Multimedia:</strong> Texto, audio, video integrados.</li>
            <li><strong>Personalización:</strong> Contenido adaptado a cada usuario.</li>
          </ol>`
      },
      {
        titulo: "1.3 Impacto en Ecuador",
        contenido: `<p>Ecuador ha avanzado en la transformación digital:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Agenda Digital Ecuador 2021-2025:</strong> Plan nacional de digitalización.</li>
            <li><strong>Cobertura de internet:</strong> 72% de la población (2023).</li>
            <li><strong>Gobierno digital:</strong> Trámites en línea en crecimiento.</li>
            <li><strong>Desafíos:</strong> Brecha digital urbano-rural, ciberseguridad.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Información como recurso clave", explicacion: "Más valiosa que el petróleo en el siglo XXI." },
    { titulo: "Conectividad global", explicacion: "Internet conecta a miles de millones." },
    { titulo: "Economía digital en crecimiento", explicacion: "Representa el 15% del PIB mundial." },
    { titulo: "Transformación del trabajo", explicacion: "Teletrabajo y empleos digitales." },
    { titulo: "Nuevas formas de aprendizaje", explicacion: "Educación online y MOOCs." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Acceso al conocimiento", explicacion: "Información disponible para todos." },
      { titulo: "Innovación acelerada", explicacion: "Ideas se comparten globalmente." },
      { titulo: "Nuevas oportunidades", explicacion: "Empleos y negocios digitales." },
      { titulo: "Conectividad social", explicacion: "Comunicación sin fronteras." }
    ],
    desventajas: [
      { titulo: "Sobrecarga informativa", explicacion: "Demasiada información abruma." },
      { titulo: "Desigualdad digital", explicacion: "No todos tienen el mismo acceso." },
      { titulo: "Pérdida de privacidad", explicacion: "Datos personales expuestos." },
      { titulo: "Dependencia tecnológica", explicacion: "Vulnerabilidad ante fallos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Sociedad Industrial vs Sociedad de la Información",
    columnas: ["Aspecto", "Industrial", "Información"],
    filas: [
      ["Recurso clave", "Materia prima", "Información"],
      ["Trabajo principal", "Manufactura", "Conocimiento"],
      ["Tecnología", "Máquina de vapor", "Computadora/Internet"],
      ["Organización", "Jerárquica", "En red"],
      ["Educación", "Presencial", "Híbrida/Online"]
    ]
  },
  videos: [
    { titulo: "Sociedad de la Información", url: "https://www.youtube.com/watch?v=ejemplo_r3_t1_v1", duracion: "12:30" },
    { titulo: "Economía Digital en Ecuador", url: "https://www.youtube.com/watch?v=ejemplo_r3_t1_v2", duracion: "15:45" },
    { titulo: "Big Data y Sociedad", url: "https://www.youtube.com/watch?v=ejemplo_r3_t1_v3", duracion: "10:20" },
    { titulo: "El Futuro del Trabajo", url: "https://www.youtube.com/watch?v=ejemplo_r3_t1_v4", duracion: "18:15" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-3-tema1", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 2: Brecha Digital en Ecuador y Latinoamérica
// ═══════════════════════════════════════════════════════
const tema2 = {
  id: "gen-001-t3-t2",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Brecha Digital en Ecuador y Latinoamérica",
  introduccion: `La brecha digital es la desigualdad en el acceso, uso y aprovechamiento de las TIC entre diferentes grupos sociales. En Ecuador y Latinoamérica, esta brecha es un desafío crítico para el desarrollo.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "En Ecuador, el 85% de hogares urbanos tiene internet, pero solo el 45% de hogares rurales. Esta diferencia del 40% es la brecha digital que debemos cerrar."
  },
  paraQueSirve: `• Comprender las desigualdades digitales.
• Identificar oportunidades para cerrar la brecha.
• Proponer soluciones tecnológicas inclusivas.
• Trabajar en proyectos de impacto social.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "2.1 Tipos de Brecha Digital",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Brecha de acceso:</strong> Quién tiene y quién no tiene internet/dispositivos.</li>
            <li><strong>Brecha de uso:</strong> Quién sabe usar la tecnología y quién no.</li>
            <li><strong>Brecha de aprovechamiento:</strong> Quién usa la tecnología para mejorar su vida y quién no.</li>
          </ol>`
      },
      {
        titulo: "2.2 La Brecha en Ecuador",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Urbano vs Rural:</strong> 85% vs 45% de conectividad.</li>
            <li><strong>Ingresos:</strong> Hogares ricos tienen 3x más dispositivos.</li>
            <li><strong>Educación:</strong> Estudiantes universitarios vs primaria.</li>
            <li><strong>Edad:</strong> Jóvenes vs adultos mayores.</li>
            <li><strong>Género:</strong> Diferencias en acceso y uso.</li>
          </ul>`
      },
      {
        titulo: "2.3 Iniciativas para Cerrar la Brecha",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Infraestructura:</strong> Fibra óptica rural, satélites (Starlink).</li>
            <li><strong>Educación digital:</strong> Programas de alfabetización tecnológica.</li>
            <li><strong>Dispositivos accesibles:</strong> Computadoras de bajo costo.</li>
            <li><strong>Contenido local:</strong> Información en lenguas indígenas.</li>
            <li><strong>Políticas públicas:</strong> Internet como derecho humano.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Multidimensional", explicacion: "No es solo acceso, también uso y aprovechamiento." },
    { titulo: "Geográfica", explicacion: "Urbano vs rural es la mayor diferencia." },
    { titulo: "Económica", explicacion: "Ingresos determinan acceso a tecnología." },
    { titulo: "Generacional", explicacion: "Jóvenes vs adultos mayores." },
    { titulo: "De género", explicacion: "Mujeres con menor acceso en algunas regiones." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Identifica problemas", explicacion: "Permite enfocar recursos donde más se necesitan." },
      { titulo: "Guía políticas públicas", explicacion: "Informa decisiones gubernamentales." },
      { titulo: "Oportunidad de negocio", explicacion: "Mercados desatendidos son oportunidades." },
      { titulo: "Impacto social", explicacion: "Cerrar la brecha mejora vidas." }
    ],
    desventajas: [
      { titulo: "Costo de solución", explicacion: "Infraestructura rural es cara." },
      { titulo: "Tiempo largo", explicacion: "Cerrar la brecha toma décadas." },
      { titulo: "Resistencia cultural", explicacion: "Algunos rechazan la tecnología." },
      { titulo: "Mantenimiento", explicacion: "No basta instalar, hay que mantener." }
    ]
  },
  cuadroComparativo: {
    titulo: "Brecha Digital en Latinoamérica (2023)",
    columnas: ["País", "Penetración Internet", "Brecha Urbano-Rural", "Iniciativa Destacada"],
    filas: [
      ["Uruguay", "87%", "15%", "Plan Ceibal (1 laptop por niño)"],
      ["Chile", "85%", "20%", "Fibra óptica nacional"],
      ["Ecuador", "72%", "40%", "Agenda Digital 2025"],
      ["Colombia", "70%", "35%", "Centros Digitales rurales"],
      ["Bolivia", "55%", "50%", "Internet satelital rural"]
    ]
  },
  videos: [
    { titulo: "Brecha Digital en Latinoamérica", url: "https://www.youtube.com/watch?v=ejemplo_r3_t2_v1", duracion: "14:20" },
    { titulo: "Internet Rural en Ecuador", url: "https://www.youtube.com/watch?v=ejemplo_r3_t2_v2", duracion: "11:35" },
    { titulo: "Alfabetización Digital", url: "https://www.youtube.com/watch?v=ejemplo_r3_t2_v3", duracion: "09:50" },
    { titulo: "Tecnología para Todos", url: "https://www.youtube.com/watch?v=ejemplo_r3_t2_v4", duracion: "16:40" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-3-tema2", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 3: Legislación TIC en Ecuador
// ═══════════════════════════════════════════════════════
const tema3 = {
  id: "gen-001-t3-t3",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Legislación TIC en Ecuador",
  introduccion: `Ecuador cuenta con un marco legal que regula el uso de tecnologías de información, protege datos personales, tipifica delitos informáticos y establece derechos digitales para los ciudadanos.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Ecuador fue el primer país del mundo en reconocer los Derechos de la Naturaleza en su Constitución (2008), y en 2021 se convirtió en uno de los primeros de Latinoamérica en tener una Ley de Protección de Datos Personales."
  },
  paraQueSirve: `• Conocer tus derechos digitales como ciudadano.
• Cumplir la ley en tu trabajo como técnico.
• Proteger datos personales de clientes.
• Evitar sanciones legales por mal uso de TIC.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "3.1 Ley Orgánica de Protección de Datos Personales (2021)",
        contenido: `<p>Regula el tratamiento de datos personales en Ecuador.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Derechos ARCO:</strong> Acceso, Rectificación, Cancelación, Oposición.</li>
            <li><strong>Consentimiento:</strong> Obligatorio para tratar datos.</li>
            <li><strong>Responsable:</strong> Quien decide sobre los datos.</li>
            <li><strong>Encargado:</strong> Quien procesa los datos por cuenta del responsable.</li>
            <li><strong>Sanciones:</strong> Multas de $1,000 a $250,000.</li>
          </ul>`
      },
      {
        titulo: "3.2 Ley de Comercio Electrónico (2002)",
        contenido: `<p>Regula las transacciones comerciales electrónicas en Ecuador.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Firma electrónica:</strong> Validez legal de documentos digitales.</li>
            <li><strong>Mensajes de datos:</strong> Emails y documentos digitales tienen validez.</li>
            <li><strong>Proveedores de servicios:</strong> Responsabilidades legales.</li>
            <li><strong>Delitos:</strong> Fraude electrónico, acceso no autorizado.</li>
          </ul>`
      },
      {
        titulo: "3.3 COIP: Delitos Informáticos",
        contenido: `<p>El Código Orgánico Integral Penal tipifica delitos tecnológicos:</p>
          <ol style="padding-left: 1.5rem;">
            <li><strong>Acceso no autorizado:</strong> Hackear sistemas ajenos (1-3 años prisión).</li>
            <li><strong>Interceptación de datos:</strong> Capturar información privada (3-5 años).</li>
            <li><strong>Daño informático:</strong> Destruir datos o sistemas (3-5 años).</li>
            <li><strong>Suplantación de identidad:</strong> Hacerse pasar por otro (1-3 años).</li>
            <li><strong>Ciberacoso:</strong> Hostigamiento digital (1-3 años).</li>
          </ol>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Protege al ciudadano", explicacion: "Derechos claros sobre sus datos personales." },
    { titulo: "Sanciona delitos", explicacion: "Penas de prisión para delitos informáticos." },
    { titulo: "Regula el comercio", explicacion: "Transacciones electrónicas con validez legal." },
    { titulo: "Actualizada", explicacion: "Se adapta a nuevas realidades tecnológicas." },
    { titulo: "Aplicable a todos", explicacion: "Ciudadanos, empresas y gobierno." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Seguridad jurídica", explicacion: "Reglas claras para todos." },
      { titulo: "Protección de datos", explicacion: "Derechos ARCO garantizados." },
      { titulo: "Combate delitos", explicacion: "Herramientas legales contra ciberdelincuentes." },
      { titulo: "Fomenta confianza", explicacion: "Ciudadanos confían más en lo digital." }
    ],
    desventajas: [
      { titulo: "Desconocimiento", explicacion: "Muchos no conocen sus derechos." },
      { titulo: "Fiscalización limitada", explicacion: "Pocos recursos para investigar delitos." },
      { titulo: "Actualización constante", explicacion: "La ley debe seguir el ritmo tecnológico." },
      { titulo: "Burocracia", explicacion: "Trámites legales pueden ser lentos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Delitos Informáticos en Ecuador",
    columnas: ["Delito", "Descripción", "Pena"],
    filas: [
      ["Acceso no autorizado", "Hackear sistemas", "1-3 años"],
      ["Interceptación de datos", "Capturar información privada", "3-5 años"],
      ["Daño informático", "Destruir datos/sistemas", "3-5 años"],
      ["Suplantación de identidad", "Hacerse pasar por otro", "1-3 años"],
      ["Ciberacoso", "Hostigamiento digital", "1-3 años"],
      ["Pornovenganza", "Difusión de contenido íntimo", "1-3 años"]
    ]
  },
  videos: [
    { titulo: "Ley de Protección de Datos Ecuador", url: "https://www.youtube.com/watch?v=ejemplo_r3_t3_v1", duracion: "16:20" },
    { titulo: "Delitos Informáticos en Ecuador", url: "https://www.youtube.com/watch?v=ejemplo_r3_t3_v2", duracion: "13:45" },
    { titulo: "Derechos ARCO Explicados", url: "https://www.youtube.com/watch?v=ejemplo_r3_t3_v3", duracion: "10:30" },
    { titulo: "Firma Electrónica en Ecuador", url: "https://www.youtube.com/watch?v=ejemplo_r3_t3_v4", duracion: "08:50" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-3-tema3", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 4: Ciudadanía Digital
// ═══════════════════════════════════════════════════════
const tema4 = {
  id: "gen-001-t3-t4",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Ciudadanía Digital y Derechos Digitales",
  introduccion: `Ser ciudadano digital implica tener derechos y responsabilidades en el mundo online. Conocer estos derechos es fundamental para participar plenamente en la sociedad digital moderna.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "En 2016, la ONU declaró que el acceso a internet es un derecho humano fundamental. Esto significa que los gobiernos deben garantizar el acceso a internet a todos sus ciudadanos."
  },
  paraQueSirve: `• Conocer tus derechos en el mundo digital.
• Ejercer una ciudadanía digital responsable.
• Proteger tu privacidad y datos personales.
• Participar en la democracia digital.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "4.1 ¿Qué es la Ciudadanía Digital?",
        contenido: `<p>Normas de comportamiento responsable y apropiado respecto al uso de la tecnología.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>9 elementos:</strong> Acceso digital, comercio digital, comunicación digital, alfabetización digital, etiqueta digital, ley digital, derechos digitales, salud digital, seguridad digital.</li>
          </ul>`
      },
      {
        titulo: "4.2 Derechos Digitales Fundamentales",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Derecho al acceso:</strong> Internet como derecho humano.</li>
            <li><strong>Derecho a la privacidad:</strong> Protección de datos personales.</li>
            <li><strong>Derecho al olvido:</strong> Eliminar información personal obsoleta.</li>
            <li><strong>Derecho a la neutralidad de red:</strong> Todos los datos tratados igual.</li>
            <li><strong>Derecho a la portabilidad:</strong> Llevar tus datos entre servicios.</li>
          </ol>`
      },
      {
        titulo: "4.3 Responsabilidades del Ciudadano Digital",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li>Respetar la privacidad de otros</li>
            <li>No compartir información falsa</li>
            <li>No participar en ciberacoso</li>
            <li>Respetar la propiedad intelectual</li>
            <li>Usar la tecnología de forma ética</li>
            <li>Proteger datos personales propios y ajenos</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Universal", explicacion: "Aplica a todos los usuarios de internet." },
    { titulo: "Evolucionando", explicacion: "Nuevos derechos surgen con la tecnología." },
    { titulo: "Interdependiente", explicacion: "Derechos y responsabilidades van juntos." },
    { titulo: "Global", explicacion: "Reconocido internacionalmente." },
    { titulo: "Exigible", explicacion: "Se pueden reclamar legalmente." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Protección legal", explicacion: "Derechos respaldados por ley." },
      { titulo: "Participación democrática", explicacion: "Voz en decisiones digitales." },
      { titulo: "Empoderamiento", explicacion: "Ciudadanos informados y activos." },
      { titulo: "Inclusión", explicacion: "Todos pueden participar en lo digital." }
    ],
    desventajas: [
      { titulo: "Desconocimiento", explicacion: "Muchos no conocen sus derechos." },
      { titulo: "Difícil de hacer cumplir", explicacion: "Internet es global, leyes son locales." },
      { titulo: "Conflicto con seguridad", explicacion: "Privacidad vs seguridad nacional." },
      { titulo: "Evolución rápida", explicacion: "La ley va detrás de la tecnología." }
    ]
  },
  cuadroComparativo: {
    titulo: "Derechos vs Responsabilidades Digitales",
    columnas: ["Derecho", "Responsabilidad Correspondiente"],
    filas: [
      ["Acceso a internet", "Usarlo de forma responsable"],
      ["Privacidad de datos", "Proteger datos de otros"],
      ["Libertad de expresión", "No difundir odio o fake news"],
      ["Propiedad intelectual", "Respetar derechos de autor"],
      ["Olvido digital", "No compartir info obsoleta de otros"]
    ]
  },
  videos: [
    { titulo: "Ciudadanía Digital Explicada", url: "https://www.youtube.com/watch?v=ejemplo_r3_t4_v1", duracion: "11:40" },
    { titulo: "Tus Derechos en Internet", url: "https://www.youtube.com/watch?v=ejemplo_r3_t4_v2", duracion: "09:25" },
    { titulo: "Neutralidad de la Red", url: "https://www.youtube.com/watch?v=ejemplo_r3_t4_v3", duracion: "13:15" },
    { titulo: "Derecho al Olvido Digital", url: "https://www.youtube.com/watch?v=ejemplo_r3_t4_v4", duracion: "08:50" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-3-tema4", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 5: Identidad y Reputación Digital
// ═══════════════════════════════════════════════════════
const tema5 = {
  id: "gen-001-t3-t5",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Identidad y Reputación Digital",
  introduccion: `Tu identidad digital es el rastro que dejas en internet: publicaciones, comentarios, fotos, likes. Tu reputación digital es cómo te perciben otros basado en ese rastro. Ambos son permanentes y pueden afectar tu futuro.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El 70% de los reclutadores de empresas revisan el perfil de redes sociales de los candidatos antes de contratar. Una publicación inapropiada puede costarte un trabajo."
  },
  paraQueSirve: `• Gestionar tu presencia digital profesionalmente.
• Proteger tu reputación online.
• Construir una marca personal positiva.
• Evitar errores que afecten tu futuro laboral.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "5.1 ¿Qué es la Identidad Digital?",
        contenido: `<p>Conjunto de información sobre una persona disponible en internet.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Activa:</strong> Lo que tú publicas (posts, fotos, comentarios).</li>
            <li><strong>Pasiva:</strong> Lo que otros publican sobre ti (etiquetas, menciones).</li>
            <li><strong>Implícita:</strong> Datos que se infieren (ubicación, intereses, comportamiento).</li>
          </ul>`
      },
      {
        titulo: "5.2 Reputación Digital",
        contenido: `<p>Imagen que otros tienen de ti basada en tu identidad digital.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Se construye:</strong> Con cada interacción online.</li>
            <li><strong>Es pública:</strong> Cualquiera puede buscar tu nombre.</li>
            <li><strong>Es persistente:</strong> Internet no olvida fácilmente.</li>
            <li><strong>Afecta:</strong> Empleo, relaciones, oportunidades.</li>
          </ul>`
      },
      {
        titulo: "5.3 Gestión de la Marca Personal",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Googlea tu nombre:</strong> Mira qué aparece sobre ti.</li>
            <li><strong>Configura privacidad:</strong> Controla quién ve qué.</li>
            <li><strong>Publica contenido positivo:</strong> Logros, proyectos, aprendizajes.</li>
            <li><strong>Sé consistente:</strong> Mismo nombre y foto en todas las plataformas.</li>
            <li><strong>Monitorea:</strong> Alertas de Google con tu nombre.</li>
          </ol>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Permanente", explicacion: "Lo que publicas puede quedar para siempre." },
    { titulo: "Pública", explicacion: "Cualquiera puede buscar información sobre ti." },
    { titulo: "Global", explicacion: "Accesible desde cualquier parte del mundo." },
    { titulo: "Construida colectivamente", explicacion: "Tú y otros contribuyen a tu identidad." },
    { titulo: "Dinámica", explicacion: "Cambia con cada nueva interacción." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Visibilidad profesional", explicacion: "Reclutadores te encuentran fácilmente." },
      { titulo: "Networking", explicacion: "Conectar con profesionales del área." },
      { titulo: "Oportunidades", explicacion: "Ofertas de trabajo y colaboraciones." },
      { titulo: "Autoridad", explicacion: "Posicionarte como experto en tu área." }
    ],
    desventajas: [
      { titulo: "Exposición", explicacion: "Información personal visible." },
      { titulo: "Contexto perdido", explicacion: "Publicaciones viejas mal interpretadas." },
      { titulo: "Robo de identidad", explicacion: "Otros pueden hacerse pasar por ti." },
      { titulo: "Ciberacoso", explicacion: "Ataques personales en línea." }
    ]
  },
  cuadroComparativo: {
    titulo: "Identidad Digital: Buena vs Mala Gestión",
    columnas: ["Buena Gestión", "Mala Gestión"],
    filas: [
      ["Perfil profesional completo", "Perfil vacío o inapropiado"],
      ["Contenido positivo y constructivo", "Quejas, insultos, contenido ofensivo"],
      ["Privacidad configurada", "Todo público sin filtro"],
      ["Foto profesional", "Fotos inapropiadas"],
      ["Interacciones respetuosas", "Discusiones y trolls"]
    ]
  },
  videos: [
    { titulo: "Tu Identidad Digital", url: "https://www.youtube.com/watch?v=ejemplo_r3_t5_v1", duracion: "10:30" },
    { titulo: "Gestión de Reputación Online", url: "https://www.youtube.com/watch?v=ejemplo_r3_t5_v2", duracion: "14:15" },
    { titulo: "Marca Personal para Profesionales", url: "https://www.youtube.com/watch?v=ejemplo_r3_t5_v3", duracion: "18:40" },
    { titulo: "Privacidad en Redes Sociales", url: "https://www.youtube.com/watch?v=ejemplo_r3_t5_v4", duracion: "11:20" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-3-tema5", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 6: Ciberactivismo y Participación Ciudadana
// ═══════════════════════════════════════════════════════
const tema6 = {
  id: "gen-001-t3-t6",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Ciberactivismo y Participación Ciudadana Digital",
  introduccion: `El ciberactivismo es el uso de herramientas digitales para promover causas sociales, políticas o ambientales. Ha transformado la participación ciudadana, permitiendo movilizar millones de personas en horas.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El movimiento #MeToo comenzó en 2017 con un tuit de la actriz Alyssa Milano. En 24 horas, más de 500,000 personas compartieron sus experiencias, cambiando la conversación global sobre acoso sexual."
  },
  paraQueSirve: `• Participar en causas sociales usando tecnología.
• Organizar movimientos ciudadanos digitales.
• Usar redes sociales para impacto positivo.
• Distinguir activismo real de slacktivismo.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "6.1 ¿Qué es el Ciberactivismo?",
        contenido: `<p>Uso de internet y redes sociales para promover cambios sociales o políticos.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Hashtags:</strong> #MeToo, #BlackLivesMatter, #FridaysForFuture.</li>
            <li><strong>Peticiones online:</strong> Change.org, firmas digitales.</li>
            <li><strong>Crowdfunding:</strong> Financiamiento colectivo para causas.</li>
            <li><strong>Hacktivismo:</strong> Uso de habilidades técnicas para activismo.</li>
          </ul>`
      },
      {
        titulo: "6.2 Casos de Éxito",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Primavera Árabe (2011):</strong> Redes sociales organizaron protestas.</li>
            <li><strong>#MeToo (2017):</strong> Denuncia global de acoso sexual.</li>
            <li><strong>Greta Thunberg (2018):</strong> Movimiento climático global.</li>
            <li><strong>Black Lives Matter (2020):</strong> Justicia racial mundial.</li>
            <li><strong>Protestas en Ecuador (2019, 2022):</strong> Organización vía WhatsApp y Twitter.</li>
          </ol>`
      },
      {
        titulo: "6.3 Slacktivismo vs Activismo Real",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Slacktivismo:</strong> Solo dar like o compartir sin acción real. Bajo impacto.</li>
            <li><strong>Activismo real:</strong> Combina acción digital con acción física (marchas, firmas, donaciones).</li>
            <li><strong>Clave:</strong> Lo digital debe complementar, no reemplazar, la acción real.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Viralidad", explicacion: "Las causas se propagan rápidamente." },
    { titulo: "Global", explicacion: "Sin fronteras geográficas." },
    { titulo: "Descentralizado", explicacion: "Sin líderes únicos, todos participan." },
    { titulo: "Inmediato", explicacion: "Respuesta rápida a eventos." },
    { titulo: "Medible", explicacion: "Likes, shares, firmas cuantifican apoyo." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Alcance masivo", explicacion: "Millones ven la causa en horas." },
      { titulo: "Bajo costo", explicacion: "No requiere grandes recursos." },
      { titulo: "Participación fácil", explicacion: "Cualquiera puede sumarse." },
      { titulo: "Presión social", explicacion: "Empresas y gobiernos responden." }
    ],
    desventajas: [
      { titulo: "Slacktivismo", explicacion: "Apoyo superficial sin acción real." },
      { titulo: "Polarización", explicacion: "Cámaras de eco y extremismo." },
      { titulo: "Fake news", explicacion: "Información falsa sobre la causa." },
      { titulo: "Represión", explicacion: "Gobiernos pueden perseguir activistas." }
    ]
  },
  cuadroComparativo: {
    titulo: "Activismo Tradicional vs Digital",
    columnas: ["Aspecto", "Tradicional", "Digital"],
    filas: [
      ["Alcance", "Local/Regional", "Global"],
      ["Velocidad", "Días/semanas", "Horas"],
      ["Costo", "Alto", "Bajo"],
      ["Organización", "Jerárquica", "Descentralizada"],
      ["Medición", "Difícil", "Fácil (métricas)"]
    ]
  },
  videos: [
    { titulo: "Ciberactivismo Explicado", url: "https://www.youtube.com/watch?v=ejemplo_r3_t6_v1", duracion: "12:30" },
    { titulo: "#MeToo: El Movimiento que Cambió el Mundo", url: "https://www.youtube.com/watch?v=ejemplo_r3_t6_v2", duracion: "15:45" },
    { titulo: "Cómo Organizar una Campaña Digital", url: "https://www.youtube.com/watch?v=ejemplo_r3_t6_v3", duracion: "18:20" },
    { titulo: "Slacktivismo: ¿Ayuda o Estorba?", url: "https://www.youtube.com/watch?v=ejemplo_r3_t6_v4", duracion: "10:15" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-3-tema6", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 7: Transformación Digital en las Empresas
// ═══════════════════════════════════════════════════════
const tema7 = {
  id: "gen-001-t3-t7",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Transformación Digital en las Empresas",
  introduccion: `La transformación digital es la integración de tecnología digital en todas las áreas de una empresa, cambiando fundamentalmente cómo opera y entrega valor a los clientes. No es solo usar tecnología, es cambiar la cultura organizacional.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El 70% de las iniciativas de transformación digital fracasan. No por la tecnología, sino por resistencia al cambio cultural en las organizaciones."
  },
  paraQueSirve: `• Comprender cómo las empresas se digitalizan.
• Identificar oportunidades de mejora digital.
• Prepararte para el mercado laboral digital.
• Emprender negocios nativos digitales.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "7.1 ¿Qué es la Transformación Digital?",
        contenido: `<p>No es solo digitalizar procesos, es reinventar el negocio usando tecnología.</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Digitalización:</strong> Convertir procesos analógicos a digitales.</li>
            <li><strong>Transformación digital:</strong> Cambiar el modelo de negocio completo.</li>
            <li><strong>Ejemplo:</strong> Netflix (transformación) vs Blockbuster (solo digitalizó).</li>
          </ul>`
      },
      {
        titulo: "7.2 Pilares de la Transformación Digital",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Tecnología:</strong> Cloud, IA, Big Data, IoT.</li>
            <li><strong>Personas:</strong> Cultura digital, capacitación, liderazgo.</li>
            <li><strong>Procesos:</strong> Automatización, agilidad, datos.</li>
            <li><strong>Experiencia del cliente:</strong> Personalización, omnicanalidad.</li>
          </ol>`
      },
      {
        titulo: "7.3 Casos de Éxito",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Amazon:</strong> De librería online a gigante del cloud (AWS).</li>
            <li><strong>Starbucks:</strong> App de pedidos y programa de lealtad digital.</li>
            <li><strong>Banco Pichincha (Ecuador):</strong> Banca móvil líder en el país.</li>
            <li><strong>Mercado Libre:</strong> E-commerce y fintech latinoamericana.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Centrada en el cliente", explicacion: "Mejora la experiencia del usuario." },
    { titulo: "Basada en datos", explicacion: "Decisiones con evidencia, no intuición." },
    { titulo: "Ágil", explicacion: "Respuesta rápida al mercado." },
    { titulo: "Cultural", explicacion: "Cambia la mentalidad de la organización." },
    { titulo: "Continua", explicacion: "Nunca termina, siempre evoluciona." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Eficiencia operativa", explicacion: "Procesos más rápidos y baratos." },
      { titulo: "Mejor experiencia cliente", explicacion: "Servicios personalizados." },
      { titulo: "Nuevos ingresos", explicacion: "Modelos de negocio innovadores." },
      { titulo: "Ventaja competitiva", explicacion: "Diferenciación en el mercado." }
    ],
    desventajas: [
      { titulo: "Alto costo inicial", explicacion: "Inversión en tecnología y capacitación." },
      { titulo: "Resistencia al cambio", explicacion: "Empleados rechazan nuevas formas." },
      { titulo: "Ciberseguridad", explicacion: "Más digital = más riesgos." },
      { titulo: "Complejidad", explicacion: "Integrar sistemas antiguos y nuevos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Empresa Tradicional vs Digital",
    columnas: ["Aspecto", "Tradicional", "Digital"],
    filas: [
      ["Procesos", "Manuales/papel", "Automatizados"],
      ["Decisiones", "Intuición", "Basadas en datos"],
      ["Cliente", "Masivo", "Personalizado"],
      ["Innovación", "Lenta", "Continua"],
      ["Estructura", "Jerárquica", "Plana/ágil"]
    ]
  },
  videos: [
    { titulo: "Transformación Digital Explicada", url: "https://www.youtube.com/watch?v=ejemplo_r3_t7_v1", duracion: "14:30" },
    { titulo: "Casos de Éxito en Latinoamérica", url: "https://www.youtube.com/watch?v=ejemplo_r3_t7_v2", duracion: "18:45" },
    { titulo: "Cómo Digitalizar tu Negocio", url: "https://www.youtube.com/watch?v=ejemplo_r3_t7_v3", duracion: "22:15" },
    { titulo: "El Futuro del Trabajo Digital", url: "https://www.youtube.com/watch?v=ejemplo_r3_t7_v4", duracion: "16:40" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-3-tema7", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 8: Industria 4.0 y Automatización
// ═══════════════════════════════════════════════════════
const tema8 = {
  id: "gen-001-t3-t8",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "Industria 4.0 y Automatización",
  introduccion: `La Industria 4.0 es la cuarta revolución industrial, caracterizada por la fusión de tecnologías digitales, físicas y biológicas. Fábricas inteligentes, robots colaborativos e IoT están transformando la producción mundial.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Para 2030, se estima que la automatización desplazará 85 millones de empleos pero creará 97 millones nuevos. El desafío es la reconversión laboral."
  },
  paraQueSirve: `• Comprender el futuro de la industria.
• Identificar habilidades demandadas.
• Prepararte para empleos del futuro.
• Entender la automatización en tu campo.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "8.1 Las 4 Revoluciones Industriales",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>1.0 (1760):</strong> Máquina de vapor, mecanización.</li>
            <li><strong>2.0 (1870):</strong> Electricidad, producción en masa.</li>
            <li><strong>3.0 (1970):</strong> Electrónica, automatización, computadoras.</li>
            <li><strong>4.0 (2011):</strong> Digital, IoT, IA, sistemas ciberfísicos.</li>
          </ol>`
      },
      {
        titulo: "8.2 Tecnologías de la Industria 4.0",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>IoT Industrial:</strong> Sensores en máquinas que reportan datos.</li>
            <li><strong>Big Data:</strong> Análisis de datos de producción.</li>
            <li><strong>IA y Machine Learning:</strong> Predicción de fallas, optimización.</li>
            <li><strong>Robótica colaborativa:</strong> Robots que trabajan con humanos.</li>
            <li><strong>Impresión 3D:</strong> Manufactura aditiva personalizada.</li>
            <li><strong>Realidad Aumentada:</strong> Mantenimiento asistido.</li>
            <li><strong>Blockchain:</strong> Trazabilidad de supply chain.</li>
          </ul>`
      },
      {
        titulo: "8.3 Impacto en el Empleo",
        contenido: `<p>La automatización cambia el mercado laboral:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Desaparecen:</strong> Trabajos repetitivos y manuales.</li>
            <li><strong>Surgen:</strong> Analistas de datos, expertos en IA, técnicos IoT.</li>
            <li><strong>Se transforman:</strong> Trabajos existentes incorporan tecnología.</li>
            <li><strong>Habilidades clave:</strong> Pensamiento crítico, creatividad, adaptabilidad.</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Interconexión", explicacion: "Máquinas, productos y personas conectados." },
    { titulo: "Transparencia", explicacion: "Datos en tiempo real de toda la operación." },
    { titulo: "Asistencia técnica", explicacion: "Sistemas ayudan a humanos en decisiones." },
    { titulo: "Descentralización", explicacion: "Sistemas toman decisiones autónomas." },
    { titulo: "Personalización", explicacion: "Producción en lotes pequeños personalizados." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Eficiencia productiva", explicacion: "Más producción con menos recursos." },
      { titulo: "Calidad", explicacion: "Menos errores humanos." },
      { titulo: "Seguridad", explicacion: "Robots hacen trabajos peligrosos." },
      { titulo: "Sostenibilidad", explicacion: "Menos desperdicio, menos energía." }
    ],
    desventajas: [
      { titulo: "Desempleo tecnológico", explicacion: "Algunos trabajos desaparecen." },
      { titulo: "Costo de implementación", explicacion: "Inversión inicial muy alta." },
      { titulo: "Brecha de habilidades", explicacion: "Falta de personal capacitado." },
      { titulo: "Dependencia tecnológica", explicacion: "Vulnerabilidad ante ciberataques." }
    ]
  },
  cuadroComparativo: {
    titulo: "Industria 3.0 vs 4.0",
    columnas: ["Característica", "Industria 3.0", "Industria 4.0"],
    filas: [
      ["Automatización", "Máquinas programadas", "Máquinas inteligentes"],
      ["Datos", "Limitados", "Big Data en tiempo real"],
      ["Conexión", "Aislada", "IoT interconectado"],
      ["Producción", "En masa", "Personalizada"],
      ["Decisiones", "Humanas", "Asistidas por IA"]
    ]
  },
  videos: [
    { titulo: "Industria 4.0 Explicada", url: "https://www.youtube.com/watch?v=ejemplo_r3_t8_v1", duracion: "16:30" },
    { titulo: "Fábricas Inteligentes del Futuro", url: "https://www.youtube.com/watch?v=ejemplo_r3_t8_v2", duracion: "14:20" },
    { titulo: "Robots Colaborativos", url: "https://www.youtube.com/watch?v=ejemplo_r3_t8_v3", duracion: "11:45" },
    { titulo: "El Futuro del Trabajo", url: "https://www.youtube.com/watch?v=ejemplo_r3_t8_v4", duracion: "19:10" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-3-tema8", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 9: TIC y Desarrollo Sostenible
// ═══════════════════════════════════════════════════════
const tema9 = {
  id: "gen-001-t3-t9",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "TIC y Desarrollo Sostenible",
  introduccion: `Las TIC pueden ser una herramienta poderosa para alcanzar los Objetivos de Desarrollo Sostenible (ODS) de la ONU. Desde educación hasta acción climática, la tecnología tiene un rol crucial en el futuro del planeta.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "El sector TIC representa el 2% de las emisiones globales de CO2, similar a la aviación. Pero también puede reducir emisiones en otros sectores hasta en 20% mediante soluciones digitales."
  },
  paraQueSirve: `• Usar la tecnología para impacto positivo.
• Reducir la huella digital ambiental.
• Contribuir a los ODS desde tu profesión.
• Desarrollar proyectos tech con propósito social.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "9.1 TIC y los 17 ODS",
        contenido: `<p>Las TIC contribuyen directamente a varios Objetivos de Desarrollo Sostenible:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>ODS 4 (Educación):</strong> Plataformas educativas online.</li>
            <li><strong>ODS 5 (Igualdad de género):</strong> Acceso digital para mujeres.</li>
            <li><strong>ODS 8 (Trabajo decente):</strong> Empleos digitales.</li>
            <li><strong>ODS 9 (Innovación):</strong> Infraestructura tecnológica.</li>
            <li><strong>ODS 13 (Acción climática):</strong> Monitoreo ambiental con IoT.</li>
          </ul>`
      },
      {
        titulo: "9.2 Huella Digital Ambiental",
        contenido: `<p>El impacto ambiental de la tecnología:</p>
          <ul style="padding-left: 1.5rem;">
            <li><strong>Data centers:</strong> 1% del consumo eléctrico global.</li>
            <li><strong>E-waste:</strong> 50 millones de toneladas de basura electrónica/año.</li>
            <li><strong>Streaming:</strong> 1 hora de Netflix = 100g de CO2.</li>
            <li><strong>Emails:</strong> 1 email spam = 0.3g de CO2.</li>
          </ul>`
      },
      {
        titulo: "9.3 TIC Verdes (Green IT)",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Eficiencia energética:</strong> Equipos de bajo consumo.</li>
            <li><strong>Virtualización:</strong> Menos servidores físicos.</li>
            <li><strong>Cloud computing:</strong> Recursos compartidos eficientes.</li>
            <li><strong>Reciclaje electrónico:</strong> Gestión responsable de e-waste.</li>
            <li><strong>Energías renovables:</strong> Data centers con energía solar/eólica.</li>
          </ol>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Doble filo", explicacion: "Las TIC causan y solucionan problemas ambientales." },
    { titulo: "Habilitador", explicacion: "Permiten soluciones a gran escala." },
    { titulo: "Global", explicacion: "Impacto en todo el planeta." },
    { titulo: "Medible", explicacion: "Se puede cuantificar el impacto." },
    { titulo: "En evolución", explicacion: "Mejora constante en eficiencia." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Educación para todos", explicacion: "MOOCs gratuitos democratizan el saber." },
      { titulo: "Telemedicina", explicacion: "Salud en zonas remotas." },
      { titulo: "Agricultura de precisión", explicacion: "Menos agua, más producción." },
      { titulo: "Ciudades inteligentes", explicacion: "Menos tráfico, menos contaminación." }
    ],
    desventajas: [
      { titulo: "E-waste", explicacion: "Basura electrónica tóxica." },
      { titulo: "Consumo energético", explicacion: "Data centers consumen mucha electricidad." },
      { titulo: "Obsolescencia programada", explicacion: "Equipos diseñados para durar poco." },
      { titulo: "Minería de minerales", explicacion: "Extracción con impacto ambiental." }
    ]
  },
  cuadroComparativo: {
    titulo: "Acciones para Reducir Huella Digital",
    columnas: ["Acción", "Impacto"],
    filas: [
      ["Borrar emails antiguos", "Reduce almacenamiento en servidores"],
      ["Usar WiFi en vez de datos móviles", "Menos energía en torres celulares"],
      ["Bajar calidad de streaming", "Reduce consumo de data centers"],
      ["Extender vida útil de dispositivos", "Menos e-waste"],
      ["Reciclar electrónicos", "Recuperación de materiales valiosos"]
    ]
  },
  videos: [
    { titulo: "TIC y Desarrollo Sostenible", url: "https://www.youtube.com/watch?v=ejemplo_r3_t9_v1", duracion: "13:40" },
    { titulo: "Huella Digital Ambiental", url: "https://www.youtube.com/watch?v=ejemplo_r3_t9_v2", duracion: "10:25" },
    { titulo: "Green IT: Tecnología Sostenible", url: "https://www.youtube.com/watch?v=ejemplo_r3_t9_v3", duracion: "14:50" },
    { titulo: "ODS y Tecnología", url: "https://www.youtube.com/watch?v=ejemplo_r3_t9_v4", duracion: "17:30" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-3-tema9", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// TEMA 10: El Futuro de las TIC
// ═══════════════════════════════════════════════════════
const tema10 = {
  id: "gen-001-t3-t10",
  modulo: "gen-001",
  nivel: "1ero",
  trimestre: 3,
  unidad: 3,
  titulo: "El Futuro de las TIC: Retos y Oportunidades",
  introduccion: `El futuro de las TIC está lleno de posibilidades emocionantes y desafíos complejos. Desde la computación cuántica hasta la realidad extendida, las próximas décadas transformarán radicalmente nuestra relación con la tecnología.`,
  sabiasQue: {
    titulo: "¿Sabías que...?",
    contenido: "Una computadora cuántica puede resolver en 3 minutos un problema que a una computadora clásica le tomaría 10,000 años. Google logró la 'supremacía cuántica' en 2019."
  },
  paraQueSirve: `• Anticipar tendencias tecnológicas.
• Prepararte para empleos del futuro.
• Identificar oportunidades de innovación.
• Tomar decisiones informadas sobre tu carrera tech.`,
  desarrollo: {
    subtemas: [
      {
        titulo: "10.1 Tecnologías del Futuro Cercano (2025-2030)",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>5G/6G:</strong> Conectividad ultrarrápida (100 Gbps).</li>
            <li><strong>IA Generativa:</strong> ChatGPT, generación de contenido.</li>
            <li><strong>Realidad Extendida (XR):</strong> VR, AR, MR integradas.</li>
            <li><strong>Edge Computing:</strong> Procesamiento cerca del usuario.</li>
            <li><strong>Vehículos autónomos:</strong> Carros que se conducen solos.</li>
          </ul>`
      },
      {
        titulo: "10.2 Tecnologías del Futuro Lejano (2030-2050)",
        contenido: `<ol style="padding-left: 1.5rem;">
            <li><strong>Computación cuántica:</strong> Resolución de problemas imposibles hoy.</li>
            <li><strong>Interfaces cerebro-computadora:</strong> Control mental de dispositivos.</li>
            <li><strong>Nanotecnología:</strong> Robots del tamaño de células.</li>
            <li><strong>Fusión nuclear:</strong> Energía limpia e ilimitada.</li>
            <li><strong>Colonización espacial:</strong> Internet interplanetario.</li>
          </ol>`
      },
      {
        titulo: "10.3 Retos Éticos y Sociales",
        contenido: `<ul style="padding-left: 1.5rem;">
            <li><strong>Privacidad:</strong> ¿Hasta dónde llega la vigilancia?</li>
            <li><strong>Empleo:</strong> ¿Qué trabajos sobrevivirán a la IA?</li>
            <li><strong>Desigualdad:</strong> ¿Se ampliará la brecha digital?</li>
            <li><strong>Autonomía:</strong> ¿Quién decide por las máquinas?</li>
            <li><strong>Identidad:</strong> ¿Qué significa ser humano en la era digital?</li>
          </ul>`
      }
    ]
  },
  caracteristicas: [
    { titulo: "Aceleración exponencial", explicacion: "El cambio tecnológico se acelera." },
    { titulo: "Convergencia", explicacion: "Tecnologías se combinan (IA + IoT + 5G)." },
    { titulo: "Disrupción", explicacion: "Cambia industrias completas." },
    { titulo: "Global", explicacion: "Impacto en todo el planeta." },
    { titulo: "Éticamente complejo", explicacion: "Nuevos dilemas morales." }
  ],
  ventajasDesventajas: {
    ventajas: [
      { titulo: "Solución a problemas globales", explicacion: "Cambio climático, enfermedades, pobreza." },
      { titulo: "Mejora de calidad de vida", explicacion: "Salud, educación, trabajo." },
      { titulo: "Nuevas oportunidades", explicacion: "Empleos y negocios innovadores." },
      { titulo: "Conocimiento universal", explicacion: "Acceso al saber humano." }
    ],
    desventajas: [
      { titulo: "Desplazamiento laboral", explicacion: "Muchos empleos tradicionales desaparecerán." },
      { titulo: "Vigilancia masiva", explicacion: "Pérdida de privacidad." },
      { titulo: "Armas autónomas", explicacion: "Drones y robots militares." },
      { titulo: "Dependencia total", explicacion: "Vulnerabilidad ante fallos tecnológicos." }
    ]
  },
  cuadroComparativo: {
    titulo: "Habilidades para el Futuro (World Economic Forum 2025)",
    columnas: ["Habilidad", "Importancia", "Cómo Desarrollarla"],
    filas: [
      ["Pensamiento analítico", "Muy alta", "Resolver problemas complejos"],
      ["Aprendizaje activo", "Muy alta", "Cursos online, lectura"],
      ["Resiliencia y flexibilidad", "Alta", "Adaptarse al cambio"],
      ["Alfabetización tecnológica", "Muy alta", "Programación, datos"],
      ["Diseño y pensamiento UX", "Alta", "Cursos de diseño"],
      ["Liderazgo e influencia", "Alta", "Proyectos en equipo"]
    ]
  },
  videos: [
    { titulo: "El Futuro de la Tecnología", url: "https://www.youtube.com/watch?v=ejemplo_r3_t10_v1", duracion: "20:30" },
    { titulo: "Computación Cuántica Explicada", url: "https://www.youtube.com/watch?v=ejemplo_r3_t10_v2", duracion: "15:45" },
    { titulo: "IA y el Futuro del Trabajo", url: "https://www.youtube.com/watch?v=ejemplo_r3_t10_v3", duracion: "18:20" },
    { titulo: "Habilidades para 2030", url: "https://www.youtube.com/watch?v=ejemplo_r3_t10_v4", duracion: "12:50" }
  ],
  evaluacion: { bancoPreguntasId: "gen-001-1ero-trimestre-3-tema10", preguntasAMostrar: 5, tiempoPorPregunta: 110, puntajeTotal: 5 }
};

// ═══════════════════════════════════════════════════════
// ✅ EXPORTAR TODOS LOS TEMAS DEL TRIMESTRE 3
// ═══════════════════════════════════════════════════════
export const temasGen001_1ero_T3 = [
  tema1, tema2, tema3, tema4, tema5,
  tema6, tema7, tema8, tema9, tema10
];