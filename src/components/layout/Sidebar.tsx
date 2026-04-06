"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ArrowLeftRight, Lightbulb, ChevronLeft, ChevronRight, TrendingUp, Receipt, Target, RotateCcw } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/transactions", label: "Transactions", icon: ArrowLeftRight },
  { href: "/dashboard/insights", label: "Insights", icon: Lightbulb },
  { href: "/dashboard/bills", label: "Bills", icon: Receipt },
  { href: "/dashboard/goals", label: "Goals", icon: Target },
  { href: "/dashboard/recurring", label: "Recurring", icon: RotateCcw },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("zorvyn_sidebar_collapsed");
    if (stored) setCollapsed(stored === "true");
  }, []);

  const toggle = () => {
    setCollapsed((c) => {
      localStorage.setItem("zorvyn_sidebar_collapsed", String(!c));
      return !c;
    });
  };

  return (
    <motion.aside
      initial={{ x: -240 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "hidden md:flex flex-col fixed left-0 top-0 h-screen bg-card border-r border-border z-30 transition-all duration-300 shadow-lg",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Logo */}
      <motion.div 
        className={cn("flex items-center h-16 px-4 border-b border-border bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-900", collapsed ? "justify-center" : "gap-2")}
        layout
      >
        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center shadow-sm">
          <TrendingUp className="h-4 w-4 text-white" />
        </div>
        {!collapsed && <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Zorvyn</span>}
      </motion.div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ href, label, icon: Icon }, idx) => {
          const isActive = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
          return (
            <motion.div
              key={href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            >
              <Link
                href={href}
                title={collapsed ? label : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all btn-transition",
                  isActive
                    ? "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:bg-accent/10 hover:text-accent dark:hover:bg-accent/20",
                  collapsed && "justify-center px-2"
                )}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {!collapsed && <span>{label}</span>}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="p-2 border-t border-border bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-900">
        <button
          onClick={toggle}
          className={cn(
            "flex items-center gap-2 w-full rounded-lg px-3 py-2 text-xs text-muted-foreground hover:bg-accent/10 hover:text-accent dark:hover:bg-accent/20 transition-all btn-transition",
            collapsed && "justify-center"
          )}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <><ChevronLeft className="h-4 w-4" /><span>Collapse</span></>}
        </button>
      </div>
    </motion.aside>
  );
}
