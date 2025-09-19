"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, Edit, Phone, Mail, Package, Trash2 } from "lucide-react"

// Mock vendor data
const vendors = [
  {
    id: "VND-001",
    name: "Organic Farms Co.",
    type: "Ingredient Supplier",
    contact: "John Smith",
    email: "john@organicfarms.com",
    phone: "+1 (555) 123-4567",
    status: "active",
    totalOrders: 24,
    totalSpent: 4250.0,
    lastOrder: "2024-01-10",
    memo: "Premium organic chicken supplier",
  },
  {
    id: "VND-002",
    name: "EcoPack Solutions",
    type: "Packaging Supplier",
    contact: "Sarah Johnson",
    email: "sarah@ecopack.com",
    phone: "+1 (555) 234-5678",
    status: "active",
    totalOrders: 12,
    totalSpent: 1850.0,
    lastOrder: "2024-01-08",
    memo: "Biodegradable packaging materials",
  },
  {
    id: "VND-003",
    name: "Fresh Meat Distributors",
    type: "Ingredient Supplier",
    contact: "Mike Chen",
    email: "mike@freshmeats.com",
    phone: "+1 (555) 345-6789",
    status: "active",
    totalOrders: 18,
    totalSpent: 3200.0,
    lastOrder: "2024-01-12",
    memo: "High-quality beef and salmon",
  },
  {
    id: "VND-004",
    name: "Kitchen Equipment Pro",
    type: "Equipment Supplier",
    contact: "Lisa Brown",
    email: "lisa@kitchenpro.com",
    phone: "+1 (555) 456-7890",
    status: "inactive",
    totalOrders: 3,
    totalSpent: 2100.0,
    lastOrder: "2023-11-15",
    memo: "Food processing equipment",
  },
  {
    id: "VND-005",
    name: "Local Delivery Services",
    type: "Service Provider",
    contact: "David Wilson",
    email: "david@localdelivery.com",
    phone: "+1 (555) 567-8901",
    status: "active",
    totalOrders: 45,
    totalSpent: 890.0,
    lastOrder: "2024-01-14",
    memo: "Event logistics and delivery",
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-800 hover:bg-green-100"
    case "inactive":
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    case "pending":
      return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }
}

const getTypeColor = (type: string) => {
  switch (type) {
    case "Ingredient Supplier":
      return "bg-blue-100 text-blue-800 hover:bg-blue-100"
    case "Packaging Supplier":
      return "bg-green-100 text-green-800 hover:bg-green-100"
    case "Equipment Supplier":
      return "bg-purple-100 text-purple-800 hover:bg-purple-100"
    case "Service Provider":
      return "bg-orange-100 text-orange-800 hover:bg-orange-100"
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }
}

export function VendorsTable() {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Vendor Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Orders</TableHead>
            <TableHead>Total Spent</TableHead>
            <TableHead>Last Order</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[70px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vendors.map((vendor) => (
            <TableRow key={vendor.id}>
              <TableCell>
                <div>
                  <p className="font-medium">{vendor.name}</p>
                  <p className="text-sm text-muted-foreground">{vendor.memo}</p>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={getTypeColor(vendor.type)}>
                  {vendor.type}
                </Badge>
              </TableCell>
              <TableCell>
                <div>
                  <p className="text-sm font-medium">{vendor.contact}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Mail className="h-3 w-3" />
                    <span>{vendor.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Phone className="h-3 w-3" />
                    <span>{vendor.phone}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell>{vendor.totalOrders}</TableCell>
              <TableCell className="font-medium">${vendor.totalSpent.toFixed(2)}</TableCell>
              <TableCell>{vendor.lastOrder}</TableCell>
              <TableCell>
                <Badge variant="outline" className={getStatusColor(vendor.status)}>
                  {vendor.status}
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
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Vendor
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Package className="mr-2 h-4 w-4" />
                      View Orders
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
  )
}
