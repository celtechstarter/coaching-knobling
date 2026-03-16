"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NavigationWrapper as Navigation } from "@/components/navigation-wrapper"
import { Footer } from "@/components/footer"

const courses = [
  {
    id: "python-grundlagen",
    title: "Python Grundlagen",
    image: "/python-grundlagen.png",
    description:
      "Solide Einführung in die Sprache, ideal für Teams, die bisher wenig oder keine Erfahrung mit Python haben.",
    topics: [
      "Grundlegende Syntax und Datentypen",
      "Kontrollstrukturen und Funktionen",
      "Arbeiten mit Modulen und virtuellen Umgebungen",
      "Les- und wartbarer Code in Python",
    ],
    audience: [
      "Einsteigerinnen und Einsteiger mit Programmiererfahrung in anderen Sprachen",
      "Teams, die Python für Skripte, Automatisierung oder Datenverarbeitung einsetzen möchten",
    ],
    imageLeft: true,
  },
  {
    id: "python-fortgeschritten",
    title: "Python Fortgeschritten",
    image: "/python-fortgeschritten.jpg",
    description:
      "Vertiefung für Teams, die Python bereits produktiv einsetzen und ihren Code langfristig wartbar gestalten möchten.",
    topics: [
      "Modulares Design und Paketstruktur",
      "Testing-Grundlagen und einfache Teststrategien",
      "Fehlerbehandlung und Logging",
      "Performance-Überlegungen und Profiling auf Einsteigerniveau",
    ],
    audience: [
      "Entwicklerinnen und Entwickler mit erster Python-Erfahrung",
      "Teams, die bestehende Skripte in robuste Werkzeuge überführen möchten",
    ],
    imageLeft: false,
  },
  {
    id: "linux-grundlagen",
    title: "Linux Grundlagen",
    image: "/linux-grundlagen.jpeg",
    description:
      "Sicherer Einstieg in Arbeit mit der Shell und typischen Aufgaben unter Linux.",
    topics: [
      "Navigation im Dateisystem",
      "Dateien und Prozesse verwalten",
      "Benutzer, Gruppen und Rechte verstehen",
      "Shell-Skripte für wiederkehrende Aufgaben",
    ],
    audience: [
      "Mitarbeitende, die regelmäßig auf Linux-Systemen arbeiten",
      "Teams, die eigene Werkzeuge und Skripte aufbauen möchten",
    ],
    imageLeft: true,
  },
]

const formatData = [
  {
    course: "Python Grundlagen",
    format: "Online oder Präsenz",
    language: "Deutsch oder Englisch",
    duration: "3 Tage oder nach Vereinbarung",
  },
  {
    course: "Python Fortgeschritten",
    format: "Online oder Präsenz",
    language: "Deutsch oder Englisch",
    duration: "3 Tage oder nach Vereinbarung",
  },
  {
    course: "Linux Grundlagen",
    format: "Online oder Präsenz",
    language: "Deutsch oder Englisch",
    duration: "3 Tage oder nach Vereinbarung",
  },
]

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation subpage />

      {/* Page Header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-slate-950 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Kurse
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Alle Kurse sind modular aufgebaut und können inhaltlich und
              organisatorisch an Ihre Ziele angepasst werden.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Course Detail Blocks */}
      {courses.map((course, index) => (
        <section
          key={course.id}
          id={course.id}
          className={`py-20 lg:py-28 ${index % 2 === 0 ? "bg-background" : "bg-slate-950/40"}`}
        >
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: course.imageLeft ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className={course.imageLeft ? "" : "lg:order-last"}
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-border shadow-2xl shadow-black/30">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: course.imageLeft ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                  {course.title}
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {course.description}
                </p>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">
                      Themen (Auswahl)
                    </h3>
                    <ul className="space-y-2">
                      {course.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-3">
                          <Check className="size-4 text-primary mt-0.5 shrink-0" />
                          <span className="text-muted-foreground text-sm">
                            {topic}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-primary uppercase tracking-wider mb-3">
                      Zielgruppe
                    </h3>
                    <ul className="space-y-2">
                      {course.audience.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <Check className="size-4 text-primary mt-0.5 shrink-0" />
                          <span className="text-muted-foreground text-sm">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Format Table */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="overflow-x-auto rounded-2xl border border-border">
              <div className="min-w-[600px]">
                {/* Table Header */}
                <div className="grid grid-cols-4 bg-secondary/50 border-b border-border px-6 py-3">
                  {["Kurs", "Format", "Sprache", "Dauer"].map((h) => (
                    <div
                      key={h}
                      className="text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                    >
                      {h}
                    </div>
                  ))}
                </div>

                {/* Table Rows */}
                {formatData.map((row, i) => (
                  <div
                    key={row.course}
                    className={`grid grid-cols-4 px-6 py-4 bg-card/50 ${
                      i < formatData.length - 1 ? "border-b border-border" : ""
                    }`}
                  >
                    <div className="text-sm font-medium text-foreground">
                      {row.course}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {row.format}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {row.language}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {row.duration}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-muted-foreground text-sm mt-6 text-center">
              Alle Kurse können hinsichtlich Dauer, Schwerpunkten und Beispielen
              an Ihre Organisation angepasst werden.
            </p>

            <div className="text-center mt-8">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-10"
              >
                <a href="/#kontakt">Kurs anfragen</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
