import { redirect } from "next/navigation"
import { defaultLocale } from "@/src/i18n/locales"

export default function RootPage() {
  redirect(`/${defaultLocale}`)
}
