import React from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { ConnectionsSection } from './components/ConnectionsSection'
import { SolutionsSection } from './components/SolutionsSection'
import { ArtificialIntelligenceSection } from './components/ArtificialIntelligenceSection'
import { MarketVisionSection } from './components/MarketVisionSection'
import { AudienceSection } from './components/AudienceSection'
import { DifferentiatorsSection } from './components/DifferentiatorsSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0B132B] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#087BF5] focus:text-white focus:text-sm focus:font-semibold"
      >
        Pular para o conteúdo principal
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <ConnectionsSection />
        <SolutionsSection />
        <ArtificialIntelligenceSection />
        <MarketVisionSection />
        <AudienceSection />
        <DifferentiatorsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
