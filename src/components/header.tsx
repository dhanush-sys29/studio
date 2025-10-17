"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Code, Menu } from "lucide-react"

import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)

      const sections = navItems.map((item) => document.querySelector(item.href))
      let currentSection = ""
      for (const section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            currentSection = `#${section.id}`
            break
          }
        }
      }
      setActiveSection(currentSection)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const NavLinks = ({ inSheet }: { inSheet?: boolean }) => (
    navItems.map((item) => (
      <Link
        key={item.label}
        href={item.href}
        onClick={() => inSheet && setIsMobileMenuOpen(false)}
        className={cn(
          "text-sm font-medium transition-colors hover:text-primary",
          activeSection === item.href
            ? "text-primary"
            : "text-muted-foreground",
          inSheet && "block py-2 text-lg"
        )}
      >
        {item.label}
      </Link>
    ))
  )

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-shadow",
        isScrolled ? "shadow-md" : ""
      )}
    >
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Code className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg">Dhanush Reddy</span>
        </Link>
        <nav className="hidden md:flex flex-1 items-center space-x-6">
          <NavLinks />
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <ThemeToggle />
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <Link href="/" className="flex items-center space-x-2 mb-8">
                  <Code className="h-6 w-6 text-primary" />
                  <span className="font-bold font-headline text-lg">Dhanush Reddy</span>
                </Link>
                <nav className="flex flex-col space-y-4">
                  <NavLinks inSheet />
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
