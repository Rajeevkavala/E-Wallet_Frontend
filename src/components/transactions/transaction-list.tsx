import { Skeleton } from "@/components/ui/skeleton";
import type { Transaction } from "@/types/api.types";
import { Inbox } from "lucide-react";
import { TransactionItem } from "./transaction-item";

interface TransactionListProps {
  transactions: Transaction[];
  isLoading: boolean;
}

export function TransactionList({
  transactions,
  isLoading,
}: TransactionListProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-3.5 rounded-xl border border-border/50 p-4"
          >
            <Skeleton className="h-11 w-11 rounded-xl" />
            <div className="flex-1 space-y-2">
              <div className="flex justify-between">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-20" />
              </div>
              <div className="flex justify-between">
                <Skeleton className="h-3 w-36" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-14 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
          <Inbox className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold">No transactions yet</h3>
        <p className="mt-1.5 text-sm text-muted-foreground max-w-xs">
          When you make or receive payments, they'll appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {transactions.map((transaction, index) => (
        <TransactionItem
          key={transaction.transactionId}
          transaction={transaction}
          index={index}
        />
      ))}
    </div>
  );
}
