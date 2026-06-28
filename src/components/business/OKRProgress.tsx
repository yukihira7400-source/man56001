"use client";

import { motion } from "framer-motion";
import { Target, User } from "lucide-react";
import { GlassCard } from "@/components/shared/GlassCard";
import { cn } from "@/lib/utils";
import type { OKR } from "@/lib/types";

interface OKRProgressProps {
  okr: OKR;
  index?: number;
}

export function OKRProgress({ okr, index = 0 }: OKRProgressProps) {
  return (
    <GlassCard 
      className="p-5"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-3 items-start">
          <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-lg leading-tight">{okr.objective}</h3>
            <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
              <span className="bg-muted px-2 py-0.5 rounded text-xs font-medium">{okr.quarter}</span>
              <div className="flex items-center gap-1">
                <User className="h-3 w-3" />
                <span>{okr.owner}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-3xl font-bold tracking-tight text-primary">{okr.progress}%</span>
          <span className="text-xs text-muted-foreground">Tiến độ tổng thể</span>
        </div>
      </div>
      
      <div className="space-y-4 mt-6">
        <h4 className="text-sm font-semibold border-b pb-2">Kết quả then chốt (Key Results)</h4>
        {okr.key_results.map((kr, krIndex) => {
          const progress = (kr.current / kr.target) * 100;
          return (
            <div key={kr.id} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{kr.title}</span>
                <span className="text-muted-foreground">
                  {kr.current} / {kr.target} {kr.unit}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 1, delay: 0.2 + (krIndex * 0.1) }}
                  className={cn(
                    "h-2 rounded-full",
                    progress >= 100 ? "bg-success" : 
                    progress >= 50 ? "bg-primary" : "bg-warning"
                  )}
                />
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
