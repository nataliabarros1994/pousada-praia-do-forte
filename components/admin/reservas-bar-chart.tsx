"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Datum = { month: string; reservas: number; receita: number };

export function ReservasBarChart({ data }: { data: Datum[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" vertical={false} />
        <XAxis
          dataKey="month"
          stroke="#64748b"
          tickLine={false}
          axisLine={false}
          fontSize={12}
        />
        <YAxis
          stroke="#64748b"
          tickLine={false}
          axisLine={false}
          fontSize={12}
          allowDecimals={false}
        />
        <Tooltip
          cursor={{ fill: "rgba(30,111,168,0.06)" }}
          contentStyle={{
            borderRadius: 12,
            border: "1px solid #e2e8f0",
            boxShadow: "0 8px 24px -12px rgba(15,23,42,0.2)",
            fontSize: 12,
          }}
          labelStyle={{ color: "#0f172a", fontWeight: 600 }}
          formatter={(value, name) => {
            const num = Number(value);
            if (name === "receita") {
              return [
                new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                  maximumFractionDigits: 0,
                }).format(num),
                "Receita",
              ];
            }
            return [`${num}`, "Reservas"];
          }}
        />
        <Bar
          dataKey="reservas"
          fill="#1E6FA8"
          radius={[8, 8, 0, 0]}
          maxBarSize={48}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
