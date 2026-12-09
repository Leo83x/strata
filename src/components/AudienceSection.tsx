import React from 'react'
import {
  Briefcase,
  Building2,
  Factory,
  Network,
  Package,
  Store,
} from 'lucide-react'
import { Reveal } from './Reveal'

interface AudienceProfile {
  code: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
}

const AUDIENCES: AudienceProfile[] = [
  {
    code: '01',
    title: 'Indústrias e fabricantes',
    description:
      'Visibilidade real sobre comportamento de categorias, posicionamento competitivo de portfólio, preços praticados no mercado e sinais de demanda.',
    icon: Factory,
  },
  {
    code: '02',
    title: 'Distribuidores',
    description:
      'Leitura integrada de cobertura regional, dinâmicas de margem, sortimento e oportunidades de expansão comercial em diferentes praças.',
    icon: Network,
  },
  {
    code: '03',
    title: 'Redes de varejo',
    description:
      'Inteligência de precificação, elasticidade, comparativos competitivos e monitoramento estruturado de execução e disponibilidade.',
    icon: Store,
  },
  {
    code: '04',
    title: 'Empresas de bens de consumo',
    description:
      'Conexão entre sell-in, dinâmica de mercado e inteligência de campo para orientar investimentos comerciais e decisões de portfólio.',
    icon: Package,
  },
  {
    code: '05',
    title: 'Empresas com operações comerciais complexas',
    description:
      'Unificação de múltiplas fontes internas e externas para reduzir pontos cegos em estruturas com diversos canais, regiões ou linhas de produto.',
    icon: Building2,
  },
  {
    code: '06',
    title: 'Gestores e executivos que precisam de inteligência para decisões estratégicas',
    description:
      'Clareza analítica para lideranças de médias e grandes empresas transformarem dados dispersos em direcionamento confiável.',
    icon: Briefcase,
  },
]

export const AudienceSection: React.FC = () => {
  return (
    <section
      id="empresa"
      className="relative py-24 lg:py-36 bg-white text-[#0B132B] overflow-hidden"
    >
      <div className="absolute inset-0 bg-strata-grid-light opacity-55 pointer-events-none" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Editorial Split Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#087BF5] mb-5">
                <span className="w-6 h-px bg-[#087BF5]" />
                <span>Para quem é a Strata</span>
              </div>
              <h2 className="font-display font-extrabold text-[clamp(2.1rem,4.2vw,3.45rem)] leading-[1.06] text-[#0B132B]">
                Inteligência para quem precisa decidir melhor.
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[16px] leading-[1.72] text-[#45546D]">
                Nossa arquitetura modular acompanha a maturidade e a realidade de cada negócio —
                atendendo com a mesma precisão tanto grandes operações industriais quanto empresas
                médias em busca de competitividade orientada a dados.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Architectural Hairline Grid */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#0B132B]/12 bg-white">
            {AUDIENCES.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.code}
                  className="group relative p-7 sm:p-8 lg:p-9 border-r border-b border-[#0B132B]/12 bg-white hover:bg-[#F6F8FC] transition-colors duration-300"
                >
                  {/* Top subtle blue highlight bar on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#087BF5] to-[#00B8E8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#0B132B]/[0.04] group-hover:bg-[#087BF5]/10 border border-[#0B132B]/10 group-hover:border-[#087BF5]/30 flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5 text-[#087BF5]" />
                    </div>
                    <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#64748B]">
                      {item.code}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-[19px] leading-[1.3] text-[#0B132B]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#45546D]">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </Reveal>

        {/* Adaptability Showcase with Isometric Enterprise Architecture Visual */}
        <Reveal delay={160}>
          <div className="mt-12 rounded-3xl bg-[#0B132B] text-white overflow-hidden border border-[#0B132B]/15 shadow-[0_28px_80px_rgba(11,19,43,0.16)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#00B8E8] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#DFC90D]" />
                <span>ESCALABILIDADE SOB MEDIDA</span>
              </div>
              <h3 className="font-display font-bold text-[22px] sm:text-[26px] leading-[1.2] text-white">
                Da operação em expansão aos grandes ecossistemas industriais.
              </h3>
              <p className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.68] text-[#C8D4E3]">
                Seja estruturando a primeira camada de inteligência comercial de uma empresa média
                ou conectando múltiplas fontes de indústrias, distribuidores e redes de varejo, a
                Strata se adapta à complexidade real da sua operação.
              </p>
              <div className="mt-7">
                <a
                  href="#contato"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#087BF5] hover:bg-[#1989FF] text-[13.5px] font-semibold text-white transition-colors"
                >
                  Avaliar aderência à sua empresa
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[300px] bg-[#070D1E]">
              <img
                src="/images/enterprise-ecosystem.jpg"
                alt="Ecossistema conectado entre indústria, distribuição, varejo e gestão executiva"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                className="hidden lg:block absolute inset-y-0 left-0 w-24 pointer-events-none"
                style={{
                  background: 'linear-gradient(90deg, #0B132B 0%, rgba(11,19,43,0) 100%)',
                }}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
