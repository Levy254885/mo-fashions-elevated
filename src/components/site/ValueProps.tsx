import { Truck, ShieldCheck, RefreshCw, Sparkles } from "lucide-react";

const items = [
  { icon: Truck, title: "Nationwide Delivery", desc: "Fast, tracked shipping across Kenya & East Africa." },
  { icon: ShieldCheck, title: "Pay with M-Pesa", desc: "Secure checkout with Till 902931 & cards." },
  { icon: RefreshCw, title: "Easy Exchanges", desc: "14-day size exchanges on unworn pieces." },
  { icon: Sparkles, title: "Premium Fabric", desc: "Buttery, breathable, sculpting — every time." },
];

export function ValueProps() {
  return (
    <section className="py-14 md:py-20 border-y border-border">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        {items.map((it) => (
          <div key={it.title} className="text-center">
            <it.icon className="h-6 w-6 mx-auto text-gold" strokeWidth={1.2} />
            <h3 className="mt-4 text-[0.72rem] tracking-[0.22em] uppercase font-semibold">
              {it.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-[220px] mx-auto">
              {it.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
