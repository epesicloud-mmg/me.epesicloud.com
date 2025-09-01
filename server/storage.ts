import {
  users, clients, projects, alerts, activities, kpis, aiInsights,
  type User, type InsertUser,
  type Client, type InsertClient,
  type Project, type InsertProject,
  type Alert, type InsertAlert,
  type Activity, type InsertActivity,
  type KPI, type InsertKPI,
  type AiInsight, type InsertAiInsight
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Clients
  getAllClients(): Promise<Client[]>;
  getClient(id: number): Promise<Client | undefined>;
  createClient(client: InsertClient): Promise<Client>;

  // Projects
  getAllProjects(): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;
  getProjectsByClient(clientId: number): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: number, updates: Partial<Project>): Promise<Project | undefined>;

  // Alerts
  getAllAlerts(): Promise<Alert[]>;
  getAlertsByProject(projectId: number): Promise<Alert[]>;
  getUnreadAlerts(): Promise<Alert[]>;
  createAlert(alert: InsertAlert): Promise<Alert>;
  markAlertAsRead(id: number): Promise<void>;

  // Activities
  getAllActivities(): Promise<Activity[]>;
  getActivitiesByProject(projectId: number): Promise<Activity[]>;
  getRecentActivities(limit?: number): Promise<Activity[]>;
  createActivity(activity: InsertActivity): Promise<Activity>;

  // KPIs
  getAllKpis(): Promise<KPI[]>;
  updateKpi(id: number, updates: Partial<KPI>): Promise<KPI | undefined>;

  // AI Insights
  getAllAiInsights(): Promise<AiInsight[]>;
  getActiveAiInsights(): Promise<AiInsight[]>;
  createAiInsight(insight: InsertAiInsight): Promise<AiInsight>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private clients: Map<number, Client>;
  private projects: Map<number, Project>;
  private alerts: Map<number, Alert>;
  private activities: Map<number, Activity>;
  private kpis: Map<number, KPI>;
  private aiInsights: Map<number, AiInsight>;
  private currentUserId: number = 1;
  private currentClientId: number = 1;
  private currentProjectId: number = 1;
  private currentAlertId: number = 1;
  private currentActivityId: number = 1;
  private currentKpiId: number = 1;
  private currentAiInsightId: number = 1;

  constructor() {
    this.users = new Map();
    this.clients = new Map();
    this.projects = new Map();
    this.alerts = new Map();
    this.activities = new Map();
    this.kpis = new Map();
    this.aiInsights = new Map();
    
    this.initializeData();
  }

  private initializeData() {
    // Initialize default user
    const defaultUser: User = {
      id: this.currentUserId++,
      username: "john.smith",
      password: "password",
      name: "John Smith",
      role: "Senior Manager",
      initials: "JS"
    };
    this.users.set(defaultUser.id, defaultUser);

    // Initialize clients
    const clientsData = [
      { name: "Global Finance Corp", industry: "Financial Services", status: "active" },
      { name: "TechStart Solutions", industry: "Technology", status: "active" },
      { name: "Healthcare Innovations", industry: "Healthcare", status: "active" },
      { name: "Manufacturing Excellence", industry: "Manufacturing", status: "active" }
    ];

    clientsData.forEach(clientData => {
      const client: Client = { id: this.currentClientId++, ...clientData };
      this.clients.set(client.id, client);
    });

    // Initialize projects
    const projectsData = [
      {
        name: "Digital Transformation Initiative",
        clientId: 1,
        status: "active",
        healthScore: 92,
        budget: "2500000.00",
        budgetUtilized: "1875000.00",
        startDate: new Date("2024-01-15"),
        endDate: new Date("2024-12-31"),
        description: "Comprehensive digital transformation program",
        riskLevel: "low"
      },
      {
        name: "AI Implementation Project",
        clientId: 2,
        status: "active",
        healthScore: 78,
        budget: "1800000.00",
        budgetUtilized: "1350000.00",
        startDate: new Date("2024-03-01"),
        endDate: new Date("2024-11-30"),
        description: "Implementing AI solutions across operations",
        riskLevel: "medium"
      },
      {
        name: "Healthcare System Modernization",
        clientId: 3,
        status: "active",
        healthScore: 65,
        budget: "3200000.00",
        budgetUtilized: "2880000.00",
        startDate: new Date("2024-02-01"),
        endDate: new Date("2024-10-31"),
        description: "Modernizing healthcare infrastructure",
        riskLevel: "high"
      }
    ];

    projectsData.forEach(projectData => {
      const project: Project = { id: this.currentProjectId++, ...projectData };
      this.projects.set(project.id, project);
    });

    // Initialize KPIs
    const kpisData = [
      {
        name: "Active Projects",
        value: "18",
        previousValue: "16",
        change: "+12%",
        changeType: "positive",
        icon: "folder",
        color: "blue"
      },
      {
        name: "On-Time Delivery",
        value: "94%",
        previousValue: "91%",
        change: "+3%",
        changeType: "positive",
        icon: "check-circle",
        color: "green"
      },
      {
        name: "Budget Utilization",
        value: "87%",
        previousValue: "82%",
        change: "+5%",
        changeType: "neutral",
        icon: "dollar-sign",
        color: "yellow"
      },
      {
        name: "Client Satisfaction",
        value: "4.8",
        previousValue: "4.6",
        change: "+0.2",
        changeType: "positive",
        icon: "star",
        color: "purple"
      }
    ];

    kpisData.forEach(kpiData => {
      const kpi: KPI = { id: this.currentKpiId++, ...kpiData };
      this.kpis.set(kpi.id, kpi);
    });

    // Initialize alerts
    const alertsData = [
      {
        projectId: 3,
        type: "budget",
        severity: "high",
        title: "Healthcare Innovations - Budget Overrun Risk",
        description: "AI predicts 23% budget overrun by Q3. Immediate attention required."
      },
      {
        projectId: 2,
        type: "timeline",
        severity: "medium",
        title: "TechStart Solutions - Timeline Delay",
        description: "Key milestone likely to be missed by 2 weeks based on current progress."
      },
      {
        projectId: 1,
        type: "resource",
        severity: "medium",
        title: "Global Finance Corp - Resource Bottleneck",
        description: "Senior analyst availability dropping below optimal levels."
      }
    ];

    alertsData.forEach(alertData => {
      const alert: Alert = {
        id: this.currentAlertId++,
        ...alertData,
        isRead: false,
        createdAt: new Date()
      };
      this.alerts.set(alert.id, alert);
    });

    // Initialize activities
    const activitiesData = [
      {
        projectId: 3,
        type: "milestone",
        title: "Healthcare Innovations milestone completed",
        description: "Phase 2 implementation milestone achieved"
      },
      {
        projectId: 0,
        type: "ai_insight",
        title: "AI identified cost optimization opportunity",
        description: "Potential 15% cost reduction identified across portfolio"
      },
      {
        projectId: 2,
        type: "report",
        title: "TechStart Solutions report generated",
        description: "Monthly progress report automatically generated"
      },
      {
        projectId: 1,
        type: "team",
        title: "New team member added to Global Finance Corp",
        description: "Senior consultant joined the project team"
      },
      {
        projectId: 3,
        type: "risk",
        title: "Risk alert triggered for Manufacturing Project",
        description: "Budget variance detected requiring attention"
      }
    ];

    activitiesData.forEach(activityData => {
      const activity: Activity = {
        id: this.currentActivityId++,
        ...activityData,
        createdAt: new Date(Date.now() - Math.random() * 86400000 * 2) // Random time within last 2 days
      };
      this.activities.set(activity.id, activity);
    });

    // Initialize AI insights
    const insightsData = [
      {
        type: "optimization",
        title: "Optimization Opportunity",
        description: "Reallocating 2 senior analysts from Project Alpha could improve overall portfolio delivery by 15%",
        priority: "high",
        actionRequired: true
      },
      {
        type: "success_pattern",
        title: "Success Pattern Identified",
        description: "Projects with weekly stakeholder check-ins show 34% better outcome achievement",
        priority: "medium",
        actionRequired: false
      },
      {
        type: "risk_prediction",
        title: "Risk Prediction",
        description: "3 projects showing early signs of stakeholder disengagement. Intervention recommended.",
        priority: "high",
        actionRequired: true
      }
    ];

    insightsData.forEach(insightData => {
      const insight: AiInsight = {
        id: this.currentAiInsightId++,
        ...insightData,
        createdAt: new Date()
      };
      this.aiInsights.set(insight.id, insight);
    });
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = { 
      id: this.currentUserId++,
      username: insertUser.username,
      password: insertUser.password,
      name: insertUser.name,
      role: insertUser.role ?? "user",
      initials: insertUser.initials
    };
    this.users.set(user.id, user);
    return user;
  }

  // Client methods
  async getAllClients(): Promise<Client[]> {
    return Array.from(this.clients.values());
  }

  async getClient(id: number): Promise<Client | undefined> {
    return this.clients.get(id);
  }

  async createClient(insertClient: InsertClient): Promise<Client> {
    const client: Client = { 
      id: this.currentClientId++,
      name: insertClient.name,
      industry: insertClient.industry,
      status: insertClient.status ?? "active"
    };
    this.clients.set(client.id, client);
    return client;
  }

  // Project methods
  async getAllProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getProject(id: number): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async getProjectsByClient(clientId: number): Promise<Project[]> {
    return Array.from(this.projects.values()).filter(project => project.clientId === clientId);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const project: Project = { 
      id: this.currentProjectId++,
      name: insertProject.name,
      clientId: insertProject.clientId,
      status: insertProject.status ?? "active",
      healthScore: insertProject.healthScore ?? 85,
      budget: insertProject.budget,
      budgetUtilized: insertProject.budgetUtilized ?? "0",
      startDate: insertProject.startDate,
      endDate: insertProject.endDate,
      description: insertProject.description ?? null,
      riskLevel: insertProject.riskLevel ?? "low"
    };
    this.projects.set(project.id, project);
    return project;
  }

  async updateProject(id: number, updates: Partial<Project>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;
    
    const updatedProject = { ...project, ...updates };
    this.projects.set(id, updatedProject);
    return updatedProject;
  }

  // Alert methods
  async getAllAlerts(): Promise<Alert[]> {
    return Array.from(this.alerts.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getAlertsByProject(projectId: number): Promise<Alert[]> {
    return Array.from(this.alerts.values()).filter(alert => alert.projectId === projectId);
  }

  async getUnreadAlerts(): Promise<Alert[]> {
    return Array.from(this.alerts.values()).filter(alert => !alert.isRead);
  }

  async createAlert(insertAlert: InsertAlert): Promise<Alert> {
    const alert: Alert = {
      ...insertAlert,
      id: this.currentAlertId++,
      isRead: false,
      createdAt: new Date()
    };
    this.alerts.set(alert.id, alert);
    return alert;
  }

  async markAlertAsRead(id: number): Promise<void> {
    const alert = this.alerts.get(id);
    if (alert) {
      alert.isRead = true;
      this.alerts.set(id, alert);
    }
  }

  // Activity methods
  async getAllActivities(): Promise<Activity[]> {
    return Array.from(this.activities.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getActivitiesByProject(projectId: number): Promise<Activity[]> {
    return Array.from(this.activities.values()).filter(activity => activity.projectId === projectId);
  }

  async getRecentActivities(limit = 10): Promise<Activity[]> {
    return Array.from(this.activities.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }

  async createActivity(insertActivity: InsertActivity): Promise<Activity> {
    const activity: Activity = {
      id: this.currentActivityId++,
      projectId: insertActivity.projectId,
      type: insertActivity.type,
      title: insertActivity.title,
      description: insertActivity.description ?? null,
      createdAt: new Date()
    };
    this.activities.set(activity.id, activity);
    return activity;
  }

  // KPI methods
  async getAllKpis(): Promise<KPI[]> {
    return Array.from(this.kpis.values());
  }

  async updateKpi(id: number, updates: Partial<KPI>): Promise<KPI | undefined> {
    const kpi = this.kpis.get(id);
    if (!kpi) return undefined;
    
    const updatedKpi = { ...kpi, ...updates };
    this.kpis.set(id, updatedKpi);
    return updatedKpi;
  }

  // AI Insight methods
  async getAllAiInsights(): Promise<AiInsight[]> {
    return Array.from(this.aiInsights.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getActiveAiInsights(): Promise<AiInsight[]> {
    return Array.from(this.aiInsights.values())
      .filter(insight => insight.priority === "high" || insight.actionRequired)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createAiInsight(insertAiInsight: InsertAiInsight): Promise<AiInsight> {
    const insight: AiInsight = {
      id: this.currentAiInsightId++,
      type: insertAiInsight.type,
      title: insertAiInsight.title,
      description: insertAiInsight.description,
      priority: insertAiInsight.priority ?? "medium",
      actionRequired: insertAiInsight.actionRequired ?? false,
      createdAt: new Date()
    };
    this.aiInsights.set(insight.id, insight);
    return insight;
  }
}

// Database Storage Implementation
export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getAllClients(): Promise<Client[]> {
    return await db.select().from(clients);
  }

  async getClient(id: number): Promise<Client | undefined> {
    const [client] = await db.select().from(clients).where(eq(clients.id, id));
    return client || undefined;
  }

  async createClient(insertClient: InsertClient): Promise<Client> {
    const [client] = await db
      .insert(clients)
      .values(insertClient)
      .returning();
    return client;
  }

  async getAllProjects(): Promise<Project[]> {
    return await db.select().from(projects);
  }

  async getProject(id: number): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project || undefined;
  }

  async getProjectsByClient(clientId: number): Promise<Project[]> {
    return await db.select().from(projects).where(eq(projects.clientId, clientId));
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const [project] = await db
      .insert(projects)
      .values(insertProject)
      .returning();
    return project;
  }

  async updateProject(id: number, updates: Partial<Project>): Promise<Project | undefined> {
    const [project] = await db
      .update(projects)
      .set(updates)
      .where(eq(projects.id, id))
      .returning();
    return project || undefined;
  }

  async getAllAlerts(): Promise<Alert[]> {
    return await db.select().from(alerts).orderBy(alerts.createdAt);
  }

  async getAlertsByProject(projectId: number): Promise<Alert[]> {
    return await db.select().from(alerts).where(eq(alerts.projectId, projectId));
  }

  async getUnreadAlerts(): Promise<Alert[]> {
    return await db.select().from(alerts).where(eq(alerts.isRead, false));
  }

  async createAlert(insertAlert: InsertAlert): Promise<Alert> {
    const [alert] = await db
      .insert(alerts)
      .values(insertAlert)
      .returning();
    return alert;
  }

  async markAlertAsRead(id: number): Promise<void> {
    await db
      .update(alerts)
      .set({ isRead: true })
      .where(eq(alerts.id, id));
  }

  async getAllActivities(): Promise<Activity[]> {
    return await db.select().from(activities).orderBy(activities.createdAt);
  }

  async getActivitiesByProject(projectId: number): Promise<Activity[]> {
    return await db.select().from(activities).where(eq(activities.projectId, projectId));
  }

  async getRecentActivities(limit = 10): Promise<Activity[]> {
    return await db.select().from(activities).orderBy(activities.createdAt).limit(limit);
  }

  async createActivity(insertActivity: InsertActivity): Promise<Activity> {
    const [activity] = await db
      .insert(activities)
      .values(insertActivity)
      .returning();
    return activity;
  }

  async getAllKpis(): Promise<KPI[]> {
    return await db.select().from(kpis);
  }

  async updateKpi(id: number, updates: Partial<KPI>): Promise<KPI | undefined> {
    const [kpi] = await db
      .update(kpis)
      .set(updates)
      .where(eq(kpis.id, id))
      .returning();
    return kpi || undefined;
  }

  async getAllAiInsights(): Promise<AiInsight[]> {
    return await db.select().from(aiInsights).orderBy(aiInsights.createdAt);
  }

  async getActiveAiInsights(): Promise<AiInsight[]> {
    return await db.select().from(aiInsights).where(eq(aiInsights.actionRequired, true));
  }

  async createAiInsight(insertAiInsight: InsertAiInsight): Promise<AiInsight> {
    const [insight] = await db
      .insert(aiInsights)
      .values(insertAiInsight)
      .returning();
    return insight;
  }
}

export const storage = new DatabaseStorage();
