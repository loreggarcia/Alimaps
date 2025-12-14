import { notFound } from "next/navigation"
import { readDocContent, extractHeadings, getDocPath } from "@/lib/docs"
import { MarkdownContent } from "@/components/docs/markdown-content"
import { TableOfContents } from "@/components/docs/table-of-contents"

interface DocPageProps {
  params: Promise<{
    slug: string[]
  }>
}

export async function generateMetadata({ params }: DocPageProps) {
  const { slug } = await params
  const slugString = slug.join("/")
  const docPath = getDocPath(slugString)

  if (!docPath) {
    return {
      title: "Not Found",
    }
  }

  const fileName = docPath.split("/").pop()?.replace(/\.md$/, "").replace(/_/g, " ") || "Document"

  return {
    title: `${fileName} - Documentation`,
    description: `Documentation page for ${fileName}`,
  }
}

export default async function DocPage({ params }: DocPageProps) {
  const { slug } = await params
  const slugString = slug.join("/")

  const content = readDocContent(slugString)

  if (!content) {
    notFound()
  }

  const headings = extractHeadings(content)

  return (
    <div className="relative flex">
      <div className="flex-1">
        <MarkdownContent content={content} />
      </div>
      <TableOfContents headings={headings} />
    </div>
  )
}
