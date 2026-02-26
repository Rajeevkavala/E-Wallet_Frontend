import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { truncateUpiId } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { motion } from "framer-motion";
import {
  CreditCard,
  LogOut,
  Phone,
  Shield,
  User as UserIcon,
} from "lucide-react";

export function ProfileInfo() {
  const { user, logout } = useAuthStore();

  if (!user) return null;

  const infoItems = [
    { icon: UserIcon, label: "Full Name", value: user.name },
    { icon: Phone, label: "Phone", value: user.phoneNumber },
    {
      icon: CreditCard,
      label: "UPI ID",
      value: truncateUpiId(user.upiId, 15),
      fullValue: user.upiId,
    },
    { icon: Shield, label: "Account ID", value: `#${user.id}` },
  ];

  return (
    <Card className="border-0 shadow-md bg-card/80 backdrop-blur-sm overflow-hidden">
      {/* Gradient header */}
      <div className="h-24 bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 relative">
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
          <Avatar className="h-20 w-20 border-4 border-card shadow-xl">
            <AvatarFallback className="text-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-white font-bold">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2)}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      <CardContent className="pt-14 pb-6 px-4 md:px-6">
        {/* Name and badge */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-sm text-muted-foreground mt-0.5">{user.upiId}</p>
          <Badge
            variant="outline"
            className="mt-2 border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400"
          >
            Verified Account
          </Badge>
        </div>

        <Separator className="mb-4" />

        {/* Info Items */}
        <div className="space-y-2.5">
          {infoItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between rounded-xl bg-muted/50 p-3.5 gap-2 hover:bg-muted/80 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 shrink-0">
                  <item.icon className="h-4.5 w-4.5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">
                    {item.label}
                  </p>
                  <p
                    className="text-sm font-semibold truncate"
                    title={"fullValue" in item ? item.fullValue : item.value}
                  >
                    {item.value}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <Separator className="my-4" />

        {/* Logout Button */}
        <Button
          variant="destructive"
          className="w-full h-11 rounded-xl"
          onClick={logout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </CardContent>
    </Card>
  );
}
