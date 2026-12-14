export const siteConfig = {
  brand: "RG Assessoria & Consultoria Jurídica",
  shortBrand: "RG Advocacia",
  lawyerName: "Dra. Rita de Cássia Pereira Galvão",
  shortLawyerName: "Dra. Rita Galvão",
  oab: "OAB/MG 184.815",
  location: "Bairro Padre Eustáquio, Belo Horizonte – MG",
  cityState: "Belo Horizonte, MG",
  hours: "Segunda a sexta-feira, das 12h às 19h (mediante agendamento)",
  hoursShort: "Seg a Sex, 12h às 19h",
  phoneDisplay: "(31) 99412-3016",
  whatsappNumber: "5531994123016",
  email: "ritagalvao@gmail.com",
  // Quando receber a foto profissional da Dra. Rita, salve em public/images/dra-rita.jpg
  // e atualize este valor para "/images/dra-rita.jpg".
  portraitUrl: null as string | null,
  social: {
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
  seoKeywords:
    "Advogada em Belo Horizonte, Direito de Família BH, Advocacia Feminista MG, Direitos Humanos, Igualdade Racial, ECA, Dra. Rita Galvão, OAB/MG 184.815",
} as const;

export function getWhatsAppUrl(customMessage?: string) {
  const message =
    customMessage ??
    "Olá, Dra. Rita Galvão! Vim pelo site da RG Assessoria & Consultoria Jurídica e gostaria de agendar um atendimento.";
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const credentials = [
  {
    role: "Presidência",
    title: "Comissão Estadual da Verdade da Escravidão Negra no Brasil (CEVENB – OAB/MG)",
  },
  {
    role: "Comissões OAB/MG",
    title:
      "Membro das Comissões de Direito na Escola, Promoção da Igualdade Racial e Enfrentamento à Violência Doméstica",
  },
  {
    role: "Trajetória Pública",
    title: "Ex-Conselheira Tutelar de Belo Horizonte",
  },
] as const;

export const education = [
  { label: "Graduação", value: "Direito — Faculdade Promove" },
  { label: "Graduação", value: "Ciências Sociais" },
  {
    label: "Pós-graduações",
    value:
      "Advocacia Feminista e Direito da Mulher; Direitos Humanos da Criança e do Adolescente (ECA); Direito de Família; Docência Jurídica",
  },
] as const;

export const mediaHighlights = [
  {
    outlet: "TV Globo",
    category: "Entrevista na Televisão",
    title: "Análises jurídicas e direitos fundamentais em pauta",
    description:
      "Participações em telejornais e reportagens especiais traduzindo direitos do cidadão, enfrentamento ao racismo e proteção à mulher em linguagem clara.",
  },
  {
    outlet: "Rádio TMC",
    category: "Entrevista em Rádio",
    title: "Orientação jurídica acessível para o dia a dia",
    description:
      "Conversas ao vivo esclarecendo dúvidas sobre Direito de Família, direitos trabalhistas e cidadania sem juridiquês.",
  },
  {
    outlet: "Conferências da OAB",
    category: "Palestras e Painéis",
    title: "Igualdade racial, educação jurídica e defesa da mulher",
    description:
      "Atuação como palestrante e debatedora em eventos institucionais da OAB/MG, comissões temáticas e encontros jurídicos.",
  },
  {
    outlet: "Tribunal das Minúsculas Causas",
    category: "Quadro Educativo",
    title: "Educação em direitos com leveza e rigor técnico",
    description:
      "Participações em quadros educativos voltados a aproximar o Direito da realidade prática de famílias, estudantes e comunidades.",
  },
] as const;

export const faqItems = [
  {
    question: "Como funciona a primeira consulta com a Dra. Rita Galvão?",
    answer:
      "O atendimento pode ser realizado de forma presencial, em nosso escritório no bairro Padre Eustáquio em Belo Horizonte, ou on-line por videochamada para clientes de qualquer lugar do Brasil. Na consulta inicial, analisamos detalhadamente os fatos e documentos do seu caso para apresentar um diagnóstico jurídico claro, sem termos complicados, definindo as melhores estratégias e os próximos passos.",
  },
  {
    question: "Os atendimentos são apenas presenciais em Belo Horizonte?",
    answer:
      "Não. Graças ao processo judicial eletrônico, atendemos clientes em todo o estado de Minas Gerais e em outros estados do país. Todo o acompanhamento, envio de documentos e reuniões de alinhamento podem ser feitos de maneira digital, segura e ágil.",
  },
  {
    question: "Quais são os horários de atendimento do escritório?",
    answer:
      "Nosso atendimento ao público e as consultas agendadas ocorrem de segunda a sexta-feira, das 12h às 19h. Para garantir exclusividade e atenção total ao seu caso, os atendimentos são realizados mediante agendamento prévio pelo nosso WhatsApp.",
  },
  {
    question:
      "Sofri uma ofensa racista ou fui vítima de discriminação. O que devo fazer antes de procurar a advogada?",
    answer:
      "O primeiro passo é preservar todas as provas: salve prints de conversas (com data e hora), vídeos, áudios, e anote o nome e contato de testemunhas que presenciaram o fato. Registre um Boletim de Ocorrência imediatamente. Hoje, a injúria racial é equiparada ao crime de racismo, sendo inafiançável e imprescritível. Com essas provas em mãos, atuamos tanto na esfera criminal (como assistentes de acusação) quanto na esfera cível para buscar a devida reparação.",
  },
  {
    question:
      "Preciso de uma medida protetiva urgente ou quero entrar com pedido de divórcio e pensão. O processo demora?",
    answer:
      "Pedidos que envolvem urgência e risco — como Medidas Protetivas de Urgência na Lei Maria da Penha ou pedidos liminares de alimentos (pensão provisória) e guarda — são analisados com prioridade pela Justiça, muitas vezes em questão de horas ou poucos dias. Nosso foco é agir com rapidez na elaboração do pedido para garantir sua proteção e subsistência imediata.",
  },
  {
    question: "A consulta jurídica é cobrada?",
    answer:
      "Sim. Em respeito à Tabela de Honorários da OAB/MG e à valorização do trabalho técnico, a consulta inicial é remunerada, pois envolve o estudo individualizado do seu problema, análise documental e orientação jurídica especializada. Caso você decida contratar o escritório para ingressar com a ação ou defesa, o valor investido na consulta é abatido dos honorários finais.",
  },
  {
    question: "Como contratar a Dra. Rita para palestras, cursos ou capacitações?",
    answer:
      "Instituições de ensino, empresas, órgãos públicos e movimentos sociais podem solicitar propostas diretamente pelo canal de contato do site ou WhatsApp, informando a data, o local e o tema desejado (como Educação Antirracista, Lei 10.639/03, Direitos das Mulheres, ECA ou Prática Jurídica).",
  },
] as const;
