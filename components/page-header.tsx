import Image from "next/image";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  image = "/images/jardim-tropical.webp",
}: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden pt-16 md:pt-20">
      <div className="absolute inset-0 -z-10">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-950/85 via-ocean-900/70 to-ocean-900/60" />
      </div>
      <div className="container-tight py-20 text-white md:py-28">
        {eyebrow && (
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-sand-200">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-3 max-w-3xl font-display text-4xl text-balance md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base text-white/85 md:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
