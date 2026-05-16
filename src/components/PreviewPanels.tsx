import {ConfidenceBadge, RiskBadge} from "@/components/Badges";
import type {ConfidenceLevel, RiskLevel} from "@/lib/shipping";
import {formatMoney, formatRange} from "@/lib/shipping";

export function CheckoutPreview({
  subtotal,
  shippingCost,
  threshold
}: {
  subtotal: number;
  shippingCost: number;
  threshold: number;
}) {
  const total = subtotal + shippingCost;
  const awayFromFree = Math.max(0, threshold - subtotal);

  return (
    <div className="rounded-lg border border-shopify-border bg-white p-5 shadow-admin">
      <h3 className="text-base font-semibold">What customers see</h3>
      <div className="mt-5 rounded-lg border border-shopify-border bg-[#F7F7F7] p-4">
        <div className="mb-4 flex items-center justify-between border-b border-shopify-border pb-3">
          <span className="text-sm font-semibold">Checkout</span>
          <span className="text-xs text-shopify-secondary">3-5 business days</span>
        </div>
        <PreviewRow label="Subtotal" value={formatMoney(subtotal)} />
        <PreviewRow
          label={shippingCost === 0 ? "Free standard shipping" : "Standard shipping"}
          value={formatMoney(shippingCost)}
        />
        <div className="my-3 border-t border-shopify-border" />
        <PreviewRow strong label="Total" value={formatMoney(total)} />
      </div>
      {shippingCost > 0 ? (
        <div className="mt-4 rounded-lg border border-[#E1B878] bg-[#FFF8DB] px-3 py-2 text-sm text-[#5F4200]">
          You are {formatMoney(awayFromFree)} away from free shipping.
        </div>
      ) : (
        <div className="mt-4 rounded-lg border border-[#B4E2B7] bg-[#E3F1DF] px-3 py-2 text-sm text-[#005C45]">
          Free standard shipping is applied.
        </div>
      )}
    </div>
  );
}

export function MerchantImpactPreview({
  costRange,
  customerPays,
  gapRange,
  confidence,
  risk
}: {
  costRange: [number, number];
  customerPays: number;
  gapRange: [number, number];
  confidence: ConfidenceLevel;
  risk: RiskLevel;
}) {
  return (
    <div className="rounded-lg border border-shopify-border bg-white p-5 shadow-admin">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold">Estimated merchant impact</h3>
        <RiskBadge level={risk} />
      </div>
      <div className="mt-5 space-y-3">
        <ImpactRow label="Estimated label cost" value={formatRange(costRange)} />
        <ImpactRow label="Customer pays" value={formatMoney(customerPays)} />
        <ImpactRow label="Estimated shipping gap" value={formatRange(gapRange)} emphasis />
      </div>
      <div className="mt-5 flex items-center justify-between rounded-lg border border-shopify-border bg-[#F7F7F7] px-4 py-3">
        <span className="text-sm font-medium">Confidence</span>
        <ConfidenceBadge level={confidence} />
      </div>
    </div>
  );
}

function PreviewRow({
  label,
  value,
  strong = false
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between py-1 ${strong ? "font-semibold" : ""}`}>
      <span className="text-sm text-shopify-secondary">{label}</span>
      <span className="text-sm">{value}</span>
    </div>
  );
}

function ImpactRow({
  label,
  value,
  emphasis = false
}: {
  label: string;
  value: string;
  emphasis?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between rounded-lg border px-4 py-3 ${
        emphasis
          ? "border-[#E1B878] bg-[#FFF8DB]"
          : "border-shopify-border bg-white"
      }`}
    >
      <span className="text-sm text-shopify-secondary">{label}</span>
      <span className="text-sm font-semibold">{value}</span>
    </div>
  );
}
