import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";
import { RoomCard } from "@/components/sections/room-card";
import { quartos } from "@/lib/quartos";

export function FeaturedRooms() {
  const destaques = quartos.filter((q) => q.destaque).slice(0, 3);
  return (
    <section className="py-20">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Acomodações"
          title="Quartos pensados para você relaxar"
          description="Cada acomodação combina conforto, decoração local e a brisa do mar de Cabo Frio."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {destaques.map((quarto, i) => (
            <RoomCard key={quarto.id} quarto={quarto} index={i} />
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/quartos">Ver todos os quartos</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
