"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Target, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useGoalStore } from "@/store/useGoalStore";
import { useCurrencyStore, CURRENCIES } from "@/store/useCurrencyStore";
import { formatCurrency } from "@/lib/formatters";

export function GoalsWidget() {
  const goals = useGoalStore((s) => s.goals);
  const { selectedCurrency, convertFromINR } = useCurrencyStore();
  const currencyInfo = CURRENCIES[selectedCurrency];

  const topGoals = goals.slice(0, 3);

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
            <div className="h-8 w-8 rounded-lg bg-purple-100 dark:bg-purple-950/40 flex items-center justify-center">
              <Target className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <CardTitle className="text-base font-semibold text-foreground dark:text-white">Financial Goals</CardTitle>
              <p className="text-xs text-muted-foreground dark:text-slate-400 mt-0.5">{topGoals.length} active goals</p>
            </div>
          </div>
          <Link href="/dashboard/goals">
            <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-muted-foreground dark:text-slate-400 hover:text-foreground dark:hover:text-slate-200 btn-transition">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="flex-1 pt-4 text-foreground dark:text-white">
          {topGoals.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-32 text-center text-muted-foreground"
            >
              <Target className="h-8 w-8 opacity-20 mb-2" />
              <p className="text-sm">No goals yet</p>
            </motion.div>
          ) : (
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
            >
              {topGoals.map((goal, i) => {
                const pct = Math.min(
                  Math.round((goal.savedAmount / goal.targetAmount) * 100),
                  100
                );
                return (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-2 p-3 rounded-lg hover:bg-accent/5 dark:hover:bg-accent/10 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground dark:text-white truncate">
                        {goal.name}
                      </span>
                      <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-sm font-bold shrink-0 ml-2"
                        style={{ color: goal.color }}
                      >
                        {pct}%
                      </motion.span>
                    </div>
                    <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: goal.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{
                          duration: 1,
                          delay: i * 0.1,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground dark:text-slate-400">
                      {formatCurrency(
                        convertFromINR(goal.savedAmount),
                        false,
                        selectedCurrency,
                        currencyInfo.locale
                      )}{" "}
                      /{" "}
                      {formatCurrency(
                        convertFromINR(goal.targetAmount),
                        false,
                        selectedCurrency,
                        currencyInfo.locale
                      )}
                    </p>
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
