import Link from "next/link";
import {
  Anchor,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { allNav, siteConfig } from "@/components/site-config";

const socials = [
  {
    label: "Instagram",
    href: siteConfig.social.instagram,
    icon: Instagram,
  },
  {
    label: "Facebook",
    href: siteConfig.social.facebook,
    icon: Facebook,
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${siteConfig.contact.whatsappRaw}`,
    icon: MessageCircle,
  },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-brand-ocean-dark text-white">
      <div className="h-1 w-full bg-gradient-to-r from-brand-tropical via-brand-sand to-brand-ocean-light" />

      <div className="container-tight py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 font-display text-xl font-semibold"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-sand text-brand-ocean-dark shadow-lg">
                <Anchor className="h-5 w-5" aria-hidden />
              </span>
              Pousada Praia do Forte
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/80">
              Pousada boutique em Cabo Frio, RJ. Refúgio à beira-mar a poucos
              passos da Praia do Forte, com café da manhã artesanal, jardim
              tropical e atendimento que cuida de cada detalhe da sua estadia.
            </p>

            <div className="mt-7 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={`${s.label} da Pousada Praia do Forte`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:bg-brand-sand hover:text-brand-ocean-dark"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-brand-sand">
              Links rápidos
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/85">
              {allNav.map((item) => (
                <li key={item.href}>
                  <Link
                    className="inline-flex items-center gap-2 transition-colors hover:text-brand-sand"
                    href={item.href}
                  >
                    <span
                      aria-hidden
                      className="h-1 w-1 rounded-full bg-brand-tropical"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  className="inline-flex items-center gap-2 font-medium text-brand-sand transition-colors hover:text-white"
                  href="/reservas"
                >
                  <span
                    aria-hidden
                    className="h-1 w-1 rounded-full bg-brand-tropical"
                  />
                  Reserve Agora
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-brand-sand">
              Fale conosco
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-sand" />
                <span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.neighborhood} ·{" "}
                  {siteConfig.address.city} — {siteConfig.address.state}
                  <br />
                  CEP {siteConfig.address.zip}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand-sand" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\D/g, "")}`}
                  className="transition-colors hover:text-brand-sand"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-brand-tropical" />
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-brand-sand"
                >
                  WhatsApp · {siteConfig.contact.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand-sand" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-brand-sand"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-brand-sand">
                <Clock className="h-4 w-4" />
                <p className="text-xs font-semibold uppercase tracking-wider">
                  Horários
                </p>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-xs text-white/60">Check-in</dt>
                  <dd className="font-medium">
                    a partir das {siteConfig.hours.checkIn}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-white/60">Check-out</dt>
                  <dd className="font-medium">
                    até às {siteConfig.hours.checkOut}
                  </dd>
                </div>
              </dl>
              <p className="mt-3 text-xs text-white/60">
                {siteConfig.hours.receptionLabel}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 md:flex-row">
          <p>
            © {new Date().getFullYear()} Pousada Praia do Forte. Todos os
            direitos reservados.
          </p>
          <p>CNPJ 00.000.000/0001-00 · Cabo Frio — RJ</p>
        </div>
      </div>
    </footer>
  );
}
