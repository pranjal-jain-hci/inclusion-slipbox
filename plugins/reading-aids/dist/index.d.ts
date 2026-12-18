declare const readingAids: () => {
  name: string
  externalResources: () => { css: unknown[]; js: unknown[] }
}
export default readingAids
