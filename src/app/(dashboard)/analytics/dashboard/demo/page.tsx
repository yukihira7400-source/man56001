import { GlassCard } from "@/components/shared/GlassCard";
import { KPICard } from "@/components/shared/KPICard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { ProjectStatusChart } from "@/components/dashboard/ProjectStatusChart";
import { revenueChartData, projectStatusData } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Download, Sparkles, Share2 } from "lucide-react";
import Link from "next/link";

export default function AutoDashboardDemoPage() {
  const customKpis = [
    { id: '1', title: 'Tổng Doanh Thu Phân Tích', value: '45.2 Tỷ VND', trend: '+12.5%', trendType: 'up' as const },
    { id: '2', title: 'Tỷ Lệ Tăng Trưởng', value: '18.4%', trend: '+2.1%', trendType: 'up' as const },
    { id: '3', title: 'Điểm Bất Thường (AI)', value: '3 điểm', trend: 'Cần chú ý', trendType: 'down' as const },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Link href="/analytics" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Phân tích
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-sm font-medium">Báo cáo tự động từ file tải lên</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">AI Dashboard: data_thang_6.xlsx</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Share2 className="h-4 w-4 mr-2" />
            Chia sẻ
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Xuất Báo Cáo
          </Button>
        </div>
      </div>

      {/* AI Insights Banner */}
      <GlassCard className="p-5 bg-primary/5 border-primary/20">
        <div className="flex gap-4 items-start">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary mt-1">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-primary">Gemini Insight Đã Phát Hiện</h3>
            <p className="text-sm text-muted-foreground">
              Dữ liệu tải lên cho thấy doanh thu tháng 5 giảm nhẹ 2.4% so với tháng 4 ở khu vực phía Nam. Tuy nhiên, tỷ lệ chuyển đổi khách hàng tiềm năng đã tăng 15% trong tuần qua. Dự báo tháng tới doanh thu sẽ phục hồi mạnh mẽ.
            </p>
          </div>
        </div>
      </GlassCard>

      {/* KPI Row */}
      <div className="grid gap-4 md:grid-cols-3">
        {customKpis.map((kpi, index) => (
          <KPICard key={kpi.id} kpi={kpi} index={index} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 rounded-xl border bg-card p-6 shadow-sm glass">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Phân Tích Doanh Thu Chi Tiết</h3>
          </div>
          <div className="h-[350px]">
            <RevenueChart data={revenueChartData} />
          </div>
        </div>

        <div className="col-span-3 rounded-xl border bg-card p-6 shadow-sm glass">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Phân Bổ Nguồn Lực</h3>
          </div>
          <div className="h-[350px]">
            <ProjectStatusChart data={projectStatusData} />
          </div>
        </div>
      </div>
    </div>
  );
}
