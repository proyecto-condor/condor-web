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
    code: 'Código',
    security: 'Seguridad',
    privacy: 'No guardamos tu historial de navegación.',
    rights: (year: number) => `© ${year} Proyecto Cóndor · Software libre`,
  },
} as const

export type Messages = typeof es
