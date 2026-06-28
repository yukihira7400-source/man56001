import { FileUpload } from "@/components/analytics/FileUpload";
import { GlassCard } from "@/components/shared/GlassCard";
import { BarChart3, TrendingUp, Sparkles, FileText } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Phân Tích Dữ Liệu</h1>
        <p className="text-muted-foreground">
          Tải lên dữ liệu kinh doanh của bạn. AI sẽ tự động phân tích và tạo dashboard tương tác.
        </p>
      </div>

      {/* Upload Section */}
      <FileUpload />

      {/* Features Overview */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-6">Tính năng phân tích</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <GlassCard className="p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
              <BarChart3 className="h-5 w-5" />
            </div>
            <h3 className="font-medium mb-2">Tạo Biểu Đồ Tự Động</h3>
            <p className="text-sm text-muted-foreground">
              Tự động nhận diện dữ liệu thời gian, doanh thu, danh mục để tạo biểu đồ phù hợp nhất.
            </p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-info/10 text-info mb-4">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="font-medium mb-2">Gemini AI Insights</h3>
            <p className="text-sm text-muted-foreground">
              Phát hiện điểm bất thường, tìm ra xu hướng ẩn và đưa ra đề xuất kinh doanh tự động.
            </p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10 text-warning mb-4">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h3 className="font-medium mb-2">Dự Báo Tương Lai</h3>
            <p className="text-sm text-muted-foreground">
              Dự báo doanh thu và xu hướng trong các quý tiếp theo dựa trên dữ liệu lịch sử.
            </p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success mb-4">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="font-medium mb-2">Báo Cáo Điều Hành</h3>
            <p className="text-sm text-muted-foreground">
              Xuất báo cáo PDF/Excel với ngôn ngữ tự nhiên tóm tắt các phát hiện quan trọng.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
