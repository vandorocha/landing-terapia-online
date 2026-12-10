<div align="center">

# 🌿 Psicoterapia Clínica Online — Landing Page White-Label

**Landing page de alta conversão, design editorial contemporâneo e conformidade ética com o Conselho Federal de Psicologia (CFP).**

[![Live Demo](https://img.shields.io/badge/🌐_Acessar_Demo_ao_Vivo-16362A?style=for-the-badge)](https://landing-terapia-online.vandorocha.workers.dev)
[![Astro](https://img.shields.io/badge/Astro_5-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Cloudflare](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)

<br />

<img src="./docs/preview.png" alt="Preview da Landing Page de Psicoterapia Clínica Online" width="100%" />

</div>

---

## 🎯 Sobre o Projeto

Este projeto foi desenvolvido com foco duplo: entregar uma **experiência digital acolhedora, ética e de alta conversão** para profissionais da Psicologia Clínica e servir como uma **arquitetura *white-label* escalável**, permitindo clonar e personalizar toda a aplicação para novos clientes em poucos minutos.

Ao contrário de templates genéricos, cada elemento visual e interativo foi projetado respeitando as diretrizes da **Resolução CFP nº 10/2005 (Código de Ética Profissional do Psicólogo)** e a **Resolução CFP nº 11/2018 (Atendimento Online / e-Psi)** — substituindo gatilhos comerciais invasivos por credenciais verificáveis, transparência e acolhimento.

---

## ✨ Destaques Visuais & Interatividade

- **🎨 Estética Editorial Contemporânea:** Paleta equilibrada em *Alabastro Quente*, *Verde Floresta Profundo*, *Sálvia* e *Terracota Difuso*, combinada com superfícies *glassmorphism* e molduras orgânicas.
- **🧭 Barra de Navegação Flutuante (*Floating Pill Navbar*):** Navegação *sticky* translúcida com menu gaveta responsivo para dispositivos móveis.
- **🗂️ Bento Grid Interativo de Demandas:** O visitante seleciona o tema que deseja trabalhar (*Ansiedade & Pânico*, *Burnout & Trabalho*, *Relações & Conflitos*, *Autoestima* ou *Transições de Vida*), visualiza como a psicoterapia ajuda e gera automaticamente um link de WhatsApp com a mensagem contextualizada.
- **📅 Simulador de Preferência de Agenda:** Seleção interativa de dia útil e turno (*Manhã*, *Tarde*, *Noite*) que monta uma pré-mensagem de disponibilidade para agilizar o primeiro contato.
- **🎬 Modal Guiado "Como Funciona na Prática":** Fluxo interativo em 3 etapas com barra de progresso e suporte completo a navegação por teclado (`Esc`).
- **⚡ Zero-Framework Overhead:** Toda a interatividade é construída em TypeScript nativo leve, garantindo carregamento instantâneo e métricas máximas no Lighthouse / Core Web Vitals.

---

## 🛠️ Stack Tecnológica & Engenharia

| Camada | Tecnologia | Finalidade |
| :--- | :--- | :--- |
| **Framework** | [Astro](https://astro.build/) | Geração estática ultra-rápida (*Static Site Generation*) com zero JS desnecessário |
| **Estilização** | [Tailwind CSS v4](https://tailwindcss.com/) | Design tokens semânticos (`@theme`), responsividade fluida e utilitários modernos |
| **Linguagem** | [TypeScript](https://www.typescriptlang.org/) | Tipagem estrita da configuração centralizada (`siteConfig.ts`) e scripts de UI |
| **Ícones** | [Lucide Astro](https://lucide.dev/) | Iconografia vetorial leve e consistente |
| **SEO & Dados** | Schema.org (`JSON-LD`) | Dados estruturados (`Psychologist` / `MedicalTherapy`), Open Graph e URL canônica |
| **Analytics** | `dataLayer` + `gtag` | Rastreamento granular de cliques por origem (`data-cta-location`) pronto para GTM / Google Ads |
| **Infraestrutura** | [Cloudflare Workers Assets](https://workers.cloudflare.com/) | Deploy contínuo via GitHub com CDN global e HTTPS automático |

---

## 🧩 Arquitetura White-Label

Todo o conteúdo textual, credenciais, especialidades e links de conversão estão isolados em um único arquivo tipado (`src/data/siteConfig.ts`). Nenhum texto fica *hardcoded* nos componentes.

```text
landing-terapia-online/
├── docs/
│   └── preview.png                # Captura de tela exibida no README
├── public/
│   └── images/
│       ├── hero-psychologist.webp # Retrato principal otimizado
│       └── about-psychologist.webp# Retrato da seção Sobre Mim
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.astro       # Barra flutuante + menu mobile
│   │   │   └── Footer.astro       # Rodapé ético + aviso obrigatório CVV (188)
│   │   ├── sections/
│   │   │   ├── Hero.astro         # Hero assimétrico + modal interativo
│   │   │   ├── Specialties.astro  # Bento Grid interativo + simulador de agenda
│   │   │   ├── HowItWorks.astro   # Jornada em 3 etapas
│   │   │   ├── About.astro        # Biografia e credenciais clínicas
│   │   │   └── Faq.astro          # Acordeão nativo (<details>) acessível
│   │   └── ui/
│   │       └── FloatingWhatsApp.astro
│   ├── data/
│   │   └── siteConfig.ts          # 🎯 Fonte única de verdade (White-Label)
│   ├── layouts/
│   │   └── BaseLayout.astro       # SEO, Schema.org, Open Graph e rastreamento
│   ├── pages/
│   │   └── index.astro            # Composição da página
│   └── styles/
│       └── global.css             # Tokens de cor, tipografia e animações
├── wrangler.jsonc                 # Configuração de deploy Cloudflare
└── package.json
```

### Como adaptar para um novo cliente em 3 passos

1. **Dados e Textos:** Edite `src/data/siteConfig.ts` com o nome, CRP, abordagem, número de WhatsApp (`55 + DDD + Número`), especialidades e perguntas frequentes.
2. **Fotografias:** Substitua `hero-psychologist.webp` e `about-psychologist.webp` dentro de `public/images/`.
3. **Identificador de Deploy:** Atualize o campo `"name"` em `wrangler.jsonc` e configure a propriedade `site` em `astro.config.mjs` quando vincular o domínio próprio.

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) (v18 ou superior)
- `npm`

### Instalação e Desenvolvimento

```bash
# 1. Clone o repositório
git clone [https://github.com/vandorocha/landing-terapia-online.git](https://github.com/vandorocha/landing-terapia-online.git)

# 2. Acesse a pasta do projeto
cd landing-terapia-online

# 3. Instale as dependências
npm install

# 4. Inicie o servidor local de desenvolvimento
npm run dev
```

A aplicação ficará disponível em `http://localhost:4321`.

### Build de Produção

```bash
npm run build
```

---

## 📄 Licença & Uso

Projeto desenvolvido para fins de portfólio e demonstração de arquitetura *white-label* para profissionais da saúde. Os dados fictícios da profissional (*Dra. Helena Martins — CRP 06/148920*) são meramente ilustrativos.