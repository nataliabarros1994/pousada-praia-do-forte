import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { AvaliacoesClient } from "@/components/sections/avaliacoes-client";
import { siteConfig } from "@/components/site-config";

export const metadata: Metadata = {
  title: "Avaliações de hóspedes",
  description: `Veja o que os hóspedes da ${siteConfig.name} dizem sobre a estadia em Cabo Frio. Notas por categoria, comentários verificados e espaço para deixar sua avaliação.`,
  openGraph: {
    title: `Avaliações · ${siteConfig.name}`,
    description: `O que os hóspedes da ${siteConfig.name} dizem sobre a pousada em Cabo Frio.`,
  },
};

export default function AvaliacoesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Quem ficou, conta"
        title="Avaliações de quem se hospedou na Pousada Praia do Forte"
        description="Comentários reais de hóspedes que viveram a experiência da pousada. Use os filtros para encontrar o que mais importa pra você."
      />
      <section className="container-tight py-16 md:py-20">
        <AvaliacoesClient />
      </section>
    </>
  );
}
