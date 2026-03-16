"use client"

import { Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 bg-slate-950 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="text-muted-foreground text-sm">
            © 2026 Hubertus Knobling
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Start
            </a>
            <a
              href="#kurse"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Kurse
            </a>
            <a
              href="#kontakt"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Kontakt
            </a>
            <a
              href="/impressum"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Impressum
            </a>
            <a
              href="/datenschutz"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Datenschutz
            </a>
          </nav>

          {/* Contact Info */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a
              href="mailto:hubertus.knobling@proton.me"
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Mail className="size-3.5" />
              <span className="hidden sm:inline">hubertus.knobling@proton.me</span>
              <span className="sm:hidden">E-Mail</span>
            </a>
            <a
              href="tel:+4915679640565"
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
            >
              <Phone className="size-3.5" />
              <span className="hidden sm:inline">+49 15679 640565</span>
              <span className="sm:hidden">Telefon</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
