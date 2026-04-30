"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Pencil, Users, X } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import {
  RoomStatusBadge,
  roomStatusLabel,
} from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { formatCurrency } from "@/lib/utils";
import { quartos } from "@/lib/quartos";
import {
  statusQuartoMock,
  type RoomStatus,
} from "@/lib/mock-data";

type QuartoState = {
  slug: string;
  nome: string;
  tipo: string;
  preco: number;
  capacidade: number;
  foto: string;
  status: RoomStatus;
};

const initialState: QuartoState[] = quartos.map((q) => ({
  slug: q.slug,
  nome: q.nome,
  tipo: q.tipo,
  preco: q.preco,
  capacidade: q.capacidade,
  foto: q.fotos[0],
  status: statusQuartoMock[q.slug] ?? "disponivel",
}));

const STATUS_VALUES: RoomStatus[] = ["disponivel", "ocupado", "manutencao"];

export default function QuartosAdminPage() {
  const { toast } = useToast();
  const [rooms, setRooms] = useState<QuartoState[]>(initialState);
  const [editing, setEditing] = useState<string | null>(null);
  const [draftPrice, setDraftPrice] = useState<string>("");

  function setStatus(slug: string, next: RoomStatus) {
    setRooms((prev) =>
      prev.map((r) => (r.slug === slug ? { ...r, status: next } : r))
    );
    toast({
      title: "Status atualizado",
      description: `${rooms.find((r) => r.slug === slug)?.nome} agora está ${roomStatusLabel[next]}.`,
    });
  }

  function startEdit(slug: string, currentPrice: number) {
    setEditing(slug);
    setDraftPrice(String(currentPrice));
  }

  function cancelEdit() {
    setEditing(null);
    setDraftPrice("");
  }

  function savePrice(slug: string) {
    const value = Number(draftPrice);
    if (!Number.isFinite(value) || value < 50) {
      toast({
        variant: "destructive",
        title: "Valor inválido",
        description: "Informe um preço válido (mínimo R$50).",
      });
      return;
    }
    setRooms((prev) =>
      prev.map((r) => (r.slug === slug ? { ...r, preco: Math.round(value) } : r))
    );
    setEditing(null);
    setDraftPrice("");
    toast({
      variant: "success",
      title: "Preço atualizado",
      description: `${rooms.find((r) => r.slug === slug)?.nome} agora custa ${formatCurrency(Math.round(value))} por noite.`,
    });
  }

  const counters = {
    disponivel: rooms.filter((r) => r.status === "disponivel").length,
    ocupado: rooms.filter((r) => r.status === "ocupado").length,
    manutencao: rooms.filter((r) => r.status === "manutencao").length,
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Quartos"
        description="Gerencie disponibilidade, status e preços dos quartos da pousada."
      />

      <section className="grid gap-4 sm:grid-cols-3">
        <CounterCard
          label="Disponíveis"
          value={counters.disponivel}
          tone="emerald"
        />
        <CounterCard label="Ocupados" value={counters.ocupado} tone="sky" />
        <CounterCard
          label="Em manutenção"
          value={counters.manutencao}
          tone="amber"
        />
      </section>

      <section className="space-y-4">
        {rooms.map((q) => {
          const isEditing = editing === q.slug;
          return (
            <article
              key={q.slug}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="grid gap-0 md:grid-cols-[200px_1fr]">
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 md:aspect-auto md:h-full">
                  <Image
                    src={q.foto}
                    alt={q.nome}
                    fill
                    sizes="(min-width: 768px) 200px, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-xl text-slate-900">
                        {q.nome}
                      </h3>
                      <RoomStatusBadge status={q.status} />
                    </div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-500">
                      <span className="font-mono">{q.slug}</span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                        {q.tipo}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" /> até {q.capacidade}
                      </span>
                    </div>

                    <div className="flex items-end gap-3">
                      {isEditing ? (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            savePrice(q.slug);
                          }}
                          className="flex items-end gap-2"
                        >
                          <div>
                            <Label className="text-xs uppercase tracking-wider text-slate-500">
                              Novo preço (R$ / noite)
                            </Label>
                            <Input
                              type="number"
                              min={50}
                              step={10}
                              value={draftPrice}
                              onChange={(e) => setDraftPrice(e.target.value)}
                              autoFocus
                              className="mt-1 h-10 w-36"
                            />
                          </div>
                          <Button
                            type="submit"
                            size="sm"
                            className="h-10 bg-emerald-600 hover:bg-emerald-700"
                          >
                            <Check className="h-4 w-4" />
                            Salvar
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={cancelEdit}
                            className="h-10 text-slate-600 hover:bg-slate-100"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </form>
                      ) : (
                        <div className="flex items-end gap-3">
                          <div>
                            <p className="text-xs uppercase tracking-wider text-slate-500">
                              Preço atual
                            </p>
                            <p className="mt-1 font-display text-2xl text-brand-ocean-dark">
                              {formatCurrency(q.preco)}
                              <span className="text-sm font-normal text-slate-500">
                                {" "}
                                / noite
                              </span>
                            </p>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => startEdit(q.slug, q.preco)}
                            className="h-10 border-slate-200"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Editar
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 md:items-end">
                    <Label className="text-xs uppercase tracking-wider text-slate-500">
                      Disponibilidade
                    </Label>
                    <div className="grid grid-cols-3 gap-1 rounded-full bg-slate-100 p-1 md:w-auto">
                      {STATUS_VALUES.map((s) => {
                        const active = q.status === s;
                        return (
                          <button
                            key={s}
                            onClick={() => setStatus(q.slug, s)}
                            type="button"
                            className={
                              active
                                ? s === "disponivel"
                                  ? "rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow"
                                  : s === "ocupado"
                                  ? "rounded-full bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white shadow"
                                  : "rounded-full bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white shadow"
                                : "rounded-full px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900"
                            }
                          >
                            {roomStatusLabel[s]}
                          </button>
                        );
                      })}
                    </div>
                    <Select
                      value={q.status}
                      onValueChange={(v) => setStatus(q.slug, v as RoomStatus)}
                    >
                      <SelectTrigger className="hidden h-10 md:flex md:w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {STATUS_VALUES.map((s) => (
                          <SelectItem key={s} value={s}>
                            {roomStatusLabel[s]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <p className="text-xs text-slate-500">
        As alterações ficam armazenadas em memória nesta sessão. Em ambiente
        real, este é o ponto de integração com o motor de reservas / PMS.
      </p>
    </div>
  );
}

function CounterCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "emerald" | "sky" | "amber";
}) {
  const tones = {
    emerald: "text-emerald-700 bg-emerald-50 ring-emerald-200",
    sky: "text-sky-700 bg-sky-50 ring-sky-200",
    amber: "text-amber-800 bg-amber-50 ring-amber-200",
  } as const;
  return (
    <article
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm`}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <div className="mt-3 flex items-end justify-between">
        <p className="font-display text-3xl text-slate-900">{value}</p>
        <span
          className={`inline-flex h-8 items-center rounded-full px-3 text-xs font-medium ring-1 ring-inset ${tones[tone]}`}
        >
          {value === 1 ? "quarto" : "quartos"}
        </span>
      </div>
    </article>
  );
}
