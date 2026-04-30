"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  ArrowRight,
  BedDouble,
  CalendarRange,
  DollarSign,
  TrendingUp,
  Users,
} from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ReservasBarChart } from "@/components/admin/reservas-bar-chart";
import { ReservaStatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import {
  HOJE,
  nomeDoQuarto,
  reservasMock,
  statusQuartoMock,
} from "@/lib/mock-data";

const monthLabels = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

function addDays(dateStr: string, days: number) {
  const d = new Date(dateStr + "T12:00:00");
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function formatDateBR(dateStr: string) {
  const [y, m, d] = dateStr.split("-");
  return `${d}/${m}/${y.slice(2)}`;
}

export default function DashboardPage() {
  const totalQuartos = Object.keys(statusQuartoMock).length;
  const ocupados = Object.values(statusQuartoMock).filter(
    (s) => s === "ocupado"
  ).length;
  const taxaOcupacao = Math.round((ocupados / totalQuartos) * 100);

  const proximos7 = useMemo(() => {
    const limite = addDays(HOJE, 7);
    return reservasMock
      .filter(
        (r) =>
          r.status !== "cancelada" &&
          r.checkIn >= HOJE &&
          r.checkIn <= limite
      )
      .sort((a, b) => a.checkIn.localeCompare(b.checkIn));
  }, []);

  const hospedesHoje = useMemo(
    () =>
      reservasMock
        .filter(
          (r) =>
            r.status === "confirmada" &&
            r.checkIn <= HOJE &&
            r.checkOut > HOJE
        )
        .reduce((sum, r) => sum + r.adultos + r.criancas, 0),
    []
  );

  const receitaMes = useMemo(() => {
    const ym = HOJE.slice(0, 7); // 2026-04
    return reservasMock
      .filter((r) => r.status !== "cancelada" && r.checkIn.startsWith(ym))
      .reduce((sum, r) => sum + r.total, 0);
  }, []);

  const dataChart = useMemo(() => {
    const buckets = new Map<string, { reservas: number; receita: number }>();
    const now = new Date(HOJE + "T12:00:00");
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now);
      d.setMonth(d.getMonth() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      buckets.set(key, { reservas: 0, receita: 0 });
    }
    for (const r of reservasMock) {
      if (r.status === "cancelada") continue;
      const key = r.checkIn.slice(0, 7);
      if (buckets.has(key)) {
        const b = buckets.get(key)!;
        b.reservas += 1;
        b.receita += r.total;
      }
    }
    return Array.from(buckets.entries()).map(([key, v]) => {
      const month = parseInt(key.slice(5), 10) - 1;
      return { month: monthLabels[month], reservas: v.reservas, receita: v.receita };
    });
  }, []);

  const cards = [
    {
      label: "Total de reservas",
      value: reservasMock.length.toString(),
      hint: `${reservasMock.filter((r) => r.status === "confirmada").length} confirmadas`,
      icon: CalendarRange,
      tone: "ocean",
    },
    {
      label: "Receita do mês",
      value: formatCurrency(receitaMes),
      hint: "Considerando check-ins em abril",
      icon: DollarSign,
      tone: "tropical",
    },
    {
      label: "Taxa de ocupação",
      value: `${taxaOcupacao}%`,
      hint: `${ocupados} de ${totalQuartos} quartos ocupados`,
      icon: TrendingUp,
      tone: "sand",
    },
    {
      label: "Hóspedes hoje",
      value: hospedesHoje.toString(),
      hint: "Pessoas hospedadas em " + formatDateBR(HOJE),
      icon: Users,
      tone: "ocean",
    },
  ] as const;

  const toneClass = {
    ocean: "bg-brand-ocean/10 text-brand-ocean",
    tropical: "bg-brand-tropical/10 text-brand-tropical",
    sand: "bg-brand-sand text-brand-ocean-dark",
  };

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Dashboard"
        description={`Visão geral da operação · referência: ${formatDateBR(HOJE)}`}
        action={
          <Button asChild className="bg-brand-ocean hover:bg-brand-ocean-dark">
            <Link href="/admin/reservas">
              Ver todas as reservas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <article
            key={c.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {c.label}
              </p>
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${toneClass[c.tone]}`}
              >
                <c.icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-4 font-display text-3xl text-slate-900">{c.value}</p>
            <p className="mt-1 text-xs text-slate-500">{c.hint}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <header className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-lg text-slate-900">
                Reservas por mês
              </h2>
              <p className="text-xs text-slate-500">
                Últimos 6 meses · check-ins por mês
              </p>
            </div>
          </header>
          <div className="mt-6">
            <ReservasBarChart data={dataChart} />
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <header>
            <h2 className="font-display text-lg text-slate-900">
              Snapshot dos quartos
            </h2>
            <p className="text-xs text-slate-500">
              Disponibilidade atual por acomodação
            </p>
          </header>
          <ul className="mt-5 space-y-3">
            {Object.entries(statusQuartoMock).map(([slug, status]) => (
              <li
                key={slug}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5"
              >
                <span className="flex items-center gap-2 text-sm font-medium text-slate-800">
                  <BedDouble className="h-4 w-4 text-slate-400" />
                  {nomeDoQuarto(slug)}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
                    status === "disponivel"
                      ? "bg-emerald-100 text-emerald-700 ring-emerald-200"
                      : status === "ocupado"
                      ? "bg-sky-100 text-sky-700 ring-sky-200"
                      : "bg-amber-100 text-amber-800 ring-amber-200"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {status === "disponivel"
                    ? "Disponível"
                    : status === "ocupado"
                    ? "Ocupado"
                    : "Manutenção"}
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="/admin/quartos"
            className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-brand-ocean hover:text-brand-ocean-dark"
          >
            Gerenciar quartos
            <ArrowRight className="h-3 w-3" />
          </Link>
        </article>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <header className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 p-6">
          <div>
            <h2 className="font-display text-lg text-slate-900">
              Próximas reservas (próximos 7 dias)
            </h2>
            <p className="text-xs text-slate-500">
              {proximos7.length}{" "}
              {proximos7.length === 1 ? "reserva chegando" : "reservas chegando"}
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-slate-200"
          >
            <Link href="/admin/reservas">Gerenciar reservas</Link>
          </Button>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-3">Hóspede</th>
                <th className="px-6 py-3">Quarto</th>
                <th className="px-6 py-3">Check-in</th>
                <th className="px-6 py-3">Check-out</th>
                <th className="px-6 py-3">Valor</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {proximos7.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-sm text-slate-500"
                  >
                    Nenhuma chegada nos próximos 7 dias.
                  </td>
                </tr>
              ) : (
                proximos7.map((r) => (
                  <tr
                    key={r.id}
                    className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50"
                  >
                    <td className="px-6 py-3">
                      <p className="font-medium text-slate-900">{r.hospede}</p>
                      <p className="text-xs text-slate-500">{r.id}</p>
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
                    <td className="px-6 py-3 font-medium text-slate-900">
                      {formatCurrency(r.total)}
                    </td>
                    <td className="px-6 py-3">
                      <ReservaStatusBadge status={r.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
