"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, Edit, BarChart3, Trash2, MapPin } from "lucide-react"

// Mock event data
const events = [
  {
    id: "EVT-001",
    name: "Downtown Pet Expo 2024",
    type: "Pet Expo",
    startDate: "2024-02-15",
    endDate: "2024-02-17",
    location: "Convention Center, Downtown",
    status: "completed",
    revenue: 1250.0,
    expenses: 450.0,
    profit: 800.0,
    visitors: 2500,
  },
  {
    id: "EVT-002",
    name: "Spring Farmers Market",
    type: "Farmers Market",
    startDate: "2024-03-10",
    endDate: "2024-03-10",
    location: "City Park",
    status: "completed",
    revenue: 680.0,
    expenses: 125.0,
    profit: 555.0,
    visitors: 800,
  },
  {
    id: "EVT-003",
    name: "Pet Care Trade Show",
    type: "Trade Show",
    startDate: "2024-04-20",
    endDate: "2024-04-22",
    location: "Metro Exhibition Hall",
    status: "upcoming",
    revenue: 0,
    expenses: 750.0,
    profit: -750.0,
    visitors: 0,
  },
  {
    id: "EVT-004",
    name: "Summer Pet Festival",
    type: "Pet Expo",
    startDate: "2024-06-15",
    endDate: "2024-06-16",
    location: "Riverside Park",
    status: "upcoming",
    revenue: 0,
    expenses: 300.0,
    profit: -300.0,
    visitors: 0,
  },
  {
    id: "EVT-005",
    name: "Holiday Pop-up Market",
    type: "Pop-up Event",
    startDate: "2024-12-10",
    endDate: "2024-12-12",
    location: "Shopping Mall",
    status: "upcoming",
    revenue: 0,
    expenses: 200.0,
    profit: -200.0,
    visitors: 0,
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "upcoming":
      return "bg-blue-100 text-blue-800 hover:bg-blue-100"
    case "active":
      return "bg-green-100 text-green-800 hover:bg-green-100"
    case "completed":
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    case "cancelled":
      return "bg-red-100 text-red-800 hover:bg-red-100"
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }
}

const getTypeColor = (type: string) => {
  switch (type) {
    case "Pet Expo":
      return "bg-purple-100 text-purple-800 hover:bg-purple-100"
    case "Farmers Market":
      return "bg-green-100 text-green-800 hover:bg-green-100"
    case "Trade Show":
      return "bg-blue-100 text-blue-800 hover:bg-blue-100"
    case "Pop-up Event":
      return "bg-orange-100 text-orange-800 hover:bg-orange-100"
    default:
      return "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }
}

interface EventsTableProps {
  onViewDashboard: (eventId: string) => void
}

export function EventsTable({ onViewDashboard }: EventsTableProps) {
  const formatDateRange = (startDate: string, endDate: string) => {
    const start = new Date(startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    const end = new Date(endDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    return startDate === endDate ? start : `${start} - ${end}`
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Event Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Revenue</TableHead>
            <TableHead className="text-right">Profit</TableHead>
            <TableHead className="w-[70px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {events.map((event) => (
            <TableRow
              key={event.id}
              className="cursor-pointer hover:bg-muted/50"
              onClick={() => onViewDashboard(event.id)}
            >
              <TableCell>
                <div>
                  <p className="font-medium">{event.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {event.visitors > 0 ? `${event.visitors} visitors` : "TBD"}
                  </p>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={getTypeColor(event.type)}>
                  {event.type}
                </Badge>
              </TableCell>
              <TableCell>{formatDateRange(event.startDate, event.endDate)}</TableCell>
              <TableCell>
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-muted-foreground" />
                  <span className="text-sm">{event.location}</span>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={getStatusColor(event.status)}>
                  {event.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right font-medium">
                {event.revenue > 0 ? `$${event.revenue.toFixed(2)}` : "-"}
              </TableCell>
              <TableCell className="text-right">
                <span
                  className={
                    event.profit > 0 ? "text-green-600 font-medium" : event.profit < 0 ? "text-red-600 font-medium" : ""
                  }
                >
                  {event.status === "completed" ? `$${event.profit.toFixed(2)}` : "-"}
                </span>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewDashboard(event.id)}>
                      <BarChart3 className="mr-2 h-4 w-4" />
                      View Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Event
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
