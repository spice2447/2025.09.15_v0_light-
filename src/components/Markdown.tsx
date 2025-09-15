interface MarkdownProps {
  source: string
}

export function Markdown({ source }: MarkdownProps) {
  // Simple markdown-to-HTML conversion for basic content
  const convertMarkdownToHtml = (markdown: string) => {
    return markdown
      .replace(/^# (.*$)/gim, '<h1 class="text-4xl font-bold mb-6 text-balance">$1</h1>')
      .replace(/^## (.*$)/gim, '<h2 class="text-3xl font-bold mb-4 mt-8 text-balance">$1</h2>')
      .replace(/^### (.*$)/gim, '<h3 class="text-2xl font-semibold mb-3 mt-6 text-balance">$1</h3>')
      .replace(/^#### (.*$)/gim, '<h4 class="text-xl font-semibold mb-2 mt-4 text-balance">$1</h4>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-muted px-2 py-1 rounded text-sm font-mono text-foreground">$1</code>')
      .replace(/\[([^\]]+)\]$$([^)]+)$$/g, '<a href="$2" class="text-primary hover:underline font-medium">$1</a>')
      .replace(/^- (.*$)/gim, '<li class="text-muted-foreground text-pretty">$1</li>')
      .replace(/^\d+\. (.*$)/gim, '<li class="text-muted-foreground text-pretty">$1</li>')
      .replace(/\n\n/g, '</p><p class="mb-4 text-muted-foreground leading-relaxed text-pretty">')
      .replace(/^(?!<[h|l|c|s|e|a])/gm, '<p class="mb-4 text-muted-foreground leading-relaxed text-pretty">')
      .replace(/$(?![>])/gm, "</p>")
  }

  const htmlContent = convertMarkdownToHtml(source)

  return <div className="prose prose-gray max-w-none" dangerouslySetInnerHTML={{ __html: htmlContent }} />
}
