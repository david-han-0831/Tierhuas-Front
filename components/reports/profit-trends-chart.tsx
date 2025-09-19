"use client"

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts"

const data = [
  { month: "Jan", revenue: 12450, expenses: 8230, profit: 4220 },
  { month: "Feb", revenue: 13680, expenses: 9100, profit: 4580 },
  { month: "Mar", revenue: 15200, expenses: 9800, profit: 5400 },
  { month: "Apr", revenue: 14100, expenses: 9200, profit: 4900 },
  { month: "May", revenue: 16800, expenses: 10500, profit: 6300 },
  { month: "Jun", revenue: 18200, expenses: 11200, profit: 7000 },
]

export function ProfitTrendsChart() {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data}>
        <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `$${value}`}
        />
        <Tooltip
          formatter={(value, name) => [`$${value}`, name.charAt(0).toUpperCase() + name.slice(1)]}
          labelStyle={{ color: "#475569" }}
          contentStyle={{
            backgroundColor: "#ffffff",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
          }}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="revenue"
          stroke="hsl(var(--primary))"
          strokeWidth={2}
          dot={{ fill: "hsl(var(--primary))" }}
        />
        <Line
          type="monotone"
          dataKey="expenses"
          stroke="hsl(var(--destructive))"
          strokeWidth={2}
          dot={{ fill: "hsl(var(--destructive))" }}
        />
        <Line
          type="monotone"
          dataKey="profit"
          stroke="hsl(var(--secondary))"
          strokeWidth={2}
          dot={{ fill: "hsl(var(--secondary))" }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
