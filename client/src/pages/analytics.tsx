import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { dashboardApi, projectsApi } from "@/lib/api";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { TrendingUp, BarChart3, AlertTriangle, Users, Calendar, DollarSign, Target, Download } from "lucide-react";

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("6months");
  const [selectedMetric, setSelectedMetric] = useState("performance");

  const { data: performanceData } = useQuery({
    queryKey: ["/api/performance-data"],
    queryFn: () => dashboardApi.getPerformanceData(),
  });

  const { data: projects } = useQuery({
    queryKey: ["/api/projects"],
    queryFn: () => projectsApi.getAll(),
  });

  // Sample analytics data - in a real app this would come from the API
  const portfolioMetrics = [
    { name: "Q1", budget: 2400000, actual: 2200000, forecast: 2350000 },
    { name: "Q2", budget: 2600000, actual: 2450000, forecast: 2500000 },
    { name: "Q3", budget: 2800000, actual: 2650000, forecast: 2700000 },
    { name: "Q4", budget: 3000000, actual: 2850000, forecast: 2900000 },
  ];

  const clientDistribution = [
    { name: "Financial Services", value: 35, color: "#FF6900" },
    { name: "Healthcare", value: 28, color: "#004C97" },
    { name: "Technology", value: 22, color: "#00A9CE" },
    { name: "Manufacturing", value: 15, color: "#8CC8FF" },
  ];

  const riskAnalysis = [
    { risk: "Budget", current: 65, industry: 70, optimal: 80 },
    { risk: "Timeline", current: 75, industry: 72, optimal: 85 },
    { risk: "Quality", current: 88, industry: 75, optimal: 90 },
    { risk: "Resources", current: 70, industry: 68, optimal: 82 },
    { risk: "Stakeholder", current: 82, industry: 78, optimal: 88 },
  ];

  const successFactors = [
    { factor: "Early Planning", correlation: 0.85, projects: 12 },
    { factor: "Stakeholder Engagement", correlation: 0.78, projects: 15 },
    { factor: "Resource Allocation", correlation: 0.72, projects: 18 },
    { factor: "Technology Adoption", correlation: 0.68, projects: 10 },
    { factor: "Change Management", correlation: 0.64, projects: 14 },
  ];

  const benchmarkData = [
    { month: "Jan", portfolio: 75, industry: 70, topQuartile: 85 },
    { month: "Feb", portfolio: 79, industry: 72, topQuartile: 87 },
    { month: "Mar", portfolio: 82, industry: 74, topQuartile: 88 },
    { month: "Apr", portfolio: 81, industry: 76, topQuartile: 89 },
    { month: "May", portfolio: 85, industry: 78, topQuartile: 90 },
    { month: "Jun", portfolio: 87, industry: 80, topQuartile: 91 },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">Analytics</h1>
                <p className="text-sm text-gray-500 mt-1">Performance insights with predictive capabilities</p>
              </div>
              <div className="flex items-center space-x-4">
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3months">Last 3 months</SelectItem>
                    <SelectItem value="6months">Last 6 months</SelectItem>
                    <SelectItem value="12months">Last 12 months</SelectItem>
                    <SelectItem value="ytd">Year to date</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </div>

          <Tabs defaultValue="performance" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="performance">Performance Analytics</TabsTrigger>
              <TabsTrigger value="comparative">Comparative Analysis</TabsTrigger>
              <TabsTrigger value="predictive">Success Predictors</TabsTrigger>
              <TabsTrigger value="risk">Risk Intelligence</TabsTrigger>
            </TabsList>

            <TabsContent value="performance" className="space-y-6">
              {/* KPI Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Target className="h-8 w-8 text-green-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Success Rate</p>
                        <p className="text-2xl font-bold text-gray-900">87%</p>
                        <p className="text-xs text-green-600">+5% from last quarter</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <DollarSign className="h-8 w-8 text-blue-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">ROI Average</p>
                        <p className="text-2xl font-bold text-gray-900">234%</p>
                        <p className="text-xs text-blue-600">+12% from target</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Calendar className="h-8 w-8 text-orange-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Avg Duration</p>
                        <p className="text-2xl font-bold text-gray-900">8.3mo</p>
                        <p className="text-xs text-orange-600">-0.7mo improved</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Users className="h-8 w-8 text-purple-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Team Efficiency</p>
                        <p className="text-2xl font-bold text-gray-900">92%</p>
                        <p className="text-xs text-purple-600">+8% from baseline</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Portfolio Performance Chart */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Portfolio Performance vs Budget</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={portfolioMetrics}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip formatter={(value) => [`$${(value as number).toLocaleString()}`, ""]} />
                          <Legend />
                          <Bar dataKey="budget" fill="#004C97" name="Budget" />
                          <Bar dataKey="actual" fill="#FF6900" name="Actual" />
                          <Bar dataKey="forecast" fill="#00A9CE" name="Forecast" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Client Portfolio Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={clientDistribution}
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            dataKey="value"
                            label={({ name, value }) => `${name}: ${value}%`}
                          >
                            {clientDistribution.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="comparative" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Cross-Project & Cross-Client Benchmarking</CardTitle>
                  <p className="text-sm text-gray-500">Compare performance against industry standards and top quartile</p>
                </CardHeader>
                <CardContent>
                  <div className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={benchmarkData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis domain={[60, 95]} />
                        <Tooltip />
                        <Legend />
                        <Line 
                          type="monotone" 
                          dataKey="portfolio" 
                          stroke="#FF6900" 
                          strokeWidth={3}
                          name="Portfolio Performance"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="industry" 
                          stroke="#004C97" 
                          strokeDasharray="5 5"
                          name="Industry Average"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="topQuartile" 
                          stroke="#00A9CE" 
                          strokeDasharray="2 2"
                          name="Top Quartile"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance by Industry</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {clientDistribution.map((industry, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm font-medium">{industry.name}</span>
                          <div className="flex items-center space-x-3">
                            <div className="w-32 bg-gray-200 rounded-full h-2">
                              <div 
                                className="h-2 rounded-full"
                                style={{ 
                                  width: `${80 + (index * 5)}%`,
                                  backgroundColor: industry.color 
                                }}
                              />
                            </div>
                            <span className="text-sm text-gray-600">{80 + (index * 5)}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Top Performing Projects</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {projects?.slice(0, 5).map((project: any, index: number) => (
                        <div key={project.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <div>
                            <h4 className="font-medium text-sm">{project.name}</h4>
                            <p className="text-xs text-gray-500">{project.client?.name}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-green-600">{project.healthScore}%</p>
                            <p className="text-xs text-gray-500">#{index + 1}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="predictive" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>AI-Identified Success Factors</CardTitle>
                  <p className="text-sm text-gray-500">Patterns and factors that correlate with project success</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {successFactors.map((factor, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium">{factor.factor}</h4>
                          <p className="text-sm text-gray-500">{factor.projects} projects analyzed</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="text-sm font-medium">Correlation: {factor.correlation}</p>
                            <div className="w-24 bg-gray-200 rounded-full h-2 mt-1">
                              <div 
                                className="h-2 rounded-full bg-green-500"
                                style={{ width: `${factor.correlation * 100}%` }}
                              />
                            </div>
                          </div>
                          <Button variant="outline" size="sm">Apply</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Outcome Forecasts</CardTitle>
                    <p className="text-sm text-gray-500">Project success probability predictions</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {projects?.slice(0, 4).map((project: any) => (
                        <div key={project.id} className="flex items-center justify-between p-3 border rounded">
                          <div>
                            <h4 className="font-medium text-sm">{project.name}</h4>
                            <p className="text-xs text-gray-500">Expected completion</p>
                          </div>
                          <div className="text-right">
                            <p className={`text-lg font-bold ${project.healthScore >= 80 ? 'text-green-600' : project.healthScore >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                              {project.healthScore}%
                            </p>
                            <p className="text-xs text-gray-500">success rate</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Impact Projections</CardTitle>
                    <p className="text-sm text-gray-500">Expected vs actual outcome modeling</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                        <span className="text-sm font-medium">Budget Efficiency</span>
                        <span className="text-lg font-bold text-green-600">+12%</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                        <span className="text-sm font-medium">Timeline Accuracy</span>
                        <span className="text-lg font-bold text-blue-600">+8%</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-purple-50 rounded">
                        <span className="text-sm font-medium">Quality Score</span>
                        <span className="text-lg font-bold text-purple-600">+15%</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-orange-50 rounded">
                        <span className="text-sm font-medium">Stakeholder Satisfaction</span>
                        <span className="text-lg font-bold text-orange-600">+6%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="risk" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Risk Assessment Radar</CardTitle>
                  <p className="text-sm text-gray-500">Multi-dimensional risk analysis across all projects</p>
                </CardHeader>
                <CardContent>
                  <div className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={riskAnalysis}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="risk" />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} />
                        <Radar 
                          name="Current Performance" 
                          dataKey="current" 
                          stroke="#FF6900" 
                          fill="#FF6900" 
                          fillOpacity={0.1} 
                        />
                        <Radar 
                          name="Industry Average" 
                          dataKey="industry" 
                          stroke="#004C97" 
                          fill="#004C97" 
                          fillOpacity={0.1} 
                        />
                        <Radar 
                          name="Optimal Target" 
                          dataKey="optimal" 
                          stroke="#00A9CE" 
                          fill="#00A9CE" 
                          fillOpacity={0.1} 
                        />
                        <Legend />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Risk Heatmap</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-2">
                      {['High Impact', 'Medium Impact', 'Low Impact'].map((impact, i) => (
                        <div key={impact} className="text-center">
                          <p className="text-xs font-medium mb-2">{impact}</p>
                          {['High Prob', 'Med Prob', 'Low Prob'].map((prob, j) => {
                            const riskLevel = i + j;
                            const bgColor = riskLevel <= 1 ? 'bg-red-400' : riskLevel <= 3 ? 'bg-yellow-400' : 'bg-green-400';
                            return (
                              <div key={`${i}-${j}`} className={`h-8 ${bgColor} mb-1 rounded flex items-center justify-center text-xs font-medium text-white`}>
                                {Math.floor(Math.random() * 5) + 1}
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Early Warning Indicators</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center p-3 bg-red-50 border border-red-200 rounded">
                        <AlertTriangle className="h-5 w-5 text-red-600 mr-3" />
                        <div>
                          <p className="text-sm font-medium">Budget Variance Alert</p>
                          <p className="text-xs text-gray-500">3 projects exceeding threshold</p>
                        </div>
                      </div>
                      <div className="flex items-center p-3 bg-yellow-50 border border-yellow-200 rounded">
                        <AlertTriangle className="h-5 w-5 text-yellow-600 mr-3" />
                        <div>
                          <p className="text-sm font-medium">Resource Constraint</p>
                          <p className="text-xs text-gray-500">2 projects at risk</p>
                        </div>
                      </div>
                      <div className="flex items-center p-3 bg-blue-50 border border-blue-200 rounded">
                        <TrendingUp className="h-5 w-5 text-blue-600 mr-3" />
                        <div>
                          <p className="text-sm font-medium">Stakeholder Engagement</p>
                          <p className="text-xs text-gray-500">1 project needs attention</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}