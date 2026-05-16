"use client";

import {useMemo, useState} from "react";
import Link from "next/link";
import {AlertTriangle, ArrowLeft, CheckCircle2, Info, Truck} from "lucide-react";
import {AdminShell} from "@/components/AdminShell";
import {AppliedSummary, UndoBanner} from "@/components/AppliedSummary";
import {ConfidenceBadge, StatusBadge} from "@/components/Badges";
import {Button} from "@/components/Button";
import {Card, CardHeader} from "@/components/Card";
import {ChecklistItem} from "@/components/ChecklistItem";
import {SelectControl, SliderControl} from "@/components/FormControls";
import {PackageDetails, PackageForm} from "@/components/PackageForm";
import {CheckoutPreview, MerchantImpactPreview} from "@/components/PreviewPanels";
import {ProgressSteps} from "@/components/ProgressSteps";
import {CollapsedOption, StrategyCard, StrategyOption} from "@/components/StrategyCard";
import {
  CategoryName,
  categoryOptions,
  categoryProfiles,
  merchant
} from "@/data/shipping";
import {
  estimateLabelCostRange,
  formatMoney,
  getConfidenceLevel,
  getCustomerShippingCost,
  getRiskLevel,
  getShippingGap
} from "@/lib/shipping";

const defaultPackage: PackageDetails = {
  type: "Poly mailer",
  length: 12,
  width: 9,
  height: 1,
  weight: 0.2
};

type StrategyKey = StrategyOption["key"];

function clampMoney(value: number) {
  return +Math.max(0, value).toFixed(2);
}

function getStrategyOptions(
  profile: (typeof categoryProfiles)[CategoryName]
): Record<StrategyKey, StrategyOption> {
  const [rateLow, rateHigh] = profile.recommendedRateRange;
  const [thresholdLow, thresholdHigh] = profile.recommendedThresholdRange;

  return {
    balanced: {
      key: "balanced",
      title: "Balanced starter",
      description:
        "Customer pays a simple flat rate. Free shipping unlocks at a higher order value.",
      rateRange: profile.recommendedRateRange,
      thresholdRange: profile.recommendedThresholdRange,
      defaultRate: profile.defaultRate,
      defaultThreshold: profile.defaultThreshold,
      customerImpact: "Clear shipping cost with a familiar free-shipping target.",
      merchantImpact: "Moderate estimated shipping gap across starter orders.",
      tradeoff: profile.riskNote
    },
    conversion: {
      key: "conversion",
      title: "Conversion-first",
      description: "Lower customer shipping cost, higher merchant subsidy risk.",
      rateRange: [clampMoney(rateLow - 1), rateLow],
      thresholdRange: [Math.max(0, thresholdLow - 15), thresholdLow],
      defaultRate: rateLow,
      defaultThreshold: thresholdLow,
      customerImpact: "Customers see a lower checkout cost and reach free shipping sooner.",
      merchantImpact: "Shopify should expect a larger estimated shipping gap.",
      tradeoff: "Best when launch conversion matters more than protecting every shipment."
    },
    protective: {
      key: "protective",
      title: "Margin-protective",
      description: "Higher customer shipping cost, lower merchant subsidy risk.",
      rateRange: [rateHigh, clampMoney(rateHigh + 2)],
      thresholdRange: [thresholdHigh, thresholdHigh + 25],
      defaultRate: rateHigh,
      defaultThreshold: thresholdHigh,
      customerImpact: "Customers pay more for shipping and free shipping unlocks later.",
      merchantImpact: "Estimated shipping gap is usually lower, but checkout friction may rise.",
      tradeoff: "Best when the merchant wants a more cautious launch setup."
    }
  };
}

export default function Home() {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<CategoryName>(merchant.category);
  const [selectedStrategy, setSelectedStrategy] = useState<StrategyKey>("balanced");
  const [packageDetails, setPackageDetails] = useState<PackageDetails>(defaultPackage);
  const [packageConfirmed, setPackageConfirmed] = useState(false);
  const [subtotal, setSubtotal] = useState(42);
  const [shippingRate, setShippingRate] = useState(categoryProfiles[category].defaultRate);
  const [freeThreshold, setFreeThreshold] = useState(
    categoryProfiles[category].defaultThreshold
  );

  const profile = categoryProfiles[category];
  const strategyOptions = useMemo(() => getStrategyOptions(profile), [profile]);
  const activeStrategy = strategyOptions[selectedStrategy];
  const confidence = getConfidenceLevel(category, packageConfirmed, merchant.missingWeights);

  const preview = useMemo(() => {
    const customerPays = getCustomerShippingCost(subtotal, shippingRate, freeThreshold);
    const costRange = estimateLabelCostRange(profile, subtotal, packageConfirmed);
    const gapRange = getShippingGap(costRange, customerPays);
    const risk = getRiskLevel(gapRange);

    return {customerPays, costRange, gapRange, risk};
  }, [freeThreshold, packageConfirmed, profile, shippingRate, subtotal]);

  const heavyWarning = category === "Heavy cookware";
  const handleCategoryChange = (nextCategory: CategoryName) => {
    const nextProfile = categoryProfiles[nextCategory];
    const nextStrategyOptions = getStrategyOptions(nextProfile);

    setCategory(nextCategory);
    setSelectedStrategy("balanced");
    setShippingRate(nextStrategyOptions.balanced.defaultRate);
    setFreeThreshold(nextStrategyOptions.balanced.defaultThreshold);
  };

  const previewStrategy = (strategy: StrategyOption) => {
    setSelectedStrategy(strategy.key);
    setShippingRate(strategy.defaultRate);
    setFreeThreshold(strategy.defaultThreshold);
    setStep(5);
  };

  return (
    <>
      <AdminShell>
        <ProgressSteps currentStep={step} onStepChange={setStep} />
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm text-shopify-secondary">Settings / Shipping and delivery</div>
            <h1 className="mt-1 text-2xl font-semibold tracking-normal">
              Shipping Strategy Preview
            </h1>
          </div>
          <StatusBadge tone="info">Prototype</StatusBadge>
        </div>

        {step === 1 ? (
          <ScreenOne onStart={() => setStep(2)} />
        ) : step === 2 ? (
          <ScreenTwo
            category={category}
            confidence={confidence}
            onAddPackage={() => setStep(3)}
            onCategoryChange={handleCategoryChange}
            onTemporary={() => {
              setPackageConfirmed(false);
              setStep(4);
            }}
          />
        ) : step === 3 ? (
          <ScreenThree
            onBack={() => setStep(2)}
            onConfirm={() => {
              setPackageConfirmed(true);
              setStep(4);
            }}
            onPackageChange={setPackageDetails}
            onTemporary={() => {
              setPackageConfirmed(false);
              setStep(4);
            }}
            packageDetails={packageDetails}
          />
        ) : step === 4 ? (
          <ScreenFour
            category={category}
            confidence={confidence}
            heavyWarning={heavyWarning}
            onBack={() => setStep(3)}
            onPreview={previewStrategy}
            packageDetails={packageDetails}
            packageConfirmed={packageConfirmed}
            strategyOptions={strategyOptions}
          />
        ) : step === 5 ? (
          <ScreenFive
            activeStrategy={activeStrategy}
            confidence={confidence}
            freeThreshold={freeThreshold}
            heavyWarning={heavyWarning}
            onApply={() => setStep(6)}
            onEditAssumptions={() => setStep(2)}
            preview={preview}
            setFreeThreshold={setFreeThreshold}
            setShippingRate={setShippingRate}
            setSubtotal={setSubtotal}
            shippingRate={shippingRate}
            subtotal={subtotal}
          />
        ) : (
          <ScreenSix
            confidence={confidence}
            freeThreshold={freeThreshold}
            onUndo={() => setStep(5)}
            packageConfirmed={packageConfirmed}
            packageDetails={packageDetails}
            shippingRate={shippingRate}
          />
        )}
      </AdminShell>
      <Link
        className="fixed right-5 top-20 z-30 rounded-full border border-[#005C45] bg-[#005C45] px-4 py-2 text-sm font-semibold text-white shadow-lg hover:bg-[#004C3F]"
        href="/slides"
      >
        Slides
      </Link>
    </>
  );
}

function PageIntro({
  title,
  body
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-shopify-secondary">{body}</p>
    </div>
  );
}

function ScreenOne({onStart}: {onStart: () => void}) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <div>
        <div className="mb-5 rounded-lg border border-[#E1B878] bg-[#FFF8DB] p-4">
          <div className="flex gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 text-shopify-yellow" />
            <div>
              <div className="font-semibold">Shipping is required before launch</div>
              <p className="mt-1 text-sm text-[#5F4200]">
                Customers may not be able to check out until you add shipping rates.
              </p>
            </div>
          </div>
        </div>
        <Card className="p-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold">Shipping is required before launch</h2>
            <p className="mt-3 text-sm leading-6 text-shopify-secondary">
              Customers may not be able to check out until you add shipping rates.
            </p>
            <p className="mt-3 text-sm leading-6 text-shopify-secondary">
              We will help you create a starter setup using your store data. You will review the
              assumptions before anything is saved.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button onClick={onStart} variant="primary">
                Create starter setup
              </Button>
              <Button variant="plain">Configure manually</Button>
            </div>
          </div>
        </Card>
      </div>
      <Card>
        <CardHeader title="General shipping profile">
          Existing profile preview
        </CardHeader>
        <div className="p-5">
          <div className="rounded-lg border border-dashed border-shopify-border bg-[#F7F7F7] p-4">
            <div className="flex items-center gap-3">
              <Truck className="h-5 w-5 text-shopify-secondary" />
              <div>
                <div className="text-sm font-semibold">No rates added</div>
                <div className="text-sm text-shopify-secondary">
                  United States checkout is not shipping-ready.
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ScreenTwo({
  category,
  confidence,
  onAddPackage,
  onCategoryChange,
  onTemporary
}: {
  category: CategoryName;
  confidence: ReturnType<typeof getConfidenceLevel>;
  onAddPackage: () => void;
  onCategoryChange: (category: CategoryName) => void;
  onTemporary: () => void;
}) {
  return (
    <>
      <PageIntro
        body="We found enough information to create a starter setup, but a few details affect accuracy."
        title="Check your shipping basics"
      />
      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <Card>
          <ChecklistItem
            detail={`${merchant.market} active`}
            status="ready"
            title="Selling market"
          />
          <ChecklistItem
            detail={merchant.fulfillmentLocation}
            status="ready"
            title="Fulfillment location"
          />
          <ChecklistItem
            action={
              <SelectControl
                label="Product category"
                onChange={onCategoryChange}
                options={categoryOptions}
                value={category}
              />
            }
            detail={category}
            status="ready"
            title="Product category"
          />
          <ChecklistItem
            detail={`${merchant.productsWithWeights} of ${merchant.productCount} complete`}
            status="warning"
            title="Product weights"
          />
          <ChecklistItem detail="Missing" status="warning" title="Default package" />
        </Card>
        <aside className="space-y-4">
          <Card className="p-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold">Setup confidence</h3>
              <ConfidenceBadge level={confidence} />
            </div>
            <div className="mt-4 text-sm font-semibold">Why {confidence.toLowerCase()}?</div>
            <ul className="mt-2 space-y-2 text-sm text-shopify-secondary">
              <li>4 products are missing weights</li>
              <li>Default package is missing</li>
              <li>One domestic market detected</li>
            </ul>
          </Card>
          <div className="rounded-lg border border-[#E1B878] bg-[#FFF8DB] p-4 text-sm text-[#5F4200]">
            Temporary estimates are useful for launch, but they may be less accurate for
            heavy, bulky, or multi-item orders.
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={onAddPackage} variant="primary">
              Add package details
            </Button>
            <Button onClick={onTemporary} variant="plain">
              Use temporary estimates
            </Button>
          </div>
        </aside>
      </div>
    </>
  );
}

function ScreenThree({
  packageDetails,
  onPackageChange,
  onConfirm,
  onTemporary,
  onBack
}: {
  packageDetails: PackageDetails;
  onPackageChange: (details: PackageDetails) => void;
  onConfirm: () => void;
  onTemporary: () => void;
  onBack: () => void;
}) {
  return (
    <>
      <PageIntro
        body="Package size affects shipping cost. Use your most common package for first orders."
        title="Confirm your average package"
      />
      <PackageForm packageDetails={packageDetails} onPackageChange={onPackageChange} />
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button onClick={onConfirm} variant="primary">
          Continue to strategy
        </Button>
        <Button onClick={onTemporary} variant="plain">
          I am not sure, use temporary estimate
        </Button>
        <Button className="ml-auto" onClick={onBack} variant="secondary">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>
    </>
  );
}

function ScreenFour({
  category,
  confidence,
  packageDetails,
  packageConfirmed,
  heavyWarning,
  onPreview,
  onBack,
  strategyOptions
}: {
  category: CategoryName;
  confidence: ReturnType<typeof getConfidenceLevel>;
  packageDetails: PackageDetails;
  packageConfirmed: boolean;
  heavyWarning: boolean;
  onPreview: (strategy: StrategyOption) => void;
  onBack: () => void;
  strategyOptions: Record<StrategyKey, StrategyOption>;
}) {
  const packageLabel = packageConfirmed
    ? `${packageDetails.type.toLowerCase()}`
    : "temporary package estimate";
  const [openStrategy, setOpenStrategy] = useState<StrategyKey | null>(null);

  return (
    <>
      <PageIntro
        body={`Based on ${category.toLowerCase()} stores using a ${packageLabel}, most starter rates fall in this range.`}
        title="Choose a starter strategy"
      />
      {heavyWarning ? (
        <div className="mb-5 rounded-lg border border-[#E1B878] bg-[#FFF8DB] p-4 text-sm text-[#5F4200]">
          Flat-rate shipping may be risky for heavy or distant shipments. Review carrier-rate
          option before launch.
        </div>
      ) : null}
      <div className="grid gap-4">
        <StrategyCard
          confidence={confidence}
          onPreview={() => onPreview(strategyOptions.balanced)}
          option={strategyOptions.balanced}
        />
        <CollapsedOption
          confidence={confidence}
          isOpen={openStrategy === "conversion"}
          onPreview={() => onPreview(strategyOptions.conversion)}
          onToggle={() =>
            setOpenStrategy(openStrategy === "conversion" ? null : "conversion")
          }
          option={strategyOptions.conversion}
        />
        <CollapsedOption
          confidence={confidence}
          isOpen={openStrategy === "protective"}
          onPreview={() => onPreview(strategyOptions.protective)}
          onToggle={() =>
            setOpenStrategy(openStrategy === "protective" ? null : "protective")
          }
          option={strategyOptions.protective}
        />
        <div className="rounded-lg border border-shopify-border bg-white p-4 text-sm text-shopify-secondary shadow-admin">
          This is not a guarantee. It is a starter range based on your category, package, and
          current store data.
        </div>
      </div>
      <div className="mt-5">
        <Button onClick={onBack} variant="secondary">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>
    </>
  );
}

function ScreenFive({
  activeStrategy,
  confidence,
  preview,
  subtotal,
  shippingRate,
  freeThreshold,
  setSubtotal,
  setShippingRate,
  setFreeThreshold,
  onApply,
  onEditAssumptions,
  heavyWarning
}: {
  activeStrategy: StrategyOption;
  confidence: ReturnType<typeof getConfidenceLevel>;
  preview: {
    customerPays: number;
    costRange: [number, number];
    gapRange: [number, number];
    risk: ReturnType<typeof getRiskLevel>;
  };
  subtotal: number;
  shippingRate: number;
  freeThreshold: number;
  setSubtotal: (value: number) => void;
  setShippingRate: (value: number) => void;
  setFreeThreshold: (value: number) => void;
  onApply: () => void;
  onEditAssumptions: () => void;
  heavyWarning: boolean;
}) {
  return (
    <>
      <PageIntro
        body="Adjust the order subtotal to see what your customer pays and what you may cover."
        title="Preview before you save"
      />
      {heavyWarning ? (
        <div className="mb-5 rounded-lg border border-[#E1B878] bg-[#FFF8DB] p-4 text-sm text-[#5F4200]">
          Flat-rate shipping may be risky for heavy or distant shipments. Review carrier-rate
          option before launch.
        </div>
      ) : null}
      <div className="mb-5 rounded-lg border border-shopify-border bg-white p-4 shadow-admin">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold">{activeStrategy.title}</div>
            <div className="mt-0.5 text-sm text-shopify-secondary">
              {activeStrategy.tradeoff}
            </div>
          </div>
          <div className="text-sm text-shopify-secondary">
            Default: {formatMoney(activeStrategy.defaultRate)} standard,{" "}
            {formatMoney(activeStrategy.defaultThreshold)} free shipping threshold
          </div>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <div className="space-y-3">
          <SliderControl
            format={formatMoney}
            label="Order subtotal"
            max={120}
            min={20}
            onChange={setSubtotal}
            step={1}
            value={subtotal}
          />
          <SliderControl
            format={formatMoney}
            label="Shipping rate"
            max={activeStrategy.rateRange[1]}
            min={activeStrategy.rateRange[0]}
            onChange={setShippingRate}
            step={0.25}
            value={shippingRate}
          />
          <SliderControl
            format={(value) => `$${value.toFixed(0)}`}
            label="Free shipping threshold"
            max={activeStrategy.thresholdRange[1]}
            min={activeStrategy.thresholdRange[0]}
            onChange={setFreeThreshold}
            step={5}
            value={freeThreshold}
          />
          <div className="rounded-lg border border-shopify-border bg-white p-4 text-sm text-shopify-secondary shadow-admin">
            <div className="mb-2 flex gap-2 text-shopify-text">
              <Info className="h-4 w-4" />
              <span className="font-semibold">Estimate note</span>
            </div>
            Estimates are based on your selected package, product weights, and domestic
            shipping. Actual label costs may vary by destination and carrier.
          </div>
        </div>
        <div className="grid gap-5 xl:grid-cols-2">
          <CheckoutPreview
            shippingCost={preview.customerPays}
            subtotal={subtotal}
            threshold={freeThreshold}
          />
          <MerchantImpactPreview
            confidence={confidence}
            costRange={preview.costRange}
            customerPays={preview.customerPays}
            gapRange={preview.gapRange}
            risk={preview.risk}
          />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Button onClick={onApply} variant="primary">
          {heavyWarning ? "Review carrier-rate option" : "Apply starter setup"}
        </Button>
        {heavyWarning ? (
          <Button onClick={onApply} variant="secondary">
            Apply starter setup anyway
          </Button>
        ) : null}
        <Button onClick={onEditAssumptions} variant="plain">
          Edit assumptions
        </Button>
      </div>
    </>
  );
}

function ScreenSix({
  shippingRate,
  freeThreshold,
  packageDetails,
  packageConfirmed,
  confidence,
  onUndo
}: {
  shippingRate: number;
  freeThreshold: number;
  packageDetails: PackageDetails;
  packageConfirmed: boolean;
  confidence: ReturnType<typeof getConfidenceLevel>;
  onUndo: () => void;
}) {
  return (
    <>
      <div className="mb-5 rounded-lg border border-[#B4E2B7] bg-[#E3F1DF] p-4">
        <div className="flex gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 text-shopify-green" />
          <div>
            <div className="font-semibold">Starter shipping setup applied</div>
            <p className="mt-1 text-sm text-[#005C45]">
              Your store can now show shipping rates for US customers.
            </p>
          </div>
        </div>
      </div>
      <PageIntro
        body="Your store can now show shipping rates for US customers."
        title="Starter shipping setup applied"
      />
      <div className="space-y-5">
        <AppliedSummary
          confidence={confidence}
          packageConfirmed={packageConfirmed}
          packageDetails={packageDetails}
          rate={shippingRate}
          threshold={freeThreshold}
        />
        <UndoBanner onUndo={onUndo} />
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Review shipping profile</Button>
          <Button onClick={onUndo} variant="danger">
            Undo setup
          </Button>
          <Button variant="plain">Remind me to review after first 10 orders</Button>
        </div>
      </div>
    </>
  );
}
