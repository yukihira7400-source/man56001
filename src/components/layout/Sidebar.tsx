"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Briefcase, 
  BarChart3, 
  KanbanSquare, 
  FileText, 
  Settings,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { title: "Tổng quan", href: "/", icon: LayoutDashboard },
  { title: "Kinh doanh", href: "/business", icon: Briefcase },
  { title: "Phân tích", href: "/analytics", icon: BarChart3 },
  { title: "Dự án", href: "/projects", icon: KanbanSquare },
  { title: "Tài liệu", href: "/documents", icon: FileText },
];

const bottomNavItems = [
  { title: "Cài đặt", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isCollapsed ? 80 : 260 }}
      className="relative hidden flex-col border-r bg-sidebar md:flex z-10"
    >
      <div className="flex h-16 items-center px-4 py-4">
        <div className="flex items-center gap-2 font-bold text-xl text-primary overflow-hidden">
          <div className="flex h-8 w-8 min-w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            B
          </div>
          {!isCollapsed && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Business OS</motion.span>}
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute -right-4 top-6 h-8 w-8 rounded-full border bg-background shadow-sm"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </Button>

      <div className="flex flex-1 flex-col justify-between overflow-y-auto py-4">
        <nav className="flex flex-col gap-1 px-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href}>
                <div className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:text-primary hover:bg-primary/10",
                  isActive ? "bg-primary/15 text-primary" : "text-sidebar-foreground/70"
                )}>
                  <item.icon className="h-5 w-5 min-w-5" />
                  {!isCollapsed && <span>{item.title}</span>}
                </div>
              </Link>
            );
          })}
        </nav>

        <nav className="flex flex-col gap-1 px-3 mt-auto">
          {bottomNavItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href}>
                <div className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:text-primary hover:bg-primary/10",
                  isActive ? "bg-primary/15 text-primary" : "text-sidebar-foreground/70"
                )}>
                  <item.icon className="h-5 w-5 min-w-5" />
                  {!isCollapsed && <span>{item.title}</span>}
                </div>
              </Link>
            );
          })}
          
          <div className="mt-4 flex items-center gap-3 rounded-lg border bg-card px-3 py-3 mx-1">
            <div className="h-8 w-8 min-w-8 rounded-full bg-gradient-to-tr from-primary to-purple-500" />
            {!isCollapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="truncate text-sm font-medium">Admin User</span>
                <span className="truncate text-xs text-muted-foreground">CEO</span>
              </div>
            )}
          </div>
        </nav>
      </div>
    </motion.aside>
  );
}
