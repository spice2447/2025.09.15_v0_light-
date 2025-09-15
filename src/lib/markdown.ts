import { readFile } from "fs/promises"
import { join } from "path"
import type { Locale } from "@/src/i18n/locales"

export async function getMarkdownContent(locale: Locale, slug: string): Promise<string> {
  const filePath = join(process.cwd(), "content", locale, `${slug}.mdx`)
  try {
    const content = await readFile(filePath, "utf8")
    return content
  } catch (error) {
    console.error(`Error reading markdown file: ${filePath}`, error)
    return ""
  }
}
