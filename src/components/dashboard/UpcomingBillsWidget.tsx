"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Receipt, AlertCircle, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useBillStore } from "@/store/useBillStore";
import { useCurrencyStore, CURRENCIES } from "@/store/useCurrencyStore";
import { formatCurrency } from "@/lib/formatters";
import { getBillStatus, getDaysUntilDue } from "@/lib/billUtils";

export function UpcomingBillsWidget() {
  const bills = useBillStore((s) => s.bills);
  const { selectedCurrency, convertFromINR } = useCurrencyStore();
  const currencyInfo = CURRENCIES[selectedCurrency];

  const upcoming = bills
    .filter((b) => !b.isPaid)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  const overdueCount = upcoming.filter((b) => getBillStatus(b.dueDate) === "overdue").length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <Card className="flex flex-col h-full card-hover border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 shadow-modern text-foreground dark:text-white">
        <CardHeader className="pb-4 flex-row items-center justify-between space-y-0 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center">
              <Receipt className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <CardTitle className="text-base font-semibold text-foreground dark:text-white">Upcoming Bills</CardTitle>
              <p className="text-xs text-muted-foreground dark:text-slate-400 mt-0.5">{upcoming.length} bills</p>
            </div>
            {overdueCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white ml-auto"
              >
                {overdueCount} overdue
              </motion.span>
            )}
          </div>
          <Link href="/dashboard/bills">
            <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-muted-foreground dark:text-slate-400 hover:text-foreground dark:hover:text-slate-200 btn-transition">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="flex-1 pt-4 text-foreground dark:text-white">
          {upcoming.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-32 text-center text-muted-foreground"
            >
              <Receipt className="h-8 w-8 opacity-20 mb-2" />
              <p className="text-sm">No upcoming bills</p>
            </motion.div>
          ) : (
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.05, delayChildren: 0.1 }}
            >
              {upcoming.map((bill) => {
                const status = getBillStatus(bill.dueDate);
                const daysLeft = getDaysUntilDue(bill.dueDate);
                const isOverdue = status === "overdue";
                const isDueToday = status === "due_today";
                return (
                  <motion.div
                    key={bill.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                      isOverdue
                        ? "bg-red-100/50 dark:bg-red-950/30"
                        : isDueToday
                        ? "bg-amber-100/50 dark:bg-amber-950/30"
                        : "hover:bg-accent/5 dark:hover:bg-accent/10"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {isOverdue || isDueToday ? (
                        <AlertCircle
                          className={`h-4 w-4 shrink-0 ${
                            isOverdue
                              ? "text-red-500 dark:text-red-400"
                              : "text-amber-500 dark:text-amber-400"
                          }`}
                        />
                      ) : (
                        <Clock className="h-4 w-4 shrink-0 text-muted-foreground" />
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground dark:text-white truncate">{bill.name}</p>
                        <p className="text-xs text-muted-foreground dark:text-slate-400 mt-0.5">
                          {isOverdue
                            ? `${Math.abs(daysLeft)} days overdue`
                            : isDueToday
                            ? "Due today"
                            : `Due in ${daysLeft} day${daysLeft !== 1 ? "s" : ""}`}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-foreground dark:text-white shrink-0 ml-2 tabular-nums">
                      {formatCurrency(
                        convertFromINR(bill.amount),
                        false,
                        selectedCurrency,
                        currencyInfo.locale
                      )}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
