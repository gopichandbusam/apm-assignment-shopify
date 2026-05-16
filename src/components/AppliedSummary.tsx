import {RotateCcw} from "lucide-react";
import {ConfidenceBadge} from "@/components/Badges";
import {Button} from "@/components/Button";
import type {PackageDetails} from "@/components/PackageForm";
import type {ConfidenceLevel} from "@/lib/shipping";
import {formatMoney} from "@/lib/shipping";

export function AppliedSummary({
  rate,
  threshold,
  packageDetails,
  packageConfirmed,
  confidence
}: {
  rate: number;
  threshold: number;
  packageDetails: PackageDetails;
  packageConfirmed: boolean;
  confidence: ConfidenceLevel;
}) {
  const packageLabel = packageConfirmed
    ? `${packageDetails.type}, ${packageDetails.length} x ${packageDetails.width} x ${packageDetails.height} in`
    : "Temporary estimate";

  return (
    <div className="rounded-lg border border-shopify-border bg-white p-5 shadow-admin">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold">Applied to General shipping profile</h3>
        <ConfidenceBadge level={confidence} />
      </div>
      <dl className="grid gap-3 md:grid-cols-2">
        <SummaryItem label="Zone" value="United States" />
        <SummaryItem label="Standard shipping selected" value={formatMoney(rate)} />
        <SummaryItem label="Free shipping threshold" value={formatMoney(threshold)} />
        <SummaryItem label="Package used for estimate" value={packageLabel} />
      </dl>
    </div>
  );
}

export function UndoBanner({onUndo}: {onUndo: () => void}) {
  return (
    <div className="rounded-lg border border-[#E1B878] bg-[#FFF8DB] p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <RotateCcw className="mt-0.5 h-5 w-5 shrink-0 text-shopify-yellow" />
          <div>
            <div className="text-sm font-semibold">Need to back out?</div>
            <div className="mt-0.5 text-sm text-[#5F4200]">
              Undo removes the starter rates and returns you to the setup preview.
            </div>
          </div>
        </div>
        <Button onClick={onUndo} variant="danger">
          Undo setup
        </Button>
      </div>
    </div>
  );
}

function SummaryItem({label, value}: {label: string; value: string}) {
  return (
    <div className="rounded-lg border border-shopify-border bg-[#F7F7F7] p-4">
      <dt className="text-xs font-semibold uppercase text-shopify-secondary">{label}</dt>
      <dd className="mt-1 text-sm font-semibold">{value}</dd>
    </div>
  );
}
