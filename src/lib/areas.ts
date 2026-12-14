export type AreaIconName = "scale" | "shield" | "users" | "heart" | "briefcase" | "book";

export type Area = {
  slug: string;
  title: string;
  icon: AreaIconName;
  summary: string;
  intro: string;
  highlights: string[];
  topics: { q: string; a: string }[];
};

export const areas: Area[] = [
  {
    slug: "familia-e-sucessoes",
    title: "Direito de Família e Sucessões",
    icon: "scale",
    summary:
      "Divórcio, pensão alimentícia, guarda, regulamentação de convivência, inventário e partilha de bens.",
    intro:
      "Questões familiares exigem firmeza técnica, escuta atenta e sensibilidade. Nosso foco é conduzir cada caso com clareza e segurança, buscando acordos sustentáveis sempre que possível e agindo com agilidade quando há urgência.",
    highlights: ["Divórcio consensual e litigioso", "Guarda e pensão alimentícia", "Inventário e partilha"],
    topics: [
      {
        q: "Divórcio consensual ou litigioso",
        a: "Quando há consenso e não há filhos menores ou incapazes, o divórcio pode ser realizado diretamente em cartório com rapidez. Quando não há acordo ou existem questões sobre filhos e patrimônio, atuamos judicialmente na defesa dos seus direitos.",
      },
      {
        q: "Pensão alimentícia e alimentos provisórios",
        a: "O valor considera o equilíbrio entre a necessidade de quem recebe e a possibilidade de quem paga. Em situações de urgência, pedimos alimentos provisórios liminares para garantir a subsistência imediata.",
      },
      {
        q: "Guarda e regulamentação de convivência",
        a: "A definição da guarda e da rotina de convivência prioriza o melhor interesse da criança e do adolescente, com regras claras para evitar desgastes futuros.",
      },
      {
        q: "Inventário e partilha de bens",
        a: "Acompanhamento completo em inventários extrajudiciais (em cartório) ou judiciais, garantindo regularização patrimonial e respeito à ordem sucessória prevista em lei.",
      },
    ],
  },
  {
    slug: "direito-da-mulher",
    title: "Direito da Mulher e Enfrentamento à Violência",
    icon: "shield",
    summary:
      "Medidas protetivas de urgência (Lei Maria da Penha), assistência à acusação e defesa integral dos direitos da mulher.",
    intro:
      "Atuação firme, acolhedora e comprometida com a proteção real de mulheres em situação de violência doméstica, patrimonial, psicológica ou institucional, unindo rigor jurídico e perspectiva de gênero.",
    highlights: ["Medidas Protetivas (Lei Maria da Penha)", "Assistência à acusação", "Proteção patrimonial e familiar"],
    topics: [
      {
        q: "Medidas Protetivas de Urgência",
        a: "Pedidos elaborados com prioridade máxima para garantir afastamento do agressor, proibição de contato e proteção da mulher e de seus dependentes, analisados com urgência pelo Judiciário.",
      },
      {
        q: "Assistência à acusação",
        a: "Acompanhamento técnico ao lado da vítima em inquéritos policiais e processos criminais, zelando pela produção de provas, respeito à sua dignidade e responsabilização do agressor.",
      },
      {
        q: "Violência patrimonial e psicológica",
        a: "A Lei Maria da Penha também protege contra controle financeiro, destruição de bens, ameaças, humilhações e perseguição. Orientamos sobre provas e medidas cabíveis nas esferas cível e criminal.",
      },
      {
        q: "Defesa integral de direitos",
        a: "Integração entre proteção criminal, divórcio, guarda, pensão e eventual indenização para que você não precise enfrentar várias frentes sem orientação estratégica.",
      },
    ],
  },
  {
    slug: "direitos-humanos-e-igualdade-racial",
    title: "Direitos Humanos e Igualdade Racial",
    icon: "users",
    summary:
      "Combate ao racismo e à injúria racial, defesa em casos de discriminação e consultoria em bancas de heteroidentificação.",
    intro:
      "Experiência jurídica e institucional consolidada na defesa da dignidade, no enfrentamento ao racismo estrutural e na garantia efetiva das políticas de ações afirmativas.",
    highlights: ["Combate ao racismo e injúria racial", "Reparação cível e criminal", "Bancas de heteroidentificação"],
    topics: [
      {
        q: "Racismo e injúria racial (esferas criminal e cível)",
        a: "A injúria racial é equiparada ao crime de racismo — inafiançável e imprescritível. Atuamos desde a preservação de provas e assistência à acusação até o pedido de indenização por danos morais.",
      },
      {
        q: "Defesa em casos de discriminação",
        a: "Representação de vítimas de discriminação racial, de gênero ou religiosa em ambientes de trabalho, estabelecimentos comerciais, escolas e instituições públicas.",
      },
      {
        q: "Consultoria e recursos em bancas de heteroidentificação",
        a: "Assessoria técnica para candidatos em concursos públicos e vestibulares com reservas de vagas, elaboração de recursos administrativos e medidas judiciais quando há indeferimento indevido.",
      },
      {
        q: "O que fazer imediatamente ao sofrer uma ofensa racista",
        a: "Preserve todas as provas (prints com data e hora, vídeos, áudios), anote testemunhas e registre Boletim de Ocorrência quanto antes para fortalecer a atuação jurídica.",
      },
    ],
  },
  {
    slug: "crianca-e-adolescente-eca",
    title: "Direito da Criança e do Adolescente (ECA)",
    icon: "heart",
    summary:
      "Defesa e garantia de direitos fundamentais, atuação administrativa e judicial com base no Estatuto da Criança e do Adolescente.",
    intro:
      "Unindo a vivência prática como ex-Conselheira Tutelar de Belo Horizonte à especialização em Direitos Humanos da Criança e do Adolescente, oferecemos atuação técnica e protetiva em todas as instâncias.",
    highlights: ["Garantia de direitos fundamentais", "Atuação administrativa e judicial", "Proteção escolar e familiar"],
    topics: [
      {
        q: "Proteção integral e direitos fundamentais",
        a: "Atuação voltada a assegurar acesso à educação, saúde, convivência familiar segura e proteção contra negligência, discriminação ou violência.",
      },
      {
        q: "Atuação administrativa junto a redes de proteção",
        a: "Acompanhamento em procedimentos junto a Conselhos Tutelares, escolas, secretarias municipais e Ministério Público com conhecimento prático do funcionamento da rede.",
      },
      {
        q: "Demandas judiciais da Infância e Juventude",
        a: "Representação em processos de guarda, tutela, regulamentação de convivência, medidas de proteção e garantia de vagas ou atendimento especializado.",
      },
    ],
  },
  {
    slug: "civel-consumidor-e-criminal",
    title: "Direito Cível, Consumidor e Criminal",
    icon: "briefcase",
    summary:
      "Indenizações, responsabilidade civil, contratos, defesa do consumidor e acompanhamento criminal.",
    intro:
      "Assessoria consultiva e atuação contenciosa para resolver conflitos patrimoniais, contratuais, relações de consumo e demandas criminais com transparência sobre riscos, prazos e caminhos.",
    highlights: ["Indenizações e responsabilidade civil", "Contratos e defesa do consumidor", "Acompanhamento criminal"],
    topics: [
      {
        q: "Indenizações e responsabilidade civil",
        a: "Ações de reparação por danos morais e materiais decorrentes de falhas graves, ofensas à honra, ilícitos civis ou descumprimentos contratuais.",
      },
      {
        q: "Análise e elaboração de contratos",
        a: "Revisão preventiva e redação de contratos particulares e de prestação de serviços para evitar cláusulas abusivas e prejuízos futuros.",
      },
      {
        q: "Defesa do consumidor",
        a: "Atuação contra cobranças indevidas, negativação irregular, falhas em serviços bancários, planos de saúde, telecomunicações e compras on-line.",
      },
      {
        q: "Acompanhamento criminal",
        a: "Atuação técnica em delegacias, audiências, assistência à acusação e defesa criminal com sigilo e respeito às garantias constitucionais.",
      },
    ],
  },
  {
    slug: "palestras-e-educacao-juridica",
    title: "Palestras, Treinamentos e Educação Jurídica",
    icon: "book",
    summary:
      "Capacitações para escolas, órgãos públicos, secretarias municipais e empresas em direitos humanos e cidadania.",
    intro:
      "Como advogada, professora e palestrante, a Dra. Rita Galvão leva conhecimento jurídico transformador para instituições de ensino, empresas, órgãos públicos e movimentos sociais.",
    highlights: ["Educação Antirracista e Lei 10.639/03", "Direitos das Mulheres e ECA", "Capacitação corporativa e pública"],
    topics: [
      {
        q: "Educação Antirracista e Lei 10.639/03",
        a: "Formações para equipes pedagógicas, gestores escolares e secretarias sobre implementação prática da Lei 10.639/03 e enfrentamento ao racismo no ambiente educacional.",
      },
      {
        q: "Direitos das Mulheres e ambientes seguros",
        a: "Palestras e treinamentos para empresas e órgãos públicos sobre prevenção ao assédio, violência de gênero e canais adequados de acolhimento.",
      },
      {
        q: "ECA e Prática Jurídica",
        a: "Cursos, oficinas e rodas de conversa voltados à rede de proteção, conselhos, estudantes de Direito e profissionais que lidam com crianças e adolescentes.",
      },
      {
        q: "Como solicitar uma proposta",
        a: "Envie a data prevista, cidade ou formato (presencial ou on-line), perfil do público e tema desejado pelo formulário de contato ou WhatsApp para receber uma proposta sob medida.",
      },
    ],
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
