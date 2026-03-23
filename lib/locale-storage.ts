/** Chave usada no localStorage para persistir o idioma (espelho do cookie NEXT_LOCALE) */
export const LOCALE_STORAGE_KEY = "locale"

/** Nome do cookie que o next-intl usa para locale */
export const NEXT_LOCALE_COOKIE = "NEXT_LOCALE"

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365 // 1 ano

export function setLocaleStorage(locale: string): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // ignore
  }
}

export function getLocaleFromStorage(): string | null {
  if (typeof window === "undefined") return null
  try {
    return window.localStorage.getItem(LOCALE_STORAGE_KEY)
  } catch {
    return null
  }
}

/** Define o cookie NEXT_LOCALE para o servidor usar no próximo request */
export function setLocaleCookie(locale: string): void {
  if (typeof document === "undefined") return
  document.cookie = `${NEXT_LOCALE_COOKIE}=${locale}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`
}
