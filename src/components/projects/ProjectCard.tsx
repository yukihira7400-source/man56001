"use client";

import { motion } from "framer-motion";
import { Users, Calendar, Clock, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { GlassCard } from "@/components/shared/GlassCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import { STATUS_LABELS, PRIORITY_LABELS, type Project } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link href={`/projects/${project.id}/board`}>
        <GlassCard hover className="h-full flex flex-col p-5 cursor-pointer">
          <div className="flex items-start justify-between mb-4">
            <div className="space-y-1">
              <h3 className="font-semibold text-lg hover:text-primary transition-colors">
                {project.name}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {project.description}
              </p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2 -mt-2">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            <StatusBadge status={project.status} label={STATUS_LABELS[project.status]} size="sm" />
            <StatusBadge status={project.priority} label={PRIORITY_LABELS[project.priority]} size="sm" />
          </div>

          <div className="mt-auto space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Tiến độ</span>
                <span className="font-medium text-primary">{project.progress}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                <div 
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-1000",
                    project.progress >= 100 ? "bg-success" : "bg-primary"
                  )}
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground pt-4 border-t border-border/50">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary/70" />
                <span>{formatDate(project.end_date)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-info/70" />
                <span>{project.team.length} thành viên</span>
              </div>
            </div>
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  );
}
