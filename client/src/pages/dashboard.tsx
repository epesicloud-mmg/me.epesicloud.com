import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "@/lib/api";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import HealthScoreCard from "@/components/dashboard/health-score-card";
import AlertsCard from "@/components/dashboard/alerts-card";
import KpiCard from "@/components/dashboard/kpi-card";
import AiInsightsPanel from "@/components/dashboard/ai-insights-panel";
import PerformanceChart from "@/components/dashboard/performance-chart";
import ProjectActivity from "@/components/dashboard/project-activity";
import QuickActions from "@/components/dashboard/quick-actions";

export default function Dashboard() {
  const { data: overview, isLoading } = useQuery({
    queryKey: ["/api/dashboard/overview"],
    queryFn: () => dashboardApi.getOverview(),
  });

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-lg">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-6">
          {/* Portfolio Health and Critical Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-1">
              <HealthScoreCard 
                score={overview?.portfolioHealth.score || 0}
                totalProjects={overview?.portfolioHealth.totalProjects || 0}
                healthyProjects={overview?.portfolioHealth.healthyProjects || 0}
              />
            </div>
            <div className="lg:col-span-2">
              <AlertsCard alerts={overview?.criticalAlerts || []} />
            </div>
          </div>

          {/* KPI Overview Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {overview?.kpis?.map((kpi) => (
              <KpiCard key={kpi.id} kpi={kpi} />
            ))}
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-1">
              <AiInsightsPanel insights={overview?.aiInsights || []} />
            </div>
            
            <div className="lg:col-span-1 xl:col-span-1">
              <PerformanceChart />
            </div>
            
            <div className="lg:col-span-2 xl:col-span-1">
              <ProjectActivity activities={overview?.recentActivities || []} />
            </div>
            
            <div className="lg:col-span-2 xl:col-span-3">
              <QuickActions />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
