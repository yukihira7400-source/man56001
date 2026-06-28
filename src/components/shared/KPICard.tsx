"use client";

import { motion } from "framer-motion";
import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from "lucide-react";
import * as Icons from "lucide-react";
import { GlassCard } from "./GlassCard";
import { cn, formatNumber } from "@/lib/utils";
import type { KPIDefinition } from "@/lib/types";

interface KPICardProps {
  kpi: KPIDefinition;
  index?: number;
}

export function KPICard({ kpi, index = 0 }: KPICardProps) {
  // @ts-ignore
  const Icon = Icons[kpi.icon] || Icons.Activity;
  
  const percentageChange = 
    kpi.previous_value === 0 
      ? 100 
      : ((kpi.value - kpi.previous_value) / kpi.previous_value) * 100;

  return (
    <GlassCard 
      hover 
      className="relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <div className={cn(
        "absolute right-0 top-0 h-24 w-24 -translate-y-8 translate-x-8 rounded-full blur-2xl opacity-20",
        `bg-${kpi.color}`
      )} />
      
      <div className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{kpi.name}</p>
          <div className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg bg-background/50",
            `text-${kpi.color}`
          )}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
        
        <div className="mt-4 flex items-baseline gap-2">
          <h2 className="text-3xl font-bold tracking-tight">
            {kpi.unit === 'VND' ? `${formatNumber(kpi.value)}` : formatNumber(kpi.value)}
          </h2>
          {kpi.unit && <span className="text-sm text-muted-foreground">{kpi.unit}</span>}
        </div>
        
        <div className="mt-4 flex items-center gap-2">
          <div className={cn(
            "flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium",
            kpi.trend === 'up' && "bg-success/10 text-success",
            kpi.trend === 'down' && "bg-destructive/10 text-destructive",
            kpi.trend === 'neutral' && "bg-muted text-muted-foreground"
          )}>
            {kpi.trend === 'up' && <ArrowUpIcon className="h-3 w-3" />}
            {kpi.trend === 'down' && <ArrowDownIcon className="h-3 w-3" />}
            {kpi.trend === 'neutral' && <MinusIcon className="h-3 w-3" />}
            <span>{Math.abs(percentageChange).toFixed(1)}%</span>
          </div>
          <p className="text-xs text-muted-foreground">so với kỳ trước</p>
        </div>
      </div>
    </GlassCard>
  );
}
