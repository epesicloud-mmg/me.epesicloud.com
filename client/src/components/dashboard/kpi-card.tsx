import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import * as LucideIcons from "lucide-react";

interface KPI {
  id: number;
  name: string;
  value: string;
  previousValue?: string;
  change?: string;
  changeType: string;
  icon: string;
  color: string;
}

interface KpiCardProps {
  kpi: KPI;
}

const getColorClasses = (color: string) => {
  switch (color) {
    case 'blue':
      return 'bg-blue-100 text-blue-600';
    case 'green':
      return 'bg-green-100 text-green-600';
    case 'yellow':
      return 'bg-yellow-100 text-yellow-600';
    case 'purple':
      return 'bg-purple-100 text-purple-600';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

const getChangeColor = (changeType: string) => {
  switch (changeType) {
    case 'positive':
      return 'text-green-600';
    case 'negative':
      return 'text-red-600';
    default:
      return 'text-yellow-600';
  }
};

const getChangeIcon = (changeType: string) => {
  switch (changeType) {
    case 'positive':
      return TrendingUp;
    case 'negative':
      return TrendingDown;
    default:
      return Minus;
  }
};

export default function KpiCard({ kpi }: KpiCardProps) {
  // Get the icon component dynamically
  const IconComponent = (LucideIcons as any)[kpi.icon.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join('')] || LucideIcons.BarChart3;

  const ChangeIcon = getChangeIcon(kpi.changeType);

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">{kpi.name}</p>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
          </div>
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getColorClasses(kpi.color)}`}>
            <IconComponent className="h-6 w-6" />
          </div>
        </div>
        {kpi.change && (
          <div className="mt-4 flex items-center">
            <ChangeIcon className={`h-4 w-4 mr-1 ${getChangeColor(kpi.changeType)}`} />
            <span className={`text-sm font-medium ${getChangeColor(kpi.changeType)}`}>
              {kpi.change}
            </span>
            <span className="text-gray-500 text-sm ml-2">from last month</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
