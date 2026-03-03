import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const dashboardRouter = createTRPCRouter({
  kpis: publicProcedure.query(() => ({
    mrr: 184200,
    activeUsers: 42918,
    churnRate: 1.72,
    conversionRate: 4.86
  })),
  metricsSeries: publicProcedure.query(() => [
    { month: "Jan", users: 28000, revenue: 122000 },
    { month: "Feb", users: 30100, revenue: 132500 },
    { month: "Mar", users: 32540, revenue: 141100 },
    { month: "Apr", users: 35200, revenue: 151300 },
    { month: "May", users: 38840, revenue: 166900 },
    { month: "Jun", users: 42918, revenue: 184200 }
  ])
});
