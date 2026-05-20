import { WorksGallery } from "@/components/works-gallery"
import { ScrollTextSection } from "@/components/scroll-text-section"
import { FeaturesShowcase } from "@/components/features-showcase"
import { PilotCta } from "@/components/pilot-cta"
import { InspiredBy } from "@/components/inspired-by"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center gap-8 px-6 py-6">
        <nav className="flex items-center gap-8 text-sm font-mono tracking-wider">
          <a href="#" className="text-white hover:text-white/60 transition-colors font-semibold">
            BEKALO®
          </a>
          <a href="#" className="text-white hover:text-white/60 transition-colors">
            PRODUCT
          </a>
          <a href="#" className="text-white hover:text-white/60 transition-colors">
            SCIENCE
          </a>
          <a href="#" className="text-white hover:text-white/60 transition-colors">
            GET IN TOUCH
          </a>
          <button className="w-8 h-8 flex items-center justify-center hover:opacity-60 transition-opacity">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="8" height="8" fill="white" />
              <rect x="12" width="8" height="8" fill="white" />
              <rect y="12" width="8" height="8" fill="white" />
              <rect x="12" y="12" width="8" height="8" fill="white" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Works Gallery */}
      <main className="pt-32 pb-4">
        <WorksGallery />
        <p className="text-center text-white/60 text-sm md:text-base font-mono tracking-wider mt-12 px-6">
          Not all stress is visible in performance data
        </p>
      </main>

      {/* Scroll Text Section */}
      <ScrollTextSection />

      {/* Features Showcase */}
      <FeaturesShowcase />

      {/* Pilot CTA */}
      <PilotCta />

      {/* Inspired By */}
      <InspiredBy />

      {/* Footer */}
      <Footer />
    </div>
  )
}
