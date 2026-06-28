import { KanbanBoard } from "@/components/projects/KanbanBoard";
import { demoTasks, demoProjects } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { STATUS_LABELS } from "@/lib/types";
import { Plus, Users, Calendar, LayoutGrid, List, GanttChart } from "lucide-react";

export default async function ProjectBoardPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const project = demoProjects.find(p => p.id === resolvedParams.id) || demoProjects[0];
  const tasks = demoTasks.filter(t => t.project_id === resolvedParams.id);
  
  // Provide some default tasks if project has none in demo data
  const projectTasks = tasks.length > 0 ? tasks : demoTasks;

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)]">
      {/* Project Header */}
      <div className="flex flex-col gap-4 mb-6 shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold tracking-tight">{project.name}</h1>
              <StatusBadge status={project.status} label={STATUS_LABELS[project.status]} />
            </div>
            <p className="text-muted-foreground text-sm max-w-2xl">
              {project.description}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Users className="h-4 w-4 mr-2" />
              Team
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Công việc
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-border/50 pb-4">
          <div className="flex gap-1">
            <Button variant="secondary" size="sm" className="bg-primary/10 text-primary">
              <LayoutGrid className="h-4 w-4 mr-2" />
              Bảng Kanban
            </Button>
            <Button variant="ghost" size="sm">
              <List className="h-4 w-4 mr-2" />
              Danh sách
            </Button>
            <Button variant="ghost" size="sm">
              <GanttChart className="h-4 w-4 mr-2" />
              Timeline
            </Button>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>Deadline: 30/06/2025</span>
            </div>
            <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="h-7 w-7 rounded-full border-2 border-background bg-gradient-to-tr from-primary to-purple-500" />
              ))}
              <div className="h-7 w-7 rounded-full border-2 border-background bg-muted flex items-center justify-center text-xs font-medium">
                +2
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kanban Board Area */}
      <div className="flex-1 overflow-hidden">
        <KanbanBoard tasks={projectTasks} />
      </div>
    </div>
  );
}
