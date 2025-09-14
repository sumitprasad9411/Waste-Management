import { Bell, Search, User } from "lucide-react";
import { Outlet, useLocation } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Layout() {
  const location = useLocation();
  const getPageTitle = () => {
    switch (location.pathname) {
      case "/": return "Dashboard";
      case "/map": return "Map View";
      case "/reports": return "Waste Reports";
      case "/analytics": return "Analytics Dashboard";
      case "/users": return "User Management";
      default: return "ULB Dashboard";
    }
  };

  const getPageSubtitle = () => {
    switch (location.pathname) {
      case "/": return "Monitor, manage, and optimize waste collection across your urban area";
      case "/map": return "Interactive map showing waste reports across the city";
      case "/reports": return "Manage and track all waste management reports";
      case "/analytics": return "Insights and trends for waste management performance";
      case "/users": return "Manage users and their roles across the platform";
      default: return "Waste Management";
    }
  };

  return (
    <SidebarProvider defaultOpen>
      <div className="min-h-screen flex w-full bg-gray-50">
        <AppSidebar />
        
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Top Header */}
          <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="lg:hidden" />
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search reports, users..."
                  className="pl-10 w-80"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                >
                  3
                </Badge>
              </Button>
              
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    AU
                  </AvatarFallback>
                </Avatar>
                <div className="hidden sm:block text-sm">
                  <div className="font-medium text-gray-900">Admin User</div>
                  <div className="text-gray-500">admin@ulb.gov</div>
                </div>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <div className="flex-1 overflow-auto">
            <div className="p-6">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {getPageTitle()}
                </h1>
                <p className="text-gray-600">
                  {getPageSubtitle()}
                </p>
              </div>
              
              <div className="animate-fade-in">
                <Outlet />
              </div>
            </div>
          </div>

          {/* System Status Footer */}
          <footer className="bg-white border-t border-gray-200 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              System Status: All systems operational
            </div>
            <div className="text-sm text-gray-500">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </footer>
        </main>
      </div>
    </SidebarProvider>
  );
}