import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BedDouble, Maximize2, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getQuartoBySlug, quartos } from "@/lib/quartos";
import { getAmenityIcon } from "@/lib/amenity-icons";
import { formatCurrency } from "@/lib/utils";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return quartos.map((q) => ({ slug: q.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const quarto = getQuartoBySlug(params.slug);
  if (!quarto) return { title: "Quarto não encontrado" };
  return {
    title: quarto.nome,
    description: quarto.descricaoCurta,
  };
}

export default function RoomDetailPage({ params }: Params) {
  const quarto = getQuartoBySlug(params.slug);
  if (!quarto) notFound();

  return (
    <>
      <section className="pt-24 md:pt-32">
        <div className="container-tight">
          <Link
            href="/quartos"
            className="text-sm text-muted-foreground transition-colors hover:text-brand-ocean"
          >
            ← Todos os quartos
          </Link>
          <div className="mt-6 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <Image
                src={quarto.fotos[0]}
                alt={quarto.nome}
                fill
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
              {quarto.fotos.slice(1, 3).map((src, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted lg:aspect-[16/10]"
                >
                  <Image
                    src={src}
                    alt={`${quarto.nome} — foto ${i + 2}`}
                    fill
                    sizes="(min-width: 1024px) 28vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-tight grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge className="border-transparent bg-brand-ocean/10 text-brand-ocean-dark">
                {quarto.tipo}
              </Badge>
              {quarto.destaque && (
                <Badge className="border-transparent bg-brand-tropical text-white">
                  <Sparkles className="mr-1 h-3 w-3" />
                  Destaque
                </Badge>
              )}
            </div>
            <h1 className="mt-4 font-display text-3xl text-brand-ocean-dark md:text-4xl">
              {quarto.nome}
            </h1>
            <p className="mt-4 text-muted-foreground">{quarto.descricao}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border bg-card p-4">
                <Users className="h-5 w-5 text-brand-ocean" />
                <p className="mt-2 text-xs text-muted-foreground">Capacidade</p>
                <p className="font-medium">até {quarto.capacidade} hóspedes</p>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <BedDouble className="h-5 w-5 text-brand-ocean" />
                <p className="mt-2 text-xs text-muted-foreground">Camas</p>
                <p className="font-medium">{quarto.camas}</p>
              </div>
              <div className="rounded-xl border bg-card p-4">
                <Maximize2 className="h-5 w-5 text-brand-ocean" />
                <p className="mt-2 text-xs text-muted-foreground">Tamanho</p>
                <p className="font-medium">{quarto.tamanho} m²</p>
              </div>
            </div>

            <Separator className="my-10" />

            <h2 className="font-display text-2xl text-brand-ocean-dark">
              Amenidades incluídas
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {quarto.amenidades.map((a) => {
                const Icon = getAmenityIcon(a);
                return (
                  <li
                    key={a}
                    className="flex items-center gap-3 rounded-lg border bg-card p-3 text-sm"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-ocean/10 text-brand-ocean">
                      <Icon className="h-4 w-4" />
                    </span>
                    {a}
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="h-fit rounded-2xl border bg-brand-ocean/5 p-6 lg:sticky lg:top-28">
            <p className="text-xs uppercase tracking-wider text-brand-ocean">
              Tarifa a partir de
            </p>
            <p className="mt-2 font-display text-3xl text-brand-ocean-dark">
              {formatCurrency(quarto.preco)}
              <span className="text-base font-normal text-muted-foreground">
                {" "}
                / noite
              </span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Inclui café da manhã artesanal, Wi-Fi e estacionamento.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-6 h-12 w-full rounded-full bg-brand-ocean text-white shadow-md shadow-brand-ocean/30 hover:bg-brand-ocean-dark"
            >
              <Link href={`/reservas?quarto=${quarto.slug}`}>
                Reservar este quarto
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="mt-3 w-full">
              <Link href="/contato">Tirar dúvidas</Link>
            </Button>
          </aside>
        </div>
      </section>
    </>
  );
}
