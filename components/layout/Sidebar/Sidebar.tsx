"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"
import { usePathname, Link } from "@/i18n/navigation"
import { LayoutDashboard, LogOut } from "lucide-react"
import type { SessionUser } from "@/lib/auth"
import { useSidebar } from "@/components/layout/SidebarContext"
import { cn } from "@/lib/utils"

const SIDEBAR_WIDTH_EXPANDED = 256
const SIDEBAR_WIDTH_COLLAPSED = 72

interface SidebarProps {
  user: SessionUser
}

export function Sidebar({ user }: SidebarProps) {
  const { collapsed } = useSidebar()
  const t = useTranslations("dashboard")
  const pathname = usePathname()
  const isDashboard = pathname === "/dashboard" || pathname?.endsWith("/dashboard")

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" })
    window.location.href = "/"
  }

  const width = collapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH_EXPANDED

  return (
    <aside
      className="flex h-full min-h-0 flex-col border-r border-border bg-bg-secondary transition-[width] duration-200 ease-[ease]"
      style={{ width }}
    >
      {/* Top: apenas a logo — alinhada com os demais ícones (toggle fica só no header) */}
      <div
        className={cn(
          "flex h-14 shrink-0 items-center border-b border-border",
          collapsed ? "justify-center px-0" : "px-3"
        )}
      >
        {collapsed ? (
          <div className="flex size-10 items-center justify-center rounded-xl">
            <Image
              src="/logo.png"
              alt="Modux"
              width={40}
              height={40}
              className="size-10 rounded-xl object-contain"
            />
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt=""
              width={32}
              height={32}
              className="size-8 shrink-0 rounded-lg object-contain"
            />
            <span className="truncate text-lg font-semibold tracking-tight text-foreground">
              Modux
            </span>
          </div>
        )}
      </div>

      {/* User: name + email */}
      <div
        className={cn(
          "border-b border-border",
          collapsed ? "flex justify-center px-0 py-3" : "px-3 py-4"
        )}
      >
        {collapsed ? (
          <div
            className="flex size-8 items-center justify-center rounded-full bg-bg-tertiary text-xs font-medium text-foreground"
            title={user.name}
          >
            {user.name.charAt(0).toUpperCase()}
          </div>
        ) : (
          <>
            <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          </>
        )}
      </div>

      {/* Nav: middle — ícones alinhados no collapse */}
      <nav className={cn("flex-1 overflow-auto py-2", collapsed ? "px-0" : "px-2")}>
        <ul className="space-y-0.5">
          <li>
            <Link
              href="/dashboard"
              className={cn(
                "flex items-center text-sm font-medium transition-colors duration-200 ease-[ease]",
                collapsed
                  ? "justify-center size-10 mx-auto rounded-lg"
                  : "gap-3 rounded-lg px-3 py-2",
                isDashboard
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-bg-tertiary hover:text-foreground"
              )}
            >
              <LayoutDashboard className="size-5 shrink-0" />
              {!collapsed && <span>{t("title")}</span>}
            </Link>
          </li>
        </ul>
      </nav>

      {/* Bottom: logout — mesmo alinhamento no collapse */}
      <div className={cn("border-t border-border", collapsed ? "p-2 px-0" : "p-2")}>
        <button
          type="button"
          onClick={handleLogout}
          className={cn(
            "flex w-full items-center text-sm font-medium text-muted-foreground transition-colors duration-200 ease-[ease] hover:bg-bg-tertiary hover:text-foreground",
            collapsed
              ? "justify-center size-10 mx-auto rounded-lg"
              : "gap-3 rounded-lg px-3 py-2"
          )}
        >
          <LogOut className="size-5 shrink-0" />
          {!collapsed && <span>{t("logout")}</span>}
        </button>
      </div>
    </aside>
  )
}
