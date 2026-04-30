export type CategoriaGaleria =
  | "quartos"
  | "area-externa"
  | "gastronomia"
  | "praia";

export type AspectoFoto = "square" | "portrait" | "landscape" | "wide";

export type FotoGaleria = {
  id: string;
  src: string;
  alt: string;
  categoria: CategoriaGaleria;
  aspecto: AspectoFoto;
};

const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const fotosGaleria: FotoGaleria[] = [
  {
    id: "1",
    src: u("photo-1507525428034-b723cf961d3e"),
    alt: "Praia paradisíaca em Cabo Frio ao amanhecer com águas cristalinas",
    categoria: "praia",
    aspecto: "wide",
  },
  {
    id: "2",
    src: u("photo-1519046904884-53103b34b206"),
    alt: "Pôr do sol dourado refletindo no mar da Praia do Forte",
    categoria: "praia",
    aspecto: "portrait",
  },
  {
    id: "3",
    src: u("photo-1505142468610-359e7d316be0"),
    alt: "Areia branca fininha e mar azul-turquesa de Cabo Frio",
    categoria: "praia",
    aspecto: "landscape",
  },
  {
    id: "4",
    src: u("photo-1611892440504-42a792e24d32"),
    alt: "Quarto Standard com cama de casal e luz natural",
    categoria: "quartos",
    aspecto: "landscape",
  },
  {
    id: "5",
    src: u("photo-1631049307264-da0ec9d70304"),
    alt: "Suíte Luxo com decoração assinada e mobiliário em madeira nobre",
    categoria: "quartos",
    aspecto: "portrait",
  },
  {
    id: "6",
    src: u("photo-1564501049412-61c2a3083791"),
    alt: "Suíte Master com varanda voltada para o oceano",
    categoria: "quartos",
    aspecto: "wide",
  },
  {
    id: "7",
    src: u("photo-1495474472287-4d71bcdd2085"),
    alt: "Café da manhã com frutas tropicais frescas e pães artesanais",
    categoria: "gastronomia",
    aspecto: "landscape",
  },
  {
    id: "8",
    src: u("photo-1567620905732-2d1ec7ab7445"),
    alt: "Mesa de café da manhã com bolos caseiros e geleias",
    categoria: "gastronomia",
    aspecto: "square",
  },
  {
    id: "9",
    src: u("photo-1517248135467-4c7edcad34c4"),
    alt: "Restaurante interno com decoração rústica e iluminação aconchegante",
    categoria: "gastronomia",
    aspecto: "portrait",
  },
  {
    id: "10",
    src: u("photo-1566073771259-6a8506099945"),
    alt: "Lobby aconchegante da pousada com móveis em palha natural",
    categoria: "area-externa",
    aspecto: "landscape",
  },
  {
    id: "11",
    src: u("photo-1542718610-a1d656d1884c"),
    alt: "Piscina principal com deck de madeira e espreguiçadeiras",
    categoria: "area-externa",
    aspecto: "wide",
  },
  {
    id: "12",
    src: u("photo-1571003123894-1f0594d2b5d9"),
    alt: "Jardim tropical com palmeiras e área de descanso ao ar livre",
    categoria: "area-externa",
    aspecto: "portrait",
  },
];

export const categoriasGaleria = [
  { value: "todos", label: "Todos" },
  { value: "quartos", label: "Quartos" },
  { value: "area-externa", label: "Área Externa" },
  { value: "gastronomia", label: "Gastronomia" },
  { value: "praia", label: "Praia" },
] as const;

export type FiltroCategoria = (typeof categoriasGaleria)[number]["value"];
