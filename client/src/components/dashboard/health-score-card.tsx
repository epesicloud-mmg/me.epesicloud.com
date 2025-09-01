import { Bot } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface HealthScoreCardProps {
  score: number;
  totalProjects: number;
  healthyProjects: number;
}

export default function HealthScoreCard({ score, totalProjects, healthyProjects }: HealthScoreCardProps) {
  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  const getScoreColor = (score: number) => {
    if (score >= 80) return "#28a745";
    if (score >= 60) return "#ffc107";
    return "#dc3545";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Healthy";
    if (score >= 60) return "Moderate";
    return "At Risk";
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Portfolio Health Score</CardTitle>
          <div className="flex items-center space-x-2">
            <Bot className="h-4 w-4 text-orange-500" />
            <span className="text-xs text-gray-500">AI Powered</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-center">
          <div className="relative w-32 h-32 mx-auto mb-4">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="12"
              />
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke={getScoreColor(score)}
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-in-out"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-3xl font-bold" style={{ color: getScoreColor(score) }}>
                  {score}
                </div>
                <div className="text-sm text-gray-500">{getScoreLabel(score)}</div>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-600">
            {healthyProjects} of {totalProjects} projects performing above baseline
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
