import { es } from '@/i18n/es'

type Sms = keyof typeof es.home.scenes.sms

/**
 * Brands fraud impersonates most in the open data, with their real mark (`public/impersonated/`): a visitor recognizes
 * their bank before reading. `sms` = the example message of the phones, when it has one.
 */
export const BRANDS: { name: string; logo: string; sms?: Sms }[] = [
  { name: 'Bancolombia', logo: '/impersonated/bancolombia.png', sms: 'bancolombia' },
  { name: 'Nequi', logo: '/impersonated/nequi.png', sms: 'nequi' },
  { name: 'DIAN', logo: '/impersonated/dian.png' },
  { name: 'Emcali', logo: '/impersonated/emcali.png', sms: 'emcali' },
  { name: 'Davivienda', logo: '/impersonated/davivienda.png' },
]

export const brandOf = (sms: Sms) => BRANDS.find((b) => b.sms === sms)!
