"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  differenceInCalendarDays,
  format,
  parseISO,
  isValid,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import type { DateRange } from "react-day-picker";
import {
  ArrowRight,
  Baby,
  CalendarDays,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/components/ui/use-toast";
import { quartos } from "@/lib/quartos";
import { cn, formatCurrency } from "@/lib/utils";

const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
const STORAGE_KEY = "ms-reservas";

const schema = z
  .object({
    range: z
      .object({
        from: z.date({ required_error: "Selecione a data de check-in." }),
        to: z.date({ required_error: "Selecione a data de check-out." }),
      })
      .refine((v) => v.to > v.from, "Check-out deve ser após check-in."),
    quartoSlug: z.string().min(1, "Escolha um quarto."),
    adultos: z.coerce
      .number({ invalid_type_error: "Informe os adultos." })
      .int()
      .min(1, "Pelo menos 1 adulto.")
      .max(6, "Máximo 6 adultos."),
    criancas: z.coerce
      .number({ invalid_type_error: "Informe as crianças." })
      .int()
      .min(0)
      .max(4, "Máximo 4 crianças."),
    nome: z.string().min(2, "Informe seu nome completo."),
    email: z.string().email("Informe um e-mail válido."),
    telefone: z.string().min(10, "Informe um telefone válido."),
    cpf: z
      .string()
      .regex(cpfRegex, "CPF deve estar no formato 000.000.000-00."),
    pedidos: z.string().optional(),
  })
  .superRefine((val, ctx) => {
    const quarto = quartos.find((q) => q.slug === val.quartoSlug);
    if (!quarto) return;
    const total = val.adultos + val.criancas;
    if (total > quarto.capacidade) {
      ctx.addIssue({
        path: ["adultos"],
        code: z.ZodIssueCode.custom,
        message: `O quarto ${quarto.nome} acomoda até ${quarto.capacidade} hóspedes.`,
      });
    }
  });

type ReservationValues = z.infer<typeof schema>;

type ConfirmedReservation = ReservationValues & {
  id: string;
  criadaEm: string;
  noites: number;
  diaria: number;
  total: number;
};

function maskCPF(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function parseDateParam(s: string | null): Date | undefined {
  if (!s) return undefined;
  const d = parseISO(s);
  return isValid(d) ? d : undefined;
}

export function ReservationForm() {
  const params = useSearchParams();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedReservation | null>(
    null
  );

  const initialFrom = parseDateParam(params.get("checkin"));
  const initialTo = parseDateParam(params.get("checkout"));
  const initialAdultos = Number(params.get("hospedes")) || 2;
  const initialQuarto = params.get("quarto") ?? "";

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm<ReservationValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      range:
        initialFrom && initialTo ? { from: initialFrom, to: initialTo } : undefined,
      quartoSlug: initialQuarto,
      adultos: Math.min(Math.max(initialAdultos, 1), 6),
      criancas: 0,
      nome: "",
      email: "",
      telefone: "",
      cpf: "",
      pedidos: "",
    },
  });

  const range = watch("range") as DateRange | undefined;
  const quartoSlug = watch("quartoSlug");
  const adultos = watch("adultos") || 0;
  const criancas = watch("criancas") || 0;

  const quarto = useMemo(
    () => quartos.find((q) => q.slug === quartoSlug),
    [quartoSlug]
  );
  const noites =
    range?.from && range?.to
      ? Math.max(differenceInCalendarDays(range.to, range.from), 0)
      : 0;
  const diaria = quarto?.preco ?? 0;
  const subtotal = diaria * noites;
  const taxas = Math.round(subtotal * 0.05);
  const total = subtotal + taxas;

  async function onSubmit(values: ReservationValues) {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));

    const reservation: ConfirmedReservation = {
      ...values,
      id: `PPF-${Date.now().toString(36).toUpperCase()}`,
      criadaEm: new Date().toISOString(),
      noites,
      diaria,
      total,
    };

    try {
      const existing = JSON.parse(
        window.localStorage.getItem(STORAGE_KEY) ?? "[]"
      );
      existing.push({
        ...reservation,
        range: {
          from: reservation.range.from.toISOString(),
          to: reservation.range.to.toISOString(),
        },
      });
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // localStorage indisponível — segue só com o estado em memória
    }

    toast({
      variant: "success",
      title: "Reserva confirmada!",
      description: `Código ${reservation.id}. Salvamos no seu navegador.`,
    });
    setConfirmed(reservation);
    setSubmitting(false);
  }

  function novaReserva() {
    setConfirmed(null);
    reset({
      range: undefined,
      quartoSlug: "",
      adultos: 2,
      criancas: 0,
      nome: "",
      email: "",
      telefone: "",
      cpf: "",
      pedidos: "",
    });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (confirmed) {
    return <ConfirmationCard reservation={confirmed} onNew={novaReserva} />;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-6 md:grid-cols-[1.5fr_1fr]"
    >
      <div className="space-y-6">
        <fieldset className="rounded-2xl border bg-card p-6 shadow-sm">
          <legend className="px-2 text-sm font-semibold uppercase tracking-wider text-brand-ocean">
            Datas e quarto
          </legend>

          <div className="space-y-2">
            <Label>Check-in e check-out</Label>
            <Controller
              control={control}
              name="range"
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        "h-11 w-full justify-start text-left font-normal",
                        !field.value?.from && "text-muted-foreground"
                      )}
                    >
                      <CalendarDays className="h-4 w-4" />
                      {field.value?.from ? (
                        field.value.to ? (
                          <>
                            {format(field.value.from, "dd 'de' LLLL", {
                              locale: ptBR,
                            })}{" "}
                            —{" "}
                            {format(field.value.to, "dd 'de' LLLL yyyy", {
                              locale: ptBR,
                            })}
                          </>
                        ) : (
                          format(field.value.from, "dd 'de' LLLL yyyy", {
                            locale: ptBR,
                          })
                        )
                      ) : (
                        "Escolha as datas"
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="range"
                      numberOfMonths={2}
                      selected={field.value as DateRange | undefined}
                      onSelect={field.onChange}
                      disabled={{ before: new Date() }}
                      defaultMonth={field.value?.from ?? new Date()}
                    />
                  </PopoverContent>
                </Popover>
              )}
            />
            {errors.range && (
              <p className="text-xs text-destructive">
                {errors.range.message ??
                  errors.range.from?.message ??
                  errors.range.to?.message}
              </p>
            )}
          </div>

          <div className="mt-5 space-y-2">
            <Label>Quarto</Label>
            <Controller
              control={control}
              name="quartoSlug"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um quarto" />
                  </SelectTrigger>
                  <SelectContent>
                    {quartos.map((q) => (
                      <SelectItem key={q.slug} value={q.slug}>
                        {q.nome} — {formatCurrency(q.preco)}/noite · até{" "}
                        {q.capacidade}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.quartoSlug && (
              <p className="text-xs text-destructive">
                {errors.quartoSlug.message}
              </p>
            )}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label
                htmlFor="adultos"
                className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground"
              >
                <Users className="h-3.5 w-3.5" />
                Adultos
              </Label>
              <Input
                id="adultos"
                type="number"
                min={1}
                max={6}
                {...register("adultos")}
              />
              {errors.adultos && (
                <p className="text-xs text-destructive">
                  {errors.adultos.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="criancas"
                className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground"
              >
                <Baby className="h-3.5 w-3.5" />
                Crianças (até 12 anos)
              </Label>
              <Input
                id="criancas"
                type="number"
                min={0}
                max={4}
                {...register("criancas")}
              />
              {errors.criancas && (
                <p className="text-xs text-destructive">
                  {errors.criancas.message}
                </p>
              )}
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border bg-card p-6 shadow-sm">
          <legend className="px-2 text-sm font-semibold uppercase tracking-wider text-brand-ocean">
            Dados do hóspede
          </legend>

          <div className="space-y-2">
            <Label htmlFor="nome">Nome completo</Label>
            <Input id="nome" placeholder="Seu nome" {...register("nome")} />
            {errors.nome && (
              <p className="text-xs text-destructive">{errors.nome.message}</p>
            )}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground"
              >
                <Mail className="h-3.5 w-3.5" />
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="voce@email.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="telefone"
                className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground"
              >
                <Phone className="h-3.5 w-3.5" />
                Telefone / WhatsApp
              </Label>
              <Input
                id="telefone"
                placeholder="(22) 00000-0000"
                {...register("telefone")}
              />
              {errors.telefone && (
                <p className="text-xs text-destructive">
                  {errors.telefone.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-5 space-y-2">
            <Label htmlFor="cpf">CPF</Label>
            <Controller
              control={control}
              name="cpf"
              render={({ field }) => (
                <Input
                  id="cpf"
                  inputMode="numeric"
                  placeholder="000.000.000-00"
                  value={field.value}
                  onChange={(e) => field.onChange(maskCPF(e.target.value))}
                  onBlur={field.onBlur}
                  maxLength={14}
                />
              )}
            />
            {errors.cpf && (
              <p className="text-xs text-destructive">{errors.cpf.message}</p>
            )}
          </div>
        </fieldset>

        <fieldset className="rounded-2xl border bg-card p-6 shadow-sm">
          <legend className="px-2 text-sm font-semibold uppercase tracking-wider text-brand-ocean">
            Pedidos especiais
          </legend>
          <Textarea
            placeholder="Andar alto, cama extra, transfer, restrições alimentares, etc."
            rows={4}
            {...register("pedidos")}
          />
          <p className="mt-2 text-xs text-muted-foreground">
            Faremos o possível para atender. Pedidos estão sujeitos à
            disponibilidade.
          </p>
        </fieldset>
      </div>

      <aside className="space-y-4 rounded-2xl border bg-brand-ocean/5 p-6 lg:sticky lg:top-28 lg:self-start">
        <div className="flex items-center gap-2 text-brand-ocean-dark">
          <Sparkles className="h-4 w-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Resumo da reserva
          </span>
        </div>

        <div>
          <p className="font-display text-xl text-brand-ocean-dark">
            {quarto ? quarto.nome : "Selecione um quarto"}
          </p>
          {quarto && (
            <p className="text-sm text-muted-foreground">
              {quarto.tipo} · {formatCurrency(quarto.preco)} por noite
            </p>
          )}
        </div>

        <Separator />

        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Check-in</dt>
            <dd>
              {range?.from
                ? format(range.from, "dd LLL yyyy", { locale: ptBR })
                : "—"}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Check-out</dt>
            <dd>
              {range?.to
                ? format(range.to, "dd LLL yyyy", { locale: ptBR })
                : "—"}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Noites</dt>
            <dd>{noites || "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Hóspedes</dt>
            <dd>
              {adultos + criancas > 0
                ? `${adultos} adulto(s)${
                    criancas ? ` + ${criancas} criança(s)` : ""
                  }`
                : "—"}
            </dd>
          </div>
        </dl>

        <Separator />

        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">
              {noites
                ? `${formatCurrency(diaria)} × ${noites} ${noites > 1 ? "noites" : "noite"}`
                : "Subtotal"}
            </dt>
            <dd>{subtotal ? formatCurrency(subtotal) : "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Taxas e serviços (5%)</dt>
            <dd>{taxas ? formatCurrency(taxas) : "—"}</dd>
          </div>
          <div className="flex items-baseline justify-between border-t pt-3 text-base font-semibold text-brand-ocean-dark">
            <dt>Total</dt>
            <dd className="font-display text-xl">
              {total ? formatCurrency(total) : "—"}
            </dd>
          </div>
        </dl>

        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          className="h-12 w-full rounded-full bg-brand-ocean text-base font-semibold text-white shadow-md shadow-brand-ocean/30 hover:bg-brand-ocean-dark"
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              Confirmar Reserva
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Sem cobrança no momento — confirmamos a disponibilidade em até 1 hora.
        </p>
      </aside>
    </form>
  );
}

function ConfirmationCard({
  reservation,
  onNew,
}: {
  reservation: ConfirmedReservation;
  onNew: () => void;
}) {
  const quarto = quartos.find((q) => q.slug === reservation.quartoSlug);
  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-2xl border-2 border-brand-tropical/30 bg-white shadow-xl">
        <div className="rounded-t-2xl bg-gradient-to-br from-brand-tropical to-brand-tropical-dark px-8 py-10 text-center text-white">
          <CheckCircle2 className="mx-auto h-14 w-14" />
          <h2 className="mt-4 font-display text-3xl">Reserva confirmada!</h2>
          <p className="mt-2 text-white/85">
            Salvamos sua reserva com o código abaixo. Em até 1 hora você
            receberá um e-mail com a confirmação oficial.
          </p>
          <p className="mt-5 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-mono font-semibold tracking-wider backdrop-blur">
            {reservation.id}
          </p>
        </div>

        <div className="space-y-5 p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Quarto
            </p>
            <p className="mt-1 font-display text-xl text-brand-ocean-dark">
              {quarto?.nome ?? reservation.quartoSlug}
            </p>
          </div>
          <Separator />
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Check-in
              </dt>
              <dd className="mt-1 font-medium">
                {format(reservation.range.from, "dd 'de' LLLL yyyy", {
                  locale: ptBR,
                })}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Check-out
              </dt>
              <dd className="mt-1 font-medium">
                {format(reservation.range.to, "dd 'de' LLLL yyyy", {
                  locale: ptBR,
                })}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Hóspedes
              </dt>
              <dd className="mt-1 font-medium">
                {reservation.adultos} adulto(s)
                {reservation.criancas
                  ? ` + ${reservation.criancas} criança(s)`
                  : ""}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Noites
              </dt>
              <dd className="mt-1 font-medium">{reservation.noites}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Hóspede titular
              </dt>
              <dd className="mt-1 font-medium">
                {reservation.nome} · {reservation.email} · {reservation.telefone}
              </dd>
            </div>
          </dl>

          <Separator />
          <div className="flex items-baseline justify-between">
            <p className="text-sm text-muted-foreground">Total estimado</p>
            <p className="font-display text-3xl text-brand-ocean-dark">
              {formatCurrency(reservation.total)}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              onClick={onNew}
              className="h-12 flex-1 rounded-full bg-brand-ocean text-white hover:bg-brand-ocean-dark"
            >
              Fazer nova reserva
            </Button>
            <Button asChild variant="outline" className="h-12 flex-1 rounded-full">
              <Link href="/">Voltar para o início</Link>
            </Button>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Reserva salva localmente no seu navegador. Em ambiente real, este é
            o ponto de integração com o backend / motor de reservas.
          </p>
        </div>
      </div>
    </div>
  );
}
