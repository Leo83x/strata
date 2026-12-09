import React, { useState } from 'react'
import { Activity, Compass, Layers3, Sparkles } from 'lucide-react'
import { Reveal } from './Reveal'
import { StrataSymbol } from './StrataLogo'

type PlatformView = 'pricing' | 'portfolio' | 'regional'
type HorizonMode = 'historico' | 'comparativo' | 'projecao'

interface ViewDataset {
  id: PlatformView
  tabLabel: string
  moduleTag: string
  headlineMetricLabel: string
  headlineMetricValue: string
  headlineMetricNote: string
  secondaryMetricLabel: string
  secondaryMetricValue: string
  opportunityTitle: string
  opportunityBody: string
  chartTitle: string
  chartSubtitle: string
  seriesA: Record<HorizonMode, number[]>
  seriesB: Record<HorizonMode, number[]>
  legendA: string
  legendB: string
  xLabels: string[]
  sideTitle: string
  sideRows: { name: string; tag: string; pct: number; amber?: boolean }[]
}

const VIEW_DATA: Record<PlatformView, ViewDataset> = {
  pricing: {
    id: 'pricing',
    tabLabel: 'Preços & Concorrência',
    moduleTag: 'PRICING & COMPETITIVE ENGINE',
    headlineMetricLabel: 'Índice de Competitividade (Ilustrativo)',
    headlineMetricValue: 'Índice 94,2',
    headlineMetricNote: 'Posicionamento equilibrado frente à faixa média de mercado',
    secondaryMetricLabel: 'Janelas de Margem Detectadas',
    secondaryMetricValue: '3 clusters',
    opportunityTitle: 'Oportunidade de reposicionamento identificada',
    opportunityBody:
      'Divergência entre preço praticado e curva competitiva em categoria prioritária sinaliza potencial de otimização sem perda de atratividade.',
    chartTitle: 'Evolução de Preços vs. Referência Competitiva',
    chartSubtitle: 'Comparativo ilustrativo entre posicionamento próprio e banda de concorrência',
    seriesA: {
      historico: [68, 65, 63, 60, 56, 52, 48],
      comparativo: [62, 60, 57, 54, 49, 44, 41],
      projecao: [58, 55, 51, 47, 42, 37, 33],
    },
    seriesB: {
      historico: [74, 72, 73, 69, 66, 64, 62],
      comparativo: [70, 68, 69, 66, 63, 61, 58],
      projecao: [68, 66, 65, 62, 60, 57, 55],
    },
    legendA: 'Posicionamento Estratégico',
    legendB: 'Referência da Concorrência',
    xLabels: ['T-6', 'T-5', 'T-4', 'T-3', 'T-2', 'T-1', 'PROX'],
    sideTitle: 'Análise de Concorrência por Canal',
    sideRows: [
      { name: 'Canal Direto / Indústria', tag: 'Alinhado', pct: 86 },
      { name: 'Distribuição Regional', tag: 'Janela +', pct: 74, amber: true },
      { name: 'Redes Especializadas', tag: 'Monitorado', pct: 68 },
      { name: 'Varejo Digital', tag: 'Volátil', pct: 59 },
    ],
  },
  portfolio: {
    id: 'portfolio',
    tabLabel: 'Portfólio & Demanda',
    moduleTag: 'PRODUCT & DEMAND INTELLIGENCE',
    headlineMetricLabel: 'Sinal Composto de Demanda (Ilustrativo)',
    headlineMetricValue: 'Tendência Alta',
    headlineMetricNote: 'Aceleração consistente nos indicadores de procura projetada',
    secondaryMetricLabel: 'Linhas com Potencial de Expansão',
    secondaryMetricValue: '4 famílias',
    opportunityTitle: 'Inflexão de demanda antecipada por modelo preditivo',
    opportunityBody:
      'Cruzamento entre histórico de desempenho e sinais externos aponta aquecimento gradual na família de produtos de maior valor agregado.',
    chartTitle: 'Histórico de Desempenho & Indicadores de Demanda',
    chartSubtitle: 'Curva ilustrativa comparando volume histórico e demanda projetada',
    seriesA: {
      historico: [78, 72, 66, 61, 53, 45, 38],
      comparativo: [72, 68, 60, 54, 46, 39, 32],
      projecao: [66, 60, 52, 44, 36, 28, 22],
    },
    seriesB: {
      historico: [82, 79, 75, 72, 68, 64, 60],
      comparativo: [78, 74, 70, 67, 63, 59, 55],
      projecao: [76, 72, 68, 64, 61, 56, 52],
    },
    legendA: 'Família Prioritária',
    legendB: 'Média da Categoria',
    xLabels: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'EST'],
    sideTitle: 'Comparativo Ilustrativo de Produtos',
    sideRows: [
      { name: 'Portfólio Especializado B', tag: 'Aceleração', pct: 91, amber: true },
      { name: 'Portfólio Essencial A', tag: 'Consolidado', pct: 82 },
      { name: 'Portfólio Inovação D', tag: 'Crescimento', pct: 73 },
      { name: 'Portfólio Complementar C', tag: 'Estável', pct: 54 },
    ],
  },
  regional: {
    id: 'regional',
    tabLabel: 'Mercado & Regiões',
    moduleTag: 'REGIONAL MARKET TOPOLOGY',
    headlineMetricLabel: 'Cobertura de Movimentação (Ilustrativo)',
    headlineMetricValue: '5 macrorregiões',
    headlineMetricNote: 'Leitura integrada de fluxos comerciais, presença e oportunidades regionais',
    secondaryMetricLabel: 'Polos de Expansão Prioritários',
    secondaryMetricValue: '2 praças',
    opportunityTitle: 'Oportunidade regional detectada em cluster subatendido',
    opportunityBody:
      'Alta intensidade de movimentação de mercado combinada com baixa saturação de oferta indica espaço estratégico para expansão comercial.',
    chartTitle: 'Movimentação de Mercado & Dinâmica Regional',
    chartSubtitle: 'Evolução ilustrativa entre polos consolidados e regiões em expansão',
    seriesA: {
      historico: [76, 70, 64, 58, 50, 44, 39],
      comparativo: [70, 65, 58, 50, 43, 37, 31],
      projecao: [65, 58, 51, 43, 35, 29, 24],
    },
    seriesB: {
      historico: [64, 62, 61, 59, 57, 56, 54],
      comparativo: [62, 60, 58, 56, 55, 53, 52],
      projecao: [60, 58, 57, 55, 54, 52, 50],
    },
    legendA: 'Polos em Expansão',
    legendB: 'Mercados Maduros',
    xLabels: ['R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'PROJ'],
    sideTitle: 'Oportunidades Regionais (Exemplo)',
    sideRows: [
      { name: 'Cluster Centro-Oeste', tag: 'Expansão', pct: 88, amber: true },
      { name: 'Corredor Sul', tag: 'Alta tração', pct: 79 },
      { name: 'Eixo Sudeste', tag: 'Base forte', pct: 84 },
      { name: 'Polos Nordeste', tag: 'Em abertura', pct: 66 },
    ],
  },
}

export const MarketVisionSection: React.FC = () => {
  const [view, setView] = useState<PlatformView>('pricing')
  const [horizon, setHorizon] = useState<HorizonMode>('projecao')

  const data = VIEW_DATA[view]
  const ptsA = data.seriesA[horizon]
  const ptsB = data.seriesB[horizon]
  const xStep = [36, 114, 192, 270, 348, 426, 504]

  const buildCurve = (arr: number[]) =>
    arr
      .map((val, idx) => `${idx === 0 ? 'M' : 'L'} ${xStep[idx]} ${val * 2.15}`)
      .join(' ')

  const buildArea = (arr: number[]) =>
    `${buildCurve(arr)} L ${xStep[arr.length - 1]} 210 L ${xStep[0]} 210 Z`

  return (
    <section
      id="visao"
      className="relative py-24 lg:py-36 bg-[#070E20] text-white overflow-hidden border-t border-white/[0.06]"
    >
      {/* Dramatic subtle light horizon behind platform */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[620px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(8, 123, 245, 0.16) 0%, rgba(0, 184, 232, 0.06) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Editorial Center-Aligned Intro */}
        <Reveal>
          <div className="max-w-[820px] mx-auto text-center mb-12 lg:mb-16">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#00B8E8] mb-5">
              <span className="w-5 h-px bg-[#00B8E8]" />
              <span>Uma Nova Visão do Mercado</span>
              <span className="w-5 h-px bg-[#00B8E8]" />
            </div>
            <h2 className="font-display font-extrabold text-[clamp(2.1rem,4.3vw,3.5rem)] leading-[1.06] text-white">
              Enxergue o que está acontecendo.
              <br />
              <span className="text-[#AAB5C5]">Descubra o que pode acontecer.</span>
            </h2>
            <p className="mt-5 text-[16px] leading-[1.72] text-[#AAB5C5] max-w-[660px] mx-auto">
              Uma experiência executiva projetada para substituir relatórios fragmentados por
              clareza analítica — reunindo evolução de preços, portfólio, demanda, concorrência e
              oportunidades regionais em um único ambiente.
            </p>
          </div>
        </Reveal>

        {/* Conceptual Proprietary Intelligence Workspace */}
        <Reveal delay={120}>
          <div className="rounded-3xl bg-[#0B132B] border border-white/[0.12] shadow-[0_40px_120px_rgba(0,0,0,0.65)] overflow-hidden">
            {/* Workspace Top Bar */}
            <div className="px-5 sm:px-7 py-4 bg-[#101B30]/95 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <StrataSymbol className="h-9 w-auto" />
                <div className="flex items-center gap-2.5">
                  <span className="font-display font-bold text-[13px] tracking-[0.14em] text-white">
                    STRATA WORKSPACE
                  </span>
                  <span className="hidden sm:inline text-white/20">/</span>
                  <span className="hidden sm:inline font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#00B8E8]">
                    {data.moduleTag}
                  </span>
                </div>
              </div>

              {/* Transparent Illustrative Disclosure Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DFC90D]/12 border border-[#DFC90D]/40 font-mono text-[10px] tracking-[0.1em] text-[#F2E43B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DFC90D]" />
                <span>DEMONSTRAÇÃO ILUSTRATIVA · DADOS CONCEITUAIS</span>
              </div>
            </div>

            {/* Interactive Controls Bar */}
            <div className="px-5 sm:px-7 py-4 bg-[#0D172E] border-b border-white/[0.07] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              {/* View Switcher */}
              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Módulos conceituais da plataforma">
                {(
                  [
                    ['pricing', 'Preços & Concorrência', Activity],
                    ['portfolio', 'Portfólio & Demanda', Layers3],
                    ['regional', 'Mercado & Regiões', Compass],
                  ] as const
                ).map(([id, label, Icon]) => {
                  const active = view === id
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setView(id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[12.5px] font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#087BF5] text-white shadow-[0_6px_20px_rgba(8,123,245,0.35)]'
                          : 'bg-white/[0.04] text-[#AAB5C5] hover:text-white hover:bg-white/[0.08] border border-white/[0.07]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Horizon Switcher */}
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0B132B] border border-white/[0.08]">
                {(
                  [
                    ['historico', 'Histórico'],
                    ['comparativo', 'Comparativo'],
                    ['projecao', 'Projeção'],
                  ] as const
                ).map(([hId, hLabel]) => (
                  <button
                    key={hId}
                    type="button"
                    onClick={() => setHorizon(hId)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                      horizon === hId
                        ? 'bg-[#101B30] text-[#00B8E8] border border-[#00B8E8]/35'
                        : 'text-[#AAB5C5] hover:text-white'
                    }`}
                  >
                    {hLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Workspace Main Analytical Stage */}
            <div className="p-5 sm:p-7 lg:p-9">
              {/* Top Few Large High-Signal Executive Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-7">
                <div className="md:col-span-4 rounded-2xl bg-[#101B30]/80 border border-white/[0.08] p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#AAB5C5]">
                    {data.headlineMetricLabel}
                  </div>
                  <div className="mt-2 font-display font-bold text-[30px] leading-none text-white">
                    {data.headlineMetricValue}
                  </div>
                  <div className="mt-2 text-[12.5px] text-[#AAB5C5]">{data.headlineMetricNote}</div>
                </div>

                <div className="md:col-span-3 rounded-2xl bg-[#101B30]/80 border border-white/[0.08] p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#AAB5C5]">
                    {data.secondaryMetricLabel}
                  </div>
                  <div className="mt-2 font-display font-bold text-[30px] leading-none text-[#00B8E8]">
                    {data.secondaryMetricValue}
                  </div>
                  <div className="mt-2 font-mono text-[11px] text-[#AAB5C5]">
                    CENÁRIO: {horizon.toUpperCase()}
                  </div>
                </div>

                {/* Highlighted Strategic Opportunity Callout (Logo Sphere Gold Accent) */}
                <div className="md:col-span-5 rounded-2xl bg-gradient-to-br from-[#DFC90D]/14 via-[#101B30] to-[#101B30] border border-[#DFC90D]/38 p-5">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2E43B]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>SINAL ESTRATÉGICO // EXEMPLO</span>
                  </div>
                  <div className="mt-2 text-[14.5px] font-semibold text-white">
                    {data.opportunityTitle}
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[#C8D4E3]">
                    {data.opportunityBody}
                  </p>
                </div>
              </div>

              {/* Primary Chart + Side Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Main Elegant Curve Stage */}
                <div className="lg:col-span-8 rounded-2xl bg-[#101B30]/65 border border-white/[0.08] p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                      <h3 className="font-display font-semibold text-[17px] text-white">
                        {data.chartTitle}
                      </h3>
                      <p className="text-[12.5px] text-[#AAB5C5] mt-0.5">{data.chartSubtitle}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 font-mono text-[10.5px] text-[#AAB5C5]">
                      <span className="inline-flex items-center gap-2">
                        <span className="w-3 h-[2px] bg-[#00B8E8]" />
                        {data.legendA}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <span className="w-3 h-[2px] bg-[#AAB5C5]/60" />
                        {data.legendB}
                      </span>
                    </div>
                  </div>

                  <div className="w-full">
                    <svg
                      viewBox="0 0 540 232"
                      className="w-full h-auto"
                      role="img"
                      aria-label={data.chartTitle}
                    >
                      <defs>
                        <linearGradient id="workspaceAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#087BF5" stopOpacity="0.34" />
                          <stop offset="100%" stopColor="#087BF5" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {/* Clean sparse horizontal guide lines */}
                      {[45, 95, 145, 195].map((y) => (
                        <line
                          key={y}
                          x1="24"
                          y1={y}
                          x2="520"
                          y2={y}
                          stroke="rgba(170,181,197,0.09)"
                        />
                      ))}

                      {/* Projection highlight column on right */}
                      {horizon === 'projecao' && (
                        <rect
                          x="386"
                          y="20"
                          width="134"
                          height="190"
                          rx="8"
                          fill="rgba(0,184,232,0.06)"
                          stroke="rgba(0,184,232,0.18)"
                          strokeDasharray="3 4"
                        />
                      )}

                      {/* Area fill under primary curve */}
                      <path
                        d={buildArea(ptsA)}
                        fill="url(#workspaceAreaGrad)"
                        className="transition-all duration-500"
                      />

                      {/* Secondary reference curve */}
                      <path
                        d={buildCurve(ptsB)}
                        fill="none"
                        stroke="#AAB5C5"
                        strokeOpacity="0.55"
                        strokeWidth="1.75"
                        strokeDasharray="5 5"
                        className="transition-all duration-500"
                      />

                      {/* Primary luminous curve */}
                      <path
                        d={buildCurve(ptsA)}
                        fill="none"
                        stroke="#00B8E8"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-all duration-500"
                      />

                      {/* Vertices & X-axis labels */}
                      {ptsA.map((val, i) => {
                        const x = xStep[i]
                        const y = val * 2.15
                        const isLast = i === ptsA.length - 1
                        return (
                          <g key={data.xLabels[i]}>
                            {isLast && (
                              <circle
                                cx={x}
                                cy={y}
                                r="12"
                                fill="#DFC90D"
                                fillOpacity="0.22"
                                className="animate-pulse-soft"
                              />
                            )}
                            <circle
                              cx={x}
                              cy={y}
                              r={isLast ? 4.8 : 3.2}
                              fill={isLast ? '#E6CD0F' : '#00B8E8'}
                              stroke="#0B132B"
                              strokeWidth="2"
                            />
                            <text
                              x={x}
                              y="224"
                              textAnchor="middle"
                              fill={isLast ? '#F2E43B' : '#AAB5C5'}
                              fontSize="10"
                              fontFamily="JetBrains Mono, monospace"
                            >
                              {data.xLabels[i]}
                            </text>
                          </g>
                        )
                      })}
                    </svg>
                  </div>
                </div>

                {/* Right Analytical Breakdown */}
                <div className="lg:col-span-4 rounded-2xl bg-[#101B30]/65 border border-white/[0.08] p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00B8E8] mb-1.5">
                      ESTRUTURA ANALÍTICA
                    </div>
                    <h3 className="font-display font-semibold text-[16px] text-white mb-5">
                      {data.sideTitle}
                    </h3>

                    <div className="space-y-4">
                      {data.sideRows.map((row) => (
                        <div key={row.name}>
                          <div className="flex items-center justify-between text-[13px] mb-1.5">
                            <span className="text-[#DCE6F5] font-medium">{row.name}</span>
                            <span
                              className={`font-mono text-[10px] px-2 py-0.5 rounded ${
                                row.amber
                                  ? 'bg-[#DFC90D]/15 text-[#F2E43B]'
                                  : 'bg-white/[0.05] text-[#AAB5C5]'
                              }`}
                            >
                              {row.tag}
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-[#0B132B] overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${row.pct}%`,
                                background: row.amber
                                  ? 'linear-gradient(90deg, #AA8F09, #E6CD0F, #F4EA4E)'
                                  : 'linear-gradient(90deg, #087BF5, #00B8E8)',
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.08] font-mono text-[10px] leading-[1.6] text-[#AAB5C5]/80">
                    * Visualização conceitual para demonstrar a arquitetura da plataforma Strata
                    Intelligence. Os índices acima são exclusivamente ilustrativos.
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
