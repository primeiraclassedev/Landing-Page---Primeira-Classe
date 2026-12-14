// Fonte única de dados da landing page de Teresina.
// Usada tanto pelo conteúdo visível quanto pelo JSON-LD (page.js),
// garantindo que o FAQ estruturado seja idêntico ao FAQ exibido.

export const SITE_URL = "https://primeiraclasse.dev.br";
export const PAGE_PATH = "/criacao-landing-page-teresina";
export const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

export const WHATSAPP_NUMBER = "5586988978435";
export const WHATSAPP_DISPLAY = "+55 86 98897-8435";

export const WHATSAPP_DEFAULT_MSG =
  "Olá! Vi a página da Primeira Classe e quero saber como funciona para criar uma Landing Page ou Página Institucional para o meu negócio em Teresina.";

export function getWhatsAppLink(customMessage) {
  const text = encodeURIComponent(customMessage || WHATSAPP_DEFAULT_MSG);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export const faqs = [
  {
    question: "Qual a diferença entre uma Landing Page e uma Página Institucional?",
    answer:
      "A Landing Page é uma página estratégica focada em um serviço ou oferta específica, criada para conduzir o visitante direto ao seu WhatsApp, sem distrações. A Página Institucional apresenta a visão completa da empresa: história, equipe e todas as áreas de atuação. Ajudamos você a escolher o formato ideal para o seu momento.",
  },
  {
    question: "Já tenho Instagram. Por que preciso de uma página própria?",
    answer:
      "O Instagram é uma vitrine de relacionamento, mas nele você está em terreno alugado: depende do algoritmo e disputa atenção com notificações e concorrentes. Uma página própria consolida sua credibilidade, melhora o retorno dos anúncios e permite que sua empresa apareça no Google quando clientes de Teresina buscam pelo seu serviço.",
  },
  {
    question: "Preciso ter todos os textos e imagens prontos antes de começar?",
    answer:
      "Não. Fazemos um diagnóstico rápido do seu negócio e cuidamos da estruturação dos textos (copywriting) e da organização visual, orientando também a escolha das melhores imagens para destacar seus diferenciais.",
  },
  {
    question: "A página funciona bem no celular e aparece no Google?",
    answer:
      "Sim. Todas as páginas são desenvolvidas com abordagem mobile-first, carregamento rápido e estrutura semântica de SEO local configurada desde a primeira linha de código.",
  },
  {
    question: "Como funciona o investimento e o prazo de entrega?",
    answer:
      "Trabalhamos com condições pensadas para o fluxo de caixa de pequenas e médias empresas e profissionais liberais, com planos acessíveis e entrega ágil. Fale com a gente no WhatsApp para receber uma proposta alinhada ao objetivo do seu negócio.",
  },
];
