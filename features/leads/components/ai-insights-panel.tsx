import { Sparkles } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Lead } from "@/types/domain";

function conversionLikelihood(lead: Lead): number {
  let score = 45;
  if (lead.insurance.eligible) score += 20;
  if (lead.referralChannel === "Internal" || lead.referralChannel === "Referral") score += 15;
  if (lead.priority === "urgent") score += 5;
  if (["scheduled", "completed", "qualified"].includes(lead.stage)) score += 15;
  if (lead.stage === "lost") score = 5;
  return Math.min(score, 96);
}

export function AiInsightsPanel({ lead }: { lead: Lead }) {
  const likelihood = conversionLikelihood(lead);
  return (
    <Card className="border-brand/40 bg-gradient-to-br from-brand-soft to-surface">
      <CardHeader className="border-none">
        <CardTitle className="flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-brand-600" /> AI Insights
        </CardTitle>
      </CardHeader>
      <div className="px-4 pb-4">
        <div className="flex justify-between text-[12.6px] mb-1.5">
          <span>Likely to convert</span>
          <b>{likelihood}%</b>
        </div>
        <Progress value={likelihood} className="mb-3.5" />
        <p className="text-[12.8px] mb-2">
          <b>Suggested next action:</b>{" "}
          {lead.stage === "new"
            ? "Call before 5 PM — highest historical response window for this source."
            : lead.stage === "attempted"
              ? "Try a different channel — email or SMS often reaches leads after 2 failed calls."
              : "Confirm insurance and offer the next open consult slot."}
        </p>
        <p className="text-[12.8px] text-ink-soft">
          Similar leads converted after the 2nd follow-up attempt within 48 hours.
        </p>
      </div>
    </Card>
  );
}
