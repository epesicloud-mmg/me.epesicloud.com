import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { projectsApi, clientsApi } from "@/lib/api";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { FileText, Download, Calendar as CalendarIcon, Settings, Eye, Share, Plus, Filter, Clock, BarChart3, PieChart, TrendingUp } from "lucide-react";
import { format } from "date-fns";

export default function Reports() {
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [selectedProject, setSelectedProject] = useState("all");
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();

  const { data: projects } = useQuery({
    queryKey: ["/api/projects"],
    queryFn: () => projectsApi.getAll(),
  });

  const { data: clients } = useQuery({
    queryKey: ["/api/clients"],
    queryFn: () => clientsApi.getAll(),
  });

  const standardReports = [
    {
      id: 1,
      name: "Executive Summary Report",
      description: "High-level overview for senior stakeholders",
      template: "executive",
      frequency: "Monthly",
      lastGenerated: "2024-01-15",
      status: "scheduled",
      recipients: 8,
      format: "PDF"
    },
    {
      id: 2,
      name: "Project Performance Dashboard",
      description: "Detailed project metrics and KPIs",
      template: "performance",
      frequency: "Weekly",
      lastGenerated: "2024-01-18",
      status: "active",
      recipients: 12,
      format: "Interactive"
    },
    {
      id: 3,
      name: "Budget Variance Analysis",
      description: "Financial performance and budget tracking",
      template: "financial",
      frequency: "Bi-weekly",
      lastGenerated: "2024-01-10",
      status: "pending",
      recipients: 6,
      format: "Excel"
    },
    {
      id: 4,
      name: "Risk Assessment Report",
      description: "Risk analysis and mitigation strategies",
      template: "risk",
      frequency: "Monthly",
      lastGenerated: "2024-01-12",
      status: "active",
      recipients: 15,
      format: "PDF"
    }
  ];

  const reportTemplates = [
    {
      id: "executive",
      name: "Executive Summary",
      description: "PwC-branded executive overview",
      sections: ["Portfolio Health", "Key Achievements", "Critical Issues", "Financial Summary", "Next Steps"],
      estimatedTime: "5 minutes",
      format: ["PDF", "PowerPoint"]
    },
    {
      id: "performance",
      name: "Performance Analytics",
      description: "Comprehensive performance metrics",
      sections: ["KPI Dashboard", "Trend Analysis", "Benchmark Comparison", "Recommendations"],
      estimatedTime: "3 minutes",
      format: ["PDF", "Interactive Dashboard"]
    },
    {
      id: "financial",
      name: "Financial Analysis",
      description: "Budget and cost analysis",
      sections: ["Budget vs Actual", "Cost Breakdown", "ROI Analysis", "Forecasting"],
      estimatedTime: "4 minutes",
      format: ["Excel", "PDF"]
    },
    {
      id: "stakeholder",
      name: "Stakeholder Report",
      description: "Client-facing progress report",
      sections: ["Project Status", "Milestones", "Deliverables", "Next Phase"],
      estimatedTime: "6 minutes",
      format: ["PDF", "PowerPoint"]
    }
  ];

  const clientDashboards = [
    {
      id: 1,
      client: "Global Finance Corp",
      projects: 3,
      lastAccess: "2 hours ago",
      status: "active",
      customizations: ["Logo", "Colors", "KPIs"],
      url: "https://pwc-me.app/client/global-finance"
    },
    {
      id: 2,
      client: "TechStart Solutions",
      projects: 2,
      lastAccess: "1 day ago",
      status: "active",
      customizations: ["Logo", "Colors"],
      url: "https://pwc-me.app/client/techstart"
    },
    {
      id: 3,
      client: "Healthcare Innovations",
      projects: 4,
      lastAccess: "3 hours ago",
      status: "active",
      customizations: ["Logo", "Colors", "KPIs", "Branding"],
      url: "https://pwc-me.app/client/healthcare"
    }
  ];

  const recentReports = [
    {
      id: 1,
      name: "Q4 Portfolio Performance",
      type: "Executive Summary",
      project: "All Projects",
      generatedBy: "John Smith",
      generatedAt: "2024-01-18 09:30",
      size: "2.4 MB",
      downloads: 23
    },
    {
      id: 2,
      name: "Healthcare Project Analysis",
      type: "Performance Analytics",
      project: "Healthcare Innovations",
      generatedBy: "Sarah Chen",
      generatedAt: "2024-01-17 14:15",
      size: "1.8 MB",
      downloads: 12
    },
    {
      id: 3,
      name: "Financial Services Risk Assessment",
      type: "Risk Analysis",
      project: "Global Finance Corp",
      generatedBy: "Mike Rodriguez",
      generatedAt: "2024-01-16 11:20",
      size: "3.1 MB",
      downloads: 8
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'PDF':
        return FileText;
      case 'Excel':
        return BarChart3;
      case 'PowerPoint':
        return PieChart;
      case 'Interactive':
        return TrendingUp;
      default:
        return FileText;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
                <p className="text-sm text-gray-500 mt-1">Client-ready outputs and automated reporting</p>
              </div>
              <Button className="bg-pwc-orange hover:bg-orange-600 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>

          <Tabs defaultValue="automated" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="automated">Automated Reporting</TabsTrigger>
              <TabsTrigger value="builder">Report Builder</TabsTrigger>
              <TabsTrigger value="dashboards">Client Dashboards</TabsTrigger>
              <TabsTrigger value="exports">Export Center</TabsTrigger>
            </TabsList>

            <TabsContent value="automated" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <FileText className="h-8 w-8 text-blue-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Reports Generated</p>
                        <p className="text-2xl font-bold text-gray-900">127</p>
                        <p className="text-xs text-blue-600">This month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Clock className="h-8 w-8 text-green-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Time Saved</p>
                        <p className="text-2xl font-bold text-gray-900">240h</p>
                        <p className="text-xs text-green-600">AI automation</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Download className="h-8 w-8 text-orange-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Downloads</p>
                        <p className="text-2xl font-bold text-gray-900">1,543</p>
                        <p className="text-xs text-orange-600">Total this quarter</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Share className="h-8 w-8 text-purple-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Shared Reports</p>
                        <p className="text-2xl font-bold text-gray-900">89</p>
                        <p className="text-xs text-purple-600">Active links</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Standard Reports</CardTitle>
                  <p className="text-sm text-gray-500">PwC-approved template reports with automated generation</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {standardReports.map((report) => {
                      const FormatIcon = getFormatIcon(report.format);
                      return (
                        <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <FormatIcon className="h-8 w-8 text-gray-600" />
                            <div>
                              <h4 className="font-medium">{report.name}</h4>
                              <p className="text-sm text-gray-500">{report.description}</p>
                              <div className="flex items-center space-x-4 mt-1">
                                <span className="text-xs text-gray-400">Frequency: {report.frequency}</span>
                                <span className="text-xs text-gray-400">Recipients: {report.recipients}</span>
                                <span className="text-xs text-gray-400">Last: {report.lastGenerated}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Badge className={getStatusColor(report.status)}>
                              {report.status}
                            </Badge>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-1" />
                              Preview
                            </Button>
                            <Button size="sm" className="bg-pwc-blue hover:bg-blue-700">
                              <Download className="h-4 w-4 mr-1" />
                              Generate
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="builder" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Custom Report Builder</CardTitle>
                      <p className="text-sm text-gray-500">Drag-and-drop with AI suggestions</p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Report Template</label>
                          <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                            <SelectTrigger>
                              <SelectValue placeholder="Choose a template" />
                            </SelectTrigger>
                            <SelectContent>
                              {reportTemplates.map((template) => (
                                <SelectItem key={template.id} value={template.id}>
                                  {template.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Project Scope</label>
                          <Select value={selectedProject} onValueChange={setSelectedProject}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select projects" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="all">All Projects</SelectItem>
                              {projects?.map((project: any) => (
                                <SelectItem key={project.id} value={project.id.toString()}>
                                  {project.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Date From</label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button variant="outline" className="w-full justify-start text-left">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {dateFrom ? format(dateFrom, "PPP") : "Select date"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar
                                mode="single"
                                selected={dateFrom}
                                onSelect={setDateFrom}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Date To</label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button variant="outline" className="w-full justify-start text-left">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {dateTo ? format(dateTo, "PPP") : "Select date"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar
                                mode="single"
                                selected={dateTo}
                                onSelect={setDateTo}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                      </div>

                      {selectedTemplate && (
                        <div className="border rounded-lg p-4 bg-gray-50">
                          <h4 className="font-medium mb-2">
                            {reportTemplates.find(t => t.id === selectedTemplate)?.name}
                          </h4>
                          <p className="text-sm text-gray-600 mb-3">
                            {reportTemplates.find(t => t.id === selectedTemplate)?.description}
                          </p>
                          <div className="space-y-2">
                            <p className="text-sm font-medium">Included Sections:</p>
                            <div className="flex flex-wrap gap-2">
                              {reportTemplates.find(t => t.id === selectedTemplate)?.sections.map((section, index) => (
                                <Badge key={index} variant="outline">{section}</Badge>
                              ))}
                            </div>
                          </div>
                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-sm text-gray-500">
                              Estimated generation time: {reportTemplates.find(t => t.id === selectedTemplate)?.estimatedTime}
                            </span>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-1" />
                                Preview
                              </Button>
                              <Button size="sm" className="bg-pwc-orange hover:bg-orange-600">
                                Generate Report
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Reports</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {recentReports.map((report) => (
                          <div key={report.id} className="p-3 border rounded-lg">
                            <h4 className="font-medium text-sm">{report.name}</h4>
                            <p className="text-xs text-gray-500">{report.type}</p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs text-gray-400">{report.size}</span>
                              <span className="text-xs text-gray-400">{report.downloads} downloads</span>
                            </div>
                            <div className="flex space-x-1 mt-2">
                              <Button variant="outline" size="sm" className="text-xs px-2 py-1">
                                <Download className="h-3 w-3" />
                              </Button>
                              <Button variant="outline" size="sm" className="text-xs px-2 py-1">
                                <Share className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="dashboards" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Client Dashboards</CardTitle>
                      <p className="text-sm text-gray-500">White-labeled client portals</p>
                    </div>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      New Dashboard
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {clientDashboards.map((dashboard) => (
                      <div key={dashboard.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-pwc-orange to-pwc-blue rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold">
                              {dashboard.client.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-medium">{dashboard.client}</h4>
                            <p className="text-sm text-gray-500">{dashboard.projects} projects</p>
                            <p className="text-xs text-gray-400">Last access: {dashboard.lastAccess}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className="flex flex-wrap gap-1 mb-1">
                              {dashboard.customizations.map((custom, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {custom}
                                </Badge>
                              ))}
                            </div>
                            <Badge className={getStatusColor(dashboard.status)}>
                              {dashboard.status}
                            </Badge>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Settings className="h-4 w-4 mr-1" />
                              Configure
                            </Button>
                            <Button size="sm" className="bg-pwc-blue hover:bg-blue-700">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="exports" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Export Formats</CardTitle>
                    <p className="text-sm text-gray-500">Multiple format exports available</p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { format: "PDF", icon: FileText, description: "Professional reports" },
                        { format: "PowerPoint", icon: PieChart, description: "Presentation slides" },
                        { format: "Excel", icon: BarChart3, description: "Data analysis" },
                        { format: "CSV", icon: FileText, description: "Raw data export" }
                      ].map((item) => (
                        <div key={item.format} className="p-4 border rounded-lg text-center hover:bg-gray-50 cursor-pointer">
                          <item.icon className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                          <h4 className="font-medium">{item.format}</h4>
                          <p className="text-xs text-gray-500">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Scheduled Exports</CardTitle>
                    <p className="text-sm text-gray-500">Automated periodic reporting</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { name: "Weekly Performance Report", schedule: "Every Monday 9 AM", recipients: 12 },
                        { name: "Monthly Executive Summary", schedule: "1st of each month", recipients: 8 },
                        { name: "Quarterly Portfolio Review", schedule: "End of quarter", recipients: 25 }
                      ].map((schedule, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded">
                          <div>
                            <h4 className="font-medium text-sm">{schedule.name}</h4>
                            <p className="text-xs text-gray-500">{schedule.schedule}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">{schedule.recipients}</p>
                            <p className="text-xs text-gray-500">recipients</p>
                          </div>
                        </div>
                      ))}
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