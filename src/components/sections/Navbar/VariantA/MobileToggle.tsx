"use client"

import { Button } from "@/components/ui/button"
import { Icons } from "@/src/components/ui/icons"

interface MobileToggleProps {
  isOpen: boolean
  onToggle: () => void
}

export function MobileToggle({ isOpen, onToggle }: MobileToggleProps) {
  return (
    <Button variant="ghost" size="sm" className="md:hidden" onClick={onToggle} aria-label="Toggle menu">
      {isOpen ? <Icons.X /> : <Icons.Menu />}
    </Button>
  )
}
