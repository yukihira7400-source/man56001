import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  label: string;
  className?: string;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, label, className, size = 'md' }: StatusBadgeProps) {
  const getStatusColor = () => {
    switch (status) {
      // Projects & Tasks
      case 'completed':
      case 'done':
      case 'closed_won':
        return 'bg-success/15 text-success border-success/20';
      
      case 'in_progress':
      case 'active':
        return 'bg-primary/15 text-primary border-primary/20';
      
      case 'planning':
      case 'todo':
      case 'lead':
        return 'bg-info/15 text-info border-info/20';
      
      case 'review':
      case 'proposal':
      case 'negotiation':
      case 'qualified':
        return 'bg-warning/15 text-warning-foreground border-warning/20';
      
      case 'on_hold':
      case 'backlog':
        return 'bg-muted text-muted-foreground border-border';
        
      case 'cancelled':
      case 'closed_lost':
        return 'bg-destructive/15 text-destructive border-destructive/20';

      // Priorities
      case 'critical':
        return 'bg-destructive/15 text-destructive border-destructive/20';
      case 'high':
        return 'bg-warning/15 text-warning-foreground border-warning/20';
      case 'medium':
        return 'bg-info/15 text-info border-info/20';
      case 'low':
        return 'bg-muted text-muted-foreground border-border';

      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-medium",
        size === 'sm' ? "px-2 py-0.5 text-xs" : "px-2.5 py-0.5 text-sm",
        getStatusColor(),
        className
      )}
    >
      {label}
    </span>
  );
}
