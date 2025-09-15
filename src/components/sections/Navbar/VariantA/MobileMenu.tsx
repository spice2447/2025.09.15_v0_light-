"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface NavItem {
  href: string
  label: string
}

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  navItems: NavItem[]
  currentPath: string
  ctaText: string
  ctaHref: string
}

export function MobileMenu({ isOpen, onClose, navItems, currentPath, ctaText, ctaHref }: MobileMenuProps) {
  if (!isOpen) return null

  return (
    <div className="md:hidden border-t bg-background">
      <nav className="container mx-auto px-4 py-4 space-y-4">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className={cn(
              "block text-sm font-medium transition-colors hover:text-primary",
              currentPath === item.href ? "text-primary" : "text-muted-foreground",
            )}
          >
            {item.label}
          </Link>
        ))}
        <Button asChild className="w-full">
          <Link href={ctaHref} onClick={onClose}>
            {ctaText}
          </Link>
        </Button>
      </nav>
    </div>
  )
}
