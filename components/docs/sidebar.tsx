"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import type { NavTree, DocSection } from "@/lib/docs.types"

interface SidebarProps {
  navTree: NavTree
}

export function Sidebar({ navTree }: SidebarProps) {
  const pathname = usePathname()
  const [expandedSections, setExpandedSections] = useState<string[]>(navTree.sections.map((s) => s.slug))
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleSection = (slug: string) => {
    setExpandedSections((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]))
  }

  const isActive = (slug: string): boolean => {
    return pathname.includes(slug)
  }

  const renderItem = (slugPath: string, title: string) => {
    const href = `/docs/${slugPath}`
    const active = isActive(slugPath)

    return (
      <Link
        key={slugPath}
        href={href}
        className={`block px-3 py-2 rounded-md text-sm transition-colors ${
          active
            ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium"
            : "text-sidebar-foreground hover:bg-sidebar-accent"
        }`}
        onClick={() => setMobileOpen(false)}
      >
        {title}
      </Link>
    )
  }

  const renderSection = (section: DocSection) => {
    const isExpanded = expandedSections.includes(section.slug)

    return (
      <div key={section.slug} className="mb-1">
        <button
          onClick={() => toggleSection(section.slug)}
          className="w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
        >
          <span>{section.title}</span>
          <ChevronDown size={16} className={`transition-transform ${isExpanded ? "rotate-180" : ""}`} />
        </button>

        {isExpanded && section.children && (
          <div className="pl-2 border-l border-sidebar-border">
            {section.children.map((child) => renderItem(child.slugPath, child.title))}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 hover:bg-sidebar-accent rounded-md"
      >
        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border overflow-y-auto pt-16 lg:pt-0 lg:relative transition-transform duration-300 z-40 lg:z-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <nav className="p-4 space-y-2">{navTree.sections.map((section) => renderSection(section))}</nav>
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setMobileOpen(false)} />}
    </>
  )
}
