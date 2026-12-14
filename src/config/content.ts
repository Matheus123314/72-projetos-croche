export type MediaItem = { src: string; alt: string; label: string; ratio: '1:1' | '2:3' | '3:2' | '3:4' }
export type ProductItem = MediaItem & { eyebrow: string; title: string; description: string }

const bonuses = [
  { src: '/images/bonus-01.webp', alt: 'Novelos, agulha e amostra de pontos de crochê', label: 'Crochê do Zero', ratio: '1:1' as const, eyebrow: 'Bônus 01', title: 'Crochê do Zero',
    description: 'Descubra os materiais necessários e os principais pontos de crochê para dar seus primeiros passos, mesmo que nunca tenha segurado uma agulha na vida.', value: 'R$ 29,90' },
  { src: '/images/bonus-02.webp', alt: 'Calculadora, etiqueta e peças de crochê para precificação', label: 'Precificação Lucrativa', ratio: '1:1' as const, eyebrow: 'Bônus 02', title: 'Precificação Lucrativa',
    description: 'Aprenda a calcular seus custos e definir quanto cobrar por suas peças, evitando vender barato demais e desvalorizar seu trabalho.', value: 'R$ 37,90' },
  { src: '/images/bonus-03.webp', alt: 'Celular fotografando uma bolsa de crochê com uma flor', label: 'Venda Seu Crochê', ratio: '1:1' as const, eyebrow: 'Bônus 03', title: 'Venda Seu Crochê',
    description: 'Descubra como divulgar suas peças pelo WhatsApp e Instagram, apresentar seus produtos e buscar seus primeiros clientes sem precisar abrir uma loja física.', value: 'R$ 29,20' },
]
const projects = ['72 Projetos de Crochê', 'Modelos Atualizados para 2027', 'Acesso Vitalício']

export const pageContent = {
  urgencyBar: {
    enabled: true,
    text: 'Disponível somente hoje',
  },
  hero: {
    image: '/images/hero-croche.webp',
    imageAlt: '72 Projetos de Crochê com os três módulos e os três bônus em telas e apostilas',
    headline: '72 Projetos de Crochê Atualizados para 2027 Para Fazer Vestidos, Tapetes, Chapéus, Bolsas, Blusas e Shorts com Modelos Prontos e Começar a Produzir Para Uso Próprio ou Ganhar Renda Extra Ainda Hoje, Mesmo Sem Nenhuma Experiência!',
    body: 'Transforme linhas e agulhas em peças incríveis para usar, decorar sua casa ou vender e ganhar dinheiro, produzindo no conforto da sua casa, sem perder horas procurando modelos na internet.',
    ctaLabel: 'QUERO COMEÇAR AGORA',
    securityImage: '/images/selos-seguranca-compra.svg',
    securityImageAlt: 'Selos de compra segura, satisfação garantida e privacidade protegida',
  },
  results: {
    title: 'Veja o que é possível criar com os 72 Projetos de Crochê',
    items: [
      { src: '/images/depoimento-bolsa.webp', label: 'Bolsa', alt: 'Ana mostra a bolsa verde de crochê e conta que alongou a alça para usá-la de lado.' },
      { src: '/images/depoimento-tapete.webp', label: 'Tapete', alt: 'Cida mostra o tapete azul e creme na cozinha e conta que refez a última volta da borda.' },
      { src: '/images/depoimento-blusa.webp', label: 'Blusa', alt: 'Bia mostra a blusa lilás e diz que as mangas ficaram como queria depois do ajuste.' },
      { src: '/images/depoimento-chapeu.webp', label: 'Chapéu', alt: 'Rita mostra o chapéu com laço marrom que fez para a filha e agradece a ajuda com a medida.' },
      { src: '/images/depoimento-vestido.webp', label: 'Vestido', alt: 'Lu mostra o vestido coral que terminou e conta que já o colocou na mala para a viagem.' },
    ].map(item => ({ ...item, ratio: '2:3' as const })),
  },
  modulesSection: {
    title: 'Veja tudo o que você terá acesso assim que confirmar sua compra!',
    body: 'São 72 projetos atualizados para 2027, reunidos em um único material para você parar de perder tempo procurando modelos e começar a produzir suas próprias peças.',
  },
  modules: [
  { src: '/images/modulo-01.webp', alt: 'Vestido, blusa e shorts de crochê em tons de creme e terracota', label: 'Moda em Crochê', ratio: '1:1' as const, eyebrow: 'Módulo 01', title: 'Moda em Crochê',
    description: 'Crie vestidos, blusas e shorts para renovar seu guarda-roupa, produzir peças exclusivas ou vender sob encomenda. Explore diferentes modelos e transforme sua criatividade em novas possibilidades de renda.' },
  { src: '/images/modulo-02.webp', alt: 'Tapete redondo de crochê com flores em terracota', label: 'Crochê Decorativo', ratio: '1:1' as const, eyebrow: 'Módulo 02', title: 'Crochê Decorativo',
    description: 'Produza tapetes incríveis para deixar sua casa ainda mais bonita, presentear pessoas especiais ou oferecer peças artesanais aos seus clientes.' },
  { src: '/images/modulo-03.webp', alt: 'Bolsa terracota com alças de madeira e chapéu de crochê', label: 'Bolsas e Chapéus', ratio: '1:1' as const, eyebrow: 'Módulo 03', title: 'Bolsas e Chapéus',
    description: 'Aprenda a produzir bolsas e chapéus em crochê para complementar seus looks, criar acessórios exclusivos e ampliar sua variedade de produtos para vender.' },
  ],
  bonusesSection: { title: 'E para você começar com ainda mais facilidade, preparei 3 bônus exclusivos!' },
  bonuses,
  bonusIncluded: 'incluso na oferta completa',
  bonusPriceLabel: 'por GRÁTIS',
  offersSection: {
    title: 'Escolha seus projetos e comece a transformar linhas e agulhas em possibilidades!',
    paymentSecurityImage: '/images/metodos-pagamento-seguranca.svg',
    paymentSecurityAlt: 'Métodos de pagamento e selos de compra segura, satisfação garantida e privacidade protegida',
  },
  offers: {
    simple: {
      title: 'Projetos Simples',
      items: projects,
      previousPrice: 'R$ 97,00', priceLabel: 'Hoje por apenas', installmentCount: 4, installmentValue: 'R$ 5,88', cashValue: 'R$ 20,89', ctaLabel: 'PROJETOS SIMPLES',
    },
    complete: {
      badge: 'MAIS VENDIDO', title: 'Projetos Completos',
      items: [
        ...projects,
        ...bonuses.map(item => ({ label: `${item.eyebrow} — ${item.title}`, value: item.value })),
      ],
      previousPrice: 'R$ 194,00', priceLabel: 'Hoje por apenas', installmentCount: 4, installmentValue: 'R$ 8,70', cashValue: 'R$ 30,89', ctaLabel: 'PROJETOS COMPLETOS',
    },
    popup: {
      eyebrow: 'ESPERA!',
      message: 'JÁ QUE VOCÊ ESCOLHEU A OFERTA SIMPLES...',
      title: 'Que tal levar TODOS os 72 Projetos de Crochê + os 3 Bônus Exclusivos com desconto na Oferta Completa?',
      previousPrice: 'R$ 30,89', priceLabel: 'Agora por apenas', installmentCount: 4, installmentValue: 'R$ 6,72', cashValue: 'R$ 23,89',
      ctaLabel: 'QUERO APROVEITAR O DESCONTO', secondaryLabel: 'Não, prefiro continuar com a Oferta Simples.',
    },
  },
  guarantee: {
    image: '/images/selo-garantia-7-dias.svg',
    imageAlt: 'Selo de garantia de 7 dias',
    days: 7,
    title: 'Você tem 7 dias para conhecer o material sem correr nenhum risco!',
    body: 'Queremos que você se sinta segura para dar seu primeiro passo no mundo do crochê. Por isso, você terá 7 dias para acessar os materiais e conhecer os projetos. Se por qualquer motivo o conteúdo não atender às suas expectativas, basta solicitar o reembolso dentro desse prazo e devolveremos 100% do seu dinheiro. O risco é nosso. A oportunidade é sua!',
  },
  faqSection: { title: 'Perguntas frequentes' },
  faq: [
    { question: 'Preciso ter experiência com crochê?', answer: 'Não! O material é destinado tanto para quem está começando do zero quanto para quem já pratica crochê e deseja ter acesso a novos modelos e projetos.' },
    { question: 'Posso vender as peças que eu produzir?', answer: 'Sim! Você poderá produzir suas peças para uso próprio, presentear pessoas especiais ou vender sob encomenda e buscar uma nova fonte de renda.' },
    { question: 'Preciso investir muito dinheiro para começar?', answer: 'Não é necessário montar uma grande estrutura. Você pode começar em casa, adquirindo os materiais necessários para os primeiros projetos que deseja produzir.' },
    { question: 'Como vou receber os 72 projetos?', answer: 'O material é digital. Após a confirmação do pagamento, você receberá as instruções de acesso para consultar seus projetos.' },
    { question: 'Preciso pagar alguma mensalidade?', answer: 'Não! O pagamento é único e seu acesso ao material é vitalício, permitindo que você consulte os projetos sempre que desejar.' },
  ],
  footer: { brand: 'Marcelo Black', copyright: '© 2026 Marcelo Black' },
}
