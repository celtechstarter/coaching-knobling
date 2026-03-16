import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { CoursesSection } from "@/components/courses-section"
import { AboutSection } from "@/components/about-section"
import { ProcessSection } from "@/components/process-section"
import { ReferencesSection } from "@/components/references-section"
import { ResumeSection } from "@/components/resume-section"
import { CertificationsSection } from "@/components/certifications-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <CoursesSection />
      <AboutSection />
      <ProcessSection />
      <ReferencesSection />
      <ResumeSection />
      <CertificationsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
