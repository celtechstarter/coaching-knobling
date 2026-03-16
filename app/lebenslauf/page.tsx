"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Download, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NavigationWrapper as Navigation } from "@/components/navigation-wrapper"
import { Footer } from "@/components/footer"

const PDF_URL = "/lebenslauf.pdf"

const experience = [
  {
    company: "Pluvion GmbH",
    location: "Kitzingen",
    role: "Solutions Engineer",
    period: "2025–Heute",
    tasks: [
      "Aufbau und Betrieb von Kubernetes- und GitOps-Infrastrukturen (Argo CD, CI/CD)",
      "Entwicklung und Automatisierung von DevOps-Workflows",
      "Unterstützung von Kundenentwicklern bei der technischen Integration von API-Lösungen",
      "Technische Beratung zu Cloud- und Deployment-Architekturen",
    ],
  },
  {
    company: "Techstarter GmbH",
    location: "Würzburg",
    role: "Lehrer für Cloud- und Webentwicklung",
    period: "2023–2025",
    tasks: [
      "Tätigkeit bis April 2025",
      "Zunächst als Teaching Assistant tätig, danach als Junior Teacher",
      "Verantwortlich für einjährige Kurse mit Schwerpunkt auf DevOps, Cloud- und Webentwicklung",
    ],
  },
  {
    company: "Nebenberuflicher Dozent",
    location: "Würzburg",
    role: "Seminarleiter für Python- und Linuxkurse",
    period: "2024–Heute",
    tasks: ["Durchführung mehrtägiger Kurse für Universitäten und Unternehmen"],
  },
  {
    company: "Schneider Electric",
    location: "Marktheidenfeld",
    role: "Bachelorarbeit",
    period: "2022–2023",
    tasks: ["AI Optische Erkennung in Videostreams für Fördersysteme"],
  },
  {
    company: "Zentrum für Telematik",
    location: "Würzburg",
    role: "Projekt In-Orbit-Factory, AI Optical Inspection",
    period: "2021–2022",
    tasks: [
      "Erkennung von Defekten auf montierten gelöteten Leiterplatten mit ML-Methoden",
    ],
  },
]

const certifications = [
  { name: "IHK Fachinformatiker für Anwendungsentwicklung", year: "2026" },
  { name: "AWS Certified Solutions Architect", year: "2025" },
  { name: "AZ-900: Microsoft Azure Fundamentals", year: "2024" },
  { name: "AWS Certified Cloud Practitioner", year: "2024" },
  { name: "Certified Scrum Master", year: "2024" },
  { name: "LPI - Linux Essentials", year: "2024" },
]

const skills = [
  { group: "Programmieren", items: ["Python", "TypeScript", "Bash", "Java", "Git", "Numpy"] },
  { group: "Cloud-Technologien", items: ["AWS", "Azure", "STACKIT"] },
  {
    group: "DevOps & Automatisierung",
    items: ["Docker", "Kubernetes", "Terraform", "Ansible", "CI/CD", "GitHub Actions", "GitOps (Argo CD)"],
  },
  { group: "Frontend-Technologien", items: ["React", "Svelte", "HTML", "CSS", "Tailwind"] },
  { group: "Backend-Technologien", items: ["Node.js", "Express.js", "FastAPI"] },
  { group: "Datenbanken", items: ["MongoDB (NoSQL)", "MySQL", "SQLite"] },
]

const languages = [
  { name: "Deutsch", level: "Muttersprache" },
  { name: "Englisch", level: "Fließend" },
  { name: "Schwedisch", level: "Anfänger" },
]

const education = [
  {
    institution: "Industrie- und Handelskammer – IHK",
    location: "Würzburg",
    degree: "Fachinformatiker für Anwendungsentwicklung",
    year: "2026",
  },
  {
    institution: "Schneider Electric",
    location: "Marktheidenfeld",
    degree: "Bachelorarbeit AI: Object Detection in Video Streams",
    year: "2023",
  },
  {
    institution: "Fachhochschule Würzburg-Schweinfurt FHWS",
    location: "Würzburg",
    degree: "Studium Informatik Bachelor (205/210 ECTS)",
    year: "2018–2023",
  },
  {
    institution: "Julius-Maximilians-Universität Würzburg",
    location: "Würzburg",
    degree: "Studium Mathematik Bachelor",
    year: "2013–2016",
  },
]

const interests = ["Bouldern", "Wandern", "Meine Hündin Juno", "Joggen", "Bass spielen"]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  hidden: { opacity: 0, x: -14 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold text-foreground mb-2">{title}</h2>
      <div className="h-0.5 w-12 bg-primary rounded-full" />
    </div>
  )
}

export default function LebenslaufPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation subpage />

      <div className="pt-24 pb-16 bg-gradient-to-b from-slate-950 to-background">
        <div className="container mx-auto px-4 max-w-3xl">

          {/* Header Card */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="p-6 sm:p-8 rounded-2xl border border-border bg-card/50 mb-8"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              {/* Profile Image */}
              <div className="relative shrink-0">
                <div className="size-36 sm:size-44 rounded-full overflow-hidden ring-4 ring-primary/40 ring-offset-4 ring-offset-background">
                  <Image
                    src="https://coaching.knobling.info/Hubertus_profile_image.png"
                    alt="Hubertus Knobling"
                    width={176}
                    height={176}
                    className="object-cover size-full"
                  />
                </div>
              </div>

              {/* Name & Info */}
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-1">
                  Hubertus Knobling
                </h1>
                <p className="text-base text-muted-foreground mb-1">
                  Solutions Engineer · Trainer für Python &amp; Linux
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  97318 Kitzingen, Germany
                </p>

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-center sm:items-start mb-5">
                  <a
                    href="tel:+4915679640565"
                    className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Phone className="size-3.5 shrink-0" />
                    +49 15679 640565
                  </a>
                  <a
                    href="mailto:hubertus.knobling@proton.me"
                    className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="size-3.5 shrink-0" />
                    hubertus.knobling@proton.me
                  </a>
                </div>

                <Button
                  asChild
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                >
                  <a href={PDF_URL} download>
                    <Download className="size-4 mr-2" />
                    PDF herunterladen
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Berufserfahrung */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="p-6 sm:p-8 rounded-2xl border border-border bg-card/50 mb-6"
          >
            <SectionHeading title="Berufserfahrung" />
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="relative"
            >
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-primary/30" />
              <div className="space-y-8">
                {experience.map((job, i) => (
                  <motion.div key={i} variants={itemVariants} className="pl-8 relative">
                    <div className="absolute left-0 top-1.5 size-[15px] rounded-full bg-primary border-2 border-background" />
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 mb-0.5">
                      <span className="font-semibold text-foreground">{job.company}</span>
                      <span className="text-sm text-muted-foreground shrink-0">{job.location}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 mb-3">
                      <span className="text-sm italic text-primary">{job.role}</span>
                      <span className="text-xs text-muted-foreground shrink-0">{job.period}</span>
                    </div>
                    <ul className="space-y-1">
                      {job.tasks.map((task, j) => (
                        <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="mt-1.5 size-1 rounded-full bg-muted-foreground/40 shrink-0" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Zertifikate */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="p-6 sm:p-8 rounded-2xl border border-border bg-card/50 mb-6"
          >
            <SectionHeading title="Zertifikate" />
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="flex flex-wrap gap-2"
            >
              {certifications.map((cert, i) => (
                <motion.span
                  key={i}
                  variants={itemVariants}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                >
                  <span className="text-primary/60">{cert.year}</span>
                  {cert.name}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Fähigkeiten */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="p-6 sm:p-8 rounded-2xl border border-border bg-card/50 mb-6"
          >
            <SectionHeading title="Fähigkeiten" />
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-5"
            >
              {skills.map((group, i) => (
                <motion.div key={i} variants={itemVariants}>
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    {group.group}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-secondary/60 text-foreground border border-border"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Sprachen */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="p-6 sm:p-8 rounded-2xl border border-border bg-card/50 mb-6"
          >
            <SectionHeading title="Sprachen" />
            <div className="flex flex-wrap gap-3">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-secondary/30"
                >
                  <span className="text-sm font-medium text-foreground">{lang.name}</span>
                  <span className="text-xs text-muted-foreground">·</span>
                  <span className="text-xs text-muted-foreground">{lang.level}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bildung */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="p-6 sm:p-8 rounded-2xl border border-border bg-card/50 mb-6"
          >
            <SectionHeading title="Bildung" />
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="relative"
            >
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-primary/30" />
              <div className="space-y-6">
                {education.map((edu, i) => (
                  <motion.div key={i} variants={itemVariants} className="pl-8 relative">
                    <div className="absolute left-0 top-1.5 size-[15px] rounded-full bg-primary border-2 border-background" />
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5">
                      <span className="font-semibold text-foreground">{edu.institution}</span>
                      <span className="text-sm text-muted-foreground shrink-0">{edu.year}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">{edu.degree}</div>
                    <div className="text-xs text-muted-foreground">{edu.location}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Interessen */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="p-5 sm:p-6 rounded-2xl border border-border bg-card/30"
          >
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Interessen
            </h3>
            <div className="flex flex-wrap gap-2">
              {interests.map((item) => (
                <span
                  key={item}
                  className="text-sm text-muted-foreground px-3 py-1 rounded-full border border-border/50 bg-secondary/20"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      <Footer />
    </main>
  )
}
