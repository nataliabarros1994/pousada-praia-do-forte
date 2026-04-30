export type PostCategoria = "Turismo" | "Gastronomia" | "Dicas" | "Novidades";

export type PostBloco =
  | { tipo: "p"; texto: string }
  | { tipo: "h2"; texto: string }
  | { tipo: "h3"; texto: string }
  | { tipo: "ul"; itens: string[] }
  | { tipo: "ol"; itens: string[] }
  | { tipo: "destaque"; texto: string };

export type Post = {
  slug: string;
  titulo: string;
  resumo: string;
  categoria: PostCategoria;
  tags: string[];
  data: string; // ISO
  autor: { nome: string; cargo: string };
  imagem: string;
  tempoLeitura: number; // minutos
  conteudo: PostBloco[];
};

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const posts: Post[] = [
  {
    slug: "praias-cabo-frio",
    titulo: "10 praias imperdíveis em Cabo Frio e região",
    resumo:
      "Da areia branquinha do Forte às águas calmas de Peró, um guia honesto das praias que valem o seu dia em Cabo Frio.",
    categoria: "Turismo",
    tags: ["praias", "cabo frio", "região dos lagos"],
    data: "2026-04-18",
    autor: { nome: "Helena Oliveira", cargo: "Concierge da Pousada" },
    imagem: u("photo-1507525428034-b723cf961d3e"),
    tempoLeitura: 8,
    conteudo: [
      {
        tipo: "p",
        texto:
          "Cabo Frio tem mar daquele tipo que aparece em catálogo de viagem — só que é assim de verdade, todo dia. A Região dos Lagos junta praias de águas claras, dunas, costões e baías protegidas em uma faixa relativamente curta de litoral. Listamos abaixo as dez praias que a gente sempre indica para os hóspedes da Pousada Praia do Forte, com dicas de quando ir e o que esperar de cada uma.",
      },
      { tipo: "h2", texto: "1. Praia do Forte" },
      {
        tipo: "p",
        texto:
          "É o cartão-postal da cidade e fica a 200 metros da pousada. Areia branca e fina, mar calmo, quiosques organizados e fácil acesso para famílias. No fim da praia, o Forte São Mateus vale a visita, principalmente no fim de tarde.",
      },
      { tipo: "h2", texto: "2. Praia do Peró" },
      {
        tipo: "p",
        texto:
          "Sete quilômetros de areia que parecem não acabar. Tem dunas em uma das pontas, perfeitas para sandboard. O mar é mais aberto e tem ondas — bom para quem quer praticar surfe ou só caminhar sem aquela aglomeração.",
      },
      { tipo: "h2", texto: "3. Praia das Conchas" },
      {
        tipo: "p",
        texto:
          "Pequena, em formato de meia-lua, com mar transparente e calmo. Em alta temporada lota cedo, então a dica é chegar antes das 9h. Tem um costão à direita ótimo para snorkel.",
      },
      { tipo: "h2", texto: "4. Praia do Forno" },
      {
        tipo: "p",
        texto:
          "Tecnicamente em Arraial do Cabo, mas a 30 minutos da pousada. O acesso é por trilha curta ou de barco. A água é absurdamente azul, e a sensação de chegar lá pela trilha é parte da experiência.",
      },
      { tipo: "h2", texto: "5. Prainhas do Pontal do Atalaia" },
      { tipo: "p", texto: "Mirante com vista para duas enseadas. Você desce uma escadaria e encontra duas pequenas praias que parecem ilhas particulares. Mar fechado, água gelada (oxigenada, dizem por aqui) e poucos quiosques." },
      { tipo: "h2", texto: "6. Praia Brava" },
      { tipo: "p", texto: "Para quem quer ondas e tranquilidade na mesma equação. É uma das praias mais preservadas e raramente lota. Bom para almoço com pé na areia em quiosque sem fila." },
      { tipo: "h2", texto: "7. Praia do Peró — área dos pescadores" },
      { tipo: "p", texto: "Mesmo trecho do Peró, mas perto da colônia de pescadores. Aqui você encontra peixe assado na hora pelos próprios pescadores. Vai com calma na pimenta." },
      { tipo: "h2", texto: "8. Ilha do Japonês" },
      { tipo: "p", texto: "Uma faixa de areia que aparece na maré baixa, no meio do Canal do Itajuru. Acesso por barco curto. Águas rasas e calmas — ótimo para ir com crianças." },
      { tipo: "h2", texto: "9. Praia da Ponta de São Matheus" },
      { tipo: "p", texto: "Pequena praia ao lado do Forte. Boa para um banho rápido com vista da fortaleza histórica. Fim de tarde aqui é programa imperdível." },
      { tipo: "h2", texto: "10. Praia Grande" },
      { tipo: "p", texto: "A praia urbana mais movimentada, com toda a estrutura do calçadão. Mar com ondas e quase 8 km de extensão. Vale para quem quer um clima de praia de cidade grande, com música e movimento." },
      {
        tipo: "destaque",
        texto:
          "Dica da casa: a recepção da pousada tem mapa impresso com horários de maré e indicação de qual praia funciona melhor em cada vento. Pergunta antes de sair.",
      },
      { tipo: "h2", texto: "Como organizar os dias" },
      {
        tipo: "p",
        texto:
          "Para uma estadia de 3 a 4 dias, sugerimos um dia de Praia do Forte (descanso e proximidade), um dia de Arraial do Cabo (Forno, Prainhas) e um dia de Peró (espaço e ondas). Sobrou tempo? Reserva uma manhã para a Ilha do Japonês — vai virar lembrança.",
      },
    ],
  },
  {
    slug: "o-que-fazer-cabo-frio",
    titulo: "O que fazer em Cabo Frio: guia completo 2026",
    resumo:
      "Roteiro com passeios, mirantes, gastronomia e cultura para aproveitar Cabo Frio em qualquer estação do ano.",
    categoria: "Turismo",
    tags: ["roteiro", "passeios", "guia"],
    data: "2026-04-10",
    autor: { nome: "Helena Oliveira", cargo: "Concierge da Pousada" },
    imagem: u("photo-1519046904884-53103b34b206"),
    tempoLeitura: 10,
    conteudo: [
      {
        tipo: "p",
        texto:
          "Cabo Frio é mais do que praia — é história, gastronomia, mirantes e uma cultura local que vale conhecer com calma. Esse guia traz o que recomendamos para hóspedes que querem ir além do óbvio.",
      },
      { tipo: "h2", texto: "Para o primeiro dia" },
      {
        tipo: "p",
        texto:
          "Recomenda-se começar pela Praia do Forte, conhecer a estrutura da pousada, visitar o Forte São Mateus no fim da tarde e jantar no Centro Histórico. É um dia de aclimatação que já entrega a essência da cidade.",
      },
      { tipo: "h2", texto: "Mirantes que valem a subida" },
      {
        tipo: "ul",
        itens: [
          "Mirante do Pontal do Atalaia: vista das Prainhas e do oceano aberto.",
          "Morro da Guia: 360° da cidade, perfeito para o pôr do sol.",
          "Duna Grande do Peró: 30 metros de areia branca com vista do mar de cima.",
          "Forte São Mateus: o mirante mais histórico, com canhões originais do século XVII.",
        ],
      },
      { tipo: "h2", texto: "Centro Histórico" },
      {
        tipo: "p",
        texto:
          "A Rua dos Biscoitos, batizada assim pelas padarias artesanais, concentra parte da gastronomia local. Pegue um doce de leite, prove o biscoito Globo (o mesmo das praias do Rio, mas feito aqui) e visite a Igreja de Nossa Senhora da Assunção, do século XVII.",
      },
      { tipo: "h2", texto: "Passeios de barco" },
      {
        tipo: "p",
        texto:
          "Saindo do Canal do Itajuru, você consegue conhecer a Ilha do Japonês e seguir até as praias selvagens de Arraial do Cabo no mesmo passeio. A Pousada Praia do Forte tem parceria com escunas que oferecem desconto para hóspedes — fala com a recepção.",
      },
      { tipo: "h2", texto: "Para dias de chuva" },
      {
        tipo: "ol",
        itens: [
          "Visita à Casa Charitas, museu municipal com acervo de história local.",
          "Tour de cervejaria artesanal (a Cabofrina fica a 15 min da pousada).",
          "Aula de culinária regional sob agendamento — pergunta na recepção.",
          "Cinema do shopping Park Lagos, no centro.",
        ],
      },
      {
        tipo: "destaque",
        texto:
          "Em alta temporada (dez a fev e julho), os passeios costumam encher rápido. Reserve com pelo menos 48h de antecedência para garantir vaga e melhor horário.",
      },
      { tipo: "h2", texto: "Vida noturna" },
      {
        tipo: "p",
        texto:
          "Cabo Frio não é Búzios em termos de balada, mas tem boa cena de bares no Centro e na Passagem. O Boulevard Canal é o ponto mais concorrido nas sextas e sábados. Para algo mais tranquilo, recomendamos os bares com música ao vivo da Rua dos Biscoitos.",
      },
      { tipo: "h2", texto: "Roteiro de 5 dias sugerido" },
      {
        tipo: "ol",
        itens: [
          "Dia 1: chegada, Praia do Forte, Forte São Mateus, jantar no Centro.",
          "Dia 2: passeio de barco até a Ilha do Japonês e Arraial do Cabo.",
          "Dia 3: Peró com sandboard, almoço com os pescadores, fim de tarde no Morro da Guia.",
          "Dia 4: Prainhas do Pontal do Atalaia e relax na pousada.",
          "Dia 5: café com calma, último mergulho na Praia do Forte e check-out.",
        ],
      },
    ],
  },
  {
    slug: "melhor-epoca-cabo-frio",
    titulo: "Melhor época para visitar Cabo Frio",
    resumo:
      "Cada mês entrega uma Cabo Frio diferente. Esse guia ajuda você a escolher a melhor época para o seu tipo de viagem.",
    categoria: "Dicas",
    tags: ["clima", "planejamento", "temporada"],
    data: "2026-03-25",
    autor: { nome: "Helena Oliveira", cargo: "Concierge da Pousada" },
    imagem: u("photo-1505142468610-359e7d316be0"),
    tempoLeitura: 6,
    conteudo: [
      {
        tipo: "p",
        texto:
          "A pergunta mais comum que recebemos no e-mail da pousada é: qual o melhor mês para visitar? A resposta honesta: depende do que você procura. Vamos por estação.",
      },
      { tipo: "h2", texto: "Verão (dezembro a março)" },
      {
        tipo: "p",
        texto:
          "Alta temporada na sua forma mais clássica. Praias cheias, restaurantes com fila, preços mais altos e clima de festa. Em compensação, dias longos de sol, mar quente e a cidade no seu auge de energia. Se você gosta de movimento, é a época certa.",
      },
      { tipo: "h2", texto: "Outono (abril a junho)" },
      {
        tipo: "p",
        texto:
          "Nossa estação favorita para indicar. Temperatura agradável, mar ainda morno, praias mais vazias e preços mais amigáveis. O Carnaval encerrou, mas as escolas voltaram, então você tem o melhor dos dois mundos: estrutura aberta e tranquilidade.",
      },
      { tipo: "h2", texto: "Inverno (julho a setembro)" },
      {
        tipo: "p",
        texto:
          "Cabo Frio no inverno tem dias claros e mar mais frio. As praias ficam vazias, os preços são os mais baixos do ano e a luz é linda para fotografias. Em julho, com as férias escolares, há um pico breve de movimento. Em agosto e setembro, tudo se acalma.",
      },
      { tipo: "h2", texto: "Primavera (outubro e novembro)" },
      {
        tipo: "p",
        texto:
          "Tempo equilibrado, ainda fora da alta temporada e com tudo florido. Boa janela para quem quer praia tranquila e clima ameno. A pousada costuma ter promoções de pacotes longos nesses meses.",
      },
      {
        tipo: "destaque",
        texto:
          "Para celebrações especiais, evite os feriados nacionais — preços e ocupação disparam. Datas comemorativas em meio de semana costumam render boas oportunidades.",
      },
      { tipo: "h2", texto: "E o vento?" },
      {
        tipo: "p",
        texto:
          "Cabo Frio tem fama de ventania, e tem mesmo. O vento sudoeste é típico no inverno e pode tirar o brilho de um dia de praia. Em compensação, é o mesmo vento que mantém a água cristalina e oxigenada. Acompanhe a previsão e mantenha um plano B sempre — a recepção ajuda.",
      },
    ],
  },
  {
    slug: "gastronomia-cabo-frio",
    titulo: "Gastronomia de Cabo Frio: onde comer",
    resumo:
      "Dos peixes assados na areia aos restaurantes contemporâneos, um passeio gastronômico sem turistadas.",
    categoria: "Gastronomia",
    tags: ["restaurantes", "comida", "frutos do mar"],
    data: "2026-03-12",
    autor: { nome: "Bruno Alencar", cargo: "Chef parceiro da Pousada" },
    imagem: u("photo-1414235077428-338989a2e8c0"),
    tempoLeitura: 7,
    conteudo: [
      {
        tipo: "p",
        texto:
          "Cabo Frio cresceu e a cena gastronômica acompanhou. Hoje, há de barraca de pescador até restaurante autoral. Aqui vão as indicações que distribuímos para hóspedes a quem essa parte da viagem importa.",
      },
      { tipo: "h2", texto: "Para frutos do mar clássicos" },
      {
        tipo: "ul",
        itens: [
          "Picolino — referência em peixes grelhados, com vista para o canal.",
          "Hideway — escolha local com bom moqueca de camarão.",
          "Bar do Zé do Peixe — peixe assado na hora, na areia da Praia do Peró.",
        ],
      },
      { tipo: "h2", texto: "Cozinha contemporânea" },
      {
        tipo: "ul",
        itens: [
          "Manioca — menu autoral usando ingredientes da região.",
          "Casa do Peixe — ambiente despojado e pratos elegantes.",
          "Carlino Cucina — italiano consistente para quem quer fugir do mar.",
        ],
      },
      { tipo: "h2", texto: "Café da manhã e padarias" },
      {
        tipo: "p",
        texto:
          "Se um dia você quiser explorar o café fora da pousada, recomendamos a Padaria Passos, no Centro Histórico — biscoitos de polvilho fresquinhos e café passado na hora. Para um brunch mais demorado, tente o La Casserole.",
      },
      { tipo: "h2", texto: "Doçarias" },
      {
        tipo: "p",
        texto:
          "A doceira Maria de Lurdes vende doce de leite e cocada artesanal na feira do Centro aos sábados de manhã. Compra o pequeno, prova, e provavelmente você volta para o grande.",
      },
      {
        tipo: "destaque",
        texto:
          "Hóspedes da Pousada Praia do Forte têm desconto em três restaurantes parceiros. Pergunta na recepção e a gente faz a reserva pra você.",
      },
      { tipo: "h2", texto: "Comer com vista" },
      {
        tipo: "p",
        texto:
          "Para o jantar com vista, o Cantinho do Forte é a escolha óbvia, mas vale a fila. Outra opção menos lotada é o Bistrô do Mar, com mesas no deck do canal e pôr do sol que parece de cinema.",
      },
    ],
  },
  {
    slug: "passeios-barco",
    titulo: "Passeios de barco em Cabo Frio: o que saber",
    resumo:
      "Tipos de embarcação, melhores horários, o que levar e como evitar passeio turístico-cilada.",
    categoria: "Dicas",
    tags: ["passeio", "barco", "praias"],
    data: "2026-02-28",
    autor: { nome: "Marcos Ribeiro", cargo: "Capitão parceiro" },
    imagem: u("photo-1530541930197-ff16ac917b0e"),
    tempoLeitura: 7,
    conteudo: [
      {
        tipo: "p",
        texto:
          "Quase todo hóspede da pousada acaba fazendo pelo menos um passeio de barco. As águas claras de Cabo Frio e Arraial do Cabo são feitas para isso. Aqui vai um guia honesto para você não cair em pacote ruim.",
      },
      { tipo: "h2", texto: "Tipos de embarcação" },
      {
        tipo: "h3",
        texto: "Escuna",
      },
      {
        tipo: "p",
        texto:
          "Embarcação grande, com 30 a 60 pessoas. Tem música, almoço (em geral cobrado à parte) e roteiro padrão. Boa para famílias e grupos. Preço médio: R$ 80 a R$ 150 por pessoa.",
      },
      { tipo: "h3", texto: "Lancha" },
      {
        tipo: "p",
        texto:
          "Mais cara, mais rápida, mais íntima. Acomoda de 6 a 12 pessoas e permite parar onde a escuna não vai. Vale para casais e grupos pequenos. Preço médio: R$ 350 a R$ 600 por pessoa.",
      },
      { tipo: "h3", texto: "Saveiro" },
      {
        tipo: "p",
        texto:
          "Embarcação tradicional dos pescadores. Mais devagar, mais simples e charmosa. Boa opção para quem quer um passeio mais autêntico, com chance de ver golfinhos. Preço médio: R$ 100 a R$ 180 por pessoa.",
      },
      { tipo: "h2", texto: "Roteiros mais comuns" },
      {
        tipo: "ul",
        itens: [
          "Pontal do Atalaia + Prainhas + Forno + Gruta Azul (4 a 6 horas).",
          "Ilha do Japonês + Forno + Praia do Farol (3 a 5 horas).",
          "Pôr do sol pelo Canal do Itajuru (1h30, ótimo para casais).",
        ],
      },
      {
        tipo: "destaque",
        texto:
          "Sempre confirme com o operador se o passeio inclui parada para mergulho com cilindro ou apenas snorkel — a diferença de preço e experiência é grande.",
      },
      { tipo: "h2", texto: "O que levar" },
      {
        tipo: "ol",
        itens: [
          "Protetor solar biodegradável (importante para a fauna marinha).",
          "Toalha leve, daquelas que secam rápido.",
          "Garrafa de água reutilizável.",
          "Boné, óculos escuros e roupa de banho seca de troca.",
          "Snack pequeno se a embarcação não inclui alimentação.",
        ],
      },
      { tipo: "h2", texto: "Melhores horários" },
      {
        tipo: "p",
        texto:
          "Saídas de manhã (8h às 10h) costumam ter mar mais calmo e luz melhor para fotos. À tarde, o vento aumenta e algumas paradas podem ser canceladas. Para enjoo: tome o remédio 30 minutos antes e evite estômago vazio.",
      },
    ],
  },
  {
    slug: "novidades-2026",
    titulo: "Novidades da Pousada Praia do Forte — Temporada 2026",
    resumo:
      "Reformamos quartos, lançamos pacotes e ampliamos o café da manhã. O que esperar da nova temporada.",
    categoria: "Novidades",
    tags: ["pousada", "novidades", "reforma"],
    data: "2026-02-15",
    autor: { nome: "Família Oliveira", cargo: "Anfitriões" },
    imagem: u("photo-1582719478250-c89cae4dc85b"),
    tempoLeitura: 5,
    conteudo: [
      {
        tipo: "p",
        texto:
          "Depois de dezessete anos recebendo hóspedes em Cabo Frio, a gente sabe que estagnar é o pior caminho. A temporada 2026 chega com uma série de novidades que envolvem desde pequenas reformas até pacotes inéditos. Compartilho aqui o que mudou.",
      },
      { tipo: "h2", texto: "Reforma das suítes Luxo" },
      {
        tipo: "p",
        texto:
          "Os quatro quartos Luxo passaram por reforma completa. Trocamos os colchões por modelos premium, instalamos blackout em todas as janelas e atualizamos os banheiros com chuveiros pressurizados e bancada de mármore. As varandas ganharam móveis novos em madeira tratada e plantas tropicais.",
      },
      { tipo: "h2", texto: "Café da manhã ampliado" },
      {
        tipo: "p",
        texto:
          "A partir de janeiro de 2026, o café passa a ter três opções de tapioca recheada feita na hora, suco verde do dia, e uma seleção semanal de bolos artesanais da Dona Ercília — uma das nossas vizinhas mais queridas. Mantivemos as frutas da estação, os pães caseiros e os queijos da Serra Fluminense.",
      },
      { tipo: "h2", texto: "Pacotes inéditos" },
      {
        tipo: "p",
        texto:
          "Lançamos cinco pacotes pensados para perfis diferentes: Lua de Mel, Família Feliz, Findi Relax, Semana do Mar e Réveillon 2026. Cada um inclui não só as diárias mas experiências curadas — passeios de barco, massagens, decoração especial. A página de pacotes do site tem todos os detalhes.",
      },
      { tipo: "h2", texto: "Sustentabilidade" },
      {
        tipo: "ul",
        itens: [
          "Substituição completa do plástico descartável por alternativas compostáveis.",
          "Sistema de captação de água da chuva para irrigação do jardim.",
          "Painéis solares para aquecer a água dos quartos (instalação concluída em janeiro).",
          "Parceria com cooperativa local de pescadores para o cardápio do café.",
        ],
      },
      {
        tipo: "destaque",
        texto:
          "Para hóspedes recorrentes: criamos o programa Praia do Forte Sempre. A partir da quarta estadia, você ganha um upgrade de quarto sob disponibilidade e late check-out garantido.",
      },
      { tipo: "h2", texto: "Obrigado" },
      {
        tipo: "p",
        texto:
          "Cada uma dessas mudanças nasceu de conversas reais com hóspedes — e dos comentários que vocês deixam nas avaliações. Continuem mandando feedback. A gente lê tudo. Em 2026, esperamos vocês aqui.",
      },
    ],
  },
];

export const categoriasPosts: PostCategoria[] = [
  "Turismo",
  "Gastronomia",
  "Dicas",
  "Novidades",
];

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getPostsRelacionados(slug: string, limite = 3) {
  const atual = getPostBySlug(slug);
  if (!atual) return [];
  return posts
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const aMesma = a.categoria === atual.categoria ? 0 : 1;
      const bMesma = b.categoria === atual.categoria ? 0 : 1;
      if (aMesma !== bMesma) return aMesma - bMesma;
      return a.data < b.data ? 1 : -1;
    })
    .slice(0, limite);
}
