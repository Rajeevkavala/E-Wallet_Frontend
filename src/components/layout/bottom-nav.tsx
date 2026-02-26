import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { History, LayoutDashboard, QrCode, User, Wallet } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Home" },
  { href: "/wallet", icon: Wallet, label: "Wallet" },
  { href: "/scan", icon: QrCode, label: "Scan", highlight: true },
  { href: "/transactions/history", icon: History, label: "History" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-around h-16 px-2 safe-area-inset-bottom">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              to={item.href}
              className="relative flex flex-col items-center justify-center flex-1 h-full"
            >
              {item.highlight ? (
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className="flex flex-col items-center justify-center"
                >
                  <div className="absolute -top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/30 rotate-0 transition-transform active:rotate-6">
                    <Icon className="h-5.5 w-5.5 text-white" />
                  </div>
                  <span className="text-[10px] font-semibold mt-7 text-primary">
                    {item.label}
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={cn(
                    "flex flex-col items-center justify-center gap-0.5 transition-all duration-200",
                    isActive ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-xl transition-all duration-200",
                      isActive && "bg-primary/10",
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-5 w-5 transition-all",
                        isActive && "h-[22px] w-[22px]",
                      )}
                    />
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-medium transition-all",
                      isActive && "font-semibold",
                    )}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeBottomTab"
                      className="absolute bottom-1 h-1 w-6 bg-primary rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  )}
                </motion.div>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
