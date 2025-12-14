"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Moon, Sun } from "lucide-react"
import { Sidebar } from "@/components/docs/sidebar"
import type { NavTree } from "@/lib/docs.types"

interface DocsShellProps {
  navTree: NavTree
  children: React.ReactNode
}

export function DocsShell({ navTree, children }: DocsShellProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const initialTheme = savedTheme || (prefersDark ? "dark" : "light")

    setTheme(initialTheme)
    applyTheme(initialTheme)
  }, [])

  const applyTheme = (newTheme: "light" | "dark") => {
    const html = document.documentElement
    if (newTheme === "dark") {
      html.classList.add("dark")
    } else {
      html.classList.remove("dark")
    }
  }

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    applyTheme(newTheme)
    localStorage.setItem("theme", newTheme)
  }

  if (!mounted) {
    return null
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar navTree={navTree} />

      <div className="flex-1 flex flex-col lg:ml-64">
        <header className="sticky top-0 z-30 bg-background border-b border-border">
          <div className="flex items-center justify-between h-16 px-6">
            <Link href="/docs" className="flex items-center gap-3 text-xl font-bold">
              <Image
                src="/assets/logo.png"
                alt="Alimaps logo"
                width={40}
                height={40}
                className="rounded-md"
              />
              Alimaps
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-6 py-8">{children}</div>
        </main>
      </div>
    </div>
  )
}
