"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Post, PostCategoria, categoriasPosts } from "@/lib/posts";

type Filtro = "Todos" | PostCategoria;

export function BlogList({ posts }: { posts: Post[] }) {
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("Todos");

  const ordenados = useMemo(
    () => [...posts].sort((a, b) => (a.data < b.data ? 1 : -1)),
    [posts]
  );

  const destaque = ordenados[0];
  const restantes = ordenados.slice(1);

  const filtrados = useMemo(() => {
    return restantes.filter((p) => {
      const okCategoria = filtro === "Todos" || p.categoria === filtro;
      const okBusca =
        !busca.trim() ||
        p.titulo.toLowerCase().includes(busca.toLowerCase()) ||
        p.resumo.toLowerCase().includes(busca.toLowerCase());
      return okCategoria && okBusca;
    });
  }, [restantes, filtro, busca]);

  return (
    <>
      {destaque && (
        <Link
          href={`/blog/${destaque.slug}`}
          className="group relative block overflow-hidden rounded-3xl border bg-card shadow-sm transition hover:shadow-lg"
        >
          <div className="grid gap-0 md:grid-cols-2">
            <div className="relative h-64 md:h-full md:min-h-[360px]">
              <Image
                src={destaque.imagem}
                alt={destaque.titulo}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-brand-ocean px-3 py-1 text-xs font-semibold text-white shadow-md">
                Em destaque
              </span>
            </div>
            <div className="flex flex-col justify-center p-7 md:p-10">
              <Badge variant="secondary" className="w-fit">
                {destaque.categoria}
              </Badge>
              <h2 className="mt-4 font-display text-3xl text-balance md:text-4xl">
                {destaque.titulo}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {destaque.resumo}
              </p>
              <div className="mt-6 flex items-center gap-5 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {formatarData(destaque.data)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {destaque.tempoLeitura} min de leitura
                </span>
              </div>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-brand-ocean transition group-hover:gap-2">
                Ler artigo →
              </span>
            </div>
          </div>
        </Link>
      )}

      <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["Todos", ...categoriasPosts] as Filtro[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setFiltro(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition",
                filtro === cat
                  ? "border-brand-ocean bg-brand-ocean text-white shadow-md shadow-brand-ocean/30"
                  : "border-border bg-card text-foreground hover:border-brand-ocean/50 hover:text-brand-ocean"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar artigos…"
            className="pl-9"
          />
        </div>
      </div>

      <motion.div
        layout
        className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtrados.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtrados.length === 0 && (
        <p className="mt-12 text-center text-muted-foreground">
          Nenhum artigo encontrado com esses filtros.
        </p>
      )}
    </>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
    >
      <Link
        href={`/blog/${post.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-md"
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={post.imagem}
            alt={post.titulo}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <Badge variant="secondary" className="w-fit">
            {post.categoria}
          </Badge>
          <h3 className="mt-3 font-display text-xl leading-snug text-balance">
            {post.titulo}
          </h3>
          <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">
            {post.resumo}
          </p>
          <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formatarData(post.data)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {post.tempoLeitura} min
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

function formatarData(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
