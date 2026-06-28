import { ProjectCard } from "@/components/projects/ProjectCard";
import { demoProjects } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Quản Lý Dự Án</h1>
          <p className="text-muted-foreground">
            Theo dõi tất cả dự án, tiến độ và khối lượng công việc.
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Dự án mới
        </Button>
      </div>

      <div className="flex gap-4 mb-2">
        <Button variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">Tất cả</Button>
        <Button variant="ghost">Đang thực hiện</Button>
        <Button variant="ghost">Hoàn thành</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {demoProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
