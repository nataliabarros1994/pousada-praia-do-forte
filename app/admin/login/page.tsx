"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Anchor, Lock, LogIn, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { ADMIN_EMAIL, ADMIN_PASSWORD, login } from "@/lib/admin-auth";

const schema = z.object({
  email: z.string().email("Informe um e-mail válido."),
  password: z.string().min(4, "Informe a senha."),
});
type Values = z.infer<typeof schema>;

function LoginInner() {
  const router = useRouter();
  const search = useSearchParams();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const from = search.get("from") || "/admin/dashboard";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: Values) {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 400));
    const res = login(values.email, values.password);
    if (!res.ok) {
      toast({
        variant: "destructive",
        title: "Não foi possível entrar",
        description: res.error,
      });
      setSubmitting(false);
      return;
    }
    toast({
      variant: "success",
      title: "Bem-vindo!",
      description: "Você está logado no painel administrativo.",
    });
    router.replace(from.startsWith("/admin") ? from : "/admin/dashboard");
    router.refresh();
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-brand-ocean-dark via-brand-ocean to-brand-ocean-light lg:block">
        <div
          className="absolute inset-0 opacity-30"
          aria-hidden
          style={{
            backgroundImage:
              "radial-gradient(at 20% 20%, rgba(245,230,200,0.5) 0, transparent 45%), radial-gradient(at 80% 80%, rgba(45,138,78,0.4) 0, transparent 50%)",
          }}
        />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Link href="/" className="inline-flex items-center gap-2.5 font-display text-xl">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30">
              <Anchor className="h-5 w-5" />
            </span>
            Pousada Praia do Forte
          </Link>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-sand">
              Painel administrativo
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight">
              Gestão de reservas, quartos e operação
            </h1>
            <p className="mt-4 max-w-md text-white/80">
              Acompanhe métricas em tempo real, confirme reservas e ajuste a
              disponibilidade dos quartos. Acesso restrito à equipe da
              pousada.
            </p>
          </div>
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} Pousada Praia do Forte — Cabo Frio, RJ
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-slate-900 lg:hidden"
          >
            <Anchor className="h-4 w-4" />
            Pousada Praia do Forte
          </Link>
          <h2 className="font-display text-3xl text-slate-900">Entrar</h2>
          <p className="mt-2 text-sm text-slate-600">
            Use suas credenciais administrativas para acessar o painel.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="email"
                  type="email"
                  autoComplete="username"
                  placeholder="admin@pousadapraiadofortecf.com.br"
                  className="h-11 pl-10"
                  {...register("email")}
                />
              </div>
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="h-11 pl-10"
                  {...register("password")}
                />
              </div>
              {errors.password && (
                <p className="text-xs text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="h-12 w-full rounded-full bg-brand-ocean text-white shadow-md shadow-brand-ocean/30 hover:bg-brand-ocean-dark"
            >
              <LogIn className="h-4 w-4" />
              {submitting ? "Entrando..." : "Entrar no painel"}
            </Button>
          </form>

          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
            <p className="font-semibold text-slate-700">
              Credenciais de demonstração
            </p>
            <p className="mt-1">
              <code className="font-mono text-slate-700">{ADMIN_EMAIL}</code>
              <br />
              <code className="font-mono text-slate-700">{ADMIN_PASSWORD}</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginInner />
    </Suspense>
  );
}
