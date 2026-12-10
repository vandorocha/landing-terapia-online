export interface NavItem {
  label: string;
  href: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: 'message-circle' | 'calendar-check' | 'video';
}

export interface SpecialtyItem {
  title: string;
  description: string;
  icon: 'heart-handshake' | 'brain' | 'sparkles' | 'compass' | 'users' | 'shield-check';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteConfig {
  professional: {
    name: string;
    shortName: string;
    role: string;
    crp: string;
    approach: string;
    bio: string[];
    credentials: string[];
    heroImage: string;
    aboutImage: string;
  };
  contact: {
    whatsappNumber: string;
    whatsappMessage: string;
    email: string;
    instagram?: string;
  };
  seo: {
    title: string;
    description: string;
    siteUrl: string;
  };
  navigation: NavItem[];
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    ctaText: string;
    helperText: string;
    highlights: string[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: StepItem[];
  };
  specialties: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: SpecialtyItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  footer: {
    disclaimer: string;
    emergencyNotice: string;
  };
}

export const siteConfig: SiteConfig = {
  professional: {
    name: 'Dra. Helena Martins',
    shortName: 'Helena Martins',
    role: 'Psicóloga Clínica',
    crp: 'CRP 06/148920',
    approach: 'Terapia Cognitivo-Comportamental (TCC)',
    bio: [
      'Sou psicóloga clínica graduada pela Universidade de São Paulo (USP) e especialista em Terapia Cognitivo-Comportamental. Ao longo dos últimos 8 anos, dedico minha prática ao acolhimento de adultos que buscam compreender suas emoções e construir relações mais saudáveis.',
      'No atendimento online, mantenho exatamente o mesmo rigor ético, sigilo profissional e profundidade clínica do consultório presencial, oferecendo um espaço seguro e livre de julgamentos onde quer que você esteja.'
    ],
    credentials: [
      'Graduação em Psicologia — USP',
      'Especialização em Terapia Cognitivo-Comportamental',
      'Cadastro ativo no e-Psi (Conselho Federal de Psicologia)',
      'Atendimento ético e sigiloso conforme o Código de Ética Profissional'
    ],
    heroImage: '/images/hero-psychologist.webp',
    aboutImage: '/images/about-psychologist.webp'
  },
  contact: {
    whatsappNumber: '5511999999999',
    whatsappMessage: 'Olá, Dra. Helena! Gostaria de saber mais informações sobre o agendamento de terapia online.',
    email: 'contato@helenamartinspsi.com.br',
    instagram: '@helenamartins.psi'
  },
  seo: {
    title: 'Dra. Helena Martins | Psicóloga Clínica — Terapia Online',
    description: 'Atendimento psicológico online individual com acolhimento, ética e sigilo profissional. Agende sua primeira conversa pelo WhatsApp.',
    siteUrl: 'https://terapia-online-conceito.pages.dev'
  },
  navigation: [
    { label: 'Início', href: '#inicio' },
    { label: 'Como Funciona', href: '#como-funciona' },
    { label: 'Especialidades', href: '#especialidades' },
    { label: 'Sobre Mim', href: '#sobre' },
    { label: 'Dúvidas', href: '#duvidas' }
  ],
  hero: {
    badge: 'Atendimento Psicológico Online • Brasil e Exterior',
    headline: 'Cuidado emocional, acolhimento e equilíbrio sem sair de casa.',
    subheadline:
      'Psicoterapia individual por videochamada com escuta qualificada, sigilo absoluto e embasamento científico para ajudar você a atravessar momentos difíceis no seu ritmo.',
    ctaText: 'Agendar conversa pelo WhatsApp',
    helperText: 'Resposta em horário comercial • CRP 06/148920',
    highlights: [
      'Sessões 100% online e sigilosas',
      'Flexibilidade de horários',
      'Plataforma de vídeo criptografada',
      'Atendimento para brasileiros no exterior'
    ]
  },
  howItWorks: {
    eyebrow: 'Passo a Passo',
    title: 'Como funciona o atendimento online',
    subtitle:
      'Um processo simples, transparente e pensado para que você se sinta confortável desde o primeiro contato.',
    steps: [
      {
        number: '01',
        title: 'Primeiro contato via WhatsApp',
        description:
          'Você envia uma mensagem diretamente pelo botão desta página. Conversamos brevemente para tirar dúvidas iniciais e alinhar expectativas.',
        icon: 'message-circle'
      },
      {
        number: '02',
        title: 'Escolha do melhor horário',
        description:
          'Definimos juntos o dia e o horário da semana mais adequados à sua rotina, garantindo continuidade e previsibilidade ao processo.',
        icon: 'calendar-check'
      },
      {
        number: '03',
        title: 'Sessão por videochamada',
        description:
          'No horário combinado, você recebe um link exclusivo. As sessões duram 50 minutos e exigem apenas um local privativo e internet estável.',
        icon: 'video'
      }
    ]
  },
  specialties: {
    eyebrow: 'Áreas de Acompanhamento',
    title: 'Para quem é a terapia online?',
    subtitle:
      'A psicoterapia é um espaço de construção contínua. Veja algumas das principais demandas acolhidas no consultório:',
    items: [
      {
        title: 'Ansiedade e Estresse',
        description:
          'Manejo de preocupação excessiva, sobrecarga mental, crises de angústia e sintomas físicos ligados à tensão cotidiana.',
        icon: 'brain'
      },
      {
        title: 'Esgotamento e Burnout',
        description:
          'Reconstrução de limites saudáveis entre vida pessoal e trabalho, fadiga emocional e perda de motivação.',
        icon: 'sparkles'
      },
      {
        title: 'Autoconhecimento e Autoestima',
        description:
          'Compreensão de padrões repetitivos, fortalecimento da autoconfiança e tomada de decisões mais alinhadas aos seus valores.',
        icon: 'compass'
      },
      {
        title: 'Conflitos nos Relacionamentos',
        description:
          'Desenvolvimento de comunicação assertiva, inteligência emocional e limites em relações afetivas, familiares ou profissionais.',
        icon: 'heart-handshake'
      },
      {
        title: 'Transições de Vida e Luto',
        description:
          'Suporte acolhedor durante mudanças de carreira, separações, mudança de país ou elaboração de perdas significativas.',
        icon: 'users'
      },
      {
        title: 'Regulação Emocional',
        description:
          'Ferramentas práticas para lidar com tristeza persistente, insegurança e oscilações de humor no dia a dia.',
        icon: 'shield-check'
      }
    ]
  },
  faq: {
    eyebrow: 'Dúvidas Frequentes',
    title: 'Perguntas comuns antes de começar',
    subtitle:
      'Esclareça os principais pontos sobre a modalidade online, privacidade e funcionamento das sessões.',
    items: [
      {
        question: 'A terapia online tem a mesma eficácia que a presencial?',
        answer:
          'Sim. Estudos científicos na área da psicologia demonstram que a psicoterapia online possui eficácia equivalente ao atendimento presencial, sendo regulamentada pelo Conselho Federal de Psicologia (Resolução CFP nº 11/2018).'
      },
      {
        question: 'Como é garantido o sigilo durante a videochamada?',
        answer:
          'As sessões são realizadas por plataformas com criptografia de ponta a ponta, nunca são gravadas e seguem rigorosamente o Código de Ética Profissional do Psicólogo. Recomendo apenas que você utilize fones de ouvido em um ambiente reservado.'
      },
      {
        question: 'Qual é a duração e a frequência das sessões?',
        answer:
          'Cada sessão individual tem duração de 50 minutos e ocorre, via de regra, uma vez por semana. A frequência pode ser ajustada conforme a evolução clínica e necessidade de cada paciente.'
      },
      {
        question: 'Você atende por convênio ou emite recibo para reembolso?',
        answer:
          'Os atendimentos são particulares, o que garante maior autonomia e flexibilidade no acompanhamento. Emito nota fiscal / recibo válido para que você possa solicitar reembolso junto ao seu plano de saúde, conforme a cobertura do seu contrato.'
      },
      {
        question: 'Como funcionam os valores e formas de pagamento?',
        answer:
          'Por determinação do Código de Ética do CFP, os valores das sessões não são divulgados publicamente em redes ou sites. Você pode solicitar essa informação diretamente pelo WhatsApp sem compromisso.'
      }
    ]
  },
  footer: {
    disclaimer:
      'Atendimento psicológico regulamentado pelo Conselho Federal de Psicologia (CFP). Este site possui caráter exclusivamente informativo e demonstrativo.',
    emergencyNotice:
      'Atenção: Este serviço não oferece atendimento de urgência ou emergência. Em caso de crise aguda ou risco de vida, ligue gratuitamente para o CVV (188) ou procure o pronto-socorro mais próximo.'
  }
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || siteConfig.contact.whatsappMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${message}`;
}