export type PacoteBadge = "Mais vendido" | "Últimas vagas" | "Novo" | "Imperdível" | "Exclusivo";

export type Pacote = {
  id: string;
  slug: string;
  nome: string;
  descricao: string;
  inclusos: string[];
  precoNormal: number;
  precoDesconto: number;
  validade: string; // ISO date
  imagem: string;
  badge: PacoteBadge;
  destaque?: boolean;
};

const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const pacotes: Pacote[] = [
  {
    id: "1",
    slug: "lua-de-mel",
    nome: "Lua de Mel",
    descricao:
      "Três noites românticas na Suíte Master com jantar à luz de velas, decoração especial e café da manhã servido na suíte. Para começar (ou recomeçar) a vida juntos.",
    inclusos: [
      "3 noites na Suíte Master",
      "Jantar romântico para 2 pessoas",
      "Decoração especial no quarto",
      "Café da manhã servido na suíte",
      "Welcome drink premium",
      "Late check-out até as 14h",
    ],
    precoNormal: 3600,
    precoDesconto: 2800,
    validade: "2026-06-30T23:59:59-03:00",
    imagem: u("photo-1602002418082-a4443e081dd1"),
    badge: "Exclusivo",
    destaque: true,
  },
  {
    id: "2",
    slug: "familia-feliz",
    nome: "Família Feliz",
    descricao:
      "Quatro noites na Suíte Família com passeio de barco para 4 pessoas pela costa de Cabo Frio e café da manhã artesanal incluso. Diversão garantida para todas as idades.",
    inclusos: [
      "4 noites na Suíte Família",
      "Passeio de barco para 4 pessoas",
      "Café da manhã para toda a família",
      "Kit infantil de boas-vindas",
      "Berço sob solicitação",
      "Estacionamento privativo",
    ],
    precoNormal: 4100,
    precoDesconto: 3200,
    validade: "2026-07-31T23:59:59-03:00",
    imagem: u("photo-1591088398332-8a7791972843"),
    badge: "Mais vendido",
    destaque: true,
  },
  {
    id: "3",
    slug: "findi-relax",
    nome: "Findi Relax",
    descricao:
      "Duas noites no quarto Luxo com massagem relaxante para o casal e late check-out às 16h. O reset que sua semana pede.",
    inclusos: [
      "2 noites no quarto Luxo",
      "Massagem relaxante para 2 pessoas (50min)",
      "Late check-out até as 16h",
      "Café da manhã artesanal",
      "Acesso à piscina e bar molhado",
    ],
    precoNormal: 1750,
    precoDesconto: 1400,
    validade: "2026-05-31T23:59:59-03:00",
    imagem: u("photo-1564501049412-61c2a3083791"),
    badge: "Últimas vagas",
  },
  {
    id: "4",
    slug: "semana-do-mar",
    nome: "Semana do Mar",
    descricao:
      "Sete noites no quarto Standard com bicicleta inclusa para todo o período e tour guiado pelos pontos turísticos da cidade. Para quem quer Cabo Frio sem pressa.",
    inclusos: [
      "7 noites no quarto Standard",
      "Bicicleta de uso livre",
      "Tour guiado pela cidade (4h)",
      "Café da manhã artesanal",
      "Wi-Fi de alta velocidade",
      "Mapa de roteiros locais",
    ],
    precoNormal: 2450,
    precoDesconto: 2100,
    validade: "2026-08-31T23:59:59-03:00",
    imagem: u("photo-1505142468610-359e7d316be0"),
    badge: "Novo",
  },
  {
    id: "5",
    slug: "reveillon-2026",
    nome: "Réveillon 2026",
    descricao:
      "Três noites com festa de Réveillon na pousada, jantar especial servido pelo nosso chef, brinde com espumante à meia-noite e queima de fogos vista mar.",
    inclusos: [
      "3 noites (29/12 a 01/01)",
      "Festa de Réveillon na pousada",
      "Jantar especial assinado pelo chef",
      "Brinde com espumante à meia-noite",
      "Queima de fogos vista mar",
      "Café da manhã do dia 1º servido até as 12h",
    ],
    precoNormal: 5800,
    precoDesconto: 4500,
    validade: "2026-11-30T23:59:59-03:00",
    imagem: u("photo-1519046904884-53103b34b206"),
    badge: "Imperdível",
    destaque: true,
  },
];

export function getPacoteBySlug(slug: string) {
  return pacotes.find((p) => p.slug === slug);
}
