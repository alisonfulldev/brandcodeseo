// Páginas de vendas de criação de site por nicho (/site-para-...).
// Usadas no tráfego pago e indexadas no Google. Oferta única: R$ 397 + plano
// opcional de R$ 29/mês para quem não tem hospedagem e manutenção.

export const SITE_NICHO_PRECO = "397";
export const SITE_NICHO_MENSAL = "29";

export interface SiteNicho {
  slug: string;
  nome: string; // usado em textos curtos: "psicólogos"
  local: string; // com possessivo: "o seu consultório", "a sua clínica"
  meta: { title: string; description: string; keywords: string[] };
  badge: string;
  titulo: string;
  destaque: string; // trecho do título pintado de azul
  subtitulo: string;
  waMsg: string;
  dores: string[];
  recursos: { titulo: string; desc: string }[];
  etica: { titulo: string; texto: string; itens: string[] };
  faqs: { question: string; answer: string }[];
  ctaFinal: { titulo: string; texto: string };
}

const faqsComuns = (local: string): { question: string; answer: string }[] => [
  {
    question: "Quanto custa e o que está incluso?",
    answer: `O site custa R$ ${SITE_NICHO_PRECO}, em pagamento único. Inclui design feito para ${local}, até 6 seções, botão de WhatsApp, mapa, adaptação para celular, SEO básico para o Google e 2 rodadas de ajustes. Se você não tem hospedagem, oferecemos o plano de hospedagem e manutenção por R$ ${SITE_NICHO_MENSAL}/mês.`,
  },
  {
    question: "Em quanto tempo o site fica pronto?",
    answer:
      "Em até 7 dias úteis depois que você nos envia as informações (textos, fotos e dados de contato). Se você não tiver os textos prontos, ajudamos a montar com base em uma conversa rápida.",
  },
  {
    question: "Preciso pagar a mensalidade de R$ 29?",
    answer: `Só se você não tiver hospedagem. O plano de R$ ${SITE_NICHO_MENSAL}/mês mantém o site no ar com cadeado de segurança (SSL), atualizações técnicas e suporte pelo WhatsApp. Se você já tem hospedagem, publicamos o site nela e não há mensalidade.`,
  },
  {
    question: "E o domínio (www.seunome.com.br)?",
    answer:
      "O domínio é registrado no seu nome, no Registro.br, e fica sendo seu. A taxa anual do domínio é paga direto ao Registro.br. Nós ajudamos em todo o processo de registro e configuração.",
  },
];

export const SITES_NICHO: Record<string, SiteNicho> = {
  "site-para-psicologos": {
    slug: "site-para-psicologos",
    nome: "psicólogos",
    local: "o seu consultório",
    meta: {
      title: "Site para Psicólogos e Psicólogas por R$ 397",
      description:
        "Site profissional para psicólogos e psicólogas: atendimento presencial e online, botão de WhatsApp, adaptado ao celular e de acordo com o Código de Ética. R$ 397, pronto em até 7 dias úteis.",
      keywords: [
        "site para psicólogos",
        "site para psicóloga",
        "criação de site para psicólogo",
        "site para consultório de psicologia",
        "site para terapeuta",
        "site psicologia online",
      ],
    },
    badge: "Site para psicólogos e psicólogas",
    titulo: "Seu consultório de psicologia com um site que transmite confiança",
    destaque: "transmite confiança",
    subtitulo:
      "Um site acolhedor e profissional para quem procura terapia encontrar você no Google, conhecer sua abordagem e agendar pelo WhatsApp. Pronto em até 7 dias úteis.",
    waMsg: "Olá! Vim pela página de site para psicólogos e quero saber mais sobre o site de R$ 397.",
    dores: [
      "Quem procura terapia pesquisa no Google antes de chamar, e não encontra você.",
      "Seu Instagram não explica sua abordagem, seus horários e como funciona o atendimento online.",
      "Você responde as mesmas perguntas no WhatsApp todos os dias: valor, convênio, online ou presencial.",
      "Depende só de indicação e a agenda oscila de um mês para o outro.",
    ],
    recursos: [
      { titulo: "Sua abordagem explicada", desc: "Seção sobre você, sua formação, sua linha teórica e o público que atende (adultos, casais, crianças, adolescentes)." },
      { titulo: "Atendimento online e presencial", desc: "Explica como funcionam as sessões online e mostra o endereço do consultório com mapa." },
      { titulo: "Agendamento pelo WhatsApp", desc: "Botão de WhatsApp em todas as seções, com mensagem pronta para o primeiro contato." },
      { titulo: "Perguntas frequentes", desc: "Responde antes do contato as dúvidas sobre duração da sessão, frequência e primeira consulta." },
      { titulo: "Aparece no Google", desc: "SEO básico configurado para buscas como “psicóloga em [sua cidade]” e “terapia online”." },
      { titulo: "Perfeito no celular", desc: "A maioria das pessoas procura terapia pelo celular. O site abre rápido e é fácil de ler em qualquer tela." },
    ],
    etica: {
      titulo: "Feito dentro do Código de Ética do Psicólogo",
      texto:
        "A publicidade em psicologia tem regras próprias. Montamos o site com linguagem informativa e acolhedora, sem nada que possa comprometer seu registro.",
      itens: [
        "Seu nome e número do CRP em destaque",
        "Sem promessas de cura ou de resultado",
        "Sem sensacionalismo nem comparação com colegas",
        "Linguagem informativa, ética e acolhedora",
      ],
    },
    faqs: [
      ...faqsComuns("o seu consultório"),
      {
        question: "O site segue as regras do Conselho Federal de Psicologia?",
        answer:
          "Sim. Montamos o site seguindo as orientações de publicidade do Código de Ética do Psicólogo: CRP visível, sem promessa de resultado e sem sensacionalismo. Você revisa e aprova todo o conteúdo antes de o site ir ao ar.",
      },
      {
        question: "Serve para quem atende só online?",
        answer:
          "Sim. Para quem atende só online, o site destaca como funcionam as sessões, a plataforma usada e o agendamento pelo WhatsApp, sem precisar de endereço físico.",
      },
    ],
    ctaFinal: {
      titulo: "Seu próximo paciente está procurando você no Google",
      texto: "Fale com a gente pelo WhatsApp e tenha seu site pronto em até 7 dias úteis.",
    },
  },

  "site-para-advogados": {
    slug: "site-para-advogados",
    nome: "advogados",
    local: "o seu escritório",
    meta: {
      title: "Site para Advogados e Escritórios de Advocacia por R$ 397",
      description:
        "Site profissional para advogados e escritórios de advocacia, sóbrio e de acordo com o Provimento 205/2021 da OAB. Áreas de atuação, WhatsApp e Google. R$ 397, pronto em até 7 dias úteis.",
      keywords: [
        "site para advogados",
        "site para advogado",
        "criação de site para advogados",
        "site para escritório de advocacia",
        "site jurídico",
        "site advocacia OAB",
      ],
    },
    badge: "Site para advogados e escritórios",
    titulo: "Um site à altura da seriedade do seu escritório",
    destaque: "seriedade do seu escritório",
    subtitulo:
      "Site sóbrio e profissional que apresenta suas áreas de atuação, gera autoridade e facilita o contato pelo WhatsApp, dentro das regras de publicidade da OAB. Pronto em até 7 dias úteis.",
    waMsg: "Olá! Vim pela página de site para advogados e quero saber mais sobre o site de R$ 397.",
    dores: [
      "Quem precisa de um advogado pesquisa no Google, e encontra o escritório concorrente.",
      "Um cartão de visita ou perfil no Instagram não transmite a credibilidade que o cliente espera.",
      "Você tem receio de divulgar o escritório e ferir as regras de publicidade da OAB.",
      "Clientes chegam sem entender em que áreas você atua e o contato não avança.",
    ],
    recursos: [
      { titulo: "Áreas de atuação", desc: "Uma seção clara para cada área: trabalhista, família, previdenciário, cível, empresarial e outras." },
      { titulo: "Sobre o escritório", desc: "Apresenta você ou a equipe, formação, número da OAB e a forma de trabalho do escritório." },
      { titulo: "Contato pelo WhatsApp", desc: "Botão de WhatsApp em todas as seções e mapa do escritório para quem prefere atendimento presencial." },
      { titulo: "Conteúdo informativo", desc: "Perguntas frequentes e textos explicativos que geram autoridade sem caracterizar captação de clientela." },
      { titulo: "Aparece no Google", desc: "SEO básico configurado para buscas como “advogado trabalhista em [sua cidade]”." },
      { titulo: "Design sóbrio e responsivo", desc: "Visual elegante, que transmite seriedade e funciona perfeitamente no celular." },
    ],
    etica: {
      titulo: "De acordo com o Provimento 205/2021 da OAB",
      texto:
        "A OAB permite o marketing jurídico informativo, com limites claros. Montamos o site respeitando essas regras para você divulgar seu trabalho com tranquilidade.",
      itens: [
        "Nome e número de inscrição na OAB visíveis",
        "Sem promessa de resultado nem garantia de êxito",
        "Sem divulgação de valores de honorários",
        "Tom sóbrio e informativo, sem mercantilização",
      ],
    },
    faqs: [
      ...faqsComuns("o seu escritório"),
      {
        question: "O site está de acordo com as regras da OAB?",
        answer:
          "Sim. Montamos o site seguindo o Provimento 205/2021 da OAB, que regula a publicidade na advocacia: conteúdo informativo, sem promessa de resultado, sem divulgação de honorários e sem captação indevida. Você revisa e aprova todo o conteúdo antes da publicação.",
      },
      {
        question: "Serve para advogado autônomo ou só para escritório?",
        answer:
          "Para os dois. O site pode apresentar um advogado autônomo, uma sociedade de advogados ou um escritório com várias áreas e profissionais.",
      },
    ],
    ctaFinal: {
      titulo: "Seja encontrado por quem precisa do seu trabalho",
      texto: "Fale com a gente pelo WhatsApp e tenha o site do seu escritório pronto em até 7 dias úteis.",
    },
  },

  "site-para-clinicas": {
    slug: "site-para-clinicas",
    nome: "clínicas",
    local: "a sua clínica",
    meta: {
      title: "Site para Clínicas e Consultórios por R$ 397",
      description:
        "Site profissional para clínicas médicas, odontológicas, de estética e fisioterapia: especialidades, equipe, agendamento pelo WhatsApp e Google. R$ 397, pronto em até 7 dias úteis.",
      keywords: [
        "site para clínicas",
        "site para clínica médica",
        "criação de site para clínica",
        "site para clínica odontológica",
        "site para clínica de estética",
        "site para consultório",
      ],
    },
    badge: "Site para clínicas e consultórios",
    titulo: "Sua clínica com um site que leva o paciente direto ao WhatsApp",
    destaque: "direto ao WhatsApp",
    subtitulo:
      "Site profissional que apresenta suas especialidades e sua equipe e leva o paciente direto para o agendamento no WhatsApp. Para clínicas médicas, odontológicas, de estética, fisioterapia e mais. Pronto em até 7 dias úteis.",
    waMsg: "Olá! Vim pela página de site para clínicas e quero saber mais sobre o site de R$ 397.",
    dores: [
      "O paciente pesquisa “clínica perto de mim” no Google e quem aparece é o concorrente.",
      "Sua recepção perde tempo explicando especialidades, convênios e endereço pelo telefone.",
      "O Instagram mostra fotos, mas não passa a segurança de que o paciente precisa para agendar.",
      "Você investe em anúncios, mas manda o paciente para um perfil que não converte.",
    ],
    recursos: [
      { titulo: "Especialidades e serviços", desc: "Cada especialidade ou procedimento explicado de forma clara, para o paciente saber que veio ao lugar certo." },
      { titulo: "Equipe e estrutura", desc: "Apresenta os profissionais com seus registros e mostra a estrutura da clínica com fotos." },
      { titulo: "Agendamento pelo WhatsApp", desc: "Botão de WhatsApp em todas as seções, com mensagem pronta para agilizar o atendimento da recepção." },
      { titulo: "Convênios, endereço e horários", desc: "Convênios aceitos, horários de funcionamento e mapa com a localização da clínica." },
      { titulo: "Aparece no Google", desc: "SEO básico configurado para buscas como “clínica odontológica em [sua cidade]”." },
      { titulo: "Pronto para anúncios", desc: "Página rápida e adaptada ao celular, ideal para receber o tráfego de Google Ads e Instagram." },
    ],
    etica: {
      titulo: "Respeitando as regras de publicidade em saúde",
      texto:
        "Conselhos como o CFM e o CFO têm regras para a publicidade de clínicas. Montamos o site com informação clara e responsável, para você divulgar sua clínica com segurança.",
      itens: [
        "Responsável técnico e registro no conselho visíveis",
        "Sem promessa de resultado em tratamentos",
        "Informação clara sobre especialidades e procedimentos",
        "Linguagem profissional e responsável",
      ],
    },
    faqs: [
      ...faqsComuns("a sua clínica"),
      {
        question: "Serve para qualquer tipo de clínica?",
        answer:
          "Sim. Fazemos sites para clínicas médicas, odontológicas, de estética, fisioterapia, nutrição, psicologia, veterinárias e consultórios em geral. O conteúdo é adaptado à sua especialidade.",
      },
      {
        question: "O site respeita as regras do conselho da minha área?",
        answer:
          "Sim. Montamos o site seguindo as orientações de publicidade em saúde, com responsável técnico e registro visíveis e sem promessa de resultado. Você revisa e aprova todo o conteúdo antes da publicação.",
      },
    ],
    ctaFinal: {
      titulo: "Mais pacientes encontrando e agendando na sua clínica",
      texto: "Fale com a gente pelo WhatsApp e tenha o site da sua clínica pronto em até 7 dias úteis.",
    },
  },
};
