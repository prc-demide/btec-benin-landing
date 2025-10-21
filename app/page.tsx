import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { JobsSection } from "@/components/jobs-section"
import { TrainingSection } from "@/components/training-section"
import { WhyBtecSection } from "@/components/why-btec-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <JobsSection />
      <TrainingSection />
      <WhyBtecSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
