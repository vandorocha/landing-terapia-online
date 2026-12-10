export interface SpecialtyItem {
  id: string;
  title: string;
  shortTag: string;
  description: string;
  howTherapyHelps: string;
  sessionInfo: string;
  whatsappTopic: string;
  icon: 'brain' | 'flame' | 'heart' | 'compass' | 'sparkles';
}

export const siteConfig = {
  professional: {
    name: 'Dra. Helena Martins',
    role: 'Psicóloga Clínica',
    crp: 'CRP 06/148920',
    ePsiStatus: 'Cadastro e-Psi Ativo • CFP',
    approach: 'Terapia Cognitivo-Comportamental (TCC)',
    academicHighlight: 'Especialista em TCC • Pós-graduação USP',
    serviceHours: 'Seg a Sex • 08h às 20h (Horário de Brasília)',
    platformNote: 'Sessões via Google Meet • Criptografia ponta a ponta',
    heroImage: '/images/hero-psychologist.webp',
    aboutImage: '/images/about-psychologist.webp',
  },
  contact: {
    whatsappNumber: '5511999999999', // DDI + DDD + Número (somente dígitos)
    defaultMessage:
      'Olá, Dra. Helena! Vim pelo seu site e gostaria de saber mais sobre como funciona o agendamento da terapia online.',
    email: 'contato@drahelenamartins.com.br',
    instagram: '@drahelenamartins.psi',
  },
  seo: {
    title: 'Dra. Helena Martins | Psicóloga Clínica Online — CRP 06/148920',
    description:
      'Psicoterapia individual online baseada em evidências (TCC). Um espaço acolhedor, ético e sigiloso para cuidar da ansiedade, burnout e autoconhecimento.',
  },
  navigation: [
    { label: 'Início', href: '#inicio' },
    { label: 'Demandas', href: '#especialidades' },
    { label: 'Como Funciona', href: '#como-funciona' },
    { label: 'Sobre Mim', href: '#sobre' },
    { label: 'Dúvidas', href: '#faq' },
  ],
  hero: {
    badge: 'Atendimento Online • Brasil e Exterior',
    headline: 'Sua mente merece um espaço de escuta.',
    subheadline:
      'Psicoterapia clínica individual baseada em evidências. Um acompanhamento acolhedor, sigiloso e 100% online para ansiedade, burnout e autoconhecimento no seu próprio ritmo.',
    primaryCta: 'Iniciar Atendimento via WhatsApp',
    secondaryCta: 'Ver Como Funciona (1 min)',
    trustItems: [
      'Sigilo profissional garantido pelo Código de Ética',
      'Atendimento regulamentado pelo Conselho Federal de Psicologia',
    ],
  },
  howItWorksModal: {
    title: 'Como funciona na prática',
    subtitle: 'Um processo simples, transparente e sem pressa para você começar.',
    steps: [
      {
        step: '01',
        title: 'Primeiro contato sem compromisso',
        description:
          'Você envia uma mensagem pelo WhatsApp informando sua preferência de turno. Respondemos em horário comercial para alinhar horários e valores.',
        detail: 'Sem formulários longos ou burocracia.',
      },
      {
        step: '02',
        title: 'Sessão inicial de acolhimento',
        description:
          'Nosso primeiro encontro por videochamada (50 min) serve para nos conhecermos, compreender o que você está vivendo e esclarecer dúvidas sobre o processo.',
        detail: 'Ambiente privativo via Google Meet com áudio e vídeo criptografados.',
      },
      {
        step: '03',
        title: 'Plano terapêutico no seu ritmo',
        description:
          'A partir das suas demandas, construímos juntos estratégias práticas e reflexivas baseadas na Terapia Cognitivo-Comportamental.',
        detail: 'Acompanhamento semanal com reavaliações contínuas.',
      },
    ],
  },
  specialtiesSection: {
    eyebrow: 'Bento Interativo • Áreas de Atuação',
    title: 'O que você deseja cuidar hoje?',
    subtitle:
      'Selecione um tema abaixo para entender como a psicoterapia pode ajudar e iniciar uma conversa já direcionada ao seu momento.',
    items: [
      {
        id: 'ansiedade',
        title: 'Ansiedade & Pânico',
        shortTag: 'Ansiedade & Pânico',
        description:
          'Compreensão dos gatilhos físicos e emocionais da ansiedade, crises de pânico e preocupação constante.',
        howTherapyHelps:
          'Trabalhamos a identificação de pensamentos automáticos catastróficos, técnicas de regulação emocional e construção gradual de segurança interna.',
        sessionInfo: 'Sessões individuais de 50 min • Frequência semanal',
        whatsappTopic: 'Ansiedade e Pânico',
        icon: 'brain',
      },
      {
        id: 'burnout',
        title: 'Burnout & Trabalho',
        shortTag: 'Burnout & Trabalho',
        description:
          'Esgotamento físico e mental, sobrecarga profissional, perfeccionismo e dificuldade de desconectar.',
        howTherapyHelps:
          'Reorganizamos limites saudáveis entre vida pessoal e carreira, reduzindo a autocrítica excessiva e resgatando energia emocional.',
        sessionInfo: 'Sessões individuais de 50 min • Horários flexíveis',
        whatsappTopic: 'Burnout e Estresse no Trabalho',
        icon: 'flame',
      },
      {
        id: 'relacoes',
        title: 'Relações & Conflitos',
        shortTag: 'Relações & Conflitos',
        description:
          'Dificuldades de comunicação, dependência emocional, estabelecimento de limites e padrões repetitivos nos vínculos.',
        howTherapyHelps:
          'Desenvolvemos habilidades de comunicação assertiva, clareza sobre necessidades afetivas e autonomia nas escolhas relacionais.',
        sessionInfo: 'Sessões individuais de 50 min • Sigilo absoluto',
        whatsappTopic: 'Relações e Conflitos Afetivos',
        icon: 'heart',
      },
      {
        id: 'autoestima',
        title: 'Autoestima & Autoconhecimento',
        shortTag: 'Autoestima',
        description:
          'Insegurança persistente, síndrome do impostor, sensação de insuficiência e busca por direção pessoal.',
        howTherapyHelps:
          'Investigamos crenças centrais construídas ao longo da história de vida para fortalecer a autoconfiança e a coerência com seus valores.',
        sessionInfo: 'Sessões individuais de 50 min • Abordagem TCC',
        whatsappTopic: 'Autoestima e Autoconhecimento',
        icon: 'sparkles',
      },
      {
        id: 'transicoes',
        title: 'Transições de Vida & Luto',
        shortTag: 'Transições de Vida',
        description:
          'Mudanças de país, carreira, separações, perdas significativas e períodos de adaptação emocional.',
        howTherapyHelps:
          'Oferecemos suporte estruturado para atravessar incertezas, elaborar perdas e construir novos sentidos em cada fase.',
        sessionInfo: 'Sessões individuais de 50 min • Brasil e Exterior',
        whatsappTopic: 'Transições de Vida',
        icon: 'compass',
      },
    ] satisfies SpecialtyItem[],
  },
  scheduleWidget: {
    title: 'Simule sua preferência de horário',
    subtitle: 'Escolha um dia e turno para gerar uma mensagem pronta no WhatsApp:',
    days: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'],
    shifts: [
      { id: 'manha', label: 'Manhã (08h–12h)' },
      { id: 'tarde', label: 'Tarde (13h–17h)' },
      { id: 'noite', label: 'Noite (18h–20h)' },
    ],
    ctaLabel: 'Consultar disponibilidade neste horário',
    disclaimer: 'A confirmação final do horário é feita diretamente na conversa.',
  },
  howItWorks: {
    eyebrow: 'Jornada Acolhedora',
    title: 'Simples, seguro e adaptado à sua rotina',
    subtitle:
      'A terapia online oferece a mesma eficácia clínica do consultório presencial, com privacidade e economia de deslocamento.',
    steps: [
      {
        number: '01',
        title: 'Contato inicial pelo WhatsApp',
        description:
          'Você envia uma mensagem simples. Conversamos brevemente sobre sua disponibilidade e tiramos dúvidas iniciais sobre valores e funcionamento.',
      },
      {
        number: '02',
        title: 'Sessão de acolhimento',
        description:
          'No primeiro encontro por vídeo, conhecemos sua história, o momento atual e alinhamos os objetivos do acompanhamento terapêutico.',
      },
      {
        number: '03',
        title: 'Encontros semanais sigilosos',
        description:
          'Sessões de 50 minutos via Google Meet em ambiente criptografado, onde você pode falar livremente no conforto do seu espaço.',
      },
    ],
  },
  about: {
    eyebrow: 'Sobre Mim',
    title: 'Escuta ética, acolhedora e fundamentada na ciência',
    paragraphs: [
      'Sou Helena Martins, psicóloga clínica (CRP 06/148920) com especialização em Terapia Cognitivo-Comportamental (TCC). Acredito que o espaço terapêutico deve ser um lugar seguro, livre de julgamentos, onde você possa compreender suas emoções com clareza.',
      'Ao longo da minha trajetória clínica, acompanhei adultos no Brasil e brasileiros residentes no exterior em processos de manejo da ansiedade, prevenção ao esgotamento profissional e fortalecimento da autoestima.',
      'Meu compromisso é unir rigor técnico e calor humano, respeitando o tempo e a singularidade de cada história.',
    ],
    credentials: [
      'Graduação em Psicologia • CRP 06/148920',
      'Especialização em Terapia Cognitivo-Comportamental (TCC)',
      'Cadastro ativo no e-Psi (Conselho Federal de Psicologia)',
    ],
  },
  faq: {
    eyebrow: 'Dúvidas Frequentes',
    title: 'Perguntas comuns antes de começar',
    subtitle: 'Informações transparentes para ajudar você a dar o primeiro passo com tranquilidade.',
    items: [
      {
        question: 'A terapia online tem a mesma eficácia que a presencial?',
        answer:
          'Sim. Estudos científicos na área da Psicologia e a regulamentação do Conselho Federal de Psicologia (Resolução CFP nº 11/2018) comprovam que a psicoterapia online possui eficácia equivalente ao atendimento presencial, desde que realizada em ambiente privativo e com conexão estável.',
      },
      {
        question: 'Como funciona o sigilo nas sessões por videochamada?',
        answer:
          'Todas as sessões seguem rigorosamente o Código de Ética Profissional do Psicólogo. Utilizamos plataformas com criptografia de ponta a ponta (como o Google Meet) e nenhuma sessão é gravada. Recomenda-se apenas que você esteja em um local reservado e utilize fones de ouvido.',
      },
      {
        question: 'Qual é a duração e a frequência das sessões?',
        answer:
          'Cada sessão tem duração de 50 minutos e, na maioria dos casos, ocorre semanalmente em dia e horário fixos acordados na primeira conversa.',
      },
      {
        question: 'Você atende por convênio médico ou emite recibo para reembolso?',
        answer:
          'Os atendimentos são realizados na modalidade particular. Emito recibo ou nota fiscal conforme exigido pelos planos de saúde para que você possa solicitar o reembolso diretamente junto ao seu convênio, caso seu plano ofereça essa cobertura.',
      },
      {
        question: 'O que preciso preparar para a primeira sessão?',
        answer:
          'Apenas um celular, tablet ou computador com câmera e microfone funcionando, fones de ouvido, conexão estável com a internet e um espaço tranquilo onde você se sinta à vontade para conversar sem interrupções.',
      },
    ],
  },
  footer: {
    disclaimer:
      'Atendimento psicológico online regulamentado pelo Conselho Federal de Psicologia (CFP). As informações desta página têm caráter estritamente informativo e não substituem uma avaliação psicológica individual.',
    emergencyNotice:
      'Atenção: Este site não oferece atendimento imediato para situações de crise aguda ou emergência psiquiátrica. Se você estiver em sofrimento intenso ou risco, procure o pronto-socorro mais próximo ou entre em contato com o CVV.',
  },
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || siteConfig.contact.defaultMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${message}`;
}