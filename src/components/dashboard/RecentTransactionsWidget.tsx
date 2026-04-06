"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTransactionStore } from "@/store/useTransactionStore";
import { useCurrencyStore, CURRENCIES } from "@/store/useCurrencyStore";
import { formatCurrency, CATEGORY_LABELS } from "@/lib/formatters";

export function RecentTransactionsWidget() {
  const transactions = useTransactionStore((s) => s.transactions);
  const { selectedCurrency, convertFromINR } = useCurrencyStore();
  const currencyInfo = CURRENCIES[selectedCurrency];

  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <Card className="flex flex-col h-full card-hover border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 shadow-modern text-foreground dark:text-white">
        <CardHeader className="pb-4 flex-row items-center justify-between space-y-0 border-b border-border/50">
          <div>
            <CardTitle className="text-base font-semibold text-foreground dark:text-white">Recent Transactions</CardTitle>
            <p className="text-xs text-muted-foreground dark:text-slate-400 mt-1">Latest activity</p>
          </div>
          <Link href="/dashboard/transactions">
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs gap-1 text-muted-foreground dark:text-slate-400 hover:text-foreground dark:hover:text-slate-200 btn-transition"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="flex-1 pt-4 text-foreground dark:text-white">
          {recent.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center h-32 text-center"
            >
              <p className="text-sm text-muted-foreground dark:text-slate-400">No transactions yet</p>
            </motion.div>
          ) : (
            <motion.div
              className="space-y-2"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {recent.map((t) => (
                <motion.div
                  key={t.id}
                  variants={itemVariants}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/5 dark:hover:bg-accent/10 transition-colors"
                >
                  <div
                    className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${
                      t.type === "income"
                        ? "bg-emerald-100 dark:bg-emerald-950/40"
                        : "bg-red-100 dark:bg-red-950/40"
                    }`}
                  >
                    {t.type === "income" ? (
                      <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500 dark:text-red-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground dark:text-white truncate">
                      {t.description}
                    </p>
                    <p className="text-xs text-muted-foreground dark:text-slate-400">
                      {CATEGORY_LABELS[t.category]}
                    </p>
                  </div>
                  <span
                    className={`text-sm font-semibold shrink-0 tabular-nums ${
                      t.type === "income"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-500 dark:text-red-400"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}
                    {formatCurrency(
                      convertFromINR(t.amount),
                      false,
                      selectedCurrency,
                      currencyInfo.locale
                    )}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
