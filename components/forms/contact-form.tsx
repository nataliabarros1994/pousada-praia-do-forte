"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";

const assuntos = [
  { value: "reserva", label: "Reserva" },
  { value: "informacoes", label: "Informações" },
  { value: "reclamacao", label: "Reclamação" },
  { value: "elogio", label: "Elogio" },
] as const;

const schema = z.object({
  nome: z.string().min(2, "Informe seu nome completo."),
  email: z.string().email("Informe um e-mail válido."),
  telefone: z.string().min(8, "Informe um telefone válido."),
  assunto: z.enum(["reserva", "informacoes", "reclamacao", "elogio"], {
    errorMap: () => ({ message: "Selecione um assunto." }),
  }),
  mensagem: z
    .string()
    .min(10, "A mensagem precisa de pelo menos 10 caracteres."),
});

type ContactValues = z.infer<typeof schema>;

const fieldClass =
  "peer block h-14 w-full rounded-lg border border-input bg-background px-4 pb-1 pt-5 text-sm text-foreground placeholder:text-transparent transition-colors focus:border-brand-ocean focus:outline-none focus:ring-4 focus:ring-brand-ocean/15 disabled:opacity-50";

const labelClass =
  "pointer-events-none absolute left-4 text-sm text-muted-foreground transition-all duration-200 top-1/2 -translate-y-1/2 peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:font-medium peer-focus:text-brand-ocean peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-medium";

export function ContactForm() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState<{ nome: string } | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      nome: "",
      email: "",
      telefone: "",
      assunto: undefined as unknown as ContactValues["assunto"],
      mensagem: "",
    },
  });

  const assuntoValue = watch("assunto");

  async function onSubmit(values: ContactValues) {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    toast({
      variant: "success",
      title: "Mensagem enviada!",
      description: `Obrigado, ${values.nome.split(" ")[0]}. Retornaremos em breve.`,
    });
    setSent({ nome: values.nome });
    reset();
    setSubmitting(false);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border-2 border-brand-tropical/30 bg-white p-8 text-center shadow-md">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-tropical/10 text-brand-tropical">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-5 font-display text-2xl text-brand-ocean-dark">
          Mensagem enviada!
        </h3>
        <p className="mt-3 text-muted-foreground">
          Obrigado, <strong>{sent.nome.split(" ")[0]}</strong>. Recebemos sua
          mensagem e responderemos em até 1 hora durante o horário de
          atendimento.
        </p>
        <Button
          onClick={() => setSent(null)}
          variant="outline"
          className="mt-6 rounded-full"
        >
          Enviar nova mensagem
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FieldWrap error={errors.nome?.message}>
          <input
            id="nome"
            type="text"
            placeholder=" "
            className={fieldClass}
            {...register("nome")}
          />
          <label htmlFor="nome" className={labelClass}>
            Nome completo
          </label>
        </FieldWrap>

        <FieldWrap error={errors.email?.message}>
          <input
            id="email"
            type="email"
            placeholder=" "
            className={fieldClass}
            {...register("email")}
          />
          <label htmlFor="email" className={labelClass}>
            E-mail
          </label>
        </FieldWrap>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldWrap error={errors.telefone?.message}>
          <input
            id="telefone"
            type="tel"
            placeholder=" "
            className={fieldClass}
            {...register("telefone")}
          />
          <label htmlFor="telefone" className={labelClass}>
            Telefone / WhatsApp
          </label>
        </FieldWrap>

        <FieldWrap error={errors.assunto?.message}>
          <Controller
            control={control}
            name="assunto"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="assunto"
                  className="h-14 rounded-lg border border-input bg-background px-4 pb-1 pt-5 text-sm focus:border-brand-ocean focus:ring-4 focus:ring-brand-ocean/15"
                >
                  <SelectValue placeholder=" " />
                </SelectTrigger>
                <SelectContent>
                  {assuntos.map((a) => (
                    <SelectItem key={a.value} value={a.value}>
                      {a.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <label
            htmlFor="assunto"
            className={cn(
              "pointer-events-none absolute left-4 transition-all duration-200",
              assuntoValue
                ? "top-2 translate-y-0 text-xs font-medium text-brand-ocean"
                : "top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
            )}
          >
            Assunto
          </label>
        </FieldWrap>
      </div>

      <FieldWrap error={errors.mensagem?.message}>
        <textarea
          id="mensagem"
          rows={5}
          placeholder=" "
          className="peer block w-full rounded-lg border border-input bg-background px-4 pb-2 pt-7 text-sm text-foreground placeholder:text-transparent transition-colors focus:border-brand-ocean focus:outline-none focus:ring-4 focus:ring-brand-ocean/15"
          {...register("mensagem")}
        />
        <label
          htmlFor="mensagem"
          className="pointer-events-none absolute left-4 top-3 text-sm text-muted-foreground transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:font-medium peer-focus:text-brand-ocean peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-medium"
        >
          Mensagem
        </label>
      </FieldWrap>

      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        className="h-12 w-full rounded-full bg-brand-ocean text-base font-semibold text-white shadow-md shadow-brand-ocean/30 hover:bg-brand-ocean-dark sm:w-auto"
      >
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        {submitting ? "Enviando..." : "Enviar mensagem"}
      </Button>
    </form>
  );
}

function FieldWrap({
  children,
  error,
}: {
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <div>
      <div className="relative">{children}</div>
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}
