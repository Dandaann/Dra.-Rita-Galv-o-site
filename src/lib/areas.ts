export type Area = { slug: string; title: string; summary: string; intro: string; topics: { q: string; a: string }[] };

export const areas: Area[] = [
  {
    slug: "familia-e-sucessoes",
    title: "Família e Sucessões",
    summary: "Divórcio, guarda, pensão alimentícia, inventário e testamento.",
    intro: "Questões familiares pedem técnica e sensibilidade. O objetivo é resolver com o menor desgaste possível, priorizando acordos quando eles protegem você e seus filhos.",
    topics: [
      { q: "Divórcio consensual ou litigioso", a: "Quando há acordo e não há filhos menores, o divórcio pode ser feito em cartório, em poucos dias. Sem acordo, o processo segue na Justiça, com discussão sobre partilha, guarda e pensão." },
      { q: "Guarda e convivência", a: "A guarda compartilhada é a regra no Brasil. Ela divide decisões sobre a vida da criança, e não necessariamente o tempo de convivência, que é ajustado à rotina da família." },
      { q: "Pensão alimentícia", a: "O valor considera a necessidade de quem recebe e a possibilidade de quem paga. Pode ser revisado sempre que essa equação mudar." },
      { q: "Inventário e testamento", a: "O inventário transfere os bens de quem faleceu aos herdeiros e pode ser extrajudicial quando todos concordam. O testamento permite planejar essa divisão em vida, dentro dos limites da lei." },
    ],
  },
  {
    slug: "trabalhista",
    title: "Direito Trabalhista",
    summary: "Rescisões, horas extras, assédio, verbas não pagas e acordos.",
    intro: "Atuação na defesa de trabalhadores, com análise cuidadosa de documentos e prazos para garantir cada direito previsto em lei.",
    topics: [
      { q: "Rescisão e verbas rescisórias", a: "Saldo de salário, férias, 13º, aviso prévio e FGTS com multa variam conforme o tipo de desligamento. Vale conferir os cálculos antes de assinar." },
      { q: "Horas extras e jornada", a: "Horas além da jornada contratada devem ser pagas com acréscimo mínimo de 50%. Registros de ponto, mensagens e testemunhas ajudam a comprovar." },
      { q: "Assédio moral e sexual", a: "Condutas abusivas e repetidas no ambiente de trabalho podem gerar indenização e rescisão indireta do contrato." },
      { q: "Prazo para reclamar", a: "Em regra, o trabalhador tem até 2 anos após o fim do contrato para entrar com a ação, podendo cobrar os últimos 5 anos." },
    ],
  },
  {
    slug: "previdenciario",
    title: "Direito Previdenciário",
    summary: "Aposentadorias, auxílios, BPC/LOAS, pensão por morte e revisões.",
    intro: "Orientação para conquistar ou revisar benefícios do INSS, do planejamento da aposentadoria ao recurso de pedidos negados.",
    topics: [
      { q: "Planejamento de aposentadoria", a: "Analisando o histórico de contribuições, é possível identificar a regra mais vantajosa após a Reforma da Previdência e o melhor momento para pedir." },
      { q: "Auxílio por incapacidade", a: "Garantido a quem fica temporariamente impedido de trabalhar por doença ou acidente, mediante perícia do INSS." },
      { q: "BPC/LOAS", a: "Benefício de um salário mínimo para idosos a partir de 65 anos ou pessoas com deficiência em situação de baixa renda, mesmo sem contribuição." },
      { q: "Benefício negado ou revisão", a: "Pedidos negados podem ser contestados por recurso administrativo ou ação judicial. Benefícios já concedidos podem ter erros de cálculo corrigidos." },
    ],
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
