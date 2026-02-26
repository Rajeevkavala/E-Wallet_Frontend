import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn, generateAvatarFallback } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import { useAuthStore } from "@/store/auth-store";
import { motion } from "framer-motion";
import {
  History,
  LayoutDashboard,
  LogOut,
  QrCode,
  Send,
  User,
  Wallet,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/wallet", icon: Wallet, label: "Wallet" },
  { href: "/transactions/send", icon: Send, label: "Send Money" },
  { href: "/scan", icon: QrCode, label: "Scan & Pay" },
  { href: "/transactions/history", icon: History, label: "Transactions" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function Sidebar() {
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const sidebarOpen = useAppStore((state) => state.sidebarOpen);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen w-64 transform border-r bg-card/95 backdrop-blur-xl transition-transform duration-300 ease-in-out md:translate-x-0 hidden md:block",
        !sidebarOpen && "-translate-x-full md:-translate-x-full",
      )}
    >
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b px-5">
          <Link
            to="/dashboard"
            className="flex items-center gap-2.5 font-bold text-xl group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-md shadow-green-500/20 transition-transform group-hover:scale-105">
              <Wallet className="h-5 w-5" />
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 font-extrabold tracking-tight">
              E-Wallet
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-3 mt-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebarActive"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 shadow-md shadow-green-500/20"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon
                  className={cn(
                    "h-4.5 w-4.5 relative z-10",
                    isActive && "text-white",
                  )}
                />
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <Separator />

        {/* User section */}
        <div className="p-3">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-muted/50 mb-3">
            <Avatar className="h-9 w-9 border-2 border-primary/20">
              <AvatarFallback className="text-xs bg-primary/10 text-primary font-bold">
                {user?.name ? generateAvatarFallback(user.name) : "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{user?.name}</p>
              <p className="text-[10px] text-muted-foreground truncate">
                {user?.upiId}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl"
            onClick={logout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </aside>
  );
}
