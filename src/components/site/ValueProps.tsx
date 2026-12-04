import { useStore } from "@/lib/store";
import { Truck, ShieldCheck, RefreshCw, Sparkles } from "lucide-react";

const icons = [Truck, ShieldCheck, RefreshCw, Sparkles];

export function ValueProps() {
  const items = useStore().settings.valueProps.map((v, i) => ({ ...v, icon: icons[i % icons.length] }));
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
