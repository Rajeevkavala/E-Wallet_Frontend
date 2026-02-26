import { Badge } from "@/components/ui/badge";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import type { Transaction } from "@/types/api.types";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

interface TransactionItemProps {
  transaction: Transaction;
  index?: number;
}

export function TransactionItem({
  transaction,
  index = 0,
}: TransactionItemProps) {
  const { user } = useAuthStore();
  const isSent = transaction.senderUpi === user?.upiId;
  const counterpartyUpi = isSent
    ? transaction.receiverUpi
    : transaction.senderUpi;
  const counterpartyName = counterpartyUpi.split("@")[0] || "User";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className="flex items-center gap-3.5 rounded-xl border border-border/50 p-4 transition-all hover:bg-muted/50 hover:shadow-sm hover:border-border group"
    >
      <div
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-xl shrink-0",
          isSent
            ? "bg-gradient-to-br from-red-500/20 to-red-600/10 text-red-500"
            : "bg-gradient-to-br from-green-500/20 to-green-600/10 text-green-500",
        )}
      >
        {isSent ? (
          <ArrowUpRight className="h-5 w-5" />
        ) : (
          <ArrowDownLeft className="h-5 w-5" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p
            className="font-semibold truncate flex-1 min-w-0 capitalize"
            title={counterpartyUpi}
          >
            {counterpartyName}
          </p>
          <p
            className={cn(
              "font-bold text-base",
              isSent ? "text-red-500" : "text-green-500",
            )}
          >
            {isSent ? "-" : "+"}
            {formatCurrency(transaction.amount)}
          </p>
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <div className="flex items-center gap-2">
            <p className="text-xs text-muted-foreground">
              {formatDate(transaction.date)}
            </p>
            <span className="text-[10px] text-muted-foreground/60 hidden sm:inline">
              |
            </span>
            <p
              className="text-[10px] text-muted-foreground/60 truncate hidden sm:block"
              title={counterpartyUpi}
            >
              {counterpartyUpi}
            </p>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "text-[10px] h-5 px-2 font-medium",
              transaction.status === "SUCCESS"
                ? "bg-green-500/10 text-green-600 border-green-500/30"
                : transaction.status === "PENDING"
                  ? "bg-yellow-500/10 text-yellow-600 border-yellow-500/30"
                  : "bg-red-500/10 text-red-600 border-red-500/30",
            )}
          >
            {transaction.status}
          </Badge>
        </div>
      </div>
    </motion.div>
  );
}
