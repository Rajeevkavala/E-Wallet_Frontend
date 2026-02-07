import { Outlet } from 'react-router-dom'
import { Sidebar } from './sidebar'
import { Navbar } from './navbar'
import { MobileHeader } from './mobile-header'
import { BottomNav } from './bottom-nav'
import { useAppStore } from '@/store/app-store'
import { cn } from '@/lib/utils'
import { useEffect } from 'react'
import { useMediaQuery } from '@/hooks/use-media-query'

export function DashboardLayout() {
  const { sidebarOpen, setSidebarOpen } = useAppStore()
  const isDesktop = useMediaQuery('(min-width: 768px)')

  // Auto-close sidebar on mobile route change could be added here if needed,
  // but for now generic handling.
  
  // Sync state with media query
  useEffect(() => {
    if (isDesktop) {
      setSidebarOpen(true)
    } else {
      setSidebarOpen(false)
    }
  }, [isDesktop, setSidebarOpen])

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <Sidebar />
      
      <div 
        className={cn(
          "flex-1 flex flex-col transition-all duration-200 ease-in-out",
          sidebarOpen ? "md:ml-64" : "ml-0"
        )}
      >
        {/* Desktop Navbar */}
        <Navbar />
        
        {/* Mobile Header */}
        <MobileHeader />
        
        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
          <Outlet />
        </main>
        
        {/* Mobile Bottom Navigation */}
        <BottomNav />
      </div>
    </div>
  )
}
