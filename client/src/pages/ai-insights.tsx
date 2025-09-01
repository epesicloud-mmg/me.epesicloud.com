import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { aiInsightsApi, projectsApi } from "@/lib/api";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lightbulb, Trophy, AlertCircle, Target, Brain, TrendingUp, Users, BookOpen, Plus, Filter, Search, Star } from "lucide-react";

export default function AiInsights() {
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const { data: insights, isLoading } = useQuery({
    queryKey: ["/api/ai-insights"],
    queryFn: () => aiInsightsApi.getAll(),
  });

  const { data: projects } = useQuery({
    queryKey: ["/api/projects"],
    queryFn: () => projectsApi.getAll(),
  });

  const filteredInsights = insights?.filter((insight: any) => {
    const matchesSearch = insight.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         insight.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = priorityFilter === "all" || insight.priority === priorityFilter;
    const matchesType = typeFilter === "all" || insight.type === typeFilter;
    return matchesSearch && matchesPriority && matchesType;
  }) || [];

  const actionRecommendations = [
    {
      id: 1,
      title: "Reallocate Senior Resources",
      description: "Move 2 senior analysts from Project Alpha to Healthcare project to prevent 23% budget overrun",
      impact: "High",
      effort: "Medium",
      roi: "245%",
      timeframe: "2 weeks",
      affectedProjects: ["Healthcare Innovations", "Global Finance Corp"],
      status: "pending"
    },
    {
      id: 2,
      title: "Implement Weekly Stakeholder Check-ins",
      description: "Based on success pattern analysis, weekly stakeholder meetings improve outcomes by 34%",
      impact: "Medium",
      effort: "Low",
      roi: "156%",
      timeframe: "1 week",
      affectedProjects: ["TechStart Solutions", "Manufacturing Excellence"],
      status: "approved"
    },
    {
      id: 3,
      title: "Early Risk Intervention",
      description: "Proactive stakeholder engagement needed for 3 projects showing disengagement patterns",
      impact: "High",
      effort: "High",
      roi: "189%",
      timeframe: "3 weeks",
      affectedProjects: ["Healthcare Innovations", "TechStart Solutions", "Global Finance Corp"],
      status: "in-progress"
    }
  ];

  const optimizationOpportunities = [
    {
      id: 1,
      category: "Resource Optimization",
      title: "Cross-Project Resource Sharing",
      description: "AI identified 15% efficiency gain through shared expertise across similar projects",
      savings: "$450,000",
      confidence: 92,
      projects: 6
    },
    {
      id: 2,
      category: "Process Improvement",
      title: "Automated Reporting Pipeline",
      description: "Streamline reporting process to save 20 hours per week across all projects",
      savings: "$125,000",
      confidence: 87,
      projects: 12
    },
    {
      id: 3,
      category: "Technology Upgrade",
      title: "AI-Powered Risk Prediction",
      description: "Implement advanced risk prediction to prevent cost overruns",
      savings: "$680,000",
      confidence: 94,
      projects: 8
    }
  ];

  const bestPractices = [
    {
      id: 1,
      practice: "Agile Milestone Management",
      description: "Projects using 2-week sprint cycles show 28% better on-time delivery",
      successRate: 89,
      adoptedBy: 8,
      totalProjects: 18,
      impact: "Timeline Improvement"
    },
    {
      id: 2,
      practice: "Stakeholder Engagement Framework",
      description: "Structured stakeholder communication reduces scope creep by 45%",
      successRate: 76,
      adoptedBy: 12,
      totalProjects: 18,
      impact: "Scope Management"
    },
    {
      id: 3,
      practice: "Predictive Budget Tracking",
      description: "AI-assisted budget monitoring prevents 80% of cost overruns",
      successRate: 94,
      adoptedBy: 6,
      totalProjects: 18,
      impact: "Cost Control"
    }
  ];

  const learningLibrary = [
    {
      id: 1,
      title: "Financial Services Transformation Best Practices",
      description: "Lessons learned from successful digital transformation in banking sector",
      category: "Industry Insights",
      projects: 4,
      rating: 4.8,
      updated: "2 days ago"
    },
    {
      id: 2,
      title: "Healthcare Compliance Framework",
      description: "Regulatory compliance strategies for healthcare M&E projects",
      category: "Compliance",
      projects: 2,
      rating: 4.6,
      updated: "1 week ago"
    },
    {
      id: 3,
      title: "Stakeholder Management in Technology Projects",
      description: "Effective communication strategies for technical stakeholders",
      category: "Stakeholder Management",
      projects: 6,
      rating: 4.9,
      updated: "3 days ago"
    }
  ];

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'optimization':
        return Lightbulb;
      case 'success_pattern':
        return Trophy;
      case 'risk_prediction':
        return AlertCircle;
      default:
        return Brain;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-lg">Loading AI insights...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">AI Insights</h1>
                <p className="text-sm text-gray-500 mt-1">Intelligent recommendations and predictive analytics</p>
              </div>
              <Button className="bg-pwc-orange hover:bg-orange-600 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Generate Insights
              </Button>
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search insights..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="optimization">Optimization</SelectItem>
                  <SelectItem value="success_pattern">Success Pattern</SelectItem>
                  <SelectItem value="risk_prediction">Risk Prediction</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Tabs defaultValue="recommendations" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="recommendations">Action Recommendations</TabsTrigger>
              <TabsTrigger value="optimization">Optimization Opportunities</TabsTrigger>
              <TabsTrigger value="patterns">Best Practice Alerts</TabsTrigger>
              <TabsTrigger value="learning">Learning Library</TabsTrigger>
            </TabsList>

            <TabsContent value="recommendations" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {actionRecommendations.map((recommendation) => (
                  <Card key={recommendation.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-semibold line-clamp-1">
                          {recommendation.title}
                        </CardTitle>
                        <Badge className={getStatusColor(recommendation.status)}>
                          {recommendation.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-sm text-gray-600">{recommendation.description}</p>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-gray-500">Impact:</span>
                          <span className={`ml-2 font-medium ${recommendation.impact === 'High' ? 'text-red-600' : recommendation.impact === 'Medium' ? 'text-yellow-600' : 'text-green-600'}`}>
                            {recommendation.impact}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500">ROI:</span>
                          <span className="ml-2 font-medium text-green-600">{recommendation.roi}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Effort:</span>
                          <span className="ml-2 font-medium">{recommendation.effort}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Timeline:</span>
                          <span className="ml-2 font-medium">{recommendation.timeframe}</span>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 mb-1">Affected Projects:</p>
                        <div className="flex flex-wrap gap-1">
                          {recommendation.affectedProjects.map((project, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {project}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-gray-100">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            View Details
                          </Button>
                          <Button size="sm" className="flex-1 bg-pwc-blue hover:bg-blue-700">
                            Implement
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="optimization" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {optimizationOpportunities.map((opportunity) => (
                  <Card key={opportunity.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-semibold line-clamp-1">
                          {opportunity.title}
                        </CardTitle>
                        <Badge className="bg-green-100 text-green-800">
                          {opportunity.category}
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-sm text-gray-600">{opportunity.description}</p>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="text-center p-3 bg-green-50 rounded">
                          <p className="text-lg font-bold text-green-600">{opportunity.savings}</p>
                          <p className="text-xs text-gray-500">Potential Savings</p>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded">
                          <p className="text-lg font-bold text-blue-600">{opportunity.confidence}%</p>
                          <p className="text-xs text-gray-500">Confidence</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Projects Impacted:</span>
                        <span className="font-medium">{opportunity.projects}</span>
                      </div>

                      <div className="pt-2 border-t border-gray-100">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            Analyze
                          </Button>
                          <Button size="sm" className="flex-1 bg-pwc-orange hover:bg-orange-600">
                            Apply
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="patterns" className="space-y-6">
              <div className="space-y-4">
                {bestPractices.map((practice) => (
                  <Card key={practice.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <Trophy className="h-5 w-5 text-yellow-600" />
                            <h3 className="text-lg font-semibold">{practice.practice}</h3>
                            <Badge className="bg-blue-100 text-blue-800">{practice.impact}</Badge>
                          </div>
                          <p className="text-gray-600 mb-3">{practice.description}</p>
                          <div className="grid grid-cols-3 gap-6 text-sm">
                            <div>
                              <p className="text-gray-500">Success Rate</p>
                              <p className="text-xl font-bold text-green-600">{practice.successRate}%</p>
                            </div>
                            <div>
                              <p className="text-gray-500">Adoption Rate</p>
                              <p className="text-xl font-bold text-blue-600">
                                {practice.adoptedBy}/{practice.totalProjects}
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-500">Projects Using</p>
                              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                                <div 
                                  className="bg-pwc-orange h-2 rounded-full" 
                                  style={{ width: `${(practice.adoptedBy / practice.totalProjects) * 100}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="ml-6">
                          <Button className="bg-pwc-blue hover:bg-blue-700">
                            Apply to All Projects
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="learning" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {learningLibrary.map((item) => (
                  <Card key={item.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-semibold line-clamp-2">
                          {item.title}
                        </CardTitle>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium">{item.rating}</span>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-sm text-gray-600">{item.description}</p>
                      
                      <div className="flex items-center justify-between text-sm">
                        <Badge variant="outline">{item.category}</Badge>
                        <span className="text-gray-500">{item.projects} projects</span>
                      </div>

                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>Updated {item.updated}</span>
                        <BookOpen className="h-4 w-4" />
                      </div>

                      <div className="pt-2 border-t border-gray-100">
                        <Button variant="outline" size="sm" className="w-full">
                          <BookOpen className="h-4 w-4 mr-2" />
                          Read More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}