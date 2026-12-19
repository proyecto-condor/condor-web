import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import securityHeaders from '../../security-headers.json' with { type: 'json' }

const conf = readFileSync(new URL('./condor-web.conf', import.meta.url), 'utf8')
const locations = conf.split(/^location /m).slice(1)

describe('condor-web.conf', () => {
  test.each(Object.entries(securityHeaders))(
    'every location that serves files sends %s as security-headers.json says',
    (name, value) => {
      for (const location of locations.filter((l) => l.includes('alias'))) {
        expect(location).toContain(`add_header ${name} "${value}" always;`)
      }
    },
  )
})
