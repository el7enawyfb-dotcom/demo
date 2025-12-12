import Header from "@/components/header"
import Hero from "@/components/hero"
import BadgeRow from "@/components/badge-row"
import EconomicsSection from "@/components/economics-section"
import VideoSection from "@/components/video-section"
import RoadmapSection from "@/components/roadmap-section"
import ServicesGrid from "@/components/services-grid"
import InfographicsSection from "@/components/infographics-section"
import TestimonialsSection from "@/components/testimonials-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <BadgeRow />
      <EconomicsSection />
      <VideoSection />
      <RoadmapSection />
      <ServicesGrid />
      <InfographicsSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
