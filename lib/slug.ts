/**
 * Normalizes file and directory names into URL-friendly slugs.
 */
export function slugify(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // strip accents
    .replace(/_/g, "-")
    .replace(/\s+/g, "-")
    .replace(/\.mdx?$/, "")
    .toLowerCase()
}

/**
 * Builds a slug path (with `/` separators) from a relative file path.
 */
export function slugPath(relativePath: string): string {
  return relativePath
    .split(/[\\/]/)
    .map((segment) => slugify(segment))
    .filter(Boolean)
    .join("/")
}
