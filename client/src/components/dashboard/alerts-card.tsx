import { AlertTriangle, Clock, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Alert {
  id: number;
  type: string;
  severity: string;
  title: string;
  description: string;
  project?: any;
}

interface AlertsCardProps {
  alerts: Alert[];
}

const getAlertIcon = (type: string) => {
  switch (type) {
    case 'budget':
      return AlertTriangle;
    case 'timeline':
      return Clock;
    case 'resource':
      return Users;
    default:
      return AlertTriangle;
  }
};

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'high':
      return 'bg-red-50 border-red-500 text-red-800';
    case 'medium':
      return 'bg-yellow-50 border-yellow-500 text-yellow-800';
    case 'low':
      return 'bg-orange-50 border-orange-500 text-orange-800';
    default:
      return 'bg-gray-50 border-gray-500 text-gray-800';
  }
};

const getSeverityIconColor = (severity: string) => {
  switch (severity) {
    case 'high':
      return 'text-red-500';
    case 'medium':
      return 'text-yellow-500';
    case 'low':
      return 'text-orange-500';
    default:
      return 'text-gray-500';
  }
};

export default function AlertsCard({ alerts }: AlertsCardProps) {
  const highPriorityCount = alerts.filter(alert => alert.severity === 'high').length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Critical Alerts</CardTitle>
          <Badge className="bg-red-100 text-red-800">
            {highPriorityCount} High Priority
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {alerts.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">No critical alerts at this time</p>
          ) : (
            alerts.map((alert) => {
              const Icon = getAlertIcon(alert.type);
              return (
                <div
                  key={alert.id}
                  className={`flex items-start p-3 rounded-lg border-l-4 ${getSeverityColor(alert.severity)}`}
                >
                  <div className="flex-shrink-0">
                    <Icon className={`h-4 w-4 mt-0.5 ${getSeverityIconColor(alert.severity)}`} />
                  </div>
                  <div className="ml-3 flex-1">
                    <p className="text-sm font-medium">{alert.title}</p>
                    <p className="text-xs mt-1 opacity-80">{alert.description}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs font-medium">
                    Review
                  </Button>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}
