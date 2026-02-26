import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { History, Plus, QrCode, Send } from "lucide-react";
import { Link } from "react-router-dom";

const actions = [
  {
    title: "Send Money",
    description: "Transfer instantly",
    icon: Send,
    href: "/transactions/send",
    color: "from-blue-500/20 to-blue-600/10 text-blue-600 dark:text-blue-400",
    iconBg: "bg-blue-500",
  },
  {
    title: "Scan & Pay",
    description: "QR payment",
    icon: QrCode,
    href: "/scan",
    color:
      "from-orange-500/20 to-orange-600/10 text-orange-600 dark:text-orange-400",
    iconBg: "bg-orange-500",
  },
  {
    title: "Add Money",
    description: "Top up wallet",
    icon: Plus,
    href: "/wallet",
    color:
      "from-green-500/20 to-green-600/10 text-green-600 dark:text-green-400",
    iconBg: "bg-green-500",
  },
  {
    title: "History",
    description: "View transactions",
    icon: History,
    href: "/transactions/history",
    color:
      "from-purple-500/20 to-purple-600/10 text-purple-600 dark:text-purple-400",
    iconBg: "bg-purple-500",
  },
];

export function QuickActions() {
  return (
    <Card className="h-full border-0 shadow-md bg-card/80 backdrop-blur-sm">
      <CardHeader className="pb-2 md:pb-3 px-4 md:px-6">
        <CardTitle className="text-base md:text-lg">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="px-4 md:px-6 pb-4">
        <div className="grid grid-cols-4 md:grid-cols-2 gap-2 md:gap-3">
          {actions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to={action.href}
                className={cn(
                  "flex flex-col items-center justify-center rounded-xl md:rounded-2xl p-3 md:p-5 transition-all bg-gradient-to-br border border-white/10 dark:border-white/5 group relative overflow-hidden",
                  action.color,
                )}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-xl text-white shadow-lg mb-1.5 md:mb-2",
                    action.iconBg,
                  )}
                >
                  <action.icon className="h-5 w-5 md:h-6 md:w-6" />
                </div>
                <span className="text-[10px] md:text-xs font-semibold text-center leading-tight">
                  {action.title}
                </span>
                <span className="hidden md:block text-[10px] text-muted-foreground mt-0.5">
                  {action.description}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
