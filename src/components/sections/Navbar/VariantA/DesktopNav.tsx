import Link from "next/link"
import { cn } from "@/lib/utils"

interface NavItem {
  href: string
  label: string
}

interface DesktopNavProps {
  navItems: NavItem[]
  currentPath: string
}

export function DesktopNav({ navItems, currentPath }: DesktopNavProps) {
  return (
    <nav className="hidden md:flex items-center space-x-6">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "text-sm font-medium transition-colors hover:text-primary",
            currentPath === item.href ? "text-primary" : "text-muted-foreground",
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}
