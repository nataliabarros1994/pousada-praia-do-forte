import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { ReservationForm } from "@/components/forms/reservation-form";

export const metadata: Metadata = {
  title: "Reservas",
  description:
    "Reserve direto com a Pousada Praia do Forte em Cabo Frio. Garanta a melhor tarifa, com café da manhã artesanal incluso.",
};

function FormSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-[1.5fr_1fr]">
      <div className="space-y-6">
        <div className="h-72 animate-pulse rounded-2xl bg-muted/50" />
        <div className="h-80 animate-pulse rounded-2xl bg-muted/50" />
      </div>
      <div className="h-96 animate-pulse rounded-2xl bg-muted/50" />
    </div>
  );
}

export default function ReservasPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reservas"
        title="Garanta sua estadia em Cabo Frio"
        description="Preencha o formulário e nosso time confirma a disponibilidade em até 1 hora. Reservar direto garante a melhor tarifa."
        image="/images/suite-superior.webp"
      />
      <section className="py-16">
        <div className="container-tight">
          <Suspense fallback={<FormSkeleton />}>
            <ReservationForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
