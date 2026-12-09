import React, { useState } from 'react'
import { Reveal } from './Reveal'
import { StrataSymbol } from './StrataLogo'

interface Pillar {
  number: string
  title: string
  description: string
  detail: string
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}

const PILLARS: Pillar[] = [
  {
    number: '01',
    title: 'DATA INTEGRATION',
    description: 'Conectamos diferentes fontes de informação.',
    detail:
      'Ingestão, padronização e conexão contínua entre sistemas internos, dados externos de mercado e capturas de campo.',
    position: 'top-left',
  },
  {
    number: '02',
    title: 'ADVANCED ANALYTICS',
    description: 'Transformamos dados em análises relevantes.',
    detail:
      'Modelagem estatística, leituras comparativas e indicadores construídos para responder perguntas estratégicas de negócio.',
    position: 'top-right',
  },
  {
    number: '03',
    title: 'ARTIFICIAL INTELLIGENCE',
    description: 'Utilizamos IA para ampliar a capacidade de interpretação.',
    detail:
      'Visão computacional, reconhecimento de padrões e modelos preditivos atuando de forma transversal sobre toda a base.',
    position: 'bottom-left',
  },
  {
    number: '04',
    title: 'BUSINESS INTELLIGENCE',
    description: 'Convertemos descobertas em inteligência para decisões empresariais.',
    detail:
      'Visualização executiva clara e orientada à ação para que diretores e gestores antecipem movimentos com segurança.',
    position: 'bottom-right',
  },
]

export const DifferentiatorsSection: React.FC = () => {
  const [activePillar, setActivePillar] = useState<string | null>(null)

  return (
    <section className="relative py-24 lg:py-36 bg-[#0B132B] text-white overflow-hidden">
      <div className="absolute inset-0 bg-strata-grid-dark opacity-50 pointer-events-none" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[760px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(8, 123, 245, 0.16) 0%, rgba(0, 184, 232, 0.05) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <Reveal>
          <div className="max-w-[760px] mx-auto text-center mb-16 lg:mb-20">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#00B8E8] mb-5">
              <span className="w-5 h-px bg-[#00B8E8]" />
              <span>Nosso Diferencial</span>
              <span className="w-5 h-px bg-[#00B8E8]" />
            </div>
            <h2 className="font-display font-extrabold text-[clamp(2.1rem,4.3vw,3.5rem)] leading-[1.06] text-white">
              Uma visão integrada.
              <br />
              <span className="text-[#AAB5C5]">Múltiplas possibilidades.</span>
            </h2>
          </div>
        </Reveal>

        {/* Orbital / Convergent Composition */}
        <Reveal delay={100}>
          <div className="relative max-w-[1160px] mx-auto">
            {/* Desktop SVG Orbital Lines Converging to Central Strata Emblem */}
            <svg
              viewBox="0 0 1000 520"
              fill="none"
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {/* Concentric subtle orbital circles */}
              <circle
                cx="500"
                cy="260"
                r="116"
                stroke="rgba(0,184,232,0.22)"
                strokeDasharray="4 8"
              />
              <circle cx="500" cy="260" r="185" stroke="rgba(8,123,245,0.14)" />
              <circle
                cx="500"
                cy="260"
                r="248"
                stroke="rgba(170,181,197,0.08)"
                strokeDasharray="2 10"
              />

              {/* Four convergent diagonal vectors from pillars into center */}
              {[
                { id: '01', d: 'M 260 120 Q 380 140 500 260' },
                { id: '02', d: 'M 740 120 Q 620 140 500 260' },
                { id: '03', d: 'M 260 400 Q 380 380 500 260' },
                { id: '04', d: 'M 740 400 Q 620 380 500 260' },
              ].map((vec) => {
                const isLit = !activePillar || activePillar === vec.id
                return (
                  <g key={vec.id}>
                    <path
                      d={vec.d}
                      stroke="rgba(170,181,197,0.16)"
                      strokeWidth="1.2"
                    />
                    <path
                      d={vec.d}
                      stroke={activePillar === vec.id ? '#DFC90D' : '#00B8E8'}
                      strokeOpacity={isLit ? 0.85 : 0.15}
                      strokeWidth={activePillar === vec.id ? 2.4 : 1.5}
                      className="animate-dash-flow transition-all duration-300"
                    />
                  </g>
                )
              })}
            </svg>

            {/* 3-Column Desktop Grid: Left Pillars | Central Orbital Strata Core | Right Pillars */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left Two Pillars (01 & 03) */}
              <div className="lg:col-span-4 flex flex-col gap-6 lg:gap-20">
                {[PILLARS[0], PILLARS[2]].map((pillar) => {
                  const selected = activePillar === pillar.number
                  return (
                    <div
                      key={pillar.number}
                      onMouseEnter={() => setActivePillar(pillar.number)}
                      onMouseLeave={() => setActivePillar(null)}
                      className={`rounded-2xl p-6 sm:p-7 border transition-all duration-300 ${
                        selected
                          ? 'bg-[#101B30] border-[#00B8E8]/55 shadow-[0_18px_50px_rgba(8,123,245,0.22)]'
                          : 'bg-[#101B30]/70 border-white/[0.09] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-[12px] font-semibold text-[#00B8E8]">
                          {pillar.number}.
                        </span>
                        <span
                          className={`w-2 h-2 rounded-full transition-colors ${
                            selected ? 'bg-[#DFC90D]' : 'bg-[#087BF5]'
                          }`}
                        />
                      </div>
                      <h3 className="font-display font-bold text-[16px] tracking-[0.06em] text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] font-medium text-[#DCE6F5]">
                        {pillar.description}
                      </p>
                      <p className="mt-2.5 text-[13px] leading-[1.6] text-[#AAB5C5]">
                        {pillar.detail}
                      </p>
                    </div>
                  )
                })}
              </div>

              {/* Center Strata Core Emblem */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center py-6 lg:py-0">
                <div className="relative w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center">
                  {/* Outer rotating precision ring */}
                  <div className="absolute inset-0 rounded-full border border-[#087BF5]/30 animate-orbit-slow">
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#00B8E8]" />
                  </div>
                  {/* Inner counter-rotating ring */}
                  <div className="absolute inset-5 rounded-full border border-dashed border-[#00B8E8]/30 animate-orbit-reverse">
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#DFC90D]" />
                  </div>

                  {/* Core medallion */}
                  <div className="relative z-10 w-40 h-40 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-b from-[#132240] to-[#0B132B] border border-[#00B8E8]/45 shadow-[0_0_65px_rgba(8,123,245,0.36)] flex flex-col items-center justify-center gap-2.5 p-4">
                    <StrataSymbol className="h-20 sm:h-24 w-auto" />
                    <span className="font-mono text-[9.5px] tracking-[0.26em] text-[#AAB5C5]">
                      STRATA CORE
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Two Pillars (02 & 04) */}
              <div className="lg:col-span-4 flex flex-col gap-6 lg:gap-20">
                {[PILLARS[1], PILLARS[3]].map((pillar) => {
                  const selected = activePillar === pillar.number
                  return (
                    <div
                      key={pillar.number}
                      onMouseEnter={() => setActivePillar(pillar.number)}
                      onMouseLeave={() => setActivePillar(null)}
                      className={`rounded-2xl p-6 sm:p-7 border transition-all duration-300 ${
                        selected
                          ? 'bg-[#101B30] border-[#00B8E8]/55 shadow-[0_18px_50px_rgba(8,123,245,0.22)]'
                          : 'bg-[#101B30]/70 border-white/[0.09] hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-[12px] font-semibold text-[#00B8E8]">
                          {pillar.number}.
                        </span>
                        <span
                          className={`w-2 h-2 rounded-full transition-colors ${
                            selected ? 'bg-[#DFC90D]' : 'bg-[#087BF5]'
                          }`}
                        />
                      </div>
                      <h3 className="font-display font-bold text-[16px] tracking-[0.06em] text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] font-medium text-[#DCE6F5]">
                        {pillar.description}
                      </p>
                      <p className="mt-2.5 text-[13px] leading-[1.6] text-[#AAB5C5]">
                        {pillar.detail}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
