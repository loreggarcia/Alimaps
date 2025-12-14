import type React from "react"

import { DocsShell } from "@/components/docs/docs-shell"
import { buildNavTree } from "@/lib/docs"

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const navTree = buildNavTree()

  return <DocsShell navTree={navTree}>{children}</DocsShell>
}
