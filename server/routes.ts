import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProjectSchema, insertClientSchema, insertAlertSchema, insertActivitySchema, insertAiInsightSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard endpoints
  app.get("/api/dashboard/overview", async (req, res) => {
    try {
      const [projects, alerts, kpis, activities, insights] = await Promise.all([
        storage.getAllProjects(),
        storage.getUnreadAlerts(),
        storage.getAllKpis(),
        storage.getRecentActivities(5),
        storage.getActiveAiInsights()
      ]);

      // Calculate portfolio health score
      const totalProjects = projects.length;
      const avgHealthScore = totalProjects > 0 
        ? Math.round(projects.reduce((sum, p) => sum + p.healthScore, 0) / totalProjects)
        : 0;

      res.json({
        portfolioHealth: {
          score: avgHealthScore,
          totalProjects,
          healthyProjects: projects.filter(p => p.healthScore >= 80).length
        },
        criticalAlerts: alerts.filter(a => a.severity === 'high').slice(0, 3),
        kpis,
        recentActivities: activities,
        aiInsights: insights.slice(0, 3)
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard overview" });
    }
  });

  // Projects endpoints
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getAllProjects();
      const clients = await storage.getAllClients();
      
      const projectsWithClients = projects.map(project => {
        const client = clients.find(c => c.id === project.clientId);
        return { ...project, client };
      });

      res.json(projectsWithClients);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const project = await storage.getProject(id);
      
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }

      const client = await storage.getClient(project.clientId);
      res.json({ ...project, client });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const validatedData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(validatedData);
      res.status(201).json(project);
    } catch (error) {
      res.status(400).json({ message: "Invalid project data" });
    }
  });

  // Clients endpoints
  app.get("/api/clients", async (req, res) => {
    try {
      const clients = await storage.getAllClients();
      res.json(clients);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch clients" });
    }
  });

  app.post("/api/clients", async (req, res) => {
    try {
      const validatedData = insertClientSchema.parse(req.body);
      const client = await storage.createClient(validatedData);
      res.status(201).json(client);
    } catch (error) {
      res.status(400).json({ message: "Invalid client data" });
    }
  });

  // Alerts endpoints
  app.get("/api/alerts", async (req, res) => {
    try {
      const alerts = await storage.getAllAlerts();
      const projects = await storage.getAllProjects();
      
      const alertsWithProjects = alerts.map(alert => {
        const project = projects.find(p => p.id === alert.projectId);
        return { ...alert, project };
      });

      res.json(alertsWithProjects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch alerts" });
    }
  });

  app.patch("/api/alerts/:id/read", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.markAlertAsRead(id);
      res.json({ message: "Alert marked as read" });
    } catch (error) {
      res.status(500).json({ message: "Failed to mark alert as read" });
    }
  });

  // Activities endpoints
  app.get("/api/activities", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const activities = await storage.getRecentActivities(limit);
      const projects = await storage.getAllProjects();
      
      const activitiesWithProjects = activities.map(activity => {
        const project = projects.find(p => p.id === activity.projectId);
        return { ...activity, project };
      });

      res.json(activitiesWithProjects);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch activities" });
    }
  });

  // KPIs endpoints
  app.get("/api/kpis", async (req, res) => {
    try {
      const kpis = await storage.getAllKpis();
      res.json(kpis);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch KPIs" });
    }
  });

  // AI Insights endpoints
  app.get("/api/ai-insights", async (req, res) => {
    try {
      const insights = await storage.getAllAiInsights();
      res.json(insights);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch AI insights" });
    }
  });

  app.post("/api/ai-insights", async (req, res) => {
    try {
      const validatedData = insertAiInsightSchema.parse(req.body);
      const insight = await storage.createAiInsight(validatedData);
      res.status(201).json(insight);
    } catch (error) {
      res.status(400).json({ message: "Invalid AI insight data" });
    }
  });

  // Performance data endpoint (for charts)
  app.get("/api/performance-data", async (req, res) => {
    try {
      // Generate sample performance data for the last 6 months
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      const portfolioPerformance = [75, 79, 82, 81, 85, 87];
      const industryBenchmark = [70, 72, 74, 76, 78, 80];

      res.json({
        labels: months,
        datasets: [
          {
            label: 'Portfolio Performance',
            data: portfolioPerformance,
            borderColor: '#FF6900',
            backgroundColor: 'rgba(255, 105, 0, 0.1)',
          },
          {
            label: 'Industry Benchmark',
            data: industryBenchmark,
            borderColor: '#004C97',
            backgroundColor: 'rgba(0, 76, 151, 0.1)',
          }
        ]
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch performance data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
