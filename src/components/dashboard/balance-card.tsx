import { transactionApi } from "@/api/transaction.api";
import { walletApi } from "@/api/wallet.api";
import { Spotlight } from "@/components/aceternity/spotlight";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, Eye, EyeOff, Wallet } from "lucide-react";
import { useMemo, useState } from "react";

export function BalanceCard() {
  const [showBalance, setShowBalance] = useState(true);
  const { user } = useAuthStore();

  const { data, isLoading } = useQuery({
    queryKey: ["wallet", user?.upiId],
    queryFn: () => walletApi.getBalance(user!.upiId),
    enabled: !!user?.upiId,
  });

  const { data: txData } = useQuery({
    queryKey: ["transactions", user?.upiId],
    queryFn: () => transactionApi.getHistory(user!.upiId),
    enabled: !!user?.upiId,
  });

  const balance = data?.data?.balance ?? 0;
  const transactions = txData?.data ?? [];

  // Calculate real monthly stats
  const { monthReceived, monthSent } = useMemo(() => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const thisMonthTx = transactions.filter(
      (t) => t.status === "SUCCESS" && new Date(t.date) >= startOfMonth,
    );
    return {
      monthReceived: thisMonthTx
        .filter((t) => t.receiverUpi === user?.upiId)
        .reduce((sum, t) => sum + t.amount, 0),
      monthSent: thisMonthTx
        .filter((t) => t.senderUpi === user?.upiId)
        .reduce((sum, t) => sum + t.amount, 0),
    };
  }, [transactions, user?.upiId]);

  return (
    <Spotlight spotlightColor="rgba(34, 197, 94, 0.15)" className="rounded-2xl">
      <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-green-600 via-green-500 to-emerald-600 text-white shadow-2xl shadow-green-500/25">
        {/* Decorative Elements */}
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-black/10 blur-3xl" />
        <div className="absolute top-1/2 right-1/4 h-24 w-24 rounded-full bg-white/5 blur-2xl" />

        <CardContent className="relative p-6 md:p-8">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs md:text-sm font-medium text-white/80 tracking-wide uppercase">
                Total Balance
              </p>
              <div className="mt-2 flex items-center gap-2 md:gap-3">
                {isLoading ? (
                  <Skeleton className="h-8 md:h-10 w-32 md:w-40 bg-white/20" />
                ) : (
                  <motion.h2
                    key={showBalance ? "visible" : "hidden"}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
                  >
                    {showBalance ? formatCurrency(balance) : "₹ ••••••"}
                  </motion.h2>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 md:h-8 md:w-8 text-white/80 hover:bg-white/10 hover:text-white rounded-full"
                  onClick={() => setShowBalance(!showBalance)}
                >
                  {showBalance ? (
                    <EyeOff className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  ) : (
                    <Eye className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  )}
                </Button>
              </div>
            </div>

            <motion.div
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              className="flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm shadow-inner"
            >
              <Wallet className="h-7 w-7 md:h-8 md:w-8" />
            </motion.div>
          </div>

          {/* UPI ID */}
          <div className="mt-5 md:mt-6 flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 md:px-4 md:py-2.5 backdrop-blur-sm overflow-hidden border border-white/10">
            <span className="text-xs md:text-sm text-white/60 shrink-0 font-medium">
              UPI:
            </span>
            <span
              className="text-xs md:text-sm font-semibold truncate flex-1 min-w-0"
              title={user?.upiId}
            >
              {user?.upiId}
            </span>
          </div>

          {/* Real Stats */}
          <div className="mt-4 md:mt-6 grid grid-cols-2 gap-3 md:gap-4">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="rounded-xl bg-white/10 p-3 md:p-4 backdrop-blur-sm border border-white/10 transition-colors hover:bg-white/15"
            >
              <div className="flex items-center gap-1.5 md:gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-300/20">
                  <ArrowDownLeft className="h-3 w-3 text-green-200" />
                </div>
                <span className="text-[10px] md:text-xs text-white/70 font-medium">
                  Received
                </span>
              </div>
              <p className="mt-1.5 text-sm md:text-lg font-bold">
                {showBalance ? `+${formatCurrency(monthReceived)}` : "••••"}
              </p>
              <p className="text-[10px] text-white/50 mt-0.5">This month</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="rounded-xl bg-white/10 p-3 md:p-4 backdrop-blur-sm border border-white/10 transition-colors hover:bg-white/15"
            >
              <div className="flex items-center gap-1.5 md:gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-300/20">
                  <ArrowUpRight className="h-3 w-3 text-red-200" />
                </div>
                <span className="text-[10px] md:text-xs text-white/70 font-medium">
                  Spent
                </span>
              </div>
              <p className="mt-1.5 text-sm md:text-lg font-bold">
                {showBalance ? `-${formatCurrency(monthSent)}` : "••••"}
              </p>
              <p className="text-[10px] text-white/50 mt-0.5">This month</p>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </Spotlight>
  );
}
