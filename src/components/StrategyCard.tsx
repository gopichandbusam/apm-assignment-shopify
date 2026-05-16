import {ChevronDown, ChevronUp, ShieldCheck} from "lucide-react";
import {ConfidenceBadge} from "@/components/Badges";
import {Button} from "@/components/Button";
import type {ConfidenceLevel} from "@/lib/shipping";
import {formatRange} from "@/lib/shipping";

export type StrategyOption = {
  key: "balanced" | "conversion" | "protective";
  title: string;
  description: string;
  rateRange: [number, number];
  thresholdRange: [number, number];
  defaultRate: number;
  defaultThreshold: number;
  customerImpact: string;
  merchantImpact: string;
  tradeoff: string;
};

export function StrategyCard({
  option,
  confidence,
  onPreview
}: {
  option: StrategyOption;
  confidence: ConfidenceLevel;
  onPreview: () => void;
}) {
  return (
    <div className="rounded-lg border border-[#95C9B4] bg-white p-5 shadow-admin">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-shopify-green" />
            <h3 className="text-lg font-semibold">{option.title}</h3>
          </div>
          <p className="mt-2 max-w-xl text-sm text-shopify-secondary">
            {option.description}
          </p>
        </div>
        <ConfidenceBadge level={confidence} />
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-shopify-border bg-[#F7F7F7] p-4">
          <div className="text-xs font-semibold uppercase text-shopify-secondary">
            Standard shipping range
          </div>
          <div className="mt-1 text-xl font-semibold">
            {formatRange(option.rateRange)}
          </div>
        </div>
        <div className="rounded-lg border border-shopify-border bg-[#F7F7F7] p-4">
          <div className="text-xs font-semibold uppercase text-shopify-secondary">
            Free shipping threshold range
          </div>
          <div className="mt-1 text-xl font-semibold">
            {formatRange(option.thresholdRange)}
          </div>
        </div>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <StrategyFact label="Customer impact" value={option.customerImpact} />
        <StrategyFact label="Merchant impact" value={option.merchantImpact} />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button onClick={onPreview} variant="primary">
          Preview strategy
        </Button>
        <span className="text-sm text-shopify-secondary">{option.tradeoff}</span>
      </div>
    </div>
  );
}

export function CollapsedOption({
  option,
  confidence,
  isOpen,
  onToggle,
  onPreview
}: {
  option: StrategyOption;
  confidence: ConfidenceLevel;
  isOpen: boolean;
  onToggle: () => void;
  onPreview: () => void;
}) {
  return (
    <div className="rounded-lg border border-shopify-border bg-white shadow-admin">
      <button
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 rounded-lg px-4 py-3 text-left hover:bg-shopify-hover"
        onClick={onToggle}
        type="button"
      >
        <span>
          <span className="block text-sm font-semibold">{option.title}</span>
          <span className="mt-0.5 block text-sm text-shopify-secondary">
            {option.description}
          </span>
        </span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-shopify-secondary" />
        ) : (
          <ChevronDown className="h-4 w-4 text-shopify-secondary" />
        )}
      </button>
      {isOpen ? (
        <div className="border-t border-shopify-border p-4">
          <div className="grid gap-3 md:grid-cols-2">
            <StrategyFact label="Standard shipping range" value={formatRange(option.rateRange)} />
            <StrategyFact
              label="Free shipping threshold range"
              value={formatRange(option.thresholdRange)}
            />
            <StrategyFact label="Customer impact" value={option.customerImpact} />
            <StrategyFact label="Merchant impact" value={option.merchantImpact} />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <ConfidenceBadge level={confidence} />
            <span className="text-sm text-shopify-secondary">{option.tradeoff}</span>
          </div>
          <div className="mt-4">
            <Button onClick={onPreview} variant="secondary">
              Preview this strategy
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function StrategyFact({label, value}: {label: string; value: string}) {
  return (
    <div className="rounded-lg border border-shopify-border bg-[#F7F7F7] p-3">
      <div className="text-xs font-semibold uppercase text-shopify-secondary">{label}</div>
      <div className="mt-1 text-sm font-semibold leading-5">{value}</div>
    </div>
  );
}
