interface MarkdownContentProps {
  content: string
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  // Simple markdown to HTML converter
  // Strip YAML frontmatter if present
  let html = content.replace(/^---[\s\S]*?---\s*/, "")

  // Normalize manual spacing entities into real non-breaking spaces before escaping
  html = html.replace(/&emsp;/g, "\u00A0\u00A0\u00A0\u00A0")
  html = html.replace(/&nbsp;/g, "\u00A0")

  // Escape HTML first (work on plain markdown)
  html = html.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

  // Headings with IDs
  html = html.replace(/^### (.*?)$/gm, (_, text) => {
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
    return `<h3 id="${id}" class="text-lg font-semibold mt-6 mb-3">${text}</h3>`
  })

  html = html.replace(/^## (.*?)$/gm, (_, text) => {
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
    return `<h2 id="${id}" class="text-2xl font-bold mt-8 mb-4">${text}</h2>`
  })

  html = html.replace(/^# (.*?)$/gm, '<h1 class="text-4xl font-bold mb-6">$1</h1>')

  // Restore explicit line breaks written as <br> in markdown
  html = html.replace(/&lt;br\s*\/?&gt;/gi, "<br />")

  // Horizontal rules
  html = html.replace(/^---$/gm, '<hr class="my-6 border-t border-white/60" />')

  // Images (support relative assets -> public)
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
    const cleanedSrc = src.replace(/^\.{1,2}\//, "")
    const normalized = cleanedSrc.includes("assets/")
      ? `/assets/${cleanedSrc.split("/").pop()}`
      : cleanedSrc
    return `<img src="${normalized}" alt="${alt}" class="my-4 rounded-md shadow-sm max-w-full" />`
  })

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
  html = html.replace(/__([^_]+)__/g, '<strong class="font-semibold">$1</strong>')

  // Italic
  html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
  html = html.replace(/_([^_]+)_/g, '<em class="italic">$1</em>')

  // Code blocks
  html = html.replace(
    /```([\s\S]*?)```/g,
    '<pre class="bg-muted p-4 rounded-lg overflow-x-auto my-4"><code>$1</code></pre>',
  )

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code class="bg-muted px-2 py-1 rounded text-sm font-mono">$1</code>')

  // Lists
  html = html.replace(/^\* (.*?)$/gm, '<li class="ml-6 list-disc">$1</li>')
  html = html.replace(/^- (.*?)$/gm, '<li class="ml-6 list-disc">$1</li>')
  html = html.replace(/^\d+\. (.*?)$/gm, '<li class="ml-6 list-decimal">$1</li>')
  html = html.replace(/((?:<li[^>]*>.*<\/li>\s*)+)/g, (match) => `<ul class="my-4">${match}</ul>`)

  // Blockquotes (group contiguous lines; support escaped &gt; after HTML escape)
  html = html.replace(/(^&gt;.*(?:\n&gt;.*)*)/gm, (block) => {
    const lines = block
      .split("\n")
      .map((line) => line.replace(/^&gt;\s?/, "").trim())
      .join(" ")
    return `<blockquote class="my-4 border-l-4 border-primary pl-4 italic">${lines}</blockquote>`
  })

  // Tables (GitHub-style)
  const tableRegex = /(^\|.+\|\s*\n\|[-:|\s]+\|\s*\n(?:\|.*\|\s*\n)+)/gm
  html = html.replace(tableRegex, (tableBlock) => {
    const lines = tableBlock
      .trim()
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)

    if (lines.length < 2) return tableBlock

    const headerCells = lines[0]
      .split("|")
      .map((c) => c.trim())
      .filter(Boolean)
      .map(
        (c) =>
          `<th class="border px-3 py-2 text-left font-semibold" style="border-color: var(--primary); color: var(--foreground);">${c}</th>`,
      )
      .join("")

    const bodyLines = lines.slice(2)
    const body = bodyLines
      .map((row) => {
        const cells = row
          .split("|")
          .map((c) => c.trim())
          .filter(Boolean)
          .map(
            (c) =>
              `<td class="border px-3 py-2 align-top" style="border-color: var(--primary); color: var(--foreground);">${c}</td>`,
          )
          .join("")
        return `<tr>${cells}</tr>`
      })
      .join("")

    return `<table class="w-full border-collapse my-4 rounded-md overflow-hidden" style="border: 1px solid var(--primary);"><thead><tr>${headerCells}</tr></thead><tbody>${body}</tbody></table>`
  })

  // Paragraphs: wrap plain text blocks, leave block elements alone
  const paragraphBlocks = html.split(/\n{2,}/).map((chunk) => chunk.trim())
  html = paragraphBlocks
    .map((chunk) => {
      if (!chunk) return ""
      if (/^<(h\d|ul|ol|table|blockquote|img|pre|hr)/i.test(chunk)) return chunk
      return `<p class="my-4">${chunk}</p>`
    })
    .join("\n")

  return (
    <div
      className="prose prose-sm max-w-none dark:prose-invert
        prose-headings:font-bold prose-a:text-primary prose-a:underline
        prose-code:text-sm prose-code:font-mono prose-code:bg-muted prose-code:px-2 prose-code:py-1 prose-code:rounded
        prose-pre:bg-muted prose-pre:p-4 prose-pre:rounded-lg prose-pre:overflow-x-auto
        prose-strong:font-semibold prose-em:italic
        prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic
      "
      style={{ fontSize: "clamp(16px, 1.1vw, 19px)" }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
