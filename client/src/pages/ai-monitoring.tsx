import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { dashboardApi, projectsApi } from "@/lib/api";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bot, Database, Mic, Upload, CheckCircle, AlertTriangle, TrendingUp, Activity } from "lucide-react";

export default function AiMonitoring() {
  const [selectedProject, setSelectedProject] = useState("all");

  const { data: projects } = useQuery({
    queryKey: ["/api/projects"],
    queryFn: () => projectsApi.getAll(),
  });

  const dataStreams = [
    {
      id: 1,
      name: "Budget Tracker Excel",
      type: "excel",
      status: "connected",
      lastSync: "2 minutes ago",
      records: 1247,
      quality: 98
    },
    {
      id: 2,
      name: "Project Management API",
      type: "api",
      status: "connected", 
      lastSync: "5 minutes ago",
      records: 856,
      quality: 95
    },
    {
      id: 3,
      name: "Stakeholder Survey Forms",
      type: "forms",
      status: "syncing",
      lastSync: "1 hour ago",
      records: 234,
      quality: 92
    },
    {
      id: 4,
      name: "Financial System Integration",
      type: "database",
      status: "error",
      lastSync: "3 hours ago",
      records: 0,
      quality: 0
    }
  ];

  const aiValidationResults = [
    {
      id: 1,
      type: "anomaly",
      severity: "high",
      title: "Budget Variance Detected",
      description: "Healthcare project showing 15% budget variance from baseline",
      project: "Healthcare Innovations",
      confidence: 94
    },
    {
      id: 2,
      type: "pattern",
      severity: "medium",
      title: "Delayed Milestone Pattern",
      description: "3 consecutive milestones delayed by similar timeframes",
      project: "TechStart Solutions",
      confidence: 87
    },
    {
      id: 3,
      type: "quality",
      severity: "low",
      title: "Data Completeness Issue",
      description: "Missing stakeholder feedback data for Q2 activities",
      project: "Global Finance Corp",
      confidence: 76
    }
  ];

  const voiceReports = [
    {
      id: 1,
      reporter: "Sarah Chen",
      project: "Healthcare Innovations",
      timestamp: "15 minutes ago",
      transcript: "Project milestone 3 completed ahead of schedule. Stakeholder feedback positive. Budget tracking on target.",
      status: "processed",
      aiInsights: ["Positive trend detected", "Budget performance improved"]
    },
    {
      id: 2,
      reporter: "Mike Rodriguez", 
      project: "TechStart Solutions",
      timestamp: "1 hour ago",
      transcript: "Facing technical challenges with API integration. Need additional developer resources. Timeline may be impacted.",
      status: "processing",
      aiInsights: ["Resource bottleneck identified", "Risk escalation recommended"]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected": return "bg-green-100 text-green-800";
      case "syncing": return "bg-blue-100 text-blue-800";
      case "error": return "bg-red-100 text-red-800";
      case "warning": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "text-red-600 bg-red-50";
      case "medium": return "text-yellow-600 bg-yellow-50";
      case "low": return "text-blue-600 bg-blue-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "excel": return Database;
      case "api": return Activity;
      case "forms": return CheckCircle;
      case "database": return Database;
      default: return Database;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">AI Monitoring</h1>
            <p className="text-sm text-gray-500 mt-1">Smart data collection and intelligent tracking powered by AI</p>
          </div>

          <Tabs defaultValue="data-streams" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="data-streams">Smart Data Collection</TabsTrigger>
              <TabsTrigger value="validation">AI Validation</TabsTrigger>
              <TabsTrigger value="voice-reports">Voice Reports</TabsTrigger>
              <TabsTrigger value="tracking">Intelligent Tracking</TabsTrigger>
            </TabsList>

            <TabsContent value="data-streams" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Database className="h-8 w-8 text-blue-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Data Sources</p>
                        <p className="text-2xl font-bold text-gray-900">12</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Connected</p>
                        <p className="text-2xl font-bold text-gray-900">9</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <TrendingUp className="h-8 w-8 text-orange-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Data Quality</p>
                        <p className="text-2xl font-bold text-gray-900">94%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Bot className="h-8 w-8 text-purple-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">AI Validations</p>
                        <p className="text-2xl font-bold text-gray-900">1,247</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Data Streams</CardTitle>
                    <Button>
                      <Upload className="h-4 w-4 mr-2" />
                      Add Source
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dataStreams.map((stream) => {
                      const IconComponent = getTypeIcon(stream.type);
                      return (
                        <div key={stream.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <IconComponent className="h-8 w-8 text-gray-600" />
                            <div>
                              <h4 className="font-medium">{stream.name}</h4>
                              <p className="text-sm text-gray-500">Last sync: {stream.lastSync}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <p className="text-sm font-medium">{stream.records.toLocaleString()} records</p>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs text-gray-500">Quality:</span>
                                <Progress value={stream.quality} className="w-16 h-2" />
                                <span className="text-xs font-medium">{stream.quality}%</span>
                              </div>
                            </div>
                            <Badge className={getStatusColor(stream.status)}>
                              {stream.status}
                            </Badge>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="validation" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>AI Validation Results</CardTitle>
                  <p className="text-sm text-gray-500">Automated data quality checks and anomaly detection</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {aiValidationResults.map((result) => (
                      <div key={result.id} className={`p-4 border-l-4 rounded-lg ${getSeverityColor(result.severity)}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium">{result.title}</h4>
                            <p className="text-sm mt-1">{result.description}</p>
                            <p className="text-xs text-gray-500 mt-2">Project: {result.project}</p>
                          </div>
                          <div className="text-right">
                            <Badge className="mb-2">{result.severity}</Badge>
                            <p className="text-xs text-gray-500">Confidence: {result.confidence}%</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="voice-reports" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Voice Reports</CardTitle>
                      <p className="text-sm text-gray-500">Natural language progress reporting via mobile</p>
                    </div>
                    <Button>
                      <Mic className="h-4 w-4 mr-2" />
                      New Voice Report
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {voiceReports.map((report) => (
                      <div key={report.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h4 className="font-medium">{report.reporter}</h4>
                            <p className="text-sm text-gray-500">{report.project} • {report.timestamp}</p>
                          </div>
                          <Badge className={getStatusColor(report.status)}>
                            {report.status}
                          </Badge>
                        </div>
                        <div className="bg-gray-50 rounded p-3 mb-3">
                          <p className="text-sm italic">"{report.transcript}"</p>
                        </div>
                        <div>
                          <h5 className="text-sm font-medium mb-2">AI Insights Generated:</h5>
                          <div className="flex flex-wrap gap-2">
                            {report.aiInsights.map((insight, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                <Bot className="h-3 w-3 mr-1" />
                                {insight}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tracking" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Progress Predictor</CardTitle>
                    <p className="text-sm text-gray-500">AI forecasts of KPI achievement</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {projects?.slice(0, 3).map((project: any) => (
                        <div key={project.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                          <div>
                            <h4 className="font-medium">{project.name}</h4>
                            <p className="text-sm text-gray-500">Completion probability</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-green-600">{project.healthScore}%</p>
                            <p className="text-xs text-gray-500">On time</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Performance Alerts</CardTitle>
                    <p className="text-sm text-gray-500">Automated early warning system</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center p-3 bg-red-50 border border-red-200 rounded">
                        <AlertTriangle className="h-5 w-5 text-red-600 mr-3" />
                        <div>
                          <p className="text-sm font-medium">Budget overrun risk detected</p>
                          <p className="text-xs text-gray-500">Healthcare project trending 15% over</p>
                        </div>
                      </div>
                      <div className="flex items-center p-3 bg-yellow-50 border border-yellow-200 rounded">
                        <AlertTriangle className="h-5 w-5 text-yellow-600 mr-3" />
                        <div>
                          <p className="text-sm font-medium">Timeline delay predicted</p>
                          <p className="text-xs text-gray-500">TechStart milestone likely delayed</p>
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