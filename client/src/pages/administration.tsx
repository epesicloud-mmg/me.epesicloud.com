import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { clientsApi } from "@/lib/api";
import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Users, Shield, Database, Palette, Settings, Plus, Edit, Trash2, UserPlus, Key, Globe, Bell, Clock, Download } from "lucide-react";

export default function Administration() {
  const [selectedRole, setSelectedRole] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const { data: clients } = useQuery({
    queryKey: ["/api/clients"],
    queryFn: () => clientsApi.getAll(),
  });

  const teamMembers = [
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@pwc.com",
      role: "Senior Manager",
      department: "M&E Practice",
      status: "active",
      lastLogin: "2 hours ago",
      permissions: ["Admin", "All Projects", "Reports"],
      avatar: "JS"
    },
    {
      id: 2,
      name: "Sarah Chen",
      email: "sarah.chen@pwc.com",
      role: "Project Manager",
      department: "Healthcare",
      status: "active",
      lastLogin: "30 minutes ago",
      permissions: ["Project Lead", "Healthcare Projects", "Reports"],
      avatar: "SC"
    },
    {
      id: 3,
      name: "Mike Rodriguez",
      email: "mike.rodriguez@pwc.com",
      role: "Analyst",
      department: "Financial Services",
      status: "active",
      lastLogin: "1 day ago",
      permissions: ["View Only", "Financial Projects"],
      avatar: "MR"
    },
    {
      id: 4,
      name: "Lisa Park",
      email: "lisa.park@pwc.com",
      role: "Director",
      department: "Technology",
      status: "inactive",
      lastLogin: "1 week ago",
      permissions: ["Admin", "Technology Projects", "Reports", "User Management"],
      avatar: "LP"
    }
  ];

  const roleTemplates = [
    {
      id: "senior-manager",
      name: "Senior Manager",
      description: "Full access to all projects and administrative functions",
      permissions: ["Admin Access", "All Projects", "User Management", "Reports", "Settings"],
      userCount: 3
    },
    {
      id: "project-manager",
      name: "Project Manager", 
      description: "Lead specific projects with team management capabilities",
      permissions: ["Project Lead", "Assigned Projects", "Team Management", "Reports"],
      userCount: 8
    },
    {
      id: "analyst",
      name: "Analyst",
      description: "View and contribute to assigned projects",
      permissions: ["View Projects", "Data Entry", "Basic Reports"],
      userCount: 15
    },
    {
      id: "client-user",
      name: "Client User",
      description: "Limited access to client-specific dashboards",
      permissions: ["Client Dashboard", "View Reports"],
      userCount: 24
    }
  ];

  const aiSettings = [
    {
      id: "confidence-threshold",
      name: "AI Confidence Threshold",
      description: "Minimum confidence level for AI recommendations",
      type: "slider",
      value: 85,
      range: [50, 95]
    },
    {
      id: "auto-insights",
      name: "Automatic Insight Generation",
      description: "Generate AI insights automatically on data updates",
      type: "toggle",
      value: true
    },
    {
      id: "risk-alerts",
      name: "Automated Risk Alerts",
      description: "Send alerts when AI detects potential risks",
      type: "toggle", 
      value: true
    },
    {
      id: "prediction-frequency",
      name: "Prediction Update Frequency",
      description: "How often AI predictions are recalculated",
      type: "select",
      value: "daily",
      options: ["hourly", "daily", "weekly"]
    }
  ];

  const dataConnections = [
    {
      id: 1,
      name: "Microsoft Excel Integration",
      type: "Excel/CSV",
      status: "connected",
      lastSync: "15 minutes ago",
      projects: 12,
      health: 98
    },
    {
      id: 2,
      name: "SharePoint Document Library",
      type: "SharePoint",
      status: "connected",
      lastSync: "1 hour ago", 
      projects: 8,
      health: 95
    },
    {
      id: 3,
      name: "Financial System API",
      type: "REST API",
      status: "error",
      lastSync: "3 hours ago",
      projects: 6,
      health: 0
    },
    {
      id: 4,
      name: "Project Management Tool",
      type: "Third-party API",
      status: "connected",
      lastSync: "30 minutes ago",
      projects: 15,
      health: 92
    }
  ];

  const brandingOptions = [
    {
      client: "Global Finance Corp",
      logo: "Uploaded",
      primaryColor: "#1E3A8A",
      secondaryColor: "#F59E0B",
      customDomain: "finance.pwc-me.app",
      status: "active"
    },
    {
      client: "TechStart Solutions",
      logo: "Uploaded",
      primaryColor: "#10B981",
      secondaryColor: "#6366F1",
      customDomain: "techstart.pwc-me.app",
      status: "active"
    },
    {
      client: "Healthcare Innovations",
      logo: "Pending",
      primaryColor: "#EF4444",
      secondaryColor: "#8B5CF6",
      customDomain: "healthcare.pwc-me.app",
      status: "pending"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'connected':
        return 'bg-green-100 text-green-800';
      case 'inactive':
      case 'error':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === "all" || member.role.toLowerCase().includes(selectedRole.toLowerCase());
    return matchesSearch && matchesRole;
  });

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">Administration</h1>
            <p className="text-sm text-gray-500 mt-1">Essential controls for enterprise deployment</p>
          </div>

          <Tabs defaultValue="users" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="users">User Management</TabsTrigger>
              <TabsTrigger value="ai-settings">AI Settings</TabsTrigger>
              <TabsTrigger value="integrations">Data Connections</TabsTrigger>
              <TabsTrigger value="branding">Branding</TabsTrigger>
            </TabsList>

            <TabsContent value="users" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Users className="h-8 w-8 text-blue-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Total Users</p>
                        <p className="text-2xl font-bold text-gray-900">47</p>
                        <p className="text-xs text-blue-600">+3 this month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Shield className="h-8 w-8 text-green-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Active Users</p>
                        <p className="text-2xl font-bold text-gray-900">44</p>
                        <p className="text-xs text-green-600">94% active rate</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <UserPlus className="h-8 w-8 text-orange-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Client Users</p>
                        <p className="text-2xl font-bold text-gray-900">24</p>
                        <p className="text-xs text-orange-600">External access</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Key className="h-8 w-8 text-purple-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Admin Users</p>
                        <p className="text-2xl font-bold text-gray-900">6</p>
                        <p className="text-xs text-purple-600">Full access</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>Team Members</CardTitle>
                        <Button className="bg-pwc-orange hover:bg-orange-600">
                          <UserPlus className="h-4 w-4 mr-2" />
                          Add User
                        </Button>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Input
                          placeholder="Search users..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="max-w-sm"
                        />
                        <Select value={selectedRole} onValueChange={setSelectedRole}>
                          <SelectTrigger className="w-40">
                            <SelectValue placeholder="Filter by role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Roles</SelectItem>
                            <SelectItem value="manager">Manager</SelectItem>
                            <SelectItem value="analyst">Analyst</SelectItem>
                            <SelectItem value="director">Director</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {filteredMembers.map((member) => (
                          <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center space-x-4">
                              <Avatar className="w-10 h-10">
                                <AvatarFallback className="bg-pwc-blue text-white">
                                  {member.avatar}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <h4 className="font-medium">{member.name}</h4>
                                <p className="text-sm text-gray-500">{member.email}</p>
                                <div className="flex items-center space-x-2 mt-1">
                                  <Badge variant="outline">{member.role}</Badge>
                                  <Badge className={getStatusColor(member.status)}>
                                    {member.status}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="text-right text-sm">
                                <p className="text-gray-500">Last login:</p>
                                <p className="font-medium">{member.lastLogin}</p>
                              </div>
                              <Button variant="outline" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <Card>
                    <CardHeader>
                      <CardTitle>Role Templates</CardTitle>
                      <p className="text-sm text-gray-500">Pre-configured PwC role permissions</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {roleTemplates.map((role) => (
                          <div key={role.id} className="p-3 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-medium">{role.name}</h4>
                              <Badge variant="outline">{role.userCount}</Badge>
                            </div>
                            <p className="text-xs text-gray-600 mb-2">{role.description}</p>
                            <div className="flex flex-wrap gap-1">
                              {role.permissions.slice(0, 3).map((permission, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {permission}
                                </Badge>
                              ))}
                              {role.permissions.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{role.permissions.length - 3}
                                </Badge>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="ai-settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>AI Configuration</CardTitle>
                  <p className="text-sm text-gray-500">Confidence thresholds and automation rules</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {aiSettings.map((setting) => (
                      <div key={setting.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium">{setting.name}</h4>
                          <p className="text-sm text-gray-600">{setting.description}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          {setting.type === 'toggle' && (
                            <Switch checked={setting.value} />
                          )}
                          {setting.type === 'slider' && (
                            <div className="flex items-center space-x-2">
                              <span className="text-sm">{setting.range?.[0]}%</span>
                              <div className="w-24 h-2 bg-gray-200 rounded-full">
                                <div 
                                  className="h-2 bg-pwc-orange rounded-full"
                                  style={{ width: `${((setting.value - setting.range![0]) / (setting.range![1] - setting.range![0])) * 100}%` }}
                                />
                              </div>
                              <span className="text-sm">{setting.range?.[1]}%</span>
                              <span className="text-sm font-medium min-w-12">{setting.value}%</span>
                            </div>
                          )}
                          {setting.type === 'select' && (
                            <Select value={setting.value}>
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {setting.options?.map((option) => (
                                  <SelectItem key={option} value={option}>
                                    {option}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Notification Settings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: "High Priority Alerts", enabled: true },
                        { name: "Daily AI Insights", enabled: true },
                        { name: "Weekly Performance Reports", enabled: false },
                        { name: "Budget Variance Alerts", enabled: true },
                        { name: "Risk Prediction Notifications", enabled: true }
                      ].map((notification, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm">{notification.name}</span>
                          <Switch checked={notification.enabled} />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Data Retention</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Activity Logs</span>
                        <Select defaultValue="12months">
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="3months">3 months</SelectItem>
                            <SelectItem value="6months">6 months</SelectItem>
                            <SelectItem value="12months">12 months</SelectItem>
                            <SelectItem value="indefinite">Indefinite</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">AI Insights History</span>
                        <Select defaultValue="6months">
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="3months">3 months</SelectItem>
                            <SelectItem value="6months">6 months</SelectItem>
                            <SelectItem value="12months">12 months</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Performance Data</span>
                        <Select defaultValue="indefinite">
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="12months">12 months</SelectItem>
                            <SelectItem value="24months">24 months</SelectItem>
                            <SelectItem value="indefinite">Indefinite</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="integrations" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Data Connections</CardTitle>
                      <p className="text-sm text-gray-500">Integration setup and monitoring</p>
                    </div>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Integration
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dataConnections.map((connection) => (
                      <div key={connection.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Database className="h-8 w-8 text-gray-600" />
                          <div>
                            <h4 className="font-medium">{connection.name}</h4>
                            <p className="text-sm text-gray-500">{connection.type}</p>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className="text-xs text-gray-400">Last sync: {connection.lastSync}</span>
                              <span className="text-xs text-gray-400">{connection.projects} projects</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="text-xs text-gray-500">Health:</span>
                              <div className="w-16 bg-gray-200 rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full ${connection.health >= 90 ? 'bg-green-500' : connection.health >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                  style={{ width: `${connection.health}%` }}
                                />
                              </div>
                              <span className="text-xs font-medium">{connection.health}%</span>
                            </div>
                            <Badge className={getStatusColor(connection.status)}>
                              {connection.status}
                            </Badge>
                          </div>
                          <Button variant="outline" size="sm">
                            <Settings className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Available Integrations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { name: "Salesforce", icon: Database, available: true },
                        { name: "Slack", icon: Bell, available: true },
                        { name: "Teams", icon: Users, available: true },
                        { name: "Jira", icon: Settings, available: false }
                      ].map((integration, index) => (
                        <div key={index} className={`p-4 border rounded-lg text-center ${integration.available ? 'hover:bg-gray-50 cursor-pointer' : 'opacity-50'}`}>
                          <integration.icon className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                          <h4 className="font-medium">{integration.name}</h4>
                          <p className="text-xs text-gray-500 mt-1">
                            {integration.available ? 'Available' : 'Coming Soon'}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>System Logs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      {[
                        { time: "14:30", action: "Excel integration synced", status: "success" },
                        { time: "14:15", action: "User login: sarah.chen@pwc.com", status: "info" },
                        { time: "14:02", action: "Financial API connection failed", status: "error" },
                        { time: "13:45", action: "Report generated: Executive Summary", status: "success" },
                        { time: "13:30", action: "AI insight generated", status: "info" }
                      ].map((log, index) => (
                        <div key={index} className="flex items-center space-x-3 p-2 rounded">
                          <span className="text-xs text-gray-500 w-12">{log.time}</span>
                          <span className={`w-2 h-2 rounded-full ${log.status === 'success' ? 'bg-green-500' : log.status === 'error' ? 'bg-red-500' : 'bg-blue-500'}`} />
                          <span className="flex-1">{log.action}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="branding" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Client Branding Options</CardTitle>
                  <p className="text-sm text-gray-500">Client-specific branding customization</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {brandingOptions.map((branding, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div 
                            className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold"
                            style={{ backgroundColor: branding.primaryColor }}
                          >
                            {branding.client.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-medium">{branding.client}</h4>
                            <p className="text-sm text-gray-500">{branding.customDomain}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <div className="flex items-center space-x-1">
                                <div 
                                  className="w-3 h-3 rounded-full" 
                                  style={{ backgroundColor: branding.primaryColor }}
                                />
                                <div 
                                  className="w-3 h-3 rounded-full" 
                                  style={{ backgroundColor: branding.secondaryColor }}
                                />
                              </div>
                              <Badge variant="outline" className="text-xs">
                                Logo: {branding.logo}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Badge className={getStatusColor(branding.status)}>
                            {branding.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Palette className="h-4 w-4 mr-1" />
                            Customize
                          </Button>
                          <Button variant="outline" size="sm">
                            <Globe className="h-4 w-4 mr-1" />
                            Preview
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Global Settings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Default Theme</label>
                        <Select defaultValue="pwc">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pwc">PwC Corporate</SelectItem>
                            <SelectItem value="light">Light Theme</SelectItem>
                            <SelectItem value="dark">Dark Theme</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Date Format</label>
                        <Select defaultValue="mmddyyyy">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="mmddyyyy">MM/DD/YYYY</SelectItem>
                            <SelectItem value="ddmmyyyy">DD/MM/YYYY</SelectItem>
                            <SelectItem value="yyyymmdd">YYYY-MM-DD</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Currency</label>
                        <Select defaultValue="usd">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="usd">USD ($)</SelectItem>
                            <SelectItem value="eur">EUR (€)</SelectItem>
                            <SelectItem value="gbp">GBP (£)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Template Management</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { name: "Executive Report Template", modified: "2 days ago", usage: 45 },
                        { name: "Project Dashboard Template", modified: "1 week ago", usage: 32 },
                        { name: "Financial Analysis Template", modified: "3 days ago", usage: 28 },
                        { name: "Risk Assessment Template", modified: "5 days ago", usage: 18 }
                      ].map((template, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded">
                          <div>
                            <h4 className="font-medium text-sm">{template.name}</h4>
                            <p className="text-xs text-gray-500">Modified {template.modified}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-gray-500">{template.usage} uses</span>
                            <Button variant="outline" size="sm">
                              <Edit className="h-3 w-3" />
                            </Button>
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