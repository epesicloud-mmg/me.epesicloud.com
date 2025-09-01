import { Plus, FileText, Upload, Brain } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function QuickActions() {
  const actions = [
    {
      icon: Plus,
      title: "Create Project",
      description: "Start new M&E project",
      color: "bg-blue-500",
      hoverColor: "hover:border-blue-500 hover:bg-blue-50",
    },
    {
      icon: FileText,
      title: "Generate Report",
      description: "AI-powered reports",
      color: "bg-green-500",
      hoverColor: "hover:border-green-500 hover:bg-green-50",
    },
    {
      icon: Upload,
      title: "Import Data",
      description: "Bulk data upload",
      color: "bg-yellow-500",
      hoverColor: "hover:border-yellow-500 hover:bg-yellow-50",
    },
    {
      icon: Brain,
      title: "AI Analysis",
      description: "Deep insights",
      color: "bg-purple-500",
      hoverColor: "hover:border-purple-500 hover:bg-purple-50",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className={`p-4 h-auto border-2 border-dashed border-gray-200 ${action.hoverColor} transition-colors text-center flex flex-col items-center space-y-3`}
            >
              <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center`}>
                <action.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-gray-900">{action.title}</p>
                <p className="text-xs text-gray-500 mt-1">{action.description}</p>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
