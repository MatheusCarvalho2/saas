"use client"

import { useTranslations } from "next-intl"
import { AccessPanel } from "@/components/organisms/AccessPanel"
import { AuroraBackground } from "@/components/backgrounds/AuroraBackground"
import { LocaleSwitcher } from "@/components/LocaleSwitcher"
import Image from "next/image"

interface AccessTemplateProps {
  /** Optional image for the left side. Falls back to Aurora background if not provided */
  imageSrc?: string
  imageAlt?: string
}

export function AccessTemplate({ imageSrc, imageAlt = "Decoration" }: AccessTemplateProps) {
  const t = useTranslations("access")
  const tTemplate = useTranslations("accessTemplate")

  return (
    <div className="flex min-h-dvh">
      {/* Left side - Image or Aurora background */}
      <aside className="relative hidden w-1/2 lg:block">
        {imageSrc ? (
          <div className="relative h-full w-full">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              className="object-cover"
              priority
              sizes="50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
          </div>
        ) : (
          <AuroraBackground />
        )}
        {/* Optional overlay content */}
        <div className="absolute inset-0 flex flex-col justify-end p-12 text-white">
          <blockquote className="text-lg font-medium opacity-90">
            &ldquo;{tTemplate("quote")}&rdquo;
          </blockquote>
        </div>
      </aside>

      {/* Right side - Login/Register forms */}
      <main className="flex w-full flex-1 flex-col items-center justify-center p-8 lg:w-1/2">
        <div className="absolute right-4 top-4">
          <LocaleSwitcher />
        </div>
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight">{t("title")}</h1>
            <p className="mt-2 text-muted-foreground">
              {t("subtitle")}
            </p>
          </div>
          <AccessPanel />
        </div>
      </main>
    </div>
  )
}
