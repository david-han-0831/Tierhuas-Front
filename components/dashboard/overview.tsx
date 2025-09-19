"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { formatCurrency } from "@/lib/utils"

const data = [
  {
    name: "원료비",
    total: 2400000,
  },
  {
    name: "포장재",
    total: 1398000,
  },
  {
    name: "마케팅",
    total: 980000,
  },
  {
    name: "장비",
    total: 1520000,
  },
  {
    name: "배송비",
    total: 890000,
  },
  {
    name: "유틸리티",
    total: 450000,
  },
  {
    name: "기타",
    total: 592000,
  },
]

export function Overview() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => formatCurrency(value)}
        />
        <Tooltip
          formatter={(value) => [formatCurrency(value as number), "금액"]}
          labelStyle={{ color: "#475569" }}
          contentStyle={{
            backgroundColor: "#ffffff",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
          }}
        />
        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
