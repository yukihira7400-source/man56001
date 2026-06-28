"use client";

import { motion } from "framer-motion";
import { CheckCircle2, GitPullRequest, Target, MessageSquare, AlertCircle, Bug } from "lucide-react";
import { formatRelativeTime } from "@/lib/utils";

interface ActivityFeedProps {
  data: any[];
}

export function ActivityFeed({ data }: ActivityFeedProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'task_completed': return <CheckCircle2 className="h-4 w-4 text-success" />;
      case 'pr_created': return <GitPullRequest className="h-4 w-4 text-info" />;
      case 'opportunity_added': return <Target className="h-4 w-4 text-primary" />;
      case 'comment': return <MessageSquare className="h-4 w-4 text-muted-foreground" />;
      case 'status_changed': return <AlertCircle className="h-4 w-4 text-warning" />;
      case 'bug_reported': return <Bug className="h-4 w-4 text-destructive" />;
      default: return <AlertCircle className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="space-y-4">
      {data.map((item, index) => (
        <motion.div 
          key={item.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="flex gap-4"
        >
          <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-background border shadow-sm">
            {getIcon(item.type)}
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm">
              <span className="font-semibold">{item.user}</span> đã {item.action} <span className="font-medium text-primary">{item.target}</span>
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>{item.project}</span>
              <span>•</span>
              <span>{formatRelativeTime(item.time)}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
