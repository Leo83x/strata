import React, { useState } from 'react'
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import { SITE_CONFIG, type ContactSubmissionPayload } from '../config/site'
import { Reveal } from './Reveal'
import { StrataSymbol } from './StrataLogo'

interface FormState {
  nome: string
  empresa: string
  email: string
  telefone: string
  mensagem: string
  website: string // honeypot field for basic anti-spam
}

const INITIAL_FORM: FormState = {
  nome: '',
  empresa: '',
  email: '',
  telefone: '',
  mensagem: '',
  website: '',
}

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [error, setError] = useState<string>('')
  const [submitting, setSubmitting] = useState(false)
  const [submittedMode, setSubmittedMode] = useState<'none' | 'api' | 'preview'>('none')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Honeypot silent ignore
    if (form.website.trim() !== '') return

    if (!form.nome.trim() || !form.empresa.trim() || !form.email.trim()) {
      setError('Por favor, preencha nome, empresa e e-mail corporativo para continuar.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email.trim())) {
      setError('Informe um endereço de e-mail corporativo válido.')
      return
    }

    const payload: ContactSubmissionPayload = {
      nome: form.nome.trim(),
      empresa: form.empresa.trim(),
      email: form.email.trim(),
      telefone: form.telefone.trim(),
      mensagem: form.mensagem.trim(),
      submittedAt: new Date().toISOString(),
    }

    const endpoint = SITE_CONFIG.contactIntegration.endpoint.trim()

    if (!endpoint) {
      // Interface preparada para integração futura de backend/CRM sem depender de serviço inexistente
      setSubmitting(true)
      window.setTimeout(() => {
        setSubmitting(false)
        setSubmittedMode('preview')
        setForm(INITIAL_FORM)
      }, 450)
      return
    }

    try {
      setSubmitting(true)
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) {
        throw new Error('Falha no envio da solicitação.')
      }
      setSubmittedMode('api')
      setForm(INITIAL_FORM)
    } catch {
      setError(
        'Não foi possível concluir o envio neste momento. Tente novamente em instantes.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="contato"
      className="relative py-24 lg:py-36 bg-[#070E20] text-white overflow-hidden border-t border-white/[0.08]"
    >
      {/* Dramatic dark Strata light horizon */}
      <div
        className="absolute inset-x-0 top-0 h-px strata-hairline pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[1080px] h-[540px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(8, 123, 245, 0.22) 0%, rgba(0, 184, 232, 0.08) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      {/* Subtle geometric Strata watermark */}
      <div
        className="absolute -left-24 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none"
        aria-hidden="true"
      >
        <StrataSymbol className="w-[460px] h-[460px]" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-3.5 px-4 py-2 rounded-full bg-[#101B30] border border-white/10 mb-7">
                <StrataSymbol className="h-7 w-auto" />
                <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#00B8E8]">
                  Contato Comercial
                </span>
              </div>

              <h2 className="font-display font-extrabold text-[clamp(2.15rem,4.4vw,3.6rem)] leading-[1.04] text-white">
                Seu mercado muda o tempo todo.
                <br />
                <span className="bg-gradient-to-r from-[#087BF5] via-[#00B8E8] to-white bg-clip-text text-transparent">
                  Sua inteligência precisa evoluir no mesmo ritmo.
                </span>
              </h2>

              <p className="mt-6 text-[16.5px] leading-[1.74] text-[#AAB5C5] max-w-[540px]">
                Descubra como a Strata Intelligence pode ampliar sua visão de mercado, revelar
                oportunidades e transformar seus dados em vantagem competitiva.
              </p>

              {/* Modern Topographic Horizon Visual */}
              <div className="mt-8 relative rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0B132B] max-w-[540px] aspect-[16/9] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
                <img
                  src="/images/horizon-waves.jpg"
                  alt="Ondas topográficas de inteligência de mercado com pontos estratégicos dourados"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(7,14,32,0.05) 0%, rgba(7,14,32,0.2) 60%, rgba(7,14,32,0.88) 100%)',
                  }}
                />
                <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#DCE6F5]">
                  <span>DYNAMIC MARKET TOPOGRAPHY</span>
                  <span className="text-[#F2E43B]">SEE BEYOND DATA</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.09] max-w-[540px] space-y-3.5">
                <div className="flex items-start gap-3.5">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#DFC90D] shrink-0" />
                  <p className="text-[14px] leading-[1.62] text-[#C8D4E3]">
                    Conversa consultiva com foco nos desafios de dados, mercado, precificação,
                    portfólio ou execução da sua operação.
                  </p>
                </div>
                <div className="flex items-start gap-3.5">
                  <ShieldCheck className="w-4 h-4 text-[#00B8E8] mt-0.5 shrink-0" />
                  <p className="text-[13.5px] leading-[1.6] text-[#AAB5C5]">
                    Ambiente institucional preparado para integração segura com os canais oficiais
                    de atendimento da Strata Intelligence.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Executive Contact Form */}
          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <div className="rounded-3xl bg-[#0B132B]/92 border border-white/[0.12] p-7 sm:p-9 lg:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl">
                <div className="mb-7">
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#00B8E8]">
                    INICIE A CONVERSA
                  </div>
                  <h3 className="mt-1.5 font-display font-bold text-[22px] text-white">
                    Vamos conversar sobre inteligência.
                  </h3>
                </div>

                {submittedMode !== 'none' ? (
                  <div
                    role="status"
                    className="rounded-2xl bg-[#101B30] border border-[#00B8E8]/40 p-6 space-y-3"
                  >
                    <div className="flex items-center gap-3 text-[#00B8E8]">
                      <CheckCircle2 className="w-6 h-6 shrink-0" />
                      <span className="font-display font-bold text-[17px] text-white">
                        {submittedMode === 'api'
                          ? 'Mensagem enviada com sucesso.'
                          : 'Solicitação validada com sucesso.'}
                      </span>
                    </div>
                    <p className="text-[14px] leading-[1.65] text-[#C8D4E3]">
                      {submittedMode === 'api'
                        ? 'Recebemos seus dados. Nossa equipe de especialistas retornará o contato em breve.'
                        : 'Os dados foram validados corretamente na interface. Para recebimento automático em produção, conecte a variável de ambiente VITE_CONTACT_ENDPOINT ao canal oficial da Strata Intelligence.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedMode('none')}
                      className="mt-2 inline-flex items-center gap-2 text-[13px] font-semibold text-[#00B8E8] hover:text-white transition-colors cursor-pointer"
                    >
                      Enviar nova mensagem
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {/* Honeypot field hidden from human users */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="nome"
                          className="block text-[12.5px] font-medium text-[#C8D4E3] mb-1.5"
                        >
                          Nome *
                        </label>
                        <input
                          id="nome"
                          name="nome"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Seu nome completo"
                          value={form.nome}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#101B30] border border-white/[0.12] focus:border-[#00B8E8] text-[14.5px] text-white placeholder:text-[#AAB5C5]/45 transition-colors outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="empresa"
                          className="block text-[12.5px] font-medium text-[#C8D4E3] mb-1.5"
                        >
                          Empresa *
                        </label>
                        <input
                          id="empresa"
                          name="empresa"
                          type="text"
                          required
                          autoComplete="organization"
                          placeholder="Nome da empresa"
                          value={form.empresa}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#101B30] border border-white/[0.12] focus:border-[#00B8E8] text-[14.5px] text-white placeholder:text-[#AAB5C5]/45 transition-colors outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-[12.5px] font-medium text-[#C8D4E3] mb-1.5"
                        >
                          E-mail corporativo *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="voce@empresa.com.br"
                          value={form.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#101B30] border border-white/[0.12] focus:border-[#00B8E8] text-[14.5px] text-white placeholder:text-[#AAB5C5]/45 transition-colors outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="telefone"
                          className="block text-[12.5px] font-medium text-[#C8D4E3] mb-1.5"
                        >
                          Telefone
                        </label>
                        <input
                          id="telefone"
                          name="telefone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="(DDD) + número"
                          value={form.telefone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-[#101B30] border border-white/[0.12] focus:border-[#00B8E8] text-[14.5px] text-white placeholder:text-[#AAB5C5]/45 transition-colors outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="mensagem"
                        className="block text-[12.5px] font-medium text-[#C8D4E3] mb-1.5"
                      >
                        Mensagem
                      </label>
                      <textarea
                        id="mensagem"
                        name="mensagem"
                        rows={4}
                        placeholder="Conte brevemente sobre seus desafios de dados, mercado ou inteligência comercial."
                        value={form.mensagem}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#101B30] border border-white/[0.12] focus:border-[#00B8E8] text-[14.5px] text-white placeholder:text-[#AAB5C5]/45 transition-colors outline-none resize-y"
                      />
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-xl bg-[#DFC90D]/12 border border-[#DFC90D]/40 text-[13px] text-[#F2E43B]"
                      >
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl text-[14.5px] font-semibold text-white bg-gradient-to-r from-[#087BF5] to-[#0666CC] hover:from-[#1A88FF] hover:to-[#00AAE0] disabled:opacity-60 shadow-[0_12px_36px_rgba(8,123,245,0.34)] transition-all duration-300 border border-white/15 cursor-pointer"
                    >
                      <span>
                        {submitting ? 'Enviando...' : 'Vamos conversar sobre inteligência.'}
                      </span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
