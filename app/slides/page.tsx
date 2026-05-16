"use client";

import {useEffect, useMemo, useState} from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  PackageCheck,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  Truck
} from "lucide-react";

const slides = [
  {
    kicker: "Problem",
    title: "Shipping is a pricing decision disguised as setup",
    statement:
      "New merchants abandon when Shopify asks them to make a high-stakes decision with incomplete data.",
    proof: ["Charge too much: customers leave", "Charge too little: merchant covers the gap", "Configure it wrong: checkout may fail"]
  },
  {
    kicker: "Insight",
    title: "The fear is rational",
    statement:
      "Shipping depends on product weight, package dimensions, destination, carrier, speed, and order value.",
    proof: ["No fake precision", "Show assumptions", "Use ranges and confidence"]
  },
  {
    kicker: "Solution",
    title: "Shipping Strategy Preview",
    statement:
      "A decision-confidence tool that helps merchants create a reversible starter setup before launch.",
    proof: ["What Shopify knows", "What is missing", "Customer + merchant impact"]
  },
  {
    kicker: "Why it works",
    title: "Confidence beats speed when the decision feels risky",
    statement:
      "Success is not a faster form. Success is more merchants launching with a setup they understand and can recover from.",
    proof: ["More setup completion", "Fewer shipping support tickets", "Healthier first checkout success"]
  }
];

export default function SlidesPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setActiveIndex((index) => (index + 1) % slides.length);
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((index) => (index - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const slideVisual = useMemo(() => {
    if (activeIndex === 0) {
      return <ProblemVisual />;
    }

    if (activeIndex === 1) {
      return <InsightVisual />;
    }

    if (activeIndex === 2) {
      return <PrototypeVisual />;
    }

    return <WhyItWorksVisual />;
  }, [activeIndex]);

  return (
    <main className="h-screen overflow-hidden bg-[#F6F6F7] text-[#202223]">
      <div className="mx-auto flex h-screen max-w-[1440px] flex-col px-8 py-5">
        <header className="flex h-11 shrink-0 items-center justify-between border-b border-[#DADCE0] pb-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#95BF47] text-sm font-bold text-[#173300]">
              S
            </div>
            <div>
              <div className="text-sm font-semibold">Shipping Strategy Preview</div>
              <div className="text-xs text-[#6D7175]">APM Assignment | Gopichand Busam</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#6D7175]">
              {slides.map((slide, index) => (
                <button
                  aria-label={`Show slide ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeIndex ? "w-9 bg-[#008060]" : "w-2.5 bg-[#C9CCCF]"
                  }`}
                  key={slide.kicker}
                  onClick={() => setActiveIndex(index)}
                  type="button"
                />
              ))}
            </div>
            <Link
              className="rounded-md border border-[#005C45] bg-[#005C45] px-3 py-1.5 text-sm font-semibold text-white shadow-admin hover:bg-[#004C3F]"
              href="/"
            >
              Prototype
            </Link>
          </div>
        </header>

        <section className="grid min-h-0 flex-1 items-center gap-6 py-5 lg:grid-cols-[0.96fr_1.04fr]">
          <div className="slide-copy">
            <div className="mb-4 inline-flex items-center rounded-md border border-[#DADCE0] bg-white px-3 py-1.5 text-sm font-semibold text-[#005C45] shadow-admin">
              {activeSlide.kicker}
            </div>
            <h1 className="max-w-[680px] text-[clamp(38px,4.2vw,54px)] font-semibold leading-[1.02] tracking-normal text-[#202223]">
              {activeSlide.title}
            </h1>
            <p className="mt-5 max-w-[620px] text-[clamp(17px,1.55vw,20px)] leading-7 text-[#4B4F52]">
              {activeSlide.statement}
            </p>
            <div className="mt-6 grid max-w-[640px] gap-2.5">
              {activeSlide.proof.map((item) => (
                <div
                  className="flex items-center gap-3 rounded-lg border border-[#DADCE0] bg-white px-4 py-2.5 text-[15px] font-semibold shadow-admin"
                  key={item}
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#008060]" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-full min-h-0">{slideVisual}</div>
        </section>

        <footer className="flex h-11 shrink-0 items-center justify-between border-t border-[#DADCE0] pt-3">
          <button
            className="inline-flex items-center gap-2 rounded-md border border-[#DADCE0] bg-white px-3 py-2 text-sm font-semibold shadow-admin hover:bg-[#F1F2F3]"
            onClick={() => setActiveIndex((index) => (index - 1 + slides.length) % slides.length)}
            type="button"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>
          <div className="text-sm font-semibold text-[#6D7175]">
            Slide {activeIndex + 1} of {slides.length} | Use arrow keys
          </div>
          <button
            className="inline-flex items-center gap-2 rounded-md border border-[#005C45] bg-[#005C45] px-3 py-2 text-sm font-semibold text-white shadow-admin hover:bg-[#004C3F]"
            onClick={() => setActiveIndex((index) => (index + 1) % slides.length)}
            type="button"
          >
            Next
            <ArrowRight className="h-4 w-4" />
          </button>
        </footer>
      </div>
    </main>
  );
}

function ProblemVisual() {
  return (
    <div className="relative h-full min-h-[520px]">
      <div className="absolute left-7 top-6 w-[440px] rounded-xl border border-[#DADCE0] bg-white p-5 shadow-admin slide-float">
        <div className="flex items-center justify-between border-b border-[#DADCE0] pb-4">
          <div className="text-sm font-semibold">Shipping setup</div>
          <span className="rounded-md border border-[#E1B878] bg-[#FFF8DB] px-2 py-1 text-xs font-semibold text-[#5F4200]">
            Abandoned
          </span>
        </div>
        <div className="mt-4 space-y-3">
          <RiskRow icon={<CircleDollarSign />} label="What should I charge?" tone="yellow" />
          <RiskRow icon={<PackageCheck />} label="Are my package details right?" tone="yellow" />
          <RiskRow icon={<Truck />} label="Will checkout still work?" tone="red" />
        </div>
      </div>
      <div className="absolute bottom-8 right-4 w-[350px] rounded-xl border border-[#DADCE0] bg-[#202223] p-5 text-white shadow-admin slide-float-delayed">
        <div className="text-sm text-white/70">Merchant uncertainty</div>
        <div className="mt-3 text-6xl font-semibold">40%</div>
        <div className="mt-2 text-base text-white/75">
          start shipping setup, then leave before completing it
        </div>
      </div>
      <div className="absolute bottom-20 left-0 h-24 w-24 rounded-full border border-[#B4E2B7] bg-[#E3F1DF] slide-pulse" />
    </div>
  );
}

function InsightVisual() {
  const factors = ["Weight", "Dimensions", "Destination", "Carrier", "Speed", "Order value"];

  return (
    <div className="relative h-full min-h-[520px]">
      <div className="absolute inset-x-10 top-6 rounded-xl border border-[#DADCE0] bg-white p-5 shadow-admin">
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="h-5 w-5 text-[#008060]" />
          <div className="text-sm font-semibold">Rate accuracy depends on assumptions</div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {factors.map((factor, index) => (
            <div
              className="slide-factor rounded-lg border border-[#DADCE0] bg-[#F7F7F7] px-4 py-3.5 text-sm font-semibold"
              key={factor}
              style={{animationDelay: `${index * 180}ms`}}
            >
              {factor}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-8 left-16 right-16 rounded-xl border border-[#E1B878] bg-[#FFF8DB] p-5 shadow-admin">
        <div className="flex gap-3">
          <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-[#B98900]" />
          <div>
            <div className="text-base font-semibold">Do not fake certainty</div>
            <div className="mt-2 text-sm leading-6 text-[#5F4200]">
              The right product behavior is ranges, confidence labels, assumptions, preview,
              edit path, and undo.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PrototypeVisual() {
  return (
    <div className="relative h-full min-h-[520px]">
      <div className="absolute left-4 top-6 w-[500px] rounded-xl border border-[#DADCE0] bg-white p-5 shadow-admin slide-float">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">Preview before you save</div>
            <div className="mt-1 text-xs text-[#6D7175]">Customer + merchant impact</div>
          </div>
          <ShieldCheck className="h-6 w-6 text-[#008060]" />
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <MiniPanel title="What customers see" value="$48.95" label="Checkout total" />
          <MiniPanel title="Estimated merchant impact" value="$0.25-$2.15" label="Shipping gap" />
        </div>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#E4E5E7]">
          <div className="slide-meter h-full rounded-full bg-[#008060]" />
        </div>
      </div>
      <div className="absolute bottom-8 right-8 w-[380px] rounded-xl border border-[#B4E2B7] bg-[#E3F1DF] p-5 shadow-admin slide-float-delayed">
        <div className="text-sm font-semibold text-[#005C45]">Starter setup applied</div>
        <div className="mt-3 space-y-2 text-sm text-[#005C45]">
          <div>United States zone</div>
          <div>Standard shipping selected</div>
          <div>Free shipping threshold</div>
        </div>
        <button className="mt-5 rounded-md border border-[#D72C0D] bg-white px-3 py-2 text-sm font-semibold text-[#D72C0D]">
          Undo setup
        </button>
      </div>
    </div>
  );
}

function WhyItWorksVisual() {
  return (
    <div className="relative h-full min-h-[520px]">
      <div className="absolute left-4 top-6 w-[500px] rounded-xl border border-[#DADCE0] bg-white p-5 shadow-admin slide-float">
        <div className="flex items-center justify-between border-b border-[#DADCE0] pb-4">
          <div>
            <div className="text-sm font-semibold">Success signals</div>
            <div className="mt-1 text-xs text-[#6D7175]">Measure confidence, not just clicks</div>
          </div>
          <TrendingUp className="h-6 w-6 text-[#008060]" />
        </div>
        <div className="mt-5 grid gap-3">
          <MetricRow icon={<CheckCircle2 />} label="Shipping setup completion" value="+ completion" />
          <MetricRow icon={<Clock3 />} label="Time to shipping-ready state" value="- friction" />
          <MetricRow icon={<Truck />} label="First successful checkout rate" value="+ launch health" />
        </div>
      </div>
      <div className="absolute bottom-8 right-8 w-[390px] rounded-xl border border-[#DADCE0] bg-[#202223] p-5 text-white shadow-admin slide-float-delayed">
        <div className="text-sm font-semibold text-white">Product principle</div>
        <div className="mt-4 text-3xl font-semibold leading-tight">
          Do not build a rate recommender.
        </div>
        <div className="mt-4 rounded-lg border border-white/15 bg-white/10 p-4 text-base font-semibold text-white/90">
          Build a decision-confidence tool.
        </div>
      </div>
      <div className="absolute bottom-24 left-0 h-24 w-24 rounded-full border border-[#B4E2B7] bg-[#E3F1DF] slide-pulse" />
    </div>
  );
}

function RiskRow({
  icon,
  label,
  tone
}: {
  icon: React.ReactNode;
  label: string;
  tone: "yellow" | "red";
}) {
  const toneClass =
    tone === "red"
      ? "border-[#F2B8B5] bg-[#FFECEB] text-[#8E1F0B]"
      : "border-[#E1B878] bg-[#FFF8DB] text-[#5F4200]";

  return (
    <div className={`flex items-center gap-3 rounded-lg border px-4 py-3 ${toneClass}`}>
      <span className="flex h-8 w-8 items-center justify-center [&>svg]:h-4 [&>svg]:w-4">
        {icon}
      </span>
      <span className="text-sm font-semibold">{label}</span>
    </div>
  );
}

function MiniPanel({title, value, label}: {title: string; value: string; label: string}) {
  return (
    <div className="rounded-lg border border-[#DADCE0] bg-[#F7F7F7] p-4">
      <div className="text-xs font-semibold uppercase text-[#6D7175]">{title}</div>
      <div className="mt-3 text-2xl font-semibold">{value}</div>
      <div className="mt-1 text-sm text-[#6D7175]">{label}</div>
    </div>
  );
}

function MetricRow({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-[#DADCE0] bg-[#F7F7F7] px-4 py-3">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#E3F1DF] text-[#008060] [&>svg]:h-4 [&>svg]:w-4">
          {icon}
        </span>
        <span className="text-sm font-semibold">{label}</span>
      </div>
      <span className="rounded-md border border-[#B4E2B7] bg-white px-2 py-1 text-xs font-semibold text-[#005C45]">
        {value}
      </span>
    </div>
  );
}
