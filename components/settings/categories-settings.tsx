"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { AddCategoryDialog } from "./add-category-dialog"
import { Plus, MoreHorizontal, Edit, Trash2 } from "lucide-react"

// Mock categories data
const categories = [
  { id: "CAT-001", name: "Ingredients", type: "Expense", color: "#3b82f6", transactionCount: 45 },
  { id: "CAT-002", name: "Packaging", type: "Expense", color: "#10b981", transactionCount: 23 },
  { id: "CAT-003", name: "Marketing", type: "Expense", color: "#f59e0b", transactionCount: 18 },
  { id: "CAT-004", name: "Equipment", type: "Expense", color: "#8b5cf6", transactionCount: 12 },
  { id: "CAT-005", name: "Shipping", type: "Expense", color: "#ef4444", transactionCount: 34 },
  { id: "CAT-006", name: "Utilities", type: "Expense", color: "#6b7280", transactionCount: 8 },
  { id: "CAT-007", name: "Sales", type: "Income", color: "#059669", transactionCount: 156 },
  { id: "CAT-008", name: "Online Sales", type: "Income", color: "#0891b2", transactionCount: 89 },
  { id: "CAT-009", name: "Wholesale", type: "Income", color: "#7c3aed", transactionCount: 23 },
]

const getTypeColor = (type: string) => {
  switch (type) {
    case "Income":
      return "bg-green-100 text-green-800 hover:bg-green-100"
    case "Expense":
      return "bg-red-100 text-red-800 hover:bg-red-100"
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }
}

export function CategoriesSettings() {
  const [showAddDialog, setShowAddDialog] = useState(false)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Transaction Categories</CardTitle>
              <CardDescription>Manage categories for organizing your transactions</CardDescription>
            </div>
            <Button onClick={() => setShowAddDialog(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Category
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Color</TableHead>
                  <TableHead>Transactions</TableHead>
                  <TableHead className="w-[70px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell className="font-medium">{category.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getTypeColor(category.type)}>
                        {category.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full border" style={{ backgroundColor: category.color }} />
                        <span className="text-sm text-muted-foreground">{category.color}</span>
                      </div>
                    </TableCell>
                    <TableCell>{category.transactionCount}</TableCell>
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
                            Edit Category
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

      <AddCategoryDialog open={showAddDialog} onOpenChange={setShowAddDialog} />
    </div>
  )
}
