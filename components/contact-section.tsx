"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Mail, Phone } from "lucide-react"

export function ContactSection() {
  const mailtoLink = `mailto:hubertus.knobling@proton.me?subject=Kursanfrage&body=Kurs:%20[Bitte ausfüllen]%0AZeitraum:%20[Bitte ausfüllen]%0ATeilnehmerzahl:%20[Bitte ausfüllen]`

  return (
    <section
      id="kontakt"
      className="py-24 lg:py-32 bg-gradient-to-b from-background to-slate-950/50 relative"
    >
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
              Kurs anfragen
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Sie möchten einen Kurs buchen oder haben Fragen zu Inhalten und Formaten? Schreiben Sie mir eine E-Mail mit einigen Stichpunkten zu Ihrem Bedarf.
            </p>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-10 py-7 text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
            >
              <a href={mailtoLink}>
                <Mail className="size-5 mr-2" />
                E-Mail mit Kursanfrage öffnen
              </a>
            </Button>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-muted-foreground"
          >
            <a
              href="mailto:hubertus.knobling@proton.me"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail className="size-4" />
              hubertus.knobling@proton.me
            </a>
            <span className="hidden sm:inline text-border">·</span>
            <a
              href="tel:+4915679640565"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone className="size-4" />
              +49 15679 640565
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
