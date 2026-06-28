import { DocumentCard } from "@/components/documents/DocumentCard";
import { demoDocuments } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Plus, Search, Filter } from "lucide-react";

export default function DocumentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Trung Tâm Tài Liệu</h1>
          <p className="text-muted-foreground">
            Quản lý tập trung mọi tài liệu, hợp đồng, biên bản của doanh nghiệp.
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Tải lên
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            placeholder="Tìm kiếm tài liệu bằng AI..."
            className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-4 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
          <Button variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 shrink-0">
            Gần đây
          </Button>
          <Button variant="ghost" className="shrink-0">Kinh doanh</Button>
          <Button variant="ghost" className="shrink-0">Kỹ thuật</Button>
          <Button variant="ghost" className="shrink-0">Hợp đồng</Button>
          <Button variant="outline" size="icon" className="shrink-0 ml-auto sm:ml-0">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {demoDocuments.map((doc, index) => (
          <DocumentCard key={doc.id} document={doc} index={index} />
        ))}
      </div>
    </div>
  );
}
