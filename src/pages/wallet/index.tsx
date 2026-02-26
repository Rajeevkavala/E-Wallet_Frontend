import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AddMoneyForm } from "@/components/wallet/add-money-form";
import { useTransactions } from "@/hooks/use-transactions";
import { useWallet } from "@/hooks/use-wallet";
import { formatCurrency } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { motion } from "framer-motion";
import {
  ArrowDownLeft,
  ArrowUpRight,
  IndianRupee,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";

export default function WalletPage() {
  const { user } = useAuthStore();
  const { wallet, isLoading: isLoadingBalance } = useWallet();
  const { transactions, isLoading: isLoadingTransactions } = useTransactions();

  const balance = wallet?.balance ?? 0;

  // Calculate stats
  const totalReceived = transactions
    .filter((t) => t.receiverUpi === user?.upiId && t.status === "SUCCESS")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalSent = transactions
    .filter((t) => t.senderUpi === user?.upiId && t.status === "SUCCESS")
    .reduce((sum, t) => sum + t.amount, 0);

  const stats = [
    {
      label: "Total Received",
      value: totalReceived,
      icon: ArrowDownLeft,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      label: "Total Sent",
      value: totalSent,
      icon: ArrowUpRight,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
    },
    {
      label: "Transactions",
      value: transactions.length,
      icon: TrendingUp,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
      isCount: true,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 md:gap-3">
          <div className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-xl bg-primary/10">
            <Wallet className="h-5 w-5 md:h-6 md:w-6 text-primary" />
          </div>
          My Wallet
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground mt-1">
          Manage your wallet and add money
        </p>
      </motion.div>

      {/* Balance Card */}
      <motion.div variants={itemVariants}>
        <Card className="overflow-hidden relative border-0 shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/15 via-emerald-500/10 to-transparent pointer-events-none" />
          <CardContent className="relative pt-6 pb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1.5 font-medium">
                  Available Balance
                </p>
                {isLoadingBalance ? (
                  <Skeleton className="h-10 w-40" />
                ) : (
                  <div className="flex items-baseline gap-1">
                    <IndianRupee className="h-7 w-7" />
                    <span className="text-4xl font-extrabold tracking-tight">
                      {balance?.toLocaleString("en-IN") || "0"}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/20">
                <Wallet className="h-8 w-8 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={itemVariants}
        className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-3"
      >
        {stats.map((stat) => (
          <Card
            key={stat.label}
            className="border-0 shadow-md hover:shadow-lg transition-shadow"
          >
            <CardContent className="flex items-center gap-3 md:gap-4 pt-4 md:pt-6">
              <div
                className={`flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-xl ${stat.bgColor}`}
              >
                <stat.icon className={`h-5 w-5 md:h-6 md:w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {stat.label}
                </p>
                {isLoadingTransactions ? (
                  <Skeleton className="h-5 md:h-6 w-16 md:w-20" />
                ) : (
                  <p
                    className={`text-lg md:text-xl font-semibold ${stat.color}`}
                  >
                    {stat.isCount ? stat.value : formatCurrency(stat.value)}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Add Money Section */}
      <motion.div variants={itemVariants}>
        <Tabs defaultValue="add-money" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 rounded-xl h-11">
            <TabsTrigger value="add-money" className="rounded-lg">
              Add Money
            </TabsTrigger>
            <TabsTrigger value="withdraw" className="rounded-lg">
              Withdraw
            </TabsTrigger>
          </TabsList>
          <TabsContent value="add-money" className="mt-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Add Money to Wallet</CardTitle>
              </CardHeader>
              <CardContent>
                <AddMoneyForm />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="withdraw" className="mt-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>Withdraw to Bank</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
                    <TrendingDown className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold">Coming Soon</h3>
                  <p className="text-muted-foreground mt-2">
                    Bank withdrawal feature will be available soon.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  );
}
