"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarDateRangePicker } from "@/components/ui/date-range-picker"
import { ExpensesChart } from "@/components/reports/expenses-chart"
import { SalesChannelChart } from "@/components/reports/sales-channel-chart"
import { ProfitTrendsChart } from "@/components/reports/profit-trends-chart"
import { ReportSummary } from "@/components/reports/report-summary"
import { Download, Calendar, TrendingUp, BarChart3, PieChart } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState("last-30-days")
  const [reportType, setReportType] = useState("financial")

  return (
    <div className="flex-1 space-y-4 p-4 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">리포트</h2>
          <p className="text-muted-foreground">비즈니스 성과와 트렌드를 분석하세요</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            PDF 내보내기
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            CSV 내보내기
          </Button>
        </div>
      </div>

      {/* 리포트 컨트롤 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            리포트 설정
          </CardTitle>
          <CardDescription>날짜 범위와 리포트 유형을 선택하여 인사이트를 생성하세요</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <label className="text-sm font-medium">날짜 범위</label>
              <CalendarDateRangePicker />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">빠른 선택</label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last-7-days">지난 7일</SelectItem>
                  <SelectItem value="last-30-days">지난 30일</SelectItem>
                  <SelectItem value="last-90-days">지난 90일</SelectItem>
                  <SelectItem value="this-month">이번 달</SelectItem>
                  <SelectItem value="last-month">지난 달</SelectItem>
                  <SelectItem value="this-year">올해</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">리포트 유형</label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="financial">재무 개요</SelectItem>
                  <SelectItem value="sales">매출 분석</SelectItem>
                  <SelectItem value="products">상품 성과</SelectItem>
                  <SelectItem value="events">이벤트 분석</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 리포트 요약 */}
      <ReportSummary />

      {/* 차트 섹션 */}
      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              카테고리별 지출
            </CardTitle>
            <CardDescription>카테고리별 월간 지출 분석</CardDescription>
          </CardHeader>
          <CardContent>
            <ExpensesChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-4 w-4" />
              채널별 매출
            </CardTitle>
            <CardDescription>판매 채널별 매출 분포</CardDescription>
          </CardHeader>
          <CardContent>
            <SalesChannelChart />
          </CardContent>
        </Card>
      </div>

      {/* 수익 트렌드 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            수익 트렌드
          </CardTitle>
          <CardDescription>시간에 따른 월간 손익 트렌드</CardDescription>
        </CardHeader>
        <CardContent>
          <ProfitTrendsChart />
        </CardContent>
      </Card>
    </div>
  )
}
