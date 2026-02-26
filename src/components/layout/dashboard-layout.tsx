import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { BottomNav } from "./bottom-nav";
import { MobileHeader } from "./mobile-header";
import { Navbar } from "./navbar";
import { Sidebar } from "./sidebar";

export function DashboardLayout() {
  const { sidebarOpen, setSidebarOpen } = useAppStore();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const location = useLocation();

  useEffect(() => {
    if (isDesktop) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, [isDesktop, setSidebarOpen]);

  return (
    <div className="flex h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Desktop Sidebar */}
      <Sidebar />

      <div
        className={cn(
          "flex-1 flex flex-col transition-all duration-300 ease-in-out",
          sidebarOpen ? "md:ml-64" : "ml-0",
        )}
      >
        {/* Desktop Navbar */}
        <Navbar />

        {/* Mobile Header */}
        <MobileHeader />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 pb-20 md:pb-6">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </main>

        {/* Mobile Bottom Navigation */}
        <BottomNav />
      </div>
    </div>
  );
}
