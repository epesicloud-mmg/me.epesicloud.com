import { Bot, Home, Folder, BarChart3, Lightbulb, FileText, Settings, LogOut } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link, useLocation } from "wouter";

export default function Sidebar() {
  const [location] = useLocation();
  
  const navigationItems = [
    { icon: Home, label: "Dashboard", path: "/dashboard", badge: null },
    { icon: Folder, label: "Projects", path: "/projects", badge: "12" },
    { icon: Bot, label: "AI Monitoring", path: "/ai-monitoring", badge: null },
    { icon: BarChart3, label: "Analytics", path: "/analytics", badge: null },
    { icon: Lightbulb, label: "AI Insights", path: "/ai-insights", badge: "•" },
    { icon: FileText, label: "Reports", path: "/reports", badge: null },
    { icon: Settings, label: "Administration", path: "/administration", badge: null },
  ];

  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200 flex flex-col">
      {/* PwC Logo Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-pwc-orange rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">PwC M&E</h1>
            <p className="text-xs text-gray-500">AI-First Platform</p>
          </div>
        </div>
      </div>

      {/* AI Command Bar */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <Input
            type="text"
            placeholder="Ask AI anything..."
            className="pl-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <Bot className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item, index) => {
          const isActive = location === item.path || (location === "/" && item.path === "/dashboard");
          return (
            <Link key={index} href={item.path}>
              <Button
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-start ${
                  isActive ? "bg-pwc-blue text-white" : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                <span className="font-medium">{item.label}</span>
                {item.badge && (
                  <div className="ml-auto">
                    {item.badge === "•" ? (
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    ) : (
                      <Badge className="bg-pwc-orange text-white text-xs px-2 py-1">
                        {item.badge}
                      </Badge>
                    )}
                  </div>
                )}
              </Button>
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-gray-300 text-gray-600">JS</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">John Smith</p>
            <p className="text-xs text-gray-500">Senior Manager</p>
          </div>
          <Button variant="ghost" size="sm">
            <LogOut className="h-4 w-4 text-gray-400" />
          </Button>
        </div>
      </div>
    </div>
  );
}
