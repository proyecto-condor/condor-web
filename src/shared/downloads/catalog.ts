import data from './installers.json' with { type: 'json' }
import type { Installer } from './rules/releases'

export const installers: readonly Installer[] = data as Installer[]
