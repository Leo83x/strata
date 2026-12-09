/**
 * Configuração institucional e pontos de integração futura da Strata Intelligence.
 *
 * NOTA: Nenhum telefone, e-mail, endereço físico ou endpoint externo foi inventado.
 * Preencha os campos abaixo quando os canais oficiais e a API de leads estiverem ativos.
 */
export interface ContactSubmissionPayload {
  nome: string
  empresa: string
  email: string
  telefone: string
  mensagem: string
  submittedAt: string
}

export const SITE_CONFIG = {
  brand: {
    name: 'STRATA',
    subname: 'INTELLIGENCE',
    fullName: 'STRATA INTELLIGENCE',
    taglinePrimary: 'SEE BEYOND DATA.',
    taglineSecondary: 'LEAD WITH INTELLIGENCE.',
  },
  navigation: [
    { label: 'Plataforma', href: '#plataforma' },
    { label: 'Soluções', href: '#solucoes' },
    { label: 'Tecnologia', href: '#tecnologia' },
    { label: 'Empresa', href: '#empresa' },
    { label: 'Contato', href: '#contato' },
  ],
  /**
   * Integração futura do formulário de contato comercial:
   * Defina VITE_CONTACT_ENDPOINT no ambiente (.env) com a URL HTTPS do backend/CRM
   * que receberá um POST JSON com ContactSubmissionPayload.
   * Enquanto vazio, o formulário opera em modo de demonstração com validação completa
   * e feedback claro ao usuário.
   */
  contactIntegration: {
    endpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ?? '',
    officialChannelsReady: false,
  },
} as const
