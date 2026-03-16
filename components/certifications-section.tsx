"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const certifications = [
  { name: "IHK Fachinformatiker", year: "2026" },
  { name: "AWS Solutions Architect", year: "2025" },
  { name: "AZ-900 Azure Fundamentals", year: "2024" },
  { name: "AWS Cloud Practitioner", year: "2024" },
  { name: "Certified Scrum Master", year: "2024" },
  { name: "LPI Linux Essentials", year: "2024" },
]

export function CertificationsSection() {
  return (
    <section
      id="zertifikate"
      className="py-24 lg:py-32 bg-background relative"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
              Zertifizierungen
            </h2>
          </motion.div>

          {/* Certifications as badge pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {certifications.map((cert) => (
              <Badge
                key={cert.name}
                variant="outline"
                className="px-4 py-2.5 text-sm border-primary/30 bg-primary/5 text-foreground"
              >
                {cert.name} ({cert.year})
              </Badge>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
