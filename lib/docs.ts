import fs from "fs"
import path from "path"
import type { DocSection, DocItem, NavTree, SlugMap } from "./docs.types"
import { slugify, slugPath } from "./slug"

const DOCS_DIR = path.join(process.cwd(), "app", "docs", "docs")
const IGNORE_DIRS = new Set(["assets"])

function titleCase(str: string): string {
  return str
    .replace(/_/g, " ")
    .replace(/\.mdx?$/, "")
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

export function buildNavTree(): NavTree {
  if (!fs.existsSync(DOCS_DIR)) {
    return { sections: [] }
  }

  const sections: DocSection[] = []
  const baseItems = fs.readdirSync(DOCS_DIR)

  const sectionTitlesBySlug: Record<string, string> = {
    "compreensao-usuario": "Compreensão do Usuário",
    "entendimento-problema": "Entendimento do Problema",
    "plano-de-negocio": "Plano de Negócio",
    "solucao-problema": "Solução do Problema",
  }

  const rawItemTitles: Record<string, string> = {
    jornada_usuario: "Jornada do Usuário",
    personas: "Personas",
    publico_alvo: "Público-alvo",
    analise_negocios: "Análise de Negócios",
    mapeamento_problema: "Mapeamento do Problema",
    analise_de_mercado: "Análise de Mercado",
    estrategia_de_distribuicao: "Estratégia de Distribuição",
    metricas: "Métricas",
    modelo_de_monetizacao: "Modelo de Monetização",
    proposta_de_valor: "Proposta de Valor",
    roadmap: "Roadmap",
    inteligencia_artificial: "Inteligência Artificial",
    lgpd: "LGPD",
    requisitos: "Requisitos",
    rq_funcionais: "Requisitos Funcionais",
    rq_nao_funcionais: "Requisitos Não Funcionais",
  }

  const itemTitlesBySlug = Object.fromEntries(
    Object.entries(rawItemTitles).map(([key, value]) => [slugify(key), value]),
  )

  function collectDocs(dirPath: string): DocItem[] {
    const docs: DocItem[] = []

    const entries = fs.readdirSync(dirPath)
    entries.forEach((entry) => {
      const fullPath = path.join(dirPath, entry)
      const stat = fs.statSync(fullPath)

      if (stat.isDirectory()) {
        if (IGNORE_DIRS.has(path.basename(fullPath))) return
        docs.push(...collectDocs(fullPath))
      } else if (/\.mdx?$/.test(entry)) {
        const relativePath = path.relative(DOCS_DIR, fullPath)
        const slugifiedPath = slugPath(relativePath)
        const fileSlug = slugify(entry)
        const fileBaseName = entry.replace(/\.mdx?$/, "")

        docs.push({
          title: itemTitlesBySlug[fileSlug] || titleCase(fileBaseName),
          slug: fileSlug,
          path: relativePath,
          slugPath: slugifiedPath,
        })
      }
    })

    return docs
  }

  baseItems.forEach((item) => {
    const itemPath = path.join(DOCS_DIR, item)
    const stat = fs.statSync(itemPath)

    if (stat.isDirectory() && !IGNORE_DIRS.has(item)) {
      const sectionSlug = slugify(item)
      const sectionDocs = collectDocs(itemPath)
      const section: DocSection = {
        title: sectionTitlesBySlug[sectionSlug] || titleCase(item),
        slug: sectionSlug,
        children: sectionDocs,
      }

      sections.push(section)
    }
  })

  return { sections }
}

export function buildSlugMap(): SlugMap {
  if (!fs.existsSync(DOCS_DIR)) {
    return {}
  }

  const map: SlugMap = {}

  function traverse(dir: string) {
    const items = fs.readdirSync(dir)

    items.forEach((item) => {
      const itemPath = path.join(dir, item)
      const stat = fs.statSync(itemPath)

      if (stat.isDirectory()) {
        if (IGNORE_DIRS.has(path.basename(itemPath))) return
        traverse(itemPath)
      } else if (/\.mdx?$/.test(item)) {
        const relativePath = path.relative(DOCS_DIR, itemPath)
        const slug = slugPath(relativePath)
        map[slug] = relativePath
      }
    })
  }

  traverse(DOCS_DIR)
  return map
}

export function getDocPath(slug: string): string | null {
  const slugMap = buildSlugMap()
  return slugMap[slug] || null
}

export function readDocContent(slug: string): string | null {
  const relativePath = getDocPath(slug)
  if (!relativePath) return null

  const filePath = path.join(DOCS_DIR, relativePath)
  try {
    return fs.readFileSync(filePath, "utf-8")
  } catch {
    return null
  }
}

export function extractHeadings(markdown: string): Array<{ level: number; text: string; id: string }> {
  const lines = markdown.split("\n")
  const headings: Array<{ level: number; text: string; id: string }> = []
  const seenIds: Record<string, number> = {}

  lines.forEach((line) => {
    const match = line.match(/^(#{2,3})\s+(.+)$/)
    if (match) {
      const level = match[1].length
      const text = match[2]
      const baseId = text
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
      const count = (seenIds[baseId] || 0) + 1
      seenIds[baseId] = count
      const id = count > 1 ? `${baseId}-${count}` : baseId
      headings.push({ level, text, id })
    }
  })

  return headings
}

export type { DocSection, DocItem, NavTree, SlugMap } from "./docs.types"
