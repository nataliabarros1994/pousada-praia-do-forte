"use client";

import { motion } from "framer-motion";
import { Coffee, MapPin, Waves, Wifi } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const features = [
  {
    icon: MapPin,
    accent: "ocean",
    title: "Localização privilegiada",
    description:
      "A apenas 200m da praia, com fácil acesso aos principais pontos turísticos de Cabo Frio.",
  },
  {
    icon: Coffee,
    accent: "sand",
    title: "Café da manhã artesanal",
    description:
      "Frutas tropicais, pães da casa, bolos e tapiocas — tudo incluso na sua diária.",
  },
  {
    icon: Wifi,
    accent: "tropical",
    title: "Wi-Fi e estacionamento",
    description:
      "Internet de alta velocidade em todos os ambientes e estacionamento privativo gratuito.",
  },
  {
    icon: Waves,
    accent: "ocean",
    title: "Piscina e área de lazer",
    description:
      "Piscina com deck, espreguiçadeiras, jardim tropical e bar molhado para os hóspedes.",
  },
] as const;

const accentClasses = {
  ocean: "bg-brand-ocean/10 text-brand-ocean ring-brand-ocean/20",
  sand: "bg-brand-sand text-brand-ocean-dark ring-brand-sand-dark/40",
  tropical: "bg-brand-tropical/10 text-brand-tropical ring-brand-tropical/20",
} as const;

export function FeaturesSection() {
  return (
    <section className="bg-muted/40 py-20">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Diferenciais"
          title="Tudo o que você precisa para uma estadia memorável"
          description="Detalhes pensados para tornar cada momento na Pousada Praia do Forte especial."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group relative h-full rounded-2xl border bg-background p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ring-1 ring-inset transition-transform group-hover:scale-105 ${accentClasses[feature.accent]}`}
              >
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg text-brand-ocean-dark">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
