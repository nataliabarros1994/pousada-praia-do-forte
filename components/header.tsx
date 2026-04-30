"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Anchor, ChevronDown, Menu } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/components/site-config";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetHeader,
  SheetClose,
} from "@/components/ui/sheet";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        transparent
          ? "bg-transparent"
          : "border-b border-border/60 bg-white/80 shadow-[0_2px_20px_-12px_rgba(30,111,168,0.25)] backdrop-blur-md supports-[backdrop-filter]:bg-white/70"
      )}
    >
      <div className="container-tight flex h-16 items-center justify-between md:h-20">
        <Link
          href="/"
          aria-label="Pousada Praia do Forte — voltar para a página inicial"
          className={cn(
            "flex items-center gap-2.5 font-display text-lg font-semibold transition-colors md:text-xl",
            transparent ? "text-white" : "text-brand-ocean-dark"
          )}
        >
          <span
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full transition-colors",
              transparent
                ? "bg-white/15 text-white ring-1 ring-white/30"
                : "bg-brand-ocean text-white shadow-md shadow-brand-ocean/20"
            )}
          >
            <Anchor className="h-5 w-5" aria-hidden />
          </span>
          <span className="leading-tight">
            Pousada
            <span className="ml-1 font-semibold tracking-wide">Praia do Forte</span>
          </span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 md:flex"
        >
          {siteConfig.navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  transparent
                    ? "text-white/85 hover:text-white"
                    : "text-slate-700 hover:text-brand-ocean",
                  active &&
                    (transparent
                      ? "text-white"
                      : "text-brand-ocean-dark")
                )}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full",
                      transparent ? "bg-white" : "bg-brand-ocean"
                    )}
                  />
                )}
              </Link>
            );
          })}

          {siteConfig.secondaryNav.length > 0 && (
            <MoreMenu transparent={transparent} pathname={pathname} />
          )}
        </nav>

        <div className="hidden md:block">
          <Button
            asChild
            size="sm"
            className="h-10 rounded-full bg-brand-ocean px-5 font-semibold text-white shadow-md shadow-brand-ocean/30 transition-all hover:-translate-y-0.5 hover:bg-brand-ocean-dark hover:shadow-lg focus-visible:ring-brand-ocean"
          >
            <Link href="/reservas">Reserve Agora</Link>
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Abrir menu de navegação"
                className={cn(
                  "rounded-full",
                  transparent
                    ? "text-white hover:bg-white/15 hover:text-white"
                    : "text-brand-ocean-dark hover:bg-brand-ocean/10 hover:text-brand-ocean"
                )}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-white">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2 font-display text-brand-ocean-dark">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-ocean text-white">
                    <Anchor className="h-4 w-4" />
                  </span>
                  Pousada Praia do Forte
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Navegação móvel"
                className="mt-8 flex flex-col gap-1"
              >
                {siteConfig.navigation.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                          active
                            ? "bg-brand-ocean/10 text-brand-ocean-dark"
                            : "text-slate-700 hover:bg-brand-sand/40 hover:text-brand-ocean-dark"
                        )}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  );
                })}

                {siteConfig.secondaryNav.length > 0 && (
                  <>
                    <p className="mt-4 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      Explorar
                    </p>
                    {siteConfig.secondaryNav.map((item) => {
                      const active = pathname.startsWith(item.href);
                      return (
                        <SheetClose asChild key={item.href}>
                          <Link
                            href={item.href}
                            className={cn(
                              "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                              active
                                ? "bg-brand-ocean/10 text-brand-ocean-dark"
                                : "text-slate-700 hover:bg-brand-sand/40 hover:text-brand-ocean-dark"
                            )}
                          >
                            {item.label}
                          </Link>
                        </SheetClose>
                      );
                    })}
                  </>
                )}
                <SheetClose asChild>
                  <Button
                    asChild
                    className="mt-6 h-11 rounded-full bg-brand-ocean text-white shadow-md shadow-brand-ocean/30 hover:bg-brand-ocean-dark"
                  >
                    <Link href="/reservas">Reserve Agora</Link>
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}

function MoreMenu({
  transparent,
  pathname,
}: {
  transparent: boolean;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const items = siteConfig.secondaryNav;
  const anyActive = items.some((it) => pathname.startsWith(it.href));

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          className={cn(
            "relative inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
            transparent
              ? "text-white/85 hover:text-white"
              : "text-slate-700 hover:text-brand-ocean",
            anyActive &&
              (transparent ? "text-white" : "text-brand-ocean-dark")
          )}
        >
          Mais
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-200",
              open && "rotate-180"
            )}
            aria-hidden
          />
          {anyActive && (
            <motion.span
              layoutId="nav-active"
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className={cn(
                "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full",
                transparent ? "bg-white" : "bg-brand-ocean"
              )}
            />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-56 rounded-xl p-1.5"
      >
        <ul role="menu" className="flex flex-col">
          {items.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <li key={item.href} role="none">
                <Link
                  href={item.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-brand-ocean/10 text-brand-ocean-dark"
                      : "text-slate-700 hover:bg-brand-sand/40 hover:text-brand-ocean-dark"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
