"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920"
          alt="Praia paradisíaca ao amanhecer com águas cristalinas"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-ocean-dark/60 via-brand-ocean-dark/35 to-brand-ocean-dark/80" />
      </div>

      <div className="container-tight relative flex h-full flex-col justify-end pb-20 pt-32 text-white md:justify-center md:pb-0">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide backdrop-blur"
          >
            <MapPin className="h-3.5 w-3.5 text-brand-sand" />
            Praia do Forte · Cabo Frio — RJ
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: "easeOut" }}
            className="mt-6 font-display text-5xl leading-[1.05] text-balance md:text-7xl"
          >
            Seu paraíso em <span className="text-brand-sand">Cabo Frio</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="mt-6 max-w-2xl text-lg text-white/90 md:text-xl"
          >
            Desperte com o som do mar e a brisa do Atlântico.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: "easeOut" }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-brand-ocean px-7 text-base font-semibold text-white shadow-lg shadow-brand-ocean/40 transition-all hover:-translate-y-0.5 hover:bg-brand-ocean-dark hover:shadow-xl"
            >
              <Link href="/reservas">
                Reserve Agora
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-white/40 bg-white/10 px-7 text-base font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/20 hover:text-white"
            >
              <Link href="/quartos">Conheça Nossos Quartos</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/85"
          >
            <div className="flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-brand-sand text-brand-sand"
                  />
                ))}
              </div>
              <span>4,9 · 320+ avaliações</span>
            </div>
            <span className="hidden h-4 w-px bg-white/30 sm:block" aria-hidden />
            <span>Café da manhã artesanal</span>
            <span className="hidden h-4 w-px bg-white/30 sm:block" aria-hidden />
            <span>Wi-Fi de alta velocidade</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute inset-x-0 bottom-6 hidden justify-center md:flex"
      >
        <div className="flex flex-col items-center text-xs uppercase tracking-[0.3em] text-white/70">
          <span>Role</span>
          <motion.span
            animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="mt-2 h-10 w-px origin-top bg-white/60"
          />
        </div>
      </motion.div>
    </section>
  );
}
