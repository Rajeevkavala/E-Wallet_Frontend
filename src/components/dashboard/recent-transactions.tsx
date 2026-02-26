import { transactionApi } from "@/api/transaction.api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, ChevronRight, Inbox } from "lucide-react";
import { Link } from "react-router-dom";

export function RecentTransactions() {
  const { user } = useAuthStore();

  const { data, isLoading } = useQuery({
    queryKey: ["transactions", user?.upiId],
    queryFn: () => transactionApi.getHistory(user!.upiId),
    enabled: !!user?.upiId,
  });

  const transactions = data?.data?.slice(0, 5) ?? [];

  return (
    <Card className="h-full border-0 shadow-md bg-card/80 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2 md:pb-3 px-4 md:px-6">
        <div className="flex items-center gap-2">
          <CardTitle className="text-base md:text-lg">
            Recent Transactions
          </CardTitle>
          {transactions.length > 0 && (
            <Badge variant="secondary" className="text-[10px] h-5">
              {transactions.length}
            </Badge>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="h-8 px-2 text-primary hover:text-primary"
        >
          <Link to="/transactions/history" className="text-xs font-medium">
            View All <ChevronRight className="ml-1 h-3 w-3" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="px-4 md:px-6 pb-4">
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 p-2">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-32" />
                </div>
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        ) : transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-3">
              <Inbox className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="font-medium">No transactions yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Start by sending money to someone
            </p>
            <Button variant="default" size="sm" asChild className="mt-4">
              <Link to="/transactions/send">Send Money</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-1">
            {transactions.map((tx, index) => {
              const isSent = tx.senderUpi === user?.upiId;
              const counterpartyUpi = isSent ? tx.receiverUpi : tx.senderUpi;
              const counterpartyName = counterpartyUpi.split("@")[0] || "User";
              return (
                <motion.div
                  key={tx.transactionId}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3 rounded-xl p-2.5 transition-all hover:bg-muted/60 active:bg-muted/60 cursor-default group"
                >
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full shrink-0 text-sm font-bold",
                      isSent
                        ? "bg-gradient-to-br from-red-500/20 to-red-600/10 text-red-600 dark:text-red-400"
                        : "bg-gradient-to-br from-green-500/20 to-green-600/10 text-green-600 dark:text-green-400",
                    )}
                  >
                    {isSent ? (
                      <ArrowUpRight className="h-5 w-5" />
                    ) : (
                      <ArrowDownLeft className="h-5 w-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-semibold truncate capitalize"
                      title={counterpartyUpi}
                    >
                      {counterpartyName}
                    </p>
                    <p className="text-[10px] md:text-xs text-muted-foreground">
                      {formatDate(tx.date)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p
                      className={cn(
                        "text-sm font-bold shrink-0",
                        isSent ? "text-red-500" : "text-green-500",
                      )}
                    >
                      {isSent ? "-" : "+"}
                      {formatCurrency(tx.amount)}
                    </p>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[9px] h-4 px-1.5 mt-0.5",
                        tx.status === "SUCCESS"
                          ? "border-green-500/30 text-green-600"
                          : tx.status === "PENDING"
                            ? "border-yellow-500/30 text-yellow-600"
                            : "border-red-500/30 text-red-600",
                      )}
                    >
                      {tx.status}
                    </Badge>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
