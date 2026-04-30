export type TipoQuarto = "Standard" | "Luxo" | "Suíte";

export type Quarto = {
  id: string;
  slug: string;
  nome: string;
  tipo: TipoQuarto;
  descricao: string;
  descricaoCurta: string;
  preco: number;
  capacidade: number;
  camas: string;
  tamanho: number;
  fotos: string[];
  amenidades: string[];
  destaque: boolean;
};

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const quartos: Quarto[] = [
  {
    id: "1",
    slug: "standard",
    nome: "Standard",
    tipo: "Standard",
    descricaoCurta:
      "Quarto aconchegante com cama de casal e o essencial para um descanso tranquilo.",
    descricao:
      "Quarto confortável com decoração em tons claros e o essencial para um descanso tranquilo. A 200m da Praia do Forte e do centro de Cabo Frio, é a escolha perfeita para casais que buscam praticidade e conforto.",
    preco: 250,
    capacidade: 2,
    camas: "1 cama de casal",
    tamanho: 18,
    fotos: [
      u("photo-1611892440504-42a792e24d32"),
      u("photo-1551882547-ff40c63fe5fa"),
      u("photo-1582719478250-c89cae4dc85b"),
    ],
    amenidades: [
      "Wi-Fi gratuito",
      "Ar-condicionado",
      "TV Smart",
      "Banheiro privativo",
      "Frigobar",
      "Café da manhã incluso",
    ],
    destaque: false,
  },
  {
    id: "2",
    slug: "standard-twin",
    nome: "Standard Twin",
    tipo: "Standard",
    descricaoCurta:
      "Duas camas de solteiro para amigos viajando juntos, com toda a estrutura standard.",
    descricao:
      "Ideal para amigos ou colegas em viagem de negócios. Duas camas de solteiro confortáveis, ar-condicionado silencioso e iluminação independente em cada lado.",
    preco: 280,
    capacidade: 2,
    camas: "2 camas de solteiro",
    tamanho: 20,
    fotos: [
      u("photo-1551882547-ff40c63fe5fa"),
      u("photo-1566073771259-6a8506099945"),
      u("photo-1582719478250-c89cae4dc85b"),
    ],
    amenidades: [
      "Wi-Fi gratuito",
      "Ar-condicionado",
      "TV Smart",
      "Banheiro privativo",
      "Frigobar",
      "Mesa de trabalho",
      "Café da manhã incluso",
    ],
    destaque: false,
  },
  {
    id: "3",
    slug: "luxo",
    nome: "Luxo",
    tipo: "Luxo",
    descricaoCurta:
      "Vista privilegiada para o jardim tropical com varanda e frigobar premium.",
    descricao:
      "Quarto luxuoso com varanda privativa voltada para o jardim tropical. Decoração assinada, mobiliário em madeira nobre e atenção em cada detalhe. Roupa de cama 400 fios.",
    preco: 380,
    capacidade: 2,
    camas: "1 cama queen + sofá",
    tamanho: 28,
    fotos: [
      u("photo-1631049307264-da0ec9d70304"),
      u("photo-1590490360182-c33d57733427"),
      u("photo-1611892440504-42a792e24d32"),
    ],
    amenidades: [
      "Wi-Fi de alta velocidade",
      "Ar-condicionado split",
      'TV Smart 50"',
      "Frigobar premium",
      "Varanda privativa",
      "Vista jardim tropical",
      "Cofre digital",
      "Cápsulas de café",
      "Café da manhã incluso",
    ],
    destaque: true,
  },
  {
    id: "4",
    slug: "luxo-vista-mar",
    nome: "Luxo Vista Mar",
    tipo: "Luxo",
    descricaoCurta:
      "Varanda com vista panorâmica do mar e banheira de imersão para dois.",
    descricao:
      "Suíte de luxo com varanda voltada para o oceano e banheira de imersão para dois. Amenities premium e roupões de algodão egípcio. A escolha perfeita para uma escapada romântica em Cabo Frio.",
    preco: 520,
    capacidade: 2,
    camas: "1 cama king",
    tamanho: 35,
    fotos: [
      u("photo-1564501049412-61c2a3083791"),
      u("photo-1631049035115-22a99f8e89a4"),
      u("photo-1631049307264-da0ec9d70304"),
    ],
    amenidades: [
      "Wi-Fi de alta velocidade",
      "Ar-condicionado split",
      'TV Smart 55"',
      "Frigobar premium",
      "Banheira de imersão",
      "Varanda vista mar",
      "Roupões e chinelos",
      "Cápsulas Nespresso",
      "Cofre digital",
      "Café da manhã incluso",
    ],
    destaque: true,
  },
  {
    id: "5",
    slug: "suite-familia",
    nome: "Suíte Família",
    tipo: "Suíte",
    descricaoCurta:
      "Dois quartos, sala de estar e cozinha americana — perfeito para famílias.",
    descricao:
      "Suíte ampla com dois dormitórios, sala de estar integrada à cozinha americana e dois banheiros. Conforto de apartamento com toda a estrutura da pousada e atendimento dedicado para crianças.",
    preco: 620,
    capacidade: 5,
    camas: "1 cama de casal + 2 camas de solteiro",
    tamanho: 55,
    fotos: [
      u("photo-1591088398332-8a7791972843"),
      u("photo-1582719478250-c89cae4dc85b"),
      u("photo-1611892440504-42a792e24d32"),
    ],
    amenidades: [
      "Wi-Fi gratuito",
      "Ar-condicionado split (2)",
      'TV Smart 50"',
      "Cozinha americana equipada",
      "Sala de estar",
      "2 banheiros",
      "Frigobar",
      "Berço sob solicitação",
      "Brinquedos infantis",
      "Café da manhã incluso",
    ],
    destaque: false,
  },
  {
    id: "6",
    slug: "suite-master",
    nome: "Suíte Master",
    tipo: "Suíte",
    descricaoCurta:
      "Jacuzzi privativa, vista 360° e quarto amplo — a experiência mais exclusiva.",
    descricao:
      "A joia da Pousada Praia do Forte. Suíte master de 70m² com jacuzzi privativa, terraço com vista 360° para o mar e o jardim, e mordomia personalizada 24 horas. Welcome drink premium e café da manhã servido na suíte.",
    preco: 850,
    capacidade: 3,
    camas: "1 cama king + 1 cama de solteiro",
    tamanho: 70,
    fotos: [
      u("photo-1602002418082-a4443e081dd1"),
      u("photo-1631049321456-fbb2ca16d80f"),
      u("photo-1631049035115-22a99f8e89a4"),
    ],
    amenidades: [
      "Wi-Fi de alta velocidade",
      "Ar-condicionado split",
      'TV Smart 65"',
      "Adega climatizada",
      "Jacuzzi privativa",
      "Terraço vista 360°",
      "Cofre digital",
      "Mordomia 24h",
      "Welcome drink premium",
      "Café da manhã na suíte",
    ],
    destaque: true,
  },
];

export function getQuartoBySlug(slug: string): Quarto | undefined {
  return quartos.find((q) => q.slug === slug);
}

export const tiposQuarto: readonly TipoQuarto[] = [
  "Standard",
  "Luxo",
  "Suíte",
] as const;

export const faixasPreco = [
  { id: "all", label: "Qualquer preço", min: 0, max: Infinity },
  { id: "ate-300", label: "Até R$300", min: 0, max: 300 },
  { id: "300-500", label: "R$300 — R$500", min: 300, max: 500 },
  { id: "500-700", label: "R$500 — R$700", min: 500, max: 700 },
  { id: "acima-700", label: "Acima de R$700", min: 700, max: Infinity },
] as const;

export const faixasCapacidade = [
  { id: "all", label: "Qualquer capacidade", min: 1, max: Infinity },
  { id: "1-2", label: "1 a 2 hóspedes", min: 1, max: 2 },
  { id: "3-4", label: "3 a 4 hóspedes", min: 3, max: 4 },
  { id: "5-mais", label: "5 ou mais hóspedes", min: 5, max: Infinity },
] as const;

export type FaixaPrecoId = (typeof faixasPreco)[number]["id"];
export type FaixaCapacidadeId = (typeof faixasCapacidade)[number]["id"];
