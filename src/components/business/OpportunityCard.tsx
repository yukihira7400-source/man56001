"use client";

import { motion } from "framer-motion";
import { DollarSign, Calendar, User } from "lucide-react";
import { GlassCard } from "@/components/shared/GlassCard";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Opportunity } from "@/lib/types";

interface OpportunityCardProps {
  opportunity: Opportunity;
  index?: number;
}

export function OpportunityCard({ opportunity, index = 0 }: OpportunityCardProps) {
  return (
    <GlassCard 
      hover
      className="p-4 cursor-pointer"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <div className="flex flex-col gap-3">
        <div>
          <h4 className="font-semibold text-sm leading-tight">{opportunity.title}</h4>
          <p className="text-xs text-muted-foreground mt-1">{opportunity.client}</p>
        </div>
        
        <div className="flex items-center gap-2 text-sm font-medium text-primary bg-primary/10 w-fit px-2 py-1 rounded-md">
          <DollarSign className="h-3 w-3" />
          {formatCurrency(opportunity.value)}
        </div>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
          <div className="flex items-center gap-1">
            <User className="h-3 w-3" />
            <span>{opportunity.assignee}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{formatDate(opportunity.expected_close)}</span>
          </div>
        </div>
        
        <div className="mt-2">
          <div className="flex justify-between text-xs mb-1">
            <span>Xác suất thành công</span>
            <span className="font-medium">{opportunity.probability}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-primary h-1.5 rounded-full" 
              style={{ width: `${opportunity.probability}%` }}
            />
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
