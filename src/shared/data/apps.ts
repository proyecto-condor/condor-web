import type { Country } from '../country'

/**
 * The official app icons (App Store artwork) of brands with impersonation cases in the open data, per country, for
 * the headline. Full-bleed: the icon is the tile.
 */
export const APPS: Record<Country, { name: string; icon: string }[]> = {
  CO: [
    { name: 'Bancolombia', icon: '/impersonated/apps/bancolombia.webp' },
    { name: 'Nequi', icon: '/impersonated/apps/nequi.webp' },
    { name: 'Davivienda', icon: '/impersonated/apps/davivienda.webp' },
    { name: 'DaviPlata', icon: '/impersonated/apps/daviplata.webp' },
    { name: 'BBVA', icon: '/impersonated/apps/bbva.webp' },
  ],
  EC: [
    { name: 'Banco Pichincha', icon: '/impersonated/apps/banco-pichincha.webp' },
    { name: 'Produbanco', icon: '/impersonated/apps/produbanco.webp' },
    { name: 'Banco Internacional', icon: '/impersonated/apps/banco-internacional.webp' },
    { name: 'Banco Guayaquil', icon: '/impersonated/apps/banco-guayaquil.webp' },
  ],
}
