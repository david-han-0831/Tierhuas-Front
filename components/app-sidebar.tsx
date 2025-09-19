"use client"

import type * as React from "react"
import { BarChart3, Building2, Calendar, CreditCard, Home, Package, Settings, ShoppingCart } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

// 사이드바 메뉴 항목
const items = [
  {
    title: "대시보드",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "거래",
    url: "/transactions",
    icon: CreditCard,
  },
  {
    title: "주문",
    url: "/orders",
    icon: ShoppingCart,
  },
  {
    title: "상품",
    url: "/products",
    icon: Package,
  },
  {
    title: "이벤트",
    url: "/events",
    icon: Calendar,
  },
  {
    title: "거래처",
    url: "/vendors",
    icon: Building2,
  },
  {
    title: "리포트",
    url: "/reports",
    icon: BarChart3,
  },
  {
    title: "설정",
    url: "/settings",
    icon: Settings,
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-4 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <span className="text-sm font-bold">T</span>
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">티어하우스</span>
            <span className="truncate text-xs text-muted-foreground">관리자 대시보드</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>메뉴</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="p-4 text-xs text-muted-foreground">© 2024 티어하우스</div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
