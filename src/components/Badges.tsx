import type {ConfidenceLevel, RiskLevel} from "@/lib/shipping";

type Tone = "success" | "warning" | "critical" | "info";

const toneClasses: Record<Tone, string> = {
  success: "bg-[#E3F1DF] text-[#005C45] border-[#B4E2B7]",
  warning: "bg-[#FFF1B8] text-[#5F4200] border-[#E1B878]",
  critical: "bg-[#FFECEB] text-[#8E1F0B] border-[#F2B8B5]",
  info: "bg-[#EEF4FF] text-[#084E8A] border-[#B7D6F2]"
};

export function StatusBadge({
  children,
  tone = "info"
}: {
  children: React.ReactNode;
  tone?: Tone;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}

export function ConfidenceBadge({level}: {level: ConfidenceLevel}) {
  const tone: Tone = level === "High" ? "success" : level === "Medium" ? "warning" : "critical";

  return <StatusBadge tone={tone}>{level} confidence</StatusBadge>;
}

export function RiskBadge({level}: {level: RiskLevel}) {
  const tone: Tone = level === "Low" ? "success" : level === "Medium" ? "warning" : "critical";

  return <StatusBadge tone={tone}>{level} risk</StatusBadge>;
}
