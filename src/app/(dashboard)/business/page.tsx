import { OpportunityCard } from "@/components/business/OpportunityCard";
import { PipelineStage } from "@/components/business/PipelineStage";
import { OKRProgress } from "@/components/business/OKRProgress";
import { GlassCard } from "@/components/shared/GlassCard";
import { 
  demoOpportunities, 
  demoOKRs, 
  pipelineRevenueData 
} from "@/lib/demo-data";
import { formatCurrency } from "@/lib/utils";
import type { PipelineStage as StageType } from "@/lib/types";

export default function BusinessPage() {
  const stages: StageType[] = ['lead', 'qualified', 'proposal', 'negotiation', 'closed_won'];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Phát Triển Kinh Doanh</h1>
        <p className="text-muted-foreground">
          Quản lý cơ hội, theo dõi pipeline và mục tiêu OKR.
        </p>
      </div>

      {/* Revenue Summary */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {pipelineRevenueData.slice(0, 4).map((data, index) => (
          <GlassCard key={data.stage} className="p-6">
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Giá trị - {data.stage}</h4>
            <div className="text-2xl font-bold">{formatCurrency(data.value * 1_000_000)}</div>
            <p className="text-xs text-muted-foreground mt-1">{data.count} cơ hội</p>
          </GlassCard>
        ))}
      </div>

      {/* Pipeline Board */}
      <div className="rounded-xl border bg-card shadow-sm glass overflow-hidden flex flex-col">
        <div className="p-4 md:p-6 border-b flex items-center justify-between">
          <h2 className="text-lg font-semibold">Pipeline Cơ Hội</h2>
        </div>
        <div className="p-4 md:p-6 overflow-x-auto">
          <div className="flex gap-4 min-h-[500px]">
            {stages.map(stage => {
              const stageOpps = demoOpportunities.filter(o => o.stage === stage);
              const stageValue = stageOpps.reduce((sum, o) => sum + o.value, 0);
              
              return (
                <PipelineStage 
                  key={stage} 
                  stage={stage} 
                  value={stageValue} 
                  count={stageOpps.length}
                >
                  {stageOpps.map((opp, index) => (
                    <OpportunityCard key={opp.id} opportunity={opp} index={index} />
                  ))}
                </PipelineStage>
              );
            })}
          </div>
        </div>
      </div>

      {/* OKRs */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Mục tiêu & Kết quả (OKRs)</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {demoOKRs.map((okr, index) => (
            <OKRProgress key={okr.id} okr={okr} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
