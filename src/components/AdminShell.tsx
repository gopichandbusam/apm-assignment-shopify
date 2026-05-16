import {
  BarChart3,
  CreditCard,
  Home,
  Package,
  Settings,
  ShoppingBag,
  Truck
} from "lucide-react";

const navItems = [
  {label: "Home", icon: Home},
  {label: "Orders", icon: ShoppingBag},
  {label: "Products", icon: Package},
  {label: "Analytics", icon: BarChart3},
  {label: "Payments", icon: CreditCard},
  {label: "Shipping", icon: Truck, active: true},
  {label: "Settings", icon: Settings}
];

export function AdminShell({children}: {children: React.ReactNode}) {
  return (
    <div className="min-h-screen bg-shopify-bg text-shopify-text">
      <header className="fixed left-0 right-0 top-0 z-20 flex h-14 items-center border-b border-shopify-border bg-[#1A1A1A] px-5 text-white">
        <div className="flex items-center gap-2 font-semibold">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#95BF47] text-sm text-[#173300]">
            N
          </div>
          Northstar Studio
        </div>
        <div className="mx-auto hidden w-[460px] rounded-md bg-white/10 px-3 py-1.5 text-sm text-white/70 md:block">
          Search
        </div>
        <div className="text-sm text-white/75">Setup guide</div>
      </header>

      <aside className="fixed bottom-0 left-0 top-14 hidden w-60 border-r border-shopify-border bg-white p-3 md:block">
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${
                  item.active
                    ? "bg-[#EAF5EA] text-[#005C45]"
                    : "text-shopify-text hover:bg-shopify-hover"
                }`}
                key={item.label}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </div>
            );
          })}
        </nav>
        <div className="absolute bottom-3 left-3 right-3 rounded-lg border border-shopify-border bg-[#F7F7F7] p-3">
          <div className="text-xs font-semibold uppercase text-shopify-secondary">
            APM Assignment
          </div>
          <a
            className="mt-1 block text-sm font-semibold text-[#005BD3] hover:underline"
            href="https://gopichand.me/"
            rel="noreferrer"
            target="_blank"
          >
            From Gopichand Busam
          </a>
        </div>
      </aside>

      <main className="pt-14 md:pl-60">
        <div className="mx-auto min-h-[calc(100vh-56px)] w-full max-w-[1180px] px-5 py-6">
          {children}
        </div>
      </main>
    </div>
  );
}
