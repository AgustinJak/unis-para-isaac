// ---------------------------------------------------------------------------
// Datos relevados el 9 de agosto de 2026.
// Fuente: informe "Ingeniería en Informática en universidades públicas —
// Zona Ituzaingó / GBA Oeste / CABA".
//
// Para actualizar la página alcanza con editar este archivo.
// ---------------------------------------------------------------------------

export const RELEVAMIENTO = '9 de agosto de 2026'

export const AUTOR = {
  nombre: 'aguspium',
  handle: 'AgustinJak',
  github: 'https://github.com/AgustinJak',
  repo: 'https://github.com/AgustinJak/unis-para-isaac',
}

export const universidades = [
  // =========================================================================
  {
    id: 'unlam',
    orden: '01',
    sigla: 'UNLaM',
    nombre: 'Universidad Nacional de La Matanza',
    facultad: 'Departamento de Ingeniería e Investigaciones Tecnológicas',
    sedeCorta: 'CRUI Ituzaingó',
    titulo: 'Ingeniero/a en Informática',
    tipoTitulo: 'Ingeniería',
    destacada: true,
    arancelada: false,
    duracion: '5 años',
    tituloIntermedio: 'Técnico Universitario en Desarrollo de Software (3 años)',
    modalidad: 'Presencial',
    zona: 'Ituzaingó',
    viaje: 'En Ituzaingó',
    dificultad: 'Media',
    cuota: '$0',
    otrosPagos: 'Tasa única del curso de ingreso',
    virtual: 'No',
    gancho:
      'La única que junta las tres cosas: título de Ingeniero en Informática, gratuita y dictada dentro de Ituzaingó.',
    proximaFecha: {
      fecha: '2026-09-28',
      etiqueta: 'Abre preinscripción 2ª instancia 2027',
      detalle: 'Formulario habilitado el 28/09/2026 a las 10:00 hs',
    },

    datosGenerales: [
      ['Universidad', 'Universidad Nacional de La Matanza (nacional, pública)'],
      ['Sede', 'Centro Regional Universitario de Ituzaingó (CRUI) — Los Pozos 268, esquina Gelpi'],
      ['Sede central', 'Florencio Varela 1903, San Justo'],
      ['Título final', 'Ingeniero/a en Informática — 5 años'],
      [
        'Título intermedio',
        'Técnico Universitario en Desarrollo de Software — 3 años (1° a 3° año completos + Inglés Transversal I y II)',
      ],
      ['Plan vigente', 'Plan 2023'],
      ['Turnos', 'Mañana 8–12 · Tarde 14–18 · Noche 19–23'],
      ['Modalidad', 'Presencial'],
      ['Contacto CRUI', 'Tel. 2120-5700 / 11-6926-1388 — Lun a Vie 7 a 22 hs, Sáb 9 a 13 hs'],
      ['Contacto Ingeniería', 'infoingenieria@unlam.edu.ar — Tel. (011) 4480-8900, 10 a 20 hs'],
    ],

    secciones: [
      {
        id: 'costos',
        titulo: 'Costos',
        bloques: [
          {
            tipo: 'lista',
            items: [
              '**Carrera: $0.** Sin cuota mensual ni arancel.',
              '**Curso de Ingreso: tasa de inscripción única** que incluye el Manual del Curso de Ingreso impreso. El monto no está publicado en el sitio; se informa al completar la preinscripción. Es un pago único, no recurrente.',
            ],
          },
        ],
      },
      {
        id: 'ingreso',
        titulo: 'Curso de Ingreso (obligatorio)',
        bloques: [
          {
            tipo: 'parrafo',
            texto:
              'Tiene dos instancias por año y elegís cuál cursar. Para Ingeniería Informática corresponde el formato de **3 materias**.',
          },
          {
            tipo: 'subtitulo',
            texto: 'Primera instancia (regular) — recomendada si es tu primer ingreso',
          },
          {
            tipo: 'lista',
            items: [
              'Modalidad: **presencial**',
              'Preinscripción: 11/05 al 16/06 (del año anterior)',
              'Cursada: 20/07 al 09/12 — **dos veces por semana**',
              'Un examen por materia',
              '*Para el ciclo 2027 ya cerró.*',
            ],
          },
          {
            tipo: 'subtitulo',
            texto: 'Segunda instancia (intensiva) — la que tenés disponible',
          },
          {
            tipo: 'lista',
            items: [
              'Modalidad: **semipresencial**',
              'Apertura formulario: **28/09/2026, 10:00 hs**',
              'Inscripción: **05/10 al 26/10/2026** (cierre 26/10 a las 18 hs)',
              'Cursada: **01/02/2027 al 06/03/2027** — **seis veces por semana**, de lunes a sábado',
              'Un examen por materia',
            ],
          },
          {
            tipo: 'alerta',
            tono: 'warn',
            texto:
              'La propia UNLaM aclara que esta instancia **está recomendada solo para quienes recursan o ya tienen experiencia universitaria previa**. Es intensiva y comprimida en 5 semanas.',
          },
          {
            tipo: 'parrafo',
            texto:
              '**Otras vías de ingreso 2027** (para quien ya tiene título universitario o viene de otra universidad):',
          },
          {
            tipo: 'lista',
            items: [
              'Graduado Universitario 2027: inscripción 24/08 al 04/09/2026',
              'Pase de Universidad 2027: inscripción 24/08 al 04/09/2026',
            ],
          },
        ],
      },
      {
        id: 'plan',
        titulo: 'Plan de estudios (Plan 2023) — 5 años',
        bloques: [
          {
            tipo: 'plan',
            anios: [
              {
                titulo: '1er año · 1er cuatrimestre',
                materias: [
                  'Matemática Discreta',
                  'Análisis Matemático I',
                  'Programación Inicial',
                  'Introducción a los Sistemas de Información',
                  'Sistemas de Numeración',
                  'Principios de Calidad de Software',
                ],
              },
              {
                titulo: '1er año · 2do cuatrimestre',
                materias: [
                  'Álgebra y Geometría Analítica I',
                  'Física I',
                  'Programación Estructurada Básica',
                  'Introducción a la Gestión de Requisitos',
                  'Fundamentos de Sistemas Embebidos',
                  'Introducción a Proyectos Informáticos',
                ],
              },
              {
                titulo: '2do año · 1er cuatrimestre',
                materias: [
                  'Análisis Matemático II',
                  'Física II',
                  'Tópicos de Programación',
                  'Bases de Datos',
                  'Análisis de Sistemas',
                  'Arquitectura de Computadoras',
                  'Responsabilidad Social Universitaria',
                ],
              },
              {
                titulo: '2do año · 2do cuatrimestre',
                materias: [
                  'Análisis Matemático III',
                  'Algoritmos y Estructuras de Datos',
                  'Bases de Datos Aplicada',
                  'Principios de Diseño de Sistemas',
                  'Redes de Computadoras',
                  'Gestión de las Organizaciones',
                  'Taller de Integración (optativa)',
                ],
              },
              {
                titulo: '3er año · 1er cuatrimestre',
                materias: [
                  'Álgebra y Geometría Analítica II',
                  'Paradigmas de Programación',
                  'Requisitos Avanzados',
                  'Diseño de Software',
                  'Sistemas Operativos',
                  'Seguridad de la Información',
                  'Práctica Profesional Supervisada',
                ],
              },
              {
                titulo: '3er año · 2do cuatrimestre',
                materias: [
                  'Probabilidad y Estadística',
                  'Programación Avanzada',
                  'Arquitecturas de Sistemas Software',
                  'Virtualización de Hardware',
                  'Auditoría y Legislación',
                ],
              },
              {
                titulo: '4to año · 1er cuatrimestre',
                materias: [
                  'Estadística Aplicada',
                  'Autómatas y Gramática',
                  'Programación Concurrente',
                  'Gestión Aplicada al Desarrollo de Software I',
                  'Sistemas Operativos Avanzados',
                  'Gestión de Proyectos',
                ],
              },
              {
                titulo: '4to año · 2do cuatrimestre',
                materias: [
                  'Matemática Aplicada',
                  'Lenguajes y Compiladores',
                  'Inteligencia Artificial',
                  'Gestión Aplicada al Desarrollo de Software II',
                  'Seguridad Aplicada y Forensia',
                  'Gestión de la Calidad en Procesos de Sistemas',
                ],
              },
              {
                titulo: '5to año · 1er cuatrimestre',
                materias: [
                  'Inteligencia Artificial Aplicada',
                  'Innovación y Emprendedorismo',
                  'Ciencia de Datos',
                  'Proyecto Final de Carrera (anual)',
                  'Electiva I',
                ],
              },
              {
                titulo: '5to año · 2do cuatrimestre',
                materias: ['Electiva II', 'Electiva III'],
              },
            ],
          },
          {
            tipo: 'parrafo',
            texto:
              '**Electivas disponibles:** Lenguaje Orientado a Negocios · Tecnologías en Seguridad · Redes Móviles e IoT · Visión Artificial',
          },
          {
            tipo: 'parrafo',
            texto:
              '**Transversales obligatorias (exigidas por el Consejo Superior):** Inglés Transversal I a IV · Computación Transversal I y II',
          },
          {
            tipo: 'parrafo',
            texto:
              'La mayoría de las materias son de **4 horas semanales**. Son unas 6 materias por cuatrimestre en el plan completo.',
          },
        ],
      },
      {
        id: 'otra-opcion',
        titulo: 'Otra opción en el mismo CRUI',
        bloques: [
          {
            tipo: 'parrafo',
            texto:
              '**Tecnicatura Superior en Desarrollo de Software** — carrera más corta, también en Ituzaingó. Sirve si querés salida laboral rápida y después seguir.',
          },
        ],
      },
    ],

    requisitos: [
      'DNI actualizado o constancia de DNI en trámite',
      'Analítico final del secundario. Si no lo tenés, sirve: constancia de alumno regular (si cursás el último año), constancia de título en trámite (si terminaste) o constancia general (si terminaste la cursada pero adeudás materias). Los analíticos expedidos antes de 2010 deben legalizarse en el Ministerio del Interior',
      'Foto tipo carnet en formato digital',
      'Comprobante de pago de la tasa de inscripción',
      'Si pedís el turno sábados de 8 a 15 hs: constancia laboral o de jornada escolar completa',
    ],

    tramite: [
      {
        etapa: 'Etapa 1 — virtual',
        nota: 'En https://ingresantes.unlam.edu.ar/',
        pasos: [
          'Registrarte en el sitio',
          'Completar el formulario de preinscripción',
          'Subir la documentación',
          'Elegir un turno para presentar los originales',
          'Pagar la tasa y subir el comprobante',
        ],
      },
      {
        etapa: 'Etapa 2 — presencial',
        nota: 'Dirección de Alumnos, Florencio Varela 1903, San Justo. Tenés que ir personalmente, no lo puede hacer otra persona.',
        pasos: [
          'Presentarte en el día y horario del turno elegido',
          'Llevar todos los originales de lo que subiste',
          'Llevar el comprobante de preinscripción impreso y firmado',
          'Ahí te entregan el Manual del Curso de Ingreso impreso',
        ],
      },
    ],

    links: [
      { label: 'Ingreso UNLaM (preinscripción)', url: 'https://ingresantes.unlam.edu.ar/' },
      {
        label: 'Ingeniería en Informática — Plan 2023',
        url: 'https://ingenieria.unlam.edu.ar/index.php?seccion=3&idArticulo=565',
      },
      {
        label: 'CRUI Ituzaingó',
        url: 'https://www.miituzaingo.gov.ar/es/es/centro-regional-universitario-de-ituzaingo',
      },
    ],
  },

  // =========================================================================
  {
    id: 'unahur',
    orden: '02',
    sigla: 'UNAHUR',
    nombre: 'Universidad Nacional de Hurlingham',
    facultad: 'Instituto de Tecnología e Ingeniería',
    sedeCorta: 'Villa Tesei',
    titulo: 'Licenciado/a en Informática',
    tipoTitulo: 'Licenciatura',
    destacada: false,
    arancelada: false,
    duracion: '4,5 años',
    tituloIntermedio: 'Técnico/a Universitario/a en Programación (2,5 años)',
    modalidad: 'Presencial + campus virtual',
    zona: 'Villa Tesei, Hurlingham',
    viaje: '~15 min desde Ituzaingó',
    dificultad: 'Baja',
    cuota: '$0',
    otrosPagos: 'Ninguno',
    virtual: 'Campus complementario',
    gancho:
      'La más flexible en cuanto a ingreso: el curso preparatorio es obligatorio pero NO es eliminatorio. Ideal como plan B en paralelo.',
    proximaFecha: {
      fecha: '2026-10-01',
      etiqueta: 'Abre preinscripción 1er cuatrimestre 2027',
      detalle: 'Fecha proyectada según el patrón 2026 (~01/10 al 01/11). Confirmar en octubre.',
      proyectada: true,
    },

    datosGenerales: [
      ['Universidad', 'Universidad Nacional de Hurlingham (nacional, pública)'],
      ['Sede', 'Origone 151, Villa Tesei — edificios Trabajo Argentino, Malvinas Argentinas, La Patria'],
      ['Título final', 'Licenciado/a en Informática — 4,5 años'],
      ['Título intermedio', 'Técnico/a Universitario/a en Programación — 2,5 años'],
      ['Modalidad', 'Presencial + campus virtual'],
      ['Contacto', 'inscripciones@unahur.edu.ar · gestionestudiantil@unahur.edu.ar — Lun a Vie 10 a 19 hs'],
      ['Gestión Estudiantil', 'Lun a Vie 8 a 21 hs, Sáb 9 a 17 hs'],
    ],

    secciones: [
      {
        id: 'titulo-dif',
        titulo: 'Diferencia importante de título',
        bloques: [
          {
            tipo: 'alerta',
            tono: 'warn',
            texto:
              'Es **Licenciatura**, no Ingeniería. La habilitación profesional es distinta: Ingeniería en Informática es una carrera de interés público con acreditación CONEAU obligatoria (art. 43 LES) y habilita a firmar proyectos de ingeniería. La Licenciatura no.',
          },
          {
            tipo: 'parrafo',
            texto:
              'En el mercado laboral de desarrollo de software la diferencia es casi nula; para cargos que exijan matrícula de ingeniero o para concursos públicos específicos, sí importa.',
          },
        ],
      },
      {
        id: 'costos',
        titulo: 'Costos',
        bloques: [
          {
            tipo: 'lista',
            items: ['**Carrera: $0.** Sin cuota, sin arancel, sin tasa de inscripción documentada.'],
          },
        ],
      },
      {
        id: 'carreras',
        titulo: 'Carreras del Instituto de Tecnología e Ingeniería',
        bloques: [
          {
            tipo: 'lista',
            items: [
              '**Licenciatura en Informática** — 4,5 años (Téc. Univ. en Programación a los 2,5)',
              '**Licenciatura en Ciberseguridad** — 4 años (Téc. Univ. en Redes y Operaciones Informáticas a los 2)',
              '**Licenciatura en Desarrollo de Videojuegos y Simulaciones** — 4 años',
              'Ingeniería Metalúrgica — 5 años',
              'Ingeniería Eléctrica — 5 años',
            ],
          },
        ],
      },
      {
        id: 'cpu',
        titulo: 'CPU — Curso de Preparación Universitaria (obligatorio)',
        bloques: [
          {
            tipo: 'lista',
            items: [
              '**Dura 8 semanas** y es **obligatorio pero NO eliminatorio**',
              'Tres talleres: **Vida Universitaria · Pensamiento Matemático · Lectura y Escritura**, 4 horas semanales cada uno',
              'Modalidad **presencial** + actividades en el campus virtual',
              'Requisitos para aprobarlo: entregar las actividades obligatorias y **75% de asistencia**',
              'Turnos: mañana 8–12 / tarde 14–18 / noche 18–22',
              'Las cursadas pueden caer de lunes a sábado, sin elección de día',
              'Si tenés **título universitario previo**, estás eximido del CPU. Con título terciario de ≥1400 hs reloj, cursás solo el Taller de Vida Universitaria.',
            ],
          },
        ],
      },
      {
        id: 'fechas',
        titulo: 'Fechas',
        bloques: [
          {
            tipo: 'parrafo',
            texto: 'Referencia del ciclo 2026 (las de 2027 se publican en octubre):',
          },
          {
            tipo: 'lista',
            items: [
              'Preinscripción 1er cuatrimestre 2026: **1 de octubre al 1 de noviembre de 2025**',
              'CPU 1er cuatrimestre 2026: 2 de febrero al 28 de marzo de 2026',
              'Preinscripción 2do cuatrimestre 2026: 4 al 9 de mayo de 2026',
              'CPU 2do cuatrimestre 2026: 15 de junio al 8 de agosto de 2026',
            ],
          },
          {
            tipo: 'alerta',
            tono: 'info',
            texto:
              '**Esperá el aviso de octubre de 2026** para la preinscripción al primer cuatrimestre 2027.',
          },
        ],
      },
      {
        id: 'equivalencias',
        titulo: 'Equivalencias',
        bloques: [
          {
            tipo: 'parrafo',
            texto:
              'Si cursaste algo antes, podés pedir equivalencias **una vez terminado el CPU** y ya empezada la carrera.',
          },
        ],
      },
    ],

    requisitos: [
      'DNI escaneado, frente y dorso',
      'Foto de frente tipo carnet (puede ser del celular)',
      'Título secundario o certificado de título secundario en trámite',
      'Si tenés título terciario o universitario previo, cargalo también',
      'Todo digitalizado: máximo 8 MB por archivo, un archivo por cada lado del documento',
    ],

    tramite: [
      {
        etapa: 'Etapa virtual',
        nota: 'No completes el formulario desde el celular, usá computadora. El usuario del campus es tu DNI sin puntos.',
        pasos: [
          'Generá tu usuario en SIU Guaraní (https://servicios.unahur.edu.ar/preinscripcion/) usando un mail personal de uso frecuente',
          'Completá el formulario: elegí carrera, cargá documentación, seleccioná turno para presentar originales',
          'Apretá "Finalizar" — si no, la preinscripción no queda registrada',
          'Se descarga un PDF llamado SALIDA que es tu constancia',
        ],
      },
      {
        etapa: 'Etapa presencial',
        nota: 'Gestión Estudiantil — Origone 151, Villa Tesei, Hall Central del edificio Trabajo Argentino, planta baja.',
        pasos: [
          'Presentate con los originales (no fotocopias) en el día y horario del turno elegido',
          'La inscripción recién queda confirmada cuando te llega el mail de Gestión Estudiantil. Revisá spam.',
        ],
      },
    ],

    links: [
      { label: 'Guía para Ingresantes', url: 'https://unahur.edu.ar/guia-ingresantes/' },
      {
        label: 'Instituto de Tecnología e Ingeniería',
        url: 'https://unahur.edu.ar/instituto-de-tecnologia-e-ingenieria/',
      },
      { label: 'Preinscripción SIU Guaraní', url: 'https://servicios.unahur.edu.ar/preinscripcion/' },
    ],
  },

  // =========================================================================
  {
    id: 'utnba',
    orden: '03',
    sigla: 'UTN.BA',
    nombre: 'Universidad Tecnológica Nacional',
    facultad: 'Facultad Regional Buenos Aires',
    sedeCorta: 'CABA',
    titulo: 'Ingeniero/a en Sistemas de Información',
    tipoTitulo: 'Ingeniería',
    destacada: false,
    arancelada: false,
    duracion: '5 años',
    tituloIntermedio: null,
    modalidad: 'Presencial',
    zona: 'CABA',
    viaje: '~1h a 1h15 desde Ituzaingó',
    dificultad: 'Alta',
    cuota: '$0',
    otrosPagos: 'Ninguno',
    virtual: 'No',
    gancho:
      'La referencia nacional en la especialidad. La más exigente y la que más lejos queda, pero la de mayor peso en el mercado.',
    proximaFecha: {
      fecha: '2026-08-27',
      etiqueta: 'Abre inscripción Ingreso 2027',
      detalle: 'Del 27/08/2026 (10 hs) al 04/12/2026. Después no reabre hasta agosto de 2028.',
      urgente: true,
    },

    datosGenerales: [
      ['Universidad', 'Universidad Tecnológica Nacional, FR Buenos Aires (nacional, pública)'],
      ['Sede Medrano', 'Medrano 951, CABA — Tel. (011) 4867-7500'],
      ['Sede Campus', 'Mozart 2300, CABA — Tel. (011) 4638-8100 / 8838'],
      ['Título', 'Ingeniero/a en Sistemas de Información — 5 años'],
      ['Modalidad', 'Presencial'],
      ['Sitio de la carrera', 'https://www.sistemas.frba.utn.edu.ar/'],
    ],

    secciones: [
      {
        id: 'haedo',
        titulo: 'Aclaración sobre Haedo',
        bloques: [
          {
            tipo: 'alerta',
            tono: 'warn',
            texto:
              '**La UTN Facultad Regional Haedo NO dicta Ingeniería en Sistemas de Información.** Haedo tiene Industrial, Electrónica, Aeronáutica y Mecánica. Es la regional más cercana a Ituzaingó pero no sirve para informática. La opción UTN para esta carrera es **CABA**.',
          },
        ],
      },
      {
        id: 'llegar',
        titulo: 'Cómo llegar desde Ituzaingó',
        bloques: [
          {
            tipo: 'parrafo',
            texto:
              'Tren Sarmiento hasta Once, y de ahí subte/colectivo. A Medrano (Almagro) queda cerca de Once. Calculá aproximadamente 1h a 1h15 puerta a puerta.',
          },
        ],
      },
      {
        id: 'costos',
        titulo: 'Costos',
        bloques: [
          {
            tipo: 'lista',
            items: [
              '**Carrera: $0.** Sin cuota mensual.',
              'El Seminario Universitario tiene un libro oficial; el material en video es gratuito y está online.',
            ],
          },
        ],
      },
      {
        id: 'inscripcion',
        titulo: 'Inscripción Ingreso 2027 — abre pronto',
        bloques: [
          {
            tipo: 'lista',
            items: [
              '**Apertura: martes 27 de agosto de 2026 a las 10:00 hs**',
              '**Cierre: viernes 4 de diciembre de 2026**',
              'Se hace en https://guarani.frba.utn.edu.ar/preinscripcion',
              'Después de esta ventana, **se vuelve a habilitar recién en agosto de 2028**',
            ],
          },
        ],
      },
      {
        id: 'seminario',
        titulo: 'Seminario Universitario (obligatorio) — dos caminos',
        bloques: [
          {
            tipo: 'parrafo',
            texto: 'Una vez preinscripto, elegís una de estas dos opciones:',
          },
          {
            tipo: 'subtitulo',
            texto: 'Opción A — Evaluación Diagnóstica (octubre–diciembre 2026)',
          },
          {
            tipo: 'parrafo',
            texto: 'Es el camino corto: si aprobás la evaluación, entrás sin hacer el curso de verano.',
          },
          {
            tipo: 'pasos',
            items: [
              'Preinscribirte a la Facultad',
              'Anotarte a las actividades: **01/09/2026 al 09/10/2026, 15 hs**',
              'Notificación para entrar al Campus Virtual: **14 de octubre**',
              'Inicio de actividades virtuales: **15 de octubre** — son actividades de Matemática y Física, no clases tradicionales. Hay que completar los cuestionarios del aula virtual, son obligatorios para poder rendir.',
              '**Evaluación Diagnóstica: 4 de diciembre de 2026**, turnos 8:30 hs o 14:00 hs',
            ],
          },
          {
            tipo: 'parrafo',
            texto: 'Si no la aprobás o no te presentás, podés anotarte al curso de verano.',
          },
          {
            tipo: 'subtitulo',
            texto: 'Opción B — Seminario Universitario Intensivo (febrero–marzo 2027)',
          },
          {
            tipo: 'parrafo',
            texto: 'Presencial en Sede Campus (Mozart 2300).',
          },
          {
            tipo: 'lista',
            items: [
              'Inscripción: **01/09/2026 al 16/12/2026**',
              'Confirmación de aula y turno: **18/12/2026 desde las 17 hs**',
              'Inicio: **última semana de enero de 2027**',
              '**Matemática** — tres encuentros semanales presenciales',
              '**Taller de Inicio a la Vida Universitaria** — se cursa después de aprobar Matemática, en marzo 2027',
            ],
          },
          {
            tipo: 'parrafo',
            texto:
              'Si no aprobás el curso de verano, hay **dos instancias de Evaluación Diagnóstica Libre en marzo de 2027**.',
          },
        ],
      },
      {
        id: 'material',
        titulo: 'Material de estudio gratuito',
        bloques: [
          {
            tipo: 'parrafo',
            texto: 'UTN.BA publica tres tipos de video para preparar el seminario:',
          },
          {
            tipo: 'lista',
            items: [
              '**Videos teóricos** (carátula roja) — clase completa por tema',
              '**Videos prácticos** — resolución de ejercicios del seminario de principio a fin',
              '**Videos de ejercicios de parciales** (carátula azul) — integradores, para ver justo antes del examen',
            ],
          },
          {
            tipo: 'alerta',
            tono: 'ok',
            texto:
              'Estos videos sirven igual para preparar el ingreso de cualquier otra universidad: es matemática de nivel de ingreso y son gratis.',
          },
        ],
      },
    ],

    requisitos: [],
    tramite: [],

    links: [
      { label: 'UTN.BA Ingresá', url: 'https://frba.utn.edu.ar/ingreso/ingresa/' },
      { label: 'Preinscripción (Guaraní)', url: 'https://guarani.frba.utn.edu.ar/preinscripcion' },
      { label: 'Sitio de la carrera', url: 'https://www.sistemas.frba.utn.edu.ar/' },
    ],
  },

  // =========================================================================
  {
    id: 'uba',
    orden: '04',
    sigla: 'UBA',
    nombre: 'Universidad de Buenos Aires',
    facultad: 'Facultad de Ingeniería (FIUBA)',
    sedeCorta: 'CABA',
    titulo: 'Ingeniero/a en Informática',
    tipoTitulo: 'Ingeniería',
    destacada: false,
    arancelada: false,
    duracion: '5 a 6 años',
    tituloIntermedio: null,
    modalidad: 'Presencial (CBC con alternativa virtual vía UBA XXI)',
    zona: 'CABA',
    viaje: '~1h desde Ituzaingó',
    dificultad: 'Media-alta',
    cuota: '$0',
    otrosPagos: 'Legalizaciones',
    virtual: 'CBC vía UBA XXI',
    gancho:
      'El único caso donde el primer año se puede hacer 100% a distancia y gratis, vía UBA XXI. De segundo año en adelante es presencial en CABA.',
    proximaFecha: {
      fecha: '2026-11-15',
      etiqueta: 'Preinscripción CBC 1er cuatrimestre 2027',
      detalle: 'Proyección: entre mediados de noviembre y principios de diciembre de 2026.',
      proyectada: true,
    },

    datosGenerales: [
      ['Universidad', 'Universidad de Buenos Aires, Facultad de Ingeniería (nacional, pública)'],
      ['Sedes FIUBA', 'Av. Paseo Colón 850 (CABA) y Av. Las Heras 2214 (CABA)'],
      ['Título', 'Ingeniero/a en Informática — 5 a 6 años'],
      ['Modalidad', 'Presencial (CBC tiene alternativa virtual vía UBA XXI)'],
    ],

    secciones: [
      {
        id: 'costos',
        titulo: 'Costos',
        bloques: [
          {
            tipo: 'lista',
            items: [
              '**Carrera: $0.** Sin cuota ni arancel.',
              'Legalización de documentación en la Dirección de Legalizaciones de la UBA (trámite administrativo).',
            ],
          },
        ],
      },
      {
        id: 'cbc',
        titulo: 'El CBC — Ciclo Básico Común',
        bloques: [
          {
            tipo: 'parrafo',
            texto:
              'Es el **primer año de todas las carreras de la UBA** y es obligatorio. No es un curso de ingreso corto: son **6 materias cuatrimestrales**, que se aprueban con examen, y podés cursar hasta 3 por cuatrimestre. Estructura: 2 materias comunes a todas las carreras, 2 según la orientación, 2 específicas de Ingeniería.',
          },
          {
            tipo: 'alerta',
            tono: 'ok',
            texto:
              '**El CBC es presencial**, pero existe **UBA XXI**, el programa que te permite cursar las mismas materias del CBC **a distancia**. Es el único componente de las cinco opciones que podés hacer 100% desde tu casa, y es gratuito.',
          },
          {
            tipo: 'alerta',
            tono: 'warn',
            texto:
              'UBA XXI cubre el CBC (primer año), no la carrera completa. Del segundo año en adelante, FIUBA es presencial en CABA.',
          },
        ],
      },
      {
        id: 'fechas',
        titulo: 'Fechas',
        bloques: [
          {
            tipo: 'parrafo',
            texto:
              'Las inscripciones se publican en https://www.cbc.uba.ar/inscripciones. Patrón histórico:',
          },
          {
            tipo: 'lista',
            items: [
              '**1er cuatrimestre (inicia en marzo):** preinscripción entre **mediados de noviembre y principios de diciembre** del año anterior, con período de rezagados en febrero',
              '**2do cuatrimestre (inicia en agosto):** inscripción en **junio/julio**',
            ],
          },
          {
            tipo: 'parrafo',
            texto:
              'Para arrancar en marzo de 2027, mirá el sitio del CBC a partir de **noviembre de 2026**.',
          },
        ],
      },
    ],

    requisitos: ['DNI argentino vigente', 'Título secundario (o constancia en trámite)'],

    tramite: [
      {
        etapa: 'Los 4 pasos',
        nota: 'Antes de terminar el CBC tenés que tener la documentación legalizada por la Dirección de Legalizaciones de la UBA (legalizaciones.rec.uba.ar).',
        pasos: [
          'Preingreso a la UBA: entrás a https://www4.cbc.uba.ar/inscripciones/ con DNI, apellido y nombre. Sirve tanto para CBC presencial como para UBA XXI virtual.',
          'Presentar documentación: acercate a cualquier sede del CBC con DNI argentino vigente, certificado de inscripción y título secundario. Si todavía no te lo emitieron, sirve una constancia de estudios secundarios completos en trámite.',
          'Seleccionar sede y turno en la página del CBC en la fecha indicada. Obligatorio incluso si vas a cursar todo por UBA XXI.',
          'Inscripción a materias — te llega un mail con los pasos.',
        ],
      },
    ],

    links: [
      { label: 'UBA Ingreso', url: 'https://www.uba.ar/ingresouba' },
      { label: 'CBC Inscripciones', url: 'https://www.cbc.uba.ar/inscripciones' },
      { label: 'UBA XXI', url: 'https://ubaxxi.uba.ar' },
      { label: 'Legalizaciones UBA', url: 'https://www.legalizaciones.rec.uba.ar' },
    ],
  },

  // =========================================================================
  {
    id: 'tuti',
    orden: '05',
    sigla: 'TUTI',
    nombre: 'UTN — Consorcio de Facultades Regionales',
    facultad: 'Santa Fe, Avellaneda, Mar del Plata, Reconquista y San Nicolás',
    sedeCorta: '100% a distancia',
    titulo: 'Técnico Universitario en Tecnologías de la Información',
    tipoTitulo: 'Tecnicatura',
    destacada: false,
    arancelada: true,
    duracion: '2 años y medio (5 cuatrimestres)',
    tituloIntermedio: null,
    modalidad: '100% a distancia',
    zona: 'Virtual',
    viaje: 'Desde tu casa',
    dificultad: '—',
    cuota: 'Matrícula $150.000',
    otrosPagos: 'Consultar si hay cuotas mensuales',
    virtual: 'Sí, 100%',
    gancho:
      'La única opción realmente a distancia del sector público. Pero es arancelada: no entra en el criterio de gratuidad.',
    proximaFecha: {
      fecha: '2027-06-01',
      etiqueta: 'Curso de nivelación (junio–julio)',
      detalle: 'La carrera inicia en agosto. Fechas exactas a confirmar con la regional.',
      proyectada: true,
    },

    datosGenerales: [
      ['Consorcio', 'Santa Fe (sede del consorcio), Avellaneda, Mar del Plata, Reconquista y San Nicolás'],
      ['Modalidad', '100% a distancia, campus virtual disponible 24 hs'],
      ['Duración', '2 años y medio (5 cuatrimestres)'],
      ['Inicio', 'Agosto'],
      ['Validez', 'Reconocimiento oficial, Resolución ME 1781/20'],
      ['Requisito', 'Título secundario legalizado y/o convalidado'],
      ['Curso de nivelación', 'Junio–julio, dos módulos: Informática y Matemática'],
      ['Costo', 'Matrícula $150.000 — NO es gratuita'],
      ['Contacto (FR Reconquista)', 'virtual.consultas@frrq.utn.edu.ar · WhatsApp 3482 269553'],
    ],

    secciones: [
      {
        id: 'ojo',
        titulo: 'Por qué está en la lista con una advertencia',
        bloques: [
          {
            tipo: 'alerta',
            tono: 'warn',
            texto:
              '**Esto no cumple el requisito de "sin cobros".** La TUTI se dicta bajo el régimen de extensión/SIED arancelado de UTN, no bajo la gratuidad de las carreras de grado. Además de la matrícula, consultá si hay cuotas mensuales antes de decidir.',
          },
        ],
      },
      {
        id: 'no-existe',
        titulo: 'No existe Ingeniería en Informática 100% virtual en ninguna universidad nacional',
        bloques: [
          {
            tipo: 'parrafo',
            texto:
              'No es un vacío de oferta, es una restricción normativa. Ingeniería en Informática está incluida en el **artículo 43 de la Ley de Educación Superior** (carreras de interés público). Eso obliga a **acreditación CONEAU** y a cumplir una carga horaria mínima de **práctica en laboratorio y trabajo experimental presencial**. Un plan totalmente a distancia no puede acreditar.',
          },
          {
            tipo: 'parrafo',
            texto:
              'Las carreras "de informática a distancia" que aparecen en buscadores son casi todas de **universidades privadas y aranceladas** (Universidad de Palermo, UADE, Belgrano, Atlántida, UCEMA, UAI).',
          },
          {
            tipo: 'subtitulo',
            texto: 'Lo que sí existe en el sector público, a distancia',
          },
          {
            tipo: 'lista',
            items: [
              '**UBA XXI** — gratuito y virtual, pero solo cubre el CBC (primer año de la UBA).',
              '**UNQ Virtual** — la Universidad Nacional de Quilmes tiene oferta virtual consolidada (preinscripción en febrero), pero **no incluye informática**: son Turismo, Comercio Internacional, Administración, Contador Público y ciclos de complementación en Educación, Geografía, Ciencias Sociales y Artes.',
            ],
          },
        ],
      },
      {
        id: 'plan',
        titulo: 'Plan de estudios',
        bloques: [
          {
            tipo: 'plan',
            anios: [
              {
                titulo: 'Nivel 1 · 1er cuatrimestre',
                materias: [
                  'Matemática elemental',
                  'Modelos, sistemas y organizaciones',
                  'Sistemas de automatización de oficinas',
                ],
              },
              {
                titulo: 'Nivel 1 · 2do cuatrimestre',
                materias: [
                  'Análisis de sistemas de información',
                  'Arquitectura de computadoras y sistemas operativos',
                  'Inglés',
                  'Programación básica',
                ],
              },
              {
                titulo: 'Nivel 2 · 1er cuatrimestre',
                materias: ['Base de datos', 'Diseño de sistemas de información', 'Programación avanzada'],
              },
              {
                titulo: 'Nivel 2 · 2do cuatrimestre',
                materias: [
                  'Comunicación y redes',
                  'Desarrollo de sistemas de información',
                  'Electiva Sistemas de información',
                ],
              },
              {
                titulo: 'Nivel 3',
                materias: ['Electiva Programación', 'Electiva Computación', 'Práctica supervisada'],
              },
            ],
          },
        ],
      },
    ],

    requisitos: ['Título secundario legalizado y/o convalidado'],
    tramite: [],

    links: [
      {
        label: 'TUTI online (UTN Reconquista)',
        url: 'https://www.frrq.utn.edu.ar/carreras/carreras-a-distancia/tuti-online/',
      },
      { label: 'UBA XXI (alternativa gratuita)', url: 'https://ubaxxi.uba.ar' },
    ],
  },
]

// ---------------------------------------------------------------------------

export const filasComparativa = [
  { label: 'Título', key: 'titulo' },
  { label: 'Duración', key: 'duracion' },
  { label: 'Título intermedio', key: 'tituloIntermedio', vacio: '—' },
  { label: 'Dónde', key: 'zona' },
  { label: 'Viaje', key: 'viaje' },
  { label: 'Cuota mensual', key: 'cuota' },
  { label: 'Otros pagos', key: 'otrosPagos' },
  { label: 'Dificultad de ingreso', key: 'dificultad' },
  { label: 'Componente virtual', key: 'virtual' },
]

export const recomendacion = {
  titulo: 'La recomendación, en criollo',
  bloques: [
    {
      tipo: 'destacado',
      texto:
        '**Objetivo principal: UNLaM en el CRUI de Ituzaingó.** Es el único lugar donde conseguís el título de Ingeniero en Informática, sin pagar cuota, caminando. El título intermedio de Técnico en Desarrollo de Software a los 3 años te da salida laboral antes de terminar.',
    },
    {
      tipo: 'parrafo',
      texto:
        '**Sobre qué instancia del ingreso elegir:** la segunda instancia (28/09) es la que tenés a mano, pero la propia universidad la desaconseja para quien ingresa por primera vez — son 3 materias comprimidas en 5 semanas cursando 6 días por semana. Dos alternativas honestas:',
    },
    {
      tipo: 'lista',
      items: [
        'Anotarte igual a la intensiva de febrero 2027 y prepararte desde ahora con los videos gratuitos de UTN.BA (matemática de nivel de ingreso, sirven igual).',
        'Esperar a mayo de 2027 y hacer la primera instancia regular, que es de julio a diciembre, dos veces por semana. Perdés medio año pero la probabilidad de aprobar es bastante más alta.',
      ],
    },
    {
      tipo: 'parrafo',
      texto:
        '**Plan B en paralelo, sin costo:** anotate también en **UNAHUR** cuando abra en octubre. El CPU no es eliminatorio, así que es una red de seguridad — si el ingreso de UNLaM no sale, en marzo ya estás cursando algo. Después podés pedir equivalencias si querés pasarte.',
    },
    {
      tipo: 'parrafo',
      texto:
        '**Si te interesa UTN.BA**, la inscripción abre el **27 de agosto de 2026** y no se vuelve a abrir hasta 2028. Preinscribirte no te obliga a nada y es gratis. Vale la pena hacerlo aunque sea para tener la puerta abierta.',
    },
    {
      tipo: 'parrafo',
      texto:
        '**Sobre lo virtual:** no lo persigas para esta carrera. No existe en gratuito y con título de ingeniero. Si tu limitante real es el tiempo o el traslado, el turno noche del CRUI (19 a 23 hs) es la solución práctica, y está a 10 minutos de tu casa.',
    },
  ],
}

export const checklistGeneral = [
  { id: 'dni', texto: 'DNI actualizado (o constancia de DNI en trámite)' },
  { id: 'analitico', texto: 'Analítico final del secundario, o la constancia que corresponda' },
  { id: 'legalizacion', texto: 'Analítico anterior a 2010: legalizado en el Ministerio del Interior' },
  { id: 'foto', texto: 'Foto tipo carnet en digital' },
  { id: 'escaneos', texto: 'DNI escaneado frente y dorso (archivos separados, máx. 8 MB)' },
  { id: 'mail', texto: 'Mail personal de uso frecuente para los sistemas SIU Guaraní' },
  { id: 'utn', texto: 'Preinscripción UTN.BA — abre 27/08/2026' },
  { id: 'unlam', texto: 'Preinscripción UNLaM 2ª instancia — abre 28/09/2026' },
  { id: 'unahur', texto: 'Preinscripción UNAHUR — abre ~01/10/2026' },
  { id: 'cbc', texto: 'Preinscripción CBC UBA — abre ~nov 2026' },
  { id: 'videos', texto: 'Empezar con los videos gratuitos de matemática de UTN.BA' },
]
