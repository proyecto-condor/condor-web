// Every visible string of the site. The audience reads neutral Spanish: plain words, no jargon.

export const es = {
  brand: 'Cóndor',
  brandFull: 'Proyecto Cóndor',
  slogan: 'Un mundo sin fraude',

  nav: {
    search: 'Revisar un enlace',
    report: 'Reportar',
    companies: 'Empresas',
    menu: 'Secciones',
  },

  search: {
    label: 'Pega un enlace o el mensaje completo',
    submit: 'Revisar',
    clear: 'Borrar',
  },

  home: {
    meta: {
      title: 'Proyecto Cóndor · Un mundo sin fraude',
      description:
        'Cóndor bloquea sitios de phishing y malware en tu celular o computador. Gratis, sin cuentas y sin ver lo que navegas.',
    },
    title: 'Un mundo sin fraude',
    // The headline's two lines; each `{}` is where an app icon sits
    lines: ['Un {} mundo {}', 'sin {} fraude.'],
    stats: {
      sites: 'sitios fraudulentos',
      prevented: 'fraudes prevenidos',
      brands: 'marcas suplantadas',
    },
    scenes: {
      label: 'Ejemplo: un SMS falso y Cóndor bloqueando su enlace',
      when: 'Hoy 9:41',
      blocked: 'Sitio bloqueado',
      why: 'Cóndor lo detuvo antes de que abriera. No entregaste ningún dato.',
      impersonates: (brand: string) => `Suplanta a ${brand}`,
      // Example messages in the voice of the real lures reported in condor-datos; links always defanged
      sms: {
        emcali: {
          sender: 'EMCALI',
          message: 'Su factura vence hoy. Evite la suspensión del servicio pagando aquí:',
          link: 'pagos-emcali[.]st',
        },
        nequi: {
          sender: 'Nequi',
          message: 'Tu cuenta será bloqueada. Verifica tus datos en:',
          link: 'nequi-verifica[.]com',
        },
        bancolombia: {
          sender: '87400',
          message: 'Tiene un préstamo preaprobado. Acceda aquí:',
          link: 'accesodigital-bancolombia[.]replit[.]app',
        },
        pichincha: {
          sender: 'Banco Pichincha',
          message: 'Tienes un crédito preaprobado. Solicítalo aquí:',
          link: 'creditosdelpichincha-ec[.]online',
        },
        produbanco: {
          sender: 'Produbanco',
          message: 'Tu banca en línea será bloqueada. Actualiza tus datos en:',
          link: 'produbancodigitalv2[.]pages[.]dev',
        },
        internacional: {
          sender: 'Internacional',
          message: 'Detectamos un ingreso inusual. Verifica tu cuenta en:',
          link: 'cayveotesi[.]com',
        },
      },
    },
  },

  downloads: {
    meta: {
      title: 'Descargar Cóndor · Proyecto Cóndor',
      description:
        'Protección gratuita contra sitios fraudulentos. Descargas oficiales de Cóndor para Android y Windows.',
    },
    title: 'Descargar Cóndor',
    line: 'Protección gratuita contra sitios fraudulentos, sin anuncios ni suscripciones.',
    seeDownloads: 'Ver descargas',
    details: 'Versiones y otras plataformas',
    platforms: { android: 'Android', windows: 'Windows' },
    downloadFor: { android: 'Descargar para Android', windows: 'Descargar para Windows' },
    soon: 'Próximamente',
    otherPlatforms: 'Otras plataformas',
    future: ['iOS', 'macOS', 'Linux'],
    version: 'Versión',
    date: 'Publicado',
    size: 'Tamaño',
    hash: 'SHA-256',
    megabytes: (value: string) => `${value} MB`,
    install: 'Cómo instalar',
    steps: {
      android: [
        'Descarga el archivo APK de Cóndor desde el botón de esta página.',
        'Abre el archivo y, si Android lo solicita, permite la instalación desde ese navegador. Desactiva ese permiso después.',
        'Abre Cóndor y sigue los pasos para activar la protección.',
      ],
      windows: [
        'Descarga el instalador de Cóndor desde el botón de esta página.',
        'Abre el archivo MSI y sigue los pasos del instalador.',
        'Abre Cóndor y comprueba que la protección esté activa.',
      ],
    },
  },

  searchPage: {
    meta: {
      title: '¿Es seguro este enlace? · Proyecto Cóndor',
      description:
        'Pega un enlace o un SMS y mira si Proyecto Cóndor lo tiene reportado como fraude.',
    },
    title: ['¿Es seguro', 'este enlace?'],
    line: 'Pega el enlace o el mensaje completo. Nosotros sacamos el dominio.',
    seeSite: 'Ver la ficha',
    reportCta: 'Reportar este sitio',
  },

  verdict: {
    confirmed: {
      label: 'Fraude reportado',
      detail: 'Una fuente oficial lo confirmó. No lo abras ni entregues datos.',
    },
    reported: {
      label: 'Fraude reportado',
      detail: 'Una fuente pública lo señala como fraude. No lo abras ni entregues datos.',
    },
    down: {
      label: 'Caído',
      detail: 'Fue reportado y hoy no responde. Aun así, evita abrirlo.',
    },
    legitimate: {
      label: 'Legítimo',
      detail: 'Se reportó por error y ya lo corregimos.',
    },
    unknown: {
      label: 'Sin reportes',
      detail:
        'No lo tenemos reportado. Eso no garantiza que sea seguro: si te llegó por mensaje, desconfía.',
    },
    noLink: {
      label: 'No encontramos un enlace',
      detail: 'Copia el enlace del mensaje y pégalo aquí.',
    },
  },

  site: {
    meta: {
      title: (domain: string, brand: string | null) =>
        `${domain}: fraude que suplanta a ${brand ?? 'una marca'}`,
      titleDown: (domain: string) => `¿Es seguro ${domain}? Sitio caído tras reporte`,
      description: (domain: string) =>
        `Estado de ${domain} en la base abierta de Proyecto Cóndor: marca suplantada, fecha y fuente.`,
    },
    props: {
      site: 'Sitio',
      brand: 'Suplanta a',
      type: 'Tipo',
      country: 'País',
      firstSeen: 'Visto desde',
      reportedAt: 'Publicado',
      channel: 'Llega por',
      asks: 'Pide',
      lure: 'Gancho',
      sources: 'Fuentes',
      id: 'Registro',
    },
    defangedNote: 'Desactivado para que no se pueda abrir',
    correction: 'Si este sitio es legítimo, su dueño puede pedir que lo corrijamos.',
    type: { phishing: 'Phishing', malware: 'Malware' },
    country: { CO: 'Colombia', EC: 'Ecuador' },
  },

  fields: {
    notReported: 'No informado por la fuente',
    channel: {
      sms: 'SMS',
      whatsapp: 'WhatsApp',
      email: 'Correo',
      social_media: 'Redes sociales',
      search_ads: 'Anuncios en buscadores',
      web: 'Página web',
    },
    dataTargeted: {
      credentials: 'usuario y clave',
      card: 'datos de tarjeta',
      otp: 'códigos de verificación',
      personal_id: 'documento de identidad',
      bank_data: 'datos bancarios',
      bank_transfer: 'una transferencia',
      app_install: 'instalar una aplicación',
    },
  },

  reportPage: {
    meta: {
      title: 'Reportar un sitio · Proyecto Cóndor',
      description:
        'Reporta un sitio de fraude o malware para que Proyecto Cóndor lo bloquee para todos.',
    },
    title: ['Reportar un sitio'],
    line: 'Lo revisamos con fuentes públicas y, si es fraude, lo bloqueamos para todos.',
    site: 'Sitio a reportar',
    cta: 'Reportar en la base abierta',
    privacy: 'No pongas datos personales: ni tuyos ni de nadie.',
    scammed: '¿Ya entregaste datos? Llama a tu banco y denuncia.',
    complaint: { CO: 'Denunciar en Colombia', EC: 'Denunciar en Ecuador' },
  },

  companiesPage: {
    meta: {
      title: 'Para empresas · Proyecto Cóndor',
      description:
        'Datos abiertos y gratuitos sobre sitios que suplantan marcas en Colombia y Ecuador, para bancos, empresas y proveedores de internet.',
    },
    title: 'Cuida tu marca',
    lines: ['Cuida {} tu', '{} marca.'],
    line: 'Mira qué sitios suplantan marcas y bloquéalos. Es gratis.',
    blocklist: 'Lista de bloqueo',
    records: 'Registros completos',
    brand: 'Tu marca',
    alerts: 'Alertas por correo o webhook: próximamente.',
  },

  learnPage: {
    meta: {
      title: 'Cómo reconocer un fraude · Proyecto Cóndor',
      description:
        'Cinco guías cortas para reconocer mensajes, cobros, bonos, apps y llamadas falsas, con casos reales.',
    },
    title: ['Aprende a reconocerlo.'],
    line: 'Cinco engaños, con casos reales.',
    source: 'Fuente',
    guides: [
      {
        id: 'message',
        title: 'Mensaje falso',
        action: 'No abras el enlace: entra por la app.',
        cases: {
          CO: 'SMS de «mora fiscal» que amenaza con sanciones y trae un enlace.',
          EC: 'WhatsApp con puntos por vencer, canjeables por un celular.',
        },
      },
      {
        id: 'payment',
        title: 'Enlace de pago falso',
        action: 'Revisa el cobro en la app oficial antes de pagar.',
        cases: {
          CO: 'SMS que pide pagar un impuesto para recibir un paquete.',
          EC: 'Correo con multas pendientes y un botón para pagar ya.',
        },
      },
      {
        id: 'subsidy',
        title: 'Bono falso',
        action: 'Confírmalo en los canales oficiales.',
        cases: {
          CO: 'Un «bono mujer» de $850.000 en una cadena de WhatsApp.',
          EC: 'Página que promete un bono de USD 750 por el Día de la Madre.',
        },
      },
      {
        id: 'app',
        title: 'App o archivo falso',
        action: 'Instala solo desde la tienda oficial.',
        cases: {
          CO: 'Correo con un falso aviso de embargo que instala un programa dañino.',
          EC: 'Página que pide descargar «SRI Móvil.apk» y entregar tus claves.',
        },
      },
      {
        id: 'call',
        title: 'Llamada falsa',
        sign: 'Un falso funcionario te pide instalar algo o dictar un código.',
        action: 'Cuelga y llama tú al número oficial.',
        cases: {
          EC: 'Falsos funcionarios ofrecen instalar la «cédula digital» y dejan una app dañina.',
        },
      },
    ],
  },

  howItWorksPage: {
    meta: {
      title: 'Cómo funciona · Proyecto Cóndor',
      description:
        'Cómo Cóndor detiene sitios falsos en tu celular o computador, sin ver lo que navegas.',
    },
    title: ['Cómo funciona.'],
    line: 'La app está en construcción.',
    steps: [
      { label: 'La lista', text: 'Sitios falsos, con su fuente pública.' },
      { label: 'En tu equipo', text: 'Se actualiza sola.' },
      { label: 'Al abrir', text: 'El enlace se compara ahí mismo.' },
    ],
    correct: 'Pedir corrección',
  },

  privacyPage: {
    meta: {
      title: 'Privacidad · Proyecto Cóndor',
      description: 'Qué sale de tu equipo cuando usas Cóndor y qué no, en palabras simples.',
    },
    title: ['Privacidad.'],
    line: 'La app está en construcción.',
    rows: [
      { label: 'Lo que navegas', text: 'No sale de tu equipo.' },
      { label: 'Al bloquear', text: 'Sale un código del sitio y la hora.' },
      { label: 'Dirección IP', text: 'Indica el país y se descarta.' },
      { label: 'Tus datos', text: 'Sin cuenta, nombre ni correo.' },
    ],
  },

  notFound: {
    meta: {
      title: 'Página no encontrada · Proyecto Cóndor',
      description: 'Esta página no existe.',
    },
    title: ['Esta página', 'no existe.'],
    line: 'Puede que el enlace esté mal escrito.',
    home: 'Ir al inicio',
  },

  footer: {
    product: 'Cóndor',
    data: 'Datos',
    project: 'Proyecto',
    openData: 'Base abierta',
    howItWorks: 'Cómo funciona',
    learn: 'Aprende',
    privacyLink: 'Privacidad',
    code: 'Código',
    security: 'Seguridad',
    privacy: 'No guardamos tu historial de navegación.',
    rights: (year: number) => `© ${year} Proyecto Cóndor · Software libre`,
  },
} as const

export type Messages = typeof es
