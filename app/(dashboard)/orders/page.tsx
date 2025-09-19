"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { OrdersTable } from "@/components/orders/orders-table"
import { QuickSaleDialog } from "@/components/orders/quick-sale-dialog"
import { OrderDetailsDialog } from "@/components/orders/order-details-dialog"
import { CalendarDateRangePicker } from "@/components/ui/date-range-picker"
import { Plus, Filter, Download, Zap } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

export default function OrdersPage() {
  const [showQuickSaleDialog, setShowQuickSaleDialog] = useState(false)
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)
  const [showOrderDetails, setShowOrderDetails] = useState(false)
  const [filters, setFilters] = useState({
    channel: "all",
    status: "all",
    dateRange: null,
  })

  const handleViewOrder = (orderId: string) => {
    setSelectedOrderId(orderId)
    setShowOrderDetails(true)
  }

  return (
    <div className="flex-1 space-y-4 p-4 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">주문</h2>
          <p className="text-muted-foreground">고객 주문을 관리하고 판매를 추적하세요</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            내보내기
          </Button>
          <Button variant="secondary" onClick={() => setShowQuickSaleDialog(true)}>
            <Zap className="mr-2 h-4 w-4" />
            간편 판매
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            새 주문
          </Button>
        </div>
      </div>

      {/* 주문 통계 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">전체 주문</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12%</span> 지난 달 대비
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">대기 주문</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">처리 대기 중</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">평균 주문 금액</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(45670)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+5.2%</span> 지난 달 대비
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">월 매출</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(12450000)}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+18.7%</span> 지난 달 대비
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            필터
          </CardTitle>
          <CardDescription>기간, 채널, 상태별로 주문을 필터링하세요</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="date-range">기간</Label>
              <CalendarDateRangePicker />
            </div>
            <div className="space-y-2">
              <Label htmlFor="channel">판매 채널</Label>
              <Select value={filters.channel} onValueChange={(value) => setFilters({ ...filters, channel: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="모든 채널" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 채널</SelectItem>
                  <SelectItem value="expo">박람회</SelectItem>
                  <SelectItem value="online">자사몰</SelectItem>
                  <SelectItem value="wholesale">도매</SelectItem>
                  <SelectItem value="direct">직판</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">상태</Label>
              <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="모든 상태" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 상태</SelectItem>
                  <SelectItem value="pending">대기</SelectItem>
                  <SelectItem value="processing">처리 중</SelectItem>
                  <SelectItem value="shipped">배송 중</SelectItem>
                  <SelectItem value="delivered">배송 완료</SelectItem>
                  <SelectItem value="cancelled">취소</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="search">검색</Label>
              <Input placeholder="주문 검색..." />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>모든 주문</CardTitle>
          <CardDescription>고객 주문의 완전한 목록</CardDescription>
        </CardHeader>
        <CardContent>
          <OrdersTable onViewOrder={handleViewOrder} />
        </CardContent>
      </Card>

      <QuickSaleDialog open={showQuickSaleDialog} onOpenChange={setShowQuickSaleDialog} />
      <OrderDetailsDialog open={showOrderDetails} onOpenChange={setShowOrderDetails} orderId={selectedOrderId} />
    </div>
  )
}
