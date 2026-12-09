import React from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { HeroCanvas } from './HeroCanvas'

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#0B132B] overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-10"
    >
      {/* Subtle architectural background layers */}
      <div className="absolute inset-0 bg-strata-grid-dark opacity-70 pointer-events-none" />
      <div
        className="absolute -top-40 -left-32 w-[620px] h-[620px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(8, 123, 245, 0.16) 0%, rgba(11, 19, 43, 0) 70%)',
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[740px] h-[540px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 75% 70%, rgba(0, 184, 232, 0.12) 0%, rgba(11, 19, 43, 0) 68%)',
        }}
      />

      {/* Desktop Full-Bleed 3D Spatial Intelligence Canvas (lg and up) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        <HeroCanvas mode="desktop-bg" />
      </div>

      {/* Subtle left readability scrim on desktop only */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, rgba(11,19,43,0.92) 0%, rgba(11,19,43,0.72) 44%, rgba(11,19,43,0.12) 76%, rgba(11,19,43,0.35) 100%)',
        }}
      />

      {/* Editorial Foreground + Mobile Dedicated Animation Stage */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 lg:px-10 my-auto pt-4 pb-8 lg:py-16">
        <div className="max-w-[650px]">
          {/* Precision Eyebrow */}
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-[#101B30]/80 border border-white/10 backdrop-blur-md mb-7 lg:mb-8">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00B8E8] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00B8E8]" />
            </span>
            <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#AAB5C5]">
              STRATA INTELLIGENCE <span className="text-[#F2E43B] mx-1">//</span> LEAD WITH INTELLIGENCE
            </span>
          </div>

          {/* Monumental Display Headline */}
          <h1 className="font-display font-extrabold text-[clamp(2.75rem,6.4vw,5.4rem)] leading-[0.98] tracking-[-0.038em] text-white">
            SEE BEYOND
            <br />
            <span className="bg-gradient-to-r from-white via-[#D8EEFF] to-[#00B8E8] bg-clip-text text-transparent">
              DATA.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 lg:mt-7 text-[16px] sm:text-[18.5px] leading-[1.68] text-[#AAB5C5] max-w-[575px] font-normal">
            Conectamos dados empresariais, inteligência de mercado e inteligência artificial para
            revelar oportunidades, antecipar movimentos e transformar informação em vantagem
            competitiva.
          </p>

          {/* Action Row */}
          <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#solucoes"
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl text-[14.5px] font-semibold text-white bg-gradient-to-r from-[#087BF5] to-[#0667CF] hover:from-[#1B89FF] hover:to-[#00AEE2] shadow-[0_12px_36px_rgba(8,123,245,0.36)] hover:shadow-[0_16px_44px_rgba(0,184,232,0.45)] transition-all duration-300 border border-white/15"
            >
              <span>Explore nossas soluções</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#plataforma"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-[14.5px] font-medium text-white/90 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/14 hover:border-[#00B8E8]/40 backdrop-blur-md transition-all duration-300"
            >
              <span>Conheça a Strata</span>
            </a>
          </div>
        </div>

        {/* Dedicated Breathing Space for the 3D Hero Animation on Mobile & Tablet (< lg) */}
        <div className="lg:hidden mt-10 sm:mt-12 relative w-full h-[310px] sm:h-[380px] rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#101B30]/45 via-[#0B132B]/70 to-[#0B132B]/90 overflow-hidden shadow-[0_20px_60px_rgba(4,9,22,0.55)]">
          <div className="absolute top-3.5 left-4 z-10 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#0B132B]/75 border border-white/[0.08] font-mono text-[9.5px] tracking-[0.16em] uppercase text-[#00B8E8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DFC90D]" />
            <span>STRATA 3D // MULTILAYER ENGINE</span>
          </div>
          <HeroCanvas
            mode="mobile-stage"
            className="absolute inset-0 w-full h-full pointer-events-none"
          />
        </div>
      </div>

      {/* Bottom Architectural Strip */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 lg:px-10 pt-6 border-t border-white/[0.08]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[#AAB5C5]/80">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#087BF5]" />
              INTERNAL · MARKET · FIELD
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00B8E8]" />
              AI CORRELATION ENGINE
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DFC90D]" />
              OPPORTUNITY DISCOVERY
            </span>
          </div>

          <a
            href="#plataforma"
            aria-label="Explorar arquitetura da Strata"
            className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#AAB5C5] hover:text-white transition-colors"
          >
            <span>Scroll</span>
            <ChevronDown className="w-4 h-4 text-[#00B8E8]" />
          </a>
        </div>
      </div>
    </section>
  )
}
