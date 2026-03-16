"use client"

import { motion } from "framer-motion"
import { Mail, Phone, Settings, Presentation } from "lucide-react"

const steps = [
  {
    icon: Mail,
    title: "Anfrage",
    description: "Sie beschreiben Ihren Bedarf — per E-Mail oder Telefon.",
  },
  {
    icon: Phone,
    title: "Vorgespräch",
    description: "Wir klären Ziele, Vorkenntnisse und Rahmenbedingungen.",
  },
  {
    icon: Settings,
    title: "Anpassung",
    description: "Ich passe Inhalte und Übungen an Ihr Team an.",
  },
  {
    icon: Presentation,
    title: "Schulung",
    description: "Praxisnahes Training — online oder bei Ihnen vor Ort.",
  },
]

export function ProcessSection() {
  return (
    <section id="ablauf" className="py-24 lg:py-32 bg-background relative">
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
            So läuft es ab
          </h2>
          <p className="text-lg text-muted-foreground">
            Von der Anfrage bis zur Schulung — in vier einfachen Schritten.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connecting line - horizontal on desktop, vertical on mobile */}
          <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-border" />
          <div className="lg:hidden absolute top-0 bottom-0 left-6 w-0.5 bg-border" />

          <div className="grid lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0"
              >
                {/* Step number and icon */}
                <div className="relative z-10 flex items-center justify-center size-12 lg:size-20 rounded-full bg-background border-2 border-primary/30 shrink-0">
                  <step.icon className="size-5 lg:size-8 text-primary" />
                </div>

                {/* Content */}
                <div className="lg:text-center lg:mt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
