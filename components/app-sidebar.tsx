'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  Calendar,
  BarChart3,
  Zap,
  TrendingUp,
  DollarSign
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

const menuItems = [
  {
    title: "Overview",
    icon: LayoutDashboard,
    href: "/",
    description: "Dashboard home"
  },
  {
    title: "Daily Operations",
    icon: Zap,
    href: "/daily",
    description: "Real-time breaking news",
    badge: "Live"
  },
  {
    title: "Weekly Tactical",
    icon: Calendar,
    href: "/weekly",
    description: "7-day performance review"
  },
  {
    title: "Monthly Strategic",
    icon: BarChart3,
    href: "/monthly",
    description: "Strategic overview & ROI"
  }
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b p-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
            <span className="text-white font-bold text-xl">K</span>
          </div>
          <div>
            <h2 className="text-lg font-bold">KapanLagi</h2>
            <p className="text-xs text-muted-foreground">Metrics Dashboard</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-4">
        <SidebarMenu>
          {menuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  className="w-full"
                >
                  <Link href={item.href} className="flex items-center gap-3 px-3 py-2">
                    <item.icon className="h-4 w-4" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{item.title}</span>
                        {item.badge && (
                          <Badge variant="outline" className="ml-2 text-xs bg-green-50 text-green-700 border-green-200">
                            {item.badge}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>

        <div className="mt-8 px-3">
          <div className="rounded-lg border bg-muted/50 p-4 space-y-2">
            <h3 className="text-sm font-semibold">Quick Stats</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Traffic (Nov)</span>
                <span className="font-medium">15.2M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Top Stories Rate</span>
                <span className="font-medium text-green-600">62.5%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Domains</span>
                <span className="font-medium">8,245</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Domain Rating</span>
                <span className="font-medium">DR 72</span>
              </div>
            </div>
          </div>
        </div>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <TrendingUp className="h-3 w-3" />
          <span>Last updated: {new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
          <DollarSign className="h-3 w-3" />
          <span>ROI: 28.7% (Early stages)</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
