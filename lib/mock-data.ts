import { quartos } from "@/lib/quartos";

export type ReservaStatus = "confirmada" | "pendente" | "cancelada";

export type Reserva = {
  id: string;
  hospede: string;
  email: string;
  telefone: string;
  quartoSlug: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  noites: number;
  adultos: number;
  criancas: number;
  total: number;
  status: ReservaStatus;
  criadaEm: string; // ISO
  pedidos?: string;
};

export type RoomStatus = "disponivel" | "ocupado" | "manutencao";

const TODAY = "2026-04-29";

function nights(checkIn: string, checkOut: string) {
  const a = new Date(checkIn);
  const b = new Date(checkOut);
  return Math.max(
    Math.round((b.getTime() - a.getTime()) / (24 * 60 * 60 * 1000)),
    1
  );
}

function priceFor(slug: string) {
  return quartos.find((q) => q.slug === slug)?.preco ?? 250;
}

function buildReserva(
  partial: Omit<Reserva, "noites" | "total" | "criadaEm"> & {
    criadaEm?: string;
  }
): Reserva {
  const n = nights(partial.checkIn, partial.checkOut);
  const subtotal = priceFor(partial.quartoSlug) * n;
  const total = Math.round(subtotal * 1.05);
  return {
    ...partial,
    noites: n,
    total,
    criadaEm: partial.criadaEm ?? new Date().toISOString(),
  };
}

export const reservasMock: Reserva[] = [
  buildReserva({
    id: "PPF-001",
    hospede: "Mariana Costa",
    email: "mariana.costa@example.com",
    telefone: "(21) 98876-1234",
    quartoSlug: "standard",
    checkIn: "2026-04-15",
    checkOut: "2026-04-18",
    adultos: 2,
    criancas: 0,
    status: "confirmada",
    criadaEm: "2026-03-20T10:14:00.000Z",
  }),
  buildReserva({
    id: "PPF-002",
    hospede: "Rafael Mendes",
    email: "rafael.m@example.com",
    telefone: "(11) 99812-7654",
    quartoSlug: "luxo",
    checkIn: "2026-04-22",
    checkOut: "2026-04-25",
    adultos: 2,
    criancas: 0,
    status: "confirmada",
    criadaEm: "2026-03-30T15:00:00.000Z",
    pedidos: "Andar alto, decoração de aniversário.",
  }),
  buildReserva({
    id: "PPF-003",
    hospede: "Família Albuquerque",
    email: "albuquerque@example.com",
    telefone: "(31) 99655-1212",
    quartoSlug: "suite-familia",
    checkIn: "2026-04-30",
    checkOut: "2026-05-04",
    adultos: 2,
    criancas: 2,
    status: "confirmada",
    criadaEm: "2026-04-02T09:20:00.000Z",
    pedidos: "Berço para bebê de 1 ano.",
  }),
  buildReserva({
    id: "PPF-004",
    hospede: "Júlia Pereira",
    email: "julia.pereira@example.com",
    telefone: "(48) 98711-3322",
    quartoSlug: "luxo-vista-mar",
    checkIn: "2026-05-01",
    checkOut: "2026-05-03",
    adultos: 2,
    criancas: 0,
    status: "pendente",
    criadaEm: "2026-04-25T11:42:00.000Z",
  }),
  buildReserva({
    id: "PPF-005",
    hospede: "Carlos Eduardo Santos",
    email: "ceduardo@example.com",
    telefone: "(21) 99888-5544",
    quartoSlug: "suite-master",
    checkIn: "2026-05-02",
    checkOut: "2026-05-05",
    adultos: 2,
    criancas: 1,
    status: "confirmada",
    criadaEm: "2026-04-10T14:00:00.000Z",
    pedidos: "Champagne na chegada.",
  }),
  buildReserva({
    id: "PPF-006",
    hospede: "Ana e Bruno Lopes",
    email: "anabruno@example.com",
    telefone: "(85) 99701-2233",
    quartoSlug: "luxo-vista-mar",
    checkIn: "2026-05-03",
    checkOut: "2026-05-06",
    adultos: 2,
    criancas: 0,
    status: "confirmada",
    criadaEm: "2026-04-12T08:30:00.000Z",
  }),
  buildReserva({
    id: "PPF-007",
    hospede: "Patrícia Silva",
    email: "psilva@example.com",
    telefone: "(11) 99655-7711",
    quartoSlug: "standard-twin",
    checkIn: "2026-05-04",
    checkOut: "2026-05-06",
    adultos: 2,
    criancas: 0,
    status: "confirmada",
    criadaEm: "2026-04-15T16:21:00.000Z",
  }),
  buildReserva({
    id: "PPF-008",
    hospede: "Marta e Paulo Vieira",
    email: "mpvieira@example.com",
    telefone: "(41) 99777-8899",
    quartoSlug: "standard",
    checkIn: "2026-05-06",
    checkOut: "2026-05-09",
    adultos: 2,
    criancas: 0,
    status: "pendente",
    criadaEm: "2026-04-26T19:00:00.000Z",
  }),
  buildReserva({
    id: "PPF-009",
    hospede: "Roberto Lima",
    email: "rlima@example.com",
    telefone: "(11) 98555-3344",
    quartoSlug: "suite-master",
    checkIn: "2026-05-10",
    checkOut: "2026-05-13",
    adultos: 2,
    criancas: 0,
    status: "confirmada",
    criadaEm: "2026-04-05T12:00:00.000Z",
  }),
  buildReserva({
    id: "PPF-010",
    hospede: "Família Tavares",
    email: "tavares@example.com",
    telefone: "(51) 98998-1010",
    quartoSlug: "suite-familia",
    checkIn: "2026-05-15",
    checkOut: "2026-05-22",
    adultos: 2,
    criancas: 3,
    status: "confirmada",
    criadaEm: "2026-04-01T10:00:00.000Z",
    pedidos: "Café da manhã servido às 9h.",
  }),
  buildReserva({
    id: "PPF-011",
    hospede: "Bruna e Igor Nunes",
    email: "binunes@example.com",
    telefone: "(31) 99811-4455",
    quartoSlug: "luxo",
    checkIn: "2026-05-20",
    checkOut: "2026-05-24",
    adultos: 2,
    criancas: 0,
    status: "pendente",
    criadaEm: "2026-04-27T08:00:00.000Z",
  }),
  buildReserva({
    id: "PPF-012",
    hospede: "Diogo Ramos",
    email: "diogor@example.com",
    telefone: "(21) 99655-9988",
    quartoSlug: "standard",
    checkIn: "2026-05-25",
    checkOut: "2026-05-27",
    adultos: 1,
    criancas: 0,
    status: "confirmada",
    criadaEm: "2026-04-18T11:11:00.000Z",
  }),
  buildReserva({
    id: "PPF-013",
    hospede: "Helena Martins",
    email: "hmartins@example.com",
    telefone: "(81) 98700-2244",
    quartoSlug: "luxo-vista-mar",
    checkIn: "2026-06-01",
    checkOut: "2026-06-05",
    adultos: 2,
    criancas: 0,
    status: "confirmada",
    criadaEm: "2026-04-14T17:00:00.000Z",
  }),
  buildReserva({
    id: "PPF-014",
    hospede: "Paulo César Andrade",
    email: "pcandrade@example.com",
    telefone: "(31) 99888-7766",
    quartoSlug: "suite-master",
    checkIn: "2026-06-10",
    checkOut: "2026-06-15",
    adultos: 2,
    criancas: 0,
    status: "pendente",
    criadaEm: "2026-04-26T13:45:00.000Z",
  }),
  buildReserva({
    id: "PPF-015",
    hospede: "Rita e Olavo Macedo",
    email: "macedo@example.com",
    telefone: "(48) 98700-1234",
    quartoSlug: "standard-twin",
    checkIn: "2026-06-12",
    checkOut: "2026-06-14",
    adultos: 2,
    criancas: 0,
    status: "confirmada",
    criadaEm: "2026-04-22T10:00:00.000Z",
  }),
  buildReserva({
    id: "PPF-016",
    hospede: "Felipe Souza",
    email: "felipes@example.com",
    telefone: "(85) 99700-3456",
    quartoSlug: "luxo",
    checkIn: "2026-03-05",
    checkOut: "2026-03-08",
    adultos: 2,
    criancas: 0,
    status: "confirmada",
    criadaEm: "2026-02-15T09:00:00.000Z",
  }),
  buildReserva({
    id: "PPF-017",
    hospede: "Tatiana Borges",
    email: "tborges@example.com",
    telefone: "(11) 99654-3322",
    quartoSlug: "standard",
    checkIn: "2026-02-12",
    checkOut: "2026-02-15",
    adultos: 1,
    criancas: 0,
    status: "cancelada",
    criadaEm: "2026-01-20T14:00:00.000Z",
    pedidos: "Cancelado por motivo familiar.",
  }),
  buildReserva({
    id: "PPF-018",
    hospede: "Eduardo e Camila Reis",
    email: "ecreis@example.com",
    telefone: "(21) 99811-7700",
    quartoSlug: "suite-familia",
    checkIn: "2026-01-22",
    checkOut: "2026-01-28",
    adultos: 2,
    criancas: 2,
    status: "confirmada",
    criadaEm: "2025-12-10T16:00:00.000Z",
  }),
  buildReserva({
    id: "PPF-019",
    hospede: "Fernanda Cruz",
    email: "fcruz@example.com",
    telefone: "(31) 99888-1212",
    quartoSlug: "luxo-vista-mar",
    checkIn: "2025-12-15",
    checkOut: "2025-12-22",
    adultos: 2,
    criancas: 0,
    status: "confirmada",
    criadaEm: "2025-10-30T08:00:00.000Z",
  }),
  buildReserva({
    id: "PPF-020",
    hospede: "José Luiz Cardoso",
    email: "jlcardoso@example.com",
    telefone: "(41) 98700-1111",
    quartoSlug: "suite-master",
    checkIn: "2025-11-20",
    checkOut: "2025-11-25",
    adultos: 2,
    criancas: 0,
    status: "confirmada",
    criadaEm: "2025-10-01T11:00:00.000Z",
  }),
];

export const statusQuartoMock: Record<string, RoomStatus> = {
  standard: "disponivel",
  "standard-twin": "ocupado",
  luxo: "disponivel",
  "luxo-vista-mar": "ocupado",
  "suite-familia": "disponivel",
  "suite-master": "manutencao",
};

export function nomeDoQuarto(slug: string) {
  return quartos.find((q) => q.slug === slug)?.nome ?? slug;
}

export function isFutureOrToday(dateStr: string, today = TODAY) {
  return dateStr >= today;
}

export function isInRange(dateStr: string, start: string, end: string) {
  return dateStr >= start && dateStr <= end;
}

export const HOJE = TODAY;
