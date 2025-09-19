"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"

const data = [
  { name: "박람회", value: 45, color: "hsl(var(--primary))" },
  { name: "자사몰", value: 35, color: "hsl(var(--secondary))" },
  { name: "도매", value: 20, color: "hsl(var(--muted-foreground))" },
]

export function SalesChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => [`${value}%`, "비율"]} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}
