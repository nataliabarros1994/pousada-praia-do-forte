"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const STORAGE_KEY = "ms-promo-mar20-dismissed";

export function PromoBanner() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const dismissed = sessionStorage.getItem(STORAGE_KEY) === "1";
      if (!dismissed) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function close() {
    setVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  }

  if (!mounted || !visible) return null;

  return (
    <div className="relative z-50 bg-gradient-to-r from-brand-tropical via-brand-ocean to-brand-ocean-dark text-white">
      <div className="container-tight flex items-center justify-between gap-3 py-2 text-xs sm:text-sm">
        <p className="flex flex-1 items-center gap-2 truncate sm:flex-none">
          <span aria-hidden>🌊</span>
          <span className="truncate">
            <strong>Oferta:</strong> 20% OFF para reservas até domingo. Use o
            código{" "}
            <code className="rounded bg-white/15 px-1.5 py-0.5 font-mono font-semibold">
              MAR20
            </code>{" "}
            ao reservar.
          </span>
        </p>
        <div className="flex items-center gap-1">
          <Link
            href="/pacotes"
            className="hidden whitespace-nowrap rounded-full bg-white/15 px-3 py-1 font-semibold transition-colors hover:bg-white/25 sm:inline-flex"
          >
            Ver pacotes
          </Link>
          <button
            type="button"
            onClick={close}
            aria-label="Fechar promoção"
            className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
