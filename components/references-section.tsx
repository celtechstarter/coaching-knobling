"use client"

import { motion } from "framer-motion"

const references = [
  {
    quote:
      "Die Schulung war klar strukturiert, praxisnah und direkt im Arbeitsalltag anwendbar.",
    author: "Projektleiter Softwareentwicklung",
  },
  {
    quote:
      "Unsere Studierenden haben besonders von den vielen Übungen und konkreten Beispielen profitiert.",
    author: "Professor für Informatik",
  },
  {
    quote:
      "Die Kombination aus Python- und Linux-Know-how war für unser Team genau richtig.",
    author: "Leiter eines Forschungsbereichs",
  },
]

export function ReferencesSection() {
  return (
    <section
      id="referenzen"
      className="py-24 lg:py-32 bg-gradient-to-b from-slate-950/50 to-background relative"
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
            Referenzen
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {references.map((ref, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="h-full p-6 lg:p-8 rounded-2xl border border-border bg-card/50 border-l-[3px] border-l-primary">
                <div className="text-6xl font-serif text-primary/20 leading-none mb-4 select-none">
                  "
                </div>
                <p className="text-foreground leading-relaxed mb-6">
                  {ref.quote}
                </p>
                <p className="text-sm text-muted-foreground font-medium">
                  — {ref.author}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
