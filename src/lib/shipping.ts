import type {CategoryName, CategoryProfile} from "@/data/shipping";

export type ConfidenceLevel = "Low" | "Medium" | "High";
export type RiskLevel = "Low" | "Medium" | "High";

export function formatMoney(value: number) {
  return `$${value.toFixed(2)}`;
}

export function formatRange(range: [number, number]) {
  return `${formatMoney(range[0])}-${formatMoney(range[1])}`;
}

export function estimateLabelCostRange(
  categoryProfile: CategoryProfile,
  subtotal: number,
  packageConfirmed: boolean
): [number, number] {
  const [low, high] = categoryProfile.estimatedCostRange;
  const multiItemMultiplier = subtotal >= 75 ? 1.08 : 1;
  const confidenceMultiplier = packageConfirmed ? 1 : 1.18;

  return [
    +(low * multiItemMultiplier * confidenceMultiplier).toFixed(2),
    +(high * multiItemMultiplier * confidenceMultiplier).toFixed(2)
  ];
}

export function getCustomerShippingCost(
  subtotal: number,
  rate: number,
  threshold: number
) {
  return subtotal >= threshold ? 0 : rate;
}

export function getShippingGap(
  costRange: [number, number],
  customerPays: number
): [number, number] {
  return [
    +(costRange[0] - customerPays).toFixed(2),
    +(costRange[1] - customerPays).toFixed(2)
  ];
}

export function getRiskLevel(gapRange: [number, number]): RiskLevel {
  const worstGap = gapRange[1];

  if (worstGap <= 1) return "Low";
  if (worstGap <= 4) return "Medium";
  return "High";
}

export function getConfidenceLevel(
  category: CategoryName,
  packageConfirmed: boolean,
  missingWeights: number
): ConfidenceLevel {
  if (category === "Heavy cookware") {
    return packageConfirmed && missingWeights === 0 ? "Medium" : "Low";
  }

  if (!packageConfirmed) {
    return "Medium";
  }

  if (missingWeights > 0) {
    return "Medium";
  }

  return "High";
}
