"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Eye,
  FilterX,
  Mail,
  Phone,
  Search,
  X,
  XCircle,
} from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ReservaStatusBadge } from "@/components/admin/status-badge";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { formatCurrency } from "@/lib/utils";
import {
  nomeDoQuarto,
  reservasMock,
  type Reserva,
  type ReservaStatus,
} from "@/lib/mock-data";
import { quartos } from "@/lib/quartos";

function formatDateBR(dateStr: string) {
  const [y, m, d] = dateStr.split("-");
  return `${d}/${m}/${y}`;
}

function formatDateTimeBR(iso: string) {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

type StatusFilter = "all" | ReservaStatus;
type QuartoFilter = "all" | string;

export default function ReservasAdminPage() {
  const { toast } = useToast();
  const [reservas, setReservas] = useState<Reserva[]>(reservasMock);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [quartoSlug, setQuartoSlug] = useState<QuartoFilter>("all");
  const [periodFrom, setPeriodFrom] = useState("");
  const [periodTo, setPeriodTo] = useState("");
  const [selected, setSelected] = useState<Reserva | null>(null);

  const filtered = useMemo(() => {
    return reservas.filter((r) => {
      if (status !== "all" && r.status !== status) return false;
      if (quartoSlug !== "all" && r.quartoSlug !== quartoSlug) return false;
      if (periodFrom && r.checkOut < periodFrom) return false;
      if (periodTo && r.checkIn > periodTo) return false;
      if (search) {
        const q = search.toLowerCase();
        const haystack = `${r.hospede} ${r.email} ${r.id}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [reservas, status, quartoSlug, periodFrom, periodTo, search]);

  function clearFilters() {
    setSearch("");
    setStatus("all");
    setQuartoSlug("all");
    setPeriodFrom("");
    setPeriodTo("");
  }

  function updateStatus(id: string, next: ReservaStatus) {
    setReservas((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: next } : r))
    );
    setSelected((s) => (s && s.id === id ? { ...s, status: next } : s));
    toast({
      title: next === "confirmada" ? "Reserva confirmada" : "Reserva cancelada",
      description: `${id} agora está ${next === "confirmada" ? "confirmada" : "cancelada"}.`,
      variant: next === "cancelada" ? "destructive" : "success",
    });
  }

  const hasFilters =
    !!search ||
    status !== "all" ||
    quartoSlug !== "all" ||
    !!periodFrom ||
    !!periodTo;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Reservas"
        description="Visualize, confirme e gerencie todas as reservas da pousada."
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-4 space-y-1.5">
            <Label className="text-xs uppercase tracking-wider text-slate-500">
              Buscar
            </Label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Nome, e-mail ou ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-10 pl-9"
              />
            </div>
          </div>

          <div className="md:col-span-3 space-y-1.5">
            <Label className="text-xs uppercase tracking-wider text-slate-500">
              Período
            </Label>
            <div className="flex items-center gap-2">
              <Input
                type="date"
                value={periodFrom}
                onChange={(e) => setPeriodFrom(e.target.value)}
                className="h-10"
              />
              <span className="text-xs text-slate-400">→</span>
              <Input
                type="date"
                value={periodTo}
                onChange={(e) => setPeriodTo(e.target.value)}
                className="h-10"
              />
            </div>
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <Label className="text-xs uppercase tracking-wider text-slate-500">
              Status
            </Label>
            <Select value={status} onValueChange={(v) => setStatus(v as StatusFilter)}>
              <SelectTrigger className="h-10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="confirmada">Confirmadas</SelectItem>
                <SelectItem value="pendente">Pendentes</SelectItem>
                <SelectItem value="cancelada">Canceladas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-3 space-y-1.5">
            <Label className="text-xs uppercase tracking-wider text-slate-500">
              Quarto
            </Label>
            <Select
              value={quartoSlug}
              onValueChange={(v) => setQuartoSlug(v as QuartoFilter)}
            >
              <SelectTrigger className="h-10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os quartos</SelectItem>
                {quartos.map((q) => (
                  <SelectItem key={q.slug} value={q.slug}>
                    {q.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm">
          <p className="text-slate-600">
            <span className="font-semibold text-slate-900">
              {filtered.length}
            </span>{" "}
            de {reservas.length} reservas
          </p>
          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-brand-ocean hover:bg-brand-ocean/10 hover:text-brand-ocean-dark"
            >
              <FilterX className="h-4 w-4" />
              Limpar filtros
            </Button>
          )}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-3">ID / Hóspede</th>
                <th className="px-6 py-3">Quarto</th>
                <th className="px-6 py-3">Check-in</th>
                <th className="px-6 py-3">Check-out</th>
                <th className="px-6 py-3">Hóspedes</th>
                <th className="px-6 py-3">Total</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-16 text-center text-sm text-slate-500"
                  >
                    Nenhuma reserva encontrada com os filtros aplicados.
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr
                    key={r.id}
                    className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50"
                  >
                    <td className="px-6 py-3">
                      <p className="font-medium text-slate-900">{r.hospede}</p>
                      <p className="font-mono text-xs text-slate-500">{r.id}</p>
                    </td>
                    <td className="px-6 py-3 text-slate-700">
                      {nomeDoQuarto(r.quartoSlug)}
                    </td>
                    <td className="px-6 py-3 text-slate-700">
                      {formatDateBR(r.checkIn)}
                    </td>
                    <td className="px-6 py-3 text-slate-700">
                      {formatDateBR(r.checkOut)}
                    </td>
                    <td className="px-6 py-3 text-slate-700">
                      {r.adultos}A{r.criancas ? ` + ${r.criancas}C` : ""}
                    </td>
                    <td className="px-6 py-3 font-medium text-slate-900">
                      {formatCurrency(r.total)}
                    </td>
                    <td className="px-6 py-3">
                      <ReservaStatusBadge status={r.status} />
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setSelected(r)}
                          aria-label="Ver detalhes"
                          title="Ver detalhes"
                          className="h-8 w-8 p-0 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => updateStatus(r.id, "confirmada")}
                          disabled={
                            r.status === "confirmada" || r.status === "cancelada"
                          }
                          aria-label="Confirmar reserva"
                          title="Confirmar"
                          className="h-8 w-8 p-0 text-emerald-600 hover:bg-emerald-50 disabled:opacity-30"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => updateStatus(r.id, "cancelada")}
                          disabled={r.status === "cancelada"}
                          aria-label="Cancelar reserva"
                          title="Cancelar"
                          className="h-8 w-8 p-0 text-rose-600 hover:bg-rose-50 disabled:opacity-30"
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-xl">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <DialogTitle className="font-display text-2xl text-slate-900">
                      {selected.hospede}
                    </DialogTitle>
                    <DialogDescription className="font-mono text-xs">
                      {selected.id} · criada em {formatDateTimeBR(selected.criadaEm)}
                    </DialogDescription>
                  </div>
                  <ReservaStatusBadge status={selected.status} />
                </div>
              </DialogHeader>

              <div className="space-y-5 pt-2">
                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={`mailto:${selected.email}`}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                  >
                    <Mail className="h-4 w-4 text-slate-400" />
                    {selected.email}
                  </a>
                  <a
                    href={`tel:${selected.telefone.replace(/\D/g, "")}`}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                  >
                    <Phone className="h-4 w-4 text-slate-400" />
                    {selected.telefone}
                  </a>
                </div>

                <Separator />

                <dl className="grid gap-4 sm:grid-cols-2 text-sm">
                  <Field
                    label="Quarto"
                    value={nomeDoQuarto(selected.quartoSlug)}
                  />
                  <Field
                    label="Hóspedes"
                    value={`${selected.adultos} adulto(s)${
                      selected.criancas ? ` + ${selected.criancas} criança(s)` : ""
                    }`}
                  />
                  <Field
                    label="Check-in"
                    value={formatDateBR(selected.checkIn)}
                  />
                  <Field
                    label="Check-out"
                    value={formatDateBR(selected.checkOut)}
                  />
                  <Field label="Noites" value={selected.noites.toString()} />
                  <Field
                    label="Total"
                    value={formatCurrency(selected.total)}
                    accent
                  />
                </dl>

                {selected.pedidos && (
                  <>
                    <Separator />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Pedidos especiais
                      </p>
                      <p className="mt-1.5 text-sm text-slate-700">
                        {selected.pedidos}
                      </p>
                    </div>
                  </>
                )}

                <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row">
                  <Button
                    onClick={() => updateStatus(selected.id, "confirmada")}
                    disabled={
                      selected.status === "confirmada" ||
                      selected.status === "cancelada"
                    }
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Confirmar reserva
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => updateStatus(selected.id, "cancelada")}
                    disabled={selected.status === "cancelada"}
                    className="flex-1 border-rose-200 text-rose-700 hover:bg-rose-50 hover:text-rose-800"
                  >
                    <XCircle className="h-4 w-4" />
                    Cancelar reserva
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setSelected(null)}
                    className="text-slate-600 hover:bg-slate-100"
                  >
                    <X className="h-4 w-4" />
                    Fechar
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Field({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </dt>
      <dd
        className={
          accent
            ? "mt-1 font-display text-xl text-brand-ocean-dark"
            : "mt-1 text-sm font-medium text-slate-800"
        }
      >
        {value}
      </dd>
    </div>
  );
}
