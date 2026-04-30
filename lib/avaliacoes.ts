export type AvaliacaoCategoria =
  | "limpeza"
  | "localizacao"
  | "atendimento"
  | "cafe"
  | "custoBeneficio";

export type Avaliacao = {
  id: string;
  nome: string;
  cidade: string;
  data: string; // ISO yyyy-mm-dd
  quarto: string;
  notas: Record<AvaliacaoCategoria, number>; // 1..5
  comentario: string;
  fotoUrl?: string;
};

export const categoriasLabels: Record<AvaliacaoCategoria, string> = {
  limpeza: "Limpeza",
  localizacao: "Localização",
  atendimento: "Atendimento",
  cafe: "Café da manhã",
  custoBeneficio: "Custo-benefício",
};

export const avaliacoes: Avaliacao[] = [
  {
    id: "av-001",
    nome: "Marina Oliveira",
    cidade: "São Paulo — SP",
    data: "2026-04-12",
    quarto: "Luxo Vista Mar",
    notas: { limpeza: 5, localizacao: 5, atendimento: 5, cafe: 5, custoBeneficio: 4 },
    comentario:
      "Pousada impecável. Quarto amplo, cama maravilhosa e a varanda com vista pro mar foi o que mais nos encantou. O café da manhã tem bolo caseiro, frutas da estação e tapioca na hora. Já estamos planejando voltar.",
  },
  {
    id: "av-002",
    nome: "Rafael Souza",
    cidade: "Belo Horizonte — MG",
    data: "2026-04-05",
    quarto: "Suíte Master",
    notas: { limpeza: 5, localizacao: 5, atendimento: 5, cafe: 5, custoBeneficio: 5 },
    comentario:
      "Comemoramos 10 anos de casamento e a equipe preparou o quarto com pétalas e espumante sem a gente nem pedir formalmente — só comentei na hora da reserva. A jacuzzi é sensacional e a vista 360° vale cada centavo.",
  },
  {
    id: "av-003",
    nome: "Júlia Andrade",
    cidade: "Curitiba — PR",
    data: "2026-03-28",
    quarto: "Standard",
    notas: { limpeza: 5, localizacao: 5, atendimento: 5, cafe: 5, custoBeneficio: 5 },
    comentario:
      "Fui sozinha para uma semana de descanso e me senti totalmente segura. O quarto é simples mas muito bem cuidado. A 200m da Praia do Forte mesmo, dá pra ir a pé tranquilamente.",
  },
  {
    id: "av-004",
    nome: "Família Costa",
    cidade: "Florianópolis — SC",
    data: "2026-03-20",
    quarto: "Suíte Família",
    notas: { limpeza: 5, localizacao: 4, atendimento: 5, cafe: 5, custoBeneficio: 4 },
    comentario:
      "Viajamos com dois filhos pequenos e a estrutura familiar foi um achado. A cozinha americana ajudou muito nas refeições rápidas e a piscina rendeu várias horas de diversão. Recomendo demais para famílias.",
  },
  {
    id: "av-005",
    nome: "Carlos Mendes",
    cidade: "Brasília — DF",
    data: "2026-03-15",
    quarto: "Luxo",
    notas: { limpeza: 5, localizacao: 4, atendimento: 5, cafe: 4, custoBeneficio: 4 },
    comentario:
      "Excelente custo-benefício. Quarto novo, ar-condicionado potente e atendimento muito atencioso. Único ponto de atenção é que a varanda dá pro jardim, não pro mar — mas o jardim é lindo também.",
  },
  {
    id: "av-006",
    nome: "Beatriz Lima",
    cidade: "Salvador — BA",
    data: "2026-03-08",
    quarto: "Standard Twin",
    notas: { limpeza: 5, localizacao: 5, atendimento: 5, cafe: 5, custoBeneficio: 5 },
    comentario:
      "Fui com uma amiga e adoramos. Camas confortáveis, banheiro limpíssimo e a recepção 24h salvou a gente quando chegamos tarde. O café tem várias opções e a equipe lembra do seu nome no segundo dia.",
  },
  {
    id: "av-007",
    nome: "Pedro e Ana",
    cidade: "Rio de Janeiro — RJ",
    data: "2026-02-22",
    quarto: "Luxo Vista Mar",
    notas: { limpeza: 5, localizacao: 5, atendimento: 4, cafe: 5, custoBeneficio: 4 },
    comentario:
      "Curtimos um findi de aniversário. A pousada é charmosa e bem cuidada. Acordar com o som das ondas é uma experiência diferente. Levaria meia estrela do atendimento por uma demora no check-in, mas no resto foi perfeito.",
  },
  {
    id: "av-008",
    nome: "Luciana Ferreira",
    cidade: "Porto Alegre — RS",
    data: "2026-02-14",
    quarto: "Suíte Master",
    notas: { limpeza: 5, localizacao: 5, atendimento: 5, cafe: 5, custoBeneficio: 4 },
    comentario:
      "Fugi do frio do Sul direto pro paraíso. A Suíte Master tem espaço pra dançar, banheira para relaxar e uma vista que parece quadro. O preço é alto mas entrega tudo o que promete e mais.",
  },
  {
    id: "av-009",
    nome: "Thiago Albuquerque",
    cidade: "Recife — PE",
    data: "2026-02-03",
    quarto: "Standard",
    notas: { limpeza: 4, localizacao: 5, atendimento: 5, cafe: 4, custoBeneficio: 5 },
    comentario:
      "Boa relação entre preço e qualidade. Quarto enxuto mas tem tudo o que precisa. A localização é o ponto forte: 200 metros e você está na praia. Voltarei com a família na próxima.",
  },
  {
    id: "av-010",
    nome: "Camila Rocha",
    cidade: "Goiânia — GO",
    data: "2026-01-28",
    quarto: "Luxo",
    notas: { limpeza: 5, localizacao: 5, atendimento: 5, cafe: 5, custoBeneficio: 5 },
    comentario:
      "A pousada é como aquelas casas de avó, mas com requinte. Decoração com bom gosto, jardim cheio de plantas tropicais e café da manhã que você levanta cedo só pra aproveitar. Saí descansada de verdade.",
  },
  {
    id: "av-011",
    nome: "Roberto e Helena",
    cidade: "Campinas — SP",
    data: "2026-01-18",
    quarto: "Suíte Família",
    notas: { limpeza: 5, localizacao: 5, atendimento: 5, cafe: 5, custoBeneficio: 4 },
    comentario:
      "Levamos os netos e foi nossa primeira viagem em família após a pandemia. A equipe tratou cada um com carinho, da criança de 4 anos ao senhor de 78. Eternamente gratos.",
  },
  {
    id: "av-012",
    nome: "Fernanda Pires",
    cidade: "Vitória — ES",
    data: "2026-01-09",
    quarto: "Luxo Vista Mar",
    notas: { limpeza: 5, localizacao: 5, atendimento: 5, cafe: 4, custoBeneficio: 4 },
    comentario:
      "Vista de cinema e quarto silencioso (importante para quem dorme leve como eu). Café tem variedade de pães e geleias caseiras. Apenas o suco poderia ter mais opções de fruta, mas é detalhe.",
  },
  {
    id: "av-013",
    nome: "Gustavo Martins",
    cidade: "Fortaleza — CE",
    data: "2025-12-22",
    quarto: "Standard Twin",
    notas: { limpeza: 5, localizacao: 4, atendimento: 5, cafe: 4, custoBeneficio: 5 },
    comentario:
      "Fui em uma viagem de trabalho e a pousada superou um hotel. Wi-Fi rápido, mesa pra trabalhar e silêncio durante o dia. À noite, jantar em um dos restaurantes que a recepção indicou — todos excelentes.",
  },
  {
    id: "av-014",
    nome: "Patrícia e Bruno",
    cidade: "Niterói — RJ",
    data: "2025-12-10",
    quarto: "Suíte Master",
    notas: { limpeza: 5, localizacao: 5, atendimento: 5, cafe: 5, custoBeneficio: 5 },
    comentario:
      "Já voltamos três vezes. É a nossa pousada favorita do Rio de Janeiro inteiro. A família que administra entende de hospitalidade de verdade — sem firula, só carinho e competência.",
  },
  {
    id: "av-015",
    nome: "Eduardo Nunes",
    cidade: "Manaus — AM",
    data: "2025-11-30",
    quarto: "Luxo",
    notas: { limpeza: 5, localizacao: 5, atendimento: 5, cafe: 5, custoBeneficio: 4 },
    comentario:
      "Atravessei o país pra conhecer Cabo Frio e a pousada foi parte essencial dessa experiência. Indicaram passeios de barco, restaurantes locais e até um lugar pra ver o pôr do sol que ninguém comenta. Gente que ama o que faz.",
  },
];

export type AvaliacoesResumo = {
  total: number;
  notaMedia: number;
  distribuicao: Record<1 | 2 | 3 | 4 | 5, number>;
  porCategoria: Record<AvaliacaoCategoria, number>;
};

export function calcularResumo(lista: Avaliacao[]): AvaliacoesResumo {
  const total = lista.length || 1;
  const distribuicao: Record<1 | 2 | 3 | 4 | 5, number> = {
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0,
  };
  const categorias: Record<AvaliacaoCategoria, number> = {
    limpeza: 0, localizacao: 0, atendimento: 0, cafe: 0, custoBeneficio: 0,
  };
  let somaMedias = 0;

  for (const av of lista) {
    const valores = Object.values(av.notas);
    const media = valores.reduce((a, b) => a + b, 0) / valores.length;
    somaMedias += media;
    const arredondada = Math.round(media) as 1 | 2 | 3 | 4 | 5;
    distribuicao[arredondada]++;
    (Object.keys(categorias) as AvaliacaoCategoria[]).forEach((k) => {
      categorias[k] += av.notas[k];
    });
  }

  return {
    total: lista.length,
    notaMedia: somaMedias / total,
    distribuicao,
    porCategoria: {
      limpeza: categorias.limpeza / total,
      localizacao: categorias.localizacao / total,
      atendimento: categorias.atendimento / total,
      cafe: categorias.cafe / total,
      custoBeneficio: categorias.custoBeneficio / total,
    },
  };
}
