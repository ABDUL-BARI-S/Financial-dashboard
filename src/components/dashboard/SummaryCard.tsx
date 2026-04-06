"use client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { formatCurrency, formatPercent } from "@/lib/formatters";
import { useCurrencyStore, CURRENCIES } from "@/store/useCurrencyStore";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface SummaryCardProps {
  title: string;
  value: number;
  changePercent: number;
  icon: React.ReactNode;
  colorClass: string;
  index: number;
}

export function SummaryCard({ title, value, changePercent, icon, colorClass, index }: SummaryCardProps) {
  const isPositive = changePercent > 0;
  const isNegative = changePercent < 0;
  const { selectedCurrency, convertFromINR } = useCurrencyStore();
  const currencyInfo = CURRENCIES[selectedCurrency];
  const convertedValue = convertFromINR(value);
  const currencyFormatter = (v: number) => formatCurrency(v, false, selectedCurrency, currencyInfo.locale);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <Card className="overflow-hidden card-hover border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 shadow-modern text-foreground dark:text-white">
        <CardContent className="p-6 text-foreground dark:text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground dark:text-slate-400 font-medium">{title}</p>
              <p className="text-2xl font-bold mt-1 tabular-nums text-gray-900 dark:text-white">
                <AnimatedNumber value={convertedValue} formatter={currencyFormatter} />
              </p>
            </div>
            <div className={cn("p-2.5 rounded-xl", colorClass)}>
              {icon}
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1">
            {isPositive ? (
              <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
            ) : isNegative ? (
              <TrendingDown className="h-3.5 w-3.5 text-red-500" />
            ) : (
              <Minus className="h-3.5 w-3.5 text-muted-foreground dark:text-slate-400" />
            )}
            <span
              className={cn(
                "text-xs font-medium",
                isPositive ? "text-emerald-500" : isNegative ? "text-red-500" : "text-muted-foreground dark:text-slate-400"
              )}
            >
              {formatPercent(changePercent)}
            </span>
            <span className="text-xs text-muted-foreground dark:text-slate-400">vs last month</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
