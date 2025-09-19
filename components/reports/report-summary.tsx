"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, TrendingUp, TrendingDown, Activity, Target, Users } from "lucide-react"

export function ReportSummary() {
  // Mock data - in real app this would come from API based on selected date range
  const summaryData = {
    totalRevenue: 15680.0,
    revenueChange: 12.5,
    totalExpenses: 9240.0,
    expensesChange: -3.2,
    netProfit: 6440.0,
    profitChange: 18.7,
    totalOrders: 234,
    ordersChange: 8.3,
    avgOrderValue: 67.01,
    avgOrderChange: 4.1,
    customerCount: 189,
    customerChange: 15.2,
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${summaryData.totalRevenue.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            <span className={summaryData.revenueChange > 0 ? "text-green-600" : "text-red-600"}>
              {summaryData.revenueChange > 0 ? "+" : ""}
              {summaryData.revenueChange}%
            </span>{" "}
            from previous period
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          <TrendingDown className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${summaryData.totalExpenses.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            <span className={summaryData.expensesChange < 0 ? "text-green-600" : "text-red-600"}>
              {summaryData.expensesChange > 0 ? "+" : ""}
              {summaryData.expensesChange}%
            </span>{" "}
            from previous period
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">${summaryData.netProfit.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">
            <span className="text-green-600">+{summaryData.profitChange}%</span> from previous period
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summaryData.totalOrders}</div>
          <p className="text-xs text-muted-foreground">
            <span className="text-green-600">+{summaryData.ordersChange}%</span> from previous period
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg. Order Value</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${summaryData.avgOrderValue.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">
            <span className="text-green-600">+{summaryData.avgOrderChange}%</span> from previous period
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Customers</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{summaryData.customerCount}</div>
          <p className="text-xs text-muted-foreground">
            <span className="text-green-600">+{summaryData.customerChange}%</span> from previous period
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
