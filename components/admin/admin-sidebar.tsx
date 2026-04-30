"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Anchor,
  CalendarRange,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { logout } from "@/lib/admin-auth";

export const adminNav = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/reservas", label: "Reservas", icon: CalendarRange },
  { href: "/admin/quartos", label: "Quartos", icon: Settings2 },
];

function NavItems({
  pathname,
  onClick,
}: {
  pathname: string;
  onClick?: () => void;
}) {
  return (
    <nav className="flex flex-col gap-1">
      {adminNav.map((item) => {
        const active = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClick}
            className={cn(
              "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-brand-ocean text-white shadow-md shadow-brand-ocean/20"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            <item.icon
              className={cn(
                "h-4 w-4",
                active ? "text-white" : "text-slate-500 group-hover:text-slate-700"
              )}
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarBody({
  email,
  onLogout,
  onClose,
  pathname,
}: {
  email: string;
  onLogout: () => void;
  onClose?: () => void;
  pathname: string;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-3 pb-2 pt-4">
        <Link
          href="/admin/dashboard"
          onClick={onClose}
          className="flex items-center gap-2.5 px-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-ocean text-white shadow-md shadow-brand-ocean/30">
            <Anchor className="h-4 w-4" />
          </span>
          <span className="font-display text-base font-semibold text-slate-900">
            Praia do Forte
            <span className="block text-xs font-normal text-slate-500">
              Painel admin
            </span>
          </span>
        </Link>
      </div>

      <div className="mt-4 flex-1 overflow-y-auto px-3">
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Operação
        </p>
        <NavItems pathname={pathname} onClick={onClose} />

        <p className="mt-6 px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Geral
        </p>
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <ExternalLink className="h-4 w-4 text-slate-500" />
          Site público
        </Link>
      </div>

      <div className="border-t p-3">
        <div className="rounded-lg bg-slate-100 px-3 py-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Logado como
          </p>
          <p className="mt-1 truncate text-sm font-medium text-slate-900">
            {email}
          </p>
        </div>
        <Button
          variant="outline"
          className="mt-3 h-10 w-full justify-start gap-2 border-slate-200 text-slate-700 hover:bg-rose-50 hover:text-rose-700"
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4" />
          Sair
        </Button>
      </div>
    </div>
  );
}

export function AdminSidebar({ email }: { email: string }) {
  const router = useRouter();
  const pathname = usePathname();

  function handleLogout() {
    logout();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r bg-white lg:flex lg:flex-col">
        <SidebarBody
          email={email}
          onLogout={handleLogout}
          pathname={pathname}
        />
      </aside>

      {/* Mobile topbar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-white px-4 lg:hidden">
        <Link
          href="/admin/dashboard"
          className="flex items-center gap-2 font-display text-sm font-semibold text-slate-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-ocean text-white">
            <Anchor className="h-4 w-4" />
          </span>
          Painel admin
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Abrir menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0">
            <SheetHeader className="sr-only">
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <SheetClose asChild>
              <div className="h-full">
                <SidebarBody
                  email={email}
                  onLogout={handleLogout}
                  pathname={pathname}
                />
              </div>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </header>
    </>
  );
}
