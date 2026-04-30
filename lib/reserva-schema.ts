import { z } from "zod";

export const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
export const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const reservaSchema = z.object({
  hospede: z.string().min(2),
  email: z.string().email(),
  telefone: z.string().min(8),
  cpf: z.string().regex(cpfRegex).optional(),
  quartoSlug: z.string().min(1),
  checkIn: z.string().regex(dateRegex, "use YYYY-MM-DD"),
  checkOut: z.string().regex(dateRegex, "use YYYY-MM-DD"),
  adultos: z.coerce.number().int().min(1).max(8),
  criancas: z.coerce.number().int().min(0).max(6),
  pedidos: z.string().max(2000).optional(),
});

export type ReservaInput = z.infer<typeof reservaSchema>;

export type ReservaSaved = ReservaInput & {
  id: string;
  noites: number;
  diaria: number;
  total: number;
  status: "confirmada" | "pendente" | "cancelada";
  criadaEm: string;
};

export const emailRequestSchema = z.object({
  template: z.enum(["confirmacao", "lembrete", "pos-estadia"]),
  to: z.string().email().optional(),
  reserva: z
    .object({
      id: z.string(),
      hospede: z.string(),
      email: z.string().email(),
      telefone: z.string(),
      quartoSlug: z.string(),
      checkIn: z.string().regex(dateRegex),
      checkOut: z.string().regex(dateRegex),
      noites: z.number().int().min(1),
      adultos: z.number().int().min(1),
      criancas: z.number().int().min(0),
      total: z.number().min(0),
      pedidos: z.string().optional(),
    })
    .strict(),
  reviewUrl: z.string().url().optional(),
});

export type EmailRequest = z.infer<typeof emailRequestSchema>;
