"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

type Resto = {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
  expirado: boolean;
};

function calcular(validade: string): Resto {
  const alvo = new Date(validade).getTime();
  const agora = Date.now();
  const diff = alvo - agora;
  if (diff <= 0) {
    return { dias: 0, horas: 0, minutos: 0, segundos: 0, expirado: true };
  }
  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);
  return { dias, horas, minutos, segundos, expirado: false };
}

export function PacoteCountdown({ validade }: { validade: string }) {
  const [resto, setResto] = useState<Resto | null>(null);

  useEffect(() => {
    setResto(calcular(validade));
    const id = setInterval(() => setResto(calcular(validade)), 1000);
    return () => clearInterval(id);
  }, [validade]);

  if (!resto) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full bg-sand-100 px-3 py-1.5 text-xs font-medium text-sand-900">
        <Clock className="h-3.5 w-3.5" />
        Carregando…
      </div>
    );
  }

  if (resto.expirado) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
        <Clock className="h-3.5 w-3.5" />
        Oferta encerrada
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-sand-100 px-3 py-1.5 text-xs font-medium text-sand-900">
      <Clock className="h-3.5 w-3.5" />
      <span>
        Termina em{" "}
        <strong className="tabular-nums">
          {String(resto.dias).padStart(2, "0")}d{" "}
          {String(resto.horas).padStart(2, "0")}h{" "}
          {String(resto.minutos).padStart(2, "0")}m{" "}
          {String(resto.segundos).padStart(2, "0")}s
        </strong>
      </span>
    </div>
  );
}
