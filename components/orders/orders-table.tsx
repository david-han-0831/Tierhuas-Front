"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, Edit, Truck, X } from "lucide-react"
import { formatCurrency, formatDate } from "@/lib/utils"

// 목업 주문 데이터
const orders = [
  {
    id: "ORD-001",
    date: "2024-01-15",
    channel: "자사몰",
    customer: "김사라",
    total: 89990,
    status: "delivered",
    items: 3,
  },
  {
    id: "ORD-002",
    date: "2024-01-15",
    channel: "박람회",
    customer: "이민수",
    total: 45500,
    status: "completed",
    items: 2,
  },
  {
    id: "ORD-003",
    date: "2024-01-14",
    channel: "도매",
    customer: "펫스토어 ABC",
    total: 450000,
    status: "shipped",
    items: 15,
  },
  {
    id: "ORD-004",
    date: "2024-01-14",
    channel: "자사몰",
    customer: "박지영",
    total: 67250,
    status: "processing",
    items: 4,
  },
  {
    id: "ORD-005",
    date: "2024-01-13",
    channel: "직판",
    customer: "최준호",
    total: 23990,
    status: "pending",
    items: 1,
  },
  {
    id: "ORD-006",
    date: "2024-01-13",
    channel: "자사몰",
    customer: "정미영",
    total: 156750,
    status: "cancelled",
    items: 6,
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "pending":
      return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
    case "processing":
      return "bg-blue-100 text-blue-800 hover:bg-blue-100"
    case "shipped":
      return "bg-purple-100 text-purple-800 hover:bg-purple-100"
    case "delivered":
    case "completed":
      return "bg-green-100 text-green-800 hover:bg-green-100"
    case "cancelled":
      return "bg-red-100 text-red-800 hover:bg-red-100"
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }
}

const getChannelColor = (channel: string) => {
  switch (channel) {
    case "자사몰":
      return "bg-blue-100 text-blue-800 hover:bg-blue-100"
    case "박람회":
      return "bg-green-100 text-green-800 hover:bg-green-100"
    case "도매":
      return "bg-purple-100 text-purple-800 hover:bg-purple-100"
    case "직판":
      return "bg-orange-100 text-orange-800 hover:bg-orange-100"
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }
}

interface OrdersTableProps {
  onViewOrder: (orderId: string) => void
}

export function OrdersTable({ onViewOrder }: OrdersTableProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>주문 ID</TableHead>
            <TableHead>날짜</TableHead>
            <TableHead>채널</TableHead>
            <TableHead>고객</TableHead>
            <TableHead>상품 수</TableHead>
            <TableHead>상태</TableHead>
            <TableHead className="text-right">합계</TableHead>
            <TableHead className="w-[70px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} className="cursor-pointer hover:bg-muted/50" onClick={() => onViewOrder(order.id)}>
              <TableCell className="font-medium">{order.id}</TableCell>
              <TableCell>{formatDate(order.date)}</TableCell>
              <TableCell>
                <Badge variant="outline" className={getChannelColor(order.channel)}>
                  {order.channel}
                </Badge>
              </TableCell>
              <TableCell>{order.customer}</TableCell>
              <TableCell>{order.items}개</TableCell>
              <TableCell>
                <Badge variant="outline" className={getStatusColor(order.status)}>
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right font-medium">{formatCurrency(order.total)}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onViewOrder(order.id)}>
                        <Eye className="mr-2 h-4 w-4" />
                        상세 보기
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        주문 수정
                      </DropdownMenuItem>
                      {order.status === "processing" && (
                        <DropdownMenuItem>
                          <Truck className="mr-2 h-4 w-4" />
                          배송 중으로 변경
                        </DropdownMenuItem>
                      )}
                      {order.status === "pending" && (
                        <DropdownMenuItem className="text-red-600">
                          <X className="mr-2 h-4 w-4" />
                          주문 취소
                        </DropdownMenuItem>
                      )}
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
