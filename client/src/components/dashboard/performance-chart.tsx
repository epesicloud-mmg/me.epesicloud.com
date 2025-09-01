import { useQuery } from "@tanstack/react-query";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { dashboardApi } from "@/lib/api";

export default function PerformanceChart() {
  const { data: performanceData, isLoading } = useQuery({
    queryKey: ["/api/performance-data"],
    queryFn: () => dashboardApi.getPerformanceData(),
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Performance Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center">
            <div className="text-sm text-gray-500">Loading chart...</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Transform data for recharts
  const chartData = performanceData?.labels?.map((label, index) => ({
    month: label,
    portfolio: performanceData.datasets[0]?.data[index] || 0,
    benchmark: performanceData.datasets[1]?.data[index] || 0,
  })) || [];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Performance Trends</CardTitle>
          <Select defaultValue="6months">
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="6months">Last 6 months</SelectItem>
              <SelectItem value="12months">Last 12 months</SelectItem>
              <SelectItem value="ytd">Year to date</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[65, 95]} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="portfolio"
                stroke="#FF6900"
                strokeWidth={3}
                name="Portfolio Performance"
                dot={{ fill: '#FF6900', strokeWidth: 2, r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="benchmark"
                stroke="#004C97"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Industry Benchmark"
                dot={{ fill: '#004C97', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
