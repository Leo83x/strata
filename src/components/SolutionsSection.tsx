import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'
import {
  FieldIntelligenceVisual,
  MarketIntelligenceVisual,
  PricingIntelligenceVisual,
  ProductIntelligenceVisual,
  VerusGovernanceVisual,
} from './SolutionVisuals'

interface SolutionFront {
  id: string
  number: string
  name: string
  category: string
  shortDescription: string
  description: string
  capabilities: string[]
  Visual: React.ComponentType
  externalUrl?: string
  externalLabel?: string
}

const SOLUTIONS: SolutionFront[] = [
  {
    id: 'solucao-prisma360',
    number: '01',
    name: 'PRISMA 360',
    category: 'Inteligência fiscal e de mercado',
    shortDescription: 'Inteligência fiscal, análise de mercado e otimização de preços.',
    description:
      'Plataforma de inteligência que integra dados fiscais, comerciais e de mercado para revelar oportunidades, identificar distorções de preços, analisar a competitividade e apoiar decisões estratégicas de precificação e posicionamento comercial.',
    capabilities: [
      'Integração de dados fiscais, comerciais e de mercado',
      'Identificação de distorções de preços e análise competitiva',
      'Apoio estratégico à precificação e posicionamento comercial',
    ],
    Visual: PricingIntelligenceVisual,
  },
  {
    id: 'solucao-pulse',
    number: '02',
    name: 'PULSE',
    category: 'Inteligência de clientes e carteira',
    shortDescription:
      'Inteligência de clientes, gestão de carteira e identificação de oportunidades comerciais.',
    description:
      'Plataforma de inteligência e gestão de carteira que transforma dados de clientes em prioridades e oportunidades comerciais. Analisa o potencial da base, identifica riscos, recomenda ações e orienta estratégias para aumentar a produtividade, a retenção e os resultados comerciais.',
    capabilities: [
      'Análise de potencial da base e segmentação de carteira',
      'Identificação de riscos de retenção e prioridades comerciais',
      'Recomendação de ações para produtividade e resultado',
    ],
    Visual: ProductIntelligenceVisual,
  },
  {
    id: 'solucao-atlas-one',
    number: '03',
    name: 'ATLAS ONE',
    category: 'Inteligência territorial',
    shortDescription:
      'Inteligência territorial, análise geográfica e otimização da cobertura comercial.',
    description:
      'Plataforma de inteligência geográfica e territorial que transforma dados de mercado em visão estratégica sobre regiões, cobertura e oportunidades. Permite analisar a distribuição de clientes e pontos de venda, identificar áreas de potencial, avaliar presença comercial e apoiar decisões de expansão, cobertura e distribuição.',
    capabilities: [
      'Distribuição geográfica de clientes e pontos de venda',
      'Mapeamento de áreas de potencial e presença comercial',
      'Apoio a decisões de expansão, cobertura e distribuição',
    ],
    Visual: MarketIntelligenceVisual,
  },
  {
    id: 'solucao-trace',
    number: '04',
    name: 'TRACE',
    category: 'Execução e auditoria em campo',
    shortDescription: 'Gestão de operações em campo, auditoria e validação de execução.',
    description:
      'Plataforma de gestão, monitoramento e inteligência de operações em campo. Organiza atividades, registra evidências, valida execuções e acompanha indicadores de desempenho, proporcionando visibilidade sobre o que acontece nos pontos de venda e permitindo transformar dados de campo em ações corretivas e decisões operacionais.',
    capabilities: [
      'Organização de atividades e registro de evidências em campo',
      'Validação de execuções e auditoria nos pontos de venda',
      'Conversão de dados de campo em ações corretivas',
    ],
    Visual: FieldIntelligenceVisual,
  },
  {
    id: 'solucao-verus',
    number: '05',
    name: 'VERUS',
    category: 'Governança de dados e inteligência comercial',
    shortDescription:
      'Governança de dados, saneamento de contatos e inteligência comercial.',
    description:
      'Plataforma de governança, saneamento e enriquecimento de dados comerciais. Estrutura e valida informações de empresas, contatos e canais de comunicação, identifica inconsistências e duplicidades, organiza processos de revisão e potencializa operações de prospecção, qualificação e relacionamento por meio de inteligência comercial e automação SDR.',
    capabilities: [
      'Saneamento, validação e enriquecimento de dados comerciais',
      'Detecção de inconsistências, duplicidades e fila de revisão',
      'Inteligência comercial e automação SDR integrada ao CRM',
    ],
    Visual: VerusGovernanceVisual,
    externalUrl: 'https://verus-hub.vercel.app/apresentacao',
    externalLabel: 'Acessar apresentação do Verus',
  },
]

export const SolutionsSection: React.FC = () => {
  return (
    <section
      id="solucoes"
      className="relative py-24 lg:py-36 bg-[#F7F9FC] text-[#0B132B] overflow-hidden"
    >
      {/* Subtle architectural grid on crisp light surface */}
      <div className="absolute inset-0 bg-strata-grid-light opacity-75 pointer-events-none" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Editorial Header */}
        <Reveal>
          <div className="max-w-[820px]">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#087BF5] mb-5">
              <span className="w-6 h-px bg-[#087BF5]" />
              <span>Ecossistema Strata Intelligence</span>
            </div>
            <h2 className="font-display font-extrabold text-[clamp(2.1rem,4.3vw,3.55rem)] leading-[1.06] text-[#0B132B]">
              Inteligência que conecta dados, decisões e execução.
            </h2>
            <p className="mt-5 text-[16.5px] leading-[1.72] text-[#45546D] max-w-[720px]">
              A Strata Intelligence desenvolve soluções tecnológicas que transformam dados em
              inteligência aplicada aos negócios. Seu ecossistema integra análise de mercado,
              gestão de clientes, inteligência territorial, execução em campo e governança de dados,
              conectando diferentes dimensões da operação empresarial em uma estrutura orientada a
              resultados.
            </p>
          </div>

          {/* Quick Chapter Navigation */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5 pb-10 border-b border-[#0B132B]/10">
            {SOLUTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                title={s.shortDescription}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#0B132B]/10 hover:border-[#087BF5] text-[12.5px] font-semibold text-[#0B132B] hover:text-[#087BF5] shadow-[0_2px_10px_rgba(11,19,43,0.04)] transition-all"
              >
                <span className="font-mono text-[11px] text-[#087BF5] font-semibold">
                  {s.number}
                </span>
                <span>{s.name}</span>
              </a>
            ))}
          </div>
        </Reveal>

        {/* Five Asymmetric Editorial Spreads */}
        <div className="mt-14 lg:mt-20 space-y-20 lg:space-y-28">
          {SOLUTIONS.map((solution, idx) => {
            const VisualComponent = solution.Visual
            const reversed = idx % 2 === 1
            return (
              <Reveal key={solution.id}>
                <article
                  id={solution.id}
                  className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                >
                  {/* Editorial Copy Column */}
                  <div
                    className={`lg:col-span-5 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#087BF5]">
                        {solution.number}
                      </span>
                      <span className="w-8 h-px bg-[#0B132B]/20" />
                      <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#45546D] uppercase">
                        {solution.category}
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-[clamp(1.75rem,2.9vw,2.4rem)] leading-[1.12] text-[#0B132B]">
                      {solution.name}
                    </h3>

                    <p className="mt-4 text-[15.5px] leading-[1.74] text-[#45546D]">
                      {solution.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#0B132B]/10 pt-5">
                      {solution.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-3 text-[14px] text-[#1E2C45] font-medium"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#087BF5] shrink-0" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-5">
                      <a
                        href="#contato"
                        className="group inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#087BF5] hover:text-[#0B132B] transition-colors"
                      >
                        <span>Conhecer o {solution.name}</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>

                      {solution.externalUrl && (
                        <a
                          href={solution.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B132B] hover:bg-[#087BF5] text-[12.5px] font-semibold text-white transition-colors"
                        >
                          <span>{solution.externalLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Signature Bespoke Visual Composition */}
                  <div
                    className={`lg:col-span-7 ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <VisualComponent />
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
