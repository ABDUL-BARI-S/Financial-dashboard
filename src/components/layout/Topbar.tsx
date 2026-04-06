"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { RoleSwitcher } from "@/components/shared/RoleSwitcher";
import { ExportMenu } from "@/components/shared/ExportMenu";
import { CurrencySelector } from "@/components/shared/CurrencySelector";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { useNotificationEngine } from "@/hooks/useNotificationEngine";
import { useCurrencyStore } from "@/store/useCurrencyStore";
import { TrendingUp } from "lucide-react";
import { useEffect } from "react";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "Finance Dashboard",
  "/dashboard/transactions": "Transactions",
  "/dashboard/insights": "Insights",
  "/dashboard/bills": "Bills",
  "/dashboard/goals": "Goals",
  "/dashboard/recurring": "Recurring",
};

export function Topbar() {
  const pathname = usePathname();
  const title = PAGE_TITLES[pathname] || "Dashboard";
  const fetchRates = useCurrencyStore((s) => s.fetchRates);
  useNotificationEngine();
  useEffect(() => { fetchRates(); }, [fetchRates]);

  return (
    <motion.header 
      initial={{ y: -60 }} 
      animate={{ y: 0 }} 
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-md w-full shadow-sm"
    >
      {/* Main row */}
      <div className="flex h-16 items-center justify-between gap-2 px-4 md:px-6 overflow-x-hidden">
        {/* Mobile logo */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center shadow-sm">
            <TrendingUp className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-base tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Zorvyn</span>
        </div>

        {/* Page title — desktop */}
        <motion.h1 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.4, delay: 0.1 }}
          className="hidden md:block text-lg font-semibold"
        >
          {title}
        </motion.h1>

        <div className="flex items-center gap-1.5 ml-auto">
          <div className="hidden md:flex items-center gap-1.5">
            <CurrencySelector />
            <ExportMenu />
            <RoleSwitcher />
          </div>
          <NotificationBell />
          <ThemeToggle />
        </div>
      </div>

      {/* Mobile controls row */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden flex items-center gap-2 px-4 py-2 border-t border-border/50 bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-900"
      >
        <CurrencySelector />
        <ExportMenu />
        <div className="ml-auto">
          <RoleSwitcher />
        </div>
      </motion.div>
    </motion.header>
  );
}
