import { siteConfig, whatsappLink } from "@/components/site-config";
import { quartos } from "@/lib/quartos";

export type EmailReserva = {
  id: string;
  hospede: string;
  email: string;
  telefone: string;
  quartoSlug: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string;
  noites: number;
  adultos: number;
  criancas: number;
  total: number;
  pedidos?: string;
};

const COLORS = {
  ocean: "#1E6FA8",
  oceanDark: "#155278",
  sand: "#F5E6C8",
  tropical: "#2D8A4E",
  text: "#0f172a",
  muted: "#64748b",
  border: "#e2e8f0",
  bg: "#f8fafc",
};

function fmtBRL(n: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(n);
}

function fmtDateLong(ymd: string) {
  const [y, m, d] = ymd.split("-");
  const date = new Date(Number(y), Number(m) - 1, Number(d), 12);
  return date.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function quartoNome(slug: string) {
  return quartos.find((q) => q.slug === slug)?.nome ?? slug;
}

export function buildGoogleCalendarLink(reserva: EmailReserva) {
  const startUtc = `${reserva.checkIn.replace(/-/g, "")}T170000Z`; // 14h BRT = 17h UTC
  const endUtc = `${reserva.checkOut.replace(/-/g, "")}T150000Z`; // 12h BRT = 15h UTC
  const text = encodeURIComponent(
    `Estadia · ${siteConfig.name} (${quartoNome(reserva.quartoSlug)})`
  );
  const details = encodeURIComponent(
    `Reserva ${reserva.id} — ${quartoNome(reserva.quartoSlug)}\n` +
      `Check-in a partir das ${siteConfig.hours.checkIn}\n` +
      `Check-out até as ${siteConfig.hours.checkOut}\n\n` +
      `Endereço: ${siteConfig.address.street}, ${siteConfig.address.neighborhood}, ${siteConfig.address.city} — ${siteConfig.address.state}\n` +
      `Telefone: ${siteConfig.contact.phone}\n` +
      `WhatsApp: ${siteConfig.contact.whatsapp}`
  );
  const location = encodeURIComponent(
    `${siteConfig.address.street}, ${siteConfig.address.city} — ${siteConfig.address.state}`
  );
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${startUtc}/${endUtc}&details=${details}&location=${location}`;
}

function header() {
  return `
    <tr>
      <td style="background:${COLORS.oceanDark};padding:32px 24px;border-radius:12px 12px 0 0;text-align:center;color:#ffffff;font-family:Georgia,'Times New Roman',serif">
        <table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0">
          <tr>
            <td style="background:#ffffff20;width:48px;height:48px;border-radius:24px;text-align:center;vertical-align:middle">
              <span style="font-size:28px;line-height:48px;display:inline-block">⚓</span>
            </td>
            <td style="padding-left:14px;color:#ffffff;font-size:22px;font-weight:bold;letter-spacing:0.5px">
              Pousada Praia do Forte
            </td>
          </tr>
        </table>
        <p style="margin:14px 0 0 0;font-family:Helvetica,Arial,sans-serif;font-size:13px;color:#F5E6C8;letter-spacing:1px;text-transform:uppercase">
          Cabo Frio · RJ
        </p>
      </td>
    </tr>
  `;
}

function footer() {
  return `
    <tr>
      <td style="background:${COLORS.bg};padding:24px;border-radius:0 0 12px 12px;color:${COLORS.muted};font-family:Helvetica,Arial,sans-serif;font-size:12px;line-height:1.6;text-align:center">
        <p style="margin:0 0 6px 0">
          <strong style="color:${COLORS.text}">Pousada Praia do Forte</strong><br>
          ${siteConfig.address.street} · ${siteConfig.address.neighborhood}<br>
          ${siteConfig.address.city} — ${siteConfig.address.state} · CEP ${siteConfig.address.zip}
        </p>
        <p style="margin:6px 0">
          ${siteConfig.contact.phone} ·
          <a href="${whatsappLink}" style="color:${COLORS.tropical};text-decoration:none">WhatsApp ${siteConfig.contact.whatsapp}</a> ·
          <a href="mailto:${siteConfig.contact.email}" style="color:${COLORS.ocean};text-decoration:none">${siteConfig.contact.email}</a>
        </p>
        <p style="margin:14px 0 0 0;font-size:11px;color:${COLORS.muted}">
          Você está recebendo este e-mail porque fez uma reserva conosco.
        </p>
      </td>
    </tr>
  `;
}

function shell(content: string, preheader: string) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pousada Praia do Forte</title>
</head>
<body style="margin:0;padding:0;background:#eef2f7;font-family:Helvetica,Arial,sans-serif;color:${COLORS.text}">
<div style="display:none;overflow:hidden;line-height:1px;opacity:0;max-height:0;max-width:0">${preheader}</div>
<table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="background:#eef2f7">
  <tr>
    <td align="center" style="padding:24px 12px">
      <table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0" width="600" style="max-width:600px;background:#ffffff;border-radius:12px;box-shadow:0 8px 24px -12px rgba(15,23,42,0.15)">
        ${header()}
        ${content}
        ${footer()}
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

function detailsTable(reserva: EmailReserva) {
  return `
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid ${COLORS.border};border-radius:8px;font-family:Helvetica,Arial,sans-serif;font-size:14px;color:${COLORS.text}">
      ${row("Código da reserva", `<code style="font-family:Menlo,Consolas,monospace;background:${COLORS.bg};padding:2px 8px;border-radius:4px">${reserva.id}</code>`)}
      ${row("Quarto", quartoNome(reserva.quartoSlug))}
      ${row("Check-in", `${fmtDateLong(reserva.checkIn)}<br><span style="color:${COLORS.muted};font-size:12px">a partir das ${siteConfig.hours.checkIn}</span>`)}
      ${row("Check-out", `${fmtDateLong(reserva.checkOut)}<br><span style="color:${COLORS.muted};font-size:12px">até as ${siteConfig.hours.checkOut}</span>`)}
      ${row("Noites", String(reserva.noites))}
      ${row(
        "Hóspedes",
        `${reserva.adultos} adulto(s)${reserva.criancas ? ` + ${reserva.criancas} criança(s)` : ""}`
      )}
      ${row("Hóspede titular", `${reserva.hospede}<br><span style="color:${COLORS.muted};font-size:12px">${reserva.email} · ${reserva.telefone}</span>`)}
      ${reserva.pedidos ? row("Pedidos especiais", reserva.pedidos) : ""}
      <tr>
        <td colspan="2" style="padding:14px 16px;background:${COLORS.ocean};color:#ffffff;border-radius:0 0 8px 8px;font-size:18px;font-weight:bold">
          <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
            <tr>
              <td style="font-weight:normal">Total estimado</td>
              <td align="right" style="font-weight:bold;font-size:22px">${fmtBRL(reserva.total)}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  `;
}

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:12px 16px;border-bottom:1px solid ${COLORS.border};color:${COLORS.muted};font-size:12px;text-transform:uppercase;letter-spacing:0.5px;width:40%;vertical-align:top">${label}</td>
      <td style="padding:12px 16px;border-bottom:1px solid ${COLORS.border};color:${COLORS.text};font-weight:600">${value}</td>
    </tr>
  `;
}

function buttonLink(href: string, label: string, color = COLORS.ocean) {
  return `<a href="${href}" target="_blank" style="display:inline-block;background:${color};color:#ffffff;padding:14px 28px;border-radius:9999px;text-decoration:none;font-weight:bold;font-size:14px">${label}</a>`;
}

export function buildConfirmationEmail(reserva: EmailReserva): {
  subject: string;
  html: string;
  text: string;
} {
  const calendarLink = buildGoogleCalendarLink(reserva);
  const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${siteConfig.address.coords.lat},${siteConfig.address.coords.lng}`;

  const content = `
    <tr>
      <td style="padding:32px 28px;font-family:Helvetica,Arial,sans-serif;color:${COLORS.text}">
        <p style="margin:0;color:${COLORS.tropical};font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase">Reserva confirmada</p>
        <h1 style="margin:8px 0 16px 0;font-family:Georgia,serif;font-size:28px;color:${COLORS.oceanDark};line-height:1.2">
          Olá, ${reserva.hospede.split(" ")[0]} — sua estadia está garantida!
        </h1>
        <p style="margin:0 0 18px 0;font-size:15px;line-height:1.6;color:${COLORS.text}">
          Recebemos sua reserva e estamos animados para receber você na Pousada Praia do Forte.
          Confira abaixo todos os detalhes e adicione as datas no seu calendário.
        </p>

        ${detailsTable(reserva)}

        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin-top:24px">
          <tr>
            <td align="center" style="padding:8px 0">
              ${buttonLink(calendarLink, "Adicionar ao Google Calendar", COLORS.ocean)}
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:8px 0">
              ${buttonLink(directionsLink, "Abrir rota no Google Maps", COLORS.tropical)}
            </td>
          </tr>
        </table>

        <h2 style="margin:32px 0 8px 0;font-family:Georgia,serif;font-size:20px;color:${COLORS.oceanDark}">Instruções de check-in</h2>
        <ul style="margin:0;padding-left:20px;font-size:14px;line-height:1.8;color:${COLORS.text}">
          <li><strong>Horário:</strong> a partir das ${siteConfig.hours.checkIn} (early check-in sob disponibilidade).</li>
          <li><strong>Endereço:</strong> ${siteConfig.address.street}, ${siteConfig.address.neighborhood} — ${siteConfig.address.city}/${siteConfig.address.state}.</li>
          <li><strong>Documento:</strong> traga RG ou passaporte do hóspede titular.</li>
          <li><strong>Estacionamento:</strong> privativo gratuito dentro da pousada.</li>
        </ul>

        <h2 style="margin:32px 0 8px 0;font-family:Georgia,serif;font-size:20px;color:${COLORS.oceanDark}">Como chegar</h2>
        <ul style="margin:0;padding-left:20px;font-size:14px;line-height:1.8;color:${COLORS.text}">
          <li><strong>De carro:</strong> ~165 km do Rio (BR-101 + RJ-106 / Via Lagos), 2h30.</li>
          <li><strong>De ônibus:</strong> Rodoviária de Cabo Frio · 8 min de táxi.</li>
          <li><strong>De avião:</strong> Aeroporto de Cabo Frio (CFB) · 15 min de transfer.</li>
        </ul>

        <div style="margin-top:32px;padding:18px 20px;background:${COLORS.bg};border-radius:10px;border-left:4px solid ${COLORS.ocean}">
          <p style="margin:0 0 6px 0;font-size:12px;font-weight:bold;color:${COLORS.oceanDark};text-transform:uppercase;letter-spacing:0.5px">Contatos de emergência</p>
          <p style="margin:0;font-size:14px;color:${COLORS.text};line-height:1.6">
            Recepção 24h: <strong>${siteConfig.contact.phone}</strong><br>
            WhatsApp: <a href="${whatsappLink}" style="color:${COLORS.tropical};text-decoration:none"><strong>${siteConfig.contact.whatsapp}</strong></a><br>
            E-mail: <a href="mailto:${siteConfig.contact.email}" style="color:${COLORS.ocean};text-decoration:none">${siteConfig.contact.email}</a>
          </p>
        </div>

        <p style="margin:28px 0 0 0;font-size:14px;line-height:1.6;color:${COLORS.text}">
          Qualquer dúvida ou ajuste, é só responder este e-mail ou nos chamar no WhatsApp.<br>
          Até breve!<br><br>
          <em>Equipe Pousada Praia do Forte · Cabo Frio</em>
        </p>
      </td>
    </tr>
  `;

  const subject = `Reserva confirmada · ${reserva.id} · Pousada Praia do Forte`;
  const html = shell(
    content,
    `Sua reserva ${reserva.id} está garantida — chegamos te receber em ${fmtDateLong(reserva.checkIn)}.`
  );
  const text = `Olá ${reserva.hospede.split(" ")[0]},

Sua reserva foi confirmada na Pousada Praia do Forte!

Código: ${reserva.id}
Quarto: ${quartoNome(reserva.quartoSlug)}
Check-in: ${fmtDateLong(reserva.checkIn)} (a partir das ${siteConfig.hours.checkIn})
Check-out: ${fmtDateLong(reserva.checkOut)} (até as ${siteConfig.hours.checkOut})
Hóspedes: ${reserva.adultos} adulto(s)${reserva.criancas ? ` + ${reserva.criancas} criança(s)` : ""}
Total estimado: ${fmtBRL(reserva.total)}

Endereço: ${siteConfig.address.street}, ${siteConfig.address.neighborhood} — ${siteConfig.address.city}/${siteConfig.address.state}
Telefone: ${siteConfig.contact.phone}
WhatsApp: ${siteConfig.contact.whatsapp}

Adicionar ao Google Calendar:
${calendarLink}

Equipe Pousada Praia do Forte`;

  return { subject, html, text };
}

export function buildReminderEmail(reserva: EmailReserva): {
  subject: string;
  html: string;
  text: string;
} {
  const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${siteConfig.address.coords.lat},${siteConfig.address.coords.lng}`;

  const content = `
    <tr>
      <td style="padding:32px 28px;font-family:Helvetica,Arial,sans-serif;color:${COLORS.text}">
        <p style="margin:0;color:${COLORS.ocean};font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase">Lembrete · 24h para o check-in</p>
        <h1 style="margin:8px 0 16px 0;font-family:Georgia,serif;font-size:28px;color:${COLORS.oceanDark};line-height:1.2">
          Tudo pronto para receber você amanhã, ${reserva.hospede.split(" ")[0]}!
        </h1>
        <p style="margin:0 0 18px 0;font-size:15px;line-height:1.6;color:${COLORS.text}">
          Estamos quase lá. Confira os detalhes finais e nos avise se precisar de transfer
          ou de qualquer coisa antes da chegada.
        </p>

        ${detailsTable(reserva)}

        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin-top:24px">
          <tr>
            <td align="center" style="padding:8px 0">
              ${buttonLink(directionsLink, "Como chegar", COLORS.ocean)}
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:8px 0">
              ${buttonLink(whatsappLink, "Falar conosco no WhatsApp", "#25D366")}
            </td>
          </tr>
        </table>

        <h2 style="margin:32px 0 8px 0;font-family:Georgia,serif;font-size:20px;color:${COLORS.oceanDark}">Checklist da viagem</h2>
        <ul style="margin:0;padding-left:20px;font-size:14px;line-height:1.8;color:${COLORS.text}">
          <li>Documento com foto do hóspede titular</li>
          <li>Roupas leves e protetor solar (Cabo Frio costuma estar ensolarada)</li>
          <li>Carregador / adaptador (tomadas padrão Brasil)</li>
          <li>Boa disposição para conhecer a Praia do Forte logo na chegada 🏖️</li>
        </ul>

        <p style="margin:28px 0 0 0;font-size:14px;line-height:1.6;color:${COLORS.text}">
          Já estamos preparando seu quarto. Boa viagem!<br><br>
          <em>Equipe Pousada Praia do Forte</em>
        </p>
      </td>
    </tr>
  `;

  const subject = `⏳ Faltam 24h para sua chegada na Pousada Praia do Forte`;
  const html = shell(content, `Tudo pronto para receber você em ${fmtDateLong(reserva.checkIn)}.`);
  const text = `Olá ${reserva.hospede.split(" ")[0]}, faltam 24h para sua chegada!\n\nReserva: ${reserva.id}\nQuarto: ${quartoNome(reserva.quartoSlug)}\nCheck-in: ${fmtDateLong(reserva.checkIn)} a partir das ${siteConfig.hours.checkIn}\n\nQualquer coisa, fale conosco no WhatsApp ${siteConfig.contact.whatsapp}.\n\nEquipe Pousada Praia do Forte`;

  return { subject, html, text };
}

export function buildPostStayEmail(
  reserva: EmailReserva,
  reviewUrl = "https://g.page/r/pousada-praia-do-forte/review"
): { subject: string; html: string; text: string } {
  const content = `
    <tr>
      <td style="padding:32px 28px;font-family:Helvetica,Arial,sans-serif;color:${COLORS.text}">
        <p style="margin:0;color:${COLORS.tropical};font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase">Obrigado pela visita</p>
        <h1 style="margin:8px 0 16px 0;font-family:Georgia,serif;font-size:28px;color:${COLORS.oceanDark};line-height:1.2">
          ${reserva.hospede.split(" ")[0]}, foi um prazer receber você!
        </h1>
        <p style="margin:0 0 18px 0;font-size:15px;line-height:1.6;color:${COLORS.text}">
          Esperamos que cada momento em Cabo Frio tenha sido especial. Sua opinião
          ajuda a melhorar nosso serviço e orienta outros viajantes.
        </p>

        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin:24px 0">
          <tr>
            <td align="center" style="padding:8px 0">
              ${buttonLink(reviewUrl, "★ ★ ★ ★ ★  Avaliar a estadia", COLORS.tropical)}
            </td>
          </tr>
        </table>

        <div style="margin:24px 0;padding:18px 20px;background:${COLORS.bg};border-radius:10px;border-left:4px solid ${COLORS.tropical}">
          <p style="margin:0 0 6px 0;font-size:13px;color:${COLORS.muted}">
            Volte em até 60 dias e ganhe <strong style="color:${COLORS.oceanDark}">15% OFF</strong> na sua próxima estadia.
            Use o código <code style="background:${COLORS.sand};padding:2px 8px;border-radius:4px;color:${COLORS.oceanDark};font-weight:bold">VOLTA15</code> ao reservar pelo nosso site.
          </p>
        </div>

        <p style="margin:24px 0 0 0;font-size:14px;line-height:1.6;color:${COLORS.text}">
          Até breve em Cabo Frio,<br>
          <em>Equipe Pousada Praia do Forte</em>
        </p>
      </td>
    </tr>
  `;

  const subject = `Obrigado pela estadia · ${siteConfig.name}`;
  const html = shell(
    content,
    "Esperamos que cada momento tenha sido especial — adoraríamos saber sua opinião."
  );
  const text = `Olá ${reserva.hospede.split(" ")[0]},\n\nObrigado por se hospedar conosco! Sua avaliação significa muito.\n\nDeixe sua avaliação: ${reviewUrl}\n\nVolte em até 60 dias com o código VOLTA15 e ganhe 15% OFF.\n\nEquipe Pousada Praia do Forte`;

  return { subject, html, text };
}
