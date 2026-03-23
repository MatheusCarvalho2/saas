"use client"

import { useTranslations } from "next-intl"
import { useUser } from "@/components/layout/UserContext"

export function DashboardTemplate() {
  const t = useTranslations("dashboard")
  const user = useUser()

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold tracking-tight text-foreground">
        {t("title")}
      </h1>
      <p className="mt-2 text-muted-foreground">{t("welcome", { name: user.name })}</p>
    </div>
  )
}
