"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

function formatDateInput(date: Date) {
  return date.toISOString().split("T")[0];
}

export function BookingBanner() {
  const router = useRouter();
  const today = useMemo(() => formatDateInput(new Date()), []);
  const tomorrow = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return formatDateInput(d);
  }, []);

  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState(2);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkin) params.set("checkin", checkin);
    if (checkout) params.set("checkout", checkout);
    if (guests) params.set("hospedes", String(guests));
    const qs = params.toString();
    router.push(qs ? `/reservas?${qs}` : "/reservas");
  }

  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-ocean-dark via-brand-ocean to-brand-ocean-light" />
      <div
        className="absolute inset-0 -z-10 opacity-30"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(at 20% 20%, rgba(245,230,200,0.4) 0, transparent 45%), radial-gradient(at 80% 0%, rgba(45,138,78,0.35) 0, transparent 50%)",
        }}
      />

      <div className="container-tight">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-sand backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Reserva direta
            </span>
            <h2 className="mt-5 font-display text-4xl text-balance md:text-5xl">
              Garanta as melhores datas para sua viagem
            </h2>
            <p className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
              Reserve direto com a pousada e tenha tarifa exclusiva, café da
              manhã artesanal incluso e flexibilidade para alterar suas datas
              sem custo até 48h antes do check-in.
            </p>
            <ul className="mt-7 grid gap-3 text-sm text-white/85 sm:grid-cols-2">
              {[
                "Melhor tarifa garantida",
                "Cancelamento flexível",
                "Welcome drink na chegada",
                "Suporte 24h via WhatsApp",
              ].map((perk) => (
                <li key={perk} className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-tropical/30 text-brand-sand"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-sand" />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-black/5 md:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-ocean">
              Verifique disponibilidade
            </p>
            <h3 className="mt-2 font-display text-2xl text-brand-ocean-dark">
              Faça sua reserva em segundos
            </h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label
                  htmlFor="banner-checkin"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  <CalendarDays className="h-3.5 w-3.5" />
                  Check-in
                </Label>
                <Input
                  id="banner-checkin"
                  type="date"
                  min={today}
                  value={checkin}
                  onChange={(e) => {
                    setCheckin(e.target.value);
                    if (checkout && e.target.value && e.target.value >= checkout) {
                      setCheckout("");
                    }
                  }}
                  className="h-12"
                />
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="banner-checkout"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  <CalendarDays className="h-3.5 w-3.5" />
                  Check-out
                </Label>
                <Input
                  id="banner-checkout"
                  type="date"
                  min={checkin || tomorrow}
                  value={checkout}
                  onChange={(e) => setCheckout(e.target.value)}
                  className="h-12"
                />
              </div>
            </div>

            <div className="mt-4 space-y-1.5">
              <Label
                htmlFor="banner-guests"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                <Users className="h-3.5 w-3.5" />
                Hóspedes
              </Label>
              <Input
                id="banner-guests"
                type="number"
                min={1}
                max={6}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value) || 1)}
                className="h-12"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="mt-6 h-12 w-full rounded-full bg-brand-ocean text-base font-semibold text-white shadow-md shadow-brand-ocean/30 hover:bg-brand-ocean-dark"
            >
              Verificar disponibilidade
              <ArrowRight className="h-4 w-4" />
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Não cobramos no momento da consulta. Confirmação em até 1h.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
