"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, MapPin, Sun } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const attractions = [
  {
    name: "Praia do Forte",
    distance: "5 min a pé",
    description:
      "A praia mais famosa de Cabo Frio, com areia branca fininha e mar transparente.",
    icon: Sun,
  },
  {
    name: "Praia das Conchas",
    distance: "15 min de carro",
    description:
      "Águas calmas e mornas, ideal para famílias e para mergulho contemplativo.",
    icon: Sun,
  },
  {
    name: "Arraial do Cabo",
    distance: "25 min de carro",
    description:
      "O 'Caribe brasileiro', com passeios de barco e a icônica Praia do Farol.",
    icon: Compass,
  },
  {
    name: "Búzios",
    distance: "35 min de carro",
    description:
      "Ruas charmosas, gastronomia premiada e mais de 20 praias para conhecer.",
    icon: Compass,
  },
  {
    name: "Duna do Pero",
    distance: "10 min de carro",
    description:
      "Dunas brancas para sandboard ao pôr do sol e fotos cinematográficas.",
    icon: MapPin,
  },
  {
    name: "Centro Histórico",
    distance: "8 min de carro",
    description:
      "Convento e Igreja Nossa Senhora dos Anjos (1696), feiras e gastronomia local.",
    icon: MapPin,
  },
];

export function LocationSection() {
  return (
    <section className="py-20">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Localização"
          title="No coração da Região dos Lagos"
          description="A Pousada Praia do Forte fica em Cabo Frio, um dos destinos mais procurados do litoral fluminense. Aqui você está a poucos minutos das praias mais lindas do Rio."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/praia-forte.avif"
                alt="Praia do Forte em Cabo Frio com águas cristalinas"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-ocean-dark/85 via-brand-ocean-dark/20 to-transparent p-6 text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-sand px-3 py-1 text-xs font-semibold text-brand-ocean-dark">
                  <MapPin className="h-3.5 w-3.5" />
                  Cabo Frio — RJ
                </span>
                <p className="mt-3 font-display text-2xl">
                  Av. dos Pescadores, 1234 — Praia do Forte
                </p>
                <p className="mt-1 text-sm text-white/80">
                  CEP 28906-200 · Região dos Lagos
                </p>
              </div>
            </div>
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="prose prose-slate max-w-none"
            >
              <p className="text-base leading-relaxed text-muted-foreground">
                Conhecida por suas dunas brancas e pelo mar de água azul-turquesa,{" "}
                <strong className="text-brand-ocean-dark">Cabo Frio</strong> é
                um destino que combina natureza, história e gastronomia. A
                cidade fundada em 1615 guarda igrejas centenárias, ruas de
                pedra e uma cena culinária que celebra os frutos do mar.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                A Pousada Praia do Forte está estrategicamente localizada na
                Praia do Forte, com fácil acesso a{" "}
                <strong className="text-brand-tropical">
                  Arraial do Cabo, Búzios
                </strong>{" "}
                e às demais praias da região.
              </p>
            </motion.div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {attractions.map((spot, i) => (
                <motion.div
                  key={spot.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group rounded-xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-brand-ocean/40 hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-ocean/10 text-brand-ocean transition-colors group-hover:bg-brand-ocean group-hover:text-white">
                      <spot.icon className="h-4 w-4" />
                    </span>
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-semibold text-brand-ocean-dark">
                          {spot.name}
                        </p>
                        <span className="text-xs font-medium text-brand-tropical">
                          {spot.distance}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {spot.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
