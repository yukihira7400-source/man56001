"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";

interface AIInsightsProps {
  data: any[];
}

export function AIInsights({ data }: AIInsightsProps) {
  return (
    <div className="space-y-4">
      {data.map((insight, index) => {
        // @ts-ignore
        const Icon = Icons[insight.icon] || Icons.Lightbulb;
        
        return (
          <motion.div 
            key={insight.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={cn(
              "flex gap-4 rounded-lg border p-4 transition-all hover:shadow-md",
              insight.type === 'positive' && "bg-success/5 border-success/20",
              insight.type === 'warning' && "bg-warning/5 border-warning/20",
              insight.type === 'info' && "bg-info/5 border-info/20",
            )}
          >
            <div className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
              insight.type === 'positive' && "bg-success/20 text-success",
              insight.type === 'warning' && "bg-warning/20 text-warning",
              insight.type === 'info' && "bg-info/20 text-info",
            )}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold">{insight.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
