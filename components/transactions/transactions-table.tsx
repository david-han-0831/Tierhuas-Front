"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, Edit, Trash2, Upload, FileText } from "lucide-react"
import { EvidenceUploadDialog } from "./evidence-upload-dialog"
import { formatCurrency, formatDate } from "@/lib/utils"

// 목업 거래 데이터
const transactions = [
  {
    id: "TXN-001",
    date: "2024-01-15",
    account: "사업자 통장",
    category: "원료비",
    amount: -245500,
    memo: "지역 농장에서 유기농 닭고기 구매",
    evidence: null,
    type: "expense",
  },
  {
    id: "TXN-002",
    date: "2024-01-15",
    account: "Square",
    category: "매출",
    amount: 89990,
    memo: "박람회 판매 - 프리미엄 강아지 간식",
    evidence: "receipt_001.pdf",
    type: "income",
  },
  {
    id: "TXN-003",
    date: "2024-01-14",
    account: "PayPal",
    category: "온라인 판매",
    amount: 156750,
    memo: "온라인 주문 #1234 - 고양이 간식 세트",
    evidence: "invoice_1234.pdf",
    type: "income",
  },
  {
    id: "TXN-004",
    date: "2024-01-14",
    account: "사업자 신용카드",
    category: "포장재",
    amount: -78200,
    memo: "생분해성 포장 봉지",
    evidence: null,
    type: "expense",
  },
  {
    id: "TXN-005",
    date: "2024-01-13",
    account: "현금",
    category: "마케팅",
    amount: -125000,
    memo: "반려동물 박람회 부스 대여료",
    evidence: "booth_receipt.jpg",
    type: "expense",
  },
  {
    id: "TXN-006",
    date: "2024-01-12",
    account: "카카오페이",
    category: "도매",
    amount: 450000,
    memo: "펫스토어 ABC 대량 주문",
    evidence: null,
    type: "income",
  },
]

export function TransactionsTable() {
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null)
  const [showEvidenceDialog, setShowEvidenceDialog] = useState(false)

  const handleUploadEvidence = (transactionId: string) => {
    setSelectedTransaction(transactionId)
    setShowEvidenceDialog(true)
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>날짜</TableHead>
              <TableHead>계정</TableHead>
              <TableHead>카테고리</TableHead>
              <TableHead>메모</TableHead>
              <TableHead>증빙</TableHead>
              <TableHead className="text-right">금액</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className="font-medium">{formatDate(transaction.date)}</TableCell>
                <TableCell>
                  <Badge variant="outline">{transaction.account}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={transaction.type === "income" ? "default" : "secondary"}>
                    {transaction.category}
                  </Badge>
                </TableCell>
                <TableCell className="max-w-[300px] truncate">{transaction.memo}</TableCell>
                <TableCell>
                  {transaction.evidence ? (
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-green-600" />
                      <span className="text-sm text-green-600">첨부됨</span>
                    </div>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleUploadEvidence(transaction.id)}
                      className="h-8 px-2"
                    >
                      <Upload className="h-3 w-3 mr-1" />
                      업로드
                    </Button>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <span className={transaction.amount > 0 ? "text-green-600" : "text-red-600"}>
                    {transaction.amount > 0 ? "+" : ""}{formatCurrency(Math.abs(transaction.amount))}
                  </span>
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
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        수정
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

      <EvidenceUploadDialog
        open={showEvidenceDialog}
        onOpenChange={setShowEvidenceDialog}
        transactionId={selectedTransaction}
      />
    </>
  )
}
