import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, MessageSquareQuote, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ReadingProgress } from "@/components/sections/reading-progress";
import { ShareButtons } from "@/components/sections/share-buttons";
import { siteConfig } from "@/components/site-config";
import {
  PostBloco,
  getPostBySlug,
  getPostsRelacionados,
  posts,
} from "@/lib/posts";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Artigo não encontrado" };
  return {
    title: post.titulo,
    description: post.resumo,
    openGraph: {
      title: post.titulo,
      description: post.resumo,
      images: [post.imagem],
      type: "article",
      publishedTime: post.data,
      authors: [post.autor.nome],
    },
  };
}

const comentariosMock = [
  {
    nome: "Renata B.",
    data: "2026-04-22",
    texto:
      "Hospedei na pousada em fevereiro e esse texto resume bem a vibe. Já estou planejando a próxima.",
  },
  {
    nome: "Eduardo M.",
    data: "2026-04-20",
    texto:
      "Adorei a dica do Pontal do Atalaia. Fui pela primeira vez no mês passado e foi inesquecível.",
  },
  {
    nome: "Patrícia A.",
    data: "2026-04-19",
    texto:
      "Conteúdo de qualidade. Vocês escrevem com carinho de quem realmente gosta da cidade.",
  },
];

export default function PostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const relacionados = getPostsRelacionados(post.slug, 3);
  const dataFmt = new Date(post.data).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <ReadingProgress />

      <header className="relative isolate overflow-hidden pt-16 md:pt-20">
        <div className="absolute inset-0 -z-10">
          <Image
            src={post.imagem}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/85 via-ocean-900/70 to-ocean-900/55" />
        </div>
        <div className="container-tight py-20 text-white md:py-28">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-white/80 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao blog
          </Link>
          <Badge variant="secondary" className="mt-4 w-fit">
            {post.categoria}
          </Badge>
          <h1 className="mt-4 max-w-3xl font-display text-4xl text-balance md:text-5xl">
            {post.titulo}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/85 md:text-lg">
            {post.resumo}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-white/80">
            <span className="inline-flex items-center gap-2">
              <User className="h-4 w-4" />
              {post.autor.nome} · {post.autor.cargo}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {dataFmt}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {post.tempoLeitura} min de leitura
            </span>
          </div>
        </div>
      </header>

      <div className="container-tight grid gap-12 py-16 lg:grid-cols-[1fr_320px]">
        <article className="prose-pousada max-w-none">
          {post.conteudo.map((bloco, i) => (
            <Bloco key={i} bloco={bloco} />
          ))}

          <div className="mt-12 flex flex-wrap gap-2 border-t pt-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>

          <section className="mt-12">
            <h2 className="mb-6 font-display text-2xl">Comentários</h2>
            <ul className="space-y-5">
              {comentariosMock.map((c) => (
                <li
                  key={c.nome}
                  className="rounded-2xl border bg-card p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-ocean text-sm font-semibold text-white">
                        {c.nome.charAt(0)}
                      </span>
                      <div>
                        <p className="text-sm font-medium">{c.nome}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(c.data).toLocaleDateString("pt-BR")}
                        </p>
                      </div>
                    </div>
                    <MessageSquareQuote className="h-4 w-4 text-ocean-200" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                    {c.texto}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border bg-gradient-to-br from-brand-ocean to-brand-ocean-dark p-6 text-white shadow-md">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand">
              Vai se hospedar?
            </p>
            <h3 className="mt-3 font-display text-xl">
              Reserve sua estadia na Pousada Praia do Forte
            </h3>
            <p className="mt-2 text-sm text-white/85">
              {siteConfig.address.neighborhood}, a 200m da Praia do Forte.
              Atendimento 24h.
            </p>
            <Button
              asChild
              className="mt-5 h-10 w-full rounded-full bg-white text-brand-ocean-dark hover:bg-brand-sand"
            >
              <Link href="/reservas">Reservar agora</Link>
            </Button>
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ocean-600">
              Compartilhar
            </p>
            <div className="mt-4">
              <ShareButtons titulo={post.titulo} slug={post.slug} />
            </div>
          </div>

          {relacionados.length > 0 && (
            <div className="rounded-2xl border bg-card p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ocean-600">
                Posts relacionados
              </p>
              <ul className="mt-4 space-y-4">
                {relacionados.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="group flex gap-3"
                    >
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={p.imagem}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover transition group-hover:scale-105"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="line-clamp-2 text-sm font-medium leading-snug transition group-hover:text-brand-ocean">
                          {p.titulo}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {p.tempoLeitura} min · {p.categoria}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <div className="container-tight pb-16">
        <Button asChild variant="outline" className="rounded-full">
          <Link href="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para o blog
          </Link>
        </Button>
      </div>
    </>
  );
}

function Bloco({ bloco }: { bloco: PostBloco }) {
  switch (bloco.tipo) {
    case "p":
      return (
        <p className="mt-4 text-base leading-relaxed text-foreground/90">
          {bloco.texto}
        </p>
      );
    case "h2":
      return (
        <h2 className="mt-10 font-display text-2xl text-balance md:text-3xl">
          {bloco.texto}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-6 font-display text-xl text-balance">
          {bloco.texto}
        </h3>
      );
    case "ul":
      return (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-foreground/90 marker:text-brand-ocean">
          {bloco.itens.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed text-foreground/90 marker:font-semibold marker:text-brand-ocean">
          {bloco.itens.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ol>
      );
    case "destaque":
      return (
        <blockquote className="my-6 rounded-2xl border-l-4 border-brand-ocean bg-ocean-50 p-5 text-base italic leading-relaxed text-ocean-900">
          {bloco.texto}
        </blockquote>
      );
  }
}
