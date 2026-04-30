"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  categoriasGaleria,
  fotosGaleria,
  type FiltroCategoria,
} from "@/lib/galeria";

const aspectClasses: Record<string, string> = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/10]",
};

export function GalleryGrid() {
  const [active, setActive] = useState<FiltroCategoria>("todos");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered =
    active === "todos"
      ? fotosGaleria
      : fotosGaleria.filter((f) => f.categoria === active);

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(() => {
    setOpenIndex((i) => (i === null ? null : (i + 1) % filtered.length));
  }, [filtered.length]);
  const prev = useCallback(() => {
    setOpenIndex((i) =>
      i === null ? null : (i - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (openIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, close, next, prev]);

  useEffect(() => {
    setOpenIndex(null);
  }, [active]);

  const current = openIndex !== null ? filtered[openIndex] : null;

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {categoriasGaleria.map((cat) => {
          const isActive = active === cat.value;
          return (
            <button
              key={cat.value}
              onClick={() => setActive(cat.value)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                isActive
                  ? "border-brand-ocean bg-brand-ocean text-white shadow-md shadow-brand-ocean/20"
                  : "border-border bg-background text-muted-foreground hover:-translate-y-0.5 hover:border-brand-ocean/40 hover:text-brand-ocean-dark"
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((foto, i) => (
            <motion.button
              key={foto.id}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.35,
                delay: (i % 6) * 0.04,
                ease: "easeOut",
              }}
              onClick={() => setOpenIndex(i)}
              aria-label={`Abrir foto: ${foto.alt}`}
              className={cn(
                "group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl bg-muted shadow-sm transition-shadow hover:shadow-xl",
                aspectClasses[foto.aspecto]
              )}
            >
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-ocean-dark/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-left text-sm text-white">
                  {foto.alt}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-brand-ocean-dark">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {current && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Visualização ampliada"
            onClick={close}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                close();
              }}
              aria-label="Fechar"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  aria-label="Foto anterior"
                  className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:left-6"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  aria-label="Próxima foto"
                  className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-6"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-[85vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-black">
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 text-sm text-white/90">
                <p className="line-clamp-2">{current.alt}</p>
                <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
                  {(openIndex ?? 0) + 1} / {filtered.length}
                </span>
              </div>
              <p className="mt-1 text-center text-xs text-white/50">
                Use ← → para navegar · ESC para fechar
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
