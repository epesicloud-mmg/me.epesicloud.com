import { CheckCircle, Bot, FileText, Users, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";

interface Activity {
  id: number;
  type: string;
  title: string;
  description?: string;
  createdAt: string;
  project?: any;
}

interface ProjectActivityProps {
  activities: Activity[];
}

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'milestone':
      return CheckCircle;
    case 'ai_insight':
      return Bot;
    case 'report':
      return FileText;
    case 'team':
      return Users;
    case 'risk':
      return AlertTriangle;
    default:
      return CheckCircle;
  }
};

const getActivityColor = (type: string) => {
  switch (type) {
    case 'milestone':
      return 'bg-green-100 text-green-600';
    case 'ai_insight':
      return 'bg-blue-100 text-blue-600';
    case 'report':
      return 'bg-yellow-100 text-yellow-600';
    case 'team':
      return 'bg-purple-100 text-purple-600';
    case 'risk':
      return 'bg-red-100 text-red-600';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

export default function ProjectActivity({ activities }: ProjectActivityProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          <Button variant="ghost" size="sm" className="text-sm text-blue-600 hover:text-blue-700">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">No recent activities</p>
          ) : (
            activities.map((activity) => {
              const Icon = getActivityIcon(activity.type);
              const colorClass = getActivityColor(activity.type);

              return (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                      {activity.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}
