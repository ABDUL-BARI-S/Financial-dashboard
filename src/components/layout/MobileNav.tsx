"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Receipt, Target, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/dashboard/transactions", label: "Txns", icon: ArrowLeftRight },
  { href: "/dashboard/bills", label: "Bills", icon: Receipt },
  { href: "/dashboard/goals", label: "Goals", icon: Target },
  { href: "/dashboard/recurring", label: "Recurring", icon: RotateCcw },
  { href: "/dashboard/insights", label: "Insights", icon: Lightbulb },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <motion.nav 
      initial={{ y: 64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-16 bg-card border-t border-border overflow-x-auto shadow-lg"
    >
      <div className="flex h-full items-center min-w-max px-1">
        {NAV_ITEMS.map(({ href, label, icon: Icon }, idx) => {
          const isActive = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
          return (
            <motion.div
              key={href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
            >
              <Link
                href={href}
                className={cn(
                  "flex flex-col items-center gap-0.5 px-3 py-2 text-[10px] font-medium transition-all btn-transition min-w-[60px]",
                  isActive 
                    ? "text-accent" 
                    : "text-muted-foreground hover:text-accent"
                )}
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </motion.nav>
  );
}
