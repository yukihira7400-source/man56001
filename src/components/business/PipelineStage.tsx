"use client";

import { PIPELINE_LABELS } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import type { PipelineStage as StageType } from "@/lib/types";

interface PipelineStageProps {
  stage: StageType;
  value: number;
  count: number;
  children?: React.ReactNode;
}

export function PipelineStage({ stage, value, count, children }: PipelineStageProps) {
  return (
    <div className="flex flex-col gap-3 h-full min-w-[300px] bg-muted/30 rounded-xl p-3 border border-border/50">
      <div className="flex items-center justify-between pb-2 border-b border-border/50">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-sm">{PIPELINE_LABELS[stage]}</h3>
          <span className="bg-muted-foreground/20 text-muted-foreground text-xs px-2 py-0.5 rounded-full font-medium">
            {count}
          </span>
        </div>
        <span className="text-sm font-medium text-primary">
          {formatCurrency(value)}
        </span>
      </div>
      
      <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-1 pb-1">
        {children}
      </div>
    </div>
  );
}
