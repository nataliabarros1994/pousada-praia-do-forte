"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  Compass,
  Diamond,
  HeartHandshake,
  Leaf,
  Sparkles,
  Star,
  Telescope,
  Trophy,
  Utensils,
  Waves,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";

const portrait = (id: string, w = 600) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop&crop=faces`;

const facade =
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1600&q=80&auto=format&fit=crop";

export function SobreHistoria() {
  return (
    <section className="py-20">
      <div className="container-tight grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
            <Image
              src={facade}
              alt="Fachada colonial da Pousada Praia do Forte"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-brand-sand p-5 shadow-xl md:block">
            <p className="font-display text-3xl text-brand-ocean-dark">+15</p>
            <p className="text-xs uppercase tracking-wider text-brand-ocean-dark/70">
              anos de história
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-ocean">
            Nossa história
          </span>
          <h2 className="mt-3 font-display text-3xl text-brand-ocean-dark md:text-4xl">
            Uma pousada feita de mar, sol e família
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              <strong className="text-foreground">
                Fundada em 2008 pela família Oliveira
              </strong>
              , a Pousada Praia do Forte nasceu do sonho de Marcelo e Beatriz
              de criar um refúgio em Cabo Frio que fosse, ao mesmo tempo, casa
              e destino. O que começou como uma pequena pousada de quatro
              quartos numa casa colonial reformada cresceu em ritmo cuidadoso
              ao longo de mais de quinze anos.
            </p>
            <p>
              Mantemos os mesmos três princípios desde o primeiro dia:{" "}
              <strong className="text-brand-ocean">
                hospitalidade verdadeira
              </strong>
              , valorização da cultura local e respeito à natureza que nos
              cerca. Cada amanhecer com café fresco, cada drink ao pôr do sol
              e cada conversa na varanda nasce desse compromisso.
            </p>
            <p>
              Hoje somos seis acomodações cuidadosamente desenhadas, uma
              equipe que trata cada hóspede como parte da família e o orgulho
              de receber visitantes do Brasil e do mundo todo na nossa fatia
              de paraíso na Região dos Lagos.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <div className="rounded-xl border bg-card px-4 py-3">
              <p className="font-display text-2xl text-brand-ocean-dark">
                30k+
              </p>
              <p className="text-xs text-muted-foreground">hóspedes recebidos</p>
            </div>
            <div className="rounded-xl border bg-card px-4 py-3">
              <p className="font-display text-2xl text-brand-tropical">4,9</p>
              <p className="text-xs text-muted-foreground">
                avaliação média (320+)
              </p>
            </div>
            <div className="rounded-xl border bg-card px-4 py-3">
              <p className="font-display text-2xl text-brand-ocean-dark">12</p>
              <p className="text-xs text-muted-foreground">
                colaboradores locais
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const valores: {
  icon: LucideIcon;
  eyebrow: string;
  titulo: string;
  texto: string;
}[] = [
  {
    icon: Telescope,
    eyebrow: "Missão",
    titulo: "Conectar pessoas ao espírito de Cabo Frio",
    texto:
      "Oferecemos experiências de hospedagem que conectam nossos hóspedes ao espírito da Região dos Lagos por meio de hospitalidade genuína, conforto e cuidado em cada detalhe.",
  },
  {
    icon: Diamond,
    eyebrow: "Visão",
    titulo: "Referência em hospedagem boutique no litoral fluminense",
    texto:
      "Ser a pousada boutique mais reconhecida do litoral do Rio de Janeiro pelo padrão de serviço, pelo cuidado com cada hóspede e pelo compromisso com a comunidade e o meio ambiente.",
  },
  {
    icon: HeartHandshake,
    eyebrow: "Valores",
    titulo: "O que sustenta cada decisão",
    texto:
      "Hospitalidade · Sustentabilidade · Excelência operacional · Espírito de família · Apoio à comunidade local — em tudo que fazemos.",
  },
];

export function SobreValores() {
  return (
    <section className="bg-muted/40 py-20">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Quem somos"
          title="Missão, visão e valores"
          description="Os pilares que guiam nossa hospitalidade desde 2008."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {valores.map((v, i) => (
            <motion.article
              key={v.eyebrow}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border bg-background p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-ocean/10 text-brand-ocean">
                <v.icon className="h-6 w-6" />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-tropical">
                {v.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-xl text-brand-ocean-dark">
                {v.titulo}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {v.texto}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

const linha = [
  {
    ano: "2008",
    titulo: "Fundação",
    descricao:
      "Marcelo e Beatriz inauguram a pousada com 4 quartos numa casa colonial reformada na Praia do Forte.",
  },
  {
    ano: "2012",
    titulo: "Primeira expansão",
    descricao:
      "Construção do jardim tropical, ampliação para 8 quartos e abertura do bar molhado da piscina.",
  },
  {
    ano: "2016",
    titulo: "Bandeira Azul",
    descricao:
      "Recebemos a certificação ambiental pelo trabalho com energia solar, gestão de água e parcerias locais.",
  },
  {
    ano: "2019",
    titulo: "Café artesanal",
    descricao:
      "Inauguração do café da manhã com produtores da Região dos Lagos: pães, queijos, frutas e geleias da casa.",
  },
  {
    ano: "2022",
    titulo: "Nova Suíte Master",
    descricao:
      "Construção da Suíte Master de 70m² com jacuzzi privativa e terraço com vista 360°.",
  },
  {
    ano: "2024",
    titulo: "Travelers' Choice",
    descricao:
      "Reconhecidos pelo Tripadvisor por cinco anos consecutivos como uma das melhores pousadas do RJ.",
  },
];

export function SobreTimeline() {
  return (
    <section className="py-20">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Linha do tempo"
          title="Mais de 15 anos de hospitalidade"
          description="Cada marco da Pousada Praia do Forte foi construído com carinho e visão de longo prazo."
        />
        <div className="relative mt-14">
          <div
            aria-hidden
            className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-brand-ocean via-brand-ocean/40 to-transparent md:left-1/2 md:block"
          />
          <ol className="space-y-10">
            {linha.map((evt, i) => {
              const right = i % 2 === 1;
              return (
                <motion.li
                  key={evt.ano}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="relative md:grid md:grid-cols-2 md:items-center md:gap-10"
                >
                  <div
                    className={`relative pl-12 md:pl-0 ${
                      right ? "md:col-start-2 md:pl-12" : "md:pr-12 md:text-right"
                    }`}
                  >
                    <div className="rounded-2xl border bg-card p-6 shadow-sm">
                      <p className="font-display text-3xl text-brand-tropical">
                        {evt.ano}
                      </p>
                      <h3 className="mt-2 font-display text-xl text-brand-ocean-dark">
                        {evt.titulo}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {evt.descricao}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden
                    className="absolute left-4 top-6 -translate-x-1/2 md:left-1/2"
                  >
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-ocean text-white shadow-lg ring-4 ring-background">
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>
                  </span>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

const equipe = [
  {
    nome: "Beatriz Oliveira",
    cargo: "Anfitriã e cofundadora",
    bio: "Faz cada hóspede sentir-se em casa desde 2008. Especialista em vinhos e roteiros pela Região dos Lagos.",
    foto: portrait("photo-1494790108377-be9c29b29330"),
  },
  {
    nome: "Marcelo Oliveira",
    cargo: "Diretor e cofundador",
    bio: "Cabo-friense apaixonado pelo mar, lidera a operação e os projetos de sustentabilidade da pousada.",
    foto: portrait("photo-1507003211169-0a1dd7228f2d"),
  },
  {
    nome: "Camila Souza",
    cargo: "Gerente operacional",
    bio: "Garante que cada estadia seja impecável, da reserva ao check-out. Faz aniversário no dia do hóspede.",
    foto: portrait("photo-1438761681033-6461ffad8d80"),
  },
  {
    nome: "Chef Rodrigo Lima",
    cargo: "Chef de cozinha",
    bio: "Comanda o café da manhã artesanal e o cardápio do bar. Trabalha com produtores da região.",
    foto: portrait("photo-1500648767791-00dcc994a43e"),
  },
];

export function SobreEquipe() {
  return (
    <section className="bg-muted/40 py-20">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Equipe"
          title="As pessoas que cuidam de você"
          description="Uma equipe formada por moradores locais que conhecem cada praia, cada restaurante e cada trilha de Cabo Frio."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {equipe.map((m, i) => (
            <motion.figure
              key={m.nome}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group overflow-hidden rounded-2xl border bg-background shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={m.foto}
                  alt={`Foto de ${m.nome}`}
                  fill
                  sizes="(min-width: 1024px) 22vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ocean-dark/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              <figcaption className="p-5">
                <p className="font-display text-lg text-brand-ocean-dark">
                  {m.nome}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-tropical">
                  {m.cargo}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {m.bio}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const premios: { icon: LucideIcon; titulo: string; subtitulo: string }[] = [
  {
    icon: Trophy,
    titulo: "Travelers' Choice",
    subtitulo: "Tripadvisor 2020 — 2024",
  },
  {
    icon: BadgeCheck,
    titulo: "Bandeira Azul",
    subtitulo: "FEE Brasil · selo ambiental",
  },
  { icon: Award, titulo: "Best B&B Brasil", subtitulo: "Edição 2023" },
  {
    icon: Star,
    titulo: "Guest Review 9,4",
    subtitulo: "Booking · 5 anos consecutivos",
  },
  {
    icon: Sparkles,
    titulo: "Selo Bem Receber",
    subtitulo: "Embratur · qualidade em hospitalidade",
  },
];

export function SobrePremios() {
  return (
    <section className="py-20">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Reconhecimento"
          title="Prêmios e certificações"
          description="O reconhecimento que recebemos é fruto do trabalho diário da nossa equipe e da confiança dos hóspedes."
        />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {premios.map((p) => (
            <div
              key={p.titulo}
              className="flex flex-col items-center rounded-2xl border bg-card px-4 py-6 text-center shadow-sm"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-sand text-brand-ocean-dark shadow-inner">
                <p.icon className="h-6 w-6" />
              </span>
              <p className="mt-4 font-display text-base text-brand-ocean-dark">
                {p.titulo}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {p.subtitulo}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const parceiros: {
  icon: LucideIcon;
  nome: string;
  tipo: string;
  descricao: string;
  beneficio: string;
}[] = [
  {
    icon: Utensils,
    nome: "Restaurante Picolino",
    tipo: "Frutos do mar",
    descricao:
      "Tradicional desde 1987, na orla da Praia do Forte. Camarões e peixes frescos do dia.",
    beneficio: "10% de desconto para hóspedes",
  },
  {
    icon: Utensils,
    nome: "Casa Forte Buffet",
    tipo: "Brasileiro",
    descricao:
      "Cozinha regional com moqueca capixaba e sobremesas autorais.",
    beneficio: "Reserva facilitada via concierge",
  },
  {
    icon: Compass,
    nome: "Cabo Frio Tour",
    tipo: "Passeios de barco",
    descricao:
      "Saídas diárias para Arraial do Cabo, Praia do Farol e mergulho contemplativo.",
    beneficio: "15% off + transfer cortesia",
  },
  {
    icon: Waves,
    nome: "Mergulho Atlântico",
    tipo: "Mergulho e SUP",
    descricao:
      "Centro de mergulho PADI com saídas semanais e aluguel de equipamentos.",
    beneficio: "Batismo de mergulho com desconto",
  },
  {
    icon: Compass,
    nome: "Buggy Tour Arraial",
    tipo: "Aventura",
    descricao:
      "Passeios pelas dunas do Pero, Praias do Foguete e Conchas com guia local.",
    beneficio: "Pacotes exclusivos para hóspedes",
  },
  {
    icon: Leaf,
    nome: "Sítio do Mel — Família Vargas",
    tipo: "Produtores locais",
    descricao:
      "Mel, geleias e frutas servidos no nosso café da manhã, vindos direto do produtor.",
    beneficio: "Visitas guiadas mediante reserva",
  },
];

export function SobreParceiros() {
  return (
    <section className="bg-muted/40 py-20">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Cabo Frio"
          title="Parceiros locais"
          description="Trabalhamos com restaurantes, operadores de turismo e produtores que fazem parte da identidade da Região dos Lagos."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {parceiros.map((p, i) => (
            <motion.article
              key={p.nome}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group rounded-2xl border bg-background p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-ocean/40 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-tropical/10 text-brand-tropical transition-colors group-hover:bg-brand-tropical group-hover:text-white">
                  <p.icon className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <p className="font-display text-lg text-brand-ocean-dark">
                    {p.nome}
                  </p>
                  <Badge className="mt-1 border-transparent bg-brand-ocean/10 text-brand-ocean-dark">
                    {p.tipo}
                  </Badge>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {p.descricao}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-tropical">
                    <Sparkles className="h-3.5 w-3.5" />
                    {p.beneficio}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border bg-background p-6 text-center shadow-sm">
          <p className="font-display text-lg text-brand-ocean-dark">
            É produtor, restaurante ou operador local?
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Adoraríamos ouvir sua proposta. Estamos sempre abertos a parcerias
            que valorizem Cabo Frio e nossos hóspedes.
          </p>
          <Link
            href="/contato"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-ocean transition-colors hover:text-brand-ocean-dark"
          >
            Entre em contato →
          </Link>
        </div>
      </div>
    </section>
  );
}
