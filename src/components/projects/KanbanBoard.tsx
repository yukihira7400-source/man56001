"use client";

import { useState } from "react";
import { DndContext, DragOverlay, closestCorners, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CheckSquare, Clock, AlignLeft } from "lucide-react";
import { GlassCard } from "@/components/shared/GlassCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatDate } from "@/lib/utils";
import { TASK_STATUS_LABELS, PRIORITY_LABELS, type Task, type TaskStatus } from "@/lib/types";

// --- Task Card Component ---
interface TaskCardProps {
  task: Task;
  isDragging?: boolean;
}

export function TaskCard({ task, isDragging }: TaskCardProps) {
  return (
    <GlassCard 
      className={`p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow ${isDragging ? 'opacity-50' : ''}`}
    >
      <div className="flex justify-between items-start mb-2">
        <StatusBadge status={task.priority} label={PRIORITY_LABELS[task.priority]} size="sm" />
        {task.assignee_name && (
          <div className="h-6 w-6 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-[10px] text-white font-bold" title={task.assignee_name}>
            {task.assignee_name.charAt(0)}
          </div>
        )}
      </div>
      
      <h4 className="font-medium text-sm mb-1">{title}</h4>
      
      <div className="flex items-center gap-3 text-xs text-muted-foreground mt-3">
        {task.subtasks?.length > 0 && (
          <div className="flex items-center gap-1">
            <CheckSquare className="h-3 w-3" />
            <span>
              {task.subtasks.filter(s => s.completed).length}/{task.subtasks.length}
            </span>
          </div>
        )}
        
        {task.description && (
          <div className="flex items-center gap-1">
            <AlignLeft className="h-3 w-3" />
          </div>
        )}

        {task.due_date && (
          <div className="flex items-center gap-1 ml-auto">
            <Clock className="h-3 w-3" />
            <span>{formatDate(task.due_date).substring(0, 5)}</span>
          </div>
        )}
      </div>
    </GlassCard>
  );
}

// --- Kanban Column Component ---
function KanbanColumn({ title, tasks, status, id }: { title: string, tasks: Task[], status: string, id: string }) {
  return (
    <div className="flex flex-col bg-muted/30 rounded-xl p-3 border border-border/50 min-w-[320px] max-w-[320px] h-full">
      <div className="flex items-center justify-between mb-4 px-1">
        <h3 className="font-semibold text-sm">{title}</h3>
        <span className="bg-muted-foreground/20 text-muted-foreground text-xs px-2 py-0.5 rounded-full font-medium">
          {tasks.length}
        </span>
      </div>
      
      <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-1 pb-1">
        <SortableContext id={id} items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <SortableTask key={task.id} task={task} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}

// --- Sortable Task Wrapper ---
function SortableTask({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskCard task={task} isDragging={isDragging} />
    </div>
  );
}

// --- Main Board Component ---
interface KanbanBoardProps {
  tasks: Task[];
}

const COLUMNS: { id: TaskStatus; title: string }[] = [
  { id: 'todo', title: 'Cần làm' },
  { id: 'in_progress', title: 'Đang làm' },
  { id: 'review', title: 'Đang xem xét' },
  { id: 'done', title: 'Hoàn thành' }
];

export function KanbanBoard({ tasks: initialTasks }: KanbanBoardProps) {
  const [tasks, setTasks] = useState(initialTasks);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragStart = (event: any) => {
    const { active } = event;
    setActiveTask(tasks.find(t => t.id === active.id) || null);
  };

  const handleDragOver = (event: any) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveTask = active.data.current?.sortable?.containerId;
    const isOverTask = over.data.current?.sortable?.containerId;
    
    // Complex drag and drop logic would go here. 
    // For this UI mockup, we will simplify.
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    setActiveTask(null);
    
    if (!over) return;
    
    // In a real app, we would update the backend here
    const activeTask = tasks.find(t => t.id === active.id);
    const overColumnId = over.data.current?.sortable?.containerId || over.id;
    
    if (activeTask && COLUMNS.map(c => c.id).includes(overColumnId)) {
      setTasks(tasks.map(t => 
        t.id === activeTask.id ? { ...t, status: overColumnId as TaskStatus } : t
      ));
    }
  };

  return (
    <DndContext 
      sensors={sensors} 
      collisionDetection={closestCorners} 
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 h-full overflow-x-auto pb-4">
        {COLUMNS.map(col => (
          <KanbanColumn 
            key={col.id} 
            id={col.id}
            title={col.title} 
            status={col.id}
            tasks={tasks.filter(t => t.status === col.id)} 
          />
        ))}
      </div>
      
      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
