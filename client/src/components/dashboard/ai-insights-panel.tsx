import { Lightbulb, Trophy, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AiInsight {
  id: number;
  type: string;
  title: string;
  description: string;
  priority: string;
  actionRequired: boolean;
}

interface AiInsightsPanelProps {
  insights: AiInsight[];
}

const getInsightIcon = (type: string) => {
  switch (type) {
    case 'optimization':
      return Lightbulb;
    case 'success_pattern':
      return Trophy;
    case 'risk_prediction':
      return AlertCircle;
    default:
      return Lightbulb;
  }
};

const getInsightGradient = (type: string) => {
  switch (type) {
    case 'optimization':
      return 'from-blue-500 to-blue-400';
    case 'success_pattern':
      return 'from-green-500 to-green-400';
    case 'risk_prediction':
      return 'from-orange-500 to-red-400';
    default:
      return 'from-gray-500 to-gray-400';
  }
};

const getActionText = (type: string) => {
  switch (type) {
    case 'optimization':
      return 'View Details';
    case 'success_pattern':
      return 'Apply Pattern';
    case 'risk_prediction':
      return 'Create Action Plan';
    default:
      return 'View Details';
  }
};

export default function AiInsightsPanel({ insights }: AiInsightsPanelProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">AI Insights</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-500">Live</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {insights.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">No AI insights available</p>
          ) : (
            insights.map((insight) => {
              const Icon = getInsightIcon(insight.type);
              const gradient = getInsightGradient(insight.type);
              const actionText = getActionText(insight.type);

              return (
                <div
                  key={insight.id}
                  className={`p-4 bg-gradient-to-r ${gradient} rounded-lg text-white`}
                >
                  <div className="flex items-start space-x-3">
                    <Icon className="h-5 w-5 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="font-medium mb-2">{insight.title}</h4>
                      <p className="text-sm opacity-90">{insight.description}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-3 text-xs bg-white bg-opacity-20 px-3 py-1 rounded-full hover:bg-opacity-30 text-white"
                      >
                        {actionText}
                      </Button>
                    </div>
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
