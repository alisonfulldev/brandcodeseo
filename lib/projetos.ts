// Produtos próprios desenvolvidos pela BrandCode. Fonte única para Portfólio,
// Sobre, llms.txt e schema (SoftwareApplication).
export interface Projeto {
  slug: string;
  nome: string;
  tipo: string;
  categoria: string;
  resumo: string;
  descricao: string;
  funcionalidades: string[];
  url?: string;
  cliente?: string;
  cor: string;
  icone: string;
}

export const PROJETOS: Projeto[] = [
  {
    slug: "meetchat",
    nome: "MeetChat",
    tipo: "Sistema de agendamento online",
    categoria: "BusinessApplication",
    resumo: "Link de agendamento para quem trabalha com hora marcada.",
    descricao:
      "Plataforma SaaS em que o cliente marca horário sozinho, 24 horas por dia, por um link na bio do Instagram ou no WhatsApp. Feita para profissionais de beleza, saúde e serviços que perdiam tempo respondendo mensagens para agendar.",
    funcionalidades: [
      "Link de agendamento pronto em 1 minuto",
      "Agenda com horários, serviços e duração",
      "Agendamento pelo Instagram e WhatsApp, 24h",
      "Plano grátis e assinatura",
    ],
    url: "https://meetchat.com.br",
    cor: "from-[#4F46E5] to-[#7C3AED]",
    icone: "📅",
  },
  {
    slug: "b2lead",
    nome: "B2lead",
    tipo: "Sistema de prospecção B2B",
    categoria: "BusinessApplication",
    resumo: "Encontra, qualifica e organiza empresas para o time comercial abordar.",
    descricao:
      "Sistema de prospecção para vendas B2B: monta listas de empresas por segmento e região, qualifica os contatos e acompanha cada oportunidade em um funil, do primeiro contato até a reunião.",
    funcionalidades: [
      "Busca de empresas por segmento e região",
      "Qualificação e enriquecimento de leads",
      "Funil de prospecção com etapas",
      "Abordagem por WhatsApp e e-mail",
    ],
    cor: "from-[#0EA5E9] to-[#1E40AF]",
    icone: "🎯",
  },
  {
    slug: "estudapp",
    nome: "EstudAPP",
    tipo: "Sistema de gestão escolar",
    categoria: "EducationalApplication",
    resumo: "Gestão de escolas e cursos com app para alunos e responsáveis.",
    descricao:
      "Sistema de gestão escolar que reúne matrículas, turmas, notas, frequência, comunicados e financeiro, com acesso para a secretaria, professores, alunos e responsáveis.",
    funcionalidades: [
      "Matrícula e cadastro de turmas",
      "Notas, frequência e boletim",
      "Comunicados para alunos e responsáveis",
      "Mensalidades e controle financeiro",
    ],
    cor: "from-[#10B981] to-[#047857]",
    icone: "🎓",
  },
  {
    slug: "iadonto",
    nome: "IAdonto",
    tipo: "Marketing digital com IA para dentistas",
    categoria: "BusinessApplication",
    resumo: "Site, tráfego pago e IA no WhatsApp para consultórios odontológicos.",
    descricao:
      "Solução para dentistas captarem e agendarem pacientes, unindo site para consultório, anúncios no Google e atendimento com inteligência artificial no WhatsApp.",
    funcionalidades: [
      "Site profissional para consultório odontológico",
      "Anúncios no Google para atrair pacientes",
      "Atendimento com IA no WhatsApp",
      "Agendamento de consultas",
    ],
    url: "https://iadonto.com.br",
    cor: "from-[#06B6D4] to-[#0E7490]",
    icone: "🦷",
  },
  {
    slug: "otimify",
    nome: "Otimify",
    tipo: "SaaS de fotos com IA para marketplaces",
    categoria: "MultimediaApplication",
    resumo: "Transforma fotos do celular em imagens profissionais de produto.",
    descricao:
      "Plataforma em que vendedores de Shopee, Mercado Livre, Amazon, Magalu e Shein geram fotos profissionais dos produtos a partir de fotos do celular, sem precisar de fotógrafo nem Photoshop.",
    funcionalidades: [
      "Remoção de fundo automática com cenários profissionais",
      "Estilos fundo branco, lifestyle, zoom e 45°",
      "Templates prontos para marketplace",
      "Títulos e descrições otimizados para SEO",
    ],
    url: "https://useotimify.com.br",
    cliente: "Rafael Franco",
    cor: "from-[#F97316] to-[#C2410C]",
    icone: "📸",
  },
  {
    slug: "espaco-revolucao-vidas",
    nome: "Espaço Revolução Vidas",
    tipo: "Sistema de IA e agendamento para psicólogas",
    categoria: "BusinessApplication",
    resumo: "Atendimento com IA e agenda online para consultório de psicologia.",
    descricao:
      "Sistema para consultório de psicologia que responde os pacientes com inteligência artificial e organiza a agenda de sessões.",
    funcionalidades: [
      "Atendimento inicial com IA",
      "Agenda online de sessões",
      "Marcação e confirmação de horários",
      "Lembretes para pacientes",
    ],
    cliente: "Silvana Bolina",
    cor: "from-[#A855F7] to-[#7E22CE]",
    icone: "🧠",
  },
  {
    slug: "elbrit",
    nome: "El.Brit",
    tipo: "Sistema ERP",
    categoria: "BusinessApplication",
    resumo: "Sistema de gestão empresarial desenvolvido sob medida.",
    descricao:
      "ERP sob medida para organizar a operação da empresa em um único sistema.",
    funcionalidades: [
      "Cadastro de clientes e produtos",
      "Controle financeiro",
      "Relatórios gerenciais",
      "Acesso por usuário e permissões",
    ],
    cliente: "Jackson Dutra",
    cor: "from-[#64748B] to-[#1E293B]",
    icone: "🏢",
  },
  {
    slug: "topsitebr-erp",
    nome: "TopSiteBr ERP",
    tipo: "Sistema de gestão de clientes (ERP interno)",
    categoria: "BusinessApplication",
    resumo: "Sistema interno da TopSiteBr para gerir clientes e projetos.",
    descricao:
      "Sistema interno usado pela TopSiteBr para gerenciar clientes, projetos de sites e cobranças recorrentes.",
    funcionalidades: [
      "Cadastro e histórico de clientes",
      "Acompanhamento de projetos de sites",
      "Controle de mensalidades",
      "Painel de gestão",
    ],
    cor: "from-[#EC4899] to-[#BE185D]",
    icone: "🗂️",
  },
];
