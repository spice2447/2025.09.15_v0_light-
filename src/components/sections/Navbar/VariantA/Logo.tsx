import Link from "next/link"

export function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
        <span className="text-primary-foreground font-bold text-lg">Q</span>
      </div>
      <span className="font-bold text-xl text-foreground">Qezvoro</span>
    </Link>
  )
}
