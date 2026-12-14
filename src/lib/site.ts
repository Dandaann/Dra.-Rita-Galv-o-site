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
    instagram: "https://www.instagram.com/ritagalvao_advogada/",
    youtube: "https://www.youtube.com/watch?v=FReeuIuHoko",
    linktree: "https://linktr.ee/Ritagalvao_advogada",
    confraria: "https://www.cjnegras.com/",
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

export type MediaHighlight = {
  outlet: string;
  category: string;
  title: string;
  description: string;
  url: string;
  ctaLabel: string;
  kind: "tv" | "video" | "community" | "mic";
};

export const mediaHighlights: MediaHighlight[] = [
  {
    outlet: "TV Globo · Globoplay",
    category: "Televisão",
    title: "CJNEGRAS no Rolê nas Gerais",
    description:
      "Participação no programa Rolê nas Gerais (TV Globo Minas / Globoplay), destacando a atuação da Confraria das Juristas Negras e a promoção da equidade racial.",
    url: "https://globoplay.globo.com/v/12592781/",
    ctaLabel: "Assistir no Globoplay",
    kind: "tv",
  },
  {
    outlet: "YouTube · Episódio 05",
    category: "Entrevista",
    title: "Racismo estrutural e o empreendedorismo das mulheres negras",
    description:
      "Análise jurídica e social conduzida pela Dra. Rita Galvão sobre direitos, barreiras estruturais e autonomia econômica de mulheres negras.",
    url: "https://www.youtube.com/watch?v=FReeuIuHoko",
    ctaLabel: "Assistir no YouTube",
    kind: "video",
  },
  {
    outlet: "Conexão Caixa · YouTube",
    category: "Painel",
    title: "Juristas Negras no Direito",
    description:
      "Debate sobre representatividade, acesso à Justiça e o papel transformador das juristas negras na advocacia contemporânea.",
    url: "https://www.youtube.com/watch?v=y8dgTBLm4Co",
    ctaLabel: "Assistir no YouTube",
    kind: "video",
  },
  {
    outlet: "Direito Autônomo · YouTube",
    category: "Entrevista",
    title: "Direito Autônomo — Episódio 6",
    description:
      "Conversa direta sobre prática jurídica, cidadania e tradução de direitos para o cotidiano sem juridiquês.",
    url: "https://youtu.be/Ri-s0g2MLHk",
    ctaLabel: "Assistir no YouTube",
    kind: "video",
  },
  {
    outlet: "Confraria das Juristas Negras",
    category: "Institucional",
    title: "Atuação coletiva em equidade racial e Direitos Humanos",
    description:
      "Presença ativa na CJNEGRAS e em conferências da OAB, fortalecendo educação jurídica antirracista e defesa da mulher.",
    url: "https://www.cjnegras.com/",
    ctaLabel: "Conhecer a CJNEGRAS",
    kind: "community",
  },
  {
    outlet: "Rádio TMC, OAB e Educação Jurídica",
    category: "Imprensa & Eventos",
    title: "Entrevistas, conferências e Tribunal das Minúsculas Causas",
    description:
      "Participações na Rádio TMC, palestras em eventos da OAB/MG e quadros educativos aproximando o Direito da população.",
    url: "https://www.instagram.com/ritagalvao_advogada/",
    ctaLabel: "Acompanhar no Instagram",
    kind: "mic",
  },
];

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
