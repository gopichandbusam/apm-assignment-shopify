import {PackageCheck} from "lucide-react";
import {NumberField, SelectControl} from "@/components/FormControls";

export type PackageType = "Poly mailer" | "Small box" | "Medium box" | "Custom";

export type PackageDetails = {
  type: PackageType;
  length: number;
  width: number;
  height: number;
  weight: number;
};

const packageOptions: PackageType[] = ["Poly mailer", "Small box", "Medium box", "Custom"];

export function PackageForm({
  packageDetails,
  onPackageChange
}: {
  packageDetails: PackageDetails;
  onPackageChange: (details: PackageDetails) => void;
}) {
  const update = (patch: Partial<PackageDetails>) => {
    onPackageChange({...packageDetails, ...patch});
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <div className="rounded-lg border border-shopify-border bg-white p-5 shadow-admin">
        <div className="grid gap-4 md:grid-cols-2">
          <SelectControl
            label="Package type"
            onChange={(type) => update({type})}
            options={packageOptions}
            value={packageDetails.type}
          />
          <NumberField
            label="Empty package weight"
            onChange={(weight) => update({weight})}
            suffix="lb"
            value={packageDetails.weight}
          />
          <NumberField
            label="Length"
            onChange={(length) => update({length})}
            suffix="in"
            value={packageDetails.length}
          />
          <NumberField
            label="Width"
            onChange={(width) => update({width})}
            suffix="in"
            value={packageDetails.width}
          />
          <NumberField
            label="Height"
            onChange={(height) => update({height})}
            suffix="in"
            value={packageDetails.height}
          />
        </div>
      </div>
      <aside className="rounded-lg border border-shopify-border bg-white p-5 shadow-admin">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EAF5EA] text-[#005C45]">
          <PackageCheck className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-sm font-semibold">Selected package estimate</h3>
        <p className="mt-2 text-sm text-shopify-secondary">
          {packageDetails.type}, {packageDetails.length} x {packageDetails.width} x{" "}
          {packageDetails.height} in, {packageDetails.weight} lb empty package.
        </p>
        <p className="mt-4 text-sm text-shopify-secondary">
          We will label the preview as lower confidence if package details are estimated.
        </p>
      </aside>
    </div>
  );
}
