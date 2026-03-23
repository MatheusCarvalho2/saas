"use client"

import { useRef, useEffect } from "react"
import type { SessionUser } from "@/lib/auth"
import { SidebarProvider, useSidebar } from "@/components/layout/SidebarContext"
import { Sidebar } from "@/components/layout/Sidebar"
import { LocaleSwitcher } from "@/components/LocaleSwitcher"
import { Button } from "@/components/ui/button"
import { PanelLeftClose, PanelLeft } from "lucide-react"

interface AppLayoutProps {
  user: SessionUser
  children: React.ReactNode
}

function HeaderWithSidebar({ children }: { children: React.ReactNode }) {
  const { collapsed, toggle } = useSidebar()
  return (
    <>
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-bg-primary px-4">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={toggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeft className="size-5" /> : <PanelLeftClose className="size-5" />}
        </Button>
        <div className="flex items-center gap-2">
          <LocaleSwitcher />
        </div>
      </header>
      <main className="flex-1 overflow-auto">{children}</main>
    </>
  )
}

function AppLayoutInner({ user, children }: AppLayoutProps) {
  const sidebarRef = useRef<HTMLDivElement>(null)
  const { collapsed, collapse } = useSidebar()

  useEffect(() => {
    if (collapsed) return
    function handleClickOutside(e: MouseEvent) {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        collapse()
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [collapsed, collapse])

  return (
    <div className="flex min-h-dvh bg-background">
      <div ref={sidebarRef} className="flex h-dvh min-h-0 shrink-0">
        <Sidebar user={user} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col min-h-0">
        <HeaderWithSidebar>{children}</HeaderWithSidebar>
      </div>
    </div>
  )
}

export function AppLayout({ user, children }: AppLayoutProps) {
  return (
    <SidebarProvider>
      <AppLayoutInner user={user}>{children}</AppLayoutInner>
    </SidebarProvider>
  )
}
