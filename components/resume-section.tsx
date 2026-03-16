"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Download, FileText } from "lucide-react"

const PDF_URL = "/lebenslauf.pdf"

export function ResumeSection() {
  return (
    <section
      id="lebenslauf"
      className="py-20 lg:py-24 bg-gradient-to-b from-slate-950/50 to-background relative"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Lebenslauf
          </h2>
          <p className="text-muted-foreground mb-8">
            Vollständiger Lebenslauf mit Berufserfahrung, Zertifikaten und Fähigkeiten.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              <a href="/lebenslauf">
                <FileText className="size-4 mr-2" />
                Lebenslauf ansehen
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={PDF_URL} download>
                <Download className="size-4 mr-2" />
                PDF herunterladen
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
