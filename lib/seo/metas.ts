// Títulos e descrições escritos à mão para o resultado do Google.
// Chave: caminho da página. Sem entrada aqui, vale o texto padrão do template.
interface MetaManual {
  titulo?: string;
  descricao?: string;
}

const LIMITE_DESCRICAO = 155;

const metas: Record<string, MetaManual> = {
  "desenvolvimento-de/erp": {
    titulo: "ERP Sob Medida e Personalizado",
    descricao: "ERP personalizado que integra financeiro, estoque, compras, vendas e produção. Sem licença por usuário, com implantação por módulo e código-fonte seu.",
  },
  "desenvolvimento-de/crm": {
    titulo: "CRM Sob Medida com WhatsApp Integrado",
    descricao: "CRM personalizado com funil do seu jeito, WhatsApp na ficha do cliente, propostas e comissões. Sem licença por usuário e integrado ao seu ERP.",
  },
  "desenvolvimento-de/chatbot-whatsapp": {
    titulo: "Chatbot para WhatsApp com API Oficial",
    descricao: "Chatbot para WhatsApp com a API oficial da Meta: responde dúvidas, agenda, consulta pedidos e passa para um atendente quando precisa. No ar em 7 a 30 dias.",
  },
  "desenvolvimento-de/sistema-de-gestao-escolar": {
    titulo: "Sistema de Gestão Escolar Sob Medida",
    descricao: "Sistema de gestão escolar com matrícula online, diário de classe, notas, mensalidades e app da família. Feito para a sua escola, pelos criadores do EstudAPP.",
  },
  "desenvolvimento-de/app-mobile": {
    descricao: "Desenvolvimento de aplicativos para iOS e Android, de apps internos de gestão a produtos para o consumidor final. Código-fonte seu.",
  },
  "desenvolvimento-de/integracao-erp-ecommerce": {
    titulo: "Integração de ERP com E-commerce e Marketplaces",
    descricao: "Integramos seu ERP com Shopify, VTEX, WooCommerce, Mercado Livre, Shopee e Amazon: estoque, pedidos e valores sincronizados automaticamente.",
  },
  "desenvolvimento-de/ia-para-negocios": {
    descricao: "IA generativa, agentes autônomos e machine learning para automatizar atendimento, análise de dados e decisões na sua empresa.",
  },
  "desenvolvimento-de/rag-base-conhecimento": {
    titulo: "RAG e Base de Conhecimento com IA",
    descricao: "Assistentes de IA que respondem com base nos documentos, PDFs, FAQs e manuais da sua empresa, usando RAG. Projeto sob medida.",
  },
  "desenvolvimento-de/prontuario-eletronico": {
    descricao: "Prontuário eletrônico personalizado para clínicas e consultórios: histórico do paciente, exames e prescrições digitais em um só lugar.",
  },
  "desenvolvimento-de/portal-do-cliente": {
    descricao: "Portal onde seus clientes acessam contratos, documentos, faturas, chamados e o andamento dos projetos. Feito sob medida, com a sua marca.",
  },
  "desenvolvimento-de/automacao-de-marketing": {
    descricao: "Automação de marketing por e-mail, WhatsApp e SMS: boas-vindas, nutrição de leads, recuperação de carrinho e reativação de clientes.",
  },
  "desenvolvimento-de/sistema-de-gestao-de-frota": {
    descricao: "Sistema de gestão de frota com rastreamento, manutenção preventiva, abastecimento, motoristas, viagens e custo por veículo.",
  },
  "blog/chatbot-whatsapp-api-oficial": {
    titulo: "Chatbot no WhatsApp: API Oficial e Banimento",
    descricao: "Como funciona a API oficial do WhatsApp, por que números são banidos, do que depende o custo de um chatbot e como automatizar com segurança.",
  },
  "blog/como-reduzir-faltas-na-clinica": {
    titulo: "Como Reduzir Faltas de Pacientes na Clínica",
    descricao: "Por que os pacientes faltam, quanto isso custa e 8 medidas para reduzir faltas: confirmação pelo WhatsApp, lista de espera, sinal e mais.",
  },
  "blog/erp-para-pequena-empresa": {
    titulo: "ERP para Pequena Empresa: Quando Vale a Pena",
    descricao: "Sinais de que a sua pequena empresa precisa de um ERP, quais módulos implantar primeiro e como sair das planilhas sem parar a operação.",
  },
  "blog/integrar-erp-com-marketplaces": {
    titulo: "Integrar ERP com Mercado Livre e Shopee",
    descricao: "Como integrar o ERP com Mercado Livre, Shopee e loja virtual: estoque, pedidos, nota e rastreio, e quando o integrador pronto não basta.",
  },
  "blog/quanto-custa-desenvolver-sistema-sob-medida": {
    descricao: "Do que depende o valor de um sistema, ERP ou app sob medida, o que encarece o projeto, os custos mensais escondidos e como economizar.",
  },
};

/** Acrescenta a maior chamada que ainda cabe no que o Google costuma mostrar. */
function completar(descricao: string): string {
  const chamadas = [
    " Feito sob medida, com código-fonte seu e sem mensalidade de licença.",
    " Feito sob medida e sem mensalidade de licença.",
    " Feito sob medida.",
  ];
  const chamada = chamadas.find((c) => descricao.length + c.length <= LIMITE_DESCRICAO);
  return descricao + (chamada ?? "");
}

export function metaDaPagina(slug: string, tituloPadrao: string, descricaoPadrao: string) {
  const manual = metas[slug];
  return {
    title: manual?.titulo ?? tituloPadrao,
    description: manual?.descricao ?? completar(descricaoPadrao),
  };
}
