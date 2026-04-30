import type { Metadata } from "next";
import Link from "next/link";
import {
  Bus,
  Car,
  Clock,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Plane,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig, whatsappLink } from "@/components/site-config";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Pousada Praia do Forte em Cabo Frio. Endereço, telefone, WhatsApp, e-mail, mapa, como chegar e perguntas frequentes.",
};

const transports = [
  {
    icon: Car,
    title: "De carro",
    distance: "~165 km do Rio · 2h30",
    description:
      "Pegue a BR-101 sentido Norte e depois a RJ-106 (Via Lagos). Estacionamento privativo gratuito na pousada.",
  },
  {
    icon: Bus,
    title: "De ônibus",
    distance: "Rodoviária Cabo Frio · 8 min",
    description:
      "Linhas regulares saindo do Rio (Novo Rio) e de São Paulo (Tietê) para Cabo Frio. Transfer cortesia mediante reserva.",
  },
  {
    icon: Plane,
    title: "De avião",
    distance: "Aeroporto de Cabo Frio (CFB) · 15 min",
    description:
      "Voos diretos de São Paulo, Belo Horizonte e Brasília. Oferecemos transfer privativo do aeroporto à pousada.",
  },
];

const faq = [
  {
    q: "Qual o horário de check-in e check-out?",
    a: "O check-in é a partir das 14h e o check-out até as 12h. Tentamos atender pedidos de early check-in e late check-out conforme disponibilidade — basta avisar com antecedência.",
  },
  {
    q: "A pousada aceita pets?",
    a: "Aceitamos pets de pequeno porte (até 10 kg) em quartos pré-determinados, mediante taxa de higienização de R$ 80 por estadia. Solicite a disponibilidade no momento da reserva.",
  },
  {
    q: "Tem estacionamento?",
    a: "Sim. Oferecemos estacionamento privativo gratuito, com vagas cobertas e câmeras de segurança 24h, para todos os hóspedes.",
  },
  {
    q: "O café da manhã está incluso? Qual o horário?",
    a: "Sim, o café da manhã artesanal está incluso em todas as diárias. Servimos das 7h às 10h30 no jardim, com pães da casa, frutas tropicais, bolos, queijos e geleias da Região dos Lagos.",
  },
  {
    q: "Como funciona a política de cancelamento?",
    a: "Cancelamentos com mais de 48h de antecedência da chegada têm reembolso integral. Entre 48h e 24h, cobramos a primeira diária. Após esse prazo ou em caso de no-show, é cobrada a estadia completa.",
  },
  {
    q: "Quais são as formas de pagamento?",
    a: "Aceitamos Pix (com 5% de desconto), cartões de crédito (em até 6x sem juros) e débito, e transferência bancária. Para reservas internacionais, aceitamos pagamento na chegada em moeda local.",
  },
];

const mapSrc = `https://maps.google.com/maps?q=${siteConfig.address.coords.lat},${siteConfig.address.coords.lng}&z=15&t=m&output=embed`;
const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${siteConfig.address.coords.lat},${siteConfig.address.coords.lng}`;

export default function ContatoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contato"
        title="Fale com a Praia do Forte"
        description="Estamos disponíveis todos os dias para ajudar você a planejar sua estadia em Cabo Frio. Escolha o canal que preferir."
        image="/images/cafe-manha.jpg"
      />

      {/* Form + Info */}
      <section className="py-20">
        <div className="container-tight grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <aside className="space-y-4">
            <InfoCard
              icon={Phone}
              accent="ocean"
              eyebrow="Telefone"
              value={siteConfig.contact.phone}
              href={`tel:${siteConfig.contact.phoneRaw}`}
            />
            <InfoCard
              icon={MessageCircle}
              accent="tropical"
              eyebrow="WhatsApp"
              value={siteConfig.contact.whatsapp}
              href={whatsappLink}
              external
            />
            <InfoCard
              icon={Mail}
              accent="sand"
              eyebrow="E-mail"
              value={siteConfig.contact.email}
              href={`mailto:${siteConfig.contact.email}`}
            />

            <div className="rounded-2xl border bg-card p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-ocean/10 text-brand-ocean">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Endereço
                  </p>
                  <p className="mt-1 font-medium leading-relaxed">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.neighborhood}
                    <br />
                    {siteConfig.address.city} — {siteConfig.address.state}
                    <br />
                    CEP {siteConfig.address.zip}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border bg-brand-ocean/5 p-6">
              <div className="flex items-center gap-2 text-brand-ocean-dark">
                <Clock className="h-4 w-4" />
                <p className="text-xs font-semibold uppercase tracking-wider">
                  Horário de atendimento
                </p>
              </div>
              <p className="mt-3 text-sm text-foreground/90">
                {siteConfig.hours.atendimento}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {siteConfig.hours.receptionLabel} para hóspedes.
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-brand-ocean/10 pt-4 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">Check-in</dt>
                  <dd className="font-medium">
                    a partir das {siteConfig.hours.checkIn}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Check-out</dt>
                  <dd className="font-medium">
                    até às {siteConfig.hours.checkOut}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>

          <div className="rounded-2xl border bg-card p-6 shadow-sm md:p-10">
            <h2 className="font-display text-2xl text-brand-ocean-dark">
              Envie sua mensagem
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Respondemos em até 1 hora durante o horário de atendimento.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Mapa + Como chegar */}
      <section className="bg-muted/40 py-20">
        <div className="container-tight">
          <SectionHeading
            eyebrow="Localização"
            title="Como chegar até a Pousada Praia do Forte"
            description="A 200m da Praia do Forte, em Cabo Frio. Veja o mapa e as melhores rotas para chegar até nós."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="overflow-hidden rounded-2xl border shadow-md">
              <iframe
                src={mapSrc}
                title={`Mapa: ${siteConfig.address.street}, ${siteConfig.address.city}`}
                className="h-[420px] w-full"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="space-y-4">
              {transports.map((t) => (
                <article
                  key={t.title}
                  className="rounded-2xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-ocean/10 text-brand-ocean">
                      <t.icon className="h-5 w-5" />
                    </span>
                    <div className="flex-1">
                      <p className="font-display text-lg text-brand-ocean-dark">
                        {t.title}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-brand-tropical">
                        {t.distance}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {t.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
              <Link
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border-2 border-brand-ocean bg-brand-ocean px-5 py-4 text-sm font-semibold text-white shadow-md shadow-brand-ocean/30 transition-all hover:-translate-y-0.5 hover:bg-brand-ocean-dark"
              >
                <Navigation className="h-4 w-4" />
                Abrir rota no Google Maps
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container-tight">
          <SectionHeading
            eyebrow="FAQ"
            title="Perguntas frequentes"
            description="As dúvidas que mais recebemos. Não encontrou o que procurava? Fale com a gente pelo formulário ou WhatsApp."
          />
          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border bg-card p-2 shadow-sm md:p-4">
            <Accordion type="single" collapsible defaultValue="0">
              {faq.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={String(i)}
                  className="border-b last:border-b-0"
                >
                  <AccordionTrigger className="px-3 py-4 text-left font-medium text-brand-ocean-dark hover:no-underline md:px-4">
                    <span className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-ocean/10 text-brand-ocean">
                        <HelpCircle className="h-4 w-4" />
                      </span>
                      {item.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-3 pb-5 text-sm leading-relaxed text-muted-foreground md:px-4">
                    <span className="ml-10 block">{item.a}</span>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoCard({
  icon: Icon,
  accent,
  eyebrow,
  value,
  href,
  external,
}: {
  icon: React.ComponentType<{ className?: string }>;
  accent: "ocean" | "tropical" | "sand";
  eyebrow: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  const accentClass = {
    ocean: "bg-brand-ocean/10 text-brand-ocean",
    tropical: "bg-brand-tropical/10 text-brand-tropical",
    sand: "bg-brand-sand text-brand-ocean-dark",
  }[accent];

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group block rounded-2xl border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-ocean/30 hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${accentClass}`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {eyebrow}
          </p>
          <p className="font-medium text-foreground transition-colors group-hover:text-brand-ocean-dark">
            {value}
          </p>
        </div>
      </div>
    </a>
  );
}
