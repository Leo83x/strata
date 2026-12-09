# STRATA INTELLIGENCE — Landing Page Institucional

Experiência digital institucional desenvolvida para a **STRATA INTELLIGENCE** (`SEE BEYOND DATA. LEAD WITH INTELLIGENCE.`).

## Stack

- **React 19 + TypeScript** (strict mode)
- **Vite 6**
- **Tailwind CSS v4**
- **Canvas 2D 3D Perspective Engine** (Hero interativo sem dependências pesadas de WebGL)
- **Lucide React** (ícones minimalistas)

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Arquitetura de Componentes

- `src/components/Navbar.tsx` — Menu minimalista sticky, rastreamento de seção ativa, menu mobile e CTA persistente mobile.
- `src/components/HeroSection.tsx` & `src/components/HeroCanvas.tsx` — Primeira dobra em Obsidian Navy com visualização espacial 3D multicamadas interativa.
- `src/components/ConnectionsSection.tsx` — Convergência interativa entre `INTERNAL DATA`, `MARKET DATA` e `FIELD DATA` no núcleo `STRATA INTELLIGENCE`.
- `src/components/SolutionsSection.tsx` & `src/components/SolutionVisuals.tsx` — Cinco frentes com composições visuais próprias (`Product`, `Pricing`, `Market`, `Demand`, `Field`).
- `src/components/ArtificialIntelligenceSection.tsx` — Arquitetura transversal de IA (dados dispersos → motor Strata AI → informação estruturada) cobrindo 7 capacidades.
- `src/components/MarketVisionSection.tsx` — Workspace conceitual interativo com identificação explícita de demonstração ilustrativa.
- `src/components/AudienceSection.tsx` — Públicos atendidos (de médias empresas a grandes indústrias).
- `src/components/DifferentiatorsSection.tsx` — Composição orbital com os 4 pilares convergindo ao símbolo da Strata.
- `src/components/ContactSection.tsx` — Seção final de conversão com formulário comercial validado.
- `src/components/Footer.tsx` — Rodapé minimalista com assinatura institucional e aviso de privacidade.

## Integrações Futuras Documentadas

1. **Formulário de contato comercial (`src/config/site.ts` / `ContactSection.tsx`)**:
   - Configure a variável de ambiente `VITE_CONTACT_ENDPOINT` (veja `.env.example`) com a URL HTTPS da API/CRM oficial.
   - O payload enviado via `POST` JSON segue a interface `ContactSubmissionPayload` (`nome`, `empresa`, `email`, `telefone`, `mensagem`, `submittedAt`).
   - Enquanto `VITE_CONTACT_ENDPOINT` não estiver definida, o formulário executa validação completa no cliente e exibe feedback transparente sem depender de serviços externos.
2. **Canais oficiais e Política de Privacidade (`src/components/Footer.tsx`)**:
   - Nenhum telefone, e-mail, endereço físico, CNPJ ou resultado de cliente foi inventado. Os espaços estão prontos para inserção dos dados oficiais quando disponibilizados.
