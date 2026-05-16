export type CategoryName =
  | "Lightweight apparel"
  | "Beauty products"
  | "Home goods"
  | "Heavy cookware";

export type CategoryProfile = {
  recommendedRateRange: [number, number];
  recommendedThresholdRange: [number, number];
  defaultRate: number;
  defaultThreshold: number;
  avgWeightLb: number;
  estimatedCostRange: [number, number];
  riskNote: string;
};

export const merchant = {
  storeName: "Northstar Studio",
  fulfillmentLocation: "Brooklyn, NY",
  market: "United States",
  profile: "General shipping profile",
  productCount: 22,
  productsWithWeights: 18,
  missingWeights: 4,
  category: "Lightweight apparel" as CategoryName,
  defaultPackage: null
};

export const categoryProfiles: Record<CategoryName, CategoryProfile> = {
  "Lightweight apparel": {
    recommendedRateRange: [5.95, 7.95],
    recommendedThresholdRange: [65, 85],
    defaultRate: 6.95,
    defaultThreshold: 75,
    avgWeightLb: 0.8,
    estimatedCostRange: [7.2, 9.1],
    riskNote: "Good fit for flat-rate starter shipping when package size is confirmed."
  },
  "Beauty products": {
    recommendedRateRange: [6.95, 8.95],
    recommendedThresholdRange: [70, 90],
    defaultRate: 7.95,
    defaultThreshold: 80,
    avgWeightLb: 1.2,
    estimatedCostRange: [7.9, 10.4],
    riskNote: "Works for small products, but liquids and fragile packaging may increase cost."
  },
  "Home goods": {
    recommendedRateRange: [8.95, 12.95],
    recommendedThresholdRange: [90, 130],
    defaultRate: 10.95,
    defaultThreshold: 110,
    avgWeightLb: 3.5,
    estimatedCostRange: [11.4, 17.8],
    riskNote: "Package dimensions can change cost significantly."
  },
  "Heavy cookware": {
    recommendedRateRange: [14.95, 24.95],
    recommendedThresholdRange: [150, 220],
    defaultRate: 18.95,
    defaultThreshold: 180,
    avgWeightLb: 8.0,
    estimatedCostRange: [18.5, 38.0],
    riskNote: "Flat-rate shipping may be risky for heavy or distant shipments."
  }
};

export const categoryOptions = Object.keys(categoryProfiles) as CategoryName[];
