"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EventsTable } from "@/components/events/events-table"
import { AddEventDialog } from "@/components/events/add-event-dialog"
import { EventDashboardDialog } from "@/components/events/event-dashboard-dialog"
import { CalendarDateRangePicker } from "@/components/ui/date-range-picker"
import { Plus, Filter, Download, Calendar, MapPin, DollarSign, TrendingUp } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

export default function EventsPage() {
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)
  const [showEventDashboard, setShowEventDashboard] = useState(false)
  const [filters, setFilters] = useState({
    status: "all",
    type: "all",
    dateRange: null,
  })

  const handleViewEventDashboard = (eventId: string) => {
    setSelectedEventId(eventId)
    setShowEventDashboard(true)
  }

  return (
    <div className="flex-1 space-y-4 p-4 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">이벤트</h2>
          <p className="text-muted-foreground">박람회 이벤트를 관리하고 성과를 추적하세요</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            내보내기
          </Button>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            이벤트 추가
          </Button>
        </div>
      </div>

      {/* 이벤트 통계 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">전체 이벤트</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">올해</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">예정된 이벤트</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">다음 30일</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">총 매출</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(8450000)}</div>
            <p className="text-xs text-muted-foreground">모든 이벤트</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">평균 매출</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(704000)}</div>
            <p className="text-xs text-muted-foreground">이벤트당</p>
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
          <CardDescription>기간, 상태, 유형별로 이벤트를 필터링하세요</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="date-range">기간</Label>
              <CalendarDateRangePicker />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">상태</Label>
              <Select value={filters.status} onValueChange={(value) => setFilters({ ...filters, status: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="모든 상태" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 상태</SelectItem>
                  <SelectItem value="upcoming">예정</SelectItem>
                  <SelectItem value="active">진행 중</SelectItem>
                  <SelectItem value="completed">완료</SelectItem>
                  <SelectItem value="cancelled">취소</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">이벤트 유형</Label>
              <Select value={filters.type} onValueChange={(value) => setFilters({ ...filters, type: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="모든 유형" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 유형</SelectItem>
                  <SelectItem value="pet-expo">반려동물 박람회</SelectItem>
                  <SelectItem value="farmers-market">농산물 직판장</SelectItem>
                  <SelectItem value="trade-show">무역 박람회</SelectItem>
                  <SelectItem value="popup">팝업 이벤트</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="search">검색</Label>
              <Input placeholder="이벤트 검색..." />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Events Table */}
      <Card>
        <CardHeader>
          <CardTitle>모든 이벤트</CardTitle>
          <CardDescription>박람회 이벤트와 성과의 완전한 목록</CardDescription>
        </CardHeader>
        <CardContent>
          <EventsTable onViewDashboard={handleViewEventDashboard} />
        </CardContent>
      </Card>

      <AddEventDialog open={showAddDialog} onOpenChange={setShowAddDialog} />
      <EventDashboardDialog open={showEventDashboard} onOpenChange={setShowEventDashboard} eventId={selectedEventId} />
    </div>
  )
}
