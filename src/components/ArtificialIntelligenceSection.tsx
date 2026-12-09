import React, { useState } from 'react'
import {
  BrainCircuit,
  Cpu,
  GitMerge,
  History,
  Layers,
  Radar,
  ScanSearch,
  Sparkles,
} from 'lucide-react'
import { Reveal } from './Reveal'

interface AiCapability {
  id: string
  code: string
  title: string
  summary: string
  icon: React.ComponentType<{ className?: string }>
  rawInputs: string[]
  engineStep: string
  structuredOutputs: { key: string; value: string; highlight?: boolean }[]
}

const AI_CAPABILITIES: AiCapability[] = [
  {
    id: 'vision',
    code: 'AI // 01',
    title: 'Reconhecimento e interpretação de imagens',
    summary:
      'Visão computacional dedicada à leitura de produtos, marcas, etiquetas, exposição e anomalias diretamente em campo.',
    icon: ScanSearch,
    rawInputs: ['IMG_PDV_041.RAW', 'ETIQUETA_PRECO', 'EXPOSICAO_CATEGORIA', 'LAYOUT_PONTO'],
    engineStep: 'Detecção visual, segmentação semântica e OCR calibrado para contexto comercial.',
    structuredOutputs: [
      { key: 'IDENTIFICAÇÃO VISUAL', value: 'Produtos e variações classificados automaticamente' },
      { key: 'EXECUÇÃO EM CAMPO', value: 'Exposição, ruptura e posicionamento mapeados', highlight: true },
    ],
  },
  {
    id: 'structuring',
    code: 'AI // 02',
    title: 'Estruturação automática de informações',
    summary:
      'Padronização de catálogos heterogêneos, descrições livres, notas e registros dispersos em taxonomias unificadas.',
    icon: Layers,
    rawInputs: ['DESCRICAO_ERP', 'CATALOGO_EXTERNO', 'REGISTRO_FISCAL', 'COLETA_CAMPO'],
    engineStep: 'Normalização semântica, deduplicação de entidades e harmonização de atributos.',
    structuredOutputs: [
      { key: 'TAXONOMIA ÚNICA', value: 'Entidades vinculadas sem intervenção manual' },
      { key: 'PRONTIDÃO ANALÍTICA', value: 'Base confiável para cruzamentos em escala', highlight: true },
    ],
  },
  {
    id: 'cross',
    code: 'AI // 03',
    title: 'Cruzamento de grandes volumes de dados',
    summary:
      'Correlação simultânea entre histórico interno, movimentações fiscais, dinâmica de preços e sinais regionais.',
    icon: GitMerge,
    rawInputs: ['SERIE_VENDAS', 'PRECO_MERCADO', 'DADOS_REGIONAIS', 'MIX_PRODUTOS'],
    engineStep: 'Grafos relacionais e pipelines de alta densidade conectando camadas independentes.',
    structuredOutputs: [
      { key: 'VISÃO TRANSVERSAL', value: 'Variáveis antes isoladas analisadas em conjunto' },
      { key: 'CAUSALIDADE', value: 'Relação clara entre preço, exposição e desempenho', highlight: true },
    ],
  },
  {
    id: 'patterns',
    code: 'AI // 04',
    title: 'Identificação de padrões',
    summary:
      'Detecção automática de comportamentos recorrentes, distorções competitivas e clusters de oportunidade.',
    icon: Radar,
    rawInputs: ['SERIE_PRECOS', 'GIRO_REGIONAL', 'COMPORTAMENTO_CONC', 'SAZONALIDADE'],
    engineStep: 'Modelos de agrupamento e detecção de anomalias em séries multivariadas.',
    structuredOutputs: [
      { key: 'SINAIS OCULTOS', value: 'Desvios relevantes destacados antes de se tornarem óbvios' },
      { key: 'CLUSTERS', value: 'Segmentação fina por comportamento real de mercado', highlight: true },
    ],
  },
  {
    id: 'historical',
    code: 'AI // 05',
    title: 'Análise histórica e comparativa',
    summary:
      'Leitura longitudinal de ciclos, evolução competitiva e benchmarks entre categorias, canais e regiões.',
    icon: History,
    rawInputs: ['CICLO_ANTERIOR', 'BENCHMARK_SETOR', 'EVOLUCAO_MARGEM', 'HISTORICO_MIX'],
    engineStep: 'Alinhamento temporal e comparação estrutural de desempenho entre recortes.',
    structuredOutputs: [
      { key: 'CONTEXTO REAL', value: 'Evolução medida contra referências comparáveis' },
      { key: 'TENDÊNCIAS', value: 'Mudanças estruturais separadas de ruídos pontuais', highlight: true },
    ],
  },
  {
    id: 'predictive',
    code: 'AI // 06',
    title: 'Modelos preditivos',
    summary:
      'Projeção de cenários de demanda, sensibilidade de preço e movimentos prováveis de mercado.',
    icon: Cpu,
    rawInputs: ['ELASTICIDADE', 'SINAIS_DEMANDA', 'CALENDARIO_MERCADO', 'HISTORICO_CURVA'],
    engineStep: 'Inferência probabilística e simulação de cenários com faixas de confiança.',
    structuredOutputs: [
      { key: 'ANTECIPAÇÃO', value: 'Horizonte projetado para decisões proativas' },
      { key: 'SIMULAÇÃO', value: 'Avaliação prévia de impacto comercial e de margem', highlight: true },
    ],
  },
  {
    id: 'insights',
    code: 'AI // 07',
    title: 'Geração de insights estratégicos',
    summary:
      'Síntese executiva que prioriza descobertas relevantes por impacto potencial no negócio.',
    icon: Sparkles,
    rawInputs: ['ALERTA_MARGEM', 'OPORTUNIDADE_MIX', 'SINAL_REGIONAL', 'DESVIO_EXECUCAO'],
    engineStep: 'Priorização contextual transformando indicadores complexos em recomendações claras.',
    structuredOutputs: [
      { key: 'CLAREZA EXECUTIVA', value: 'Foco imediato no que move resultado' },
      { key: 'DECISÃO ACIONÁVEL', value: 'Inteligência pronta para a liderança atuar', highlight: true },
    ],
  },
]

export const ArtificialIntelligenceSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(AI_CAPABILITIES[0].id)
  const active = AI_CAPABILITIES.find((c) => c.id === activeId) ?? AI_CAPABILITIES[0]

  return (
    <section
      id="tecnologia"
      className="relative py-24 lg:py-36 bg-[#0B132B] text-white overflow-hidden"
    >
      {/* Volumetric tech glow */}
      <div className="absolute inset-0 bg-strata-grid-dark opacity-55 pointer-events-none" />
      <div
        className="absolute top-24 right-0 w-[680px] h-[680px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 70% 35%, rgba(0, 184, 232, 0.14) 0%, rgba(8, 123, 245, 0.06) 42%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Editorial Header + Bespoke 3D AI Strata Prism Visual */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14 lg:mb-16">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#00B8E8] mb-5">
                <span className="w-6 h-px bg-[#00B8E8]" />
                <span>Inteligência Artificial Transversal</span>
              </div>
              <h2 className="font-display font-extrabold text-[clamp(2.1rem,4.3vw,3.5rem)] leading-[1.06] text-white">
                More than data.
                <br />
                <span className="bg-gradient-to-r from-[#087BF5] via-[#00B8E8] to-white bg-clip-text text-transparent">
                  Intelligence in action.
                </span>
              </h2>
              <p className="mt-6 text-[16px] leading-[1.72] text-[#AAB5C5] max-w-[540px]">
                A inteligência artificial amplia nossa capacidade de interpretar informações,
                identificar padrões, cruzar variáveis e revelar oportunidades que seriam difíceis
                de perceber por análises isoladas.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-white/[0.12] bg-[#101B30] shadow-[0_28px_80px_rgba(0,0,0,0.55)] aspect-[16/10]">
                <img
                  src="/images/ai-prism.jpg"
                  alt="Visualização conceitual das camadas de dados e núcleo de inteligência artificial da Strata"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(11,19,43,0.08) 0%, rgba(11,19,43,0.18) 65%, rgba(11,19,43,0.86) 100%)',
                  }}
                />
                <div className="absolute bottom-4 inset-x-5 flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#DCE6F5]">
                    STRATA NEURAL LATTICE // SÍNTESE MULTICAMADA
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B132B]/80 border border-[#DFC90D]/45 font-mono text-[9.5px] text-[#F2E43B]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DFC90D]" />
                    INSIGHT CORE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive Data-to-Intelligence Transformation Stage */}
        <Reveal delay={100}>
          <div className="rounded-3xl bg-[#101B30]/75 border border-white/[0.1] p-6 sm:p-8 lg:p-10 shadow-[0_30px_90px_rgba(4,9,22,0.55)] mb-10 overflow-hidden relative">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-7 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#087BF5]/18 border border-[#087BF5]/40 text-[#00B8E8]">
                  <BrainCircuit className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#00B8E8]">
                    {active.code} // ARQUITETURA DE TRANSFORMAÇÃO
                  </div>
                  <div className="text-[15px] font-semibold text-white">{active.title}</div>
                </div>
              </div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#AAB5C5] px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
                Camada transversal às 5 soluções
              </span>
            </div>

            {/* 3-Stage Pipeline: Dispersed Raw -> Strata AI Core -> Structured Strategic Signal */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Stage 1: Dispersed Signals */}
              <div className="lg:col-span-4 rounded-2xl bg-[#0B132B]/90 border border-white/[0.08] p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#AAB5C5] mb-3.5">
                  01 · DADOS DISPERSOS &amp; BRUTOS
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {active.rawInputs.map((token, idx) => (
                    <div
                      key={token}
                      className="px-3 py-2.5 rounded-lg bg-[#101B30] border border-dashed border-white/[0.14] font-mono text-[10.5px] text-[#C8D4E3] flex items-center justify-between gap-2"
                      style={{
                        transform: idx % 2 === 1 ? 'translateY(4px)' : 'none',
                      }}
                    >
                      <span className="truncate">{token}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#087BF5]/80 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Stage 2: Strata AI Processing Prism */}
              <div className="lg:col-span-4 relative flex flex-col items-center justify-center py-4">
                {/* Connecting stream line (desktop) */}
                <svg
                  viewBox="0 0 320 60"
                  className="hidden lg:block absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-16 pointer-events-none"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="30"
                    x2="320"
                    y2="30"
                    stroke="rgba(0,184,232,0.45)"
                    strokeWidth="1.6"
                    className="animate-dash-flow-fast"
                  />
                </svg>

                <div className="relative z-10 w-full rounded-2xl bg-gradient-to-b from-[#0E2448] to-[#0B132B] border border-[#00B8E8]/45 p-5 text-center shadow-[0_0_45px_rgba(8,123,245,0.22)]">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#087BF5]/20 border border-[#00B8E8]/50 mb-3">
                    <active.icon className="w-5 h-5 text-[#00B8E8]" />
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00B8E8]">
                    STRATA AI ENGINE
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#DCE6F5]">
                    {active.engineStep}
                  </p>
                </div>
              </div>

              {/* Stage 3: Structured Intelligence */}
              <div className="lg:col-span-4 rounded-2xl bg-[#0B132B]/90 border border-[#087BF5]/35 p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00B8E8] mb-3.5">
                  03 · INFORMAÇÃO ESTRUTURADA
                </div>
                <div className="space-y-2.5">
                  {active.structuredOutputs.map((out) => (
                    <div
                      key={out.key}
                      className={`p-3.5 rounded-xl border ${
                        out.highlight
                          ? 'bg-[#DFC90D]/10 border-[#DFC90D]/40'
                          : 'bg-[#101B30] border-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[9.5px] tracking-[0.15em] ${
                            out.highlight ? 'text-[#F2E43B]' : 'text-[#00B8E8]'
                          }`}
                        >
                          {out.key}
                        </span>
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            out.highlight ? 'bg-[#DFC90D]' : 'bg-[#00B8E8]'
                          }`}
                        />
                      </div>
                      <div className="mt-1 text-[13px] font-medium text-white leading-[1.45]">
                        {out.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive Selector of All 7 AI Capabilities */}
        <Reveal delay={180}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {AI_CAPABILITIES.map((cap, index) => {
              const Icon = cap.icon
              const isSelected = cap.id === active.id
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveId(cap.id)}
                  className={`group text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    index === 6 ? 'sm:col-span-2 lg:col-span-2' : ''
                  } ${
                    isSelected
                      ? 'bg-[#101B30] border-[#00B8E8]/60 shadow-[0_12px_36px_rgba(8,123,245,0.2)]'
                      : 'bg-[#101B30]/40 border-white/[0.08] hover:border-white/20 hover:bg-[#101B30]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#AAB5C5]">
                      {cap.code}
                    </span>
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isSelected
                          ? 'text-[#00B8E8]'
                          : 'text-[#AAB5C5] group-hover:text-white'
                      }`}
                    />
                  </div>
                  <h3 className="font-display font-semibold text-[15px] leading-[1.35] text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.58] text-[#AAB5C5]">{cap.summary}</p>
                </button>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
