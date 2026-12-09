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
  value = value.replace(/:\d+$/, '').replace(/\.+$/, '').replace(/^www\./, '');
  if (value.length === 0) return null;

  try {
    const hostname = new URL(`http://${value}`).hostname.replace(/\.+$/, '');
    return hostname.includes('.') ? hostname : null;
  } catch {
    return null;
  }
}

export function normalizeQuery(input: string): string | null {
  const direct = normalizeDomain(input);
  if (direct !== null) return direct;

  const reactivated = input.toLowerCase().replace(/\[\.\]|\(\.\)|\{\.\}/g, '.');
  const matches = reactivated.match(/[a-z0-9][a-z0-9.-]*\.[a-z]{2,}/g);
  if (matches === null) return null;

  for (const candidate of matches) {
    const normalized = normalizeDomain(candidate);
    if (normalized !== null) return normalized;
  }

  return null;
}

export function defang(value: string): string {
  return reactivateDefanged(value)
    .replace(/^https:/i, 'hxxps:')
    .replace(/^http:/i, 'hxxp:')
    .replace(/\./g, '[.]');
}
