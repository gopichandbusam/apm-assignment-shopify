import {AlertTriangle, CheckCircle2} from "lucide-react";
import {StatusBadge} from "@/components/Badges";

export function ChecklistItem({
  title,
  detail,
  status,
  action
}: {
  title: string;
  detail: string;
  status: "ready" | "warning";
  action?: React.ReactNode;
}) {
  const ready = status === "ready";

  return (
    <div className="flex items-start justify-between gap-4 border-b border-shopify-border px-5 py-4 last:border-b-0">
      <div className="flex min-w-0 gap-3">
        {ready ? (
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-shopify-green" />
        ) : (
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-shopify-yellow" />
        )}
        <div className="min-w-0">
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-0.5 text-sm text-shopify-secondary">{detail}</div>
          {action ? <div className="mt-3">{action}</div> : null}
        </div>
      </div>
      <StatusBadge tone={ready ? "success" : "warning"}>
        {ready ? "Ready" : "Needs review"}
      </StatusBadge>
    </div>
  );
}
