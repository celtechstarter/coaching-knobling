import { NavigationWrapper as Navigation } from "@/components/navigation-wrapper"
import { HeroSection } from "@/components/hero-section"
import { CoursesSection } from "@/components/courses-section"
import { AboutSection } from "@/components/about-section"
import { ProcessSection } from "@/components/process-section"
import { ReferencesSection } from "@/components/references-section"
import { ResumeSection } from "@/components/resume-section"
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
      <ContactSection />
      <Footer />
    </main>
  )
}
