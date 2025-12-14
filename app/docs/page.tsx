import Link from "next/link"
import { buildNavTree } from "@/lib/docs"
import { ArrowRight } from "lucide-react"

export default function DocsIndex() {
  const navTree = buildNavTree()

  return (
    <div className="max-w-4xl">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Alimaps</h1>
        <p className="text-lg text-muted-foreground">
          Explore a documentação completa do projeto.
        </p>
      </div>

      <div className="grid gap-8">
        {navTree.sections.map((section) => (
          <div
            key={section.slug}
            className="border rounded-lg p-6 hover:bg-muted/30 transition-colors shadow-sm"
            style={{ borderColor: "var(--primary)" }}
          >
            <h2 className="text-2xl font-semibold mb-4">{section.title}</h2>

            {section.children && section.children.length > 0 && (
              <div className="space-y-2">
                {section.children.map((child) => (
                  <Link
                    key={child.slugPath}
                    href={`/docs/${child.slugPath}`}
                    className="flex items-center justify-between p-3 rounded-md hover:bg-muted transition-colors group"
                  >
                    <span className="text-foreground group-hover:text-primary transition-colors">{child.title}</span>
                    <ArrowRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
