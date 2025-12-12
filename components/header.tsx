"use client"

import { useState } from "react"
import { Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import MobileNav from "./mobile-nav"
import { motion } from "framer-motion"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { label: "الرئيسية", href: "#" },
    { label: "مؤلفاتك في إبراهيم", href: "#books" },
    { label: "دراسات وبحائث", href: "#research" },
    { label: "الوسائط التعليمية", href: "#media" },
    { label: "تواصل معنا", href: "#contact" },
  ]

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm"
      >
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3 w-12 sm:w-auto">
              {/* Logo placeholder removed temporarily */}
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, color: "var(--purple-accent)" }}
                  className="text-[var(--gray-text)] hover:text-[var(--purple-accent)] font-medium transition-colors text-sm whitespace-nowrap"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 sm:gap-3"
            >
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600 hidden sm:flex hover:bg-gray-100 h-9 w-9 sm:h-10 sm:w-10"
              >
                <Search className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden h-9 w-9 sm:h-10 sm:w-10"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hidden lg:flex rounded-full border border-gray-200 h-10 w-10"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      <MobileNav open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} links={navLinks} />
    </>
  )
}
