import { es } from '@/i18n/es'

const { notReported, channel, dataTargeted } = es.fields

const has = <T extends object>(map: T, key: string): key is Extract<keyof T, string> => key in map

/** The channel in plain Spanish; anything the source didn't say (or `unknown`) reads as not reported */
export function channelLabel(value: string): string {
  return has(channel, value) ? channel[value] : notReported
}

export function dataTargetedLabel(values: readonly string[] | null): string {
  if (values === null || values.length === 0) return notReported
  return values.map((value) => (has(dataTargeted, value) ? dataTargeted[value] : value)).join(', ')
}
