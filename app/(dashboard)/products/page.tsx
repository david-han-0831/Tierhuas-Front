"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProductsTable } from "@/components/products/products-table"
import { AddProductDialog } from "@/components/products/add-product-dialog"
import { EditProductDialog } from "@/components/products/edit-product-dialog"
import { Plus, Filter, Download, Package } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

export default function ProductsPage() {
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [filters, setFilters] = useState({
    category: "all",
    subcategory: "all",
    status: "all",
  })

  const handleEditProduct = (productId: string) => {
    setSelectedProductId(productId)
    setShowEditDialog(true)
  }

  return (
    <div className="flex-1 space-y-4 p-4 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">상품</h2>
          <p className="text-muted-foreground">상품 카탈로그와 재고를 관리하세요</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            내보내기
          </Button>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            상품 추가
          </Button>
        </div>
      </div>

      {/* 상품 통계 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">전체 상품</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">활성 상품</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">재고 부족</CardTitle>
            <Package className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">3</div>
            <p className="text-xs text-muted-foreground">재입고 필요</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">평균 원가</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(8450)}</div>
            <p className="text-xs text-muted-foreground">단위당</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">평균 판매가</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(18990)}</div>
            <p className="text-xs text-muted-foreground">판매 가격</p>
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
          <CardDescription>카테고리, 소분류, 상태별로 상품을 필터링하세요</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="category">대분류</Label>
              <Select value={filters.category} onValueChange={(value) => setFilters({ ...filters, category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="모든 카테고리" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 카테고리</SelectItem>
                  <SelectItem value="닭">닭</SelectItem>
                  <SelectItem value="오리">오리</SelectItem>
                  <SelectItem value="소">소</SelectItem>
                  <SelectItem value="말">말</SelectItem>
                  <SelectItem value="캥거루">캥거루</SelectItem>
                  <SelectItem value="야채">야채</SelectItem>
                  <SelectItem value="브로스">브로스</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subcategory">소분류</Label>
              <Select
                value={filters.subcategory}
                onValueChange={(value) => setFilters({ ...filters, subcategory: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="모든 소분류" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 소분류</SelectItem>
                  <SelectItem value="레토르트">레토르트</SelectItem>
                  <SelectItem value="파우치">파우치</SelectItem>
                  <SelectItem value="캡슐">캡슐</SelectItem>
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
                  <SelectItem value="active">활성</SelectItem>
                  <SelectItem value="inactive">비활성</SelectItem>
                  <SelectItem value="low-stock">재고 부족</SelectItem>
                  <SelectItem value="out-of-stock">품절</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="search">검색</Label>
              <Input placeholder="상품 검색..." />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>모든 상품</CardTitle>
          <CardDescription>가격과 재고가 포함된 완전한 상품 카탈로그</CardDescription>
        </CardHeader>
        <CardContent>
          <ProductsTable onEditProduct={handleEditProduct} />
        </CardContent>
      </Card>

      <AddProductDialog open={showAddDialog} onOpenChange={setShowAddDialog} />
      <EditProductDialog open={showEditDialog} onOpenChange={setShowEditDialog} productId={selectedProductId} />
    </div>
  )
}
