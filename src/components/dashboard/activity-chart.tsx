import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useTransactions } from "@/hooks/use-transactions";
import { useAuthStore } from "@/store/auth-store";
import { format, isAfter, startOfDay, subDays } from "date-fns";
import { Minus, TrendingUp } from "lucide-react";
import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function ActivityChart() {
  const { user } = useAuthStore();
  const { transactions, isLoading } = useTransactions();

  const { chartData, trend } = useMemo(() => {
    const today = startOfDay(new Date());
    const days = 7;

    const dayMap = new Map<string, { sent: number; received: number }>();
    for (let i = days - 1; i >= 0; i--) {
      const day = subDays(today, i);
      const key = format(day, "EEE");
      dayMap.set(key, { sent: 0, received: 0 });
    }

    const sevenDaysAgo = subDays(today, days);
    const successfulTx = transactions.filter(
      (t) => t.status === "SUCCESS" && isAfter(new Date(t.date), sevenDaysAgo),
    );

    successfulTx.forEach((tx) => {
      const dayKey = format(new Date(tx.date), "EEE");
      const entry = dayMap.get(dayKey);
      if (entry) {
        if (tx.senderUpi === user?.upiId) {
          entry.sent += tx.amount;
        } else {
          entry.received += tx.amount;
        }
      }
    });

    const data = Array.from(dayMap.entries()).map(([name, values]) => ({
      name,
      sent: values.sent,
      received: values.received,
      total: values.sent + values.received,
    }));

    const thisWeekTotal = data.reduce((sum, d) => sum + d.total, 0);
    const trendDir = thisWeekTotal > 0 ? "up" : "flat";

    return { chartData: data, trend: trendDir };
  }, [transactions, user?.upiId]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border bg-card/95 backdrop-blur-sm p-3 shadow-xl">
          <p className="text-xs font-semibold text-foreground mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-xs">
              <div
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-muted-foreground capitalize">
                {entry.dataKey}:
              </span>
              <span className="font-medium">
                ₹{entry.value.toLocaleString("en-IN")}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="h-full overflow-hidden border-0 shadow-md bg-card/80 backdrop-blur-sm">
      <CardHeader className="pb-2 md:pb-3 px-4 md:px-6">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base md:text-lg">
              Weekly Activity
            </CardTitle>
            <CardDescription className="text-xs mt-1">
              Transaction activity over the last 7 days
            </CardDescription>
          </div>
          <Badge
            variant="outline"
            className={
              trend === "up"
                ? "border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400"
                : "border-muted-foreground/30 bg-muted text-muted-foreground"
            }
          >
            {trend === "up" ? (
              <TrendingUp className="h-3 w-3 mr-1" />
            ) : (
              <Minus className="h-3 w-3 mr-1" />
            )}
            {trend === "up" ? "Active" : "No activity"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="px-2 md:px-6 pb-4">
        {isLoading ? (
          <div className="h-[200px] md:h-[220px] flex items-center justify-center">
            <Skeleton className="h-full w-full rounded-lg" />
          </div>
        ) : (
          <div className="h-[200px] md:h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="colorReceived"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-muted/50"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  className="text-xs fill-muted-foreground"
                  dy={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  className="text-[10px] fill-muted-foreground"
                  tickFormatter={(value) =>
                    value > 0 ? `₹${(value / 1000).toFixed(0)}k` : "₹0"
                  }
                  width={45}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="received"
                  stroke="#22c55e"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorReceived)"
                  dot={false}
                  activeDot={{
                    r: 5,
                    fill: "#22c55e",
                    stroke: "#fff",
                    strokeWidth: 2,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="sent"
                  stroke="#ef4444"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorSent)"
                  dot={false}
                  activeDot={{
                    r: 5,
                    fill: "#ef4444",
                    stroke: "#fff",
                    strokeWidth: 2,
                  }}
                  strokeDasharray="5 5"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
        <div className="flex items-center justify-center gap-5 mt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
            <span>Received</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-red-500 opacity-70" />
            <span>Sent</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
