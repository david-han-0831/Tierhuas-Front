"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

const data = [
  { category: "Ingredients", amount: 3200, budget: 3500 },
  { category: "Packaging", amount: 1800, budget: 2000 },
  { category: "Marketing", amount: 1200, budget: 1500 },
  { category: "Equipment", amount: 800, budget: 1000 },
  { category: "Shipping", amount: 950, budget: 1200 },
  { category: "Utilities", amount: 450, budget: 500 },
  { category: "Other", amount: 840, budget: 800 },
]

export function ExpensesChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <XAxis
          dataKey="category"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          angle={-45}
          textAnchor="end"
          height={80}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `$${value}`}
        />
        <Tooltip
          formatter={(value, name) => [`$${value}`, name === "amount" ? "Actual" : "Budget"]}
          labelStyle={{ color: "#475569" }}
          contentStyle={{
            backgroundColor: "#ffffff",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
          }}
        />
        <Bar dataKey="amount" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
        <Bar dataKey="budget" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
