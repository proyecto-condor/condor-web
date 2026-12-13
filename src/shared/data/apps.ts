import type { Country } from '../country'

/**
 * The official app icons (App Store artwork) of brands with impersonation cases in the open data, per country, for
 * the headline. Full-bleed: the icon is the tile.
 */
export const APPS: Record<Country, { name: string; icon: string }[]> = {
  CO: [
    { name: 'Bancolombia', icon: '/impersonated/apps/bancolombia.webp' },
    { name: 'Claro', icon: '/impersonated/apps/claro.webp' },
    { name: 'Nequi', icon: '/impersonated/apps/nequi.webp' },
    { name: 'Movistar', icon: '/impersonated/apps/movistar.webp' },
    { name: 'Davivienda', icon: '/impersonated/apps/davivienda.webp' },
    { name: 'EPM', icon: '/impersonated/apps/epm.webp' },
    { name: 'DaviPlata', icon: '/impersonated/apps/daviplata.webp' },
    { name: 'Falabella', icon: '/impersonated/apps/falabella.webp' },
    { name: 'BBVA', icon: '/impersonated/apps/bbva.webp' },
    { name: 'Enel', icon: '/impersonated/apps/enel.webp' },
    { name: 'Sura', icon: '/impersonated/apps/sura.webp' },
  ],
  EC: [
    { name: 'Banco Pichincha', icon: '/impersonated/apps/banco-pichincha.webp' },
    { name: 'Supermaxi', icon: '/impersonated/apps/supermaxi.webp' },
    { name: 'Produbanco', icon: '/impersonated/apps/produbanco.webp' },
    { name: 'Fybeca', icon: '/impersonated/apps/fybeca.webp' },
    { name: 'Banco Internacional', icon: '/impersonated/apps/banco-internacional.webp' },
    { name: 'DHL', icon: '/impersonated/apps/dhl.webp' },
    { name: 'Banco Guayaquil', icon: '/impersonated/apps/banco-guayaquil.webp' },
    { name: 'BanEcuador', icon: '/impersonated/apps/banecuador.webp' },
    { name: 'Banco Bolivariano', icon: '/impersonated/apps/banco-bolivariano.webp' },
  ],
}
