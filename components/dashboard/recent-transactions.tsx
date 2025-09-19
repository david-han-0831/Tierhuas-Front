"use client"

import { Badge } from "@/components/ui/badge"
import { formatCurrency, formatDate } from "@/lib/utils"

const transactions = [
  {
    id: "TXN-001",
    date: "2024-01-15",
    account: "사업자 통장",
    category: "원료비",
    amount: -245500,
    memo: "유기농 닭고기 구매",
    type: "expense",
  },
  {
    id: "TXN-002",
    date: "2024-01-15",
    account: "Square",
    category: "매출",
    amount: 89990,
    memo: "박람회 판매 - 강아지 간식",
    type: "income",
  },
  {
    id: "TXN-003",
    date: "2024-01-14",
    account: "PayPal",
    category: "온라인 판매",
    amount: 156750,
    memo: "온라인 주문 #1234",
    type: "income",
  },
  {
    id: "TXN-004",
    date: "2024-01-14",
    account: "사업자 신용카드",
    category: "포장재",
    amount: -78200,
    memo: "생분해성 봉지",
    type: "expense",
  },
  {
    id: "TXN-005",
    date: "2024-01-13",
    account: "현금",
    category: "마케팅",
    amount: -125000,
    memo: "박람회 부스비",
    type: "expense",
  },
]

export function RecentTransactions() {
  return (
    <div className="space-y-4">
      {transactions.map((transaction) => (
        <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
          <div className="flex items-center space-x-4">
            <div className="space-y-1">
              <p className="text-sm font-medium leading-none">{transaction.memo}</p>
              <p className="text-sm text-muted-foreground">
                {transaction.account} • {formatDate(transaction.date)}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant={transaction.type === "income" ? "default" : "secondary"}>{transaction.category}</Badge>
            <div className={`text-sm font-medium ${transaction.amount > 0 ? "text-green-600" : "text-red-600"}`}>
              {transaction.amount > 0 ? "+" : ""}{formatCurrency(Math.abs(transaction.amount))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
