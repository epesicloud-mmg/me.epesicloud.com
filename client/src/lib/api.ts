import { apiRequest } from "./queryClient";

export interface DashboardOverview {
  portfolioHealth: {
    score: number;
    totalProjects: number;
    healthyProjects: number;
  };
  criticalAlerts: any[];
  kpis: any[];
  recentActivities: any[];
  aiInsights: any[];
}

export interface PerformanceData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string;
    backgroundColor: string;
  }[];
}

export const dashboardApi = {
  getOverview: async (): Promise<DashboardOverview> => {
    const response = await apiRequest("GET", "/api/dashboard/overview");
    return response.json();
  },

  getPerformanceData: async (): Promise<PerformanceData> => {
    const response = await apiRequest("GET", "/api/performance-data");
    return response.json();
  }
};

export const projectsApi = {
  getAll: async () => {
    const response = await apiRequest("GET", "/api/projects");
    return response.json();
  },

  getById: async (id: number) => {
    const response = await apiRequest("GET", `/api/projects/${id}`);
    return response.json();
  },

  create: async (project: any) => {
    const response = await apiRequest("POST", "/api/projects", project);
    return response.json();
  }
};

export const clientsApi = {
  getAll: async () => {
    const response = await apiRequest("GET", "/api/clients");
    return response.json();
  },

  create: async (client: any) => {
    const response = await apiRequest("POST", "/api/clients", client);
    return response.json();
  }
};

export const alertsApi = {
  getAll: async () => {
    const response = await apiRequest("GET", "/api/alerts");
    return response.json();
  },

  markAsRead: async (id: number) => {
    const response = await apiRequest("PATCH", `/api/alerts/${id}/read`);
    return response.json();
  }
};

export const activitiesApi = {
  getRecent: async (limit = 10) => {
    const response = await apiRequest("GET", `/api/activities?limit=${limit}`);
    return response.json();
  }
};

export const aiInsightsApi = {
  getAll: async () => {
    const response = await apiRequest("GET", "/api/ai-insights");
    return response.json();
  },

  create: async (insight: any) => {
    const response = await apiRequest("POST", "/api/ai-insights", insight);
    return response.json();
  }
};
