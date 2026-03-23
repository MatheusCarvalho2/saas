"use client"

import { useLocale } from "next-intl"
import { useRouter } from "@/i18n/navigation"
import { useEffect, useRef } from "react"
import {
  getLocaleFromStorage,
  setLocaleStorage,
  setLocaleCookie,
} from "@/lib/locale-storage"
import { routing } from "@/i18n/routing"

/**
 * Sincroniza o idioma atual com o localStorage e restaura preferência salva
 * (cookie + refresh) quando o usuário volta e o cookie expirou.
 */
export function LocaleSync() {
  const locale = useLocale()
  const router = useRouter()
  const didRestore = useRef(false)

  useEffect(() => {
    setLocaleStorage(locale)
  }, [locale])

  useEffect(() => {
    if (didRestore.current) return
    const stored = getLocaleFromStorage()
    if (stored && routing.locales.includes(stored as "pt" | "en") && stored !== locale) {
      didRestore.current = true
      setLocaleCookie(stored)
      router.refresh()
    }
  }, [locale, router])

  return null
}
