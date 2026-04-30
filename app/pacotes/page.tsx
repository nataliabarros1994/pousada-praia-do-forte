import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PacoteCountdown } from "@/components/sections/pacote-countdown";
import { siteConfig, whatsappLink } from "@/components/site-config";
import { pacotes } from "@/lib/pacotes";

export const metadata: Metadata = {
  title: "Pacotes e ofertas especiais",
  description: `Pacotes temáticos e ofertas com desconto na ${siteConfig.name} — lua de mel, família, réveillon e mais. Tudo em Cabo Frio.`,
  openGraph: {
    title: `Pacotes · ${siteConfig.name}`,
    description: `Pacotes especiais e ofertas com desconto na ${siteConfig.name}, em Cabo Frio.`,
  },
};

const formatador = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

export default function PacotesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-16 md:pt-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-ocean-dark via-brand-ocean to-brand-ocean-light" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.18), transparent 35%), radial-gradient(circle at 80% 60%, rgba(245,230,200,0.22), transparent 40%)",
          }}
        />
        <div className="container-tight py-20 text-white md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand ring-1 ring-white/20">
            <Sparkles className="h-3.5 w-3.5" />
            Ofertas Especiais
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl text-balance md:text-5xl">
            Pacotes pensados para cada tipo de viagem
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/85 md:text-lg">
            Combinamos diárias, experiências e mimos numa única reserva. Escolha
            o que combina com o seu momento — e venha vivê-lo em Cabo Frio.
          </p>
        </div>
      </section>

      <section className="container-tight py-16 md:py-20">
        <div className="grid gap-8 md:grid-cols-2">
          {pacotes.map((p) => {
            const desconto = Math.round(
              ((p.precoNormal - p.precoDesconto) / p.precoNormal) * 100
            );
            return (
              <article
                key={p.id}
                className="group relative flex flex-col overflow-hidden rounded-3xl border bg-card shadow-sm transition hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={p.imagem}
                    alt={p.nome}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-brand-ocean px-3 py-1 text-xs font-semibold text-white shadow-md">
                    {p.badge}
                  </span>
                  <span className="absolute right-4 top-4 inline-flex items-center rounded-full bg-brand-tropical px-3 py-1 text-xs font-semibold text-white shadow-md">
                    -{desconto}%
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <h2 className="font-display text-2xl text-balance md:text-3xl">
                    {p.nome}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {p.descricao}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm">
                    {p.inclusos.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-tropical/10 text-brand-tropical">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <PacoteCountdown validade={p.validade} />
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">
                          A partir de
                        </p>
                        <div className="mt-1 flex items-baseline gap-2">
                          <span className="font-display text-3xl text-ocean-900">
                            {formatador.format(p.precoDesconto)}
                          </span>
                          <span className="text-sm text-muted-foreground line-through">
                            {formatador.format(p.precoNormal)}
                          </span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="hidden sm:inline-flex">
                        Pacote completo
                      </Badge>
                    </div>

                    <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                      <Button
                        asChild
                        className="h-11 flex-1 rounded-full bg-brand-ocean text-white shadow-md shadow-brand-ocean/30 hover:bg-brand-ocean-dark"
                      >
                        <Link href={`/reservas?pacote=${p.slug}`}>
                          Reservar pacote
                        </Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="h-11 rounded-full"
                      >
                        <a
                          href={`https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
                            `Olá! Quero saber mais sobre o pacote ${p.nome}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="mr-2 h-4 w-4" />
                          Tirar dúvidas
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <section className="mt-20 overflow-hidden rounded-3xl border bg-gradient-to-br from-sand-50 via-white to-ocean-50 p-8 shadow-sm md:p-12">
          <div className="grid gap-8 md:grid-cols-[2fr_1fr] md:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ocean-600">
                Não achou o ideal?
              </span>
              <h2 className="mt-3 font-display text-3xl text-balance md:text-4xl">
                Personalize seu pacote com a gente
              </h2>
              <p className="mt-4 max-w-xl text-base text-muted-foreground">
                Aniversário, viagem corporativa, retiro de yoga, casamento na
                praia — fale com a recepção e desenhamos uma proposta sob
                medida, com fornecedores parceiros e desconto especial para a
                pousada.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full bg-brand-tropical text-white shadow-md shadow-brand-tropical/30 hover:bg-brand-tropical-dark"
              >
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Falar no WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full">
                <Link href="/contato">Enviar mensagem por e-mail</Link>
              </Button>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}
