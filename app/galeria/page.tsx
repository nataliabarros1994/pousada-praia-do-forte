import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { GalleryGrid } from "@/components/sections/gallery-grid";

export const metadata: Metadata = {
  title: "Galeria",
  description:
    "Veja fotos da Pousada Praia do Forte em Cabo Frio: quartos, áreas comuns, gastronomia e a Praia do Forte.",
};

export default function GaleriaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Galeria"
        title="Conheça nossos ambientes"
        description="Um passeio visual pela pousada, pelos quartos e pelas paisagens de Cabo Frio."
        image="/images/jardim-tropical.webp"
      />
      <section className="py-16">
        <div className="container-tight">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
