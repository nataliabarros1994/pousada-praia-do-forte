import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { BlogList } from "@/components/sections/blog-list";
import { siteConfig } from "@/components/site-config";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog · Cabo Frio com calma",
  description: `Guias de viagem, dicas e novidades da ${siteConfig.name}. Conteúdo escrito por quem vive Cabo Frio o ano inteiro.`,
  openGraph: {
    title: `Blog · ${siteConfig.name}`,
    description: `Guias, dicas e novidades sobre Cabo Frio escritos pela equipe da ${siteConfig.name}.`,
  },
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Diário da Pousada"
        title="Cabo Frio com calma — guias e novidades"
        description="Histórias, dicas e descobertas que a gente compartilha com quem vai se hospedar com a gente. Atualizado toda semana."
      />
      <section className="container-tight py-16 md:py-20">
        <BlogList posts={posts} />
      </section>
    </>
  );
}
