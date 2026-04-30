"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Sparkles, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import {
  Avaliacao,
  AvaliacaoCategoria,
  avaliacoes as seed,
  calcularResumo,
  categoriasLabels,
} from "@/lib/avaliacoes";
import { quartos } from "@/lib/quartos";

const STORAGE_KEY = "pousada-praiadoforte-avaliacoes-v1";
const PAGE_SIZE = 6;

type Ordenacao = "recentes" | "melhor" | "pior";
type FiltroEstrelas = "todas" | "5" | "4" | "3" | "2" | "1";

export function AvaliacoesClient() {
  const [extras, setExtras] = useState<Avaliacao[]>([]);
  const [ordenar, setOrdenar] = useState<Ordenacao>("recentes");
  const [estrelas, setEstrelas] = useState<FiltroEstrelas>("todas");
  const [visiveis, setVisiveis] = useState(PAGE_SIZE);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setExtras(JSON.parse(raw));
    } catch {}
  }, []);

  const todas = useMemo(() => [...extras, ...seed], [extras]);
  const resumo = useMemo(() => calcularResumo(todas), [todas]);

  const filtradas = useMemo(() => {
    let list = todas.map((a) => ({
      ...a,
      _media:
        Object.values(a.notas).reduce((s, n) => s + n, 0) /
        Object.values(a.notas).length,
    }));
    if (estrelas !== "todas") {
      const target = Number(estrelas);
      list = list.filter((a) => Math.round(a._media) === target);
    }
    if (ordenar === "recentes") {
      list.sort((a, b) => (a.data < b.data ? 1 : -1));
    } else if (ordenar === "melhor") {
      list.sort((a, b) => b._media - a._media);
    } else {
      list.sort((a, b) => a._media - b._media);
    }
    return list;
  }, [todas, estrelas, ordenar]);

  function handleNova(av: Avaliacao) {
    const novas = [av, ...extras];
    setExtras(novas);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(novas));
    } catch {}
    setOpen(false);
  }

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <ResumoCard resumo={resumo} onAbrir={() => setOpen(true)} />
        <CategoriasCard resumo={resumo} />
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-border/60 py-4">
        <p className="text-sm text-muted-foreground">
          Mostrando{" "}
          <strong className="text-foreground">
            {Math.min(visiveis, filtradas.length)}
          </strong>{" "}
          de <strong className="text-foreground">{filtradas.length}</strong>{" "}
          avaliações
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Label htmlFor="filtro-estrelas" className="text-xs text-muted-foreground">
              Estrelas
            </Label>
            <Select value={estrelas} onValueChange={(v) => setEstrelas(v as FiltroEstrelas)}>
              <SelectTrigger id="filtro-estrelas" className="h-9 w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas</SelectItem>
                <SelectItem value="5">5 estrelas</SelectItem>
                <SelectItem value="4">4 estrelas</SelectItem>
                <SelectItem value="3">3 estrelas</SelectItem>
                <SelectItem value="2">2 estrelas</SelectItem>
                <SelectItem value="1">1 estrela</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="ordem" className="text-xs text-muted-foreground">
              Ordenar
            </Label>
            <Select value={ordenar} onValueChange={(v) => setOrdenar(v as Ordenacao)}>
              <SelectTrigger id="ordem" className="h-9 w-[170px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recentes">Mais recentes</SelectItem>
                <SelectItem value="melhor">Melhor avaliadas</SelectItem>
                <SelectItem value="pior">Pior avaliadas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <motion.div
        layout
        className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtradas.slice(0, visiveis).map((av) => (
            <AvaliacaoCard key={av.id} avaliacao={av} />
          ))}
        </AnimatePresence>
      </motion.div>

      {visiveis < filtradas.length && (
        <div className="mt-10 flex justify-center">
          <Button
            variant="outline"
            onClick={() => setVisiveis((n) => n + PAGE_SIZE)}
          >
            Carregar mais
          </Button>
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">
              Conte como foi sua estadia
            </DialogTitle>
            <DialogDescription>
              Sua avaliação ajuda outros viajantes a escolherem com confiança.
            </DialogDescription>
          </DialogHeader>
          <NovaAvaliacaoForm onSalvar={handleNova} />
        </DialogContent>
      </Dialog>
    </>
  );
}

function ResumoCard({
  resumo,
  onAbrir,
}: {
  resumo: ReturnType<typeof calcularResumo>;
  onAbrir: () => void;
}) {
  return (
    <div className="rounded-3xl border bg-card p-8 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ocean-600">
        Nota geral
      </p>
      <div className="mt-3 flex items-end gap-3">
        <span className="font-display text-6xl text-ocean-900">
          {resumo.notaMedia.toFixed(1)}
        </span>
        <div className="pb-2">
          <Estrelas valor={resumo.notaMedia} />
          <p className="mt-1 text-xs text-muted-foreground">
            com base em {resumo.total} avaliações
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-2">
        {[5, 4, 3, 2, 1].map((n) => {
          const count = resumo.distribuicao[n as 1 | 2 | 3 | 4 | 5];
          const pct = (count / Math.max(1, resumo.total)) * 100;
          return (
            <div key={n} className="flex items-center gap-3">
              <span className="w-6 text-xs font-medium text-muted-foreground">
                {n}★
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-sand-400"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-8 text-right text-xs tabular-nums text-muted-foreground">
                {count}
              </span>
            </div>
          );
        })}
      </div>

      <Button
        onClick={onAbrir}
        className="mt-7 h-11 w-full rounded-full bg-brand-ocean text-white shadow-md shadow-brand-ocean/30 hover:bg-brand-ocean-dark"
      >
        <Sparkles className="mr-2 h-4 w-4" />
        Deixe sua avaliação
      </Button>
    </div>
  );
}

function CategoriasCard({
  resumo,
}: {
  resumo: ReturnType<typeof calcularResumo>;
}) {
  const items: Array<{ key: AvaliacaoCategoria; label: string }> = [
    { key: "limpeza", label: categoriasLabels.limpeza },
    { key: "localizacao", label: categoriasLabels.localizacao },
    { key: "atendimento", label: categoriasLabels.atendimento },
    { key: "cafe", label: categoriasLabels.cafe },
    { key: "custoBeneficio", label: categoriasLabels.custoBeneficio },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => {
        const valor = resumo.porCategoria[c.key];
        return (
          <div
            key={c.key}
            className="rounded-2xl border bg-gradient-to-br from-sand-50 to-white p-5 shadow-sm"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {c.label}
            </p>
            <div className="mt-2 flex items-end gap-2">
              <span className="font-display text-3xl text-ocean-900">
                {valor.toFixed(1)}
              </span>
              <span className="pb-1 text-sm text-muted-foreground">/ 5</span>
            </div>
            <div className="mt-3">
              <Estrelas valor={valor} size="sm" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AvaliacaoCard({ avaliacao }: { avaliacao: Avaliacao }) {
  const inicial = avaliacao.nome.charAt(0).toUpperCase();
  const media =
    Object.values(avaliacao.notas).reduce((s, n) => s + n, 0) /
    Object.values(avaliacao.notas).length;
  const dataFmt = new Date(avaliacao.data).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  return (
    <motion.figure
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="flex h-full flex-col rounded-2xl border bg-card p-6 shadow-sm"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-ocean text-base font-semibold text-white">
          {inicial}
        </span>
        <div className="flex-1">
          <p className="font-medium leading-tight">{avaliacao.nome}</p>
          <p className="text-xs text-muted-foreground">{avaliacao.cidade}</p>
        </div>
        <div className="text-right">
          <Estrelas valor={media} size="sm" />
          <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
            {dataFmt}
          </p>
        </div>
      </div>

      {avaliacao.fotoUrl && (
        <div className="relative mt-4 h-40 overflow-hidden rounded-xl">
          <Image
            src={avaliacao.fotoUrl}
            alt={`Foto enviada por ${avaliacao.nome}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      )}

      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
        &ldquo;{avaliacao.comentario}&rdquo;
      </blockquote>

      <p className="mt-4 border-t pt-3 text-xs text-muted-foreground">
        Hospedou-se em <strong className="text-foreground">{avaliacao.quarto}</strong>
      </p>
    </motion.figure>
  );
}

function Estrelas({
  valor,
  size = "md",
}: {
  valor: number;
  size?: "sm" | "md";
}) {
  const cls = size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5";
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            cls,
            i <= Math.round(valor)
              ? "fill-sand-400 text-sand-400"
              : "text-sand-200"
          )}
        />
      ))}
    </div>
  );
}

function NovaAvaliacaoForm({
  onSalvar,
}: {
  onSalvar: (a: Avaliacao) => void;
}) {
  const { toast } = useToast();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cidade, setCidade] = useState("");
  const [data, setData] = useState("");
  const [quarto, setQuarto] = useState<string>(quartos[0]?.nome ?? "Standard");
  const [comentario, setComentario] = useState("");
  const [fotoUrl, setFotoUrl] = useState<string | undefined>();
  const [notas, setNotas] = useState<Record<AvaliacaoCategoria, number>>({
    limpeza: 5,
    localizacao: 5,
    atendimento: 5,
    cafe: 5,
    custoBeneficio: 5,
  });

  function handleFoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setFotoUrl(reader.result as string);
    reader.readAsDataURL(file);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!nome.trim() || !email.trim() || !cidade.trim() || !data) {
      toast({
        title: "Preencha os campos obrigatórios",
        description: "Nome, e-mail, cidade e data da estadia são necessários.",
        variant: "destructive",
      });
      return;
    }
    if (comentario.trim().length < 50) {
      toast({
        title: "Comentário muito curto",
        description: "Conte um pouco mais (mínimo de 50 caracteres).",
        variant: "destructive",
      });
      return;
    }

    onSalvar({
      id: `av-local-${Date.now()}`,
      nome: nome.trim(),
      cidade: cidade.trim(),
      data,
      quarto,
      notas,
      comentario: comentario.trim(),
      fotoUrl,
    });
    toast({
      title: "Avaliação enviada!",
      description: "Obrigado por compartilhar sua experiência.",
    });
  }

  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label htmlFor="av-nome">Nome *</Label>
          <Input
            id="av-nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome"
            required
          />
        </div>
        <div>
          <Label htmlFor="av-email">E-mail *</Label>
          <Input
            id="av-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="voce@email.com"
            required
          />
        </div>
        <div>
          <Label htmlFor="av-cidade">Cidade *</Label>
          <Input
            id="av-cidade"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            placeholder="Cidade — UF"
            required
          />
        </div>
        <div>
          <Label htmlFor="av-data">Data da estadia *</Label>
          <Input
            id="av-data"
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="av-quarto">Quarto</Label>
        <Select value={quarto} onValueChange={setQuarto}>
          <SelectTrigger id="av-quarto">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {quartos.map((q) => (
              <SelectItem key={q.id} value={q.nome}>
                {q.nome}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-xl border bg-muted/30 p-4">
        <p className="mb-3 text-sm font-medium">Avalie por categoria</p>
        <div className="grid gap-3">
          {(Object.keys(notas) as AvaliacaoCategoria[]).map((cat) => (
            <div key={cat} className="flex items-center justify-between gap-3">
              <span className="text-sm">{categoriasLabels[cat]}</span>
              <CategoriaStars
                valor={notas[cat]}
                onChange={(n) => setNotas((prev) => ({ ...prev, [cat]: n }))}
              />
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label htmlFor="av-comentario">
          Comentário * <span className="text-xs text-muted-foreground">(mín. 50 caracteres)</span>
        </Label>
        <Textarea
          id="av-comentario"
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          rows={4}
          placeholder="Conte como foi sua estadia, o que mais gostou, dicas para outros hóspedes..."
          required
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {comentario.length} caracteres
        </p>
      </div>

      <div>
        <Label htmlFor="av-foto" className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed bg-muted/30 px-4 py-3 text-sm transition hover:bg-muted/50">
          <Upload className="h-4 w-4" />
          {fotoUrl ? "Trocar foto" : "Adicionar foto (opcional)"}
        </Label>
        <input
          id="av-foto"
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleFoto}
        />
        {fotoUrl && (
          <div className="relative mt-3 h-40 overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={fotoUrl}
              alt="Pré-visualização"
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => setFotoUrl(undefined)}
              className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white"
              aria-label="Remover foto"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div className="flex justify-end pt-2">
        <Button
          type="submit"
          className="h-11 rounded-full bg-brand-ocean px-8 text-white shadow-md shadow-brand-ocean/30 hover:bg-brand-ocean-dark"
        >
          Publicar avaliação
        </Button>
      </div>
    </form>
  );
}

function CategoriaStars({
  valor,
  onChange,
}: {
  valor: number;
  onChange: (n: number) => void;
}) {
  const [hover, setHover] = useState(0);
  const ativo = hover || valor;
  return (
    <div
      className="flex"
      role="radiogroup"
      aria-label="Avaliação por estrelas"
      onMouseLeave={() => setHover(0)}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          aria-label={`${i} estrela${i > 1 ? "s" : ""}`}
          aria-checked={valor === i}
          role="radio"
          onClick={() => onChange(i)}
          onMouseEnter={() => setHover(i)}
          className="p-0.5"
        >
          <Star
            className={cn(
              "h-5 w-5 transition",
              i <= ativo
                ? "fill-sand-400 text-sand-400"
                : "text-sand-200"
            )}
          />
        </button>
      ))}
    </div>
  );
}
