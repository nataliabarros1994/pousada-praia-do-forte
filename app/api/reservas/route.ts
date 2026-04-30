import { NextResponse } from "next/server";
import { differenceInCalendarDays, parseISO } from "date-fns";
import { Resend } from "resend";
import { quartos } from "@/lib/quartos";
import { reservaSchema, type ReservaSaved } from "@/lib/reserva-schema";
import { buildConfirmationEmail } from "@/lib/email-templates";
import { siteConfig } from "@/components/site-config";

export const runtime = "nodejs";

function generateId() {
  return `PPF-${Date.now().toString(36).toUpperCase()}`;
}

async function trySendConfirmation(reserva: ReservaSaved) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { sent: false, mocked: true };
  try {
    const resend = new Resend(key);
    const { subject, html, text } = buildConfirmationEmail(reserva);
    const { error } = await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL ??
        "Pousada Praia do Forte <onboarding@resend.dev>",
      to: [reserva.email],
      replyTo: process.env.RESEND_REPLY_TO ?? siteConfig.contact.email,
      subject,
      html,
      text,
      headers: { "X-Entity-Ref-ID": reserva.id },
    });
    if (error) return { sent: false, error: error.message };
    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "erro Resend",
    };
  }
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const parsed = reservaSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validação falhou.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }
  const data = parsed.data;

  const quarto = quartos.find((q) => q.slug === data.quartoSlug);
  if (!quarto) {
    return NextResponse.json(
      { error: "Quarto não encontrado." },
      { status: 404 }
    );
  }

  const checkIn = parseISO(data.checkIn);
  const checkOut = parseISO(data.checkOut);
  const noites = Math.max(differenceInCalendarDays(checkOut, checkIn), 0);
  if (noites <= 0) {
    return NextResponse.json(
      { error: "Check-out deve ser após check-in." },
      { status: 400 }
    );
  }

  if (data.adultos + data.criancas > quarto.capacidade) {
    return NextResponse.json(
      {
        error: `O quarto ${quarto.nome} acomoda até ${quarto.capacidade} hóspedes.`,
      },
      { status: 400 }
    );
  }

  const subtotal = quarto.preco * noites;
  const total = Math.round(subtotal * 1.05);

  const reserva: ReservaSaved = {
    ...data,
    id: generateId(),
    noites,
    diaria: quarto.preco,
    total,
    status: "pendente",
    criadaEm: new Date().toISOString(),
  };

  const emailResult = await trySendConfirmation(reserva);

  return NextResponse.json(
    {
      ok: true,
      reserva,
      email: emailResult,
      persisted: false,
    },
    { status: 201 }
  );
}
