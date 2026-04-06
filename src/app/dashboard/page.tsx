"use client";
import Link from "next/link";
import { Plus, Receipt, Target, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { BalanceTrendChart } from "@/components/dashboard/BalanceTrendChart";
import { SpendingBreakdownChart } from "@/components/dashboard/SpendingBreakdownChart";
import { UpcomingBillsWidget } from "@/components/dashboard/UpcomingBillsWidget";
import { GoalsWidget } from "@/components/dashboard/GoalsWidget";
import dynamic from "next/dynamic";
const SpendingHeatmap = dynamic(
  () => import("@/components/dashboard/SpendingHeatmap").then((m) => m.SpendingHeatmap),
  { ssr: false, loading: () => <div className="h-48 rounded-xl bg-muted/40 animate-pulse" /> }
);
import { RecentTransactionsWidget } from "@/components/dashboard/RecentTransactionsWidget";
import { GreetingBanner } from "@/components/dashboard/GreetingBanner";
import { useRoleStore } from "@/store/useRoleStore";
import { useUserStore } from "@/store/useUserStore";
import { useState } from "react";
import { TransactionModal } from "@/components/transactions/TransactionModal";

export default function DashboardPage() {
  const role = useRoleStore((s) => s.role);
  const userName = useUserStore((s) => s.name);
  const [txModalOpen, setTxModalOpen] = useState(false);

  // Get initials from user name for avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8 max-w-7xl mx-auto"
    >
      {/* Hero Section with Profile */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 dark:from-primary/20 dark:via-accent/10 dark:to-primary/20 border border-primary/20 dark:border-primary/30 shadow-lg"
      >
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </div>

        <div className="relative p-6 md:p-8 flex items-center justify-between gap-6">
          <div className="flex-1 min-w-0">
            <GreetingBanner />
            <p className="text-muted-foreground mt-2 text-sm md:text-base pl-10">
              Manage and track your finances with smart insights
            </p>
          </div>

          {/* Profile Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex-shrink-0 flex items-center gap-3"
          >
            <div className="hidden sm:flex flex-col items-end">
              <p className="text-sm font-medium text-foreground">{userName}</p>
              <p className="text-xs text-muted-foreground capitalize">{role}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold shadow-lg">
              {getInitials(userName)}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      {role === "admin" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex flex-wrap gap-3"
        >
          <Link
            href="/dashboard/bills"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/30 bg-primary/5 hover:bg-primary/10 text-primary dark:text-primary hover:text-primary font-medium text-sm transition-all btn-transition shadow-sm"
          >
            <Receipt className="h-4 w-4" />
            Add Bill
            <ChevronRight className="h-3.5 w-3.5 ml-auto opacity-60" />
          </Link>
          <Link
            href="/dashboard/goals"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-accent/30 bg-accent/5 hover:bg-accent/10 text-accent dark:text-accent hover:text-accent font-medium text-sm transition-all btn-transition shadow-sm"
          >
            <Target className="h-4 w-4" />
            Add Goal
            <ChevronRight className="h-3.5 w-3.5 ml-auto opacity-60" />
          </Link>
          <Button
            className="gap-2 btn-transition shadow-sm"
            onClick={() => setTxModalOpen(true)}
          >
            <Plus className="h-4 w-4" />
            New Transaction
          </Button>
        </motion.div>
      )}

      {/* Summary Cards Section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.h2
          variants={itemVariants}
          className="text-lg font-semibold text-foreground mb-4"
        >
          Financial Overview
        </motion.h2>
        <SummaryCards />
      </motion.div>

      {/* Main Content Grid */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="space-y-6"
      >
        {/* Row 1: Balance Trend + Upcoming Bills */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 lg:grid-cols-5 gap-4"
        >
          <div className="lg:col-span-3">
            <BalanceTrendChart />
          </div>
          <div className="lg:col-span-2">
            <UpcomingBillsWidget />
          </div>
        </motion.div>

        {/* Row 2: Spending Breakdown + Recent Transactions */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 lg:grid-cols-5 gap-4"
        >
          <div className="lg:col-span-3">
            <SpendingBreakdownChart />
          </div>
          <div className="lg:col-span-2">
            <RecentTransactionsWidget />
          </div>
        </motion.div>

        {/* Row 3: Spending Heatmap + Goals */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 lg:grid-cols-5 gap-4"
        >
          <div className="lg:col-span-3">
            <SpendingHeatmap />
          </div>
          <div className="lg:col-span-2">
            <GoalsWidget />
          </div>
        </motion.div>
      </motion.div>

      {role === "admin" && (
        <TransactionModal
          open={txModalOpen}
          onClose={() => setTxModalOpen(false)}
        />
      )}
    </motion.div>
  );
}
