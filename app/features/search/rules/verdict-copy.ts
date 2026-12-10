import type { SiteIndexEntry, SiteStatus } from './build-index';

export interface Verdict {
  tone: 'danger' | 'muted' | 'safe' | 'unknown';
  title: string;
  detail: string;
  showReportCta: boolean;
}

const STATUS_COPY: Record<SiteStatus, Omit<Verdict, 'showReportCta'>> = {
  confirmed: {
    tone: 'danger',
    title: 'Fraude reportado',
    detail: 'Una fuente oficial confirmó este sitio como fraude. No lo abras ni entregues datos.',
  },
  reported: {
    tone: 'danger',
    title: 'Fraude reportado',
    detail: 'Una fuente pública señala este sitio como fraude. No lo abras ni entregues datos.',
  },
  down: {
    tone: 'muted',
    title: 'Caído',
    detail: 'Este sitio fue reportado y hoy no responde. Aun así, evita abrirlo.',
  },
  legitimate: {
    tone: 'safe',
    title: 'Legítimo',
    detail: 'Este sitio fue reportado por error y ya lo corregimos: es legítimo.',
  },
};

export const NOT_FOUND_COPY =
  'No tenemos reportes de este sitio. Eso no garantiza que sea seguro: si te llegó por mensaje, desconfía.';

export const NO_LINK_VERDICT: Verdict = {
  tone: 'unknown',
  title: 'No encontramos un enlace',
  detail: 'Copia el enlace del mensaje y pégalo aquí.',
  showReportCta: false,
};

export function searchVerdict(domains: readonly string[], entry: SiteIndexEntry | null): Verdict {
  return domains.length === 0 ? NO_LINK_VERDICT : verdictFor(entry);
}

export function verdictFor(entry: SiteIndexEntry | null): Verdict {
  if (entry === null) {
    return {
      tone: 'unknown',
      title: 'Sin reportes',
      detail: NOT_FOUND_COPY,
      showReportCta: true,
    };
  }

  return { ...STATUS_COPY[entry.status], showReportCta: false };
}

export function correctionNotice(entry: SiteIndexEntry | null): string | null {
  return entry === null || entry.status === 'legitimate'
    ? null
    : 'Si este sitio es legítimo, su dueño puede pedir que lo corrijamos.';
}

export function siteTitle(entry: SiteIndexEntry): string {
  const brand = entry.brandName ?? 'una marca';
  return entry.status === 'down'
    ? `¿Es seguro ${entry.domain}? Sitio caído tras reporte`
    : `${entry.domain}: fraude que suplanta a ${brand}`;
}
