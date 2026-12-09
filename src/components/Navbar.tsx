import React, { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { StrataLogo } from './StrataLogo'

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')
  const [showFloatingMobileCta, setShowFloatingMobileCta] = useState(false)
  const [inContactZone, setInContactZone] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setShowFloatingMobileCta(y > 540)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const contactEl = document.getElementById('contato')
    if (!contactEl) return
    const observer = new IntersectionObserver(
      (entries) => {
        setInContactZone(Boolean(entries[0]?.isIntersecting))
      },
      { threshold: 0.05 },
    )
    observer.observe(contactEl)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const ids = SITE_CONFIG.navigation.map((n) => n.href.replace('#', ''))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          mobileOpen
            ? 'bg-[#0B132B] border-b border-white/[0.1] py-3 shadow-[0_16px_48px_rgba(4,9,22,0.7)]'
            : scrolled
              ? 'bg-[#0B132B]/92 backdrop-blur-xl border-b border-white/[0.08] py-3 shadow-[0_12px_40px_rgba(4,9,22,0.55)]'
              : 'bg-transparent py-4 lg:py-5'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10 flex items-center justify-between gap-6">
          <a
            href="#top"
            aria-label="STRATA INTELLIGENCE — Início"
            className="focus-visible:outline-[#00B8E8] shrink-0 transition-transform duration-300"
          >
            <StrataLogo size={scrolled ? 'md' : 'lg'} theme="dark" />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-8">
            {SITE_CONFIG.navigation.map((item) => {
              const isActive = activeSection === item.href
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative text-[13.5px] font-medium tracking-[0.02em] transition-colors duration-200 py-1 ${
                    isActive ? 'text-white' : 'text-[#AAB5C5] hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#087BF5] to-[#00B8E8] transition-all duration-300 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </a>
              )
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <a
              href="#contato"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold tracking-[0.01em] text-white bg-gradient-to-r from-[#087BF5] to-[#0665CC] hover:from-[#1687FF] hover:to-[#00A3D9] shadow-[0_0_24px_rgba(8,123,245,0.32)] hover:shadow-[0_0_32px_rgba(0,184,232,0.45)] transition-all duration-300 border border-white/15"
            >
              <span>Fale com nossos especialistas</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/12 bg-white/[0.04] text-white hover:bg-white/[0.08] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileOpen ? 'max-h-[440px] opacity-100 border-t border-white/[0.1]' : 'max-h-0 opacity-0'
          } bg-[#0B132B]`}
        >
          <nav aria-label="Navegação móvel" className="px-6 py-6 flex flex-col gap-1">
            {SITE_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[15px] font-medium text-[#D5DCE6] hover:text-white border-b border-white/[0.06] flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#00B8E8]/70" />
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setMobileOpen(false)}
              className="mt-5 inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl text-[14px] font-semibold text-white bg-gradient-to-r from-[#087BF5] to-[#00A8DC] shadow-[0_8px_24px_rgba(8,123,245,0.3)]"
            >
              <span>Fale com nossos especialistas</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>
        </div>
      </header>

      {/* Persistent accessible mobile CTA bar when scrolled (auto-hides in contact zone) */}
      <div
        className={`lg:hidden fixed bottom-4 inset-x-4 z-40 transition-all duration-300 ${
          showFloatingMobileCta && !mobileOpen && !inContactZone
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-6 opacity-0 pointer-events-none'
        }`}
      >
        <a
          href="#contato"
          className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#101B30]/92 backdrop-blur-xl border border-[#087BF5]/35 shadow-[0_14px_34px_rgba(4,9,22,0.75)]"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#DFC90D] animate-pulse-soft" />
            <span className="text-[12.5px] font-semibold text-white tracking-[0.01em]">
              Fale com nossos especialistas
            </span>
          </div>
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#087BF5] text-white">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </a>
      </div>
    </>
  )
}
