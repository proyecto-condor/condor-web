// Malicious addresses are only ever shown defanged (`hxxps://fake-bank[.]com`): never clickable, never auto-linked

export function reactivateDefanged(input: string): string {
  return input
    .replace(/\[\.\]/gi, '.')
    .replace(/^hxxps:/i, 'https:')
    .replace(/^hxxp:/i, 'http:')
}

export function defang(value: string): string {
  return reactivateDefanged(value)
    .replace(/^https:/i, 'hxxps:')
    .replace(/^http:/i, 'hxxp:')
    .replace(/\./g, '[.]')
}
