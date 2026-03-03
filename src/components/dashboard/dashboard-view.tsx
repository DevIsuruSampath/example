"use client";

import { useForm } from "react-hook-form";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/trpc/react";

type InviteFormValues = {
  email: string;
};

export function DashboardView(): React.JSX.Element {
  const { data: kpis } = trpc.dashboard.kpis.useQuery();
  const { data: metricsSeries } = trpc.dashboard.metricsSeries.useQuery();

  const { register, handleSubmit, reset } = useForm<InviteFormValues>({
    defaultValues: { email: "" }
  });

  const submitInvite = (values: InviteFormValues): void => {
    toast.success(`Invitation sent to ${values.email}`);
    reset();
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">MRR</p>
          <p className="mt-2 text-3xl font-bold">${kpis?.mrr.toLocaleString() ?? "-"}</p>
          <p className="mt-1 text-xs text-emerald-600">+12.8% month over month</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">Active Users</p>
          <p className="mt-2 text-3xl font-bold">{kpis?.activeUsers.toLocaleString() ?? "-"}</p>
          <p className="mt-1 text-xs text-emerald-600">+6.4% this week</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">Churn Rate</p>
          <p className="mt-2 text-3xl font-bold">{kpis?.churnRate ?? "-"}%</p>
          <p className="mt-1 text-xs text-emerald-600">-0.21% this month</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">Conversion</p>
          <p className="mt-2 text-3xl font-bold">{kpis?.conversionRate ?? "-"}%</p>
          <p className="mt-1 text-xs text-emerald-600">+0.45% this quarter</p>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Card className="p-5">
          <h2 className="text-base font-semibold">Growth Overview</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Users and revenue trend across the last 6 months.
          </p>
          <div className="mt-5 h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={metricsSeries ?? []}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" tickLine={false} axisLine={false} />
                <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} />
                <Tooltip />
                <Line yAxisId="left" type="monotone" dataKey="users" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="hsl(var(--accent))" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="text-base font-semibold">Quick Invite</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Use react-hook-form to invite a teammate.
          </p>
          <form className="mt-5 space-y-3" onSubmit={handleSubmit(submitInvite)}>
            <label className="block text-sm font-medium" htmlFor="email">
              Work email
            </label>
            <input
              id="email"
              type="email"
              className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="name@company.com"
              {...register("email", { required: true })}
            />
            <Button className="w-full" type="submit">
              Send invite
            </Button>
          </form>
        </Card>
      </section>
    </div>
  );
}
