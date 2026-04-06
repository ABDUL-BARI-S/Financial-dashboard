"use client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/formatters";

interface FinanceCardProps {
  title: string;
  amount: number;
  icon: React.ReactNode;
  index?: number;
}

export function FinanceCard({ title, amount, icon, index = 0 }: FinanceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <Card className="overflow-hidden card-hover border-0 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 shadow-modern text-foreground dark:text-white">
        <CardContent className="p-6 text-foreground dark:text-white">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground dark:text-slate-400 mb-2">{title}</p>
              <p className="text-3xl font-bold tracking-tight tabular-nums text-gray-900 dark:text-white">
                {formatCurrency(amount, false, "INR", "en-IN")}
              </p>
            </div>
            <div className="ml-4 p-3 bg-gradient-to-br from-accent to-accent/80 rounded-full shadow-sm">
              {icon}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}