import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { generateAvatarFallback } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { ChevronDown, LogOut, User, Wallet } from "lucide-react";
import { Link } from "react-router-dom";

export function MobileHeader() {
  const { user, logout } = useAuthStore();

  return (
    <header className="sticky top-0 z-30 flex h-14 w-full items-center border-b bg-background/80 px-4 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 md:hidden">
      <div className="flex items-center gap-2.5 flex-1">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-md shadow-green-500/20">
          <Wallet className="h-4.5 w-4.5" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-tight">E-Wallet</h1>
          <p className="text-[10px] text-muted-foreground font-medium">
            Hi, {user?.name?.split(" ")[0] || "User"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-9 rounded-full p-0 px-1 gap-1">
              <Avatar className="h-8 w-8 border-2 border-primary/20">
                <AvatarFallback className="text-xs bg-primary/10 text-primary font-bold">
                  {user?.name ? generateAvatarFallback(user.name) : "U"}
                </AvatarFallback>
              </Avatar>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52 rounded-xl">
            <DropdownMenuLabel>
              <div className="flex items-center gap-3 py-1">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary font-bold">
                    {user?.name ? generateAvatarFallback(user.name) : "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <p className="text-sm font-semibold leading-none">
                    {user?.name}
                  </p>
                  <p className="text-xs leading-none text-muted-foreground mt-1">
                    {user?.upiId}
                  </p>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/profile" className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={logout}
              className="text-destructive focus:text-destructive"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
