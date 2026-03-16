"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const trustIndicators = [
  "AWS & Azure zertifiziert",
  "Online & Präsenz",
  "Deutsch & Englisch",
]

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden pt-20 pb-16 lg:pt-24 lg:pb-24">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-background to-slate-900" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
            >
              Freiberuflicher Trainer für Python und Linux
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance leading-tight"
            >
              Praxisnahe Schulungen für Teams in Unternehmen, Hochschulen und Forschungseinrichtungen
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl"
            >
              Ich helfe dabei, Ihre Mitarbeitenden mit modernen Python- und Linux-Kenntnissen auszustatten. Fundierte Theorie kombiniert mit vielen praktischen Übungen.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-base shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
              >
                <a href="#kurse">Kurse ansehen</a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border hover:bg-secondary/50 px-8 py-6 text-base"
              >
                <a href="#kontakt">Kontakt aufnehmen</a>
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-x-6 gap-y-2"
            >
              {trustIndicators.map((indicator) => (
                <div
                  key={indicator}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <Check className="size-4 text-primary" />
                  <span>{indicator}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Soft shadow/glow */}
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl scale-90" />

              {/* Profile image container */}
              <div className="relative size-64 sm:size-72 lg:size-80 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl shadow-primary/10">
                <Image
                  src="https://coaching.knobling.info/Hubertus_profile_image.png"
                  alt="Hubertus Knobling - Python und Linux Trainer"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
