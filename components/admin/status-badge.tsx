import { cn } from "@/lib/utils";
import type { ReservaStatus, RoomStatus } from "@/lib/mock-data";

const reservaStyle: Record<ReservaStatus, string> = {
  confirmada: "bg-emerald-100 text-emerald-700 ring-emerald-200",
  pendente: "bg-amber-100 text-amber-800 ring-amber-200",
  cancelada: "bg-rose-100 text-rose-700 ring-rose-200",
};

const reservaLabel: Record<ReservaStatus, string> = {
  confirmada: "Confirmada",
  pendente: "Pendente",
  cancelada: "Cancelada",
};

export function ReservaStatusBadge({ status }: { status: ReservaStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        reservaStyle[status]
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {reservaLabel[status]}
    </span>
  );
}

const quartoStyle: Record<RoomStatus, string> = {
  disponivel: "bg-emerald-100 text-emerald-700 ring-emerald-200",
  ocupado: "bg-sky-100 text-sky-700 ring-sky-200",
  manutencao: "bg-amber-100 text-amber-800 ring-amber-200",
};

const quartoLabel: Record<RoomStatus, string> = {
  disponivel: "Disponível",
  ocupado: "Ocupado",
  manutencao: "Em manutenção",
};

export function RoomStatusBadge({ status }: { status: RoomStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        quartoStyle[status]
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {quartoLabel[status]}
    </span>
  );
}

export const reservaStatusLabel = reservaLabel;
export const roomStatusLabel = quartoLabel;
