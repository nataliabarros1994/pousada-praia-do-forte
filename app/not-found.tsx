import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center pt-24">
      <div className="container-tight text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ocean-600">
          404
        </p>
        <h1 className="mt-3 font-display text-4xl md:text-5xl">
          Página não encontrada
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          Parece que essa onda nos levou para longe. Volte para a página inicial
          e continue explorando a Praia do Forte.
        </p>
        <Button asChild variant="ocean" size="lg" className="mt-8">
          <Link href="/">Voltar ao início</Link>
        </Button>
      </div>
    </section>
  );
}
