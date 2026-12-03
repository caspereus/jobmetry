export type AdminMonthCount = {
  month: string;
  count: number;
};

export type AdminRecentUser = {
  email: string | null;
  lastSignInAt: string | null;
  applicationCount: number;
  lastApplicationAt: string | null;
};

export type AdminMetrics = {
  weeklyActiveUsers: number;
  monthlyActiveUsers: number;
  monthlyApplications: number;
  totalUsers: number;
  usersWithApplications: number;
  totalApplications: number;
  applicationsByMonth: AdminMonthCount[];
  recentUsers: AdminRecentUser[];
};
