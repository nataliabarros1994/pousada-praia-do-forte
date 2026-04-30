"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FilterX, SlidersHorizontal } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RoomCard } from "@/components/sections/room-card";
import {
  faixasCapacidade,
  faixasPreco,
  tiposQuarto,
  type Quarto,
  type FaixaCapacidadeId,
  type FaixaPrecoId,
  type TipoQuarto,
} from "@/lib/quartos";

type Props = { quartos: Quarto[] };

type TipoFilter = "all" | TipoQuarto;

export function QuartosFilters({ quartos }: Props) {
  const [tipo, setTipo] = useState<TipoFilter>("all");
  const [capacidade, setCapacidade] = useState<FaixaCapacidadeId>("all");
  const [preco, setPreco] = useState<FaixaPrecoId>("all");

  const filtered = useMemo(() => {
    const fc = faixasCapacidade.find((f) => f.id === capacidade)!;
    const fp = faixasPreco.find((f) => f.id === preco)!;
    return quartos.filter(
      (q) =>
        (tipo === "all" || q.tipo === tipo) &&
        q.capacidade >= fc.min &&
        q.capacidade <= fc.max &&
        q.preco >= fp.min &&
        q.preco <= fp.max
    );
  }, [quartos, tipo, capacidade, preco]);

  const hasFilters = tipo !== "all" || capacidade !== "all" || preco !== "all";

  function reset() {
    setTipo("all");
    setCapacidade("all");
    setPreco("all");
  }

  return (
    <div>
      <div className="rounded-2xl border bg-card p-5 shadow-sm">
        <div className="flex items-center gap-2 text-brand-ocean-dark">
          <SlidersHorizontal className="h-4 w-4" />
          <p className="text-sm font-semibold uppercase tracking-wider">
            Filtros
          </p>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="space-y-1.5">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Tipo
            </Label>
            <Select
              value={tipo}
              onValueChange={(v) => setTipo(v as TipoFilter)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os tipos</SelectItem>
                {tiposQuarto.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Capacidade
            </Label>
            <Select
              value={capacidade}
              onValueChange={(v) => setCapacidade(v as FaixaCapacidadeId)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {faixasCapacidade.map((f) => (
                  <SelectItem key={f.id} value={f.id}>
                    {f.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Faixa de preço
            </Label>
            <Select
              value={preco}
              onValueChange={(v) => setPreco(v as FaixaPrecoId)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {faixasPreco.map((f) => (
                  <SelectItem key={f.id} value={f.id}>
                    {f.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t pt-4 text-sm">
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{" "}
            {filtered.length === 1 ? "quarto encontrado" : "quartos encontrados"}
          </p>
          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={reset}
              className="text-brand-ocean hover:bg-brand-ocean/10 hover:text-brand-ocean-dark"
            >
              <FilterX className="h-4 w-4" />
              Limpar filtros
            </Button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 rounded-2xl border border-dashed bg-muted/30 p-12 text-center"
        >
          <p className="font-display text-xl text-brand-ocean-dark">
            Nenhum quarto encontrado
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Tente ajustar os filtros para ver mais opções.
          </p>
          <Button onClick={reset} className="mt-5" variant="ocean">
            Limpar filtros
          </Button>
        </motion.div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((q, i) => (
            <RoomCard key={q.id} quarto={q} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
