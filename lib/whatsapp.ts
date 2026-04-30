import { siteConfig } from "@/components/site-config";
import { quartos } from "@/lib/quartos";

export type WhatsappReservaPayload = {
  id: string;
  hospede: string;
  cpf?: string;
  email: string;
  telefone: string;
  quartoSlug: string;
  checkIn: string; // YYYY-MM-DD or ISO
  checkOut: string;
  noites: number;
  adultos: number;
  criancas: number;
  total: number;
  pedidos?: string;
};

const NUM = siteConfig.contact.whatsappRaw;

function fmtBRL(n: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(n);
}

function fmtDate(s: string) {
  const ymd = s.length >= 10 ? s.slice(0, 10) : s;
  const [y, m, d] = ymd.split("-");
  if (!y || !m || !d) return s;
  return `${d}/${m}/${y}`;
}

export function buildBoasVindasLink() {
  const text = encodeURIComponent(siteConfig.contact.whatsappMessage);
  return `https://wa.me/${NUM}?text=${text}`;
}

export function buildPacoteLink(pacoteNome: string) {
  const text = encodeURIComponent(
    `Olá! Tenho interesse no pacote "${pacoteNome}" da Pousada Praia do Forte. Pode me passar mais detalhes?`
  );
  return `https://wa.me/${NUM}?text=${text}`;
}

export function buildReservaLink(payload: WhatsappReservaPayload) {
  const quartoNome =
    quartos.find((q) => q.slug === payload.quartoSlug)?.nome ??
    payload.quartoSlug;
  const lines = [
    "*Nova reserva — Pousada Praia do Forte*",
    "",
    `*Código:* ${payload.id}`,
    `*Hóspede:* ${payload.hospede}`,
    `*E-mail:* ${payload.email}`,
    `*Telefone:* ${payload.telefone}`,
  ];
  if (payload.cpf) lines.push(`*CPF:* ${payload.cpf}`);
  lines.push(
    "",
    `*Quarto:* ${quartoNome}`,
    `*Check-in:* ${fmtDate(payload.checkIn)}`,
    `*Check-out:* ${fmtDate(payload.checkOut)}`,
    `*Noites:* ${payload.noites}`,
    `*Hóspedes:* ${payload.adultos} adulto(s)${
      payload.criancas ? ` + ${payload.criancas} criança(s)` : ""
    }`,
    "",
    `*Total estimado:* ${fmtBRL(payload.total)}`
  );
  if (payload.pedidos) {
    lines.push("", `*Pedidos:* ${payload.pedidos}`);
  }
  lines.push(
    "",
    "Por favor, confirmem a disponibilidade. Obrigado!"
  );
  return `https://wa.me/${NUM}?text=${encodeURIComponent(lines.join("\n"))}`;
}
