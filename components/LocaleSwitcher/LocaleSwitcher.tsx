"use client"

import { useLocale } from "next-intl"
import { useRouter } from "@/i18n/navigation"
import { setLocaleStorage, setLocaleCookie } from "@/lib/locale-storage"
import { routing } from "@/i18n/routing"
import { Button } from "@/components/ui/button"

const localeLabels: Record<string, string> = {
  pt: "PT",
  en: "EN",
}

export function LocaleSwitcher() {
  const locale = useLocale()
  const router = useRouter()

  function switchLocale(newLocale: string) {
    if (newLocale === locale) return
    setLocaleStorage(newLocale)
    setLocaleCookie(newLocale)
    router.refresh()
  }

  return (
    <div className="flex gap-1" role="group" aria-label="Idioma">
      {routing.locales.map((loc) => (
        <Button
          key={loc}
          variant={locale === loc ? "default" : "ghost"}
          size="sm"
          onClick={() => switchLocale(loc)}
        >
          {localeLabels[loc] ?? loc}
        </Button>
      ))}
    </div>
  )
}
