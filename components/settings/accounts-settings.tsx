"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { AddAccountDialog } from "./add-account-dialog"
import { Plus, MoreHorizontal, Edit, Trash2, CreditCard, Banknote, Smartphone } from "lucide-react"

// Mock accounts data
const accounts = [
  {
    id: "ACC-001",
    name: "Business Checking",
    type: "Bank Account",
    provider: "First National Bank",
    lastFour: "1234",
    status: "active",
    balance: 12450.0,
  },
  {
    id: "ACC-002",
    name: "Business Credit Card",
    type: "Credit Card",
    provider: "Business Visa",
    lastFour: "5678",
    status: "active",
    balance: -2340.0,
  },
  {
    id: "ACC-003",
    name: "PayPal Business",
    type: "Digital Wallet",
    provider: "PayPal",
    lastFour: "9012",
    status: "active",
    balance: 890.0,
  },
  {
    id: "ACC-004",
    name: "Square",
    type: "Payment Processor",
    provider: "Square",
    lastFour: "3456",
    status: "active",
    balance: 1250.0,
  },
  {
    id: "ACC-005",
    name: "Cash Register",
    type: "Cash",
    provider: "Physical Cash",
    lastFour: "N/A",
    status: "active",
    balance: 450.0,
  },
  {
    id: "ACC-006",
    name: "KakaoPay",
    type: "Digital Wallet",
    provider: "KakaoPay",
    lastFour: "7890",
    status: "active",
    balance: 320.0,
  },
]

const getAccountIcon = (type: string) => {
  switch (type) {
    case "Bank Account":
      return <Banknote className="h-4 w-4" />
    case "Credit Card":
      return <CreditCard className="h-4 w-4" />
    case "Digital Wallet":
    case "Payment Processor":
      return <Smartphone className="h-4 w-4" />
    default:
      return <CreditCard className="h-4 w-4" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-800 hover:bg-green-100"
    case "inactive":
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }
}

export function AccountsSettings() {
  const [showAddDialog, setShowAddDialog] = useState(false)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Payment Accounts</CardTitle>
              <CardDescription>Manage your business payment accounts and methods</CardDescription>
            </div>
            <Button onClick={() => setShowAddDialog(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Account
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Account Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Provider</TableHead>
                  <TableHead>Account</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Balance</TableHead>
                  <TableHead className="w-[70px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {accounts.map((account) => (
                  <TableRow key={account.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getAccountIcon(account.type)}
                        <span className="font-medium">{account.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{account.type}</TableCell>
                    <TableCell>{account.provider}</TableCell>
                    <TableCell>{account.lastFour !== "N/A" ? `****${account.lastFour}` : "N/A"}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(account.status)}>
                        {account.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={account.balance < 0 ? "text-red-600" : "text-green-600"}>
                        ${Math.abs(account.balance).toFixed(2)}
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
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Account
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AddAccountDialog open={showAddDialog} onOpenChange={setShowAddDialog} />
    </div>
  )
}
