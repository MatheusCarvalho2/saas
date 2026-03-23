import { headers } from "next/headers"
import { getSessionUser } from "@/lib/auth"
import { redirect } from "@/i18n/navigation"
import { UserProvider } from "@/components/layout/UserContext"
import { AppLayout } from "@/components/layout/AppLayout"

export default async function AppShellLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const h = await headers()
  const user = await getSessionUser(h)
  if (!user) {
    redirect("/")
  }

  return (
    <UserProvider user={user}>
      <AppLayout user={user}>{children}</AppLayout>
    </UserProvider>
  )
}
