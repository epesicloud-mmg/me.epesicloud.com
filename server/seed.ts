import { db } from "./db";
import { users, clients, projects, alerts, activities, kpis, aiInsights } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  try {
    // Clear existing data
    await db.delete(aiInsights);
    await db.delete(activities);
    await db.delete(alerts);
    await db.delete(projects);
    await db.delete(kpis);
    await db.delete(clients);
    await db.delete(users);

    // Insert default user
    const [defaultUser] = await db.insert(users).values({
      username: "john.smith",
      password: "password",
      name: "John Smith",
      role: "Senior Manager",
      initials: "JS"
    }).returning();

    // Insert clients
    const clientsData = [
      { name: "Global Finance Corp", industry: "Financial Services", status: "active" },
      { name: "TechStart Solutions", industry: "Technology", status: "active" },
      { name: "Healthcare Innovations", industry: "Healthcare", status: "active" },
      { name: "Manufacturing Excellence", industry: "Manufacturing", status: "active" }
    ];

    const insertedClients = await db.insert(clients).values(clientsData).returning();

    // Insert projects
    const projectsData = [
      {
        name: "Digital Transformation Initiative",
        clientId: insertedClients[0].id,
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
        clientId: insertedClients[1].id,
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
        clientId: insertedClients[2].id,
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

    const insertedProjects = await db.insert(projects).values(projectsData).returning();

    // Insert KPIs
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

    await db.insert(kpis).values(kpisData);

    // Insert alerts
    const alertsData = [
      {
        projectId: insertedProjects[2].id,
        type: "budget",
        severity: "high",
        title: "Healthcare Innovations - Budget Overrun Risk",
        description: "AI predicts 23% budget overrun by Q3. Immediate attention required.",
        isRead: false
      },
      {
        projectId: insertedProjects[1].id,
        type: "timeline",
        severity: "medium",
        title: "TechStart Solutions - Timeline Delay",
        description: "Key milestone likely to be missed by 2 weeks based on current progress.",
        isRead: false
      },
      {
        projectId: insertedProjects[0].id,
        type: "resource",
        severity: "medium",
        title: "Global Finance Corp - Resource Bottleneck",
        description: "Senior analyst availability dropping below optimal levels.",
        isRead: false
      }
    ];

    await db.insert(alerts).values(alertsData);

    // Insert activities
    const activitiesData = [
      {
        projectId: insertedProjects[2].id,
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
        projectId: insertedProjects[1].id,
        type: "report",
        title: "TechStart Solutions report generated",
        description: "Monthly progress report automatically generated"
      },
      {
        projectId: insertedProjects[0].id,
        type: "team",
        title: "New team member added to Global Finance Corp",
        description: "Senior consultant joined the project team"
      },
      {
        projectId: insertedProjects[2].id,
        type: "risk",
        title: "Risk alert triggered for Healthcare Project",
        description: "Budget variance detected requiring attention"
      }
    ];

    await db.insert(activities).values(activitiesData);

    // Insert AI insights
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

    await db.insert(aiInsights).values(insightsData);

    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

// Run seed if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seed().then(() => process.exit(0)).catch(() => process.exit(1));
}

export { seed };