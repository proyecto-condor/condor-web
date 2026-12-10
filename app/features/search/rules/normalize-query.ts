export function reactivateDefanged(input: string): string {
  return input
    .replace(/\[\.\]/gi, '.')
    .replace(/^hxxps:/i, 'https:')
    .replace(/^hxxp:/i, 'http:');
}

export function normalizeDomain(input: string): string | null {
  let value = input.trim().toLowerCase();
  if (value.length === 0) return null;

  value = reactivateDefanged(value).replace(/^[a-z][a-z0-9+.-]*:\/\//, '');
  value = value.split(/[/?#\s]/)[0] ?? '';
  value = value
    .replace(/[^\p{L}\p{N}]+$/u, '')
    .replace(/:\d+$/, '')
    .replace(/^www\./, '');
  if (value.length === 0) return null;

  try {
    const hostname = new URL(`http://${value}`).hostname.replace(/\.+$/, '');
    return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(hostname) ? hostname : null;
  } catch {
    return null;
  }
}

const URL_IN_TEXT = /(?:hxxps?|https?):\/\/\S+/g;
const DOMAIN_IN_TEXT = /[\p{L}\p{N}][\p{L}\p{N}.-]*\.\p{L}{2,}/gu;

// SMS often glue a sentence to the next one ("EMCALI.Su factura"), so pasted text
// yields every candidate domain, links with a scheme first, and the caller tries them all.
export function extractDomains(input: string): string[] {
  const text = input.toLowerCase().replace(/\[\.\]|\(\.\)|\{\.\}/g, '.');
  if (!/\s/.test(text.trim())) {
    const direct = normalizeDomain(text);
    return direct === null ? [] : [direct];
  }

  const candidates = [...(text.match(URL_IN_TEXT) ?? []), ...(text.match(DOMAIN_IN_TEXT) ?? [])];
  const domains = candidates.map(normalizeDomain).filter((domain) => domain !== null);
  return [...new Set(domains)];
}

export function defang(value: string): string {
  return reactivateDefanged(value)
    .replace(/^https:/i, 'hxxps:')
    .replace(/^http:/i, 'hxxp:')
    .replace(/\./g, '[.]');
}
