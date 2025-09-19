"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TransactionsTable } from "@/components/transactions/transactions-table"
import { AddTransactionDialog } from "@/components/transactions/add-transaction-dialog"
import { CalendarDateRangePicker } from "@/components/ui/date-range-picker"
import { Plus, Filter, Download } from "lucide-react"

export default function TransactionsPage() {
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [filters, setFilters] = useState({
    account: "all",
    category: "all",
    dateRange: null,
  })

  return (
    <div className="flex-1 space-y-4 p-4 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">거래</h2>
          <p className="text-muted-foreground">재무 거래를 관리하고 증빙서류를 업로드하세요</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            내보내기
          </Button>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            거래 추가
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            필터
          </CardTitle>
          <CardDescription>기간, 계정, 카테고리별로 거래를 필터링하세요</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="date-range">기간</Label>
              <CalendarDateRangePicker />
            </div>
            <div className="space-y-2">
              <Label htmlFor="account">계정</Label>
              <Select value={filters.account} onValueChange={(value) => setFilters({ ...filters, account: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="모든 계정" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 계정</SelectItem>
                  <SelectItem value="business-checking">사업자 통장</SelectItem>
                  <SelectItem value="business-credit">사업자 신용카드</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                  <SelectItem value="square">Square</SelectItem>
                  <SelectItem value="cash">현금</SelectItem>
                  <SelectItem value="kakaopay">카카오페이</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">카테고리</Label>
              <Select value={filters.category} onValueChange={(value) => setFilters({ ...filters, category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="모든 카테고리" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 카테고리</SelectItem>
                  <SelectItem value="ingredients">원료비</SelectItem>
                  <SelectItem value="packaging">포장재</SelectItem>
                  <SelectItem value="marketing">마케팅</SelectItem>
                  <SelectItem value="equipment">장비</SelectItem>
                  <SelectItem value="shipping">배송비</SelectItem>
                  <SelectItem value="utilities">유틸리티</SelectItem>
                  <SelectItem value="sales">매출</SelectItem>
                  <SelectItem value="online-sales">온라인 판매</SelectItem>
                  <SelectItem value="wholesale">도매</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="search">검색</Label>
              <Input placeholder="메모 검색..." />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>모든 거래</CardTitle>
          <CardDescription>증빙서류가 포함된 완전한 거래 내역</CardDescription>
        </CardHeader>
        <CardContent>
          <TransactionsTable />
        </CardContent>
      </Card>

      <AddTransactionDialog open={showAddDialog} onOpenChange={setShowAddDialog} />
    </div>
  )
}
