import { KPICard } from "@/components/shared/KPICard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { ProjectStatusChart } from "@/components/dashboard/ProjectStatusChart";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { AIInsights } from "@/components/dashboard/AIInsights";
import { 
  kpiData, 
  revenueChartData, 
  projectStatusData, 
  activityFeed, 
  aiInsights 
} from "@/lib/demo-data";
import { getGreeting } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">{getGreeting()}, Admin</h1>
        <p className="text-muted-foreground">
          Dưới đây là tổng quan tình hình kinh doanh ngày hôm nay.
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {kpiData.map((kpi, index) => (
          <KPICard key={kpi.id} kpi={kpi} index={index} />
        ))}
      </div>

      {/* Main Charts Area */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 flex flex-col gap-6">
          <div className="rounded-xl border bg-card p-6 shadow-sm glass flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Doanh thu & Lợi nhuận</h3>
            </div>
            <div className="h-[300px] w-full">
              <RevenueChart data={revenueChartData} />
            </div>
          </div>

          <div className="rounded-xl border bg-card p-6 shadow-sm glass flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Gợi ý AI (Copilot Insights)</h3>
            </div>
            <AIInsights data={aiInsights} />
          </div>
        </div>

        <div className="col-span-3 flex flex-col gap-6">
          <div className="rounded-xl border bg-card p-6 shadow-sm glass flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Trạng thái dự án</h3>
            </div>
            <div className="h-[250px] w-full">
              <ProjectStatusChart data={projectStatusData} />
            </div>
          </div>

          <div className="rounded-xl border bg-card p-6 shadow-sm glass flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Hoạt động gần đây</h3>
            </div>
            <ActivityFeed data={activityFeed} />
          </div>
        </div>
      </div>
    </div>
  );
}
