export interface DocSection {
  title: string
  slug: string
  children?: DocItem[]
}

export interface DocItem {
  title: string
  slug: string
  path: string
  /**
   * Slugified URL path (no extension), e.g. "section/sub-section/doc-name".
   */
  slugPath: string
}

export interface NavTree {
  sections: DocSection[]
}

export interface SlugMap {
  [slug: string]: string
}
