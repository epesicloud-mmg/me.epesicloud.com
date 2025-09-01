import { Bell, Plus, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Executive Intelligence Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Real-time AI insights across your portfolio</p>
        </div>
        <div className="flex items-center space-x-4">
          {/* Client Switcher */}
          <Select defaultValue="global-finance">
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select client" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="global-finance">Global Finance Corp</SelectItem>
              <SelectItem value="techstart">TechStart Solutions</SelectItem>
              <SelectItem value="healthcare">Healthcare Innovations</SelectItem>
            </SelectContent>
          </Select>
          
          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-4 w-4" />
            <Badge className="absolute -top-1 -right-1 w-3 h-3 p-0 bg-red-500 text-[10px] flex items-center justify-center">
              3
            </Badge>
          </Button>

          {/* Quick Actions */}
          <Button className="bg-pwc-orange hover:bg-orange-600 text-white">
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>
    </header>
  );
}
