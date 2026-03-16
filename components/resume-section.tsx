"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Download, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

const PDF_URL = "/lebenslauf.pdf"

export function ResumeSection() {
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = 2

  return (
    <section
      id="lebenslauf"
      className="py-24 lg:py-32 bg-gradient-to-b from-slate-950/50 to-background relative"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Lebenslauf
          </h2>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            <a href={PDF_URL} download>
              <Download className="size-4 mr-2" />
              PDF herunterladen
            </a>
          </Button>
        </motion.div>

        {/* PDF Viewer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-4xl mx-auto"
        >
          {/* Desktop: PDF iframe */}
          <div className="hidden md:block">
            <div className="rounded-xl border border-border overflow-hidden bg-card/50">
              <iframe
                src={`${PDF_URL}#page=${currentPage}&view=FitH`}
                className="w-full h-[800px]"
                title="Lebenslauf von Hubertus Knobling"
              />
            </div>

            {/* Page Navigation */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="size-4" />
                <span className="sr-only">Vorherige Seite</span>
              </Button>
              <span className="text-sm text-muted-foreground">
                Seite {currentPage} von {totalPages}
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="size-4" />
                <span className="sr-only">Nächste Seite</span>
              </Button>
            </div>
          </div>

          {/* Mobile: Prominent download button only */}
          <div className="md:hidden text-center">
            <p className="text-muted-foreground mb-6">
              Laden Sie meinen vollständigen Lebenslauf als PDF herunter.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold w-full"
            >
              <a href={PDF_URL} download>
                <Download className="size-4 mr-2" />
                Lebenslauf herunterladen
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
