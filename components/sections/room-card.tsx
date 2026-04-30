"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BedDouble, Maximize2, Sparkles, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { getAmenityIcon } from "@/lib/amenity-icons";
import type { Quarto } from "@/lib/quartos";

type RoomCardProps = {
  quarto: Quarto;
  index?: number;
};

export function RoomCard({ quarto, index = 0 }: RoomCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
    >
      <Link
        href={`/quartos/${quarto.slug}`}
        className="relative block aspect-[4/3] overflow-hidden"
      >
        <Image
          src={quarto.fotos[0]}
          alt={quarto.nome}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-3 top-3 flex flex-wrap items-start justify-between gap-2">
          <Badge className="border-transparent bg-white/90 text-brand-ocean-dark backdrop-blur">
            {quarto.tipo}
          </Badge>
          {quarto.destaque && (
            <Badge className="border-transparent bg-brand-tropical text-white shadow-md">
              <Sparkles className="mr-1 h-3 w-3" />
              Destaque
            </Badge>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl text-brand-ocean-dark">
          <Link
            href={`/quartos/${quarto.slug}`}
            className="transition-colors hover:text-brand-ocean"
          >
            {quarto.nome}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {quarto.descricaoCurta}
        </p>

        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-brand-ocean" />
            até {quarto.capacidade}
          </li>
          <li className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-brand-ocean" />
            {quarto.camas.split(" + ")[0]}
          </li>
          <li className="flex items-center gap-1.5">
            <Maximize2 className="h-4 w-4 text-brand-ocean" />
            {quarto.tamanho} m²
          </li>
        </ul>

        <div className="mt-5 border-t pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Amenidades
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-foreground/80">
            {quarto.amenidades.map((a) => {
              const Icon = getAmenityIcon(a);
              return (
                <li
                  key={a}
                  className="flex items-center gap-1.5"
                  title={a}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-brand-ocean" />
                  <span className="truncate">{a}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <div>
            <p className="text-xs text-muted-foreground">a partir de</p>
            <p className="font-display text-2xl text-brand-ocean-dark">
              {formatCurrency(quarto.preco)}
              <span className="text-sm font-normal text-muted-foreground">
                {" "}
                / noite
              </span>
            </p>
          </div>
          <Button
            asChild
            size="sm"
            className="h-10 rounded-full bg-brand-ocean px-5 font-semibold text-white shadow-md shadow-brand-ocean/20 hover:bg-brand-ocean-dark"
          >
            <Link href={`/reservas?quarto=${quarto.slug}`}>
              Reservar
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
