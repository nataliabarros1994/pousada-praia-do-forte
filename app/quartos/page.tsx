import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { QuartosFilters } from "@/components/sections/quartos-filters";
import { quartos } from "@/lib/quartos";

export const metadata: Metadata = {
  title: "Quartos e Suítes",
  description:
    "Conheça as 6 acomodações da Pousada Praia do Forte em Cabo Frio: Standard, Standard Twin, Luxo, Luxo Vista Mar, Suíte Família e Suíte Master.",
};

export default function QuartosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Acomodações"
        title="Escolha o quarto perfeito para sua estadia"
        description="Seis opções pensadas para diferentes estilos de viagem — todas com café da manhã artesanal incluso e acesso completo às áreas comuns."
        image="/images/quarto-standard.webp"
      />
      <section className="py-16">
        <div className="container-tight">
          <QuartosFilters quartos={quartos} />
        </div>
      </section>
    </>
  );
}
