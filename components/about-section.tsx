"use client"

import { motion } from "framer-motion"
import { ArrowRight, Check } from "lucide-react"

const targetAudience = [
  "Entwicklerinnen und Entwickler, die Python und Linux systematisch lernen möchten",
  "Data-Science- und Forschungs-Teams, die robuste Werkzeuge aufbauen wollen",
  "Lehrstühle und Institute, die ihre Studierenden praxisnah schulen möchten",
]

const credentials = [
  {
    company: "Pluvion GmbH",
    role: "Solutions Engineer",
    period: "2025–heute",
  },
  {
    company: "Techstarter GmbH",
    role: "Lehrer für Cloud- und Webentwicklung",
    period: "2023–2025",
  },
  {
    company: "Nebenberuflicher Dozent",
    role: "Seminarleiter für Python- und Linuxkurse",
    period: "2024–heute",
  },
]

export function AboutSection() {
  return (
    <section
      id="ueber-mich"
      className="py-24 lg:py-32 bg-gradient-to-b from-background to-slate-950/50 relative"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Über mich
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Column - Text (60%) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Ich bin freiberuflicher Trainer und Dozent mit Schwerpunkt auf Python und Linux. In meinen Trainings kombiniere ich fundierte Theorie mit vielen praktischen Übungen. Meine Zielgruppen sind Teams in Unternehmen, Hochschulen und Forschungseinrichtungen, die mit Daten, Automatisierung oder wissenschaftlichem Rechnen arbeiten.
            </p>

            <h3 className="text-xl font-semibold text-foreground mb-4">
              Für wen sind die Kurse geeignet?
            </h3>

            <ul className="space-y-3">
              {targetAudience.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="size-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column - Credentials Card (40%) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="p-6 rounded-2xl border border-border bg-card/50">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Berufserfahrung
              </h3>
              <div className="space-y-4">
                {credentials.map((credential, index) => (
                  <div
                    key={index}
                    className="pb-4 border-b border-border last:border-0 last:pb-0"
                  >
                    <div className="font-medium text-foreground">
                      {credential.company}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {credential.role}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {credential.period}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#lebenslauf"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium mt-6 transition-colors group"
              >
                Vollständigen Lebenslauf ansehen
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
