/** What a page puts in `<head>`; the prerender writes it, so it is in the HTML before any script runs */
export interface PageMeta {
  title: string
  description: string
  path: string
  /** Structured data for search engines */
  jsonLd?: Record<string, unknown>
}
