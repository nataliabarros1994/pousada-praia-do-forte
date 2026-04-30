import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import {
  SobreEquipe,
  SobreHistoria,
  SobreParceiros,
  SobrePremios,
  SobreTimeline,
  SobreValores,
} from "@/components/sections/sobre-sections";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "Conheça a história da Pousada Praia do Forte em Cabo Frio: fundada em 2008 pela família Oliveira, sua equipe, valores, prêmios e parceiros locais da Região dos Lagos.",
};

export default function SobrePage() {
  return (
    <>
      <PageHeader
        eyebrow="Sobre nós"
        title="Uma pousada feita de mar, sol e afeto"
        description="Pequena pousada boutique no coração da Praia do Forte, em Cabo Frio. Família, hospitalidade e mais de 15 anos recebendo viajantes do mundo todo."
        image="/images/fachada-pousada.webp"
      />
      <SobreHistoria />
      <SobreValores />
      <SobreTimeline />
      <SobreEquipe />
      <SobrePremios />
      <SobreParceiros />
    </>
  );
}
