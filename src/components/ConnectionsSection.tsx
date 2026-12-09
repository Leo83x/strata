import React, { useState } from 'react'
import { Database, Globe2, ScanEye, Sparkles } from 'lucide-react'
import { Reveal } from './Reveal'
import { StrataSymbol } from './StrataLogo'

type SourceKey = 'internal' | 'market' | 'field' | 'all'

interface DataSourceItem {
  id: Exclude<SourceKey, 'all'>
  code: string
  title: string
  description: string
  tags: string[]
  icon: React.ComponentType<{ className?: string }>
  accent: string
  synthesisFocus: string
}

const DATA_SOURCES: DataSourceItem[] = [
  {
    id: 'internal',
    code: 'SOURCE // 01',
    title: 'INTERNAL DATA',
    description:
      'ERP, vendas, estoque, faturamento, margens, histórico comercial e dados proprietários.',
    tags: ['ERP', 'Vendas & Margens', 'Estoque', 'Histórico Comercial'],
    icon: Database,
    accent: '#087BF5',
    synthesisFocus: 'Cruza rentabilidade interna com elasticidade de mercado e execução real.',
  },
  {
    id: 'market',
    code: 'SOURCE // 02',
    title: 'MARKET DATA',
    description:
      'Preços, concorrência, produtos, categorias, informações fiscais e movimentações de mercado.',
    tags: ['Preços & Concorrência', 'Categorias', 'Dados Fiscais', 'Movimentações'],
    icon: Globe2,
    accent: '#00B8E8',
    synthesisFocus: 'Contextualiza a operação diante de movimentos competitivos e tendências regionais.',
  },
  {
    id: 'field',
    code: 'SOURCE // 03',
    title: 'FIELD DATA',
    description:
      'Ponto de venda, execução comercial, imagens, exposição de produtos, disponibilidade e informações coletadas em campo.',
    tags: ['Execução em Campo', 'Visão Computacional', 'Exposição', 'Disponibilidade'],
    icon: ScanEye,
    accent: '#38D5FF',
    synthesisFocus: 'Transforma evidências visuais e sinais de campo em inteligência estruturada.',
  },
]

const SYNTHESIS_OUTPUTS = [
  { label: 'Correlação Multicamada', detail: 'Cruzamento contínuo entre fontes internas e externas' },
  { label: 'Descoberta de Oportunidades', detail: 'Sinais invisíveis em análises isoladas', amber: true },
  { label: 'Visão Estratégica Integrada', detail: 'Base confiável para decisão executiva' },
]

export const ConnectionsSection: React.FC = () => {
  const [activeSource, setActiveSource] = useState<SourceKey>('all')

  const isHighlighted = (id: Exclude<SourceKey, 'all'>) =>
    activeSource === 'all' || activeSource === id

  const activeDetail =
    activeSource === 'all'
      ? 'As três camadas convergem continuamente em uma arquitetura única de inteligência analítica e descoberta de oportunidades.'
      : DATA_SOURCES.find((s) => s.id === activeSource)?.synthesisFocus

  return (
    <section
      id="plataforma"
      className="relative py-24 lg:py-36 bg-[#0B132B] overflow-hidden border-t border-white/[0.06]"
    >
      {/* Subtle volumetric radial accents */}
      <div
        className="absolute inset-x-0 top-0 h-px strata-hairline pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[920px] h-[520px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(8, 123, 245, 0.12) 0%, rgba(0, 184, 232, 0.04) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Editorial Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 lg:mb-20">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#00B8E8] mb-5">
                <span className="w-6 h-px bg-[#00B8E8]" />
                <span>Arquitetura de Conexões</span>
              </div>
              <h2 className="font-display font-bold text-[clamp(2rem,4vw,3.35rem)] leading-[1.08] text-white">
                Os dados contam histórias.
                <br />
                <span className="text-[#AAB5C5]">As conexões revelam oportunidades.</span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[16px] leading-[1.72] text-[#AAB5C5]">
                As empresas possuem informações valiosas espalhadas por diferentes sistemas,
                mercados e operações. A Strata conecta essas fontes para transformar dados
                fragmentados em uma visão integrada e estratégica do negócio.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Interactive Convergence Architecture */}
        <Reveal delay={120}>
          <div className="relative rounded-3xl bg-[#101B30]/65 border border-white/[0.09] p-6 sm:p-8 lg:p-12 overflow-hidden">
            <div className="absolute inset-0 bg-strata-dots-dark opacity-45 pointer-events-none" />

            {/* Filter prompt for desktop exploration */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-7 mb-8 border-b border-white/[0.08]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#AAB5C5]">
                CONVERGÊNCIA DE CAMADAS // INTERAJA PARA INSPECIONAR FLUXOS
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'internal', 'market', 'field'] as SourceKey[]).map((key) => {
                  const labels: Record<SourceKey, string> = {
                    all: 'Todas as camadas',
                    internal: 'Internal',
                    market: 'Market',
                    field: 'Field',
                  }
                  const active = activeSource === key
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveSource(key)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-[11px] uppercase tracking-[0.1em] transition-all cursor-pointer ${
                        active
                          ? 'bg-[#087BF5]/20 text-white border border-[#087BF5]/60'
                          : 'bg-white/[0.03] text-[#AAB5C5] border border-white/[0.08] hover:text-white hover:border-white/20'
                      }`}
                    >
                      {labels[key]}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
              {/* Left Column: 3 Data Origin Layers */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                {DATA_SOURCES.map((source) => {
                  const Icon = source.icon
                  const highlighted = isHighlighted(source.id)
                  const selected = activeSource === source.id
                  return (
                    <button
                      key={source.id}
                      type="button"
                      onMouseEnter={() => setActiveSource(source.id)}
                      onMouseLeave={() => setActiveSource('all')}
                      onClick={() =>
                        setActiveSource((prev) => (prev === source.id ? 'all' : source.id))
                      }
                      className={`group text-left rounded-2xl p-5 sm:p-6 transition-all duration-300 border cursor-pointer ${
                        highlighted
                          ? selected
                            ? 'bg-[#0B132B]/95 border-[#00B8E8]/55 shadow-[0_0_32px_rgba(8,123,245,0.2)]'
                            : 'bg-[#0B132B]/80 border-white/[0.1] hover:border-[#087BF5]/45'
                          : 'bg-[#0B132B]/40 border-white/[0.05] opacity-45'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 bg-[#101B30]"
                            style={{
                              boxShadow: highlighted
                                ? `0 0 20px ${source.accent}25`
                                : 'none',
                            }}
                          >
                            <Icon className="w-5 h-5 text-[#00B8E8]" />
                          </div>
                          <div>
                            <div className="font-mono text-[10px] tracking-[0.2em] text-[#AAB5C5]/75">
                              {source.code}
                            </div>
                            <h3 className="font-display font-bold text-[16px] tracking-[0.04em] text-white mt-0.5">
                              {source.title}
                            </h3>
                          </div>
                        </div>

                        <span
                          className={`mt-1 w-2 h-2 rounded-full transition-transform duration-300 ${
                            highlighted ? 'scale-100' : 'scale-75 opacity-40'
                          }`}
                          style={{ backgroundColor: source.accent }}
                        />
                      </div>

                      <p className="mt-3.5 text-[14px] leading-[1.62] text-[#AAB5C5]">
                        {source.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {source.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] font-mono text-[10.5px] text-[#C5D0DF]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Center Column: Animated SVG Convergence Conduits (Desktop) */}
              <div className="hidden lg:flex lg:col-span-2 items-center justify-center h-full min-h-[430px]">
                <svg
                  viewBox="0 0 220 440"
                  fill="none"
                  className="w-full h-[430px] overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="conduitInternal" x1="0" y1="74" x2="220" y2="220" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#087BF5" />
                      <stop offset="1" stopColor="#00B8E8" />
                    </linearGradient>
                    <linearGradient id="conduitMarket" x1="0" y1="220" x2="220" y2="220" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#00B8E8" />
                      <stop offset="1" stopColor="#DFC90D" />
                    </linearGradient>
                    <linearGradient id="conduitField" x1="0" y1="366" x2="220" y2="220" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#38D5FF" />
                      <stop offset="1" stopColor="#087BF5" />
                    </linearGradient>
                  </defs>

                  {/* Base tracks */}
                  <path
                    d="M 0 74 C 95 74, 115 220, 220 220"
                    stroke="rgba(170,181,197,0.16)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 0 220 L 220 220"
                    stroke="rgba(170,181,197,0.16)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 0 366 C 95 366, 115 220, 220 220"
                    stroke="rgba(170,181,197,0.16)"
                    strokeWidth="1.5"
                  />

                  {/* Animated active signal streams */}
                  <path
                    d="M 0 74 C 95 74, 115 220, 220 220"
                    stroke="url(#conduitInternal)"
                    strokeWidth={isHighlighted('internal') ? '2.4' : '1'}
                    strokeOpacity={isHighlighted('internal') ? '0.95' : '0.18'}
                    className="animate-dash-flow transition-all duration-300"
                  />
                  <path
                    d="M 0 220 L 220 220"
                    stroke="url(#conduitMarket)"
                    strokeWidth={isHighlighted('market') ? '2.4' : '1'}
                    strokeOpacity={isHighlighted('market') ? '0.95' : '0.18'}
                    className="animate-dash-flow-fast transition-all duration-300"
                  />
                  <path
                    d="M 0 366 C 95 366, 115 220, 220 220"
                    stroke="url(#conduitField)"
                    strokeWidth={isHighlighted('field') ? '2.4' : '1'}
                    strokeOpacity={isHighlighted('field') ? '0.95' : '0.18'}
                    className="animate-dash-flow transition-all duration-300"
                  />

                  {/* Origin anchor dots */}
                  <circle cx="4" cy="74" r="4" fill="#087BF5" />
                  <circle cx="4" cy="220" r="4" fill="#00B8E8" />
                  <circle cx="4" cy="366" r="4" fill="#38D5FF" />

                  {/* Convergence intersection node */}
                  <circle cx="216" cy="220" r="10" fill="#087BF5" fillOpacity="0.18" />
                  <circle cx="216" cy="220" r="4.5" fill="#DFC90D" />
                </svg>
              </div>

              {/* Mobile vertical connector */}
              <div className="flex lg:hidden justify-center py-1" aria-hidden="true">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-px h-10 bg-gradient-to-b from-[#087BF5] via-[#00B8E8] to-[#DFC90D]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DFC90D] shadow-[0_0_14px_rgba(223,201,13,0.75)]" />
                </div>
              </div>

              {/* Right Column: STRATA INTELLIGENCE Core Nexus */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl bg-[#0B132B] border border-[#087BF5]/40 p-7 sm:p-8 shadow-[0_24px_70px_rgba(4,9,22,0.65)] overflow-hidden">
                  {/* Subtle orbital rings inside nexus */}
                  <div
                    className="absolute -right-16 -top-16 w-64 h-64 rounded-full border border-[#00B8E8]/15 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute -right-8 -top-8 w-44 h-44 rounded-full border border-[#087BF5]/20 pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="inline-flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-[#101B30] border border-[#00B8E8]/30 flex items-center justify-center p-2 shadow-[0_0_28px_rgba(8,123,245,0.28)] shrink-0">
                          <StrataSymbol className="w-12 h-12" />
                        </div>
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00B8E8]">
                            CORE SYNTHESIS ENGINE
                          </div>
                          <h3 className="font-display font-extrabold text-[19px] tracking-[0.06em] text-white">
                            STRATA INTELLIGENCE
                          </h3>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DFC90D]/12 border border-[#DFC90D]/40 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F2E43B]">
                        <Sparkles className="w-3 h-3" />
                        Integrado
                      </span>
                    </div>

                    <p className="text-[14.5px] leading-[1.68] text-[#D2DBE8] min-h-[54px]">
                      {activeDetail}
                    </p>

                    <div className="mt-7 space-y-3">
                      {SYNTHESIS_OUTPUTS.map((out) => (
                        <div
                          key={out.label}
                          className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#101B30]/80 border border-white/[0.07]"
                        >
                          <span
                            className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                              out.amber
                                ? 'bg-[#DFC90D] shadow-[0_0_10px_rgba(223,201,13,0.85)]'
                                : 'bg-[#00B8E8]'
                            }`}
                          />
                          <div>
                            <div className="text-[13.5px] font-semibold text-white">
                              {out.label}
                            </div>
                            <div className="text-[12.5px] text-[#AAB5C5] mt-0.5">{out.detail}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
