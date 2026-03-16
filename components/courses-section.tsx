"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code2, Rocket, Terminal } from "lucide-react"

const courses = [
  {
    title: "Python Grundlagen",
    href: "/courses#python-grundlagen",
    icon: Code2,
    description:
      "Einführung in die Sprache, Datentypen, Kontrollstrukturen und sauberen Code. Ideal für Einsteigerinnen und Einsteiger.",
    tags: ["3 Tage", "Online / Präsenz", "DE / EN"],
  },
  {
    title: "Python Fortgeschritten",
    href: "/courses#python-fortgeschritten",
    icon: Rocket,
    description:
      "Vertiefung in Module, Testen, Packaging und Best Practices für produktiven Einsatz.",
    tags: ["3 Tage", "Online / Präsenz", "DE / EN"],
  },
  {
    title: "Linux Grundlagen",
    href: "/courses#linux-grundlagen",
    icon: Terminal,
    description:
      "Sicherer Umgang mit der Shell, Dateisystem, Rechten und typischen Admin-Aufgaben.",
    tags: ["3 Tage", "Online / Präsenz", "DE / EN"],
  },
]

export function CoursesSection() {
  return (
    <section id="kurse" className="py-24 lg:py-32 bg-background relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Kursangebote im Überblick
          </h2>
          <p className="text-lg text-muted-foreground">
            Drei kompakte Kurse, die sich flexibel an Ihre Organisation anpassen lassen.
          </p>
        </motion.div>

        {/* Course Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="h-full p-6 lg:p-8 rounded-2xl border border-border bg-card/50 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
                {/* Icon */}
                <div className="size-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 text-primary group-hover:bg-primary/20 transition-colors">
                  <course.icon className="size-6" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {course.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {course.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {course.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-secondary/70 text-secondary-foreground border-0 text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* CTA Link */}
                <a
                  href={course.href}
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors group/link"
                >
                  Mehr erfahren
                  <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Note & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12 space-y-6"
        >
          <p className="text-muted-foreground">
            Alle Kurse inhaltlich und organisatorisch anpassbar.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
          >
            <a href="#kontakt">Kurs anfragen</a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
