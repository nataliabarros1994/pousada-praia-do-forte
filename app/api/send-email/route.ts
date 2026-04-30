import { NextResponse } from "next/server";
import { Resend } from "resend";
import { emailRequestSchema } from "@/lib/reserva-schema";
import {
  buildConfirmationEmail,
  buildPostStayEmail,
  buildReminderEmail,
} from "@/lib/email-templates";
import { siteConfig } from "@/components/site-config";

export const runtime = "nodejs";

function getClient() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const parsed = emailRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Payload inválido.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { template, to, reserva, reviewUrl } = parsed.data;
  const destinatario = to ?? reserva.email;

  const builders = {
    confirmacao: () => buildConfirmationEmail(reserva),
    lembrete: () => buildReminderEmail(reserva),
    "pos-estadia": () => buildPostStayEmail(reserva, reviewUrl),
  };
  const { subject, html, text } = builders[template]();

  const resend = getClient();
  const from =
    process.env.RESEND_FROM_EMAIL ?? "Pousada Praia do Forte <onboarding@resend.dev>";
  const replyTo = process.env.RESEND_REPLY_TO ?? siteConfig.contact.email;

  if (!resend) {
    return NextResponse.json(
      {
        ok: true,
        sent: false,
        mocked: true,
        message:
          "RESEND_API_KEY não configurada. E-mail não foi enviado, mas o template foi gerado.",
        preview: { subject, to: destinatario, from },
      },
      { status: 200 }
    );
  }

  try {
    const { data, error } = await resend.emails.send({
      from,
      to: [destinatario],
      replyTo,
      subject,
      html,
      text,
      headers: { "X-Entity-Ref-ID": reserva.id },
    });
    if (error) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true, sent: true, id: data?.id ?? null });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Erro inesperado." },
      { status: 500 }
    );
  }
}
