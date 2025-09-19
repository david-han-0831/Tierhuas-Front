"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"

const data = [
  { name: "Online Shop", value: 45, amount: 7065, color: "hsl(var(--primary))" },
  { name: "Expo Sales", value: 35, amount: 5488, color: "hsl(var(--secondary))" },
  { name: "Wholesale", value: 20, amount: 3136, color: "hsl(var(--muted-foreground))" },
]

export function SalesChannelChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={120} paddingAngle={5} dataKey="value">
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value, name, props) => [`${value}% ($${props.payload.amount})`, "Share"]} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}
