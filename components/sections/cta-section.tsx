"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/praia-forte.avif"
          alt="Praia do Forte em Cabo Frio"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-950/85 via-ocean-900/70 to-ocean-700/40" />
      </div>
      <div className="container-tight relative py-24 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h2 className="font-display text-3xl text-balance md:text-5xl">
            Sua próxima viagem para Cabo Frio começa aqui
          </h2>
          <p className="mt-4 text-base text-white/85 md:text-lg">
            Reserve direto com a pousada e garanta a melhor tarifa, café da
            manhã artesanal incluso e benefícios exclusivos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="ocean">
              <Link href="/reservas">Reservar agora</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white"
            >
              <Link href="/contato">Falar com a recepção</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
