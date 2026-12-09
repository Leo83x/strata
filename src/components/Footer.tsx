import React, { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { StrataLogo } from './StrataLogo'

export const Footer: React.FC = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false)
    }
    if (privacyOpen) {
      window.addEventListener('keydown', onKeyDown)
    }
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [privacyOpen])

  return (
    <>
      <footer className="relative bg-[#0B132B] border-t border-white/[0.08] text-[#AAB5C5]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10 py-14 lg:py-16">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 pb-10 border-b border-white/[0.07]">
            <div>
              <a href="#top" aria-label="STRATA INTELLIGENCE — Voltar ao topo">
                <StrataLogo size="sm" theme="dark" />
              </a>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#AAB5C5]/85">
                SEE BEYOND DATA.{' '}
                <span className="text-[#00B8E8]">LEAD WITH INTELLIGENCE.</span>
              </p>
            </div>

            <nav aria-label="Links institucionais" className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <a
                href="#solucoes"
                className="text-[13.5px] text-[#AAB5C5] hover:text-white transition-colors"
              >
                Soluções
              </a>
              <a
                href="#tecnologia"
                className="text-[13.5px] text-[#AAB5C5] hover:text-white transition-colors"
              >
                Tecnologia
              </a>
              <a
                href="#empresa"
                className="text-[13.5px] text-[#AAB5C5] hover:text-white transition-colors"
              >
                Empresa
              </a>
              <a
                href="#contato"
                className="text-[13.5px] text-[#AAB5C5] hover:text-white transition-colors"
              >
                Contato
              </a>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="text-[13.5px] text-[#AAB5C5] hover:text-white transition-colors cursor-pointer"
              >
                Privacidade
              </button>
            </nav>
          </div>

          <div className="pt-8 pb-16 lg:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#AAB5C5]/70">
            <span>© {new Date().getFullYear()} STRATA INTELLIGENCE. Todos os direitos reservados.</span>
            <span className="font-mono text-[10.5px] tracking-[0.14em] uppercase">
              STRATA // MARKET &amp; DATA INTELLIGENCE
            </span>
          </div>
        </div>
      </footer>

      {/* Institutional Privacy Notice Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040814]/80 backdrop-blur-md"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="relative max-w-[560px] w-full rounded-2xl bg-[#101B30] border border-white/15 p-7 text-white shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00B8E8]">
                  STRATA INTELLIGENCE
                </div>
                <h3 id="privacy-modal-title" className="font-display font-bold text-[20px] mt-1">
                  Política de Privacidade
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Fechar aviso de privacidade"
                className="w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-[#AAB5C5] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-[14px] leading-[1.68] text-[#C8D4E3]">
              <p>
                A Strata Intelligence trata informações corporativas com foco em confidencialidade,
                segurança e governança de dados.
              </p>
              <p>
                Os dados informados no formulário de contato são destinados exclusivamente ao
                atendimento comercial solicitado. Esta página institucional está preparada para
                receber a publicação integral da Política de Privacidade oficial e os canais
                formais do encarregado de dados (DPO) da Strata Intelligence.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
