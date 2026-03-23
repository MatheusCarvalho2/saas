"use client"

import { createContext, useContext, useState, useCallback } from "react"

type SidebarContextValue = {
  collapsed: boolean
  toggle: () => void
  collapse: () => void
}

const SidebarContext = createContext<SidebarContextValue | null>(null)

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const toggle = useCallback(() => setCollapsed((c) => !c), [])
  const collapse = useCallback(() => setCollapsed(true), [])
  return (
    <SidebarContext.Provider value={{ collapsed, toggle, collapse }}>
      {children}
    </SidebarContext.Provider>
  )
}

export function useSidebar() {
  const ctx = useContext(SidebarContext)
  if (!ctx) throw new Error("useSidebar must be used within SidebarProvider")
  return ctx
}
