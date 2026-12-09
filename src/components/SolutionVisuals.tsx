import React, { useState } from 'react'

/**
 * Cinco composições visuais exclusivas para cada frente de solução da Strata.
 * Todos os valores exibidos são representações ilustrativas e conceituais.
 */

/* 01 — PRODUCT INTELLIGENCE: Portfolio Hierarchy & Comparative Performance Matrix */
export const ProductIntelligenceVisual: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'core' | 'premium'>('all')

  const products = [
    {
      sku: 'CAT-A01',
      name: 'Linha Essencial · Portfólio A',
      tier: 'core',
      index: 84,
      trend: 'M20 26 L44 21 L68 23 L92 15 L116 12',
      signal: 'Estável',
      opportunity: false,
    },
    {
      sku: 'CAT-B04',
      name: 'Linha Especializada · Portfólio B',
      tier: 'premium',
      index: 92,
      trend: 'M20 28 L44 24 L68 18 L92 11 L116 7',
      signal: 'Oportunidade de mix',
      opportunity: true,
    },
    {
      sku: 'CAT-C02',
      name: 'Linha Regional · Portfólio C',
      tier: 'core',
      index: 68,
      trend: 'M20 18 L44 21 L68 20 L92 22 L116 19',
      signal: 'Revisão de sortimento',
      opportunity: false,
    },
    {
      sku: 'CAT-D09',
      name: 'Linha Inovação · Portfólio D',
      tier: 'premium',
      index: 79,
      trend: 'M20 30 L44 26 L68 22 L92 16 L116 10',
      signal: 'Aceleração',
      opportunity: false,
    },
  ]

  const filtered =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.tier === selectedCategory)

  return (
    <div className="relative rounded-2xl bg-[#0B132B] border border-[#0B132B]/12 p-5 sm:p-6 text-white shadow-[0_24px_60px_rgba(11,19,43,0.16)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00B8E8]">
            PULSE · VISÃO DE CARTEIRA // MODELO ILUSTRATIVO
          </div>
          <div className="text-[14px] font-semibold text-white mt-0.5">
            Priorização de Clientes &amp; Oportunidades na Base
          </div>
        </div>
        <div className="flex items-center gap-1 bg-[#101B30] p-1 rounded-lg border border-white/[0.08]">
          {(
            [
              ['all', 'Todos'],
              ['core', 'Core'],
              ['premium', 'Especial'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedCategory(id)}
              className={`px-2.5 py-1 rounded-md font-mono text-[10px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                selectedCategory === id
                  ? 'bg-[#087BF5] text-white'
                  : 'text-[#AAB5C5] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Structured Portfolio Rows */}
      <div className="mt-4 space-y-2.5">
        {filtered.map((item) => (
          <div
            key={item.sku}
            className={`grid grid-cols-12 items-center gap-3 p-3 rounded-xl border transition-colors ${
              item.opportunity
                ? 'bg-[#101B30] border-[#DFC90D]/40'
                : 'bg-[#101B30]/65 border-white/[0.07]'
            }`}
          >
            <div className="col-span-5 sm:col-span-5">
              <div className="font-mono text-[10px] text-[#00B8E8]">{item.sku}</div>
              <div className="text-[12.5px] font-medium text-white truncate">{item.name}</div>
            </div>

            <div className="col-span-4 sm:col-span-4 flex items-center gap-2">
              <svg viewBox="0 0 130 36" className="w-full h-7 overflow-visible" aria-hidden="true">
                <path
                  d={item.trend}
                  fill="none"
                  stroke={item.opportunity ? '#DFC90D' : '#00B8E8'}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="col-span-3 text-right">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded font-mono text-[9.5px] ${
                  item.opportunity
                    ? 'bg-[#DFC90D]/15 text-[#F2E43B] border border-[#DFC90D]/35'
                    : 'bg-white/[0.05] text-[#AAB5C5]'
                }`}
              >
                {item.signal}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Category Distribution Bar */}
      <div className="mt-5 pt-4 border-t border-white/[0.08]">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#AAB5C5] mb-2">
          <span>COBERTURA DE SORTIMENTO (REPRESENTAÇÃO)</span>
          <span className="text-[#F2E43B]">GAP DETECTADO // SEGMENTO B</span>
        </div>
        <div className="h-2 rounded-full bg-[#101B30] overflow-hidden flex gap-0.5">
          <div className="w-[38%] bg-[#087BF5]" />
          <div className="w-[27%] bg-[#00B8E8]" />
          <div className="w-[19%] bg-[#00B8E8]/45" />
          <div className="w-[16%] bg-[#DFC90D]" />
        </div>
      </div>
    </div>
  )
}

/* 02 — PRICING INTELLIGENCE: Price Corridor & Dynamic Positioning Curves */
export const PricingIntelligenceVisual: React.FC = () => {
  const [hoverIdx, setHoverIdx] = useState<number>(4)

  const points = [
    { label: 'P1', marketAvg: 62, strataRef: 58, compMin: 74, compMax: 44 },
    { label: 'P2', marketAvg: 59, strataRef: 55, compMin: 71, compMax: 41 },
    { label: 'P3', marketAvg: 63, strataRef: 52, compMin: 75, compMax: 45 },
    { label: 'P4', marketAvg: 55, strataRef: 48, compMin: 68, compMax: 38 },
    { label: 'P5', marketAvg: 48, strataRef: 37, compMin: 62, compMax: 32, opportunity: true },
    { label: 'P6', marketAvg: 51, strataRef: 41, compMin: 65, compMax: 35 },
  ]

  const xCoords = [44, 114, 184, 254, 324, 394]
  const linePath = (key: 'marketAvg' | 'strataRef') =>
    points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xCoords[i]} ${p[key] * 1.9}`).join(' ')

  const bandPath =
    points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xCoords[i]} ${p.compMax * 1.9}`).join(' ') +
    ' ' +
    [...points]
      .reverse()
      .map((p, i) => `L ${xCoords[points.length - 1 - i]} ${p.compMin * 1.9}`)
      .join(' ') +
    ' Z'

  const activePt = points[hoverIdx]

  return (
    <div className="relative rounded-2xl bg-[#0B132B] border border-[#0B132B]/12 p-5 sm:p-6 text-white shadow-[0_24px_60px_rgba(11,19,43,0.16)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00B8E8]">
            PRISMA 360 · CONSOLIDAÇÃO DE MERCADO // MODELO ILUSTRATIVO
          </div>
          <div className="text-[14px] font-semibold text-white mt-0.5">
            Fontes Consolidadas → Preços, Concorrência &amp; Oportunidades Ocultas
          </div>
        </div>
        <div className="flex items-center gap-4 font-mono text-[10px] text-[#AAB5C5]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-[#00B8E8]" /> Posicionamento
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-[#AAB5C5]/70" /> Média Mercado
          </span>
        </div>
      </div>

      <div className="mt-4 relative">
        <svg viewBox="0 0 438 175" className="w-full h-auto" role="img" aria-label="Curvas ilustrativas de posicionamento de preços">
          <defs>
            <linearGradient id="priceCorridorGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#087BF5" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#087BF5" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          {/* Horizontal reference grid */}
          {[35, 75, 115, 155].map((y) => (
            <line
              key={y}
              x1="20"
              y1={y}
              x2="420"
              y2={y}
              stroke="rgba(170,181,197,0.1)"
              strokeDasharray="3 5"
            />
          ))}

          {/* Competitive corridor shaded band */}
          <path d={bandPath} fill="url(#priceCorridorGrad)" />

          {/* Market average dashed curve */}
          <path
            d={linePath('marketAvg')}
            fill="none"
            stroke="#AAB5C5"
            strokeOpacity="0.65"
            strokeWidth="1.6"
            strokeDasharray="5 5"
          />

          {/* Primary price positioning trajectory */}
          <path
            d={linePath('strataRef')}
            fill="none"
            stroke="#00B8E8"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Vertical inspection line */}
          <line
            x1={xCoords[hoverIdx]}
            y1="20"
            x2={xCoords[hoverIdx]}
            y2="160"
            stroke={activePt.opportunity ? '#DFC90D' : '#087BF5'}
            strokeOpacity="0.5"
            strokeDasharray="2 3"
          />

          {/* Interactive data vertices */}
          {points.map((p, i) => {
            const x = xCoords[i]
            const y = p.strataRef * 1.9
            const isSelected = hoverIdx === i
            return (
              <g
                key={p.label}
                onMouseEnter={() => setHoverIdx(i)}
                onClick={() => setHoverIdx(i)}
                className="cursor-pointer"
              >
                <rect x={x - 24} y="16" width="48" height="145" fill="transparent" />
                {p.opportunity && (
                  <circle
                    cx={x}
                    cy={y}
                    r="12"
                    fill="#DFC90D"
                    fillOpacity="0.18"
                    stroke="#DFC90D"
                    strokeOpacity="0.6"
                    className="animate-pulse-soft"
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={isSelected ? 5.5 : 3.5}
                  fill={p.opportunity ? '#DFC90D' : '#00B8E8'}
                  stroke="#0B132B"
                  strokeWidth="2"
                />
                <text
                  x={x}
                  y="170"
                  textAnchor="middle"
                  fill={isSelected ? '#FFFFFF' : '#AAB5C5'}
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {p.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Contextual inspector footer */}
      <div className="mt-3 p-3.5 rounded-xl bg-[#101B30] border border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={`w-2 h-2 rounded-full ${
              activePt.opportunity ? 'bg-[#DFC90D]' : 'bg-[#00B8E8]'
            }`}
          />
          <span className="font-mono text-[11px] text-white">
            PERÍODO {activePt.label} ·{' '}
            {activePt.opportunity
              ? 'Janela de otimização de margem identificada'
              : 'Posicionamento competitivo monitorado'}
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#AAB5C5]">Passe o cursor nos pontos</span>
      </div>
    </div>
  )
}

/* 03 — MARKET INTELLIGENCE: Regional Topology & Commercial Flows */
export const MarketIntelligenceVisual: React.FC = () => {
  const hubs = [
    { id: 'N', x: 148, y: 46, label: 'NORTE', size: 5, amber: false },
    { id: 'NE', x: 278, y: 66, label: 'NORDESTE', size: 6.5, amber: false },
    { id: 'CO', x: 162, y: 112, label: 'CENTRO-OESTE', size: 6, amber: true },
    { id: 'SE', x: 248, y: 144, label: 'SUDESTE', size: 8.5, amber: false },
    { id: 'S', x: 186, y: 184, label: 'SUL', size: 6.5, amber: false },
  ]

  const routes: [number, number][] = [
    [0, 2],
    [1, 3],
    [2, 3],
    [3, 4],
    [2, 4],
    [1, 2],
  ]

  return (
    <div className="relative rounded-2xl bg-[#0B132B] border border-[#0B132B]/12 p-5 sm:p-6 text-white shadow-[0_24px_60px_rgba(11,19,43,0.16)] overflow-hidden">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00B8E8]">
            MARKET TOPOLOGY // MODELO ILUSTRATIVO
          </div>
          <div className="text-[14px] font-semibold text-white mt-0.5">
            Redes Regionais, Fluxos Fiscais &amp; Dinâmica Competitiva
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mt-4">
        <div className="sm:col-span-7 relative rounded-xl bg-[#101B30]/75 border border-white/[0.07] p-2">
          <svg viewBox="0 0 360 220" className="w-full h-auto" role="img" aria-label="Rede ilustrativa de fluxos regionais de mercado">
            {/* Subtle radar rings */}
            <circle cx="205" cy="122" r="46" stroke="rgba(0,184,232,0.12)" fill="none" />
            <circle cx="205" cy="122" r="88" stroke="rgba(8,123,245,0.12)" fill="none" />

            {/* Flow arcs */}
            {routes.map(([a, b], idx) => {
              const p1 = hubs[a]
              const p2 = hubs[b]
              const mx = (p1.x + p2.x) / 2
              const my = (p1.y + p2.y) / 2 - 14
              return (
                <path
                  key={idx}
                  d={`M ${p1.x} ${p1.y} Q ${mx} ${my} ${p2.x} ${p2.y}`}
                  fill="none"
                  stroke={idx === 2 ? '#DFC90D' : '#087BF5'}
                  strokeOpacity={idx === 2 ? '0.8' : '0.55'}
                  strokeWidth={idx === 2 ? '2' : '1.4'}
                  className="animate-dash-flow"
                />
              )
            })}

            {/* Regional cluster nodes */}
            {hubs.map((h) => {
              const labelLeft = h.id === 'CO'
              const offset = h.size * 2.35 + 4
              return (
                <g key={h.id}>
                  <circle
                    cx={h.x}
                    cy={h.y}
                    r={h.size * 2.2}
                    fill={h.amber ? '#DFC90D' : '#00B8E8'}
                    fillOpacity="0.14"
                  />
                  <circle
                    cx={h.x}
                    cy={h.y}
                    r={h.size}
                    fill={h.amber ? '#DFC90D' : '#00B8E8'}
                  />
                  <text
                    x={labelLeft ? h.x - offset : h.x + offset}
                    y={h.y + 3}
                    textAnchor={labelLeft ? 'end' : 'start'}
                    fill="#D2DBE8"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {h.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="sm:col-span-5 space-y-2.5">
          {[
            { label: 'Fluxo Fiscal Integrado', bar: '82%', color: '#087BF5' },
            { label: 'Densidade Competitiva', bar: '69%', color: '#00B8E8' },
            { label: 'Expansão Regional', bar: '58%', color: '#DFC90D', highlight: true },
          ].map((m) => (
            <div
              key={m.label}
              className="p-3 rounded-xl bg-[#101B30]/80 border border-white/[0.07]"
            >
              <div className="flex items-center justify-between text-[11.5px]">
                <span className="text-[#D2DBE8] font-medium">{m.label}</span>
                <span className="font-mono text-[10px] text-[#AAB5C5]">ÍNDICE</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-[#0B132B] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: m.bar, backgroundColor: m.color }}
                />
              </div>
              {m.highlight && (
                <div className="mt-1.5 font-mono text-[9.5px] text-[#F2E43B]">
                  Cluster Centro-Oeste em aceleração
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* 04 — DEMAND INTELLIGENCE: Multi-Dimensional Heatmap & Predictive Forecast Cone */
export const DemandIntelligenceVisual: React.FC = () => {
  const heatRows = [
    [0.18, 0.25, 0.42, 0.55, 0.72, 0.88, 0.94],
    [0.22, 0.35, 0.5, 0.62, 0.78, 0.82, 0.75],
    [0.15, 0.28, 0.38, 0.52, 0.64, 0.71, 0.86],
    [0.12, 0.2, 0.32, 0.44, 0.58, 0.69, 0.78],
  ]

  return (
    <div className="relative rounded-2xl bg-[#0B132B] border border-[#0B132B]/12 p-5 sm:p-6 text-white shadow-[0_24px_60px_rgba(11,19,43,0.16)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00B8E8]">
            DEMAND FORECAST // MODELO ILUSTRATIVO
          </div>
          <div className="text-[14px] font-semibold text-white mt-0.5">
            Sinais de Demanda, Mapa de Calor &amp; Projeção Preditiva
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-md bg-[#DFC90D]/15 border border-[#DFC90D]/35 font-mono text-[9.5px] text-[#F2E43B]">
          INFLEXÃO PROJETADA
        </span>
      </div>

      {/* Heatmap Matrix */}
      <div className="mt-4">
        <div className="flex items-center justify-between font-mono text-[9.5px] text-[#AAB5C5] mb-2">
          <span>INTENSIDADE DE DEMANDA POR CICLO</span>
          <span>HISTÓRICO → PROJEÇÃO</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {heatRows.flatMap((row, rIdx) =>
            row.map((val, cIdx) => {
              const isPeak = rIdx === 0 && cIdx === 6
              return (
                <div
                  key={`${rIdx}-${cIdx}`}
                  className="h-6 rounded-md border border-white/[0.05] transition-transform duration-300 hover:scale-105"
                  style={{
                    backgroundColor: isPeak
                      ? 'rgba(230, 205, 15, 0.84)'
                      : `rgba(8, 123, 245, ${0.14 + val * 0.72})`,
                    boxShadow: isPeak ? '0 0 14px rgba(230,205,15,0.55)' : 'none',
                  }}
                />
              )
            }),
          )}
        </div>
      </div>

      {/* Forecast Confidence Cone */}
      <div className="mt-5 rounded-xl bg-[#101B30]/80 border border-white/[0.07] p-3">
        <svg viewBox="0 0 400 92" className="w-full h-auto" role="img" aria-label="Curva ilustrativa de previsão de demanda">
          <defs>
            <linearGradient id="forecastCone" x1="230" y1="0" x2="385" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00B8E8" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#087BF5" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          {/* Forecast boundary */}
          <line
            x1="235"
            y1="8"
            x2="235"
            y2="84"
            stroke="rgba(170,181,197,0.3)"
            strokeDasharray="3 4"
          />
          {/* Confidence interval cone */}
          <path
            d="M 235 46 L 385 16 L 385 62 Z"
            fill="url(#forecastCone)"
          />
          {/* Observed historical curve */}
          <path
            d="M 16 74 C 65 70, 95 62, 140 58 C 175 55, 205 51, 235 46"
            fill="none"
            stroke="#087BF5"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Projected demand curve */}
          <path
            d="M 235 46 C 280 39, 330 31, 385 26"
            fill="none"
            stroke="#00B8E8"
            strokeWidth="2.4"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />
          {/* Inflection opportunity node */}
          <circle cx="332" cy="32" r="9" fill="#DFC90D" fillOpacity="0.2" />
          <circle cx="332" cy="32" r="4" fill="#DFC90D" />

          <text x="20" y="20" fill="#AAB5C5" fontSize="9" fontFamily="JetBrains Mono, monospace">
            COMPORTAMENTO OBSERVADO
          </text>
          <text x="245" y="20" fill="#00B8E8" fontSize="9" fontFamily="JetBrains Mono, monospace">
            HORIZONTE PREDITIVO
          </text>
        </svg>
      </div>
    </div>
  )
}

/* 05 — FIELD INTELLIGENCE: Computer Vision Shelf Recognition -> Structured Data */
export const FieldIntelligenceVisual: React.FC = () => {
  return (
    <div className="relative rounded-2xl bg-[#0B132B] border border-[#0B132B]/12 p-5 sm:p-6 text-white shadow-[0_24px_60px_rgba(11,19,43,0.16)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00B8E8]">
            COMPUTER VISION ENGINE // MODELO ILUSTRATIVO
          </div>
          <div className="text-[14px] font-semibold text-white mt-0.5">
            Captura de Gôndola → Dados Estruturados em Tempo Real
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#00B8E8]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00B8E8] animate-pulse-soft" />
          CV ACTIVE
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-4 items-stretch">
        {/* Left: Optical Shelf Inspection Frame with Real Studio Shelf Photography + Live CV Overlays */}
        <div className="md:col-span-7 relative rounded-xl bg-[#070D1F] border border-white/[0.12] overflow-hidden min-h-[235px]">
          <img
            src="/images/cv-shelf.jpg"
            alt="Gôndola analisada por visão computacional da Strata Intelligence"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,13,31,0.35) 0%, rgba(7,13,31,0.12) 50%, rgba(7,13,31,0.72) 100%)',
            }}
          />

          {/* Animated horizontal CV laser scanline */}
          <div
            className="absolute inset-x-0 top-0 h-full pointer-events-none z-20"
            aria-hidden="true"
          >
            <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#00B8E8] to-transparent shadow-[0_0_16px_#00B8E8] animate-scan-beam" />
          </div>

          {/* Precision Computer Vision Bounding Boxes Mapped Over Photographic Gondola */}
          <div className="relative z-10 w-full h-full min-h-[235px]">
            {/* Detected SKU Box 1 */}
            <div className="absolute top-[19%] left-[21%] w-[26%] h-[23%] rounded border border-[#00B8E8] bg-[#00B8E8]/12 shadow-[0_0_12px_rgba(0,184,232,0.25)]">
              <span className="absolute -top-4 left-0 px-1.5 py-0.5 rounded bg-[#070D1F]/90 border border-[#00B8E8]/50 font-mono text-[8px] text-[#00B8E8] whitespace-nowrap">
                SKU-01 · 99.2%
              </span>
            </div>

            {/* Detected Mix / Share Box */}
            <div className="absolute top-[46%] left-[28%] w-[19%] h-[21%] rounded border border-[#087BF5] bg-[#087BF5]/15">
              <span className="absolute -top-4 left-0 px-1.5 py-0.5 rounded bg-[#070D1F]/90 border border-[#087BF5]/50 font-mono text-[8px] text-[#7CC4FF] whitespace-nowrap">
                FACING OK
              </span>
            </div>

            {/* Highlighted Sphere-Gold Rupture / Execution Opportunity Box */}
            <div className="absolute top-[45%] left-[52%] w-[18%] h-[22%] rounded border border-dashed border-[#DFC90D] bg-[#DFC90D]/16 shadow-[0_0_16px_rgba(230,205,15,0.3)]">
              <span className="absolute -top-4 left-0 px-1.5 py-0.5 rounded bg-[#070D1F]/92 border border-[#DFC90D]/60 font-mono text-[8px] text-[#F2E43B] whitespace-nowrap">
                ALERTA · MIX
              </span>
            </div>

            {/* Bottom HUD Telemetry Bar */}
            <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#070D1F]/85 backdrop-blur-md border border-white/[0.1] font-mono text-[8.5px] text-[#DCE6F5]">
              <span className="text-[#00B8E8]">RECONHECIMENTO DE GÔNDOLA</span>
              <span className="text-[#F2E43B]">OCR &amp; SHARE ESTRUTURADOS</span>
            </div>
          </div>
        </div>

        {/* Right: Structured Output Telemetry */}
        <div className="md:col-span-5 flex flex-col justify-between gap-2.5">
          {[
            {
              k: 'EXPOSIÇÃO & FACINGS',
              v: 'Identificação automática por SKU',
              status: 'ESTRUTURADO',
              amber: false,
            },
            {
              k: 'LEITURA DE PREÇOS (OCR)',
              v: 'Comparativo direto na etiqueta',
              status: 'CONFERIDO',
              amber: false,
            },
            {
              k: 'DISPONIBILIDADE',
              v: 'Ponto de ruptura sinalizado em campo',
              status: 'AÇÃO IMEDIATA',
              amber: true,
            },
          ].map((row) => (
            <div
              key={row.k}
              className={`p-3 rounded-xl border ${
                row.amber
                  ? 'bg-[#DFC90D]/10 border-[#DFC90D]/40'
                  : 'bg-[#101B30]/85 border-white/[0.08]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9.5px] tracking-[0.12em] text-[#AAB5C5]">
                  {row.k}
                </span>
                <span
                  className={`font-mono text-[9px] px-1.5 py-0.5 rounded ${
                    row.amber
                      ? 'bg-[#DFC90D]/20 text-[#F2E43B]'
                      : 'bg-[#087BF5]/20 text-[#00B8E8]'
                  }`}
                >
                  {row.status}
                </span>
              </div>
              <div className="mt-1 text-[12.5px] font-medium text-white">{row.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* 05 — GOVERNANÇA COMERCIAL: Data Governance, Sanitization & Commercial Intelligence */
export const GovernanceVisual: React.FC = () => {
  return (
    <div className="relative rounded-2xl bg-[#0B132B] border border-[#0B132B]/12 p-5 sm:p-6 text-white shadow-[0_24px_60px_rgba(11,19,43,0.16)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00B8E8]">
            DATA GOVERNANCE &amp; SDR // MODELO ILUSTRATIVO
          </div>
          <div className="text-[14px] font-semibold text-white mt-0.5">
            Saneamento Cadastral, Blindagem de Carteira &amp; Inteligência Comercial
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#087BF5]/15 border border-[#087BF5]/35 font-mono text-[9.5px] text-[#00B8E8]">
          CRM-AGNÓSTICO
        </span>
      </div>

      {/* 3-Stage Governance Pipeline */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          {
            step: '01 · SANEAMENTO',
            title: 'Base Padronizada',
            desc: 'Normalização, bloqueio de ambiguidades e deduplicação determinística.',
            status: 'VALIDADO',
            gold: false,
          },
          {
            step: '02 · REVISÃO',
            title: 'Fila Lado a Lado',
            desc: 'Conflitos de empresas e telefones compartilhados isolados para revisão.',
            status: 'GOVERNANÇA',
            gold: true,
          },
          {
            step: '03 · OPERAÇÃO SDR',
            title: 'Canal Oficial & CRM',
            desc: 'Qualificação inteligente, proteção de carteira e envio estruturado.',
            status: 'INTEGRADO',
            gold: false,
          },
        ].map((card) => (
          <div
            key={card.step}
            className={`p-3.5 rounded-xl border ${
              card.gold
                ? 'bg-[#DFC90D]/10 border-[#DFC90D]/40'
                : 'bg-[#101B30]/80 border-white/[0.08]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[9.5px] tracking-[0.12em] text-[#AAB5C5]">
                {card.step}
              </span>
              <span
                className={`font-mono text-[8.5px] px-1.5 py-0.5 rounded ${
                  card.gold
                    ? 'bg-[#DFC90D]/20 text-[#F2E43B]'
                    : 'bg-[#087BF5]/20 text-[#00B8E8]'
                }`}
              >
                {card.status}
              </span>
            </div>
            <div className="mt-2 text-[13px] font-semibold text-white">{card.title}</div>
            <p className="mt-1 text-[11.5px] leading-[1.5] text-[#AAB5C5]">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Side-by-side Conflict Resolution Preview */}
      <div className="mt-4 rounded-xl bg-[#101B30]/75 border border-white/[0.08] p-4">
        <div className="flex items-center justify-between font-mono text-[9.5px] text-[#AAB5C5] mb-3">
          <span>AUDITORIA DE CONFLITOS &amp; PROPRIEDADE</span>
          <span className="text-[#F2E43B]">SEM SOBRESCRITA AUTOMÁTICA</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-11 gap-2.5 items-center">
          <div className="sm:col-span-5 p-2.5 rounded-lg bg-[#0B132B] border border-white/[0.08]">
            <div className="font-mono text-[9px] text-[#00B8E8]">REGISTRO A · EMPRESA</div>
            <div className="text-[12px] font-medium text-white mt-0.5">
              Contato Corporativo Homologado
            </div>
          </div>
          <div className="sm:col-span-1 text-center font-mono text-[10px] font-bold text-[#F2E43B] animate-pulse-soft">
            VS
          </div>
          <div className="sm:col-span-5 p-2.5 rounded-lg bg-[#0B132B] border border-[#DFC90D]/35">
            <div className="font-mono text-[9px] text-[#F2E43B]">REGISTRO B · DUPLICIDADE</div>
            <div className="text-[12px] font-medium text-white mt-0.5">
              Mesmo Canal · Fila de Revisão
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
