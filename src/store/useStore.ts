import { create } from 'zustand';

interface AnalyticsData {
  value: number;
  time: string;
}

interface DashboardState {
  stats: {
    revenue: number;
    users: number;
    sales: number;
    performance: number;
  };
  charts: {
    revenueHistory: AnalyticsData[];
    userActivity: AnalyticsData[];
  };
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  updateStats: () => void;
}

export const useStore = create<DashboardState>((set) => ({
  stats: {
    revenue: 128430,
    users: 2450,
    sales: 1240,
    performance: 98,
  },
  charts: {
    revenueHistory: Array.from({ length: 7 }, (_, i) => ({
      value: Math.floor(Math.random() * 5000) + 2000,
      time: `Day ${i + 1}`,
    })),
    userActivity: Array.from({ length: 7 }, (_, i) => ({
      value: Math.floor(Math.random() * 200) + 100,
      time: `Day ${i + 1}`,
    })),
  },
  isSidebarOpen: true,
  setSidebarOpen: (open) => set({ isSidebarOpen: open }),
  updateStats: () => set((state) => ({
    stats: {
      ...state.stats,
      revenue: state.stats.revenue + Math.floor(Math.random() * 100),
      users: state.stats.users + Math.floor(Math.random() * 5),
    }
  })),
}));
