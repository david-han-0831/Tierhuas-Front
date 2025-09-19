"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, Edit, Copy, Trash2, AlertTriangle } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

// 목업 상품 데이터
const products = [
  {
    id: "PRD-001",
    name: "프리미엄 닭고기 간식",
    category: "닭",
    subcategory: "파우치",
    sku: "PCT-001",
    cost: 8500,
    price: 24990,
    stock: 45,
    minStock: 10,
    status: "active",
  },
  {
    id: "PRD-002",
    name: "소고기 저키 스트립",
    category: "소",
    subcategory: "레토르트",
    sku: "BJS-002",
    cost: 12000,
    price: 29990,
    stock: 23,
    minStock: 15,
    status: "active",
  },
  {
    id: "PRD-003",
    name: "연어 훈련용 간식",
    category: "소",
    subcategory: "캡슐",
    sku: "STB-003",
    cost: 6750,
    price: 18990,
    stock: 8,
    minStock: 20,
    status: "low-stock",
  },
  {
    id: "PRD-004",
    name: "덴탈 치우 스틱",
    category: "야채",
    subcategory: "파우치",
    sku: "DCS-004",
    cost: 3250,
    price: 12990,
    stock: 67,
    minStock: 25,
    status: "active",
  },
  {
    id: "PRD-005",
    name: "그레인프리 야채 믹스",
    category: "야채",
    subcategory: "레토르트",
    sku: "GVM-005",
    cost: 5500,
    price: 16990,
    stock: 0,
    minStock: 15,
    status: "out-of-stock",
  },
  {
    id: "PRD-006",
    name: "관절 지원 캡슐",
    category: "브로스",
    subcategory: "캡슐",
    sku: "JSC-006",
    cost: 15000,
    price: 39990,
    stock: 34,
    minStock: 10,
    status: "active",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-800 hover:bg-green-100"
    case "inactive":
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    case "low-stock":
      return "bg-orange-100 text-orange-800 hover:bg-orange-100"
    case "out-of-stock":
      return "bg-red-100 text-red-800 hover:bg-red-100"
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case "닭":
      return "bg-blue-100 text-blue-800 hover:bg-blue-100"
    case "오리":
      return "bg-green-100 text-green-800 hover:bg-green-100"
    case "소":
      return "bg-purple-100 text-purple-800 hover:bg-purple-100"
    case "말":
      return "bg-orange-100 text-orange-800 hover:bg-orange-100"
    case "캥거루":
      return "bg-pink-100 text-pink-800 hover:bg-pink-100"
    case "야채":
      return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
    case "브로스":
      return "bg-indigo-100 text-indigo-800 hover:bg-indigo-100"
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }
}

interface ProductsTableProps {
  onEditProduct: (productId: string) => void
}

export function ProductsTable({ onEditProduct }: ProductsTableProps) {
  const calculateMargin = (cost: number, price: number) => {
    return (((price - cost) / price) * 100).toFixed(1)
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>상품명</TableHead>
            <TableHead>대분류</TableHead>
            <TableHead>SKU</TableHead>
            <TableHead>원가</TableHead>
            <TableHead>판매가</TableHead>
            <TableHead>마진</TableHead>
            <TableHead>재고</TableHead>
            <TableHead>상태</TableHead>
            <TableHead className="w-[70px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>
                <div>
                  <p className="font-medium">{product.name}</p>
                  <p className="text-sm text-muted-foreground">{product.subcategory}</p>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={getCategoryColor(product.category)}>
                  {product.category}
                </Badge>
              </TableCell>
              <TableCell className="font-mono text-sm">{product.sku}</TableCell>
              <TableCell>{formatCurrency(product.cost)}</TableCell>
              <TableCell className="font-medium">{formatCurrency(product.price)}</TableCell>
              <TableCell>
                <span className="text-green-600 font-medium">{calculateMargin(product.cost, product.price)}%</span>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <span className={product.stock <= product.minStock ? "text-orange-600 font-medium" : ""}>
                    {product.stock}
                  </span>
                  {product.stock <= product.minStock && <AlertTriangle className="h-4 w-4 text-orange-500" />}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={getStatusColor(product.status)}>
                  {product.status === "active" ? "활성" : 
                   product.status === "inactive" ? "비활성" :
                   product.status === "low-stock" ? "재고 부족" :
                   product.status === "out-of-stock" ? "품절" : product.status}
                </Badge>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      상세 보기
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEditProduct(product.id)}>
                      <Edit className="mr-2 h-4 w-4" />
                      상품 수정
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Copy className="mr-2 h-4 w-4" />
                      복제
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <Trash2 className="mr-2 h-4 w-4" />
                      삭제
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
