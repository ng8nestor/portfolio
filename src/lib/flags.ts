/** Bundled flag-icons SVG for an ISO 3166-1 alpha-2 code, served as a file rather than inlined. */
export function flagUrl(code: string) {
  return new URL(`../../node_modules/flag-icons/flags/4x3/${code}.svg?no-inline`, import.meta.url).href
}
