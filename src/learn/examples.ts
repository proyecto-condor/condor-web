import type { Country } from '../shared/country'

export type GuideId = 'message' | 'payment' | 'subsidy' | 'app' | 'call'

/** A case of the open data: `domain` and `source` must match its record (`examples.test.ts`) */
export interface Example {
  domain: string
  source: string
}

/** One real case per guide and country; a country without one in the data has no entry */
export const EXAMPLES: Record<GuideId, Partial<Record<Country, Example>>> = {
  message: {
    CO: {
      domain: 'dianrecaudoweb.com',
      source:
        'https://www.lasillavacia.com/detector-de-mentiras/falso/dian-no-envia-mensajes-de-texto-sobre-mora-en-la-declaracion-de-renta/',
    },
    EC: {
      domain: 'bancoguayaquil.fosbiz.com',
      source:
        'https://ecuadorchequea.com/falso-banco-guayaquil-no-envia-mensajes-para-canjear-puntos-por-iphone/',
    },
  },
  payment: {
    CO: {
      domain: 'pagatuimpuesto472.com',
      source:
        'https://www.pulzo.com/economia/empresa-4-72-respondio-por-estafa-su-nombre-como-es-como-prevenir-mensajes-fraudulentos-PP3379390',
    },
    EC: {
      domain: 'antsystemaweb.com',
      source:
        'https://ecuadorchequea.com/estafa-correo-falso-ant-verificacion-impuestos-pago-valores-pendientes/',
    },
  },
  subsidy: {
    CO: {
      domain: 'aportefamilia.com',
      source:
        'https://www.lasillavacia.com/detector-de-mentiras/falso/otra-vez-gobierno-petro-no-esta-entregando-bono-mujer-de-850-000/',
    },
    EC: {
      domain: 'aportefamiliar.info',
      source:
        'https://www.ecucert.gob.ec/wp-content/uploads/2026/05/AL-2026-026-Aviso-de-seguridad-suplantacion-MIES.pdf',
    },
  },
  app: {
    CO: {
      domain: 'edificiobaldeares.linkpc.net',
      source:
        'https://zscaler.com/blogs/security-research/blindeagle-targets-colombian-insurance-sector-blotchyquasar',
    },
    EC: {
      domain: 'sriimpuestos-ec.com',
      source:
        'https://www.ecucert.gob.ec/wp-content/uploads/2025/12/AL-2025-061-Aviso-de-seguridad-suplantacion-SRI.pdf',
    },
  },
  call: {
    EC: {
      domain: 'registrocivil-gob.com',
      source:
        'https://www.ecucert.gob.ec/wp-content/uploads/2025/10/AL-2025-055-Aviso-de-seguridad-suplantacion-Registro-Civil.pdf',
    },
  },
}
