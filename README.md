<div align="center">

# 🌿 Psicoterapia Clínica Online — Landing Page White-Label

**Plataforma de alta conversão, design editorial contemporâneo e arquitetura escalável para profissionais de psicologia.**

<img src="./docs/preview.png" alt="Dra. Helena Martins - Psicoterapia Clínica Online Showcase" width="100%" />

<br />

[![Acessar Demo ao Vivo](https://img.shields.io/badge/🌐_Acessar_Demo_ao_Vivo-16362A?style=for-the-badge)](https://landing-terapia-online.vandorocha.workers.dev)
[![Astro](https://img.shields.io/badge/Astro_5-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Cloudflare](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)

</div>

---

## 🎯 Sobre o Projeto

Este projeto é uma **Landing Page e Plataforma de Captação** de alto padrão voltada para Psicologia Clínica Online. Construída com foco duplo: entregar uma experiência digital profundamente acolhedora e de alta conversão para o profissional de saúde, e fornecer uma **arquitetura *white-label* modular** que permite a desenvolvedores clonar e reconfigurar o site completo para novos clientes em minutos.

### ⚖️ Conformidade Ética (CFP)
Diferente de templates genéricos ou landing pages comerciais agressivas, este projeto foi desenvolvido em estrita conformidade com o **Código de Ética Profissional do Psicólogo (Resolução CFP nº 10/2005)** e as diretrizes do **e-Psi (Resolução CFP nº 11/2018)**:
- **Sem depoimentos ou avaliações de terceiros** (vedado pelo CFP).
- **Sem gatilhos artificiais de escassez comercial** (preservando o rigor profissional).
- **Destaque visível do CRP e e-Psi** com redirecionamento ético e informativo.

---

## 💎 Diferenciais do Produto & Interatividade

<table>
  <tr>
    <td width="50%">
      <strong>🧭 Floating Glassmorphism Navbar</strong><br />
      Menu flutuante translúcido com efeitos de desfoque de fundo (<code>backdrop-blur</code>), indicador pulsante de disponibilidade e menu drawer nativo otimizado para dispositivos móveis.
    </td>
    <td width="50%">
      <strong>🎬 Modal "Como Funciona na Prática"</strong><br />
      Fluxo interativo em 3 passos com barra de progresso visual, navegação simplificada por teclado (<code>Esc</code> / setas) e transição para o agendamento.
    </td>
  </tr>
  <tr>
    <td>
      <strong>🗂️ Bento Grid Interativo de Demandas</strong><br />
      O visitante seleciona sua necessidade (<em>Ansiedade, Burnout, Relações, Autoestima, Transições</em>), visualiza como a terapia ajuda e o CTA do WhatsApp é atualizado dinamicamente com mensagem contextualizada.
    </td>
    <td>
      <strong>📅 Simulador de Preferência de Agenda</strong><br />
      Widget interativo onde o usuário escolhe o dia da semana e turno de preferência para gerar uma pré-mensagem pronta para o primeiro contato.
    </td>
  </tr>
</table>

---

## 📐 Visão Geral da Interface

### Dobra Principal (Hero & Credenciais Clínicas)
<div align="center">
  <img src="docs/hero-detail.png" alt="Detalhe do Hero e Seção Superior" width="100%" />
</div>

<br />

<details>
  <summary><strong>📸 Clique aqui para ver a captura completa da página (Full Page Preview)</strong></summary>
  <br />
  <div align="center">
    <img src="docs/page-full-preview.png" alt="Visão Completa da Interface - Landing Page Psicoterapia" width="75%" />
  </div>
</details>

---

## 🛠️ Stack Tecnológica & Engenharia

| Tecnologia | Função no Projeto | Benefício Técnico |
| :--- | :--- | :--- |
| **Astro 5** | Geração estática (SSG) | HTML puro ultra-rápido, 100% no Lighthouse, zero JS desnecessário |
| **Tailwind CSS v4** | Estilização & Design System | Tokens semânticos, gradientes orgânicos e design adaptável |
| **TypeScript** | Lógica de UI & Configuração | Tipagem estrita de dados e interações sem dependência de frameworks pesados |
| **Lucide Astro** | Iconografia | Ícones vetoriais em linha super leves e acessíveis |
| **Schema.org (JSON-LD)** | SEO Estruturado | Metadados ricos específicos para saúde (`Psychologist` / `MedicalTherapy`) |
| **Cloudflare Workers Assets** | Hospedagem & CDN | Deploy instantâneo global, HTTPS nativo e tempo de resposta sub-100ms |

---

## 🧩 Arquitetura White-Label: Como Customizar em 3 Passos

Toda a regra de negócio, textos, links e credenciais estão centralizados no arquivo `src/data/siteConfig.ts` de forma tipada:

```text
src/
├── components/
│   ├── layout/       # Navbar flutuante, Footer ético e Aviso CVV 188
│   ├── sections/     # Hero com modal, Bento Grid interativo, Sobre Mim, FAQ
│   └── ui/           # Botão flutuante do WhatsApp
├── data/
│   └── siteConfig.ts # 🎯 ÚNICA FONTE DE VERDADE (Textos, CRP, Contato, Horários)
├── layouts/
│   └── BaseLayout.astro # SEO, JSON-LD Schema, Open Graph e Analytics
```

### Passo 1: Atualizar os Dados do Profissional
Abra `src/data/siteConfig.ts` e substitua as informações:
```typescript
export const siteConfig = {
  professional: {
    name: 'Dra. Helena Martins',
    role: 'Psicóloga Clínica',
    crp: 'CRP 06/148920',
    approach: 'Terapia Cognitivo-Comportamental (TCC)',
    academicHighlight: 'Especialista em TCC • Pós-graduação USP',
    serviceHours: 'Seg a Sex • 08h às 20h',
  },
  contact: {
    whatsappNumber: '5511999999999', // Somente números
    email: 'contato@drahelenamartins.com.br',
  }
}
```

### Passo 2: Substituir as Imagens
Substitua os retratos em `public/images/`:
- `hero-psychologist.webp` (imagem do topo)
- `about-psychologist.webp` (seção Sobre Mim)

### Passo 3: Deploy na Cloudflare
Altere o campo `"name"` no `wrangler.jsonc` e faça o `git push`. O build é automático.

---

## 🚀 Execução Local

```bash
# Instalar dependências
npm install

# Rodar servidor local
npm run dev

# Gerar build de produção
npm run build
```

---

## 📄 Licença & Propósito

Projeto desenvolvido como portfólio de desenvolvimento frontend de alto padrão. Os dados clínicos apresentados são fictícios e destinados estritamente a demonstração de produto digital.