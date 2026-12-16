import { es } from '@/i18n/es'
import type { Country } from '@/shared/country'

type Sms = keyof typeof es.home.scenes.sms

/**
 * Brands fraud impersonates most in the open data, with their real mark (`public/impersonated/`): a visitor recognizes
 * their bank before reading. `sms` = the example message of the phones, when it has one. `bleed` = the logo is an app icon that fills the circle.
 */
export const BRANDS: { name: string; logo: string; sms?: Sms; bleed?: boolean }[] = [
  { name: 'Bancolombia', logo: '/impersonated/bancolombia.webp', sms: 'bancolombia' },
  { name: 'Nequi', logo: '/impersonated/nequi.webp', sms: 'nequi' },
  { name: 'DIAN', logo: '/impersonated/dian.webp' },
  { name: 'Emcali', logo: '/impersonated/emcali.webp', sms: 'emcali' },
  { name: 'Davivienda', logo: '/impersonated/davivienda.webp' },
  {
    name: 'Banco Pichincha',
    logo: '/impersonated/apps/banco-pichincha.webp',
    sms: 'pichincha',
    bleed: true,
  },
  {
    name: 'Produbanco',
    logo: '/impersonated/apps/produbanco.webp',
    sms: 'produbanco',
    bleed: true,
  },
  {
    name: 'Banco Internacional',
    logo: '/impersonated/apps/banco-internacional.webp',
    sms: 'internacional',
    bleed: true,
  },
]

/** The three phones of the home, per country */
export const SCENES: Record<Country, { live: Sms; left: Sms; right: Sms }> = {
  CO: { live: 'emcali', left: 'nequi', right: 'bancolombia' },
  EC: { live: 'pichincha', left: 'produbanco', right: 'internacional' },
}

export const brandOf = (sms: Sms) => BRANDS.find((b) => b.sms === sms)!
