"use client";

import { Instagram, MessageCircle, Share2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

export function ShareButtons({ titulo, slug }: { titulo: string; slug: string }) {
  const { toast } = useToast();
  const url =
    typeof window !== "undefined"
      ? `${window.location.origin}/blog/${slug}`
      : `https://pousadapraiadofortecf.com.br/blog/${slug}`;
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${titulo} — ${url}`)}`;

  async function copiar() {
    try {
      await navigator.clipboard.writeText(url);
      toast({ title: "Link copiado", description: "Cole onde quiser." });
    } catch {
      toast({
        title: "Não foi possível copiar",
        description: "Copie da barra de endereço do navegador.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-9 items-center gap-2 rounded-full bg-brand-tropical px-4 text-xs font-medium text-white shadow-sm transition hover:bg-brand-tropical-dark"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        WhatsApp
      </a>
      <a
        href="https://instagram.com/pousadapraiadofortecf"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-9 items-center gap-2 rounded-full border bg-card px-4 text-xs font-medium transition hover:border-brand-ocean/50 hover:text-brand-ocean"
      >
        <Instagram className="h-3.5 w-3.5" />
        Instagram
      </a>
      <button
        type="button"
        onClick={copiar}
        className="inline-flex h-9 items-center gap-2 rounded-full border bg-card px-4 text-xs font-medium transition hover:border-brand-ocean/50 hover:text-brand-ocean"
      >
        <Share2 className="h-3.5 w-3.5" />
        Copiar link
      </button>
    </div>
  );
}
