"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const testimonials = [
  {
    name: "Marina e Rafael",
    location: "São Paulo — SP",
    text: "Foi nossa segunda vez na Pousada Praia do Forte e já estamos planejando a próxima. O café da manhã é absurdo, e a equipe trata cada hóspede como família.",
    rating: 5,
  },
  {
    name: "Júlia Andrade",
    location: "Belo Horizonte — MG",
    text: "Quarto impecável, vista linda e localização perfeita. Em poucos minutos a pé você está na Praia do Forte, com as águas mais transparentes do RJ.",
    rating: 5,
  },
  {
    name: "Família Costa",
    location: "Curitiba — PR",
    text: "Viajamos com as crianças e a estrutura familiar surpreendeu. Atenção aos detalhes em todos os ambientes. Voltaremos com certeza.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Hóspedes"
          title="O que dizem quem se hospedou com a gente"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative flex h-full flex-col rounded-2xl border bg-card p-6 shadow-sm"
            >
              <Quote className="h-8 w-8 text-ocean-200" aria-hidden />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                {t.text}
              </blockquote>
              <div className="mt-6 flex items-center justify-between border-t pt-4">
                <figcaption>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </figcaption>
                <div className="flex">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-sand-400 text-sand-400"
                    />
                  ))}
                </div>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
